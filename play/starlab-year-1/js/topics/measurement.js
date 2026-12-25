import { rand, pick, shuffle, sample, chance, numberOptions, NAMES } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const COLOURS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink'];
const THINGS = ['ribbon', 'snake', 'scarf', 'train', 'rope', 'worm'];
const UNITS = [
  { e: '📎', one: 'paperclip', many: 'paperclips' },
  { e: '🟦', one: 'block', many: 'blocks' }
];

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const swatch = (c) => `<span style="display:inline-block;width:0.9em;height:0.9em;border-radius:6px;background:${V.PALETTE[c]};border:3px solid #1F2937;vertical-align:-0.1em"></span> ${cap(c)}`;

/** Choice input from [label, value] pairs. */
function choice(pairs, answer, mix = true) {
  const options = pairs.map(([label, value]) => ({ label, value }));
  return { kind: 'choice', options: mix ? shuffle(options) : options, answer };
}

/** Choice input whose labels are numbers with a unit word/emoji after them. */
function unitChoice(answer, unitText, opts) {
  const options = numberOptions(answer, opts).map((o) => ({ label: `${o.value} ${unitText}`, value: o.value }));
  return { kind: 'choice', options, answer };
}

/** Text for a balance pan: repeated emoji when short, otherwise "6 🟦". */
const pan = (e, n) => (n <= 4 ? e.repeat(n) : `${n} ${e}`);

/* Things ordered from lightest to heaviest (only pairs at least 2 apart are compared). */
const MASS = [
  { e: '🪶', name: 'feather' },
  { e: '🍓', name: 'strawberry' },
  { e: '🥚', name: 'egg' },
  { e: '🍎', name: 'apple' },
  { e: '🍍', name: 'pineapple' },
  { e: '🍉', name: 'watermelon' }
];

const FRUIT = [
  { e: '🍎', one: 'apple', many: 'apples' },
  { e: '🍐', one: 'pear', many: 'pears' },
  { e: '🍊', one: 'orange', many: 'oranges' },
  { e: '🍋', one: 'lemon', many: 'lemons' },
  { e: '🥕', one: 'carrot', many: 'carrots' },
  { e: '🥔', one: 'potato', many: 'potatoes' }
];

const CONTAINERS = [
  { e: '🪣', name: 'bucket' },
  { e: '🫖', name: 'teapot' },
  { e: '🥣', name: 'bowl' },
  { e: '🫙', name: 'jar' },
  { e: '🏺', name: 'vase' },
  { e: '🧴', name: 'bottle' }
];

const ANIMALS = [
  { e: '🐘', name: 'elephant' },
  { e: '🦘', name: 'kangaroo' },
  { e: '🐨', name: 'koala' },
  { e: '🐶', name: 'dog' },
  { e: '🐱', name: 'cat' },
  { e: '🐰', name: 'rabbit' },
  { e: '🐭', name: 'mouse' },
  { e: '🐸', name: 'frog' }
];

/* ---------- level generators ---------- */

// L1 longer / shorter
function longerShorter() {
  const [c1, c2] = sample(COLOURS, 2);
  const [a, b] = sample(range(2, 11), 2);
  const thing = pick(THINGS);
  const visual = V.bars([
    { label: cap(c1), length: a, color: c1 },
    { label: cap(c2), length: b, color: c2 }
  ]);
  const longer = a > b ? c1 : c2;
  const shorter = a > b ? c2 : c1;
  if (chance(0.65)) {
    const askLong = chance();
    const ans = askLong ? longer : shorter;
    return {
      prompt: `Which ${thing} is <b>${askLong ? 'longer' : 'shorter'}</b>?`,
      visual,
      input: choice([[swatch(c1), c1], [swatch(c2), c2]], ans, false),
      hint: 'Both start at the same line. Which one stops further along?',
      explain: `The ${longer} ${thing} reaches further, so it is longer. The ${shorter} one is shorter. The answer is <b>${cap(ans)}</b>.`
    };
  }
  const ans = c1 === longer ? 'longer' : 'shorter';
  return {
    prompt: `Is the <b>${c1}</b> ${thing} longer or shorter than the ${c2} one?`,
    visual,
    input: choice([['Longer', 'longer'], ['Shorter', 'shorter']], ans, false),
    hint: `Look at the end of the ${c1} ${thing}. Does it go past the ${c2} one or stop before it?`,
    explain: `The ${c1} ${thing} ${ans === 'longer' ? 'goes past' : 'stops before'} the end of the ${c2} one, so it is <b>${ans}</b>.`
  };
}

