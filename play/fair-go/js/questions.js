/* Fair Go! Every question, hint, answer and explanation. No screen code here, so Node can test it.
   F.stops            the 11 stops on the map
   F.makeSet(s, set)  the questions of stop s. The same set number always gives the same questions
   F.diagnose(q, step, values)  what a wrong answer tells us */
(function (root) {
  'use strict';
  const F = root.Fair = root.Fair || {};
  const IT = F.itemNames = {
    mango: ['mango', 'mangoes'], lam: ['lamington', 'lamingtons'], pie: ['pie', 'pies'], shell: ['shell', 'shells'], snag: ['sausage', 'sausages'],
    bickie: ['biscuit', 'biscuits'], berry: ['strawberry', 'strawberries'], footy: ['footy', 'footies'], lolly: ['lolly', 'lollies'], gumnut: ['gumnut', 'gumnuts'], pancake: ['pancake', 'pancakes'], plant: ['plant', 'plants'], choc: ['square', 'squares'], friend: ['friend', 'friends']
  };
  const FOOD = ['mango', 'lam', 'pie', 'snag', 'bickie', 'berry', 'lolly'], THINGS = ['shell', 'gumnut', 'footy', 'mango', 'bickie', 'lolly', 'berry'];
  const P = (it, n) => n + ' ' + IT[it][n === 1 ? 0 : 1], many = it => IT[it][1], times = (n, w) => n + ' ' + w + (n === 1 ? '' : /[sx]$/.test(w) ? 'es' : 's');
  const HOLD = { bag: 'bag', box: 'box', boat: 'boat', plate: 'friend', truck: 'truck' };
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  /* a division fact with no leftovers, inside a limit */
  const fact = (r, ks, qs, max = 999, min = 0) => { for (let t = 0; t < 300; t++) { const k = r.pick(ks), q = r.pick(qs); if (k * q <= max && k * q >= min) return { k, q, n: k * q }; } return { k: ks[0], q: qs[0], n: ks[0] * qs[0] }; };
  const minus = (n, k, q) => q <= 6 ? n + ' − ' + Array(q).fill(k).join(' − ') + ' = 0' : `take away ${k}, ${q} times`;

  /* ---------- the makers. Each gives one question ---------- */
  const M = {};

  /* sharing between friends */
  M.share = (r, lv, mode = 'do') => {
    const f = lv === 'easy' ? fact(r, [2, 3], [2, 3, 4], 12, 6) : lv === 'medium' ? fact(r, [3, 4, 5], [2, 3, 4, 5], 20, 10) : fact(r, [3, 4, 5, 6], [3, 4, 5, 6, 7, 8], 36, 18), item = r.pick(FOOD);
    return { kind: 'board', type: 'plate', mode, item, ...f, cons: f.k, per: f.q, say: mode === 'do' ? `Share ${P(item, f.n)} between ${f.k} friends. Be fair!` : `${P(item, f.n)}. ${f.k} friends. How many each?`,
      steps: [{ ask: 'How many does each friend get?', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: ['Give one to everyone. Then go around again.', `One time around uses ${f.k}. How many times can you go around?`],
      why: `${f.k} friends get ${f.q} each. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`Give 1 to each friend. That uses ${f.k}.`, `Go around ${f.q} times: ${f.q} × ${f.k} = ${f.n}, so nothing is left.`, `Each friend gets ${f.q}.`] };
  };
  M.predict = (r, lv) => M.share(r, lv, 'predict');
  /* plates that are not fair yet */
  M.fix = (r, lv) => {
    const f = lv === 'easy' ? { k: 2, q: r.int(3, 5) } : lv === 'medium' ? { k: 3, q: r.int(3, 5) } : { k: r.pick([4, 5]), q: r.int(3, 5) }; f.n = f.k * f.q; const item = r.pick(FOOD), c = Array(f.k).fill(f.q);
    for (let t = 0, need = lv === 'easy' ? r.int(1, 2) : r.int(2, 3); t < need || c.every(v => v === f.q); t++) { const a = r.int(0, f.k - 1), b = (a + r.int(1, f.k - 1)) % f.k; if (c[a] > 1) { c[a]--; c[b]++; } }
    return { kind: 'board', type: 'plate', mode: 'do', fix: true, item, ...f, cons: f.k, per: f.q, counts: c, say: `Not fair! Move the ${many(item)} so all plates match.`,
      steps: [{ ask: 'How many on each plate now?', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: ['Take from the fullest plate. Give to the emptiest plate.', `There are ${f.n} in all. Every plate must have the same.`],
      why: `Now ${f.k === 2 ? 'both' : 'all ' + f.k} plates have ${f.q}. That is a fair go!`, sol: [`The plates start with ${c.join(', ')}. That is ${f.n} in all.`, `Move from the fullest plate to the emptiest until they match.`, `${f.n} shared between ${f.k} plates is ${f.q} each.`] };
  };
  /* more friends turn up */
  M.more = r => {
    const L = []; for (const n of [12, 18, 20, 24, 30, 36]) for (let a = 2; a <= 5; a++) for (let b = a + 1; b <= 6; b++) if (n % a === 0 && n % b === 0 && n / b > 1) L.push([n, a, b]);
    const [n, a, b] = r.pick(L), item = r.pick(FOOD), q = n / b, add = b - a;
    return { kind: 'board', type: 'plate', mode: 'predict', item, n, k: b, q, cons: b, per: q, say: `${a} friends get ${n / a} ${many(item)} each. ${add === 1 ? 'One more friend comes' : add + ' more friends come'}! How many each now?`,
      steps: [{ ask: 'How many each now?', eq: [n, '÷', b, '=', '?'], ans: [q] }], old: [a, n / a],
      hints: [`Put them all back first. ${a} times ${n / a} makes ${n}.`, `Now share ${n} between ${b} friends.`],
      why: `More friends, so less each. ${n} ÷ ${b} = ${q}.`, sol: [`At first ${a} friends have ${n / a} each, so there are ${a} × ${n / a} = ${n}.`, `Now there are ${b} friends. ${n} ÷ ${b} = ${q}.`, 'The food is the same but there are more friends, so each one gets less.'] };
  };

  /* making groups */
  M.bag = (r, lv, mode = 'do', type = 'bag') => {
    const f = lv === 'easy' ? fact(r, [2, 3, 5], [2, 3, 4], 15, 6) : lv === 'medium' ? fact(r, [3, 4, 5, 6], [3, 4, 5], 24, 12) : fact(r, [4, 5, 6, 8, 10], [3, 4, 5, 6], 40, 20), item = r.pick(THINGS);
    return { kind: 'board', type, mode, item, ...f, cons: f.q, per: f.k, say: mode === 'do' ? `${P(item, f.n)}. Put ${f.k} in each ${type}.` : `${P(item, f.n)}. ${f.k} go in each ${type}. How many ${type}s?`,
      steps: [{ ask: `How many ${type}s did you fill?`, eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: [`Fill one ${type} with ${f.k}. Then start a new one.`, `Count by ${f.k}s until you get to ${f.n}.`],
      why: `${f.q} ${type}s of ${f.k} make ${f.n}. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`Count by ${f.k}s: ${range(1, f.q).map(i => i * f.k).join(', ')}.`, `That is ${f.q} jumps, so ${f.q} ${type}s.`, `${f.n} ÷ ${f.k} = ${f.q}.`] };
  };
  M.bagp = (r, lv) => M.bag(r, lv, 'predict');
  /* which makes more? */
  M.cmpbag = (r, lv) => {
    const L = []; for (const n of lv === 'hard' ? [24, 30, 36, 40] : [12, 18, 20, 24]) for (let a = 2; a <= 6; a++) for (let b = a + 1; b <= 10; b++) if (n % a === 0 && n % b === 0 && n / b > 1 && n / a <= 12) L.push([n, a, b]);
    const [n, a, b] = r.pick(L), item = r.pick(THINGS), more = r.chance(.6), o = r.shuffle([a, b]), ans = o.indexOf(more ? a : b);
    return { kind: 'pick', item, n, k: a, q: n / a, sig: `cmp${n}/${a}/${b}`, say: `${P(item, n)}. Which way makes ${more ? 'more' : 'fewer'} bags?`, opts: o.map(g => ({ t: `${g} in each bag`, n, k: g, by: 'group' })), ans,
      hints: ['Big bags or small bags: which run out of things sooner?', `Try it: count by ${a}s to ${n}. Then count by ${b}s.`],
      why: `${n} ÷ ${a} = ${n / a}. ${n} ÷ ${b} = ${n / b}. Smaller groups make more bags.`, sol: [`${a} in each bag: ${n} ÷ ${a} = ${n / a} bags.`, `${b} in each bag: ${n} ÷ ${b} = ${n / b} bags.`, 'The smaller the group, the more groups you can make.'],
      miss: { tag: 'Mixed up size of group and number of groups', msg: more ? 'Bigger bags use things up faster. So there are fewer bags.' : 'Small bags need lots of bags. Look for the other way.' } };
  };

  /* hopping back to zero */
  M.hop = (r, lv, mode = 'do') => {
    const f = lv === 'easy' ? fact(r, [2, 3, 5], [2, 3, 4, 5], 15, 6) : lv === 'medium' ? fact(r, [3, 4, 5, 6], [3, 4, 5, 6], 24, 12) : fact(r, [5, 6, 7, 8, 9], [3, 4, 5, 6], 45, 24);
    return { kind: 'hop', mode, ...f, say: mode === 'do' ? `Start at ${f.n}. Hop back ${f.k} each time until you are home.` : `Quo is at ${f.n}. Every hop is ${f.k}. How many hops to get home?`,
      steps: [{ ask: 'How many hops did it take?', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: [`Take away ${f.k}. Then take away ${f.k} again.`, `The first hop lands on ${f.n - f.k}.`],
      why: `${f.q} hops of ${f.k}. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`Take away ${f.k} again and again: ${minus(f.n, f.k, f.q)}.`, `That is ${f.q} hops.`, `${f.n} ÷ ${f.k} = ${f.q}.`] };
  };
  M.hopp = (r, lv) => M.hop(r, lv, 'predict');
  M.hopsize = (r, lv) => {
    const f = lv === 'hard' ? fact(r, [4, 5, 6], [5, 6, 7, 8, 9], 48, 24) : fact(r, [2, 3, 4, 5], [2, 3, 4, 5, 6], 24, 8);
    return { kind: 'hop', mode: 'size', ...f, sig: 'size' + f.n + '/' + f.k, say: `Get home from ${f.n} in ${f.k} hops. All hops match. How long is each hop?`,
      steps: [{ ask: 'Pick a hop size. Then press Go.', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: ['Try one size. Did Quo stop too soon or go too far?', `${f.k} hops must use up all ${f.n}. Share ${f.n} between ${f.k} hops.`],
      why: `${f.k} hops of ${f.q} make ${f.n}. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`Share the ${f.n} steps between ${f.k} hops.`, `${f.k} × ${f.q} = ${f.n}, so each hop is ${f.q} long.`] };
  };
  M.land = (r, lv) => {
    for (;;) { const n = lv === 'hard' ? r.pick([21, 24, 25, 27, 28, 32, 35]) : r.pick([9, 10, 14, 15, 16]), S = range(2, 9).filter(v => v < n), yes = S.filter(v => n % v === 0), no = S.filter(v => n % v && n / v < 9); if (!yes.length || no.length < 2) continue;
      const a = r.pick(yes), o = r.shuffle([a, ...r.shuffle(no).slice(0, 2)]);
      return { kind: 'hop', mode: 'land', n, k: a, q: n / a, sig: 'land' + n, say: `Quo is at ${n}. Which hop lands right on home?`, opts: o.map(g => ({ t: `Hops of ${g}`, k: g })), ans: o.indexOf(a),
        hints: ['Home is zero. Count back and see where you stop.', `Count by each number. Which one says ${n}?`],
        why: `${n / a} hops of ${a} make ${n}. ${n} ÷ ${a} = ${n / a}, with none left.`, sol: o.map(g => n % g ? `Hops of ${g}: ${range(1, Math.floor(n / g)).map(i => i * g).join(', ')}. Then ${n % g} still to go.` : `Hops of ${g}: ${range(1, n / g).map(i => i * g).join(', ')}. That lands on home.`),
        miss: { tag: 'Chose a hop that misses zero', msg: 'That hop does not land on home.' } }; }
  };

  /* rows and columns */
  M.rows = (r, lv) => {
    const f = lv === 'easy' ? fact(r, [2, 3], [3, 4, 5], 15, 6) : fact(r, [3, 4, 5], [4, 5, 6, 7], 30, 15);
    return { kind: 'rows', mode: 'do', item: 'plant', ...f, say: `Plant ${f.n} in ${f.k} rows. Pull the arrow.`,
      steps: [{ ask: 'How many plants in each row?', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: [`Every pull adds 1 to each row. That is ${f.k} more plants.`, `Stop when you have ${f.n} plants.`],
      why: `${f.k} rows of ${f.q} make ${f.n}. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`${f.k} rows with ${f.q} in each row is ${f.k} × ${f.q} = ${f.n}.`, `So ${f.n} ÷ ${f.k} = ${f.q}.`] };
  };
  M.turn = (r, lv) => {
    let f; do f = lv === 'hard' ? fact(r, [3, 4, 5, 6], [6, 7, 8, 9], 48, 24) : fact(r, [2, 3, 4, 5], [3, 4, 5, 6], 30, 10); while (f.k === f.q);
    return { kind: 'rows', mode: 'turn', item: 'plant', n: f.n, k: f.q, q: f.k, sig: 'turn' + f.n + '/' + f.q, say: `${f.n} ÷ ${f.k} = ${f.q}. Turn the garden. What is ${f.n} ÷ ${f.q}?`,
      steps: [{ ask: `Now there are ${f.q} rows. How many in each row?`, eq: [f.n, '÷', f.q, '=', '?'], ans: [f.k] }],
      hints: ['Press Turn. The rows go down and the columns go across.', `Now there are ${f.q} rows. Count one row.`],
      why: `Same plants, two facts. ${f.n} ÷ ${f.k} = ${f.q} and ${f.n} ÷ ${f.q} = ${f.k}.`, sol: [`The garden has ${f.k} rows of ${f.q}. Turned, it has ${f.q} rows of ${f.k}.`, `No plants came or went, so ${f.n} ÷ ${f.q} = ${f.k}.`] };
  };
  M.cover = (r, lv) => {
    const f = lv === 'hard' ? fact(r, [4, 5, 6], [5, 6, 7, 8, 9], 48, 28) : fact(r, [2, 3, 4, 5], [4, 5, 6], 25, 12);
    return { kind: 'rows', mode: 'cover', item: 'plant', ...f, say: `${f.n} plants in ${f.k} rows. A sheet hides some. How many in each row?`,
      steps: [{ ask: 'How many in each row?', eq: [f.n, '÷', f.k, '=', '?'], ans: [f.q] }],
      hints: [`You can see 1 plant in each row. That is ${f.k} plants.`, `Count by ${f.k}s until you get to ${f.n}. How many counts?`],
      why: `${f.k} rows of ${f.q} make ${f.n}. ${f.n} ÷ ${f.k} = ${f.q}.`, sol: [`Each column has ${f.k} plants. Count by ${f.k}s: ${range(1, f.q).map(i => i * f.k).join(', ')}.`, `That is ${f.q} columns, so each row has ${f.q}.`] };
  };

  /* half, and half again */
  M.halve = (r, lv, t) => {
    const cut = t || (lv === 'easy' ? 1 : lv === 'medium' ? 2 : 3), k = 2 ** cut, q = lv === 'easy' ? r.int(3, 8) : cut === 1 ? r.int(9, 20) : cut === 2 ? (lv === 'hard' ? r.int(9, 15) : r.int(3, 8)) : r.int(2, 6), n = k * q;
    const mid = []; for (let i = 1, v = n; i <= cut; i++) { mid.push(`Half of ${v} is ${v / 2}.`); v /= 2; }
    return { kind: 'halve', cuts: cut, item: 'choc', n, k, q, say: cut === 1 ? `This block has ${n} squares. Cut it in half.` : cut === 2 ? `${n} squares. Cut in half. Then cut in half again.` : `${n} squares. Cut in half three times.`,
      steps: [{ ask: `How many squares in each piece?`, eq: [n, '÷', k, '=', '?'], ans: [q] }],
      hints: ['Slide the cutter to the middle. Both sides must match.', mid[0]], why: cut === 1 ? `Half of ${n} is ${q}. ${n} ÷ 2 = ${q}.` : `${mid.join(' ')} ${n} ÷ ${k} = ${q}.`, sol: [...mid, `${cut === 1 ? 'One cut makes 2' : cut === 2 ? 'Two halvings make 4' : 'Three halvings make 8'} equal pieces, so ${n} ÷ ${k} = ${q}.`] };
  };
  M.halve1 = (r, lv) => M.halve(r, lv, 1); M.halve2 = (r, lv) => M.halve(r, lv, 2);

  /* the machine that multiplies, run backwards */
  M.machine = (r, lv) => {
    const b = lv === 'easy' ? r.pick([2, 5, 10]) : lv === 'medium' ? r.pick([3, 4]) : r.pick([6, 7, 8, 9]), a = lv === 'easy' ? r.int(2, 6) : r.int(3, 9), n = a * b, hard = lv === 'hard';
    return { kind: 'machine', mode: hard ? 'predict' : 'do', n, k: b, q: a, say: hard ? `${n} came out of the × ${b} machine. What went in?` : `Find the number that makes ${n} come out.`,
      steps: [{ ask: hard ? 'What went in?' : 'Set the number. Pull the lever.', eq: [n, '÷', b, '=', '?'], ans: [a] }],
      hints: [`What times ${b} makes ${n}?`, n > b * 5 ? `5 times ${b} is ${5 * b}. Go up from there.` : `Count by ${b}s to ${n}.`],
      why: `${a} × ${b} = ${n}, so ${n} ÷ ${b} = ${a}.`, sol: [`Think: what number times ${b} makes ${n}?`, `${a} × ${b} = ${n}, so ${a} went in.`, `Running the machine backwards is dividing: ${n} ÷ ${b} = ${a}.`] };
  };
  M.family = (r, lv) => {
    let f; do f = lv === 'easy' ? fact(r, [2, 3, 5], [3, 4, 5, 6], 20, 6) : lv === 'medium' ? fact(r, [3, 4, 5], [4, 6, 7, 8], 40, 12) : fact(r, [6, 7, 8], [6, 7, 8, 9], 72, 40); while (f.k === f.q);
    const { k, q, n } = f; return { kind: 'family', n, k, q, sig: 'fam' + n + '/' + k, say: 'Three numbers make four facts. Fill the gaps!',
      facts: [[k, '×', q, '=', '?', n], [q, '×', k, '=', '?', n], [n, '÷', k, '=', '?', q], [n, '÷', q, '=', '?', k]],
      hints: [`${k} rows of ${q}. How many dots in all?`, 'The biggest number goes first when you divide.'],
      why: `${k}, ${q} and ${n} are a fact family.`, sol: [`${k} × ${q} = ${n} and ${q} × ${k} = ${n}.`, `${n} ÷ ${k} = ${q} and ${n} ÷ ${q} = ${k}.`] };
  };
  M.special = r => {
    const w = r.pick(['one', 'self', 'zero']), n = w === 'zero' ? 0 : r.int(4, 8), k = w === 'one' ? 1 : w === 'self' ? n : r.int(2, 5), q = n / k, item = r.pick(FOOD);
    return { kind: 'board', type: 'plate', mode: 'predict', item, n, k, q, cons: k, per: Math.max(q, 1), sig: w, say: `${n ? P(item, n) : 'Zero ' + many(item)}. ${k === 1 ? 'Just 1 friend' : k + ' friends'}. How many each?`,
      steps: [{ ask: 'How many each?', eq: [n, '÷', k, '=', '?'], ans: [q] }], hints: ['Share them out in your head.', w === 'one' ? 'Nobody else is here. One friend gets them all.' : w === 'self' ? 'There is just enough to go around once.' : 'The plate is empty. There is nothing to share.'],
      why: w === 'one' ? `One friend gets them all. ${n} ÷ 1 = ${n}.` : w === 'self' ? `One each! ${n} ÷ ${n} = 1.` : `Nothing to share, so 0 each. 0 ÷ ${k} = 0.`,
      sol: [w === 'one' ? 'Any number shared with 1 friend stays the same.' : w === 'self' ? 'When there are as many friends as things, each gets 1.' : 'Zero shared with anyone is still zero.', `${n} ÷ ${k} = ${q}.`] };
  };

  /* leftovers for Remi */
  const withLeft = (r, lv) => { for (;;) { const k = lv === 'easy' ? r.int(2, 4) : lv === 'medium' ? r.int(3, 5) : r.int(4, 7), q = lv === 'easy' ? r.int(2, 4) : lv === 'medium' ? r.int(3, 5) : r.int(3, 6), l = r.int(1, k - 1), n = k * q + l; if (n <= (lv === 'easy' ? 14 : lv === 'medium' ? 24 : 38)) return { n, k, q, r: l }; } };
  const REMI = l => l === 1 ? 'Remi gets 1.' : `Remi gets ${l}.`;
  M.left = (r, lv, mode = 'do') => {
    const f = withLeft(r, lv), item = r.pick(FOOD);
    return { kind: 'board', type: 'plate', mode, remi: true, item, ...f, cons: f.k, per: f.q, say: mode === 'do' ? `Share ${P(item, f.n)} between ${f.k} friends. Remi gets the leftovers.` : `${P(item, f.n)}. ${f.k} friends. How many each, and how many for Remi?`,
      steps: [{ ask: 'How many each? How many for Remi?', eq: [f.n, '÷', f.k, '=', '?', 'r', '?'], ans: [f.q, f.r] }],
      hints: ['Go around until there are not enough for everyone.', `${f.k} times ${f.q} is ${f.k * f.q}. What is left from ${f.n}?`],
      why: `${f.q} each and ${f.r} left over. ${f.n} ÷ ${f.k} = ${f.q} remainder ${f.r}.`, sol: [`${f.k} × ${f.q} = ${f.k * f.q}. That is as close to ${f.n} as we can get without going over.`, `${f.n} − ${f.k * f.q} = ${f.r}, so ${f.r} left over.`, `${f.r} is less than ${f.k}, so there is not enough to go around again.`] };
  };
  M.leftp = (r, lv) => M.left(r, lv, 'predict');
  M.leftbag = (r, lv, mode = 'do') => {
    const f = withLeft(r, lv), item = r.pick(THINGS);
    return { kind: 'board', type: 'bag', mode, remi: true, item, ...f, cons: f.q, per: f.k, sig: 'lb' + f.n + '/' + f.k, say: mode === 'do' ? `${P(item, f.n)}. Put ${f.k} in each bag. Remi gets the leftovers.` : `${P(item, f.n)}. ${f.k} in each bag. How many bags, and how many for Remi?`,
      steps: [{ ask: 'How many full bags? How many for Remi?', eq: [f.n, '÷', f.k, '=', '?', 'r', '?'], ans: [f.q, f.r] }],
      hints: ['A bag must be full. What is left goes to Remi.', `Count by ${f.k}s. Stop before you pass ${f.n}.`],
      why: `${times(f.q, 'bag')} and ${f.r} left over. ${f.n} ÷ ${f.k} = ${f.q} remainder ${f.r}.`, sol: [`Count by ${f.k}s: ${range(1, f.q).map(i => i * f.k).join(', ')}. One more would pass ${f.n}.`, `That is ${times(f.q, 'bag')}. ${f.n} − ${f.k * f.q} = ${f.r} left over.`] };
  };
  M.leftbagp = (r, lv) => M.leftbag(r, lv, 'predict');
  M.noleft = (r, lv) => {
    const k = lv === 'hard' ? r.pick([4, 6, 7]) : r.pick([3, 4, 5]), a = k * r.int(2, lv === 'hard' ? 6 : 5), near = r.shuffle([a - 2, a - 1, a + 1, a + 2, a + 3].filter(v => v % k && v > k)).slice(0, 2), o = r.shuffle([a, ...near]);
    return { kind: 'pick', item: r.pick(FOOD), n: a, k, q: a / k, sig: 'nl' + a + '/' + k, say: `${k} friends share. Which number leaves nothing for Remi?`, opts: o.map(v => ({ t: String(v), n: v, k, by: 'share' })), ans: o.indexOf(a),
      hints: [`Count by ${k}s. Which number do you say?`, `${range(1, a / k - 1).map(i => i * k).slice(-3).join(', ')}, and then?`],
      why: `${a} ÷ ${k} = ${a / k}, with none left over.`, sol: o.map(v => `${v} ÷ ${k} = ${Math.floor(v / k)}${v % k ? ' remainder ' + v % k : ', nothing left over'}.`), miss: { tag: 'Did not spot a number in the counting pattern', msg: 'That one leaves some for Remi. Look at the groups.' } };
  };
  M.wheel = (r, lv) => {
    const k = lv === 'hard' ? r.int(4, 8) : r.int(3, 5);
    return { kind: 'wheel', n: 4 * k, k, q: k - 1, item: r.pick(FOOD), sig: 'wh' + k, say: `${k} friends share. What is the most Remi can ever get?`, steps: [{ ask: 'What is the most that can be left over?', eq: ['most left over', '=', '?'], ans: [k - 1] }],
      hints: ['Slide the number. Watch Remi’s pile go up and down.', `If ${k} were left over, everyone could have one more.`],
      why: `The most is ${k - 1}. With ${k} left, everyone gets one more!`, sol: [`If there were ${k} left over, each of the ${k} friends could take one more.`, `So the remainder is always less than ${k}. The most is ${k - 1}.`] };
  };

  /* what do we do with the leftovers? */
  M.up = (r, lv, mode = lv === 'hard' ? 'predict' : 'do') => {
    const f = withLeft(r, lv), T = r.pick(['boat', 'boat', 'box']), item = T === 'boat' ? 'friend' : r.pick(['mango', 'shell', 'footy']), ans = f.q + 1;
    return { kind: 'board', type: T, mode, item, ...f, how: 'up', cons: ans, per: f.k, sig: 'up' + f.n + '/' + f.k, say: T === 'boat' ? `${f.n} friends want to go. Each boat holds ${f.k}. How many boats?` : `Pack all ${P(item, f.n)}. Each box holds ${f.k}. How many boxes?`,
      steps: [{ ask: T === 'boat' ? 'How many boats so nobody is left behind?' : 'How many boxes for all of them?', eq: [T === 'boat' ? 'boats' : 'boxes', '=', '?'], ans: [ans] }],
      hints: ['Everyone must fit. Even the last few.', `${f.q} full ones hold ${f.q * f.k}. Who is still waiting?`],
      why: `${f.q} full and one more for the last ${f.r}. We need ${ans}.`, sol: [`${f.n} ÷ ${f.k} = ${f.q} remainder ${f.r}.`, `${times(f.q, T)} hold ${f.q * f.k}. The other ${f.r} still need a place.`, `So we need one more: ${ans}.`] };
  };
  M.down = (r, lv, mode = lv === 'hard' ? 'predict' : 'do') => {
    const f = withLeft(r, lv), item = r.pick(['pie', 'lam', 'bickie', 'berry']);
    return { kind: 'board', type: 'box', mode, item, ...f, how: 'down', cons: f.q, per: f.k, sig: 'dn' + f.n + '/' + f.k, say: `${P(item, f.n)}. A box is full with ${f.k}. We sell only full boxes. How many can we sell?`,
      steps: [{ ask: 'How many full boxes?', eq: ['full boxes', '=', '?'], ans: [f.q] }],
      hints: ['A box with a gap is not full.', `Count by ${f.k}s. Stop before you pass ${f.n}.`],
      why: `${times(f.q, 'full box')}. The last ${f.r} cannot fill a box.`, sol: [`${f.n} ÷ ${f.k} = ${f.q} remainder ${f.r}.`, `The ${f.r} left over cannot fill a box, so we leave them out.`, `We can sell ${times(f.q, 'box')}.`] };
  };
  const FR = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾' }, low = (a, b) => { const g = (x, y) => y ? g(y, x % y) : x, d = g(a, b); return FR[a / d + '/' + b / d]; };
  M.cut = (r, lv) => {
    const [k, l] = lv === 'easy' ? [2, 1] : lv === 'medium' ? r.pick([[2, 1], [3, 1], [4, 1], [4, 2]]) : r.pick([[4, 1], [4, 2], [4, 3], [3, 1], [3, 2]]), q = r.int(1, lv === 'easy' ? 3 : k === 2 ? 6 : 3), n = k * q + l, a = q + low(l, k);
    const o = r.shuffle([a, String(q), String(q + 1)]);
    return { kind: 'board', type: 'plate', mode: 'cut', item: 'pancake', n, k, q, r: l, cons: k, per: q + l, sig: 'cut' + n + '/' + k, say: `${P('pancake', n)}. ${k} friends. Share every bit!`, opts: o.map(t => ({ t })), ans: o.indexOf(a), ask: 'How much does each friend get?',
      hints: ['Share the whole pancakes first. Then cut the leftovers.', `Cut each leftover pancake into ${k} equal parts.`],
      why: `${q} whole and ${low(l, k)} more. Each friend gets ${a}.`, sol: [`${n} ÷ ${k} = ${q} remainder ${l}.`, `Cut ${l === 1 ? 'the last pancake' : 'the last ' + l + ' pancakes'} into ${k} equal parts. Each friend gets ${l} of them, which is ${low(l, k)}.`, `So each friend gets ${a} pancakes.`],
      miss: { tag: 'Forgot to share the leftover pieces', msg: 'Look at one plate. Count the whole ones and the cut bits.' } };
  };

  /* bigger numbers with crates of ten */
  M.big = (r, lv) => {
    let k, q, n; for (;;) { if (lv === 'easy') { k = r.int(2, 4); const t = r.int(1, 3), o = r.int(1, 3); if (k * t > 9 || k * o > 9) continue; q = 10 * t + o; } else { k = lv === 'medium' ? r.int(2, 4) : r.int(3, 7); q = r.int(12, lv === 'medium' ? 19 : 28); if (Math.floor(k * q / 10) % k === 0) continue; } n = k * q; if (n <= (lv === 'medium' ? 60 : 98)) break; }
    return bigQ(r, n, k, q, 0);
  };
  M.bigleft = r => { for (;;) { const k = r.int(3, 5), q = r.int(11, 19), l = r.int(1, k - 1), n = k * q + l; if (n <= 80) return bigQ(r, n, k, q, l); } };
  function bigQ(r, n, k, q, l) {
    const T = Math.floor(n / 10), O = n % 10, t = Math.floor(T / k), lt = T % k, ones = lt * 10 + O, item = r.pick(['mango', 'berry', 'footy']);
    return { kind: 'board', type: 'truck', mode: 'do', tens: true, remi: l > 0, item, n, k, q, r: l, cons: k, per: t + Math.floor(ones / k), sig: 'big' + n + '/' + k, say: `Load ${n} ${many(item)} on ${k} trucks. Same on each!${l ? ' Remi gets the leftovers.' : ''}`,
      steps: [{ ask: l ? 'How many on each truck? How many for Remi?' : 'How many on each truck?', eq: [n, '÷', k, '=', '?', ...(l ? ['r', '?'] : [])], ans: l ? [q, l] : [q] }],
      hints: ['Share the crates of 10 first. Then share the ones.', lt ? 'Not enough crates to go around? Open one. It has 10 inside.' : `${T} crates between ${k} trucks. Then ${O} ones.`],
      why: `${t} ${t === 1 ? 'ten' : 'tens'} and ${q - 10 * t} ones each. ${n} ÷ ${k} = ${q}${l ? ' remainder ' + l : ''}.`,
      sol: [`${n} is ${T} tens and ${O} ones.`, `Share the tens: ${T} ÷ ${k} = ${t}${lt ? `, with ${lt} left. Open ${lt === 1 ? 'it' : 'them'}: ${lt * 10} + ${O} = ${ones} ones.` : '.'}`, `Share the ones: ${ones} ÷ ${k} = ${Math.floor(ones / k)}${l ? ', with ' + l + ' left over' : ''}.`, `${10 * t} + ${q - 10 * t} = ${q}.`] };
  }
  M.tens = (r, lv) => {
    const f = lv === 'hard' ? fact(r, [3, 4, 5, 6], [3, 4, 5, 6], 24, 12) : fact(r, [2, 3, 4], [2, 3], 9, 4), n = f.n * 10, q = f.q * 10, item = r.pick(['mango', 'berry', 'footy']);
    return { kind: 'board', type: 'truck', mode: 'predict', tens: true, item, n, k: f.k, q, cons: f.k, per: f.q, say: `${n} ${many(item)} in crates of 10. ${f.k} trucks. How many on each?`,
      steps: [{ ask: 'How many on each truck?', eq: [n, '÷', f.k, '=', '?'], ans: [q] }], hints: [`Forget the zero for now. ${f.n} crates, ${f.k} trucks.`, `${f.n} ÷ ${f.k} = ${f.q}. Every crate has 10 inside.`],
      why: `${f.n} tens ÷ ${f.k} = ${f.q} tens. ${n} ÷ ${f.k} = ${q}.`, sol: [`${n} is ${f.n} crates of 10.`, `${f.n} ÷ ${f.k} = ${f.q} crates on each truck.`, `${f.q} crates of 10 is ${q}.`] };
  };

  /* puzzles */
  M.friends = (r, lv) => {
    const f = lv === 'easy' ? fact(r, [3, 4, 5], [3, 4, 5], 20, 12) : fact(r, [4, 5, 6, 7], [4, 5, 6], 36, 20), item = r.pick(FOOD);
    return { kind: 'board', type: 'plate', mode: 'predict', hide: true, item, ...f, cons: f.q, per: f.k, sig: 'fr' + f.n + '/' + f.k, say: `${P(item, f.n)}. Everyone got ${f.k}. How many friends came?`, steps: [{ ask: 'How many friends?', eq: [f.n, '÷', '?', '=', f.k], ans: [f.q] }],
      hints: [`Make a group of ${f.k} for one friend. Then the next.`, `What times ${f.k} makes ${f.n}?`], why: `${f.q} friends with ${f.k} each make ${f.n}. ${f.n} ÷ ${f.q} = ${f.k}.`, sol: [`Take out groups of ${f.k}: ${range(1, f.q).map(i => i * f.k).join(', ')}.`, `That is ${f.q} groups, so ${f.q} friends.`] };
  };
  M.start = (r, lv) => {
    const f = lv === 'easy' ? fact(r, [2, 3, 4], [3, 4, 5], 20, 6) : fact(r, [3, 4, 5, 6], [3, 4, 5, 6], 36, 12), l = lv === 'easy' ? 0 : r.int(1, f.k - 1), item = r.pick(FOOD), n = f.n + l;
    return { kind: 'board', type: 'plate', mode: 'back', remi: l > 0, item, n, k: f.k, q: f.q, r: l, cons: f.k, per: f.q, sig: 'st' + n + '/' + f.k, say: `${f.k} friends got ${f.q} ${many(item)} each.${l ? ` Remi got ${l}.` : ''} How many at the start?`,
      steps: [{ ask: 'How many were there at the start?', eq: ['?', '÷', f.k, '=', f.q, ...(l ? ['r', l] : [])], ans: [n] }], hints: ['Work backwards. Put them all back in the pile.', `${f.k} times ${f.q} is ${f.n}.${l ? ` Then add Remi’s ${l}.` : ''}`],
      why: l ? `${f.k} × ${f.q} = ${f.n}, and ${l} more makes ${n}.` : `${f.k} × ${f.q} = ${n}. Times undoes sharing.`, sol: [`Go backwards: ${f.k} friends with ${f.q} each is ${f.k} × ${f.q} = ${f.n}.`, l ? `Add the ${l} left over: ${f.n} + ${l} = ${n}.` : `So there were ${n} at the start.`] };
  };
  M.two = (r, lv) => {
    const L = []; for (let a = 2; a <= 5; a++) for (let b = 2; b <= 8; b++) for (let k = 2; k <= 6; k++) { const n = a * b; if (n % k === 0 && k !== a && k !== b && n / k > 1 && n >= (lv === 'hard' ? 20 : 8) && n <= (lv === 'hard' ? 36 : 20)) L.push([a, b, k]); }
    const [a, b, k] = r.pick(L), n = a * b, q = n / k, item = r.pick(['lolly', 'bickie', 'berry']);
    return { kind: 'board', type: 'plate', mode: 'predict', item, n, k, q, bags: [a, b], cons: k, per: q, sig: 'two' + a + b + k, say: `${a} bags with ${b} ${many(item)} in each. ${k} friends share them all.`,
      steps: [{ ask: 'First, how many in all?', eq: [a, '×', b, '=', '?'], ans: [n], pre: true }, { ask: 'Now share. How many each?', eq: [n, '÷', k, '=', '?'], ans: [q] }],
      hints: ['Do it in two steps. First find how many in all.', `${a} times ${b} is ${n}. Then share between ${k}.`], why: `${a} × ${b} = ${n}. Then ${n} ÷ ${k} = ${q} each.`, sol: [`Step 1: ${a} bags of ${b} is ${a} × ${b} = ${n}.`, `Step 2: ${n} ÷ ${k} = ${q} each.`] };
  };
  M.cmpshare = r => {
    for (;;) { const a = fact(r, [2, 3, 4, 5], [3, 4, 5, 6], 24, 8), b = fact(r, [2, 3, 4, 5, 6], [2, 3, 4, 5], 24, 8); if (a.q <= b.q || a.k === b.k || (a.n > b.n && r.chance(.75))) continue; const item = r.pick(FOOD), o = r.shuffle([a, b]);
      return { kind: 'pick', item, n: a.n, k: a.k, q: a.q, sig: `cs${a.n}${a.k}${b.n}${b.k}`, say: 'Which table gives each friend more?', opts: o.map(f => ({ t: `${P(item, f.n)}, ${f.k} friends`, n: f.n, k: f.k, by: 'share' })), ans: o.indexOf(a),
        hints: ['More food does not always mean more each. Count the friends too.', `${a.n} ÷ ${a.k} is one. ${b.n} ÷ ${b.k} is the other.`], why: `${a.n} ÷ ${a.k} = ${a.q}. ${b.n} ÷ ${b.k} = ${b.q}. ${a.q} is more.`, sol: o.map(f => `${f.n} ÷ ${f.k} = ${f.q} each.`), miss: { tag: 'Looked at the total only', msg: 'Look at how much one friend gets.' } }; }
  };
  M.clue = (r, lv) => {
    for (;;) { const lo = r.int(lv === 'hard' ? 14 : 8, lv === 'hard' ? 24 : 14), hi = lo + (lv === 'hard' ? 15 : 9), N = range(lo, hi), C = lv === 'hard' ? r.shuffle([3, 4, 5, 6, 7]).slice(0, 2) : r.shuffle([2, 3, 4, 5]).slice(0, 2), x = r.pick(N);
      const clues = C.map((k, i) => ({ k, r: x % k })); if (clues.filter(c => c.r === 0).length < 1) continue; if (N.filter(v => clues.every(c => v % c.k === c.r)).length !== 1 || clues.some(c => N.filter(v => v % c.k === c.r).length > (lv === 'hard' ? 6 : 5))) continue;
      const T = c => c.r ? `${c.k} friends share it: ${c.r} left over.` : `${c.k} friends share it: none left over.`; clues.sort((a, b) => a.r - b.r);
      return { kind: 'clue', lo, hi, clues: clues.map(c => ({ ...c, t: T(c) })), n: x, k: clues[0].k, q: x, sig: 'cl' + x + C, say: 'Find the secret number. Cross out the ones that do not fit.',
        hints: [`Start with clue 1. Count by ${clues[0].k}s.`, `Only ${N.filter(v => v % clues[0].k === clues[0].r).join(', ')} fit clue 1. Now try clue 2.`], why: `Only ${x} fits both clues!`,
        sol: [`Clue 1 leaves ${N.filter(v => v % clues[0].k === clues[0].r).join(', ')}.`, `Of those, only ${x} fits clue 2: ${x} ÷ ${clues[1].k} = ${Math.floor(x / clues[1].k)}${clues[1].r ? ' remainder ' + clues[1].r : ' with none left over'}.`] }; }
  };
  M.balance = (r, lv) => {
    for (;;) { const q = r.int(2, lv === 'hard' ? 7 : 5), a = r.int(2, 5), b = r.int(2, 6), n = a * q, m = b * q; if (a === b || n > 30 || m > 36) continue;
      return { kind: 'balance', item: r.pick(FOOD), n, k: a, q, m, x: b, sig: `ba${n}/${a}/${m}`, say: 'Both tables must get the same each. How many friends on the right?', steps: [{ ask: 'Add or take away friends. Then check.', eq: [n, '÷', a, '=', m, '÷', '?'], ans: [b] }],
        hints: [`Find the left side first. ${n} ÷ ${a} is what?`, `Each friend gets ${q}. How many ${q}s are in ${m}?`], why: `${n} ÷ ${a} = ${q} and ${m} ÷ ${b} = ${q}. They balance!`, sol: [`Left side: ${n} ÷ ${a} = ${q} each.`, `Right side must also be ${q} each: ${m} ÷ ? = ${q}.`, `${b} × ${q} = ${m}, so there are ${b} friends.`] }; }
  };

  /* ---------- the stops ---------- */
  const E = 'easy', D = 'medium', H = 'hard';
  const S = (id, name, skill, level, code, friend, rule, plan, hard) => ({ id, name, skill, level, code, friend, rule, plan, hard });
  F.stops = [
    S('share', 'Picnic Plates', 'Sharing equally', 'Year 1', 'AC9M1N06', 'koala', { title: 'Fair sharing is dividing', text: 'We write it with this sign: ÷. Say “divided by”.', n: 12, k: 3, by: 'share' },
      [['share', E], ['share', E], ['fix', E], ['share', D], ['fix', D], ['share', D], ['predict', D], ['predict', H], ['more', H], ['predict', H]], ['predict', 'more', 'fix', 'predict', 'more']),
    S('group', 'Bag It Up', 'Making equal groups', 'Year 1', 'AC9M1N06', 'wombat', { title: 'Making groups is dividing too', text: '12 ÷ 4 asks: how many 4s are in 12?', n: 12, k: 4, by: 'group' },
      [['bag', E], ['bag', E], ['bag', E], ['bag', D], ['cmpbag', D], ['bag', D], ['bagp', D], ['bagp', H], ['cmpbag', H], ['bagp', H]], ['bagp', 'cmpbag', 'bagp', 'friends', 'bagp']),
    S('hop', 'Hop Home', 'Taking away the same number again and again', 'Year 2', 'AC9M2N05', 'penguin', { title: 'Dividing is taking away again and again', text: '12 − 4 − 4 − 4 = 0. That is 3 hops.', n: 12, k: 4, by: 'group' },
      [['hop', E], ['hop', E], ['land', E], ['hop', D], ['hopsize', D], ['hop', D], ['hopsize', D], ['hopp', H], ['land', H], ['hopsize', H]], ['hopp', 'hopsize', 'land', 'hopp', 'hopsize']),
    S('rows', 'Garden Rows', 'Rows, columns and turning facts around', 'Year 2', 'AC9M2N05', 'echidna', { title: 'One garden, two facts', text: '3 rows of 4. Turn it: 4 rows of 3.', n: 12, k: 3, by: 'rows' },
      [['rows', E], ['rows', E], ['turn', E], ['rows', D], ['turn', D], ['cover', D], ['back', D], ['cover', H], ['turn', H], ['cover', H]], ['cover', 'turn', 'cover', 'family', 'cover']),
    S('half', 'Half Shop', 'Halving to divide by 2, 4 and 8', 'Year 2', 'AC9M2A03', 'platypus', { title: 'Half, then half again', text: '÷ 2 is half. ÷ 4 is half of a half.', n: 12, k: 4, by: 'half' },
      [['halve1', E], ['halve1', E], ['halve1', E], ['halve1', D], ['halve2', D], ['halve2', D], ['back', D], ['halve2', H], ['halve', H], ['halve', H]], ['halve', 'halve2', 'halve', 'halve2', 'halve']),
    S('undo', 'Undo Machine', 'Using times facts to divide', 'Year 3', 'AC9M3A03', 'cockatoo', { title: 'Times and divide undo each other', text: 'For 20 ÷ 5, think: what times 5 makes 20?', n: 20, k: 5, by: 'rows' },
      [['machine', E], ['machine', E], ['family', E], ['machine', D], ['special', D], ['family', D], ['back', D], ['machine', H], ['family', H], ['machine', H]], ['machine', 'machine', 'family', 'machine', 'balance']),
    S('left', 'Remi’s Leftovers', 'Remainders', 'Year 5 idea', 'AC9M5N07', 'galah', { title: 'What is left is the remainder', text: '13 ÷ 4 = 3 r 1. It is always smaller than the number of friends.', n: 13, k: 4, by: 'share' },
      [['left', E], ['left', E], ['leftbag', E], ['left', D], ['noleft', D], ['leftbag', D], ['back', D], ['leftp', H], ['wheel', H], ['leftbagp', H]], ['leftp', 'leftbagp', 'noleft', 'leftp', 'wheel']),
    S('what', 'Now What?', 'Deciding what to do with leftovers', 'Year 5 idea', 'AC9M5N07', 'emu', { title: 'Look at the leftovers', text: 'Do we need one more? Leave them out? Or cut them up?', n: 14, k: 4, by: 'group' },
      [['up', E], ['down', E], ['cut', E], ['up', D], ['cut', D], ['down', D], ['back', D], ['up', H], ['down', H], ['cut', H]], ['up', 'cut', 'down', 'up', 'cut']),
    S('big', 'Road Train', 'Dividing bigger numbers with tens and ones', 'Year 3', 'AC9M3N04', 'croc', { title: 'Tens first, then ones', text: '42 ÷ 3: share 3 tens, open the last ten, then share 12 ones.', n: 12, k: 3, by: 'share' },
      [['big', E], ['big', E], ['tens', E], ['big', D], ['big', D], ['tens', D], ['back', D], ['big', H], ['tens', H], ['bigleft', H]], ['big', 'bigleft', 'tens', 'big', 'bigleft']),
    S('puzzle', 'Puzzle Reef', 'Working backwards, two steps and clues', 'Challenge', 'AC9M3N04', 'devil', { title: 'Work backwards', text: 'If 4 friends got 5 each, there were 4 × 5 = 20.', n: 20, k: 4, by: 'share' },
      [['friends', E], ['start', E], ['cmpshare', E], ['two', D], ['start', D], ['balance', D], ['clue', D], ['two', H], ['balance', H], ['clue', H]], ['clue', 'two', 'balance', 'start', 'clue']),
    S('feast', 'The Big Feast', 'Everything mixed together', 'Challenge', 'AC9M3N04', 'quo', null,
      [['predict', H], ['bagp', H], ['hopsize', H], ['cover', H], ['halve', H], ['machine', H], ['leftp', H], ['cut', H], ['up', H], ['bigleft', H], ['two', H], ['clue', H]], ['clue', 'leftp', 'machine', 'big', 'two', 'balance'])
  ];
  F.RULE_AT = 2;   // the idea gets its name after this question

  /* an earlier idea comes back, so it is not forgotten */
  const EARLY = { 4: ['predict', 'bagp', 'hopsize'], 5: ['cover', 'bagp', 'hopp'], 6: ['halve2', 'cover', 'predict'], 7: ['machine', 'halve2', 'cover'], 8: ['leftp', 'machine', 'hopsize'], 9: ['up', 'left', 'machine'] };
  const HOME = { predict: 1, bagp: 2, hopsize: 3, hopp: 3, cover: 4, halve2: 5, machine: 6, leftp: 7, left: 7, up: 8 };

  F.makeSet = function (s, set = 1, round = 'mix') {
    const T = F.stops[s - 1], used = new Set(), out = [], plan = round === 'hard' ? Array.from({ length: 10 }, (_, i) => [T.hard[i % T.hard.length], H]) : T.plan;
    plan.forEach(([name, lv], i) => {
      const r = F.rng(`fair|${s}|${set}|${round}|${i}`); let q, flash = 0; if (name === 'back') { name = r.pick(EARLY[s]); flash = HOME[name]; }
      for (let t = 0; t < 80; t++) { q = M[name](r, lv); q.sig = q.sig || `${q.n}/${q.k}`; if (!used.has(q.sig)) break; }
      used.add(q.sig); Object.assign(q, { s, i, set, round, lv, name, flash }); out.push(q);
    });
    return out;
  };
  F.makers = M;

  /* what a wrong answer tells us, and the next thing to try */
  F.diagnose = function (q, st, v) {
    const [a, b] = v, w = q.steps[st].ans, { n, k } = q, it = q.item && q.kind !== 'halve' ? many(q.item) : 'things';
    if (q.kind === 'wheel') return a >= k ? { tag: 'Left over too big', msg: `If ${a} were left, all ${k} friends could have more.` } : { tag: 'Stopped before the biggest remainder', msg: 'Remi can get more than that. Slide and look.' };
    if (q.steps[st].pre) return { tag: 'Slip in the first step', msg: `Not yet. Count ${q.bags[0]} bags of ${q.bags[1]}.` };
    if (q.how === 'up') return a === q.q ? { tag: 'Forgot the leftover ones', msg: `${q.r} ${q.type === 'boat' ? (q.r === 1 ? 'friend is' : 'friends are') + ' still waiting!' : 'still need a box!'}` } : a > w[0] ? { tag: 'Too many groups', msg: 'That is more than we need. One would be empty.' } : { tag: 'Too few groups', msg: `${a} would hold only ${a * k}.` };
    if (q.how === 'down') return a === q.q + 1 ? { tag: 'Counted a group that is not full', msg: 'The last box is not full. It has gaps.' } : a > w[0] ? { tag: 'Too many groups', msg: `${a} full boxes need ${a * k}. We have ${n}.` } : { tag: 'Too few groups', msg: `${a} boxes use ${a * k}. We can fill more.` };
    if (q.mode === 'back') return a === q.k * q.q && q.r ? { tag: 'Forgot to add the leftovers', msg: `Nearly! Add the ${q.r} that Remi got.` } : a === q.k + q.q ? { tag: 'Added instead of multiplying', msg: `Each of the ${q.k} friends has ${q.q}. Count them all.` } : { tag: 'Slip when working backwards', msg: `Count ${q.q} for each of the ${q.k} friends.` };
    if (w.length === 2) {
      if (a === w[0]) return { tag: 'Wrong amount left over', msg: 'The first box is right! Now count what is left for Remi.' };
      if (b >= k && a * k + b === n) return { tag: 'Left over too big', msg: `Remi has ${b}. That is enough to go around again!` };
      if (a * k > n) return { tag: 'Too many in the answer', msg: `${a} times ${k} is ${a * k}. We have only ${n}.` };
      return { tag: 'Stopped too early', msg: `${a} times ${k} is ${a * k}. There is enough to go around again.` };
    }
    if (q.kind === 'halve') return a === n / 2 && q.k > 2 ? { tag: 'Halved only once', msg: 'That is one half. Now find half of that.' } : { tag: 'Halving slip', msg: `${q.k} pieces of ${a} make ${a * q.k}. We have ${n}.` };
    const d = q.hide ? q.k : k; let tag = a * d > n ? 'Answer too big' : 'Answer too small'; if (a === n - k) tag = 'Took away instead of dividing'; else if (a === n + k) tag = 'Added instead of dividing'; else if (a === k && k !== w[0]) tag = 'Gave the number it was divided by'; else if (Math.abs(a - w[0]) === 1) tag = 'One away from the answer';
    const unit = q.kind === 'hop' ? `${a} hops of ${k}` : q.kind === 'machine' ? `${a} × ${k}` : q.kind === 'rows' ? `${k} rows of ${a}` : q.type === 'bag' || q.hide ? `${a} groups of ${k}` : `${k} groups of ${a}`;
    return { tag, msg: a * d > n ? `${unit} would be ${a * d}. That is more than ${n}.` : n - a * d ? `${unit} is ${a * d}. There are ${n - a * d} still to go.` : 'Not yet. Try again.' };
  };
  F.answerText = q => q.opts ? q.opts[q.ans].t : q.kind === 'clue' ? String(q.n) : q.kind === 'family' ? q.facts.map(f => `${f[0]} ${f[1]} ${f[2]} = ${f[5]}`).join(', ') : q.steps.map(s => { let i = 0; return s.eq.map(t => t === '?' ? s.ans[i++] : t).join(' '); }).join(', then ');

  if (typeof module !== 'undefined') module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
