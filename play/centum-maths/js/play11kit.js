/* Centum Play, chapter 11: things to draw. Coins, dice, balls, grids, bars, the balance beam, areas, stairs, paths.
   A picture is placed in world units; "it" lists the parts that can be tapped. */
(() => {
'use strict';
const { CO, D, clamp, lerp, ease, seg, rnd, pick, shuffle, near, ri } = PK, INK = CO.k, PALE = '#F1F3FC', PC = [CO.y, CO.t, CO.p, CO.i, CO.o], SOFT = { y: '#FFE48A', p: '#FFB3D1', t: '#9FE3DA', i: '#C9C4FF', o: '#FFC79E', w: '#ffffff', g: '#DDE1F2' };
const slim = () => typeof innerWidth === 'number' && innerWidth <= 600;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), nCr = (n, r) => { if (r < 0 || r > n) return 0; let v = 1; for (let i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); };
const sum = A => A.reduce((a, b) => a + b, 0);
/* fractions as TeX: as counted, and simplified */
const fq = (n, d) => `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`, rd = (n, d) => { const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : fq(n, d); };
/* "as counted = simplified" when they differ */
const fe = (n, d) => { const g = gcd(n, d); return g > 1 ? `${fq(n, d)}=${rd(n, d)}` : fq(n, d); };
/* the same as plain text on a picture */
const fs0 = (n, d) => `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`, fs = (n, d) => { const g = gcd(n, d) || 1; return d / g === 1 ? String(n / g).replace('-', '−') : fs0(n / g, d / g); };
const tab = (xs, fs, a = 'x', b = 'f(x)') => `$\\def\\arraystretch{1.55}\\begin{array}{c|${'c'.repeat(xs.length)}}${a}&${xs.join('&')}\\\\\\hline ${b}&${fs.join('&')}\\end{array}$`;

/* text with a height in world units */
const tw = (g, s, x, y, h, o = {}) => g.put(String(s), g.X(x), g.Y(y), { z: Math.max(h * g.sx, o.min ?? 15) / g.f, halo: 'transparent', keep: 0, ...o });
const rr = (g, X, Y, W, H, r, c, w = 3, sh = 0) => { const k = g.c; if (sh) { k.beginPath(); k.roundRect(X - W / 2 + sh, Y - H / 2 + sh, W, H, r); k.fillStyle = INK; k.fill(); } k.beginPath(); k.roundRect(X - W / 2, Y - H / 2, W, H, r); k.fillStyle = c; g.pen(INK, w); k.fill(); k.stroke(); };
const card = (g, x, y, w, h, c = '#fff', o = {}) => rr(g, g.X(x), g.Y(y), w * g.sx, h * g.sx, Math.min(16, 0.12 * Math.min(w, h) * g.sx), c, o.w || 3, o.sh ?? 4 * g.k);
const coin = (g, x, y, r, h, o = {}) => { const X = g.X(x), Y = g.Y(y), R = r * g.sx, k = g.c, q = o.sq ?? 1; k.save(); k.translate(X, Y); k.scale(1, Math.max(0.08, q)); k.beginPath(); k.arc(0, 0, R, 0, 7); k.fillStyle = h ? CO.y : SOFT.i; g.pen(INK, Math.max(2, R * 0.09)); k.fill(); k.stroke(); k.beginPath(); k.arc(0, 0, R * 0.78, 0, 7); g.pen('#14163A55', Math.max(1.2, R * 0.05)); k.stroke(); k.restore(); if (q > 0.5) tw(g, h ? 'H' : 'T', x, y, r * 1.15, { min: 12 }); };
const PIP = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, 1], [-1, -1], [1, -1]], 5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], 6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]] };
const die = (g, x, y, s, n, o = {}) => { rr(g, g.X(x), g.Y(y), s * g.sx, s * g.sx, 0.2 * s * g.sx, o.c || '#fff', o.w || 3, o.sh ?? 3 * g.k); if (o.num) { tw(g, n, x, y, s * 0.62, { min: 14 }); return; } const k = g.c; (PIP[n] || []).forEach(([a, b]) => { k.beginPath(); k.arc(g.X(x + a * s * 0.25), g.Y(y + b * s * 0.25), Math.max(2, s * 0.092 * g.sx), 0, 7); k.fillStyle = INK; k.fill(); }); };
const ball = (g, x, y, r, c, t) => { const k = g.c, X = g.X(x), Y = g.Y(y), R = r * g.sx; k.beginPath(); k.arc(X, Y, R, 0, 7); k.fillStyle = CO[c] || c; g.pen(INK, Math.max(2, R * 0.1)); k.fill(); k.stroke(); k.beginPath(); k.ellipse(X - R * 0.32, Y - R * 0.4, R * 0.26, R * 0.16, -0.6, 0, 7); k.fillStyle = '#ffffffb0'; k.fill(); if (t) tw(g, t, x, y, r * 0.95, { min: 13 }); };
const say = (g, s, o = {}) => { const z = D.fit(g, s, o.z || 1.3, 1.6); PK.lbl(g, s, g.w * (o.x ?? 0.5), o.y ? g.h * o.y : g.f * 1.5, { bg: o.bg || '#fff', z }); };

