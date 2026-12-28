/* The Aha Line: shared base. Lines, stations, random numbers, question makers, drawing helpers.
   Works in the browser and in Node (the question tests load it there). */
(function (root) {
  const AL = root.AL = { fast: false, lines: [], st: {}, order: [] };

  /* ---------- colours ---------- */
  const K = AL.K = { ink: '#17123A', red: '#FF4B5F', blue: '#2F86FF', violet: '#9B5CFF', green: '#12B886', orange: '#FF9417', pink: '#FF62B5', sun: '#FFD60A', sky: '#CFE8FF', paper: '#FFFDF5', mist: '#E8E3F6', grey: '#7A7592', mint: '#C5F5E2', peach: '#FFE1C2', rose: '#FFD3DC', lilac: '#E6D9FF' };

  AL.lines = [
    { id: 'number', name: 'Number Line', col: K.red, soft: K.rose, hook: 'What if nobody had invented zero?', ids: [] },
    { id: 'shape', name: 'Shape Line', col: K.blue, soft: K.sky, hook: 'Can a triangle have three square corners?', ids: [] },
    { id: 'mystery', name: 'Mystery Line', col: K.violet, soft: K.lilac, hook: 'How do you catch a number you cannot see?', ids: [] },
    { id: 'motion', name: 'Motion Line', col: K.green, soft: K.mint, hook: 'Can you finish a walk that never ends?', ids: [] },
    { id: 'luck', name: 'Luck Line', col: K.orange, soft: K.peach, hook: 'Can dropping needles find pi?', ids: [] },
    { id: 'puzzle', name: 'Puzzle Line', col: K.pink, soft: '#FFDCEF', hook: 'Where do you put a guest when every room is full?', ids: [] }
  ];
  AL.stop = (line, id, o) => { const l = AL.lines.find(x => x.id === line); o.id = id; o.line = l; o.n = l.ids.push(id); AL.st[id] = o; AL.order.push(id); };

  /* ---------- random numbers you can repeat ---------- */
  AL.rng = seed => {
    let a = seed >>> 0;
    const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.i = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.of = list => list[Math.floor(r() * list.length)];
    r.mix = list => { const x = list.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    return r;
  };

  /* ---------- numbers and text ---------- */
  AL.n = v => typeof v === 'number' ? (Object.is(v, -0) ? '0' : (Math.round(v * 1e9) / 1e9).toLocaleString('en-US', { maximumFractionDigits: 6 }).replace('-', '−')) : String(v);
  AL.esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* {3/4} a fraction, ^{n} raised, _{n} lowered, *word* strong */
  AL.fmt = t => AL.esc(t).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
  AL.plain = t => String(t).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '$1/$2').replace(/\^\{([^{}]+)\}/g, '^$1').replace(/_\{([^{}]+)\}/g, ' base $1').replace(/\*/g, '');

  /* ---------- question makers ----------
     N: type a number.  P: pick an answer (wrong ones may carry a reason).  L: solve it in the lab.
     b = the big thing to look at, h = hints, s = worked solution, w = what a known wrong number means, l = lab state to show */
  AL.q = {
    N: (p, a, o = {}) => ({ t: 'num', p, a: Math.round(a * 1e9) / 1e9, ...o }),
    P: (r, p, right, wrong, o = {}) => {
      const seen = new Set([String(right)]), opts = [{ t: String(right), ok: true }];
      wrong.forEach(x => { const [t, why] = Array.isArray(x) ? x : [x]; if (!seen.has(String(t))) { seen.add(String(t)); opts.push({ t: String(t), why }); } });
      const m = r.mix(opts.slice(0, 4)); return { t: 'pick', p, o: m, a: m.findIndex(x => x.ok), ...o };
    },
    L: (p, l, ok, to, o = {}) => ({ t: 'lab', p, l, ok, to, ...o })
  };
  AL.ROUND = { steady: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2]], push: [[1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 0], [2, 1], [2, 2]] };
  AL.make = (id, lv, i, seed) => { const q = AL.st[id].bank[lv][i](AL.rng(seed * 7919 + lv * 101 + i * 13 + 5)); return Object.assign(q, { id, lv, i, seed }); };
  AL.answer = q => q.t === 'pick' ? q.o[q.a].t : q.t === 'num' ? (q.raw ? String(q.a) : q.u === '₹' ? '₹' + AL.n(q.a) : AL.n(q.a) + (!q.u ? '' : /^[°%]$/.test(q.u) ? q.u : ' ' + q.u)) : 'Solved in the lab';
  AL.LEVEL = ['Easy', 'Medium', 'Hard'];

  /* ---------- moving a value over time ---------- */
  AL.wait = s => AL.fast ? Promise.resolve() : new Promise(r => setTimeout(r, s * 1000));
  const EASE = { io: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, out: t => 1 - Math.pow(1 - t, 3), line: t => t, back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2) };
  AL.tween = (dur, step, ease = 'io') => new Promise(done => {
    if (AL.fast || !dur) { step(1); return done(); }
    const t0 = performance.now(), f = now => { const t = Math.min(1, (now - t0) / (dur * 1000)); if (step(EASE[ease](t)) === false) return done(); t < 1 ? requestAnimationFrame(f) : done(); };
    requestAnimationFrame(f);
  });
  AL.calm = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- SVG as text ---------- */
  const f1 = v => Math.round(v * 10) / 10;
  const at = o => (o.o != null ? ` opacity="${o.o}"` : '') + (o.x || '');
  AL.d = {
    f1,
    T: (x, y, t, z = 20, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(z)}" text-anchor="${o.a || 'middle'}" dominant-baseline="central" fill="${o.f || K.ink}" class="${o.d ? 'dsp' : 'txt'}"${o.halo ? ` stroke="${o.halo === true ? K.paper : o.halo}" stroke-width="${f1(z * .22)}" paint-order="stroke" stroke-linejoin="round"` : ''}${at(o)}>${AL.esc(t)}</text>`,
    R: (x, y, w, h, f = '#fff', o = {}) => (o.sh ? `<rect x="${f1(x + o.sh)}" y="${f1(y + o.sh)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${o.r ?? 8}" fill="${K.ink}"/>` : '') + `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${o.r ?? 8}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 3}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    C: (x, y, r, f = '#fff', o = {}) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0, r))}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 3}"${at(o)}/>`,
    Ln: (x1, y1, x2, y2, s = K.ink, w = 3, o = {}) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${s}" stroke-width="${w}" stroke-linecap="${o.cap || 'round'}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    Pg: (pts, f = '#fff', o = {}) => `<polygon points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="${f}" stroke="${o.s || K.ink}" stroke-width="${o.w ?? 3}" stroke-linejoin="round"${at(o)}/>`,
    Pl: (pts, s = K.ink, w = 4, o = {}) => pts.length < 2 ? '' : `<polyline points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${at(o)}/>`,
    Pt: (d, f = 'none', s = K.ink, w = 3, o = {}) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${at(o)}/>`,
    /* something to tap, and something to drag */
    tap: (key, label, inner) => `<g data-t="${key}" role="button" tabindex="0" aria-label="${AL.esc(label)}" class="tap">${inner}</g>`,
    hand: (x, y, key, col = K.sun, r = 17) => `<g data-d="${key}" class="grab"><circle cx="${f1(x)}" cy="${f1(y)}" r="${Math.max(30, r + 10)}" fill="${col}" opacity=".22"/><circle cx="${f1(x + 2)}" cy="${f1(y + 3)}" r="${r}" fill="${K.ink}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="${K.ink}" stroke-width="3.5"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .35)}" r="${f1(r * .24)}" fill="#fff" opacity=".9"/></g>`,
    /* a sum or value in a chunky label */
    tag: (x, y, t, z = 24, f = K.sun, o = {}) => { const w = Math.max(z * 1.7, String(t).length * z * .56 + z * .9), h = z * 1.65, lx = o.a === 'start' ? x : o.a === 'end' ? x - w : x - w / 2; return AL.d.R(lx, y - h / 2, w, h, f, { r: h * .28, sh: Math.max(3, z * .13) }) + AL.d.T(lx + w / 2, y + z * .04, t, z, { d: 1, f: o.f }); }
  };
  AL.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  AL.range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));

  /* ---------- what the learner has done (kept in this browser only) ---------- */
  const KEY = 'aha-line-v1', blank = () => ({ st: {}, log: [], bags: [], days: [], pts: 0, last: null, push: false, mix: {}, seen: false });
  let P = blank();
  try { P = Object.assign(blank(), JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch { /* private mode: play on without saving */ }
  AL.P = P;
  AL.save = () => { try { root.localStorage.setItem(KEY, JSON.stringify(P)); } catch { /* storage full or blocked */ } };
  AL.rec = id => P.st[id] || (P.st[id] = { goals: 0, rule: false, stars: 0, rounds: 0, sec: 0, tune: null });
  AL.day = () => { const d = new Date().toISOString().slice(0, 10); if (!P.days.includes(d)) { P.days.push(d); AL.save(); } };
  AL.wipe = () => { const b = blank(); Object.keys(P).forEach(k => delete P[k]); Object.assign(P, b); AL.save(); };
  AL.nextStop = () => { const cur = P.last && AL.st[P.last]; const inLine = cur && cur.line.ids.find(i => !(P.st[i] && P.st[i].stars)); return inLine || AL.order.find(i => !(P.st[i] && P.st[i].stars)) || AL.order[0]; };

  if (typeof module !== 'undefined' && module.exports) module.exports = AL;
})(typeof window !== 'undefined' ? window : globalThis);