// L2 informal units
function informalUnits() {
  const u = pick(UNITS);
  const thing = pick(THINGS);
  if (chance(0.55)) {
    const c = pick(COLOURS);
    const n = rand(3, 12);
    return {
      prompt: `How many ${u.many} long is the ${thing}?`,
      visual: V.bars([{ label: cap(c), length: n, color: c }], { unit: u.e, showUnits: true }),
      input: { kind: 'number', answer: n },
      hint: `Touch each ${u.one} as you count, from the start to the end.`,
      explain: `Count the ${u.many} under the ${thing}: there are <b>${n}</b>, so it is ${n} ${u.many} long.`
    };
  }
  const cols = sample(COLOURS, 3);
  const lens = sample(range(3, 11), 3);
  const k = rand(0, 2);
  return {
    prompt: `Which ${thing} is <b>${lens[k]} ${u.many}</b> long?`,
    visual: V.bars(cols.map((c, i) => ({ label: cap(c), length: lens[i], color: c })), { unit: u.e, showUnits: true }),
    input: choice(cols.map((c) => [swatch(c), c]), cols[k], false),
    hint: `Count the ${u.many} under each ${thing}. Which one has ${lens[k]}?`,
    explain: `${cols.map((c, i) => `${cap(c)}: ${lens[i]}`).join(', ')}. The ${thing} with ${lens[k]} ${u.many} is <b>${cap(cols[k])}</b>.`
  };
}

// L3 longest / shortest / order
function longestShortest() {
  const n = rand(3, 4);
  const cols = sample(COLOURS, n);
  const lens = sample(range(2, 12), n);
  const thing = pick(THINGS);
  const items = cols.map((c, i) => ({ c, len: lens[i] }));
  const visual = V.bars(items.map((it) => ({ label: cap(it.c), length: it.len, color: it.c })));
  const sorted = [...items].sort((x, y) => x.len - y.len);
  if (chance(0.6)) {
    const askLong = chance();
    const ans = askLong ? sorted[n - 1].c : sorted[0].c;
    return {
      prompt: `Which ${thing} is the <b>${askLong ? 'longest' : 'shortest'}</b>?`,
      visual,
      input: choice(cols.map((c) => [swatch(c), c]), ans, false),
      hint: `Compare the ends. Which one ${askLong ? 'reaches the furthest' : 'stops first'}?`,
      explain: `From shortest to longest: ${sorted.map((it) => cap(it.c)).join(', ')}. The ${askLong ? 'longest' : 'shortest'} is <b>${cap(ans)}</b>.`
    };
  }
  const asc = chance();
  const list = asc ? sorted : [...sorted].reverse();
  return {
    prompt: `Order the ${thing}s from <b>${asc ? 'shortest to longest' : 'longest to shortest'}</b>.`,
    visual,
    input: { kind: 'order', items: shuffle(items.map((it) => ({ label: swatch(it.c), value: it.len }))), direction: asc ? 'asc' : 'desc' },
    hint: `Find the ${asc ? 'shortest' : 'longest'} one first, then the next.`,
    explain: `The order is <b>${list.map((it) => cap(it.c)).join(', ')}</b>.`
  };
}

