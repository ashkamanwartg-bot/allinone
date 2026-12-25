import { rand, pick, shuffle, sample, numberOptions, textOptions, NAMES } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const any = (...gens) => pick(gens)();
const ITEMS = ['🍎', '🍓', '🍪', '🧁', '⭐', '🐞', '🌸', '🐚', '⚽', '🍩', '🥕', '🐟'];
const reps = (n, k) => Array(k).fill(n);
const addStr = (n, k) => Array(k).fill(n).join(' + ');
const addSay = (n, k) => Array(k).fill(n).join(' plus ');
const yesNo = (yes) => ({ kind: 'choice', options: [{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }], answer: yes ? 'yes' : 'no', columns: 2 });
const letters = ['a', 'b', 'c', 'd'];

/** Choice whose labels are visuals: first visual is correct. */
function visualChoice(correct, wrongs, columns = 3) {
  const opts = shuffle([correct, ...wrongs]).map((label, i) => ({ label, value: letters[i] }));
  const answer = opts.find((o) => o.label === correct).value;
  return { kind: 'choice', options: opts, answer, columns };
}

/** Unequal version of equal groups: one group changed by 1 or 2. */
function unequal(n, g) {
  const counts = reps(n, g);
  const i = rand(0, g - 1);
  counts[i] = n > 2 && Math.random() < 0.5 ? n - rand(1, Math.min(2, n - 1)) : n + rand(1, 2);
  return counts;
}

const CREATURES = [
  { e: '🐶', many: 'dogs', per: 4, part: 'legs' },
  { e: '🐨', many: 'koalas', per: 4, part: 'legs' },
  { e: '🦆', many: 'ducks', per: 2, part: 'legs' },
  { e: '🐞', many: 'ladybirds', per: 6, part: 'legs' },
  { e: '🕷️', many: 'spiders', per: 8, part: 'legs' },
  { e: '🐙', many: 'octopuses', per: 8, part: 'arms' },
  { e: '🚲', many: 'bikes', per: 2, part: 'wheels' },
  { e: '🚗', many: 'cars', per: 4, part: 'wheels' },
  { e: '🖐️', many: 'hands', per: 5, part: 'fingers' },
  { e: '🍀', many: 'lucky clovers', per: 4, part: 'leaves' }
];

/* ---------- chapter ---------- */