/* ---------- cards in rows ---------- */
const lay = (names, cols, hh = 0.72, vs) => { const rows = Math.ceil(names.length / cols), it = names.map((n, i) => ({ n, v: vs && vs[i], x: i % cols + 0.5, y: (rows - Math.floor(i / cols) - 0.5) * hh, w: 0.96, h: hh * 0.96 })); it.V = [0, cols, 0, rows * hh]; it.hh = hh; return it; };
const view = (g, it, up = 0) => g.view(it.V[0], it.V[1], it.V[2], it.V[3] + up, { eq: true });
/* every result of n coins, written HHT ... ; v = how many c */
const toss = (n, c = 'H') => Array.from({ length: 2 ** n }, (_, i) => [...i.toString(2).padStart(n, '0')].map(b => b === '0' ? 'H' : 'T').join('')).map(s => ({ s, v: [...s].filter(x => x === c).length }));
const coinIt = (n, c) => { const R = toss(n, c), m = n === 2 ? 2 : slim() ? 2 : 4; return lay(R.map(r => r.s), m, n === 2 ? 0.62 : m === 2 ? 0.46 : n === 4 ? 0.5 : 0.7, R.map(r => r.v)); };
const coinCards = (g, s, it, o = {}) => { view(g, it, o.up || 0); it.forEach((q, i) => { const on = o.on ? o.on(i) : s.on[i], n = q.n.length, r = Math.min(0.4 / n, 0.19, it.hh * 0.27), lab = o.num && (s.ok || o.num === 2); card(g, q.x, q.y, 0.9, it.hh * 0.86, on ? SOFT.y : '#fff', { w: on ? 5 : 3 }); [...q.n].forEach((h, j) => coin(g, q.x + (j - (n - 1) / 2) * r * 2.14, q.y + (lab ? it.hh * 0.13 : 0), r, h === 'H')); if (lab) tw(g, (o.pre || '') + q.v, q.x, q.y - it.hh * 0.24, it.hh * 0.23, { min: 15, c: '#B3104F' }); }); };

/* ---------- a grid of two dice ---------- */
const gridIt = (A, B = A) => { const it = []; B.forEach((b, j) => A.forEach((a, i) => it.push({ n: `${b} and ${a}`, v: a + b, x: 1.5 + i, y: B.length - j - 0.5, w: 1, h: 1 }))); it.A = A; it.B = B; it.V = [0, A.length + 1, 0, B.length + 1]; return it; };
const TON = ['#FFE48A', '#9FE3DA', '#FFB3D1', '#C9C4FF', '#FFC79E', '#BFEBA8'];
const grid = (g, s, it, o = {}) => { view(g, it); const A = it.A, B = it.B, num = o.num; A.forEach((a, i) => die(g, 1.5 + i, B.length + 0.5, 0.78, a, { num, c: SOFT.p })); B.forEach((b, j) => die(g, 0.5, B.length - j - 0.5, 0.78, b, { num, c: SOFT.t })); const mn = Math.min(...it.map(q => q.v)); it.forEach((q, i) => { const on = o.on ? o.on(i) : s.on[i], all = o.all || o.end && s.ok; g.poly([[q.x - 0.46, q.y - 0.46], [q.x + 0.46, q.y - 0.46], [q.x + 0.46, q.y + 0.46], [q.x - 0.46, q.y + 0.46]], { fill: on ? CO.y : all && o.ton !== 0 ? TON[(q.v - mn) % 6] : '#fff', w: on ? 4 : 2 }); if (on || all) tw(g, q.v, q.x, q.y, 0.5, { min: 14 }); }); if (o.last >= 0) { const q = it[o.last]; g.circ(q.x, q.y, 0.44, { c: CO.p, w: 6 }); } };

