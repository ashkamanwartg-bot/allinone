/* Tube Post: puzzles about choosing. Parcels fall through gates. Each gate asks one yes or no question.
   A parcel is {c: colour, s: shape, t: star?}. A rule is {a:'c'|'s'|'t', v}, or {not: rule}, or {op:'and'|'or', x: [rule, rule]}.
   A machine is a gate {rule, yes, no}, where yes and no are another gate or a house number. flip puts yes on the right. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = '#231B3B', COL = ['red', 'blue', 'yellow'], SHP = ['box', 'ball', 'tent'], HOUSE = ['MOON', 'SUN', 'LEAF', 'FISH'];
  const ALL = []; for (const c of COL) for (const s of SHP) for (const t of [false, true]) ALL.push({ c, s, t });
  const yes = (r, p) => r.not ? !yes(r.not, p) : r.op === 'and' ? r.x.every(q => yes(q, p)) : r.op === 'or' ? r.x.some(q => yes(q, p)) : p[r.a] === r.v;
  /* the house a parcel lands in, and the gates it met */
  const drop = (g, p) => { const path = []; let n = g; while (typeof n === 'object') { const y = yes(n.rule, p); path.push({ id: n.id, y }); n = y ? n.yes : n.no; } return { house: n, path }; };
  const ruleText = r => r.not ? (r.not.a === 't' ? 'has no star' : `not ${ruleText(r.not)}`) : r.op ? r.x.map(ruleText).join(` ${r.op} `) : r.a === 't' ? 'has a star' : r.v;
  const nameOf = p => `${p.c} ${p.s}${p.t ? ' with a star' : ''}`;
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const one = r => { const a = r.pick(['c', 'c', 's', 's', 't']); return { a, v: a === 'c' ? r.pick(COL) : a === 's' ? r.pick(SHP) : true }; };
  const pair = (r, op) => { const a = one(r); let b = one(r); for (let g = 0; g < 30 && (b.a === a.a && (op === 'and' || b.v === a.v)); g++) b = one(r); return { op, x: [a, b] }; };
  const rule = (r, kind) => kind === 'one' ? one(r) : kind === 'not' ? { not: one(r) } : pair(r, kind);
  const gates = g => typeof g === 'object' ? [g, ...gates(g.yes), ...gates(g.no)] : [];
  const mapRules = (g, f) => typeof g === 'object' ? { ...g, rule: f(g), yes: mapRules(g.yes, f), no: mapRules(g.no, f) } : g;

  function machine(r, shape, kinds) {
    const k = j => rule(r, kinds[j % kinds.length]), flip = () => r.chance(.45); let g;
    if (shape === 1) g = { rule: k(0), yes: 0, no: 1 };
    if (shape === 2) g = r.chance(.5) ? { rule: k(0), yes: 0, no: { rule: k(1), yes: 1, no: 2 } } : { rule: k(0), yes: { rule: k(1), yes: 0, no: 1 }, no: 2 };
    if (shape === 3) g = { rule: k(0), yes: { rule: k(1), yes: 0, no: 1 }, no: { rule: k(2), yes: 2, no: 3 } };
    let id = 0; (function mark(n) { if (typeof n !== 'object') return; n.id = id++; n.flip = flip(); mark(n.yes); mark(n.no); })(g);
    /* number the houses from left to right, as they are drawn */
    let h = 0; (function name(n) { const [l, rr] = n.flip ? ['no', 'yes'] : ['yes', 'no']; for (const side of [l, rr]) if (typeof n[side] === 'object') name(n[side]); else n[side] = h++; })(g);
    return g;
  }
  const houses = g => gates(g).length + 1;
  /* every rule in a machine must matter: some parcel goes each way */
  const alive = g => { for (let h = 0; h < houses(g); h++) if (!ALL.some(p => drop(g, p).house === h)) return false; return true; };

  /* where does each parcel land? */
  function predict(seed, shape, kinds, count) {
    return K.search(seed, r => {
      const g = machine(r, shape, kinds); if (!alive(g)) return null; const ps = r.shuffle(ALL).slice(0, count), hs = ps.map(p => drop(g, p).house); if (count > 1 && new Set(hs).size < Math.min(houses(g), count, 3)) return null;
      if (kinds[0] !== 'one' && shape === 1 && !ps.some(p => { const y = yes(g.rule, p), parts = g.rule.not ? [g.rule.not] : g.rule.x; return parts.some(q => yes(q, p) !== y); })) return null;     // at least one parcel where misreading the rule goes wrong
      return { kind: 'predict', g, parcels: ps, ans: hs };
    });
  }
  /* choose the rules so that every parcel gets home. Only one choice works. */
  function choose(seed, shape, kinds, nChoices, nParcels) {
    return K.search(seed, r => {
      const g = machine(r, shape, kinds); if (!alive(g)) return null; const gs = gates(g), G = gs.length; if (G > 1 && new Set(gs.map(x => JSON.stringify(x.rule))).size < G) return null;
      const opts = gs.map(x => x.rule), kindOf = j => kinds[j % kinds.length];
      const near = q => q.not ? q.not : q.op ? { op: q.op === 'and' ? 'or' : 'and', x: q.x } : null; const n0 = near(gs[0].rule); if (n0 && !opts.some(o => eq(o, n0)) && !(n0.op === 'and' && n0.x[0].a === n0.x[1].a)) opts.push(n0);
      for (let t = 0; t < 60 && opts.length < nChoices; t++) { const q = rule(r, kindOf(t)); if (!opts.some(o => eq(o, q))) opts.push(q); } if (opts.length < nChoices) return null;
      const byHouse = Array.from({ length: houses(g) }, (_, h) => r.shuffle(ALL.filter(p => drop(g, p).house === h))), ps = []; for (let k = 0; ps.length < nParcels && k < 18; k++) { const list = byHouse[k % byHouse.length]; if (list.length) ps.push(list.pop()); }
      const goal = ps.map(p => drop(g, p).house); let good = 0; const idx = opts.map((_, i) => i);
      const tryAll = (pickd) => { if (pickd.length === G) { const m = mapRules(g, x => opts[pickd[x.id]]); if (ps.every((p, i) => drop(m, p).house === goal[i])) good++; return; } for (const i of idx) if (!pickd.includes(i)) tryAll([...pickd, i]); }; tryAll([]); if (good !== 1) return null;
      return { kind: 'choose', g, parcels: r.shuffle(ps.map((p, i) => ({ p, h: goal[i] }))), choices: r.shuffle(opts) };
    });
  }
  /* which parcel came out of this house? */
  function which(seed, shape, kinds, n) {
    return K.search(seed, r => { const g = machine(r, shape, kinds); if (!alive(g)) return null; const h = r.int(0, houses(g) - 1), inn = ALL.filter(p => drop(g, p).house === h), out = ALL.filter(p => drop(g, p).house !== h); if (out.length < n - 1) return null; const a = r.pick(inn), o = r.shuffle(out).slice(0, n - 1); return { kind: 'which', g, house: h, parcels: r.shuffle([a, ...o]), good: a }; });
  }

  const make = function (m, i, set) {
    const s = `tube-${m}-${i}-${set}`, L = (...a) => a[i]; let p;
    if (m === 1) { p = predict(s, 1, ['one'], L(1, 2, 2, 3, 3, 4, 4, 5)); p.say = i === 0 ? 'Where will it land? Tap the house.' : 'Read the gate. Where does each one land?'; }
    if (m === 2) { p = choose(s, 1, ['one'], L(2, 3, 3, 4, 4, 5, 5, 6), L(2, 3, 4, 4, 5, 5, 6, 6)); p.say = i < 3 ? 'Pick a rule. Send every parcel home.' : 'Which rule sends every parcel home?'; }
    if (m === 3) { p = i % 2 === 0 ? predict(s, 1, ['not'], L(2, 0, 3, 0, 3, 0, 4, 0)) : choose(s, 1, ['not', 'one'], L(0, 3, 0, 4, 0, 5, 0, 6), L(0, 4, 0, 4, 0, 5, 0, 6)); p.say = i % 2 ? 'Pick a rule. Careful: some say not!' : 'This gate says not! Where do they land?'; }
    if (m === 4) { const k = i > 5 ? ['one', 'not'] : ['one']; p = [0, 1, 3, 6].includes(i) ? predict(s, 2, k, L(1, 3, 0, 4, 0, 0, 4, 0)) : choose(s, 2, k, L(0, 0, 3, 0, 4, 4, 0, 5), L(0, 0, 4, 0, 5, 6, 0, 6)); p.say = p.kind === 'predict' ? 'Two gates now. Where do they land?' : 'Two gates. Pick two rules.'; }
    if (m === 5) { const k = L('and', 'or', 'and', 'or', 'and', 'or', 'and', 'or'); p = [0, 1, 4, 5].includes(i) ? predict(s, 1, [k], L(2, 2, 0, 0, 4, 4, 0, 0)) : choose(s, 1, [k, 'one'], L(0, 0, 3, 3, 0, 0, 5, 5), L(0, 0, 5, 5, 0, 0, 6, 6)); p.say = p.kind === 'choose' ? 'Which rule sends every parcel home?' : k === 'and' ? 'And means both must be true.' : 'Or means one is enough.'; }
    if (m === 6) { p = i === 0 ? predict(s, 3, ['one'], 4) : i === 1 ? which(s, 2, ['one'], 4) : i === 2 ? choose(s, 2, ['one', 'not'], 5, 6) : i === 3 ? which(s, 2, ['or', 'not'], 5) : i === 4 ? choose(s, 1, ['and', 'or'], 6, 6) : i === 5 ? predict(s, 3, ['one', 'not', 'one'], 5) : i === 6 ? which(s, 3, ['one', 'not', 'one'], 5) : choose(s, 3, ['one'], 4, 7); p.say = { predict: 'Three gates! Where do they land?', which: 'Which parcel came to this house?', choose: i === 7 ? 'Three gates. Pick three rules.' : 'Pick the rules. Send every parcel home.' }[p.kind]; }
    const G = gates(p.g).length; p.why = p.kind === 'which' ? 'You followed the tubes backwards!' : G > 1 ? 'Every parcel is home. One gate at a time!' : p.g.rule.op === 'and' ? 'Both had to be true!' : p.g.rule.op === 'or' ? 'One was enough!' : p.g.rule.not ? 'Not turns yes into no!' : 'The gate asks. Yes or no?';
    p.hints = ['Ask the gate question out loud.', 'Look at the glowing one.']; return p;
  };

  const HUE = { red: '#F2584B', blue: '#2F7DE1', yellow: '#FFC629' };
  const parcel = p => { const f = HUE[p.c], b = p.s === 'box' ? `<rect x="8" y="10" width="48" height="46" rx="6" fill="${f}"/>` : p.s === 'ball' ? `<circle cx="32" cy="33" r="25" fill="${f}"/>` : `<path d="M32 6 60 56H4Z" fill="${f}"/>`; return `${b}${p.s === 'box' ? '<path d="M16 19v10" stroke="#fff" stroke-width="5" opacity=".6"/>' : p.s === 'ball' ? '<path d="M16 28q3-9 11-12" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>' : ''}${p.t ? `<path transform="translate(${p.s === 'tent' ? '18 25' : '17 18'}) scale(1.22)" d="m12 1 3.2 7 7.8.8-5.8 5.2 1.6 7.700L12 17.700l-6.8 4 1.6-7.700L1 8.8 8.8 8Z" fill="#fff" stroke-width="2.6"/>` : ''}`; };
  K.parcelArt = parcel; K.parcel = p => `<svg viewBox="0 0 64 62" class="parcel" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${parcel(p)}</g></svg>`;
  /* the picture of a rule, 64 wide: a splash of colour, an outline shape or a star */
  const icon = r => r.a === 'c' ? `<path d="M32 6c9-6 15 4 18 9 9 1 11 12 6 18 4 9-4 17-12 16-5 9-17 9-22 1-9 2-17-6-13-15C1 29 4 17 13 16 16 8 24 1 32 6Z" fill="${HUE[r.v]}"/>` : r.a === 's' ? (r.v === 'box' ? '<rect x="9" y="11" width="46" height="44" rx="5" fill="#E9E4F5"/>' : r.v === 'ball' ? '<circle cx="32" cy="33" r="24" fill="#E9E4F5"/>' : '<path d="M32 7 59 55H5Z" fill="#E9E4F5"/>') : '<path transform="translate(2 2) scale(2.5)" d="m12 1 3.2 7 7.8.8-5.8 5.2 1.6 7.700L12 17.700l-6.8 4 1.6-7.700L1 8.8 8.8 8Z" fill="#fff" stroke-width="1.7"/>';
  K.ruleArt = function (r) {      /* returns {w, svg}, 64 high */
    if (r.not) { const q = K.ruleArt(r.not); return { w: q.w, svg: `${q.svg}<path d="M4 4 60 60" stroke="#fff" stroke-width="15"/><path d="M4 4 60 60" stroke="#D9263E" stroke-width="8"/>` }; }
    if (r.op) { const a = K.ruleArt(r.x[0]), b = K.ruleArt(r.x[1]); return { w: 190, svg: `${a.svg}<text x="95" y="35" class="op" font-size="${r.op === 'and' ? 27 : 32}">${r.op}</text><g transform="translate(126 0)">${b.svg}</g>` }; }
    return { w: 64, svg: icon(r) };
  };
  K.ruleSvg = r => { const q = K.ruleArt(r); return `<svg viewBox="-4 -4 ${q.w + 8} 70" class="rulei" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${q.svg}</g></svg>`; };
  const wall = `<path d="M-300 430h1500v120H-300Z" fill="#E8A93A"/>`, panel = inner => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round">${inner}</g></svg>`;
  const at = (p, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke-width="4">${parcel(p)}</g>`, tube = d => `<path d="${d}" fill="none" stroke-width="92"/><path d="${d}" fill="none" stroke="#BDEFF5" stroke-width="80"/>`;
  K.apps.app4 = {
    id: 'app4', dir: 'app4-tube-post', name: 'Tube Post', hat: 'post', badge: 'Gate Keeper!', idea: 'If and else: making choices', nextApp: { dir: 'app5-bug-bakery', name: 'Bug Bakery' }, make, drop, gates, houses, mapRules, ruleText, nameOf, yes, ALL, HOUSE,
    comic: [
      { bg: '#FFE49B', text: 'Parcels, parcels, parcels! Where do they go?', art: () => panel(`${wall}${at({ c: 'red', s: 'box', t: 0 }, 90, 300, 2.3)}${at({ c: 'blue', s: 'ball', t: 1 }, 640, 290, 2.4)}${at({ c: 'yellow', s: 'tent', t: 0 }, 560, 350, 1.7, -8)}${at({ c: 'yellow', s: 'box', t: 1 }, 730, 330, 1.7, 6)}${K.coo({ hat: 'post', mood: 'oops', at: 'x="310" y="190" width="216" height="260"' })}`) },
      { bg: '#FFD76E', text: 'The gate asks a question. Yes or no?', art: () => panel(`${wall}${tube('M560-40V190Q560 260 440 290T320 540M560 190Q560 260 680 290T800 540')}<circle cx="560" cy="210" r="92" fill="#fff"/><g transform="translate(507 160) scale(1.65)" stroke-width="4">${icon({ a: 'c', v: 'red' })}</g>${at({ c: 'red', s: 'box', t: 0 }, 526, 20, 1.1)}`) },
      { bg: '#FFE49B', text: 'Set the gates. Send each parcel home!', art: () => panel(`${wall}${K.coo({ hat: 'post', mood: 'cheer', at: 'x="210" y="180" width="218" height="262"' })}<path d="M560 300h210v140H560Z" fill="#fff"/><path d="M530 306 665 190l135 116Z" fill="#F2584B"/><path d="M630 440v-80h70v80" fill="#8A5A33"/>${at({ c: 'blue', s: 'ball', t: 1 }, 470, 360, 1.3)}`) }],
    missions: [
      { name: 'Which Way?', skill: 'Follow an if and else rule', cheer: 'Great guessing!', pic: () => K.parcel({ c: 'red', s: 'box', t: false }), rule: { title: 'If... else!', text: 'If the answer is yes, go this way. Else, go the other way.', pic: () => `<b class="big">If</b>${K.ruleSvg({ a: 'c', v: 'red' })}<b class="big">go ✓</b><b class="big">else ✗</b>` } },
      { name: 'Set the Gate', skill: 'Choose the rule that sorts the parcels', cheer: 'Gate set!', pic: () => K.ruleSvg({ a: 'c', v: 'blue' }), rule: { title: 'Find what is the same!', text: 'What do all the yes parcels share? That is the rule.', pic: () => `${[{ c: 'blue', s: 'box' }, { c: 'blue', s: 'tent' }, { c: 'blue', s: 'ball', t: true }].map(K.parcel).join('')}<b class="big">→</b>${K.ruleSvg({ a: 'c', v: 'blue' })}` } },
      { name: 'Not!', skill: 'Use a rule that says not', cheer: 'Not bad at all!', pic: () => K.ruleSvg({ not: { a: 's', v: 'ball' } }), rule: { title: 'Not flips it!', text: 'Not red means every colour but red.', pic: () => `${K.ruleSvg({ not: { a: 'c', v: 'red' } })}<b class="big">→</b>${[{ c: 'blue', s: 'box' }, { c: 'yellow', s: 'ball' }].map(K.parcel).join('')}` } },
      { name: 'Two Gates', skill: 'Follow one choice after another', cheer: 'Tube master!', pic: K => `<svg viewBox="0 0 64 64"><g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"><path d="M32 6v10M32 16 14 34v22M32 16l18 18M50 34 38 56M50 34l10 22"/></g><circle cx="32" cy="16" r="8" fill="#FFC629" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="34" r="8" fill="#F2584B" stroke="${INK}" stroke-width="4"/></svg>`, rule: { title: 'One gate, then the next!', text: 'Ask the first question. Then go down and ask again.', pic: () => `${K.ruleSvg({ a: 'c', v: 'red' })}<b class="big">✗ then</b>${K.ruleSvg({ a: 's', v: 'ball' })}<b class="big">?</b>` } },
      { name: 'And, Or', skill: 'Join two rules with and, or', cheer: 'Super sorter!', pic: () => `<b class="times">and</b>`, rule: { title: 'And needs both!', text: 'Or needs just one. And needs both to be true.', pic: () => `${K.ruleSvg({ op: 'and', x: [{ a: 'c', v: 'red' }, { a: 't', v: true }] })}<b class="big">→</b>${K.parcel({ c: 'red', s: 'box', t: true })}` } },
      { name: 'Rush Hour', boss: true, skill: 'Mixed challenge with up to three gates', pic: () => K.parcel({ c: 'yellow', s: 'tent', t: true }) }],
    describe(p) {
      const m = g => typeof g === 'object' ? `(if ${ruleText(g.rule)}: ${m(g.yes)}, else: ${m(g.no)})` : `house ${g + 1}`, blank = g => typeof g === 'object' ? `(gate ${g.id + 1}: yes → ${blank(g.yes)}, no → ${blank(g.no)})` : `house ${g + 1}`;
      if (p.kind === 'predict') return { q: `Machine: ${m(p.g)}. Where do these land: ${p.parcels.map(nameOf).join('; ')}?`, a: p.parcels.map((x, i) => `${nameOf(x)} → house ${p.ans[i] + 1}`).join('; '), why: 'Ask each gate its question from the top down. Houses are numbered from the left.' };
      if (p.kind === 'which') return { q: `Machine: ${m(p.g)}. Which of these lands in house ${p.house + 1}: ${p.parcels.map(nameOf).join('; ')}?`, a: nameOf(p.good), why: 'Test each parcel, or work backwards from the house. Only this one fits.' };
      return { q: `Machine: ${blank(p.g)}. Parcels: ${p.parcels.map(x => `${nameOf(x.p)} → house ${x.h + 1}`).join('; ')}. Rules to choose from: ${p.choices.map(ruleText).join('; ')}.`, a: gates(p.g).map(g => `Gate ${g.id + 1}: ${ruleText(g.rule)}`).join('; '), why: 'Look for what the parcels on the yes side share and the others do not. No other choice sends every parcel home.' };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
