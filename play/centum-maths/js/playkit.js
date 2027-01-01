/* Centum Play, part 1: complex-number helpers, the map to draw on, and the screens a lesson is made of.
   One screen = one small action. Kinds:
   tap    tap a place on the map          (a: target, ok: test, pts: only these places, pre: a prediction)
   lab    move arrows or sliders          (h: arrows, sl: sliders, bt: buttons, g: goals one after another)
   see    a short animation she can scrub
   pick   choose; the first option is right (oz: where each option would land, no: what is wrong with each)
   steps  build a working line by line    (l: lines, first choice is right)
   build  drop tiles into a formula       (@1, @2 are the empty boxes)
   num    type numbers into boxes
   order  put lines in order
   rule   name the rule, after it was found
   mark   tap things on and off, then check (it: things with place and size, a: the right ones, one: only one)
   one, write   questions of the textbook and past papers
   run    the same kind of question again with new numbers and less help */
(() => {
'use strict';
const { $, $$, esc, au, clamp, rnd, pick, shuffle, COL, meter, burst, toast } = C, { G, ease, seg, lerp } = STAGE, D = RK.D;
/* a minus right after an opening bar belongs to its number: |-3| */
const T = (t, o) => C.T(String(t).replace(/\$[^$]*\$/g, m => { let n = 0; return m.replace(/\|(-(?=[\d\\a-z(]))?/g, (x, neg) => neg ? (n++ % 2 ? '|-' : '|{-}') : (n++, x)); }), o);
const pi = Math.PI, rad = d => d * pi / 180, near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const CO = { y: COL.yellow, p: COL.pink, t: COL.teal, i: COL.indigo, o: COL.orange, k: COL.ink, g: '#A3A8C6', w: '#ffffff' };

/* ---------- complex numbers as [x, y] ---------- */
const Z = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  sc: (k, a) => [k * a[0], k * a[1]], conj: a => [a[0], -a[1]], abs: a => Math.hypot(a[0], a[1]), arg: a => Math.atan2(a[1], a[0]), deg: a => Math.atan2(a[1], a[0]) * 180 / pi, pol: (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))],
  div(a, b) { const m = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; }, pow(a, n) { if (n < 0) return Z.div([1, 0], Z.pow(a, -n)); let r = [1, 0]; for (let i = 0; i < n; i++) r = Z.mul(r, a); return r; },
  eq: (a, b, e = 1e-6) => near(a[0], b[0], e) && near(a[1], b[1], e), mix: (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)],
  /* turn and stretch from a to b, the way a multiplication moves an arrow */
  spin: (a, turn, k, u) => Z.mul(a, Z.pol(lerp(1, k, u), turn * u))
};
const I = [0, 1];
const fr = v => { for (let d = 1; d <= 60; d++) if (near(v * d, Math.round(v * d), 1e-7)) return [Math.round(v * d), d]; return null; };
/* number and complex number as TeX */
const nx = v => { const f = fr(v); if (!f) return String(Math.round(v * 100) / 100); const [n, d] = f; return d === 1 ? String(n === 0 ? 0 : n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };
const zx = z => { const [x, y] = z, b = nx(Math.abs(y)), i = (b === '1' ? '' : b) + 'i'; return near(y, 0, 1e-9) ? nx(x) : near(x, 0, 1e-9) ? (y < 0 ? '-' : '') + i : `${nx(x)}${y < 0 ? '-' : '+'}${i}`; };
/* the same with brackets when it has two parts, and with a sign for adding */
const zb = z => (near(z[0], 0) || near(z[1], 0)) && z[0] >= 0 && z[1] >= 0 ? zx(z) : `(${zx(z)})`;
const zt = z => D.cx(near(z[0], 0) ? 0 : z[0], near(z[1], 0) ? 0 : z[1]);
const sg = v => (v < 0 ? '-' : '+') + nx(Math.abs(v));
/* a fraction with a larger bottom number, or a short decimal: 135/512, 0.2048 */
const fine = v => { const f = fr(v); if (f) return f; if (near(v * 1e4, Math.round(v * 1e4), 1e-7)) return null; for (let d = 61; d <= 20000; d++) if (near(v * d, Math.round(v * d), 1e-8)) return [Math.round(v * d), d]; return null; };
const d4 = v => String(+v.toFixed(4)).replace('-', '−'), nt = v => { const f = fine(v); return (f ? f[1] === 1 ? String(f[0]) : f.join('/') : String(+v.toFixed(4))).replace('-', '−'); }, nX = v => { const f = fine(v); return f ? (f[1] === 1 ? String(f[0]) : `${f[0] < 0 ? '-' : ''}\\frac{${Math.abs(f[0])}}{${f[1]}}`) : String(+v.toFixed(4)); };
/* degrees as a multiple of pi */
const px = d => { if (near(d, 0)) return '0'; const f = fr(d / 180); if (!f) return D.n(d) + '^\\circ'; const [n, m] = f, a = Math.abs(n), t = (a === 1 ? '' : a) + '\\pi'; return (n < 0 ? '-' : '') + (m === 1 ? t : `\\frac{${t}}{${m}}`); };
const wrap = d => { d %= 360; return d > 180 ? d - 360 : d <= -180 ? d + 360 : d; };
/* random numbers without the dull ones */
const ri = (a, b, no = []) => { let v; do v = rnd(a, b); while (no.includes(v)); return v; };
const rz = (m, o = {}) => { let z; do z = [ri(-m, m, o.z === 0 ? [] : [0]), ri(-m, m, o.z === 0 ? [] : [0])]; while (o.no && o.no(z)); return z; };

/* ---------- the map ---------- */
const plane = (g, v, o = {}) => {
  g.view(v[0], v[1], v[2], v[3], { eq: true }); const k = g.c, st = o.st || 1, L = g.wx(0), R = g.wx(g.w), B = g.wy(g.h), U = g.wy(0), X0 = g.X(0), Y0 = g.Y(0);
  if (o.grid !== 0) { g.pen('#14163A17', 1.6); k.beginPath(); for (let x = Math.ceil(L / st) * st; x <= R; x += st) { k.moveTo(g.X(x), 0); k.lineTo(g.X(x), g.h); } for (let y = Math.ceil(B / st) * st; y <= U; y += st) { k.moveTo(0, g.Y(y)); k.lineTo(g.w, g.Y(y)); } k.stroke(); }
  g.pen('#14163A', 3); k.beginPath(); k.moveTo(0, Y0); k.lineTo(g.w, Y0); if (o.im !== 0) { k.moveTo(X0, 0); k.lineTo(X0, g.h); } k.stroke();
  if (o.num !== 0) { const e = Math.max(1, Math.ceil(36 / (st * g.sx))) * st, z = 0.78, c = '#5A5F86'; for (let x = Math.ceil(L / e) * e; x <= R; x += e) if (Math.abs(x) > 1e-9 && g.X(x) > 14 && g.X(x) < g.w - 14) g.put(D.n(x), g.X(x), Y0 + g.f * 0.8, { z, c, keep: 0 }); if (o.im !== 0) for (let y = Math.ceil(B / e) * e; y <= U; y += e) if (Math.abs(y) > 1e-9 && g.Y(y) > 14 && g.Y(y) < g.h - 14) g.put(o.xy ? D.n(y) : zt([0, y]), X0 - g.f * 0.35, g.Y(y), { z, c, al: 'right', keep: 0 }); }
  if (o.nm !== 0 && o.im !== 0) { g.put('Re', g.w - g.f * 1.1, Y0 - g.f * 0.8, { z: 0.85, c: '#5A5F86' }); g.put('Im', X0 + g.f * 1, g.f * 0.9, { z: 0.85, c: '#5A5F86' }); }
};
/* label with real bars: ~z draws z with a bar over it */
const lbl = (g, s, x, y, o = {}) => {
  const k = g.c, z = g.f * (o.z || 1.15); k.font = `800 ${z}px 'Baloo 2',sans-serif`; k.setLineDash([]); k.textBaseline = 'middle'; const P = String(s).split(/(~.)/).filter(Boolean).map(p => p[0] === '~' && p.length > 1 ? [p[1], 1] : [p, 0]), w = P.map(p => k.measureText(p[0]).width), W = w.reduce((a, b) => a + b, 0);
  const L = clamp(x - W / 2, 6, Math.max(6, g.w - W - 6)), Y = clamp(y, z * 0.75, g.h - z * 0.65); if (o.bg) { k.beginPath(); k.roundRect(L - z * 0.4, Y - z * 0.72, W + z * 0.8, z * 1.36, 9); k.fillStyle = o.bg; g.pen(CO.k, 2.5); k.fill(); k.stroke(); }
  k.textAlign = 'left'; let q = L; P.forEach((p, i) => { if (!o.bg) { k.lineJoin = 'round'; k.lineWidth = z * 0.34; k.strokeStyle = '#fff'; k.strokeText(p[0], q, Y); } if (p[1]) { const yy = Y - z * (/[a-z]/.test(p[0]) && !/[bdfhklt]/.test(p[0]) ? 0.36 : 0.52); if (!o.bg) { k.strokeStyle = '#fff'; k.lineWidth = z * 0.34; k.beginPath(); k.moveTo(q + 1, yy); k.lineTo(q + w[i] - 1, yy); k.stroke(); } k.strokeStyle = o.c || CO.k; k.lineWidth = z * 0.09; k.beginPath(); k.moveTo(q + 1, yy); k.lineTo(q + w[i] - 1, yy); k.stroke(); } q += w[i]; });
  q = L; P.forEach((p, i) => { k.fillStyle = o.c || CO.k; k.fillText(p[0], q, Y); q += w[i]; });
};
/* where the label of an arrow goes: just past its tip */
const past = (g, a, b, gap = 1.25) => { if (g.kn) gap += 0.75; const x = g.X(b[0]), y = g.Y(b[1]), dx = x - g.X(a[0]), dy = y - g.Y(a[1]), L = Math.hypot(dx, dy) || 1; return [x + dx / L * g.f * gap * (1 + 0.35 * Math.abs(dx / L)), y + dy / L * g.f * gap]; };
const INK = { y: '#8A5A00', p: '#B3104F', t: '#007A6D', i: '#2B1FC4', o: '#B24A00', k: '#14163A', g: '#5A5F86' };
const O0 = [0, 0];
/* arrow, ghost arrow, dot, turning arrow, line, circle, filled shape */
const ar = (g, z, c = 'p', l, o = {}) => { const a = o.o || O0; if (o.a !== undefined) g.c.globalAlpha = o.a; if (Z.abs(Z.sub(z, a)) * g.sx > 4) g.arrow(a[0], a[1], z[0], z[1], CO[c], o.w || 7); else g.dot(z[0], z[1], CO[c], 8); if (l) { const p = past(g, a, z, o.gap); lbl(g, l, p[0] + (o.dx || 0) * g.f, p[1] - (o.dy || 0) * g.f, { c: INK[c], z: o.z }); } g.c.globalAlpha = 1; };
const gh = (g, z, l, c = 'g', o = {}) => { const a = o.o || O0; g.line(a[0], a[1], z[0], z[1], CO[c], 4, 1); g.dot(z[0], z[1], '#fff', 7); if (l) { const p = past(g, a, z); lbl(g, l, p[0] + (o.dx || 0) * g.f, p[1] - (o.dy || 0) * g.f, { c: INK[c], z: 1.05 }); } };
const pt = (g, z, c = 'y', l, o = {}) => { g.dot(z[0], z[1], CO[c], o.r || 9); if (l) lbl(g, l, g.X(z[0]) + (o.dx ?? 0) * g.f, g.Y(z[1]) - (o.dy ?? 1.35) * g.f, { c: INK[c] === '#8A5A00' ? CO.k : INK[c], z: o.z }); };
const turn = (g, a, b, r, c = 'o', l, o = {}) => { if (Math.abs(b - a) < 0.5) return; const at = o.at || O0, X = g.X(at[0]), Y = g.Y(at[1]), R = r * g.sx, s = Math.sign(b - a), k = g.c, n = 60, P = []; for (let i = 0; i <= n; i++) { const t = rad(lerp(a, b, i / n)); P.push([X + R * Math.cos(t), Y - R * Math.sin(t)]); } const e = P[n], t = rad(b), h = Math.min(15 * g.k, R * 0.5), d = [-Math.sin(t) * s, -Math.cos(t) * s]; for (const [cc, w] of [[CO.k, 9], [CO[c], 5]]) { g.pen(cc, w); k.beginPath(); P.forEach((p, i) => i ? k.lineTo(...p) : k.moveTo(...p)); k.stroke(); } const nx1 = [-d[1], d[0]]; k.beginPath(); k.moveTo(e[0] + d[0] * h, e[1] + d[1] * h); k.lineTo(e[0] + nx1[0] * h * 0.62, e[1] + nx1[1] * h * 0.62); k.lineTo(e[0] - nx1[0] * h * 0.62, e[1] - nx1[1] * h * 0.62); k.closePath(); k.fillStyle = CO[c]; g.pen(CO.k, 2.5); k.fill(); k.stroke(); if (l) { const m = rad((a + b) / 2), q = R + g.f * (o.gap || 1.3); lbl(g, l, X + q * Math.cos(m) * 1.1, Y - q * Math.sin(m), { c: INK[c], z: o.z || 1.1 }); } };
const ln = (g, a, b, c = 'k', w = 3, dash) => g.line(a[0], a[1], b[0], b[1], CO[c] || c, w, dash);
const ci = (g, z, r, c = 'i', o = {}) => g.circ(z[0], z[1], r, { c: CO[c], w: 4, ...o });
const sh = (g, P, c = 'y', a = 0.45, o = {}) => g.poly(P, { fill: CO[c], a, w: 3, ...o });
const top = (g, s, c = '#fff', y = 0.07) => { const q = String(s).replace(/~/g, ''); lbl(g, s, g.w / 2, Math.max(g.f * 1.1, g.h * y), { bg: c, z: D.fit(g, q, 1.25, 1.6) }); };
/* a right-angle corner at p between directions a and b */
const cor = (g, p, a, b, s = 0.35) => { const A = Z.sc(s / Z.abs(a), a), B = Z.sc(s / Z.abs(b), b); g.poly([Z.add(p, A), Z.add(Z.add(p, A), B), Z.add(p, B)], { close: false, w: 3 }); };
/* a line through everything the board shows: a x + b y = c */
const fl = (g, a, b, c, col = 'i', w = 6) => { const L = g.wx(-9), R = g.wx(g.w + 9), B = g.wy(g.h + 9), U = g.wy(-9), P = Math.abs(b) > Math.abs(a) ? [[L, (c - a * L) / b], [R, (c - a * R) / b]] : [[(c - b * B) / a, B], [(c - b * U) / a, U]]; g.line(...P[0], ...P[1], CO.k, w + 4); g.line(...P[0], ...P[1], CO[col], w); };
const knob = (g, z, c, on) => { const k = g.c, X = g.X(z[0]), Y = g.Y(z[1]); k.beginPath(); k.arc(X, Y, 25, 0, 7); k.fillStyle = CO[c] + (on ? '66' : '3d'); k.fill(); g.pen(CO.k, 2.5, 1); k.stroke(); g.dot(z[0], z[1], CO[c], 11); };

/* ---------- reading typed numbers ---------- */
const num = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/\s/g, ''); if (/^-?\d*\.?\d+$/.test(s) || /^-?\d+\.$/.test(s)) return parseFloat(s); const m = s.match(/^(-?\d+)\/(-?\d+)$/); return m && +m[2] ? m[1] / m[2] : NaN; };
/* exact: a typed fraction must be the same number; a typed decimal must be rounded correctly, with two digits that count */
const same2 = (t, a) => { t = String(t).trim().replace(/[−–]/g, '-').replace(/\s/g, ''); const v = num(t), m = t.match(/\.(\d+)$/); if (near(v, a, 1e-9)) return true; if (!m || t.replace(/^-?0*\.?0*/, '').replace('.', '').length < 2 || m[1].length < 2) return false; return near(v, a, 0.5 * 10 ** -m[1].length + 1e-9); };
const same = (v, a) => near(v, a, Math.max(0.006, Math.abs(a) * 1e-4)) && (fr(a) && fr(a)[1] <= 12 ? near(v, a, 0.006) : true);

