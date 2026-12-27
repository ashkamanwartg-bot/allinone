/* Block Party. Small helpers used everywhere.
   This file, curriculum.js, questions.js and lessons.js also run in Node, so the tests can check every question. */
(function (root) {
  'use strict';
  const BP = root.BP = root.BP || {};
  BP.INK = '#33190F';

  /* ---------- seeded random numbers: the same set number always gives the same questions ---------- */
  BP.rng = function (seed) {
    let h = 1779033703;
    for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = 0; i < 5; i++) r();
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = list => list[Math.floor(r() * list.length)];
    r.chance = p => r() < p;
    r.shuffle = list => { const o = list.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    r.some = (list, n) => r.shuffle(list).slice(0, n);
    return r;
  };

  /* ---------- saving: every child has their own record, all of it only in this browser ---------- */
  const KEY = BP.KEY = 'blockparty-v1';
  BP.load = (key, base) => { try { return Object.assign(base, JSON.parse(root.localStorage.getItem(key)) || {}); } catch (e) { return base; } };
  BP.save = (key, v) => { try { root.localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } };
  BP.newKid = (name, face) => ({ id: 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, face, made: Date.now(), les: {}, ch: {}, mix: {}, log: [], tricky: [], sets: {}, last: null, words: {}, days: [], right: 0 });
  BP.db = () => BP.load(KEY, { cur: null, kids: [] });
  BP.kid = d => d.kids.find(k => k.id === d.cur) || null;
  BP.today = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- time and motion ---------- */
  BP.fast = false;   // the tests switch every animation off
  BP.calm = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const EASE = {
    line: t => t, out: t => 1 - (1 - t) ** 3, inout: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2,
    back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2
  };
  BP.tween = (ms, step, ease = 'out') => new Promise(done => {
    if (BP.fast || ms <= 0) { step(1); done(); return; }
    const t0 = performance.now(); let over = false;
    const end = () => { if (over) return; over = true; clearTimeout(late); step(1); done(); };
    const tick = now => { if (over) return; const t = Math.min(1, Math.max(0, (now - t0) / ms)); if (t < 1) { step(EASE[ease](t)); requestAnimationFrame(tick); } else end(); };
    const late = setTimeout(end, ms + 350);   // a hidden page draws no frames, so finish anyway
    requestAnimationFrame(tick);
  });
  BP.wait = ms => BP.fast ? Promise.resolve() : new Promise(r => setTimeout(r, ms));

  /* ---------- page helpers ---------- */
  BP.$ = (s, from) => (from || document).querySelector(s);
  BP.$$ = (s, from) => [...(from || document).querySelectorAll(s)];
  BP.el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  BP.svg = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; return g.firstElementChild; };
  BP.bump = (node, cls, ms = 700) => { if (!node) return; node.classList.remove(cls); void node.getBoundingClientRect(); node.classList.add(cls); setTimeout(() => node.classList.remove(cls), ms); };
  BP.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  BP.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* the biggest square size that lets n squares fit in w by h */
  BP.pack = function (n, w, h, max = 999) {
    let best = { s: 0, cols: 1, rows: 1 }; n = Math.max(1, n);
    for (let c = 1; c <= n; c++) { const rows = Math.ceil(n / c), s = Math.min(w / c, h / rows, max); if (s > best.s + .01) best = { s, cols: c, rows }; }
    return best;
  };
  /* centres for n squares packed in a box */
  BP.spots = function (n, x, y, w, h, max = 999) {
    const g = BP.pack(n, w, h, max), out = [], W = g.cols * g.s, H = g.rows * g.s;
    for (let i = 0; i < n; i++) { const r = Math.floor(i / g.cols), inRow = r === g.rows - 1 ? n - r * g.cols : g.cols; out.push({ x: x + (w - W) / 2 + ((i % g.cols) + .5 + (g.cols - inRow) / 2) * g.s, y: y + (h - H) / 2 + (r + .5) * g.s, s: g.s }); }
    return out;
  };

  if (typeof module !== 'undefined') module.exports = BP;
})(typeof window !== 'undefined' ? window : globalThis);
