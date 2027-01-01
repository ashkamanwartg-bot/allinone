/* Tough Nuts pictures. Every picture is an SVG made here from numbers, so pictures and answers cannot disagree. */
(function (root) {
  'use strict';
  const TN = root.TN, INK = '#1f2147', C = { orange: '#ff7a2f', purple: '#8468ff', green: '#19b37a', yellow: '#ffc93c', white: '#ffffff', sky: '#dcebff' };
  const P = TN.P = { INK, C }, S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (w, h, s, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const at = (x, y, s, k = 1, rot = 0, extra = '') => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}${k !== 1 ? ` scale(${k})` : ''}"${extra}>${s}</g>`;
  const txt = (x, y, t, size = 24, fill = INK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${a}" fill="${fill}" dominant-baseline="central" font-family="Andika, Verdana, sans-serif">${TN.esc(t)}</text>`;
  const rect = (x, y, w, h, f, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${S}/>`;
  P.svg = svg; P.at = at; P.txt = txt; P.rect = rect;
  const inner = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''), dims = s => s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
  /* pictures side by side, or one above the other */
  P.row = (list, gap = 24) => { let x = 0; const d = list.map(dims), h = Math.max(...d.map(a => a[1])); const s = list.map((p, i) => { const g = at(x, (h - d[i][1]) / 2, inner(p)); x += d[i][0] + gap; return g; }).join(''); return svg(x - gap, h, s); };
  P.col = (list, gap = 18) => { let y = 0; const d = list.map(dims), w = Math.max(...d.map(a => a[0])); const s = list.map((p, i) => { const g = at((w - d[i][0]) / 2, y, inner(p)); y += d[i][1] + gap; return g; }).join(''); return svg(w, y - gap, s); };

  /* ---------- things, 40 wide, centre at 0,0 ---------- */
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="2.200" fill="${INK}"/>`;
  const head = (f, ears, more = '') => `${ears}<circle r="15" fill="${f}" ${S}/>${eye(-5, -2)}${eye(5, -2)}${more}`;
  const smile = `<path d="M-4 5q4 4 8 0" fill="none" ${S} stroke-width="2.200"/>`;
  const THING = P.THING = {
    nut: `<path d="M-13-3h26c0 11-7 19-13 19s-13-8-13-19z" fill="${C.orange}" ${S}/><path d="M-16-3c0-8 7-12 16-12s16 4 16 12z" fill="${C.yellow}" ${S}/><path d="M0-15v-4" ${S}/>`,
    leaf: `<path d="M-14 12C-16-6-2-16 15-14 16 4 4 16-14 12z" fill="${C.green}" ${S}/><path d="M-14 12L6-6" fill="none" ${S} stroke-width="2"/>`,
    berry: `<circle cy="3" r="14" fill="${C.purple}" ${S}/><path d="M0-10l5-6M0-10l-5-6" ${S} fill="none"/><circle cx="-5" cy="-1" r="3" fill="#fff" opacity=".7"/>`,
    star: `<path d="M0-17l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="${C.yellow}" ${S}/>`,
    shroom: `<path d="M-6 0h12l2 15H-8z" fill="#fff" ${S}/><path d="M-17 2C-17-22 17-22 17 2z" fill="${C.orange}" ${S}/><circle cx="-6" cy="-7" r="3" fill="#fff"/><circle cx="6" cy="-5" r="2.500" fill="#fff"/>`,
    bird: `<path d="M12-2l8 3-8 3z" fill="${C.yellow}" ${S}/><circle r="13" fill="${C.sky}" ${S}/><path d="M-10 2c4 8 12 6 12 0z" fill="#fff" ${S}/>${eye(6, -4)}`,
    hat: `<path d="M-10 6L0-16 10 6z" fill="${C.purple}" ${S}/><path d="M-16 8h32" ${S} stroke-width="6"/>`,
    mitten: `<path d="M-9 14v-18a8 9 0 0 1 17 0v3c8-4 10 4 0 9v6z" fill="${C.green}" ${S}/>`,
    fox: head(C.orange, `<path d="M-14-6l-1-13 11 6zM14-6l1-13-11 6z" fill="${C.orange}" ${S}/>`, `<path d="M-3 4h6l-3 4z" fill="${INK}"/>`),
    frog: head(C.green, `<circle cx="-8" cy="-13" r="5" fill="${C.green}" ${S}/><circle cx="8" cy="-13" r="5" fill="${C.green}" ${S}/>`, smile),
    owl: head(C.purple, `<path d="M-13-8l-2-9 9 3zM13-8l2-9-9 3z" fill="${C.purple}" ${S}/>`, `<circle cx="-5" cy="-2" r="5" fill="#fff" ${S} stroke-width="2"/><circle cx="5" cy="-2" r="5" fill="#fff" ${S} stroke-width="2"/>${eye(-5, -2)}${eye(5, -2)}<path d="M-2 4h4l-2 4z" fill="${C.yellow}"/>`),
    duck: head(C.yellow, '', `<path d="M-6 4h12l-6 5z" fill="${C.orange}" ${S} stroke-width="2"/>`),
    mouse: head('#c9cede', `<circle cx="-12" cy="-11" r="7" fill="#c9cede" ${S}/><circle cx="12" cy="-11" r="7" fill="#c9cede" ${S}/>`, `<circle cy="5" r="2.500" fill="${INK}"/>`),
    bear: head('#b98a5e', `<circle cx="-11" cy="-12" r="5" fill="#b98a5e" ${S}/><circle cx="11" cy="-12" r="5" fill="#b98a5e" ${S}/>`, `<circle cy="4" r="2.800" fill="${INK}"/>`),
    zip: '', dot: ''
  };
  THING.zip = `<path d="M6 16C24 18 27-2 20-10c-2-4 0-8 2-10C14-26 4-14 8-4c3 8 2 14-4 16z" fill="#c8662f" ${S}/>` + at(-3, 0, head('#c8662f', `<path d="M-13-8c-4-8 0-13 2-13 4 2 6 6 5 10zM13-8c4-8 0-13-2-13-4 2-6 6-5 10z" fill="#c8662f" ${S}/>`, `<ellipse cy="7" rx="9" ry="6" fill="#ffe3c7"/><circle cy="3" r="2.200" fill="${INK}"/><path d="M-2.500 8h5v5h-5z" fill="#fff" ${S} stroke-width="1.500"/>`), .85);
  THING.dot = `<path d="M-18 14h30c4 0 6-6 5-14" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M-18 14h30c4 0 6-6 5-14" fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round"/><circle cx="-4" cy="-1" r="13" fill="${C.purple}" ${S}/><path d="M-4-1c0-4 6-4 6 1s-9 6-10 0 5-10 10-7" fill="none" ${S} stroke-width="2.500"/>${eye(17, -3)}`;
  P.NAMES = { nut: 'nuts', leaf: 'leaves', berry: 'berries', star: 'stars', shroom: 'mushrooms', bird: 'birds', hat: 'hats', mitten: 'mittens' };
  P.STUFF = ['nut', 'leaf', 'berry', 'star', 'shroom'];
  P.CRIT = ['fox', 'frog', 'owl', 'duck', 'mouse', 'bear'];
  P.thing = (k, size = 40) => svg(44, 44, at(22, 22, THING[k]));
  const tk = (x, y, s, k = 1, cls = '') => `<g class="tk ${cls}" transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${s}<circle class="ring" r="21" fill="none"/></g>`;
  const cross = `<path d="M-14-14L14 14M14-14L-14 14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;

  /* rows of things. gone = how many are crossed out */
  P.items = (n, kind = 'nut', { cols = 5, gone = 0 } = {}) => { const c = Math.min(cols, Math.max(n, 1)), rows = Math.max(1, Math.ceil(n / c)); let s = ''; for (let i = 0; i < n; i++) s += tk(26 + (i % c) * 48, 26 + Math.floor(i / c) * 48, (i >= n - gone ? `<g opacity=".4">${THING[kind]}</g>${cross}` : THING[kind])); return svg(c * 48 + 4, rows * 48 + 4, s); };
  /* two or more groups on their own mats */
  P.groups = (list, { cols = 3 } = {}) => P.row(list.map(([n, k]) => { const p = P.items(n, k, { cols }), [w, h] = dims(p), W = Math.max(w, 100) + 24, H = Math.max(h, 100) + 24; return svg(W, H, rect(2, 2, W - 4, H - 4, '#fff', 20) + at((W - w) / 2, (H - h) / 2, inner(p))); }), 20);
  /* two matched rows, one above the other */
  P.match = (a, ka, b, kb) => { const n = Math.max(a, b); let s = ''; for (let i = 0; i < Math.min(a, b); i++) s += `<path d="M${26 + i * 48} 44v18" stroke="${INK}" stroke-width="3" stroke-dasharray="4 5"/>`; for (let i = 0; i < a; i++) s += tk(26 + i * 48, 24, THING[ka]); for (let i = 0; i < b; i++) s += tk(26 + i * 48, 84, THING[kb]); return svg(n * 48 + 4, 108, s); };
  /* dice spots */
  const PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
  P.die = (n, f = '#fff') => svg(104, 104, rect(3, 3, 98, 98, f, 20) + (PIP[n] || []).map(([x, y]) => `<g class="tk" transform="translate(${26 + x * 26} ${26 + y * 26})"><circle r="9.500" fill="${INK}"/><circle class="ring" r="13" fill="none"/></g>`).join(''));
  P.dice = l => P.row(l.map((n, i) => P.die(n, [C.yellow, C.sky, '#fff'][i % 3])), 14);
P.leafy = () => svg(150, 124, `<path d="M8 112C0 40 60 4 144 10 150 80 96 128 8 112z" fill="${C.green}" ${S}/><path d="M8 112L110 40" fill="none" ${S}/>` + txt(78, 66, '?', 52, '#fff'));
  P.hidden = (n, kind) => P.row([P.groups([[n, kind]]), P.leafy()]);

  /* ten frames. n things, then n2 of a second colour */
  P.frame = (n, { n2 = 0, frames } = {}) => { const all = n + n2, f = frames || Math.max(1, Math.ceil(all / 10)); return P.row(TN.range(0, f - 1).map(k => { let s = rect(3, 3, 210, 86, '#fff', 8); for (let i = 1; i < 5; i++) s += `<path d="M${3 + i * 42} 3v86" ${S} stroke-width="2.500"/>`; s += `<path d="M3 46h210" ${S} stroke-width="2.500"/>`; for (let i = 0; i < 10; i++) { const g = k * 10 + i; if (g < all) s += `<g class="tk" transform="translate(${24 + (i % 5) * 42} ${25 + Math.floor(i / 5) * 43})"><circle r="15" fill="${g < n ? C.orange : C.purple}" ${S}/><circle class="ring" r="19" fill="none"/></g>`; } return svg(216, 92, s); }), 16); };
  P.framesCol = (n, o) => { const all = n + ((o || {}).n2 || 0), f = Math.ceil(all / 10), out = []; for (let i = 0; i < f; i++) { const lo = i * 10, a = Math.max(0, Math.min(10, n - lo)), b = Math.max(0, Math.min(10, all - lo)) - a; out.push(P.frame(a, { n2: b, frames: 1 })); } return P.col(out, 10); };
  /* bags of ten and loose nuts */
  P.bags = (t, o) => { let s = ''; for (let i = 0; i < t; i++) s += tk(38 + (i % 5) * 72, 40 + Math.floor(i / 5) * 78, `<path d="M-22-14C-40 24-24 32 0 32S40 24 22-14z" fill="${C.yellow}" ${S}/><path d="M-16-26h32l6 12h-44z" fill="${C.orange}" ${S}/>` + txt(0, 11, '10', 24), 1, 'ten'); const y = Math.ceil(t / 5) * 78 + 26; for (let i = 0; i < o; i++) s += tk(26 + (i % 7) * 48, y + Math.floor(i / 7) * 46, THING.nut); return svg(Math.max(Math.min(t, 5) * 72 + 6, Math.min(o, 7) * 48 + 6), y + Math.max(0, Math.ceil(o / 7)) * 46 - (o ? 22 : 24), s); };

  /* pieces of the hundred wall: list of rows, each cell a number, '' (empty box), null (no box) or '?' */
  P.wall = rows => { const w = Math.max(...rows.map(r => r.length)), c = 62; return svg(w * c + 6, rows.length * c + 6, rows.map((r, y) => r.map((v, x) => v === null ? '' : `<rect x="${3 + x * c}" y="${3 + y * c}" width="${c}" height="${c}" fill="${v === '?' ? C.yellow : '#fff'}" ${S}/>` + txt(3 + x * c + c / 2, 4 + y * c + c / 2, v, 28)).join('')).join('')); };
  P.big = (t, f = '#fff') => { const w = Math.max(90, String(t).length * 30 + 40); return svg(w, 92, rect(3, 3, w - 6, 86, f, 18) + txt(w / 2, 48, t, 48)); };
  P.eq = t => { const w = Math.max(120, String(t).length * 27 + 40); return svg(w, 80, txt(w / 2, 42, t, 48)); };
  P.cards = (l, f = C.yellow) => P.row(l.map(t => P.big(t, f)), 14);

  /* number line. jumps: [from, to, label] */
  P.line = (lo, hi, { step = 1, jumps = [], marks = [], hide = false, labels } = {}) => { const n = (hi - lo) / step, g = Math.max(34, Math.min(46, 720 / n)), long = n > 12 && !labels && !hide, fs = String(hi).length > 2 ? 22 : long ? 31 : 27, W = n * g + 60, x = v => 30 + (v - lo) / step * g, y = 104; let s = `<path d="M12 ${y}H${W - 12}" ${S} stroke-width="4"/>`;
    for (let i = 0; i <= n; i++) { const v = lo + i * step, show = labels ? labels.includes(v) : !hide; s += `<path d="M${x(v)} ${y - 9}v18" ${S}/>` + (show ? txt(x(v), y + 31 + (long && i % 2 ? 30 : 0), v, fs) : ''); }
    marks.forEach(([v, t, f]) => { s += `<circle cx="${x(v)}" cy="${y}" r="11" fill="${f || C.orange}" ${S}/>` + (t ? txt(x(v), y + (long ? 92 : 62), t, 24) : ''); });
    jumps.forEach(([a, b, t]) => { const m = (x(a) + x(b)) / 2, d = Math.abs(x(b) - x(a)), h = Math.min(74, 24 + d * .3), e = b > a ? 1 : -1; s += `<path d="M${x(a)} ${y - 10}Q${m} ${y - 10 - h * 1.700} ${x(b)} ${y - 12}" fill="none" stroke="${C.purple}" stroke-width="5" stroke-linecap="round"/><path d="M${x(b) - 11 * e} ${y - 23}L${x(b)} ${y - 11}l${1 * e}-16" fill="none" stroke="${C.purple}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + (t ? txt(m, Math.max(12, y - 14 - h * .85 - 14), t, 22, INK) : ''); });
    return svg(W, (marks.some(m => m[1]) ? 182 : 150) + (long ? 30 : 0), s); };

  /* ---------- shapes ---------- */
  const poly = (pts, f) => `<polygon points="${pts.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${S}/>`;
  P.pts = (n, R = 40, rot = -90) => TN.range(0, n - 1).map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return [R * Math.cos(a), R * Math.sin(a)]; });
  P.SHAPES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, octagon: 8, circle: 0 };
  P.shape = (name, { f = C.orange, rot = 0, k = 1, odd = 0 } = {}) => { let s; if (name === 'circle') s = `<circle r="40" fill="${f}" ${S}/>`; else if (name === 'square') s = poly([[-34, -34], [34, -34], [34, 34], [-34, 34]], f); else if (name === 'rectangle') s = poly([[-46, -24], [46, -24], [46, 24], [-46, 24]], f); else { const n = P.SHAPES[name]; s = poly(P.pts(n, 43, n === 8 ? -67.5 : -90).map(([x, y], i) => odd ? [x * (1 + (i % 2 ? .1 : -.25) * odd), y * (1 - (i % 3 ? .3 : 0) * odd)] : [x, y]), f); } return svg(104, 104, at(52, 52, s, k, rot)); };
  /* shapes made of squares: list of [x,y] */
  const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
  P.turn = (c, n = 1) => { for (let i = 0; i < ((n % 4) + 4) % 4; i++) c = c.map(([x, y]) => [-y, x]); return norm(c); };
  P.flip = c => norm(c.map(([x, y]) => [-x, y])); P.key = c => JSON.stringify(norm(c)); P.norm = norm;
  P.cells = (c, { f = C.purple, u = 40, box } = {}) => { c = norm(c); const w = box || Math.max(...c.map(p => p[0])) + 1, h = box || Math.max(...c.map(p => p[1])) + 1, ox = box ? (box - Math.max(...c.map(p => p[0])) - 1) / 2 : 0, oy = box ? (box - Math.max(...c.map(p => p[1])) - 1) / 2 : 0; return svg(w * u + 8, h * u + 8, c.map(([x, y]) => tk(4 + (x + ox + .5) * u, 4 + (y + oy + .5) * u, `<rect x="${-u / 2}" y="${-u / 2}" width="${u}" height="${u}" fill="${f}" ${S}/>`)).join('')); };
  /* a grid with some squares filled, and maybe a hole shown empty */
  P.hole = (w, h, hole) => { let s = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = hole.some(p => p[0] === x && p[1] === y); s += `<rect x="${4 + x * 44}" y="${4 + y * 44}" width="44" height="44" fill="${e ? '#fff' : C.green}" ${S} ${e ? 'stroke-dasharray="5 6"' : ''}/>`; } return svg(w * 44 + 8, h * 44 + 8, s); };
  /* a big triangle cut into n thin ones from the top */
  P.fan = n => { let s = poly([[150, 8], [292, 192], [8, 192]], C.yellow); for (let i = 1; i < n; i++) s += `<path d="M150 8L${8 + 284 * i / n} 192" ${S} stroke-width="4"/>`; return svg(300, 200, s); };
  P.pie = (n, f = C.yellow) => { const p = P.pts(n, 90); return svg(200, 200, at(100, 100, poly(p, f) + p.map(([x, y]) => `<path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" ${S}/>`).join(''))); };

  /* ---------- lengths ---------- */
  P.bars = (list, { u = 34, grid = false, ruler } = {}) => { const m = Math.max(...list.map(b => (b.from || 0) + b.n), ruler ? ruler[1] - (ruler[2] || 0) : 0), L = 92; let s = '', y = 6; if (grid) for (let i = 0; i <= m; i++) s += `<path d="M${L + i * u} 0v${list.length * 52 + 4}" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/>`;
    list.forEach(b => { s += (b.t ? txt(L - 12, y + 20, b.t, 21, INK, 'end') : '') + rect(L + (b.from || 0) * u, y, b.n * u, 38, b.f, 12); y += 52; }); return svg(L + m * u + 12, y, s); };
  /* a ruler from a to b with a ribbon from p to q above it */
  P.ruler = (a, b, p, q, f = C.orange) => { const u = 52, x = v => 24 + (v - a) * u; let s = rect(x(p), 8, (q - p) * u, 34, f, 10) + rect(6, 54, (b - a) * u + 36, 66, C.yellow, 8); for (let v = a; v <= b; v++) s += `<path d="M${x(v)} 54v20" ${S}/>` + txt(x(v), 96, v, 25); return svg((b - a) * u + 48, 126, s); };
  /* a bent path on dots; the length is the number of steps */
  P.path = (pts, f, { u = 40 } = {}) => { const w = Math.max(...pts.map(p => p[0])), h = Math.max(...pts.map(p => p[1])); let s = ''; for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) s += `<circle cx="${18 + x * u}" cy="${18 + y * u}" r="4" fill="${INK}" opacity=".3"/>`; const d = pts.map((p, i) => (i ? 'L' : 'M') + (18 + p[0] * u) + ' ' + (18 + p[1] * u)).join(''); s += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>` + pts.map(p => `<circle cx="${18 + p[0] * u}" cy="${18 + p[1] * u}" r="4.500" fill="#fff"/>`).join(''); return svg(w * u + 36, h * u + 36, s); };

  /* hundreds, tens and ones blocks */
  P.blocks = (h, t, o) => { let s = '', x = 4; const H = 132; for (let i = 0; i < h; i++) { let g = rect(-62, -62, 124, 124, C.green, 6); for (let k = 1; k < 10; k++) g += `<path d="M${-62 + k * 12.4}-62v124M-62 ${-62 + k * 12.4}h124" stroke="${INK}" stroke-width="1" opacity=".55"/>`; s += tk(x + 62 + (i % 5) * 134, 66 + Math.floor(i / 5) * 134, g, 1, 'hun'); } const HR = Math.max(1, Math.ceil(h / 5)); x += Math.min(h, 5) * 134 + (h ? 8 : 0);
    for (let i = 0; i < t; i++) { let g = rect(-7, -62, 14, 124, C.yellow, 3); for (let k = 1; k < 10; k++) g += `<path d="M-7 ${-62 + k * 12.4}h14" stroke="${INK}" stroke-width="1.300"/>`; s += tk(x + 9 + i * 22, 66, g, 1, 'ten'); } x += t * 22 + (t ? 14 : 0);
    for (let i = 0; i < o; i++) s += tk(x + 12 + Math.floor(i / 5) * 26, 118 - (i % 5) * 26, rect(-9, -9, 18, 18, C.orange, 3)); x += Math.ceil(o / 5) * 26 + 4; return svg(Math.max(x, 60), Math.max(H, HR * 134) + 2, s); };

  P.clock = (h, m) => { let s = `<circle cx="110" cy="110" r="102" fill="#fff" ${S} stroke-width="7"/>`; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += txt(110 + 80 * Math.sin(a), 111 - 80 * Math.cos(a), i, 24); } const ha = (h % 12) * 30 + m / 2, ma = m * 6; s += at(110, 110, `<path d="M0 0V-62" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`, 1, ma, ' class="mh"') + at(110, 110, `<path d="M0 0V-40" stroke="${C.orange}" stroke-width="12" stroke-linecap="round"/>`, 1, ha, ' class="hh"') + `<circle cx="110" cy="110" r="9" fill="${INK}"/>`; return svg(220, 220, s); };
  P.DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  P.week = (on = -1, dates) => svg(7 * 92 + 6, dates ? 128 : 70, P.DAYS.map((d, i) => rect(3 + i * 92, 3, 88, 60, i === on ? C.yellow : '#fff', 10) + txt(47 + i * 92, 34, d.slice(0, 3), 25) + (dates ? rect(3 + i * 92, 67, 88, 56, '#fff', 10) + txt(47 + i * 92, 96, dates[i], 26) : '')).join(''));

  /* a map. things: {"x,y": kind}. who: [x, y, direction] */
  P.map = (w, h, things = {}, { who, walls = [], goal, nuts = [], nums = false, trail = [], arrow = true } = {}) => { const u = 64, o = nums ? 34 : 4; let s = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const wall = walls.some(p => p[0] === x && p[1] === y); s += `<rect x="${o + x * u}" y="${o + y * u}" width="${u}" height="${u}" fill="${wall ? INK : (x + y) % 2 ? '#fff' : '#eef5ff'}" ${S} stroke-width="2"/>`; }
    if (nums) { for (let x = 0; x < w; x++) s += txt(o + (x + .5) * u, 16, x + 1, 22); for (let y = 0; y < h; y++) s += txt(15, o + (y + .5) * u, y + 1, 22); }
    const c = (x, y, g, k = 1.200) => at(o + (x + .5) * u, o + (y + .5) * u, g, k); if (trail.length > 1) s += `<path d="${trail.map((p, i) => (i ? 'L' : 'M') + (o + (p[0] + .5) * u) + ' ' + (o + (p[1] + .5) * u)).join('')}" fill="none" stroke="${C.yellow}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (goal) s += c(goal[0], goal[1], `<path d="M-10 18V-18" ${S} stroke-width="4"/><path d="M-10-18h24l-6 8 6 8h-24z" fill="${C.green}" ${S}/>`); nuts.forEach(n => { s += c(n[0], n[1], THING.nut, 1); });
    for (const k in things) { const [x, y] = k.split(',').map(Number); s += c(x, y, THING[things[k]]); }
    if (who) s += c(who[0], who[1], THING.zip, 1) + (arrow ? at(o + (who[0] + .5) * u, o + (who[1] + .5) * u, `<path d="M-9-22L0-33 9-22z" fill="${C.purple}" ${S} stroke-width="2.500"/>`, 1, (who[2] || 0) * 90) : ''); return svg(o + w * u + 4, o + h * u + 4, s); };
  P.queue = (l, { front = true } = {}) => svg(l.length * 62 + (front ? 60 : 6), 74, (front ? `<path d="M22 68V8" ${S} stroke-width="4"/><path d="M22 8h28l-7 9 7 9H22z" fill="${C.yellow}" ${S}/>` : '') + l.map((k, i) => k === '?' ? rect((front ? 58 : 6) + i * 62, 12, 50, 50, '#fff', 14) + txt((front ? 83 : 31) + i * 62, 38, '?', 28) : at((front ? 83 : 31) + i * 62, 38, THING[k], 1.300)).join(''));
  P.hoops = (a, b, parts) => { let s = `<circle cx="150" cy="140" r="112" fill="${C.orange}" fill-opacity=".28" ${S} stroke-width="5"/><circle cx="290" cy="140" r="112" fill="${C.purple}" fill-opacity=".28" ${S} stroke-width="5"/>` + txt(110, 14, a, 21) + txt(330, 14, b, 21); if (parts) [[94, 0], [220, 1], [346, 2]].forEach(([x, i]) => { s += txt(x, 142, parts[i], parts[i] === '?' ? 54 : 34); }); return svg(440, 260, s); };
  P.bond = (w, a, b) => { const c = (x, y, v, f) => `<circle cx="${x}" cy="${y}" r="38" fill="${v === '?' ? '#fff' : f}" ${S} stroke-width="4"/>` + txt(x, y + 1, v, 34); return svg(240, 200, `<path d="M120 46L52 150M120 46l68 104" ${S} stroke-width="5"/>` + c(120, 44, w, C.yellow) + c(50, 154, a, C.sky) + c(190, 154, b, C.sky)); };
  /* the seesaw: tilt -1 left side down, 1 right side down */
  P.scale = (a, b, tilt = 0) => { const w = Math.max(String(a).length, String(b).length) * 17 + 56, d = tilt * 16, y = 70; return svg(w * 2 + 80, 170, `<path d="M${w + 40} 78l-34 84h68z" fill="${C.yellow}" ${S}/><path d="M30 ${y + 16 - d}L${w * 2 + 50} ${y + 16 + d}" ${S} stroke-width="8"/>` + rect(8, y - 48 - d, w, 58, '#fff', 14) + txt(8 + w / 2, y - 18 - d, a, 28) + rect(w + 72, y - 48 + d, w, 58, '#fff', 14) + txt(w + 72 + w / 2, y - 18 + d, b, 28)); };
  P.beads = (l, { q = -1 } = {}) => svg(l.length * 60 + 10, 66, `<path d="M0 33h${l.length * 60 + 10}" ${S} stroke-width="4"/>` + l.map((b, i) => { if (i === q || b === '?') return rect(10 + i * 60, 8, 50, 50, '#fff', 12) + txt(35 + i * 60, 34, '?', 30); const f = C[b.c]; return at(35 + i * 60, 33, b.s === 'square' ? rect(-21, -21, 42, 42, f, 6) : b.s === 'triangle' ? poly([[0, -23], [23, 19], [-23, 19]], f) : `<circle r="22" fill="${f}" ${S}/>`, b.k || 1); }).join(''));
  P.dots = (rows, f = C.orange) => { const w = Math.max(...rows); return svg(w * 40 + 8, rows.length * 40 + 8, rows.map((n, y) => TN.range(1, n).map(x => tk(4 + (x - .5) * 40, 4 + (y + .5) * 40, `<rect x="-19" y="-19" width="38" height="38" rx="5" fill="${f}" ${S}/>`)).join('')).join('')); };
})(typeof window !== 'undefined' ? window : globalThis);
