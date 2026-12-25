import { rand, pick, shuffle, sample, numberOptions, ordinal } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const any = (...gens) => pick(gens)();
const SHAPE_NAMES = ['circle', 'square', 'triangle', 'star', 'heart'];
const COLOURS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange', 'pink'];
const EMOJI_SETS = [['🐨', '🦘', '🐸'], ['🍎', '🍌', '🍇'], ['⚽', '🏀', '🎾'], ['🌞', '🌙', '⭐'], ['🐶', '🐱', '🐭'], ['🚗', '🚲', '🚀']];
const letters = ['a', 'b', 'c', 'd'];

/** k distinct pattern tokens: either coloured shapes (different shape AND colour) or emoji. */
function tokens(k) {
  if (Math.random() < 0.3) return sample(pick(EMOJI_SETS), k);
  const shapes = sample(SHAPE_NAMES, k);
  const cols = sample(COLOURS, k);
  return shapes.map((s, i) => `${s}-${cols[i]}`);
}

/** Extra token not in `used`, same style. */
function extraToken(used) {
  if (!used[0].includes('-')) {
    const pool = EMOJI_SETS.flat().filter((e) => !used.includes(e));
    return pick(pool);
  }
  let t;
  do { t = `${pick(SHAPE_NAMES)}-${pick(COLOURS)}`; } while (used.includes(t));
  return t;
}

const tokName = (t) => (t.includes('-') ? t.split('-').reverse().join(' ') : t);
const EMOJI_NAME = { '🐨': 'koala', '🦘': 'kangaroo', '🐸': 'frog', '🍎': 'apple', '🍌': 'banana', '🍇': 'grapes', '⚽': 'soccer ball', '🏀': 'basketball', '🎾': 'tennis ball', '🌞': 'sun', '🌙': 'moon', '⭐': 'star', '🐶': 'dog', '🐱': 'cat', '🐭': 'mouse', '🚗': 'car', '🚲': 'bike', '🚀': 'rocket' };
const tokSay = (t) => (t.includes('-') ? tokName(t) : EMOJI_NAME[t] || 'picture');
const UNITS = { AB: [0, 1], ABC: [0, 1, 2], AAB: [0, 0, 1], ABB: [0, 1, 1], AABB: [0, 0, 1, 1], ABAC: [0, 1, 0, 2] };

/** Build a pattern from a unit type. Returns {unit, seq(len), distinct tokens}. */
function makePattern(type, len) {
  const idx = UNITS[type];
  const k = Math.max(...idx) + 1;
  const toks = tokens(k);
  const unit = idx.map((i) => toks[i]);
  const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
  return { unit, seq, toks };
}

/** Token choice options: all distinct tokens of pattern (+ an extra when only 2). */
function tokenChoice(toks, answer) {
  const opts = [...toks];
  if (opts.length < 3) opts.push(extraToken(opts));
  return { kind: 'choice', options: shuffle(opts).map((t) => ({ label: V.token(t), value: t })), answer, columns: opts.length };
}

const unitStr = (unit) => unit.map(tokName).join(', ');
const sym = { '⭐': 'star', '🔺': 'triangle', '🟦': 'square', '❤️': 'heart', '🔵': 'circle', '🍎': 'apple', '🍌': 'banana', '🌙': 'moon' };
const SYMS = Object.keys(sym);
const MINUS = '−';

/** Arithmetic sequence with nulls at given positions. */
function seqBlanks(start, step, len, holes) {
  const seq = Array.from({ length: len }, (_, i) => start + i * step);
  return { parts: seq.map((v, i) => (holes.includes(i) ? null : String(v))), answers: holes.map((i) => seq[i]), seq };
}

/* ---------- chapter ---------- */

