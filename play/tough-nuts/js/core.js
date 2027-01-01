/* Tough Nuts. Small helpers used everywhere.
   core, pics and the lesson files also run in Node, so the tests can check every question. */
(function (root) {
  'use strict';
  const TN = root.TN = root.TN || {};
  /* ---------- seeded random numbers: the same code always gives the same question ---------- */
  TN.rng = seed => {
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
  TN.range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  TN.sum = l => l.reduce((a, b) => a + b, 0);
  TN.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- nut sizes ---------- */
  TN.SIZES = { p: { name: 'Peanut', about: 'easy' }, w: { name: 'Walnut', about: 'medium' }, c: { name: 'Coconut', about: 'hard' } };

  /* ---------- saving: only in this browser ---------- */
  const KEY = TN.KEY = 'toughnuts-v1';
  TN.load = (k, base) => { try { return Object.assign(base, JSON.parse(root.localStorage.getItem(k)) || {}); } catch (e) { return base; } };
  TN.save = (k, v) => { try { root.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  TN.db = () => TN.load(KEY, { cur: null, kids: [] });
  TN.newKid = name => ({ id: 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, made: Date.now(), les: {}, big: {}, nuts: { p: 0, w: 0, c: 0 }, jar: [], log: [], sets: {}, words: {}, size: 'p' });

  /* ---------- questions ---------- */
  TN.CH = [];
  TN.lesson = id => { const [c, l] = String(id).split('.'); return TN.CH[c - 1] && TN.CH[c - 1].les[l - 1]; };
  TN.LIST = () => TN.CH.flatMap(c => c.les.map(l => l.id));
  /* code = lesson-size-set-number, for example 4.2-c-1-3 */
  TN.make = code => {
    const [id, size, set, i] = code.split('-'), L = TN.lesson(id), list = L[size], order = TN.rng(id + size + set).shuffle(list.map((_, k) => k));
    const q = list[order[i % list.length]](TN.rng(code)); q.code = code; q.id = id; q.size = size; q.tpl = order[i % list.length]; return TN.ready(q);
  };
  TN.ready = q => { if (q.fixans) q.ans = q.fixans.map(x => q.items.indexOf(String(x))); if (q.trap) delete q.trap[q.ans]; if (q.crack) q.crack = q.crack.map((c, k) => c.mode ? c : TN.mini(c, q.code + k)); return q; };
  /* a crack is a small question: {a: words, n: number} or {a: words, k: [right, wrong, wrong]} */
  TN.mini = (c, seed) => { const o = { ask: c.a, pic: c.pic, why: [c.y || 'The answer is ' + (c.k ? c.k[0] : c.n) + '.'], mini: true }; if (c.k) { o.mode = 'pick'; o.opts = c.nosort ? c.k : TN.rng(seed).shuffle(c.k); o.ans = o.opts.indexOf(c.k[0]); } else { o.mode = 'num'; o.ans = c.n; } return o; };
  /* a list of n questions with no two the same */
  TN.set = (id, size, set, n) => { const seen = new Set(), out = []; for (let i = 0; out.length < n && i < n * 12; i++) { const q = TN.make(`${id}-${size}-${set}-${i}`), k = q.ask + (q.pic || '') + JSON.stringify([q.opts, q.cells, q.items, q.tiles, q.start, q.lo, q.nuts, q.walls, q.goal]); if (!seen.has(k)) { seen.add(k); out.push(q); } } return out; };

  /* ---------- checking an answer ---------- */
  const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
  TN.walk = (q, cmds) => {   // follows arrows, or steps and turns, and says where it ends
    const D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; let [x, y] = q.start, d = q.dir || 0; const got = [], trail = [[x, y, d]];
    for (const c of cmds) {
      if (c === 'L') d = (d + 3) % 4; else if (c === 'R') d = (d + 1) % 4;
      else { const k = c === 'F' ? d : +c, nx = x + D[k][0], ny = y + D[k][1]; if (c !== 'F') d = k; if (nx < 0 || ny < 0 || nx >= q.w || ny >= q.h || (q.walls || []).some(w => w[0] === nx && w[1] === ny)) return { ok: false, hit: true, trail, got }; x = nx; y = ny; const g = (q.nuts || []).findIndex(n => n[0] === x && n[1] === y); if (g >= 0 && !got.includes(g)) got.push(g); }
      trail.push([x, y, d]);
    }
    return { ok: x === q.goal[0] && y === q.goal[1] && got.length === (q.nuts || []).length && (!q.max || cmds.length <= q.max), home: x === q.goal[0] && y === q.goal[1], trail, got };
  };
  TN.check = (q, v) => {
    if (v === null || v === undefined) return false;
    switch (q.mode) {
      case 'num': case 'line': case 'blocks': case 'pick': return Number(v) === q.ans;
      case 'tap': return q.test ? q.test(v) : same(v, q.ans);
      case 'fill': return v.every(x => x !== null && x !== undefined) && (q.test ? q.test(v) : v.every((x, i) => String(x) === String(q.ans[i])));
      case 'sort': return v.every((x, i) => x === q.ans[i]);
      case 'clock': return v[0] === q.ans[0] && v[1] === q.ans[1];
      case 'path': return TN.walk(q, v).ok;
    }
    return false;
  };
  const ARROW = { 0: 'up', 1: 'right', 2: 'down', 3: 'left', F: 'step', L: 'turn left', R: 'turn right' };
  TN.time = (h, m) => h + ':' + (m ? m : '00');
  /* the answer in words, for the teacher */
  TN.say = (q, v = q.ans) => {
    switch (q.mode) {
      case 'pick': return String(q.opts[v]).startsWith('<svg') ? 'Picture ' + (v + 1) : String(q.opts[v]);
      case 'tap': return v.length ? v.slice().sort((a, b) => a - b).map(i => q.names ? q.names[i] : q.grid ? `row ${Math.floor(i / q.cols) + 1} column ${i % q.cols + 1}` : String(q.items[i]).startsWith('<svg') || q.items[i] === '' ? 'Picture ' + (i + 1) : q.items[i]).join(', ') : 'none';
      case 'fill': return v.map(x => String(x).startsWith('<svg') ? 'picture' : x).join(', ');
      case 'sort': return q.zones.map((z, k) => z + ': ' + (q.names || q.items).filter((_, i) => v[i] === k).join(', ')).join('; ');
      case 'clock': return TN.time(v[0], v[1]);
      case 'path': return v.map(c => ARROW[c]).join(', ');
    }
    return String(v);
  };
})(typeof window !== 'undefined' ? window : globalThis);
