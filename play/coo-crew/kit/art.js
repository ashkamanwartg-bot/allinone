/* Coo Crew pictures: Coo the pigeon, Glitch the beetle, icons and little word pictures. All original, all SVG. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = K.INK;
  let uid = 0;

  /* ---------- Coo ---------- */
  const HATS = {
    goggles: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M44 52C48 22 74 8 100 8s52 14 56 44c-18-10-36-14-56-14s-38 4-56 14Z" fill="#B5653A"/><path d="M42 50c18-10 37-14 58-14s40 4 58 14" fill="none" stroke="#6E3A20" stroke-width="7"/><circle cx="78" cy="30" r="15" fill="#FFD23F"/><circle cx="122" cy="30" r="15" fill="#FFD23F"/><circle cx="78" cy="30" r="8" fill="#9BE3F2"/><circle cx="122" cy="30" r="8" fill="#9BE3F2"/><path d="M93 30h14" stroke-width="6"/></g>`,
    detective: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M32 52c10-10 40-14 68-14s58 4 68 14c-8 8-24 8-68 8s-60 0-68-8Z" fill="#8A5A33"/><path d="M52 44C54 16 78 4 100 4s46 12 48 40c-28-7-68-7-96 0Z" fill="#C98B4E"/><path d="M100 4v35M74 12c-6 9-8 18-8 28M126 12c6 9 8 18 8 28" stroke-width="3.5" fill="none"/><path d="M52 44c28-7 68-7 96 0" fill="none" stroke="#E8455A" stroke-width="8"/></g>`,
    band: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M62 44 58-4h84l-4 48c-22-5-54-5-76 0Z" fill="#E63E6D"/><path d="M58-4c26 7 58 7 84 0v11c-26 7-58 7-84 0Z" fill="#FFD23F"/><path d="M54 46c26-9 66-9 92 0-4 9-20 10-46 10s-42-1-46-10Z" fill="${INK}"/><circle cx="100" cy="27" r="9" fill="#FFD23F"/><path d="M100-4c-9-10-6-21 0-28 6 7 9 18 0 28Z" fill="#fff"/></g>`,
    post: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M46 44C38 16 70 4 100 4s62 12 54 40c-30-8-78-8-108 0Z" fill="#2E5BD0"/><path d="M46 44c30-9 78-9 108 0v10c-30-8-78-8-108 0Z" fill="#FFC629"/><path d="M44 54c30-9 82-9 112 0-8 9-28 9-56 9s-48 0-56-9Z" fill="${INK}"/><rect x="86" y="15" width="28" height="19" rx="3" fill="#fff"/><path d="m86 17 14 10 14-10" fill="none" stroke-width="4"/></g>`,
    chef: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M62 30C40 32 34 4 58 0c2-20 28-24 42-13 14-11 40-7 42 13 24 4 18 32-4 30l-2 18c-20-5-52-5-72 0Z" fill="#fff"/><path d="M62 30c24-7 52-7 76 0M84 6v14M116 6v14" fill="none" stroke-width="4"/></g>`
  };
  /* mood: idle, talk, happy, cheer, think, oops, dance */
  K.coo = function (o = {}) {
    const id = 'n' + (++uid), mood = o.mood || 'idle';
    return `<svg class="coo ${o.cls || ''}" data-mood="${mood}" viewBox="0 -36 200 240" ${o.at || ''} aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#27A987"/><stop offset=".5" stop-color="#7E63E0"/><stop offset="1" stop-color="#D65BB0"/></linearGradient>
      <radialGradient id="${id}b" cx=".36" cy=".26" r=".8"><stop offset="0" stop-color="#B9C9EE"/><stop offset=".55" stop-color="#8BA0D2"/><stop offset="1" stop-color="#6478B4"/></radialGradient></defs>
      <g class="c-body">
        <g stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M78 184v14M66 200h24M122 184v14M110 200h24" stroke="${INK}" stroke-width="12"/><path d="M78 184v14M66 200h24M122 184v14M110 200h24" stroke="#FF8A6B" stroke-width="5"/></g>
        <g class="c-wing l"><path d="M42 104C16 108 4 138 14 166c14 0 34-14 40-36Z" fill="#6478B4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M20 150c10-2 20-10 25-20" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
        <path d="M100 26c44 0 58 32 62 64 6 12 14 30 14 48 0 34-32 52-76 52s-76-18-76-52c0-18 8-36 14-48 4-32 18-64 62-64Z" fill="url(#${id}b)" stroke="${INK}" stroke-width="6"/>
        <path d="M38 91c10 15 20 1 31 13 9-11 20 2 31 0 11 2 22-11 31 0 11-12 21 2 31-13l6 17c-10 16-22 5-32 17-12-11-24 3-36 1-12 2-24-12-36-1-10-12-22-1-32-17Z" fill="url(#${id})" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="100" cy="159" rx="44" ry="25" fill="#E8EEFB"/><path d="M80 153q6 6 12 0M106 153q6 6 12 0M93 167q6 6 12 0" fill="none" stroke="#A9B8DE" stroke-width="4" stroke-linecap="round"/>
        <path d="M56 60c4-14 14-24 28-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>
        <g class="c-open"><circle cx="77" cy="70" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="123" cy="70" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/><g class="c-pupil"><circle cx="80" cy="72" r="9.5" fill="${INK}"/><circle cx="120" cy="72" r="9.5" fill="${INK}"/><circle cx="83" cy="68" r="3.5" fill="#fff"/><circle cx="123" cy="68" r="3.5" fill="#fff"/></g></g>
        <g class="c-shut" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"><path d="M62 74q15-19 30 0M108 74q15-19 30 0"/></g>
        <g class="c-brow" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"><path d="M60 50q10-10 24-8M140 50q-10-10-24-8"/></g>
        <ellipse cx="56" cy="90" rx="9" ry="6" fill="#FF8FA8" opacity=".8"/><ellipse cx="144" cy="90" rx="9" ry="6" fill="#FF8FA8" opacity=".8"/>
        <path class="c-jaw" d="M88 91q12 15 24 0Z" fill="#D9572B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M100 76c11 0 17 8 19 16-12 5-26 5-38 0 2-8 8-16 19-16Z" fill="#FF9A3D" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M92 80q8-7 16 0" fill="none" stroke="#FFE0BC" stroke-width="5" stroke-linecap="round"/>
        <g class="c-wing r"><path d="M158 104c26 4 38 34 28 62-14 0-34-14-40-36Z" fill="#6478B4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M180 150c-10-2-20-10-25-20" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
        ${o.bag ? `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M52 104 140 150" stroke="#B5432E" stroke-width="7"/><rect x="118" y="140" width="46" height="34" rx="6" fill="#E8563B"/><path d="m118 146 23 14 23-14" fill="none"/></g>` : ''}
        ${HATS[o.hat] || ''}
      </g></svg>`;
  };

  /* ---------- Glitch, the beetle who swaps cards ---------- */
  K.glitch = (o = {}) => `<svg class="glitch ${o.cls || ''}" viewBox="0 0 120 120" ${o.at || ''} aria-hidden="true"><g class="g-body" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M24 60 8 50M22 78H4M28 94 12 106M96 60l16-10M98 78h18M92 94l16 12" fill="none" stroke-width="7"/><path d="M46 30C40 14 30 10 22 12M74 30c6-16 16-20 24-18" fill="none"/><circle cx="20" cy="12" r="5" fill="#FFD23F"/><circle cx="100" cy="12" r="5" fill="#FFD23F"/>
    <path d="M60 44c30 0 42 18 42 38 0 22-18 32-42 32s-42-10-42-32c0-20 12-38 42-38Z" fill="#8BD450"/><path d="M60 46v66" /><circle cx="40" cy="74" r="8" fill="#3E9B3A"/><circle cx="80" cy="74" r="8" fill="#3E9B3A"/><circle cx="42" cy="97" r="6" fill="#3E9B3A"/><circle cx="78" cy="97" r="6" fill="#3E9B3A"/>
    <path d="M60 18c20 0 30 10 30 24 0 12-14 18-30 18s-30-6-30-18c0-14 10-24 30-24Z" fill="#6B4FD8"/><circle cx="48" cy="38" r="9" fill="#fff"/><circle cx="72" cy="38" r="9" fill="#fff"/><circle cx="50" cy="40" r="3.5" fill="${INK}"/><circle cx="70" cy="40" r="3.5" fill="${INK}"/><path d="M50 53q10 6 20-1" fill="none" stroke-width="4"/></g></svg>`;

  /* ---------- icons for buttons and cards ---------- */
  const line = d => `<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  K.icon = {
    map: line('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14M15 6v14"/>'), focus: line('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), menu: line('<path d="M4 7h16M4 12h16M4 17h16"/>'), home: line('<path d="m3 11 9-8 9 8M6 9v11h12V9"/>'),
    sound: line('<path d="M4 9.500v5h3.500l4.5 4v-13l-4.5 4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>'), mute: line('<path d="M4 9.500v5h3.500l4.5 4v-13l-4.5 4Z"/><path d="m16 9.5 5 5M21 9.500l-5 5"/>'),
    hear: line('<path d="M4 9.500v5h3.500l4.5 4v-13l-4.5 4Z"/><path d="M16 9a4.2 4.2 0 0 1 0 6"/>'), bulb: line('<path d="M9 18h6M10 21h4M8.5 15C6.5 13.5 5.5 11.7 5.5 9.500a6.5 6.5 0 0 1 13 0c0 2.2-1 4-3 5.500Z"/>'), again: line('<path d="M4 5v5h5M4.5 10a8 8 0 1 1-.5 4"/>'),
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M7 4.500v15l12.5-7.500Z" fill="currentColor" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>', next: line('<path d="M4 12h15M13 6l6 6-6 6"/>'), back: line('<path d="M20 12H5M11 6l-6 6 6 6"/>'), close: line('<path d="m6 6 12 12M18 6 6 18"/>'), undo: line('<path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10"/>'),
    slow: line('<path d="M4 16c0-5 3.5-8 8-8s7 3 7 8ZM19 12.500c2 0 3 .7 3 2S21 16 19 16M7 16v3M16 16v3M9 12h6"/>'), star: '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="m12 2.5 2.9 6.2 6.6.8-4.9 4.6 1.3 6.700L12 17.500l-5.9 3.3 1.3-6.700L2.5 9.500l6.6-.8Z" fill="currentColor"/></svg>',
    plus: line('<path d="M12 5v14M5 12h14"/>'), minus: line('<path d="M5 12h14"/>'), left: line('<path d="m15 5-7 7 7 7"/>'), right: line('<path d="m9 5 7 7-7 7"/>'), trash: line('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'), make: line('<path d="m4 20 1-5L16 4l4 4L9 19ZM14 6l4 4"/>'), tick: line('<path d="m4 13 5 5L20 6"/>'), step: '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M5 5v14l9-7Z" fill="currentColor" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 5v14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M12 2.500a9.4 9.4 0 0 0-8.1 14.200L2.6 21.400l4.8-1.300A9.4 9.4 0 1 0 12 2.500Zm5.3 13.200c-.2.7-1.3 1.3-1.9 1.3-.5.1-1.1.2-3.5-.8-3-1.2-4.8-4.2-5-4.4-.100-.2-1.2-1.5-1.2-2.9 0-1.4.7-2.1 1-2.4.300-.3.6-.3.8-.3h.5c.200 0 .4 0 .6.500l.9 2c.100.2.1.4 0 .5l-.8 1c-.2.2-.2.4-.1.6.7 1.2 1.9 2.3 3.5 3 .3.1.4.1.6-.1l.9-1.100c.2-.2.4-.200.6-.100l1.9.9c.3.1.4.2.5.4 0 .1 0 .7-.3 1.300Z" fill="currentColor"/></svg>'
  };
  /* arrow cards. Every arrow is the same drawing, turned */
  const ARROW = 'M24 6 42 25H31V42H17V25H6Z', SPIN = { U: 0, R: 90, D: 180, L: 270 };
  K.arrow = function (c, at = '') {
    if (SPIN[c] !== undefined) return `<svg viewBox="0 0 48 48" class="arw" ${at} aria-hidden="true"><path transform="rotate(${SPIN[c]} 24 24)" d="${ARROW}" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
    if (c === 'F') return `<svg viewBox="0 0 48 48" class="arw" ${at} aria-hidden="true"><path d="M7 34C9 14 33 10 38 25" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="m27 25 12 13 7-17Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M7 34C9 14 33 10 38 25" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
    return `<svg viewBox="0 0 48 48" class="arw" ${at} aria-hidden="true"><g ${c === 'TL' ? 'transform="matrix(-1 0 0 1 48 0)"' : ''}><path d="M12 38V26c0-7 4-11 11-11h7" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 4v22l15-11Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 38V26c0-7 4-11 11-11h8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
  };
  K.cardName = { U: 'up', D: 'down', L: 'left', R: 'right', F: 'hop', TL: 'turn left', TR: 'turn right' };
  K.cardHue = { U: '#F2584B', D: '#2F7DE1', L: '#8A5BE0', R: '#0F9D74', F: '#F2584B', TL: '#8A5BE0', TR: '#0F9D74' };

  /* dice faces */
  const PIPS = { 1: [[24, 24]], 2: [[14, 14], [34, 34]], 3: [[13, 13], [24, 24], [35, 35]], 4: [[14, 14], [34, 14], [14, 34], [34, 34]], 5: [[13, 13], [35, 13], [24, 24], [13, 35], [35, 35]], 6: [[14, 12], [34, 12], [14, 24], [34, 24], [14, 36], [34, 36]] };
  K.die = (n, fill = '#fff', dot = INK) => `<svg viewBox="0 0 48 48" class="die" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="10" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>${PIPS[n].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.6" fill="${dot}"/>`).join('')}</svg>`;

  /* ---------- word pictures, 64 by 64 ---------- */
  const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`;
  const P = {
    CAT: `<path d="M12 28 14 8l12 9h12l12-9 2 20c2 18-8 28-20 28S10 46 12 28Z" fill="#FF9F43"/>${eye(24, 32)}${eye(40, 32)}<path d="M29 39h6l-3 3ZM32 42v3M8 36l10 2M56 36l-10 2" fill="none"/>`,
    DOG: `<path d="M18 16c8-6 20-6 28 0 6 8 6 24 2 32-6 8-26 8-32 0-4-8-4-24 2-32Z" fill="#E8B877"/><path d="M18 16C8 14 6 26 8 38c6 0 9-6 10-12ZM46 16c10-2 12 10 10 22-6 0-9-6-10-12Z" fill="#8A5A33"/>${eye(25, 30)}${eye(39, 30)}<ellipse cx="32" cy="38" rx="5" ry="3.5" fill="${INK}"/><path d="M32 42v3q-5 4-8 0M32 45q5 4 8 0" fill="none"/>`,
    SUN: `<path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6" fill="none" stroke-width="5"/><circle cx="32" cy="32" r="15" fill="#FFD23F"/>${eye(27, 30)}${eye(37, 30)}<path d="M26 36q6 6 12 0" fill="none"/>`,
    BUS: `<path d="M6 16c0-4 3-6 6-6h40c4 0 6 3 6 6v30H6Z" fill="#F2584B"/><path d="M12 18h12v12H12ZM28 18h12v12H28ZM44 18h9v12h-9Z" fill="#BDEBFA"/><path d="M6 37h52" /><circle cx="19" cy="48" r="6.5" fill="#fff"/><circle cx="45" cy="48" r="6.5" fill="#fff"/>`,
    HAT: `<path d="M18 42 20 12h24l2 30Z" fill="#6B4FD8"/><path d="M19 32h26l1 9H18Z" fill="#FFD23F"/><path d="M6 42h52c0 8-8 10-26 10S6 50 6 42Z" fill="#6B4FD8"/>`,
    BEE: `<ellipse cx="24" cy="18" rx="9" ry="12" fill="#DDF5FF" transform="rotate(-20 24 18)"/><ellipse cx="40" cy="18" rx="9" ry="12" fill="#DDF5FF" transform="rotate(20 40 18)"/><ellipse cx="32" cy="38" rx="23" ry="16" fill="#FFD23F"/><path d="M28 23v30M38 23v30" stroke-width="6"/>${eye(17, 35)}<path d="M13 42q4 4 7 1" fill="none"/>`,
    EGG: `<path d="M32 6c13 0 20 20 20 32 0 11-9 19-20 19s-20-8-20-19C12 26 19 6 32 6Z" fill="#FFF3DC"/><circle cx="26" cy="28" r="3" fill="#F2A65A" stroke="none"/><circle cx="39" cy="36" r="4" fill="#F2A65A" stroke="none"/><circle cx="27" cy="45" r="3" fill="#F2A65A" stroke="none"/>`,
    CUP: `<path d="M44 24h6c8 0 8 16-2 18h-5" fill="none" stroke-width="5"/><path d="M10 18h36l-3 32c-1 5-27 5-29 0Z" fill="#2BB6C9"/><path d="M20 4c-4 5 4 5 0 10M33 4c-4 5 4 5 0 10" fill="none"/>`,
    KEY: `<path d="M20 20a14 14 0 1 0 0 24c4-2 6-5 7-8h11v7h7v-7h5v9h7V28H27c-1-3-3-6-7-8Z" fill="#FFC629"/><circle cx="14" cy="32" r="5" fill="#fff"/>`,
    PEN: `<path d="m8 56 4-16L42 8c4-4 16 7 12 12L24 52Z" fill="#2F7DE1"/><path d="m8 56 4-16 12 12Z" fill="#FFE3B8"/><path d="m36 14 13 12" fill="none"/>`,
    BOX: `<path d="M8 22 32 12l24 10v26L32 58 8 48Z" fill="#E0A45C"/><path d="m8 22 24 10 24-10M32 32v26" fill="none"/><path d="m20 17 24 10v8" fill="none" stroke="#F2584B" stroke-width="5"/>`,
    BAG: `<path d="M22 22c0-16 20-16 20 0" fill="none" stroke-width="5"/><path d="M12 22h40l5 34H7Z" fill="#E63E6D"/><circle cx="32" cy="39" r="7" fill="#FFD23F"/>`,
    JAM: `<path d="M16 18h32c5 4 5 10 5 18v14c0 6-42 6-42 0V36c0-8 0-14 5-18Z" fill="#E63E6D"/><path d="M14 8h36v10H14Z" fill="#fff"/><path d="M17 30h30v16H17Z" fill="#FFF3DC"/><circle cx="32" cy="38" r="5" fill="#E63E6D"/>`,
    MAP: `<path d="m6 14 17-6 18 6 17-6v42l-17 6-18-6-17 6Z" fill="#BFE8A8"/><path d="M23 8v42M41 14v42" fill="none"/><path d="M12 40q12-18 22-6t16-12" fill="none" stroke="#F2584B" stroke-dasharray="4 6"/>`,
    BED: `<path d="M6 12v42M6 46h52v8" fill="none" stroke-width="5"/><path d="M8 30h50v16H8Z" fill="#6FA8FF"/><path d="M10 22h16c4 0 5 8 0 8H10Z" fill="#fff"/>`,
    NET: `<path d="M14 6v52" stroke-width="6"/><path d="M14 10h36c8 10 4 26-6 34-10-2-24-8-30-18Z" fill="#EAF6FF"/><path d="M26 10l14 32M38 10l8 30M16 20h37M20 32h32" fill="none" stroke-width="2"/>`,
    FAN: `<path d="M32 40v14M20 57h24" fill="none" stroke-width="6"/><circle cx="32" cy="24" r="19" fill="#DDF5FF"/><path d="M32 24c-3-14 11-14 8-5ZM32 24c13 4 8 16 0 10ZM32 24c-9 10-19 1-9-4Z" fill="#2BB6C9"/><circle cx="32" cy="24" r="3" fill="#FFD23F"/>`,
    ANT: `<path d="M20 40l-6 12M32 40v14M44 40l6 12M46 24l4-12M52 26l8-9" fill="none"/><circle cx="14" cy="34" r="10" fill="#B5432E"/><circle cx="31" cy="34" r="8" fill="#B5432E"/><circle cx="48" cy="32" r="10" fill="#B5432E"/>${eye(51, 30)}`,
    PIG: `<path d="M14 20 10 8l14 5h16l14-5-4 12c8 10 4 34-18 34S6 30 14 20Z" fill="#FF9DB5"/>${eye(22, 28)}${eye(42, 28)}<ellipse cx="32" cy="39" rx="10" ry="7" fill="#FF6F92"/>${eye(28, 39, 2)}${eye(36, 39, 2)}`,
    HEN: `<path d="M24 12c-3-6 3-9 5-4 2-5 8-3 6 3" fill="#F2584B"/><path d="M22 18c0-8 16-10 17 1 1 9 5 11 17 9 2 16-8 26-23 26S10 44 14 32c2-5 8-7 8-14Z" fill="#fff"/><path d="m22 18-9 4 8 4Z" fill="#FFA62B"/>${eye(29, 19)}<path d="M30 36c2 8 12 8 14 0" fill="none"/>`,
    FISH: `<path d="M44 32 60 18v28Z" fill="#FFA62B"/><path d="M4 33C12 14 38 12 48 32 38 52 12 52 4 33Z" fill="#FFA62B"/><path d="M27 18c5 9 5 21 0 30" fill="none"/>${eye(16, 29, 3.2)}`,
    STAR: `<path d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2Z" fill="#FFD23F"/>`,
    MOON: `<path d="M42 6C18 8 8 38 28 52c10 7 22 5 28-3-18 2-32-22-14-43Z" fill="#FFE58A"/><circle cx="28" cy="32" r="3" fill="#F2C14E" stroke="none"/>`,
    CAKE: `<path d="M32 4v10" stroke="#2BB6C9" stroke-width="5"/><path d="M8 30c0-6 4-9 10-9h28c6 0 10 3 10 9v24H8Z" fill="#FF8FB1"/><path d="M8 31c6 8 10 0 16 4s10 4 16 0 10 4 16-4v-4c0-4-4-6-10-6H18c-6 0-10 2-10 6Z" fill="#fff"/><path d="M8 46h48" fill="none"/>`,
    BOAT: `<path d="M30 6v34" stroke-width="5"/><path d="M34 8c14 6 18 18 18 28H34Z" fill="#F2584B"/><path d="M26 14v22H12Z" fill="#fff"/><path d="M5 42h54c-3 10-9 15-15 15H20C13 57 8 52 5 42Z" fill="#B5653A"/>`,
    TREE: `<path d="M27 36h10v22H27Z" fill="#8A5A33"/><path d="M32 4c12 0 17 8 15 14 9 3 9 20-5 20H22c-14 0-14-17-5-20C15 12 20 4 32 4Z" fill="#35B36B"/><circle cx="24" cy="26" r="3" fill="#F2584B"/><circle cx="39" cy="20" r="3" fill="#F2584B"/>`,
    FROG: `<path d="M10 30c0-8 6-10 22-10s22 2 22 10c6 14-4 26-22 26S4 44 10 30Z" fill="#6CC644"/><circle cx="20" cy="17" r="9" fill="#6CC644"/><circle cx="44" cy="17" r="9" fill="#6CC644"/>${eye(20, 17, 3.5)}${eye(44, 17, 3.5)}<path d="M18 38q14 11 28 0" fill="none"/>`,
    DRUM: `<path d="M8 22v26c0 10 48 10 48 0V22" fill="#F2584B"/><ellipse cx="32" cy="22" rx="24" ry="9" fill="#FFF3DC"/><path d="m8 30 10 24 8-20 6 23 8-23 8 20 8-24" fill="none" stroke="#FFD23F"/><path d="M50 4 34 19M12 4l14 15" fill="none" stroke-width="4"/>`,
    RING: `<circle cx="32" cy="41" r="17" fill="none" stroke-width="11"/><circle cx="32" cy="41" r="17" fill="none" stroke="#FFC629" stroke-width="5"/><path d="m22 8h20l6 7-16 14L16 15Z" fill="#7FE0F2"/><path d="M16 15h32" fill="none"/>`,
    BELL: `<path d="M32 6c14 0 16 12 17 24 1 8 7 10 7 16H8c0-6 6-8 7-16C16 18 18 6 32 6Z" fill="#FFC629"/><path d="M25 48c0 10 14 10 14 0Z" fill="#B5653A"/>`,
    KITE: `<path d="M34 4 54 24 30 44 12 20Z" fill="#E63E6D"/><path d="M34 4 30 44M12 20l42 4" fill="none"/><path d="M30 44c-4 6 6 8 0 14" fill="none"/><path d="m24 50 6 3-6 4ZM38 51l-7 2 6 4Z" fill="#FFD23F"/>`,
    LEAF: `<path d="M10 54C2 24 28 6 56 8c2 30-14 50-40 44" fill="#6CC644"/><path d="M8 58C18 40 30 28 44 20M24 36l-2-12M32 29l12 4" fill="none"/>`,
    BALL: `<circle cx="32" cy="32" r="25" fill="#fff"/><path d="M32 7c-12 14-12 36 0 50 12-14 12-36 0-50Z" fill="#F2584B"/><path d="M8 27c10 6 38 6 48 0" fill="none"/>`,
    DOOR: `<path d="M12 58V14C12 2 52 2 52 14v44Z" fill="#2BB6C9"/><path d="M20 16h24v14H20ZM20 38h24v12H20Z" fill="#8BE0EA"/><circle cx="46" cy="35" r="3" fill="#FFD23F"/><path d="M6 58h52" fill="none"/>`,
    BOOK: `<path d="M32 16C24 8 12 8 5 11v40c8-3 20-3 27 4 7-7 19-7 27-4V11c-7-3-19-3-27 5Z" fill="#fff"/><path d="M32 16v39M12 21q8-2 13 2M12 31q8-2 13 2M52 21q-8-2-13 2M52 31q-8-2-13 2" fill="none"/>`,
    DUCK: `<path d="M18 30c-8-12 2-24 13-22 11 1 13 13 8 21 6 2 12 0 18-5 4 20-8 32-25 32S4 46 12 34Z" fill="#FFD23F"/><path d="m17 20-13 2 11 7Z" fill="#FF8A3D"/>${eye(26, 17)}<path d="M28 40c4 8 14 7 17 0" fill="none"/>`,
    MILK: `<path d="M18 22 24 10h16l6 12v36H18Z" fill="#fff"/><path d="M18 34h28v14H18Z" fill="#6FA8FF"/><path d="M24 4h16v6H24ZM18 22h28" fill="#F2584B"/>`,
    LAMP: `<path d="M32 38v14M20 56h24" fill="none" stroke-width="6"/><path d="M20 8h24l10 30H10Z" fill="#FFD23F"/><path d="M46 38v8" fill="none"/>`,
    SHIP: `<path d="M22 8h8v14h-8ZM36 8h8v14h-8Z" fill="#F2584B"/><path d="M14 22h38v14H14Z" fill="#fff"/><path d="M4 36h56c-2 12-8 20-14 20H18C10 56 6 48 4 36Z" fill="#2F7DE1"/>${eye(23, 29)}${eye(33, 29)}${eye(43, 29)}`,
    ROOF: `<path d="M12 30h40v28H12Z" fill="#FFF3DC"/><path d="M4 32 32 6l28 26Z" fill="#F2584B"/><path d="M26 58V42h12v16" fill="#8A5A33"/>`,
    NOON: `<circle cx="32" cy="32" r="26" fill="#fff"/><path d="M32 32V12M32 32V18" fill="none" stroke-width="5"/><path d="M32 6v3M58 32h-3M32 58v-3M6 32h3" fill="none"/><circle cx="32" cy="32" r="3" fill="#F2584B"/>`,
    TRAIN: `<path d="M8 14h24v30H8Z" fill="#F2584B"/><path d="M13 19h13v11H13Z" fill="#BDEBFA"/><path d="M32 26h24v18H32Z" fill="#2F7DE1"/><path d="M44 12h8l-2 14h-4Z" fill="#FFD23F"/><circle cx="18" cy="49" r="7" fill="#fff"/><circle cx="37" cy="50" r="6" fill="#fff"/><circle cx="51" cy="50" r="6" fill="#fff"/>`,
    HOUSE: `<path d="M10 30h44v28H10Z" fill="#FFD9A0"/><path d="M4 32 32 6l28 26Z" fill="#6B4FD8"/><path d="M16 38h12v10H16Z" fill="#BDEBFA"/><path d="M36 58V38h12v20" fill="#F2584B"/>`,
    APPLE: `<path d="M32 18C20 8 6 18 10 36c3 14 14 24 22 18 8 6 19-4 22-18C58 18 44 8 32 18Z" fill="#F2584B"/><path d="M32 18c0-6 2-10 6-13" fill="none"/><path d="M38 10c6-6 14-4 16-2-4 6-10 7-16 2Z" fill="#6CC644"/>`,
    CLOUD: `<path d="M18 48C2 48 2 28 16 28c0-16 24-20 28-6 16-4 22 26 4 26Z" fill="#fff"/>${eye(26, 36)}${eye(38, 36)}<path d="M29 41q3 3 6 0" fill="none"/>`,
    ROBOT: `<path d="M32 14V6" /><circle cx="32" cy="5" r="3" fill="#F2584B"/><rect x="12" y="14" width="40" height="28" rx="6" fill="#9FB2C8"/><circle cx="24" cy="27" r="6" fill="#FFD23F"/><circle cx="40" cy="27" r="6" fill="#FFD23F"/><path d="M24 36h16" /><path d="M20 42h24v14H20Z" fill="#2BB6C9"/><path d="M20 46l-9 6M44 46l9 6" fill="none"/>`,
    CROWN: `<path d="M8 50 4 18l16 12L32 8l12 22 16-12-4 32Z" fill="#FFC629"/><path d="M8 50h48v7H8Z" fill="#F2584B"/><circle cx="32" cy="40" r="4" fill="#2BB6C9"/>`,
    GHOST: `<path d="M12 58V28C12 0 52 0 52 28v30l-8-7-6 7-6-7-6 7-6-7Z" fill="#fff"/>${eye(25, 28, 4)}${eye(39, 28, 4)}<ellipse cx="32" cy="39" rx="4" ry="5" fill="${INK}"/>`,
    PANDA: `<circle cx="14" cy="14" r="9" fill="${INK}"/><circle cx="50" cy="14" r="9" fill="${INK}"/><circle cx="32" cy="34" r="25" fill="#fff"/><ellipse cx="21" cy="31" rx="7" ry="9" fill="${INK}" transform="rotate(25 21 31)"/><ellipse cx="43" cy="31" rx="7" ry="9" fill="${INK}" transform="rotate(-25 43 31)"/><circle cx="22" cy="30" r="2.5" fill="#fff" stroke="none"/><circle cx="42" cy="30" r="2.5" fill="#fff" stroke="none"/><path d="M28 42h8l-4 4ZM32 46v3" />`,
    MOUSE: `<circle cx="14" cy="18" r="12" fill="#B9B4C9"/><circle cx="50" cy="18" r="12" fill="#B9B4C9"/><circle cx="14" cy="18" r="5" fill="#FF9DB5" stroke="none"/><circle cx="50" cy="18" r="5" fill="#FF9DB5" stroke="none"/><path d="M12 36c0-14 40-14 40 0 0 12-14 22-20 22S12 48 12 36Z" fill="#D5D1E0"/>${eye(24, 36)}${eye(40, 36)}<circle cx="32" cy="50" r="4" fill="#FF6F92"/><path d="M4 44l12 2M60 44l-12 2" fill="none" stroke-width="2.4"/>`,
    CHAIR: `<path d="M16 6h30v30H16Z" fill="#F2584B"/><path d="M12 34h38v9H12Z" fill="#FFC629"/><path d="M16 43v15M46 43v15M24 12v18M38 12v18" fill="none" stroke-width="5"/>`,
    SPOON: `<path d="M34 30 14 54" stroke-width="12"/><path d="M34 30 14 54" stroke="#D5DCEC" stroke-width="5"/><ellipse cx="42" cy="20" rx="12" ry="16" fill="#D5DCEC" transform="rotate(38 42 20)"/><path d="M38 16q4-6 10-6" fill="none" stroke="#fff"/>`,
    PIZZA: `<path d="M6 16C22 4 42 4 58 16L32 60Z" fill="#FFD23F"/><path d="M6 16C22 4 42 4 58 16l-4 7C40 13 24 13 10 23Z" fill="#D98A44"/><circle cx="26" cy="27" r="5" fill="#F2584B"/><circle cx="40" cy="29" r="5" fill="#F2584B"/><circle cx="32" cy="43" r="4.5" fill="#F2584B"/>`,
    PLANE: `<path d="M8 34c2-7 12-8 20-8h18c8 0 14 4 14 9s-6 8-14 8H16c-5 0-9-4-8-9Z" fill="#fff"/><path d="M8 32 4 14h9l9 13Z" fill="#F2584B"/><path d="M28 36h15L24 56h-8Z" fill="#2F7DE1"/><path d="M30 26 24 12h8l12 14Z" fill="#2F7DE1"/>${eye(50, 33)}${eye(41, 33)}`,
    SNAIL: `<path d="M6 54h46c6 0 8-10 6-20M58 34l-3-10M54 36l-7-10" fill="none"/><path d="M6 54c4-8 10-8 16-8h24c4 0 5-8 8-14 8 0 8 22-4 22Z" fill="#FFD9A0"/><circle cx="26" cy="33" r="18" fill="#E63E6D"/><path d="M26 33c0-5 8-3 7 3-2 8-16 6-15-4 2-11 20-10 21 2" fill="none"/>`
  };
  K.words = Object.keys(P);
  K.pic = (w, at = '') => `<svg viewBox="-3 -3 70 70" class="pic" ${at} aria-hidden="true"><g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${P[w] || ''}</g></svg>`;
  K.envelope = (fill = '#fff', seal = '#F2584B') => `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><rect x="6" y="14" width="52" height="36" rx="5" fill="${fill}"/><path d="m7 17 25 19 25-19" fill="none"/><circle cx="32" cy="36" r="6" fill="${seal}"/></g>`;

  /* ---------- party bits ---------- */
  K.confetti = function (big) {
    if (K.fast || K.calm) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const g = c.getContext('2d'), cols = ['#F2584B', '#FFC629', '#2BB6C9', '#6B4FD8', '#6CC644', '#fff'];
    const bits = Array.from({ length: big ? 170 : 70 }, (_, i) => ({ x: c.width * (big ? Math.random() : .5), y: big ? -20 - Math.random() * 160 : c.height * .55, vx: (Math.random() - .5) * (big ? 5 : 19), vy: big ? 2 + Math.random() * 4 : -9 - Math.random() * 11, s: 7 + Math.random() * 10, r: Math.random() * 6, w: (Math.random() - .5) * .3, c: cols[i % 6], feather: i % 5 === 0 }));
    let n = 0; const max = big ? 190 : 95;
    (function tick() {
      g.clearRect(0, 0, c.width, c.height);
      for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += big ? .04 : .5; b.vx *= .985; b.r += b.w; g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.globalAlpha = Math.min(1, (max - n) / 25); g.fillStyle = b.feather ? '#8BA0D2' : b.c; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); if (b.feather) g.ellipse(0, 0, b.s * 1.4, b.s * .5, 0, 0, 7); else g.rect(-b.s / 2, -b.s / 3, b.s, b.s * .66); g.fill(); g.stroke(); g.restore(); }
      if (++n < max) requestAnimationFrame(tick); else c.remove();
    })();
  };
  K.burst = function (word) {
    if (K.fast) return;
    let d = ''; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 78 : 104 + (i * 37 % 22); d += (i ? 'L' : 'M') + (150 + Math.cos(a) * r * 1.35).toFixed(1) + ' ' + (125 + Math.sin(a) * r).toFixed(1); }
    const b = K.el(`<div class="burst" aria-hidden="true"><svg viewBox="-20 -10 340 270"><path d="${d}Z" fill="${INK}" transform="translate(8 9)"/><path d="${d}Z" fill="#FFD23F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg><b>${word}</b></div>`);
    document.body.append(b); setTimeout(() => b.remove(), 1150);
  };
})(window);
