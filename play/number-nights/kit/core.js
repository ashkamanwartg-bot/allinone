/* Number Nights kit — maths helpers and the question bank builder.
   No page code here, so the same file runs in the browser and in Node (tools/test-nights.js). */
(function (root) {
  'use strict';
  const range = (a, b, s = 1) => { const o = []; for (let i = a; i <= b; i += s) o.push(i); return o; };
  const sum = a => a.reduce((x, y) => x + y, 0), up = a => a.slice().sort((x, y) => x - y);
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const num = n => Number.isInteger(n) ? n.toLocaleString('en-US').replace('-', '−') : String(n).replace('-', '−');
  const fact = n => n < 2 ? 1 : n * fact(n - 1), choose = (n, k) => k < 0 || k > n ? 0 : Math.round(fact(n) / fact(k) / fact(n - k));
  const plain = s => String(s).replace(/\*\*/g, '');
  /* seeded random: a round always has the same questions, so teachers can print the solutions */
  function Rng(seed) {
    let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const next = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = { next, int: (a, b) => a + Math.floor(next() * (b - a + 1)), pick: a => a[Math.floor(next() * a.length)], sample: (a, k) => r.shuffle(a).slice(0, k),
      shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
    return r;
  }
  /* four different options with the answer among them; spare numbers fill any gaps */
  function four(r, answer, wrong) { const o = [answer]; for (const w of wrong) if (!o.includes(w) && o.length < 4) o.push(w); if (typeof answer === 'number') for (let d = 1; o.length < 4; d++) for (const w of [answer + d, answer - d]) if (w > 0 && !o.includes(w) && o.length < 4) o.push(w); return typeof answer === 'number' ? up(o) : r.shuffle(o); }

  /* Turn a night's definition into a full bank.
     def.q: { 'chapter-e1': [title, r => question], … }   e = easy, m = medium, h = hard
     question: { kind: choice | pad | multi | order | stage, prompt, answer, options?, view, show, end, hints: [a, b], steps, why(v) → [text, misconception?], ok?(v) } */
  function bank(def) {
    const T = {}, L = { e: 'easy', m: 'medium', h: 'hard' }, LEVELS = ['easy', 'medium', 'hard'];
    for (const k in def.q) { const [skill, c] = k.split('-'); T[k] = { id: k, skill, level: L[c[0]], title: def.q[k][0], make: def.q[k][1] }; }
    const BOSS = def.boss.map((q, i) => Object.assign(q, { id: 'boss-' + (i + 1), level: 'boss' }));
    const make = (id, seed) => { if (id.startsWith('boss-')) return BOSS[+id.slice(5) - 1]; const t = T[id]; return t ? Object.assign(t.make(Rng(id + '|' + seed)), { id, level: t.level, skill: t.skill, title: t.title, seed }) : null; };
    const same = (a, b) => plain(a.prompt) === plain(b.prompt) && String(a.answer) === String(b.answer) && String(a.options) === String(b.options);
    function levelSet(level, round) {
      const r = Rng(def.key + level + round), ids = Object.keys(T).filter(k => T[k].level === level), out = [];
      const add = (id, tag) => { let q; for (let i = 0; i < 12; i++) { q = make(id, `${level}-r${round}${tag}${i || ''}`); if (!out.some(o => same(o, q))) { out.push(q); return; } } };
      r.shuffle(ids).forEach(id => add(id, '')); for (let pass = 0; out.length < 12 && pass < 4; pass++) for (const id of r.shuffle(ids)) if (out.length < 12) add(id, 'b' + pass);
      for (let i = 1; i < out.length; i++) if (out[i].skill === out[i - 1].skill) { const j = out.findIndex((x, k) => k > i && x.skill !== out[i - 1].skill); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
      return out;
    }
    const chapterSet = (id, visit) => { const ids = ['e1', 'e2', 'm1', 'm2', 'h1'].map(k => id + '-' + k); return ids.map((k, i) => make(k, `c${visit || 1}-${i}`)); };
    const key = v => Array.isArray(v) ? v.map(String).sort().join('|') : String(v);
    const judge = (q, v) => q.ok ? !!q.ok(v) : q.kind === 'multi' ? key(v) === key(q.answer) : q.kind === 'order' ? v.join('|') === q.answer.join('|') : q.kind === 'pad' ? Math.abs(v - q.answer) < 1e-9 : v === q.answer;
    const answerText = q => q.answerText || (q.kind === 'multi' ? list(q.answer.map(x => typeof x === 'number' ? num(x) : x)) : q.kind === 'order' ? q.answer.join(' → ') : typeof q.answer === 'number' ? num(q.answer) : String(q.answer));
    return Object.assign(def, { TEMPLATES: T, BOSS, LEVELS, make_: make, levelSet, chapterSet, judge, answerText });
  }
  const api = { range, sum, up, list, num, fact, choose, plain, Rng, four, bank };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NK = api;
})(typeof window !== 'undefined' ? window : this);
