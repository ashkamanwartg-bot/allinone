import { rand, pick, shuffle, sample } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const COLOURS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
const DOT = { red: '🔴', blue: '🔵', yellow: '🟡', green: '🟢', purple: '🟣', orange: '🟠' };
const cName = (c) => `${DOT[c]} ${c}`;
const WORDS = ['impossible', 'unlikely', 'likely', 'certain'];
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const B = (s) => `<b>${s}</b>`;

/** Chance word for k chances out of total (callers avoid k = half of total). */
const word = (k, total) => (k === 0 ? 'impossible' : k === total ? 'certain' : 2 * k > total ? 'likely' : 'unlikely');
const wordOpts = (list = WORDS) => list.map((w) => ({ label: w, value: w }));
const colourOpts = (cols) => cols.map((c) => ({ label: cName(c), value: c }));
const jarObj = (cols, counts) => Object.fromEntries(cols.map((c, i) => [c, counts[i]]));
const labelled = (name, visual) => `<div>${V.caption(name)}${visual}</div>`;
const wordWhy = {
  impossible: 'there are none of them, so it can never happen',
  certain: 'every one is that colour, so it will happen every time',
  likely: 'more than half are that colour',
  unlikely: 'fewer than half are that colour'
};

/** Spinner sections list from colours and counts, shuffled around the circle. */
function spinList(cols, counts) {
  const list = [];
  cols.forEach((c, i) => {
    for (let k = 0; k < counts[i]; k += 1) list.push(c);
  });
  return shuffle(list);
}

const CERTAIN = [
  ['☀️', 'The sun will rise tomorrow.'],
  ['📅', 'Monday will come after Sunday.'],
  ['🎂', 'You will be older on your next birthday.'],
  ['🧊', 'Ice left in the hot sun will melt.'],
  ['🎲', 'A dice will land on a number less than 7.'],
  ['🪨', 'A dropped rock will fall down.'],
  ['🌙', 'Night will come after day.'],
  ['🗓️', 'December will come after November.']
];
const IMPOSSIBLE = [
  ['🐄', 'A cow will fly to the moon by itself.'],
  ['🐟', 'A goldfish will climb a tree.'],
  ['🎲', 'A dice will land on 9.'],
  ['📅', 'There will be 8 days in one week.'],
  ['🐘', 'An elephant will fit in your lunchbox.'],
  ['👶', 'You will get younger tomorrow.'],
  ['🐨', 'A koala will drive a bus.'],
  ['🦘', 'A kangaroo will turn into a car.']
];
const LIKELY = [
  ['🪥', 'You will brush your teeth today.'],
  ['🍽️', 'You will eat dinner tonight.'],
  ['🏫', 'A teacher will be at school on Monday.'],
  ['🔥', 'It will be hot in Darwin in summer.'],
  ['🐦', 'You will see a bird this week.'],
  ['💧', 'You will drink water today.']
];
const UNLIKELY = [
  ['💵', 'You will find 100 dollars on the footpath today.'],
  ['🐨', 'A koala will visit your classroom today.'],
  ['❄️', 'It will snow at Bondi Beach in summer.'],
  ['🦘', 'A kangaroo will hop into your kitchen today.'],
  ['📞', 'The Prime Minister will phone you today.'],
  ['🌠', 'You will see a shooting star tonight.']
];

/** Dice events with the number of faces (out of 6) that make them happen. */
const DICE_EVENTS = {
  0: ['roll a 7', 'roll a 0', 'roll a 10'],
  1: ['roll a 6', 'roll a 1', 'roll a 3'],
  2: ['roll a 5 or a 6', 'roll a 1 or a 2'],
  3: ['roll an even number', 'roll an odd number'],
  4: ['roll more than 2', 'roll less than 5'],
  5: ['roll more than 1', 'roll less than 6'],
  6: ['roll less than 7', 'roll a number from 1 to 6']
};

const allDice = () => V.row(...[1, 2, 3, 4, 5, 6].map((n) => V.dice(n, { size: 60 })));

/* ---------- chapter ---------- */