export default {
  id: 'patterns',
  title: 'Patterns & Number Puzzles',
  strand: 'number',
  icon: '🧩',
  blurb: 'Continue patterns, find rules and solve balance and shape puzzles.',
  learn: [
    {
      title: 'Repeating patterns',
      text: 'A repeating pattern has a part that repeats again and again. Find the part, then keep going.',
      visual: V.pattern(['circle-red', 'square-blue', 'triangle-yellow', 'circle-red', 'square-blue', 'triangle-yellow', null])
    },
    {
      title: 'Number rules',
      text: 'Growing patterns follow a rule, like "add 5 each time": 5, 10, 15, 20.',
      visual: V.numberLine({ min: 0, max: 25, step: 1, labelEvery: 5, jumps: [{ from: 0, to: 5, label: '+5' }, { from: 5, to: 10, label: '+5' }, { from: 10, to: 15, label: '+5' }, { from: 15, to: 20, label: '+5' }] })
    },
    {
      title: 'Balance',
      text: 'The = sign means both sides are worth the same. 5 + 3 = 6 + 2 because both make 8.',
      visual: V.balance({ left: '5 + 3', right: '6 + 2', tilt: 0 })
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'AB patterns',
      gen: () =>
        any(
          () => {
            const len = rand(5, 8);
            const { seq, toks, unit } = makePattern('AB', len + 1);
            const ans = seq[len];
            return {
              prompt: 'What comes next?',
              visual: V.pattern([...seq.slice(0, len), null]),
              input: tokenChoice(toks, ans),
              hint: 'Say the pattern out loud. What do you say next?',
              explain: `The part ${unitStr(unit)} repeats. Next is <b>${tokName(ans)}</b>.`
            };
          },
          () => {
            const a = rand(1, 9);
            let b = rand(1, 9);
            if (b === a) b = a === 9 ? 1 : a + 1;
            const len = rand(5, 7);
            const seq = Array.from({ length: len + 1 }, (_, i) => (i % 2 ? b : a));
            return {
              prompt: 'What number comes next?',
              visual: V.pattern([...seq.slice(0, len).map(String), null]),
              input: { kind: 'choice', options: shuffle([a, b, pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== a && x !== b))]).map((v) => ({ label: String(v), value: v })), answer: seq[len], columns: 3 },
              hint: 'The numbers take turns.',
              explain: `${a}, ${b} repeats. Next is <b>${seq[len]}</b>.`
            };
          }
        )
    },
    /* 2 */
    {
      title: 'ABC & AAB patterns',
      gen: () => {
        const type = pick(['ABC', 'AAB', 'ABB', 'AABB']);
        const u = UNITS[type].length;
        const len = u * 2 + rand(0, u - 1);
        const { seq, toks, unit } = makePattern(type, len + 1);
        const ans = seq[len];
        return {
          prompt: pick(['What comes next?', 'Which one goes in the box?']),
          visual: V.pattern([...seq.slice(0, len), null]),
          input: tokenChoice(toks, ans),
          hint: 'Find where the pattern starts again.',
          explain: `The part ${unitStr(unit)} repeats. Next is <b>${tokName(ans)}</b>.`
        };
      }
    },
    /* 3 */
    {
      title: 'Missing in the middle',
      gen: () =>
        any(
          () => {
            const type = pick(['AB', 'ABC', 'AAB', 'ABB']);
            const len = rand(7, 9);
            const { seq, toks, unit } = makePattern(type, len);
            const hole = rand(2, len - 2);
            const shown = seq.map((t, i) => (i === hole ? null : t));
            return {
              prompt: 'What is missing?',
              visual: V.pattern(shown),
              input: tokenChoice(toks, seq[hole]),
              hint: 'Look before and after the box. What part repeats?',
              explain: `The part ${unitStr(unit)} repeats, so the box is <b>${tokName(seq[hole])}</b>.`
            };
          },
          () => {
            const step = pick([1, 2, 5, 10]);
            const start = step * rand(0, 4) + (step === 1 ? rand(1, 10) : 0);
            const hole = rand(1, 3);
            const b = seqBlanks(start, step, 5, [hole]);
            return {
              prompt: 'Fill in the missing number.',
              visual: V.pattern(b.seq.map((v, i) => (i === hole ? null : String(v)))),
              input: { kind: 'blanks', parts: b.parts, answers: b.answers },
              hint: 'How much bigger is each number than the one before?',
              explain: `The numbers go up by ${step}. The missing number is <b>${b.answers[0]}</b>.`
            };
          }
        )
    },
    /* 4 */
    {
      title: 'Growing patterns',
      gen: () =>
        any(
          () => {
            const step = pick([2, 3, 4, 5, 10]);
            const start = rand(0, 12);
            const holes = sample([2, 3, 4, 5], 2).sort((a, b) => a - b);
            const b = seqBlanks(start, step, 6, holes);
            return {
              prompt: 'Fill in the missing numbers.',
              input: { kind: 'blanks', parts: b.parts, answers: b.answers },
              visual: V.caption('Find the rule first.'),
              hint: 'Look at two numbers side by side. How far apart are they?',
              explain: `The rule is add ${step}: ${b.seq.join(', ')}. Missing: <b>${b.answers.join(' and ')}</b>.`
            };
          },
          () => {
            const step = pick([5, 10, 2, 3]);
            const start = step;
            const n = rand(3, 5);
            const seq = Array.from({ length: n }, (_, i) => start + i * step);
            const next = start + n * step;
            if (next > 50) return { prompt: 'What comes next?', visual: V.pattern([...seq.map(String), null]), input: { kind: 'number', answer: next }, hint: `Count on by ${step}.`, explain: `${seq.join(', ')}, <b>${next}</b>.` };
            return {
              prompt: 'Tap the number that comes next.',
              visual: V.pattern([...seq.map(String), null]),
              input: { kind: 'line', min: 0, max: 50, step: 1, labelEvery: 10, answer: next },
              hint: `What is the jump between each number?`,
              explain: `The numbers go up by ${step}: ${seq.join(', ')}, <b>${next}</b>.`
            };
          },
          () => {
            const step = rand(1, 3);
            const first = rand(1, 3);
            const towers = [0, 1, 2].map((i) => first + i * step);
            const ans = first + 3 * step;
            return {
              prompt: 'The towers grow the same way each time. How many blocks in the next tower?',
              visual: V.groups(towers, '🟦'),
              input: { kind: 'number', answer: ans },
              hint: 'How many blocks are added each time?',
              explain: `${towers.join(', ')} … each tower adds ${step}. ${towers[2]} + ${step} = <b>${ans}</b>.`
            };
          }
        )
    },
    /* 5 */
    {
      title: 'Find the repeating part',
      gen: () => {
        const type = pick(['AB', 'ABC', 'AAB', 'ABB', 'AABB', 'ABAC']);
        const u = UNITS[type].length;
        const len = Math.min(12, u * 3);
        const { unit, seq } = makePattern(type, len);
        return any(
          () => ({
            prompt: 'How many things are in the part that repeats?',
            visual: V.pattern(seq),
            input: { kind: 'number', answer: u },
            hint: 'Find where the pattern starts over again.',
            explain: `The part ${unitStr(unit)} repeats. It has <b>${u}</b> things.`
          }),
          () => {
            const key = (arr) => arr.join('|');
            const rotations = new Set(unit.map((_, i) => key([...unit.slice(i), ...unit.slice(0, i)])));
            const cands = [unit.slice(0, u - 1), [...unit, unit[u - 1]], [unit[0], ...unit], [...unit].reverse(), [unit[1], unit[0], ...unit.slice(2)]];
            const wrongs = [];
            const seen = new Set([key(unit)]);
            for (const c of shuffle(cands)) {
              if (wrongs.length >= 2) break;
              if (c.length < 2 || seen.has(key(c)) || rotations.has(key(c))) continue;
              seen.add(key(c));
              wrongs.push(c);
            }
            const all = shuffle([unit, ...wrongs]);
            return {
              prompt: 'Which part repeats?',
              visual: V.pattern(seq),
              input: { kind: 'choice', options: all.map((p, i) => ({ label: V.pattern(p), value: letters[i] })), answer: letters[all.indexOf(unit)], columns: 1 },
              hint: 'Test each choice: does it repeat to make the whole pattern from the start?',
              explain: `${unitStr(unit)} repeats again and again. That is <b>${unitStr(unit)}</b>.`
            };
          }
        );
      }
    },
    /* 6 */
    {
      title: 'Balance the sums',
      gen: () =>
        any(
          () => {
            const a = rand(2, 12);
            const b = rand(2, 12);
            const c = rand(1, a + b - 1);
            const d = a + b - c;
            return {
              prompt: 'Make both sides balance.',
              say: `${a} plus ${b} equals what plus ${c}?`,
              visual: V.balance({ left: `${a}+${b}`, right: `?+${c}` }),
              input: { kind: 'blanks', parts: [String(a), '+', String(b), '=', null, '+', String(c)], answers: [d] },
              hint: `What does ${a} + ${b} make? Now what plus ${c} makes that?`,
              explain: `${a} + ${b} = ${a + b}. ${d} + ${c} = ${a + b}. The box is <b>${d}</b>.`
            };
          },
          () => {
            const c = rand(2, 12);
            const d = rand(2, 12);
            const a = rand(1, c + d - 1);
            const b = c + d - a;
            return {
              prompt: 'Make both sides balance.',
              say: `${a} plus what equals ${c} plus ${d}?`,
              visual: V.balance({ left: `${a}+?`, right: `${c}+${d}` }),
              input: { kind: 'blanks', parts: [String(a), '+', null, '=', String(c), '+', String(d)], answers: [b] },
              hint: `Work out the right side first.`,
              explain: `${c} + ${d} = ${c + d}. ${a} + ${b} = ${c + d}. The box is <b>${b}</b>.`
            };
          },
          () => {
            const a = rand(8, 20);
            const b = rand(1, a - 2);
            const c = rand(1, a - b - 1);
            const d = a - b - c;
            return {
              prompt: 'Make both sides balance.',
              say: `${a} take away ${b} equals ${c} plus what?`,
              visual: V.balance({ left: `${a}${MINUS}${b}`, right: `${c}+?` }),
              input: { kind: 'blanks', parts: [String(a), MINUS, String(b), '=', String(c), '+', null], answers: [d] },
              hint: `What is ${a} take away ${b}?`,
              explain: `${a} − ${b} = ${a - b}. ${c} + ${d} = ${a - b}. The box is <b>${d}</b>.`
            };
          },
          () => {
            const a = rand(2, 10);
            const b = rand(2, 10);
            const c = rand(1, a + b - 1);
            const truth = Math.random() < 0.5;
            const d = truth ? a + b - c : a + b - c + pick([-1, 1, 2]);
            const dd = Math.max(0, d);
            const isTrue = a + b === c + dd;
            return {
              prompt: 'Is this true?',
              say: `Is this true? ${a} plus ${b} equals ${c} plus ${dd}.`,
              visual: V.bigText(`${a} + ${b} = ${c} + ${dd}`),
              input: { kind: 'choice', options: [{ label: 'True', value: 'true' }, { label: 'False', value: 'false' }], answer: isTrue ? 'true' : 'false', columns: 2 },
              hint: 'Work out each side. Are they the same?',
              explain: `Left: ${a + b}. Right: ${c + dd}. So it is <b>${isTrue ? 'True' : 'False'}</b>.`
            };
          }
        )
    },
    /* 7 */
    {
      title: 'Shape puzzles',
      gen: () => {
        const s = pick(SYMS.filter((x) => !['🍎', '🍌', '🌙'].includes(x)));
        const nm = sym[s];
        return any(
          () => {
            const v = rand(2, 12);
            return {
              prompt: `What number is ${s}?`,
              say: `${nm} plus ${nm} equals ${2 * v}. What number is the ${nm}?`,
              visual: V.bigText(`${s} + ${s} = ${2 * v}`),
              input: { kind: 'number', answer: v },
              hint: 'Both shapes are the same number. What double makes it?',
              explain: `${v} + ${v} = ${2 * v}, so ${s} = <b>${v}</b>.`
            };
          },
          () => {
            const v = rand(2, 7);
            return {
              prompt: `What number is ${s}?`,
              say: `${nm} plus ${nm} plus ${nm} equals ${3 * v}. What number is the ${nm}?`,
              visual: V.bigText(`${s} + ${s} + ${s} = ${3 * v}`),
              input: { kind: 'choice', options: numberOptions(v, { min: 1, max: 20, offsets: [-1, 1, 2, -2, 3 * v - v] }), answer: v, columns: 4 },
              hint: 'Three of the same number. Try a number and check.',
              explain: `${v} + ${v} + ${v} = ${3 * v}, so ${s} = <b>${v}</b>.`
            };
          },
          () => {
            const v = rand(2, 15);
            const k = rand(2, 12);
            return {
              prompt: `What number is ${s}?`,
              say: `${nm} plus ${k} equals ${v + k}. What number is the ${nm}?`,
              visual: V.bigText(`${s} + ${k} = ${v + k}`),
              input: { kind: 'number', answer: v },
              hint: `Count up from ${k} to ${v + k}.`,
              explain: `${v} + ${k} = ${v + k}, so ${s} = <b>${v}</b>.`
            };
          },
          () => {
            const v = rand(6, 20);
            const k = rand(2, v - 1);
            return {
              prompt: `What number is ${s}?`,
              say: `${nm} take away ${k} equals ${v - k}. What number is the ${nm}?`,
              visual: V.bigText(`${s} ${MINUS} ${k} = ${v - k}`),
              input: { kind: 'number', answer: v },
              hint: `What number, take away ${k}, leaves ${v - k}? Try adding back.`,
              explain: `${v - k} + ${k} = ${v}, so ${s} = <b>${v}</b>.`
            };
          }
        );
      }
    },
    /* 8 */
    {
      title: 'Shrinking & zigzag rules',
      gen: () =>
        any(
          () => {
            const step = pick([2, 3, 5, 10]);
            const start = step * rand(6, 10) + (step === 10 ? rand(0, 9) : 0);
            const holes = sample([2, 3, 4, 5], 2).sort((a, b) => a - b);
            const b = seqBlanks(start, -step, 6, holes);
            return {
              prompt: 'Fill in the missing numbers.',
              visual: V.caption('The numbers get smaller.'),
              input: { kind: 'blanks', parts: b.parts, answers: b.answers },
              hint: 'How much smaller is each number?',
              explain: `The rule is take away ${step}: ${b.seq.join(', ')}. Missing: <b>${b.answers.join(' and ')}</b>.`
            };
          },
          () => {
            const up = rand(2, 5);
            const down = rand(1, up - 1);
            const start = rand(1, 10);
            const seq = [start];
            for (let i = 1; i < 7; i += 1) seq.push(seq[i - 1] + (i % 2 ? up : -down));
            const shown = seq.slice(0, 6);
            return {
              prompt: 'Zigzag rule! What comes next?',
              visual: V.pattern([...shown.map(String), null]),
              input: { kind: 'number', answer: seq[6] },
              hint: 'Look at the jumps. Do they all go the same way?',
              explain: `The rule is add ${up}, then take away ${down}. ${seq[5]} − ${down} = <b>${seq[6]}</b>.`
            };
          },
          () => {
            const step = pick([2, 3, 4, 5, 10]);
            const goesDown = Math.random() < 0.5;
            const start = goesDown ? rand(30, 60) : rand(1, 20);
            const seq = Array.from({ length: 5 }, (_, i) => start + (goesDown ? -step : step) * i);
            const ans = `${goesDown ? 'take away' : 'add'} ${step}`;
            const other = [2, 3, 4, 5, 10].filter((x) => x !== step);
            const distract = [`${goesDown ? 'add' : 'take away'} ${step}`, `${goesDown ? 'take away' : 'add'} ${pick(other)}`, `${goesDown ? 'add' : 'take away'} ${pick(other)}`];
            const opts = shuffle([ans, ...distract.filter((d, i, arr) => arr.indexOf(d) === i && d !== ans)]);
            return {
              prompt: 'What is the rule?',
              visual: V.pattern(seq.map(String)),
              input: { kind: 'choice', options: opts.map((o) => ({ label: o, value: o })), answer: ans, columns: 2 },
              hint: 'Do the numbers go up or down? By how much?',
              explain: `${seq[0]} to ${seq[1]} is ${goesDown ? 'down' : 'up'} ${step}. The rule is <b>${ans}</b>.`
            };
          }
        )
    },
    /* 9 */
    {
      title: 'Predict far ahead',
      gen: () =>
        any(
          () => {
            const type = pick(['AB', 'ABC', 'AAB', 'ABB']);
            const N = pick([10, 12, 11, 15]);
            const { seq, unit, toks } = makePattern(type, 6);
            const ans = unit[(N - 1) % unit.length];
            return {
              prompt: `The pattern keeps going. What is the <b>${ordinal(N)}</b> one?`,
              say: `The pattern keeps going. What is the ${ordinal(N)} one?`,
              visual: V.pattern(seq),
              input: tokenChoice(toks, ans),
              hint: `The part that repeats has ${unit.length} things. Count on in repeats.`,
              explain: `The repeating part has ${unit.length}. ${N} = ${Math.floor(N / unit.length)} repeats of ${unit.length}${N % unit.length ? ` and ${N % unit.length} more` : ''}. The ${ordinal(N)} is <b>${tokName(ans)}</b>.`
            };
          },
          () => {
            const step = pick([2, 3, 5, 10]);
            const start = rand(1, 10);
            const N = pick([10, 12]);
            const seq = Array.from({ length: 4 }, (_, i) => start + i * step);
            const ans = start + (N - 1) * step;
            return {
              prompt: `The pattern keeps going. What is the <b>${ordinal(N)}</b> number?`,
              say: `The pattern keeps going. What is the ${ordinal(N)} number?`,
              visual: V.pattern([...seq.map(String), '…']),
              input: { kind: 'number', answer: ans },
              hint: `How many jumps of ${step} from the 1st number to the ${ordinal(N)}?`,
              explain: `From the 1st to the ${ordinal(N)} is ${N - 1} jumps of ${step}, which is ${(N - 1) * step}. ${start} + ${(N - 1) * step} = <b>${ans}</b>.`
            };
          },
          () => {
            const type = pick(['AB', 'ABC', 'AAB', 'ABB']);
            const N = pick([10, 12]);
            const { seq, unit, toks } = makePattern(type, 6);
            const target = pick(toks);
            let count = 0;
            for (let i = 0; i < N; i += 1) if (unit[i % unit.length] === target) count += 1;
            return {
              prompt: `How many ${target.includes('-') ? `${tokName(target)}s` : target} are in the first ${N}?`,
              say: `The pattern keeps going. How many ${tokSay(target)}s are in the first ${N}?`,
              visual: V.pattern(seq),
              input: { kind: 'number', answer: count },
              hint: 'How many are in each repeat? How many repeats fit in?',
              explain: `List the first ${N}: ${Array.from({ length: N }, (_, i) => tokName(unit[i % unit.length])).join(', ')}. There are <b>${count}</b>.`
            };
          }
        )
    },
    /* 10 */
    {
      title: 'Two-symbol puzzles',
      gen: () => {
        const [s1, s2] = sample(SYMS, 2);
        const n1 = sym[s1];
        const n2 = sym[s2];
        return any(
          () => {
            const a = rand(2, 9);
            const b = rand(1, 12);
            return {
              prompt: `What number is ${s2}?`,
              say: `${n1} plus ${n1} equals ${2 * a}. ${n1} plus ${n2} equals ${a + b}. What number is the ${n2}?`,
              visual: V.bigText(`${s1} + ${s1} = ${2 * a}<br>${s1} + ${s2} = ${a + b}`),
              input: { kind: 'number', answer: b },
              hint: `Find ${s1} first from the top line.`,
              explain: `${s1} = ${a} because ${a} + ${a} = ${2 * a}. Then ${a} + ${b} = ${a + b}, so ${s2} = <b>${b}</b>.`
            };
          },
          () => {
            const small = rand(1, 8);
            const big = small + rand(1, 6);
            const askBig = Math.random() < 0.5;
            return {
              prompt: `What number is ${askBig ? s1 : s2}?`,
              say: `${n1} plus ${n2} equals ${big + small}. ${n1} take away ${n2} equals ${big - small}. What number is the ${askBig ? n1 : n2}?`,
              visual: V.bigText(`${s1} + ${s2} = ${big + small}<br>${s1} ${MINUS} ${s2} = ${big - small}`),
              input: { kind: 'number', answer: askBig ? big : small },
              hint: 'Try pairs of numbers that add to the top total. Which pair has the right difference?',
              explain: `${big} + ${small} = ${big + small} and ${big} − ${small} = ${big - small}. So ${s1} = ${big}, ${s2} = ${small}. The answer is <b>${askBig ? big : small}</b>.`
            };
          },
          () => {
            const a = rand(2, 7);
            const b = rand(1, 10);
            return {
              prompt: 'Find both numbers.',
              say: `${n1} plus ${n1} plus ${n1} equals ${3 * a}. ${n1} plus ${n2} equals ${a + b}. What are the ${n1} and the ${n2}?`,
              visual: V.bigText(`${s1} + ${s1} + ${s1} = ${3 * a}<br>${s1} + ${s2} = ${a + b}`),
              input: { kind: 'blanks', parts: [`${s1} =`, null, `${s2} =`, null], answers: [a, b] },
              hint: `Three ${s1} make ${3 * a}. Find one ${s1} first.`,
              explain: `${a} + ${a} + ${a} = ${3 * a}, so ${s1} = <b>${a}</b>. ${a} + ${b} = ${a + b}, so ${s2} = <b>${b}</b>.`
            };
          },
          () => {
            const a = rand(2, 6);
            return {
              prompt: `What number is ${s1}?`,
              say: `${n1} plus ${n1} equals ${n2}. ${n2} plus ${n1} equals ${3 * a}. What number is the ${n1}?`,
              visual: V.bigText(`${s1} + ${s1} = ${s2}<br>${s2} + ${s1} = ${3 * a}`),
              input: { kind: 'choice', options: numberOptions(a, { min: 1, max: 20, offsets: [-1, 1, 2, a] }), answer: a, columns: 4 },
              hint: `${s2} is the same as two ${s1}. So the bottom line has three ${s1}.`,
              explain: `${s2} + ${s1} = ${s1} + ${s1} + ${s1} = ${3 * a}. ${a} + ${a} + ${a} = ${3 * a}, so ${s1} = <b>${a}</b>.`
            };
          }
        );
      }
    }
  ]
};
