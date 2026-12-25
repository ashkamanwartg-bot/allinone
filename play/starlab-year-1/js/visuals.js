/* ==========================================================================
   VISUALS — pure functions returning SVG/HTML strings for question visuals.
   No DOM access, so they also run in Node (validator). Styling for the HTML
   ones lives in css/styles.css (classes prefixed `v-`).
   ========================================================================== */

import { money, digital } from './util.js';

const INK = '#1F2937';

export const PALETTE = {
  red: '#F87171', blue: '#60A5FA', yellow: '#FACC15', green: '#4ADE80', purple: '#C084FC',
  orange: '#FB923C', pink: '#F472B6', white: '#FFFFFF', grey: '#CBD5E1', brown: '#B45309'
};
const colorOf = (c) => PALETTE[c] || c;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const r2 = (v) => Math.round(v * 100) / 100;

function svg(w, h, body, label = '', maxW = w) {
  return `<svg class="v-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:min(100%, ${Math.round(maxW)}px)" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

function pt(deg, r, cx = 100, cy = 100) {
  const a = (deg * Math.PI) / 180;
  return [r2(cx + r * Math.sin(a)), r2(cy - r * Math.cos(a))];
}

function regPoly(n, r, cx = 50, cy = 50, rot = 0) {
  return Array.from({ length: n }, (_, i) => pt(rot + (360 / n) * i, r, cx, cy).join(',')).join(' ');
}

/* ---------- layout helpers ---------- */

/** Put several visuals side by side (wraps on small screens). */
export const row = (...parts) => `<div class="v-row">${parts.join('')}</div>`;

/** Large display text, e.g. an equation: bigText('47 = 40 + ?'). */
export const bigText = (str) => `<div class="v-big">${str}</div>`;

/** Small caption under/beside a visual. */
export const caption = (str) => `<div class="v-caption">${str}</div>`;

/* ---------- counting objects ---------- */

/** n emoji in rows of `perRow`, with a small gap after every 5. Last `crossed` are crossed out. */
export function objects(n, emoji = '🍎', { perRow = 10, crossed = 0 } = {}) {
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const x = i >= n - crossed;
    out += `<span class="v-obj${x ? ' is-crossed' : ''}">${emoji}</span>`;
    const pos = i + 1;
    if (pos < n) {
      if (pos % perRow === 0) out += '<span class="v-break"></span>';
      else if (pos % 5 === 0) out += '<span class="v-gap"></span>';
    }
  }
  return `<div class="v-objects" role="img" aria-label="${n} objects">${out}</div>`;
}

/** Equal or unequal groups, each on a plate. counts = [3,3,3]. Optional labels per group. */
export function groups(counts, emoji = '🍪', { labels = [] } = {}) {
  return `<div class="v-groups">${counts
    .map(
      (c, i) => `<div class="v-group"><div class="v-group-items">${Array.from({ length: c }, () => `<span>${emoji}</span>`).join('')}</div>${labels[i] ? `<div class="v-group-label">${labels[i]}</div>` : ''}</div>`
    )
    .join('')}</div>`;
}

/** Rectangular array: rows x cols of emoji. */
export function array(rows, cols, emoji = '🔵') {
  const cells = Array.from({ length: rows * cols }, () => `<span>${emoji}</span>`).join('');
  return `<div class="v-array" style="grid-template-columns:repeat(${cols}, auto)" role="img" aria-label="${rows} rows of ${cols}">${cells}</div>`;
}

/** A line of things left-to-right with optional labels underneath (position questions). */
export function lineup(items, { labels = [] } = {}) {
  return `<div class="v-lineup">${items
    .map((e, i) => `<div class="v-lineup-item"><span class="v-lineup-emoji">${e}</span>${labels[i] !== undefined ? `<span class="v-lineup-label">${labels[i]}</span>` : ''}</div>`)
    .join('')}</div>`;
}

/** Shelves: rows listed top shelf first. shelf([['🧸','🚗'],['📚','⚽']]) */
export function shelf(rows) {
  return `<div class="v-shelf">${rows.map((r) => `<div class="v-shelf-row">${r.map((e) => `<span>${e}</span>`).join('')}</div>`).join('')}</div>`;
}

/* ---------- ten frames & place value ---------- */

/** Ten frames filled in order with colours per addend. counts: 7 or [8, 5]. */
export function tenFrames(counts, { crossed = 0, frames = 1 } = {}) {
  const arr = Array.isArray(counts) ? counts : [counts];
  const total = arr.reduce((a, b) => a + b, 0);
  const nFrames = Math.max(frames, Math.ceil(total / 10) || 1);
  const colors = ['#F87171', '#60A5FA', '#FACC15'];
  const cell = 40;
  const pad = 6;
  const fw = cell * 5 + pad * 2;
  const fh = cell * 2 + pad * 2;
  const gap = 18;
  const fills = [];
  arr.forEach((c, ci) => {
    for (let k = 0; k < c; k += 1) fills.push(colors[ci % 3]);
  });
  let body = '';
  for (let f = 0; f < nFrames; f += 1) {
    const ox = f * (fw + gap);
    body += `<rect x="${ox + 1.5}" y="1.5" width="${fw - 3}" height="${fh - 3}" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const idx = f * 10 + r * 5 + c;
        const x = ox + pad + c * cell;
        const y = pad + r * cell;
        body += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.5"/>`;
        if (idx < fills.length) {
          const cx = x + cell / 2;
          const cy = y + cell / 2;
          body += `<circle cx="${cx}" cy="${cy}" r="14" fill="${fills[idx]}" stroke="${INK}" stroke-width="2.5"/>`;
          if (idx >= fills.length - crossed) {
            body += `<path d="M${cx - 12} ${cy - 12} L${cx + 12} ${cy + 12} M${cx + 12} ${cy - 12} L${cx - 12} ${cy + 12}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
          }
        }
      }
    }
  }
  const w = nFrames * fw + (nFrames - 1) * gap;
  return svg(w, fh, body, `${total} counters in ten frames`, Math.min(w * 1.2, 640));
}

function rodSvg(x, y, u) {
  let s = `<rect x="${x}" y="${y}" width="${u + 4}" height="${u * 10}" rx="3" fill="#FCD34D" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 1; i < 10; i += 1) s += `<line x1="${x}" y1="${y + i * u}" x2="${x + u + 4}" y2="${y + i * u}" stroke="${INK}" stroke-width="1.2" opacity="0.6"/>`;
  return s;
}

/** Base-ten blocks: tens rods and ones cubes. */
export function blocks(tens, ones) {
  const u = 18;
  let body = '';
  let x = 4;
  for (let t = 0; t < tens; t += 1) {
    body += rodSvg(x, 4, u);
    x += u + 4 + 10;
  }
  if (ones > 0) {
    if (tens > 0) x += 14;
    for (let i = 0; i < ones; i += 1) {
      const col = Math.floor(i / 5);
      const r = i % 5;
      const cx = x + col * (u + 10);
      const cy = 4 + u * 10 - (r + 1) * (u + 6) + 6;
      body += `<rect x="${cx}" y="${cy}" width="${u + 2}" height="${u + 2}" rx="3" fill="#67E8F9" stroke="${INK}" stroke-width="2.5"/>`;
    }
    x += Math.ceil(ones / 5) * (u + 10);
  }
  const w = Math.max(x + 4, 40);
  const h = u * 10 + 8;
  return svg(w, h, body, `${tens} tens and ${ones} ones`, Math.min(w * 1.3, 600));
}

/* ---------- number line ---------- */

/**
 * numberLine({min, max, step, labelEvery, marks:[{at,label,color}], jumps:[{from,to,label,color}], hidden:[values shown as ?]})
 */
export function numberLine({ min = 0, max = 20, step = 1, labelEvery = 1, marks = [], jumps = [], hidden = [] } = {}) {
  const width = 660;
  const pad = 30;
  const base = 120;
  const h = 170;
  const X = (v) => r2(pad + ((v - min) / (max - min)) * (width - 2 * pad));
  let body = `<line x1="${pad - 16}" y1="${base}" x2="${width - pad + 16}" y2="${base}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  body += `<path d="M${pad - 22} ${base} l10 -7 v14 z M${width - pad + 22} ${base} l-10 -7 v14 z" fill="${INK}"/>`;
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i += 1) {
    const v = min + i * step;
    const x = X(v);
    const major = v % labelEvery === 0 || v === min || v === max;
    body += `<line x1="${x}" y1="${base - (major ? 11 : 7)}" x2="${x}" y2="${base + (major ? 11 : 7)}" stroke="${INK}" stroke-width="${major ? 3 : 2}"/>`;
    if (hidden.includes(v)) {
      body += `<rect x="${x - 16}" y="${base + 16}" width="32" height="28" rx="6" fill="#FEF3C7" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${base + 37}" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}">?</text>`;
    } else if (major) {
      body += `<text x="${x}" y="${base + 38}" text-anchor="middle" font-size="${count > 24 ? 15 : 19}" font-weight="800" fill="${INK}" font-family="Nunito, sans-serif">${v}</text>`;
    }
  }
  jumps.forEach((j) => {
    const x1 = X(j.from);
    const x2 = X(j.to);
    const xm = (x1 + x2) / 2;
    const hg = Math.min(78, 24 + Math.abs(x2 - x1) * 0.3);
    const col = j.color || (j.to >= j.from ? '#059669' : '#E11D48');
    body += `<path d="M${x1} ${base - 6} Q${xm} ${base - 6 - hg * 2} ${x2} ${base - 6}" fill="none" stroke="${col}" stroke-width="3.5"/>`;
    const dir = x2 >= x1 ? -1 : 1;
    body += `<path d="M${x2} ${base - 6} l${dir * 9} -9 M${x2} ${base - 6} l${dir * 2} -13" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (j.label) body += `<text x="${xm}" y="${base - hg - 12}" text-anchor="middle" font-size="18" font-weight="900" fill="${col}" font-family="Nunito, sans-serif">${esc(j.label)}</text>`;
  });
  marks.forEach((m) => {
    const x = X(m.at);
    body += `<circle cx="${x}" cy="${base}" r="9" fill="${colorOf(m.color || 'yellow')}" stroke="${INK}" stroke-width="3"/>`;
    if (m.label) body += `<text x="${x}" y="${base - 22}" text-anchor="middle" font-size="24">${esc(m.label)}</text>`;
  });
  return svg(width, h, body, `Number line from ${min} to ${max}`, 700);
}

