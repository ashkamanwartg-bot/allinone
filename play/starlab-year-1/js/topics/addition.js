import { rand, pick, shuffle, numberOptions, chance, NAMES, EMOJI } from '../util.js';
import * as V from '../visuals.js';

const ITEMS = [...EMOJI.fruit, ...EMOJI.food, ...EMOJI.things];
const mix = (...gens) => () => pick(gens)();

export default {
  id: 'addition',
  title: 'Addition',
  strand: 'number',
  icon: '➕',
  blurb: 'Make ten, use doubles, bridge across tens and add 2-digit numbers.',
  learn: [
    {
      title: 'Friends of 10',
      text: 'Learn the pairs that fill a ten frame: 9+1, 8+2, 7+3, 6+4 and 5+5.',
      visual: V.tenFrames([7, 3])
    },
    {
      title: 'Bridge through 10',
      text: 'For 8 + 5, take 2 from 5 to fill 10, then add the 3 left: 10 + 3 = 13.',
      visual: V.tenFrames([8, 5])
    },
    {
      title: 'Tens and ones',
      text: 'Add the tens and add the ones. When ones reach 10, trade 10 ones for 1 ten!',
      visual: V.row(V.blocks(2, 6), V.bigText('+'), V.blocks(1, 5))
    }
  ],
  levels: [
    /* 1 — Picture sums to 10 */
    {
      title: 'Picture Sums to 10',
      gen: mix(
        () => {
          const a = rand(1, 6);
          const b = rand(1, 10 - a);
          const item = pick(ITEMS);
          return {
            prompt: `How many altogether? <b>${a} + ${b}</b>`,
            say: `How many altogether? ${a} plus ${b}`,
            visual: V.groups([a, b], item, { labels: [String(a), String(b)] }),
            input: { kind: 'number', answer: a + b },
            hint: `Start at the bigger group (${Math.max(a, b)}) and count on the rest.`,
            explain: `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}: ${a} + ${b} = <b>${a + b}</b>.`
          };
        },
        () => {
          const a = rand(2, 7);
          const b = rand(1, 10 - a);
          return {
            prompt: 'Look at the red and blue counters. What is the total?',
            visual: V.tenFrames([a, b]),
            input: { kind: 'choice', options: numberOptions(a + b, { min: 2, max: 10 }), answer: a + b },
            hint: 'A full row in a ten frame is 5 counters.',
            explain: `${a} red counters and ${b} blue counters make <b>${a + b}</b>.`
          };
        },
        () => {
          const a = rand(1, 6);
          const b = rand(2, 10 - a);
          return {
            prompt: `Start at <b>${a}</b> and jump forward <b>+${b}</b>. Tap where you land.`,
            say: `Start at ${a} and jump forward ${b}. Tap where you land.`,
            input: { kind: 'line', min: 0, max: 10, step: 1, labelEvery: 1, answer: a + b, marks: [{ at: a, label: '🐸', color: 'green' }] },
            hint: `Put your finger on ${a} and count ${b} steps to the right.`,
            explain: `Starting at ${a} and jumping +${b} lands on <b>${a + b}</b>.`
          };
        }
      )
    },

    /* 2 — Friends of 10 */
    {
      title: 'Friends of 10',
      gen: mix(
        () => {
          const a = rand(1, 9);
          const b = 10 - a;
          return {
            prompt: 'How many more counters are needed to make <b>10</b>?',
            visual: V.tenFrames(a),
            input: { kind: 'number', answer: b },
            hint: 'Count the empty squares in the ten frame.',
            explain: `${a} filled squares leave <b>${b}</b> empty squares because ${a} + ${b} = 10.`
          };
        },
        () => {
          const a = rand(1, 9);
          const b = 10 - a;
          const hideFirst = chance(0.5);
          return {
            prompt: 'Fill in the missing friend of <b>10</b>.',
            say: 'Fill in the missing friend of 10.',
            visual: V.tenFrames([a, b]),
            input: {
              kind: 'blanks',
              parts: hideFirst ? [null, '+', b, '=', 10] : [a, '+', null, '=', 10],
              answers: [hideFirst ? a : b]
            },
            hint: 'Think of the pair of numbers that fills all 10 spaces.',
            explain: `${a} and ${b} are friends of 10: ${a} + ${b} = 10, so the missing number is <b>${hideFirst ? a : b}</b>.`
          };
        },
        () => {
          const a = rand(1, 9);
          const b = 10 - a;
          const wrong = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== b)).slice(0, 3);
          const opts = shuffle([b, ...wrong]).map((x) => ({ label: `${a} + ${x}`, value: x }));
          return {
            prompt: 'Which sum makes <b>exactly 10</b>?',
            visual: V.tenFrames(a),
            input: { kind: 'choice', options: opts, answer: b, columns: 2 },
            hint: `Start at ${a} and count up to 10.`,
            explain: `${a} needs <b>${b}</b> more to reach 10 (${a} + ${b} = 10).`
          };
        }
      )
    },

    /* 3 — Doubles & near doubles */
    {
      title: 'Doubles & Near Doubles',
      gen: mix(
        () => {
          const n = rand(3, 10);
          const item = pick(ITEMS);
          return {
            prompt: `What is <b>double ${n}</b>?`,
            visual: V.groups([n, n], item, { labels: [`${n}`, `${n}`] }),
            input: { kind: 'number', answer: n * 2 },
            hint: `Double ${n} means ${n} + ${n}.`,
            explain: `Double ${n} is ${n} + ${n} = <b>${n * 2}</b>.`
          };
        },
        () => {
          const n = rand(4, 9);
          const a = chance() ? n : n + 1;
          const b = a === n ? n + 1 : n;
          return {
            prompt: `Use a near double to work out <b>${a} + ${b}</b>.`,
            say: `Use a near double to work out ${a} plus ${b}.`,
            visual: V.tenFrames([a, b]),
            input: { kind: 'choice', options: numberOptions(a + b, { min: 7, max: 20 }), answer: a + b },
            hint: `First double ${n} (${n} + ${n} = ${n * 2}), then add 1 more!`,
            explain: `${n} + ${n} = ${n * 2}, and 1 more makes <b>${a + b}</b>.`
          };
        },
        () => {
          const n = rand(3, 10);
          return {
            prompt: 'Complete the double and near-double pair.',
            visual: V.groups([n, n + 1], '⭐'),
            input: { kind: 'blanks', parts: [`${n}+${n}=`, null, `so ${n}+${n + 1}=`, null], answers: [n * 2, n * 2 + 1] },
            hint: `Work out ${n} + ${n} first; the second sum is just 1 bigger.`,
            explain: `${n} + ${n} = <b>${n * 2}</b>, so ${n} + ${n + 1} = <b>${n * 2 + 1}</b>.`
          };
        }
      )
    },

    /* 4 — Bridge through 10 (sums 11..18) */
    {
      title: 'Make 10 to Add',
      gen: mix(
        () => {
          const a = rand(6, 9);
          const b = rand(11 - a, 9);
          const need = 10 - a;
          const left = b - need;
          return {
            prompt: `Bridge through 10 to solve <b>${a} + ${b}</b>.`,
            say: `Bridge through 10 to solve ${a} plus ${b}.`,
            visual: V.tenFrames([a, b]),
            input: { kind: 'number', answer: a + b },
            hint: `Give ${need} from ${b} to ${a} to fill the first ten frame (10), then add the ${left} left over.`,
            explain: `${a} + ${need} = 10, and 10 + ${left} = <b>${a + b}</b>.`
          };
        },
        () => {
          const a = rand(7, 9);
          const b = rand(12 - a, 9);
          const need = 10 - a;
          const left = b - need;
          return {
            prompt: `Show the make-10 jump for <b>${a} + ${b}</b>.`,
            say: `Show the make 10 jump for ${a} plus ${b}.`,
            visual: V.numberLine({
              min: 0,
              max: 20,
              labelEvery: 5,
              jumps: [
                { from: a, to: 10, label: `+${need}` },
                { from: 10, to: a + b, label: `+${left}` }
              ],
              hidden: [a + b]
            }),
            input: { kind: 'choice', options: numberOptions(a + b, { min: 11, max: 19 }), answer: a + b },
            hint: `10 plus ${left} more lands on what teen number?`,
            explain: `${a} + ${need} reaches 10, then +${left} lands on <b>${a + b}</b>.`
          };
        },
        () => {
          const a = rand(6, 9);
          const b = rand(11 - a, 9);
          const left = a + b - 10;
          return {
            prompt: `Split <b>${b}</b> to make <b>10</b> first.`,
            say: `Split ${b} to make 10 first.`,
            visual: V.tenFrames([a, b]),
            input: { kind: 'blanks', parts: [`${a} + ${b} = 10 +`, null, '=', null], answers: [left, a + b] },
            hint: `${a} needs ${10 - a} to reach 10. How many of the ${b} are left in the second frame?`,
            explain: `${a} takes ${10 - a} to make 10, leaving <b>${left}</b>, so 10 + ${left} = <b>${a + b}</b>.`
          };
        }
      )
    },

    /* 5 — Three addends */
    {
      title: 'Add Three Numbers',
      gen: mix(
        () => {
          const a = rand(2, 8);
          const b = 10 - a;
          const c = rand(2, 9);
          const nums = shuffle([a, b, c]);
          return {
            prompt: `Spot the friends of 10 first: <b>${nums.join(' + ')}</b>`,
            say: `Spot the friends of 10 first: ${nums.join(' plus ')}`,
            visual: V.groups(nums, pick(ITEMS), { labels: nums.map(String) }),
            input: { kind: 'number', answer: 10 + c },
            hint: `Two of the numbers add to 10 (${a} + ${b} = 10). Add them first!`,
            explain: `${a} + ${b} = 10, and 10 + ${c} = <b>${10 + c}</b>.`
          };
        },
        () => {
          const d = rand(3, 7);
          const extra = rand(2, 7);
          const nums = shuffle([d, d, extra]);
          const sum = d * 2 + extra;
          return {
            prompt: `What is <b>${nums.join(' + ')}</b>?`,
            say: `What is ${nums.join(' plus ')}?`,
            visual: V.bigText(`${nums.join(' + ')} = ?`),
            input: { kind: 'choice', options: numberOptions(sum, { min: 8, max: 25 }), answer: sum },
            hint: `Double ${d} first (${d} + ${d} = ${d * 2}), then add ${extra}.`,
            explain: `${d} + ${d} = ${d * 2}, and ${d * 2} + ${extra} = <b>${sum}</b>.`
          };
        },
        () => {
          // Order 3 distinct sums from smallest to largest
          const base = rand(10, 16);
          const triples = [
            { a: 6, b: 4, c: base - 10 },
            { a: 7, b: 3, c: base - 8 },
            { a: 8, b: 2, c: base - 5 }
          ];
          const items = shuffle(triples.map((t) => ({ label: `${t.a}+${t.b}+${t.c}`, value: t.a + t.b + t.c })));
          return {
            prompt: 'Order these sums from <b>smallest to largest</b>.',
            input: { kind: 'order', items, direction: 'asc' },
            hint: 'In each sum, the first two numbers make 10!',
            explain: `The totals are ${triples.map((t) => `${t.a}+${t.b}+${t.c}=${t.a + t.b + t.c}`).join(', ')}, ordered smallest to largest: <b>${triples.map((t) => `${t.a}+${t.b}+${t.c}`).join(', ')}</b>.`
          };
        }
      )
    },

    /* 6 — 2-digit + 1-digit (no regrouping) */
    {
      title: '2-Digit Plus Ones',
      gen: mix(
        () => {
          const tens = rand(2, 8);
          const ones = rand(1, 5);
          const add = rand(2, 9 - ones);
          const n = tens * 10 + ones;
          return {
            prompt: `Work out <b>${n} + ${add}</b>.`,
            say: `Work out ${n} plus ${add}.`,
            visual: V.row(V.blocks(tens, ones), V.bigText('+'), V.blocks(0, add)),
            input: { kind: 'number', answer: n + add },
            hint: `Keep the ${tens} tens, and add the ones: ${ones} + ${add}.`,
            explain: `${ones} ones + ${add} ones = ${ones + add} ones, with ${tens} tens → <b>${n + add}</b>.`
          };
        },
        () => {
          const tens = rand(2, 6);
          const ones = rand(1, 5);
          const add = rand(2, 9 - ones);
          const n = tens * 10 + ones;
          return {
            prompt: `Build the answer to <b>${n} + ${add}</b> with tens and ones.`,
            say: `Build the answer to ${n} plus ${add} with tens and ones.`,
            visual: V.bigText(`${n} + ${add}`),
            input: { kind: 'tens-ones', answer: n + add },
            hint: `You need ${tens} tens rods and ${ones} + ${add} ones cubes.`,
            explain: `${tens} tens and ${ones + add} ones make <b>${n + add}</b>.`
          };
        },
        () => {
          const base = rand(2, 7) * 10;
          const ones = rand(1, 4);
          const add = rand(2, 9 - ones);
          const start = base + ones;
          return {
            prompt: `Start at <b>${start}</b> and jump <b>+${add}</b>. Tap where you land.`,
            say: `Start at ${start} and jump plus ${add}. Tap where you land.`,
            input: {
              kind: 'line',
              min: base,
              max: base + 10,
              step: 1,
              labelEvery: 2,
              answer: start + add,
              marks: [{ at: start, label: '🦘', color: 'orange' }]
            },
            hint: `Use ${ones} + ${add} to know the ones digit right away!`,
            explain: `${start} + ${add} = <b>${start + add}</b>.`
          };
        }
      )
    },

    /* 7 — Adding tens up to 110 */
    {
      title: 'Jump by Tens',
      gen: mix(
        () => {
          const start = rand(12, 69);
          const tens = rand(2, 4) * 10;
          return {
            prompt: `Add tens: <b>${start} + ${tens}</b>`,
            say: `Add tens: ${start} plus ${tens}`,
            visual: V.row(V.blocks(Math.floor(start / 10), start % 10), V.bigText('+'), V.blocks(tens / 10, 0)),
            input: { kind: 'number', answer: start + tens },
            hint: 'When you add tens, only the tens digit changes — the ones digit stays the same!',
            explain: `${Math.floor(start / 10)} tens + ${tens / 10} tens = ${Math.floor(start / 10) + tens / 10} tens, with ${start % 10} ones → <b>${start + tens}</b>.`
          };
        },
        () => {
          const ones = rand(1, 9);
          const startT = rand(1, 5);
          const jumpT = rand(2, 4);
          const start = startT * 10 + ones;
          const ans = start + jumpT * 10;
          const jumps = Array.from({ length: jumpT }, (_, i) => ({
            from: start + i * 10,
            to: start + (i + 1) * 10,
            label: '+10'
          }));
          return {
            prompt: 'Where do the +10 jumps land?',
            visual: V.numberLine({ min: start, max: ans + 10, step: 10, labelEvery: 10, jumps, hidden: [ans] }),
            input: { kind: 'choice', options: numberOptions(ans, { min: 20, max: 115, offsets: [-10, 10, -1, 1, 20] }), answer: ans },
            hint: `Count up in tens from ${start}: ${start + 10}, ${start + 20}...`,
            explain: `${jumpT} jumps of 10 from ${start} land on <b>${ans}</b>.`
          };
        },
        () => {
          const start = rand(14, 68);
          const addT = rand(2, 4) * 10;
          return {
            prompt: `Build <b>${start} + ${addT}</b> using tens and ones blocks.`,
            say: `Build ${start} plus ${addT} using tens and ones blocks.`,
            visual: V.bigText(`${start} + ${addT}`),
            input: { kind: 'tens-ones', answer: start + addT },
            hint: `Start with ${Math.floor(start / 10)} tens and ${start % 10} ones, then add ${addT / 10} more tens rods.`,
            explain: `${start} + ${addT} = <b>${start + addT}</b>.`
          };
        }
      )
    },

    /* 8 — Regrouping ones (2-digit + 1-digit crossing a ten) */
    {
      title: 'Bridge Across a Ten',
      gen: mix(
        () => {
          const t = rand(2, 8);
          const o = rand(5, 9);
          const add = rand(11 - o, 9);
          const n = t * 10 + o;
          const ans = n + add;
          return {
            prompt: `Trade 10 ones for a ten: <b>${n} + ${add}</b>`,
            say: `Trade 10 ones for a ten: ${n} plus ${add}`,
            visual: V.row(V.blocks(t, o), V.bigText('+'), V.blocks(0, add)),
            input: { kind: 'number', answer: ans },
            hint: `Jump +${10 - o} to reach the next ten (${(t + 1) * 10}), then add the remaining ${add - (10 - o)}.`,
            explain: `${n} + ${10 - o} = ${(t + 1) * 10}, plus ${add - (10 - o)} more = <b>${ans}</b>.`
          };
        },
        () => {
          const t = rand(2, 7);
          const o = rand(6, 9);
          const add = rand(11 - o, 9);
          const n = t * 10 + o;
          const nextTen = (t + 1) * 10;
          const step1 = 10 - o;
          const step2 = add - step1;
          return {
            prompt: `Bridge to <b>${nextTen}</b> to work out <b>${n} + ${add}</b>.`,
            say: `Bridge to ${nextTen} to work out ${n} plus ${add}.`,
            visual: V.numberLine({
              min: t * 10,
              max: (t + 2) * 10,
              step: 1,
              labelEvery: 5,
              jumps: [
                { from: n, to: nextTen, label: `+${step1}` },
                { from: nextTen, to: n + add, label: `+${step2}` }
              ],
              hidden: [n + add]
            }),
            input: { kind: 'blanks', parts: [`${n} + ${step1} = ${nextTen}, then +`, null, '=', null], answers: [step2, n + add] },
            hint: `Split ${add} into ${step1} and how many left over?`,
            explain: `${add} splits into ${step1} and <b>${step2}</b>, giving ${nextTen} + ${step2} = <b>${n + add}</b>.`
          };
        },
        () => {
          const t = rand(1, 6);
          const o = rand(6, 9);
          const add = rand(11 - o, 8);
          const n = t * 10 + o;
          return {
            prompt: `Build the regrouped total for <b>${n} + ${add}</b>.`,
            say: `Build the regrouped total for ${n} plus ${add}.`,
            visual: V.bigText(`${n} + ${add}`),
            input: { kind: 'tens-ones', answer: n + add },
            hint: `${o} ones + ${add} ones = ${o + add} ones — trade 10 ones for 1 extra ten rod!`,
            explain: `${t} tens + (${o} + ${add}) ones = ${t + 1} tens and ${(o + add) - 10} ones = <b>${n + add}</b>.`
          };
        }
      )
    },

    /* 9 — 2-digit + 2-digit (within 100, with & without regrouping) */
    {
      title: 'Add Two 2-Digit Numbers',
      gen: mix(
        () => {
          const t1 = rand(1, 5);
          const t2 = rand(1, 8 - t1);
          const o1 = rand(1, 5);
          const o2 = rand(1, 9 - o1);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          return {
            prompt: `Add the tens and ones: <b>${a} + ${b}</b>`,
            say: `Add the tens and ones: ${a} plus ${b}`,
            visual: V.row(V.blocks(t1, o1), V.bigText('+'), V.blocks(t2, o2)),
            input: { kind: 'number', answer: a + b },
            hint: `Add the tens (${t1 * 10} + ${t2 * 10}), then add the ones (${o1} + ${o2}).`,
            explain: `${t1 * 10} + ${t2 * 10} = ${(t1 + t2) * 10}, and ${o1} + ${o2} = ${o1 + o2}, giving <b>${a + b}</b>.`
          };
        },
        () => {
          const t1 = rand(1, 4);
          const t2 = rand(1, 4);
          const o1 = rand(5, 9);
          const o2 = rand(11 - o1, 8);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          const ans = a + b;
          return {
            prompt: `Jump by tens, then ones: <b>${a} + ${b}</b>`,
            say: `Jump by tens, then ones: ${a} plus ${b}`,
            visual: V.bigText(`${a} + ${b} = ?`),
            input: { kind: 'choice', options: numberOptions(ans, { min: 30, max: 110, offsets: [-10, 10, -1, 1, -9] }), answer: ans },
            hint: `First add ${t2 * 10} to ${a} (${a + t2 * 10}), then add ${o2} more (crossing into the next ten!).`,
            explain: `${a} + ${t2 * 10} = ${a + t2 * 10}, and ${a + t2 * 10} + ${o2} = <b>${ans}</b>.`
          };
        },
        () => {
          const t1 = rand(2, 4);
          const t2 = rand(1, 4);
          const o1 = rand(4, 8);
          const o2 = rand(11 - o1, 7);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          return {
            prompt: `Break <b>${b}</b> into tens and ones to add onto <b>${a}</b>.`,
            say: `Break ${b} into tens and ones to add onto ${a}.`,
            visual: V.row(V.blocks(t1, o1), V.bigText(`+ ${b}`)),
            input: { kind: 'blanks', parts: [`${a} + ${t2 * 10} =`, null, `then + ${o2} =`, null], answers: [a + t2 * 10, a + b] },
            hint: `Add ${t2 * 10} to ${a} first, then add the ${o2} ones.`,
            explain: `${a} + ${t2 * 10} = <b>${a + t2 * 10}</b>, and ${a + t2 * 10} + ${o2} = <b>${a + b}</b>.`
          };
        }
      )
    },

    /* 10 — Missing addends, balance equations & multi-step stories */
    {
      title: 'Missing Addends & Challenges',
      gen: mix(
        () => {
          const a = rand(18, 49);
          const missing = rand(12, 39);
          const total = a + missing;
          return {
            prompt: `Find the missing number: <b>${a} + ? = ${total}</b>`,
            say: `Find the missing number: ${a} plus what equals ${total}?`,
            visual: V.numberLine({
              min: a,
              max: total,
              step: total - a,
              labelEvery: total - a,
              jumps: [{ from: a, to: total, label: '+?' }]
            }),
            input: { kind: 'number', answer: missing },
            hint: `Jump from ${a} up to the next ten (${Math.ceil(a / 10) * 10}), then count up to ${total}.`,
            explain: `From ${a} to ${total} is ${total} − ${a} = <b>${missing}</b> (check: ${a} + ${missing} = ${total}).`
          };
        },
        () => {
          const a = rand(14, 38);
          const b = rand(7, 19);
          const sum = a + b;
          const c = rand(10, sum - 6);
          const d = sum - c;
          return {
            prompt: 'Make both sides of the equals sign balance!',
            say: `Make both sides equal: ${a} plus ${b} equals ${c} plus what?`,
            visual: V.balance({ left: `${a} + ${b}`, right: `${c} + ?`, tilt: 0 }),
            input: { kind: 'blanks', parts: [`${a} + ${b} = ${c} +`, null], answers: [d] },
            hint: `First work out the left pan: ${a} + ${b} = ${sum}. What must you add to ${c} to also get ${sum}?`,
            explain: `${a} + ${b} = ${sum}, and ${c} + <b>${d}</b> = ${sum}.`
          };
        },
        () => {
          const name = pick(NAMES);
          const p1 = rand(14, 28);
          const more = rand(5, 13);
          const p2 = p1 + more;
          const total = p1 + p2;
          return {
            prompt: `${name} collected <b>${p1}</b> shells on Saturday, and <b>${more} more</b> than that on Sunday. How many shells in <b>total</b> across both days?`,
            visual: V.row(V.bigText(`Sat: ${p1} 🐚`), V.bigText(`Sun: ${p1} + ${more} 🐚`)),
            input: { kind: 'choice', options: numberOptions(total, { min: 20, max: 110, extra: [p2, p1 + more] }), answer: total },
            hint: `Careful — two steps! First find Sunday's shells (${p1} + ${more}), then add Saturday and Sunday together.`,
            explain: `Sunday = ${p1} + ${more} = ${p2} shells. Both days together = ${p1} + ${p2} = <b>${total}</b> shells.`
          };
        }
      )
    }
  ]
};