/* ---------- formulas with empty boxes ---------- */
const box = (t, fill, cur) => String(t).split('$').map((x, i) => { if (!(i % 2)) return esc(x); const s = x.replace(/@(\d)/g, (_, n) => { const f = fill[n - 1]; return f === undefined || f === null ? `\\htmlClass{hole h${n}${+n - 1 === cur ? ' cur' : ''}}{\\phantom{00}}` : `\\htmlClass{hole on h${n}}{${f}}`; }); let h; try { h = katex.renderToString('\\displaystyle ' + s, { throwOnError: true, strict: false, output: 'html', trust: c => c.command === '\\htmlClass' }); } catch (e) { h = esc(s); } return `<span class="mx" role="img" aria-label="${esc(C.speakTex(x.replace(/@(\d)/g, (_, n) => fill[n - 1] ?? ' blank ')))}">${h}</span>`; }).join('');

const CHIP = { tap: 'Your turn', lab: 'Try it', see: 'Watch', pick: 'Choose', steps: 'Build it', build: 'Build it', num: 'Your turn', mark: 'Tap them', order: 'Put in order', rule: 'The rule', one: 'Exam question', write: 'Exam question' };
const YES = ['Yes!', 'Exactly.', 'That is it.', 'Good.', 'Right.'], f1 = (f, ...a) => typeof f === 'function' ? f(...a) : f;