/* ---------- time ---------- */

export function clock(h, m, { size = 240 } = {}) {
  let body = `<circle cx="100" cy="100" r="94" fill="#FFF7E6" stroke="${INK}" stroke-width="6"/><circle cx="100" cy="100" r="84" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 60; i += 1) {
    const major = i % 5 === 0;
    const [x1, y1] = pt(i * 6, major ? 73 : 78);
    const [x2, y2] = pt(i * 6, 82);
    body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${major ? 3 : 1.2}"/>`;
  }
  for (let n = 1; n <= 12; n += 1) {
    const [x, y] = pt(n * 30, 60);
    body += `<text x="${x}" y="${y + 8}" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}" font-family="Fredoka, Nunito, sans-serif">${n}</text>`;
  }
  const ha = ((h % 12) + m / 60) * 30;
  const ma = m * 6;
  const [hx, hy] = pt(ha, 42);
  const [mx, my] = pt(ma, 70);
  body += `<line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  body += `<line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>`;
  body += `<line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  body += `<line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>`;
  body += `<circle cx="100" cy="100" r="8" fill="#FACC15" stroke="${INK}" stroke-width="3"/>`;
  return svg(200, 200, body, `Clock showing ${digital(h, m)}`, size);
}

/** Digital clock display. */
export const digitalClock = (h, m) => `<div class="v-digital">${digital(h, m)}</div>`;

