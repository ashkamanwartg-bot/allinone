/* The lab runner. A lab is a picture made from a small state object on a 600 x 430 board: change the state and the picture follows.
   lab = { s: start state, draw(s, api), tap(s, key, arg, api), drag(s, key, x, y, api, arg), drop(s, api), tick(s, dt, api), after(s, api), pitch(s), ui: [...] } */
(function (root) {
  const GP = root.GP, NS = 'http://www.w3.org/2000/svg', copy = o => JSON.parse(JSON.stringify(o));

  GP.mount = (host, uiHost, lab, opt = {}) => {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lab'); svg.setAttribute('viewBox', '0 0 600 430'); host.appendChild(svg);
    const s = copy({ ...lab.s, ...(opt.state || {}) }); let dead = false, hold = null, last = null, run = 0, tw = 0; const ctl = [];

    const draw = () => {
      if (dead) return; const f = document.activeElement, key = f && svg.contains(f) ? f.getAttribute('data-t') : null;
      svg.innerHTML = lab.draw(s, api);
      if (key) { const e = [...svg.querySelectorAll('[data-t]')].find(x => x.getAttribute('data-t') === key); if (e) e.focus({ preventScroll: true }); }
      ctl.forEach(c => c.sync()); if (lab.pitch) { const p = lab.pitch(s); if (p !== last) { if (last !== null && p != null) GP.audio.note(p); last = p; } }
    };
    const commit = () => { if (dead) return; if (lab.after) { lab.after(s, api); draw(); } if (opt.onCommit) opt.onCommit(s, api); };
    const api = {
      s, svg, lab, redraw: draw, commit, off: !!opt.off, busy: false,
      set(p) { tw++; Object.assign(s, copy(p)); draw(); commit(); },
      /* glide numbers (and lists of numbers) to new values, then check the goal */
      async to(p, dur = .7, ease = 'io', quiet) {
        const me = ++tw, from = {}, num = v => typeof v === 'number', nums = v => Array.isArray(v) && v.length && v.every(num);
        for (const k in p) { if (num(p[k]) && num(s[k])) from[k] = s[k]; else if (nums(p[k]) && nums(s[k]) && p[k].length === s[k].length) from[k] = s[k].slice(); else s[k] = copy(p[k]); }
        await GP.tween(dur, t => { if (dead || me !== tw) return false; for (const k in from) s[k] = Array.isArray(from[k]) ? from[k].map((v, i) => v + (p[k][i] - v) * t) : from[k] + (p[k] - from[k]) * t; draw(); }, ease);
        if (dead || me !== tw) return; for (const k in from) s[k] = copy(p[k]); draw(); if (!quiet) commit();
      },
      say: t => opt.say && opt.say(t), destroy() { dead = true; cancelAnimationFrame(run); svg.remove(); if (uiHost) uiHost.innerHTML = ''; }
    };

    /* ---------- hands ---------- */
    const xy = e => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
    const doTap = key => { if (api.off || api.busy || !lab.tap) return; const [k, a] = key.split(':'); lab.tap(s, k, a != null && a !== '' && !isNaN(a) ? +a : a, api); if (!dead) { draw(); commit(); } };
    svg.addEventListener('pointerdown', e => {
      if (api.off || api.busy) return; const g = e.target.closest('[data-d]'), t = e.target.closest('[data-t]');
      if (g && lab.drag) { hold = g.getAttribute('data-d'); try { svg.setPointerCapture(e.pointerId); } catch { /* a made-up pointer in tests */ } svg.classList.add('holding'); GP.audio.tick(); tw++; e.preventDefault(); }
      else if (t) { e.preventDefault(); t.focus({ preventScroll: true }); doTap(t.getAttribute('data-t')); }
    });
    svg.addEventListener('pointermove', e => { if (!hold || api.off) return; const [x, y] = xy(e), [k, a] = hold.split(':'); lab.drag(s, k, GP.clamp(x, 0, 600), GP.clamp(y, 0, 430), api, a != null ? +a : a); draw(); });
    const drop = () => { if (!hold) return; hold = null; svg.classList.remove('holding'); GP.audio.snap(); if (lab.drop) lab.drop(s, api); draw(); commit(); };
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    svg.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const t = e.target.closest('[data-t]'); if (t) { e.preventDefault(); doTap(t.getAttribute('data-t')); } });

    /* ---------- controls beside the picture (they also make every lab work from the keyboard) ---------- */
    if (uiHost) {
      uiHost.innerHTML = '';
      (lab.ui || []).forEach(c => {
        const box = document.createElement('div'); let sync;
        if (c.b) {
          box.className = 'cbtn'; const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small'; box.append(b);
          b.onclick = async () => { if (api.off || api.busy || b.disabled) return; GP.audio.pop(); const r = c.go(s, api); if (r && r.then) { api.busy = true; draw(); await r; api.busy = false; if (dead) return; } draw(); commit(); };
          sync = () => { const t = typeof c.b === 'function' ? c.b(s) : c.b; if (b._t !== t) b.innerHTML = GP.fmt(b._t = t); b.disabled = api.busy || !!(c.no && c.no(s)); };
        } else if (c.step) {                                                    /* minus, value, plus */
          box.className = 'cstep'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', c.n); box.innerHTML = `<span class="cn">${GP.esc(c.n)}</span><button type="button" aria-label="Less: ${GP.esc(c.n)}">−</button><output></output><button type="button" aria-label="More: ${GP.esc(c.n)}">+</button>`;
          const [a, b] = box.querySelectorAll('button'), o = box.querySelector('output'), lo = c.min ?? 0, hi = c.max ?? 10; const mv = d => { if (api.off || api.busy) return; const v = GP.clamp(s[c.step] + d * (c.by || 1), lo, hi); if (v === s[c.step]) return; tw++; s[c.step] = v; GP.audio.pop(d > 0 ? 3 : 0); if (c.go) c.go(s, api); draw(); commit(); }; a.onclick = () => mv(-1); b.onclick = () => mv(1);
          sync = () => { const t = c.f ? c.f(s[c.step], s) : GP.n(s[c.step]); if (o._t !== t) o.innerHTML = GP.fmt(o._t = t); a.disabled = api.busy || s[c.step] <= lo; b.disabled = api.busy || s[c.step] >= hi; };
        } else if (c.seg) {
          box.className = 'cseg'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', c.n); box.innerHTML = `<span class="cn">${GP.esc(c.n)}</span>`; const row = document.createElement('div'); row.className = 'segs'; box.append(row);
          const bs = c.seg.map(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = GP.fmt(t); b.onclick = () => { if (api.off || api.busy) return; GP.audio.tick(); tw++; s[c.k] = v; if (c.go) c.go(s, api); draw(); commit(); }; row.append(b); return [b, v]; });
          sync = () => bs.forEach(([b, v]) => { b.setAttribute('aria-pressed', String(s[c.k] === v)); b.disabled = api.busy; });
        } else {
          box.className = 'csl'; const id = 'c' + Math.random().toString(36).slice(2, 8); box.innerHTML = `<label for="${id}"><span class="cn">${GP.esc(c.n)}</span><output></output></label><input id="${id}" type="range" min="${c.min}" max="${c.max}" step="${c.by || 1}">`;
          const i = box.querySelector('input'), o = box.querySelector('output'), get = c.get || (x => x[c.k]), put = c.put || ((x, v) => { x[c.k] = v; });
          i.oninput = () => { if (api.off || api.busy) return; tw++; put(s, +i.value); if (c.go) c.go(s, api); draw(); }; i.onchange = () => { if (!api.off) commit(); };
          sync = () => { const v = get(s); if (document.activeElement !== i || +i.value !== v) i.value = v; const t = c.f ? c.f(v, s) : GP.n(Math.round(v * 100) / 100); if (o._t !== t) o.innerHTML = GP.fmt(o._t = t); i.style.setProperty('--p', 100 * (v - c.min) / (c.max - c.min) + '%'); i.disabled = api.busy; };
        }
        const base = sync; ctl.push({ sync: () => { const show = !c.on || !!c.on(s); if (box.hidden === show) box.hidden = !show; if (show) base(); } }); uiHost.append(box);
      });
    }
    draw();
    if (lab.tick) { let t0 = performance.now(); const loop = now => { if (dead) return; let ch = false; const dt = Math.min(.04, (now - t0) / 1000); t0 = now; for (let i = 0; i < (GP.fast ? 25 : 1); i++) ch = lab.tick(s, GP.fast ? .03 : dt, api) || ch; if (ch) { draw(); if (ch === 'check') commit(); } run = requestAnimationFrame(loop); }; run = requestAnimationFrame(loop); }
    return api;
  };

  /* a still picture of a lab */
  GP.still = (lab, state) => lab.draw(copy({ ...lab.s, ...state }), { s: {}, still: true }).replace(/ tabindex="0"/g, '').replace(/ role="button"/g, '').replace(/ data-[td]="[^"]*"/g, '');
})(window);