// L4 heavier / lighter on a balance
function heavierLighter() {
  let i;
  let j;
  do {
    [i, j] = sample(range(0, MASS.length - 1), 2);
  } while (Math.abs(i - j) < 2);
  const light = MASS[Math.min(i, j)];
  const heavy = MASS[Math.max(i, j)];
  const heavyLeft = chance();
  const left = heavyLeft ? heavy : light;
  const right = heavyLeft ? light : heavy;
  const tilt = heavyLeft ? -1 : 1;
  const r = Math.random();
  if (r < 0.6) {
    const askHeavy = chance();
    const ans = askHeavy ? heavy : light;
    return {
      prompt: `Which is <b>${askHeavy ? 'heavier' : 'lighter'}</b>?`,
      say: `Which is ${askHeavy ? 'heavier' : 'lighter'}, the ${left.name} or the ${right.name}?`,
      visual: V.balance({ left: left.e, right: right.e, tilt }),
      input: choice([[left.e, left.name], [right.e, right.name]], ans.name, false),
      hint: 'On a balance, the heavier side goes down. Which pan is lower?',
      explain: `The ${heavy.e} pan goes down, so the ${heavy.name} is heavier and the ${light.name} is lighter. The answer is <b>${ans.e}</b>.`
    };
  }
  if (r < 0.85) {
    const thing = chance() ? heavy : light;
    const word = thing === heavy ? 'heavier' : 'lighter';
    const good = V.balance({ left: left.e, right: right.e, tilt });
    const bad = V.balance({ left: left.e, right: right.e, tilt: -tilt });
    return {
      prompt: `Which balance shows that the ${thing.e} is <b>${word}</b>?`,
      say: `Which balance shows that the ${thing.name} is ${word}?`,
      input: choice([[good, 'good'], [bad, 'bad']], 'good'),
      hint: `The heavier thing makes its pan go down. Where should the ${thing.e} pan be?`,
      explain: `The ${heavy.name} is heavier, so the ${heavy.e} pan must be the lower one. <b>That is the balance with the ${heavy.e} side down.</b>`
    };
  }
  const f = pick(FRUIT);
  const n = rand(2, 4);
  return {
    prompt: 'The balance is <b>level</b>. What does that tell us?',
    visual: V.balance({ left: f.e, right: pan('🟦', n), tilt: 0 }),
    input: choice([
      [`The ${f.one} is heavier`, 'left'],
      ['The blocks are heavier', 'right'],
      ['They weigh the same', 'same']
    ], 'same', false),
    hint: 'Is either pan lower than the other?',
    explain: `Neither side goes down, so the ${f.one} and the ${n} blocks <b>weigh the same</b>.`
  };
}

// L5 balance equivalence
function balanceEquivalence() {
  const f = pick(FRUIT);
  const n = rand(2, 5);
  const r = Math.random();
  if (r < 0.4) {
    const k = rand(2, 4);
    return {
      prompt: `1 ${f.e} balances ${n} 🟦. How many 🟦 balance <b>${k} ${f.e}</b>?`,
      say: `One ${f.one} balances ${n} blocks. How many blocks balance ${k} ${f.many}?`,
      visual: V.balance({ left: f.e, right: pan('🟦', n), tilt: 0 }),
      input: { kind: 'number', answer: k * n },
      hint: `Each ${f.one} needs its own ${n} blocks. Count on in ${n}s for each ${f.one}.`,
      explain: `${Array(k).fill(n).join(' + ')} = <b>${k * n}</b> blocks balance ${k} ${f.many}.`
    };
  }
  if (r < 0.7) {
    const k = rand(2, 3);
    return {
      prompt: `${k} ${f.e} balance ${k * n} 🟦. How many 🟦 balance <b>1 ${f.e}</b>?`,
      say: `${k} ${f.many} balance ${k * n} blocks. How many blocks balance one ${f.one}?`,
      visual: V.balance({ left: pan(f.e, k), right: pan('🟦', k * n), tilt: 0 }),
      input: { kind: 'number', answer: n },
      hint: `Share the ${k * n} blocks fairly between the ${k} ${f.many}.`,
      explain: `${k * n} blocks shared between ${k} ${f.many} is ${n} each, because ${Array(k).fill(n).join(' + ')} = ${k * n}. One ${f.one} balances <b>${n}</b> blocks.`
    };
  }
  const k = rand(2, 3);
  return {
    prompt: `1 ${f.e} balances ${n} 🟦. What balances <b>${k} ${f.e}</b>?`,
    say: `One ${f.one} balances ${n} blocks. What balances ${k} ${f.many}?`,
    visual: V.balance({ left: f.e, right: pan('🟦', n), tilt: 0 }),
    input: unitChoice(k * n, '🟦', { min: 1, max: 30, offsets: [-n, n, -1, 1, 1 - n], extra: [n, k + n] }),
    hint: `How many blocks for the first ${f.one}? How many more for the next?`,
    explain: `Each ${f.one} is worth ${n} blocks. ${Array(k).fill(n).join(' + ')} = ${k * n}, so <b>${k * n} 🟦</b>.`
  };
}