/** Month calendar. startDay: 0 = Monday … 6 = Sunday. highlight: [dates]; marks: {date: emoji} */
export function calendar({ month = 'May', startDay = 0, days = 31, highlight = [], marks = {} } = {}) {
  const head = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<th>${d}</th>`).join('');
  let cells = '';
  let col = 0;
  let html = '<tr>';
  for (let i = 0; i < startDay; i += 1) {
    html += '<td></td>';
    col += 1;
  }
  for (let d = 1; d <= days; d += 1) {
    const hl = highlight.includes(d);
    html += `<td class="${hl ? 'is-hl' : ''}"><span>${d}</span>${marks[d] ? `<b>${marks[d]}</b>` : ''}</td>`;
    col += 1;
    if (col % 7 === 0 && d < days) html += '</tr><tr>';
  }
  html += '</tr>';
  cells = html;
  return `<table class="v-cal"><caption>${month}</caption><thead><tr>${head}</tr></thead><tbody>${cells}</tbody></table>`;
}

/* ---------- money (Australian coins) ---------- */

const COIN = {
  5: { d: 19.4, gold: false, t: '5c' },
  10: { d: 23.6, gold: false, t: '10c' },
  20: { d: 28.5, gold: false, t: '20c' },
  50: { d: 31.5, gold: false, t: '50c', sides: 12 },
  100: { d: 25, gold: true, t: '$1' },
  200: { d: 20.5, gold: true, t: '$2' }
};
export const COIN_VALUES = [5, 10, 20, 50, 100, 200];

/** One Australian coin, drawn to relative real size (the $2 is smaller than the $1!). */
export function coin(cents, { scale = 3.2 } = {}) {
  const c = COIN[cents];
  if (!c) return '';
  const s = Math.round(c.d * scale);
  const half = s / 2;
  const fill = c.gold ? '#FCD34D' : '#E5E7EB';
  const ring = c.gold ? '#B45309' : '#6B7280';
  let outer;
  let inner;
  if (c.sides) {
    outer = `<polygon points="${regPoly(12, half - 2, half, half, 15)}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
    inner = `<polygon points="${regPoly(12, half - 9, half, half, 15)}" fill="none" stroke="${ring}" stroke-width="2"/>`;
  } else {
    outer = `<circle cx="${half}" cy="${half}" r="${half - 2}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
    inner = `<circle cx="${half}" cy="${half}" r="${half - 8}" fill="none" stroke="${ring}" stroke-width="2"/>`;
  }
  const fs = Math.max(13, Math.round(s * 0.27));
  return `<svg class="v-coin" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" role="img" aria-label="${c.t} coin" xmlns="http://www.w3.org/2000/svg">${outer}${inner}<text x="${half}" y="${half + fs * 0.36}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${INK}" font-family="Nunito, sans-serif">${c.t}</text></svg>`;
}