/* ---------- bars of a probability mass function ---------- */
const barIt = (xs, top = 1) => { const it = xs.map((x, i) => ({ n: 'bar ' + String(x).replace('-', '−'), v: x, x: i, y: top * 0.5, w: 0.98, h: top * 1.34 })); it.top = top; return it; };
const bars = (g, xs, ps, o = {}) => {
  const n = xs.length, top = o.top || Math.max(...ps), gap = o.wd || 0.38; g.view(-0.72, n - 0.28 + (o.right || 0), -0.17 * top, top * (o.head || 1.2)); const on = i => o.on ? (typeof o.on === 'function' ? o.on(i) : o.on.includes(i)) : false, some = !!o.on;
  ps.forEach((h, i) => { const q = h * (o.u ?? 1); if (q) g.poly([[i - gap, 0], [i - gap, q], [i + gap, q], [i + gap, 0]], { fill: on(i) ? CO.y : o.c ? (typeof o.c === 'function' ? o.c(i) : o.c) : some ? SOFT.i : SOFT.t, w: on(i) ? 5 : 3 }); if (o.brick) for (let b = 1; b < Math.round(h / o.brick); b++) g.line(i - gap, b * o.brick, i + gap, b * o.brick, INK, 1.8); const t = o.lab === 0 ? '' : o.lab ? o.lab[i] : D.fr(h); if (t) g.text(t, i, q, { dy: 0.78, z: o.z || 1.15 }); g.text(String(xs[i]).replace('-', '−'), i, 0, { dy: -0.85, z: 1.2, keep: 0 }); });
  g.line(-0.7, 0, n - 0.3, 0, INK, 4); if (o.nm) g.text(o.nm, n - 0.3, 0, { dy: 0.8, z: 1, c: '#5A5F86' });
};

/* bars on the left, the same bars stacked in one frame of height 1 on the right */
const tower = (g, xs, ps, o = {}) => { const n = xs.length, X = n + 0.35, c = i => [CO.y, CO.t, CO.p, SOFT.i, CO.o, SOFT.t][i % 6]; bars(g, xs, ps, { top: 1, head: 1.16, right: 1.25, c, ...o }); g.poly([[X - 0.42, 0], [X - 0.42, 1], [X + 0.42, 1], [X + 0.42, 0]], { fill: '#fff', w: 3, dash: 1 }); let y = 0; ps.forEach((h, i) => { if (h > 0) g.poly([[X - 0.42, y], [X - 0.42, y + h], [X + 0.42, y + h], [X + 0.42, y]], { fill: c(i), w: 3 }); y += Math.max(h, 0); }); g.line(X - 0.62, 1, X + 0.62, 1, CO.k, 5); g.text('1', X + 0.62, 1, { dx: -0.3, dy: 0.75, z: 1.3 }); g.text('all', X, 0, { dy: -0.85, z: 1.15 }); };

