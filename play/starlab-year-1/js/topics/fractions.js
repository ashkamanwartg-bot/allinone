import { rand, pick, shuffle, sample, numberOptions, NAMES } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const any = (...gens) => pick(gens)();
const SHAPES = ['rect', 'square', 'circle', 'triangle'];
const FRUIT = ['🍓', '🍒', '🍎', '🍪', '🧁', '🐞', '🌸', '⭐', '🐟', '🍋'];
const letters = ['a', 'b', 'c', 'd'];
const yesNo = (yes) => ({ kind: 'choice', options: [{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }], answer: yes ? 'yes' : 'no', columns: 2 });
const range = (n) => Array.from({ length: n }, (_, i) => i);

/** Triangles are only split in 2 (slices of 3+ are equal in area but not in shape, which confuses young learners). */
const fit = (shape, parts) => (shape === 'triangle' && parts > 2 ? pick(['rect', 'square', 'circle']) : shape);

/** Fraction picture; shaded = how many parts (chosen at random positions). */
function pic(shape, parts, shadedCount = 0, { equal = true, size = 150 } = {}) {
  return V.fraction({ shape: fit(shape, parts), parts, equal, size, shaded: sample(range(parts), shadedCount) });
}

/** Choice with visual labels; first argument is the correct one. */
function visualChoice(correct, wrongs, columns) {
  const all = shuffle([correct, ...wrongs]);
  const options = all.map((label, i) => ({ label, value: letters[i] }));
  return { kind: 'choice', options, answer: letters[all.indexOf(correct)], columns: columns || options.length };
}

const evenUpTo = (lo, hi) => 2 * rand(Math.ceil(lo / 2), Math.floor(hi / 2));
const mult4 = (lo, hi) => 4 * rand(Math.ceil(lo / 4), Math.floor(hi / 4));

const FRAC_WORD = { 1: 'one quarter', 2: 'two quarters', 3: 'three quarters' };

/* ---------- chapter ---------- */

