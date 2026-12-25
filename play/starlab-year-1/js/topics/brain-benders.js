import { rand, pick, shuffle, sample, numberOptions, chance, NAMES } from '../util.js';
import * as V from '../visuals.js';

const mix = (...gens) => () => pick(gens)();

export default {
  id: 'brain-benders',
  title: 'Brain Benders',
  strand: 'problem',
  icon: '🧠',
  blurb: 'Crack riddles, mystery symbols, balance puzzles and heads-and-legs challenges.',
  learn: [
    {
      title: 'Eliminate with clues',
      text: 'Test one clue at a time. Cross off numbers that break a clue until only one number survives!',
      visual: V.pattern(['22', '24', '26', '28'])
    },
    {
      title: 'Swap equal things',
      text: 'If ⭐ + ⭐ = 10, each ⭐ must be 5. Swap 5 into the next clue to unlock the second symbol!',
      visual: V.bigText('⭐ + ⭐ = 10  ➜  ⭐ = 5')
    },
    {
      title: 'Work backwards',
      text: 'When you know the ending number, reverse every step from last to first (+ becomes −, double becomes half).',
      visual: V.numberLine({ min: 0, max: 20, labelEvery: 5, jumps: [{ from: 15, to: 11, label: '−4' }, { from: 11, to: 5, label: '−6' }] })
    }
  ],
  levels: [
    /* 1 — Two-clue number riddles */
    {
      title: 'Two-Clue Number Riddles',
      gen: mix(
        () => {
          const tens = rand(2, 7);
          const ones = tens + rand(1, 9 - tens);
          const ans = tens * 10 + ones;
          const low = tens * 10;
          const high = (tens + 1) * 10;
          return {
            prompt: `I am between <b>${low}</b> and <b>${high}</b>. My ones digit is <b>${ones - tens} more</b> than my tens digit. What number am I?`,
            visual: V.numberLine({ min: low, max: high, step: 1, labelEvery: 2 }),
            input: { kind: 'number', answer: ans },
            hint: `Numbers between ${low} and ${high} have tens digit ${tens}. Add ${ones - tens} to find the ones digit!`,
            explain: `Tens digit = ${tens} and ones digit = ${tens} + ${ones - tens} = ${ones}, giving <b>${ans}</b>.`
          };
        },
        () => {
          // Unique even/odd multiple of 5 or digit-sum riddle
          const sum = rand(6, 11);
          const t = rand(2, Math.min(8, sum - 1));
          const o = sum - t;
          const ans = t * 10 + o;
          return {
            prompt: `I am a 2-digit number between <b>${t * 10}</b> and <b>${t * 10 + 9}</b>. My two digits add up to <b>${sum}</b>. Who am I?`,
            visual: V.bigText(`${t}  [ ? ]   →   ${t} + ? = ${sum}`),
            input: { kind: 'choice', options: numberOptions(ans, { min: 10, max: 99, offsets: [-2, -1, 1, 2, 9, -9] }), answer: ans },
            hint: `The tens digit is ${t}. What digit adds to ${t} to make ${sum}?`,
            explain: `Tens digit is ${t} and ${t} + ${o} = ${sum}, so the number is <b>${ans}</b>.`
          };
        }
      )
    },

    /* 2 — Odd one out */
    {
      title: 'Spot the Odd One Out',
      gen: mix(
        () => {
          const evens = sample([12, 16, 20, 24, 28, 34, 42, 50], 3);
          const odd = pick([15, 19, 23, 27, 31, 39, 45]);
          const all = shuffle([...evens, odd]);
          return {
            prompt: 'Three numbers share a rule. Tap the <b>odd one out</b>!',
            visual: V.pattern(all.map(String)),
            input: { kind: 'choice', options: all.map((n) => ({ label: String(n), value: n })), answer: odd },
            hint: 'Check which numbers are even (end in 0, 2, 4, 6, 8) and which is odd!',
            explain: `${evens.join(', ')} are all even numbers; <b>${odd}</b> is the only odd number.`
          };
        },
        () => {
          const mult5 = sample([15, 25, 30, 35, 40, 45, 55, 60], 3);
          const intruder = pick([18, 22, 27, 34, 42, 53]);
          const all = shuffle([...mult5, intruder]);
          return {
            prompt: 'Three numbers land on the <b>count-by-5s</b> track from 0. Which one does <b>NOT</b> belong?',
            visual: V.pattern(all.map(String)),
            input: { kind: 'choice', options: all.map((n) => ({ label: String(n), value: n })), answer: intruder },
            hint: 'Counting by 5s from 0 always gives numbers ending in 0 or 5.',
            explain: `${mult5.join(', ')} all end in 0 or 5; <b>${intruder}</b> does not.`
          };
        },
        () => {
          const fourSided = sample(['square', 'rectangle', 'rhombus'], 3);
          const intruder = pick(['triangle', 'pentagon', 'hexagon', 'octagon']);
          const colors = ['blue', 'yellow', 'green', 'pink'];
          const all = shuffle([...fourSided, intruder]);
          return {
            prompt: 'Three shapes have the same number of sides. Tap the <b>odd one out</b>!',
            input: {
              kind: 'choice',
              options: all.map((s, i) => ({ label: V.shape(s, { fill: colors[i], size: 88 }), value: s })),
              answer: intruder,
              columns: 4
            },
            hint: 'Count the straight sides on each shape.',
            explain: `Square, rectangle and rhombus all have 4 sides; the <b>${intruder}</b> has ${V.SHAPES_2D[intruder].sides} sides.`
          };
        }
      )
    },

    /* 3 — Shape-value puzzles */
    {
      title: 'Mystery Symbol Puzzles',
      gen: mix(
        () => {
          const [s1, s2] = sample(['⭐', '🌙', '💎', '🍀', '🔥', '🌸'], 2);
          const a = rand(3, 10);
          const b = rand(2, 12);
          return {
            prompt: `Find the value of <b>${s2}</b>!`,
            visual: V.bigText(`${s1} + ${s1} = ${a * 2} &nbsp; · &nbsp; ${s1} + ${s2} = ${a + b}`),
            input: { kind: 'number', answer: b },
            hint: `First halve ${a * 2} to find ${s1} = ${a}. Then ask: ${a} + what = ${a + b}?`,
            explain: `${s1} = ${a} (since ${a} + ${a} = ${a * 2}). Then ${a} + <b>${b}</b> = ${a + b}, so ${s2} = <b>${b}</b>.`
          };
        },
        () => {
          const [s1, s2] = sample(['⭐', '🔺', '🔷', '🍀', '👑'], 2);
          const a = rand(2, 7);
          const b = rand(a + 2, 14);
          return {
            prompt: `Work out <b>${s1}</b>, then find <b>${s2}</b>!`,
            visual: V.bigText(`${s1} + ${s1} + ${s1} = ${a * 3} &nbsp; · &nbsp; ${s2} − ${s1} = ${b - a}`),
            input: { kind: 'blanks', parts: [`${s1} =`, null, `${s2} =`, null], answers: [a, b] },
            hint: `Three ${s1}s make ${a * 3}. Once you know ${s1}, add it to ${b - a} to find ${s2}!`,
            explain: `3 × ${a} = ${a * 3}, so ${s1} = <b>${a}</b>. Then ${s2} = ${b - a} + ${a} = <b>${b}</b>.`
          };
        }
      )
    },

    /* 4 — Balance substitution */
    {
      title: 'Balance Scale Logic',
      gen: mix(
        () => {
          const mCube = rand(2, 4);
          const cubesInStar = rand(2, 3);
          const extra = rand(1, 3);
          const ans = cubesInStar * mCube + extra;
          return {
            prompt: `<b>1 🟥</b> = <b>${mCube} 🔵</b>, and <b>1 ⭐</b> = <b>${cubesInStar} 🟥 + ${extra} 🔵</b>. How many 🔵 marbles balance <b>1 ⭐</b>?`,
            visual: V.balance({ left: '⭐', right: `${'🟥'.repeat(cubesInStar)}${'🔵'.repeat(extra)}`, tilt: 0 }),
            input: { kind: 'number', answer: ans },
            hint: `Swap each 🟥 for ${mCube} 🔵 marbles, then add the extra ${extra} 🔵!`,
            explain: `${cubesInStar} red cubes = ${cubesInStar} × ${mCube} = ${cubesInStar * mCube} marbles, plus ${extra} = <b>${ans}</b> marbles.`
          };
        },
        () => {
          const oneBox = rand(3, 6);
          const extra = rand(2, 5);
          const right = oneBox * 2 + extra;
          return {
            prompt: `The scale is balanced! Both 🎁 boxes weigh the same. How many 🧱 blocks equal <b>1 🎁 box</b>?`,
            visual: V.balance({ left: `🎁🎁 + ${extra}🧱`, right: `${right}🧱`, tilt: 0 }),
            input: { kind: 'choice', options: numberOptions(oneBox, { min: 1, max: 15, extra: [oneBox * 2] }), answer: oneBox },
            hint: `Take ${extra} blocks off BOTH sides of the scale first! Then halve what is left.`,
            explain: `Remove ${extra} blocks from both sides: 2 boxes = ${right - extra} blocks, so 1 box = <b>${oneBox}</b> blocks.`
          };
        }
      )
    },

    /* 5 — Logic ordering from clues */
    {
      title: 'Order From Clues',
      gen: mix(
        () => {
          const [a, b, c, d] = sample(NAMES, 4); // shortest -> tallest: a < b < c < d
          return {
            prompt: `Put the 4 children in order from <b>shortest to tallest</b>:<br/>• <b>${c}</b> is taller than <b>${b}</b>, but shorter than <b>${d}</b>.<br/>• <b>${a}</b> is shorter than <b>${b}</b>.`,
            input: {
              kind: 'order',
              direction: 'asc',
              items: shuffle([
                { label: a, value: 1 },
                { label: b, value: 2 },
                { label: c, value: 3 },
                { label: d, value: 4 }
              ])
            },
            hint: `Start with ${b} < ${c} < ${d}, then place ${a} at the very start!`,
            explain: `Shortest to tallest: <b>${a}, ${b}, ${c}, ${d}</b>.`
          };
        },
        () => {
          const [p1, p2, p3, p4] = sample(['🐨 Koala', '🦘 Roo', '🐸 Frog', '🐢 Turtle'], 4); // race 1st..4th -> fastest..slowest
          return {
            prompt: `Order the racers from <b>1st place to 4th place</b>:<br/>• <b>${p2}</b> finished right behind <b>${p1}</b>.<br/>• <b>${p4}</b> came last.<br/>• <b>${p3}</b> finished after <b>${p2}</b>.`,
            input: {
              kind: 'order',
              direction: 'asc',
              items: shuffle([
                { label: p1, value: 1 },
                { label: p2, value: 2 },
                { label: p3, value: 3 },
                { label: p4, value: 4 }
              ])
            },
            hint: `Put ${p4} in 4th spot first, and keep ${p1} right ahead of ${p2}!`,
            explain: `1st to 4th: <b>${p1}, ${p2}, ${p3}, ${p4}</b>.`
          };
        }
      )
    },

    /* 6 — Think of a number (working backwards) */
    {
      title: 'Think of a Number',
      gen: mix(
        () => {
          const n = rand(4, 14);
          const add = rand(3, 9);
          const end = n * 2 + add;
          return {
            prompt: `I think of a secret number, <b>double it</b>, then <b>add ${add}</b>. My answer is <b>${end}</b>. What was my secret number?`,
            visual: V.bigText(`[ ? ]  ➜ ×2 ➜ +${add} ➜ ${end}`),
            input: { kind: 'number', answer: n },
            hint: `Work backwards from ${end}: first subtract ${add}, then halve what you get!`,
            explain: `${end} − ${add} = ${end - add}, and half of ${end - add} is <b>${n}</b>.`
          };
        },
        () => {
          const start = rand(6, 18);
          const jump = rand(4, 8);
          const back = rand(2, 6);
          const end = start + jump * 2 - back;
          return {
            prompt: `Frog starts on a mystery number, jumps <b>+${jump} twice</b>, slips <b>−${back}</b>, and lands on <b>${end}</b>. Where did Frog start?`,
            visual: V.bigText(`[ ? ]  +${jump}  +${jump}  −${back}  =  ${end}`),
            input: { kind: 'choice', options: numberOptions(start, { min: 1, max: 40, extra: [end + jump * 2 - back] }), answer: start },
            hint: `Undo −${back} first (${end} + ${back}), then subtract ${jump} twice!`,
            explain: `${end} + ${back} = ${end + back}, then − ${jump * 2} = <b>${start}</b>.`
          };
        }
      )
    },

    /* 7 — Digit card builders */
    {
      title: 'Digit Card Puzzles',
      gen: mix(
        () => {
          const cards = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
          const shown = shuffle(cards);
          const biggest = cards[2] * 10 + cards[1];
          const smallest = cards[0] * 10 + cards[1];
          return {
            prompt: `Using two different cards from <b>${shown.join(', ')}</b>, build the <b>largest</b> 2-digit number and the <b>smallest</b> 2-digit number.`,
            visual: V.pattern(shown.map(String)),
            input: { kind: 'blanks', parts: ['Largest:', null, 'Smallest:', null], answers: [biggest, smallest] },
            hint: 'For the largest number, put the biggest digit in the tens place! For the smallest, put the smallest digit in the tens place.',
            explain: `Largest = <b>${biggest}</b> and smallest = <b>${smallest}</b>.`
          };
        },
        () => {
          const cards = sample([1, 2, 3, 4, 5, 6, 7, 8], 3).sort((a, b) => a - b);
          const biggest = cards[2] * 10 + cards[1];
          const smallest = cards[0] * 10 + cards[1];
          const diff = biggest - smallest;
          const shown = shuffle(cards);
          return {
            prompt: `Pick two different cards from <b>${shown.join(', ')}</b>. What is the <b>difference</b> between the largest and smallest 2-digit numbers you can make?`,
            visual: V.pattern(shown.map(String)),
            input: { kind: 'number', answer: diff },
            hint: `Largest is ${biggest} and smallest is ${smallest} — notice their ones digits match!`,
            explain: `${biggest} − ${smallest} = <b>${diff}</b>.`
          };
        }
      )
    },

    /* 8 — Heads & legs wildlife paddock */
    {
      title: 'Koalas & Emus (Heads & Legs)',
      gen: mix(
        () => {
          const koalas = rand(1, 5);
          const emus = rand(2, 6);
          const heads = koalas + emus;
          const legs = koalas * 4 + emus * 2;
          const askKoalas = chance();
          return {
            prompt: `In a bush paddock of <b>🐨 koalas (4 legs)</b> and <b>🦆 ducks (2 legs)</b>, Pip counts <b>${heads} heads</b> and <b>${legs} legs</b>. How many <b>${askKoalas ? 'koalas' : 'ducks'}</b> are there?`,
            visual: V.row(V.bigText(`${heads} heads`), V.bigText(`${legs} legs`)),
            input: { kind: 'number', answer: askKoalas ? koalas : emus },
            hint: `Imagine all ${heads} animals had 2 legs (${heads * 2} legs). Each extra pair of legs (+2) belongs to 1 koala!`,
            explain: `${heads} × 2 = ${heads * 2} legs; the extra ${legs - heads * 2} legs make (${legs - heads * 2}) ÷ 2 = ${koalas} koalas and ${emus} ducks → <b>${askKoalas ? koalas : emus}</b>.`
          };
        },
        () => {
          const trikes = rand(2, 5);
          const bikes = rand(2, 5);
          const seats = trikes + bikes;
          const wheels = trikes * 3 + bikes * 2;
          return {
            prompt: `At the park rack there are <b>🚲 bikes (2 wheels)</b> and <b>🛺 trikes (3 wheels)</b>. There are <b>${seats} seats</b> and <b>${wheels} wheels</b>. How many <b>trikes</b> are there?`,
            visual: V.row(V.bigText(`${seats} seats`), V.bigText(`${wheels} wheels`)),
            input: { kind: 'choice', options: numberOptions(trikes, { min: 1, max: seats }), answer: trikes },
            hint: `If all ${seats} had 2 wheels, that would be ${seats * 2} wheels. Every extra wheel belongs to 1 trike!`,
            explain: `${wheels} − ${seats * 2} = <b>${trikes}</b> trikes (and ${bikes} bikes: ${trikes}×3 + ${bikes}×2 = ${wheels}).`
          };
        }
      )
    },

    /* 9 — Magic sum triangles & crosses */
    {
      title: 'Magic Number Triangles',
      gen: mix(
        () => {
          // Magic triangle with corners a, b, c and target side sum S
          const a = rand(3, 6);
          const b = rand(4, 7);
          const c = rand(2, 6);
          const S = Math.max(a + b, b + c, a + c) + rand(2, 5);
          const mAB = S - a - b;
          const mBC = S - b - c;
          const mAC = S - a - c;
          return {
            prompt: `Every side of this magic triangle adds up to <b>${S}</b>. Find the two missing middle numbers!`,
            visual: V.table(
              ['Left side', 'Right side', 'Bottom side'],
              [
                [`${a} + [ ? ] + ${b} = ${S}`, `${a} + ${mAC} + ${c} = ${S}`, `${b} + [ ? ] + ${c} = ${S}`]
              ]
            ),
            input: { kind: 'blanks', parts: ['Left middle:', null, 'Bottom middle:', null], answers: [mAB, mBC] },
            hint: `Left side already has ${a} + ${b} = ${a + b}. Bottom side already has ${b} + ${c} = ${b + c}. Subtract each from ${S}!`,
            explain: `Left middle = ${S} − ${a + b} = <b>${mAB}</b>; bottom middle = ${S} − ${b + c} = <b>${mBC}</b>.`
          };
        },
        () => {
          // Number cross: row and column share center tile
          const center = rand(3, 8);
          const left = rand(2, 9);
          const right = rand(2, 9);
          const top = rand(1, left + right - 1);
          const sum = left + center + right;
          const bottom = sum - center - top;
          return {
            prompt: `In this number cross, the <b>row across</b> and the <b>column down</b> have the <b>same total</b> (they share <b>${center}</b> in the middle!). Find the bottom number.`,
            visual: V.table(
              ['', 'Column', ''],
              [
                ['', String(top), ''],
                [String(left), `<b>${center}</b>`, String(right)],
                ['', '<b>?</b>', '']
              ]
            ),
            input: { kind: 'number', answer: bottom },
            hint: `Row across = ${left} + ${center} + ${right} = ${sum}. So ${top} + ${center} + ? must also equal ${sum}!`,
            explain: `Row sum = ${sum}. Bottom = ${sum} − ${top} − ${center} = <b>${bottom}</b>.`
          };
        }
      )
    },

    /* 10 — Grand Master challenges */
    {
      title: 'Grand Master Challenges',
      gen: mix(
        () => {
          // Sawing a log / cutting ribbon fencepost puzzle
          const pieces = rand(4, 9);
          const secsPerCut = rand(2, 5);
          const cuts = pieces - 1;
          const ans = cuts * secsPerCut;
          return {
            prompt: `Cutting through a wooden rod once takes <b>${secsPerCut} minutes</b>. How many minutes does it take to cut the rod into <b>${pieces} separate pieces</b>? (No stacking!)`,
            visual: V.ruler({ start: 0, length: pieces * 2, max: pieces * 2, item: 'ribbon', color: 'orange' }),
            input: { kind: 'number', answer: ans },
            hint: `Trap alert! To make 2 pieces takes only 1 cut. How many cuts make ${pieces} pieces?`,
            explain: `Making ${pieces} pieces takes ${pieces} − 1 = ${cuts} cuts, and ${cuts} × ${secsPerCut} = <b>${ans}</b> minutes.`
          };
        },
        () => {
          // Age gap invariance + future sum
          const [n1, n2] = sample(NAMES, 2);
          const a1 = rand(6, 9);
          const a2 = a1 + rand(2, 5);
          const yrs = rand(3, 6);
          const futureSum = (a1 + yrs) + (a2 + yrs);
          return {
            prompt: `Right now ${n1} is <b>${a1}</b> and ${n2} is <b>${a2}</b>. What will their ages <b>add up to in ${yrs} years' time</b>?`,
            visual: V.bigText(`Now: ${a1} and ${a2}  ·  In ${yrs} years: ?`),
            input: { kind: 'choice', options: numberOptions(futureSum, { min: 15, max: 45, extra: [a1 + a2 + yrs] }), answer: futureSum },
            hint: `Both children grow ${yrs} years older — don't add ${yrs} only once!`,
            explain: `In ${yrs} years, ${n1} is ${a1 + yrs} and ${n2} is ${a2 + yrs}: ${a1 + yrs} + ${a2 + yrs} = <b>${futureSum}</b>.`
          };
        },
        () => {
          // Handshakes / games played in a mini tournament
          const kids = pick([4, 5, 6]);
          const games = (kids * (kids - 1)) / 2;
          return {
            prompt: `<b>${kids}</b> friends play chess so that every person plays <b>1 game</b> against each other friend. How many games are played altogether?`,
            visual: V.objects(kids, '♟️'),
            input: { kind: 'number', answer: games },
            hint: `Friend 1 plays ${kids - 1} new games, Friend 2 plays ${kids - 2} new games, Friend 3 plays ${kids - 3}... add them down to 1!`,
            explain: `${Array.from({ length: kids - 1 }, (_, i) => kids - 1 - i).join(' + ')} = <b>${games}</b> games.`
          };
        }
      )
    }
  ]
};
