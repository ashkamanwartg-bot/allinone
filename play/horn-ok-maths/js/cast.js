/* Bijli the elephant drives. Chutney the goat eats things, and gets things wrong. Moods: happy, talk, cheer, think, oops */
(function (root) {
  'use strict';
  const HO = root.HO, P = HO.P, { INK, C } = P, W = w => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`, S = W(5);
  const eyes = (m, x, y, d, r = 9) => m === 'cheer' ? `<path d="M${x - d - r} ${y + 4}q${r}-14 ${r * 2} 0M${x + d - r} ${y + 4}q${r}-14 ${r * 2} 0" fill="none" ${S}/>` : [x - d, x + d].map(a => `<g class="blink"><ellipse cx="${a}" cy="${y}" rx="${r}" ry="${m === 'oops' ? r + 4 : r + 2}" fill="#fff" ${W(4)}/><circle cx="${a + (m === 'think' ? 3 : 1)}" cy="${y + (m === 'think' ? -4 : 1)}" r="${r * .52}" fill="${INK}"/></g>`).join('');

  /* Bijli: blue elephant, pink turban, big ears that flap */
  HO.bijli = (m = 'happy') => P.svg(220, 220, `
    <g class="ear l"><path d="M70 84C30 48 2 74 8 116c4 30 34 42 62 22z" fill="${C.blue}" ${S}/><path d="M60 94C38 76 22 90 26 114c3 14 16 20 30 14z" fill="#ffc2d2"/></g>
    <g class="ear r"><path d="M150 84c40-36 68-10 62 32-4 30-34 42-62 22z" fill="${C.blue}" ${S}/><path d="M160 94c22-18 38-4 34 20-3 14-16 20-30 14z" fill="#ffc2d2"/></g>
    <path d="M62 214c-4-30 14-52 48-52s52 22 48 52z" fill="${C.gold}" ${S}/><path d="M92 166l18 22 18-22" fill="#fff" ${S}/>
    <path d="M110 48c36 0 56 24 56 58 0 36-22 60-56 60s-56-24-56-60c0-34 20-58 56-58z" fill="${C.blue}" ${S}/>
    <path d="M58 74C50 28 78 14 110 14s60 14 52 60C134 54 86 54 58 74z" fill="${C.pink}" ${S}/><path d="M66 46c26-18 66-18 90 4M76 28c24-10 50-8 70 8" fill="none" ${W(4)}/><circle cx="110" cy="52" r="9" fill="${C.gold}" ${W(4)}/><path d="M110 42c-10-12-4-24 0-32 4 8 10 20 0 32z" fill="${C.leaf}" ${W(4)}/>
    ${eyes(m, 110, 92, 27, 10)}<circle cx="68" cy="116" r="8" fill="#ff9db5" opacity=".8"/><circle cx="152" cy="116" r="8" fill="#ff9db5" opacity=".8"/>
    ${m === 'cheer' ? `<path d="M90 128q20 26 40 0z" fill="${INK}" ${S}/><path d="M100 106c0 20 30 12 52-4 16-12 12-34 2-44-8-6-16 2-10 10 6 10 0 22-12 24-12 2-32 0-32 14z" fill="${C.blue}" ${S}/>` : `${m === 'talk' ? `<ellipse class="talk" cx="132" cy="140" rx="10" ry="8" fill="${INK}"/>` : m === 'oops' ? `<ellipse cx="134" cy="142" rx="6" ry="7" fill="${INK}"/>` : `<path d="M122 138q12 12 22-2" fill="none" ${S}/>`}<g class="trunk"><path d="M96 104c-4 22-6 40-2 54 4 16 26 18 34 4 4-8-2-16-10-12-4 2-6 0-6-6 0-12 4-24 8-40z" fill="${C.blue}" ${S}/><path d="M98 126h15M97 140h14" ${W(3)} fill="none"/></g>`}`, 'bijli mood-' + m);

  /* Chutney: white goat, wild fringe, always chewing */
  HO.chutney = (m = 'happy') => P.svg(220, 220, `
    <path d="M62 214c-6-34 14-50 48-50s54 16 48 50z" fill="#fff" ${S}/><path d="M74 176c20 16 52 16 72 0l6 16c-24 18-60 18-84 0z" fill="${C.leaf}" ${S}/><circle cx="110" cy="200" r="9" fill="${C.gold}" ${W(4)}/>
    <path d="M82 52C74 18 44 10 34 34M138 52c8-34 38-42 48-18" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M82 52C74 18 44 10 34 34M138 52c8-34 38-42 48-18" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/>
    <g class="ear l"><path d="M66 82C36 66 10 76 8 88c14 20 40 24 60 16z" fill="#ffc2d2" ${S}/></g><g class="ear r"><path d="M154 82c30-16 56-6 58 6-14 20-40 24-60 16z" fill="#ffc2d2" ${S}/></g>
    <path d="M110 40c32 0 46 18 46 46 0 20-8 30-10 50-2 24-18 34-36 34s-34-10-36-34c-2-20-10-30-10-50 0-28 14-46 46-46z" fill="#fff" ${S}/>
    <path d="M78 54c6 12 14 6 16-4 4 14 16 14 18-2 6 14 18 12 18 0 6 8 14 4 12-4C130 26 92 26 78 54z" fill="#b9783f" ${S}/>
    ${eyes(m, 110, 92, 24, 11)}<ellipse cx="110" cy="134" rx="29" ry="23" fill="#ffc2d2" ${W(4)}/><path d="M101 124v5M119 124v5" ${S} fill="none"/>
    ${{ happy: `<path d="M96 140q14 12 28 0" fill="none" ${S}/>`, talk: `<ellipse class="talk" cx="110" cy="144" rx="11" ry="8" fill="${INK}"/>`, cheer: `<path d="M92 137h36c0 22-36 22-36 0z" fill="${INK}" ${S}/>`, think: `<path d="M102 143h17" fill="none" ${S}/>`, oops: `<ellipse cx="110" cy="145" rx="7" ry="8" fill="${INK}"/>` }[m]}
    <path d="M102 168c0 14 4 20 8 22 4-2 8-8 8-22z" fill="#fff" ${W(4)}/>`, 'chutney mood-' + m);

  /* ---------- the truck, painted the way the child likes ---------- */
  HO.BODY = ['#ff5c85', '#4db2ff', '#22bd82', '#ffb81f', '#b28bff', '#ff9d42'];
  HO.TRIM = ['#ffb81f', '#ffffff', '#22bd82', '#ff5c85', '#4db2ff'];
  HO.PANEL = { x: 40, y: 92, w: 360, h: 190 };   // where stickers can go, in truck units
  const wheel = x => `<g transform="translate(${x} 352)"><g class="wheel"><circle r="42" fill="${INK}"/><circle r="27" fill="#fff" ${S}/>${[0, 60, 120].map(a => `<path d="M0-24V24" ${W(4)} transform="rotate(${a})"/>`).join('')}<circle r="10" fill="${C.gold}" ${S}/></g></g>`;
  HO.truck = (paint = {}, { name = '', crew = true, mood = 'happy', clean = false, load = 0 } = {}) => {
    const b = HO.BODY[paint.body || 0], t = HO.TRIM[paint.trim || 0], q = HO.PANEL, scal = (x, y, n, w, f) => HO.range(0, n - 1).map(i => `<path d="M${x + i * w} ${y}a${w / 2} ${w / 2} 0 0 0 ${w} 0z" fill="${i % 2 ? '#fff' : f}" ${W(3)}/>`).join('');
    let s = load ? HO.range(0, Math.min(10, load) - 1).map(i => P.at(70 + i % 5 * 74, 44 - Math.floor(i / 5) * 46, P.THING.box, 1.650)).join('') : '';
    s += `<rect x="18" y="70" width="404" height="250" rx="14" fill="${b}" ${W(7)}/><rect x="${q.x - 6}" y="${q.y - 2}" width="${q.w + 12}" height="${q.h + 4}" rx="10" fill="#fffdf5" ${W(5)}/>${scal(34, q.y - 2, 12, 31, t)}<path d="M18 300h404" ${W(5)}/>${HO.range(0, 15).map(i => `<path d="M${24 + i * 25} 316l12-13 12 13z" fill="${i % 2 ? '#fff' : t}" ${W(2)}/>`).join('')}`;
    s += (paint.on || []).map(([k, x, y, z]) => P.at(q.x + x * q.w + 24 * (z || 1.5), q.y + y * q.h + 24 * (z || 1.5), P.THING[k] || '', z || 1.5)).join('');
    if (name && !clean) s += `<g class="nplate"><rect x="92" y="${q.y + q.h - 46}" width="256" height="42" rx="10" fill="${t}" ${W(4)}/>${P.txt(220, q.y + q.h - 23, name.slice(0, 12).toUpperCase() + '’S TRUCK', name.length > 8 ? 21 : 25)}</g>`;
    s += `<path d="M430 330V120c0-22 12-34 34-34h66c20 0 34 10 42 30l34 84c16 4 24 14 24 32v98z" fill="${b}" ${W(7)}/><path d="M424 88c10-40 30-34 36-54 12 16 24 16 34-6 10 22 24 22 34 6 6 20 26 14 34 54z" fill="${t}" ${W(5)}/><circle cx="494" cy="62" r="11" fill="${C.pink}" ${W(4)}/><path d="M454 112h68c12 0 20 6 24 16l28 74H454z" fill="#dcf1ff" ${W(6)}/>`;
    if (crew) s += `<clipPath id="cab"><path d="M456 60h70c12 0 22 66 26 76l24 64H456z"/></clipPath><g clip-path="url(#cab)">${P.at(446, 108, P.inner(HO.bijli(mood)), .58)}</g>` + P.at(292, load ? -62 : -52, P.inner(HO.chutney(mood === 'happy' ? 'cheer' : mood)), load ? .01 : .6);
    s += `<path d="M454 230h118" ${W(5)}/><path d="M468 246h34" ${W(8)}/>${P.at(540, 268, P.THING.lotus, 1.500)}<circle cx="618" cy="258" r="15" fill="${C.gold}" ${W(5)}/><rect x="596" y="300" width="48" height="26" rx="8" fill="#fff" ${W(5)}/><path d="M18 322h612" ${W(8)}/>${wheel(110)}${wheel(330)}${wheel(540)}`;
    return P.svg(660, 470, `<g transform="translate(0 76)">${s}</g>`, 'truck');
  };
  HO.ICON = { back: '<path d="M15 5l-7 7 7 7"/>', sound: '<path d="M4 9v6h4l5 4V5L8 9zM16 9c2 2 2 4 0 6M18.500 6.500c4 4 4 7 0 11"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>', focus: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', gear: '<path d="M5 7h14M5 12h14M5 17h14"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="17" r="2"/>', again: '<path d="M5 12a7 7 0 1 0 2-5M7 3v4h4"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', del: '<path d="M9 5h11v14H9l-6-7zM12 9l5 6M17 9l-5 6"/>', close: '<path d="M5 5l14 14M19 5L5 19"/>', horn: '<path d="M4 10v4l11 5V5zM15 9c4 0 4 6 0 6M7 15l1 5h3l-1-4"/>' };
  HO.icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HO.ICON[k]}</svg>`;
  /* a gear stick badge: three notches, the lit one shows the gear */
  HO.gear = g => P.svg(60, 60, `<circle cx="30" cy="30" r="26" fill="${{ 1: C.leaf, 2: C.gold, 3: C.pink }[g]}" ${W(4)}/>${P.txt(30, 32, g, 34)}`, 'gearpic');
})(window);