export const coins = (list, opts) => `<div class="v-coins">${list.map((c) => coin(c, opts)).join('')}</div>`;

/** Price tags: tags([{item:'🍎', cents: 40}, ...]) */
export const tags = (list) => `<div class="v-tags">${list.map((t) => `<div class="v-tag"><span class="v-tag-item">${t.item}</span><span class="v-tag-price">${money(t.cents)}</span></div>`).join('')}</div>`;

/* ---------- 2D shapes & 3D objects ---------- */

export const SHAPES_2D = {
  circle: { sides: 0, corners: 0 },
  oval: { sides: 0, corners: 0 },
  triangle: { sides: 3, corners: 3 },
  square: { sides: 4, corners: 4 },
  rectangle: { sides: 4, corners: 4 },
  rhombus: { sides: 4, corners: 4 },
  pentagon: { sides: 5, corners: 5 },
  hexagon: { sides: 6, corners: 6 },
  octagon: { sides: 8, corners: 8 }
};

function shapeEl(name, st) {
  switch (name) {
    case 'circle': return `<circle cx="50" cy="50" r="42" ${st}/>`;
    case 'oval': return `<ellipse cx="50" cy="50" rx="46" ry="29" ${st}/>`;
    case 'triangle': return `<polygon points="${regPoly(3, 48, 50, 58)}" ${st}/>`;
    case 'square': return `<rect x="13" y="13" width="74" height="74" ${st}/>`;
    case 'rectangle': return `<rect x="5" y="27" width="90" height="46" ${st}/>`;
    case 'rhombus': return `<polygon points="50,5 86,50 50,95 14,50" ${st}/>`;
    case 'pentagon': return `<polygon points="${regPoly(5, 46, 50, 54)}" ${st}/>`;
    case 'hexagon': return `<polygon points="${regPoly(6, 45, 50, 50, 30)}" ${st}/>`;
    case 'octagon': return `<polygon points="${regPoly(8, 45, 50, 50, 22.5)}" ${st}/>`;
    case 'star': return `<polygon points="${Array.from({ length: 10 }, (_, i) => pt(i * 36, i % 2 ? 20 : 46, 50, 53).join(',')).join(' ')}" ${st}/>`;
    case 'heart': return `<path d="M50 88 C10 60 6 30 26 18 C40 10 50 22 50 30 C50 22 60 10 74 18 C94 30 90 60 50 88 Z" ${st}/>`;
    default: return `<circle cx="50" cy="50" r="42" ${st}/>`;
  }
}

