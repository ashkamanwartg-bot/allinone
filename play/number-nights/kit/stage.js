/* Number Nights kit — the stage: one big canvas that follows the learner from screen to screen.
   Each night supplies scenes: { name: { enter(S, s, old), draw(S, g, W, H, s), down/move/up(S, s, x, y), say(s) } }
   and a backdrop(S, g, W, H) that paints the whole canvas behind them. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, out = t => 1 - (1 - t) ** 3, back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  class Stage {
    constructor(night) {
      this.N = night; this.scenes = night.scenes; this.look = Object.assign({ font: 'system-ui', text: 'system-ui', ink: '#222', fill: '#fff', big: '#fff', edge: '#222', pop: ['#ff5c8f', '#ffd02e', '#2bd4c4', '#62c6ff'] }, night.look);
      this.el = document.createElement('div'); this.el.className = 'stage'; this.cv = document.createElement('canvas'); this.cv.setAttribute('role', 'img'); this.el.append(this.cv); this.g = this.cv.getContext('2d');
      this.s = { c: 'none' }; this.tok = 0; this.t = 0; this.last = performance.now(); this.jobs = []; this.parts = []; this.R = { x: 0, y: 0, w: 300, h: 200 }; this.onTick = () => {}; this.dpr = 1;
      const ro = new ResizeObserver(() => this.size()); ro.observe(this.cv); this.ro = ro;
      const at = e => { const b = this.cv.getBoundingClientRect(), k = b.width / (this.cw || b.width) || 1; return [(e.clientX - b.left) / k - this.R.x, (e.clientY - b.top) / k - this.R.y]; };
      this.cv.addEventListener('pointerdown', e => { const c = this.scenes[this.s.c]; if (!c || !c.down) return; const p = at(e); if (c.down(this, this.s, ...p) !== false) { this.held = true; try { this.cv.setPointerCapture(e.pointerId); } catch (x) { /* synthetic event */ } } });
      this.cv.addEventListener('pointermove', e => { const c = this.scenes[this.s.c]; if (!c) return; const p = at(e); if (this.held && c.move) c.move(this, this.s, ...p); else if (c.hover) c.hover(this, this.s, ...p); });
      for (const k of ['pointerup', 'pointercancel']) this.cv.addEventListener(k, e => { if (!this.held) return; this.held = false; const c = this.scenes[this.s.c]; if (c && c.up) c.up(this, this.s, ...at(e)); });
      const loop = () => { cancelAnimationFrame(this.raf); clearTimeout(this.tm); this.frame(); this.raf = requestAnimationFrame(loop); this.tm = setTimeout(loop, 250); }; loop();
    }
    get still() { return calm.matches; }
    /* hole: the part of the page that is free for the picture. In float layouts the canvas is larger than the hole. */
    mount(box, hole) { if (this.el.parentNode !== box) box.prepend(this.el); if (this.hole) this.ro.unobserve(this.hole); this.hole = hole || null; if (hole) this.ro.observe(hole); this.size(); }
    size() {
      const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; const d = Math.min(devicePixelRatio || 1, 2);
      if (this.cw !== w || this.ch !== h || this.dpr !== d) { this.cw = w; this.ch = h; this.dpr = d; this.cv.width = w * d; this.cv.height = h * d; }
      if (this.hole && this.hole.isConnected) { const a = this.cv.getBoundingClientRect(), b = this.hole.getBoundingClientRect(), k = a.width / w || 1; this.R = { x: (b.left - a.left) / k, y: (b.top - a.top) / k, w: b.width / k, h: b.height / k }; } else this.R = { x: 0, y: 0, w, h };
      const c = this.scenes[this.s.c]; if (c && c.resize) c.resize(this, this.s); this.dirty = true;
    }
    /* run a picture command. Resolves when its entrance has finished; never resolves if another picture replaces it */
    async run(cmd) {
      if (!cmd) return; const old = this.s; this.tok++; this.jobs = []; this.held = false; const c = this.scenes[cmd.c] || BUILT[cmd.c]; if (!c) throw Error('No scene called ' + cmd.c);
      this.s = Object.assign({ born: this.t }, cmd); this.cv.setAttribute('aria-label', c.say ? c.say(this.s) : String(cmd.t || cmd.c)); if (c.enter) await c.enter(this, this.s, old);
    }
    stop() { this.tok++; this.jobs = []; this.held = false; }
    anim(ms, fn, e = ease) { if (this.still) ms = 1; return new Promise(ok => this.jobs.push({ t: 0, d: Math.max(1, ms), fn: x => fn(e(x), x), ok })); }
    wait(ms) { return this.anim(this.still ? Math.min(ms, 60) : ms, () => {}); }
    age(s) { return this.still ? 99 : this.t - (s || this.s).born; }
    frame() {
      const now = performance.now(), real = Math.min(.4, (now - this.last) / 1000), dt = Math.min(.04, real); this.last = now; this.t += real; this.dt = dt;
      if (this.jobs.length) { const run = this.jobs, k = this.tok, done = []; for (const j of run) { if (k !== this.tok) return; j.t += real * 1000; const x = Math.min(1, j.t / j.d); j.fn(x); if (x >= 1) done.push(j); } this.jobs = this.jobs.filter(j => !done.includes(j)); done.forEach(j => j.ok()); }
      if (!this.cv.isConnected || !this.cw) return; const g = this.g, c = this.scenes[this.s.c] || BUILT[this.s.c]; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round';
      g.save(); this.N.backdrop(this, g, this.cw, this.ch); g.restore(); if (c && c.draw) { g.save(); g.translate(this.R.x, this.R.y); c.draw(this, g, this.R.w, this.R.h, this.s); g.restore(); }
      this.parts = this.parts.filter(p => (p.l -= dt * 1.1) > 0); for (const p of this.parts) { p.vy += 640 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r += dt * p.w); g.globalAlpha = Math.min(1, p.l * 2); g.fillStyle = p.c; this.N.bit ? this.N.bit(g, p.s) : g.fillRect(-p.s, -p.s * .6, p.s * 2, p.s * 1.2); g.restore(); }
    }
    cheer(x, y, n = 40) { if (this.still) return; const X = this.R.x + (x === undefined ? this.R.w / 2 : x), Y = this.R.y + (y === undefined ? this.R.h / 2 : y); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 120 + Math.random() * 330; this.parts.push({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 170, r: a, w: (Math.random() - .5) * 14, l: 1, s: 4 + Math.random() * 6, c: this.look.pop[i % this.look.pop.length] }); } }

    /* ---------- drawing helpers ---------- */
    rr(x, y, w, h, r = 12) { const g = this.g; r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    poly(p, close = true) { const g = this.g; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); }
    paint(fill, stroke, w) { const g = this.g; if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.stroke(); } }
    disc(x, y, r, fill, stroke, w) { const g = this.g; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); this.paint(fill, stroke, w); }
    /* o: { max: width to fit, fill, edge, lw, font, align, wt } */
    text(t, x, y, px, o = {}) {
      const g = this.g, L = this.look, f = o.font || L.font, wt = o.wt || L.wt || 400; t = String(t); g.font = `${wt} ${px}px ${f}`; if (o.max) { const w = g.measureText(t).width; if (w > o.max) { px *= o.max / w; g.font = `${wt} ${px}px ${f}`; } }
      g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; const e = o.edge === undefined ? null : o.edge; if (e) { g.strokeStyle = e; g.lineWidth = o.lw || px * .18; g.strokeText(t, x, y + px * .04); } g.fillStyle = o.fill || L.ink; g.fillText(t, x, y + px * .04); return px;
    }
    /* words set as large as possible in a box, on one or two lines */
    big(t, x, y, w, h, o = {}) {
      const g = this.g, L = this.look, f = o.font || L.font, wt = o.wt || L.wt || 400; t = String(t); g.font = `${wt} 100px ${f}`; const m = s => g.measureText(s).width, ws = t.split(' '); let lines = [t], best = Math.min(100 * w / m(t), h * .9);
      if (ws.length > 2) for (let i = 1; i < ws.length; i++) { if (ws.includes('=') ? ws[i] !== '=' : /^[+−×÷]$/.test(ws[i - 1])) continue; const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), z = Math.min(100 * w / Math.max(m(a), m(b)), h * .44); if (z > best) { best = z; lines = [a, b]; } }
      const z = Math.min(best, o.cap || 260); lines.forEach((l, i) => this.text(l, x, y + (i - (lines.length - 1) / 2) * z * 1.08, z, Object.assign({ fill: L.big, edge: L.edge }, o, { max: 0 }))); return z;
    }
  }
  /* scenes that every night gets */
  const BUILT = {
    none: { draw() {} },
    big: { enter: (S, s) => { s.k = 0; return S.anim(380, t => { s.k = t; }, back); }, draw(S, g, W, H, s) { g.translate(W / 2, H / 2); g.scale(Math.max(.05, s.k), Math.max(.05, s.k)); S.big(s.t, 0, 0, W * .88, H * .62); }, say: s => s.t }
  };
  window.NStage = { Stage, TAU, lerp, clamp, ease, out, back, rnd };
})();