// L6 capacity in cups
function capacity() {
  const [a, b] = sample(CONTAINERS, 2);
  const cupRow = (c, n) => V.row(V.bigText(c.e), V.bigText('='), V.objects(n, '☕', { perRow: 10 }));
  const r = Math.random();
  if (r < 0.25) {
    const n = rand(6, 15);
    return {
      prompt: `How many cups of water fill the <b>${a.name}</b>?`,
      visual: cupRow(a, n),
      input: { kind: 'number', answer: n },
      hint: 'Count the cups in fives, then count on.',
      explain: `There are ${n} cups, so the ${a.name} holds <b>${n}</b> cups.`
    };
  }
  const [x, y] = sample(range(3, 12), 2);
  const visual = `${cupRow(a, x)}${cupRow(b, y)}`;
  if (r < 0.55) {
    const askMore = chance();
    const ans = (x > y) === askMore ? a : b;
    return {
      prompt: `Which holds <b>${askMore ? 'more' : 'less'}</b> water?`,
      say: `Which holds ${askMore ? 'more' : 'less'} water, the ${a.name} or the ${b.name}?`,
      visual,
      input: choice([[a.e, a.name], [b.e, b.name]], ans.name, false),
      hint: 'Count the cups each one holds. Which number is bigger?',
      explain: `The ${a.name} holds ${x} cups and the ${b.name} holds ${y} cups. The answer is the <b>${ans.name} ${ans.e}</b>.`
    };
  }
  if (r < 0.8) {
    const big = x > y ? a : b;
    const small = x > y ? b : a;
    const d = Math.abs(x - y);
    return {
      prompt: `How many <b>more</b> cups does the ${big.name} hold than the ${small.name}?`,
      visual,
      input: { kind: 'number', answer: d },
      hint: `Match the cups up in pairs. How many cups does the ${big.name} have left over?`,
      explain: `${Math.max(x, y)} − ${Math.min(x, y)} = <b>${d}</b>. The ${big.name} holds ${d} more cups.`
    };
  }
  const each = rand(3, 6);
  const k = rand(2, 3);
  return {
    prompt: `One ${a.name} holds ${each} cups. How many cups fill <b>${k}</b> ${a.name}s?`,
    visual: V.row(V.bigText(a.e.repeat(k)), V.caption(`each ${a.e} = ${each} ☕`)),
    input: { kind: 'number', answer: each * k },
    hint: `Count on ${each} for every ${a.name}.`,
    explain: `${Array(k).fill(each).join(' + ')} = <b>${each * k}</b> cups.`
  };
}

// L7 difference in length
function differenceLength() {
  const u = pick(UNITS);
  const thing = pick(THINGS);
  const [c1, c2] = sample(COLOURS, 2);
  const [a, b] = sample(range(3, 14), 2);
  const long = a > b ? { c: c1, n: a } : { c: c2, n: b };
  const short = a > b ? { c: c2, n: b } : { c: c1, n: a };
  const d = long.n - short.n;
  const r = Math.random();
  if (r < 0.4) {
    return {
      prompt: `How many ${u.many} <b>longer</b> is the ${long.c} ${thing} than the ${short.c} one?`,
      visual: V.bars([{ label: cap(c1), length: a, color: c1 }, { label: cap(c2), length: b, color: c2 }], { unit: u.e, showUnits: true }),
      input: { kind: 'number', answer: d },
      hint: `Look past the end of the ${short.c} ${thing}. How many ${u.many} stick out?`,
      explain: `${long.n} − ${short.n} = <b>${d}</b>. The ${long.c} ${thing} is ${d} ${u.many} longer.`
    };
  }
  if (r < 0.7) {
    return {
      prompt: `How many ${u.many} <b>shorter</b> is the ${short.c} ${thing}?`,
      visual: V.bars([
        { label: `${cap(c1)} ${a}${u.e}`, length: a, color: c1 },
        { label: `${cap(c2)} ${b}${u.e}`, length: b, color: c2 }
      ]),
      input: { kind: 'number', answer: d },
      hint: `Count up from ${short.n} to ${long.n}.`,
      explain: `From ${short.n} up to ${long.n} is ${d} jumps: ${long.n} − ${short.n} = <b>${d}</b>.`
    };
  }
  return {
    prompt: `The ${short.c} ${thing} is ${short.n} ${u.many}. How many more to match the ${long.c} one?`,
    say: `The ${short.c} ${thing} is ${short.n} ${u.many} long. The ${long.c} one is ${long.n}. How many more ${u.many} make them match?`,
    visual: V.bars([{ label: `${cap(long.c)} ${long.n}${u.e}`, length: long.n, color: long.c }, { label: `${cap(short.c)} ${short.n}${u.e}`, length: short.n, color: short.c }]),
    input: { kind: 'blanks', parts: [String(short.n), '+', null, '=', String(long.n)], answers: [d] },
    hint: `What do you add to ${short.n} to make ${long.n}?`,
    explain: `${short.n} + <b>${d}</b> = ${long.n}, so it needs ${d} more ${u.many}.`
  };
}