export default {
  id: 'groups',
  title: 'Groups, Arrays & Sharing',
  strand: 'number',
  icon: '🍪',
  blurb: 'Make equal groups, build arrays, share fairly and find leftovers.',
  learn: [
    {
      title: 'Equal groups',
      text: 'Equal groups have the same number in each group. 3 groups of 4 make 4 + 4 + 4 = 12.',
      visual: V.groups([4, 4, 4], '🍪')
    },
    {
      title: 'Arrays',
      text: 'An array has rows that go across. 2 rows of 5 is 5 + 5 = 10.',
      visual: V.array(2, 5, '🔵')
    },
    {
      title: 'Sharing fairly',
      text: 'Sharing equally means everyone gets the same. 12 shared by 3 friends is 4 each.',
      visual: V.groups([4, 4, 4], '🍓', { labels: ['Mia', 'Leo', 'Ava'] })
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Equal groups',
      gen: () => {
        const g = rand(2, 5);
        const n = rand(2, 5);
        const e = pick(ITEMS);
        const vis = V.groups(reps(n, g), e);
        return any(
          () => ({
            prompt: 'How many groups are there?',
            visual: vis,
            input: { kind: 'number', answer: g },
            hint: 'Count the plates, not the things on them.',
            explain: `Each plate is one group. There are <b>${g}</b> groups.`
          }),
          () => ({
            prompt: 'How many are in each group?',
            visual: vis,
            input: { kind: 'number', answer: n },
            hint: 'Count just one plate. Do the others match?',
            explain: `Every plate has the same number: <b>${n}</b>.`
          }),
          () => ({
            prompt: `${g} groups of ${n}. How many altogether?`,
            visual: vis,
            input: { kind: 'number', answer: g * n },
            hint: `Count on by ${n} for each plate.`,
            explain: `${addStr(n, g)} = <b>${g * n}</b>.`
          }),
          () => {
            const eq = Math.random() < 0.5;
            const counts = eq ? reps(n, g) : unequal(n, g);
            return {
              prompt: 'Are the groups equal?',
              visual: V.groups(counts, e),
              input: yesNo(eq),
              hint: 'Count each plate. Are they all the same?',
              explain: eq ? `Every plate has ${n}, so the answer is <b>Yes</b>.` : `The plates have ${counts.join(', ')}. They are not all the same, so <b>No</b>.`
            };
          }
        );
      }
    },
    /* 2 */
    {
      title: 'Equal or not?',
      gen: () => {
        const e = pick(ITEMS);
        return any(
          () => {
            const g = rand(2, 3);
            const n = rand(2, 4);
            const correct = V.groups(reps(n, g), e);
            const w1 = V.groups(unequal(n, g), e);
            const w2 = V.groups(unequal(n + 1, g), e);
            return {
              prompt: 'Which picture shows <b>equal</b> groups?',
              input: visualChoice(correct, w1 === w2 ? [w1] : [w1, w2], 3),
              hint: 'Equal groups have the same number on every plate.',
              explain: `Only one picture has ${n} on every plate. That is the <b>equal groups</b>.`
            };
          },
          () => {
            const g = rand(3, 4);
            const n = rand(3, 6);
            const counts = reps(n, g);
            const short = rand(1, Math.min(3, n - 1));
            const i = rand(0, g - 1);
            counts[i] = n - short;
            return {
              prompt: 'How many more does the small group need to make the groups equal?',
              visual: V.groups(counts, e),
              input: { kind: 'number', answer: short },
              hint: 'How many are on the full plates? Count on from the small plate.',
              explain: `The full plates have ${n}. The small one has ${n - short}. ${n - short} + ${short} = ${n}, so it needs <b>${short}</b> more.`
            };
          },
          () => {
            const g = 4;
            const n = rand(2, 5);
            const counts = reps(n, g);
            const odd = rand(0, g - 1);
            counts[odd] = chanceDiff(n);
            return {
              prompt: 'Which group is <b>not</b> equal to the others?',
              visual: V.groups(counts, e, { labels: ['1', '2', '3', '4'] }),
              input: { kind: 'choice', options: [1, 2, 3, 4].map((v) => ({ label: String(v), value: v })), answer: odd + 1, columns: 4 },
              hint: 'Count each plate. Which one is different?',
              explain: `Three plates have ${n}. Plate ${odd + 1} has ${counts[odd]}, so the answer is <b>${odd + 1}</b>.`
            };
          }
        );
      }
    },
    /* 3 */
    {
      title: 'Arrays: rows & columns',
      gen: () => {
        const r = rand(2, 5);
        const c = rand(2, 6);
        const e = pick(ITEMS);
        const vis = V.array(r, c, e);
        return any(
          () => ({
            prompt: 'How many rows are there?',
            visual: vis,
            input: { kind: 'number', answer: r },
            hint: 'Rows go across, like a line of chairs.',
            explain: `Count the lines going across: <b>${r}</b> rows.`
          }),
          () => ({
            prompt: 'How many are in each row?',
            visual: vis,
            input: { kind: 'number', answer: c },
            hint: 'Count along the top row only.',
            explain: `Each row has <b>${c}</b>.`
          }),
          () => ({
            prompt: 'How many altogether?',
            visual: vis,
            input: { kind: 'number', answer: r * c },
            hint: `Count by ${c}s, one row at a time.`,
            explain: `${r} rows of ${c}: ${addStr(c, r)} = <b>${r * c}</b>.`
          }),
          () => {
            const ans = `${r} rows of ${c}`;
            return {
              prompt: 'Which words match the array?',
              visual: vis,
              input: { kind: 'choice', options: textOptions(ans, [`${c} rows of ${r}`, `${r} rows of ${c + 1}`, `${r + 1} rows of ${c}`, `${r} rows of ${c - 1}`], 3), answer: ans },
              hint: 'First count the rows going across, then how many in one row.',
              explain: `There are ${r} rows with ${c} in each: <b>${ans}</b>.`
            };
          }
        );
      }
    },
    /* 4 */
    {
      title: 'Build an array',
      gen: () => {
        const r = rand(2, 6);
        const c = rand(2, 6);
        return any(
          () => ({
            prompt: 'Build this array.',
            visual: V.bigText(`${r} rows of ${c}`),
            input: { kind: 'array', rows: r, cols: c },
            hint: 'Make one row first, then copy it underneath.',
            explain: `<b>${r} rows</b> with <b>${c}</b> in each row makes ${r * c}.`
          }),
          () => ({
            prompt: 'Build an array for this sum. Make one row for each number.',
            say: `Build an array for ${addSay(c, r)}. Make one row for each number.`,
            visual: V.bigText(addStr(c, r)),
            input: { kind: 'array', rows: r, cols: c },
            hint: 'How many numbers are being added? How big is each one?',
            explain: `There are ${r} numbers, each ${c}, so build <b>${r} rows of ${c}</b>.`
          }),
          () => ({
            prompt: `Build an array of <b>${r * c}</b> with <b>${r}</b> rows.`,
            visual: V.objects(r * c, '🔵'),
            input: { kind: 'array', rows: r, cols: c },
            hint: `Share the ${r * c} dots into ${r} equal rows.`,
            explain: `${r * c} in ${r} equal rows is ${c} in each row: <b>${r} rows of ${c}</b>.`
          }),
          () => ({
            prompt: `A garden has ${r} rows of ${c} 🌷. How many tulips?`,
            visual: V.bigText(`${r} rows of ${c}`),
            input: { kind: 'number', answer: r * c },
            hint: 'Picture the rows. Count on by the number in each row.',
            explain: `${addStr(c, r)} = <b>${r * c}</b> tulips.`
          })
        );
      }
    },
    /* 5 */
    {
      title: 'Repeated addition',
      gen: () => {
        const g = rand(3, 6);
        const n = rand(2, 5);
        const e = pick(ITEMS);
        return any(
          () => {
            const parts = [];
            for (let i = 0; i < g; i += 1) parts.push(String(n), '+');
            parts.pop();
            parts.push('=', null);
            return {
              prompt: 'Add the groups.',
              say: `${addSay(n, g)} equals what?`,
              visual: V.groups(reps(n, g), e),
              input: { kind: 'blanks', parts, answers: [g * n] },
              hint: `Skip count by ${n}s.`,
              explain: `${addStr(n, g)} = <b>${g * n}</b>.`
            };
          },
          () => ({
            prompt: 'Fill in the boxes.',
            visual: V.groups(reps(n, g), e),
            input: { kind: 'blanks', parts: [null, 'groups of', null, '=', String(g * n)], answers: [g, n] },
            hint: 'First count the plates. Then count one plate.',
            explain: `<b>${g}</b> groups of <b>${n}</b> = ${g * n}.`
          }),
          () => {
            const total = g * n;
            const max = total <= 20 ? 20 : 30;
            return {
              prompt: `Start at 0. Make ${g} jumps of ${n}. Tap where you land.`,
              visual: V.row(V.objects(g, '🦘'), V.caption(`each jump = ${n}`)),
              input: { kind: 'line', min: 0, max, step: 1, labelEvery: 5, answer: total },
              hint: `Count by ${n}s, once for each kangaroo jump.`,
              explain: `${Array.from({ length: g }, (_, i) => n * (i + 1)).join(', ')}. You land on <b>${total}</b>.`
            };
          },
          () => ({
            prompt: `How many groups of ${n} make ${g * n}?`,
            say: `${addSay(n, g)} equals ${g * n}. How many groups of ${n} is that?`,
            visual: V.bigText(`${addStr(n, g)} = ${g * n}`),
            input: { kind: 'number', answer: g },
            hint: `Count how many ${n}s are added.`,
            explain: `There are ${g} lots of ${n}, so <b>${g}</b> groups.`
          })
        );
      }
    },
    /* 6 */
    {
      title: 'Sharing equally',
      gen: () => {
        const e = pick(['🍓', '🍪', '🧁', '🍒', '🍬', '🥕']);
        return any(
          () => {
            const p = rand(2, 5);
            const each = rand(2, 6);
            const total = p * each;
            return {
              prompt: `Share ${total} ${e} equally onto ${p} plates. How many on each plate?`,
              visual: V.objects(total, e) + V.groups(reps(0, p), e),
              input: { kind: 'number', answer: each },
              hint: 'Deal them out one at a time, like cards, until none are left.',
              explain: `${total} shared by ${p}: ${addStr(each, p)} = ${total}, so <b>${each}</b> on each plate.`
            };
          },
          () => {
            const p = rand(2, 4);
            const each = rand(2, Math.floor(24 / p));
            const total = p * each;
            return {
              prompt: `Share ${total} ${e} between ${p} friends. Colour one friend's share.`,
              visual: V.caption(`${p} friends`),
              input: { kind: 'shade', shape: 'set', parts: total, answer: each, emoji: e },
              hint: `Each friend must get the same. What adds ${p} times to make ${total}?`,
              explain: `${addStr(each, p)} = ${total}, so colour <b>${each}</b>.`
            };
          },
          () => {
            const p = rand(2, 4);
            const each = rand(2, 5);
            const total = p * each;
            const correct = V.groups(reps(each, p), e);
            const w1 = V.groups(unequal(each, p), e);
            const wrongP = p === 2 ? 3 : p - 1;
            const w2 = total % wrongP === 0 ? V.groups(reps(total / wrongP, wrongP), e) : V.groups(unequal(each, p + 1), e);
            return {
              prompt: `Which shows ${total} shared equally between ${p}?`,
              input: visualChoice(correct, [w1, w2], 3),
              hint: `Look for ${p} plates that all have the same number.`,
              explain: `${p} plates with ${each} on each: ${addStr(each, p)} = ${total}. That is <b>${p} plates of ${each}</b>.`
            };
          }
        );
      }
    },
    /* 7 */
    {
      title: 'Grouping',
      gen: () => {
        const size = rand(2, 6);
        const g = rand(2, 6);
        const total = size * g;
        return any(
          () => {
            const e = pick(['🥚', '🍎', '🧁', '🍩']);
            return {
              prompt: `${total} ${e} go into boxes of ${size}. How many boxes?`,
              visual: V.objects(total, e),
              input: { kind: 'number', answer: g },
              hint: `Circle groups of ${size}. How many circles?`,
              explain: `Count by ${size}s to ${total}: ${Array.from({ length: g }, (_, i) => size * (i + 1)).join(', ')}. That is <b>${g}</b> boxes.`
            };
          },
          () => ({
            prompt: `Put ${total} ⭐ into rows of ${size}. Build the array.`,
            visual: V.objects(total, '⭐'),
            input: { kind: 'array', rows: g, cols: size },
            hint: `Every row has ${size}. Keep adding rows until you reach ${total}.`,
            explain: `${addStr(size, g)} = ${total}, so build <b>${g} rows of ${size}</b>.`
          }),
          () => ({
            prompt: `${total} kids make teams of ${size}. How many teams?`,
            visual: V.objects(total, '🧒'),
            input: { kind: 'choice', options: numberOptions(g, { min: 1, max: 12, offsets: [-1, 1, 2, size - g] }), answer: g, columns: 4 },
            hint: `How many ${size}s fit into ${total}?`,
            explain: `${addStr(size, g)} = ${total}, so there are <b>${g}</b> teams.`
          })
        );
      }
    },
    /* 8 */
    {
      title: 'Doubling & halving',
      gen: () =>
        any(
          () => {
            const n = rand(11, 45);
            const show = Math.random() < 0.5;
            return {
              prompt: `Double ${n}. Build the answer.`,
              visual: show ? V.row(V.blocks(Math.floor(n / 10), n % 10), V.blocks(Math.floor(n / 10), n % 10)) : V.bigText(`${n} + ${n}`),
              input: { kind: 'tens-ones', answer: 2 * n },
              hint: 'Double the tens, then double the ones. Can you make a new ten?',
              explain: `Double ${Math.floor(n / 10) * 10} is ${Math.floor(n / 10) * 20}. Double ${n % 10} is ${(n % 10) * 2}. ${Math.floor(n / 10) * 20} + ${(n % 10) * 2} = <b>${2 * n}</b>.`
            };
          },
          () => {
            const h = rand(10, 40);
            const n = 2 * h;
            return {
              prompt: `What is half of ${n}?`,
              visual: V.blocks(Math.floor(n / 10), n % 10),
              input: { kind: 'number', answer: h },
              hint: 'Share the blocks into 2 equal piles. You may need to swap a ten for 10 ones.',
              explain: `${h} + ${h} = ${n}, so half of ${n} is <b>${h}</b>.`
            };
          },
          () => {
            const h = rand(6, 30);
            return {
              prompt: `Double what number makes ${2 * h}?`,
              say: `Double what number makes ${2 * h}?`,
              visual: V.bigText(`double ? = ${2 * h}`),
              input: { kind: 'blanks', parts: ['double', null, '=', String(2 * h)], answers: [h] },
              hint: `Which number plus itself makes ${2 * h}?`,
              explain: `${h} + ${h} = ${2 * h}, so double <b>${h}</b> = ${2 * h}.`
            };
          },
          () => {
            const n = rand(13, 49);
            const who = pick(NAMES);
            return {
              prompt: `${who} has ${n} 🐚. ${who}'s friend has double that. How many does the friend have?`,
              visual: V.blocks(Math.floor(n / 10), n % 10),
              input: { kind: 'choice', options: numberOptions(2 * n, { min: 1, max: 120, offsets: [-10, -2, 10, 2, -n] }), answer: 2 * n, columns: 4 },
              hint: 'Double means two lots of the same number.',
              explain: `${n} + ${n} = <b>${2 * n}</b>.`
            };
          }
        )
    },
    /* 9 */
    {
      title: 'Legs, wheels & more',
      gen: () =>
        any(
          () => {
            const c = pick(CREATURES);
            const n = rand(3, c.per >= 6 ? 6 : 9);
            return {
              prompt: `${n} ${c.many}. How many ${c.part} altogether?`,
              visual: V.objects(n, c.e),
              input: { kind: 'number', answer: n * c.per },
              hint: `Each one has ${c.per} ${c.part}. Count by ${c.per}s.`,
              explain: `${addStr(c.per, n)} = <b>${n * c.per}</b> ${c.part}.`
            };
          },
          () => {
            const c = pick(CREATURES);
            const n = rand(3, c.per >= 6 ? 6 : 9);
            const total = n * c.per;
            return {
              prompt: `I count ${total} ${c.part} on some ${c.many}. How many ${c.many}?`,
              visual: V.row(V.objects(1, c.e), V.caption(`= ${c.per} ${c.part}`)),
              input: { kind: 'number', answer: n },
              hint: `Count by ${c.per}s until you reach ${total}. How many counts?`,
              explain: `${Array.from({ length: n }, (_, i) => c.per * (i + 1)).join(', ')}. That is <b>${n}</b> ${c.many}.`
            };
          },
          () => {
            const [a, b] = sample(CREATURES.filter((x) => x.part === 'legs'), 2);
            const na = rand(2, 4);
            const nb = rand(1, 3);
            const total = na * a.per + nb * b.per;
            return {
              prompt: `${na} ${a.many} and ${nb} ${b.many}. How many legs altogether?`,
              visual: V.row(V.objects(na, a.e), V.objects(nb, b.e)),
              input: { kind: 'number', answer: total },
              hint: 'Find the legs for each kind of animal, then add.',
              explain: `${na} ${a.many}: ${na * a.per} legs. ${nb} ${b.many}: ${nb * b.per} legs. ${na * a.per} + ${nb * b.per} = <b>${total}</b>.`
            };
          },
          () => {
            const bikes = rand(2, 6);
            const cars = rand(1, 4);
            const total = bikes * 2 + cars * 4;
            return {
              prompt: `${bikes} bikes and ${cars} cars are parked. How many wheels?`,
              visual: V.row(V.objects(bikes, '🚲'), V.objects(cars, '🚗')),
              input: { kind: 'choice', options: numberOptions(total, { min: 2, max: 60, offsets: [-2, 2, -4, 4] }), answer: total, columns: 4 },
              hint: 'Bikes have 2 wheels. Cars have 4 wheels.',
              explain: `Bikes: ${bikes * 2}. Cars: ${cars * 4}. ${bikes * 2} + ${cars * 4} = <b>${total}</b> wheels.`
            };
          }
        )
    },
    /* 10 */
    {
      title: 'Leftovers',
      gen: () => {
        const size = rand(3, 6);
        const q = rand(2, 6);
        const r = rand(1, size - 1);
        const total = size * q + r;
        const e = pick(['🧁', '🍪', '🥚', '🍩', '🍬']);
        return any(
          () => ({
            prompt: `${total} ${e} go into boxes of ${size}. Fill in the boxes.`,
            visual: V.objects(total, e),
            input: { kind: 'blanks', parts: [null, 'full boxes,', null, 'left over'], answers: [q, r] },
            hint: `Count by ${size}s without going past ${total}. What is left?`,
            explain: `${q} boxes of ${size} is ${q * size}. ${total} − ${q * size} = ${r}. So <b>${q}</b> full boxes and <b>${r}</b> left over.`
          }),
          () => {
            const askLeft = Math.random() < 0.5;
            return {
              prompt: `Share ${total} marbles equally among ${size} kids. ${askLeft ? 'How many are left over?' : 'How many does each kid get?'}`,
              visual: V.objects(total, '🔵'),
              input: { kind: 'number', answer: askLeft ? r : q },
              hint: `Give each kid one at a time. Stop when you can't give everyone one more.`,
              explain: `${q} each for ${size} kids uses ${size * q}. ${total} − ${size * q} = ${r}. Each gets ${q}, with ${r} left over, so the answer is <b>${askLeft ? r : q}</b>.`
            };
          },
          () => ({
            prompt: `${total} kids go on a trip. Each car fits ${size} kids. How many cars are needed?`,
            visual: V.objects(total, '🧒'),
            input: { kind: 'number', answer: q + 1 },
            hint: 'Fill the cars. Do the leftover kids need a car too?',
            explain: `${q} full cars hold ${q * size}. ${r} kids are left, so they need one more car: ${q} + 1 = <b>${q + 1}</b>.`
          }),
          () => ({
            prompt: `${total} ${e} go into boxes of ${size}. How many more ${e} would fill one more box?`,
            visual: V.objects(total, e),
            input: { kind: 'number', answer: size - r },
            hint: 'Find the leftovers first. How many more make a full box?',
            explain: `${q} full boxes use ${q * size}, leaving ${r}. ${r} + ${size - r} = ${size}, so <b>${size - r}</b> more.`
          })
        );
      }
    }
  ]
};

function chanceDiff(n) {
  return n > 2 && Math.random() < 0.5 ? n - 1 : n + 1;
}
