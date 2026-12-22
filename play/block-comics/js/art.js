/* Block Comics — every picture, drawn as SVG. Used on the stage, on the covers and in the page.
   Original artwork. Flat comic shading: ink line, one shadow, one light. */
(function (root) {
  'use strict';
  const BC = root.BC = root.BC || {}, INK = '#241046';
  const P = (d, f, w = 0, x = '') => `<path d="${d}" fill="${f}"${w ? ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${x}/>`;
  const L = (d, w, c = INK, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const C = (x, y, r, f, w = 0, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ''} ${e}/>`;
  const E = (x, y, a, b, f, w = 0, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ''} ${e}/>`;
  const R = (x, y, w, h, r, f, s = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${INK}" stroke-width="${s}" stroke-linejoin="round"` : ''} ${e}/>`;
  const G = (s, t) => `<g transform="${t}">${s}</g>`;

  /* ---------- Zuzu the chameleon, facing right, in a 220 × 190 box ---------- */
  function zuzu(o = {}) {
    if (o.mood === 'cheer' && !o.look) o = { ...o, look: [3, -4] };
    const c = o.c || '#5FD35F', d = o.d || '#2FA14A', l = o.l || '#C6F58B', a = o.a || '#FFC83D', w = o.w || 6, pose = o.pose || 'stand', mood = o.mood || 'happy';
    const leg = (x, y, col, lean = 0, len = 34) => P(`M${x - 11} ${y} C${x - 13 + lean * .5} ${y + len * .6} ${x - 12 + lean} ${y + len - 8} ${x - 12 + lean} ${y + len} C${x - 12 + lean} ${y + len + 9} ${x + 18 + lean} ${y + len + 9} ${x + 19 + lean} ${y + len} C${x + 20 + lean} ${y + len - 9} ${x + 11 + lean} ${y + len - 10} ${x + 10 + lean} ${y + len - 12} L${x + 12} ${y} Z`, col, w);
    const F = { stand: [[84, 0], [140, 0], [104, 2], [160, 0]], walk1: [[84, -14], [140, 14], [104, 14], [160, -10]], walk2: [[84, 12], [140, -12], [104, -12], [160, 12]], jump: [[78, -18], [134, 18], [96, -20], [154, 22]] }[pose];
    const len = pose === 'jump' ? 22 : 34, eye = o.look || [4, 0];
    const mouths = {
      happy: L('M150 92 Q182 108 206 82', w - 1), think: L('M160 96 Q180 90 198 94', w - 1),
      talk: P('M156 90 Q182 96 204 82 Q200 112 178 112 Q160 110 156 90Z', '#7A1638', w - 1) + E(180, 105, 11, 5, '#FF7E93'),
      wow: E(186, 98, 10, 12, '#7A1638', w - 1),
      cheer: P('M150 86 Q182 96 208 78 Q206 118 180 118 Q154 116 150 86Z', '#7A1638', w - 1) + E(181, 110, 14, 6, '#FF7E93')
    };
    const crest = [[70, 70, -52], [90, 54, -34], [112, 46, -14]].map(([x, y, r]) => G(P('M-11 6 Q0 -20 11 6Z', a, w - 1), `translate(${x} ${y}) rotate(${r})`)).join('');
    return `<g class="z-tail">${L('M76 120 C48 140 12 126 12 92 C12 62 50 54 56 82 C60 102 34 106 34 90', 22)}${L('M76 120 C48 140 12 126 12 92 C12 62 50 54 56 82 C60 102 34 106 34 90', 11, c)}</g>`
      + leg(F[0][0], 124, d, F[0][1], len) + leg(F[1][0], 124, d, F[1][1], len) + crest
      + `<g class="z-body">${P('M56 106 C54 68 92 46 132 54 C168 62 176 98 164 124 C152 148 86 150 68 134 C60 126 56 116 56 106Z', c, w)}${P('M72 130 C96 146 146 144 160 124 C164 114 166 108 166 104 C140 124 100 128 72 130Z', l)}${L('M88 72 Q82 88 88 104 M108 66 Q101 86 108 108', 7, d)}</g>`
      + leg(F[2][0], 128, c, F[2][1], len) + leg(F[3][0], 128, c, F[3][1], len)
      + `<g class="z-head">${P('M116 82 C104 54 104 18 124 6 C140 -2 158 10 172 20 C198 32 216 58 214 80 C212 104 186 114 160 110 C138 108 124 100 116 82Z', c, w)}${P('M121 16 C132 12 150 20 164 28 C148 28 130 32 118 48 C115 36 116 24 121 16Z', a)}${P('M128 96 C146 108 192 108 211 88 C206 104 184 111 160 108 C146 107 135 103 128 96Z', l)}`
      + `${C(202, 66, 2.6, INK)}<g class="z-mouth">${mouths[mood] || mouths.happy}</g>${E(142, 92, 9, 6, '#FF8FA0')}`
      + `<g class="z-eye">${C(164, 56, 26, d, w)}${C(164, 56, 18.5, '#fff', w - 2)}<g class="z-pupil">${C(164 + eye[0], 56 + eye[1], 10, INK)}${C(168 + eye[0], 52 + eye[1], 3.6, '#fff')}</g>${mood === 'cheer' ? P(star5(6, .35, -90, 4), '#fff', 0, `transform="translate(${160 + eye[0]} ${61 + eye[1]})"`) : ''}<path class="z-lid" d="M145 56 A19 19 0 0 1 183 56 L183 57 A19 19 0 0 1 145 57Z" fill="${d}" stroke="${INK}" stroke-width="${w - 2}" opacity="0"/></g></g>`;
  }
  const dots = (id, col, op, s = 12, r = 2.4) => `<defs><pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="${col}" opacity="${op}"/></pattern></defs>`;
  const full = id => `<rect width="480" height="360" fill="url(#${id})"/>`;

  const star5 = (r, q = .5, off = -90, n = 5) => { let s = ''; for (let i = 0; i < n * 2; i++) { const k = i % 2 ? r * q : r, t = (off + i * 180 / n) * Math.PI / 180; s += (i ? 'L' : 'M') + (k * Math.cos(t)).toFixed(1) + ' ' + (k * Math.sin(t)).toFixed(1); } return s + 'Z'; };
  const face = (x, y, k = 1) => C(x - 6 * k, y, 2.8 * k, INK) + C(x + 6 * k, y, 2.8 * k, INK) + L(`M${x - 5 * k} ${y + 6 * k} Q${x} ${y + 11 * k} ${x + 5 * k} ${y + 6 * k}`, 2.4 * k);

  const mango = P('M20 9 C34 4 42 18 39 31 C36 43 20 45 11 38 C2 30 6 14 20 9Z', '#FFB324', 3.2) + P('M37 24 C38 38 22 44 12 37 C24 39 34 34 37 24Z', '#FF7A2F') + E(19, 18, 6, 3.6, '#FFE58A', 0, 'transform="rotate(-28 19 18)"') + P('M21 9 C24 0 36 0 40 4 C36 11 28 12 21 9Z', '#3FBF5A', 3) + L('M20 10 L18 4', 3.4);
  const cometArt = (c, d) => G(P(star5(19, .56), c, 3.2) + P('M-4 -13 L0 -17 L3 -8 L11 -6 L5 -2Z', '#fff', 0, 'opacity=".55"') + face(0, -1, .82), 'translate(22 22)') + '';
  const ball = P('M20 3 A17 17 0 1 1 19.9 3Z', '#FF8A2B', 3.2) + P('M35 14 A17 17 0 0 1 8 32 A20 20 0 0 0 35 14Z', '#E0601A') + L('M4 17 Q20 24 36 17 M20 3 Q14 20 21 37 M8 8 Q16 20 7 31', 2.6);
  const rock = P('M22 8 L46 4 L68 14 L76 36 L70 60 L48 74 L22 70 L6 50 L6 24Z', '#A79BD9', 4) + P('M70 60 L48 74 L22 70 L6 50 L30 60 L52 56 L76 36Z', '#7668B5') + C(30, 28, 8, '#7668B5', 3) + C(54, 40, 6, '#7668B5', 3) + C(48, 20, 4, '#7668B5', 2.4) + P('M22 12 L44 8 L36 13 L20 20Z', '#D9D2F7');
  const ship = P('M4 6 L20 14 L18 34 L4 42 L10 24Z', '#FF5C7A', 3.2) + P('M12 12 C30 6 50 14 60 24 C50 34 30 42 12 36 Q20 24 12 12Z', '#F6F2FF', 3.4) + P('M13 35 C30 40 48 33 58 24 C44 28 28 29 17 27Z', '#C3B5F0') + C(36, 22, 8, '#3BC8F4', 3) + C(38.5, 19.5, 2.4, '#fff');
  const beetle = f => L(f ? 'M14 28 L8 36 M24 30 L24 38 M34 28 L40 36' : 'M14 28 L13 38 M24 30 L20 38 M34 28 L36 38', 3.6) + P('M4 25 C4 8 40 6 44 24 C44 31 6 33 4 25Z', '#E5437D', 3.2) + P('M6 26 C16 31 38 30 43 25 C42 32 8 33 6 26Z', '#A81E55') + L('M22 11 Q25 20 23 30', 2.6) + C(14, 18, 3.4, INK) + C(31, 17, 3.4, INK) + C(45, 21, 8, '#5B2A86', 3.2) + C(47, 19, 2.6, '#fff') + C(48, 19, 1.4, INK) + L('M47 13 Q50 6 54 6', 2.6);
  const firefly = up => (up ? E(17, 12, 7, 12, '#DDF6FF', 2.6, 'transform="rotate(-28 17 12)"') + E(31, 11, 7, 12, '#DDF6FF', 2.6, 'transform="rotate(22 31 11)"') : E(12, 20, 11, 6, '#DDF6FF', 2.6, 'transform="rotate(14 12 20)"') + E(37, 19, 11, 6, '#DDF6FF', 2.6, 'transform="rotate(-14 37 19)"')) + C(23, 38, 12, '#FFF17A', 3) + C(23, 38, 6, '#fff') + E(26, 24, 12, 9, '#7B53C9', 3) + C(32, 22, 4.4, '#fff', 2) + C(33.2, 22, 2, INK) + L('M30 15 Q32 8 37 8', 2.4);
  const brush = P('M44 4 L52 12 L26 40 L16 30Z', '#5CA4FF', 3) + P('M16 30 L26 40 L22 43 L13 34Z', '#FFD035', 3) + P('M13 34 L22 43 C18 54 8 54 2 54 C4 48 4 38 13 34Z', '#FF3B8D', 3) + L('M42 11 L25 29', 3, '#CFE4FF');
  const brick = (c, d, l) => R(2, 2, 50, 22, 6, c, 3.2) + P('M4 18 Q27 24 50 18 L50 20 Q50 22.4 47 22.4 L7 22.4 Q4 22.4 4 20Z', d) + R(8, 6, 22, 4, 2, l);
  const hoop = R(66, 2, 14, 58, 4, '#F6F2FF', 3.4) + R(70, 16, 6, 26, 2, '#FF5C7A') + P('M8 42 L20 78 L52 78 L62 42Z', '#fff', 0, 'opacity=".28"') + L('M10 44 L20 78 M22 44 L28 78 M35 44 L36 78 M48 44 L44 78 M60 44 L52 78 M13 55 Q35 62 57 55 M17 67 Q35 73 54 67', 2.6, '#fff') + R(4, 36, 62, 9, 4.5, '#FF7A2F', 3.4);
  const nest = P('M6 30 C6 52 58 52 58 30Z', '#B5713A', 3.4) + L('M10 36 L54 42 M12 44 L54 34 M20 48 L46 48', 3, '#7C4520') + E(32, 30, 26, 7, '#7C4520', 3.4) + L('M32 28 L32 4', 4) + P('M33 4 L54 10 L33 17Z', '#FF5C7A', 3);
  const boom = P(star5(47, .62, -80, 9), '#FF7A2F', 4) + P(star5(32, .6, -70, 8), '#FFD035', 3) + P(star5(17, .6, -60, 7), '#fff');

  /* ---------- mazes: 8 × 6 rooms, 60 steps each. Strings are walls to the right (|) and below (_). ---------- */
  function mazePaths(seed) {
    const w = 8, h = 6, open = new Set(), seen = new Set(), key = (a, b) => a < b ? a + '-' + b : b + '-' + a; let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const st = [40]; seen.add(40); while (st.length) { const q = st.at(-1), x = q % w, y = q / w | 0, n = []; if (x) n.push(q - 1); if (x < w - 1) n.push(q + 1); if (y) n.push(q - w); if (y < h - 1) n.push(q + w); const f = n.filter(z => !seen.has(z)); if (!f.length) { st.pop(); continue; } const z = f[rnd() * f.length | 0]; open.add(key(q, z)); seen.add(z); st.push(z); }
    /* a few extra doors make loops, so there is more than one way round */
    for (let i = 0; i < 5; i++) { const x = rnd() * (w - 1) | 0, y = rnd() * h | 0; open.add(key(y * w + x, y * w + x + 1)); }
    let d = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (x < w - 1 && !open.has(key(q, q + 1))) d += `M${(x + 1) * 60} ${y * 60}V${(y + 1) * 60}`; if (y < h - 1 && !open.has(key(q, q + w))) d += `M${x * 60} ${(y + 1) * 60}H${(x + 1) * 60}`; }
    return { d: d + 'M4 4H476V356H4Z', open };
  }
  const maze = (seed, c, l) => { const { d } = mazePaths(seed); return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 13" transform="translate(-1.6 -1.6)"/>`; };

  /* ---------- platform levels: [x, y, width, height] from the top left ---------- */
  const LEVELS = [
    [[0, 312, 310, 48], [366, 312, 114, 48], [96, 236, 92, 22], [232, 178, 96, 22], [376, 220, 104, 22]],
    [[0, 312, 140, 48], [190, 312, 120, 48], [366, 312, 114, 48], [40, 214, 84, 22], [176, 236, 78, 22], [306, 198, 74, 22], [180, 128, 88, 22], [410, 140, 70, 22]],
    [[0, 312, 110, 48], [190, 312, 120, 48], [362, 262, 58, 98], [262, 196, 74, 22], [150, 150, 80, 22], [30, 196, 76, 22], [402, 140, 78, 22]]
  ];
  const ground = L0 => L0.map(([x, y, w, h]) => R(x + 1.5, y + 1.5, w - 3, h + (y + h >= 360 ? 12 : 0) - 3, 7, '#A4663A', 3.4) + (h > 30 ? Array.from({ length: Math.floor(w / 40) }, (_, i) => E(x + 24 + i * 40, y + 32 + (i % 2) * 6, 6, 3.6, '#7C4520')).join('') : '') + P(`M${x + 1.5} ${y + 13} V${y + 8} Q${x + 1.5} ${y + 1.5} ${x + 8} ${y + 1.5} H${x + w - 8} Q${x + w - 1.5} ${y + 1.5} ${x + w - 1.5} ${y + 8} V${y + 13} ${Array.from({ length: Math.round(w / 14) }, (_, i, n = Math.round(w / 14)) => { const s = (w - 3) / n; return `q${(-s / 2).toFixed(2)} 7 ${(-s).toFixed(2)} 0`; }).join(' ')}Z`, '#5FD35F', 3)).join('');

  const letter = (n, c) => { const q = BC.LETTERS && BC.LETTERS[n]; if (!q) return ''; return `<g transform="translate(12 12)"><path d="${q.d}" fill="${INK}" stroke="${INK}" stroke-width="18" stroke-linejoin="round" transform="translate(3 6)"/><path d="${q.d}" fill="${c}" stroke="${INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/></g>`; };
  const lw = n => BC.LETTERS && BC.LETTERS[n] ? Math.ceil(BC.LETTERS[n].w + 28) : 200, lh = n => BC.LETTERS && BC.LETTERS[n] ? Math.ceil(BC.LETTERS[n].h + 30) : 60;

  /* ---------- backdrops, 480 × 360 ---------- */
  const leaf = (x, y, s, r, c) => G(P('M0 0 C20 -26 60 -26 84 0 C60 22 20 22 0 0Z', c) + L('M6 0 H72', 3, 'rgba(0,0,0,.16)'), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const BACK = {
    clearing: `<rect width="480" height="360" fill="#8BE0D2"/>${dots('hA', '#fff', .35)}${full('hA')}${P('M0 210 C60 150 120 190 170 160 C230 124 300 180 350 150 C400 124 440 150 480 140 V360 H0Z', '#4FC3A1')}${P('M0 262 C90 238 170 262 250 250 C340 238 410 258 480 244 V360 H0Z', '#8FDC5C')}${P('M0 304 C120 286 240 312 480 290 V360 H0Z', '#6DC746')}${leaf(-26, 40, 1.7, 34, '#2F9E6B')}${leaf(-20, 8, 1.9, 8, '#43B77C')}${leaf(500, 30, 1.8, 152, '#2F9E6B')}${leaf(494, -4, 2, 172, '#43B77C')}`,
    stars: `<rect width="480" height="360" fill="#1D1250"/>${P('M0 230 C120 170 240 300 480 190 V360 H0Z', '#2A1A6B')}${dots('hB', '#8E7BFF', .22, 14, 2)}${full('hB')}${[[40, 50], [120, 24], [210, 70], [320, 34], [430, 60], [70, 150], [180, 190], [290, 130], [400, 170], [450, 250], [60, 280], [150, 320], [260, 290], [360, 320], [230, 230]].map(([x, y], i) => G(P(star5(i % 3 ? 4 : 7, .34, -90, 4), '#fff', 0, 'opacity=".85"'), `translate(${x} ${y})`)).join('')}`,
    temple: `<rect width="480" height="360" fill="#FFE9B8"/>${Array.from({ length: 48 }, (_, i) => ((i % 8) + (i / 8 | 0)) % 2 ? R(i % 8 * 60, (i / 8 | 0) * 60, 60, 60, 0, '#FFDf9C') : '').join('')}${dots('hC', '#E8A93A', .25, 15, 2)}${full('hC')}`,
    moon: `<rect width="480" height="360" fill="#3B2A9C"/>${P('M0 0 H480 V150 C340 210 140 120 0 190Z', '#2A1C78')}${dots('hD', '#A79BFF', .22, 14, 2)}${full('hD')}${C(392, 66, 34, '#59B6FF')}${P('M370 56 C382 46 396 62 408 52 C416 60 424 62 425 68 C410 80 396 70 384 78 C374 74 366 66 370 56Z', '#6FE08A')}${[[60, 60], [150, 30], [250, 90], [300, 26], [90, 130], [200, 150]].map(([x, y]) => G(P(star5(5, .34, -90, 4), '#fff'), `translate(${x} ${y})`)).join('')}${P('M0 292 C100 270 200 300 300 282 C380 270 430 286 480 278 V360 H0Z', '#D8D2F2')}${E(110, 326, 36, 9, '#B7ADDf')}${E(260, 318, 22, 6, '#B7ADDF')}${E(396, 334, 44, 10, '#B7ADDF')}`,
    arcade: `<rect width="480" height="360" fill="#2B1466"/>${P('M0 0 H480 V360 Z', '#351A7C')}${dots('hE', '#FF6FD8', .16, 16, 2.6)}${full('hE')}<path d="M0 344 H480" stroke="#FF5C7A" stroke-width="3" stroke-dasharray="10 10"/>`,
    deep: `<rect width="480" height="360" fill="#101B4D"/>${C(70, 300, 120, '#1B2A6E')}${C(420, 60, 90, '#1B2A6E')}${dots('hF', '#6FCBF0', .18, 15, 2)}${full('hF')}${[[50, 60], [140, 130], [260, 40], [330, 200], [210, 260], [440, 300], [400, 150], [110, 220], [290, 320], [180, 30]].map(([x, y]) => G(P(star5(5, .34, -90, 4), '#fff', 0, 'opacity=".8"'), `translate(${x} ${y})`)).join('')}`,
    canopy: `<rect width="480" height="360" fill="#7FD4FF"/>${dots('hG', '#fff', .35)}${full('hG')}${C(410, 62, 30, '#FFE46B')}${P('M40 90 q14 -26 38 -12 q20 -22 42 2 q26 0 22 24 h-104 q-14 -4 2 -14Z', '#fff', 0, 'opacity=".9"')}${P('M250 60 q12 -20 32 -10 q18 -16 34 4 q20 2 16 18 h-84 q-10 -2 2 -12Z', '#fff', 0, 'opacity=".9"')}${P('M0 250 C70 190 130 240 200 206 C270 176 330 240 400 200 C440 180 460 196 480 190 V360 H0Z', '#8CE0B4')}`,
    paper: `<rect width="480" height="360" fill="#EAF4FF"/>${dots('hH', '#5CA4FF', .22, 16, 2.4)}${full('hH')}`
  };

  /* ---------- costume list ---------- */
  const defs = {}, add = (id, name, w, h, art, o) => defs[id] = Object.assign({ id, name, w, h, art }, o);
  const zed = (id, name, o) => add(id, name, 116, 100, () => G(zuzu(o), 'translate(2 2) scale(.52)'));
  zed('z1', 'walk1', { pose: 'walk1' }); zed('z2', 'walk2', { pose: 'walk2' }); zed('z3', 'jump', { pose: 'jump', mood: 'cheer' });
  add('fly1', 'up', 52, 54, () => firefly(true)); add('fly2', 'down', 52, 54, () => firefly(false));
  add('zip', 'zip', 44, 44, () => cometArt('#FFD035')); add('zap', 'zap', 44, 44, () => cometArt('#4FE3F0')); add('zop', 'zop', 44, 44, () => cometArt('#FF86C8'));
  add('brush', 'brush', 56, 58, () => brush, { cx: 3, cy: 54 });
  add('maze1', 'level1', 480, 360, () => maze(11, '#36B37E', '#B9F5CF')); add('maze2', 'level2', 480, 360, () => maze(733, '#5CA4FF', '#D6E8FF')); add('maze3', 'level3', 480, 360, () => maze(9187, '#FF7A9C', '#FFE0E8'));
  add('mango', 'mango', 44, 48, () => mango);
  add('ball', 'ball', 40, 40, () => ball); add('hoop', 'hoop', 84, 84, () => hoop);
  add('paddle', 'paddle', 104, 26, () => R(2, 2, 100, 20, 10, '#33D6A8', 3.4) + R(12, 6, 56, 4, 2, '#CFFFEF') + P('M4 15 Q52 24 100 15 Q98 22 90 22 L14 22 Q6 22 4 15Z', '#0BA47B'));
  add('pearl', 'pearl', 26, 26, () => C(13, 13, 10.6, '#FFD035', 3.2) + C(9.6, 9.4, 3.2, '#fff'));
  add('brickA', 'pink', 54, 28, () => brick('#FF5C8A', '#C92E60', '#FFD0DE')); add('brickB', 'blue', 54, 28, () => brick('#5CA4FF', '#2F6FD0', '#D6E8FF')); add('brickC', 'yellow', 54, 28, () => brick('#FFD035', '#E09B00', '#FFF4C4'));
  add('ship', 'ship', 64, 48, () => ship, { cx: 30, cy: 24 }); add('laser', 'laser', 30, 10, () => R(1.5, 1.5, 27, 7, 3.5, '#7CFFB2', 2.6) + R(6, 3.6, 14, 2, 1, '#fff'));
  add('rock', 'rock', 82, 78, () => rock); add('boom1', 'boom1', 100, 100, () => G(boom, 'translate(50 50) scale(.6)')); add('boom2', 'boom2', 100, 100, () => G(boom, 'translate(50 50) rotate(14)'));
  LEVELS.forEach((v, i) => add('land' + (i + 1), 'level' + (i + 1), 480, 360, () => ground(v)));
  add('bug1', 'step1', 56, 42, () => beetle(0)); add('bug2', 'step2', 56, 42, () => beetle(1)); add('nest', 'nest', 64, 54, () => nest);
  ['YOU WIN!', 'GAME OVER', 'LEVEL UP!'].forEach((t, i) => defs['t' + i] = { id: 't' + i, name: t.toLowerCase().replace('!', ''), get w() { return lw(t); }, get h() { return lh(t); }, art: () => letter(t, ['#FFD035', '#FF5C8A', '#7CFFB2'][i]) });
  for (const k in BACK) add('bg-' + k, k, 480, 360, () => BACK[k]);

  BC.svgOf = d => `<svg xmlns="http://www.w3.org/2000/svg" width="${d.w * 2}" height="${d.h * 2}" viewBox="0 0 ${d.w} ${d.h}">${d.art()}</svg>`;
  /* for the page: any picture as inline SVG */
  BC.pic = (id, cls = '', label = '') => { const d = defs[id]; return `<svg class="${cls}" viewBox="0 0 ${d.w} ${d.h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${d.art()}</svg>`; };
  const put = (id, x, y, s = 1, r = 0) => { const d = defs[id]; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-d.w / 2} ${-d.h / 2})">${d.art()}</g>`; };
  const zz = (x, y, s, r, o) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-110 -95)">${zuzu(o)}</g>`;
  /* ---------- comic covers, 300 × 360 ---------- */
  const COVER = [
    () => `<g transform="translate(-90 0)">${BACK.clearing}</g>` + put('fly1', 246, 96, 1.5, 12) + zz(140, 232, 1.18, -4, { mood: 'cheer', look: [4, -5] }),
    () => `<g transform="translate(-60 0)">${BACK.stars}</g>` + Array.from({ length: 13 }, (_, i) => `<path d="M${20 + i * 9} ${322 - i * 17} L${278 - i * 11} ${96 + i * 12}" stroke="hsl(${i * 27} 95% 64%)" stroke-width="6" stroke-linecap="round"/>`).join('') + put('zip', 36, 318, 1.7, -14) + put('zap', 268, 92, 1.7, 12) + put('brush', 196, 262, 1.9, 6),
    () => `<g transform="scale(1.5) translate(-20 -60)">${BACK.temple}${maze(11, '#36B37E', '#B9F5CF')}</g>` + put('mango', 236, 92, 1.8, 10) + zz(116, 250, .8, 0, { pose: 'walk1', look: [5, -5] }),
    () => `<g transform="translate(-150 0)">${BACK.moon}</g>` + put('hoop', 232, 150, 1.5) + L('M92 176 Q150 60 214 112', 6, '#fff', 'stroke-dasharray="2 15"') + put('ball', 162, 88, 1.5, 20) + zz(96, 256, .92, -14, { pose: 'jump', mood: 'cheer', look: [5, -6] }),
    () => `<g transform="translate(-90 0)">${BACK.arcade}</g>` + [0, 1, 2].map(r => [0, 1, 2, 3, 4].map(i => (r === 2 && i === 2) || (r === 1 && i === 2) ? '' : put('brick' + 'ABC'[r], 30 + i * 60, 92 + r * 33, 1.08)).join('')).join('') + put('boom2', 150, 168, 1.1) + put('pearl', 150, 168, 1.8) + put('paddle', 152, 318, 1.6),
    () => `<g transform="translate(-90 0)">${BACK.deep}</g>` + put('rock', 66, 118, 1.35, 10) + put('rock', 248, 292, .8, 60) + put('boom1', 238, 116, 1.6) + L('M124 250 L214 142', 7, '#7CFFB2', 'stroke-dasharray="22 14"') + put('ship', 104, 272, 2, -48),
    () => `<g transform="translate(-60 0)">${BACK.canopy}</g><g transform="translate(-170 24) scale(1.12)">${ground(LEVELS[1])}</g>` + put('mango', 240, 116, 1.3) + put('bug1', 246, 344, 1.2) + zz(116, 176, .78, -10, { pose: 'jump', mood: 'cheer', look: [6, -4] })
  ];
  BC.cover = (i, cls = '') => `<svg class="${cls}" viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${COVER[i]()}</svg>`;
  Object.assign(BC, { ART: defs, zuzu, BACK, LEVELS, INK, mazePaths, pose: { put, zz } });
  BC.costume = id => defs[id];
})(typeof window !== 'undefined' ? window : globalThis);