/** A 2D shape. shape('hexagon', {fill:'yellow', size:120}) */
export function shape(name, { fill = 'blue', size = 120, label } = {}) {
  const st = `fill="${colorOf(fill)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
  return svg(100, 100, shapeEl(name, st), label ?? name, size);
}

/**
 * 3D objects. Year 1 friendly facts: flat = flat faces, corners = vertices (null = don't ask).
 */
export const SOLIDS = {
  cube: { flat: 6, curved: 0, corners: 8, edges: 12, rolls: false, stacks: true, faceShape: 'square' },
  'rectangular prism': { flat: 6, curved: 0, corners: 8, edges: 12, rolls: false, stacks: true, faceShape: 'rectangle' },
  'square pyramid': { flat: 5, curved: 0, corners: 5, edges: 8, rolls: false, stacks: false, faceShape: 'triangle' },
  'triangular prism': { flat: 5, curved: 0, corners: 6, edges: 9, rolls: false, stacks: true, faceShape: 'triangle' },
  cylinder: { flat: 2, curved: 1, corners: 0, edges: null, rolls: true, stacks: true, faceShape: 'circle' },
  cone: { flat: 1, curved: 1, corners: null, edges: null, rolls: true, stacks: false, faceShape: 'circle' },
  sphere: { flat: 0, curved: 1, corners: 0, edges: 0, rolls: true, stacks: false, faceShape: null }
};

export function solid(name, { size = 140, fill = '#93C5FD' } = {}) {
  const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const light = colorOf(fill);
  const mid = '#7DD3FC';
  const dark = '#38BDF8';
  let b = '';
  switch (name) {
    case 'cube':
      b = `<polygon points="18,46 74,46 74,102 18,102" fill="${light}" ${st}/><polygon points="18,46 44,20 100,20 74,46" fill="#DBEAFE" ${st}/><polygon points="74,46 100,20 100,76 74,102" fill="${dark}" ${st}/>`;
      break;
    case 'rectangular prism':
      b = `<polygon points="6,58 82,58 82,104 6,104" fill="${light}" ${st}/><polygon points="6,58 32,32 108,32 82,58" fill="#DBEAFE" ${st}/><polygon points="82,58 108,32 108,78 82,104" fill="${dark}" ${st}/>`;
      break;
    case 'sphere':
      b = `<circle cx="60" cy="60" r="46" fill="${light}" ${st}/><ellipse cx="60" cy="60" rx="46" ry="13" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="44" cy="40" rx="11" ry="7" fill="#fff" opacity="0.7"/>`;
      break;
    case 'cylinder':
      b = `<path d="M22 26 L22 92 A38 12 0 0 0 98 92 L98 26" fill="${mid}" ${st}/><ellipse cx="60" cy="26" rx="38" ry="12" fill="#DBEAFE" ${st}/><path d="M22 92 A38 12 0 0 1 98 92" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>`;
      break;
    case 'cone':
      b = `<path d="M20 94 L60 10 L100 94 A40 13 0 0 1 20 94 Z" fill="${mid}" ${st}/><path d="M20 94 A40 13 0 0 1 100 94" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>`;
      break;
    case 'square pyramid':
      b = `<line x1="42" y1="76" x2="60" y2="10" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><line x1="42" y1="76" x2="16" y2="94" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><line x1="42" y1="76" x2="104" y2="84" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><polygon points="16,94 78,106 60,10" fill="${light}" ${st}/><polygon points="78,106 104,84 60,10" fill="${dark}" ${st}/>`;
      break;
    case 'triangular prism':
      b = `<line x1="12" y1="102" x2="66" y2="78" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><line x1="66" y1="78" x2="108" y2="78" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><line x1="66" y1="78" x2="87" y2="38" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><polygon points="33,62 87,38 108,78 54,102" fill="${dark}" ${st}/><polygon points="12,102 54,102 33,62" fill="${light}" ${st}/>`;
      break;
    default:
      b = `<rect x="20" y="20" width="80" height="80" fill="${light}" ${st}/>`;
  }
  return svg(120, 120, b, name, size);
}

/* ---------- fractions ---------- */

const UNEQUAL = { 2: [0.3, 0.7], 3: [0.2, 0.3, 0.5], 4: [0.14, 0.2, 0.28, 0.38], 6: [0.1, 0.12, 0.15, 0.18, 0.2, 0.25], 8: [0.06, 0.08, 0.1, 0.12, 0.13, 0.14, 0.17, 0.2] };

/** Path data for each part of a shape in a 100x100 box. shape: 'rect' | 'square' | 'circle' | 'triangle'. */
export function fractionParts(shapeName, parts, equal = true) {
  const weights = equal ? Array(parts).fill(1 / parts) : UNEQUAL[parts] || Array(parts).fill(1 / parts);
  const out = [];
  if (shapeName === 'circle') {
    if (parts === 1) return ['M50 8 A42 42 0 1 1 49.99 8 Z'];
    let ang = 0;
    weights.forEach((w) => {
      const a2 = ang + w * 360;
      const [x1, y1] = pt(ang, 42, 50, 50);
      const [x2, y2] = pt(a2, 42, 50, 50);
      out.push(`M50 50 L${x1} ${y1} A42 42 0 ${a2 - ang > 180 ? 1 : 0} 1 ${x2} ${y2} Z`);
      ang = a2;
    });
    return out;
  }
  if (shapeName === 'square' && parts === 4 && equal) {
    return ['M12 12 H50 V50 H12 Z', 'M50 12 H88 V50 H50 Z', 'M12 50 H50 V88 H12 Z', 'M50 50 H88 V88 H50 Z'];
  }
  if (shapeName === 'triangle') {
    // split from the top point into slices along the base
    let x = 8;
    weights.forEach((w) => {
      const x2 = x + w * 84;
      out.push(`M50 12 L${r2(x)} 88 L${r2(x2)} 88 Z`);
      x = x2;
    });
    return out;
  }
  const box = shapeName === 'square' ? [12, 12, 88, 88] : [6, 24, 94, 76];
  let x = box[0];
  weights.forEach((w) => {
    const x2 = x + w * (box[2] - box[0]);
    out.push(`M${r2(x)} ${box[1]} H${r2(x2)} V${box[3]} H${r2(x)} Z`);
    x = x2;
  });
  return out;
}

/** Static fraction picture. fraction({shape:'circle', parts:4, shaded:[0]}) */
export function fraction({ shape: shp = 'rect', parts = 2, shaded = [], equal = true, size = 170, color = '#C084FC' } = {}) {
  const body = fractionParts(shp, parts, equal)
    .map((d, i) => `<path d="${d}" fill="${shaded.includes(i) ? color : '#FFFFFF'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`)
    .join('');
  return svg(100, 100, body, `${shp} in ${parts} parts, ${shaded.length} shaded`, size);
}

