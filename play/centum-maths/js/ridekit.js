/* Centum ride, part 1: how a stop is written, and small drawing helpers.
   A stop = one idea. Its cards run in order: touch it, guess, name the rule, solve.
   B  board to move, with missions   Q  choices (first one is right)   N  number   F  fill the blanks with tiles
   M  match pairs   S  sort into bins   O  put lines in order   X  tap the right cells   Z  endless maker   Y  own maker
   P  textbook or past one-mark   W  written question   RULE  the rule card, with the stop's own board moving beside it */
(() => {
'use strict';
const { G, F2, ease, seg, lerp } = STAGE, { COL, clamp, rnd, pick, shuffle } = C, { yellow: Yl, pink: P_, teal: Te, indigo: In, orange: Or, ink: K } = COL;
const RIDE = window.RIDE = []; let cur;
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, pi = Math.PI, RULE = { k: 'rule' };
const sec = (n, t, sub) => { cur = { n, t, sub, stops: [] }; RIDE.push(cur); };
const stop = (id, t, hook, rule, cards) => cur.stops.push({ id: cur.n + '-' + id, ch: cur.n, t, hook, rule, cards });
/* s: sliders [key, name, min, max, step, start, show?]; v: view [x0,x1,y0,y1] or a function; goals: [text, test, solution, what happened] */
const B = (q, s, v, d, r, g, x = {}) => ({ k: 'b', q, s, v, d, r, g, ...x });
const Q = (q, o, w, x = {}) => ({ k: 'q', q, a: o[0], x: o.slice(1), w, ...x });
const N = (q, n, s, w) => ({ k: 'q', q, n, s: s || [], w });
const F = (t, right, wrong, w) => ({ k: 'f', t, right, wrong, w });
const M = (q, p, w) => ({ k: 'm', q, p, w });
const S = (q, bins, items, w) => ({ k: 's', q, bins, items, w });
const O = (q, l, w) => ({ k: 'o', q, l, w });
const X = (q, rows, right, w, hd) => ({ k: 'x', q, rows, right, w, hd });
const Z = (ch, name, n = 1) => ({ k: 'z', ch, name, n });
const Y = (make, n = 1) => ({ k: 'y', make, n });
const P = id => ({ k: 'p', id });
const W = id => ({ k: 'w', id });

/* ---------- drawing helpers. g is the board ---------- */
const D = {
  ax: (g, o = {}) => g.axes({ grid: 1, xl: 'x', yl: 'y', ...o }),
  tan(g, x, y, m, L = 1.4, c = P_, w = 6) { const r = L / Math.hypot(1, m * g.sy / g.sx); g.line(x - r, y - m * r, x + r, y + m * r, c, w); },
  /* matrix as big cells. hl(r, c) gives a cell colour. x, y centre and s cell size in shares of the board */
  mat(g, M0, x, y, s, o = {}) { const k = g.c, n = M0.length, m = M0[0].length, z = Math.min(s * g.w, s * g.h * 1.5), w = z * 1.25, L = x * g.w - w * m / 2, U = y * g.h - z * n / 2; M0.forEach((r, i) => r.forEach((v, j) => { const c = o.hl && o.hl(i, j); if (c) { k.beginPath(); k.roundRect(L + j * w + 3, U + i * z + 3, w - 6, z - 6, 8); k.fillStyle = c; k.fill(); } g.put(typeof v === 'number' ? D.n(v) : v, L + (j + 0.5) * w, U + (i + 0.54) * z, { z: Math.min(2.1, z / g.f * 0.52), halo: 'transparent', keep: 0, c: o.c && o.c(i, j) || K }); })); g.pen(K, 5); for (const [X0, q] of [[L - 6, 10], [L + w * m + 6, -10]]) { k.beginPath(); k.moveTo(X0 + q, U - 4); k.lineTo(X0, U - 4); k.lineTo(X0, U + z * n + 4); k.lineTo(X0 + q, U + z * n + 4); k.stroke(); } if (o.bar) { k.beginPath(); k.setLineDash([7, 7]); k.moveTo(L + w * o.bar, U); k.lineTo(L + w * o.bar, U + z * n); k.stroke(); k.setLineDash([]); } return { L, U, w, z }; },
  n: v => { const r = Math.round(v * 100) / 100; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); },
  fr(v) { for (let d = 1; d < 25; d++) if (near(v * d, Math.round(v * d), 1e-7)) { const n = Math.round(v * d); return (d === 1 ? String(n) : n + '/' + d).replace('-', '−'); } return D.n(v); },
  /* big line of text, y in shares of the height */
  big: (g, s, y = 0.1, z = 1.5, c = '#2B1FC4', x = 0.5) => g.put(s, g.w * x, g.h * y, { z: D.fit(g, s, z), c }),
  tag: (g, s, x = 0.5, y = 0.08, bg = '#fff', z = 1.1) => s && g.tag(s, g.w * x, g.h * y, { bg, z: D.fit(g, s, z, 1.6) }),
  /* letter size that still fits across the board */
  fit(g, s, z, pad = 0.6) { g.c.font = `700 ${g.f}px 'Baloo 2',sans-serif`; return Math.min(z, (g.w - 14) / (g.c.measureText(s).width + pad * g.f)); },
  /* a complex number as text */
  cx(x, y) { const X = D.n(x), Y0 = D.n(Math.abs(y)), i = (Y0 === '1' ? '' : Y0) + 'i'; return Y0 === '0' ? X : X === '0' ? (y < 0 ? '−' : '') + i : `${X} ${y < 0 ? '−' : '+'} ${i}`; },
  bars(g, v, o = {}) { v.forEach((h, i) => { const x = (o.x0 || 0) + i; g.poly([[x - 0.4, 0], [x - 0.4, h], [x + 0.4, h], [x + 0.4, 0]], { fill: o.f ? o.f(i) : i % 2 ? Yl : '#FFE68A', w: 3 }); if (o.t) g.text(o.t(i, h), x, h, { dy: 0.8, z: 0.95 }); if (o.b) g.text(o.b(i), x, 0, { dy: -0.9, z: 0.95 }); }); },
  arc(g, x, y, r, a, b, c = Or, w = 5) { if (b < a) [a, b] = [b, a]; g.circ(x, y, r, { t0: a, t1: b, c, w }); },
  /* right-angle corner at (x, y) */
  sq(g, x, y, s, sx = 1, sy = 1) { g.poly([[x + s * sx, y], [x + s * sx, y + s * sy], [x, y + s * sy]], { close: false, w: 3 }); },
  field(g, f, x0, x1, y0, y1, n = 9, m = 8) { for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * j / m, s = f(x, y), q0 = Math.min((x1 - x0) / n * g.sx, (y1 - y0) / m * g.sy) * 0.34; if (!Number.isFinite(s)) { g.line(x, y - q0 / g.sy, x, y + q0 / g.sy, '#4B3BFF88', 3); continue; } const t = Math.atan(s * g.sy / g.sx), dx = Math.cos(t) * q0 / g.sx, dy = Math.sin(t) * q0 / g.sy; g.line(x - dx, y - dy, x + dx, y + dy, '#4B3BFF88', 3); } },
  /* follow a slope field from a point */
  flow(f, x, y, x1, n = 160) { const p = [[x, y]], h = (x1 - x) / n; for (let i = 0; i < n; i++) { const a = f(x, y), b = f(x + h / 2, y + h * a / 2); if (!Number.isFinite(b)) break; x += h; y += h * b; p.push([x, y]); } return p; },
  lamp(g, on, x, y, r, s) { const k = g.c, X0 = x * g.w, Y0 = y * g.h; if (on) for (let i = 0; i < 12; i++) { const a = i * pi / 6; g.pen(Yl, 7); k.beginPath(); k.moveTo(X0 + Math.cos(a) * r * 1.2, Y0 + Math.sin(a) * r * 1.2); k.lineTo(X0 + Math.cos(a) * r * 1.42, Y0 + Math.sin(a) * r * 1.42); k.stroke(); } k.beginPath(); k.arc(X0, Y0, r, 0, 7); k.fillStyle = on ? Yl : '#D7DBEE'; g.pen(K, 5); k.fill(); k.stroke(); g.put(on ? 'T' : 'F', X0, Y0, { z: r / g.f * 1.05, pop: 1, halo: 'transparent' }); if (s) g.put(s, X0, Y0 + r * 1.45 + g.f, { z: 1.2, c: '#2B1FC4' }); },
  /* 3D: project, line, arrow, face */
  p3: (v, t = 0.6, l = 0.4) => G.iso(v[0], v[1], v[2], t, l),
  l3(g, a, b, c, w, dash, t, l) { g.line(...D.p3(a, t, l), ...D.p3(b, t, l), c, w, dash); },
  a3(g, a, b, c, w, t, l) { g.arrow(...D.p3(a, t, l), ...D.p3(b, t, l), c, w); },
  f3(g, pts, c, a = 0.45, t, l) { g.poly(pts.map(p => D.p3(p, t, l)), { fill: c, a, w: 2.5 }); },
  floor(g, n = 3, t, l) { for (let i = -n; i <= n; i++) { D.l3(g, [i, -n, 0], [i, n, 0], '#14163A22', 2, 0, t, l); D.l3(g, [-n, i, 0], [n, i, 0], '#14163A22', 2, 0, t, l); } }
};
const inv = { sum: a => a.reduce((x, y) => x + y, 0), dot: (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), cr: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], det2: (a, b, c, d) => a * d - b * c, fact: n => n < 2 ? 1 : n * inv.fact(n - 1), nCr: (n, r) => inv.fact(n) / inv.fact(r) / inv.fact(n - r) };
window.RK = { sec, stop, B, Q, N, F, M, S, O, X, Z, Y, P, W, RULE, D, near, pi, F2, clamp, rnd, pick, shuffle, lerp, seg, ease, ...inv, C: { Y: Yl, P: P_, T: Te, I: In, O: Or, K, y: '#FFE68A', p: '#FFD3E3', t: '#BFF1EA', i: '#DAD6FF', o: '#FFDDC2' } };
})();
