/* Block Party. Geometry for the Shape Yard and the Pizza Place: polygons, tile puzzles, cutting, and block builds. Pure data and maths. */
(function (root) {
  'use strict';
  const BP = root.BP, G = BP.G = {}, H = Math.sqrt(3) / 2;
  const reg = (n, r = 1, t = -90) => Array.from({ length: n }, (_, i) => { const a = (t + 360 * i / n) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
  /* every polygon fits in a box about 2 units wide, centred on 0,0 */
  G.poly = {
    triangle: reg(3, 1.1).map(([x, y]) => [x, y + .18]), square: [[-.8, -.8], [.8, -.8], [.8, .8], [-.8, .8]], rectangle: [[-1.15, -.7], [1.15, -.7], [1.15, .7], [-1.15, .7]],
    rhombus: [[0, -1], [.66, 0], [0, 1], [-.66, 0]], trapezoid: [[-.55, -.55], [.55, -.55], [1.1, .55], [-1.1, .55]], hexagon: reg(6, 1.02, 0), pentagon: reg(5, 1.02), circle: reg(48, 1),
    tall: [[-.6, -1.1], [.6, -1.1], [.6, 1.1], [-.6, 1.1]], righttri: [[-.9, -.9], [.9, .9], [-.9, .9]], wide: [[-1.2, -.8], [1.2, -.8], [1.2, .8], [-1.2, .8]], longtri: [[-1.1, .7], [1.1, .7], [-.3, -.8]], kite: [[-1.1, .55], [-.5, -.55], [1.1, -.55], [.5, .55]]
  };
  G.area = p => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;
  G.mid = p => { let A = 0, X = 0, Y = 0; p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % p.length], c = x * v - u * y; A += c; X += (x + u) * c; Y += (y + v) * c; }); return [X / (3 * A), Y / (3 * A)]; };
  /* cut one polygon with the line through a and b */
  G.split = function (p, a, b) {
    const side = ([x, y]) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), L = [], R = [];
    p.forEach((q, i) => { const n = p[(i + 1) % p.length], s = side(q), t = side(n), e = 1e-6; if (s >= -e) L.push(q); if (s <= e) R.push(q); if ((s > e && t < -e) || (s < -e && t > e)) { const k = s / (s - t), m = [q[0] + k * (n[0] - q[0]), q[1] + k * (n[1] - q[1])]; L.push(m); R.push(m); } });
    return [L, R].filter(x => x.length > 2 && G.area(x) > 1e-4);
  };
  G.clean = p => p.filter((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > 1e-4 && Math.hypot(q[0] - a[0], q[1] - a[1]) > 1e-4; });
  G.kind = function (poly) {
    const p = G.clean(poly), n = p.length; if (n === 3) return 'triangle'; if (n !== 4) return n === 6 ? 'hexagon' : 'other';
    const v = p.map((q, i) => { const m = p[(i + 1) % 4]; return [m[0] - q[0], m[1] - q[1]]; }), len = v.map(x => Math.hypot(...x)), par = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-3 * Math.hypot(...a) * Math.hypot(...b) * 10, sq = Math.abs(v[0][0] * v[1][0] + v[0][1] * v[1][1]) < 1e-3, p1 = par(v[0], v[2]), p2 = par(v[1], v[3]);
    if (p1 && p2) return sq ? (Math.abs(len[0] - len[1]) < .02 ? 'square' : 'rectangle') : Math.abs(len[0] - len[1]) < .02 ? 'rhombus' : 'slanted'; return p1 || p2 ? 'trapezoid' : 'other';
  };

  /* shapes to cut: the outline, and the dots a cut can start or end on */
  const corners = p => p.map((q, i) => { const n = p[(i + 1) % p.length]; return [q, [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2]]; }).flat();
  const R3 = [[-1.2, -.8], [1.2, -.8], [1.2, .8], [-1.2, .8]];
  G.cuts = {
    square: { p: [[-1, -1], [1, -1], [1, 1], [-1, 1]] }, rectangle: { p: [[-1.35, -.85], [1.35, -.85], [1.35, .85], [-1.35, .85]] },
    circle: { p: G.poly.circle.map(q => q.slice()), dots: reg(8, 1) }, triangle: { p: G.poly.triangle }, hexagon: { p: G.poly.hexagon }, rhombus: { p: G.poly.rhombus }, trapezoid: { p: G.poly.trapezoid, dots: [[-.55, -.55], [0, -.55], [.55, -.55], [1.1, .55], [.55, .55], [0, .55], [-.55, .55], [-1.1, .55]] },
    threeTwo: { p: R3, dots: [[-1.2, -.8], [-.4, -.8], [.4, -.8], [1.2, -.8], [1.2, .8], [.4, .8], [-.4, .8], [-1.2, .8]] }
  };
  Object.values(G.cuts).forEach(c => { c.dots = c.dots || corners(c.p); });
  /* do these pieces fit what was asked? */
  G.fits = function (want, pieces) {
    const a = pieces.map(G.area), max = Math.max(...a), min = Math.min(...a), even = (max - min) / max < .03, kinds = pieces.map(G.kind).sort().join('+');
    if (want === 'halves') return pieces.length === 2 && even; if (want === 'fourths') return pieces.length === 4 && even; return kinds === want;
  };
  /* one right way to cut, as pairs of dots (used by "Show me") */
  G.solve = function (shape, want) {
    const { p, dots } = G.cuts[shape], pairs = []; dots.forEach((a, i) => dots.forEach((b, j) => { if (j > i && G.split(p, a, b).length === 2) pairs.push([i, j]); }));
    const cut = list => list.reduce((ps, [i, j]) => ps.flatMap(q => G.split(q, dots[i], dots[j])), [p]);
    for (const x of pairs) if (G.fits(want, cut([x]))) return [x];
    for (const x of pairs) for (const y of pairs) if (G.fits(want, cut([x, y]))) return [x, y];
    return null;
  };

  /* ---------- tile puzzles. Points are on a triangle grid (t) or a square grid (s) ---------- */
  const t = (...q) => q.map(([a, b]) => [a + b / 2, -b * H]), s = (...q) => q.map(([a, b]) => [a, -b]);
  const up = (a, b) => ['triangle', t([a, b], [a + 1, b], [a, b + 1])], dn = (a, b) => ['triangle', t([a + 1, b], [a + 1, b + 1], [a, b + 1])], sq = (a, b, k = 1) => ['square', s([a, b], [a + k, b], [a + k, b + k], [a, b + k])];
  const rt = (...q) => ['righttri', s(...q)], rect = (a, b, w, h) => ['rectangle', s([a, b], [a + w, b], [a + w, b + h], [a, b + h])], hexT = [up(0, 0), dn(-1, 0), up(-1, 0), dn(-1, -1), up(0, -1), dn(0, -1)];
  const trapU = ['trapezoid', t([-1, 0], [1, 0], [0, 1], [-1, 1])], trapD = ['trapezoid', t([-1, 0], [1, 0], [1, -1], [0, -1])];
  G.puzzles = {
    rhombusT: { name: 'rhombus', s: [up(0, 0), dn(0, 0)] }, trapT: { name: 'trapezoid', s: [up(0, 0), dn(0, 0), up(1, 0)] }, hexT: { name: 'hexagon', s: hexT }, hexZ: { name: 'hexagon', s: [trapU, trapD] },
    hexR: { name: 'hexagon', s: [['rhombus', t([0, 0], [1, 0], [0, 1], [-1, 1])], ['rhombus', t([0, 0], [-1, 1], [-1, 0], [0, -1])], ['rhombus', t([0, 0], [0, -1], [1, -1], [1, 0])]] },
    hexMix: { name: 'hexagon', s: [trapU, ['rhombus', t([0, 0], [0, -1], [1, -1], [1, 0])], ['triangle', t([-1, 0], [0, 0], [0, -1])]] },
    rectS: { name: 'rectangle', s: [sq(0, 0), sq(1, 0)] }, squareS: { name: 'bigger square', s: [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1)] }, squareT: { name: 'square', s: [rt([0, 0], [1, 0], [0, 1]), rt([1, 0], [1, 1], [0, 1])] },
    triT: { name: 'bigger triangle', s: [up(0, 0), up(1, 0), dn(0, 0), up(0, 1)] }, triS: { name: 'triangle', s: [rt([0, 0], [1, 0], [1, 1]), rt([1, 0], [2, 0], [1, 1])] },
    rhombusR: { name: 'bigger rhombus', s: [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => ['rhombus', t([a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1])]) }, triMix: { name: 'bigger triangle', s: [['trapezoid', t([0, 0], [2, 0], [1, 1], [0, 1])], up(0, 1)] },
    rectR: { name: 'bigger rectangle', s: [rect(0, 0, 2, 1), rect(0, 1, 2, 1), rect(2, 0, 2, 1), rect(2, 1, 2, 1)] }, squareR: { name: 'square', s: [rect(0, 0, 2, 1), rect(0, 1, 2, 1)] },
    house: { name: 'house', s: [sq(0, 0), ['triangle', [[0, -1], [1, -1], [.5, -1 - H]]]] }, boat: { name: 'boat', s: [['trapezoid', [[-1, 0], [1, 0], [.5, H], [-.5, H]]], rt([0, .1], [1, .1], [0, 1.1])] },
    fish: { name: 'fish', s: [...hexT.map(x => x), ['triangle', t([1, 0], [2, 0], [2, -1])], ['triangle', t([1, 0], [1, 1], [2, 0]).map(q => q)]] },
    tree: { name: 'tree', s: [['trapezoid', [[-1, 0], [1, 0], [.5, -H], [-.5, -H]]], ['triangle', [[-.5, -H], [.5, -H], [0, -2 * H]]], sq(-.5, -1)] },
    star: { name: 'star', s: [['hexagon', reg(6, 1, 0)], ...Array.from({ length: 6 }, (_, i) => { const h = reg(6, 1, 0), a = h[i], b = h[(i + 1) % 6]; return ['triangle', [a, b, [a[0] + b[0], a[1] + b[1]]]]; })] },
    rocket: { name: 'rocket', s: [sq(0, 0), sq(0, 1), ['triangle', [[0, -2], [1, -2], [.5, -2 - H]]], rt([0, 0], [-1, 0], [0, 1]), rt([1, 0], [2, 0], [1, 1])] }, crown: { name: 'crown', s: [rect(0, 0, 3, 1), ['triangle', [[0, -1], [1, -1], [.5, -1 - H]]], ['triangle', [[1, -1], [2, -1], [1.5, -1 - H]]], ['triangle', [[2, -1], [3, -1], [2.5, -1 - H]]]] },
    hexTT: { name: 'hexagon', s: [trapU, dn(-1, -1), up(0, -1), dn(0, -1)] }, hexRT: { name: 'hexagon', s: [['rhombus', t([0, 0], [1, 0], [0, 1], [-1, 1])], ['rhombus', t([0, 0], [-1, 1], [-1, 0], [0, -1])], up(0, -1), dn(0, -1)] },
    triRh: { name: 'bigger triangle', s: [['rhombus', t([0, 0], [1, 0], [1, 1], [0, 1])], up(1, 0), up(0, 1)] }, triHex: { name: 'bigger triangle', s: [['hexagon', t([1, 0], [2, 0], [2, 1], [1, 2], [0, 2], [0, 1])], up(0, 0), up(2, 0), up(0, 2)] },
    rhombusM: { name: 'bigger rhombus', s: [['trapezoid', t([0, 0], [2, 0], [1, 1], [0, 1])], up(0, 1), ['trapezoid', t([0, 2], [2, 2], [2, 1], [1, 1])], dn(1, 0)] }, trapL: { name: 'long trapezoid', s: [up(0, 0), dn(0, 0), up(1, 0), dn(1, 0), up(2, 0)] },
    rectL: { name: 'long rectangle', s: [sq(0, 0), sq(1, 0), sq(2, 0)] }, arrow: { name: 'arrow', s: [rect(0, 0, 2, 1), ['triangle', s([2, -.5], [2, 1.5], [3.3, .5])]] }, gem: { name: 'gem', s: [['trapezoid', [[-1, 0], [1, 0], [.5, -.7], [-.5, -.7]]], ['triangle', [[-1, 0], [1, 0], [0, 1.6]]]] },
    pinwheel: { name: 'pinwheel', s: [rt([0, 0], [1, 0], [1, 1]), rt([0, 0], [0, 1], [-1, 1]), rt([0, 0], [-1, 0], [-1, -1]), rt([0, 0], [0, -1], [1, -1])] }, bow: { name: 'bow', s: [['triangle', [[0, 0], [-1.1, -.7], [-1.1, .7]]], ['triangle', [[0, 0], [1.1, -.7], [1.1, .7]]]] },
    cat: { name: 'cat face', s: [sq(0, 0, 2), rt([0, 2], [.8, 2], [0, 2.9]), rt([2, 2], [1.2, 2], [2, 2.9])] }, fort: { name: 'castle', s: [rect(0, 0, 3, 1), sq(0, 1), sq(2, 1), ['triangle', [[0, -2], [1, -2], [.5, -2 - H]]], ['triangle', [[2, -2], [3, -2], [2.5, -2 - H]]]] },
    lamp2: { name: 'lamp', s: [['trapezoid', [[-1, 0], [1, 0], [.5, -.9], [-.5, -.9]]], rect(-.2, -1.2, .4, 1.2), ['triangle', [[-.8, 1.9], [.8, 1.9], [0, 1.2]]]] }, bird: { name: 'bird', s: [['rhombus', t([0, 0], [1, 0], [1, 1], [0, 1])], ['triangle', t([0, 0], [0, 1], [-1, 1])], ['triangle', t([1, 1], [2, 0], [2, 1])]] }
  };
  G.box = polys => { const xs = polys.flat().map(q => q[0]), ys = polys.flat().map(q => q[1]); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; };

  /* ---------- block builds: type, then x (right), y (back), z (up) ---------- */
  G.builds = {
    tower2: { name: 'tall prism', b: [['cube', 0, 0, 0], ['cube', 0, 0, 1]] }, row2: { name: 'long prism', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0]] }, row3: { name: 'long prism', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0]] },
    wall: { name: 'wall', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 0, 0, 1], ['cube', 1, 0, 1]] }, steps: { name: 'steps', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 0, 0, 1]] },
    rocket: { name: 'rocket', b: [['cylinder', 0, 0, 0], ['cone', 0, 0, 1]] }, party: { name: 'party hat box', b: [['cube', 0, 0, 0], ['cone', 0, 0, 1]] }, tall: { name: 'tall tube', b: [['cylinder', 0, 0, 0], ['cylinder', 0, 0, 1]] },
    castle: { name: 'castle', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0], ['cone', 0, 0, 1], ['cone', 2, 0, 1]] }, tower: { name: 'tower', b: [['cube', 0, 0, 0], ['cylinder', 0, 0, 1], ['cone', 0, 0, 2]] },
    gate: { name: 'gate', b: [['cylinder', 0, 0, 0], ['cylinder', 2, 0, 0], ['cube', 0, 0, 1], ['cube', 1, 0, 1], ['cube', 2, 0, 1]] }, lamp: { name: 'lamp', b: [['cube', 0, 0, 0], ['cylinder', 0, 0, 1], ['sphere', 0, 0, 2]] }, snow: { name: 'ball on a box', b: [['cube', 0, 0, 0], ['sphere', 0, 0, 1]] },
    stairs: { name: 'stairs', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0], ['cube', 0, 0, 1], ['cube', 1, 0, 1], ['cube', 0, 0, 2]] }, twin: { name: 'twin towers', b: [['cylinder', 0, 0, 0], ['cylinder', 1, 0, 0], ['cone', 0, 0, 1], ['cone', 1, 0, 1]] },
    post: { name: 'lamp post', b: [['cylinder', 0, 0, 0], ['sphere', 0, 0, 1]] }, drum: { name: 'drum on a box', b: [['cube', 0, 0, 0], ['cylinder', 0, 0, 1]] }, posts: { name: '2 lamp posts', b: [['cylinder', 0, 0, 0], ['cylinder', 1, 0, 0], ['sphere', 0, 0, 1], ['sphere', 1, 0, 1]] },
    tower4: { name: 'tall tower', b: [['cube', 0, 0, 0], ['cube', 0, 0, 1], ['cylinder', 0, 0, 2], ['cone', 0, 0, 3]] }, stand: { name: "winner's stand", b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0], ['cube', 1, 0, 1]] }, bridge: { name: 'bridge', b: [['cube', 0, 0, 0], ['cube', 2, 0, 0], ['cube', 0, 0, 1], ['cube', 1, 0, 1], ['cube', 2, 0, 1]] },
    fort: { name: 'big castle', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0], ['cylinder', 0, 0, 1], ['cylinder', 2, 0, 1], ['cone', 0, 0, 2], ['cone', 2, 0, 2]] }, light: { name: 'lighthouse', b: [['cylinder', 0, 0, 0], ['cylinder', 0, 0, 1], ['sphere', 0, 0, 2]] }, plant: { name: 'factory', b: [['cube', 0, 0, 0], ['cube', 1, 0, 0], ['cube', 2, 0, 0], ['cylinder', 0, 0, 1], ['cylinder', 1, 0, 1]] }, tents: { name: 'row of tents', b: [['cone', 0, 0, 0], ['cone', 1, 0, 0], ['cone', 2, 0, 0]] }
  };
  G.tally = id => { const n = {}; G.builds[id].b.forEach(([k]) => { n[k] = (n[k] || 0) + 1; }); return n; };

  if (typeof module !== 'undefined') module.exports = BP;
})(typeof window !== 'undefined' ? window : globalThis);