/* ---------- data ---------- */

/** Picture graph. rows: [{label, value}], key: each icon = key (1 or 2; with key 2, odd values show a half icon). */
export function pictureGraph({ rows, icon = '🍎', key = 1, title = '' }) {
  const body = rows
    .map((r) => {
      const full = Math.floor(r.value / key);
      const half = r.value % key !== 0;
      const icons = Array.from({ length: full }, () => `<span class="v-pg-icon">${icon}</span>`).join('') + (half ? `<span class="v-pg-icon is-half">${icon}</span>` : '');
      return `<tr><th>${r.label}</th><td>${icons}</td></tr>`;
    })
    .join('');
  return `<table class="v-pg">${title ? `<caption>${title}</caption>` : ''}<tbody>${body}</tbody><tfoot><tr><td colspan="2">Key: ${icon} = ${key}${key > 1 ? ` (half ${icon} = ${key / 2})` : ''}</td></tr></tfoot></table>`;
}

/** Tally marks in bundles of 5. */
export function tally(n) {
  const groupsN = Math.floor(n / 5);
  const rem = n % 5;
  let x = 8;
  let body = '';
  for (let g = 0; g < groupsN; g += 1) {
    for (let i = 0; i < 4; i += 1) body += `<line x1="${x + i * 12}" y1="10" x2="${x + i * 12}" y2="70" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    body += `<line x1="${x - 6}" y1="62" x2="${x + 42}" y2="18" stroke="#E11D48" stroke-width="4" stroke-linecap="round"/>`;
    x += 66;
  }
  for (let i = 0; i < rem; i += 1) body += `<line x1="${x + i * 12}" y1="10" x2="${x + i * 12}" y2="70" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  x += rem * 12;
  const w = Math.max(x + 8, 30);
  return svg(w, 80, body, `${n} tally marks`, Math.min(w * 1.2, 520));
}

/** Simple table: table(['Fruit','Votes'], [['🍎', 4], ['🍌', 6]]) */
export const table = (head, rowsArr) => `<table class="v-table"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rowsArr.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* ---------- measurement ---------- */

/** Pan balance. tilt: -1 left side down, 0 level, 1 right side down. left/right are short emoji/text strings. */
export function balance({ left = '', right = '', tilt = 0 } = {}) {
  const a = (tilt * 9 * Math.PI) / 180;
  const cx = 210;
  const cy = 70;
  const L = 150;
  const lx = r2(cx - L * Math.cos(a));
  const ly = r2(cy - L * Math.sin(a));
  const rx = r2(cx + L * Math.cos(a));
  const ry = r2(cy + L * Math.sin(a));
  const pan = (x, y, txt) => `<line x1="${x}" y1="${y}" x2="${x - 50}" y2="${y + 62}" stroke="${INK}" stroke-width="2.5"/><line x1="${x}" y1="${y}" x2="${x + 50}" y2="${y + 62}" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 62} ${y + 62} Q${x} ${y + 84} ${x + 62} ${y + 62} Z" fill="#FDE68A" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y + 54}" text-anchor="middle" font-size="30">${esc(txt)}</text>`;
  const body = `<polygon points="${cx - 40},228 ${cx + 40},228 ${cx + 14},200 ${cx - 14},200" fill="#F59E0B" stroke="${INK}" stroke-width="3.5"/><rect x="${cx - 7}" y="${cy}" width="14" height="132" fill="#94A3B8" stroke="${INK}" stroke-width="3"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>${pan(lx, ly, left)}${pan(rx, ry, right)}<circle cx="${cx}" cy="${cy}" r="9" fill="#FACC15" stroke="${INK}" stroke-width="3"/>`;
  return svg(420, 236, body, `Balance: ${left} and ${right}`, 460);
}

