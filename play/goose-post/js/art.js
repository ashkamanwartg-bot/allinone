/* The cast, drawn as SVG: Parcel the goose, Wren the pilot, the glider, seven people who are waiting for letters, and small icons. */
(function (root) {
  const GP = root.GP, I = '#2B2A4C', p = (d, f = 'none', w = 3, s = I, x = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`, c = (x, y, r, f, w = 3, s = I) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`, e = (x, y, a, b, f, w = 3, s = I, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}" ${t}/>`;

  /* ---------- Parcel ---------- */
  const goose = (m = 'happy') => {
    const up = m === 'cheer' || m === 'dance', beak = m === 'talk' || up ? `<g class="jaw">${p('M147 58 C160 60 170 62 178 60 C172 72 154 74 145 66Z', '#D9702E')}</g>${p('M145 42 C166 36 188 48 188 55 C172 62 154 62 144 58Z', '#F59B3C')}` : m === 'oops' ? p('M145 46 C164 44 184 52 184 58 C168 60 154 62 144 60Z', '#F59B3C') + p('M150 58 C160 55 170 56 180 59', 'none', 2) : p('M145 42 C166 38 188 48 188 55 C172 64 154 64 144 60Z', '#F59B3C') + p('M148 54 C162 58 174 57 186 55', 'none', 2);
    const eye = up ? p('M118 48 q7 -9 14 0', 'none', 4) : m === 'sleep' ? p('M118 46 q7 6 14 0', 'none', 4) : `<g class="blink">${c(125, 45, 5.5, I, 0)}${c(m === 'think' ? 127.5 : 127, m === 'think' ? 42 : 43, 1.9, '#fff', 0)}</g>`;
    const brow = m === 'oops' ? p('M114 32 q8 -7 16 -3', 'none', 3.4) : m === 'think' ? p('M116 30 q9 -5 18 2', 'none', 3.4) : '';
    return `<svg viewBox="-14 -26 232 252" class="goose m-${m}" aria-hidden="true"><g class="gbody">
      ${e(100, 214, 66, 8, 'rgba(43,42,76,.18)', 0)}${p('M84 196 l-4 16 m-10 4 l10 -4 l12 4 M126 196 l4 16 m-10 4 l10 -4 l12 4', 'none', 7, '#E8803A')}
      ${p('M40 150 C22 142 10 124 6 108 C24 112 40 118 54 126Z', '#EDE6DA')}
      ${p('M52 200 C12 190 18 128 60 112 C82 104 88 88 86 62 C84 30 104 14 126 16 C150 18 160 42 151 62 C145 78 138 92 146 112 C176 126 182 164 162 190 C148 206 78 210 52 200Z', '#FFFDF6', 3.6)}
      ${p('M58 198 C90 206 142 204 160 189 C174 172 176 148 164 130 C166 168 124 192 58 198Z', '#E3E4EC', 0)}
      ${p('M70 126 C96 142 124 142 150 122', 'none', 7, '#8A4B2F')}${p('M70 126 C96 142 124 142 150 122', 'none', 2.4, '#C98A55')}
      ${up ? `<g class="wing">${p('M62 142 C36 122 10 92 6 58 C20 66 26 64 30 58 C36 72 46 74 52 68 C60 92 82 112 92 132Z', '#FFFDF6', 3.4)}</g><g class="wing b">${p('M146 128 C168 112 190 88 194 60 C184 66 176 64 172 58 C166 72 158 74 152 70 C146 92 132 110 124 126Z', '#FFFDF6', 3.4)}</g>` : m === 'think' ? p('M60 148 C74 128 104 122 128 100 C136 92 142 84 140 78 C152 86 150 104 140 118 C122 146 88 166 60 148Z', '#F6F2EA', 3.4) : p('M46 146 C62 128 98 132 118 146 C122 168 98 184 74 180 C80 176 78 172 74 172 C62 174 56 168 62 162 C48 164 42 156 46 146Z', '#F6F2EA', 3.4)}
      <g>${p('M112 152 h46 q5 0 5 5 v28 q0 5 -5 5 h-46 q-5 0 -5 -5 v-28 q0 -5 5 -5Z', '#EE5F3C')}${p('M118 152 l3 -14 l30 -4 l3 18Z', '#FFF9EA', 2.4)}${p('M121 139 l15 7 l14 -11', 'none', 2)}${p('M107 158 q28 22 56 0', '#D44A2A')}${c(135, 170, 4.5, '#FFC53A', 2.4)}</g>
      ${e(138, 60, 8, 4.5, '#FFC2B0', 0)}${beak}${eye}${brow}
      ${p('M88 28 C86 6 104 -8 124 -7 C144 -6 156 8 154 24 C132 14 108 16 88 28Z', '#2C86B8', 3.4)}${p('M86 29 C108 14 140 12 162 27 C168 32 166 36 160 34 C136 24 112 26 90 36 C84 38 82 33 86 29Z', '#1F5F88', 3)}${c(124, 7, 7, '#FFC53A', 2.6)}${p('M120 7 h8 M124 3 v8', 'none', 1.8)}
      ${m === 'oops' ? p('M100 22 q-8 12 0 16 q8 -4 0 -16Z', '#9AD4EE', 2) : ''}${m === 'sleep' ? `<text x="168" y="20" font-size="26" class="dsp" fill="${I}">z</text>` : ''}
    </g></svg>`;
  };

  /* ---------- people ---------- */
  const HAIR = {
    crop: ['M44 84 C30 40 60 14 100 14 C142 12 168 42 156 86 C150 66 140 58 128 52 C112 62 86 64 66 56 C56 62 48 70 44 84Z', ''],
    bun: ['M46 90 C34 46 62 22 100 22 C140 22 166 46 154 90 C148 66 128 54 100 52 C72 54 52 66 46 90Z', '<circle cx="100" cy="12" r="19" fill="HH" stroke="#2B2A4C" stroke-width="3"/>'],
    bald: ['M44 92 C36 80 38 66 46 60 C48 72 48 82 46 94Z M156 92 C164 80 162 66 154 60 C152 72 152 82 154 94Z', ''],
    long: ['M42 150 C24 70 52 16 100 16 C150 16 178 70 158 150 C152 128 152 92 146 74 C128 60 112 50 104 40 C94 58 70 66 54 76 C48 96 50 128 42 150Z', ''],
    curl: ['M40 92 C22 78 30 50 48 46 C48 24 76 12 92 22 C108 8 138 14 144 34 C166 36 176 66 160 92 C156 74 146 64 132 60 C112 66 86 66 68 60 C54 64 46 76 40 92Z', ''],
    wild: ['M46 92 C24 84 34 62 28 46 C44 48 44 30 54 18 C66 28 76 14 92 6 C98 20 116 6 132 12 C130 24 150 22 158 34 C152 44 176 50 172 66 C164 70 170 84 154 94 C150 70 134 60 118 56 C96 64 72 62 60 62 C52 70 48 80 46 92Z', '']
  };
  const face = o => {
    const m = o.m || 'happy', H = HAIR[o.hair || 'crop'], hh = o.hc || '#4A3428', eyes = m === 'cheer' ? p('M72 92 q8 -9 16 0 M112 92 q8 -9 16 0', 'none', 4) : `<g class="blink">${e(80, 92, 5, 6.5, I, 0)}${e(120, 92, 5, 6.5, I, 0)}${c(82, 89.5, 1.9, '#fff', 0)}${c(122, 89.5, 1.9, '#fff', 0)}</g>`, mouth = m === 'talk' || m === 'cheer' ? p('M90 110 q10 16 20 0Z', '#B4473A', 2.6) : m === 'worry' ? p('M91 116 q9 -7 18 0', 'none', 3.2) : p('M90 111 q10 8 20 0', 'none', 3.2);
    return `${p('M28 232 C30 176 62 158 100 158 C138 158 170 176 172 232Z', o.coat || '#E0A832', 3.4)}${o.back || ''}${p('M84 140 h32 v24 q-16 12 -32 0Z', o.skin, 0)}${e(46, 96, 9, 12, o.skin)}${e(154, 96, 9, 12, o.skin)}${p('M48 84 C48 46 72 34 100 34 C128 34 152 46 152 84 C152 122 130 146 100 146 C70 146 48 122 48 84Z', o.skin, 3.4)}${e(66, 108, 9, 5, '#F2937A', 0, I, 'opacity=".55"')}${e(134, 108, 9, 5, '#F2937A', 0, I, 'opacity=".55"')}${eyes}${m === 'worry' ? p('M70 78 q8 -7 16 -2 M130 78 q-8 -7 -16 -2', 'none', 3) : p('M72 77 q8 -5 16 -1 M128 77 q-8 -5 -16 -1', 'none', o.brow || 3, o.bc || I)}${p('M99 98 q4 4 0 6', 'none', 2.4)}${mouth}${o.age ? p('M62 98 q3 5 0 9 M138 98 q-3 5 0 9', 'none', 1.8) : ''}${o.beard || ''}${H[1].replace('HH', hh)}${p(H[0], hh, 3.2)}${o.top || ''}`;
  };
  const wren = m => `<svg viewBox="16 -8 168 240" class="wren" aria-hidden="true">${face({ m, skin: '#F6CFA8', hair: 'wild', hc: '#5A3626', coat: '#F0B53C', back: p('M60 160 q40 22 80 0 l6 18 q-46 24 -92 0Z', '#E0452E') + p('M120 178 l16 44 l-22 4 l-6 -44Z', '#C83A26'), top: `${p('M44 50 C70 34 130 34 156 50 l-2 12 C128 46 72 46 46 62Z', '#7A4B32', 2.6)}${e(80, 44, 18, 13, '#BFE6F2')}${e(120, 44, 18, 13, '#BFE6F2')}${p('M72 40 q6 -6 12 -4 M112 40 q6 -6 12 -4', 'none', 2.4, '#fff')}` })}</svg>`;
  const FOLK = GP.FOLK = {
    moss: { name: 'Granny Moss', job: 'keeper of the seed sheds', o: { skin: '#E8B98F', hair: 'bun', hc: '#D9D8DC', coat: '#6FA05A', age: 1, top: p('M60 94 a16 14 0 1 0 38 0 a16 14 0 1 0 -38 0 M102 94 a16 14 0 1 0 38 0 a16 14 0 1 0 -38 0 M97 92 q3 -3 6 0', 'none', 2.6, '#7A4B32') } },
    toller: { name: 'Mr Toller', job: 'bell ringer of the forest', o: { skin: '#C98E63', hair: 'crop', hc: '#33302E', coat: '#3E6B57', brow: 5, beard: p('M56 104 C58 150 84 164 100 164 C116 164 142 150 144 104 C132 116 118 122 112 122 C106 128 94 128 88 122 C82 122 68 116 56 104Z', '#33302E', 3) + p('M91 124 q9 7 18 0', 'none', 3, '#F2C7A5') } },
    saffi: { name: 'Auntie Saffi', job: 'who runs the last teahouse', o: { skin: '#B97A50', hair: 'long', hc: '#2E2026', coat: '#C8452F', top: p('M46 60 C64 26 136 26 154 60 C126 44 74 44 46 60Z', '#F2B441', 2.8) + c(100, 74, 3.4, '#C8452F', 0) } },
    brack: { name: 'Captain Brack', job: 'diver of the Low Lake', o: { skin: '#F0C09A', hair: 'crop', hc: '#B8532D', coat: '#2B4F80', age: 1, top: p('M50 48 C52 10 148 10 150 48 C122 38 78 38 50 48Z', '#2B4F80', 3) + p('M46 50 C72 36 128 36 154 50 l0 12 C126 48 74 48 46 62Z', '#FFF9EA', 2.6), beard: p('M54 110 C60 140 78 148 100 148 C122 148 140 140 146 110 C130 124 122 122 112 120 C104 116 96 116 88 120 C78 122 70 124 54 110Z', '#B8532D', 3) } },
    inez: { name: 'Inez Quill', job: 'who maps the kite fields', o: { skin: '#8D5A3C', hair: 'curl', hc: '#241B22', coat: '#3FA0B8', top: p('M136 40 l34 -26 l6 8 l-32 26Z', '#FFC53A', 2.6) } },
    crank: { name: 'Bartram Crank', job: 'miller, and very particular', o: { skin: '#F4CDB0', hair: 'bald', hc: '#E8E4DC', coat: '#8A6A4A', age: 1, brow: 5, bc: '#BDB6AA', beard: p('M66 112 C74 104 92 106 100 112 C108 106 126 104 134 112 C128 124 110 122 100 118 C90 122 72 124 66 112Z', '#E8E4DC', 2.8) } },
    nimba: { name: 'Nimba', job: 'weather seller at the Cloud Market', o: { skin: '#D9A074', hair: 'long', hc: '#5B4B9A', coat: '#7A5BB0', top: p('M56 46 C58 10 80 -6 112 -4 C104 6 122 16 146 46 C118 34 84 34 56 46Z', '#33407F', 3) + c(110, -4, 6, '#FFC53A', 2.4) } }
  };
  const folk = (k, m) => `<svg viewBox="16 -14 168 246" class="folk" aria-hidden="true">${face({ ...FOLK[k].o, m })}</svg>`;

  /* ---------- the glider ---------- */
  const glider = (o = {}) => `<svg viewBox="0 0 380 220" class="glider" aria-hidden="true"><g class="gl">
    ${p('M44 118 L18 74 L52 80 L92 116Z', '#EE5F3C')}${p('M30 128 L6 134 L40 142Z', '#F6E7C4')}
    <g transform="translate(96 42) scale(.4)">${goose(o.g || 'happy').replace(/<svg[^>]*>|<\/svg>/g, '')}</g><g transform="translate(170 26) scale(.43)">${wren(o.w || 'happy').replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
    ${p('M36 118 C110 106 250 104 318 112 C338 116 344 130 334 140 C300 172 120 172 62 146 C46 140 36 130 36 118Z', '#B9763F', 3.6)}${p('M44 132 C120 146 260 148 338 128 M62 146 C130 158 250 160 316 150', 'none', 2.4, '#7F4A28')}
    ${p('M206 128 h52 v26 h-52Z', '#FFF9EA', 2.6)}${p('M206 128 l26 16 l26 -16', 'none', 2.4)}${c(232, 143, 5, '#EE5F3C', 2)}
    ${p('M150 112 L128 24 M262 110 L286 22', 'none', 5, '#7F4A28')}
    ${p('M58 28 C130 4 292 0 356 18 C362 24 360 32 352 34 C280 30 140 34 66 46 C54 46 50 34 58 28Z', '#FFF3D6', 3.6)}${p('M66 46 C140 34 280 30 352 34 C356 32 358 28 358 24 C290 18 140 24 58 38Z', '#E8CFA0', 0)}${p('M118 22 l34 -5 l3 18 l-34 5Z', '#8FC0CF', 2.4)}${p('M250 11 l30 0 l0 19 l-30 1Z', '#EE9C7C', 2.4)}${p('M122 26 l4 -1 m5 -1 l4 -1 m5 -1 l4 -1 M254 15 h4 m5 0 h4 m5 0 h4', 'none', 2)}
    <g class="prop">${e(346, 124, 6, 48, '#FFF9EA', 2.4, I, 'opacity=".55"')}${e(346, 124, 4, 46, '#7F4A28', 2.4)}</g>${c(346, 124, 7, '#FFC53A')}
  </g></svg>`;

  /* ---------- small things ---------- */
  const ico = (d, x = '') => `<svg viewBox="0 0 32 32" aria-hidden="true" class="ico"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${x}</svg>`;
  GP.ico = {
    map: ico('M4 8 l8 -3 l8 3 l8 -3 v19 l-8 3 l-8 -3 l-8 3Z M12 5 v19 M20 8 v19'), on: ico('M5 12 v8 h5 l7 6 V6 l-7 6Z M21 12 q3 4 0 8 M25 8 q6 8 0 16'), off: ico('M5 12 v8 h5 l7 6 V6 l-7 6Z M21 12 l7 8 M28 12 l-7 8'), gear: ico('M6 9 h20 M6 16 h20 M6 23 h20', '<circle cx="12" cy="9" r="3.4" fill="#fff" stroke="currentColor" stroke-width="2.6"/><circle cx="21" cy="16" r="3.4" fill="#fff" stroke="currentColor" stroke-width="2.6"/><circle cx="11" cy="23" r="3.4" fill="#fff" stroke="currentColor" stroke-width="2.6"/>'), say: ico('M5 7 h22 v14 h-12 l-6 5 v-5 h-4Z M11 14 h10'), focus: ico('M5 11 V5 h6 M21 5 h6 v6 M27 21 v6 h-6 M11 27 H5 v-6'), x: ico('M8 8 l16 16 M24 8 L8 24'), lock: ico('M8 14 h16 v12 h-16Z M11 14 v-4 q0 -5 5 -5 q5 0 5 5 v4'), go: ico('M6 16 h19 M17 8 l8 8 l-8 8')
  };
  GP.feather = (on = 1) => `<svg viewBox="0 0 40 52" class="feather${on ? ' on' : ''}" aria-hidden="true">${p('M20 50 C20 34 22 22 30 8 C36 22 34 36 22 42 M20 50 C20 38 14 34 10 26 C4 12 16 4 30 4 C32 6 31 8 30 8', on ? '#FFC53A' : '#E9E1CC', 2.6)}${p('M20 48 C20 34 23 22 29 10 M14 22 l8 6 M17 14 l8 5 M23 36 l8 -5', 'none', 2)}</svg>`;
  GP.goose = goose; GP.wren = wren; GP.folk = folk; GP.glider = glider;
})(window);
