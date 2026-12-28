/* The lab runner. A lab is a picture made from a small state object: change the state and the picture follows.
   lab = { s: start state, draw(s, W, H, api), tap(s, key, arg, api), drag(s, key, x, y, W, H, api), tick(s, dt, api), after(s, api), pitch(s), ui: [...] } */
(function (root) {
  const AL = root.AL, NS = 'http://www.w3.org/2000/svg', copy = o => JSON.parse(JSON.stringify(o));

  AL.mount = (host, uiHost, lab, opt = {}) => {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lab'); host.appendChild(svg);
    const s = copy({ ...lab.s, ...(opt.state || {}) }); let W = 1, H = 1, dead = false, hold = null, last = null, run = 0, tw = 0; const ctl = [];

    const draw = () => {
      if (dead) return; const f = document.activeElement, key = f && svg.contains(f) ? f.getAttribute('data-t') : null;
      svg.innerHTML = lab.draw(s, W, H, api);
      if (key) { const e = [...svg.querySelectorAll('[data-t]')].find(x => x.getAttribute('data-t') === key); if (e) e.focus({ preventScroll: true }); }
      ctl.forEach(c => c.sync()); if (lab.pitch) { const p = lab.pitch(s); if (p !== last) { if (last !== null && p != null) AL.audio.note(p); last = p; } }
    };
    const commit = () => { if (dead) return; if (lab.after) { lab.after(s, api); draw(); } if (opt.onCommit) opt.onCommit(s, api); };
    const api = {
      s, svg, get W() { return W; }, get H() { return H; }, redraw: draw, commit, off: false, busy: false,
      set(p) { tw++; Object.assign(s, copy(p)); draw(); commit(); },
      /* glide numbers (and lists of numbers) to new values, then check the goal */
      async to(p, dur = .7, ease = 'io', quiet) {
        const me = ++tw, from = {}, num = v => typeof v === 'number', nums = v => Array.isArray(v) && v.length && v.every(num);
        for (const k in p) { if (num(p[k]) && num(s[k])) from[k] = s[k]; else if (nums(p[k]) && nums(s[k]) && p[k].length === s[k].length) from[k] = s[k].slice(); else s[k] = copy(p[k]); }
        await AL.tween(dur, t => { if (dead || me !== tw) return false; for (const k in from) s[k] = Array.isArray(from[k]) ? from[k].map((v, i) => v + (p[k][i] - v) * t) : from[k] + (p[k] - from[k]) * t; draw(); }, ease);
        if (dead || me !== tw) return; for (const k in from) s[k] = copy(p[k]); draw(); if (!quiet) commit();
      },
      say: t => opt.say && opt.say(t), destroy() { dead = true; cancelAnimationFrame(run); ro.disconnect(); svg.remove(); if (uiHost) uiHost.innerHTML = ''; }
    };

    /* ---------- hands ---------- */
    const xy = e => { const b = svg.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
    const doTap = key => { if (api.off || !lab.tap) return; const [k, a] = key.split(':'); lab.tap(s, k, a != null && a !== '' && !isNaN(a) ? +a : a, api); if (!dead) { draw(); commit(); } };
    svg.addEventListener('pointerdown', e => {
      if (api.off) return; const g = e.target.closest('[data-d]'), t = e.target.closest('[data-t]');
      if (g && lab.drag) { hold = g.getAttribute('data-d'); try { svg.setPointerCapture(e.pointerId); } catch { /* a made-up pointer in tests */ } svg.classList.add('holding'); AL.audio.tick(); tw++; e.preventDefault(); }
      else if (t) { e.preventDefault(); t.focus({ preventScroll: true }); doTap(t.getAttribute('data-t')); }
    });
    svg.addEventListener('pointermove', e => { if (!hold || api.off) return; const [x, y] = xy(e), [k, a] = hold.split(':'); lab.drag(s, k, x, y, W, H, api, a != null ? +a : a); draw(); });
    const drop = () => { if (!hold) return; hold = null; svg.classList.remove('holding'); AL.audio.snap(); if (lab.drop) lab.drop(s, api); draw(); commit(); };
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    svg.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const t = e.target.closest('[data-t]'); if (t) { e.preventDefault(); doTap(t.getAttribute('data-t')); } });

    /* ---------- controls beside the picture (they also make every lab work from the keyboard) ---------- */
    if (uiHost) {
      uiHost.innerHTML = '';
      (lab.ui || []).forEach(c => {
        const box = document.createElement('div'); let sync;
        if (c.b) {
          box.className = 'cbtn'; const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small'; box.append(b);
          b.onclick = async () => { if (api.off || b.disabled) return; AL.audio.pop(); const r = c.go(s, api); if (r && r.then) { api.busy = true; draw(); await r; api.busy = false; if (dead) return; } draw(); commit(); };
          sync = () => { const t = typeof c.b === 'function' ? c.b(s) : c.b; if (b._t !== t) b.innerHTML = AL.fmt(b._t = t); b.disabled = api.busy || !!(c.no && c.no(s)); };
        } else if (c.seg) {
          box.className = 'cseg'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', c.n); box.innerHTML = `<span class="cn">${AL.esc(c.n)}</span>`; const row = document.createElement('div'); row.className = 'segs'; box.append(row);
          const bs = c.seg.map(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = AL.fmt(t); b.onclick = () => { if (api.off || api.busy) return; AL.audio.tick(); tw++; s[c.k] = v; if (c.go) c.go(s, api); draw(); commit(); }; row.append(b); return [b, v]; });
          sync = () => bs.forEach(([b, v]) => b.setAttribute('aria-pressed', String(s[c.k] === v)));
        } else {
          box.className = 'csl'; const id = 'c' + Math.random().toString(36).slice(2, 8); box.innerHTML = `<label for="${id}"><span class="cn">${AL.esc(c.n)}</span><output></output></label><input id="${id}" type="range" min="${c.min}" max="${c.max}" step="${c.step || 1}">`;
          const i = box.querySelector('input'), o = box.querySelector('output'); const get = c.get || (x => x[c.k]), put = c.put || ((x, v) => { x[c.k] = v; });
          i.oninput = () => { if (api.off) return; tw++; put(s, +i.value); if (c.go) c.go(s, api); draw(); }; i.onchange = () => { if (!api.off) commit(); };
          sync = () => { const v = get(s); if (document.activeElement !== i || +i.value !== v) i.value = v; const t = c.f ? c.f(v, s) : AL.n(Math.round(v * 100) / 100); if (o.textContent !== t) o.textContent = t; i.style.setProperty('--p', 100 * (v - c.min) / (c.max - c.min) + '%'); i.disabled = api.busy; };
        }
        const base = sync; ctl.push({ sync: () => { const show = !c.on || c.on(s); if (box.hidden === show) box.hidden = !show; if (show) base(); } }); uiHost.append(box);
      });
    }

    /* ---------- size and time ---------- */
    const fit = () => { const w = Math.round(host.clientWidth), h = Math.round(host.clientHeight); if (w < 20 || h < 20 || (w === W && h === H)) return; W = w; H = h; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H); draw(); };
    const ro = new ResizeObserver(fit); ro.observe(host); fit();
    if (lab.tick) { let t0 = performance.now(); const loop = now => { if (dead) return; let ch = false; const dt = Math.min(.04, (now - t0) / 1000); t0 = now; for (let i = 0; i < (AL.fast ? 25 : 1); i++) ch = lab.tick(s, AL.fast ? .03 : dt, api) || ch; if (ch) { draw(); if (ch === 'check') commit(); } run = requestAnimationFrame(loop); }; run = requestAnimationFrame(loop); }
    return api;
  };

  /* a still picture of a lab, for rule cards */
  AL.still = (lab, state, W, H) => `<svg viewBox="0 0 ${W} ${H}" class="lab still" aria-hidden="true">${lab.draw(copy({ ...lab.s, ...state }), W, H, { s: {}, still: true }).replace(/ tabindex="0"/g, '').replace(/ role="button"/g, '')}</svg>`;
})(window);