// L8 cm ruler starting at 0
function rulerFromZero() {
  const item = pick(['pencil', 'ribbon']);
  const color = pick(COLOURS);
  if (chance(0.6)) {
    const len = rand(2, 14);
    return {
      prompt: `How long is the <b>${item}</b>?`,
      visual: V.ruler({ length: len, start: 0, max: 15, color, item }),
      input: { kind: 'number', answer: len, suffix: 'cm' },
      hint: `The ${item} starts at 0. Follow the dotted line at the end down to the ruler.`,
      explain: `It starts at 0 and ends at ${len}, so the ${item} is <b>${len}</b> cm long.`
    };
  }
  const len = rand(2, 14);
  const what = pick([['🐛', 'caterpillar'], ['🪱', 'worm'], ['🖍️', 'crayon'], ['🥕', 'carrot'], ['🦎', 'lizard']]);
  return {
    prompt: `A ${what[1]} is <b>${len} cm</b> long. It starts at 0. Tap where it ends.`,
    visual: V.bigText(`${what[0]} ${len} cm`),
    input: { kind: 'line', min: 0, max: 15, step: 1, labelEvery: 5, answer: len },
    hint: 'Each jump of one mark is 1 cm. Start at 0 and count the jumps.',
    explain: `Starting at 0, ${len} jumps of 1 cm lands on <b>${len}</b>.`
  };
}

// L9 ruler not starting at 0
function rulerNotZero() {
  const item = pick(['pencil', 'ribbon']);
  const color = pick(COLOURS);
  const start = rand(1, 6);
  const len = rand(2, 9);
  const end = start + len;
  const visual = V.ruler({ length: len, start, max: 15, color, item });
  const r = Math.random();
  const explain = `It starts at ${start} and ends at ${end}. ${end} − ${start} = <b>${len}</b>, so the ${item} is ${len} cm long.`;
  const hint = `The ${item} does not start at 0. Count the centimetre jumps from where it starts to where it ends.`;
  if (r < 0.45) {
    return { prompt: `How long is the <b>${item}</b>?`, visual, input: { kind: 'number', answer: len, suffix: 'cm' }, hint, explain };
  }
  if (r < 0.75) {
    const options = numberOptions(len, { min: 1, max: 15, offsets: [-1, 1, 2], extra: [end] }).map((o) => ({ label: `${o.value} cm`, value: o.value }));
    return {
      prompt: `Careful! How long is the ${item}?`,
      visual,
      input: { kind: 'choice', options, answer: len },
      hint,
      explain: `${end} cm is where it ends, not how long it is. ${explain}`
    };
  }
  return {
    prompt: `Fill the gap to find the length of the ${item}.`,
    visual,
    input: { kind: 'blanks', parts: [String(end), '−', String(start), '=', null, 'cm'], answers: [len] },
    hint,
    explain
  };
}

