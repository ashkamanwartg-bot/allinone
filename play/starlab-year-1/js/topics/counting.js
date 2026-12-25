import { rand, pick, shuffle, sample, numberOptions, textOptions, chance, NAMES, EMOJI } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const ITEMS = [...EMOJI.fruit, ...EMOJI.animals, ...EMOJI.things];
const mix = (...gens) => () => pick(gens)();
const seq = (start, step, n) => Array.from({ length: n }, (_, i) => start + i * step);
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
/** k sorted indices chosen from from..len-1 */
const hideIdx = (len, k, from = 1) => sample(range(from, len - 1), k).sort((a, b) => a - b);
const rule = (d) => (d > 0 ? `+${d}` : `−${-d}`);
const ruleSay = (d) => (d > 0 ? `add ${d}` : `take away ${-d}`);
const seqVisual = (vals, hide = []) => V.pattern(vals.map((v, i) => (hide.includes(i) ? null : String(v))));
const boldList = (vals, hide) => vals.map((v, i) => (hide.includes(i) ? `<b>${v}</b>` : v)).join(', ');

function blanksFor(vals, hide) {
  return { kind: 'blanks', parts: vals.map((v, i) => (hide.includes(i) ? null : v)), answers: hide.map((i) => vals[i]) };
}

/** "5, 10, 15, 16, 17" — count in fives then ones. */
function countWords(n) {
  const out = [];
  for (let v = 5; v <= n; v += 5) out.push(v);
  for (let v = Math.floor(n / 5) * 5 + 1; v <= n; v += 1) out.push(v);
  return out.join(', ');
}

/** A counting sequence of `len` numbers with step s, starting at a NON-multiple of s, inside 0..120. */
function anySeq(s, fwd, len) {
  const span = s * (len - 1);
  let start;
  do {
    start = fwd ? rand(1, 110 - span) : rand(span + 1, 115);
  } while (start % s === 0);
  return seq(start, fwd ? s : -s, len);
}

/* ---------- chapter ---------- */