/* ---------- the balance beam ---------- */
const beam = (g, xs, ws, m, o = {}) => {
  const a = Math.min(...xs), b = Math.max(...xs), L = (b - a) || 1, W = Math.max(...ws), mean = sum(xs.map((x, i) => x * ws[i])) / sum(ws), t = o.t !== undefined ? o.t : clamp((mean - m) / L * 1.6, -0.42, 0.42), pad = o.pad || 0.14; g.view(a - L * pad, b + L * pad, -1.6, 2.55); const at = (x, h) => [x + h * t * 0.05 * L, -(x - m) / L * t * 2.2 + h];
  g.poly([[m, -0.06], [m - L * 0.055, -0.92], [m + L * 0.055, -0.92]], { fill: CO.o, w: 4 }); g.line(a - L * pad, -0.92, b + L * pad, -0.92, INK, 4); const w = L * 0.042; if (o.unit) xs.forEach((x, i) => { for (let j = 0; j < ws[i]; j++) { const y = j * o.unit; g.poly([at(x - w, y), at(x - w, y + o.unit), at(x + w, y + o.unit), at(x + w, y)], { fill: PC[i % 5], w: 2.6 }); } }); else xs.forEach((x, i) => { const h = ws[i] / W * 1.9; g.poly([at(x - w, 0), at(x - w, h), at(x + w, h), at(x + w, 0)], { fill: PC[i % 5], w: 4 }); });
  g.line(...at(a - L * pad * 0.8, 0), ...at(b + L * pad * 0.8, 0), INK, 10); xs.forEach((x, i) => { const h = o.unit ? ws[i] * o.unit : ws[i] / W * 1.9; g.text((o.pre || '') + D.n(x), ...at(x, 0), { dy: -0.95, z: 1.15 }); if (o.lab) g.text(o.lab[i], ...at(x, h), { dy: 0.78, z: 1.1 }); }); if (o.tip !== 0) g.text(o.tip || D.n(m), m, -0.92, { dy: -0.9, z: 1.25, c: '#B24A00' });
};

/* ---------- area under a density ---------- */
const dens = (g, f, a, b, o = {}) => {
  const V = o.v; g.view(...V); const h = V[3] - V[2]; g.line(V[0], 0, V[1], 0, INK, 4); if (o.y !== 0 && V[0] <= 0) g.line(0, 0, 0, V[3], INK, 3); if (o.all !== 0) g.area(f, () => 0, a, b, SOFT.i, 1); if (o.p) { const [p, q] = o.p, P = Math.max(a, p), Q = Math.min(b, q); if (Q > P) { g.area(f, () => 0, P, Q, CO.y, 1); for (const x of [P, Q]) g.line(x, 0, x, f(x), INK, 4); } } g.plot(f, a, b, CO.i, { w: 6 }); if (o.end !== 0) { if (f(a) > h * 0.01) g.line(a, 0, a, f(a), CO.i, 6); if (f(b) > h * 0.01) g.line(b, 0, b, f(b), CO.i, 6); } (o.xt || []).forEach(t => { const [x, s] = Array.isArray(t) ? t : [t, D.n(t)]; g.line(x, -0.012 * h, x, 0.012 * h, INK, 3); g.text(s, x, 0, { dy: -0.9, z: 1.12, keep: 0 }); }); (o.yt || []).forEach(t => { const [y, s] = Array.isArray(t) ? t : [t, D.n(t)]; g.line(V[0] <= 0 ? 0 : a, y, V[0] <= 0 ? 0 : a, y, INK, 3); g.text(s, V[0] <= 0 ? 0 : a, y, { dx: -0.35, z: 1.05, al: 'right' }); });
};
const wall = (g, x, h, c = 'o') => { g.line(x, 0, x, h, INK, 11); g.line(x, 0, x, h, CO[c], 6); };

/* ---------- the running total ---------- */
const stair = (g, xs, ps, o = {}) => {
  const n = xs.length, a = xs[0] - (o.l || 1), b = xs[n - 1] + (o.r || 1), k = Math.max(b - a, 1); g.view(a - 0.1, b + 0.1, -0.16, 1.2, o.box ? { box: o.box } : {}); const X = o.x ?? 1e9; let F = 0; g.line(a, 0, b, 0, INK, 4); g.line(a, 1, b, 1, '#8F95B8', 3, 1); g.text('1', a, 1, { dx: 0.4, dy: 0.7, z: 1.05, c: '#5A5F86' });
  const P = [[a, xs[0], 0], ...xs.map((x, i) => { F += ps[i]; return [x, i === n - 1 ? b : xs[i + 1], F]; })]; P.forEach(([p, q, y], i) => { if (X < p) return; g.line(p, y, Math.min(q, X), y, CO.i, 10); if (i) { const pr = P[i - 1][2]; g.line(p, pr, p, y, CO.p, 6, 1); g.dot(p, y, CO.i, 8); if (o.jump) g.text(o.jump[i - 1], p, (pr + y) / 2, { dx: -0.3, z: 1.05, al: 'right', c: '#B3104F' }); if (o.lab && q - p > 0) g.text(o.lab[i - 1], p, y, { dy: 0.8, dx: 0.35, z: 1.1, al: 'left' }); } });
  xs.forEach(x => g.text(D.n(x), x, 0, { dy: -0.9, z: 1.15, keep: 0 })); if (X < 1e8) { let v = 0; xs.forEach((x, i) => { if (x <= X + 1e-9) v += ps[i]; }); g.line(X, 0, X, v, '#8F95B8', 3, 1); g.dot(X, v, CO.y, 12); } return k;
};