export default {
  id: 'chance',
  title: 'Chance',
  strand: 'statistics',
  icon: '🎲',
  blurb: 'Decide how likely things are, from impossible to certain.',
  learn: [
    {
      title: 'Chance words',
      text: 'Impossible means it can never happen. Certain means it will always happen. Likely and unlikely sit in between.',
      visual: V.bigText('impossible → unlikely → likely → certain')
    },
    {
      title: 'More means more likely',
      text: 'If a jar has more of one colour, you are more likely to pick that colour without looking.',
      visual: V.jar({ red: 8, blue: 2 })
    },
    {
      title: 'Equally likely',
      text: 'When there are the same number of each, they are equally likely. On this spinner, red and blue have the same chance.',
      visual: V.spinner(['red', 'blue', 'red', 'blue'])
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Certain or impossible?',
      gen: () => {
        const t = rand(1, 3);
        const opts = wordOpts(['certain', 'impossible']);
        if (t <= 2) {
          const cert = t === 1;
          const [e, text] = pick(cert ? CERTAIN : IMPOSSIBLE);
          return {
            prompt: `${B(text)} Certain or impossible?`,
            visual: V.bigText(e),
            input: { kind: 'choice', options: opts, answer: cert ? 'certain' : 'impossible', columns: 2 },
            hint: 'Could this ever happen? Would it happen every single time?',
            explain: cert ? 'This happens every time, so it is <b>certain</b>.' : 'This can never happen, so it is <b>impossible</b>.'
          };
        }
        const c = pick(COLOURS);
        const n = rand(4, 10);
        const same = Math.random() < 0.5;
        const ask = same ? c : pick(COLOURS.filter((x) => x !== c));
        return {
          prompt: `You pick a marble without looking. Picking ${B(cName(ask))} is…`,
          visual: V.jar({ [c]: n }),
          input: { kind: 'choice', options: opts, answer: same ? 'certain' : 'impossible', columns: 2 },
          hint: 'Look at every marble in the jar. What colours can you see?',
          explain: same ? `All ${n} marbles are ${c}, so picking ${ask} is <b>certain</b>.` : `There are no ${ask} marbles at all, so it is <b>impossible</b>.`
        };
      }
    },
    /* 2 */
    {
      title: 'Likely or unlikely?',
      gen: () => {
        const opts = wordOpts(['likely', 'unlikely']);
        if (Math.random() < 0.45) {
          const like = Math.random() < 0.5;
          const [e, text] = pick(like ? LIKELY : UNLIKELY);
          return {
            prompt: `${B(text)} Likely or unlikely?`,
            visual: V.bigText(e),
            input: { kind: 'choice', options: opts, answer: like ? 'likely' : 'unlikely', columns: 2 },
            hint: 'Does this happen most days, or hardly ever?',
            explain: like ? 'This happens most of the time, so it is <b>likely</b>.' : 'This could happen, but hardly ever does, so it is <b>unlikely</b>.'
          };
        }
        const [c1, c2] = sample(COLOURS, 2);
        const big = rand(6, 12);
        const small = rand(1, Math.floor(big / 3));
        const askBig = Math.random() < 0.5;
        const ask = askBig ? c1 : c2;
        return {
          prompt: `Picking ${B(cName(ask))} without looking is…`,
          visual: V.jar(Math.random() < 0.5 ? { [c1]: big, [c2]: small } : { [c2]: small, [c1]: big }),
          input: { kind: 'choice', options: opts, answer: askBig ? 'likely' : 'unlikely', columns: 2 },
          hint: `Are there lots of ${ask} marbles, or only a few?`,
          explain: `There are ${big} ${c1} and only ${small} ${c2}. So picking ${ask} is <b>${askBig ? 'likely' : 'unlikely'}</b>.`
        };
      }
    },
    /* 3 */
    {
      title: 'Most likely colour',
      gen: () => {
        const n = rand(3, 4);
        const cols = sample(COLOURS, n);
        const counts = sample([1, 2, 3, 4, 5, 6, 7, 8], n);
        const most = Math.random() < 0.6;
        const target = most ? Math.max(...counts) : Math.min(...counts);
        const ans = cols[counts.indexOf(target)];
        return {
          prompt: `Which colour are you ${most ? '<b>most</b>' : '<b>least</b>'} likely to pick?`,
          visual: V.jar(jarObj(cols, counts)),
          input: { kind: 'choice', options: colourOpts(shuffle(cols)), answer: ans, columns: 2 },
          hint: most ? 'Which colour has the most marbles?' : 'Which colour has the fewest marbles?',
          explain: `${cols.map((c, i) => `${counts[i]} ${c}`).join(', ')}. ${ans} has the ${most ? 'most' : 'fewest'}, so it is <b>${ans}</b>.`
        };
      }
    },
    /* 4 */
    {
      title: 'Impossible colours',
      gen: () => {
        const t = rand(1, 2);
        if (t === 1) {
          const n = rand(2, 3);
          const all = sample(COLOURS, n + 1);
          const cols = all.slice(0, n);
          const absent = all[n];
          const counts = cols.map(() => rand(2, 7));
          return {
            prompt: 'Which colour is <b>impossible</b> to pick?',
            visual: V.jar(jarObj(cols, counts)),
            input: { kind: 'choice', options: colourOpts(shuffle(all)), answer: absent, columns: 2 },
            hint: 'Which colour is not in the jar at all?',
            explain: `The jar only has ${cols.join(' and ')} marbles. There is no ${absent}, so <b>${absent}</b> is impossible.`
          };
        }
        const kind = pick(['impossible', 'certain', 'likely', 'unlikely', 'likely', 'unlikely']);
        let jar;
        let ask;
        let k;
        let total;
        if (kind === 'certain') {
          ask = pick(COLOURS);
          k = rand(3, 9);
          total = k;
          jar = { [ask]: k };
        } else if (kind === 'impossible') {
          const [a, b, c] = sample(COLOURS, 3);
          jar = { [a]: rand(2, 6), [b]: rand(2, 6) };
          ask = c;
          k = 0;
          total = sum(Object.values(jar));
        } else {
          const cols = sample(COLOURS, rand(2, 3));
          let counts;
          do {
            counts = cols.map(() => rand(1, 8));
            total = sum(counts);
            k = counts[0];
          } while (total > 20 || 2 * k === total || word(k, total) !== kind);
          ask = cols[0];
          jar = Object.fromEntries(shuffle(cols.map((c, i) => [c, counts[i]])));
        }
        return {
          prompt: `Picking ${B(cName(ask))} is…`,
          visual: V.jar(jar),
          input: { kind: 'choice', options: wordOpts(), answer: kind, columns: 2 },
          hint: `How many ${ask} marbles are there? How many marbles altogether?`,
          explain: `There ${k === 1 ? 'is' : 'are'} ${k} ${ask} out of ${total} marbles: ${wordWhy[kind]}. It is <b>${kind}</b>.`
        };
      }
    },
    /* 5 */
    {
      title: 'Spinners',
      gen: () => {
        const t = rand(1, 3);
        if (t === 1) {
          const n = pick([6, 8]);
          const cols = sample(COLOURS, 3);
          let counts;
          do {
            const a = rand(1, n - 2);
            const b = rand(1, n - a - 1);
            counts = [a, b, n - a - b];
          } while (counts.filter((c) => c === Math.max(...counts)).length > 1);
          const ans = cols[counts.indexOf(Math.max(...counts))];
          return {
            prompt: 'Which colour is the spinner <b>most</b> likely to land on?',
            visual: V.spinner(spinList(cols, counts)),
            input: { kind: 'choice', options: colourOpts(shuffle(cols)), answer: ans, columns: 3 },
            hint: 'All the parts are the same size. Count the parts of each colour.',
            explain: `${cols.map((c, i) => `${c}: ${counts[i]}`).join(', ')}. ${ans} has the most parts, so <b>${ans}</b>.`
          };
        }
        if (t === 2) {
          const n = pick([4, 6, 8]);
          let cols;
          let counts;
          let ask;
          let k;
          do {
            cols = sample(COLOURS, 2);
            const a = rand(0, n);
            counts = [a, n - a];
            const present = cols.filter((c, i) => counts[i] > 0);
            if (Math.random() < 0.2) {
              ask = pick(COLOURS.filter((c) => !cols.includes(c)));
              k = 0;
            } else {
              ask = pick(present);
              k = counts[cols.indexOf(ask)];
            }
          } while (2 * k === n);
          const kind = word(k, n);
          const keep = cols.filter((c, i) => counts[i] > 0);
          return {
            prompt: `Landing on ${B(cName(ask))} is…`,
            visual: V.spinner(spinList(keep, keep.map((c) => counts[cols.indexOf(c)]))),
            input: { kind: 'choice', options: wordOpts(), answer: kind, columns: 2 },
            hint: `Count the ${ask} parts. Is it all, more than half, fewer than half or none?`,
            explain: `${k} of the ${n} parts are ${ask}: ${wordWhy[kind].replace('that colour', ask)}. It is <b>${kind}</b>.`
          };
        }
        const n = pick([6, 8]);
        const want = pick(COLOURS);
        const other = pick(COLOURS.filter((c) => c !== want));
        const ks = sample([1, 2, 3, 4, 5].filter((k) => k < n), 3);
        const names = ['A', 'B', 'C'];
        const best = names[ks.indexOf(Math.max(...ks))];
        return {
          prompt: `Which spinner is most likely to land on ${B(cName(want))}?`,
          input: {
            kind: 'choice',
            options: ks.map((k, i) => ({ label: labelled(`Spinner ${names[i]}`, V.spinner(spinList([want, other], [k, n - k]))), value: names[i] })),
            answer: best,
            columns: 3
          },
          hint: `The spinners have the same number of parts. Which has the most ${want}?`,
          explain: `Spinner A has ${ks[0]}, B has ${ks[1]} and C has ${ks[2]} ${want} parts. The most is Spinner <b>${best}</b>.`
        };
      }
    },
    /* 6 */
    {
      title: 'Which jar is better?',
      gen: () => {
        const [want, other] = sample(COLOURS, 2);
        let A;
        let Bj;
        let why;
        const type = rand(1, 4);
        if (type === 1) {
          const T = rand(6, 12);
          const [r1, r2] = sample(Array.from({ length: T - 1 }, (_, i) => i + 1), 2);
          A = [r1, T - r1];
          Bj = [r2, T - r2];
          why = `Both jars have ${T} marbles, so the jar with more ${want} gives the better chance.`;
        } else if (type === 2) {
          const r = rand(2, 6);
          const [o1, o2] = sample([1, 2, 3, 4, 5, 6, 7, 8], 2);
          A = [r, o1];
          Bj = [r, o2];
          why = `Both jars have ${r} ${want}. The jar with fewer ${other} marbles in the way gives the better chance.`;
        } else if (type === 3) {
          let r;
          let o;
          do {
            r = rand(1, 4);
            o = rand(1, 4);
          } while (r === o);
          A = [r, o];
          Bj = [2 * r, 2 * o];
          if (Math.random() < 0.5) [A, Bj] = [Bj, A];
          why = `One jar is just the other jar doubled. For every ${Math.min(A[0], Bj[0])} ${want} there are ${Math.min(A[1], Bj[1])} ${other} in both jars.`;
        } else {
          const r1 = rand(3, 8);
          const o1 = rand(1, r1 - 1);
          const o2 = rand(2, 8);
          const r2 = rand(1, o2);
          A = [r1, o1];
          Bj = [r2, o2];
          if (Math.random() < 0.5) [A, Bj] = [Bj, A];
          const good = A[0] > A[1] ? 'A' : 'B';
          why = `In Jar ${good} more than half the marbles are ${want}. In the other jar, half or fewer are ${want}.`;
        }
        const pA = A[0] * (Bj[0] + Bj[1]);
        const pB = Bj[0] * (A[0] + A[1]);
        const ans = pA > pB ? 'Jar A' : pB > pA ? 'Jar B' : 'Same chance';
        return {
          prompt: `You want ${B(cName(want))}. Which jar gives a better chance?`,
          visual: V.row(labelled('Jar A', V.jar({ [want]: A[0], [other]: A[1] })), labelled('Jar B', V.jar({ [want]: Bj[0], [other]: Bj[1] }))),
          input: { kind: 'choice', options: wordOpts(['Jar A', 'Jar B', 'Same chance']), answer: ans, columns: 3 },
          hint: `Compare the ${want} marbles with the ${other} marbles in each jar.`,
          explain: `Jar A: ${A[0]} ${want}, ${A[1]} ${other}. Jar B: ${Bj[0]} ${want}, ${Bj[1]} ${other}. ${why} <b>${ans}</b>.`
        };
      }
    },
    /* 7 */
    {
      title: 'Make it equally likely',
      gen: () => {
        const t = rand(1, 5);
        const [c1, c2, c3] = sample(COLOURS, 3);
        if (t <= 2) {
          const r = rand(5, 12);
          const b = rand(1, r - 1);
          const add = t === 1;
          return {
            prompt: add
              ? `How many ${B(cName(c2))} must be <b>added</b> so ${c1} and ${c2} are equally likely?`
              : `How many ${B(cName(c1))} must be <b>taken out</b> so ${c1} and ${c2} are equally likely?`,
            visual: V.jar({ [c1]: r, [c2]: b }),
            input: { kind: 'number', answer: r - b },
            hint: 'Equally likely means the same number of each colour.',
            explain: `There are ${r} ${c1} and ${b} ${c2}. ${r} − ${b} = ${r - b}, so ${add ? 'add' : 'take out'} <b>${r - b}</b>.`
          };
        }
        if (t === 3) {
          const k = rand(3, 10);
          return {
            prompt: 'Tap to colour marbles so coloured and white are <b>equally likely</b>.',
            visual: V.caption(`${2 * k} marbles in a bag`),
            input: { kind: 'shade', shape: 'set', parts: 2 * k, answer: k, emoji: '⚪' },
            hint: 'Equally likely means two groups of the same size.',
            explain: `${2 * k} split into two equal groups is ${k} and ${k}. Colour <b>${k}</b> marbles.`
          };
        }
        if (t === 4) {
          const p = pick([2, 4, 6, 8]);
          return {
            prompt: 'Shade the spinner so shaded and white are <b>equally likely</b>.',
            visual: V.caption(`The spinner has ${p} equal parts.`),
            input: { kind: 'shade', shape: 'circle', parts: p, answer: p / 2 },
            hint: 'How many parts would make half of the spinner?',
            explain: `Half of ${p} is ${p / 2}. Shade <b>${p / 2}</b> parts.`
          };
        }
        const r = rand(5, 9);
        const g = rand(1, r - 1);
        const b = rand(1, 6);
        return {
          prompt: `How many ${B(cName(c3))} must be added so ${c3} is as likely as ${c1}?`,
          visual: V.jar({ [c1]: r, [c2]: b, [c3]: g }),
          input: { kind: 'number', answer: r - g },
          hint: `Compare only ${c1} and ${c3}. The ${c2} marbles do not matter here.`,
          explain: `${c1}: ${r}. ${c3}: ${g}. ${r} − ${g} = <b>${r - g}</b> more ${c3}.`
        };
      }
    },
    /* 8 */
    {
      title: 'Dice possibilities',
      gen: () => {
        const t = rand(1, 6);
        if (t === 1) {
          const k = rand(1, 5);
          const list = [1, 2, 3, 4, 5, 6].filter((v) => v > k);
          return {
            prompt: `How many numbers on a dice are <b>more than ${k}</b>?`,
            visual: allDice(),
            input: { kind: 'number', answer: 6 - k },
            hint: `Point to each face. Is it bigger than ${k}?`,
            explain: `${list.join(', ')}. That is <b>${6 - k}</b> numbers.`
          };
        }
        if (t === 2) {
          const k = rand(2, 6);
          const list = [1, 2, 3, 4, 5, 6].filter((v) => v < k);
          return {
            prompt: `How many numbers on a dice are <b>less than ${k}</b>?`,
            visual: allDice(),
            input: { kind: 'number', answer: k - 1 },
            hint: `Point to each face. Is it smaller than ${k}?`,
            explain: `${list.join(', ')}. That is <b>${k - 1}</b> numbers.`
          };
        }
        if (t === 3) {
          const more = Math.random() < 0.5;
          const k = more ? pick([0, 1, 2, 4, 5, 6]) : pick([1, 2, 3, 5, 6, 7]);
          const cnt = more ? 6 - k : k - 1;
          const kind = word(cnt, 6);
          return {
            prompt: `Rolling a number ${more ? 'more' : 'less'} than ${B(k)} is…`,
            visual: allDice(),
            input: { kind: 'choice', options: wordOpts(), answer: kind, columns: 2 },
            hint: 'How many of the 6 faces work? All, more than half, fewer than half or none?',
            explain: `${cnt} of the 6 faces work, so it is <b>${kind}</b>.`
          };
        }
        if (t === 4) {
          const T = rand(2, 7);
          const pairs = Array.from({ length: T - 1 }, (_, i) => `${i + 1}+${T - 1 - i}`).join(', ');
          return {
            prompt: `A red dice and a blue dice. How many ways can they make a total of ${B(T)}?`,
            visual: V.row(V.dice(1, { size: 70 }), V.bigText('+'), V.dice(T - 1, { size: 70 }), V.bigText(`= ${T}`)),
            input: { kind: 'number', answer: T - 1 },
            hint: 'Start with red = 1. What must blue be? Then try red = 2…',
            explain: `Red + blue: ${pairs}. That is <b>${T - 1}</b> ways.`
          };
        }
        if (t === 5) {
          const bad = pick([1, 13, 14, 15]);
          const good = sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 3);
          return {
            prompt: 'Two dice are rolled and added. Which total is <b>impossible</b>?',
            visual: V.row(V.dice(rand(1, 6), { size: 70 }), V.dice(rand(1, 6), { size: 70 })),
            input: { kind: 'choice', options: shuffle([bad, ...good]).map((v) => ({ label: String(v), value: v })), answer: bad, columns: 4 },
            hint: 'What is the smallest total two dice can make? The biggest?',
            explain: `Two dice make totals from 1 + 1 = 2 up to 6 + 6 = 12. So <b>${bad}</b> is impossible.`
          };
        }
        const n = rand(2, 4);
        const big = Math.random() < 0.5;
        return {
          prompt: `What is the ${big ? '<b>biggest</b>' : '<b>smallest</b>'} total you can roll with ${n} dice?`,
          visual: V.row(...Array.from({ length: n }, () => V.dice(big ? 6 : 1, { size: 64 }))),
          input: { kind: 'number', answer: big ? 6 * n : n },
          hint: big ? 'What is the biggest number on one dice?' : 'What is the smallest number on one dice?',
          explain: big ? `Each dice shows 6: ${Array(n).fill(6).join(' + ')} = <b>${6 * n}</b>.` : `Each dice shows 1: ${Array(n).fill(1).join(' + ')} = <b>${n}</b>.`
        };
      }
    },
    /* 9 */
    {
      title: 'Order by chance',
      gen: () => {
        const t = rand(1, 4);
        if (t === 1) {
          const n = rand(3, 4);
          const cols = sample(COLOURS, n);
          const counts = sample([1, 2, 3, 4, 5, 6, 7], n);
          const sorted = cols.map((c, i) => [c, counts[i]]).sort((a, b) => a[1] - b[1]);
          return {
            prompt: 'Tap from <b>least</b> likely to <b>most</b> likely.',
            visual: V.jar(jarObj(cols, counts)),
            input: { kind: 'order', items: cols.map((c, i) => ({ label: cName(c), value: counts[i] })), direction: 'asc' },
            hint: 'The fewer marbles of a colour, the less likely it is.',
            explain: `Count each colour: <b>${sorted.map(([c, k]) => `${c} (${k})`).join(', ')}</b>.`
          };
        }
        if (t === 2) {
          const words = sample(WORDS, rand(3, 4));
          const asc = Math.random() < 0.5;
          const ordered = WORDS.filter((w) => words.includes(w));
          return {
            prompt: asc ? 'Tap from <b>least</b> likely to <b>most</b> likely.' : 'Tap from <b>most</b> likely to <b>least</b> likely.',
            visual: V.bigText('🎯'),
            input: { kind: 'order', items: words.map((w) => ({ label: w, value: WORDS.indexOf(w) })), direction: asc ? 'asc' : 'desc' },
            hint: 'Which word means it can never happen? Which means it always happens?',
            explain: `From least to most likely: impossible, unlikely, likely, certain. So: <b>${(asc ? ordered : [...ordered].reverse()).join(', ')}</b>.`
          };
        }
        if (t === 3) {
          const ks = sample([0, 1, 2, 3, 4, 5, 6], 4);
          const items = ks.map((k) => ({ label: `🎲 ${pick(DICE_EVENTS[k])}`, value: k }));
          const sorted = [...items].sort((a, b) => a.value - b.value);
          return {
            prompt: 'One dice roll. Tap from <b>least</b> likely to <b>most</b> likely.',
            visual: allDice(),
            input: { kind: 'order', items, direction: 'asc' },
            hint: 'For each one, count how many of the 6 faces make it happen.',
            explain: `Faces that work: ${sorted.map((it) => `${it.label.replace('🎲 ', '')} (${it.value})`).join(', ')}. Order: <b>${sorted.map((it) => it.label.replace('🎲 ', '')).join(', ')}</b>.`
          };
        }
        const cols = sample(COLOURS, 3);
        const counts = pick([[4, 3, 1], [5, 2, 1], [3, 4, 1], [5, 1, 2], [4, 1, 3], [2, 5, 1]]);
        const sorted = cols.map((c, i) => [c, counts[i]]).sort((a, b) => b[1] - a[1]);
        return {
          prompt: 'Tap from <b>most</b> likely to <b>least</b> likely.',
          visual: V.spinner(spinList(cols, counts)),
          input: { kind: 'order', items: cols.map((c, i) => ({ label: cName(c), value: counts[i] })), direction: 'desc' },
          hint: 'Count the parts of each colour on the spinner.',
          explain: `Parts: <b>${sorted.map(([c, k]) => `${c} (${k})`).join(', ')}</b>.`
        };
      }
    },
    /* 10 */
    {
      title: 'Chance challenges',
      gen: () => {
        const t = rand(1, 4);
        const [c1, c2, c3] = sample(COLOURS, 3);
        if (t === 1) {
          const r = rand(6, 10);
          const b = rand(3, r - 1);
          const k = rand(r - b, r - 1);
          const left = r - k;
          const ans = left > b ? c1 : left < b ? c2 : 'same';
          return {
            prompt: `${k} ${c1} marbles are taken out. Now which is more likely?`,
            visual: V.jar({ [c1]: r, [c2]: b }),
            input: {
              kind: 'choice',
              options: [
                { label: cName(c1), value: c1 },
                { label: cName(c2), value: c2 },
                { label: 'equally likely', value: 'same' }
              ],
              answer: ans,
              columns: 3
            },
            hint: `How many ${c1} are left after ${k} are taken out?`,
            explain: `${r} − ${k} = ${left} ${c1} left, and there are ${b} ${c2}. So <b>${ans === 'same' ? 'equally likely' : ans}</b>.`
          };
        }
        if (t === 2) {
          const r = rand(2, 9);
          const b = rand(2, 9);
          const ans = Math.max(r, b) + 1;
          return {
            prompt: `What is the smallest number of ${B(cName(c3))} to add so ${c3} is the <b>most</b> likely?`,
            visual: V.jar({ [c1]: r, [c2]: b }),
            input: { kind: 'number', answer: ans },
            hint: `${c3} needs more than every other colour. Which colour has the most now?`,
            explain: `The biggest group has ${Math.max(r, b)}. ${c3} needs 1 more than that: ${Math.max(r, b)} + 1 = <b>${ans}</b>.`
          };
        }
        if (t === 3) {
          const r = rand(2, 6);
          const b = rand(1, 6);
          const g = rand(1, 6);
          return {
            prompt: `How many marbles must be taken out so picking ${B(cName(c1))} is <b>certain</b>?`,
            visual: V.jar({ [c1]: r, [c2]: b, [c3]: g }),
            input: { kind: 'number', answer: b + g },
            hint: `Certain means every marble left is ${c1}. Which marbles must go?`,
            explain: `Take out all the ${c2} (${b}) and all the ${c3} (${g}): ${b} + ${g} = <b>${b + g}</b>.`
          };
        }
        const k = rand(2, 6);
        if (Math.random() < 0.5) {
          return {
            prompt: `A bag has ${B(3 * k)} marbles, only ${c1} and ${c2}. ${c1} is <b>twice</b> as likely as ${c2}. How many ${c1}?`,
            visual: V.objects(3 * k, '⚪'),
            input: { kind: 'number', answer: 2 * k },
            hint: `For every 1 ${c2} there are 2 ${c1}. Make groups of 3.`,
            explain: `Groups of 3 (2 ${c1} + 1 ${c2}): ${3 * k} ÷ 3 = ${k} groups. ${k} × 2 = <b>${2 * k}</b> ${c1}.`
          };
        }
        return {
          prompt: `${c1} is <b>twice</b> as likely as ${c2}. There are ${k} ${c2}. How many marbles altogether?`,
          visual: V.jar({ [c2]: k }),
          input: { kind: 'number', answer: 3 * k },
          hint: `Twice as likely means twice as many. How many ${c1} is that?`,
          explain: `${c1}: ${k} + ${k} = ${2 * k}. Altogether ${2 * k} + ${k} = <b>${3 * k}</b>.`
        };
      }
    }
  ]
};