export default {
  id: 'counting',
  title: 'Counting & Sequences',
  strand: 'number',
  icon: '🔢',
  blurb: 'Count, skip count and find missing numbers up to 120.',
  learn: [
    {
      title: 'Tens and more',
      text: 'A full ten frame is 10. Count on from 10: 11, 12, 13.',
      visual: V.tenFrames(13)
    },
    {
      title: 'Skip counting',
      text: 'Make the same jump each time. Counting by 5s: 0, 5, 10, 15, 20.',
      visual: V.numberLine({ min: 0, max: 20, labelEvery: 5, jumps: [0, 5, 10, 15].map((f) => ({ from: f, to: f + 5, label: '+5' })) })
    },
    {
      title: 'Past 100',
      text: 'After 99 comes 100. Then 101, 102 … 109, 110 … all the way to 120.',
      visual: V.pattern(['98', '99', '100', '101', '102'])
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Count to 20',
      gen: mix(
        () => {
          const n = rand(8, 20);
          return {
            prompt: 'How many are there?',
            visual: V.objects(n, pick(ITEMS)),
            input: { kind: 'number', answer: n },
            hint: 'Count a group of 5 first, then keep going. Touch each one only once.',
            explain: `Count in fives, then ones: ${countWords(n)}. There are <b>${n}</b>.`
          };
        },
        () => {
          const n = rand(11, 20);
          return {
            prompt: 'How many dots are in the ten frames?',
            visual: V.tenFrames(n),
            input: { kind: 'number', answer: n },
            hint: 'A full ten frame holds 10. How many are in the other frame?',
            explain: `One full frame is 10. The other frame has ${n - 10}. 10 and ${n - 10} make <b>${n}</b>.`
          };
        },
        () => {
          const n = rand(6, 19);
          const after = chance();
          const ans = after ? n + 1 : n - 1;
          const lo = Math.max(0, n - 5);
          return {
            prompt: `What number comes just <b>${after ? 'after' : 'before'}</b> ${n}?`,
            visual: V.numberLine({ min: lo, max: lo + 10, labelEvery: 5, marks: [{ at: n, label: String(n) }], hidden: [ans] }),
            input: { kind: 'choice', options: numberOptions(ans, { min: 0, offsets: [-2, -1, 1, 2, 10] }), answer: ans },
            hint: after ? 'After means one more. Count on one step.' : 'Before means one less. Count back one step.',
            explain: `One ${after ? 'more' : 'less'} than ${n} is <b>${ans}</b>.`
          };
        }
      )
    },
    /* 2 */
    {
      title: 'Before, after, between',
      gen: mix(
        () => {
          const n = rand(21, 118);
          return {
            prompt: 'Write the numbers just before and just after.',
            visual: V.numberLine({ min: n - 5, max: n + 5, labelEvery: 1000, marks: [{ at: n, label: String(n) }], hidden: [n - 1, n + 1] }),
            input: { kind: 'blanks', parts: [null, String(n), null], answers: [n - 1, n + 1] },
            hint: 'Before is one less. After is one more.',
            explain: `${n} − 1 = ${n - 1} and ${n} + 1 = ${n + 1}. So it is <b>${n - 1}</b>, ${n}, <b>${n + 1}</b>.`
          };
        },
        () => {
          const a = rand(20, 117);
          const ans = a + 1;
          return {
            prompt: `Which number is between <b>${a}</b> and <b>${a + 2}</b>?`,
            visual: V.pattern([String(a), null, String(a + 2)]),
            input: { kind: 'choice', options: numberOptions(ans, { offsets: [-1, 1, 10, -10, 11, -9] }), answer: ans },
            hint: `Count on from ${a}. What do you say next?`,
            explain: `${a}, <b>${ans}</b>, ${a + 2}. The number between them is <b>${ans}</b>.`
          };
        },
        () => {
          let n;
          do n = rand(11, 118); while (n % 5 === 0);
          const lo = Math.floor(n / 10) * 10;
          const f = Math.floor(n / 5) * 5;
          return {
            prompt: `Tap <b>${n}</b> on the number line.`,
            visual: V.caption('Find the labelled number nearby, then count the small steps.'),
            input: { kind: 'line', min: lo, max: lo + 20, step: 1, labelEvery: 5, answer: n },
            hint: `Which labelled number is just before ${n}? How many small steps from there?`,
            explain: `${n} is ${n - f} small step${n - f === 1 ? '' : 's'} after ${f}. Tap <b>${n}</b>.`
          };
        }
      )
    },
    /* 3 */
    {
      title: 'Missing numbers',
      gen: mix(
        () => {
          const fwd = chance();
          const start = fwd ? rand(10, 114) : rand(16, 120);
          const vals = seq(start, fwd ? 1 : -1, 6);
          const hide = hideIdx(6, 2);
          return {
            prompt: fwd ? 'Count on. Fill in the missing numbers.' : 'Count back. Fill in the missing numbers.',
            visual: V.caption(fwd ? '🐸 hops forwards ➡️' : '⬅️ 🐸 hops backwards'),
            input: blanksFor(vals, hide),
            hint: fwd ? 'Each number is one more than the one before it.' : 'Each number is one less than the one before it.',
            explain: `${boldList(vals, hide)}.`
          };
        },
        () => {
          const lo = rand(2, 110);
          const x = lo + rand(1, 9);
          return {
            prompt: 'What number is hiding under the box?',
            visual: V.numberLine({ min: lo, max: lo + 10, hidden: [x] }),
            input: { kind: 'number', answer: x },
            hint: 'Look at the numbers on each side of the box.',
            explain: `It comes after ${x - 1} and before ${x + 1}, so it is <b>${x}</b>.`
          };
        },
        () => {
          const a = rand(30, 116);
          const miss = rand(1, 2);
          const vals = seq(a, 1, 4);
          const ans = vals[miss];
          return {
            prompt: 'Which number is missing?',
            visual: seqVisual(vals, [miss]),
            input: { kind: 'choice', options: numberOptions(ans, { offsets: [10, -10, 9, 11, 2, -2] }), answer: ans },
            hint: 'Say the numbers out loud. Which one did you skip?',
            explain: `${boldList(vals, [miss])}. The missing number is <b>${ans}</b>.`
          };
        }
      )
    },
    /* 4 */
    {
      title: 'Skip count by 2s, 5s, 10s',
      gen: mix(
        () => {
          const s = pick([2, 5, 10]);
          const k0 = rand(0, s === 2 ? 20 : s === 5 ? 12 : 6);
          const vals = seq(k0 * s, s, 6);
          const hide = hideIdx(6, 2, 2);
          return {
            prompt: `Count by <b>${s}s</b>. Fill in the gaps.`,
            visual: V.bigText(`🦘 +${s}`),
            input: blanksFor(vals, hide),
            hint: `Each number is ${s} more than the one before.`,
            explain: `Add ${s} each time: ${boldList(vals, hide)}.`
          };
        },
        () => {
          const type = pick([2, 5, 10]);
          let k;
          let visual;
          let prompt;
          if (type === 2) {
            k = rand(4, 10);
            visual = V.groups(Array(k).fill(2), pick(['🧦', '👟', '🍒', '🧤']));
            prompt = 'Count by 2s. How many altogether?';
          } else if (type === 5) {
            k = rand(3, 8);
            visual = V.groups(Array(k).fill(5), pick(ITEMS));
            prompt = 'Count by 5s. How many altogether?';
          } else {
            k = rand(3, 10);
            visual = V.blocks(k, 0);
            prompt = 'Count by 10s. How many cubes?';
          }
          return {
            prompt,
            visual,
            input: { kind: 'number', answer: k * type },
            hint: `Point to each group and say the ${type}s count.`,
            explain: `${seq(type, type, k).join(', ')}. There are <b>${k * type}</b>.`
          };
        },
        () => {
          const s = pick([2, 5, 10]);
          const k = rand(3, s === 2 ? 10 : 9);
          return {
            prompt: `🐸 starts at 0 and makes <b>${k}</b> jumps of <b>${s}</b>. Tap where it lands.`,
            visual: V.caption(Array(k).fill(`+${s}`).join(' ')),
            input: { kind: 'line', min: 0, max: s === 2 ? 20 : s * 10, step: s === 2 ? 1 : s, labelEvery: s === 2 ? 2 : s === 5 ? 10 : 20, answer: s * k },
            hint: `Count by ${s}s and keep track of the jumps on your fingers.`,
            explain: `${seq(s, s, k).join(', ')}. 🐸 lands on <b>${s * k}</b>.`
          };
        }
      )
    },
    /* 5 */
    {
      title: 'Skip count backwards',
      gen: mix(
        () => {
          const s = pick([2, 5, 10]);
          const start = s === 10 ? rand(6, 12) * 10 : s === 5 ? rand(10, 24) * 5 : rand(10, 30) * 2;
          const vals = seq(start, -s, 6);
          const hide = hideIdx(6, 2);
          return {
            prompt: `Count back by <b>${s}s</b>. Fill in the gaps.`,
            visual: V.bigText(`⬅️ −${s}`),
            input: blanksFor(vals, hide),
            say: `Count back by ${s}s. Fill in the gaps.`,
            hint: `Each number is ${s} less than the one before.`,
            explain: `Take away ${s} each time: ${boldList(vals, hide)}.`
          };
        },
        () => {
          const s = pick([5, 10]);
          const k = rand(2, 5);
          const start = s === 10 ? rand(k + 1, 12) * 10 : rand(k + 2, 24) * 5;
          const ans = start - s * k;
          return {
            prompt: `🦘 starts at <b>${start}</b> and jumps back <b>${k}</b> jumps of ${s}. Where does it land?`,
            visual: V.numberLine({ min: Math.max(0, start - s * 6), max: start, step: s, labelEvery: 1000, marks: [{ at: start, label: '🦘' }] }),
            input: { kind: 'number', answer: ans },
            hint: `Count back by ${s}s from ${start}, one number for each jump.`,
            explain: `${seq(start, -s, k + 1).join(', ')}. 🦘 lands on <b>${ans}</b>.`
          };
        },
        () => {
          const s = pick([2, 5, 10]);
          const start = s === 10 ? rand(5, 12) * 10 : s === 5 ? rand(8, 24) * 5 : rand(6, 30) * 2;
          const vals = seq(start, -s, 4);
          const ans = start - 4 * s;
          return {
            prompt: 'What number comes next?',
            visual: V.pattern([...vals.map(String), null]),
            input: { kind: 'choice', options: numberOptions(ans, { min: 0, offsets: [s, -s, 1, -1, 10, -10] }), answer: ans },
            hint: 'How much smaller does each number get?',
            explain: `The numbers go down by ${s}. ${vals[3]} − ${s} = <b>${ans}</b>.`
          };
        }
      )
    },
    /* 6 */
    {
      title: 'Count from any number',
      gen: mix(
        () => {
          const s = pick([2, 5, 10]);
          const fwd = chance(0.6);
          const vals = anySeq(s, fwd, 6);
          const hide = hideIdx(6, 2);
          return {
            prompt: `Count ${fwd ? 'on' : 'back'} by <b>${s}s</b>. Fill in the gaps.`,
            visual: V.bigText(`${fwd ? '➡️' : '⬅️'} ${rule(fwd ? s : -s)}`),
            input: blanksFor(vals, hide),
            hint: s === 10 ? 'Counting by 10s: the ones digit stays the same. Only the tens change.' : `Each jump is ${s}. Check the ones digit pattern.`,
            explain: `${rule(fwd ? s : -s)} each time: ${boldList(vals, hide)}.`
          };
        },
        () => {
          const s = pick([2, 5, 10]);
          const fwd = chance(0.6);
          const vals = anySeq(s, fwd, 5);
          const shown = vals.slice(0, 4);
          const ans = vals[4];
          return {
            prompt: 'What number comes next?',
            visual: V.pattern([...shown.map(String), null]),
            input: { kind: 'choice', options: numberOptions(ans, { min: 0, offsets: [1, -1, 5, -5, 10, -10].filter((o) => o !== (fwd ? -s : s)) }), answer: ans },
            hint: 'Find the jump between two numbers. Is it getting bigger or smaller?',
            explain: `The rule is ${rule(fwd ? s : -s)}. ${shown[3]} ${fwd ? '+' : '−'} ${s} = <b>${ans}</b>.`
          };
        },
        () => {
          const start = rand(1, 9) + 10 * rand(0, 3);
          const k = rand(2, 7);
          return {
            prompt: `Start at <b>${start}</b>. Jump on 10, <b>${k}</b> times. Tap where you land.`,
            visual: V.caption(Array(k).fill('+10').join(' ')),
            input: { kind: 'line', min: start, max: start + 80, step: 10, labelEvery: 1, answer: start + 10 * k },
            hint: 'Each jump of 10 makes the tens digit one bigger. The ones digit stays the same.',
            explain: `${seq(start, 10, k + 1).join(', ')}. You land on <b>${start + 10 * k}</b>.`
          };
        }
      )
    },
    /* 7 */
    {
      title: 'Past 100 to 120',
      gen: mix(
        () => {
          const s = pick([1, 2, 5, 10]);
          let start;
          if (s === 10) start = rand(61, 69);
          else if (s === 5) start = rand(76, 94);
          else if (s === 2) start = rand(91, 99);
          else start = pick([rand(95, 99), rand(105, 109)]);
          let vals = seq(start, s, 6);
          const fwd = chance();
          if (!fwd) vals = vals.reverse();
          const hide = hideIdx(6, 2);
          return {
            prompt: `Count ${fwd ? 'on' : 'back'} by <b>${s === 1 ? 'one' : `${s}s`}</b>. Fill in the gaps.`,
            visual: V.bigText(`${fwd ? '➡️' : '⬅️'} ${rule(fwd ? s : -s)}`),
            input: blanksFor(vals, hide),
            hint: 'Be careful when you cross 100. After 99 comes 100, then 101.',
            explain: `${rule(fwd ? s : -s)} each time: ${boldList(vals, hide)}.`
          };
        },
        () => {
          const n = rand(98, 119);
          const after = chance();
          const ans = after ? n + 1 : n - 1;
          const trap = after ? (n % 10 === 9 ? Number(`${Math.floor(n / 10)}10`) : n + 10) : n - 10;
          return {
            prompt: `What number comes just <b>${after ? 'after' : 'before'}</b> ${n}?`,
            visual: V.pattern(after ? [String(n), null] : [null, String(n)]),
            input: { kind: 'choice', options: numberOptions(ans, { max: 2000, offsets: [-2, 2, 10, -10], extra: [trap] }), answer: ans },
            hint: after ? 'Count on one. What happens to the ones digit after 9?' : 'Count back one. What happens to the ones digit before 0?',
            explain: `${after ? `${n}, <b>${ans}</b>` : `<b>${ans}</b>, ${n}`}. The answer is <b>${ans}</b>.`
          };
        },
        () => {
          const set = new Set([...sample([99, 100, 101, 109, 110, 111, 119, 120, 91, 98, 102, 112], 3), ...Array.from({ length: 3 }, () => rand(88, 120))]);
          const vals = shuffle([...set]).slice(0, rand(4, 5));
          const asc = chance();
          const sorted = [...vals].sort((a, b) => (asc ? a - b : b - a));
          return {
            prompt: `Put these in order, <b>${asc ? 'smallest' : 'largest'}</b> first.`,
            visual: V.caption(asc ? '⬆️ smallest ➡️ largest' : '⬇️ largest ➡️ smallest'),
            input: { kind: 'order', items: vals.map((v) => ({ label: String(v), value: v })), direction: asc ? 'asc' : 'desc' },
            hint: 'Numbers with 3 digits are bigger than numbers with 2 digits. Then compare the tens.',
            explain: `In order: <b>${sorted.join(', ')}</b>.`
          };
        },
        () => {
          let n;
          do n = rand(91, 119); while (n % 5 === 0);
          return {
            prompt: `Tap <b>${n}</b> on the number line.`,
            visual: V.caption('Count the small steps from a labelled number.'),
            input: { kind: 'line', min: 90, max: 120, step: 1, labelEvery: 5, answer: n },
            hint: `Find the labelled number just before ${n}, then count on.`,
            explain: `${n} is ${n % 5} step${n % 5 === 1 ? '' : 's'} after ${n - (n % 5)}. Tap <b>${n}</b>.`
          };
        }
      )
    },
    /* 8 */
    {
      title: 'Two-step riddles',
      gen: mix(
        () => {
          const OPS = [10, -10, 1, -1, 2, -2, 5, 20, -20];
          const W = { 10: '10 more', '-10': '10 less', 1: '1 more', '-1': '1 less', 2: '2 more', '-2': '2 less', 5: '5 more', 20: '20 more', '-20': '20 less' };
          let a;
          let d1;
          let d2;
          do {
            a = rand(25, 98);
            [d1, d2] = sample(OPS, 2);
          } while (d1 + d2 === 0 || a + d1 < 0 || a + d1 + d2 < 1 || a + d1 + d2 > 120 || a + d1 > 120);
          const mid = a + d1;
          const end = mid + d2;
          const sg = (d) => (d > 0 ? `+ ${d}` : `− ${-d}`);
          return {
            prompt: `Start at <b>${a}</b>. Go <b>${W[d1]}</b>, then <b>${W[d2]}</b>. Where are you now?`,
            say: `Start at ${a}. Go ${W[d1]}, then ${W[d2]}. Where are you now?`,
            visual: V.bigText(`${a} → ${rule(d1)} → ${rule(d2)} → ?`),
            input: { kind: 'number', answer: end },
            hint: 'Do one step at a time. What number do you reach after the first step?',
            explain: `${a} ${sg(d1)} = ${mid}. Then ${mid} ${sg(d2)} = <b>${end}</b>.`
          };
        },
        () => {
          const by5 = chance();
          let a;
          let ans;
          let prompt;
          if (by5) {
            a = rand(2, 11) * 10;
            ans = a + 5;
            prompt = `I am between ${a} and ${a + 10}. You say me when you count by 5s. Who am I?`;
          } else {
            a = 10 * rand(1, 10) + rand(1, 9);
            ans = Math.ceil(a / 10) * 10;
            prompt = `I am between ${a} and ${a + 10}. You say me when you count by 10s from 0. Who am I?`;
          }
          return {
            prompt,
            visual: V.bigText('🕵️'),
            input: { kind: 'number', answer: ans },
            hint: `List the numbers between ${a} and ${a + 10}. Which one is in the ${by5 ? '5s' : '10s'} count?`,
            explain: by5
              ? `Counting by 5s: … ${a}, ${a + 5}, ${a + 10} … Only <b>${ans}</b> is between them.`
              : `Counting by 10s: … ${ans - 10}, ${ans}, ${ans + 10} … Only <b>${ans}</b> is between ${a} and ${a + 10}.`
          };
        },
        () => {
          const s = rand(1, 9);
          const k = rand(3, 9);
          const ans = s + 10 * k;
          return {
            prompt: `Count by 10s from <b>${s}</b>. Which number will you say?`,
            visual: V.pattern([String(s), String(s + 10), String(s + 20)]),
            input: { kind: 'choice', options: numberOptions(ans, { min: 0, offsets: [1, -1, 5, -5, 2, -2, 3] }), answer: ans },
            hint: `When you count by 10s from ${s}, what is the ones digit every time?`,
            explain: `Every number ends in ${s}: ${seq(s, 10, k + 1).join(', ')}. You will say <b>${ans}</b>.`
          };
        }
      )
    },
    /* 9 */
    {
      title: 'Mixed-rule patterns',
      gen: mix(
        () => {
          const dbl = chance(0.35);
          let vals;
          let ans;
          let why;
          if (dbl) {
            const a = rand(1, 3);
            const len = a === 3 ? 4 : 5;
            vals = Array.from({ length: len }, (_, i) => a * 2 ** i);
            ans = vals[len - 1] * 2;
            why = `Each number is double the one before. Double ${vals[len - 1]} is <b>${ans}</b>.`;
          } else {
            const a = rand(1, 20);
            const i0 = rand(1, 2);
            vals = [a];
            for (let i = 0; i < 4; i += 1) vals.push(vals[i] + i0 + i);
            ans = vals[4] + i0 + 4;
            why = `The jumps grow: ${[0, 1, 2, 3].map((i) => `+${i0 + i}`).join(', ')}. Next is +${i0 + 4}: ${vals[4]} + ${i0 + 4} = <b>${ans}</b>.`;
          }
          return {
            prompt: 'What comes next? Look carefully at the jumps.',
            visual: V.pattern([...vals.map(String), null]),
            input: { kind: 'number', answer: ans },
            hint: 'Write the jump between each pair of numbers. Are the jumps the same, or do they change?',
            explain: why
          };
        },
        () => {
          const RULES = [[10, -1], [10, -2], [5, -1], [-10, 1], [3, -1], [10, -5]];
          const [p, q] = pick(RULES);
          const start = p < 0 ? rand(75, 100) : rand(5, 40);
          const vals = [start];
          for (let i = 1; i < 8; i += 1) vals.push(vals[i - 1] + (i % 2 ? p : q));
          return {
            prompt: 'The rule has two steps. Write the next two numbers.',
            visual: V.pattern(vals.slice(0, 6).map(String)),
            input: { kind: 'blanks', parts: [...vals.slice(0, 6), null, null], answers: [vals[6], vals[7]] },
            hint: 'Look at the first jump, then the second jump. Does it repeat?',
            explain: `The rule is ${rule(p)}, then ${rule(q)}. ${vals[5]} ${rule(q)} = ${vals[6]}, ${vals[6]} ${rule(p)} = ${vals[7]}. Next: <b>${vals[6]}</b>, <b>${vals[7]}</b>.`
          };
        },
        () => {
          const s = pick([2, 3, 4, 5, 10, -2, -3, -5, -10]);
          const start = s > 0 ? rand(1, 30) : rand(60, 100);
          const vals = seq(start, s, 5);
          const distract = [-s, s + 1, s - 1, s * 2].filter((d) => d !== 0 && d !== s).map(rule);
          return {
            prompt: 'What is the rule?',
            say: 'What is the rule for this pattern?',
            visual: V.pattern(vals.map(String)),
            input: { kind: 'choice', options: textOptions(rule(s), distract), answer: rule(s), columns: 2 },
            hint: 'Find the jump from the first number to the second. Check it works for every jump.',
            explain: `${vals[0]} to ${vals[1]} is ${ruleSay(s)}, and so is every other jump. The rule is <b>${rule(s)}</b>.`
          };
        }
      )
    },
    /* 10 */
    {
      title: 'Spot the mistake',
      gen: mix(
        ...[0, 1].map((mode) => () => {
          const s = pick([2, 5, 10, -2, -5, -10]);
          const span = 4 * Math.abs(s);
          const start = s > 0 ? rand(1, 118 - span) : rand(span + 2, 120);
          const vals = seq(start, s, 5);
          const w = rand(1, 3);
          const correct = vals[w];
          let wrong;
          do wrong = correct + pick(Math.abs(s) === 2 ? [1, -1] : [1, -1, 2, -2]); while (vals.includes(wrong));
          const shown = vals.map((v, i) => (i === w ? wrong : v));
          const base = {
            visual: V.pattern(shown.map(String)),
            hint: 'Find the jump between the first two numbers. Does every jump match?',
            explain: `The rule is ${rule(s)}. ${vals[w - 1]} ${rule(s)} = ${correct}, not ${wrong}.`
          };
          if (mode === 0) {
            return {
              ...base,
              prompt: 'One number is wrong. Which one?',
              input: { kind: 'choice', options: shown.map((v) => ({ label: String(v), value: v })), answer: wrong, columns: 5 },
              explain: `${base.explain} The wrong number is <b>${wrong}</b>.`
            };
          }
          return {
            ...base,
            prompt: 'One number is wrong. What should it be?',
            input: { kind: 'number', answer: correct },
            explain: `${base.explain} It should be <b>${correct}</b>.`
          };
        }),
        () => {
          const s = pick([2, 5, 10]);
          const fwd = chance();
          const vals = fwd ? seq(s * rand(1, s === 10 ? 6 : s === 5 ? 14 : 45), s, 6) : seq(s * rand(6, Math.floor(120 / s)), -s, 6);
          const skip = rand(1, 4);
          const shown = vals.filter((_, i) => i !== skip);
          const name = pick(NAMES);
          return {
            prompt: `${name} counted ${fwd ? 'on' : 'back'} by ${s}s but skipped a number. Which number?`,
            visual: V.pattern(shown.map(String)),
            input: { kind: 'number', answer: vals[skip] },
            hint: `Check each jump. Where is the jump bigger than ${s}?`,
            explain: `${vals[skip - 1]} ${fwd ? '+' : '−'} ${s} = ${vals[skip]}. ${name} skipped <b>${vals[skip]}</b>.`
          };
        }
      )
    }
  ]
};