/* ---------- paths of hits and misses: level i, j hits ---------- */
const at = (i, j) => [j - i / 2, -i];
const paths = (g, n, o = {}) => { g.view(-n / 2 - 0.6, n / 2 + 0.6, -n - 0.72, 0.35); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) for (const d of [0, 1]) { const to = o.to !== undefined, use = to && j + d <= o.to && o.to - (j + d) <= n - i - 1; g.line(...at(i, j), ...at(i + 1, j + d), use ? CO.i : '#C3C8E0', use ? 6 : 3); } if (o.path) { let j = 0; o.path.forEach((h, i) => { g.line(...at(i, j), ...at(i + 1, j + h), INK, 13); g.line(...at(i, j), ...at(i + 1, j + h), h ? CO.y : CO.p, 8); j += h; }); } for (let i = 0; i <= n; i++) for (let j = 0; j <= i; j++) { const [x, y] = at(i, j), X = g.X(x), Y = g.Y(y), r = Math.min(g.f * 1.05, g.sx * 0.42, -g.sy * -0.4), k = g.c, hit = i === n && o.to === j; k.beginPath(); k.arc(X, Y, r, 0, 7); k.fillStyle = hit ? CO.y : '#fff'; g.pen(INK, hit ? 4 : 2.5); k.fill(); k.stroke(); if (o.num === 1 || o.num === 2 && i === n || o.num && hit) g.put(String(nCr(i, j)), X, Y, { z: Math.min(1, r / g.f), halo: 'transparent', keep: 0 }); } for (let j = 0; j <= n; j++) g.text(j + '', ...at(n, j), { dy: -1.75, z: 1.05, c: '#5A5F86', keep: 0 }); };

/* ---------- a wheel ---------- */
const wheel = (g, S, turn, o = {}) => { g.view(-1.25, 1.25, -1.15, 1.35, { eq: true }); const n = S.length, k = g.c, X = g.X(0), Y = g.Y(0), R = g.sx; S.forEach((c, i) => { const a = -Math.PI / 2 + (i / n) * 2 * Math.PI + turn, b = a + 2 * Math.PI / n; k.beginPath(); k.moveTo(X, Y); k.arc(X, Y, R, a, b); k.closePath(); k.fillStyle = CO[c]; g.pen(INK, 4); k.fill(); k.stroke(); if (o.t) { const m = (a + b) / 2; g.put(o.t[i], X + R * 0.66 * Math.cos(m), Y + R * 0.66 * Math.sin(m), { z: 1.5, halo: 'transparent', keep: 0 }); } }); g.dot(0, 0, '#fff', 12); g.poly([[0, 0.9], [-0.1, 1.2], [0.1, 1.2]], { fill: CO.o, w: 4 }); };

/* one random value of a table; the same many times */
const draw1 = ps => { let r = Math.random() * sum(ps); for (let i = 0; i < ps.length; i++) { r -= ps[i]; if (r < 0) return i; } return ps.length - 1; };
const roll = (s, ps, n) => { for (let i = 0; i < n; i++) { s.last = draw1(ps); s.c[s.last]++; } s.n += n; };
const binom = (n, p) => Array.from({ length: n + 1 }, (_, x) => nCr(n, x) * p ** x * (1 - p) ** (n - x));
/* sliders and handles that live on a line: only x moves */
const onX = (a, b, sn, y = 0) => ({ on: z => [clamp(Math.round(z[0] / sn) * sn, a, b), y], key: (z, d) => [clamp(z[0] + d * sn, a, b), y] });
window.PC = { INK, PALE, SOFT, COL5: PC, slim, gcd, nCr, sum, fq, rd, fe, fs, fs0, tab, tw, rr, card, coin, die, ball, say, lay, view, toss, coinIt, coinCards, gridIt, grid, barIt, bars, tower, beam, dens, wall, stair, paths, at, wheel, draw1, roll, binom, onX };
})();
