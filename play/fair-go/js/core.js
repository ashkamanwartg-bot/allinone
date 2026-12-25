/* Fair Go! Small helpers used everywhere.
   This file and questions.js also run in Node, so the tests can check every question. */
(function (root) {
  'use strict';
  const F = root.Fair = root.Fair || {};
  F.INK = '#1A1446';

  /* ---------- seeded random numbers: the same set number always gives the same questions ---------- */
  F.rng = function (seed) {
    let h = 1779033703;
    for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = 0; i < 5; i++) r();
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = list => list[Math.floor(r() * list.length)];
    r.chance = p => r() < p;
    r.shuffle = list => { const o = list.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    return r;
  };

  /* ---------- saving ---------- */
  F.load = (key, base) => { try { return Object.assign(base, JSON.parse(root.localStorage.getItem(key)) || {}); } catch (e) { return base; } };
  F.save = (key, v) => { try { root.localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked: play on without saving */ } };
  F.KEY = 'fairgo-v1';
  F.progress = () => F.load(F.KEY, { stops: {}, hard: {}, log: [], tricky: [], seen: {}, cur: null, points: 0, days: [], words: {} });

  /* ---------- time and motion ---------- */
  F.fast = false;   // the tests switch every animation off
  F.calm = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const EASE = {
    line: t => t, out: t => 1 - (1 - t) ** 3, inout: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2,
    back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2
  };
  F.tween = (ms, step, ease = 'out') => new Promise(done => {
    if (F.fast || ms <= 0) { step(1); done(); return; }
    const t0 = performance.now(); let over = false;
    const end = () => { if (over) return; over = true; clearTimeout(late); step(1); done(); };
    const tick = now => { if (over) return; const t = Math.min(1, Math.max(0, (now - t0) / ms)); if (t < 1) { step(EASE[ease](t)); requestAnimationFrame(tick); } else end(); };
    const late = setTimeout(end, ms + 350);   // a hidden page draws no frames, so finish anyway
    requestAnimationFrame(tick);
  });
  F.wait = ms => F.fast ? Promise.resolve() : new Promise(r => setTimeout(r, ms));

  /* ---------- page helpers ---------- */
  F.$ = (s, from) => (from || document).querySelector(s);
  F.$$ = (s, from) => [...(from || document).querySelectorAll(s)];
  F.el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  F.svg = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; return g.firstElementChild; };
  F.pop = (node, cls, ms = 700) => { if (!node) return; node.classList.remove(cls); void node.getBoundingClientRect(); node.classList.add(cls); setTimeout(() => node.classList.remove(cls), ms); };
  F.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  F.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* the biggest square size that lets n squares fit in w by h */
  F.pack = function (n, w, h, max = 999) {
    let best = { s: 0, cols: 1, rows: 1 }; n = Math.max(1, n);
    for (let c = 1; c <= n; c++) { const rows = Math.ceil(n / c), s = Math.min(w / c, h / rows, max); if (s > best.s + .01) best = { s, cols: c, rows }; }
    return best;
  };
  /* the best grid of cells for n boxes, each wanting width / height near `ratio` */
  F.grid = function (n, w, h, ratio) {
    let best = null;
    for (let c = 1; c <= n; c++) { const rows = Math.ceil(n / c), cw = w / c, ch = h / rows, s = Math.min(cw / ratio, ch); const waste = (c * rows - n) * .02; if (!best || s * (1 - waste) > best.v) best = { v: s * (1 - waste), cols: c, rows, cw, ch }; }
    return best;
  };

  if (typeof module !== 'undefined') module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
