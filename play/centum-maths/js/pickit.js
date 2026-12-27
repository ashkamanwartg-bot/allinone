/* Centum: moving pictures for the written answers. One scene per question, one new part per line of the answer */
(() => {
'use strict';
const { G, ease, lerp } = STAGE, { COL, clamp } = C, { yellow: Yl, pink: P_, teal: Te, indigo: In, orange: Or, ink: K } = COL, pi = Math.PI;
const Ly = '#FFE79A', Lm = '#BFF1EA', Lr = '#FFD3E3', Ll = '#DAD6FF', Lp = '#FFDDC2';
const PICS = {};
/* P(id, [x0, x1, y0, y1, {eq, box}], axes or 0, [parts at the start], [parts of line 1], [parts of line 2], …) */
const P = (id, view, ax, base, ...steps) => { PICS[id] = { view, ax, base, steps }; };
const CLR = { clr: 1 }, NEW = { clr: 3 }, VW = (v, ax = 0) => ({ clr: 2, v, ax });   /* first in a line: CLR wipes what the earlier lines drew, NEW wipes the start and the axes too, VW also changes the view */
const live = f => { f.live = 1; return f; };
const neg = s => String(s).replace(/-/g, '−');
const fit = (g, s, z, room, pop) => { g.c.font = `${pop ? 800 : 700} ${g.f}px ${pop ? 'Bangers,' : ''}'Baloo 2',sans-serif`; const w = Math.max(...String(s).split('\n').map(l => g.c.measureText(l).width)); return Math.min(z, room / (w + 0.4 * g.f)); };
const al = (g, u, d) => { if (u <= 0) return; g.c.globalAlpha = Math.min(1, u * 1.4); d(); g.c.globalAlpha = 1; };
/* parts in world units */
const f = (fn, a, b, c = In, o = {}) => (g, u) => u > 0 && g.plot(fn, a, lerp(a, b, u), c, o);
const pf = (fx, fy, a, b, c = In, o = {}) => (g, u) => { if (u <= 0) return; const p = []; for (let i = 0; i <= 120; i++) { const t = lerp(a, b, u * i / 120); p.push([fx(t), fy(t)]); } g.path(p); if (!o.dash) { g.pen(K, (o.w || 5) + 4); g.c.stroke(); } g.pen(c, o.w || 5, o.dash); g.c.stroke(); };
const tx = (s, x, y, o = {}) => (g, u) => al(g, u, () => g.text(neg(s), x, y, { ...o, z: (o.z || 1) * (0.6 + 0.4 * u) }));
const pt = (x, y, s, o = {}) => (g, u) => { if (u <= 0) return; g.dot(x, y, o.c || Yl, (o.r || 9) * (u < 1 ? u * (1.6 - 0.6 * u) : 1)); if (s) al(g, u, () => g.text(neg(s), x, y, { dy: 1.05, z: 1, ...o, c: o.tc })); };
const ln = (x1, y1, x2, y2, c = K, w = 4, dash) => (g, u) => u > 0 && g.line(x1, y1, lerp(x1, x2, u), lerp(y1, y2, u), c, w, dash);
const ar = (x1, y1, x2, y2, c = In, s, o = {}) => (g, u) => { if (u <= 0) return; g.arrow(x1, y1, lerp(x1, x2, u), lerp(y1, y2, u), c, o.w || 6); if (s) al(g, u, () => g.text(neg(s), lerp(x1, x2, o.at ?? 0.5), lerp(y1, y2, o.at ?? 0.5), { dy: 0.9, ...o })); };
const dim = (x1, y1, x2, y2, s, o = {}) => (g, u) => { if (u <= 0) return; const a = (x1 + x2) / 2, b = (y1 + y2) / 2; g.arrow(a, b, lerp(a, x1, u), lerp(b, y1, u), o.col || Or, 3); g.arrow(a, b, lerp(a, x2, u), lerp(b, y2, u), o.col || Or, 3); if (s) al(g, u, () => g.text(neg(s), a, b, { dy: 0.9, ...o })); };
const fill = (h, k, a, b, c = Yl, o = 0.7) => Object.assign((g, u) => u > 0 && g.area(h, k, a, lerp(a, b, u), c, o), { back: 1 });
const cir = (x, y, r, c = In, o = {}) => (g, u) => { if (u <= 0) return; if (o.fill) g.circ(x, y, r, { ry: o.ry, fill: o.fill, a: 0.6 * u, c: null }); g.circ(x, y, r, { ry: o.ry, t0: 0, t1: 2 * pi * u + 0.001, c, w: o.w || 5, dash: o.dash }); };
const an = (x, y, r, a, b, c = Or, s, o = {}) => (g, u) => { if (u <= 0) return; const e = lerp(a, b, u); g.circ(x, y, r, { t0: Math.min(a, e), t1: Math.max(a, e), c, w: o.w || 6 }); if (s) { const m = (a + b) / 2, k = o.k || 1.35; al(g, u, () => g.text(neg(s), x + r * k * Math.cos(m), y + r * k * Math.sin(m), o)); } };
const tg = (x, y, m, L = 1.4, c = P_, w = 6) => (g, u) => { if (u <= 0) return; const r = L * u / Math.hypot(1, m * g.sy / g.sx); g.line(x - r, y - m * r, x + r, y + m * r, c, w); };
const pg = (pts, c = Yl, o = {}) => Object.assign((g, u) => u > 0 && g.poly(pts, { fill: c, a: (o.a ?? 0.65) * u, w: o.w || 4, c: o.c === undefined ? K : o.c, dash: o.dash }), o.c === null ? { back: 1 } : {});   /* bands without an outline lie behind the axes */
const sq = (x, y, s, sx = 1, sy = 1) => (g, u) => u > 0 && g.poly([[x + s * sx, y], [x + s * sx, y + s * sy], [x, y + s * sy]], { close: false, w: 3 });
const bar = (x, h, c = Yl, s, o = {}) => (g, u) => { if (u <= 0) return; const w = o.w || 0.38; g.poly([[x - w, 0], [x - w, h * u], [x + w, h * u], [x + w, 0]], { fill: c, w: 3.5 }); if (s !== undefined) al(g, u, () => g.text(neg(s), x, h * u, { dy: h < 0 ? -0.8 : 0.8, z: 1.05 })); if (o.b !== undefined) g.text(neg(o.b), x, 0, { dy: h < 0 ? 0.9 : -0.95, z: 0.95 }); };
/* a dot that keeps running along a path: motion that carries the meaning */
const go = (fx, fy, a, b, c = Or, T = 3.2, o = {}) => live((g, u, t) => { if (u <= 0) return; const q = C.calm.matches ? 0.6 : (t / T) % (o.back ? 2 : 1), s = o.back ? 1 - Math.abs(1 - q) : q, v = lerp(a, b, o.back ? ease(s) : s); g.dot(fx(v), fy(v), c, o.r || 9); if (o.tan) { const h = 1e-3, m = (fy(v + h) - fy(v - h)) / (fx(v + h) - fx(v - h)), r = (o.L || 1.2) / Math.hypot(1, m * g.sy / g.sx); g.line(fx(v) - r, fy(v) - m * r, fx(v) + r, fy(v) + m * r, P_, 5); } if (o.s) o.s(g, v); });
/* parts placed by fractions of the board */
const cap = (s, x = 0.5, y = 0.1, o = {}) => (g, u) => al(g, u, () => { const z = fit(g, s, o.z || 1.15, g.w * (o.w || Math.min(0.96, 2 * Math.min(x, 1 - x) || 1)), o.pop); g.c.font = `800 ${g.f * z}px 'Baloo 2',sans-serif`; const w = g.c.measureText(neg(s)).width / 2 + g.f * 0.3, X = y > 0.84 ? Math.max(w, Math.min(x * g.w, g.w - w - 38)) : x * g.w; g.put(neg(s), X, y * g.h, { ...o, z: z * (0.7 + 0.3 * u) }); if (g.caps) { g.caps.push([X - w, X + w, y * g.h, g.f * z * 0.62]); } });
const bx = (s, x, y, bg = '#fff', o = {}) => (g, u) => al(g, u, () => g.tag(neg(s), x * g.w, y * g.h, { bg, z: fit(g, s, o.z || 1.1, g.w * (o.w || 0.9) - 1.2 * g.f) * (0.7 + 0.3 * u) }));
const lk = (x1, y1, x2, y2, s, c = In, o = {}) => (g, u) => { if (u <= 0) return; const a = [x1 * g.w, y1 * g.h], b = [x2 * g.w, y2 * g.h]; g.arrow(g.wx(a[0]), g.wy(a[1]), g.wx(lerp(a[0], b[0], u)), g.wy(lerp(a[1], b[1], u)), c, 5); if (s) al(g, u, () => g.put(neg(s), (a[0] + b[0]) / 2 + (o.dx || 0) * g.f, (a[1] + b[1]) / 2 - (o.dy ?? 0.9) * g.f, { z: o.z || 0.95, c: o.c })); };
/* matrix: rows split by ; cells by space. hl: '01' one cell, 'r1' a row, 'c0' a column. bar: line before that column. det: straight sides */
const mt = (S, x = 0.5, y = 0.52, o = {}) => { const M = S.split(';').map(r => r.trim().split(/\s+/).map(v => v.replace(/_/g, ' '))), H = (o.hl || '').split(' ').filter(Boolean), on = (i, j) => H.some(h => h === 'r' + i || h === 'c' + j || h === '' + i + j), n = M.length, m = M[0].length; return (g, u) => { if (u <= 0) return; const k = g.c, L = Math.max(...M.flat().map(v => v.length)), cw = Math.max(1.7, 0.62 * L + 0.75); let z = Math.min(g.w * (o.w || 0.86) / (cw * m + 0.8), g.h * (o.h || 0.74) / (n * 1.45), g.f * 2.3); const W = z * cw, R = z * 1.42, X = x * g.w - W * m / 2, Y = y * g.h - R * n / 2;
  M.forEach((r, i) => r.forEach((v, j) => { const q = clamp(u * 1.6 - 0.6 * (i * m + j) / (n * m), 0, 1); if (!q) return; if (on(i, j)) { k.globalAlpha = q; k.beginPath(); k.roundRect(X + j * W + 3, Y + i * R + 3, W - 6, R - 6, 8); k.fillStyle = o.hc || Yl; k.fill(); k.globalAlpha = 1; } g.put(neg(v), X + (j + 0.5) * W, Y + (i + 0.54) * R, { z: z / g.f * (0.6 + 0.4 * q), keep: 0, halo: on(i, j) ? o.hc || Yl : '#fff' }); }));
  g.pen(K, 4); const e = o.det ? 0 : z * 0.35; for (const [px, d] of [[X - z * 0.12, 1], [X + W * m + z * 0.12, -1]]) { k.beginPath(); k.moveTo(px + e * d, Y); k.lineTo(px, Y); k.lineTo(px, Y + R * n); k.lineTo(px + e * d, Y + R * n); k.stroke(); }
  if (o.bar) { g.pen(P_, 3.5); k.beginPath(); k.moveTo(X + o.bar * W, Y); k.lineTo(X + o.bar * W, Y + R * n); k.stroke(); } if (o.t) al(g, u, () => g.put(neg(o.t), x * g.w, Y - g.f * 0.95, { z: o.tz || 1.05, c: '#2B1FC4' })); if (o.pre) g.put(neg(o.pre), X - z * 0.5, y * g.h, { z: z / g.f, al: 'right' }); }; };
/* one column of a truth table: tc(place, columns in all, heading, 'T F T T', highlight) */
const tc = (i, n, h, S, hl) => (g, u) => { if (u <= 0) return; const V = S.split(' '), W = g.w * 0.96 / n, R = Math.min(g.h * 0.94 / (V.length + 1), g.f * 2.4), X = g.w * 0.02 + i * W, Y = (g.h - R * (V.length + 1)) / 2, k = g.c, box = (y, c) => { k.beginPath(); k.roundRect(X + 3, y + 2, W - 6, R - 4, 7); k.fillStyle = c; k.fill(); g.pen(K, 2.5); k.stroke(); }; box(Y, hl ? Yl : '#fff'); g.put(neg(h), X + W / 2, Y + R * 0.54, { z: fit(g, h, 1.05, W - 10), keep: 0, halo: hl ? Yl : '#fff' }); V.forEach((v, j) => { const q = clamp(u * V.length - j, 0, 1); if (!q) return; const c = v === 'T' ? '#A8EBDD' : v === 'F' ? '#FFC2D8' : '#fff'; k.globalAlpha = q; box(Y + R * (j + 1), c); g.put(neg(v), X + W / 2, Y + R * (j + 1.55), { z: Math.min(1.15, R / g.f * 0.62), keep: 0, halo: c }); k.globalAlpha = 1; }); };
/* ring round one row of a truth table (row 0 is the first below the headings) */
const rw = (j, rows, c = P_, from = 0, n = 1) => (g, u) => { if (u <= 0) return; const R = Math.min(g.h * 0.94 / (rows + 1), g.f * 2.4), Y = (g.h - R * (rows + 1)) / 2, X = g.w * 0.02 + from / n * g.w * 0.96, k = g.c; k.globalAlpha = u; k.beginPath(); k.roundRect(X, Y + R * (j + 1), g.w * 0.98 - X, R, 9); g.pen(c, 5); k.stroke(); k.globalAlpha = 1; };
/* slope field: a short dash at each place shows which way a solution must go */
const sf = (m, x0, x1, y0, y1, nx = 13, ny = 8, c = '#8C93B8') => Object.assign((g, u) => { if (u <= 0) return; const L = 0.36 * Math.min((x1 - x0) / nx * g.sx, (y1 - y0) / ny * g.sy); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { if ((i + j) / (nx + ny) > u) continue; const x = x0 + (x1 - x0) * (i + 0.5) / nx, y = y0 + (y1 - y0) * (j + 0.5) / ny, s = m(x, y); if (!isFinite(s)) continue; const r = L / Math.hypot(g.sx, s * g.sy); g.line(x - r, y - s * r, x + r, y + s * r, c, 3); } }, { back: 1 });
/* 3D parts: x and y on the floor, z up. V3(turn) gives the same parts seen from another side */
const V3 = (TU = 0.6, TI = 0.42) => {
const i3 = v => G.iso(v[0], v[1], v[2], TU, TI);
const a3 = (a, b, c = In, s, o = {}) => ar(...i3(a), ...i3(b), c, s, { at: 1, ...o }), l3 = (a, b, c = K, w = 3, dash) => ln(...i3(a), ...i3(b), c, w, dash), p3 = (a, s, o) => pt(...i3(a), s, o), t3 = (s, a, o) => tx(s, ...i3(a), o), f3 = (L, c = Yl, a = 0.5) => pg(L.map(i3), c, { a, w: 2.5 });
const pln = (o, a, b, c = Ll, s = 1, w = 0.55) => f3([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => o.map((v, i) => v + s * (p * a[i] + q * b[i]))), c, w);
const flr = (n = 3) => (g, u) => { for (let i = -n; i <= n; i++) { g.line(...i3([i, -n * u, 0]), ...i3([i, n * u, 0]), '#14163A22', 2); g.line(...i3([-n * u, i, 0]), ...i3([n * u, i, 0]), '#14163A22', 2); } };
const box3 = (a, b, c, o = [0, 0, 0], cl = Ly, op = 0.5) => (g, u) => { if (u <= 0) return; const add = (...L) => L.reduce((s, v) => s.map((q, i) => q + v[i]), o), A = a.map(v => v * u), B = b.map(v => v * u), D = c.map(v => v * u), F = [[add(), add(A), add(A, B), add(B)], [add(), add(A), add(A, D), add(D)], [add(), add(B), add(B, D), add(D)], [add(D), add(A, D), add(A, B, D), add(B, D)], [add(A), add(A, B), add(A, B, D), add(A, D)], [add(B), add(A, B), add(A, B, D), add(B, D)]]; F.forEach(p => g.poly(p.map(i3), { fill: cl, a: op * 0.5, w: 2.5 })); };
/* an angle between the directions u and v, drawn at the point o */
const arc3 = (o, u, v, r = 0.8, c = Or, s, op = {}) => { const n = w => { const L = Math.hypot(...w); return w.map(q => q / L); }, a = n(u), b = n(v), T = Math.acos(clamp(a.reduce((q, w, i) => q + w * b[i], 0), -1, 1)), at = q => a.map((w, i) => o[i] + r * (Math.sin((1 - q) * T) * w + Math.sin(q * T) * b[i]) / Math.sin(T)); return (g, t) => { if (t <= 0) return; const L = []; for (let i = 0; i <= 30; i++) L.push(i3(at(t * i / 30))); g.path(L); g.pen(c, op.w || 5); g.c.stroke(); if (s) al(g, t, () => g.text(neg(s), ...i3(at(0.5).map((q, i) => o[i] + (q - o[i]) * (op.k || 1.4))), op)); }; };
return { i3, a3, l3, p3, t3, f3, pln, flr, box3, arc3 }; };
const { i3, a3, l3, p3, t3, f3, pln, flr, box3, arc3 } = V3();

/* show scene id on a canvas: to(k) shows the first k lines, play(i) shows line i again, movie() runs from the start */
const mount = (cv, id) => {
  const S = PICS[id]; if (!S || !cv) return null; const g = new G(cv), size = () => { g.fit(); g.f *= 1.2; g.k *= 1.1; }, n = S.steps.length; let k = 0, at = [0], raf = 0, mv = 0, dead = false;
  const born = performance.now(), sec = t => (t - born) / 1000, DUR = 0.75, GAP = 0.22; at[0] = 0;
  const partU = (t0, j, t) => C.calm.matches ? 1 : ease(clamp((t - t0 - j * GAP) / DUR, 0, 1));
  const Q = [], T = g.text.bind(g); g.text = (...a) => { Q.push([g.c.globalAlpha, a]); };   /* labels wait until all lines are drawn, so nothing covers them */ g.caps = [];
  /* a short name (x, y, z …) that would sit on a caption moves just below it */
  const label = L => { const [s, x, y, o = {}] = L; if (String(s).length < 3) { const X = g.X(x) + (o.dx || 0) * g.f, Y = g.Y(y) - (o.dy || 0) * g.f, c = g.caps.find(([a, b, cy, h]) => X > a && X < b && Math.abs(Y - cy) < h + g.f * 0.42); if (c) { T(s, x, y, { ...o, dy: -(c[2] + c[3] + g.f * 0.5 - g.Y(y)) / g.f }); return; } } T(...L); };
  const frame = now => {
    raf = 0; if (dead) return; if (!cv.isConnected) { dead = true; return; } const t = sec(now); let from = 0, base = true, V = S.view, A = S.ax, busy = false;
    for (let i = 1; i <= k; i++) { const h = S.steps[i - 1]?.[0]; if (h && h.clr) { from = i; if (h.clr === 2) { base = false; V = h.v; A = h.ax; } if (h.clr === 3) { base = false; A = 0; } } }
    g.caps.length = 0; g.clear(); g.view(V[0], V[1], V[2], V[3], V[4] || {}); 
    const run = (L, t0, back) => { let j = 0; for (const p of L || []) { if (typeof p !== 'function') continue; const u = partU(t0, j++, t); if (!!p.back !== !!back) continue; if (u < 1 || p.live && !C.calm.matches) busy = true; try { p(g, u, Math.max(0, t - t0)); } catch (e) { if (!mount.quiet) console.error('picture ' + id, e); } } };
    const all = back => { if (base) run(S.base, at[0], back); for (let i = Math.max(1, from); i <= k; i++) run(S.steps[i - 1], at[i], back); };
    all(true); if (A) g.axes(A === 1 ? { xl: 'x', yl: 'y' } : { xl: 'x', yl: 'y', ...A }); all(false); for (const [a, L] of Q.splice(0)) { g.c.globalAlpha = a; label(L); } g.c.globalAlpha = 1;
    if (busy) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); }, now = () => sec(performance.now());
  const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(cv);
  const api = { n, to(m) { clearTimeout(mv); m = clamp(m, 0, n); if (m > k) for (let i = k + 1; i <= m; i++) at[i] = now(); k = m; kick(); }, play(i) { clearTimeout(mv); const m = i + 1; if (m > n) return; k = Math.max(k, m); at[m] = now(); kick(); }, movie(m = n, on) { clearTimeout(mv); const goal = Math.min(m, n); k = 0; at[0] = now(); kick(); const nx = () => { if (dead || k >= goal) { on && on(-1); return; } k++; at[k] = now(); on && on(k - 1); kick(); mv = setTimeout(nx, 1700); }; mv = setTimeout(nx, 1100); }, end() { dead = true; clearTimeout(mv); cancelAnimationFrame(raf); ro.disconnect(); }, at: () => k };
  size(); kick(); return api;
};
window.PICKIT = { rw, sf, P, CLR, NEW, VW, live, f, pf, tx, pt, ln, ar, dim, fill, cir, an, tg, pg, sq, bar, go, cap, bx, lk, mt, tc, a3, l3, p3, t3, f3, pln, flr, box3, i3, arc3, V3, lerp, ease, pi, Yl, P_, Te, In, Or, K, Ly, Lm, Lr, Ll, Lp };
window.PICTURES = { all: PICS, has: id => !!PICS[id], blank: id => { const S = PICS[id]; return !S.ax && !(S.base || []).length; }, mount };
})();