/** Horizontal bars to compare lengths. items: [{label, length, color}]. showUnits draws unit emoji under each bar. */
export function bars(items, { unit = '📎', showUnits = false } = {}) {
  return `<div class="v-bars">${items
    .map(
      (it) => `<div class="v-bar-row"><span class="v-bar-label">${it.label}</span><div class="v-bar-track"><div class="v-bar" style="--n:${it.length};background:${colorOf(it.color || 'blue')}"></div>${showUnits ? `<div class="v-bar-units">${Array.from({ length: it.length }, () => `<span>${unit}</span>`).join('')}</div>` : ''}</div></div>`
    )
    .join('')}</div>`;
}

/** Centimetre ruler with an object lying on it from `start` to `start + length`. */
export function ruler({ length = 7, start = 0, max = 15, color = 'yellow', item = 'pencil' } = {}) {
  const cm = 40;
  const x0 = 22;
  const X = (v) => x0 + v * cm;
  let body = `<rect x="${x0 - 12}" y="74" width="${max * cm + 24}" height="58" rx="6" fill="#FEF9C3" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i <= max * 2; i += 1) {
    const v = i / 2;
    const major = i % 2 === 0;
    body += `<line x1="${X(v)}" y1="74" x2="${X(v)}" y2="${74 + (major ? 22 : 12)}" stroke="${INK}" stroke-width="${major ? 2.5 : 1.5}"/>`;
    if (major) body += `<text x="${X(v)}" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}" font-family="Nunito, sans-serif">${v}</text>`;
  }
  const xa = X(start);
  const xb = X(start + length);
  if (item === 'pencil') {
    body += `<rect x="${xa}" y="34" width="${xb - xa - 22}" height="28" fill="${colorOf(color)}" stroke="${INK}" stroke-width="3"/><polygon points="${xb - 22},34 ${xb},48 ${xb - 22},62" fill="#FDE7C2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${xb - 3}" cy="48" r="3" fill="${INK}"/>`;
  } else {
    body += `<rect x="${xa}" y="36" width="${xb - xa}" height="24" rx="12" fill="${colorOf(color)}" stroke="${INK}" stroke-width="3"/>`;
  }
  body += `<line x1="${xa}" y1="30" x2="${xa}" y2="74" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="${xb}" y1="30" x2="${xb}" y2="74" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  const w = max * cm + 44;
  return svg(w, 140, body, `${item} on a ruler`, 680);
}

/* ---------- chance ---------- */

const LETTER = { red: 'R', blue: 'B', yellow: 'Y', green: 'G', purple: 'P', orange: 'O', pink: 'K' };

/** Jar of marbles. counts: {red:3, blue:5}. Each marble shows a letter for colour-blind friendliness. */
export function jar(counts) {
  const list = [];
  Object.entries(counts).forEach(([c, n]) => {
    for (let i = 0; i < n; i += 1) list.push(c);
  });
  let body = `<path d="M40 30 L40 50 Q20 60 20 90 L20 210 Q20 228 40 228 L180 228 Q200 228 200 210 L200 90 Q200 60 180 50 L180 30 Z" fill="#F0F9FF" stroke="${INK}" stroke-width="4"/><rect x="34" y="14" width="152" height="20" rx="6" fill="#CBD5E1" stroke="${INK}" stroke-width="3.5"/>`;
  list.forEach((c, i) => {
    const col = i % 5;
    const r = Math.floor(i / 5);
    const x = 46 + col * 32;
    const y = 206 - r * 32;
    body += `<circle cx="${x}" cy="${y}" r="14" fill="${colorOf(c)}" stroke="${INK}" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="900" fill="${INK}" font-family="Nunito, sans-serif">${LETTER[c] || ''}</text>`;
  });
  const label = Object.entries(counts).map(([c, n]) => `${n} ${c}`).join(', ');
  return svg(220, 236, body, `Jar with ${label}`, 240);
}

/** Spinner with equal sections. sections: ['red','red','blue','yellow'] */
export function spinner(sections) {
  const n = sections.length;
  let body = '';
  sections.forEach((c, i) => {
    const a1 = (360 / n) * i;
    const a2 = (360 / n) * (i + 1);
    const [x1, y1] = pt(a1, 84, 100, 110);
    const [x2, y2] = pt(a2, 84, 100, 110);
    body += `<path d="M100 110 L${x1} ${y1} A84 84 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${colorOf(c)}" stroke="${INK}" stroke-width="3"/>`;
    const [tx, ty] = pt((a1 + a2) / 2, 54, 100, 110);
    body += `<text x="${tx}" y="${ty + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="${INK}" font-family="Nunito, sans-serif">${LETTER[c] || ''}</text>`;
  });
  body += `<polygon points="100,62 92,110 108,110" fill="${INK}"/><circle cx="100" cy="110" r="9" fill="#FACC15" stroke="${INK}" stroke-width="3"/>`;
  return svg(200, 200, body, `Spinner with ${sections.join(', ')}`, 230);
}

