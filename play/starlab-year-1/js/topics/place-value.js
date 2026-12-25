import { rand, pick, shuffle, sample, numberOptions, textOptions, chance } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const mix = (...gens) => () => pick(gens)();
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
const T = (n) => Math.floor(n / 10);
const O = (n) => n % 10;
const blocksOf = (n) => V.blocks(T(n), O(n));
const tensWord = (t) => `${t} ten${t === 1 ? '' : 's'}`;
const onesWord = (o) => `${o} one${o === 1 ? '' : 's'}`;

const SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) {
  if (n < 20) return SMALL[n];
  if (n < 100) return TENS[T(n)] + (O(n) ? `-${SMALL[O(n)]}` : '');
  if (n === 100) return 'one hundred';
  return `one hundred and ${words(n - 100)}`;
}

/** 2-digit number with two different non-zero digits. */
function distinctDigits() {
  const t = rand(1, 9);
  let o;
  do o = rand(1, 9); while (o === t);
  return { t, o, n: 10 * t + o };
}

/** Numbers that are easy to mix up (37, 73, 107 …), all ≤ 120 and unique. */
function trickySet(k) {
  const { t: x, o: y } = distinctDigits();
  const cands = [10 * x + y, 10 * y + x, 10 * x + rand(0, 9), 100 + y, 110 + x, rand(10, 120), 10 * y];
  const uniq = [...new Set(cands.filter((v) => v <= 120))];
  return shuffle(uniq).slice(0, k);
}

/** All 2-digit numbers made from two different cards (tens card cannot be 0). */
function twoDigitNumbers(cards) {
  const out = new Set();
  cards.forEach((a, i) => cards.forEach((b, j) => { if (i !== j && a !== 0) out.add(10 * a + b); }));
  return [...out].sort((p, q) => p - q);
}

const SIGNS = [{ label: '&lt;', value: 'lt' }, { label: '=', value: 'eq' }, { label: '&gt;', value: 'gt' }];
const SIGN_HTML = { lt: '&lt;', eq: '=', gt: '&gt;' };
const SIGN_WORD = { lt: 'is less than', eq: 'is equal to', gt: 'is greater than' };

/* ---------- chapter ---------- */