/* ---------- one screen. o: next(), first(ok, info), nextName, tag ---------- */
const run = (el, sc, o = {}) => {
  let dead = false, first = null, tries = 0, raf = 0, ro = null, g = null, solved = false, sel = 0; const t0 = performance.now(), k = sc.k, off = [];
  const s = { u: 0, z: null, bad: null, p: -1, pz: null, k: 0, h: Array.isArray(sc.h) ? sc.h.map(h => h.z.slice()) : [], v: Object.fromEntries((sc.sl || []).map(x => [x.k, x.v])), ok: false, gi: 0, trail: [], on: [], wr: [], ...(sc.st ? sc.st() : {}) };
  const wide = sc.d || sc.v, sheet = !wide && (sc.m || k === 'steps' || k === 'build' || k === 'num' || k === 'order'), info = {};
  const res = (ok, ans) => { if (first !== null) return; first = ok; o.first && o.first(ok, { q: sc.q || sc.t || '', ans: ans === undefined ? '' : String(ans), right: answer(sc), sec: Math.min(3600, Math.round((performance.now() - t0) / 1000)), pre: !!sc.pre, tries }); };
  if (k === 'one') { el.innerHTML = `<div class="pone"><div id="one"></div></div>`; const q = BANK.MQ[sc.id]; LEARN.ask1($('#one', el), q, { tag: '', next: o.next, nextName: o.nextName, first: (ok, i, sec) => { first = ok; o.first && o.first(ok, { bank: 'mcq', id: q.id, i, sec }); } }); return { end() {}, key: e => LEARN.keyPick(el, e), solve() { $$('.opt', el)[q.a]?.click(); $('#nq', el)?.click(); } }; }
  if (k === 'write') { el.innerHTML = '<div class="rw"></div>'; const p = BANK.PB[sc.id], stop = SOLVE($('.rw', el), p, sc.mode || 'choose', { next: () => o.next() }); return { end: stop, key: e => LEARN.keyPick(el, e) }; }

  el.innerHTML = `<div class="pl ${sheet ? 'on-sheet' : wide ? '' : 'solo'} k-${k}${sc.tall ? ' tall' : ''}">${wide ? `<div class="board"><canvas class="${k === 'tap' || k === 'lab' && sc.h ? 'grab' : k === 'mark' ? 'tapme' : ''}" tabindex="${k === 'tap' || k === 'lab' || k === 'mark' ? 0 : -1}" role="${k === 'tap' || k === 'lab' || k === 'mark' ? 'application' : 'img'}" aria-label="${esc(C.plain(sc.al || (k === 'mark' ? 'Picture with things to tap. Move with the arrow keys, choose with the space bar, then press Enter. ' : k === 'tap' ? 'Map of complex numbers. Move with the arrow keys, then press Enter. ' : 'Picture. ') + (f1(sc.q, s) || sc.h1 || '')))}"></canvas></div>` : sheet ? '<div class="board sheet"><div class="sh"></div></div>' : ''}<div class="pp"><header><span class="chip c-${sc.pre ? 'pre' : k}">${o.tag || sc.c || (sc.pre ? 'Predict' : CHIP[k])}</span><span class="gd"></span>${C.canSpeak ? `<button class="ic sayit" aria-label="Read this aloud">${C.icon('voice')}</button>` : ''}</header><div class="pq"></div><div class="pc"></div><div class="fb" aria-live="polite"></div><div class="pb"></div></div></div>`;
  const cv = $('canvas', el), pq = $('.pq', el), pc = $('.pc', el), fb = $('.fb', el), pb = $('.pb', el), shb = $('.sh', el);
  const ask = q => { pq.innerHTML = `<h1>${T(q)}</h1>`; }; ask(f1(sc.q, s) || '');
  if ($('.sayit', el)) $('.sayit', el).onclick = () => C.say(pq.textContent && (f1(sc.q, s) || '') + (sc.k === 'rule' ? sc.r.join('. ') : ''));
  const msg = (t, mood = 'talk') => { fb.innerHTML = t ? `<div class="fc">${meter(mood, '')}</div><p>${T(t)}</p>` : ''; if (t) fb.scrollIntoView({ block: 'nearest' }); };
  const btns = (...B) => { pb.innerHTML = B.map(([id, t, c]) => `<button class="btn ${c || ''}" id="${id}">${t}</button>`).join(''); };
  const on = (id, f) => { const b = $('#' + id, el); if (b) b.onclick = f; return b; };
  const nextB = (extra) => { el.firstElementChild && el.firstElementChild.classList.add('end'); btns(...(extra ? [extra] : []), ['nx', `${o.nextName || 'Next'} ➜`, 'go']); const b = on('nx', () => { if (!dead) o.next(); }); if (!('ontouchstart' in window) || matchMedia('(hover:hover)').matches) b.focus({ preventScroll: true }); if (matchMedia('(max-width:820px)').matches) { const see = () => { if (!dead) (fb.firstChild ? fb : pb).scrollIntoView({ block: 'nearest' }); }; see(); requestAnimationFrame(() => requestAnimationFrame(see)); } };

  /* drawing */
  const draw = () => { if (!g || dead) return; g.clear(); g.kn = k === 'lab'; if (sc.v) plane(g, f1(sc.v, s), sc.pl); if (sc.d) sc.d(g, s); if (s.pz) { gh(g, s.pz, 'yours', 'o', { o: sc.po && f1(sc.po, s) }); }
    if (k === 'tap') { if (sc.pts && !solved) sc.pts.forEach((p, i) => { const a = s.z && Z.eq(s.z, p); g.dot(p[0], p[1], a ? CO.y : '#ffffffe6', a ? 15 : 13); if (!a) g.put(sc.pn ? sc.pn[i] : '?', g.X(p[0]), g.Y(p[1]), { z: 0.9, halo: 'transparent', keep: 0 }); }); if (s.bad && !solved) gh(g, s.bad, sc.bl === 0 ? '' : sc.nm ? sc.nm(s.bad) : zt(s.bad), 'o', { o: sc.o || (sc.line === 0 ? s.bad : undefined) }); if (s.z && !solved && !(s.bad && Z.eq(s.z, s.bad))) { if (sc.line !== 0) g.line(...(sc.o || O0), s.z[0], s.z[1], CO.k, 3, 1); if (!sc.pts) { knob(g, s.z, 'y', 1); } } if (s.z && solved && sc.pre && !info.hit) gh(g, s.z, 'you', 'o', { o: sc.o || (sc.line === 0 ? s.z : undefined), dy: sc.line === 0 ? 1.3 : 0 }); }
    if (k === 'mark') { const R = (i, c, w, d) => { const q = sc.it[i], a = q.w / 2, b = q.h / 2; g.poly([[q.x - a, q.y - b], [q.x + a, q.y - b], [q.x + a, q.y + b], [q.x - a, q.y + b]], { c, w, dash: d }); }; if (!solved) { s.wr.forEach(i => R(i, CO.o, 8)); if (s.kb) R(s.cur, CO.i, 5, 1); } }
    if (k === 'lab') (sc.h || []).forEach((h, i) => { if (!h.hide && !h.nk) knob(g, s.h[i], h.c || 'y', i === sel); }); };
  const anim = (ms, then) => { cancelAnimationFrame(raf); if (C.calm.matches || document.hidden) { s.u = 1; draw(); then && then(); return; } const a = performance.now(); const f = t => { if (dead) return; const q = clamp((t - a) / ms, 0, 1); s.u = q; draw(); q < 1 ? raf = requestAnimationFrame(f) : then && then(); }; raf = requestAnimationFrame(f); };
  /* a table or formula that is a little too wide gets smaller, so that nobody has to push it sideways */
  const slimmer = again => $$('.hugeq,.work li,.leq,.fb p', el).forEach(e => { if (again) e.style.fontSize = ''; for (let n = 0, a = e.clientWidth, b; a && n < 6 && (b = e.scrollWidth) > a + 1; n++) { const f = parseFloat(getComputedStyle(e).fontSize), low = e.closest('.fb') ? 16 : 13.4; if (f <= low) break; e.style.fontSize = Math.max(low, f * a / b * 0.985) + 'px'; } });
  const mo = new MutationObserver(() => slimmer()); mo.observe(el, { childList: true, subtree: true }); const wide1 = () => slimmer(1); addEventListener('resize', wide1); off.push(() => { mo.disconnect(); removeEventListener('resize', wide1); });
  if (cv) { g = new G(cv); ro = new ResizeObserver(() => { g.fit(); draw(); }); ro.observe(cv); if (document.fonts && document.fonts.load) Promise.all(['bold 20px KaTeX_Main', 'italic bold 20px KaTeX_Math', "700 20px 'Baloo 2'"].map(f => document.fonts.load(f, 'pT∧→'))).then(draw, () => {}); }
  const at = e => { const r = cv.getBoundingClientRect(); return [g.wx((e.clientX - r.left) * g.w / r.width), g.wy((e.clientY - r.top) * g.h / r.height)]; };
  const pitch = z => au.glide(clamp(((g.X(z[0]) / g.w) + (1 - g.Y(z[1]) / g.h)) / 2, 0, 1));
  const good = (t, mood) => { solved = true; s.ok = true; msg(t, mood || 'cheer'); };
  const w = () => f1(sc.w, s) || '';

  let key = () => {}, solve = () => {};
  /* ---------- tap ---------- */
  if (k === 'tap') {
    const sn = sc.sn || 1, tgt = z => sc.ok ? sc.ok(z) : Z.eq(z, sc.a, sn * 0.51), [vx0, vx1, vy0, vy1] = f1(sc.v || sc.vb, s) || [0, 1, 0, 1], nm = z => sc.nm ? sc.nm(z) : zt(z), nq = z => sc.nm ? sc.nm(z) : `$${zx(z)}$`;
    const put = z => { if (solved) return; let q; if (sc.pts) q = sc.pts.reduce((a, b) => Z.abs(Z.sub(b, z)) < Z.abs(Z.sub(a, z)) ? b : a); else q = [clamp(Math.round(z[0] / sn) * sn, Math.ceil(vx0 / sn) * sn, Math.floor(vx1 / sn) * sn), clamp(Math.round(z[1] / sn) * sn, Math.ceil(vy0 / sn) * sn, Math.floor(vy1 / sn) * sn)]; if (sc.on) q = sc.on(q, s); if (!s.z || !Z.eq(q, s.z)) { s.z = q; pitch(q); } s.bad = null; draw(); const b = $('#ck', el); if (b) b.disabled = false; };
    let down = false; cv.onpointerdown = e => { if (solved) return; down = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* old browser */ } put(at(e)); }; cv.onpointermove = e => { if (down) put(at(e)); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
    const reveal = t => { solved = true; cv.classList.remove('grab'); pb.innerHTML = ''; msg(t, 'think'); anim(sc.ms || 1300, () => { au.right(info.hit ? 2 : 0); good([t, w()].filter(Boolean).join(' '), info.hit ? 'cheer' : 'talk'); nextB(); }); };
    const check = () => { if (!s.z || solved) return; const ok = tgt(s.z); if (sc.pre) { info.hit = ok; res(ok, nm(s.z)); reveal(ok ? 'You saw it coming.' : sc.pts ? 'Good guess. This is what really happens:' : `You tapped ${nq(s.z)}. This is what really happens:`); return; } if (ok) { info.hit = true; res(true, nm(s.z)); reveal(pick(YES)); return; } tries++; res(false, nm(s.z)); au.wrong(); s.bad = s.z.slice(); draw(); const why = sc.no && (typeof sc.no === 'function' ? sc.no(s.z) : sc.no); msg(`${sc.ok || sc.pts ? '' : `That place is ${nq(s.z)}. `}${why || sc.h || 'Look at the picture and try another place.'}`, 'hint'); if (tries > 1) { btns(['sw', 'Show me', 'soft'], ['ck', 'Check', 'go']); on('sw', show); on('ck', check); $('#ck', el).disabled = true; } else { const b = $('#ck', el); if (b) b.disabled = true; } };
    const show = () => { if (solved) return; res(false, 'Used “Show me”'); s.bad = null; s.z = (sc.a || sc.sol).slice(); reveal('Here it is.'); };
    btns(['ck', 'Check', 'go']); on('ck', check).disabled = true; if (sc.hint) msg(sc.hint);
    key = e => { const m = { ArrowLeft: [-sn, 0], ArrowRight: [sn, 0], ArrowUp: [0, sn], ArrowDown: [0, -sn] }[e.key]; if (solved) return; if (m) { e.preventDefault(); if (sc.pts) { const i = s.z ? sc.pts.findIndex(p => Z.eq(p, s.z)) : -1, n = sc.pts.length; put(sc.pts[(i + (m[0] + m[1] > 0 ? 1 : n - 1) + (i < 0 && m[0] + m[1] < 0 ? 1 : 0)) % n]); } else put(Z.add(s.z || (sc.o || O0), m)); } else if (sc.pts && +e.key >= 1 && +e.key <= sc.pts.length) put(sc.pts[e.key - 1]); };
    solve = () => { put(sc.a || sc.sol); check(); };
  }
  /* ---------- lab ---------- */
  if (k === 'lab') {
    const Gs = sc.g; let used = false, wait = false;
    const live = () => { if (sc.r) $('.prd', el).innerHTML = sc.r(s).map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(String(b))}</dd></div>`).join(''); if (sc.eq) $('.leq', el).innerHTML = T(sc.eq(s), { big: 1 }); (sc.sl || []).forEach(x => { const q = $(`[data-s="${x.k}"]`, el); if (q) { if (+q.value !== s.v[x.k]) q.value = s.v[x.k]; $('output', q.parentNode).textContent = x.f ? x.f(s.v[x.k]) : D.n(s.v[x.k]); } }); draw(); };
    pc.innerHTML = `${sc.sl ? `<div class="ctls">${sc.sl.map(x => `<label class="sl"><b>${T(x.n)}</b><input type="range" min="${x.a}" max="${x.b}" step="${x.s || 1}" value="${x.v}" data-s="${x.k}"><output></output></label>`).join('')}</div>` : ''}${sc.bt ? `<div class="bts">${sc.bt.map((b, i) => `<button class="btn" data-b="${i}">${T(b.t)}</button>`).join('')}</div>` : ''}${sc.eq ? '<p class="leq"></p>' : ''}${sc.r ? '<dl class="prd"></dl>' : ''}`;
    if (sc.bt) $('.bts', el).onclick = e => { const b = e.target.closest('.btn'); if (!b || wait && !solved) return; sc.bt[b.dataset.b].f(s); au.tap(2 + b.dataset.b * 3); s.u = 0; live(); anim(sc.bms || 420, test); };
    const goal = () => { wait = false; $('.gd', el).innerHTML = Gs.length > 1 ? Gs.map((_, i) => `<i class="${i < s.gi ? 'ok' : i === s.gi ? 'on' : ''}"></i>`).join('') : ''; ask(Gs[s.gi].q); msg(''); btns(['sw', 'Show me', 'soft']); on('sw', show); };
    const hit = shown => { const G1 = Gs[s.gi]; wait = true; au.right(s.gi); const t = (shown ? '' : pick(YES) + ' ') + (f1(G1.w, s) || ''); if (s.gi === Gs.length - 1) { res(!used, sc.rp ? sc.rp(s) : zt(s.h[0] || O0)); solved = true; s.ok = true; $('.gd', el).innerHTML = Gs.length > 1 ? Gs.map(() => '<i class="ok"></i>').join('') : ''; msg(t, 'cheer'); draw(); nextB(); } else { s.gi++; msg(t, 'cheer'); btns(['go', 'Go on ➜', 'go']); const b = on('go', () => { goal(); live(); }); b.focus({ preventScroll: true }); if (matchMedia('(max-width:820px)').matches) pb.scrollIntoView({ block: 'nearest' }); } };
    const test = () => { if (wait || solved) return; const G1 = Gs[s.gi]; if (G1.ok(s)) hit(false); else if (G1.near) { const t = G1.near(s); if (t) msg(t, 'hint'); } };
    const show = () => { if (wait || solved) return; used = true; res(false, 'Used “Show me”'); const G1 = Gs[s.gi], A = s.h.map(z => z.slice()), V = { ...s.v }, so = f1(G1.sol, s), B = (so.h || []).map(z => z.slice()), W = so.v || {}; wait = true; pb.innerHTML = ''; anim(900, () => { s.h = A.map((z, i) => B[i] || z); Object.assign(s.v, W); so.act && so.act(s); s.u = so.act ? 1 : 0; live(); hit(true); }); const step = () => { if (dead || s.u >= 1 || !wait) return; const q = ease(s.u); s.h = A.map((z, i) => B[i] ? Z.mix(z, B[i], q) : z); Object.keys(W).forEach(n => s.v[n] = lerp(V[n], W[n], q)); live(); requestAnimationFrame(step); }; if (!C.calm.matches) requestAnimationFrame(step); };
    const move = (i, z) => { const h = sc.h[i]; let q; if (h.on) q = h.on(z, s, i); else { const sn = h.sn || 1, v = f1(sc.v, s); q = [clamp(Math.round(z[0] / sn) * sn, Math.ceil(v[0] / sn) * sn, Math.floor(v[1] / sn) * sn), clamp(Math.round(z[1] / sn) * sn, Math.ceil(v[2] / sn) * sn, Math.floor(v[3] / sn) * sn)]; } if (h.no && h.no(q)) return; if (!Z.eq(q, s.h[i], 1e-9)) { s.h[i] = q; pitch(q); sc.move && sc.move(s, i); live(); } };
    if (sc.h) { let d = -1; cv.onpointerdown = e => { if (wait && !solved) return; const p = at(e), r = sc.h.map((h, i) => h.hide ? 1e9 : Math.hypot((s.h[i][0] - p[0]) * g.sx, (s.h[i][1] - p[1]) * g.sy)), i = r.indexOf(Math.min(...r)); if (r[i] > (sc.h.length > 1 ? 70 : 9999)) return; d = sel = i; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* old browser */ } move(i, p); draw(); }; cv.onpointermove = e => { if (d >= 0) move(d, at(e)); }; cv.onpointerup = cv.onpointercancel = () => { if (d >= 0) { d = -1; test(); } }; }
    $('.ctls', el) && ($('.ctls', el).oninput = e => { const x = e.target.dataset.s; if (!x || wait && !solved) { live(); return; } s.v[x] = +e.target.value; const q = sc.sl.find(y => y.k === x); au.glide((s.v[x] - q.a) / (q.b - q.a)); sc.move && sc.move(s, x); live(); }, $('.ctls', el).onchange = test);
    goal(); live(); let kt = 0; off.push(() => clearTimeout(kt));
    key = e => { if (!sc.h || e.target.matches('input')) return; const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (m) { e.preventDefault(); const h = sc.h[sel]; move(sel, h.key ? h.key(s.h[sel], m[0] + m[1], s) : Z.add(s.h[sel], Z.sc(h.sn || 1, m))); clearTimeout(kt); kt = setTimeout(test, 450); } else if (+e.key >= 1 && +e.key <= sc.h.length && sc.h.length > 1) { sel = e.key - 1; draw(); } };
    solve = () => { if (solved) return; if ($('#go', el)) { $('#go', el).click(); return; } const so = f1(Gs[s.gi].sol, s); (so.h || []).forEach((z, i) => { if (z) s.h[i] = z.slice(); }); Object.assign(s.v, so.v || {}); so.act && so.act(s); live(); test(); };
    s.test = () => Gs[s.gi];
  }
  /* ---------- mark ---------- */
  if (k === 'mark') {
    const IT = sc.it, A = new Set(sc.a), all = IT.map((_, i) => i); s.on = IT.map(() => false); s.cur = 0; s.kb = false;
    const got = () => all.filter(i => s.on[i]), names = L => L.map(i => IT[i].n).join(', '), many = n => ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] || String(n);
    const ready = () => { const b = $('#ck', el); if (b) b.disabled = !got().length; cv.setAttribute('aria-label', `${IT[s.cur].n}, ${s.on[s.cur] ? 'chosen' : 'not chosen'}`); };
    const tog = i => { if (solved || i < 0) return; if (sc.one) all.forEach(j => { if (j !== i) s.on[j] = false; }); s.on[i] = !s.on[i]; s.cur = i; s.wr = []; au.tap(IT.length > 12 ? i % 12 : i); draw(); ready(); };
    cv.onpointerdown = e => { const p = at(e); s.kb = false; tog(IT.findIndex(q => Math.abs(p[0] - q.x) <= q.w / 2 && Math.abs(p[1] - q.y) <= q.h / 2)); };
    const fin = t => { solved = true; s.fin = true; s.wr = []; cv.classList.remove('tapme'); pb.innerHTML = ''; msg(t, 'think'); anim(sc.ms || 900, () => { good(`${t} ${w()}`, info.hit ? 'cheer' : 'talk'); nextB(); }); };
    const show = () => { if (solved) return; res(false, 'Used “Show me”'); s.on = all.map(i => A.has(i)); fin('Here they are.'); };
    const check = () => { const L = got(); if (!L.length || solved) return; const ex = L.filter(i => !A.has(i)), ms = [...A].filter(i => !s.on[i]); if (!ex.length && !ms.length) { info.hit = true; res(true, names(L)); au.right(2); fin(pick(YES)); return; } res(false, names(L)); if (sc.pre) { au.coin(1); s.on = all.map(i => A.has(i)); fin('Good guess. This is what really happens:'); return; }
      tries++; au.wrong(); s.wr = ex; draw(); const why = sc.no && f1(sc.no, ex, ms); msg(why || `${ex.length ? `${many(ex.length)[0].toUpperCase() + many(ex.length).slice(1)} of these ${ex.length === 1 ? 'does' : 'do'} not belong. ` : 'All of these belong. '}${ms.length ? `${many(ms.length)[0].toUpperCase() + many(ms.length).slice(1)} more ${ms.length === 1 ? 'is' : 'are'} missing.` : ''} ${sc.h || ''}`, 'hint'); if (tries > 1) { btns(['sw', 'Show me', 'soft'], ['ck', 'Check', 'go']); on('sw', show); on('ck', check); } };
    btns(['ck', 'Check', 'go']); on('ck', check).disabled = true; if (sc.hint) msg(sc.hint);
    key = e => { if (solved) return; const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (m) { e.preventDefault(); s.kb = true; const c = IT[s.cur]; let b = -1, d = 1e9; all.forEach(i => { const X = (IT[i].x - c.x) * g.sx, Y = (IT[i].y - c.y) * g.sy, f = X * m[0] + Y * m[1], o1 = Math.abs(X * m[1]) + Math.abs(Y * m[0]); if (f > 2 && f + 2.5 * o1 < d) { d = f + 2.5 * o1; b = i; } }); if (b >= 0) s.cur = b; draw(); ready(); } else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); s.kb = true; tog(s.cur); } };
    solve = () => { s.on = all.map(i => A.has(i)); check(); }; ready();
  }
  /* ---------- see ---------- */
  if (k === 'see') {
    pc.innerHTML = `<div class="scrub"><button class="btn round" id="rp" aria-label="Play again">${C.icon('again')}</button><input type="range" min="0" max="1000" value="0" aria-label="Drag to move through the animation"></div>`; const rg = $('.scrub input', el); let seen = false; const cap = () => { if (sc.cap) { const L = sc.cap, i = L.findIndex((c, j) => j === L.length - 1 || s.u < c[0]); if (s.ci !== i) { s.ci = i; msg(L[i][1]); if (!solved) au.tap(i * 2); } } };
    const fin = () => { if (!seen) { seen = true; res(true, ''); solved = true; if (sc.w) msg(w(), 'cheer'); nextB(); } }, play = () => { s.u = 0; const u0 = () => { if (dead || s.u >= 1) return; rg.value = s.u * 1000; cap(); requestAnimationFrame(u0); }; anim(sc.ms || 4500, () => { rg.value = 1000; cap(); fin(); }); requestAnimationFrame(u0); };
    rg.oninput = () => { cancelAnimationFrame(raf); s.u = rg.value / 1000; au.glide(s.u); draw(); cap(); if (s.u > 0.98) fin(); }; $('#rp', el).onclick = play; const tm = setTimeout(play, 350); off.push(() => clearTimeout(tm)); solve = () => { cancelAnimationFrame(raf); clearTimeout(tm); s.u = 1; draw(); cap(); fin(); };
  }
  /* ---------- pick ---------- */
  if (k === 'pick') {
    if (sheet) shb.innerHTML = `<div class="hugeq">${T(sc.m, { big: 1 })}</div>`; const O = sc.keep ? sc.o.map((_, i) => i) : shuffle(sc.o.map((_, i) => i)); pc.innerHTML = `<div class="opts">${O.map((i, j) => `<button class="opt" data-i="${i}"><i>${j + 1}</i><span>${T(sc.o[i], { big: 1 })}</span></button>`).join('')}</div>`; if (sc.hint) msg(sc.hint);
    pc.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled || solved) return; const i = +b.dataset.i; s.p = i; if (i === 0) { s.pz = null; res(true, sc.o[0]); if (first) au.right(1); else au.coin(2); b.classList.add('yes'); $$('.opt', el).forEach(x => x.disabled = true); solved = true; if (o.exact) s.ok = true; pc.classList.add('fin'); const t = `${pick(YES)} ${w()}`; msg(t, 'cheer'); if (cv) anim(sc.ms || 1100, () => nextB()); else nextB(); } else { tries++; b.disabled = true; b.classList.add('no'); res(false, sc.o[i]); au.wrong(); s.pz = sc.oz && sc.oz[i] || null; draw(); if (cv && sc.wd) { s.u = 0; anim(900, () => { s.u = 0; }); } msg((sc.no && f1(sc.no[i], s)) || sc.h || 'Not that one. Look again and try another.', 'hint'); } };
    key = e => { const n = +e.key; if (n >= 1) $$('.opt', el)[n - 1]?.click(); }; solve = () => $('.opt[data-i="0"]', el).click();
  }
  /* ---------- steps ---------- */
  if (k === 'steps') {
    const L = sc.l, done = []; const paper = () => `<ol class="work">${sc.gv ? `<li class="gv">${T(sc.gv, { big: 1 })}</li>` : ''}${done.map((d, i) => sc.qa ? `<li class="qa${i === done.length - 1 ? ' new' : ''}"><span>${T(L[i].q, { big: 1 })}</span><b>${T(d, { big: 1 })}</b></li>` : `<li class="${i === done.length - 1 ? 'new' : ''}">${T(d, { big: 1 })}</li>`).join('')}${done.length < L.length ? '<li class="wait" aria-hidden="true">?</li>' : ''}</ol>`;
    const show = () => { const h = sheet ? shb : $('.wk', el); h.innerHTML = paper(); const q = h.lastElementChild.lastElementChild; q && q.scrollIntoView({ block: 'nearest' }); };
    pc.innerHTML = `${sheet ? '' : '<div class="wk"></div>'}<div class="so"></div>`; const so = $('.so', el); let miss = false;
    const line = () => { const x = L[s.k]; $('.gd', el).innerHTML = L.map((_, i) => `<i class="${i < s.k ? 'ok' : i === s.k ? 'on' : ''}"></i>`).join(''); show(); draw(); ask(x.q || sc.q); const N = [x.a, ...x.x], O = shuffle(N.map((_, i) => i)); so.innerHTML = `<div class="opts">${O.map((i, j) => `<button class="opt" data-i="${i}"><i>${j + 1}</i><span>${T(N[i], { big: 1 })}</span></button>`).join('')}</div>`; };
    so.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled || solved) return; const x = L[s.k], i = +b.dataset.i; if (i) { tries++; if (!miss) { miss = true; res(false, x.x[i - 1]); } b.disabled = true; b.classList.add('no'); au.wrong(); msg((x.no && x.no[i - 1]) || x.h || 'A little bug in this line. Compare it with the line above.', 'hint'); return; } done.push(x.a); s.k++; au.right(s.k - 1); if (s.k < L.length) { msg(x.w || pick(YES), 'talk'); if (cv && sc.each) { s.u = 0; anim(800, () => {}); } line(); } else { show(); so.innerHTML = ''; $('.gd', el).innerHTML = L.map(() => '<i class="ok"></i>').join(''); res(!miss, x.a); solved = true; if (o.exact) s.ok = true; ask(sc.q || x.q); const t = [x.w, w()].filter(Boolean).join(' '); msg(t || pick(YES), 'cheer'); if (cv) anim(1100, () => {}); nextB(); } };
    line(); key = e => { const n = +e.key; if (n >= 1) $$('.opt', el)[n - 1]?.click(); }; solve = () => { const b = $('.opt[data-i="0"]', el); b && b.click(); };
  }
  /* ---------- build ---------- */
  if (k === 'build') {
    const n = sc.a.length, fill = Array(n).fill(null), used = []; const tl = shuffle([...sc.a, ...(sc.x || [])]), host = () => sheet ? shb : $('.bf', el); pc.innerHTML = `${sheet ? '' : '<div class="bf"></div>'}<div class="tiles">${tl.map((t, i) => `<button class="tl" data-i="${i}">${T(`$${t}$`)}</button>`).join('')}</div>`; if (sc.hint) msg(sc.hint);
    const cur = () => fill.indexOf(null), pnt = () => { host().innerHTML = `<div class="hugeq">${box(sc.f, fill, cur())}</div>`; };
    const same1 = () => sc.a.every((a, i) => fill[i] === a) || (sc.any || []).some(p => p.every((j, i) => fill[i] === sc.a[j]));
    pnt(); const undo = i => { if (i < 0 || solved) return; fill[i] = null; const b = $(`.tl[data-i="${used[i]}"]`, el); if (b) b.disabled = false; used[i] = null; pnt(); };
    btns(['un', 'Undo', 'soft']); on('un', () => { for (let i = n - 1; i >= 0; i--) if (fill[i] !== null) { undo(i); break; } });
    host().onclick = e => { const h = e.target.closest('.hole'); if (h) undo(+(h.className.match(/h(\d)/) || [])[1] - 1); };
    pc.addEventListener('click', e => { const b = e.target.closest('.tl'); if (!b || b.disabled || solved) return; const c = cur(); if (c < 0) return; fill[c] = tl[b.dataset.i]; used[c] = b.dataset.i; b.disabled = true; au.tap(c * 2 + 1); pnt(); if (cur() >= 0) return; if (same1()) { res(true, fill.join(', ')); solved = true; au.right(2); msg(`${pick(YES)} ${w()}`, 'cheer'); $$('.tl', el).forEach(x => x.disabled = true); if (cv) anim(1000, () => {}); nextB(); } else { tries++; res(false, fill.join(', ')); au.wrong(); const bad = sc.a.map((a, i) => fill[i] === a ? -1 : i).filter(i => i >= 0); msg((sc.no && f1(sc.no, fill)) || sc.h || 'Almost. The boxes that do not fit are empty again.', 'hint'); setTimeout(() => { if (!dead) bad.forEach(undo); }, 350); } });
    key = e => { if (e.key === 'Backspace') $('#un', el)?.click(); else if (+e.key >= 1) $$('.tl', el)[e.key - 1]?.click(); }; solve = () => { if (solved) return; fill.forEach((v, i) => v !== null && undo(i)); sc.a.forEach(a => { const b = [...$$('.tl', el)].find(x => !x.disabled && tl[x.dataset.i] === a); b && b.click(); }); };
  }
  /* ---------- num ---------- */
  if (k === 'num') {
    const n = sc.a.length, form = f1(sc.f, s); let c = 0; const html = `<div class="numf${o.exact && n > 2 ? ' nw' : ''}">${sc.m && !sheet ? '' : sc.m ? `<div class="hugeq">${T(sc.m, { big: 1 })}</div>` : ''}${form.split('\n').map(l => `<div class="nl">${l.split(/(@\d)/).map(p => /^@\d$/.test(p) ? `<input class="ni" data-n="${p[1] - 1}" inputmode="none" autocomplete="off" aria-label="${esc((sc.fn || [])[p[1] - 1] || 'Your number')}" placeholder="?">` : p.trim() ? `<span>${T(p.trim(), { big: 1 })}</span>` : '').join('')}</div>`).join('')}</div>`;
    if (sheet) shb.innerHTML = html; const keys = [...'789', '⌫', ...'456', '/', ...'123', '−', '0', '.', 'OK']; pc.innerHTML = `${sheet ? '' : html}<div class="keys">${keys.map(x => `<button type="button" class="key ${x === 'OK' ? 'ok' : ''}" data-k="${x}" ${x === '⌫' ? 'aria-label="Delete"' : x === '−' ? 'aria-label="Minus"' : x === '/' ? 'aria-label="Fraction bar"' : ''}>${x}</button>`).join('')}</div>`;
    const F = $$('.ni', el), foc = i => { c = i; F.forEach((f, j) => f.classList.toggle('cur', j === i)); if (matchMedia('(hover:hover)').matches) F[i].focus({ preventScroll: true }); }; F.forEach((f, i) => { f.onfocus = () => { c = i; F.forEach((x, j) => x.classList.toggle('cur', j === i)); }; f.onclick = () => foc(i); }); if (sc.hint) msg(sc.hint); foc(0);
    const good1 = () => { if (o.exact) { const a = sc.a.slice(); return F.map((f, i) => { if (!sc.any) return same2(f.value, sc.a[i]); const j = a.findIndex(x => same2(f.value, x)); if (j < 0) return false; a.splice(j, 1); return true; }); } const V = F.map(f => num(f.value)); return sc.any ? (() => { const a = sc.a.slice(); return V.map(v => { const i = a.findIndex(x => same(v, x)); if (i < 0) return false; a.splice(i, 1); return true; }); })() : V.map((v, i) => same(v, sc.a[i])); };
    const fin = shown => { solved = true; if (o.exact) s.ok = true; F.forEach((f, i) => { if (shown) f.value = sc.dec ? d4(sc.a[i]) : o.exact ? nt(sc.a[i]) : fr(sc.a[i]) ? D.fr(sc.a[i]) : D.n(sc.a[i]); f.readOnly = true; f.classList.remove('cur', 'bad'); f.classList.add('yes'); }); $$('.key', el).forEach(b => b.disabled = true); pc.classList.add('fin'); msg(`${shown ? '' : pick(YES) + ' '}${w()}`, 'cheer'); if (cv) anim(1100, () => {}); nextB(); };
    const check = () => { if (solved) return; const e = F.findIndex(f => !f.value.trim()); if (e >= 0) { foc(e); return; } const nan = F.findIndex(f => Number.isNaN(num(f.value))); if (nan >= 0) { toast('Type a number, like 12, −3, 0.5 or 3/4'); foc(nan); return; } const R = good1(), a = F.map(f => f.value).join(', '); if (R.every(Boolean)) { res(true, a); au.right(2); fin(false); return; } tries++; res(false, a); au.wrong(); F.forEach((f, i) => { f.classList.toggle('yes', R[i]); f.classList.toggle('bad', !R[i]); }); const vals = F.map(f => num(f.value)), t = (sc.no && f1(sc.no, vals)) || ''; msg(`${n > 1 && R.some(Boolean) ? 'The green box is right. ' : ''}${t || sc.h || 'Look again.'}`, 'hint'); foc(R.indexOf(false)); F[c].select(); if (tries > 1) { btns(['sw', 'Show me', 'soft']); on('sw', () => fin(true)); } };
    $('.keys', el).onpointerdown = e => e.preventDefault(); $('.keys', el).onclick = e => { const x = e.target.closest('.key')?.dataset.k; if (!x || solved) return; const f = F[c]; if (x === 'OK') { check(); return; } if (f.classList.contains('bad') && x !== '⌫') { f.value = ''; f.classList.remove('bad'); } f.value = x === '⌫' ? f.value.slice(0, -1) : f.value + x; };
    key = e => { if (e.key === 'Enter' && !solved) { e.preventDefault(); check(); } else if (/^[\d./-]$/.test(e.key) && !e.target.matches('.ni') && !solved) F[c].value += e.key === '-' ? '−' : e.key; }; solve = () => { F.forEach((f, i) => f.value = sc.dec ? d4(sc.a[i]) : o.exact ? nt(sc.a[i]) : fr(sc.a[i]) ? D.fr(sc.a[i]) : String(sc.a[i])); check(); };
  }
  /* ---------- order ---------- */
  if (k === 'order') {
    const n = sc.l.length, O = shuffle(sc.l.map((_, i) => i)); let miss = false; const pnt = () => { shb.innerHTML = `<ol class="work nums">${sc.l.slice(0, s.k).map((x, i) => `<li class="${i === s.k - 1 ? 'new' : ''}"><span>${T(x, { big: 1 })}</span></li>`).join('')}${s.k < n ? '<li class="wait" aria-hidden="true">?</li>' : ''}</ol>`; }; pnt(); pc.innerHTML = `<div class="tiles col1">${O.map(i => `<button class="tl" data-i="${i}">${T(sc.l[i])}</button>`).join('')}</div>`;
    pc.onclick = e => { const b = e.target.closest('.tl'); if (!b || b.disabled || solved) return; const i = +b.dataset.i; if (sc.l[i] === sc.l[s.k]) { b.hidden = true; s.k++; au.right(s.k - 1); pnt(); if (s.k === n) { res(!miss, ''); solved = true; msg(`${pick(YES)} ${w()}`, 'cheer'); nextB(); } } else { miss = true; res(false, sc.l[i]); au.wrong(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); msg(sc.h || 'That one comes later. What must be done before it?', 'hint'); } };
    key = e => { const L = [...$$('.tl', el)].filter(b => !b.hidden); if (+e.key >= 1) L[e.key - 1]?.click(); }; solve = () => { for (let i = 0; i < n; i++) { const b = [...$$('.tl', el)].find(x => !x.hidden && sc.l[x.dataset.i] === sc.l[s.k]); b && b.click(); } };
  }
  /* ---------- rule ---------- */
  if (k === 'rule') {
    ask(sc.h1 || sc.q || ''); pc.innerHTML = `<div class="rule1">${sc.r.map((x, i) => `<p style="--i:${i}">${T(x, { big: 1 })}</p>`).join('')}</div>${sc.t ? `<p class="rt1">${T(sc.t)}</p>` : ''}`; res(true, ''); solved = true; nextB(); if (cv && sc.d) { if (C.calm.matches) s.u = 1; else { const ms = sc.ms || 2600, a = performance.now(); const f = t => { if (dead) return; const q = ((t - a) % (ms + 1300)) / ms; s.u = clamp(q, 0, 1); draw(); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); } }
    solve = () => {};
  }
  if (cv) requestAnimationFrame(() => { if (!dead) { g.fit(); draw(); } });
  return { end() { dead = true; cancelAnimationFrame(raf); ro && ro.disconnect(); off.forEach(f => f()); }, key(e) { if (e.key === 'Enter' && !e.target.closest('button,a')) { const b = $('#nx', el) || $('#go', el) || $('#ck', el); if (b && !b.disabled && !(k === 'num' && !solved)) { e.preventDefault(); b.click(); return; } } key(e); }, solve: () => solve(), get board() { return g; }, state: s, isDone: () => solved, sc };
};

/* what the teacher sees as the right answer */
const answer = sc => { const k = sc.k; try { return k === 'mark' ? (sc.ans || sc.a.map(i => sc.it[i].n).join(', ')) : k === 'tap' ? (sc.ans || (sc.a ? `$${zx(sc.a)}$` : `$${zx(sc.sol)}$, for example`)) : k === 'pick' ? sc.o[0] : k === 'steps' ? (sc.qa ? sc.l.map((x, i) => `${i + 1}. ${x.a}`).join(' ') : sc.l[sc.l.length - 1].a) : k === 'build' ? sc.f.replace(/@(\d)/g, (_, n) => sc.a[n - 1]) : k === 'num' ? sc.f.replace(/@(\d)/g, (_, n) => `$${sc.dec ? String(+sc.a[n - 1].toFixed(4)) : nX(sc.a[n - 1])}$`).replace(/\$?\n\$?/g, m => m.length === 3 ? ',\\quad ' : m[0] === '$' ? '$, ' : m.length === 2 ? ', $' : ', ').replace(/\$[ ]*\$/g, '\\ ') : k === 'order' ? sc.l.map((x, i) => `${i + 1}. ${x}`).join(' ') : k === 'lab' ? sc.ans || sc.g.map(g => typeof g.w === 'function' ? '' : g.w).filter(Boolean).join(' ') : k === 'rule' ? sc.r.join(' ; ') : ''; } catch (e) { return ''; } };

/* ---------- how a course is written ---------- */
const PLAYS = window.PLAYS = []; let unitNow;
const unit = (n, t, sub, col, ex, ch = 2) => { unitNow = { n, t, sub, col, ex: ex || [], les: [], ch, id: ch === 2 ? 'c' + n : `c${ch}.${n}` }; PLAYS.push(unitNow); };
const lesson = (id, t, line, ic, sc) => unitNow.les.push({ id, t, line, ic, sc, u: unitNow });

window.PK = { T, G, YES, nt, nX, Z, I, ar, gh, pt, turn, ln, ci, sh, top, cor, fl, lbl, plane, knob, nx, zx, zb, zt, sg, px, wrap, ri, rz, rad, pi, near, run, answer, unit, lesson, CO, O0, D, clamp, lerp, seg, ease, rnd, pick, shuffle, num, past };
})();