/** A die face 1..6. */
export function dice(n, { size = 80 } = {}) {
  const P = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
  const body = `<rect x="5" y="5" width="90" height="90" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/>${(P[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${INK}"/>`).join('')}`;
  return svg(100, 100, body, `Dice showing ${n}`, size);
}

/* ---------- position ---------- */

const COLS = 'ABCDEFGH';

/** Static grid map. Columns lettered A.. left→right, rows numbered 1.. bottom→top. cells: {'B3':'🏠'} */
export function grid({ cols = 5, rows = 5, cells = {}, highlight = [] } = {}) {
  let html = `<div class="v-grid" style="grid-template-columns: 2em repeat(${cols}, var(--cell))">`;
  for (let r = rows; r >= 1; r -= 1) {
    html += `<span class="v-grid-lab">${r}</span>`;
    for (let c = 0; c < cols; c += 1) {
      const id = `${COLS[c]}${r}`;
      html += `<span class="v-grid-cell${highlight.includes(id) ? ' is-hl' : ''}">${cells[id] || ''}</span>`;
    }
  }
  html += '<span></span>';
  for (let c = 0; c < cols; c += 1) html += `<span class="v-grid-lab">${COLS[c]}</span>`;
  return `${html}</div>`;
}

/** Arrow pointing N, NE, E, SE, S, SW, W or NW. */
export function arrow(dir = 'N', { size = 90 } = {}) {
  const ROT = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };
  const body = `<g transform="rotate(${ROT[dir] ?? 0} 50 50)"><polygon points="50,8 80,44 61,44 61,92 39,92 39,44 20,44" fill="#FACC15" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
  return svg(100, 100, body, `Arrow pointing ${dir}`, size);
}

/* ---------- patterns ---------- */

/** Pattern strip. tokens: 'circle-red', 'square-blue', 'triangle-yellow', 'star-green', 'heart-pink', any emoji, or null for '?'. */
export function pattern(tokens) {
  return `<div class="v-pattern">${tokens
    .map((t) => {
      if (t === null) return '<span class="v-pattern-q">?</span>';
      const m = /^(circle|square|triangle|star|heart|rectangle|hexagon|rhombus|oval|pentagon)-(\w+)$/.exec(t);
      if (m) return `<span class="v-pattern-item">${shape(m[1], { fill: m[2], size: 64, label: `${m[2]} ${m[1]}` })}</span>`;
      if (/^\d+$/.test(String(t))) return `<span class="v-pattern-item v-pattern-num">${t}</span>`;
      return `<span class="v-pattern-item v-pattern-emoji">${t}</span>`;
    })
    .join('')}</div>`;
}

/** Render a pattern token on its own (for answer options). */
export const token = (t) => pattern([t]);
