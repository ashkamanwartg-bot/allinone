import { rand, pick, sample, numberOptions } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const SURVEYS = [
  { title: 'Favourite fruit', icon: '🙂', items: ['🍎 Apple', '🍌 Banana', '🍓 Strawberry', '🍊 Orange', '🍇 Grapes'] },
  { title: 'Favourite pet', icon: '😀', items: ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐰 Rabbit', '🐦 Bird'] },
  { title: 'How we get to school', icon: '🧒', items: ['🚗 Car', '🚌 Bus', '🚲 Bike', '🚶 Walk', '🛴 Scooter'] },
  { title: 'Favourite sport', icon: '⭐', items: ['⚽ Soccer', '🏏 Cricket', '🏊 Swimming', '🏀 Basketball', '🎾 Tennis'] },
  { title: 'Favourite Aussie animal', icon: '❤️', items: ['🐨 Koala', '🦘 Kangaroo', '🐊 Crocodile', '🦜 Parrot', '🐧 Penguin'] },
  { title: 'Favourite treat', icon: '👍', items: ['🍦 Ice cream', '🧁 Cupcake', '🍪 Biscuit', '🍉 Watermelon', '🍰 Cake'] }
];

const range = (a, b, f = () => true) => {
  const out = [];
  for (let v = a; v <= b; v += 1) if (f(v)) out.push(v);
  return out;
};
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const B = (s) => `<b>${s}</b>`;

/** A random survey with n rows. Values come from min..max (distinct by default). */
function survey(n, min, max, { distinct = true, filter } = {}) {
  const s = pick(SURVEYS);
  const pool = range(min, max, filter);
  const vals = distinct ? sample(pool, n) : Array.from({ length: n }, () => pick(pool));
  return { title: s.title, icon: s.icon, rows: sample(s.items, n).map((label, i) => ({ label, value: vals[i] })) };
}

const graph = (s, key = 1, rows = s.rows) => V.pictureGraph({ rows, icon: s.icon, key, title: s.title });
const labelOpts = (rows) => rows.map((r) => ({ label: r.label, value: r.label }));
const countBy = (step, n) => range(1, n).map((k) => k * step).join(', ');

function tallyWords(n) {
  const f = Math.floor(n / 5);
  const r = n % 5;
  if (!f) return `Count each mark: there are <b>${n}</b>.`;
  const ones = range(1, r).map((k) => 5 * f + k).join(', ');
  return `Count the bundles by 5s: ${countBy(5, f)}. ${r ? `Then count on the single marks: ${ones}. ` : ''}That makes <b>${n}</b>.`;
}

/** Reading a value when 1 icon = 2 (half icon = 1). */
function keyTwoWords(v) {
  const full = Math.floor(v / 2);
  if (v % 2 === 0) return `${full} icons. Count by 2s: ${countBy(2, full)}. That is <b>${v}</b>.`;
  return `${full} whole icons = ${full * 2}${full ? ` (${countBy(2, full)})` : ''}. The half icon is 1 more. ${full * 2} + 1 = <b>${v}</b>.`;
}

const tallyTable = (s) => V.table(['Choice', 'Tally'], s.rows.map((r) => [r.label, V.tally(r.value)]));
const labelled = (name, visual) => `<div>${V.caption(name)}${visual}</div>`;

/* ---------- chapter ---------- */

export default {
  id: 'data',
  title: 'Data & Graphs',
  strand: 'statistics',
  icon: '📊',
  blurb: 'Read tallies, tables and picture graphs, then answer tricky questions.',
  learn: [
    {
      title: 'Tally marks',
      text: 'Each mark is 1. The fifth mark crosses the other four to make a bundle of 5. Count by 5s, then count on.',
      visual: V.tally(13)
    },
    {
      title: 'Picture graphs',
      text: 'Each row is one choice. Read the key, then count the icons. The longest row is the most popular.',
      visual: V.pictureGraph({ rows: [{ label: '🐶 Dog', value: 5 }, { label: '🐱 Cat', value: 3 }, { label: '🐟 Fish', value: 4 }], icon: '😀', key: 1, title: 'Favourite pet' })
    },
    {
      title: 'When 1 icon = 2',
      text: 'Count the icons by 2s. Half an icon means 1 more.',
      visual: V.pictureGraph({ rows: [{ label: '⚽ Soccer', value: 6 }, { label: '🏏 Cricket', value: 3 }], icon: '⭐', key: 2, title: 'Favourite sport' })
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Count tally marks',
      gen: () => {
        const t = rand(1, 3);
        if (t === 1) {
          const n = rand(3, 19);
          return {
            prompt: 'How many tally marks?',
            visual: V.tally(n),
            input: { kind: 'number', answer: n },
            hint: 'A bundle with a line across is 5. Count the bundles by 5s, then count on.',
            explain: tallyWords(n)
          };
        }
        if (t === 2) {
          const n = rand(4, 18);
          const opts = numberOptions(n, { count: 3, min: 1, max: 24, offsets: [-5, -1, 1, 5] });
          return {
            prompt: `Which tally shows ${B(n)}?`,
            input: { kind: 'choice', options: opts.map((o) => ({ label: V.tally(o.value), value: o.value })), answer: n },
            hint: `How many bundles of 5 fit into ${n}? How many single marks are left?`,
            explain: `${n} is ${Math.floor(n / 5)} bundle${Math.floor(n / 5) === 1 ? '' : 's'} of 5 and ${n % 5} more, so it is <b>the tally with ${Math.floor(n / 5)} bundle${Math.floor(n / 5) === 1 ? '' : 's'} and ${n % 5} single mark${n % 5 === 1 ? '' : 's'}</b>.`
          };
        }
        const n = rand(11, 20);
        return {
          prompt: 'Count the tally marks. Build the number with tens and ones.',
          visual: V.tally(n),
          input: { kind: 'tens-ones', answer: n },
          hint: 'Two bundles of 5 make one ten.',
          explain: `${tallyWords(n)} That is ${Math.floor(n / 10)} ten and ${n % 10} ones.`
        };
      }
    },
    /* 2 */
    {
      title: 'Read a picture graph',
      gen: () => {
        const s = survey(rand(3, 4), 1, 9);
        const r = pick(s.rows);
        const t = rand(1, 3);
        if (t === 1) {
          return {
            prompt: `How many children chose ${B(r.label)}?`,
            visual: graph(s),
            input: { kind: 'number', answer: r.value },
            hint: 'Find that row. The key says each icon is 1 child.',
            explain: `The ${r.label} row has ${r.value} icons. Each icon is 1, so <b>${r.value}</b> children.`
          };
        }
        if (t === 2) {
          return {
            prompt: `Which choice got ${B(r.value)} votes?`,
            visual: graph(s),
            input: { kind: 'choice', options: labelOpts(s.rows), answer: r.label, columns: 2 },
            hint: `Count the icons in each row. Which row has exactly ${r.value}?`,
            explain: `The ${r.label} row has ${r.value} icons, so the answer is <b>${r.label}</b>.`
          };
        }
        return {
          prompt: `Show the votes for ${B(r.label)} on the number line.`,
          visual: graph(s),
          input: { kind: 'line', min: 0, max: 10, step: 1, labelEvery: 5, answer: r.value },
          hint: 'Count the icons in that row first.',
          explain: `There are ${r.value} icons in the ${r.label} row, so tap <b>${r.value}</b>.`
        };
      }
    },
    /* 3 */
    {
      title: 'Most and least',
      gen: () => {
        const s = survey(4, 1, 10);
        const sorted = [...s.rows].sort((a, b) => a.value - b.value);
        const t = rand(1, 4);
        if (t <= 2) {
          const most = t === 1;
          const ans = most ? sorted[3] : sorted[0];
          return {
            prompt: `Which was the ${most ? '<b>most</b>' : '<b>least</b>'} popular?`,
            visual: graph(s),
            input: { kind: 'choice', options: labelOpts(s.rows), answer: ans.label, columns: 2 },
            hint: most ? 'Look for the longest row of icons.' : 'Look for the shortest row of icons.',
            explain: `${ans.label} has ${ans.value} icons. That is the ${most ? 'longest' : 'shortest'} row, so it is <b>${ans.label}</b>.`
          };
        }
        const asc = t === 3;
        const list = (asc ? sorted : [...sorted].reverse()).map((r) => `${r.label} (${r.value})`).join(', ');
        return {
          prompt: asc ? 'Tap from <b>fewest</b> to <b>most</b> votes.' : 'Tap from <b>most</b> to <b>fewest</b> votes.',
          visual: graph(s),
          input: { kind: 'order', items: s.rows.map((r) => ({ label: r.label, value: r.value })), direction: asc ? 'asc' : 'desc' },
          hint: asc ? 'Start with the shortest row.' : 'Start with the longest row.',
          explain: `Count each row: <b>${list}</b>.`
        };
      }
    },
    /* 4 */
    {
      title: 'How many more?',
      gen: () => {
        const s = survey(4, 2, 12);
        const [x, y] = sample(s.rows, 2);
        const big = x.value > y.value ? x : y;
        const small = big === x ? y : x;
        const d = big.value - small.value;
        const why = `${big.label} has ${big.value} and ${small.label} has ${small.value}. ${big.value} − ${small.value} = ${d}.`;
        const t = rand(1, 3);
        if (t === 1) {
          return {
            prompt: `How many more chose ${B(big.label)} than ${B(small.label)}?`,
            visual: graph(s),
            input: { kind: 'number', answer: d },
            hint: 'Line up the two rows. How many icons stick out past the shorter row?',
            explain: `${why} So <b>${d}</b> more.`
          };
        }
        if (t === 2) {
          return {
            prompt: `How many fewer chose ${B(small.label)} than ${B(big.label)}?`,
            visual: graph(s),
            input: { kind: 'choice', options: numberOptions(d, { min: 0, max: 12, offsets: [-2, -1, 1, 2, 3] }), answer: d, columns: 4 },
            hint: 'Count on from the smaller number to the bigger number.',
            explain: `${why} So <b>${d}</b> fewer.`
          };
        }
        return {
          prompt: `Which got ${B(d)} more votes than ${B(small.label)}?`,
          visual: graph(s),
          input: { kind: 'choice', options: labelOpts(s.rows.filter((r) => r !== small)), answer: big.label, columns: 3 },
          hint: `${small.label} has ${small.value}. What is ${small.value} + ${d}?`,
          explain: `${small.value} + ${d} = ${big.value}. The row with ${big.value} is <b>${big.label}</b>.`
        };
      }
    },
    /* 5 */
    {
      title: 'Find the total',
      gen: () => {
        const s = survey(rand(3, 4), 2, 9, { distinct: false });
        const vals = s.rows.map((r) => r.value);
        const total = sum(vals);
        const t = rand(1, 3);
        if (t === 1) {
          return {
            prompt: 'How many votes altogether?',
            visual: graph(s),
            input: { kind: 'number', answer: total },
            hint: 'Count each row, then add. Can you make a ten first?',
            explain: `${vals.join(' + ')} = <b>${total}</b>.`
          };
        }
        if (t === 2) {
          return {
            prompt: 'How many children voted? Build the total.',
            visual: V.table(['Choice', 'Votes'], s.rows.map((r) => [r.label, r.value])),
            input: { kind: 'tens-ones', answer: total },
            hint: 'Add the numbers in the votes column.',
            explain: `${vals.join(' + ')} = <b>${total}</b>.`
          };
        }
        const [a, b] = sample(s.rows, 2);
        return {
          prompt: `How many chose ${B(a.label)} or ${B(b.label)}?`,
          visual: graph(s),
          input: { kind: 'number', answer: a.value + b.value },
          hint: 'Count both rows, then add them together.',
          explain: `${a.label} has ${a.value} and ${b.label} has ${b.value}. ${a.value} + ${b.value} = <b>${a.value + b.value}</b>.`
        };
      }
    },
    /* 6 */
    {
      title: 'Key: 1 icon = 2',
      gen: () => {
        const s = survey(4, 2, 16, { filter: (v) => v % 2 === 0 });
        const r = pick(s.rows);
        const t = rand(1, 4);
        if (t === 1) {
          return {
            prompt: `Each ${s.icon} = 2. How many chose ${B(r.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: r.value },
            hint: 'Check the key. Count the icons by 2s.',
            explain: keyTwoWords(r.value)
          };
        }
        if (t === 2) {
          const [x, y] = sample(s.rows, 2);
          const big = x.value > y.value ? x : y;
          const small = big === x ? y : x;
          const d = big.value - small.value;
          return {
            prompt: `How many more chose ${B(big.label)} than ${B(small.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: d },
            hint: 'Work out each number using the key first, then subtract.',
            explain: `${big.label}: ${big.value / 2} icons = ${big.value}. ${small.label}: ${small.value / 2} icons = ${small.value}. ${big.value} − ${small.value} = <b>${d}</b>.`
          };
        }
        if (t === 3) {
          const m = 2 * rand(3, 10);
          return {
            prompt: `Key: ${s.icon} = 2. How many ${s.icon} are needed to show ${B(m)} children?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: m / 2 },
            hint: `Count by 2s until you reach ${m}. How many 2s did you count?`,
            explain: `Count by 2s: ${countBy(2, m / 2)}. That is <b>${m / 2}</b> icons.`
          };
        }
        return {
          prompt: `Each ${s.icon} = 2. Which choice got ${B(r.value)} votes?`,
          visual: graph(s, 2),
          input: { kind: 'choice', options: labelOpts(s.rows), answer: r.label, columns: 2 },
          hint: `How many icons make ${r.value} when each icon is 2?`,
          explain: `${r.value} is ${r.value / 2} lots of 2, so look for ${r.value / 2} icons: <b>${r.label}</b>.`
        };
      }
    },
    /* 7 */
    {
      title: 'Half icons',
      gen: () => {
        let s;
        do s = survey(4, 1, 15); while (!s.rows.some((r) => r.value % 2 === 1));
        const odd = pick(s.rows.filter((r) => r.value % 2 === 1));
        const t = rand(1, 4);
        if (t === 1) {
          return {
            prompt: `Each ${s.icon} = 2. How many chose ${B(odd.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: odd.value },
            hint: 'Count the whole icons by 2s. What is half of 2?',
            explain: keyTwoWords(odd.value)
          };
        }
        if (t === 2) {
          const other = pick(s.rows.filter((r) => r !== odd));
          const big = other.value > odd.value ? other : odd;
          const small = big === other ? odd : other;
          const d = big.value - small.value;
          return {
            prompt: `How many more chose ${B(big.label)} than ${B(small.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: d },
            hint: 'Turn each row into a number first. Remember: half an icon is 1.',
            explain: `${big.label} = ${big.value}, ${small.label} = ${small.value}. ${big.value} − ${small.value} = <b>${d}</b>.`
          };
        }
        if (t === 3) {
          const other = pick(s.rows.filter((r) => r !== odd));
          const tot = odd.value + other.value;
          return {
            prompt: `How many chose ${B(odd.label)} or ${B(other.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'choice', options: numberOptions(tot, { min: 1, max: 40, offsets: [-2, -1, 1, 2] }), answer: tot, columns: 4 },
            hint: 'Work out each row using the key, then add.',
            explain: `${odd.label} = ${odd.value} and ${other.label} = ${other.value}. ${odd.value} + ${other.value} = <b>${tot}</b>.`
          };
        }
        const m = 2 * rand(2, 8) + 1;
        const k = (m - 1) / 2;
        const opts = [`${k}½`, `${k + 1}½`, `${m}`, `${k}`].map((v) => ({ label: `${v} ${s.icon}`, value: v }));
        return {
          prompt: `Key: ${s.icon} = 2. How do you show ${B(m)}?`,
          visual: V.pictureGraph({ rows: [{ label: 'Example', value: 5 }], icon: s.icon, key: 2 }),
          input: { kind: 'choice', options: opts, answer: `${k}½`, columns: 2 },
          hint: `How many 2s fit into ${m}? What is left over?`,
          explain: `${m} = ${k} twos and 1 more. ${k} whole icons and a half icon: <b>${k}½ ${s.icon}</b>.`
        };
      }
    },
    /* 8 */
    {
      title: 'Tallies vs tables',
      gen: () => {
        const t = rand(1, 4);
        if (t <= 2) {
          const s = survey(3, 4, 19);
          const [x, y] = sample(s.rows, 2);
          const big = x.value > y.value ? x : y;
          const small = big === x ? y : x;
          if (t === 1) {
            const d = big.value - small.value;
            return {
              prompt: `How many more tallies for ${B(big.label)} than ${B(small.label)}?`,
              visual: tallyTable(s),
              input: { kind: 'number', answer: d },
              hint: 'Count each tally by 5s, then find the difference.',
              explain: `${big.label} has ${big.value} and ${small.label} has ${small.value}. ${big.value} − ${small.value} = <b>${d}</b>.`
            };
          }
          const tot = big.value + small.value;
          return {
            prompt: `How many tallies for ${B(big.label)} and ${B(small.label)} together?`,
            visual: tallyTable(s),
            input: { kind: 'tens-ones', answer: tot },
            hint: 'Count each tally by 5s, then add.',
            explain: `${big.value} + ${small.value} = <b>${tot}</b>.`
          };
        }
        // two classes: one tally table, one number table
        const base = pick(SURVEYS);
        const items = sample(base.items, 3);
        const aVals = sample(range(3, 16), 3);
        const bVals = items.map((_, i) => {
          let v;
          do v = rand(3, 16); while (v === aVals[i]);
          return v;
        });
        const sA = { rows: items.map((label, i) => ({ label, value: aVals[i] })) };
        const tableB = V.table(['Choice', 'Votes'], items.map((label, i) => [label, bVals[i]]));
        const visual = V.row(labelled('Class A', tallyTable(sA)), labelled('Class B', tableB));
        const i = rand(0, 2);
        const a = aVals[i];
        const b = bVals[i];
        if (t === 3) {
          return {
            prompt: `How many votes for ${B(items[i])} in both classes?`,
            visual,
            input: { kind: 'number', answer: a + b },
            hint: 'Count the tally for Class A, read the table for Class B, then add.',
            explain: `Class A: ${a}. Class B: ${b}. ${a} + ${b} = <b>${a + b}</b>.`
          };
        }
        const w = a > b ? 'A' : 'B';
        const l = w === 'A' ? 'B' : 'A';
        const d = Math.abs(a - b);
        return {
          prompt: `How many more votes did ${B(items[i])} get in Class ${w} than in Class ${l}?`,
          visual,
          input: { kind: 'number', answer: d },
          hint: 'Find both numbers first. Then count on from the smaller one.',
          explain: `Class A: ${a}. Class B: ${b}. ${Math.max(a, b)} − ${Math.min(a, b)} = <b>${d}</b>.`
        };
      }
    },
    /* 9 */
    {
      title: 'Find the missing row',
      gen: () => {
        const t = rand(1, 3);
        if (t === 1) {
          const s = survey(4, 2, 15);
          const total = sum(s.rows.map((r) => r.value));
          const hid = pick(s.rows);
          const known = s.rows.filter((r) => r !== hid).map((r) => r.value);
          return {
            prompt: `${total} children voted. How many chose ${B(hid.label)}?`,
            visual: V.table(['Choice', 'Votes'], [...s.rows.map((r) => [r.label, r === hid ? '❓' : r.value]), ['<b>Total</b>', `<b>${total}</b>`]]),
            input: { kind: 'number', answer: hid.value },
            hint: 'Add the votes you know. How far is that from the total?',
            explain: `${known.join(' + ')} = ${sum(known)}. ${total} − ${sum(known)} = <b>${hid.value}</b>.`
          };
        }
        if (t === 2) {
          const s = survey(3, 3, 18);
          const total = sum(s.rows.map((r) => r.value));
          const [a, b, c] = s.rows;
          return {
            prompt: 'Fill in the missing number of votes.',
            visual: V.table(['Choice', 'Tally'], [[a.label, V.tally(a.value)], [b.label, V.tally(b.value)], [c.label, '❓'], ['<b>Total</b>', `<b>${total}</b>`]]),
            input: { kind: 'blanks', parts: [a.value, '+', b.value, '+', null, '=', total], answers: [c.value] },
            hint: 'Count the tallies you can see. What must be added to make the total?',
            explain: `${a.value} + ${b.value} = ${a.value + b.value}. ${total} − ${a.value + b.value} = <b>${c.value}</b>.`
          };
        }
        const s = survey(4, 2, 12, { filter: (v) => v % 2 === 0 });
        const total = sum(s.rows.map((r) => r.value));
        const hid = pick(s.rows);
        const known = s.rows.filter((r) => r !== hid).map((r) => r.value);
        const rows = s.rows.map((r) => (r === hid ? { label: `${r.label} ❓`, value: 0 } : r));
        return {
          prompt: `${total} children voted. How many chose ${B(hid.label)}?`,
          visual: graph(s, 2, rows),
          input: { kind: 'number', answer: hid.value },
          hint: 'Use the key to find each row you can see. Add them, then compare with the total.',
          explain: `The rows you can see: ${known.join(' + ')} = ${sum(known)}. ${total} − ${sum(known)} = <b>${hid.value}</b>.`
        };
      }
    },
    /* 10 */
    {
      title: 'Graph challenges',
      gen: () => {
        const s = survey(4, 2, 16);
        const t = rand(1, 3);
        if (t === 1) {
          let a;
          let b;
          let c;
          do [a, b, c] = sample(s.rows, 3); while (a.value + b.value <= c.value);
          const ans = a.value + b.value - c.value;
          return {
            prompt: `How many more chose ${B(a.label)} and ${B(b.label)} together than ${B(c.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: ans },
            hint: 'Step 1: add the first two rows. Step 2: compare with the third row.',
            explain: `${a.value} + ${b.value} = ${a.value + b.value}. ${a.value + b.value} − ${c.value} = <b>${ans}</b>.`
          };
        }
        if (t === 2) {
          const [p, q] = sample(s.rows, 2);
          const x = p.value < q.value ? p : q;
          const y = x === p ? q : p;
          const k = y.value - x.value + rand(1, 4);
          const ans = x.value + k - y.value;
          return {
            prompt: `If ${k} more children choose ${B(x.label)}, how many more will it have than ${B(y.label)}?`,
            visual: graph(s, 2),
            input: { kind: 'number', answer: ans },
            hint: `First find the new number for ${x.label}. Then compare.`,
            explain: `${x.label}: ${x.value} + ${k} = ${x.value + k}. ${y.label} has ${y.value}. ${x.value + k} − ${y.value} = <b>${ans}</b>.`
          };
        }
        const r = pick(s.rows);
        const others = s.rows.filter((o) => o !== r).map((o) => o.value);
        const ans = sum(others);
        return {
          prompt: `How many children did <b>not</b> choose ${B(r.label)}?`,
          visual: graph(s, 2),
          input: { kind: 'tens-ones', answer: ans },
          hint: `Which rows are not ${r.label}? Add only those.`,
          explain: `The other rows: ${others.join(' + ')} = <b>${ans}</b>.`
        };
      }
    }
  ]
};
