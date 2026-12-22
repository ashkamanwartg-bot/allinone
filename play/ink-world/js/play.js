/* Ink World — the pieces a student touches in a question: cards, bins, slots, links and a keyboard.
   Everything can be dragged, tapped or used from the keyboard. */
(function () {
  'use strict';
  const A = window.InkAudio, I = window.INK;
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  /* **bold** and *italic* text, with every word able to be tapped and heard */
  const fmt = md => esc(md).split('**').map((seg, i) => { const h = seg.split('*').map((s, j) => { const w = s.split(/(\s+)/).map(x => x.trim() ? `<span class="w">${x}</span>` : x).join(''); return j % 2 ? `<i>${w}</i>` : w; }).join(''); return i % 2 ? `<b>${h}</b>` : h; }).join('');
  const bare = s => String(s).replace(/\*/g, '');

  /* one gesture: a short press is a tap, a moving press is a drag onto a zone */
  function hold(card, { tap, drop, zones, free }) {
    let sx, sy, on = false, moved = false, ox = 0, oy = 0;
    card.addEventListener('pointerdown', e => { if (card.disabled || card.dataset.lock || e.button) return; on = true; moved = false; sx = e.clientX; sy = e.clientY; const m = new DOMMatrix(getComputedStyle(card).transform); ox = free ? m.e : 0; oy = free ? m.f : 0; card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', e => { if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (!moved && Math.hypot(dx, dy) < 7) return; if (!moved) { moved = true; card.classList.add('held'); A.tap(1); } card.style.transform = `translate(${ox + dx}px,${oy + dy}px) rotate(${free ? 0 : Math.max(-6, Math.min(6, dx / 30))}deg) scale(1.05)`; const z = under(e); (zones ? zones() : []).forEach(k => k.classList.toggle('over', k === z)); });
    const under = e => { const hit = document.elementsFromPoint(e.clientX, e.clientY); return (zones ? zones() : []).find(z => hit.includes(z)) || null; };
    const up = e => { if (!on) return; on = false; card.classList.remove('held'); if (moved) { const z = under(e); (zones ? zones() : []).forEach(k => k.classList.remove('over')); card.style.transform = ''; card.dataset.dragged = '1'; setTimeout(() => delete card.dataset.dragged, 0); drop && drop(z, e, card); } };
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', () => { on = false; card.classList.remove('held'); card.style.transform = ''; });
    card.addEventListener('click', () => { if (card.dataset.dragged || card.disabled || card.dataset.lock) return; tap && tap(card); });
  }
  const shake = n => { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };
  const size = a => { const m = Math.max(...a.map(s => bare(s).length)); return m > 26 ? 'long' : m > 12 ? 'mid' : 'short'; };

  /* Each piece returns { reveal() } and calls api.change(value, complete) or api.answer(value). */
  const KIND = {
    choice(q, host, api) {
      if (q.line) host.append(line(q.line));
      const box = el(`<div class="opts ${size(q.options)} n${q.options.length}"></div>`), gap = host.querySelector('.gap');
      q.options.forEach((v, i) => { const b = el(`<button class="opt" style="--i:${i}"><span>${fmt(v).replace(/class="w"/g, '')}</span></button>`); b.dataset.v = v; b.onclick = () => { A.tap(i * 2); if (gap) gap.textContent = v; api.answer(v, b); }; box.append(b); }); host.append(box);
      return { wrong(v) { const b = [...box.children].find(k => k.dataset.v === v); if (b) { b.disabled = true; b.classList.add('out'); shake(b); } if (gap) setTimeout(() => { if (gap.textContent === v) gap.textContent = ''; }, 700); }, reveal() { [...box.children].forEach(b => { b.disabled = true; b.classList.toggle('yes', b.dataset.v === q.answer); if (b.dataset.v !== q.answer) b.classList.add('out'); }); if (gap) { gap.textContent = q.answer; gap.classList.add('full'); } } };
    },
    multi(q, host, api) {
      const on = new Set(), box = el(`<div class="opts multi ${size(q.options)}"></div>`);
      q.options.forEach((v, i) => { const b = el(`<button class="opt" aria-pressed="false" style="--i:${i}"><i class="tick" aria-hidden="true"></i><span>${esc(v)}</span></button>`); b.dataset.v = v; b.onclick = () => { on.has(v) ? on.delete(v) : on.add(v); b.setAttribute('aria-pressed', on.has(v)); A.tap(on.has(v) ? i + 3 : 0); api.change([...on], on.size > 0); }; box.append(b); }); host.append(box);
      return { wrong() { [...box.children].forEach(b => { if (on.has(b.dataset.v) && !q.answer.includes(b.dataset.v)) { on.delete(b.dataset.v); b.setAttribute('aria-pressed', 'false'); shake(b); } }); api.change([...on], on.size > 0); }, reveal() { [...box.children].forEach(b => { const y = q.answer.includes(b.dataset.v); b.disabled = true; b.setAttribute('aria-pressed', y); b.classList.add(y ? 'yes' : 'out'); }); } };
    },
    spot(q, host, api) {
      const one = q.answer.length === 1, on = new Set(), box = el('<div class="sentence" role="group" aria-label="Sentence"></div>');
      q.tokens.forEach((k, i) => { if (/^[.,!?;:]$/.test(k.t)) { box.append(el(`<span class="punct">${k.t}</span>`)); return; } const b = el(`<button class="tok" aria-pressed="false">${esc(k.t)}</button>`); b.onclick = () => { A.tap(i); if (one) { api.answer([k.t], b); return; } on.has(i) ? on.delete(i) : on.add(i); b.setAttribute('aria-pressed', on.has(i)); api.change([...on].map(j => q.tokens[j].t), on.size === q.answer.length); }; b.dataset.i = i; box.append(b); }); host.append(box);
      return { wrong(v) { box.querySelectorAll('.tok').forEach(b => { const k = q.tokens[b.dataset.i]; if (v.includes(k.t) && !k.hit && (one || on.has(+b.dataset.i))) { on.delete(+b.dataset.i); b.setAttribute('aria-pressed', 'false'); shake(b); if (one) { b.disabled = true; b.classList.add('out'); } } }); api.change([...on].map(j => q.tokens[j].t), false); }, reveal() { box.querySelectorAll('.tok').forEach(b => { b.disabled = true; if (q.tokens[b.dataset.i].hit) b.classList.add('yes'); }); } };
    },
    sort(q, host, api) {
      const root = el(`<div class="sorter b${q.bins.length}"><div class="tray"></div><div class="bins"></div></div>`), tray = root.firstChild, bins = root.lastChild, val = q.items.map(() => null); let sel = null;
      const zones = q.bins.map((b, i) => { const z = el(`<div class="bin" role="button" tabindex="0" aria-label="${esc(b)}" style="--b:${i}"><strong>${esc(b)}</strong><div class="in"></div></div>`); z.onclick = e => { if (sel && !e.target.closest('.chip')) put(sel, i); }; z.onkeydown = e => { if (sel && (e.key === 'Enter' || e.key === ' ') && e.target === z) { e.preventDefault(); put(sel, i); } }; bins.append(z); return z; });
      const pick = c => { root.querySelectorAll('.chip.sel').forEach(x => x.classList.remove('sel')); sel = sel === c ? null : c; if (sel) { c.classList.add('sel'); A.tap(4); } bins.classList.toggle('ready', !!sel); };
      const put = (c, i) => { const k = +c.dataset.k; if (i === null) tray.append(c); else zones[i].querySelector('.in').append(c); val[k] = i; if (sel) pick(sel); A.tap(i === null ? 0 : 3 + i * 2); api.change(val.slice(), val.every(v => v !== null)); };
      q.items.forEach((it, k) => { const c = el(`<button class="chip">${esc(it.t)}</button>`); c.dataset.k = k; hold(c, { tap: () => pick(c), drop: z => put(c, z === tray || !z ? null : zones.indexOf(z)), zones: () => [...zones, tray] }); tray.append(c); }); host.append(root);
      return { wrong() { q.items.forEach((it, k) => { if (val[k] !== null && val[k] !== it.b) { const c = root.querySelector(`[data-k="${k}"]`); put(c, null); shake(c); } }); const left = val.filter(v => v === null).length; return `${left === 1 ? 'One card has' : left + ' cards have'} bounced back. The rest are right!`; }, reveal() { q.items.forEach((it, k) => { const c = root.querySelector(`[data-k="${k}"]`); zones[it.b].querySelector('.in').append(c); c.dataset.lock = 1; c.classList.add('yes'); }); } };
    },
    order(q, host, api) { return slots(q, host, api, 'order'); },
    build(q, host, api) { return slots(q, host, api, 'build'); },
    match(q, host, api) {
      const root = el('<div class="matcher"><div class="col l"></div><svg class="links" aria-hidden="true"></svg><div class="col r"></div></div>'), [L, svg, R] = root.children, val = {}, COL = ['#FF6B4A', '#23B5E8', '#38B86B', '#B15CFF', '#FFC21A']; let sel = null;
      const mk = (v, side) => { const b = el(`<button class="mt ${side}"><span>${esc(v)}</span></button>`); b.dataset.v = v; b.dataset.side = side; hold(b, { tap: () => tap(b), drop: (z) => { if (z && z.dataset.side !== side) { sel = null; link(side === 'l' ? b : z, side === 'l' ? z : b); } }, zones: () => [...root.querySelectorAll(side === 'l' ? '.mt.r' : '.mt.l')] }); return b; };
      q.left.forEach(v => L.append(mk(v, 'l'))); q.right.forEach(v => R.append(mk(v, 'r'))); host.append(root);
      const find = (side, v) => [...root.querySelectorAll('.mt.' + side)].find(b => b.dataset.v === v);
      const tap = b => { if (sel && sel.dataset.side !== b.dataset.side) { const [x, y] = b.dataset.side === 'r' ? [sel, b] : [b, sel]; sel.classList.remove('sel'); sel = null; link(x, y); return; } root.querySelectorAll('.sel').forEach(k => k.classList.remove('sel')); sel = sel === b ? null : b; if (sel) { b.classList.add('sel'); A.tap(2); } };
      const link = (x, y) => { for (const k in val) if (val[k] === y.dataset.v) delete val[k]; val[x.dataset.v] = y.dataset.v; A.tap(3 + Object.keys(val).length); draw(); api.change({ ...val }, Object.keys(val).length === q.pairs.length); };
      const draw = () => { if (!root.isConnected) return; const o = root.getBoundingClientRect(); svg.innerHTML = ''; root.querySelectorAll('.mt').forEach(b => { b.style.removeProperty('--m'); b.classList.remove('on'); }); q.left.forEach((v, i) => { if (!val[v]) return; const a = find('l', v), b = find('r', val[v]), p = a.getBoundingClientRect(), r = b.getBoundingClientRect(), c = COL[i % 5]; for (const k of [a, b]) { k.style.setProperty('--m', c); k.classList.add('on'); } const x1 = p.right - o.left, y1 = p.top + p.height / 2 - o.top, x2 = r.left - o.left, y2 = r.top + r.height / 2 - o.top, d = `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`; svg.innerHTML += `<path d="${d}" stroke="#16122B" stroke-width="13"/><path d="${d}" stroke="${c}" stroke-width="6"/>`; }); };
      const ro = new ResizeObserver(draw); ro.observe(root);
      return { wrong() { let n = 0; for (const [a, b] of q.pairs) if (val[a] !== b) { if (val[a]) { shake(find('l', a)); n++; } delete val[a]; } draw(); api.change({ ...val }, false); return `${q.pairs.length - n} of ${q.pairs.length} are right. Join the others again.`; }, reveal() { q.pairs.forEach(([a, b]) => { val[a] = b; }); draw(); root.querySelectorAll('.mt').forEach(b => { b.dataset.lock = 1; b.classList.add('yes'); }); } };
    },
    spell(q, host, api) { if (q.line) host.append(line(q.line)); return speller(q.answer, host, api); }
  };
  const line = s => { const [a, b] = s.split('{}'), n = el(`<p class="line">${fmt(a)}<span class="gap" aria-label="blank"></span>${fmt(b)}</p>`); return n; };

  /* slots that fill from left to right: used to order cards and to build words */
  function slots(q, host, api, mode) {
    const all = mode === 'order' ? q.items : q.parts, n = q.answer.length, tiny = q.letters || (mode === 'build' && all.every(p => p.length === 1)), glue = mode === 'build' && !q.sep && !tiny;
    const root = el(`<div class="slotter ${mode} ${tiny ? 'letters' : ''} ${glue ? 'glue' : ''} ${size(all)}">${q.ends ? `<div class="ends"><span>${esc(q.ends[0])}</span><i aria-hidden="true"></i><span>${esc(q.ends[1])}</span></div>` : ''}<div class="slots"></div><div class="tray"></div></div>`), S = root.querySelector('.slots'), tray = root.querySelector('.tray'), val = Array(n).fill(null), zones = val.map((_, i) => { const z = el(`<div class="slot" data-i="${i}"><b>${mode === 'order' ? i + 1 : ''}</b></div>`); S.append(z); return z; });
    const cards = all.map((v, k) => { const c = el(`<button class="chip">${esc(v)}</button>`); c.dataset.v = v; c.dataset.home = k; hold(c, { tap: () => { const at = val.indexOf(c); at >= 0 ? take(c) : put(c, val.indexOf(null)); }, drop: z => { if (!z || z === tray) take(c); else put(c, zones.indexOf(z)); }, zones: () => [...zones, tray] }); tray.append(c); return c; });
    const tell = () => api.change(val.filter(Boolean).map(c => c.dataset.v), val.every(Boolean));
    const take = c => { const i = val.indexOf(c); if (i >= 0) val[i] = null; tray.append(c); [...tray.children].sort((a, b) => a.dataset.home - b.dataset.home).forEach(k => tray.append(k)); A.tap(0); tell(); };
    const put = (c, i) => { if (i < 0) { shake(c); return; } const was = val.indexOf(c), other = val[i]; if (was >= 0) val[was] = null; if (other && other !== c) { if (was >= 0) { val[was] = other; zones[was].append(other); } else tray.append(other); } val[i] = c; zones[i].append(c); A.note(4 + i, .6); tell(); };
    host.append(root);
    return { wrong() { let k = 0; val.forEach((c, i) => { if (c && c.dataset.v !== q.answer[i]) { val[i] = null; tray.append(c); shake(c); k++; } }); tell(); const good = n - k; return good ? `${good} ${good === 1 ? 'piece is' : 'pieces are'} in the right place. Try the rest again.` : mode === 'order' ? 'Start with the card at the very beginning. Which one is it?' : 'Say the meaning again, then choose the first piece.'; }, reveal() { val.forEach((c, i) => { if (c) tray.append(c); val[i] = null; }); q.answer.forEach((a, i) => { const c = cards.find(k => k.dataset.v === a && !val.includes(k)); val[i] = c; zones[i].append(c); }); cards.forEach(c => { c.dataset.lock = 1; c.classList.add(val.includes(c) ? 'yes' : 'out'); }); } };
  }

  /* spelling: letter boxes, a colour-coded keyboard (vowels and consonants) and the real keyboard */
  const VOW = 'aeiou';
  function speller(word, host, api, opt = {}) {
    const L = word.split(''), isL = c => /[a-z]/i.test(c), val = L.map(c => isL(c) ? '' : c), fixed = L.map(c => !isL(c)), root = el('<div class="speller"><div class="boxes" aria-live="polite"></div><div class="keys" role="group" aria-label="Keyboard"></div></div>'), [boxes, keys] = root.children;
    const cell = L.map((c, i) => { const b = el(`<span class="box ${isL(c) ? '' : 'sym'}"></span>`); if (/\s/.test(c)) b.classList.add('space'); boxes.append(b); return b; });
    boxes.style.setProperty('--n', L.length); if (L.length > 12) boxes.classList.add('xl');
    const draw = () => { const cur = val.findIndex((v, i) => !v && !fixed[i]); cell.forEach((b, i) => { b.textContent = val[i] || (opt.show ? L[i] : ''); b.classList.toggle('ghost', !val[i] && !!opt.show); b.classList.toggle('fill', !!val[i]); b.classList.toggle('set', fixed[i] && isL(L[i])); b.classList.toggle('vow', VOW.includes(L[i].toLowerCase()) && !!val[i]); b.classList.toggle('cur', i === cur); }); api.change(val.join(''), cur < 0); };
    const type = k => { const i = val.findIndex((v, j) => !v && !fixed[j]); if (i < 0) return; if (opt.strict && k !== L[i].toLowerCase()) { shake(cell[i]); A.soft(); api.miss && api.miss(k, L[i]); return; } val[i] = L[i] === L[i].toUpperCase() ? k.toUpperCase() : k; A.note(3 + i % 9, .6); draw(); };
    const back = () => { for (let i = val.length - 1; i >= 0; i--) if (val[i] && !fixed[i]) { val[i] = ''; A.tap(0); break; } draw(); };
    for (const row of ['qwertyuiop', 'asdfghjkl', 'zxcvbnm⌫']) { const r = el('<div class="kr"></div>'); for (const k of row) { const b = el(`<button class="key ${k === '⌫' ? 'del' : VOW.includes(k) ? 'vowel' : ''}" ${k === '⌫' ? 'aria-label="Delete"' : ''}>${k}</button>`); b.onclick = () => k === '⌫' ? back() : type(k); r.append(b); } keys.append(r); }
    const onKey = e => { if (!root.isConnected) { removeEventListener('keydown', onKey); return; } if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (e.key === 'Backspace') { e.preventDefault(); back(); } else if (/^[a-z]$/i.test(e.key)) { type(e.key.toLowerCase()); } }; addEventListener('keydown', onKey);
    host.append(root); draw();
    return { vowels() { L.forEach((c, i) => { if (VOW.includes(c.toLowerCase())) { val[i] = c; fixed[i] = true; } else if (isL(c) && !fixed[i]) val[i] = ''; }); draw(); }, wrong() { let k = 0; val.forEach((v, i) => { if (!fixed[i] && v.toLowerCase() !== L[i].toLowerCase()) { val[i] = ''; shake(cell[i]); k++; } }); draw(); return `${k === 1 ? 'One letter needs' : k + ' letters need'} another look. The rest are right!`; }, reveal() { L.forEach((c, i) => { val[i] = c; }); draw(); cell.forEach(b => b.classList.add('yes')); keys.hidden = true; const g = host.querySelector('.gap'); if (g) { g.textContent = word; g.classList.add('full'); } } };
  }
  window.InkPlay = { KIND, el, esc, fmt, bare, hold, shake, speller, line, size };
})();
