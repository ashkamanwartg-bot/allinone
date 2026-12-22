/* Ink World — the question engine.
   No page code here, so the same file runs in the browser and in Node (tools/test.js). */
(function (root) {
  'use strict';
  const PLACES = [], WORDS = {}, TIERS = ['easy', 'medium', 'hard'];
  const LEVELS = [
    { id: 1, name: 'Explorer', ages: 'Ages 9 to 11', about: 'Everyday words, with plenty of help' },
    { id: 2, name: 'Challenger', ages: 'Ages 12 and 13', about: 'Richer words and trickier choices' },
    { id: 3, name: 'Master', ages: 'Ages 14 to 16', about: 'Exam-level words and deep thinking' }
  ];
  const DISTRICTS = [
    { id: 'spell', name: 'Spell Yard', about: 'Get every letter right', places: ['w1', 'w2', 'w3', 'w4'] },
    { id: 'works', name: 'Word Works', about: 'See how words are built', places: ['w5', 'w6', 'w7', 'w8', 'w9', 'w10'] },
    { id: 'play', name: 'Wordplay Quarter', about: 'Make words do clever things', places: ['w11', 'w12', 'w13', 'w14', 'w15', 'w16'] },
    { id: 'wide', name: 'The Wide World', about: 'Words for ships, stars, farms and film', places: ['w17', 'w18', 'w19', 'w20', 'w21'] }
  ];
  const plain = s => String(s).replace(/\*\*/g, '').replace(/\*/g, '');
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* seeded random: a round always has the same questions, so the teacher page can print its solutions */
  function Rng(seed) {
    let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const next = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = { next, int: (a, b) => a + Math.floor(next() * (b - a + 1)), pick: a => a[Math.floor(next() * a.length)], sample: (a, k) => r.shuffle(a).slice(0, k),
      shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
    return r;
  }

  /* ---------- writing questions by hand ----------
     t = tier 1 to 3, h = [hint, bigger hint], s = worked solution, one line per step. The right answer always comes first. */
  const Q = {
    pick: (t, p, o, w, h, s, tag) => ({ kind: 'choice', t, p, o, w, h, s, tag }),
    multi: (t, p, yes, no, why, h, s, tag) => ({ kind: 'multi', t, p, yes, no, why, h, s, tag }),
    sort: (t, p, bins, items, h, s, tag) => ({ kind: 'sort', t, p, bins, items, h, s, tag }),
    order: (t, p, items, ends, h, s, tag) => ({ kind: 'order', t, p, items, ends, h, s, tag }),
    build: (t, p, parts, extra, h, s, sep, tag) => ({ kind: 'build', t, p, parts, extra, h, s, sep: sep || '', tag }),
    spot: (t, p, text, why, h, s, tag) => ({ kind: 'spot', t, p, text, why, h, s, tag }),
    match: (t, p, pairs, h, s, tag) => ({ kind: 'match', t, p, pairs, h, s, tag })
  };

  /* words are written one per line: word | part of speech | meaning | sentence with {} | group | partner | wrong forms
     Words in the same group are too alike to be offered against each other.
     The partner is the twin, singular, base verb, opposite, full form… whatever the place is about. */
  function readWords(n) {
    const out = [];
    [1, 2, 3].forEach(t => n.words[t].trim().split('\n').forEach(line => {
      const [w, pos, mean, say, group, partner, forms] = line.split('|').map(x => x.trim());
      const e = { w, pos, mean, say, group: group || '', partner: partner || '', forms: forms ? forms.split(',').map(x => x.trim()) : [], t, place: n.id, id: n.id + ':' + w }; out.push(e); WORDS[e.id] = e;
    }));
    return out;
  }
  function add(n) {
    n.id = 'w' + n.n; n.list = readWords(n); n.byTier = t => n.list.filter(w => w.t === t);
    n.qs.forEach((q, i) => { q.id = `${n.id}-q${i + 1}`; q.place = n.id; }); PLACES.push(n); PLACES.sort((a, b) => a.n - b.n);
  }
  /* put the word in its sentence, with a capital if it comes first */
  const fill = e => e.say.replace('{}', /(^|[.!?] )\{\}/.test(e.say) ? cap(e.w) : e.w);
  const place = id => PLACES.find(n => n.id === id);

  /* turn a hand-written question into one that is ready to play, with its cards shuffled */
  function ready(q, seed) {
    const r = Rng(q.id + '|' + seed), x = { id: q.id, seed, kind: q.kind, t: q.t, place: q.place, prompt: q.p, hints: q.h || [], steps: q.s || [], tag: q.tag || '' };
    if (q.kind === 'choice') { x.answer = q.o[0]; x.options = q.fixed ? q.o.slice() : r.shuffle(q.o); x.why = v => (q.w || [])[q.o.indexOf(v) - 1] || 'Not that one. Read the question again and test each answer.'; }
    if (q.kind === 'multi') { x.answer = q.yes.slice(); x.options = r.shuffle(q.yes.concat(q.no)); x.why = v => { const bad = v.filter(k => !q.yes.includes(k)); return bad.length ? `Look again at **${bad[0]}**. ${q.why || ''}`.trim() : `Those are right. ${q.yes.length - v.length === 1 ? 'One more is' : 'More are'} hiding.`; }; }
    if (q.kind === 'sort') { x.bins = q.bins; x.items = r.shuffle(q.items.flatMap((a, b) => a.map(t => ({ t, b })))); x.answer = q.items; }
    if (q.kind === 'order') { x.answer = q.items.slice(); x.ends = q.ends; let o; let k = 0; do { o = r.shuffle(q.items); } while (o.join() === q.items.join() && k++ < 9); x.items = o; }
    if (q.kind === 'build') { x.answer = q.parts.slice(); x.sep = q.sep; x.parts = r.shuffle(q.parts.concat(q.extra)); }
    if (q.kind === 'spot') { x.tokens = tokens(q.text); x.answer = x.tokens.filter(t => t.hit).map(t => t.t); x.why = () => q.why || 'Not that part. Read the sentence aloud and try again.'; }
    if (q.kind === 'match') { x.pairs = q.pairs; x.left = r.shuffle(q.pairs.map(p => p[0])); x.right = r.shuffle(q.pairs.map(p => p[1])); x.answer = q.pairs; }
    return x;
  }
  /* "The *old house* groaned" → tap-able pieces; starred pieces are the answer */
  const tokens = s => s.split('*').flatMap((seg, i) => i % 2 ? [{ t: seg.replace(/[.,!?;:]$/, ''), hit: true }] : seg.split(/\s+/).filter(Boolean).map(t => ({ t, hit: false })));

  /* ---------- questions made from the word lists ---------- */
  const others = (w, r, k, need) => {
    const n = place(w.place), ok = x => x.id !== w.id && !(w.group && x.group === w.group) && (!need || need(x));
    const pool = r.shuffle(n.list.filter(ok)), score = x => (x.pos === w.pos ? 0 : 4) + Math.abs(x.t - w.t);
    return pool.sort((a, b) => score(a) - score(b)).slice(0, k);
  };
  const GEN = {
    mean(w, r, n) { const o = others(w, r, 3); return { kind: 'choice', prompt: n.ask && n.ask.mean ? n.ask.mean(w.w) : `What does **${w.w}** mean?`, options: r.shuffle([w, ...o]).map(x => x.mean), answer: w.mean, why: v => { const x = o.find(k => k.mean === v); return `That is the meaning of **${x.w}**. Try **${w.w}** in this: “${w.say.replace('{}', '…')}”`; }, hints: [`Hear it in a sentence: “${fill(w)}”`, `It does not mean “${o[0].mean}”.`] }; },
    word(w, r, n) { const o = others(w, r, 3); return { kind: 'choice', prompt: `Which ${n.ask && n.ask.noun || 'word'} means **${w.mean}**?`, options: r.shuffle([w, ...o]).map(x => x.w), answer: w.w, why: v => `**${v}** means “${o.find(k => k.w === v).mean}”. Keep hunting.`, hints: [`It fits here: “${w.say.replace('{}', '_____')}”`, `It is not **${o[0].w}**.`] }; },
    gap(w, r, n) { const o = others(w, r, 3, x => x.pos === w.pos), more = o.length < 3 ? o.concat(others(w, r, 9).filter(x => !o.includes(x))).slice(0, 3) : o; return { kind: 'choice', prompt: `Which ${n.ask && n.ask.noun || 'word'} fits the gap?`, line: w.say, options: r.shuffle([w, ...more]).map(x => x.w), answer: w.w, why: v => `**${v}** means “${more.find(k => k.w === v).mean}”. Does that fit?`, hints: [`You need something that means “${w.mean}”.`, `It is not **${more[0].w}**.`] }; },
    spell(w) { return { kind: 'spell', prompt: `Spell the word that means **${w.mean}**.`, line: w.say, answer: w.w, hints: [`It starts with **${w.w[0]}** and has ${w.w.replace(/[^a-z]/gi, '').length} letters.`, 'I have filled in the vowels for you.'] }; },
    match(w, r, n) { const set = [w]; for (const x of r.shuffle(n.list).sort((a, b) => Math.abs(a.t - w.t) - Math.abs(b.t - w.t))) if (set.length < 4 && !set.some(y => y.id === x.id || (y.group && y.group === x.group))) set.push(x); return { kind: 'match', prompt: 'Join each one to its meaning.', pairs: set.map(x => [x.w, x.mean]), answer: set.map(x => [x.w, x.mean]), left: r.shuffle(set).map(x => x.w), right: r.shuffle(set).map(x => x.mean), hints: ['Start with the one you are most sure about.', `**${w.w}** goes with “${w.mean}”.`] }; },
    partner(w, r, n) { const o = others(w, r, 9, x => x.partner && x.partner !== w.partner).slice(0, 3); return { kind: 'choice', prompt: n.ask.partner(w.w), options: r.shuffle([w, ...o]).map(x => x.partner), answer: w.partner, why: v => n.ask.partnerWhy(v, o.find(k => k.partner === v).w), hints: [`**${w.w}** means “${w.mean}”.`, `It is not **${o[0].partner}**.`] }; },
    form(w, r, n) { return { kind: 'choice', prompt: n.ask.form(w.w, w.partner, w), line: w.say, options: r.shuffle([w.w, ...w.forms]), answer: w.w, why: v => n.ask.formWhy(v, w.w, w.partner, w), hints: [n.ask.formHint(w.w, w.partner, w), `It is not **${w.forms[0]}**.`] }; },
    join(w, r) { const parts = w.partner.split(' + '), extra = r.sample([...new Set(others(w, r, 5).flatMap(x => x.partner.split(' + ')))].filter(x => !parts.includes(x)), 3); return { kind: 'build', prompt: `Snap two words together to make **${w.mean}**.`, parts: r.shuffle(parts.concat(extra)), answer: parts, sep: '', hints: [`The first part is **${parts[0]}**.`, `“${w.say.replace('{}', '_____')}”`] }; },
    anagram(w) { return { kind: 'build', letters: true, prompt: `Shuffle the letters of **${w.partner}** to make **${w.mean}**.`, parts: w.partner.split(''), answer: w.w.split(''), sep: '', hints: [`It starts with **${w.w.slice(0, 1)}** and ends with **${w.w.slice(-1)}**.`, `“${w.say.replace('{}', '_____')}”`] }; },
    rebuild(w, r, n) { const parts = w.w.split(' '), extra = r.sample([...new Set(others(w, r, 6).flatMap(x => x.w.split(' ')))].filter(x => x.length > 3 && !parts.includes(x)), 2); return { kind: 'build', prompt: `Build the idiom that means **${w.mean}**.`, parts: r.shuffle(parts.concat(extra)), answer: parts, sep: ' ', hints: [`It starts with **${parts[0]}**.`, `“${w.say.replace('{}', '_____')}”`] }; }
  };
  const kindsFor = n => (n.gen || ['gap', 'mean', 'word', 'spell', 'match']);
  function made(id, seed) {                                     // id: gen/kind/place:word
    const [, kind, wid] = id.split('/'), w = WORDS[wid]; if (!w || !GEN[kind]) return null; const n = place(w.place), q = GEN[kind](w, Rng(id + '|' + seed), n);
    q.steps = [`**${w.w}** means “${w.mean}”.`, `“${fill(w)}”`].concat(w.partner && n.ask && n.ask.partnerLine ? [n.ask.partnerLine(w.w, w.partner)] : []);
    return Object.assign(q, { id, seed, t: w.t, place: w.place, word: w.id, tag: kind === 'spell' ? 'Spelling slip' : kind === 'form' ? n.formTag : 'Mixes up word meanings' });
  }
  function get(id, seed) { if (id.startsWith('gen/')) return made(id, seed); const q = place(id.split('-')[0]).qs.find(x => x.id === id); return q ? ready(q, seed) : null; }

  /* ---------- sets of questions ---------- */
  const genId = (r, n, t, used) => { const pool = n.byTier(t).filter(w => !used.has(w.id)), w = r.pick(pool.length ? pool : n.byTier(t)); used.add(w.id); return w; };
  const fits = (kind, w) => kind === 'form' ? w.forms.length > 2 : kind !== 'partner' || w.partner;
  function genQ(r, n, t, used, kinds) { const w = genId(r, n, t, used), k = kinds.length ? kinds.shift() : r.pick(kindsFor(n)); return [`gen/${fits(k, w) ? k : 'gap'}/${w.id}`, t]; }
  /* 10 questions for a place: hand-written ones first, words from its list, and one from an earlier place */
  function placeSet(nid, level, visit) {
    const n = place(nid), r = Rng(`place|${nid}|${level}|${visit}`), used = new Set(), kinds = r.shuffle(kindsFor(n)), hand = (t, k) => r.sample(n.qs.filter(q => q.t === t), k).map(q => [q.id, t]), gen = (t, k) => Array.from({ length: k }, () => genQ(r, n, t, used, kinds));
    const plan = { 1: () => [...hand(1, 4), ...gen(1, 3), ...hand(2, 2)], 2: () => [...hand(1, 1), ...hand(2, 4), ...gen(2, 2), ...hand(3, 2)], 3: () => [...hand(2, 2), ...hand(3, 4), ...gen(3, 3)] }[level]();
    const set = mixUp(plan.sort((a, b) => a[1] - b[1]));
    const past = PLACES.filter(x => x.n < n.n); if (past.length) set.splice(5, 0, genQ(r, r.pick(past), level, used, [])); else set.splice(5, 0, ...gen(level, 1));
    return set.map(([id]) => ({ id, seed: `${level}.${visit}` }));
  }
  /* avoid the same kind of question twice in a row, without breaking the easy → hard climb */
  function mixUp(a) { const k = x => x[0].startsWith('gen/') ? x[0].split('/')[1] : get(x[0], 0).kind; for (let i = 1; i < a.length; i++) if (k(a[i]) === k(a[i - 1])) { const j = a.findIndex((x, m) => m > i && x[1] === a[i][1] && k(x) !== k(a[i - 1])); if (j > 0) [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* practice: 12 questions of one level, from one place or from all of them. New questions every round */
  function practiceSet(nid, tier, round) {
    const r = Rng(`practice|${nid || 'all'}|${tier}|${round}`), used = new Set(), out = [], pool = nid ? [place(nid)] : r.shuffle(PLACES), hands = r.shuffle(pool.flatMap(n => n.qs.filter(q => q.t === tier)));
    if (nid) { const kinds = r.shuffle(kindsFor(pool[0])); hands.slice((round - 1) % 2 ? 0 : 0, 4).forEach(q => out.push([q.id, tier])); while (out.length < 12) { if (!kinds.length) kinds.push(...r.shuffle(kindsFor(pool[0]))); out.push(genQ(r, pool[0], tier, used, kinds)); } }
    else { const seen = new Set(); for (const q of hands) if (out.length < 6 && !seen.has(q.place)) { seen.add(q.place); out.push([q.id, tier]); } for (const n of pool) if (out.length < 12 && !seen.has(n.id)) { seen.add(n.id); out.push(genQ(r, n, tier, used, [])); } while (out.length < 12) out.push(genQ(r, r.pick(pool), tier, used, [])); }
    return mixUp(r.shuffle(out)).map(([id]) => ({ id, seed: `p${tier}.${round}` }));
  }
  /* a boss guards each district: 10 hand-written questions from its places. The last boss draws 15 from the whole city */
  function bossSet(did, level, round) {
    const r = Rng(`boss|${did}|${level}|${round}`), d = DISTRICTS.find(x => x.id === did), ps = d ? d.places.map(place) : PLACES, size = d ? 10 : 15, out = [], taken = new Set();
    for (const n of Array.from({ length: 4 }, () => r.shuffle(ps)).flat()) { if (out.length >= size) break; const t = level === 1 ? (r.next() < .6 ? 2 : 1) : level === 2 ? (r.next() < .6 ? 3 : 2) : 3, q = r.shuffle(n.qs.filter(x => x.t === t && !taken.has(x.id)))[0]; if (q) { taken.add(q.id); out.push([q.id, t]); } }
    return mixUp(out).map(([id]) => ({ id, seed: `b${level}.${round}` }));
  }
  /* six quick words that find a level */
  function checkSet(seed) { const r = Rng('check|' + seed), ns = r.sample(PLACES.filter(n => kindsFor(n).includes('mean')), 6); return [1, 1, 2, 2, 3, 3].map((t, i) => { const w = r.pick(ns[i].byTier(t)); return { id: `gen/${i % 2 ? 'gap' : 'mean'}/${w.id}`, seed: 'c' + seed, t }; }); }

  /* ---------- marking ---------- */
  const key = a => a.map(String).sort().join('|');
  function judge(q, v) {
    if (q.kind === 'choice') return v === q.answer;
    if (q.kind === 'multi' || q.kind === 'spot') return key(v) === key(q.answer);
    if (q.kind === 'sort') return q.items.every((it, i) => v[i] === it.b);
    if (q.kind === 'order' || q.kind === 'build') return v.join('|') === q.answer.join('|');
    if (q.kind === 'spell') return String(v).toLowerCase() === q.answer.toLowerCase();
    if (q.kind === 'match') return q.pairs.every(([a, b]) => v[a] === b);
    return false;
  }
  function answerText(q) {
    if (q.kind === 'multi' || q.kind === 'spot') return list(q.answer);
    if (q.kind === 'sort') return q.bins.map((b, i) => `${b}: ${q.answer[i].join(', ')}`).join('. ');
    if (q.kind === 'order') return q.answer.join(' → '); if (q.kind === 'build') return q.answer.join(q.sep || '');
    if (q.kind === 'match') return q.answer.map(([a, b]) => `${a} = ${b}`).join('; '); return String(q.answer);
  }
  const api = { PLACES, DISTRICTS, WORDS, LEVELS, TIERS, Q, add, place, get, ready, placeSet, practiceSet, bossSet, checkSet, judge, answerText, Rng, plain, cap, list, kindsFor, tokens, fill };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; global.INK = api; } else root.INK = api;
})(typeof window !== 'undefined' ? window : this);