// L10 transitive reasoning and chains
function transitive() {
  const r = Math.random();
  if (r < 0.3) {
    // three names, heights
    const [p, q, s] = sample(NAMES, 3); // p tallest, s shortest
    const facts = shuffle([
      chance() ? `${p} is taller than ${q}.` : `${q} is shorter than ${p}.`,
      chance() ? `${q} is taller than ${s}.` : `${s} is shorter than ${q}.`
    ]);
    const askTall = chance();
    const ans = askTall ? p : s;
    return {
      prompt: `${facts.join(' ')} Who is the <b>${askTall ? 'tallest' : 'shortest'}</b>?`,
      visual: V.lineup(['🧍', '🧍', '🧍'], { labels: shuffle([p, q, s]) }),
      input: choice([p, q, s].map((n) => [n, n]), ans),
      hint: `Who is in the middle? Put the three children in a line from tallest to shortest.`,
      explain: `${p} is taller than ${q}, and ${q} is taller than ${s}. Tallest to shortest: ${p}, ${q}, ${s}. The answer is <b>${ans}</b>.`
    };
  }
  if (r < 0.55) {
    // three animals on two balances
    const [h, m, l] = sample(ANIMALS, 3); // heavy, middle, light (by balance, not real life)
    const b1 = chance() ? V.balance({ left: h.e, right: m.e, tilt: -1 }) : V.balance({ left: m.e, right: h.e, tilt: 1 });
    const b2 = chance() ? V.balance({ left: m.e, right: l.e, tilt: -1 }) : V.balance({ left: l.e, right: m.e, tilt: 1 });
    const askHeavy = chance();
    const ans = askHeavy ? h : l;
    return {
      prompt: `These are toy animals. Which toy is the <b>${askHeavy ? 'heaviest' : 'lightest'}</b>?`,
      visual: V.row(b1, b2),
      input: choice([h, m, l].map((a) => [a.e, a.name]), ans.name),
      hint: `Which toy is on both balances? Is it heavier or lighter than each of the others?`,
      explain: `The ${h.name} is heavier than the ${m.name}, and the ${m.name} is heavier than the ${l.name}. So the ${askHeavy ? 'heaviest' : 'lightest'} is the <b>${ans.e} ${ans.name}</b>.`
    };
  }
  if (r < 0.75) {
    // order four toys from three balances
    const four = sample(ANIMALS, 4); // four[0] heaviest
    const bal = (x, y) => (chance() ? V.balance({ left: x.e, right: y.e, tilt: -1 }) : V.balance({ left: y.e, right: x.e, tilt: 1 }));
    const pairs = shuffle([[0, 1], [1, 2], [2, 3]]);
    const desc = chance();
    const list = desc ? four : [...four].reverse();
    return {
      prompt: `Order the toys from <b>${desc ? 'heaviest to lightest' : 'lightest to heaviest'}</b>.`,
      visual: V.row(...pairs.map(([x, y]) => bal(four[x], four[y]))),
      input: { kind: 'order', items: shuffle(four.map((a, i) => ({ label: a.e, value: 4 - i }))), direction: desc ? 'desc' : 'asc' },
      hint: 'Find the toy that is never on the high side. Then find who comes next.',
      explain: `${four[0].name} > ${four[1].name} > ${four[2].name} > ${four[3].name} (heaviest first). The order is <b>${list.map((a) => a.e).join(' ')}</b>.`
    };
  }
  // equivalence chain
  const [big, mid] = sample(FRUIT.concat([{ e: '🍍', one: 'pineapple', many: 'pineapples' }, { e: '🍉', one: 'watermelon', many: 'watermelons' }]), 2);
  const a = rand(2, 3);
  const b = rand(2, 4);
  return {
    prompt: `1 ${big.e} balances ${a} ${mid.e}. 1 ${mid.e} balances ${b} 🟦. How many 🟦 balance <b>1 ${big.e}</b>?`,
    say: `One ${big.one} balances ${a} ${mid.many}. One ${mid.one} balances ${b} blocks. How many blocks balance one ${big.one}?`,
    visual: V.row(V.balance({ left: big.e, right: pan(mid.e, a), tilt: 0 }), V.balance({ left: mid.e, right: pan('🟦', b), tilt: 0 })),
    input: { kind: 'number', answer: a * b },
    hint: `Swap each ${mid.e} for its blocks. How many blocks is each ${mid.e} worth?`,
    explain: `1 ${big.e} = ${a} ${mid.e}, and each ${mid.e} = ${b} 🟦. ${Array(a).fill(b).join(' + ')} = <b>${a * b}</b> blocks.`
  };
}

/* ---------- chapter ---------- */

export default {
  id: 'measurement',
  title: 'Length, Mass & Capacity',
  strand: 'measurement',
  icon: '📏',
  blurb: 'Compare and measure length, mass and capacity with units and rulers.',
  learn: [
    {
      title: 'Measuring length',
      text: 'Line things up at the same start. Count units end to end with no gaps, or use a ruler that starts at 0.',
      visual: V.bars([{ label: 'Red', length: 7, color: 'red' }, { label: 'Blue', length: 4, color: 'blue' }], { unit: '📎', showUnits: true })
    },
    {
      title: 'Heavier goes down',
      text: 'On a balance the heavier side goes down. If it is level, both sides weigh the same.',
      visual: V.balance({ left: '🍉', right: '🍓', tilt: -1 })
    },
    {
      title: 'Ruler not at 0?',
      text: 'Find where it starts and where it ends. Take away the start from the end to get the length.',
      visual: V.ruler({ length: 5, start: 3, max: 10, color: 'green' })
    }
  ],
  levels: [
    { title: 'Longer or shorter', gen: longerShorter },
    { title: 'Measure with paperclips', gen: informalUnits },
    { title: 'Longest and shortest', gen: longestShortest },
    { title: 'Heavier or lighter', gen: heavierLighter },
    { title: 'Balance puzzles', gen: balanceEquivalence },
    { title: 'Cups and capacity', gen: capacity },
    { title: 'How much longer?', gen: differenceLength },
    { title: 'Read a ruler', gen: rulerFromZero },
    { title: 'Ruler not at 0', gen: rulerNotZero },
    { title: 'Think it through', gen: transitive }
  ]
};
