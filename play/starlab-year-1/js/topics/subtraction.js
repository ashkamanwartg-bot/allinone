import { rand, pick, shuffle, numberOptions, chance, NAMES, EMOJI } from '../util.js';
import * as V from '../visuals.js';

const ITEMS = [...EMOJI.fruit, ...EMOJI.food, ...EMOJI.things];
const mix = (...gens) => () => pick(gens)();

export default {
  id: 'subtraction',
  title: 'Subtraction',
  strand: 'number',
  icon: '➖',
  blurb: 'Take away, compare differences, bridge back through 10 and regroup tens.',
  learn: [
    {
      title: 'Take away & count left',
      text: 'Cross out what is taken away, or hop backwards on a number line.',
      visual: V.tenFrames(9, { crossed: 4 })
    },
    {
      title: 'Difference = how many more',
      text: 'Line two rows up to see the difference. 9 is 4 more than 5 because 9 − 5 = 4.',
      visual: V.bars([{ label: '🍓', length: 9, color: 'red' }, { label: '🍐', length: 5, color: 'green' }])
    },
    {
      title: 'Bridge back through 10',
      text: 'For 14 − 6, hop −4 back to 10 first, then hop −2 more to land on 8.',
      visual: V.numberLine({
        min: 0,
        max: 16,
        labelEvery: 2,
        jumps: [{ from: 14, to: 10, label: '−4' }, { from: 10, to: 8, label: '−2' }]
      })
    }
  ],
  levels: [
    /* 1 — Take away within 10 */
    {
      title: 'Take Away Within 10',
      gen: mix(
        () => {
          const total = rand(4, 10);
          const take = rand(1, total - 1);
          const item = pick(ITEMS);
          return {
            prompt: `There were <b>${total}</b>. Cross out <b>${take}</b>. How many are left?`,
            visual: V.objects(total, item, { crossed: take }),
            input: { kind: 'number', answer: total - take },
            hint: 'Count the ones that are NOT crossed out.',
            explain: `${total} take away ${take} leaves <b>${total - take}</b>.`
          };
        },
        () => {
          const total = rand(5, 10);
          const take = rand(1, total - 1);
          return {
            prompt: `What is <b>${total} − ${take}</b>?`,
            say: `What is ${total} minus ${take}?`,
            visual: V.tenFrames(total, { crossed: take }),
            input: { kind: 'choice', options: numberOptions(total - take, { min: 0, max: 10 }), answer: total - take },
            hint: 'Look at the uncrossed counters in the ten frame.',
            explain: `${total} − ${take} = <b>${total - take}</b>.`
          };
        },
        () => {
          const start = rand(4, 10);
          const hop = rand(1, start - 1);
          return {
            prompt: `Start at <b>${start}</b> and hop back <b>−${hop}</b>. Tap where you land.`,
            say: `Start at ${start} and hop back ${hop}. Tap where you land.`,
            input: { kind: 'line', min: 0, max: 10, step: 1, labelEvery: 1, answer: start - hop, marks: [{ at: start, label: '🐸', color: 'green' }] },
            hint: `Move ${hop} steps to the left from ${start}.`,
            explain: `${start} − ${hop} lands on <b>${start - hop}</b>.`
          };
        }
      )
    },

    /* 2 — Take away within 20 */
    {
      title: 'Take Away Within 20',
      gen: mix(
        () => {
          const total = rand(11, 20);
          const take = rand(2, total - 10);
          return {
            prompt: `Work out <b>${total} − ${take}</b>.`,
            say: `Work out ${total} minus ${take}.`,
            visual: V.tenFrames(total, { crossed: take }),
            input: { kind: 'number', answer: total - take },
            hint: `Keep the full ten frame of 10, and take ${take} from the ${total - 10} ones!`,
            explain: `${total - 10} − ${take} = ${total - 10 - take}, plus 10 = <b>${total - take}</b>.`
          };
        },
        () => {
          const total = rand(12, 19);
          const take = 10;
          return {
            prompt: `Take away a whole ten: <b>${total} − 10</b>`,
            say: `Take away a whole ten: ${total} minus 10`,
            visual: V.tenFrames(total, { crossed: 10 }),
            input: { kind: 'choice', options: numberOptions(total - 10, { min: 0, max: 19 }), answer: total - 10 },
            hint: 'Taking away 10 leaves just the ones!',
            explain: `${total} is 10 and ${total - 10}, so ${total} − 10 = <b>${total - 10}</b>.`
          };
        },
        () => {
          const start = rand(12, 20);
          const hop = rand(2, 6);
          return {
            prompt: `Start at <b>${start}</b> and jump back <b>−${hop}</b>. Tap the landing number.`,
            say: `Start at ${start} and jump back ${hop}. Tap the landing number.`,
            input: { kind: 'line', min: 0, max: 20, step: 1, labelEvery: 2, answer: start - hop, marks: [{ at: start, label: '🦘', color: 'orange' }] },
            hint: `Count back ${hop} steps from ${start}.`,
            explain: `Counting back ${hop} from ${start} lands on <b>${start - hop}</b>.`
          };
        }
      )
    },

    /* 3 — Difference: how many more / fewer */
    {
      title: 'How Many More?',
      gen: mix(
        () => {
          const a = rand(6, 13);
          const b = rand(2, a - 2);
          const [e1, e2] = shuffle(EMOJI.fruit).slice(0, 2);
          return {
            prompt: `How many <b>more</b> ${e1} than ${e2}? (${a} vs ${b})`,
            visual: V.bars([{ label: e1, length: a, color: 'red' }, { label: e2, length: b, color: 'yellow' }]),
            input: { kind: 'number', answer: a - b },
            hint: `"How many more" means find the difference: ${a} − ${b}, or count up from ${b} to ${a}.`,
            explain: `The difference between ${a} and ${b} is ${a} − ${b} = <b>${a - b}</b>.`
          };
        },
        () => {
          const a = rand(7, 15);
          const b = rand(3, a - 2);
          const [n1, n2] = shuffle(NAMES).slice(0, 2);
          return {
            prompt: `${n1} has <b>${a}</b> stickers and ${n2} has <b>${b}</b>. How many <b>fewer</b> stickers does ${n2} have?`,
            visual: V.bars([{ label: '⭐', length: a, color: 'yellow' }, { label: '🌟', length: b, color: 'blue' }]),
            input: { kind: 'choice', options: numberOptions(a - b, { min: 1, max: 20, extra: [a + b] }), answer: a - b },
            hint: `Count on from ${b} up to ${a} to find the gap.`,
            explain: `${a} − ${b} = <b>${a - b}</b> fewer stickers.`
          };
        },
        () => {
          const small = rand(4, 11);
          const diff = rand(3, 8);
          const big = small + diff;
          return {
            prompt: `Write the subtraction that finds the gap between <b>${big}</b> and <b>${small}</b>.`,
            visual: V.numberLine({ min: 0, max: 20, labelEvery: 5, jumps: [{ from: small, to: big, label: '+?' }] }),
            input: { kind: 'blanks', parts: [big, '−', small, '=', null], answers: [diff] },
            hint: `How far is it from ${small} to ${big} on the number line?`,
            explain: `From ${small} to ${big} is <b>${diff}</b> steps, so ${big} − ${small} = <b>${diff}</b>.`
          };
        }
      )
    },

    /* 4 — Bridge back through 10 (teen minus 1-digit crossing 10) */
    {
      title: 'Bridge Back Through 10',
      gen: mix(
        () => {
          const ones = rand(1, 7);
          const n = 10 + ones;
          const sub = rand(ones + 1, 9);
          const rem = sub - ones;
          return {
            prompt: `Bridge back through 10 to solve <b>${n} − ${sub}</b>.`,
            say: `Bridge back through 10 to solve ${n} minus ${sub}.`,
            visual: V.tenFrames(n, { crossed: sub }),
            input: { kind: 'number', answer: n - sub },
            hint: `First take away ${ones} to reach 10, then take away ${rem} more from 10!`,
            explain: `${n} − ${ones} = 10, and 10 − ${rem} = <b>${n - sub}</b>.`
          };
        },
        () => {
          const ones = rand(2, 6);
          const n = 10 + ones;
          const sub = rand(ones + 1, 9);
          const rem = sub - ones;
          return {
            prompt: `Follow the two hops for <b>${n} − ${sub}</b>.`,
            say: `Follow the two hops for ${n} minus ${sub}.`,
            visual: V.numberLine({
              min: 0,
              max: 20,
              labelEvery: 5,
              jumps: [{ from: n, to: 10, label: `−${ones}` }, { from: 10, to: n - sub, label: `−${rem}` }],
              hidden: [n - sub]
            }),
            input: { kind: 'choice', options: numberOptions(n - sub, { min: 1, max: 14 }), answer: n - sub },
            hint: `Use your friends of 10: what is 10 − ${rem}?`,
            explain: `${n} − ${ones} = 10, then 10 − ${rem} = <b>${n - sub}</b>.`
          };
        },
        () => {
          const ones = rand(1, 6);
          const n = 10 + ones;
          const sub = rand(ones + 1, 9);
          const rem = sub - ones;
          return {
            prompt: `Split <b>${sub}</b> to hop back to <b>10</b> first.`,
            visual: V.tenFrames(n, { crossed: sub }),
            input: { kind: 'blanks', parts: [`${n} − ${ones} = 10, then 10 −`, null, '=', null], answers: [rem, n - sub] },
            hint: `You took away ${ones} of the ${sub} so far — how many more still need to be taken away?`,
            explain: `${sub} splits into ${ones} and <b>${rem}</b>, and 10 − ${rem} = <b>${n - sub}</b>.`
          };
        }
      )
    },

    /* 5 — Fact families & missing numbers */
    {
      title: 'Fact Families & Missing Parts',
      gen: mix(
        () => {
          const a = rand(5, 11);
          const b = rand(4, 9);
          const whole = a + b;
          return {
            prompt: `Find the missing number: <b>${whole} − ? = ${a}</b>`,
            say: `Find the missing number: ${whole} minus what equals ${a}?`,
            visual: V.bigText(`${whole} − ? = ${a}`),
            input: { kind: 'number', answer: b },
            hint: `${whole} is the whole and ${a} is one part. What is ${whole} − ${a}?`,
            explain: `In the fact family ${a}, ${b}, ${whole}: ${whole} − <b>${b}</b> = ${a}.`
          };
        },
        () => {
          const part1 = rand(6, 12);
          const part2 = rand(4, 9);
          const whole = part1 + part2;
          return {
            prompt: `What did we start with? <b>? − ${part2} = ${part1}</b>`,
            say: `What did we start with? Something minus ${part2} equals ${part1}.`,
            visual: V.numberLine({ min: 0, max: whole + 2, step: 1, labelEvery: 5, jumps: [{ from: whole, to: part1, label: `−${part2}` }], hidden: [whole] }),
            input: { kind: 'choice', options: numberOptions(whole, { min: 5, max: 25, extra: [Math.abs(part1 - part2)] }), answer: whole },
            hint: `Think backwards! If taking away ${part2} leaves ${part1}, put ${part2} back onto ${part1}!`,
            explain: `${part1} + ${part2} = <b>${whole}</b>, because ${whole} − ${part2} = ${part1}.`
          };
        },
        () => {
          const a = rand(6, 9);
          const b = rand(5, 9);
          const c = a + b;
          return {
            prompt: `Complete the subtraction twins for <b>${a} + ${b} = ${c}</b>.`,
            visual: V.tenFrames([a, b]),
            input: { kind: 'blanks', parts: [`${c} − ${a} =`, null, `and ${c} − ${b} =`, null], answers: [b, a] },
            hint: 'All three numbers stay in the same family!',
            explain: `${c} − ${a} = <b>${b}</b> and ${c} − ${b} = <b>${a}</b>.`
          };
        }
      )
    },

    /* 6 — 2-digit minus ones (no regrouping) */
    {
      title: '2-Digit Minus Ones',
      gen: mix(
        () => {
          const t = rand(2, 9);
          const o = rand(4, 9);
          const sub = rand(1, o - 1);
          const n = t * 10 + o;
          return {
            prompt: `Work out <b>${n} − ${sub}</b>.`,
            say: `Work out ${n} minus ${sub}.`,
            visual: V.blocks(t, o),
            input: { kind: 'number', answer: n - sub },
            hint: `The ${t} tens stay untouched — just subtract ${o} − ${sub} in the ones!`,
            explain: `${o} ones − ${sub} ones = ${o - sub} ones, with ${t} tens → <b>${n - sub}</b>.`
          };
        },
        () => {
          const t = rand(2, 7);
          const o = rand(4, 9);
          const sub = rand(2, o);
          const n = t * 10 + o;
          return {
            prompt: `Build what is left after <b>${n} − ${sub}</b>.`,
            say: `Build what is left after ${n} minus ${sub}.`,
            visual: V.bigText(`${n} − ${sub}`),
            input: { kind: 'tens-ones', answer: n - sub },
            hint: `Keep ${t} tens rods and leave ${o - sub} ones cubes.`,
            explain: `${n} − ${sub} leaves ${t} tens and ${o - sub} ones = <b>${n - sub}</b>.`
          };
        },
        () => {
          const base = rand(3, 8) * 10;
          const o = rand(4, 9);
          const sub = rand(2, o);
          const n = base + o;
          return {
            prompt: `Start at <b>${n}</b> and hop back <b>−${sub}</b>. Tap where you land.`,
            say: `Start at ${n} and hop back ${sub}. Tap where you land.`,
            input: { kind: 'line', min: base, max: base + 10, step: 1, labelEvery: 2, answer: n - sub, marks: [{ at: n, label: '🐸', color: 'green' }] },
            hint: `Use ${o} − ${sub} for the ones digit.`,
            explain: `${n} − ${sub} = <b>${n - sub}</b>.`
          };
        }
      )
    },

    /* 7 — Subtract tens */
    {
      title: 'Subtract Tens',
      gen: mix(
        () => {
          const t = rand(4, 9);
          const o = rand(1, 9);
          const subT = rand(1, t - 1);
          const n = t * 10 + o;
          return {
            prompt: `Take away tens: <b>${n} − ${subT * 10}</b>`,
            say: `Take away tens: ${n} minus ${subT * 10}`,
            visual: V.blocks(t, o),
            input: { kind: 'number', answer: n - subT * 10 },
            hint: `Take ${subT} tens away from ${t} tens — the ${o} ones stay the same!`,
            explain: `${t} tens − ${subT} tens = ${t - subT} tens, with ${o} ones → <b>${n - subT * 10}</b>.`
          };
        },
        () => {
          const o = rand(1, 9);
          const endT = rand(1, 5);
          const jumpsN = rand(2, 4);
          const start = (endT + jumpsN) * 10 + o;
          const end = endT * 10 + o;
          const jumps = Array.from({ length: jumpsN }, (_, i) => ({
            from: start - i * 10,
            to: start - (i + 1) * 10,
            label: '−10'
          }));
          return {
            prompt: 'Where do the −10 hops land?',
            visual: V.numberLine({ min: end - 10, max: start, step: 10, labelEvery: 10, jumps, hidden: [end] }),
            input: { kind: 'choice', options: numberOptions(end, { min: 10, max: 99, offsets: [-10, 10, -1, 1] }), answer: end },
            hint: `Count back in tens from ${start}.`,
            explain: `${jumpsN} hops of −10 from ${start} land on <b>${end}</b>.`
          };
        },
        () => {
          const t = rand(4, 8);
          const o = rand(1, 8);
          const subT = rand(2, t - 1);
          const n = t * 10 + o;
          return {
            prompt: `Build the answer to <b>${n} − ${subT * 10}</b>.`,
            say: `Build the answer to ${n} minus ${subT * 10}.`,
            visual: V.bigText(`${n} − ${subT * 10}`),
            input: { kind: 'tens-ones', answer: n - subT * 10 },
            hint: `How many tens rods are left when you remove ${subT} tens from ${t} tens?`,
            explain: `${n} − ${subT * 10} = <b>${n - subT * 10}</b>.`
          };
        }
      )
    },

    /* 8 — Regrouping a ten (42 − 7) */
    {
      title: 'Trade a Ten to Subtract',
      gen: mix(
        () => {
          const t = rand(3, 9);
          const o = rand(0, 5);
          const sub = rand(o + 1, 9);
          const n = t * 10 + o;
          return {
            prompt: `Cross back over a ten: <b>${n} − ${sub}</b>`,
            say: `Cross back over a ten: ${n} minus ${sub}`,
            visual: V.blocks(t, o),
            input: { kind: 'number', answer: n - sub },
            hint: o > 0
              ? `Hop −${o} back to ${t * 10} first, then hop −${sub - o} more!`
              : `Trade 1 ten from ${n} into 10 ones: ${(t - 1) * 10} + (10 − ${sub}).`,
            explain: o > 0
              ? `${n} − ${o} = ${t * 10}, and ${t * 10} − ${sub - o} = <b>${n - sub}</b>.`
              : `${n} − ${sub} = <b>${n - sub}</b>.`
          };
        },
        () => {
          const t = rand(3, 8);
          const o = rand(1, 5);
          const sub = rand(o + 1, 9);
          const n = t * 10 + o;
          const rem = sub - o;
          return {
            prompt: `Hop back through <b>${t * 10}</b> to solve <b>${n} − ${sub}</b>.`,
            say: `Hop back through ${t * 10} to solve ${n} minus ${sub}.`,
            visual: V.numberLine({
              min: (t - 1) * 10,
              max: (t + 1) * 10,
              step: 1,
              labelEvery: 5,
              jumps: [{ from: n, to: t * 10, label: `−${o}` }, { from: t * 10, to: n - sub, label: `−${rem}` }],
              hidden: [n - sub]
            }),
            input: { kind: 'choice', options: numberOptions(n - sub, { min: 15, max: 95, extra: [t * 10 + (sub - o)] }), answer: n - sub },
            hint: `Careful: don't swap the digits! From ${t * 10}, go back ${rem} more.`,
            explain: `${n} − ${o} = ${t * 10}, then − ${rem} = <b>${n - sub}</b>.`
          };
        },
        () => {
          const t = rand(2, 6);
          const o = rand(1, 4);
          const sub = rand(o + 2, 8);
          const n = t * 10 + o;
          return {
            prompt: `Trade 1 ten for 10 ones and build <b>${n} − ${sub}</b>.`,
            say: `Trade 1 ten for 10 ones and build ${n} minus ${sub}.`,
            visual: V.blocks(t, o),
            input: { kind: 'tens-ones', answer: n - sub },
            hint: `Trading 1 ten turns ${t} tens and ${o} ones into ${t - 1} tens and ${10 + o} ones!`,
            explain: `${t - 1} tens and (${10 + o} − ${sub}) ones = ${t - 1} tens and ${10 + o - sub} ones = <b>${n - sub}</b>.`
          };
        }
      )
    },

    /* 9 — 2-digit minus 2-digit */
    {
      title: 'Subtract 2-Digit Numbers',
      gen: mix(
        () => {
          const t1 = rand(4, 9);
          const t2 = rand(1, t1 - 1);
          const o1 = rand(4, 9);
          const o2 = rand(1, o1);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          return {
            prompt: `Subtract tens, then ones: <b>${a} − ${b}</b>`,
            say: `Subtract tens, then ones: ${a} minus ${b}`,
            visual: V.blocks(t1, o1),
            input: { kind: 'number', answer: a - b },
            hint: `First take away ${t2 * 10} (${a - t2 * 10}), then take away ${o2}.`,
            explain: `${a} − ${t2 * 10} = ${a - t2 * 10}, and ${a - t2 * 10} − ${o2} = <b>${a - b}</b>.`
          };
        },
        () => {
          const t1 = rand(4, 8);
          const t2 = rand(1, t1 - 2);
          const o1 = rand(1, 5);
          const o2 = rand(o1 + 1, 8);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          return {
            prompt: `Jump back in two steps to solve <b>${a} − ${b}</b>.`,
            say: `Jump back in two steps to solve ${a} minus ${b}.`,
            visual: V.bigText(`${a} − ${b} = ?`),
            input: { kind: 'blanks', parts: [`${a} − ${t2 * 10} =`, null, `then − ${o2} =`, null], answers: [a - t2 * 10, a - b] },
            hint: `Take away ${t2 * 10} first, then bridge back ${o2} ones.`,
            explain: `${a} − ${t2 * 10} = <b>${a - t2 * 10}</b>, and ${a - t2 * 10} − ${o2} = <b>${a - b}</b>.`
          };
        },
        () => {
          const b = rand(28, 57);
          const gap = rand(6, 24);
          const a = b + gap;
          return {
            prompt: `Count up to find <b>${a} − ${b}</b>!`,
            say: `Count up to find ${a} minus ${b}.`,
            visual: V.numberLine({ min: b, max: a, step: gap, labelEvery: gap, jumps: [{ from: b, to: a, label: '+?' }] }),
            input: { kind: 'choice', options: numberOptions(gap, { min: 2, max: 60, offsets: [-10, 10, -2, 2, -1, 1] }), answer: gap },
            hint: `When two numbers are close, count UP from ${b} to ${a}!`,
            explain: `Counting up from ${b} to ${a} is <b>${gap}</b>, so ${a} − ${b} = <b>${gap}</b>.`
          };
        }
      )
    },

    /* 10 — Working backwards, equal differences & 2-step stories */
    {
      title: 'Inverse & Difference Puzzles',
      gen: mix(
        () => {
          const end = rand(18, 45);
          const lost = rand(8, 19);
          const found = rand(3, lost - 2);
          const start = end + lost - found;
          const name = pick(NAMES);
          return {
            prompt: `${name} had some marbles, gave away <b>${lost}</b>, then won <b>${found}</b> more and ended with <b>${end}</b>. How many did ${name} start with?`,
            visual: V.bigText(`? − ${lost} + ${found} = ${end}`),
            input: { kind: 'number', answer: start },
            hint: `Work backwards from ${end}! Undo "+${found}" by subtracting ${found}, then undo "−${lost}" by adding ${lost}.`,
            explain: `Work backwards: ${end} − ${found} = ${end - found}, then + ${lost} = <b>${start}</b> (check: ${start} − ${lost} + ${found} = ${end}).`
          };
        },
        () => {
          const a = rand(31, 56);
          const b = rand(7, 18);
          const diff = a - b;
          const d = 10;
          const c = diff + d;
          return {
            prompt: 'Keep both sides of the scale equal!',
            say: `Keep both sides equal: ${a} minus ${b} equals what minus ${d}?`,
            visual: V.balance({ left: `${a} − ${b}`, right: `? − ${d}`, tilt: 0 }),
            input: { kind: 'blanks', parts: [`${a} − ${b} =`, null, `− ${d}`], answers: [c] },
            hint: `First work out ${a} − ${b} = ${diff}. What number minus ${d} equals ${diff}?`,
            explain: `${a} − ${b} = ${diff}, and <b>${c}</b> − ${d} = ${diff}.`
          };
        },
        () => {
          const total = rand(45, 75);
          const p1 = rand(12, 24);
          const p2 = rand(11, 21);
          const rem = total - p1 - p2;
          return {
            prompt: `A baker made <b>${total}</b> lamingtons. <b>${p1}</b> sold in the morning and <b>${p2}</b> sold in the afternoon. How many are <b>left</b>?`,
            visual: V.groups([5, 3, 2], '🧁', { labels: [`Sold ${p1}`, `Sold ${p2}`, 'Left ?'] }),
            input: { kind: 'choice', options: numberOptions(rem, { min: 5, max: 70, extra: [total - p1, p1 + p2] }), answer: rem },
            hint: `Add the lamingtons sold (${p1} + ${p2}), then subtract from ${total}!`,
            explain: `Sold altogether = ${p1} + ${p2} = ${p1 + p2}. Left = ${total} − ${p1 + p2} = <b>${rem}</b>.`
          };
        }
      )
    }
  ]
};
