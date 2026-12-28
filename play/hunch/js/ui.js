/* Shared hands-on parts: drag guests into places, sliders, chips, and small helpers. Everything also works by tap and by keyboard. */
(function (root) {
  const H = root.H, U = H.ui = {};
  U.el = (html, parent) => { const t = document.createElement('template'); t.innerHTML = html.trim(); const e = t.content.firstElementChild; if (parent) parent.append(e); return e; };
  U.calm = () => H.fast || matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* move things smoothly from where they were to where they are now */
  U.flip = (els, change) => { const a = els.map(e => e.getBoundingClientRect()); change(); if (U.calm()) return; els.forEach((e, i) => { const b = e.getBoundingClientRect(), dx = a[i].left - b.left, dy = a[i].top - b.top; if (dx || dy) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' }); }); };
  U.shake = e => { if (!U.calm()) e.animate([0, -9, 8, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340 }); };
  U.hop = e => { if (!U.calm()) e.animate([{ transform: 'none' }, { transform: 'translateY(-16px) scale(1.05,.97)' }, { transform: 'none' }], { duration: 360, easing: 'ease-out' }); };

  /* items: [{html, label}], bins: [{id, title, icon}], place(i, id) -> false sends it back, or another bin id moves it there */
  U.sorter = (box, o) => {
    const where = o.items.map(() => null); let held = null;
    box.innerHTML = `<div class="sorter ${o.cls || ''}"><div class="wait" aria-label="Waiting"></div><div class="bins">${o.bins.map(b => `<section class="bin ${b.id}" data-b="${b.id}"><button type="button" class="binb" data-b="${b.id}">${b.icon || ''}<span>${b.title}</span></button><div class="hold"></div></section>`).join('')}</div></div>`;
    const wait = box.querySelector('.wait'), bins = [...box.querySelectorAll('.bin')], spot = id => id ? box.querySelector(`.bin[data-b="${id}"] .hold`) : wait;
    if (o.seed) for (const [id, list] of Object.entries(o.seed)) list.forEach(g => U.el(`<div class="mini old">${H.draw(g)}</div>`, spot(id)));
    const els = o.items.map((it, i) => { const e = U.el(`<button type="button" class="mini ${it.cls || ''}" data-i="${i}" aria-pressed="false">${it.html}</button>`, wait); e.setAttribute('aria-label', it.label); return e; });
    const hold = i => { held = i; els.forEach((e, k) => e.setAttribute('aria-pressed', k === i)); box.firstElementChild.classList.toggle('holding', i !== null); };
    const put = (i, id) => {
      hold(null); if (o.lock && where[i]) return; const r = o.place ? o.place(i, id, els[i]) : true, to = r === false ? null : typeof r === 'string' ? r : id;
      U.flip([els[i]], () => { els[i].style.transform = ''; where[i] = to; if (els[i].parentNode !== spot(to)) spot(to).append(els[i]); }); if (r === false) U.shake(els[i]); else if (H.audio) H.audio.snap();
      if (o.lock && to) els[i].disabled = true; wait.classList.toggle('empty', where.every(Boolean)); if (o.change) o.change(where, i);
    };
    let d = null;
    els.forEach((e, i) => {
      e.addEventListener('pointerdown', v => { if (e.disabled || (v.button && v.button > 0)) return; d = { i, x: v.clientX, y: v.clientY, go: false }; try { e.setPointerCapture(v.pointerId); } catch { /* a test click has no pointer */ } });
      e.addEventListener('pointermove', v => { if (!d || d.i !== i) return; const x = v.clientX - d.x, y = v.clientY - d.y; if (!d.go && Math.hypot(x, y) < 7) return; if (!d.go) { d.go = true; e.classList.add('drag'); hold(i); H.audio && H.audio.pop(i); } e.style.transform = `translate(${x}px,${y}px) rotate(${H.clamp(x / 30, -8, 8)}deg) scale(1.06)`; bins.forEach(b => { const r = b.getBoundingClientRect(); b.classList.toggle('over', v.clientX > r.left && v.clientX < r.right && v.clientY > r.top && v.clientY < r.bottom); }); });
      const end = v => { if (!d || d.i !== i) return; const moved = d.go; d = null; e.classList.remove('drag'); const b = bins.find(x => x.classList.contains('over')); bins.forEach(x => x.classList.remove('over')); if (!moved) return; e.dataset.moved = '1'; setTimeout(() => delete e.dataset.moved, 60); if (v.type === 'pointercancel' || !b) { e.style.transform = ''; hold(null); } else put(i, b.dataset.b); };
      e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
      e.addEventListener('click', v => { v.stopPropagation(); if (e.dataset.moved) return; hold(held === i ? null : i); H.audio && H.audio.pop(i); });
    });
    bins.forEach(b => b.addEventListener('click', () => { if (held !== null) put(held, b.dataset.b); else if (o.idle) o.idle(); }));
    return { where, put, els, reset: () => els.forEach((e, i) => { if (where[i]) { e.disabled = false; where[i] = null; wait.append(e); } }), lock: () => els.forEach(e => { e.disabled = true; }) };
  };

  U.slider = (box, { label, min, max, value, on, show }) => { const e = U.el(`<label class="sl"><span>${label}</span><input type="range" min="${min}" max="${max}" step="1" value="${value}"><output>${show ? show(value) : value}</output></label>`, box), i = e.querySelector('input'), out = e.querySelector('output'); const paint = () => { i.style.setProperty('--p', (i.value - min) / (max - min) * 100 + '%'); out.textContent = show ? show(+i.value) : i.value; }; paint(); i.addEventListener('input', () => { paint(); if (H.audio) H.audio.note(+i.value); on(+i.value); }); return { set: v => { i.value = v; paint(); on(+v); }, el: i }; };
  U.chips = (box, { label, opts, value, on }) => { const e = U.el(`<div class="chips" role="group" aria-label="${label}">${label ? `<b>${label}</b>` : ''}${opts.map((o, i) => `<button type="button" class="chip" data-v="${i}" aria-pressed="${value === i}">${o}</button>`).join('')}</div>`, box), b = [...e.querySelectorAll('button')]; const set = i => { b.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); on(i); }; b.forEach((x, i) => x.addEventListener('click', () => { if (H.audio) H.audio.note(i); set(i); })); return { set, b, el: e }; };
  U.btn = (box, text, on, cls = '') => { const b = U.el(`<button type="button" class="btn small ${cls}">${text}</button>`, box); b.addEventListener('click', () => { if (H.audio) H.audio.pop(2); on(b); }); return b; };

  /* the live chart: drag the star or tap an empty place */
  U.chart = (box, o) => {
    let pts = o.pts.slice(), s = o.star && Object.assign({}, o.star), on = false; const k = o.k || 3, C = H.CH;
    const map = () => { let t = ''; const n = 24, w = (C.w - C.l - C.r) / n, h = (C.h - C.t - C.b) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const p = { x: (i + .5) / n * 6, y: (j + .5) / n * 6 }, v = H.vote(pts, p, Math.min(k, pts.length)); t += `<rect x="${(H.cx(p.x) - w / 2).toFixed(1)}" y="${(H.cy(p.y) - h / 2).toFixed(1)}" width="${w + .6}" height="${h + .6}" fill="${v.bed === 'cave' ? '#B9B0E8' : '#D9F5BB'}"/>`; } return t; };
    box.innerHTML = `<div class="live"><svg class="chart" viewBox="0 0 ${C.w} ${C.h}" role="application" aria-label="Chart with horns across and spots up. ${o.star ? 'Use the arrow keys to move the star.' : ''}" tabindex="0"><g class="map"></g>${H.axes()}<g class="ln"></g><g class="pt"></g><g class="st"></g></svg></div>`;
    const svg = box.querySelector('svg'), g = c => svg.querySelector('.' + c), read = () => s ? H.vote(pts, s, Math.min(k, pts.length)) : null;
    const draw = () => { const v = read(); g('ln').innerHTML = v && o.lines !== false ? v.near.map(q => `<path d="M${H.cx(s.x)} ${H.cy(s.y)}L${H.cx(q.x)} ${H.cy(q.y)}" stroke="#FF6B5E" stroke-width="6" stroke-dasharray="2 11" stroke-linecap="round"/>`).join('') : ''; g('pt').innerHTML = pts.map(p => H.dot(p, { ring: v && v.near.includes(p) })).join(''); g('st').innerHTML = s ? `<g class="grab">${H.star(H.cx(s.x), H.cy(s.y), 30)}<circle cx="${H.cx(s.x)}" cy="${H.cy(s.y)}" r="46" fill="transparent"/></g>` : ''; if (o.change) o.change(v, s, pts); };
    const paint = () => { if (o.map !== false && pts.length) g('map').innerHTML = map(); draw(); };
    const at = e => { const r = svg.getBoundingClientRect(), z = Math.min(r.width / C.w, r.height / C.h), x = (e.clientX - r.left - (r.width - C.w * z) / 2) / z, y = (e.clientY - r.top - (r.height - C.h * z) / 2) / z; return { x: H.clamp((x - C.l) / (C.w - C.l - C.r) * 6, 0, 6), y: H.clamp((C.h - C.b - y) / (C.h - C.t - C.b) * 6, 0, 6) }; };
    let last = ''; const say = () => { const v = read(), t = v ? v.cave + '' + v.tree : ''; if (t !== last && H.audio && H.audio.vote) H.audio.vote(v); last = t; };
    if (s && !o.fixed) {
      svg.addEventListener('pointerdown', e => { on = true; try { svg.setPointerCapture(e.pointerId); } catch { /* a test click has no pointer */ } s = at(e); draw(); say(); });
      svg.addEventListener('pointermove', e => { if (on) { s = at(e); draw(); say(); } });
      const up = () => { if (on) { on = false; if (o.drop) o.drop(read(), s); } }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
      svg.addEventListener('keydown', e => { const m = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, .25], ArrowDown: [0, -.25] }[e.key]; if (!m) return; e.preventDefault(); s = { x: H.clamp(s.x + m[0], 0, 6), y: H.clamp(s.y + m[1], 0, 6) }; draw(); say(); if (o.drop) o.drop(read(), s); });
    }
    if (o.tap) svg.addEventListener('click', e => o.tap(at(e)));
    paint(); return { add: p => { pts.push(p); paint(); }, remove: p => { pts = pts.filter(q => q !== p); paint(); }, move: p => { s = p; draw(); say(); if (o.drop) o.drop(read(), s); }, star: p => { s = p; draw(); }, read, get pts() { return pts; }, svg };
  };
})(window);
