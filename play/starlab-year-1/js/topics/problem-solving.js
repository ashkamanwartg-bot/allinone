import { rand, pick, shuffle, numberOptions, money, timeWords, addMinutes, chance, NAMES, EMOJI } from '../util.js';
import * as V from '../visuals.js';

const mix = (...gens) => () => pick(gens)();

export default {
  id: 'problem-solving',
  title: 'Problem Solving',
  strand: 'problem',
  icon: '🧩',
  blurb: 'Solve real-life maths stories across numbers, money, time and measurement.',
  learn: [
    {
      title: 'Spot the maths clue',
      text: 'Read for what happens: joining together (+), taking away or comparing (−), or equal groups.',
      visual: V.groups([4, 4, 4], '🧁', { labels: ['Box 1', 'Box 2', 'Box 3'] })
    },
    {
      title: 'Draw or jot it down',
      text: 'Tap the ✏️ Working-out button any time to sketch pictures, tallies or jumps.',
      visual: V.numberLine({ min: 0, max: 20, labelEvery: 5, jumps: [{ from: 8, to: 15, label: '+7' }] })
    },
    {
      title: 'Two-step stories',
      text: 'Find the first answer, keep it safe in your head (or on the pad), then do step two!',
      visual: V.tags([{ item: '🍎', cents: 30 }, { item: '🧁', cents: 50 }])
    }
  ],
  levels: [
    /* 1 — One-step stories to 20 */
    {
      title: 'One-Step Stories',
      gen: mix(
        () => {
          const name = pick(NAMES);
          const a = rand(6, 12);
          const b = rand(3, 8);
          const item = pick(EMOJI.fruit);
          return {
            prompt: `${name} picked <b>${a}</b> ${item} in the morning and <b>${b}</b> ${item} after lunch. How many ${item} altogether?`,
            visual: V.tenFrames([a, b]),
            input: { kind: 'number', answer: a + b },
            hint: `Start at ${a} and count on ${b}, or fill 10 first!`,
            explain: `${a} + ${b} = <b>${a + b}</b>.`
          };
        },
        () => {
          const name = pick(NAMES);
          const total = rand(11, 19);
          const ate = rand(3, 8);
          const item = pick(EMOJI.food);
          return {
            prompt: `There were <b>${total}</b> ${item} on a plate. ${name} ate <b>${ate}</b>. How many are left?`,
            visual: V.objects(total, item, { crossed: ate }),
            input: { kind: 'choice', options: numberOptions(total - ate, { min: 1, max: 20 }), answer: total - ate },
            hint: `Take ${ate} away from ${total}.`,
            explain: `${total} − ${ate} = <b>${total - ate}</b> left.`
          };
        }
      )
    },

    /* 2 — Comparison & missing-part stories */
    {
      title: 'Compare & Missing Parts',
      gen: mix(
        () => {
          const [n1, n2] = shuffle(NAMES).slice(0, 2);
          const big = rand(11, 20);
          const small = rand(4, big - 3);
          return {
            prompt: `${n1} read <b>${big}</b> pages and ${n2} read <b>${small}</b> pages. How many <b>more</b> pages did ${n1} read?`,
            visual: V.bars([{ label: '📘', length: Math.min(big, 14), color: 'blue' }, { label: '📗', length: Math.min(small, 14), color: 'green' }]),
            input: { kind: 'number', answer: big - small },
            hint: `Find the difference between ${big} and ${small}: ${big} − ${small}.`,
            explain: `${big} − ${small} = <b>${big - small}</b> more pages.`
          };
        },
        () => {
          const name = pick(NAMES);
          const goal = rand(15, 25);
          const have = rand(6, goal - 4);
          return {
            prompt: `${name} needs <b>${goal}</b> stars for a certificate and already has <b>${have}</b>. How many more stars are needed?`,
            visual: V.numberLine({ min: 0, max: goal, step: 5, labelEvery: 5, marks: [{ at: have, label: '⭐', color: 'yellow' }] }),
            input: { kind: 'choice', options: numberOptions(goal - have, { min: 2, max: 30, extra: [goal + have] }), answer: goal - have },
            hint: `Count up from ${have} to ${goal}!`,
            explain: `${goal} − ${have} = <b>${goal - have}</b> more stars.`
          };
        }
      )
    },

    /* 3 — Equal groups & sharing stories */
    {
      title: 'Groups & Fair Shares',
      gen: mix(
        () => {
          const vehicles = [
            { name: 'bicycles', icon: '🚲', wheels: 2, maxG: 7 },
            { name: 'tricycles', icon: '🛺', wheels: 3, maxG: 6 },
            { name: 'cars', icon: '🚗', wheels: 4, maxG: 5 },
            { name: 'starfish (5 arms)', icon: '⭐', wheels: 5, maxG: 5 }
          ];
          const v = pick(vehicles);
          const count = rand(3, v.maxG);
          return {
            prompt: `There are <b>${count}</b> ${v.name}. Each has <b>${v.wheels}</b> ${v.wheels === 5 ? 'arms' : 'wheels'}. How many in total?`,
            visual: V.groups(Array(count).fill(v.wheels), v.icon),
            input: { kind: 'number', answer: count * v.wheels },
            hint: `Add ${v.wheels} together ${count} times (skip count by ${v.wheels}s).`,
            explain: `${count} groups of ${v.wheels} = <b>${count * v.wheels}</b>.`
          };
        },
        () => {
          const kids = pick([2, 3, 4, 5]);
          const each = rand(2, 6);
          const total = kids * each;
          const item = pick(['🍓', '🍪', '🥟', '🍒']);
          return {
            prompt: `Share <b>${total}</b> ${item} equally among <b>${kids}</b> children. How many does each child get?`,
            visual: V.objects(total, item, { perRow: Math.max(5, each) }),
            input: { kind: 'choice', options: numberOptions(each, { min: 1, max: 15, extra: [total - kids] }), answer: each },
            hint: `Deal them into ${kids} equal groups — how many land in 1 group?`,
            explain: `${total} shared equally into ${kids} groups gives <b>${each}</b> each.`
          };
        }
      )
    },

    /* 4 — Fractions in real life */
    {
      title: 'Halves & Quarters Stories',
      gen: mix(
        () => {
          const q = rand(2, 5);
          const total = q * 4;
          const name = pick(NAMES);
          return {
            prompt: `${name} baked <b>${total}</b> biscuits and put <b>one quarter</b> of them in a lunchbox. Colour one quarter of the biscuits!`,
            input: { kind: 'shade', shape: 'set', parts: total, answer: q, emoji: '🍪' },
            hint: 'Halve the biscuits first, then halve again to find one quarter!',
            explain: `Half of ${total} is ${q * 2}, and half again is <b>${q}</b> biscuits.`
          };
        },
        () => {
          const half = rand(6, 15);
          const total = half * 2;
          const name = pick(NAMES);
          return {
            prompt: `${name} gave <b>half</b> of a packet of stickers to a friend. The friend got <b>${half}</b> stickers. How many stickers were in the <b>whole</b> packet?`,
            visual: V.groups([half, half], '⭐', { labels: ['Friend (half)', 'Other half'] }),
            input: { kind: 'number', answer: total },
            hint: `If one half is ${half}, the other half is also ${half}!`,
            explain: `Two halves make a whole: ${half} + ${half} = <b>${total}</b> stickers.`
          };
        }
      )
    },

    /* 5 — Canteen & pocket money */
    {
      title: 'Canteen Money Stories',
      gen: mix(
        () => {
          const p1 = pick([20, 30, 40, 50]);
          const p2 = pick([15, 20, 25, 35, 50]);
          const [i1, i2] = shuffle(['🍎', '🧁', '🥨', '🧃', '🍌']).slice(0, 2);
          const sum = p1 + p2;
          return {
            prompt: `Buy ${i1} for <b>${money(p1)}</b> and ${i2} for <b>${money(p2)}</b>. Tap coins to make the exact total!`,
            visual: V.tags([{ item: i1, cents: p1 }, { item: i2, cents: p2 }]),
            input: { kind: 'coins', target: sum, coins: [5, 10, 20, 50, 100] },
            hint: `First add ${p1}c + ${p2}c = ${sum}c, then build ${money(sum)} with coins.`,
            explain: `${money(p1)} + ${money(p2)} = <b>${money(sum)}</b>.`
          };
        },
        () => {
          const price = pick([35, 45, 55, 65, 70, 75, 80, 85]);
          const change = 100 - price;
          const item = pick(['🧁', '🧃', '🍎', '🥪']);
          return {
            prompt: `You pay with a <b>$1</b> coin for ${item} costing <b>${price}c</b>. How many cents change do you get?`,
            visual: V.row(V.coin(100), V.tags([{ item, cents: price }])),
            input: { kind: 'number', answer: change, suffix: 'c' },
            hint: `$1 is 100c. Count up from ${price}c to 100c!`,
            explain: `100c − ${price}c = <b>${change}c</b> change.`
          };
        }
      )
    },

    /* 6 — Time & calendar stories */
    {
      title: 'Clock & Calendar Stories',
      gen: mix(
        () => {
          const startH = rand(1, 10);
          const startM = pick([0, 30]);
          const durMins = pick([30, 60, 90]);
          const end = addMinutes(startH, startM, durMins);
          const durText = durMins === 30 ? 'half an hour' : durMins === 60 ? '1 hour' : '1 hour and a half';
          return {
            prompt: `Swimming starts at <b>${timeWords(startH, startM)}</b> and lasts for <b>${durText}</b>. Set the clock to the finish time!`,
            visual: V.clock(startH, startM, { size: 190 }),
            input: { kind: 'clock', hour: end.h, minute: end.m, step: 30 },
            hint: `Move forward ${durText} from ${timeWords(startH, startM)}.`,
            explain: `${durText} after ${timeWords(startH, startM)} is <b>${timeWords(end.h, end.m)}</b>.`
          };
        },
        () => {
          const startDate = rand(2, 14);
          const weeks = pick([1, 2]);
          const extra = rand(1, 3);
          const ans = startDate + weeks * 7 + extra;
          return {
            prompt: `Today is <b>May ${startDate}</b>. Camp is in <b>${weeks === 1 ? '1 week' : '2 weeks'} and ${extra} days</b>. What date in May is camp?`,
            visual: V.calendar({ month: 'May', startDay: 1, days: 31, highlight: [startDate] }),
            input: { kind: 'number', answer: ans },
            hint: `Each week jumps +7 days (straight down one row on the calendar!), then count ${extra} more days.`,
            explain: `${startDate} + ${weeks * 7} + ${extra} = <b>May ${ans}</b>.`
          };
        }
      )
    },

    /* 7 — Measurement & balance stories */
    {
      title: 'Measure & Balance Stories',
      gen: mix(
        () => {
          const start = rand(2, 5);
          const len1 = rand(5, 9);
          const cut = rand(2, len1 - 2);
          return {
            prompt: `Look at the ribbon on the ruler. If you snip off <b>${cut} cm</b>, how many <b>cm</b> will be left?`,
            visual: V.ruler({ start, length: len1, max: 15, item: 'ribbon', color: 'pink' }),
            input: { kind: 'number', answer: len1 - cut, suffix: ' cm' },
            hint: `Careful: the ribbon starts at ${start} cm, not 0! Find its length first, then subtract ${cut} cm.`,
            explain: `Ribbon length = ${start + len1} − ${start} = ${len1} cm. After cutting ${cut} cm, ${len1} − ${cut} = <b>${len1 - cut} cm</b>.`
          };
        },
        () => {
          const perApple = rand(2, 4);
          const apples = rand(2, 4);
          return {
            prompt: `<b>1 🍎</b> balances <b>${perApple} 🧱</b> blocks. How many 🧱 blocks are needed to balance <b>${apples} 🍎</b>?`,
            visual: V.balance({ left: '🍎', right: '🧱'.repeat(perApple), tilt: 0 }),
            input: { kind: 'choice', options: numberOptions(perApple * apples, { min: 2, max: 20, extra: [perApple + apples] }), answer: perApple * apples },
            hint: `Each apple needs ${perApple} blocks — add ${perApple} together ${apples} times!`,
            explain: `${apples} apples × ${perApple} blocks = <b>${perApple * apples}</b> blocks.`
          };
        }
      )
    },

    /* 8 — Two-step add & subtract stories */
    {
      title: 'Two-Step Number Stories',
      gen: mix(
        () => {
          const [n1, n2] = shuffle(NAMES).slice(0, 2);
          const a = rand(12, 24);
          const diff = rand(4, 11);
          const b = a - diff;
          const total = a + b;
          return {
            prompt: `${n1} has <b>${a}</b> marbles. ${n2} has <b>${diff} fewer</b> than ${n1}. How many marbles do they have <b>altogether</b>?`,
            visual: V.bars([{ label: '🔵', length: 10, color: 'blue' }, { label: '🟢', length: 7, color: 'green' }]),
            input: { kind: 'number', answer: total },
            hint: `Step 1: find ${n2}'s marbles (${a} − ${diff}). Step 2: add ${n1}'s and ${n2}'s marbles!`,
            explain: `${n2} has ${a} − ${diff} = ${b}. Together they have ${a} + ${b} = <b>${total}</b> marbles.`
          };
        },
        () => {
          const onBus = rand(18, 34);
          const off = rand(6, 13);
          const on = rand(8, 17);
          const end = onBus - off + on;
          return {
            prompt: `A bus carries <b>${onBus}</b> people. At the station, <b>${off} get off</b> and <b>${on} get on</b>. How many people are on the bus now?`,
            visual: V.bigText(`${onBus} − ${off} + ${on} = ?`),
            input: { kind: 'choice', options: numberOptions(end, { min: 10, max: 65, extra: [onBus - off, onBus + off - on] }), answer: end },
            hint: `First work out ${onBus} − ${off}, then add ${on}.`,
            explain: `${onBus} − ${off} = ${onBus - off}, and ${onBus - off} + ${on} = <b>${end}</b> people.`
          };
        }
      )
    },

    /* 9 — Multi-step money & fraction stories */
    {
      title: 'Two-Step Money & Fractions',
      gen: mix(
        () => {
          const qty = pick([2, 3, 4]);
          const price = pick([20, 30, 40]);
          const paid = 200;
          const cost = qty * price;
          const change = paid - cost;
          return {
            prompt: `You buy <b>${qty}</b> pears at <b>${price}c each</b> and pay with a <b>$2</b> coin. Tap coins to show your <b>change</b>!`,
            visual: V.row(V.coin(200), V.tags([{ item: '🍐', cents: price }])),
            input: { kind: 'coins', target: change, coins: [10, 20, 50, 100] },
            hint: `Step 1: ${qty} pears cost ${cost}c. Step 2: $2 is 200c, so subtract ${cost}c from 200c!`,
            explain: `Cost = ${qty} × ${price}c = ${cost}c. Change from 200c = 200c − ${cost}c = <b>${money(change)}</b>.`
          };
        },
        () => {
          const unit = rand(2, 5);
          const total = unit * 4;
          const afterQuarter = total - unit; // 3 * unit (even when unit is even! Wait: make unit even so half of remainder is whole!)
          const evenUnit = pick([2, 4, 6]);
          const tot = evenUnit * 4; // 8, 16, 24
          const left1 = tot - evenUnit; // 6, 12, 18
          const left2 = left1 / 2; // 3, 6, 9
          const [n1, n2] = shuffle(NAMES).slice(0, 2);
          return {
            prompt: `A punnet holds <b>${tot}</b> strawberries. ${n1} eats <b>one quarter</b> of them, then ${n2} eats <b>half of what is left</b>. How many strawberries remain?`,
            visual: V.objects(tot, '🍓', { perRow: evenUnit * 2 }),
            input: { kind: 'number', answer: left2 },
            hint: `One quarter of ${tot} is ${evenUnit}, leaving ${left1}. Now halve ${left1}!`,
            explain: `1/4 of ${tot} = ${evenUnit} eaten (${left1} left). Half of ${left1} = ${left2} eaten, leaving <b>${left2}</b> strawberries.`
          };
        }
      )
    },

    /* 10 — Multi-strand master challenges */
    {
      title: 'Multi-Strand Master Stories',
      gen: mix(
        () => {
          const rows = rand(3, 5);
          const cols = rand(4, 6);
          const eaten = rand(3, 8);
          const extra = rand(2, 5);
          const ans = rows * cols - eaten + extra;
          return {
            prompt: `A tray has <b>${rows} rows of ${cols}</b> cupcakes. Guests eat <b>${eaten}</b>, then Mum adds <b>${extra}</b> fresh ones. How many cupcakes are on the tray now?`,
            visual: V.array(rows, cols, '🧁'),
            input: { kind: 'number', answer: ans },
            hint: `First find the full tray (${rows} groups of ${cols}), subtract ${eaten}, then add ${extra}.`,
            explain: `${rows} × ${cols} = ${rows * cols}. Then ${rows * cols} − ${eaten} + ${extra} = <b>${ans}</b> cupcakes.`
          };
        },
        () => {
          const mon = pick([4, 6, 8]);
          const tue = pick([5, 7, 9]);
          const wed = pick([4, 6]);
          const thu = pick([6, 8, 10]);
          const total = mon + tue + wed + thu;
          return {
            prompt: `The class read <b>${total}</b> books from Monday to Thursday. Look at Monday–Wednesday in the graph (Key: 📘 = 2 books). How many books were read on <b>Thursday</b>?`,
            visual: V.pictureGraph({
              title: 'Books Read (Mon–Wed)',
              icon: '📘',
              key: 2,
              rows: [
                { label: 'Mon', value: mon },
                { label: 'Tue', value: tue },
                { label: 'Wed', value: wed }
              ]
            }),
            input: { kind: 'choice', options: numberOptions(thu, { min: 2, max: 18, extra: [thu / 2] }), answer: thu },
            hint: 'Remember each full 📘 stands for 2 books and a half 📘 stands for 1 book! Add Mon + Tue + Wed, then subtract from the total.',
            explain: `Mon (${mon}) + Tue (${tue}) + Wed (${wed}) = ${mon + tue + wed}. Thursday = ${total} − ${mon + tue + wed} = <b>${thu}</b> books.`
          };
        }
      )
    }
  ]
};
