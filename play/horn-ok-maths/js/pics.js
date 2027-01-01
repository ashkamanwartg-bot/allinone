/* Horn OK Maths pictures. Every picture is an SVG made here from numbers, so pictures and answers cannot disagree. */
(function (root) {
  'use strict';
  const HO = root.HO, INK = '#23195a', C = { gold: '#ffb81f', pink: '#ff5c85', leaf: '#22bd82', blue: '#4db2ff', white: '#ffffff', sky: '#dcf1ff' }, BROWN = '#b9783f', GREY = '#c3c9dd';
  const P = HO.P = { INK, C }, S0 = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`, S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, FONT = "'Baloo 2', 'Trebuchet MS', sans-serif";
  const svg = (w, h, s, cls = '') => `<svg viewBox="0 0 ${+w.toFixed(1)} ${+h.toFixed(1)}" class="${cls}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const at = (x, y, s, k = 1, rot = 0, extra = '') => `<g transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)})${rot ? ` rotate(${rot})` : ''}${k !== 1 ? ` scale(${k})` : ''}"${extra}>${s}</g>`;
  const txt = (x, y, t, size = 24, fill = INK, a = 'middle') => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" font-size="${size}" font-weight="700" text-anchor="${a}" fill="${fill}" dominant-baseline="central" font-family="${FONT}">${HO.esc(t)}</text>`;
  const rect = (x, y, w, h, f, r = 6, sw = 3) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${r}" fill="${f}" ${S0} stroke-width="${sw}"/>`;
  const path = (d, f = 'none', sw = 3) => `<path d="${d}" fill="${f}" ${S0} stroke-width="${sw}"/>`, circ = (x, y, r, f, sw = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S0} stroke-width="${sw}"/>`;
  Object.assign(P, { svg, at, txt, rect, path, circ });
  const inner = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''), dims = s => s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
  P.inner = inner; P.dims = dims;
  P.row = (list, gap = 24) => { let x = 0; const d = list.map(dims), h = Math.max(...d.map(a => a[1])); const s = list.map((p, i) => { const g = at(x, (h - d[i][1]) / 2, inner(p)); x += d[i][0] + gap; return g; }).join(''); return svg(x - gap, h, s); };
  P.col = (list, gap = 18) => { let y = 0; const d = list.map(dims), w = Math.max(...d.map(a => a[0])); const s = list.map((p, i) => { const g = at((w - d[i][0]) / 2, y, inner(p)); y += d[i][1] + gap; return g; }).join(''); return svg(w, y - gap, s); };
  const poly = (pts, f, sw = 3) => `<polygon points="${pts.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${S0} stroke-width="${sw}"/>`;

  /* ---------- things, about 40 wide, centre at 0,0 ---------- */
  const eye = (x, y, r = 2.300) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
  const head = (f, ears, more = '') => `${ears}${circ(0, 0, 15, f)}${eye(-5, -2)}${eye(5, -2)}${more}`, smile = path('M-4 5q4 4 8 0', 'none', 2.200);
  const petals = (n, r, d, f) => HO.range(0, n - 1).map(i => { const a = i * 2 * Math.PI / n; return circ(+(d * Math.cos(a)).toFixed(1), +(d * Math.sin(a)).toFixed(1), r, f, 2.400); }).join('');
  const T = P.THING = {
    shell: path('M-5 14h10l11-16C14-20-14-20-16-2z', C.pink) + path('M0 13V-14M-4 13L-10-9M4 13L10-9', 'none', 2),
    crab: path('M-14-2c-8-2-7-14-2-15M14-2c8-2 7-14 2-15M-12 8l-7 6M-8 11l-4 7M12 8l7 6M8 11l4 7') + circ(-16, -15, 4.500, C.pink) + circ(16, -15, 4.500, C.pink) + `<ellipse cy="3" rx="15" ry="11" fill="${C.pink}" ${S}/>` + eye(-5, 0) + eye(5, 0) + path('M-3 6q3 3 6 0', 'none', 2),
    fish: path('M8 0l12-9v18z', C.blue) + `<ellipse cx="-3" rx="15" ry="11" fill="${C.blue}" ${S}/>` + eye(-10, -3) + path('M1-6q4 6 0 12', 'none', 2),
    boat: path('M-2-18v22') + path('M-2-18L14 2H-2z', C.gold) + path('M-5-12L-15 2h10z', '#fff') + path('M-19 6h38l-7 11h-24z', C.pink),
    ball: circ(0, 0, 17, '#fff') + path('M0-17C-14-8-14 8 0 17-6 6-6-6 0-17z', C.pink, 2.400) + path('M0-17C14-8 14 8 0 17 6 6 6-6 0-17z', C.gold, 2.400) + circ(0, 0, 17, 'none'),
    starfish: path('M0-18l5 11 13 1-10 8 4 13L0 8l-12 7 4-13-10-8 13-1z', C.gold) + eye(-3, -2, 1.800) + eye(3, -2, 1.800),
    coconut: circ(0, 1, 16, BROWN) + eye(-5, -4) + eye(5, -4) + eye(0, 3),
    box: rect(-15, -13, 30, 28, C.blue, 3) + path('M0-13v28M-15-2h30', 'none', 3) + path('M0-13c-10-9-14 0 0 0 14 0 10-9 0 0', C.gold, 2.400),
    tin: path('M-12-12v24c0 7 24 7 24 0v-24', C.leaf) + `<ellipse cy="-12" rx="12" ry="5" fill="#fff" ${S}/>`,
    cone: path('M-11-4L0 19 11-4z', C.gold) + path('M-13-4c-2-18 28-18 26 0z', C.pink),
    drum: path('M-17-10C-8-6 8-6 17-10v20C8 6-8 6-17 10z', C.pink) + `<ellipse cx="-17" rx="4" ry="10" fill="#fff" ${S}/><ellipse cx="17" rx="4" ry="10" fill="#fff" ${S}/>` + path('M-12-8l6 15 6-14 6 14 6-15', 'none', 2),
    diya: path('M-18 2h36c-2 10-8 14-18 14S-16 12-18 2z', C.pink) + path('M0 1c-9-7-3-13 0-20 3 7 9 13 0 20z', C.gold),
    flower: petals(8, 7, 11, C.gold) + circ(0, 0, 7, C.pink, 2.400),
    lotus: path('M0 12C-22 14-20-2-18-4-10-4-4 4 0 12 4 4 10-4 18-4 20-2 22 14 0 12z', C.pink) + path('M0 12C-12 4-8-10 0-16 8-10 12 4 0 12z', '#ffc2d2'),
    lantern: path('M0-20v6M0 14v6') + path('M-9-14h18M-9 14h18M-9-14C-20-6-20 6-9 14h18c11-8 11-20 0-28z', C.gold) + path('M0-14v28M-6-13c-6 8-6 18 0 26M6-13c6 8 6 18 0 26', 'none', 2),
    laddoo: circ(0, 1, 15, C.gold) + [[-5, -5], [4, -6], [0, 2], [-7, 4], [7, 4], [1, 9]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.900" fill="${INK}" opacity=".45"/>`).join(''),
    kite: path('M0 16c8 2 0 6 6 7', 'none', 2) + path('M0-19L16-2 0 16-16-2z', C.pink) + path('M0-19V16M-16-2Q0-10 16-2', 'none', 2),
    bangle: circ(0, 0, 15, 'none', 11) + `<circle r="15" fill="none" stroke="${C.leaf}" stroke-width="5.500"/>`,
    balloon: path('M0 10v10', 'none', 2) + path('M0 11C-16 4-15-18 0-18S16 4 0 11z', C.blue) + path('M-3 14h6L0 10z', C.blue, 2),
    mango: path('M-14 4C-16-12 4-18 12-10 20 0 8 18-4 16-10 15-13 11-14 4z', C.gold) + path('M10-11c0-6 6-8 10-7-1 5-5 8-10 7z', C.leaf, 2.400),
    umbrella: path('M0-17v28c0 8 9 7 9 1') + path('M-19 0C-17-20 17-20 19 0q-5-5-9.500 0Q5-5 0 0q-5-5-9.500 0Q-14-5-19 0z', C.pink),
    sun: HO.range(0, 7).map(i => `<path d="M0-15v-5" ${S} transform="rotate(${i * 45})"/>`).join('') + circ(0, 0, 11, C.gold),
    cloud: path('M-12-1c-9 0-8-12 1-11C-8-22 8-21 9-12c11-2 11 11 2 11z', '#fff') + path('M-8 5l-3 7M0 5l-3 7M8 5l-3 7', 'none', 3),
    sweater: path('M-7-15L-18-6l5 8 4-3v16H9V-1l4 3 5-8L7-15Q0-9-7-15z', C.blue) + path('M-9 4h18M-9 9h18', 'none', 2),
    leaf: path('M-14 12C-16-6-2-16 15-14 16 4 4 16-14 12z', C.leaf) + path('M-14 12L6-6', 'none', 2),
    bus: rect(-19, -13, 38, 24, C.pink, 5) + rect(-14, -8, 8, 8, '#fff', 1, 2) + rect(-3, -8, 8, 8, '#fff', 1, 2) + rect(8, -8, 7, 8, '#fff', 1, 2) + circ(-10, 12, 5, '#fff') + circ(10, 12, 5, '#fff'),
    auto: path('M-17 10V-6c0-8 6-9 12-9h10c8 0 11 8 13 25z', C.gold) + path('M-9-9v10h11V-9M7-8l6 12', 'none', 2.400) + circ(-10, 12, 5, '#fff') + circ(11, 12, 5, '#fff'),
    cycle: circ(-11, 6, 8, '#fff') + circ(11, 6, 8, '#fff') + path('M-11 6l6-14h12l4 14M-5-8L0 6H-11M0 6L7-8M4-13h6M-9-11h7'),
    car: path('M-19 8V-1l6-2 5-9H6l6 9 7 2v9z', C.blue) + path('M-8-3l3-6h3v6zM2-3v-6h3l4 6z', '#fff', 2) + circ(-10, 9, 5, '#fff') + circ(10, 9, 5, '#fff'),
    bell: path('M0-17v-3') + path('M-15 9C-9 4-12-17 0-17S9 4 15 9z', C.gold) + circ(0, 13, 4, C.pink, 2.400),
    feather: path('M0 20V-2') + `<ellipse cy="-5" rx="12" ry="15" fill="${C.leaf}" ${S}/><ellipse cy="-5" rx="7" ry="9" fill="${C.blue}" ${S0} stroke-width="2"/>` + circ(0, -4, 3, INK, 1),
    top: path('M0-18v8') + path('M-15-10h30c0 12-9 16-15 28C-6 6-15 2-15-10z', C.leaf) + path('M-13-3h26', 'none', 2.400),
    wheel: [0, 90, 180, 270].map((a, i) => `<path d="M0 0L0-18 13-13z" fill="${[C.pink, C.gold, C.leaf, C.blue][i]}" ${S} transform="rotate(${a})"/>`).join('') + circ(0, 0, 3.500, '#fff', 2.400),
    bag: path('M-8-8c0-12 16-12 16 0') + path('M-14-8h28l3 25h-34z', C.pink) + path('M-14 2h28', 'none', 2),
    bottle: rect(-4, -19, 8, 6, C.pink, 2) + path('M-4-13c-6 4-7 8-7 12v18h22V-1c0-4-1-8-7-12z', C.blue) + rect(-11, 2, 22, 8, '#fff', 0, 2),
    star: path('M0-17l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z', C.gold),
    bead: circ(0, 0, 13, C.pink), bead2: circ(0, 0, 13, C.blue), tri: path('M0-15L16 13h-32z', C.leaf), sq: rect(-13, -13, 26, 26, C.gold, 3),
    goat: head('#fff', path('M-8-13c-3-9-9-8-10-4M8-13c3-9 9-8 10-4', 'none', 3.500) + path('M-14-4l-9 3 8 5zM14-4l9 3-8 5z', '#ffd9c4'), path('M-3 15c0 5 2 7 3 7s3-2 3-7', '#fff', 2.400) + `<ellipse cy="6" rx="6" ry="4.500" fill="#ffc2d2"/>` + eye(-2, 5, 1.100) + eye(2, 5, 1.100)),
    elephant: `<ellipse cx="-14" cy="-3" rx="8" ry="11" fill="${C.blue}" ${S}/><ellipse cx="14" cy="-3" rx="8" ry="11" fill="${C.blue}" ${S}/>` + circ(0, -3, 13, C.blue) + path('M-4 2c-1 9-1 15 5 15 5 0 5-5 2-6-2-1-1-5 0-9', C.blue, 2.600) + eye(-5, -5) + eye(5, -5),
    parrot: path('M-4 10l-4 10 10-6z', C.leaf, 2.400) + `<ellipse cy="0" rx="12" ry="15" fill="${C.leaf}" ${S}/>` + path('M8-8c8-1 8 7 4 9l-5-4z', C.pink, 2.400) + eye(3, -7) + path('M-9 0c0 9 8 11 10 9', 'none', 2.400),
    monkey: head(BROWN, circ(-15, -2, 5, '#ffd9b0') + circ(15, -2, 5, '#ffd9b0'), `<ellipse cy="5" rx="9" ry="6.500" fill="#ffd9b0"/>` + smile),
    cow: head('#fff', path('M-9-12q-5-3-4-8M9-12q5-3 4-8', 'none', 3.500) + path('M-14-5l-8 1 7 5zM14-5l8 1-7 5z', BROWN), path('M4-13c8 2 9 8 7 11-5 0-8-5-7-11z', BROWN, 0) + `<ellipse cy="7" rx="9" ry="5.500" fill="#ffc2d2" ${S0} stroke-width="2"/>` + eye(-3, 7, 1.300) + eye(3, 7, 1.300)),
    tiger: head(C.gold, circ(-10, -12, 5, C.gold) + circ(10, -12, 5, C.gold), path('M0-15v6M-5-14l1 5M5-14l-1 5M-15 1h5M15 1h-5', 'none', 2.200) + path('M-3 3h6l-3 3z', INK, 1) + path('M-4 9q4 3 8 0', 'none', 2)),
    truck: rect(-19, -12, 24, 20, C.pink, 3) + path('M5-6h8l6 7v7H5z', C.gold) + circ(-11, 10, 5, '#fff') + circ(11, 10, 5, '#fff') + path('M-15-2h16', 'none', 2)
  };
  const MANY = { shell: 'shells', crab: 'crabs', fish: 'fish', boat: 'boats', ball: 'balls', starfish: 'starfish', coconut: 'coconuts', box: 'boxes', tin: 'tins', cone: 'ice creams', drum: 'drums', diya: 'diyas', flower: 'flowers', lotus: 'lotuses', lantern: 'lanterns', laddoo: 'laddoos', kite: 'kites', bangle: 'bangles', balloon: 'balloons', mango: 'mangoes', umbrella: 'umbrellas', bell: 'bells', leaf: 'leaves', star: 'stars', bus: 'buses', auto: 'autos', cycle: 'cycles', car: 'cars', bottle: 'bottles', bag: 'bags', top: 'tops', wheel: 'pinwheels', sweater: 'sweaters', feather: 'feathers', bead: 'beads', goat: 'goats', elephant: 'elephants', parrot: 'parrots', monkey: 'monkeys', cow: 'cows', tiger: 'tigers' };
  P.many = k => MANY[k]; P.one = k => k === 'cone' ? 'ice cream' : k === 'wheel' ? 'pinwheel' : k;
  P.thing = k => svg(48, 48, at(24, 24, T[k]));
  /* the same thing as a flat shadow */
  P.shadow = k => svg(48, 48, at(24, 24, T[k].replace(/fill="(?!none)[^"]*"/g, `fill="${INK}"`).replace(/opacity="[^"]*"/g, '')));
  const tk = (x, y, s, k = 1, cls = '', r = 22) => `<g class="tk ${cls}" transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)})${k !== 1 ? ` scale(${k})` : ''}">${s}<circle class="ring" r="${r}" fill="none"/></g>`;
  const cross = `<path d="M-14-14L14 14M14-14L-14 14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  P.tk = tk;

  P.items = (n, kind = 'shell', { cols = 5, gone = 0 } = {}) => { const c = Math.min(cols, Math.max(n, 1)), rows = Math.max(1, Math.ceil(n / c)); let s = ''; for (let i = 0; i < n; i++) s += tk(26 + (i % c) * 50, 26 + Math.floor(i / c) * 50, i >= n - gone ? `<g opacity=".4">${T[kind]}</g>${cross}` : T[kind]); return svg(c * 50 + 2, rows * 50 + 2, s); };
  /* groups on plates, all in rows of across */
  P.plates = (n, each, kind, { across = Math.min(n, 5), f = C.sky } = {}) => { const c = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(each)))), rw = Math.ceil(each / c) || 1, w = Math.max(c * 44 + 34, 96), h = Math.max(rw * 44 + 34, 96); let s = ''; for (let p = 0; p < n; p++) { const x = (p % across) * (w + 12), y = Math.floor(p / across) * (h + 12); s += rect(x + 2, y + 2, w - 4, h - 4, f, 26); for (let i = 0; i < each; i++) { const last = Math.floor(i / c) === rw - 1, inRow = last ? each - (rw - 1) * c : c; s += tk(x + w / 2 + (i % c - (inRow - 1) / 2) * 44, y + h / 2 + (Math.floor(i / c) - (rw - 1) / 2) * 44, T[kind], .9); } } return svg(across * (w + 12) - 12, Math.ceil(n / across) * (h + 12) - 12, s); };
  P.array = (r, c, kind) => { let s = ''; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) s += tk(28 + x * 50, 28 + y * 50, T[kind]); return svg(c * 50 + 6, r * 50 + 6, s); };

  /* sticks: bundles of ten tied with a band, and loose sticks */
  const STICK = f => rect(-3.500, -46, 7, 92, f, 3.500, 2.400);
  const BUNDLE = [-16, -8, 0, 8, 16].map((x, i) => at(x, i % 2 ? -3 : 2, STICK(i % 2 ? '#ffd57a' : C.gold))).join('') + [-12, -4, 4, 12].map(x => at(x, 5, STICK(C.gold))).join('') + rect(-24, -9, 48, 18, C.pink, 6) + txt(0, 1, '10', 15);
  P.sticks = (t, o, { gone = 0, across = 5, of = C.leaf } = {}) => { const per = t > across ? across : Math.max(t, 1), rows = Math.max(1, Math.ceil(t / per)); let s = ''; for (let i = 0; i < t; i++) s += tk(30 + (i % per) * 58, 56 + Math.floor(i / per) * 112, BUNDLE, 1, 'ten', 30); const x0 = t ? per * 58 + 16 : 4, op = o > 10 ? 10 : o, orow = Math.ceil(o / 10); for (let i = 0; i < o; i++) s += tk(x0 + 10 + (i % 10) * 19 + (i % 10 > 4 ? 8 : 0), 56 + Math.floor(i / 10) * 112, STICK(of) + (i >= o - gone ? `<path d="M-9-14L9 14M9-14L-9 14" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : ''), 1, '', 11); return svg(x0 + (o ? op * 19 + 14 : 0), Math.max(rows, orow) * 112, s || txt(40, 50, '0', 40)); };
  P.frame = (n, { n2 = 0, frames } = {}) => { const all = n + n2, f = frames || Math.max(1, Math.ceil(all / 10)); return P.row(HO.range(0, f - 1).map(k => { let s = rect(3, 3, 210, 86, '#fff', 8); for (let i = 1; i < 5; i++) s += path(`M${3 + i * 42} 3v86`, 'none', 2.400); s += path('M3 46h210', 'none', 2.400); for (let i = 0; i < 10; i++) { const g = k * 10 + i; if (g < all) s += tk(24 + (i % 5) * 42, 25 + Math.floor(i / 5) * 43, circ(0, 0, 15, g < n ? C.pink : C.blue), 1, '', 19); } return svg(216, 92, s); }), 16); };

  P.wall = rows => { const w = Math.max(...rows.map(r => r.length)), c = 62; return svg(w * c + 6, rows.length * c + 6, rows.map((r, y) => r.map((v, x) => v === null ? '' : rect(3 + x * c, 3 + y * c, c, c, v === '?' ? C.gold : '#fff', 0) + txt(3 + x * c + c / 2, 5 + y * c + c / 2, v, 29)).join('')).join('')); };
  P.big = (t, f = '#fff', size = 50) => { const w = Math.max(92, String(t).length * size * .6 + 40); return svg(w, size + 44, rect(3, 3, w - 6, size + 38, f, 18) + txt(w / 2, size / 2 + 25, t, size)); };
  P.eq = t => { const w = Math.max(120, String(t).length * 27 + 40); return svg(w, 80, txt(w / 2, 43, t, 50)); };
  P.cards = (l, f = C.gold) => P.row(l.map(t => P.big(t, f)), 14);
  P.say = (...l) => P.col(l, 20);
  P.versus = (a, b) => P.row([P.big(a, C.sky), P.big('?', C.gold), P.big(b, C.sky)], 18);
  /* column sum: tens under tens, ones under ones */
  P.stack = (a, b, sign, ans = '', { carry, open } = {}) => { const d = n => String(n).padStart(2, ' ').split(''), A = d(a), B = d(b), R = ans === '' ? ['', ''] : d(ans); let s = rect(50, 4, 78, 34, C.gold, 8, 2.400) + txt(89, 22, 'Tens', 21) + rect(132, 4, 78, 34, C.leaf, 8, 2.400) + txt(171, 22, 'Ones', 21); const y = [86, 142, 212]; [A, B, R].forEach((r, i) => r.forEach((c, k) => { if (c.trim()) s += txt(89 + k * 82, y[i], c, 48, INK); })); if (carry) s += circ(122, 60, 14, C.pink, 2.400) + txt(122, 61, '1', 20); if (open) s += path('M68 102L108 68M150 102l40-34', 'none', 3) + txt(122, 64, open[0], 24) + txt(208, 64, open[1], 24); s += txt(24, 142, sign, 44) + path('M10 176h208', 'none', 5); if (ans === '') s += rect(56, 186, 66, 52, '#fff', 8) + rect(138, 186, 66, 52, '#fff', 8); return svg(232, 246, s); };

  P.line = (lo, hi, { step = 1, jumps = [], marks = [], hide = false, labels } = {}) => { const n = (hi - lo) / step, g = Math.max(36, Math.min(56, 760 / n)), long = n > 12 && !labels && !hide, W = n * g + 60, x = v => 30 + (v - lo) / step * g, y = 104; let s = path(`M12 ${y}H${W - 12}`, 'none', 4);
    for (let i = 0; i <= n; i++) { const v = lo + i * step, show = labels ? labels.includes(v) : !hide; s += path(`M${x(v)} ${y - 9}v18`) + (show ? txt(x(v), y + 31 + (long && i % 2 ? 30 : 0), v, 28) : ''); }
    marks.forEach(([v, t, f]) => { s += circ(x(v), y, 11, f || C.pink) + (t ? txt(x(v), y + (long ? 92 : 62), t, 24) : ''); });
    jumps.forEach(([a, b, t]) => { const m = (x(a) + x(b)) / 2, d = Math.abs(x(b) - x(a)), h = Math.min(74, 24 + d * .3), e = b > a ? 1 : -1; s += `<path d="M${x(a)} ${y - 10}Q${m} ${y - 10 - h * 1.700} ${x(b)} ${y - 12}" fill="none" stroke="${C.pink}" stroke-width="5" stroke-linecap="round"/><path d="M${x(b) - 11 * e} ${y - 23}L${x(b)} ${y - 11}l${e}-16" fill="none" stroke="${C.pink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + (t ? txt(m, Math.max(14, y - 14 - h * .85 - 14), t, 24) : ''); });
    return svg(W, (marks.some(m => m[1]) ? 182 : 150) + (long ? 30 : 0), s); };

  /* ---------- solid shapes ---------- */
  const SOLID = {
    cube: f => path('M-26-12h48v48h-48z', f) + path('M-26-12l16-20h48l-16 20z', '#fff') + path('M22-12l16-20v48L22 36z', INK) + path('M25-9l10-13v36L25 27z', f, 1),
    cuboid: f => path('M-42-4h66v32h-66z', f) + path('M-42-4l16-18h66L24-4z', '#fff') + path('M24-4l16-18v32L24 28z', INK) + path('M27-1l10-11v20L27 20z', f, 1),
    cylinder: f => path('M-24-26v52c0 14 48 14 48 0v-52', f) + `<ellipse cy="-26" rx="24" ry="10" fill="#fff" ${S}/>`,
    cone: f => path('M0-40L-27 26c0 14 54 14 54 0z', f) + path('M-27 26c4-12 50-12 54 0', 'none', 2),
    sphere: f => circ(0, 0, 34, f) + `<path d="M-20-10q5-12 17-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`
  }, SF = { cube: C.gold, cuboid: C.blue, cylinder: C.leaf, cone: C.pink, sphere: C.pink };
  P.SOLIDS = Object.keys(SOLID);
  P.solid = (k, f = SF[k], rot = 0) => svg(104, 104, at(52, 52, SOLID[k](f), 1, rot));
  /* real things that have that shape */
  const OBJ = {
    dice: ['cube', SOLID.cube('#fff') + [[-14, 0], [-2, 12], [10, 24]].map(p => eye(p[0], p[1], 4)).join('')],
    block: ['cube', SOLID.cube(C.pink) + txt(-2, 13, 'A', 30)],
    brick: ['cuboid', SOLID.cuboid(C.pink) + path('M-42 12h66M-20-4v16M0 12v16', 'none', 2)],
    book: ['cuboid', SOLID.cuboid(C.leaf) + path('M-34 4h44M-34 12h30', 'none', 3)],
    tin: ['cylinder', SOLID.cylinder(C.blue) + path('M-24-4c0 12 48 12 48 0v16c0 12-48 12-48 0z', '#fff')],
    candle: ['cylinder', path('M0-40v10', 'none') + path('M0-34c-8-5-2-10 0-14 2 4 8 9 0 14z', C.gold, 2.400) + at(0, 6, SOLID.cylinder('#ffc2d2'), .72)],
    hat: ['cone', SOLID.cone(C.leaf) + [[-4, 0], [8, 12], [-12, 18]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff"/>`).join('') + circ(0, -40, 6, C.gold)],
    icecone: ['cone', at(0, 2, path('M-24-26L0 36l24-62z', C.gold) + path('M-18-12L8 16M18-12L-8 16', 'none', 2)) + path('M-26-25h52', 'none', 5)],
    ball: ['sphere', circ(0, 0, 34, '#fff') + path('M0-34C-26-14-26 14 0 34M0-34C26-14 26 14 0 34M-34 0h68')],
    orange: ['sphere', circ(0, 2, 32, '#ff9d42') + path('M0-30c4-10 14-10 18-6-4 8-12 10-18 6z', C.leaf, 2.400)]
  };
  P.OBJ = Object.keys(OBJ); P.objKind = k => OBJ[k][0]; P.obj = k => svg(104, 104, at(52, 52, OBJ[k][1]));

  /* ---------- flat shapes ---------- */
  P.pts = (n, R = 40, rot = -90) => HO.range(0, n - 1).map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return [R * Math.cos(a), R * Math.sin(a)]; });
  const FLAT = { circle: 0, triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, oval: 0 }, FF = { circle: C.pink, triangle: C.leaf, square: C.gold, rectangle: C.blue, pentagon: C.pink, hexagon: C.leaf, oval: C.gold };
  P.SIDES = FLAT;
  const flat = (k, f) => k === 'circle' ? circ(0, 0, 38, f) : k === 'oval' ? `<ellipse rx="44" ry="26" fill="${f}" ${S}/>` : k === 'square' ? poly([[-33, -33], [33, -33], [33, 33], [-33, 33]], f) : k === 'rectangle' ? poly([[-46, -24], [46, -24], [46, 24], [-46, 24]], f) : poly(P.pts(FLAT[k], 43), f);
  P.flat = (k, { f = FF[k], rot = 0, k: z = 1, dark = 0, mark = 0 } = {}) => { let s = flat(k, dark ? INK : f); if (mark && FLAT[k]) { const p = k === 'square' ? [[-33, -33], [33, -33], [33, 33], [-33, 33]] : k === 'rectangle' ? [[-46, -24], [46, -24], [46, 24], [-46, 24]] : P.pts(FLAT[k], 43); s += p.map(c => circ(+c[0].toFixed(1), +c[1].toFixed(1), 6, '#fff', 2.400)).join(''); } return svg(104, 104, at(52, 52, s, z, rot)); };
  /* shapes cut into smaller ones */
  const CUT = {
    square2: [[[0, 0], [90, 0], [0, 90]], [[90, 0], [90, 90], [0, 90]]], square4: [[[0, 0], [90, 0], [45, 45]], [[90, 0], [90, 90], [45, 45]], [[90, 90], [0, 90], [45, 45]], [[0, 90], [0, 0], [45, 45]]],
    rect2: [[[0, 0], [60, 0], [60, 60], [0, 60]], [[60, 0], [120, 0], [120, 60], [60, 60]]], rect3: [0, 1, 2].map(i => [[i * 50, 0], [i * 50 + 50, 0], [i * 50 + 50, 50], [i * 50, 50]]), tri2: [[[50, 0], [50, 90], [0, 90]], [[50, 0], [100, 90], [50, 90]]], tri4: [[[50, 0], [75, 45], [25, 45]], [[25, 45], [50, 90], [0, 90]], [[75, 45], [100, 90], [50, 90]], [[25, 45], [75, 45], [50, 90]]],
    hex6: HO.range(0, 5).map(i => { const p = P.pts(6, 50, 0).map(([x, y]) => [x + 50, y + 44]); return [p[i], p[(i + 1) % 6], [50, 44]]; }), hex2: (() => { const p = P.pts(6, 50, 0).map(([x, y]) => [x + 50, y + 44]); return [[p[0], p[1], p[2], p[3]], [p[3], p[4], p[5], p[0]]]; })(),
    house: [[[0, 46], [45, 0], [90, 46]], [[0, 46], [90, 46], [90, 116], [0, 116]]], rocket: [[[20, 40], [45, 0], [70, 40]], [[20, 40], [70, 40], [70, 110], [20, 110]], [[20, 80], [20, 120], [0, 120]], [[70, 80], [90, 120], [70, 120]]], boatc: [[[50, 0], [50, 60], [12, 60]], [[54, 14], [88, 60], [54, 60]], [[0, 66], [100, 66], [80, 96], [20, 96]]]
  };
  P.cut = (k, { whole = false, f } = {}) => { const c = CUT[k], all = c.flat(), w = Math.max(...all.map(p => p[0])), h = Math.max(...all.map(p => p[1])); const g = c.map((p, i) => poly(p, whole ? f || C.blue : [C.pink, C.gold, C.leaf, C.blue][i % 4])).join(''); return svg(w + 8, h + 8, at(4, 4, whole ? g.replace(/stroke="#23195a"/g, `stroke="${f || C.blue}"`) : g)); };
  P.cutN = k => CUT[k].length;
  /* patterns: a string of things with a gap */
  P.beads = l => svg(l.length * 62 + 8, 68, path(`M0 34h${l.length * 62 + 8}`, 'none', 3) + l.map((b, i) => b === '?' ? rect(10 + i * 62, 9, 50, 50, '#fff', 12) + txt(35 + i * 62, 35, '?', 32) : at(35 + i * 62, 34, T[b] || rect(-24, -24, 48, 48, '#fff', 10) + txt(0, 1, b, 27), T[b] ? 1.350 : 1)).join(''));

  /* ---------- lines ---------- */
  P.strokes = (list, w, h, { dots = false, u = 44 } = {}) => { let s = ''; if (dots) for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) s += `<circle cx="${16 + x * u}" cy="${16 + y * u}" r="5" fill="${INK}" opacity=".28"/>`; s += list.map((p, i) => { const d = typeof p === 'string' ? p : `M${16 + p[0] * u} ${16 + p[1] * u}L${16 + p[2] * u} ${16 + p[3] * u}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${[C.pink, C.gold, C.leaf, C.blue][i % 4]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; }).join(''); return svg(w * u + 32, h * u + 32, s); };
  const CURVE = { wave: 'M16 60q22-60 44 0t44 0', bow: 'M18 92Q60 0 102 92', ess: 'M92 24C10 0 110 110 24 92', loop: 'M60 16a42 42 0 1 1-1 0', standing: 'M60 14V102', sleeping: 'M14 58H106', slanting: 'M22 98L98 20', slant2: 'M22 20L98 98' };
  P.mark = (k, f = C.pink) => svg(120, 116, `<path d="${CURVE[k]}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${CURVE[k]}" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round"/>`);
  P.letter = t => svg(104, 116, txt(52, 60, t, 104));

  /* ---------- measuring ---------- */
  P.ribbons = (list, { u = 36, grid = false } = {}) => { const m = Math.max(...list.map(b => b.n + (b.from || 0))), L = Math.max(...list.map(b => (b.t || '').length)) * 12 + 14; let s = '', y = 6; if (grid) for (let i = 0; i <= m; i++) s += `<path d="M${L + i * u} 0v${list.length * 54 + 4}" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/>`; list.forEach((b, i) => { s += (b.t ? txt(L - 10, y + 21, b.t, 22, INK, 'end') : '') + rect(L + (b.from || 0) * u, y, b.n * u, 40, b.f || [C.pink, C.gold, C.leaf, C.blue][i % 4], 12); y += 54; }); return svg(L + m * u + 10, y, s); };
  /* units laid end to end along a thing. gap/over show a badly laid row */
  P.UNIT = { block: [44, () => rect(2, 0, 40, 34, C.gold, 4)], clip: [44, () => path('M8 17c0-10 30-10 30 0s-26 9-26 2 20-5 20 0', 'none', 4)], hand: [88, () => path('M4 30C2 14 10 12 14 18L18 2c6-2 7 3 7 12l5-13c6-1 7 4 5 13l9-11c6 1 5 6 1 13l11-5c5 3 2 7-3 11L42 34z', '#ffd0a8', 2.400) + path('M64 18h18M76 12l6 6-6 6', 'none', 2.400)], pencil: [132, () => path('M4 8h98l22 9-22 9H4z', C.leaf, 2.400) + path('M102 8l22 9-22 9z', '#ffe6c7', 2.400)] };
  P.measure = (n, unit, { laid = n, t = '', gap = 0, kind = 0 } = {}) => { const [u, f] = P.UNIT[unit], W = n * u; let s = rect(10, 6, W, 46, [C.pink, C.blue, C.leaf][kind % 3], 10) + (t ? txt(10 + W / 2, 30, t, 24) : ''); for (let i = 0; i < laid; i++) s += tk(10 + i * (u + gap) + u / 2, 82, at(-u / 2, -17, f()), 1, '', 20); return svg(Math.max(W, laid * (u + gap)) + 20, 112, s); };
  P.hands = n => { const c = Math.min(n, 5); return svg(c * 62 + 4, Math.ceil(n / 5) * 60 + 4, HO.range(0, n - 1).map(i => tk(33 + i % 5 * 62, 32 + Math.floor(i / 5) * 60, at(-28, -24, path('M4 30C2 14 10 12 14 18L18 2c6-2 7 3 7 12l5-13c6-1 7 4 5 13l9-11c6 1 5 6 1 13l11-5c5 3 2 7-3 11L42 34z', '#ffd0a8', 2.400), 1.150))).join('')); };
  /* a balance. tilt: -1 left down, 1 right down */
  P.pan = (l, r, tilt = 0) => { const d = tilt * 20, L = dims(l), R = dims(r), w = 150, fit = (p, D, x, y) => { const k = Math.min((w - 20) / D[0], 92 / D[1], 1.900); return at(x - D[0] * k / 2, y - D[1] * k, inner(p), k); }; return svg(420, 260, path('M210 76L170 246h80z', C.leaf) + `<path d="M84 ${92 - d}L336 ${92 + d}" ${S0} stroke-width="10"/>` + circ(210, 92, 11, C.gold) + [[84, 92 - d, l, L], [336, 92 + d, r, R]].map(([x, y, p, D]) => path(`M${x} ${y}L${x - 70} ${y + 78}M${x} ${y}l70 78`, 'none', 2.400) + fit(p, D, x, y + 78) + path(`M${x - 78} ${y + 78}h156c-6 24-150 24-156 0z`, C.gold)).join('')); };
  /* a jug filled to part of its height, or a row of cups */
  P.jug = (k, { w = 90, h = 130, f = C.blue, t = '' } = {}) => svg(w + 46, h + 16 + (t ? 34 : 0), path(`M8 8h${w}l-6 ${h}H14z`, '#fff') + (k > 0 ? `<path d="M${8 + 6 * (1 - k)} ${8 + h * (1 - k)}H${w + 8 - 6 * (1 - k)}L${w + 2} ${8 + h}H14z" fill="${f}" ${S}/>` : '') + path(`M${w + 6} 34c34-8 34 50-2 50`, 'none', 5) + (t ? txt(w / 2 + 8, h + 30, t, 24) : ''));
  P.cups = (n, { cols = 5, full = n } = {}) => { let s = ''; for (let i = 0; i < n; i++) s += tk(28 + (i % cols) * 54, 30 + Math.floor(i / cols) * 58, path('M-18-20h36l-5 40h-26z', '#fff') + (i < full ? path('M-17-10h34l-4 30h-26z', C.blue, 2.400) : '')); return svg(Math.min(n, cols) * 54 + 4, Math.ceil(n / cols) * 58 + 4, s); };

  /* ---------- time ---------- */
  P.clock = (h, m) => { let s = circ(110, 110, 102, '#fff', 7); for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += txt(110 + 80 * Math.sin(a), 112 - 80 * Math.cos(a), i, 27); } const ha = (h % 12) * 30 + m / 2; s += at(110, 110, `<path d="M0 0V-62" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`, 1, m * 6, ' class="mh"') + at(110, 110, `<path d="M0 0V-40" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M0 0V-40" stroke="${C.pink}" stroke-width="9" stroke-linecap="round"/>`, 1, ha, ' class="hh"') + circ(110, 110, 8, INK); return svg(220, 220, s); };
  P.digital = (h, m) => svg(190, 92, rect(3, 3, 184, 86, INK, 18) + txt(95, 49, HO.time(h, m), 54, C.gold));
  P.DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  P.MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  P.week = (on = [], blank = []) => svg(7 * 92 + 6, 72, P.DAYS.map((d, i) => rect(3 + i * 92, 3, 88, 62, on.includes(i) ? C.gold : '#fff', 10) + txt(47 + i * 92, 35, blank.includes(i) ? '?' : d.slice(0, 3), 27)).join(''));
  P.months = (on = [], blank = []) => svg(6 * 104 + 6, 132, P.MONTHS.map((d, i) => rect(3 + i % 6 * 104, 3 + Math.floor(i / 6) * 64, 100, 58, on.includes(i) ? C.gold : '#fff', 10) + txt(53 + i % 6 * 104, 34 + Math.floor(i / 6) * 64, blank.includes(i) ? '?' : d.slice(0, 3), 26)).join(''));
  /* a month page. first: weekday of the 1st, 0 is Monday */
  P.month = (name, first, days, { on = [], hide = [] } = {}) => { const c = 54, rows = Math.ceil((first + days) / 7); let s = rect(3, 3, c * 7, 44, C.pink, 8) + txt(3 + c * 3.5, 27, name, 27); P.DAYS.forEach((d, i) => { s += txt(3 + c * (i + .5), 64, d.slice(0, 3), 20); }); for (let i = 0; i < rows * 7; i++) { const n = i - first + 1, ok = n > 0 && n <= days; s += rect(3 + c * (i % 7), 80 + Math.floor(i / 7) * 42, c, 42, on.includes(n) && ok ? C.gold : '#fff', 0, 2) + (ok ? txt(3 + c * (i % 7 + .5), 102 + Math.floor(i / 7) * 42, hide.includes(n) ? '?' : n, 24) : ''); } return svg(c * 7 + 6, 84 + rows * 42, s); };

  /* ---------- money ---------- */
  const NOTE = { 10: C.gold, 20: '#b8e06a', 50: C.blue, 100: '#c9a7ff' };
  P.cash = v => v < 10 ? svg(84, 84, circ(42, 42, 38, v === 5 ? C.gold : v === 2 ? '#e9ecf6' : GREY) + `<circle cx="42" cy="42" r="31" fill="none" stroke="${INK}" stroke-width="1.500" stroke-dasharray="3 4"/>` + txt(42, 44, '₹' + v, 29)) : svg(150, 84, rect(3, 6, 144, 72, NOTE[v], 7) + `<rect x="11" y="14" width="128" height="56" rx="4" fill="none" stroke="${INK}" stroke-width="1.500"/>` + circ(40, 42, 17, '#fff', 2) + at(40, 42, T.lotus, .62) + txt(98, 44, '₹' + v, 34));
  P.money = (l, { cols = 4 } = {}) => { const rows = []; for (let i = 0; i < l.length; i += cols) rows.push(P.row(l.slice(i, i + cols).map(P.cash), 10)); return P.col(rows, 10); };
  P.tag = (k, n) => svg(110, 128, at(55, 42, T[k], 1.700) + rect(14, 86, 82, 38, C.gold, 10) + txt(55, 106, '₹' + n, 27));
  P.shop = l => P.row(l.map(([k, n]) => P.tag(k, n)), 12);
  P.bill = (l, total) => { const h = 52 + l.length * 42 + (total !== undefined ? 50 : 0); let s = path(`M4 4h262v${h}l-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9-15 9z`, '#fff') + txt(135, 26, 'BILL', 26); l.forEach(([t, n], i) => { s += txt(22, 66 + i * 42, t, 25, INK, 'start') + txt(248, 66 + i * 42, '₹' + n, 27, INK, 'end'); }); if (total !== undefined) s += path(`M16 ${52 + l.length * 42}h238`, 'none', 3) + txt(22, 80 + l.length * 42, 'Total', 26, INK, 'start') + txt(248, 80 + l.length * 42, total === '?' ? '₹ ?' : '₹' + total, 29, INK, 'end'); return svg(272, h + 16, s); };

  /* ---------- data ---------- */
  P.tally = n => { let s = '', x = 10; for (let i = 0; i < Math.floor(n / 5); i++) { s += path([0, 1, 2, 3].map(k => `M${x + k * 13} 8v48`).join(''), 'none', 5) + path(`M${x - 7} 50L${x + 47} 14`, 'none', 5); x += 66; } s += path(HO.range(0, n % 5 - 1).map(k => `M${x + k * 13} 8v48`).join('') || 'M0 0', 'none', n % 5 ? 5 : 0); return svg(Math.max(x + (n % 5) * 13 - (n % 5 ? 0 : 12), 30), 64, s); };
  P.tallies = l => { let s = '', y = 4, W = 0; l.forEach(([t, n], i) => { const p = P.tally(n); W = Math.max(W, dims(p)[0]); s += txt(118, y + 36, t, 26, INK, 'end') + at(136, y + 4, inner(p)) + (i ? path(`M4 ${y - 3}H400`, 'none', 1.500) : ''); y += 76; }); return svg(400, y, s); };
  /* picture graph: one row for each thing */
  P.graph = (l, { each = 1 } = {}) => { let s = '', y = 2; const m = Math.max(...l.map(a => a[2])); l.forEach(([k, t, n]) => { s += txt(106, y + 25, t, 22, INK, 'end') + rect(116, y, m * 50 + 8, 50, '#fff', 0, 2); for (let i = 0; i < n; i++) s += tk(145 + i * 50, y + 25, T[k]); y += 50; }); if (each > 1) { s += at(130, y + 26, T[l[0][0]], .9) + txt(160, y + 27, '= ' + each, 24, INK, 'start'); y += 52; } return svg(m * 50 + 130, y + 2, s); };
  P.barg = (l, { max = 10, step = 1 } = {}) => { const u = 240 / max, w = 74; let s = ''; for (let i = 0; i <= max; i += step) s += `<path d="M44 ${250 - i * u}h${l.length * w + 8}" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>` + txt(28, 251 - i * u, i, 21); l.forEach(([t, n], i) => { s += rect(58 + i * w, 250 - n * u, 50, n * u, [C.pink, C.gold, C.leaf, C.blue][i % 4], 3) + txt(83 + i * w, 272, t, 20); }); return svg(56 + l.length * w, 288, s + path(`M44 4v246h${l.length * w + 8}`, 'none', 4)); };
  /* a muddle of things to count, laid out from a seed */
  P.muddle = (l, r, { cols = 6 } = {}) => { const all = r.shuffle(l.flatMap(([k, n]) => Array(n).fill(k))); return svg(cols * 54 + 4, Math.ceil(all.length / cols) * 54 + 4, all.map((k, i) => tk(29 + i % cols * 54 + r.int(-4, 4), 29 + Math.floor(i / cols) * 54 + r.int(-4, 4), T[k])).join('')); };
  P.queue = l => svg(l.length * 58 + 6, 62, l.map((k, i) => at(32 + i * 58, 32, T[k], 1.200)).join(''));
  P.bond = (w, a, b) => { const c = (x, y, v, f) => circ(x, y, 38, v === '?' ? '#fff' : f, 4) + txt(x, y + 2, v, 36); return svg(240, 200, path('M120 46L52 150M120 46l68 104', 'none', 5) + c(120, 44, w, C.gold) + c(50, 154, a, C.sky) + c(190, 154, b, C.sky)); };
  /* milestone, the yellow-capped road stone */
  P.stone = (t, n, f = C.gold) => svg(130, 150, path('M8 146V60C8-14 122-14 122 60v86z', '#fff', 4) + path('M8 62C8-14 122-14 122 62z', f, 4) + txt(65, 42, t, 24) + txt(65, 106, n, 46));
  P.stones = l => P.row(l.map(([t, n, f]) => P.stone(t, n, f)), 18);
})(typeof window !== 'undefined' ? window : globalThis);