export default {
  id: 'fractions',
  title: 'Halves & Quarters',
  strand: 'number',
  icon: '🍕',
  blurb: 'Cut shapes and groups into equal halves and quarters.',
  learn: [
    {
      title: 'Equal parts',
      text: 'A fraction needs equal parts. Every part must be exactly the same size.',
      visual: V.row(V.fraction({ shape: 'rect', parts: 4, size: 130 }), V.caption('equal ✔'), V.fraction({ shape: 'rect', parts: 4, equal: false, size: 130 }), V.caption('not equal ✘'))
    },
    {
      title: 'One half',
      text: 'One half is 1 of 2 equal parts. Half of 8 is 4, because 4 + 4 = 8.',
      visual: V.row(V.fraction({ shape: 'circle', parts: 2, shaded: [0], size: 140 }), V.groups([4, 4], '🍓'))
    },
    {
      title: 'One quarter',
      text: 'One quarter is 1 of 4 equal parts. Two quarters make one half.',
      visual: V.row(V.fraction({ shape: 'square', parts: 4, shaded: [0], size: 140 }), V.groups([2, 2, 2, 2], '🍒'))
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Equal parts',
      gen: () =>
        any(
          () => {
            const eq = Math.random() < 0.5;
            const shape = pick(SHAPES);
            const parts = pick([2, 3, 4]);
            return {
              prompt: 'Are the parts equal?',
              visual: pic(shape, parts, 0, { equal: eq, size: 180 }),
              input: yesNo(eq),
              hint: 'Are all the pieces exactly the same size?',
              explain: eq ? `All ${parts} parts are the same size, so <b>Yes</b>.` : `Some parts are bigger than others, so <b>No</b>.`
            };
          },
          () => {
            const shape = pick(SHAPES);
            const parts = pick([2, 3, 4, 6, 8]);
            return {
              prompt: 'How many equal parts?',
              visual: pic(shape, parts, 0, { size: 180 }),
              input: { kind: 'number', answer: parts },
              hint: 'Touch each part as you count.',
              explain: `The shape is cut into <b>${parts}</b> equal parts.`
            };
          },
          () => {
            const [s1, s2, s3] = sample(SHAPES, 3);
            const parts = pick([2, 4]);
            const correct = pic(s1, parts, 0, { size: 110 });
            return {
              prompt: 'Which shape is cut into <b>equal</b> parts?',
              input: visualChoice(correct, [pic(s2, parts, 0, { equal: false, size: 110 }), pic(s3, pick([2, 3, 4]), 0, { equal: false, size: 110 })], 3),
              hint: 'Look for the shape where every piece is the same size.',
              explain: 'Only one shape has pieces that are all the same size: <b>that is the equal one</b>.'
            };
          }
        )
    },
    /* 2 */
    {
      title: 'Shade one half',
      gen: () =>
        any(
          () => {
            const shape = pick(SHAPES);
            const parts = pick([2, 4, 6, 8]);
            return {
              prompt: pick(['Shade one half.', 'Colour half of the shape.']),
              visual: V.bigText('½'),
              input: { kind: 'shade', shape: fit(shape, parts), parts, answer: parts / 2 },
              hint: `There are ${parts} parts. Half means 2 equal shares. How many parts in each share?`,
              explain: `Half of ${parts} parts is ${parts / 2}, because ${parts / 2} + ${parts / 2} = ${parts}. Shade <b>${parts / 2}</b> parts.`
            };
          },
          () => {
            const [s1, s2, s3, s4] = shuffle(SHAPES);
            const correct = Math.random() < 0.5 ? pic(s1, 2, 1, { size: 110 }) : pic(s1, 4, 2, { size: 110 });
            return {
              prompt: 'Which shows <b>one half</b> shaded?',
              input: visualChoice(correct, [pic(s2, 2, 1, { equal: false, size: 110 }), pic(s3, 3, 1, { size: 110 }), pic(s4, 4, 1, { size: 110 })], 4),
              hint: 'Half means 2 equal parts with 1 shaded, or the same amount.',
              explain: 'One half shaded means the shaded part and the white part are the same size. That is <b>the shape with equal parts, half shaded</b>.'
            };
          },
          () => {
            const shape = pick(SHAPES);
            const parts = pick([2, 4]);
            const shaded = parts === 2 ? 1 : pick([1, 2, 3]);
            const yes = shaded * 2 === parts;
            return {
              prompt: 'Is one half shaded?',
              visual: pic(shape, parts, shaded, { size: 180 }),
              input: yesNo(yes),
              hint: 'Compare the shaded part with the white part. Are they the same size?',
              explain: yes ? `${shaded} of ${parts} equal parts is the same as the rest, so <b>Yes</b>.` : `${shaded} of ${parts} parts is shaded and ${parts - shaded} are white. Not the same, so <b>No</b>.`
            };
          }
        )
    },
    /* 3 */
    {
      title: 'Shade one quarter',
      gen: () =>
        any(
          () => {
            const shape = pick(SHAPES);
            const parts = pick([4, 8]);
            return {
              prompt: pick(['Shade one quarter.', 'Colour a quarter of the shape.']),
              visual: V.bigText('¼'),
              input: { kind: 'shade', shape: fit(shape, parts), parts, answer: parts / 4 },
              hint: `A quarter is 1 of 4 equal shares. Split the ${parts} parts into 4 shares.`,
              explain: `${parts} parts in 4 equal shares is ${parts / 4} each. Shade <b>${parts / 4}</b> ${parts / 4 === 1 ? 'part' : 'parts'}.`
            };
          },
          () => {
            const shape = pick(SHAPES);
            const opts = [
              { parts: 2, shaded: 1, ans: 'one half' },
              { parts: 4, shaded: 2, ans: 'one half' },
              { parts: 4, shaded: 1, ans: 'one quarter' },
              { parts: 8, shaded: 2, ans: 'one quarter' },
              { parts: 8, shaded: 4, ans: 'one half' }
            ];
            const o = pick(opts);
            return {
              prompt: 'What is shaded?',
              visual: pic(shape, o.parts, o.shaded, { size: 180 }),
              input: { kind: 'choice', options: [{ label: 'one half', value: 'one half' }, { label: 'one quarter', value: 'one quarter' }], answer: o.ans, columns: 2 },
              hint: 'Would 2 of the shaded bits fill the shape, or 4?',
              explain: `${o.shaded} of ${o.parts} equal parts is shaded. That is <b>${o.ans}</b>.`
            };
          },
          () => {
            const shape = pick(SHAPES);
            const parts = pick([4, 8]);
            return {
              prompt: `This shape has ${parts} equal parts. How many parts make one quarter?`,
              visual: pic(shape, parts, 0, { size: 180 }),
              input: { kind: 'number', answer: parts / 4 },
              hint: 'Split the parts into 4 equal shares.',
              explain: `${parts} parts in 4 equal shares: ${Array(4).fill(parts / 4).join(' + ')} = ${parts}. One quarter is <b>${parts / 4}</b>.`
            };
          }
        )
    },
    /* 4 */
    {
      title: 'Spot the quarter',
      gen: () =>
        any(
          () => {
            const [s1, s2, s3, s4] = shuffle(SHAPES);
            const correct = Math.random() < 0.6 ? pic(s1, 4, 1, { size: 110 }) : pic(s1, 8, 2, { size: 110 });
            const wrongs = sample([pic(s2, 4, 1, { equal: false, size: 110 }), pic(s3, 3, 1, { size: 110 }), pic(s4, 2, 1, { size: 110 }), pic(s2, 4, 2, { size: 110 })], 3);
            return {
              prompt: 'Which shows <b>one quarter</b> shaded?',
              input: visualChoice(correct, wrongs, 4),
              hint: 'Check two things: are the parts equal, and would 4 shaded bits fill the shape?',
              explain: 'One quarter needs 4 equal parts with 1 shaded (or 8 equal parts with 2 shaded). That is <b>the only correct picture</b>.'
            };
          },
          () => {
            const [s1, s2, s3] = shuffle(SHAPES);
            const shownHalf = Math.random() < 0.5 ? pic(s1, 2, 1, { size: 110 }) : pic(s1, 4, 2, { size: 110 });
            return {
              prompt: 'Which shows <b>one half</b> shaded?',
              input: visualChoice(shownHalf, [pic(s2, 2, 1, { equal: false, size: 110 }), pic(s3, 4, 1, { size: 110 })], 3),
              hint: 'Are the parts equal? Is the shaded part the same size as the white part?',
              explain: 'The shaded part and the white part must be equal. That is <b>the shape with equal parts, half shaded</b>.'
            };
          },
          () => {
            const shape = pick(SHAPES);
            const eq = Math.random() < 0.5;
            return {
              prompt: 'Is one quarter shaded?',
              visual: pic(shape, 4, 1, { equal: eq, size: 180 }),
              input: yesNo(eq),
              hint: 'There are 4 parts. Are they all the same size?',
              explain: eq ? '1 of 4 equal parts is shaded, so <b>Yes</b>.' : 'The 4 parts are not equal, so it is not a quarter: <b>No</b>.'
            };
          }
        )
    },
    /* 5 */
    {
      title: 'Half of a group',
      gen: () => {
        const e = pick(FRUIT);
        return any(
          () => {
            const n = evenUpTo(6, 20);
            return {
              prompt: `Colour half of the ${e}.`,
              visual: V.caption(`${n} ${e}`),
              input: { kind: 'shade', shape: 'set', parts: n, answer: n / 2, emoji: e },
              hint: 'Half means 2 equal groups. What number plus itself makes the total?',
              explain: `${n / 2} + ${n / 2} = ${n}, so colour <b>${n / 2}</b>.`
            };
          },
          () => {
            const n = evenUpTo(6, 24);
            return {
              prompt: `Half of these ${e} are eaten. How many are eaten?`,
              visual: V.objects(n, e),
              input: { kind: 'number', answer: n / 2 },
              hint: 'Share them into 2 equal groups.',
              explain: `${n} shared into 2 equal groups is ${n / 2} each. <b>${n / 2}</b> are eaten.`
            };
          },
          () => {
            const n = evenUpTo(8, 16);
            const yes = Math.random() < 0.5;
            const d = rand(1, 2);
            const counts = yes ? [n / 2, n / 2] : [n / 2 - d, n / 2 + d];
            return {
              prompt: `Are these two halves of ${n}?`,
              visual: V.groups(counts, e),
              input: yesNo(yes),
              hint: 'Halves must be equal. Count each plate.',
              explain: yes ? `${counts[0]} and ${counts[1]} are equal, so <b>Yes</b>.` : `${counts[0]} and ${counts[1]} are not equal, so <b>No</b>.`
            };
          }
        );
      }
    },
    /* 6 */
    {
      title: 'Quarter of a group',
      gen: () => {
        const e = pick(FRUIT);
        return any(
          () => {
            const n = mult4(8, 24);
            return {
              prompt: `Colour one quarter of the ${e}.`,
              visual: V.caption(`${n} ${e}`),
              input: { kind: 'shade', shape: 'set', parts: n, answer: n / 4, emoji: e },
              hint: 'A quarter is 1 of 4 equal groups.',
              explain: `${Array(4).fill(n / 4).join(' + ')} = ${n}, so colour <b>${n / 4}</b>.`
            };
          },
          () => {
            const n = mult4(8, 28);
            return {
              prompt: `What is one quarter of ${n}?`,
              visual: V.objects(n, e),
              input: { kind: 'number', answer: n / 4 },
              hint: 'Halve it, then halve it again.',
              explain: `Half of ${n} is ${n / 2}. Half of ${n / 2} is <b>${n / 4}</b>.`
            };
          },
          () => {
            const q = rand(2, 5);
            const n = 4 * q;
            const correct = V.groups([q, q, q, q], e);
            const wrongs = [V.groups([n / 2, n / 2], e)];
            if (n % 3 === 0) wrongs.push(V.groups([n / 3, n / 3, n / 3], e));
            else wrongs.push(V.groups([q + 1, q, q, q - 1], e));
            return {
              prompt: `Which shows ${n} cut into <b>quarters</b>?`,
              input: visualChoice(correct, wrongs, 3),
              hint: 'Quarters means 4 equal groups.',
              explain: `4 plates of ${q} make ${n}. That is <b>4 equal groups of ${q}</b>.`
            };
          }
        );
      }
    },
    /* 7 */
    {
      title: 'Three quarters',
      gen: () =>
        any(
          () => {
            const shape = pick(SHAPES);
            const parts = pick([4, 8]);
            return {
              prompt: 'Shade three quarters.',
              visual: V.bigText('¾'),
              input: { kind: 'shade', shape: fit(shape, parts), parts, answer: (parts / 4) * 3 },
              hint: `One quarter is ${parts / 4} ${parts === 4 ? 'part' : 'parts'}. You need 3 quarters.`,
              explain: `One quarter = ${parts / 4}. Three quarters = ${parts / 4} + ${parts / 4} + ${parts / 4} = <b>${(parts / 4) * 3}</b> parts.`
            };
          },
          () => {
            const e = pick(FRUIT);
            const n = mult4(8, 24);
            return {
              prompt: `Colour three quarters of the ${n} ${e}.`,
              visual: V.caption(`${n} ${e}`),
              input: { kind: 'shade', shape: 'set', parts: n, answer: (n / 4) * 3, emoji: e },
              hint: 'Find one quarter first. Then take 3 of them.',
              explain: `One quarter of ${n} is ${n / 4}. Three quarters is ${n / 4} + ${n / 4} + ${n / 4} = <b>${(n / 4) * 3}</b>.`
            };
          },
          () => {
            const shape = pick(SHAPES);
            const k = rand(1, 3);
            const opts = [1, 2, 3].map((v) => ({ label: FRAC_WORD[v], value: v }));
            return {
              prompt: 'How much is shaded?',
              visual: pic(shape, 4, k, { size: 180 }),
              input: { kind: 'choice', options: opts, answer: k, columns: 3 },
              hint: 'Count the shaded quarters.',
              explain: `${k} of 4 equal parts is <b>${FRAC_WORD[k]}</b>${k === 2 ? ' (the same as one half)' : ''}.`
            };
          },
          () => {
            const e = pick(FRUIT);
            const n = mult4(8, 20);
            return {
              prompt: `What is three quarters of ${n}?`,
              visual: V.objects(n, e),
              input: { kind: 'number', answer: (n / 4) * 3 },
              hint: 'Share into 4 equal groups. How many in 3 groups?',
              explain: `One quarter of ${n} is ${n / 4}. Three quarters is <b>${(n / 4) * 3}</b>.`
            };
          },
          () => {
            const parts = pick([4, 8]);
            const shape = pick(SHAPES);
            return {
              prompt: 'Two quarters is the same as …',
              visual: pic(shape, parts, parts / 2, { size: 160 }),
              input: { kind: 'choice', options: shuffle(['one half', 'one quarter', 'three quarters', 'one whole']).map((v) => ({ label: v, value: v })), answer: 'one half', columns: 2 },
              hint: 'Look at the shaded part. Is it the same size as the white part?',
              explain: '2 quarters fill half the shape, so two quarters = <b>one half</b>.'
            };
          }
        )
    },
    /* 8 */
    {
      title: 'Halving bigger numbers',
      gen: () =>
        any(
          () => {
            const n = evenUpTo(22, 98);
            return {
              prompt: `Build half of ${n}.`,
              visual: V.blocks(Math.floor(n / 10), n % 10),
              input: { kind: 'tens-ones', answer: n / 2 },
              hint: 'Share the tens into 2 piles. An odd ten can be swapped for 10 ones.',
              explain: `${n / 2} + ${n / 2} = ${n}, so half of ${n} is <b>${n / 2}</b>.`
            };
          },
          () => {
            const n = evenUpTo(12, 100);
            return {
              prompt: `Tap half of ${n} on the line.`,
              visual: V.bigText(`half of ${n}`),
              input: { kind: 'line', min: 0, max: 50, step: 1, labelEvery: 10, answer: n / 2 },
              hint: 'Which number added to itself makes it?',
              explain: `${n / 2} + ${n / 2} = ${n}. Half of ${n} is <b>${n / 2}</b>.`
            };
          },
          () => {
            const n = evenUpTo(20, 80);
            return {
              prompt: `Split ${n} into two equal halves.`,
              say: `Split ${n} into two equal halves. What plus what equals ${n}?`,
              visual: V.bigText(`${n} = ? + ?`),
              input: { kind: 'blanks', parts: [String(n), '=', null, '+', null], answers: [n / 2, n / 2] },
              hint: 'Both boxes must hold the same number.',
              explain: `${n} = <b>${n / 2}</b> + <b>${n / 2}</b>.`
            };
          },
          () => {
            const n = pick([30, 50, 70, 90, 10]);
            return {
              prompt: `What is half of ${n}?`,
              visual: V.blocks(n / 10, 0),
              input: { kind: 'number', answer: n / 2 },
              hint: 'Share the tens. What do you do with the ten that is left?',
              explain: `Half of ${n - 10} is ${(n - 10) / 2}. Half of the last 10 is 5. ${(n - 10) / 2} + 5 = <b>${n / 2}</b>.`
            };
          }
        )
    },
    /* 9 */
    {
      title: 'Fraction stories',
      gen: () => {
        const [a, b] = sample(NAMES, 2);
        const e = pick(FRUIT);
        return any(
          () => {
            const n = evenUpTo(12, 30);
            const k = rand(1, n / 2 - 1);
            return {
              prompt: `${a} has ${n} ${e}. ${a} gives half to ${b}, then eats ${k}. How many are left?`,
              visual: V.objects(n, e),
              input: { kind: 'number', answer: n / 2 - k },
              hint: 'First find half. Then take away the ones eaten.',
              explain: `Half of ${n} is ${n / 2}. ${n / 2} − ${k} = <b>${n / 2 - k}</b>.`
            };
          },
          () => {
            const n = mult4(8, 24);
            return {
              prompt: `There are ${n} 🍎. One quarter are red. How many are <b>not</b> red?`,
              say: `There are ${n} apples. One quarter are red. How many are not red?`,
              visual: V.objects(n, '🍎'),
              input: { kind: 'number', answer: n - n / 4 },
              hint: 'Find one quarter. Then take it away from the total.',
              explain: `One quarter of ${n} is ${n / 4}. ${n} − ${n / 4} = <b>${n - n / 4}</b>.`
            };
          },
          () => {
            const n = mult4(8, 24);
            return {
              prompt: `${n} kids. Half wear hats. Half of the hats are blue. How many blue hats?`,
              visual: V.objects(n, '🧒'),
              input: { kind: 'number', answer: n / 4 },
              hint: 'Halve the kids. Then halve again.',
              explain: `Half of ${n} is ${n / 2}. Half of ${n / 2} is <b>${n / 4}</b>.`
            };
          },
          () => {
            const k = rand(4, 15);
            return {
              prompt: `${a} ate half of the 🍪. ${k} are left. How many were there at the start?`,
              say: `${a} ate half of the cookies. ${k} are left. How many were there at the start?`,
              visual: V.objects(k, '🍪'),
              input: { kind: 'number', answer: 2 * k },
              hint: 'The part left is one half. What is the other half?',
              explain: `The eaten half is also ${k}. ${k} + ${k} = <b>${2 * k}</b>.`
            };
          },
          () => {
            const q = rand(2, 6);
            return {
              prompt: `A quarter of the 🐟 in a tank is ${q}. How many 🐟 altogether?`,
              say: `A quarter of the fish in a tank is ${q}. How many fish altogether?`,
              visual: V.objects(q, '🐟'),
              input: { kind: 'number', answer: 4 * q },
              hint: 'How many quarters make the whole?',
              explain: `4 quarters: ${q} + ${q} + ${q} + ${q} = <b>${4 * q}</b>.`
            };
          },
          () => {
            const slices = pick([4, 8, 12, 16]);
            return {
              prompt: `A pizza has ${slices} slices. ${a} eats a quarter. ${b} eats a quarter. How many slices are left?`,
              visual: slices <= 8 ? pic('circle', slices, 0, { size: 150 }) : V.objects(slices, '🍕'),
              input: { kind: 'number', answer: slices / 2 },
              hint: 'Find one quarter. Two quarters are eaten.',
              explain: `One quarter of ${slices} is ${slices / 4}. ${slices / 4} + ${slices / 4} = ${slices / 2} eaten. ${slices} − ${slices / 2} = <b>${slices / 2}</b>.`
            };
          }
        );
      }
    },
    /* 10 */
    {
      title: 'Compare fraction amounts',
      gen: () => {
        const amount = () => {
          const t = pick(['half', 'quarter', 'three']);
          if (t === 'half') { const n = evenUpTo(4, 30); return { label: `half of ${n}`, value: n / 2 }; }
          if (t === 'quarter') { const n = mult4(4, 40); return { label: `a quarter of ${n}`, value: n / 4 }; }
          const n = mult4(4, 20);
          return { label: `three quarters of ${n}`, value: (n / 4) * 3 };
        };
        return any(
          () => {
            const L = amount();
            let R = amount();
            let guard = 0;
            while ((R.label === L.label || Math.abs(R.value - L.value) > 4) && guard < 50) { R = amount(); guard += 1; }
            if (R.label === L.label) R = { label: `half of ${L.value * 2 + 2}`, value: L.value + 1 };
            const ans = L.value > R.value ? 'L' : L.value < R.value ? 'R' : 'S';
            return {
              prompt: 'Which is more?',
              input: { kind: 'choice', options: [{ label: L.label, value: 'L' }, { label: R.label, value: 'R' }, { label: 'They are the same', value: 'S' }], answer: ans, columns: 3 },
              hint: 'Work out each amount first, then compare.',
              explain: `${L.label} = ${L.value}. ${R.label} = ${R.value}. So the answer is <b>${ans === 'S' ? 'they are the same' : ans === 'L' ? L.label : R.label}</b>.`
            };
          },
          () => {
            const items = [];
            let guard = 0;
            while (items.length < 4 && guard < 200) {
              guard += 1;
              const x = amount();
              if (!items.some((i) => i.value === x.value)) items.push(x);
            }
            const dir = pick(['asc', 'desc']);
            const sorted = [...items].sort((p, q) => (dir === 'asc' ? p.value - q.value : q.value - p.value));
            return {
              prompt: dir === 'asc' ? 'Order from <b>smallest</b> to <b>biggest</b> amount.' : 'Order from <b>biggest</b> to <b>smallest</b> amount.',
              input: { kind: 'order', items: shuffle(items), direction: dir },
              hint: 'Work out each amount before you tap.',
              explain: `${sorted.map((s) => `${s.label} = ${s.value}`).join(', ')}. Order: <b>${sorted.map((s) => s.value).join(', ')}</b>.`
            };
          },
          () => {
            const h = rand(3, 12);
            const flip = Math.random() < 0.5;
            return flip
              ? {
                  prompt: `Half of ${2 * h} is the same as a quarter of what number?`,
                  visual: V.bigText(`half of ${2 * h} = a quarter of ?`),
                  input: { kind: 'number', answer: 4 * h },
                  hint: `Half of ${2 * h} is ${h}. ${h} is one quarter; what is the whole?`,
                  explain: `Half of ${2 * h} is ${h}. If a quarter is ${h}, the whole is ${h} + ${h} + ${h} + ${h} = <b>${4 * h}</b>.`
                }
              : {
                  prompt: `A quarter of ${4 * h} is the same as half of what number?`,
                  visual: V.bigText(`a quarter of ${4 * h} = half of ?`),
                  input: { kind: 'number', answer: 2 * h },
                  hint: `Find a quarter of ${4 * h} first. That is one half of the mystery number.`,
                  explain: `A quarter of ${4 * h} is ${h}. If half is ${h}, the whole is ${h} + ${h} = <b>${2 * h}</b>.`
                };
          },
          () => {
            const [a, b] = sample(NAMES, 2);
            const na = evenUpTo(6, 16);
            let nb = mult4(8, 40);
            if (Math.abs(na / 2 - nb / 4) > 3) nb = 4 * (na / 2 + pick([-1, 0, 1]));
            if (nb <= 0) nb = 4;
            const va = na / 2;
            const vb = nb / 4;
            const ans = va > vb ? a : va < vb ? b : 'same';
            return {
              prompt: `${a} gets half of ${na} 🍓. ${b} gets a quarter of ${nb} 🍓. Who gets more?`,
              say: `${a} gets half of ${na} strawberries. ${b} gets a quarter of ${nb} strawberries. Who gets more?`,
              visual: V.row(V.objects(na, '🍓', { perRow: 6 }), V.objects(nb, '🍓', { perRow: 8 })),
              input: { kind: 'choice', options: [{ label: a, value: a }, { label: b, value: b }, { label: 'The same', value: 'same' }], answer: ans, columns: 3 },
              hint: 'Find each share first.',
              explain: `${a}: half of ${na} = ${va}. ${b}: a quarter of ${nb} = ${vb}. <b>${ans === 'same' ? 'They get the same' : ans}</b>.`
            };
          }
        );
      }
    }
  ]
};
