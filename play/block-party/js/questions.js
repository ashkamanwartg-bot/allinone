/* Block Party. The question builders. Each one returns plain data: what to show, what to say, the answer, and the full working.
   No drawing happens here. A question looks like this:
     scene, p     which toy to show and how to set it up
     act          true when the child must do something before answering
     say, ask     the words before and after the doing
     eq           the number sentence. {a: 5} is an empty box whose answer is 5, '|' starts a new line
     opts, ans    picture or word choices, and which one is right
     how          the worked solution, one step for each line (used by hints, "Show me", and the teacher page)
     why          one line said after a right answer                                                             */
(function (root) {
  'use strict';
  const BP = root.BP, Q = BP.Q = {};

  /* ---------- words ---------- */
  const NOUN = {
    apple: 'apples', pear: 'pears', lemon: 'lemons', plum: 'plums', sock: 'socks', mitten: 'mittens', key: 'keys', ball: 'balls', hat: 'hats', muffin: 'muffins', cookie: 'cookies', donut: 'donuts',
    balloon: 'balloons', pencil: 'pencils', fly: 'flies', car: 'cars', bear: 'bears', duck: 'ducks', star: 'stars', shell: 'shells', cone: 'cones', button: 'buttons', cube: 'cubes', tile: 'tiles', clip: 'paper clips', bird: 'birds', fish: 'fish', flower: 'flowers'
  };
  const ONE = { clip: 'paper clip' };
  BP.noun = (i, n) => n === 1 ? (ONE[i] || i) : NOUN[i];
  const N = BP.count = (n, i) => n + ' ' + BP.noun(i, n), are = n => n === 1 ? 'is' : 'are', NAMES = ['Mia', 'Leo', 'Ana', 'Sam', 'Kai', 'Zoe', 'Ben', 'Ivy'];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const S = a => ({ a });   // an empty box

  /* ---------- helpers for making choices ---------- */
  const choose = (r, right, wrong) => { const list = r.shuffle([right, ...wrong]); return { opts: list.map(t => typeof t === 'object' ? t : { t: String(t) }), ans: list.indexOf(right) }; };
  const near = (r, v, lo = 0, hi = 120, n = 2) => { const o = r.shuffle([v - 1, v + 1, v - 2, v + 2, v + 10, v - 10]).filter(x => x >= lo && x <= hi && x !== v); return o.slice(0, n); };
  Object.assign(Q, { S, N, are, NAMES, choose, near, cap });

  /* ---------- put in, take out ---------- */
  Q.add = function (r, o) {
    const { a, b, item } = o, un = o.un || 'sum', c = a + b, who = r.pick(NAMES), i = BP.noun(item, 2), all = o.all, story = o.story, q = { scene: 'move', act: o.act !== false, item };
    if (un === 'sum') {
      q.p = { item, in: a, out: b + r.int(2, 3), goal: c };
      q.say = story ? (a ? `${who} has ${N(a, item)}. ${who} gets ${b} more. Put in ${b} more.` : `${who} has no ${i}. ${who} gets ${b}. Put in ${b}.`) : `There ${are(a)} ${N(a, item)}. Put in ${b} more.`;
      q.ask = story ? `How many ${i} does ${who} have now?` : `How many ${i} are there now?`;
      if (!q.act) { q.say = `${who} has ${N(a, item)}. ${who} gets ${b} more. How many ${i} does ${who} have now?`; q.p = { item, in: a, out: b + 2, goal: c }; }
      q.eq = all ? [S(a), '+', S(b), '=', S(c)] : [a, '+', b, '=', S(c)];
      q.how = [`Start with ${a}.`, `Put in ${b} more.`, `Count them all. There ${are(c)} ${c}.`]; q.why = `${a} and ${b} more make ${c}.`;
    } else if (un === 'change') {
      q.p = { item, in: a, out: b + r.int(2, 3), goal: c, tot: 1 };
      q.say = story ? `${who} has ${N(a, item)}. ${who} gets some more. Now ${who} has ${c}. Put in more to make ${c}.` : `There ${are(a)} ${N(a, item)}. Put in more to make ${c}.`;
      q.ask = 'How many more did you put in?';
      if (!q.act) { q.say = `${who} has ${N(a, item)}. ${who} gets some more. Now ${who} has ${c}. How many more did ${who} get?`; }
      q.eq = [all ? S(a) : a, '+', S(b), '=', all ? S(c) : c];
      q.how = [`Start with ${a}.`, `Put in more until there are ${c}.`, `You put in ${b} more.`]; q.why = `${a} and ${b} more make ${c}.`;
    } else {
      q.p = { item, in: c, out: 0, goal: a, late: b };
      q.say = `${who} had some ${i}. Then ${who} got ${b} more. Now there are ${c}. Take the ${b} back out.`;
      q.ask = `How many did ${who} have first?`;
      if (!q.act) { q.say = `${who} had some ${i}. ${who} got ${b} more. Now ${who} has ${c}. How many did ${who} have first?`; }
      q.eq = [S(a), '+', all ? S(b) : b, '=', all ? S(c) : c];
      q.how = [`Now there are ${c}.`, `Take out the ${b} that came last.`, `${cap(String(a))} ${are(a)} left, so ${who} had ${a} first.`]; q.why = `${a} and ${b} more make ${c}.`;
    }
    if (!q.act) q.p.free = true;
    return q;
  };
  Q.take = function (r, o) {
    const { a, b, item } = o, un = o.un || 'left', c = a - b, who = r.pick(NAMES), i = BP.noun(item, 2), all = o.all, story = o.story, q = { scene: 'move', act: o.act !== false, item };
    if (un === 'left') {
      q.p = { item, in: a, out: 0, goal: c };
      q.say = story ? `${who} has ${N(a, item)}. ${who} gives away ${b}. Take out ${b}.` : `There ${are(a)} ${N(a, item)}. Take away ${b === a && a > 1 ? 'all ' + b : b}.`;
      q.ask = 'How many are left?';
      if (!q.act) { q.say = `${who} has ${N(a, item)}. ${who} gives away ${b}. How many are left?`; }
      q.eq = all ? [S(a), '−', S(b), '=', S(c)] : [a, '−', b, '=', S(c)];
      q.how = [`Start with ${a}.`, `Take away ${b}.`, `Count what is left. There ${are(c)} ${c}.`]; q.why = `${a} take away ${b} is ${c}.`;
      if (b === 0) q.how[1] = 'Take away 0. That means take nothing.';
    } else if (un === 'change') {
      q.p = { item, in: a, out: 0, goal: c, tot: 1 };
      q.say = `${who} has ${N(a, item)}. ${who} gives some away. Now ${c} ${are(c)} left. Take out some to leave ${c}.`;
      q.ask = `How many did ${who} give away?`;
      if (!q.act) { q.say = `${who} has ${N(a, item)}. ${who} gives some away. Now ${c} ${are(c)} left. How many did ${who} give away?`; }
      q.eq = [all ? S(a) : a, '−', S(b), '=', all ? S(c) : c];
      q.how = [`Start with ${a}.`, `Take some out until ${c} ${are(c)} left.`, `You took out ${b}.`]; q.why = `${a} take away ${b} is ${c}.`;
    } else {
      q.p = { item, in: c, out: b, goal: a, back: 1 };
      q.say = `${who} had some ${i}. ${who} gave away ${b}. Now ${c} ${are(c)} left. Put the ${b} back in.`;
      q.ask = `How many did ${who} have first?`;
      if (!q.act) { q.say = `${who} had some ${i}. ${who} gave away ${b}. Now ${c} ${are(c)} left. How many did ${who} have first?`; }
      q.eq = [S(a), '−', all ? S(b) : b, '=', all ? S(c) : c];
      q.how = [`Now ${c} ${are(c)} left.`, `Put back the ${b} that went away.`, `Count them all. There were ${a} first.`]; q.why = `${c} and ${b} make ${a}, so ${a} take away ${b} is ${c}.`;
    }
    if (!q.act) q.p.free = true;
    return q;
  };

  /* ---------- parts and a whole ---------- */
  Q.join = function (r, o) {
    const { a, b, item, item2 } = o, c = a + b, A = N(a, item), B = N(b, item2), who = r.pick(NAMES);
    return {
      scene: 'parts', act: o.act !== false, p: { mode: 'join', a, b, item, item2, free: o.act === false },
      say: o.act === false ? `${who} buys ${A} and ${B}. How many things does ${who} buy in all?` : `Here ${are(a)} ${A} and ${B}. Put them all together.`, ask: 'How many in all?',
      eq: o.un === 'part' ? [a, '+', S(b), '=', c] : o.all ? [S(a), '+', S(b), '=', S(c)] : [a, '+', b, '=', S(c)],
      how: [`One part is ${a}.`, `The other part is ${b}.`, `Put the parts together. The whole is ${c}.`], why: `${a} and ${b} make ${c}.`
    };
  };
  /* any split is right, so the boxes take their answers from what the child made */
  Q.split = function (r, o) {
    const { n, item } = o, rule = o.rule || 'any', a0 = rule === 'same' ? n / 2 : rule === 'more' ? Math.floor(n / 2) + 1 : o.not ? (o.not[0] === 1 ? 2 : 1) : r.int(1, n - 1);
    const extra = { any: '', same: ' Make both parts the same.', more: ' Put more in the box than out of the box.' }[rule];
    return {
      scene: 'parts', act: true, p: { mode: 'split', n, item, rule, not: o.not || null, demo: a0 },
      say: o.not ? `${o.not[0]} and ${o.not[1]} make ${n}. Find a new way to make ${n}.` : `There are ${N(n, item)}. Put some in the box and some out of the box.${extra}`, ask: 'Write the two parts.',
      eq: [n, '=', S(a0), '+', S(n - a0)], live: true,
      how: [`The whole is ${n}.`, `Put ${a0} in the box.`, `${cap(String(n - a0))} ${are(n - a0)} out of the box. ${n} is ${a0} and ${n - a0}.`], why: `Two parts make the whole ${n}. There is more than one way!`
    };
  };
  Q.missing = function (r, o) {
    const { whole: c, part: a, item } = o, b = c - a, two = o.two !== false;
    return {
      scene: 'parts', act: false, p: { mode: 'missing', whole: c, part: a, item },
      say: `There are ${N(c, item)} in all. You can see ${a}. How many are hiding?`,
      eq: o.think ? [a, '+', S(b), '=', c, '|', c, '−', a, '=', S(b)] : two ? [c, '−', a, '=', S(b), '|', a, '+', S(b), '=', c] : [c, '−', a, '=', S(b)],
      how: [`The whole is ${c}.`, `One part is ${a}.`, `${a} and ${b} make ${c}, so ${b} ${are(b)} hiding.`], why: `${a} + ${b} = ${c}, so ${c} − ${a} = ${b}.`
    };
  };

  /* ---------- compare two rows ---------- */
  Q.compare = function (r, o) {
    const { big, small, item } = o, d = big - small, un = o.un || 'more', w = r.pick(NAMES), i = BP.noun(item, 2);
    if (un === 'more' || un === 'fewer') {
      const youBig = un === 'more';
      return {
        scene: 'rows', act: o.act !== false, p: { mode: 'match', rows: [{ n: youBig ? big : small, name: 'You' }, { n: youBig ? small : big, name: w }], item, free: o.act === false },
        say: `You have ${N(youBig ? big : small, item)}. ${w} has ${youBig ? small : big}.` + (o.act === false ? ` How many ${un} ${i} do you have?` : ' Match them up, one by one.'), ask: `How many ${un} ${i} do you have?`,
        eq: o.all ? [S(big), '−', S(small), '=', S(d)] : [big, '−', small, '=', S(d)],
        how: [`Line up ${big} and ${small}.`, `Match them one by one. ${small} find a partner.`, `${cap(String(d))} ${are(d)} left with no partner. You have ${d} ${un}.`], why: `${big} is ${d} more than ${small}.`, tag: 'compare'
      };
    }
    const more = un === 'big', from = more ? small : big, to = more ? big : small;
    return {
      scene: 'rows', act: o.act !== false, p: { mode: 'build', rows: [{ n: from, name: w }, { n: o.act === false ? 0 : from, name: 'You', goal: to }], item, more, free: o.act === false },
      say: `${w} has ${N(from, item)}. You have ${d} ${more ? 'more' : 'fewer'}.` + (o.act === false ? ` How many ${i} do you have?` : ` Make your row show ${d} ${more ? 'more' : 'fewer'}.`), ask: `How many ${i} do you have?`,
      eq: more ? [small, '+', d, '=', S(big)] : [big, '−', d, '=', S(small)],
      how: [`Start with the same as ${w}: ${from}.`, more ? `Add ${d} more.` : `Take ${d} off.`, `Your row is ${to}.`], why: more ? `${d} more than ${small} is ${big}.` : `${d} fewer than ${big} is ${small}.`, tag: 'compare'
    };
  };

  /* ---------- turn it around, doubles ---------- */
  Q.flip = function (r, o) {
    const { a, b } = o, c = a + b;
    return { scene: 'flip', act: o.act !== false, p: { a, b }, say: o.act === false ? `${a} + ${b} = ${c}. Now turn it around.` : `This train has ${a} and ${b}. Turn the train around.`, ask: 'Did the total change? Fill in both.', eq: o.act === false ? [a, '+', b, '=', c, '|', S(b), '+', S(a), '=', S(c)] : [a, '+', b, '=', S(c), '|', b, '+', a, '=', S(c)], how: [`Count the train. ${a} and ${b} make ${c}.`, 'Turn the train around.', `Now it is ${b} and ${a}. It is still ${c}.`], why: `${a} + ${b} and ${b} + ${a} are both ${c}. The order can change.` };
  };
  Q.mirror = function (r, o) {
    const { n, item } = o, x = o.extra || 0, m = n + x, c = n + m;
    if (!x) return { scene: 'mirror', act: o.act !== false, p: { n, extra: 0, item, free: o.act === false }, say: o.act === false ? `What is double ${n}?` : `Put ${N(n, item)} by the mirror.`, ask: `Now you see ${n} and ${n}. How many in all?`, eq: o.un === 'part' ? [S(n), '+', S(n), '=', c] : [n, '+', n, '=', S(c)], how: [`Put ${n} on this side.`, `The mirror shows ${n} too.`, `${n} and ${n} make ${c}.`], why: `Double ${n} is ${c}.` };
    return { scene: 'mirror', act: o.act !== false, p: { n, extra: x, item, free: o.act === false }, say: o.act === false ? `Use a double to find ${n} + ${m}.` : x > 0 ? `This is double ${n}. Add 1 more on the other side.` : `This is double ${n}. Take 1 off the other side.`, ask: `Use ${n} + ${n} to find ${n} + ${m}.`, eq: [n, '+', n, '=', o.act === false ? S(2 * n) : 2 * n, '|', n, '+', m, '=', S(c)], how: [`${n} + ${n} = ${2 * n}.`, x > 0 ? `${m} is 1 more than ${n}.` : `${m} is 1 less than ${n}.`, x > 0 ? `So ${n} + ${m} is 1 more than ${2 * n}. That is ${c}.` : `So ${n} + ${m} is 1 less than ${2 * n}. That is ${c}.`], why: `${2 * n} and 1 ${x > 0 ? 'more' : 'less'} is ${c}.` };
  };

  /* ---------- ten frames ---------- */
  Q.fill10 = (r, o) => ({ scene: 'frames', act: o.act !== false, p: { mode: 'fill', a: o.a, item: o.item, free: o.act === false }, say: o.act === false ? `${o.a} and what make 10?` : `There ${are(o.a)} ${o.a} in the tray. Fill the tray to make 10.`, ask: 'How many did you put in?', eq: o.turn ? [S(10 - o.a), '+', o.a, '=', 10] : [o.a, '+', S(10 - o.a), '=', 10], how: [`The tray holds 10. There ${are(o.a)} ${o.a} now.`, `Count the empty spots. There ${are(10 - o.a)} ${10 - o.a}.`, `${o.a} and ${10 - o.a} make 10.`], why: `${o.a} and ${10 - o.a} are partners of 10.` });
  Q.make10 = function (r, o) {
    const { a, b, item } = o, m = 10 - a, left = b - m, c = a + b;
    return { scene: 'frames', act: o.act !== false, p: { mode: 'make10', a, b, item, free: o.act === false }, say: o.act === false ? `Make a 10 to find ${a} + ${b}.` : `Here is ${a} + ${b}. Move some to make the first tray 10.`, ask: `Now it is 10 and ${left}. How many in all?`, eq: o.act === false || o.all ? [10, '+', S(left), '=', S(c), '|', a, '+', b, '=', S(c)] : [10, '+', left, '=', S(c), '|', a, '+', b, '=', S(c)], how: [`${a} needs ${m} more to make 10.`, `Take ${m} from the ${b}. ${cap(String(left))} ${are(left)} left.`, `10 and ${left} make ${c}. So ${a} + ${b} = ${c}.`], why: `${a} + ${b} is the same as 10 + ${left}.` };
  };
  Q.get10 = function (r, o) {
    const { a, b, item } = o, m = a - 10, rest = b - m, c = a - b;
    return { scene: 'frames', act: o.act !== false, p: { mode: 'get10', a, b, item, free: o.act === false }, say: o.act === false ? `Get to 10 first. What is ${a} − ${b}?` : `Here are ${a}. Take away ${b}. Get to 10 first.`, ask: 'How many are left?', eq: o.steps ? [a, '−', S(m), '=', 10, '|', 10, '−', S(rest), '=', S(c)] : [a, '−', b, '=', S(c)], how: [`Take ${m} from ${a}. Now you have 10.`, `You need to take ${b} in all. ${b} is ${m} and ${rest}. Take ${rest} more.`, `10 take away ${rest} is ${c}. So ${a} − ${b} = ${c}.`], why: `${a} − ${m} = 10, and 10 − ${rest} = ${c}.` };
  };
  Q.three = function (r, o) {
    const n = o.nums, c = n[0] + n[1] + n[2], t = o.ten, pair = t ? [[0, 1], [0, 2], [1, 2]].find(([i, j]) => n[i] + n[j] === 10) : [0, 1], rest = n[[0, 1, 2].find(i => !pair.includes(i))], s = n[pair[0]] + n[pair[1]];
    return { scene: 'three', act: o.act !== false, p: { nums: n, ten: !!t, item: o.item, free: o.act === false }, say: o.act === false ? `Add ${n[0]}, ${n[1]} and ${n[2]}.` + (t ? ' Look for a 10.' : '') : t ? 'Tap two numbers that make 10.' : 'Tap any two numbers to add first.', ask: 'Now add the last number. How many in all?', eq: [n[0], '+', n[1], '+', n[2], '=', S(c)], how: [t ? `${n[pair[0]]} and ${n[pair[1]]} make 10.` : `Add two numbers first. ${n[0]} and ${n[1]} make ${s}.`, `Now add ${rest}.`, `${s} and ${rest} make ${c}.`], why: t ? `Make 10 first. Then 10 and ${rest} is easy.` : 'You can add any two first. The total is the same.' };
  };

  /* ---------- number line ---------- */
  Q.hop = function (r, o) {
    const { from, n, dir } = o, to = from + dir * n, op = dir > 0 ? '+' : '−', lo = o.lo ?? 0, hi = o.hi ?? 10;
    const list = Array.from({ length: n }, (_, i) => from + dir * (i + 1)).join(', ');
    return { scene: 'line', act: o.act !== false, p: { mode: 'hop', lo, hi, from, goal: to, dir, free: o.act === false }, say: o.act === false ? `What is ${from} ${op} ${n}?` : `Gus is on ${from}. Make Gus hop ${dir > 0 ? 'on' : 'back'} ${n}.`, ask: 'Where did Gus stop?', eq: o.turn ? [n, op, from, '=', S(to)] : [from, op, n, '=', S(to)], how: [o.turn ? `${from} is the bigger number. Start at ${from}.` : `Start at ${from}.`, `Count ${dir > 0 ? 'on' : 'back'} ${n}: ${list}.`, `You stop on ${to}.`], why: `${o.turn ? n : from} ${op} ${o.turn ? from : n} = ${to}.` };
  };
  Q.countUp = function (r, o) {
    const { a, b } = o, d = a - b;   // a − b, solved by counting up from b
    return { scene: 'line', act: o.act !== false, p: { mode: 'up', lo: o.lo ?? 0, hi: o.hi ?? 10, from: b, goal: a, dir: 1, free: o.act === false }, say: o.act === false ? `Think of adding. What is ${a} − ${b}?` : `Find ${a} − ${b}. Start on ${b} and hop to ${a}.`, ask: 'How many hops did it take?', eq: [b, '+', S(d), '=', a, '|', a, '−', b, '=', S(d)], how: [`Start at ${b}.`, `Hop up to ${a}. Count the hops.`, `It took ${d} hops. So ${a} − ${b} = ${d}.`], why: `${b} + ${d} = ${a}, so ${a} − ${b} = ${d}.` };
  };
  Q.sortLine = function (r, o) {
    const { lo, hi, mark, want, set } = o, w = want === '>' ? 'greater' : 'less', ok = set.filter(x => want === '>' ? x > mark : x < mark);
    return { scene: 'line', act: true, p: { mode: 'sort', lo, hi, mark, want, set }, say: `Tap all the numbers that are ${w} than ${mark}.`, how: [`Find ${mark} on the number line.`, `Numbers to the ${want === '>' ? 'right' : 'left'} of ${mark} are ${w}.`, `So tap ${ok.join(', ')}.`], why: `Numbers to the ${want === '>' ? 'right are greater' : 'left are less'}.` };
  };

  /* ---------- open number line ---------- */
  const jumps = (n, big = 10) => [...Array(Math.floor(n / 10)).fill(big), ...Array(n % 10).fill(1)];
  Q.jump = function (r, o) {
    const { from, n, dir } = o, to = from + dir * n, op = dir > 0 ? '+' : '−', t = Math.floor(n / 10), u = n % 10, j = (o.onesFirst ? jumps(n).reverse() : jumps(n)).map(x => x * dir); let at = from; const path = j.map(x => at += x);
    return { scene: 'jump', act: o.act !== false, p: { mode: 'jump', from, goal: to, dir, demo: j, ones: u > 0 || o.ones, quiet: !!o.quiet, free: o.act === false }, say: o.act === false ? `What is ${from} ${op} ${n}?` : `Start at ${from}. Jump ${dir > 0 ? 'on' : 'back'} ${n}.`, ask: 'Where did you land?', eq: [from, op, n, '=', S(to)], how: [`Start at ${from}. ${n} is ${t ? t + (t === 1 ? ' ten' : ' tens') : ''}${t && u ? ' and ' : ''}${u ? u + (u === 1 ? ' one' : ' ones') : ''}.`, `Jump ${dir > 0 ? 'on' : 'back'}: ${path.join(', ')}.`, `You land on ${to}.`], why: `${from} ${op} ${n} = ${to}.` };
  };
  Q.jumpUp = function (r, o) {
    const { a, b } = o, d = a - b, t = d / 10;
    return { scene: 'jump', act: o.act !== false, p: { mode: 'up', from: b, goal: a, dir: 1, demo: jumps(d), free: o.act === false }, say: o.act === false ? `Think of adding. What is ${a} − ${b}?` : `Find ${a} − ${b}. Start at ${b} and jump to ${a}.`, ask: 'How far did you jump in all?', eq: [b, '+', S(d), '=', a, '|', a, '−', b, '=', S(d)], how: [`Start at ${b}.`, `Jump by tens to ${a}. That is ${t} ${t === 1 ? 'jump' : 'jumps'}.`, `${t} ${t === 1 ? 'ten is' : 'tens is'} ${d}. So ${a} − ${b} = ${d}.`], why: `${b} + ${d} = ${a}, so ${a} − ${b} = ${d}.` };
  };

  /* ---------- the equal sign is a balance ---------- */
  const val = s => s.length === 1 ? s[0] : s[1] === '+' ? s[0] + s[2] : s[0] - s[2], txt = s => s.join(' ');
  Q.val = val;
  Q.trueFalse = function (r, o) {
    const { L, R } = o, a = val(L), b = val(R), same = a === b;
    return { scene: 'balance', act: false, p: { mode: 'tf', L, R }, say: `Is this true or false? ${txt(L)} = ${txt(R)}`, show: txt(L) + ' = ' + txt(R), opts: [{ t: 'True', i: 'yes' }, { t: 'False', i: 'no' }], ans: same ? 0 : 1, how: [L.length > 1 ? `Find this side. ${txt(L)} is ${a}.` : `This side is ${a}.`, R.length > 1 ? `Find that side. ${txt(R)} is ${b}.` : `That side is ${b}.`, same ? `Both sides are ${a}. It is true.` : `${a} and ${b} are not the same. It is false.`], why: same ? `Both sides are ${a}, so the scale is level.` : `${a} is not the same as ${b}, so the scale tips.` };
  };
  Q.makeTrue = function (r, o) {
    const { L, op, x, res } = o, a = val(L);   // L = x op ? or L = ? op x
    const right = o.first ? [S(res), op, x] : [x, op, S(res)];
    return { scene: 'balance', act: false, p: { mode: 'fix', L, R: o.first ? [res, op, x] : [x, op, res], hide: o.first ? 0 : 2 }, say: 'Both sides must be the same. What number is missing?', eq: [...L, '=', ...right], how: [L.length > 1 ? `Find the side you know. ${txt(L)} is ${a}.` : `The side you know is ${a}.`, `The other side must be ${a} too.`, `${o.first ? res : x} ${op} ${o.first ? x : res} is ${a}. The missing number is ${res}.`], why: `Now both sides are ${a}.` };
  };

  /* ---------- tiles that go in boxes ---------- */
  Q.family = function (r, o) {
    const { a, b } = o, c = a + b, dbl = a === b, rows = dbl ? [[a, '+', a, '=', c], [c, '−', a, '=', a]] : [[a, '+', b, '=', c], [b, '+', a, '=', c], [c, '−', a, '=', b], [c, '−', b, '=', a]];
    const blank = o.blank || 1, cells = [];
    rows.forEach((row, i) => { const holes = blank === 3 ? [0, 2, 4] : blank === 2 ? (i % 2 ? [0, 2] : [2, 4]) : [[4, 0, 2, 4][i]]; holes.forEach(h => cells.push([i, h])); });
    return { scene: 'tiles', act: true, p: { mode: 'family', nums: dbl ? [a, c] : [a, b, c], rows, cells, any: blank === 3 }, say: dbl ? `${a} and ${c} are a small family. Fill in the facts.` : `${a}, ${b} and ${c} are a family. Fill in all the facts.`, how: [`${c} is the whole. ${a} and ${b} are the parts.`, `Add the parts: ${rows.filter(x => x[1] === '+').map(txt).join(', ')}.`, `Take a part from the whole: ${rows.filter(x => x[1] === '−').map(txt).join(', ')}.`], why: `${a}, ${b} and ${c} belong together.` };
  };
  /* word problems: put what you know on the bar, then solve */
  Q.bars = function (r, o) {
    const { kind, a, b, c, un, story, ask } = o, vals = { a, b, c }, know = ['a', 'b', 'c'].filter(k => k !== un), ansV = vals[un];
    const eq = o.eq || (kind === 'take' ? [un === 'c' ? c : c, '−', un === 'a' ? S(a) : a, '=', un === 'b' ? S(b) : b] : [un === 'a' ? S(a) : a, '+', un === 'b' ? S(b) : b, '=', un === 'c' ? S(c) : c]);
    const L = o.labels || (kind === 'compare' ? ['fewer', 'more by', 'more'] : ['part', 'part', 'whole']);
    return { scene: 'bars', act: true, p: { kind, a, b, c, un, labels: L, extra: o.extra || [], item: o.item }, say: story + ' ' + ask, ask: `Now solve it. ${ask}`, eq, how: o.how || [`You know ${know.map(k => vals[k]).join(' and ')}.`, un === 'c' ? 'You need the whole, so add.' : 'You need a part, so take the part you know from the whole.', un === 'c' ? `${a} + ${b} = ${c}.` : `${c} − ${un === 'a' ? b : a} = ${ansV}.`], why: o.why || `The answer is ${ansV}.`, tag: 'story' };
  };

  /* ---------- number chart ---------- */
  Q.chartFill = function (r, o) {
    const { from, to, hide } = o, wrong = o.extra || [];
    return { scene: 'chart', act: true, p: { mode: 'fill', from, to, hide, tiles: r.shuffle([...hide, ...wrong]) }, say: hide.length === 1 ? 'One number is missing. Put it back.' : 'Some numbers are missing. Put them back.', how: ['Read the row. Each number is 1 more than the last.', 'Look up and down. Each row down is 10 more.', `The missing ${hide.length === 1 ? 'number is' : 'numbers are'} ${hide.join(', ')}.`], why: 'Go across for 1 more. Go down for 10 more.' };
  };
  Q.chartTens = function (r, o) {
    const { from, start, n } = o, path = Array.from({ length: n }, (_, i) => start + 10 * (i + 1));
    return { scene: 'chart', act: true, p: { mode: 'tens', from, to: o.to, start, path }, say: `Start at ${start}. Count by tens. Tap the next ${n} numbers.`, how: [`Start at ${start}.`, 'Count by tens. Go straight down 1 row each time.', `${start}, ${path.join(', ')}.`], why: 'Count by tens and the ones digit stays the same.' };
  };
  Q.drive = function (r, o) {
    const { n, d } = o, to = n + d, big = Math.abs(d) === 10, w = d > 0 ? 'more' : 'less', op = d > 0 ? '+' : '−', from = Math.max(1, Math.floor((n - 1) / 10) * 10 + 1 - 20);
    return { scene: 'chart', act: o.act !== false, p: { mode: 'drive', from, to: Math.min(120, from + 49), at: n, goal: to, free: o.act === false }, say: o.act === false ? `What is ${big ? 10 : 1} ${w} than ${n}?` : `The car is on ${n}. Drive to the number that is ${big ? 10 : 1} ${w}.`, ask: 'Where is the car now?', eq: [n, op, Math.abs(d), '=', S(to)], how: [`Start at ${n}.`, big ? `10 ${w} is 1 row ${d > 0 ? 'down' : 'up'}. The tens digit changes by 1.` : `1 ${w} is the ${d > 0 ? 'next number' : 'number before'}.`, `You get to ${to}.`], why: big ? `Only the tens digit changed.` : `${to} is 1 ${w} than ${n}.` };
  };

  /* ---------- tens and ones ---------- */
  const tw = t => t + (t === 1 ? ' ten' : ' tens'), ow = u => u + (u === 1 ? ' one' : ' ones');
  Object.assign(Q, { tw, ow });
  Q.bundle = function (r, o) {
    const { n, item } = o, t = Math.floor(n / 10), u = n % 10;
    return { scene: 'bundle', act: true, p: { n, item, grab: o.grab || 10 }, say: o.grab === 1 ? 'Put 10 pencils in the band. Tap them one by one.' : 'Make as many bundles of 10 as you can.', ask: 'How many tens and ones?', eq: o.tensOnly ? [S(t), t === 1 ? 'ten' : 'tens', '=', S(n)] : [S(t), t === 1 ? 'ten' : 'tens', S(u), u === 1 ? 'one' : 'ones', '|', 'is', S(n)], how: ['Put 10 in each bundle.', u ? `There ${are(t)} ${tw(t)} and ${ow(u)} left over.` : `There ${are(t)} ${tw(t)} and no ones left over.`, `${tw(t)} and ${ow(u)} is ${n}.`], why: `${n} is ${tw(t)} and ${ow(u)}.` };
  };
  Q.build = function (r, o) {
    const { n } = o, t = Math.floor(n / 10), u = n % 10;
    return { scene: 'blocks', act: true, p: { mode: 'build', n, style: o.style }, say: o.riddle ? `Make the number with ${tw(t)} and ${ow(u)}.` : o.style === 'sketch' ? `Draw ${n}. Use lines for tens and dots for ones.` : `Make ${n} with tens and ones.`, ask: o.riddle ? 'What number is it?' : 'How many tens and ones?', eq: o.riddle ? [S(n)] : o.value ? [S(t), t === 1 ? 'ten is' : 'tens is', S(t * 10), '|', S(u), u === 1 ? 'one is' : 'ones is', S(u)] : [n, 'is', S(t), t === 1 ? 'ten' : 'tens', S(u), u === 1 ? 'one' : 'ones'], how: [`${n} has a ${t} in the tens place. Use ${tw(t)}.`, `It has a ${u} in the ones place. Use ${ow(u)}.`, `${tw(t)} and ${ow(u)} is ${n}.`], why: `${n} is ${t * 10} and ${u}.` };
  };
  Q.read = function (r, o) {
    const { n } = o, t = Math.floor(n / 10), u = n % 10;
    return { scene: 'blocks', act: false, p: { mode: 'read', n, style: o.style }, say: 'What number do the blocks show?', eq: o.short ? [S(n)] : [S(t), t === 1 ? 'ten' : 'tens', S(u), u === 1 ? 'one' : 'ones', '|', 'is', S(n)], how: [`Count the tens. There ${are(t)} ${t}. That is ${t * 10}.`, u ? `Count the ones. There ${are(u)} ${u}.` : 'There are no ones.', `${t * 10} and ${u} is ${n}.`], why: `${tw(t)} and ${ow(u)} is ${n}.` };
  };
  Q.value = function (r, o) {
    const { n } = o, t = Math.floor(n / 10), u = n % 10;
    return { scene: 'blocks', act: false, p: { mode: 'read', n, digits: true }, say: `Look at ${n}. What does each digit mean?`, eq: [S(t), t === 1 ? 'ten is' : 'tens is', S(t * 10), '|', S(u), u === 1 ? 'one is' : 'ones is', S(u)], how: [`The ${t} is in the tens place. ${tw(t)} is ${t * 10}.`, `The ${u} is in the ones place. ${ow(u)} is ${u}.`, `${t * 10} and ${u} make ${n}.`], why: `In ${n}, the ${t} means ${t * 10}.` };
  };
  Q.trade = function (r, o) {
    const { n, k } = o, t = Math.floor(n / 10), u = n % 10, t2 = t - k, u2 = u + 10 * k;
    return { scene: 'blocks', act: true, p: { mode: 'trade', n, goalT: t2 }, say: `Here is ${n}. Break ${k === 1 ? 'a ten' : tw(k)} into ones.`, ask: `Is it still ${n}? Count tens and ones.`, eq: [n, 'is', S(t2), t2 === 1 ? 'ten' : 'tens', S(u2), 'ones'], how: [`${n} is ${tw(t)} and ${ow(u)}.`, `Break ${k === 1 ? '1 ten' : tw(k)}. That gives ${10 * k} more ones.`, `Now it is ${tw(t2)} and ${ow(u2)}. It is still ${n}.`], why: `${tw(t2)} and ${u2} ones is another way to show ${n}.` };
  };
  Q.addBlocks = function (r, o) {
    const { a, b } = o, c = a + b, ta = Math.floor(a / 10), tb = Math.floor(b / 10), ua = a % 10, ub = b % 10, trade = ua + ub >= 10, tens = !ua && !ub;
    const parts = o.parts && !trade && ua + ub > 0 && ta + tb > 0;
    return { scene: 'blocks', act: o.act !== false, p: { mode: 'add', a, b, trade, free: o.act === false }, say: o.act === false ? `What is ${a} + ${b}?` : trade ? `Here are ${a} and ${b}. Put them together. Then make a ten.` : `Here are ${a} and ${b}. Put them together.`, ask: 'How many in all?', eq: parts ? [S(ta + tb), 'tens', S(ua + ub), ua + ub === 1 ? 'one' : 'ones', '|', a, '+', b, '=', S(c)] : [a, '+', b, '=', S(c)], how: tens ? [`${a} is ${tw(ta)}. ${b} is ${tw(tb)}.`, `${tw(ta)} and ${tw(tb)} is ${tw(ta + tb)}.`, `${tw(ta + tb)} is ${c}.`] : [`Add the ones. ${ua} and ${ub} is ${ua + ub}.` + (trade ? ` Make a ten. ${ow(ua + ub - 10)} ${are(ua + ub - 10)} left.` : ''), `Add the tens. ${ta} and ${tb}${trade ? ' and 1 more' : ''} is ${Math.floor(c / 10)}.`, `${tw(Math.floor(c / 10))} and ${ow(c % 10)} is ${c}.`], why: `${a} + ${b} = ${c}.`, trade };
  };
  Q.takeTens = function (r, o) {
    const { a, b } = o, c = a - b, ta = a / 10, tb = b / 10;
    return { scene: 'blocks', act: o.act !== false, p: { mode: 'take', a, b, free: o.act === false }, say: o.act === false ? `What is ${a} − ${b}?` : `Here is ${a}. Take away ${b}.`, ask: 'How many are left?', eq: o.words ? [ta, 'tens −', S(tb), 'tens =', S(ta - tb), 'tens', '|', a, '−', b, '=', S(c)] : [a, '−', b, '=', S(c)], how: [`${a} is ${tw(ta)}. ${b} is ${tw(tb)}.`, `Take ${tw(tb)} from ${tw(ta)}.`, `${tw(ta - tb)} ${are(ta - tb)} left. That is ${c}.`], why: `${ta} − ${tb} = ${ta - tb}, so ${a} − ${b} = ${c}.` };
  };

  /* ---------- greater, less, equal ---------- */
  Q.mouth = function (r, o) {
    const { a, b } = o, s = a > b ? '>' : a < b ? '<' : '=', word = { '>': 'is greater than', '<': 'is less than', '=': 'is equal to' }, ta = Math.floor(a / 10), tb = Math.floor(b / 10);
    const list = o.words ? ['>', '<'] : ['>', '<', '='];
    return { scene: 'mouth', act: false, p: { a, b, view: o.view || 'blocks', words: !!o.words }, say: o.words ? `Look at ${a} and ${b}. Which words are right?` : `Gus eats the greater number. Which sign goes between ${a} and ${b}?`, opts: list.map(x => o.words ? { t: word[x], v: x } : { t: x, v: x, say: word[x], big: true }), ans: list.indexOf(s), how: ta !== tb ? [`Look at the tens first. ${a} has ${tw(ta)}. ${b} has ${tw(tb)}.`, `${tw(Math.max(ta, tb))} is more than ${tw(Math.min(ta, tb))}.`, `${a} ${word[s]} ${b}.`] : a === b ? [`The tens are the same: ${ta}.`, `The ones are the same: ${a % 10}.`, `${a} is equal to ${b}.`] : [`The tens are the same: ${ta}. So look at the ones.`, `${a} has ${ow(a % 10)}. ${b} has ${ow(b % 10)}.`, `${a} ${word[s]} ${b}.`], why: `${a} ${word[s]} ${b}.` };
  };

  /* ---------- length ---------- */
  Q.order = function (r, o) {
    const { items, want } = o, s = [...items].sort((x, y) => want === 'long' ? y.len - x.len : x.len - y.len);
    return { scene: 'lengths', act: true, p: { mode: 'order', items, want }, say: want === 'long' ? 'Put these in order. Start with the longest.' : 'Put these in order. Start with the shortest.', how: ['Line up one end of each.', `Look at the other end. The ${s[0].c} one is the ${want === 'long' ? 'longest' : 'shortest'}.`, `The order is ${s.map(x => x.c).join(', ')}.`], why: 'Line up the ends. Then you can see which is longer.' };
  };
  Q.string = function (r, o) {
    const { A, B, len } = o, askLong = o.want === 'long', big = A.len > B.len ? A : B, sm = A.len > B.len ? B : A, right = askLong ? big : sm;
    return { scene: 'lengths', act: true, p: { mode: 'string', A, B, len }, say: `The ${A.c} and the ${B.c} ribbon are far apart. Hold the string next to each one.`, ask: `Which ribbon is ${askLong ? 'longer' : 'shorter'}?`, opts: [{ t: cap(A.c), c: A.c }, { t: cap(B.c), c: B.c }], ans: right === A ? 0 : 1, how: [`The ${big.c} ribbon is longer than the string.`, `The ${sm.c} ribbon is shorter than the string.`, `So the ${big.c} ribbon is longer than the ${sm.c} ribbon.`], why: `The string helped you compare. ${cap(big.c)} is longer.` };
  };
  Q.measure = function (r, o) {
    const { len, unit, c } = o, u = BP.noun(unit, 2);
    return { scene: 'lengths', act: o.act !== false, p: { mode: o.act === false ? 'ruler' : 'measure', len, unit, c }, say: o.act === false ? `How many ${u} long is the ribbon?` : `How long is the ribbon? Lay ${u} from end to end.`, ask: `How many ${u} long is it?`, eq: ['about', S(len), u], how: [`Start at one end. Lay the first ${BP.noun(unit, 1)} there.`, 'Lay the next one so they touch. Leave no gaps.', `Count them. It is about ${len} ${u} long.`], why: `It is about ${len} ${u} long.` };
  };

  /* ---------- data ---------- */
  Q.tally = function (r, o) {
    const { cats, title } = o, t = o.focus;
    return { scene: 'data', act: true, p: { mode: 'tally', cats, title }, say: 'Tap each one to count it. Watch the tally marks.', ask: `How many ${cats[t].name} are there?`, eq: [S(cats[t].n)], how: ['Make 1 tally mark for each thing.', 'The fifth mark goes across. That makes a group of 5.', `The ${cats[t].name} row shows ${cats[t].n}.`], why: `There are ${cats[t].n} ${cats[t].name}.` };
  };
  Q.graph = function (r, o) {
    const { cats, title, view, form } = o, max = Math.max(...cats.map(c => c.n)), min = Math.min(...cats.map(c => c.n)), q = { scene: 'data', act: false, p: { mode: 'read', view, cats, title }, tag: 'graph' };
    const [x, y] = o.pair || [0, 1], X = cats[x], Y = cats[y], read = { pics: 'Each picture is 1 vote.', bars: 'Look at the end of the bar. Read the number.', tally: 'Count the marks. A group with a line across is 5.' }[view];
    if (form === 'most' || form === 'least') { const v = form === 'most' ? max : min; Object.assign(q, { say: `Which has the ${form === 'most' ? 'most' : 'fewest'} votes?`, opts: cats.map(c => ({ t: cap(c.name), i: c.item, c: c.c })), ans: cats.findIndex(c => c.n === v), how: [read, `The ${form === 'most' ? 'longest' : 'shortest'} row is ${cats.find(c => c.n === v).name}.`, `${cap(cats.find(c => c.n === v).name)} has ${v}.`], why: `${cap(cats.find(c => c.n === v).name)} has the ${form === 'most' ? 'most' : 'fewest'}.` }); }
    else if (form === 'count') Object.assign(q, { say: `How many votes did ${X.name} get?`, eq: [S(X.n)], how: [read, `Find the row for ${X.name}.`, `It shows ${X.n}.`], why: `${cap(X.name)} got ${X.n}.` });
    else if (form === 'more') { const [B, L] = X.n >= Y.n ? [X, Y] : [Y, X]; Object.assign(q, { say: `How many more votes did ${B.name} get than ${L.name}?`, eq: o.bare ? [S(B.n - L.n)] : [B.n, '−', L.n, '=', S(B.n - L.n)], how: [`${cap(B.name)} has ${B.n}. ${cap(L.name)} has ${L.n}.`, 'Find how many more. Take away.', `${B.n} − ${L.n} = ${B.n - L.n}.`], why: `${cap(B.name)} got ${B.n - L.n} more.` }); }
    else if (form === 'sum') Object.assign(q, { say: `How many votes did ${X.name} and ${Y.name} get in all?`, eq: o.bare ? [S(X.n + Y.n)] : [X.n, '+', Y.n, '=', S(X.n + Y.n)], how: [`${cap(X.name)} has ${X.n}. ${cap(Y.name)} has ${Y.n}.`, 'In all means add.', `${X.n} + ${Y.n} = ${X.n + Y.n}.`], why: `They got ${X.n + Y.n} in all.` });
    else { const ns = cats.map(c => c.n), c = ns.reduce((p, v) => p + v, 0); Object.assign(q, { say: 'How many votes are there in all?', eq: [...ns.flatMap((v, i) => i ? ['+', v] : [v]), '=', S(c)], how: [`The rows show ${ns.join(', ')}.`, 'Add all the rows.', `${ns.join(' + ')} = ${c}.`], why: `There are ${c} votes in all.` }); }
    return q;
  };
  Q.makeGraph = (r, o) => ({ scene: 'data', act: true, p: { mode: 'build', from: o.from, view: o.view, cats: o.cats, title: o.title }, say: o.view === 'bars' ? 'Use the tally chart. Make each bar the right size.' : 'Use the tally chart. Put in the right number of pictures.', how: ['Read 1 row of the tally chart.', 'Make the graph row show the same number.', o.cats.map(c => `${cap(c.name)} ${c.n}`).join(', ') + '.'], why: 'The chart and the graph show the same numbers.' });

  /* ---------- time ---------- */
  const tell = (h, m) => m ? 'half past ' + h : h + " o'clock", dig = (h, m) => h + ':' + (m ? '30' : '00');
  Object.assign(Q, { tell, dig });
  const howTime = (h, m) => m ? ['The long hand points to 6. That means half past.', `The short hand is half way from ${h} to ${h % 12 + 1}.`, `It is half past ${h}.`] : ['The long hand points to 12. That means o\'clock.', `The short hand points to ${h}.`, `It is ${h} o'clock.`];
  Q.setTime = (r, o) => ({ scene: 'clock', act: true, p: { mode: 'set', h: o.h, m: o.m, digital: o.digital, start: o.start }, say: o.digital ? `Turn the hands to show ${dig(o.h, o.m)}.` : `Turn the hands to show ${tell(o.h, o.m)}.`, how: howTime(o.h, o.m), why: `${dig(o.h, o.m)} is ${tell(o.h, o.m)}.` });
  Q.readTime = function (r, o) {
    const { h, m } = o, base = { scene: 'clock', act: false, p: { mode: 'read', h, m, hourOnly: o.hourOnly }, say: 'What time is it?', how: howTime(h, m), why: `It is ${tell(h, m)}.` };
    if (o.form === 'box') return { ...base, eq: m ? ['half past', S(h)] : [S(h), "o'clock"] };
    const f = o.form === 'digital' ? dig : tell, alt = m ? [f(h, 0), f(h % 12 + 1, 30)] : [f(h, 30), f(h % 12 + 1, 0)];
    return { ...base, ...choose(r, f(h, m), alt) };
  };

  /* ---------- shapes ---------- */
  Q.SH = {   // name, straight sides, corners
    circle: ['circle', 0, 0], triangle: ['triangle', 3, 3], square: ['square', 4, 4], rectangle: ['rectangle', 4, 4], rhombus: ['rhombus', 4, 4], trapezoid: ['trapezoid', 4, 4], hexagon: ['hexagon', 6, 6], pentagon: ['5-sided shape', 5, 5]
  };
  Q.SO = {   // name, flat surfaces, corners, edges, rolls
    cube: ['cube', 6, 8, 12], prism: ['rectangular prism', 6, 8, 12], cylinder: ['cylinder', 2, 0, 0], cone: ['cone', 1, 0, 0], sphere: ['sphere', 0, 0, 0]
  };
  Q.bins = (r, o) => ({ scene: 'bins', act: true, p: { cards: o.cards, bins: o.bins }, say: o.say, how: o.how, why: o.why });
  Q.trace = function (r, o) {
    const [name, s, v] = Q.SH[o.shape];
    return { scene: 'trace', act: true, p: { shape: o.shape, turn: o.turn || 0 }, say: 'Tap every corner of this shape.', ask: 'How many straight sides and corners?', eq: [S(s), 'sides', '|', S(v), 'corners'], how: [`Count the corners. There are ${v}.`, `Count the straight sides. There are ${s}.`, `It is a ${name}.`], why: `A ${name} has ${s} sides and ${v} corners.` };
  };
  Q.compose = (r, o) => ({ scene: 'compose', act: true, p: { puzzle: o.puzzle, extra: o.extra || [] }, say: o.say, ask: o.ask, eq: o.eq, how: o.how, why: o.why });
  Q.cut = (r, o) => ({ scene: 'cut', act: true, p: { shape: o.shape, want: o.want, lines: o.lines || 1, shade: o.shade || 0 }, say: o.say, ask: o.ask, eq: o.eq, opts: o.opts, ans: o.ans, how: o.how, why: o.why });
  Q.solid = function (r, o) {
    const [name, f, v, e] = Q.SO[o.solid], show = o.find;
    const eq = show === 'faces' ? [S(f), 'flat surfaces'] : show === 'corners' ? [S(v), 'corners'] : [S(e), 'edges'];
    return { scene: 'solid', act: show !== 'edges', p: { solid: o.solid, find: show }, say: show === 'faces' ? 'Turn the shape. Tap every flat surface.' : show === 'corners' ? 'Turn the shape. Tap every corner.' : 'Turn the shape. Count the edges.', ask: show === 'faces' ? 'How many flat surfaces?' : 'How many corners?', eq, how: ['Turn the shape so you can see all of it.', show === 'faces' ? `Color each flat surface. There ${are(f)} ${f}.` : show === 'corners' ? `Mark each corner. There are ${v}.` : `Count the edges: 4 on top, 4 below, 4 going up. That is ${e}.`, `It is a ${name}.`], why: `A ${name} has ${show === 'faces' ? f + ' flat ' + (f === 1 ? 'surface' : 'surfaces') : show === 'corners' ? v + ' corners' : e + ' edges'}.` };
  };
  Q.stack = (r, o) => ({ scene: 'stack', act: true, p: { goal: o.goal, tray: o.tray }, say: o.say || 'Build the same thing. Use the blocks.', how: o.how, why: o.why });

  /* ---------- tap all the cards that fit ---------- */
  Q.pick = (r, o) => ({ scene: 'pick', act: true, p: { cards: r.shuffle(o.cards) }, say: o.say, how: o.how, why: o.why, tag: o.tag });
  Q.which = (r, o) => ({ scene: o.scene || 'show', act: false, p: o.p || {}, say: o.say, show: o.show, ...choose(r, o.right, o.wrong), how: o.how, why: o.why, tag: o.tag });

  /* ---------- "Is Gus right?" turns any one-box question into a checking question ---------- */
  Q.gus = function (r, q, wrong) {
    const row = q.eq.lastIndexOf('|') >= 0 ? q.eq.slice(q.eq.lastIndexOf('|') + 1) : q.eq, k = row.findIndex(t => t && t.a !== undefined), v = row[k].a, ok = r.chance(.45), w = ok ? v : (wrong !== undefined && wrong !== v && wrong >= 0 ? wrong : r.pick([v + 1, v > 0 ? v - 1 : v + 1]));
    const line = row.map((t, i) => i === k ? w : typeof t === 'object' ? t.a : t).join(' ');
    return { scene: q.scene, act: false, p: { ...q.p, free: true }, item: q.item, say: `Gus says ${line}. Is Gus right?`, show: line, opts: [{ t: 'Yes', i: 'yes' }, { t: 'No', i: 'no' }], ans: ok ? 0 : 1, how: [...q.how.slice(0, 2), q.how[2] + (ok ? ' Gus is right.' : ` Gus said ${w}. Gus is not right.`)], why: ok ? `Yes! ${q.why}` : `Good check. ${q.why}`, tag: 'check' };
  };

  /* ---------- what a wrong answer may mean ---------- */
  Q.check = (q, vals, live) => { const a = live || q.eq.filter(t => t && t.a !== undefined).map(t => t.a); return a.map((x, i) => x === vals[i]); };
  Q.diagnose = function (q, vals, live) {
    const row = q.eq.filter(t => t !== '|'), slots = row.filter(t => t && t.a !== undefined), ok = Q.check(q, vals, live), k = ok.indexOf(false), want = live ? live[k] : slots[k].a, v = vals[k];
    const nums = row.filter(t => typeof t === 'number'), op = row.find(t => t === '+' || t === '−');
    if (v === undefined || Number.isNaN(v)) return ['Left a box empty', 'Fill in every box.'];
    if (q.live) return ['Parts do not match', 'Count what is in the box. Then count what is out.'];
    if (want >= 10 && v >= 10 && v !== want && Math.floor(want / 10) === v % 10 && want % 10 === Math.floor(v / 10)) return ['Mixed up tens and ones', `Look at the digits. ${want >= 100 ? '' : 'Which one is the tens?'}`.trim()];
    if (Math.abs(v - want) === 1) return ['One away', 'So close! Count one more time.'];
    if (want >= 10 && Math.abs(v - want) === 10) return ['One ten away', 'The ones are right. Look at the tens.'];
    if (op && nums.length >= 2 && slots.length === 1) { const [x, y] = nums; if (op === '−' && v === x + y) return ['Added, did not take away', 'Look at the sign. It says take away.']; if (op === '+' && v === Math.abs(x - y) && want !== v) return ['Took away, did not add', 'Look at the sign. It says add.']; }
    if (nums.includes(v)) return ['Wrote a number from the question', `You wrote ${v}. That number is already there. What are we looking for?`];
    if (q.trade && want - v > 0 && (want - v) % 10 === 0) return ['Forgot the new ten', 'You made a new ten. Count it too.'];
    return ['Not yet', q.how[0]];
  };

  if (typeof module !== 'undefined') module.exports = BP;
})(typeof window !== 'undefined' ? window : globalThis);
