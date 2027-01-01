/* Horn OK Maths. Small helpers used everywhere.
   core, pics, make and the stop files also run in Node, so the tests can check every question. */
(function (root) {
  'use strict';
  const HO = root.HO = root.HO || {};

  /* ---------- seeded random numbers: the same code always gives the same question ---------- */
  HO.rng = seed => {
    let h = 1779033703;
    for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = 0; i < 5; i++) r();
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = l => l[Math.floor(r() * l.length)];
    r.chance = p => r() < p;
    r.shuffle = l => { const o = l.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    r.some = (l, n) => r.shuffle(l).slice(0, n);
    return r;
  };
  HO.range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  HO.sum = l => l.reduce((a, b) => a + b, 0);
  HO.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- gears: how hard a question is ---------- */
  HO.GEARS = { 1: { name: 'Gear 1', about: 'easy' }, 2: { name: 'Gear 2', about: 'medium' }, 3: { name: 'Gear 3', about: 'hard' } };

  /* ---------- saving: only in this browser ---------- */
  const KEY = HO.KEY = 'hornok-v1';
  HO.load = (k, base) => { try { return Object.assign(base, JSON.parse(root.localStorage.getItem(k)) || {}); } catch (e) { return base; } };
  HO.save = (k, v) => { try { root.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  HO.db = () => HO.load(KEY, { cur: null, kids: [] });
  HO.HORN = [0, 2, 4, null, 5, 4, 7, null];
  HO.newKid = name => ({ id: 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, made: Date.now(), les: {}, big: {}, won: { 1: 0, 2: 0, 3: 0 }, fix: [], log: [], sets: {}, gear: 1, paint: { body: 0, trim: 0, on: [] }, horn: HO.HORN.slice(), days: {} });

  /* ---------- questions ---------- */
  HO.CH = [];
  HO.lesson = id => { const [c, l] = String(id).split('.'); return HO.CH[c - 1] && HO.CH[c - 1].les[l - 1]; };
  HO.LIST = () => HO.CH.flatMap(c => c.les.map(l => l.id));
  /* code = lesson-gear-set-number, for example 4.2-3-1-5 */
  HO.make = code => {
    const [id, gear, set, i] = code.split('-'), L = HO.lesson(id);
    if (gear === 'toy') { const q = L.toy(HO.rng(code)); return HO.ready(Object.assign(q, { code, id, gear: 1, tpl: 'toy' })); }
    if (gear === 'slip') { const z = L.slip, q = { ask: z.say + ' ' + z.ask, mode: 'pick', opts: HO.rng(code).shuffle(z.opts), pic: z.pic, hint: 'Work it out yourself first. Then look at what Chutney did.', why: [z.why], code, id, gear: 1, tpl: 'slip' }; q.ans = q.opts.indexOf(z.opts[0]); return q; }
    const list = L[gear], order = HO.rng(id + gear + set).shuffle(list.map((_, k) => k));
    const q = list[order[i % list.length]](HO.rng(code));
    q.code = code; q.id = id; q.gear = +gear; q.tpl = order[i % list.length];
    return HO.ready(q);
  };
  HO.ready = q => {
    if (q.trap) delete q.trap[q.ans];
    if (q.steps) q.steps = q.steps.map((c, k) => c.mode ? c : HO.mini(c, q.code + k));
    return q;
  };
  /* a small step is a small question: {a: words, n: number} or {a: words, k: [right, wrong, wrong]} */
  HO.mini = (c, seed) => {
    const o = { ask: c.a, pic: c.pic, why: ['The answer is ' + (c.k ? c.k[0] : c.n) + '.'], mini: true };
    if (c.k) { o.mode = 'pick'; o.opts = HO.rng(seed).shuffle(c.k.map(String)); o.ans = o.opts.indexOf(String(c.k[0])); } else { o.mode = 'num'; o.ans = c.n; }
    return o;
  };
  HO.same = q => q.ask + (q.pic || '') + JSON.stringify([q.opts, q.cells, q.items, q.tiles, q.start, q.lo, q.ans, q.left, q.right]);
  /* a list of n questions with no two the same */
  HO.set = (id, gear, set, n) => { const seen = new Set(), out = []; for (let i = 0; out.length < n && i < n * 12; i++) { const q = HO.make(`${id}-${gear}-${set}-${i}`), k = HO.same(q); if (!seen.has(k)) { seen.add(k); out.push(q); } } return out; };

  /* ---------- lines on dots ---------- */
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  HO.kind = ([a, b, c, d]) => a === c ? 'standing' : b === d ? 'sleeping' : 'slanting';
  /* cut each line into its shortest pieces, so a long line equals two short ones */
  HO.units = segs => { const s = new Set(); segs.forEach(([a, b, c, d]) => { const n = gcd(c - a, d - b) || 1, dx = (c - a) / n, dy = (d - b) / n; for (let i = 0; i < n; i++) { const p = [a + dx * i, b + dy * i], q = [a + dx * (i + 1), b + dy * (i + 1)]; s.add((p[0] - q[0] || p[1] - q[1]) < 0 ? p + '|' + q : q + '|' + p); } }); return s; };

  /* two lines end to end in the same direction are one longer line */
  HO.merge = segs => {
    const l = segs.map(s => s.slice()); let go = true;
    while (go) { go = false; for (let i = 0; i < l.length && !go; i++) for (let j = i + 1; j < l.length && !go; j++) { const [a, b, c, d] = l[i], [e, f, g, h] = l[j], cross = (c - a) * (h - f) - (d - b) * (g - e); if (cross) continue; const pts = [[a, b], [c, d], [e, f], [g, h]], k = pts.map(String), dup = k.find((x, n) => k.indexOf(x) !== n); if (!dup) continue; const far = pts.filter(p => String(p) !== dup); if (far.length === 2 && String(far[0]) !== String(far[1])) { l.splice(j, 1); l[i] = [...far[0], ...far[1]]; go = true; } } }
    return l;
  };
  const closed = l => { const n = {}; l.forEach(([a, b, c, d]) => { n[a + ',' + b] = (n[a + ',' + b] || 0) + 1; n[c + ',' + d] = (n[c + ',' + d] || 0) + 1; }); return Object.values(n).every(x => x > 1); };

  /* ---------- checking an answer ---------- */
  const same = (a, b) => a.length === b.length && a.every(x => b.includes(x)), eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  HO.check = (q, v) => {
    if (v === null || v === undefined) return false;
    switch (q.mode) {
      case 'num': case 'line': case 'fit': case 'pick': return Number(v) === q.ans;
      case 'blocks': return v.n === q.ans && (!q.tidy || v.o < 10);
      case 'tap': return q.test ? q.test(v) : same(v, q.ans);
      case 'fill': return v.every(x => x !== null && x !== undefined) && (q.test ? q.test(v) : v.every((x, i) => String(x) === String(q.ans[i])));
      case 'sort': case 'bars': case 'match': return eq(v, q.ans);
      case 'clock': return v[0] === q.ans[0] && v[1] === q.ans[1];
      case 'pay': return HO.sum(v) === q.target && (!q.coins || v.length === q.coins);
      case 'share': return v.every(x => x === q.ans) && v.length === q.plates;
      case 'array': return q.test ? q.test(v) : eq(v, q.ans);
      case 'dots': if (q.shape) { const l = HO.merge(v); return l.length === HO.P.SIDES[q.shape] && closed(l); } if (q.need) { const n = {}, l = HO.merge(v); if (q.closed && !closed(l)) return false; if (q.equal && new Set(l.filter(s => HO.kind(s) !== 'slanting').map(([a, b, c, d]) => Math.abs(a - c) + Math.abs(b - d))).size > 1) return false; l.forEach(s => { const k = HO.kind(s); n[k] = (n[k] || 0) + 1; }); return ['standing', 'sleeping', 'slanting'].every(k => (n[k] || 0) === (q.need[k] || 0)); } { const a = HO.units(v), b = HO.units(q.ans); return a.size === b.size && [...a].every(x => b.has(x)); }
    }
    return false;
  };
  HO.time = (h, m) => h + ':' + (m ? m : '00');
  const isPic = s => String(s).startsWith('<svg');
  /* the answer in words, for the teacher */
  HO.say = (q, v = q.ans) => {
    switch (q.mode) {
      case 'pick': return isPic(q.opts[v]) ? (q.names ? q.names[v] : 'Picture ' + (v + 1)) : String(q.opts[v]);
      case 'blocks': return String(v.n === undefined ? v : v.n);
      case 'tap': return v.length ? v.slice().sort((a, b) => a - b).map(i => q.names ? q.names[i] : q.grid && !q.items[i] ? `row ${Math.floor(i / q.cols) + 1} box ${i % q.cols + 1}` : isPic(q.items[i]) ? 'picture ' + (i + 1) : q.items[i]).join(', ') : 'none';
      case 'fill': return v.join(', ');
      case 'sort': return q.zones.map((z, k) => z + ': ' + (q.names || q.items).filter((_, i) => v[i] === k).join(', ')).join('; ');
      case 'clock': return HO.time(v[0], v[1]);
      case 'pay': return v.map(x => '₹' + x).join(' + ');
      case 'share': return Array.isArray(v) ? v.join(', ') + ' on the plates' : v + ' on each plate';
      case 'array': return `${v[0]} rows of ${v[1]}`;
      case 'bars': return q.cats.map((c, i) => `${c[1]} ${v[i]}`).join(', ');
      case 'match': return q.left.map((l, i) => `${isPic(l) ? (q.names ? q.names[i] : 'picture ' + (i + 1)) : l} with ${isPic(q.right[v[i]]) ? 'picture ' + (v[i] + 1) : q.right[v[i]]}`).join('; ');
      case 'dots': { const n = {}; v.forEach(s => { const k = HO.kind(s); n[k] = (n[k] || 0) + 1; }); return Object.entries(n).map(([k, x]) => `${x} ${k}`).join(', ') + (q.need ? '' : ', as in the picture'); }
    }
    return String(v);
  };
})(typeof window !== 'undefined' ? window : globalThis);
