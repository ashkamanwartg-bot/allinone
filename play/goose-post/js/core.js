/* Goose Post: shared base. Chapters, lessons, repeatable random numbers, question makers, text and drawing helpers, saved progress.
   Works in the browser and in Node (the answer checks load it there). */
(function (root) {
  const GP = root.GP = { fast: false, L: {}, order: [] };

  /* ---------- colours: ink and paper, then four paints ---------- */
  const K = GP.K = { ink: '#2B2A4C', paper: '#FFF9EA', coral: '#EE5F3C', sun: '#FFC53A', leaf: '#4C9A52', sky: '#2C86B8', soft: '#E9E1CC', grey: '#6D6A85', plum: '#8C5BA8', rose: '#FFD9CC', mint: '#D5EBC9', ice: '#CFE6F2', gold: '#FFE9AE' };

  GP.CH = [
    { n: 1, name: 'Seedling Hills', topic: 'Exponents, roots and logs', img: 'v1', col: '#4C9A52', who: 'moss' },
    { n: 2, name: 'Bell Forest', topic: 'Primes, factors and multiples', img: 'v2', col: '#2F7D5B', who: 'toller' },
    { n: 3, name: 'Teahouse Road', topic: 'Ratios and proportions', img: 'v3', col: '#D9702E', who: 'saffi' },
    { n: 4, name: 'Low Lake', topic: 'Negative numbers', img: 'v4', col: '#5F62AE', who: 'brack' },
    { n: 5, name: 'Kite Fields', topic: 'Graphs, moves and slope', img: 'v5', col: '#2C86B8', who: 'inez' },
    { n: 6, name: 'Old Mill', topic: 'Order of operations', img: 'v6', col: '#4F7F8C', who: 'crank' },
    { n: 7, name: 'Cloud Market', topic: 'Statistics and probability', img: 'v7', col: '#4A5CA0', who: 'nimba' }
  ].map(c => ({ ...c, ids: [] }));
  GP.add = (id, o) => { const c = GP.CH[+id.split('.')[0] - 1]; o.id = id; o.ch = c; o.n = c.ids.push(id); GP.L[id] = o; GP.order.push(id); };

  /* ---------- random numbers you can repeat ---------- */
  GP.rng = seed => {
    let a = seed >>> 0;
    const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.i = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.of = list => list[Math.floor(r() * list.length)];
    r.mix = list => { const x = list.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    r.nz = (lo, hi) => { let v; do v = r.i(lo, hi); while (!v); return v; };
    return r;
  };

  /* ---------- numbers ---------- */
  const n = GP.n = v => typeof v === 'number' ? (Math.abs(v) < 1e-13 ? '0' : (+v.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 15 }).replace('-', '−')) : String(v);
  GP.neg = v => v < 0 ? `(${n(v)})` : n(v);                                 // −3 in brackets after a sign
  GP.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  GP.lcm = (a, b) => a * b / GP.gcd(a, b);
  GP.primes = v => { const o = []; for (let p = 2; p * p <= v; p++) while (v % p === 0) { o.push(p); v /= p; } if (v > 1) o.push(v); return o; };
  GP.fact = v => v < 2 ? 1 : v * GP.fact(v - 1);
  GP.sum = l => l.reduce((a, b) => a + b, 0);
  GP.range = (k, f = i => i) => Array.from({ length: k }, (_, i) => f(i));
  GP.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  GP.pf = v => { const m = {}; GP.primes(v).forEach(p => { m[p] = (m[p] || 0) + 1; }); return Object.entries(m).map(([p, e]) => e > 1 ? `${p}^{${e}}` : p).join(' × '); };
  GP.fr = (a, b) => { const g = GP.gcd(a, b) || 1, s = a * b < 0 ? '−' : ''; a = Math.abs(a / g); b = Math.abs(b / g); return b === 1 ? s + n(a) : `${s}{${n(a)}/${n(b)}}`; };
  /* c × 10^e written out in full, moving the point through the digits so nothing is rounded */
  GP.sci = (c, e) => { const s = String(c), [i, d = ''] = s.split('.'); let g = i + d, p = i.length + e; if (p <= 0) { g = '0'.repeat(1 - p) + g; p = 1; } while (g.length < p) g += '0'; const w = g.slice(0, p).replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ','), f = g.slice(p).replace(/0+$/, ''); return f ? w + '.' + f : w; };

  /* ---------- text markup: {3/4} fraction, ^{n} raised, _{n} lowered, √{50} root, *word* strong, [] a box to fill ---------- */
  GP.esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  GP.fmt = t => GP.esc(t).replace(/(\d) : (?=[\d\[])/g, '$1\u00a0:\u00a0').replace(/√\{([^{}]+)\}/g, '<span class="rt"><i>√</i><span>$1</span></span>').replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/\*([^*]+)\*/g, '<strong>$1</strong>').replace(/\|[−\d.]+\||\([^()\s<>]{1,5}, [^()\s<>]{1,5}\)/g, '<span class="nb">$&</span>').replace(/\n/g, '<br>');
  GP.plain = t => String(t).replace(/√\{([^{}]+)\}/g, '√$1').replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '$1/$2').replace(/\^\{([^{}]+)\}/g, '^$1').replace(/_\{([^{}]+)\}/g, '_$1').replace(/\*/g, '');

  /* ---------- question makers ----------
     B: fill boxes in a template, "[] : []"      N: one number      P: pick one      M: choose every true one
     O: tap in order      D: put points on a graph      C: tap the operation that goes next      F: build from primes
     o.big the maths on the card   o.fig a picture   o.s worked steps   o.h first hint   o.w what a known slip means */
  const list = v => Array.isArray(v) ? v : [v];
  const Q = GP.Q = {
    B: (p, tpl, a, o = {}) => ({ t: 'box', p, tpl, a: list(a), ...o }),
    N: (p, a, o = {}) => ({ t: 'box', p, tpl: (o.pre || '') + '[]' + (o.u || ''), a: [a], ...o }),
    P: (r, p, right, wrong, o = {}) => {
      const seen = new Set([String(right)]), opts = [{ t: String(right), ok: true }];
      wrong.forEach(x => { const [t, why] = Array.isArray(x) ? x : [x]; if (opts.length < 4 && !seen.has(String(t))) { seen.add(String(t)); opts.push({ t: String(t), why }); } });
      const m = o.keep ? o.keep.map(t => opts.find(x => x.t === t)).filter(Boolean) : r.mix(opts); return { t: 'pick', p, o: m, a: m.findIndex(x => x.ok), ...o };
    },
    M: (r, p, items, o = {}) => { const m = r.mix(items); return { t: 'many', p, o: m.map(x => ({ t: String(x[0]), ok: !!x[1], why: x[2] })), ...o }; },
    O: (r, p, right, o = {}) => { let m; do m = r.mix(right.map((t, i) => ({ t: String(t), i }))); while (right.length > 1 && m.every((x, i) => x.i === i)); return { t: 'order', p, o: m, a: right.map(String), ...o }; },
    D: (p, pts, o = {}) => ({ t: 'dots', p, a: pts, g: 6, ...o }),
    C: (p, x, o = {}) => ({ t: 'chain', p, x, a: GP.solveChain(x).value, ...o }),
    F: (p, v, o = {}) => ({ t: 'prime', p, v, a: GP.primes(v), ...o })
  };
  GP.LEVEL = ['Easy', 'Medium', 'Hard'];
  GP.ROUND = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
  GP.make = (id, lv, i, set) => { const q = GP.L[id].bank[lv][i](GP.rng(set * 7919 + lv * 101 + i * 17 + id.split('.').reduce((a, b) => a * 31 + +b, 7) * 3)); if (q.t === 'chain' && !q.s) q.s = GP.solveChain(q.x).lines; return Object.assign(q, { id, lv, i, set }); };
  GP.fill = (tpl, a) => { let k = 0; return tpl.replace(/\[\]/g, () => n(list(a)[k++])); };
  GP.answer = q => q.t === 'box' ? (q.say || GP.fill(q.tpl, q.a)) : q.t === 'pick' ? q.o[q.a].t : q.t === 'many' ? (q.o.filter(x => x.ok).map(x => x.t).join(',  ') || 'None of them') : q.t === 'order' ? q.a.join('  →  ') : q.t === 'dots' ? q.a.map(p => `(${n(p[0])}, ${n(p[1])})`).join('  ') : q.t === 'chain' ? n(q.a) : q.a.join(' × ');
  GP.read = s => { s = String(s).replace(/[,\s]/g, '').replace(/−/g, '-'); if (/^-?\d+\/\d+$/.test(s)) { const [a, b] = s.split('/'); return +b ? a / b : NaN; } return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN; };
  GP.same = (x, a) => Number.isInteger(x) && Number.isInteger(a) ? x === a : Math.abs(x - a) <= 1e-9 * Math.abs(a) || (a === 0 && x === 0);

  /* ---------- a sum worked one operation at a time. x is a list: numbers, '+', '−', '×', '÷', '^', '(', ')' ---------- */
  const OP = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b, '^': (a, b) => a ** b }, RANK = { '^': 3, '×': 2, '÷': 2, '+': 1, '−': 1 };
  GP.nextOp = x => {
    let lo = 0, hi = x.length, close = x.indexOf(')'); if (close >= 0) { hi = close; lo = x.lastIndexOf('(', close) + 1; }
    let best = -1; for (let i = lo; i < hi; i++) if (typeof x[i] === 'string' && RANK[x[i]] && (best < 0 || RANK[x[i]] > RANK[x[best]])) best = i; return best;
  };
  GP.doOp = (x, i) => { const y = x.slice(0, i - 1).concat([+OP[x[i]](x[i - 1], x[i + 1]).toPrecision(12)], x.slice(i + 2)); for (let k = 0; k < y.length - 2; k++) if (y[k] === '(' && typeof y[k + 1] === 'number' && y[k + 2] === ')') { y.splice(k, 3, y[k + 1]); k = -1; } return y; };
  GP.showChain = x => { let o = ''; x.forEach((t, i) => { if (t === '^') return; if (x[i - 1] === '^') { o += `^{${n(t)}}`; return; } const s = typeof t === 'number' ? (t < 0 && i > 0 && x[i - 1] !== '(' ? GP.neg(t) : t < 0 && x[i + 1] === '^' ? GP.neg(t) : n(t)) : t; o += (i && t !== ')' && x[i - 1] !== '(' ? ' ' : '') + s; }); return o; };
  GP.solveChain = x => { const lines = []; let c = x.slice(), g = 0; while (c.length > 1 && g++ < 30) { const i = GP.nextOp(c), [a, o, b] = [c[i - 1], c[i], c[i + 1]], v = +OP[o](a, b).toPrecision(12), why = c.includes(')') ? 'Brackets first' : o === '^' ? 'Powers next' : /[×÷]/.test(o) ? (c.filter(t => t === '×' || t === '÷').length > 1 ? 'Multiply and divide, from the left' : c.length === 3 ? 'Last one' : 'Multiply or divide before adding') : c.filter(t => t === '+' || t === '−').length > 1 ? 'Add and subtract, from the left' : 'Last one'; c = GP.doOp(c, i); lines.push(`${why}: ${o === '^' ? `${GP.neg(a)}^{${b}}` : `${n(a)} ${o} ${GP.neg(b)}`} = ${n(v)}` + (c.length > 1 ? `, which leaves ${GP.showChain(c)}` : '')); } return { value: c[0], lines }; };

  /* ---------- moving a value over time ---------- */
  GP.wait = s => GP.fast ? Promise.resolve() : new Promise(r => setTimeout(r, s * 1000));
  const EASE = { io: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, out: t => 1 - Math.pow(1 - t, 3), line: t => t, back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2) };
  GP.tween = (dur, step, ease = 'io') => new Promise(done => {
    if (GP.fast || !dur) { step(1); return done(); }
    const t0 = performance.now(), f = now => { const t = Math.min(1, (now - t0) / (dur * 1000)); if (step(EASE[ease](Math.max(0, t))) === false) return done(); t < 1 ? requestAnimationFrame(f) : done(); };
    requestAnimationFrame(f);
  });
  GP.calm = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- drawing, as SVG text. Every lab and picture is drawn on a 600 x 430 board ---------- */
  const f1 = v => Math.round(v * 10) / 10, at = o => (o.o != null ? ` opacity="${o.o}"` : '') + (o.x || '');
  const D = GP.D = {
    f1,
    T: (x, y, t, z = 24, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(z)}" text-anchor="${o.a || 'middle'}" dominant-baseline="central" fill="${o.f || K.ink}" class="${o.d ? 'dsp' : 'txt'}"${o.halo ? ` stroke="${o.halo === true || o.halo === 1 ? K.paper : o.halo}" stroke-width="${f1(z * .26)}" paint-order="stroke" stroke-linejoin="round"` : ''}${at(o)}>${sup(t, z)}</text>`,
    R: (x, y, w, h, f = '#fff', o = {}) => (o.sh && /^rgba/.test(f) ? (f = K.paper, '') : '') + (o.sh ? `<rect x="${f1(x)}" y="${f1(y + o.sh)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${o.r ?? 8}" fill="${K.ink}"/>` : '') + `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${o.r ?? 8}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 2.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    C: (x, y, r, f = '#fff', o = {}) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0, r))}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 2.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    L: (x1, y1, x2, y2, s = K.ink, w = 3, o = {}) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${s}" stroke-width="${w}" stroke-linecap="${o.cap || 'round'}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    G: (pts, f = '#fff', o = {}) => `<polygon points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 2.5}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    P: (d, f = 'none', s = K.ink, w = 2.5, o = {}) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    /* rich maths inside a picture */
    H: (x, y, w, h, t, z = 26, o = {}) => `<foreignObject x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"><div xmlns="http://www.w3.org/1999/xhtml" class="fo${o.d ? ' dsp' : ''}" style="font-size:${z}px;color:${o.f || K.ink};justify-content:${o.a === 'start' ? 'flex-start' : 'center'}"><span>${GP.fmt(t)}</span></div></foreignObject>`,
    sheet: (x, y, w, h, o = {}) => D.R(x, y, w, h, o.f || K.paper, { r: o.r ?? 14, sh: 5, w: 2.5 }),
    tap: (key, label, inner) => `<g data-t="${key}" role="button" tabindex="0" aria-label="${GP.esc(GP.plain(label))}" class="tap">${inner}</g>`,
    hand: (x, y, key, col = K.sun, r = 17, glow = .28) => `<g data-d="${key}" class="grab"><circle cx="${f1(x)}" cy="${f1(y)}" r="${glow ? Math.max(32, r + 13) : r + 4}" fill="${col}" opacity="${glow}"/><circle cx="${f1(x)}" cy="${f1(y + 4)}" r="${r}" fill="${K.ink}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="${K.ink}" stroke-width="3"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .35)}" r="${f1(r * .24)}" fill="#fff" opacity=".9"/></g>`,
    tag: (x, y, t, z = 26, f = K.paper, o = {}) => { const l = String(t).replace(/[\^_]\{([^}]*)\}/g, (m, a) => a.length > 1 ? 'i'.repeat(a.length) : 'i').length, w = Math.max(z * 1.7, l * z * .58 + z * .95), h = z * 1.62, lx = o.a === 'start' ? x : o.a === 'end' ? x - w : x - w / 2; return D.R(lx, y - h / 2, w, h, f, { r: h * .3, sh: 4 }) + D.T(lx + w / 2, y + z * .04, t, z, { d: 1, f: o.f }); },
    /* number plane: centre cx, cy; u pixels a step; g steps each way */
    plane: (o = {}) => { const u = o.u || 31, g = o.g || 6, cx = o.cx || 300, cy = o.cy || 215, s = u * (g + .55); let t = D.R(cx - s, cy - s, 2 * s, 2 * s, K.paper, { r: 12, sh: 5 }); for (let i = -g; i <= g; i++) t += D.L(cx + i * u, cy - g * u, cx + i * u, cy + g * u, '#CFC7B4', 1.4) + D.L(cx - g * u, cy + i * u, cx + g * u, cy + i * u, '#CFC7B4', 1.4); t += D.L(cx - s + 8, cy, cx + s - 8, cy, K.ink, 3) + D.L(cx, cy - s + 8, cx, cy + s - 8, K.ink, 3) + D.T(cx + s - 12, cy - 13, 'x', 19, { d: 1 }) + D.T(cx + 13, cy - s + 14, 'y', 19, { d: 1 }); const st = g > 7 ? 2 : u < 24 ? 2 : 1; for (let i = -g; i <= g; i++) if (i && i % st === 0) t += D.T(cx + i * u, cy + 15, n(i * (o.k || 1)), 16, { f: K.grey, halo: 1 }) + D.T(cx - 8, cy - i * u, n(i * (o.k || 1)), 16, { f: K.grey, a: 'end', halo: 1 }); return t; },
    pt: (x, y, l = '', f = K.coral, o = {}) => D.C(x, y, o.r || 9, f, { w: 3 }) + (l ? D.T(x + (o.dx ?? 15), y + (o.dy ?? -17), l, 21, { d: 1, a: o.a || 'start', halo: 1 }) : ''),
    /* a number line across the board */
    line: (x0, x1, y, lo, hi, o = {}) => { const sx = v => x0 + (v - lo) / (hi - lo) * (x1 - x0), st = o.step || 1; let t = D.L(x0 - 14, y, x1 + 14, y, K.ink, 4); for (let v = lo, i = 0; v <= hi + 1e-9; v += st, i++) t += D.L(sx(v), y - 9, sx(v), y + 9, K.ink, v === 0 ? 5 : 2.5) + (i % (o.every || 1) === 0 ? D.T(sx(v), y + 27, n(v), o.z || 20, { d: v === 0, halo: 1 }) : ''); return t; }
  };
  /* points and lines on a plane that is g steps each way */
  GP.plot = (g, cx = 300) => { const u = 195 / (g + .55); return { u, x: v => cx + v * u, y: v => 215 - v * u, line: (m, b, c = K.coral, o = {}) => { const L = g + .4, P = []; for (const x of [-L, L]) { const y = m * x + b; if (Math.abs(y) <= L) P.push([x, y]); } if (m) for (const y of [-L, L]) { const x = (y - b) / m; if (Math.abs(x) < L) P.push([x, y]); } const [a, d] = P.length > 1 ? [P[0], P.reduce((q, r) => Math.hypot(r[0] - P[0][0], r[1] - P[0][1]) > Math.hypot(q[0] - P[0][0], q[1] - P[0][1]) ? r : q)] : [[0, b], [0, b]]; return D.L(cx + a[0] * u, 215 - a[1] * u, cx + d[0] * u, 215 - d[1] * u, c, o.w || 5, o); }, pt: (x, y, l, f, o) => D.pt(cx + x * u, 215 - y * u, l, f, o), poly: (pts, f = K.sun, o = {}) => D.G(pts.map(p => [cx + p[0] * u, 215 - p[1] * u]), f, { o: .85, ...o }) }; };
  /* raised and lowered digits inside SVG text */
  function sup(t, z) { return GP.esc(t).split(/([\^_]\{[^}]*\})/).map((p, i, l) => { const m = p.match(/^([\^_])\{([^}]*)\}$/); if (m) return `<tspan font-size="${f1(z * .62)}" dy="${f1((m[1] === '^' ? -.36 : .22) * z)}">${m[2]}</tspan>`; const b = i && l[i - 1].match(/^([\^_])\{/); return b && p ? `<tspan font-size="${f1(z)}" dy="${f1((b[1] === '^' ? .36 : -.22) * z)}">${p}</tspan>` : p; }).join(''); }

  /* ---------- what the learner has done (kept in this browser only) ---------- */
  const KEY = 'goose-post-v1', blank = () => ({ L: {}, C: {}, log: [], days: [], last: null, seen: {}, start: null, miss: {}, name: '' });
  let P = blank();
  try { P = Object.assign(blank(), JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch { /* private mode: play on without saving */ }
  GP.S = P;
  GP.save = () => { try { root.localStorage.setItem(KEY, JSON.stringify(P)); } catch { /* storage full or blocked */ } };
  GP.rec = id => P.L[id] || (P.L[id] = { f: 0, set: 0, runs: 0, sec: 0, at: 0 });
  GP.done = id => !!(P.L[id] && P.L[id].f);
  GP.day = () => { const d = new Date(), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (!P.days.includes(k)) { P.days.push(k); GP.save(); } };
  GP.wipe = () => { const b = blank(); Object.keys(P).forEach(k => delete P[k]); Object.assign(P, b); GP.save(); };
  GP.nextUp = () => { const from = P.start ? GP.order.indexOf(P.start) : 0, l = GP.order; return l.slice(Math.max(0, from)).find(i => !GP.done(i)) || l.find(i => !GP.done(i)) || l[0]; };
  GP.after = id => GP.order[GP.order.indexOf(id) + 1] || null;

  if (typeof module !== 'undefined' && module.exports) module.exports = GP;
})(typeof window !== 'undefined' ? window : globalThis);
