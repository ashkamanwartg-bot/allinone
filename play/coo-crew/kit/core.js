/* Coo Crew kit: small helpers that every app uses.
   This file and the puzzles.js files also run in Node, so the tests can check every puzzle. */
(function (root) {
  'use strict';
  const K = root.Coo = root.Coo || {};
  K.apps = K.apps || {};       // puzzle makers, one per app (no screen code)
  K.scenes = K.scenes || {};   // what each app draws
  K.INK = '#231B3B';

  /* ---------- seeded random numbers: the same set number always gives the same puzzles ---------- */
  K.rng = function (seed) {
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
  /* try random puzzles until one passes every test */
  K.search = function (seed, make, tries = 4000) {
    for (let k = 0; k < tries; k++) { const p = make(K.rng(seed + '#' + k), k); if (p) return p; }
    throw new Error('No puzzle found for ' + seed);
  };
  K.levelOf = i => i < 3 ? 'easy' : i < 6 ? 'medium' : 'hard';
  K.PER = 8;        // puzzles in a mission
  K.RULE_AT = 2;    // the rule is named after this puzzle

  /* ---------- moving around a grid (Rooftop Run and Bug Bakery) ---------- */
  const D = { U: [0, -1], R: [1, 0], D: [0, 1], L: [-1, 0] }, ORDER = ['U', 'R', 'D', 'L'];
  K.DIRS = D; K.turn = (d, by) => ORDER[(ORDER.indexOf(d) + by + 4) % 4];
  /* b = {w, h, gaps:['x,y'], cats:[...], start:[x,y], face} ; prog = ['U','R'] or ['F','TL','TR'] */
  K.walk = function (b, prog) {
    let [x, y] = b.start, face = b.face || 'R'; const path = [{ x, y, face }], got = [];
    const pick = () => { const k = x + ',' + y; if ((b.letters || []).includes(k) && !got.includes(k)) got.push(k); };
    pick();
    for (let i = 0; i < prog.length; i++) {
      const c = prog[i];
      if (c === 'TL' || c === 'TR') { face = K.turn(face, c === 'TL' ? -1 : 1); path.push({ x, y, face, turn: c }); continue; }
      const d = c === 'F' ? face : c; if (c !== 'F') face = d;
      const nx = x + D[d][0], ny = y + D[d][1], k = nx + ',' + ny;
      const bad = nx < 0 || ny < 0 || nx >= b.w || ny >= b.h ? 'edge' : (b.gaps || []).includes(k) ? 'gap' : (b.cats || []).includes(k) ? 'cat' : null;
      if (bad) return { path, bad, at: i, to: { x: nx, y: ny }, end: [x, y], got };
      x = nx; y = ny; path.push({ x, y, face }); pick();
    }
    return { path, bad: null, end: [x, y], face, got };
  };
  /* shortest program from a state to the goal, picking up every letter */
  K.route = function (b, from) {
    const L = b.letters || [], full = (1 << L.length) - 1, rel = !!b.rel;
    const s = from || { x: b.start[0], y: b.start[1], face: b.face || 'R', got: [] };
    const m0 = L.reduce((m, k, i) => m | ((s.got || []).includes(k) || k === s.x + ',' + s.y ? 1 << i : 0), 0);
    const key = q => q.x + ',' + q.y + ',' + (rel ? q.f : '') + ',' + q.m;
    let queue = [{ x: s.x, y: s.y, f: s.face, m: m0, p: [] }]; const seen = new Set([key(queue[0])]);
    const ok = (x, y) => x >= 0 && y >= 0 && x < b.w && y < b.h && !(b.gaps || []).includes(x + ',' + y) && !(b.cats || []).includes(x + ',' + y);
    while (queue.length) {
      const next = [];
      for (const q of queue) {
        if (q.x === b.goal[0] && q.y === b.goal[1] && q.m === full) return q.p;
        const moves = rel ? ['F', 'TL', 'TR'] : ORDER;
        for (const c of moves) {
          let n;
          if (c === 'TL' || c === 'TR') n = { ...q, f: K.turn(q.f, c === 'TL' ? -1 : 1) };
          else { const d = c === 'F' ? q.f : c, x = q.x + D[d][0], y = q.y + D[d][1]; if (!ok(x, y)) continue; const j = L.indexOf(x + ',' + y); n = { x, y, f: d, m: j < 0 ? q.m : q.m | (1 << j) }; }
          n.p = q.p.concat(c); const k = key(n); if (seen.has(k)) continue; seen.add(k); next.push(n);
        }
      }
      queue = next;
    }
    return null;
  };

  /* ---------- saving ---------- */
  K.load = (key, base) => { try { return Object.assign(base, JSON.parse(root.localStorage.getItem(key)) || {}); } catch (e) { return base; } };
  K.save = (key, v) => { try { root.localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked: play on without saving */ } };
  K.progress = id => K.load('coo-' + id, { missions: {}, log: [], seen: {}, tricky: [], cur: null, crumbs: 0 });

  /* ---------- time and motion ---------- */
  K.fast = false;   // the tests switch every animation off
  K.slow = 1;       // the turtle button makes this 2.4
  K.calm = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const EASE = {
    line: t => t, out: t => 1 - (1 - t) ** 3, in: t => t * t * t, inout: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2,
    back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
    bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }
  };
  K.tween = (ms, step, ease = 'out') => new Promise(done => {
    if (K.fast || ms <= 0) { step(1); done(); return; }
    const t0 = performance.now(), len = ms * K.slow; let over = false;
    const end = () => { if (over) return; over = true; clearTimeout(late); step(1); done(); };
    const tick = now => { if (over) return; const t = Math.min(1, Math.max(0, (now - t0) / len)); if (t < 1) { step(EASE[ease](t)); requestAnimationFrame(tick); } else end(); };
    const late = setTimeout(end, len + 350);   // a hidden page draws no frames, so finish anyway
    requestAnimationFrame(tick);
  });
  K.wait = ms => K.fast ? Promise.resolve() : new Promise(r => setTimeout(r, ms * K.slow));

  /* ---------- page helpers ---------- */
  K.$ = (s, from) => (from || document).querySelector(s);
  K.$$ = (s, from) => [...(from || document).querySelectorAll(s)];
  K.el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  K.svg = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; return g.firstElementChild; };
  K.pop = (node, cls, ms = 700) => { if (!node) return; node.classList.remove(cls); void node.getBoundingClientRect(); node.classList.add(cls); setTimeout(() => node.classList.remove(cls), ms); };
  K.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /* Drag anything, with a tap as the simple way to do the same job.
     o = { ghost: node => clone, start, move(x, y), drop(x, y), tap } */
  K.drag = function (node, o) {
    node.style.touchAction = o.touch || 'none';
    node.addEventListener('pointerdown', e => {
      if (e.button || node.disabled || (o.can && !o.can())) return;
      const x0 = e.clientX, y0 = e.clientY, box = node.getBoundingClientRect(); let on = false, ghost = null;
      const move = ev => {
        if (ev.pointerId !== e.pointerId) return;
        const dx = ev.clientX - x0, dy = ev.clientY - y0;
        if (!on && Math.hypot(dx, dy) > 8) {
          on = true; node.classList.add('lifting'); if (o.start) o.start();
          if (o.ghost !== false) { ghost = (o.ghost || (n => n.cloneNode(true)))(node); ghost.classList.add('flying'); ghost.removeAttribute('id'); Object.assign(ghost.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' }); document.body.append(ghost); }
        }
        if (on) { ev.preventDefault(); if (ghost) ghost.style.transform = `translate(${dx}px,${dy}px) rotate(3deg) scale(1.08)`; if (o.move) o.move(ev.clientX, ev.clientY); }
      };
      const end = ev => {
        if (ev.pointerId !== e.pointerId) return;
        removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
        node.classList.remove('lifting'); if (ghost) ghost.remove();
        if (on) { node.dataset.dragged = '1'; setTimeout(() => { delete node.dataset.dragged; }, 60); if (o.drop) o.drop(ev.type === 'pointercancel' ? -1 : ev.clientX, ev.type === 'pointercancel' ? -1 : ev.clientY); }
      };
      addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    });
    if (o.tap) node.addEventListener('click', e => { if (node.dataset.dragged || (o.can && !o.can())) return; o.tap(e); });
  };
  K.over = (x, y, node, pad = 0) => { if (!node) return false; const r = node.getBoundingClientRect(); return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad; };

  if (typeof module !== 'undefined') module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
