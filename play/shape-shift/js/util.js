/* Shape Shift: small helpers and the 3D drawing engine.
   Nothing here touches the page, so the tests can load it in Node. */
(function (g) {
  'use strict';
  const SS = g.SS = g.SS || {};
  SS.games = {};
  const C = SS.C = { ink: '#0E2A2B', ruby: '#E8274B', gold: '#FFC629', leaf: '#12B48B', sky: '#3E8EF7', paper: '#FFFFFF', mist: '#DDF2EA', dim: '#B9D3CB' };
  SS.HUES = [C.ruby, C.gold, C.leaf, C.sky];

  /* ---------- random numbers that repeat for the same seed ---------- */
  SS.rng = seed => {
    let a = 2166136261;
    for (const ch of String(seed)) { a ^= ch.charCodeAt(0); a = Math.imul(a, 16777619); }
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = l => l[Math.floor(r() * l.length)];
    r.shuffle = l => { const o = l.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    r.sample = (l, n) => r.shuffle(l).slice(0, n);
    return r;
  };
  /* keep trying until make() returns something */
  SS.until = make => { for (let i = 0; i < 60000; i++) { const v = make(i); if (v) return v; } throw Error('No question found'); };
  /* right + wrong options, no doubles, shuffled. Each option is { k: key, svg | txt } */
  SS.options = (r, right, wrongs, n) => {
    const seen = new Set([right.k]), list = [right];
    for (const w of wrongs) if (list.length < n && !seen.has(w.k)) { seen.add(w.k); list.push(w); }
    if (list.length < n) return null;
    const opts = r.shuffle(list);
    return { opts, a: opts.indexOf(right) };
  };
  /* number answers in order. The right one can sit anywhere from first to last, so its place gives nothing away.
     near: tempting wrong answers, used first. */
  SS.numOptions = (r, right, near, n, min = 0, max = Infinity) => {
    const side = (ok, step) => { const l = [...new Set(near.filter(v => ok(v) && v >= min && v <= max))]; for (let v = right + step; l.length < n && v >= min && v <= max; v += step) if (!l.includes(v)) l.push(v); return l; };
    const lo = side(v => v < right, -1), hi = side(v => v > right, 1), low = Math.max(0, n - 1 - hi.length), high = Math.min(n - 1, lo.length); if (low > high) return null;
    const k = r.int(low, high), list = lo.slice(0, k).concat(right, hi.slice(0, n - 1 - k)).sort((x, y) => x - y);
    return { opts: list.map(v => ({ k: v, txt: '' + v })), a: list.indexOf(right) };
  };
  SS.range = n => Array.from({ length: n }, (_, i) => i);
  SS.shade = (hex, f) => { if (hex.length === 4) hex = '#' + [...hex.slice(1)].map(c => c + c).join(''); const n = parseInt(hex.slice(1), 16), to = f > 0 ? [255, 255, 255] : [14, 42, 43], k = Math.abs(f); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v + (to[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

  /* ---------- SVG strings ---------- */
  let uid = 0; SS.uid = p => (p || 'u') + (++uid);
  const f = n => Math.round(n * 100) / 100; SS.f = f;
  SS.svg = (w, h, inner, label, x = 0, y = 0) => `<svg viewBox="${f(x)} ${f(y)} ${f(w)} ${f(h)}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;
  SS.poly = (pts, attr) => `<polygon points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" ${attr || ''}/>`;
  SS.txt = (x, y, s, size, attr) => `<text x="${f(x)}" y="${f(y + size * .35)}" font-size="${size}" text-anchor="middle" ${attr || ''}>${s}</text>`;
  /* a cell drawn from four small triangles: bits 1 top, 2 right, 4 bottom, 8 left */
  SS.mask = (m, x, y, s, fill, extra) => {
    if (!m) return ''; const c = [x + s / 2, y + s / 2], q = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
    if (m === 15) return `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="${fill}" ${extra || ''}/>`;
    let out = ''; for (let i = 0; i < 4; i++) if (m >> i & 1) out += SS.poly([q[i], q[(i + 1) % 4], c], `fill="${fill}" ${extra || `stroke="${fill}" stroke-width=".6"`}`); return out;
  };
  SS.maskX = m => (m & 5) | ((m & 2) << 2) | ((m & 8) >> 2);             /* left-right mirror */
  SS.maskY = m => (m & 10) | ((m & 1) << 2) | ((m & 4) >> 2);            /* top-bottom mirror */

  /* ---------- 3D: flat (orthographic) camera, ink outlines ----------
     x goes right, y goes away from you, z goes up. */
  const rad = d => d * Math.PI / 180;
  SS.cam = (yaw, pitch) => {
    const ca = Math.cos(rad(yaw)), sa = Math.sin(rad(yaw)), cp = Math.cos(rad(pitch)), sp = Math.sin(rad(pitch));
    const p = v => { const X = v[0] * ca - v[1] * sa, Y = v[0] * sa + v[1] * ca; return [X, -(v[2] * cp + Y * sp), v[2] * sp - Y * cp]; };
    p.toward = n => n[2] * sp - (n[0] * sa + n[1] * ca) * cp;
    return p;
  };
  const FACES = [
    { n: [0, 0, 1], q: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] }, { n: [0, 0, -1], q: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] },
    { n: [0, -1, 0], q: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] }, { n: [0, 1, 0], q: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]] },
    { n: [1, 0, 0], q: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] }, { n: [-1, 0, 0], q: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] }
  ];
  SS.FACES = FACES;
  /* cubes: [x,y,z,colour,opacity]. o: yaw, pitch, s (pixels per cube), gap [gx,gy,gz], c (centre), flat (no shading) */
  SS.cubes = (cubes, o) => {
    const p = SS.cam(o.yaw, o.pitch), s = o.s || 40, gap = o.gap || [0, 0, 0], c = o.c || [0, 0, 0], has = new Set(cubes.map(q => q.slice(0, 3).join()));
    const pos = q => q.slice(0, 3).map((v, i) => v * (1 + gap[i]) - c[i] * (1 + gap[i]) + (c[i] ? gap[i] / 2 : 0));
    let out = '';
    cubes.map(q => { const w = pos(q); return { q, w, d: p([w[0] + .5, w[1] + .5, w[2] + .5])[2] }; }).sort((a, b) => a.d - b.d).forEach(({ q, w }) => {
      let one = '';
      for (const [fi, F] of FACES.entries()) {
        const t = p.toward(F.n); if (t < .012) continue;
        const ax = F.n.findIndex(v => v); if (!gap[ax] && has.has(q.slice(0, 3).map((v, i) => v + F.n[i]).join())) continue;
        const col = (typeof q[3] === 'function' ? q[3](fi) : q[3]) || SS.C.leaf, lit = o.flat ? 0 : F.n[2] > 0 ? .34 : F.n[1] ? 0 : -.3;
        const pts = F.q.map(v => p([v[0] + w[0], v[1] + w[1], v[2] + w[2]]).map(k => k * s));
        one += SS.poly(pts, `fill="${SS.shade(col, lit)}" stroke="${SS.C.ink}" stroke-width="${o.line || 3}" stroke-linejoin="round"`);
      }
      out += q[4] != null && q[4] < 1 ? `<g opacity="${q[4]}">${one}</g>` : one;
    });
    return out;
  };
  /* flat pictures placed in space: { o, u, v, art, fill, back } where o is a corner and u, v are the sides */
  SS.sheets = (list, yaw, pitch, s, line = 3) => {
    const p = SS.cam(yaw, pitch), P = v => p(v).map(k => k * s), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    return list.map(q => ({ q, d: p(q.o.map((k, i) => k + (q.u[i] + q.v[i]) / 2))[2], t: p.toward(cross(q.u, q.v)) })).sort((a, b) => a.d - b.d).map(({ q, t }) => {
      if (q.solid && t <= .001) return '';
      const o = P(q.o), u = P(q.u), v = P(q.v), n = cross(q.u, q.v), lit = q.solid ? (n[2] > .7 ? .3 : Math.abs(n[1]) > .7 ? 0 : Math.abs(n[0]) > .7 ? -.18 : .08) : t > 0 ? 0 : -.2, fill = SS.shade(t > 0 ? q.fill : q.back || q.fill, lit);
      return `<g ${q.attr || ''} transform="matrix(${[u[0], u[1], v[0], v[1], o[0], o[1]].map(k => Math.round(k * 1000) / 1000).join(' ')})"><rect width="1" height="1" fill="${fill}" stroke="${SS.C.ink}" stroke-width="${line}" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>${t > 0 ? q.art || '' : q.backArt || ''}</g>`;
    }).join('');
  };
  /* turn vector v about unit axis k by a degrees */
  SS.spin = (v, k, deg) => { const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), d = v[0] * k[0] + v[1] * k[1] + v[2] * k[2], x = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]]; return v.map((q, i) => q * c + x[i] * s + k[i] * d * (1 - c)); };

  /* ---------- shapes made of squares ---------- */
  const P = SS.shape = {
    norm: c => { const x = Math.min(...c.map(p => p[0])), y = Math.min(...c.map(p => p[1])); return c.map(p => [p[0] - x, p[1] - y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); },
    turn: c => P.norm(c.map(([x, y]) => [-y, x])),                        /* quarter turn right on screen */
    flip: c => P.norm(c.map(([x, y]) => [-x, y])),
    key: c => P.norm(c).map(p => p.join()).join(' '),
    spins: c => { const o = [P.norm(c)]; for (let i = 0; i < 3; i++) o.push(P.turn(o[i])); return o; },
    all: c => P.spins(c).concat(P.spins(P.flip(c))),
    free: c => P.all(c).map(P.key).sort()[0],                             /* same key for every turn and flip */
    fixed: c => P.spins(c).map(P.key).sort()[0],                          /* same key for every turn */
    size: c => [Math.max(...c.map(p => p[0])) + 1, Math.max(...c.map(p => p[1])) + 1],
    near: ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]],
    of(n) { if (P.of[n]) return P.of[n]; let set = new Map([[P.free([[0, 0]]), [[0, 0]]]]); for (let i = 1; i < n; i++) { const next = new Map(); for (const c of set.values()) { const has = new Set(c.map(String)); for (const p of c) for (const q of P.near(p)) if (!has.has(String(q))) { const s = P.norm(c.concat([q])), k = P.free(s); if (!next.has(k)) next.set(k, s); } } set = next; } return (P.of[n] = [...set.values()]); },
    draw: (c, s, fill, o = {}) => c.map((p, i) => `<rect x="${f(p[0] * s + (o.x || 0))}" y="${f(p[1] * s + (o.y || 0))}" width="${s}" height="${s}" fill="${typeof fill === 'function' ? fill(p, i) : fill}" stroke="${C.ink}" stroke-width="${o.line || 3}" stroke-linejoin="round" ${o.attr ? o.attr(p, i) : ''}/>`).join('')
  };

  /* ---------- nets of a cube ----------
     Lay the net on the table and fold it up from its first square. Gives each square's direction. */
  SS.net = {
    tree(cells, root = 0) {
      const at = new Map(cells.map((c, i) => [c.join(), i])), out = [], seen = new Set([root]), q = [{ i: root, up: null }];
      while (q.length) { const n = q.shift(); out.push(n); cells[n.i] && [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const j = at.get([cells[n.i][0] + d[0], cells[n.i][1] + d[1]].join()); if (j != null && !seen.has(j)) { seen.add(j); q.push({ i: j, up: n.i, d }); } }); }
      return out;
    },
    /* t from 0 (flat) to 1 (folded). Screen rows go down, so row r sits at y = -r */
    fold(cells, t, root = 0) {
      const res = [], base = cells[root];
      for (const n of SS.net.tree(cells, root)) {
        if (n.up == null) { res[n.i] = { o: [base[0], -base[1] - 1, 0], u: [1, 0, 0], v: [0, 1, 0] }; continue; }
        const p = res[n.up], [dx, dy] = n.d, plus = (a, b, k = 1) => a.map((q, i) => q + b[i] * k);
        /* the shared edge is the hinge: its direction, a point on it, and the flat corner of this square */
        const axis = dx ? p.v : p.u, pin = dx > 0 ? plus(p.o, p.u) : dy < 0 ? plus(p.o, p.v) : p.o, o0 = dx ? plus(p.o, p.u, dx) : plus(p.o, p.v, -dy);
        const spin = v => SS.spin(v, axis, 90 * t * (dx > 0 || dy > 0 ? -1 : 1));
        res[n.i] = { o: plus(pin, spin(o0.map((q, i) => q - pin[i]))), u: spin(p.u), v: spin(p.v) };
      }
      return res;
    },
    /* rounded centre of every square after folding; a real net gives six different ones */
    ends: cells => SS.net.fold(cells, 1).map(q => q.o.map((k, i) => Math.round((k + (q.u[i] + q.v[i]) / 2) * 2)).join()),
    ok: cells => new Set(SS.net.ends(cells)).size === 6,
    opposite(cells, i) { const F = SS.net.fold(cells, 1), n = q => { const { u, v } = q; return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map(Math.round); }, a = n(F[i]); return F.findIndex(q => n(q).every((k, j) => k === -a[j])); }
  };
  if (typeof module !== 'undefined') module.exports = SS;
})(typeof window !== 'undefined' ? window : globalThis);