export default {
  id: 'place-value',
  title: 'Place Value',
  strand: 'number',
  icon: '🧱',
  blurb: 'Tens and ones, comparing, ordering and number riddles to 120.',
  learn: [
    {
      title: 'Tens and ones',
      text: 'A rod is 1 ten. A cube is 1 one. 3 tens and 4 ones make 34.',
      visual: V.blocks(3, 4)
    },
    {
      title: 'Where a digit lives',
      text: 'The place of a digit tells its value. In 52 the 5 is in the tens place, so it means 50.',
      visual: V.bigText('<span class="hl">5</span>2 = 50 + 2')
    },
    {
      title: 'Swap 10 ones for 1 ten',
      text: '10 ones make 1 ten. So 2 tens and 13 ones is the same as 3 tens and 3 ones: 33.',
      visual: V.blocks(2, 13)
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Tens and ones blocks',
      gen: mix(
        () => {
          const n = rand(11, 99);
          return {
            prompt: 'What number do the blocks show?',
            visual: blocksOf(n),
            input: { kind: 'number', answer: n },
            hint: 'Count the rods by 10s, then count on the small cubes by 1s.',
            explain: `${tensWord(T(n))} is ${T(n) * 10}. ${T(n) * 10} and ${onesWord(O(n))} make <b>${n}</b>.`
          };
        },
        () => {
          const n = rand(11, 99);
          return {
            prompt: 'How many tens and how many ones?',
            visual: blocksOf(n),
            input: { kind: 'blanks', parts: [null, 'tens', null, 'ones'], answers: [T(n), O(n)] },
            hint: 'Each long rod is one ten. Each small cube is one one.',
            explain: `There are <b>${T(n)}</b> rods (tens) and <b>${O(n)}</b> cubes (ones). That is ${n}.`
          };
        },
        () => {
          const { t, o, n } = distinctDigits();
          return {
            prompt: 'Which number matches the blocks?',
            visual: V.blocks(t, o),
            input: { kind: 'choice', options: numberOptions(n, { min: 1, max: 120, extra: [10 * o + t, n + 10, n - 10, n + 1] }), answer: n },
            hint: 'The tens digit tells how many rods. The ones digit tells how many cubes.',
            explain: `${tensWord(t)} and ${onesWord(o)} is <b>${n}</b>, not ${10 * o + t}.`
          };
        }
      )
    },
    /* 2 */
    {
      title: 'Build numbers',
      gen: mix(
        () => {
          const n = rand(11, 99);
          return {
            prompt: `Build <b>${n}</b> with tens and ones.`,
            visual: V.bigText(String(n)),
            input: { kind: 'tens-ones', answer: n },
            hint: 'The first digit tells you how many rods. The second digit tells you how many cubes.',
            explain: `${n} is ${tensWord(T(n))} and ${onesWord(O(n))}. Build <b>${n}</b>.`
          };
        },
        () => {
          const n = rand(13, 99);
          return {
            prompt: 'Read the word. Build the number.',
            visual: V.bigText(words(n)),
            input: { kind: 'tens-ones', answer: n },
            hint: 'The first part of the word tells you the tens, like "forty" means 4 tens.',
            explain: `"${words(n)}" is ${tensWord(T(n))} and ${onesWord(O(n))}: <b>${n}</b>.`
          };
        },
        () => {
          const t = rand(1, 9);
          const o = rand(0, 9);
          return {
            prompt: 'Build this number.',
            visual: V.bigText(`${tensWord(t)} and ${onesWord(o)}`),
            input: { kind: 'tens-ones', answer: 10 * t + o },
            hint: 'Put out the rods first, then the cubes.',
            explain: `${tensWord(t)} = ${10 * t}. ${10 * t} + ${o} = <b>${10 * t + o}</b>.`
          };
        },
        () => {
          const n = rand(20, 120);
          return {
            prompt: 'Write this number in digits.',
            visual: V.bigText(words(n)),
            input: { kind: 'number', answer: n },
            hint: 'Find the tens first. Then the ones.',
            explain: `"${words(n)}" is written <b>${n}</b>.`
          };
        }
      )
    },
    /* 3 */
    {
      title: 'What is a digit worth?',
      gen: mix(
        () => {
          const { t, o, n } = distinctDigits();
          const tens = chance();
          const d = tens ? t : o;
          const ans = tens ? 10 * t : o;
          const shown = tens ? `<span class="hl">${t}</span>${o}` : `${t}<span class="hl">${o}</span>`;
          const opts = tens ? [10 * t, t, n, 10 * o] : [o, 10 * o, n, t];
          return {
            prompt: `What is the <span class="hl">${d}</span> worth?`,
            say: `In the number ${n}, what is the ${d} worth?`,
            visual: V.bigText(shown),
            input: { kind: 'choice', options: shuffle(opts).map((v) => ({ label: String(v), value: v })), answer: ans },
            hint: 'Is the digit in the tens place or the ones place?',
            explain: tens ? `The ${d} is in the tens place. ${tensWord(d)} = <b>${ans}</b>.` : `The ${d} is in the ones place, so it is worth <b>${ans}</b>.`
          };
        },
        () => {
          const n = rand(10, 120);
          const places = n >= 100 ? ['hundreds', 'tens', 'ones'] : ['tens', 'ones'];
          const place = pick(places);
          const digit = place === 'hundreds' ? Math.floor(n / 100) : place === 'tens' ? T(n) % 10 : O(n);
          return {
            prompt: `Which digit is in the <b>${place}</b> place?`,
            visual: V.bigText(String(n)),
            input: { kind: 'number', answer: digit },
            hint: n >= 100 ? 'From the right: ones, then tens, then hundreds.' : 'The ones place is on the right. The tens place is on the left.',
            explain: `In ${n}, the ${place} digit is <b>${digit}</b>.`
          };
        },
        () => {
          const { t, o, n } = distinctDigits();
          return {
            prompt: `What is the <span class="hl">${t}</span> in ${n} worth?`,
            visual: V.blocks(t, o),
            input: { kind: 'number', answer: 10 * t },
            hint: 'Look at the rods. How much do they show together?',
            explain: `The ${t} is in the tens place: ${tensWord(t)} = <b>${10 * t}</b>.`
          };
        }
      )
    },
    /* 4 */
    {
      title: 'Split into tens and ones',
      gen: mix(
        () => {
          const n = 10 * rand(1, 9) + rand(1, 9);
          return {
            prompt: 'Split the number into tens and ones.',
            visual: blocksOf(n),
            input: { kind: 'blanks', parts: [String(n), '=', null, '+', null], answers: [T(n) * 10, O(n)] },
            hint: 'How much are the tens worth? How many ones are left?',
            explain: `${n} = ${tensWord(T(n))} and ${onesWord(O(n))}, so ${n} = <b>${T(n) * 10}</b> + <b>${O(n)}</b>.`
          };
        },
        () => {
          const t = rand(1, 9);
          const o = rand(1, 9);
          return {
            prompt: 'What number is this? Watch the order!',
            say: `What number is ${o} plus ${10 * t}?`,
            visual: V.bigText(`${o} + ${10 * t}`),
            input: { kind: 'blanks', parts: [null, '=', String(o), '+', String(10 * t)], answers: [10 * t + o] },
            hint: 'Which part is the tens? Which part is the ones?',
            explain: `${10 * t} is ${tensWord(t)} and ${o} is ${onesWord(o)}. Together: <b>${10 * t + o}</b>.`
          };
        },
        () => {
          const t = rand(1, 9);
          const o = rand(0, 9);
          return {
            prompt: `Build <b>${10 * t} + ${o}</b>.`,
            say: `Build ${10 * t} plus ${o}.`,
            visual: V.bigText(`${10 * t} + ${o}`),
            input: { kind: 'tens-ones', answer: 10 * t + o },
            hint: `How many tens are in ${10 * t}?`,
            explain: `${10 * t} is ${tensWord(t)}. Add ${onesWord(o)}: <b>${10 * t + o}</b>.`
          };
        },
        () => {
          const n = rand(111, 119);
          return {
            prompt: 'Split the number into hundreds, tens and ones.',
            visual: blocksOf(n),
            input: { kind: 'blanks', parts: [String(n), '=', '100', '+', null, '+', null], answers: [10, O(n)] },
            hint: '10 tens make 100. How many tens are left over?',
            explain: `${n} is 1 hundred, 1 ten and ${onesWord(O(n))}: ${n} = 100 + <b>10</b> + <b>${O(n)}</b>.`
          };
        }
      )
    },
    /* 5 */
    {
      title: 'Compare with <, >, =',
      gen: mix(
        () => {
          const type = pick(['sameTens', 'swap', 'random', 'equal', 'big']);
          let a;
          let b;
          let L;
          let R;
          if (type === 'sameTens') {
            const t = rand(1, 9);
            const [o1, o2] = sample(range(0, 9), 2);
            a = 10 * t + o1;
            b = 10 * t + o2;
          } else if (type === 'swap') {
            const d = distinctDigits();
            a = d.n;
            b = 10 * d.o + d.t;
          } else if (type === 'big') {
            [a, b] = sample(range(95, 120), 2);
          } else if (type === 'random') {
            [a, b] = sample(range(10, 120), 2);
          } else {
            a = 10 * rand(2, 9) + rand(1, 9);
            b = a;
          }
          L = String(a);
          R = String(b);
          if (type === 'equal') {
            const expr = chance() ? `${T(a)} tens ${O(a)} ones` : `${T(a) * 10} + ${O(a)}`;
            if (chance()) L = expr;
            else R = expr;
          }
          const sign = a < b ? 'lt' : a > b ? 'gt' : 'eq';
          const spoken = (s) => s.replace('+', 'plus');
          return {
            prompt: 'Which sign makes this true?',
            say: `Which sign goes between ${spoken(L)} and ${spoken(R)}? Less than, equals, or greater than?`,
            visual: V.bigText(`${L} &nbsp;?&nbsp; ${R}`),
            input: { kind: 'choice', options: SIGNS, answer: sign, columns: 3 },
            hint: 'Compare the tens first. If the tens are the same, compare the ones. The open side faces the bigger number.',
            explain: `${a} ${SIGN_WORD[sign]} ${b}, so ${L} <b>${SIGN_HTML[sign]}</b> ${R}.`
          };
        },
        () => {
          const { t, o } = distinctDigits();
          const a = 10 * t + o;
          const b = 10 * o + t;
          const bigger = chance();
          const ans = bigger ? Math.max(a, b) : Math.min(a, b);
          return {
            prompt: `Which blocks show the <b>${bigger ? 'bigger' : 'smaller'}</b> number?`,
            visual: V.caption('Count the rods first!'),
            input: { kind: 'choice', options: shuffle([{ label: V.blocks(t, o), value: a }, { label: V.blocks(o, t), value: b }]), answer: ans },
            hint: 'More rods means more tens. Which picture has more tens?',
            explain: `One shows ${a}, the other shows ${b}. The ${bigger ? 'bigger' : 'smaller'} number is <b>${ans}</b>.`
          };
        },
        () => {
          const greater = chance();
          const n = rand(30, 95);
          const ans = greater ? rand(n + 1, Math.min(n + 15, 120)) : rand(n - 15, n - 1);
          const pool = greater ? range(n - 12, n) : range(n, n + 12);
          const opts = shuffle([ans, ...sample(pool, 3)]).map((v) => ({ label: String(v), value: v }));
          return {
            prompt: `Which number is <b>${greater ? 'greater' : 'less'} than</b> ${n}?`,
            say: `Which number is ${greater ? 'greater' : 'less'} than ${n}?`,
            visual: V.bigText(greater ? `? &gt; ${n}` : `? &lt; ${n}`),
            input: { kind: 'choice', options: opts, answer: ans },
            hint: `Compare each number with ${n}. Remember: ${n} is not ${greater ? 'greater' : 'less'} than itself.`,
            explain: `<b>${ans}</b> is ${greater ? 'greater' : 'less'} than ${n}. The others are not.`
          };
        }
      )
    },
    /* 6 */
    {
      title: 'Order numbers',
      gen: mix(
        () => {
          const vals = trickySet(rand(4, 5));
          const asc = chance();
          const sorted = [...vals].sort((a, b) => (asc ? a - b : b - a));
          return {
            prompt: `Put these in order, <b>${asc ? 'smallest' : 'largest'}</b> first.`,
            visual: V.caption(asc ? '⬆️ smallest ➡️ largest' : '⬇️ largest ➡️ smallest'),
            input: { kind: 'order', items: vals.map((v) => ({ label: String(v), value: v })), direction: asc ? 'asc' : 'desc' },
            hint: 'Three-digit numbers are biggest. Then compare the tens digits, then the ones.',
            explain: `In order: <b>${sorted.join(', ')}</b>.`
          };
        },
        () => {
          const vals = trickySet(4);
          const small = chance();
          const ans = small ? Math.min(...vals) : Math.max(...vals);
          return {
            prompt: `Which number is the <b>${small ? 'smallest' : 'largest'}</b>?`,
            visual: V.bigText('🔍'),
            input: { kind: 'choice', options: vals.map((v) => ({ label: String(v), value: v })), answer: ans },
            hint: 'Look at how many digits each number has. Then look at the tens.',
            explain: `In order: ${[...vals].sort((a, b) => a - b).join(', ')}. The ${small ? 'smallest' : 'largest'} is <b>${ans}</b>.`
          };
        },
        () => {
          const a = rand(20, 100);
          const b = a + rand(4, 9);
          const ans = rand(a + 1, b - 1);
          const opts = numberOptions(ans, { extra: [a - rand(1, 5), b + rand(1, 5), ans + 10, ans - 10, b + 10], offsets: [] });
          return {
            prompt: `Which number is between <b>${a}</b> and <b>${b}</b>?`,
            visual: V.numberLine({ min: a - 2, max: b + 2, labelEvery: 1000, marks: [{ at: a, label: String(a) }, { at: b, label: String(b) }] }),
            input: { kind: 'choice', options: opts.filter((o) => o.value === ans || o.value <= a || o.value >= b).slice(0, 4), answer: ans },
            hint: `A number between them is bigger than ${a} and smaller than ${b}.`,
            explain: `${a} &lt; <b>${ans}</b> &lt; ${b}.`
          };
        }
      )
    },
    /* 7 */
    {
      title: 'Swap ones for tens',
      gen: mix(
        () => {
          const t = rand(1, 8);
          const o = rand(10, 19);
          const n = 10 * t + o;
          return {
            prompt: `What number is <b>${t} tens and ${o} ones</b>?`,
            visual: V.blocks(t, o),
            input: { kind: 'number', answer: n },
            hint: 'Can you make another ten from the cubes?',
            explain: `${o} ones = 1 ten and ${onesWord(o - 10)}. So ${tensWord(t + 1)} and ${onesWord(o - 10)} = <b>${n}</b>.`
          };
        },
        () => {
          const t = rand(2, 9);
          const o = rand(0, 9);
          const n = 10 * t + o;
          const k = t >= 3 && chance() ? 2 : 1;
          return {
            prompt: 'Fill in the missing ones.',
            visual: V.blocks(t, o),
            input: { kind: 'blanks', parts: [String(n), '=', `${tensWord(t - k)} +`, null, 'ones'], answers: [o + 10 * k] },
            hint: `If you break ${k === 1 ? 'one ten' : 'two tens'} into ones, how many ones do you have?`,
            explain: `${n} = ${tensWord(t)} and ${onesWord(o)}. Break ${k} ten${k > 1 ? 's' : ''} into ${10 * k} ones: ${o} + ${10 * k} = <b>${o + 10 * k}</b> ones.`
          };
        },
        () => {
          const t = rand(3, 9);
          const o = rand(0, 9);
          const n = 10 * t + o;
          const right = [[t, o], [t - 1, o + 10], [t - 2, o + 20]];
          const [wt, wo] = pick([[t - 1, o], [t, o + 10], [t + 1, o + 10]]);
          const lab = ([a, b]) => `${a} tens ${b} ones`;
          const opts = shuffle([...right, [wt, wo]]).map((p) => ({ label: lab(p), value: lab(p) }));
          return {
            prompt: `Which is <b>not</b> the same as ${n}?`,
            visual: V.bigText(String(n)),
            input: { kind: 'choice', options: opts, answer: lab([wt, wo]), columns: 2 },
            hint: 'Work out the value of each one. Tens are worth 10 each.',
            explain: `${right.map((p) => `${lab(p)} = ${n}`).join('. ')}. But ${lab([wt, wo])} = ${10 * wt + wo}, so the answer is <b>${lab([wt, wo])}</b>.`
          };
        },
        () => {
          const t = rand(1, 7);
          const o = rand(11, 19);
          const n = 10 * t + o;
          return {
            prompt: `Make the same number as <b>${t} tens and ${o} ones</b>.`,
            visual: V.blocks(t, o),
            input: { kind: 'tens-ones', answer: n },
            hint: '10 of the cubes can be swapped for 1 rod.',
            explain: `${o} ones = 1 ten and ${onesWord(o - 10)}. ${tensWord(t + 1)} and ${onesWord(o - 10)} = <b>${n}</b>.`
          };
        }
      )
    },
    /* 8 */
    {
      title: '10 more, 10 less',
      gen: mix(
        () => {
          const amt = pick([10, 20]);
          const more = chance();
          let n;
          do n = rand(5, 120); while (more ? n + amt > 120 : n - amt < 1);
          const r = more ? n + amt : n - amt;
          return {
            prompt: `What is <b>${amt} ${more ? 'more' : 'less'}</b> than ${n}?`,
            visual: blocksOf(n),
            input: { kind: 'number', answer: r },
            hint: `${amt} is ${tensWord(amt / 10)}. Which digit changes? Which stays the same?`,
            explain: `${more ? 'Add' : 'Take away'} ${tensWord(amt / 10)}: ${n} ${more ? '+' : '−'} ${amt} = <b>${r}</b>. The ones digit stays ${O(n)}.`
          };
        },
        () => {
          const n = rand(11, 110);
          return {
            prompt: 'Write 10 less and 10 more.',
            visual: V.bigText(`−10 ⬅️ ${n} ➡️ +10`),
            input: { kind: 'blanks', parts: [null, String(n), null], answers: [n - 10, n + 10] },
            hint: 'Only the tens change. The ones digit stays the same.',
            explain: `${n} − 10 = ${n - 10} and ${n} + 10 = ${n + 10}: <b>${n - 10}</b>, ${n}, <b>${n + 10}</b>.`
          };
        },
        () => {
          const more = chance();
          const n = more ? rand(1, 110) : rand(11, 120);
          const r = more ? n + 10 : n - 10;
          return {
            prompt: `Build the number that is <b>10 ${more ? 'more' : 'less'}</b> than ${n}.`,
            visual: blocksOf(n),
            input: { kind: 'tens-ones', answer: r },
            hint: `Copy ${n}, then ${more ? 'add' : 'take away'} one rod.`,
            explain: `${n} ${more ? '+' : '−'} 10 = <b>${r}</b>.`
          };
        }
      )
    },
    /* 9 */
    {
      title: 'Digit cards',
      gen: mix(
        () => {
          const TASKS = ['biggest', 'smallest', 'biggest odd', 'smallest even', 'closest to 50'];
          let cards;
          let task;
          let nums;
          let ans;
          let ok = false;
          while (!ok) {
            cards = sample(range(0, 9), rand(3, 4));
            task = pick(TASKS);
            nums = twoDigitNumbers(cards);
            let c = nums;
            if (task.includes('odd')) c = nums.filter((v) => v % 2 === 1);
            if (task.includes('even')) c = nums.filter((v) => v % 2 === 0);
            if (!c.length) continue;
            if (task.startsWith('biggest')) ans = Math.max(...c);
            else if (task.startsWith('smallest')) ans = Math.min(...c);
            else {
              const best = Math.min(...c.map((v) => Math.abs(v - 50)));
              const winners = c.filter((v) => Math.abs(v - 50) === best);
              if (winners.length !== 1) continue;
              ans = winners[0];
            }
            ok = true;
          }
          const why = {
            biggest: 'Put the biggest digit in the tens place, then the next biggest in the ones place.',
            smallest: 'Put the smallest digit that is not 0 in the tens place, then the smallest digit left in the ones place.',
            'biggest odd': 'The ones digit must be odd. Try to keep the tens digit as big as possible.',
            'smallest even': 'The ones digit must be even (0, 2, 4, 6, 8). Keep the tens digit small, but not 0.',
            'closest to 50': 'Try tens digits near 5, then pick the ones that get closest to 50.'
          }[task];
          return {
            prompt: `Use two cards to make the <b>${task}</b> 2-digit number.`,
            visual: V.pattern(cards.map(String)),
            input: chance(0.3) && ans >= 1 ? { kind: 'tens-ones', answer: ans } : { kind: 'number', answer: ans },
            hint: why,
            explain: `${why} The answer is <b>${ans}</b>.`
          };
        },
        () => {
          const cards = sample(range(0, 9), 3);
          const nums = twoDigitNumbers(cards);
          return {
            prompt: 'How many different 2-digit numbers can you make with two of these cards?',
            visual: V.pattern(cards.map(String)),
            input: { kind: 'choice', options: shuffle([2, 3, 4, 6]).map((v) => ({ label: String(v), value: v })), answer: nums.length },
            hint: 'Pick each card for the tens place in turn. Remember a number cannot start with 0.',
            explain: `You can make ${nums.join(', ')}. That is <b>${nums.length}</b> numbers.`
          };
        }
      )
    },
    /* 10 */
    {
      title: 'Place value riddles',
      gen: mix(
        () => {
          const t = rand(1, 9);
          const kinds = [];
          if (t <= 8) kinds.push('more');
          if (t >= 2) kinds.push('less');
          if (t <= 4) kinds.push('double');
          const k = pick(kinds);
          let o;
          let rel;
          if (k === 'double') {
            o = 2 * t;
            rel = 'double my tens digit';
          } else if (k === 'more') {
            const d = rand(1, 9 - t);
            o = t + d;
            rel = `${d} more than my tens digit`;
          } else {
            const d = rand(1, t);
            o = t - d;
            rel = `${d} less than my tens digit`;
          }
          const n = 10 * t + o;
          const build = chance(0.4);
          return {
            prompt: `My tens digit is ${t}. My ones digit is ${rel}. ${build ? 'Build me!' : 'Who am I?'}`,
            visual: V.bigText('🕵️'),
            input: build ? { kind: 'tens-ones', answer: n } : { kind: 'number', answer: n },
            hint: 'Find the ones digit first using the tens digit.',
            explain: `Tens digit ${t}. Ones digit is ${rel}: ${o}. I am <b>${n}</b>.`
          };
        },
        () => {
          let t;
          let o;
          do {
            t = rand(2, 9);
            o = rand(0, t - 1);
          } while (t + o > 15);
          const s = t + o;
          const d = t - o;
          return {
            prompt: `I am a 2-digit number. My digits add up to ${s}. My tens digit is ${d} more than my ones digit. Who am I?`,
            visual: V.bigText('🕵️'),
            input: { kind: 'number', answer: 10 * t + o },
            hint: `List pairs of digits that add to ${s}. Which pair has a difference of ${d}?`,
            explain: `${t} + ${o} = ${s} and ${t} − ${o} = ${d}. I am <b>${10 * t + o}</b>.`
          };
        },
        () => {
          const t = rand(2, 8);
          const o = rand(11, 19);
          const more = chance();
          const base = 10 * t + o;
          const n = more ? base + 10 : base - 10;
          const build = chance(0.4);
          return {
            prompt: `I am 10 ${more ? 'more' : 'less'} than ${t} tens and ${o} ones. ${build ? 'Build me!' : 'Who am I?'}`,
            visual: V.bigText('🕵️'),
            input: build ? { kind: 'tens-ones', answer: n } : { kind: 'number', answer: n },
            hint: `First work out ${t} tens and ${o} ones. Then find 10 ${more ? 'more' : 'less'}.`,
            explain: `${t} tens and ${o} ones = ${base}. ${base} ${more ? '+' : '−'} 10 = <b>${n}</b>.`
          };
        },
        () => {
          const { t, o, n } = distinctDigits();
          const rev = 10 * o + t;
          return {
            prompt: `If you swap my digits you get ${rev}. Who am I?`,
            visual: V.bigText('🕵️ 🔄'),
            input: { kind: 'number', answer: n },
            hint: `Write ${rev}, then swap the tens digit and the ones digit.`,
            explain: `${rev} swapped is <b>${n}</b>.`
          };
        }
      )
    }
  ]
};
