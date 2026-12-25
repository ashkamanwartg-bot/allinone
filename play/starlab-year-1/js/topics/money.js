import { rand, pick, shuffle, sample, numberOptions, money, NAMES } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const any = (...gens) => pick(gens)();
const ALL = [5, 10, 20, 50, 100, 200];
const SILVER = [5, 10, 20, 50];
const SHOP = ['🍎', '🍌', '🧃', '🍦', '🍪', '🧁', '✏️', '🎈', '🍭', '🥤', '🍩', '🧸'];
const letters = ['a', 'b', 'c', 'd'];
const yesNo = (yes) => ({ kind: 'choice', options: [{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }], answer: yes ? 'yes' : 'no', columns: 2 });
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const desc = (arr) => [...arr].sort((a, b) => b - a);
const price = (lo, hi) => 5 * rand(Math.ceil(lo / 5), Math.floor(hi / 5));
const coinWord = (c) => (c >= 100 ? `${money(c)} coin` : `${c} cent coin`);

/** Fewest Australian coins for an amount (greedy is optimal for this set). */
function fewest(cents) {
  const out = [];
  let left = cents;
  for (const c of desc(ALL)) {
    while (left >= c) { out.push(c); left -= c; }
  }
  return out;
}

/** Can `target` be made with exactly n coins from `set`? */
function reachExactly(target, n, set = ALL) {
  let reach = new Set([0]);
  for (let k = 0; k < n; k += 1) {
    const next = new Set();
    for (const v of reach) for (const c of set) if (v + c <= target) next.add(v + c);
    reach = next;
  }
  return reach.has(target);
}

/** Money-label options (values in cents). */
function moneyOptions(ans, count = 4) {
  const set = new Set([ans]);
  for (const d of shuffle([10, -10, 100, -100, 5, -5, 50, -50, 20])) {
    if (set.size >= count) break;
    if (ans + d > 0) set.add(ans + d);
  }
  return shuffle([...set]).map((v) => ({ label: money(v), value: v }));
}

/** Split one coin of a set into smaller coins (for "fewest coins" distractors). */
const SPLIT = { 200: [100, 100], 100: [50, 50], 50: [20, 20, 10], 20: [10, 10], 10: [5, 5] };
function splitOne(list) {
  const idx = list.findIndex((c) => SPLIT[c]);
  if (idx < 0) return null;
  const choices = list.map((c, i) => (SPLIT[c] ? i : -1)).filter((i) => i >= 0);
  const i = pick(choices.length ? choices : [idx]);
  return desc([...list.slice(0, i), ...SPLIT[list[i]], ...list.slice(i + 1)]);
}

/** Answer as number in cents if < 100, else a money choice. */
function centsOrChoice(ans) {
  return ans < 100 ? { kind: 'number', answer: ans, suffix: 'c' } : { kind: 'choice', options: moneyOptions(ans), answer: ans, columns: 2 };
}

/* ---------- chapter ---------- */

export default {
  id: 'money',
  title: 'Australian Money',
  strand: 'number',
  icon: '🪙',
  blurb: 'Know our coins, count money, pay, and work out change.',
  learn: [
    {
      title: 'Our coins',
      text: 'Silver coins are 5c, 10c, 20c and 50c. Gold coins are $1 and $2. 100 cents = $1.',
      visual: V.coins(ALL)
    },
    {
      title: 'Size is not value',
      text: 'The $2 coin is smaller than the $1 coin, but it is worth more! The 50c is the biggest coin.',
      visual: V.row(V.coin(200), V.caption('worth more than'), V.coin(100))
    },
    {
      title: 'Counting coins',
      text: 'Start with the biggest value and count on: 50c, 70c, 80c, 85c.',
      visual: V.coins([50, 20, 10, 5])
    }
  ],
  levels: [
    /* 1 */
    {
      title: 'Know your coins',
      gen: () =>
        any(
          () => {
            const c = pick(ALL);
            return {
              prompt: 'How much is this coin worth?',
              visual: V.coin(c, { scale: 5 }),
              input: c >= 100 ? { kind: 'number', answer: c / 100, prefix: '$' } : { kind: 'number', answer: c, suffix: 'c' },
              hint: 'Look at the number on the coin. Is it silver or gold?',
              explain: `This is the <b>${money(c)}</b> coin.`
            };
          },
          () => {
            const c = pick(ALL);
            const opts = shuffle([c, ...sample(ALL.filter((x) => x !== c), 3)]);
            return {
              prompt: `Which coin is <b>${money(c)}</b>?`,
              say: `Which coin is the ${coinWord(c)}?`,
              input: { kind: 'choice', options: opts.map((v) => ({ label: V.coin(v), value: v })), answer: c, columns: 4 },
              hint: 'Read the numbers on the coins carefully.',
              explain: `The coin marked ${money(c)} is the <b>${money(c)}</b> coin.`
            };
          },
          () => {
            const [a, b] = Math.random() < 0.35 ? shuffle([100, 200]) : sample(ALL, 2);
            const opts = [a, b];
            return {
              prompt: `Which is worth more: ${money(a)} or ${money(b)}?`,
              say: `Which is worth more, the ${coinWord(a)} or the ${coinWord(b)}?`,
              input: { kind: 'choice', options: opts.map((v) => ({ label: V.coin(v), value: v })), answer: Math.max(a, b), columns: 2 },
              hint: 'Do not look at the size. Look at the value.',
              explain: `${money(Math.max(a, b))} is more than ${money(Math.min(a, b))}, so <b>${money(Math.max(a, b))}</b>.${Math.max(a, b) === 200 && Math.min(a, b) === 100 ? ' The $2 coin is smaller but worth more!' : ''}`
            };
          }
        )
    },
    /* 2 */
    {
      title: 'Order the coins',
      gen: () =>
        any(
          () => {
            const n = rand(3, 5);
            const set = sample(ALL, n);
            const dir = pick(['asc', 'desc']);
            const sorted = dir === 'asc' ? [...set].sort((a, b) => a - b) : desc(set);
            return {
              prompt: dir === 'asc' ? 'Tap the coins from <b>least</b> to <b>most</b> value.' : 'Tap the coins from <b>most</b> to <b>least</b> value.',
              input: { kind: 'order', items: shuffle(set).map((v) => ({ label: V.coin(v), value: v })), direction: dir },
              hint: 'Silver coins are worth less than gold coins. Read each number.',
              explain: `In order: <b>${sorted.map(money).join(', ')}</b>.`
            };
          },
          () => {
            const set = sample(ALL, 4);
            const most = Math.random() < 0.5;
            const ans = most ? Math.max(...set) : Math.min(...set);
            return {
              prompt: `Which coin is worth the <b>${most ? 'most' : 'least'}</b>?`,
              input: { kind: 'choice', options: shuffle(set).map((v) => ({ label: V.coin(v), value: v })), answer: ans, columns: 4 },
              hint: 'Ignore how big the coin looks. Read its value.',
              explain: `The values are ${desc(set).map(money).join(', ')}. The ${most ? 'most' : 'least'} is <b>${money(ans)}</b>.`
            };
          }
        )
    },
    /* 3 */
    {
      title: 'Count the cents',
      gen: () =>
        any(
          () => {
            let list;
            do { list = Array.from({ length: rand(2, 5) }, () => pick(SILVER)); } while (sum(list) > 100);
            const tot = sum(list);
            const sorted = desc(list);
            let run = 0;
            const steps = sorted.map((c) => { run += c; return `${run}c`; });
            return {
              prompt: 'How much money is here?',
              visual: V.coins(shuffle(list)),
              input: { kind: 'number', answer: tot, suffix: 'c' },
              hint: 'Start with the biggest coin and count on.',
              explain: `Count on: ${steps.join(', ')}. Total <b>${tot}c</b>.`
            };
          },
          () => {
            const target = pick([20, 30, 40, 50, 60, 70, 80, 90, 25, 35, 45, 55]);
            const make = (t) => {
              const out = [];
              let left = t;
              while (left > 0) {
                const c = pick(SILVER.filter((x) => x <= left));
                out.push(c);
                left -= c;
              }
              return desc(out);
            };
            const right = make(target);
            const w1 = make(target + pick([5, 10]));
            const w2 = make(Math.max(5, target - pick([5, 10])));
            const labels = [V.coins(right, { scale: 2.4 }), V.coins(w1, { scale: 2.4 }), V.coins(w2, { scale: 2.4 })];
            const order = shuffle([0, 1, 2]);
            return {
              prompt: `Which group makes <b>${target}c</b>?`,
              say: `Which group makes ${target} cents?`,
              input: { kind: 'choice', options: order.map((k, i) => ({ label: labels[k], value: letters[i] })), answer: letters[order.indexOf(0)], columns: 3 },
              hint: 'Count each group, biggest coin first.',
              explain: `${right.map(money).join(' + ')} = ${target}c. That is <b>the group with ${right.map(money).join(', ')}</b>.`
            };
          }
        )
    },
    /* 4 */
    {
      title: 'Make an amount',
      gen: () =>
        any(
          () => {
            const p = price(15, 95);
            const item = pick(SHOP);
            return {
              prompt: `Pay exactly <b>${money(p)}</b> for the ${item}.`,
              say: `Pay exactly ${p} cents.`,
              visual: V.tags([{ item, cents: p }]),
              input: { kind: 'coins', target: p, coins: SILVER },
              hint: 'Start with the biggest coin that is not too much.',
              explain: `One way: ${fewest(p).map(money).join(' + ')} = <b>${money(p)}</b>.`
            };
          },
          () => {
            let list;
            do { list = Array.from({ length: rand(4, 6) }, () => pick(SILVER)); } while (sum(list) > 100);
            const tot = sum(list);
            return {
              prompt: 'Count the coins. How much?',
              visual: V.coins(shuffle(list)),
              input: { kind: 'choice', options: numberOptions(tot, { min: 5, max: 120, offsets: [-10, -5, 5, 10, 20] }).map((o) => ({ label: `${o.value}c`, value: o.value })), answer: tot, columns: 4 },
              hint: 'Sort the coins in your head: biggest first, then count on.',
              explain: `${desc(list).map(money).join(' + ')} = <b>${tot}c</b>.`
            };
          }
        )
    },
    /* 5 */
    {
      title: 'Dollars & cents',
      gen: () =>
        any(
          () => {
            const list = Array.from({ length: rand(2, 5) }, () => pick([100, 200]));
            const tot = sum(list);
            return {
              prompt: 'How many dollars?',
              visual: V.coins(shuffle(list)),
              input: { kind: 'number', answer: tot / 100, prefix: '$' },
              hint: 'Count the $2 coins by twos, then add the $1 coins.',
              explain: `${desc(list).map(money).join(' + ')} = <b>$${tot / 100}</b>.`
            };
          },
          () => {
            const gold = Array.from({ length: rand(1, 2) }, () => pick([100, 200]));
            const silver = Array.from({ length: rand(1, 3) }, () => pick(SILVER));
            const list = [...gold, ...silver];
            const tot = sum(list);
            return {
              prompt: 'How much money is here?',
              visual: V.coins(shuffle(list)),
              input: { kind: 'choice', options: moneyOptions(tot), answer: tot, columns: 2 },
              hint: 'Count the dollars first, then the cents.',
              explain: `Dollars: ${money(sum(gold))}. Cents: ${sum(silver)}c. Total <b>${money(tot)}</b>.`
            };
          },
          () => {
            const t = pick([120, 150, 170, 220, 250, 300, 350, 400, 140, 260, 310, 180]);
            return {
              prompt: `Make <b>${money(t)}</b>.`,
              say: `Make ${money(t).replace('$', '')} dollars.`,
              visual: V.bigText(money(t)),
              input: { kind: 'coins', target: t, coins: ALL },
              hint: 'Use gold coins for the dollars, then silver coins for the cents.',
              explain: `One way: ${fewest(t).map(money).join(' + ')} = <b>${money(t)}</b>.`
            };
          }
        )
    },
    /* 6 */
    {
      title: 'Fewest coins',
      gen: () => {
        const t = price(15, 195);
        const best = fewest(t);
        return any(
          () => ({
            prompt: `Make <b>${money(t)}</b> with the fewest coins.`,
            say: `Make ${money(t)} with the fewest coins.`,
            visual: V.bigText(money(t)),
            input: { kind: 'coins', target: t, coins: ALL, exactCount: best.length },
            hint: 'Always take the biggest coin that still fits.',
            explain: `${best.map(money).join(' + ')} = ${money(t)}. That is <b>${best.length} coins</b>.`
          }),
          () => ({
            prompt: `What is the fewest coins that make ${money(t)}?`,
            visual: V.bigText(money(t)),
            input: { kind: 'number', answer: best.length },
            hint: 'Take the biggest coin you can, again and again.',
            explain: `${best.map(money).join(' + ')} = ${money(t)}, so <b>${best.length}</b> coins.`
          }),
          () => {
            const w1 = splitOne(best);
            const w2 = w1 ? splitOne(w1) : null;
            if (!w1 || !w2) {
              return {
                prompt: `What is the fewest coins that make ${money(t)}?`,
                visual: V.coins(best),
                input: { kind: 'number', answer: best.length },
                hint: 'Can any two coins be swapped for one bigger coin?',
                explain: `${best.map(money).join(' + ')} = ${money(t)}, so <b>${best.length}</b> coins.`
              };
            }
            const labels = [V.coins(best, { scale: 2 }), V.coins(w1, { scale: 2 }), V.coins(w2, { scale: 2 })];
            const order = shuffle([0, 1, 2]);
            return {
              prompt: `All of these make ${money(t)}. Which uses the <b>fewest</b> coins?`,
              input: { kind: 'choice', options: order.map((k, i) => ({ label: labels[k], value: letters[i] })), answer: letters[order.indexOf(0)], columns: 1 },
              hint: 'Count the coins in each row.',
              explain: `${best.map(money).join(' + ')} uses only <b>${best.length} coins</b>.`
            };
          }
        );
      }
    },
    /* 7 */
    {
      title: 'Change',
      gen: () => {
        const pay = pick([100, 200]);
        const p = pay === 100 ? price(5, 95) : price(105, 195);
        const change = pay - p;
        const item = pick(SHOP);
        return any(
          () => ({
            prompt: `The ${item} costs ${money(p)}. You pay with ${money(pay)}. How much change?`,
            visual: V.row(V.tags([{ item, cents: p }]), V.coin(pay)),
            input: { kind: 'number', answer: change, suffix: 'c' },
            hint: `Count up from ${money(p)} to ${money(pay)}.`,
            explain: `${money(p)} + ${change}c = ${money(pay)}, so the change is <b>${change}c</b>.`
          }),
          () => ({
            prompt: `You pay ${money(pay)} for the ${item}. Give the change.`,
            visual: V.row(V.tags([{ item, cents: p }]), V.coin(pay)),
            input: { kind: 'coins', target: change, coins: SILVER },
            hint: `How much more than ${money(p)} is ${money(pay)}?`,
            explain: `${money(pay)} − ${money(p)} = ${change}c. One way: ${fewest(change).map(money).join(' + ')} = <b>${change}c</b>.`
          }),
          () => ({
            prompt: `The ${item} costs ${money(p)}. Tap the change from ${money(pay)}.`,
            visual: V.tags([{ item, cents: p }]),
            input: { kind: 'choice', options: numberOptions(change, { min: 5, max: 195, offsets: [-10, 10, -5, 5, 100 - change] }).filter((o) => o.value % 5 === 0 || o.value === change).slice(0, 4).map((o) => ({ label: `${o.value}c`, value: o.value })), answer: change, columns: 4 },
            hint: 'Count on to the next 10, then to the dollar.',
            explain: `${money(p)} + ${change}c = ${money(pay)}. Change: <b>${change}c</b>.`
          })
        );
      }
    },
    /* 8 */
    {
      title: 'Can I afford it?',
      gen: () =>
        any(
          () => {
            const wallet = Array.from({ length: rand(3, 5) }, () => pick(ALL));
            const have = sum(wallet);
            const p = Math.max(5, have + 5 * rand(-6, 6));
            const item = pick(SHOP);
            const yes = have >= p;
            return {
              prompt: `You have these coins. Can you buy the ${item}?`,
              visual: V.coins(desc(wallet)) + V.tags([{ item, cents: p }]),
              input: yesNo(yes),
              hint: 'Count your money first. Is it at least the price?',
              explain: `You have ${money(have)}. The ${item} costs ${money(p)}. ${yes ? 'That is enough, so <b>Yes</b>.' : 'That is not enough, so <b>No</b>.'}`
            };
          },
          () => {
            let wallet;
            do { wallet = Array.from({ length: rand(2, 4) }, () => pick(ALL)); } while (sum(wallet) > 250);
            const have = sum(wallet);
            const short = price(5, 95);
            const p = have + short;
            const item = pick(SHOP);
            return {
              prompt: `How much more money do you need to buy the ${item}?`,
              visual: V.coins(desc(wallet)) + V.tags([{ item, cents: p }]),
              input: { kind: 'number', answer: short, suffix: 'c' },
              hint: `Count your coins, then count up to ${money(p)}.`,
              explain: `You have ${money(have)}. ${money(have)} + ${short}c = ${money(p)}. You need <b>${short}c</b> more.`
            };
          },
          () => {
            let items;
            let pairs;
            let guard = 0;
            do {
              const names = sample(SHOP, 3);
              items = names.map((n) => ({ item: n, cents: price(40, 150) }));
              pairs = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => ({ i, j, cost: items[i].cents + items[j].cents }));
              guard += 1;
            } while (pairs.filter((p) => p.cost <= 200).length !== 1 && guard < 300);
            const good = pairs.find((p) => p.cost <= 200) || pairs[0];
            const opts = pairs.map((p, k) => ({ label: `${items[p.i].item} + ${items[p.j].item}`, value: k }));
            return {
              prompt: 'You have $2. Which two things can you buy?',
              visual: V.tags(items),
              input: { kind: 'choice', options: shuffle(opts), answer: pairs.indexOf(good), columns: 3 },
              hint: 'Add each pair. Which total is $2 or less?',
              explain: `${pairs.map((p) => `${items[p.i].item} + ${items[p.j].item} = ${money(p.cost)}`).join('. ')}. Only <b>${items[good.i].item} + ${items[good.j].item}</b> is $2 or less.`
            };
          }
        )
    },
    /* 9 */
    {
      title: 'Exactly N coins',
      gen: () =>
        any(
          () => {
            let t;
            let n;
            do {
              n = rand(3, 5);
              t = price(20, 200);
            } while (!reachExactly(t, n) || fewest(t).length === n);
            return {
              prompt: `Make <b>${money(t)}</b> using exactly <b>${n}</b> coins.`,
              say: `Make ${money(t)} using exactly ${n} coins.`,
              visual: V.bigText(`${money(t)} = ${n} coins`),
              input: { kind: 'coins', target: t, coins: ALL, exactCount: n },
              hint: 'Start with big coins, then swap one coin for smaller ones until you have the right number.',
              explain: `Try the fewest coins first: ${fewest(t).map(money).join(' + ')}. Then break coins into smaller ones until there are <b>${n} coins</b>.`
            };
          },
          () => {
            const c = pick([5, 10, 20, 50, 100]);
            const k = rand(2, c >= 100 ? 3 : 6);
            const tot = c * k;
            const opts = shuffle([c, ...sample(ALL.filter((x) => x !== c), 3)]);
            return {
              prompt: `${k} coins, all the same, make ${money(tot)}. Which coin?`,
              input: { kind: 'choice', options: opts.map((v) => ({ label: V.coin(v), value: v })), answer: c, columns: 4 },
              hint: `Try each coin: what would ${k} of them make?`,
              explain: `${Array(k).fill(money(c)).join(' + ')} = ${money(tot)}, so it is the <b>${money(c)}</b> coin.`
            };
          },
          () => {
            const big = pick([50, 100, 200]);
            const s = pick(SILVER.filter((x) => x < big));
            const tot = big + 2 * s;
            const who = pick(NAMES);
            return {
              prompt: `${who} has 3 coins worth ${money(tot)}. One is ${money(big)}. The other two are the same. What is each of those worth?`,
              visual: V.row(V.coin(big), V.bigText('+ ? + ?')),
              input: { kind: 'number', answer: s, suffix: 'c' },
              hint: `Take away ${money(big)} first. Then split what is left in half.`,
              explain: `${money(tot)} − ${money(big)} = ${2 * s}c. Half of ${2 * s}c is <b>${s}c</b>.`
            };
          }
        )
    },
    /* 10 */
    {
      title: 'Shopping stories',
      gen: () => {
        const names = sample(SHOP, 3);
        const items = names.map((n) => ({ item: n, cents: price(20, 95) }));
        const [a, b] = items;
        return any(
          () => {
            const tot = a.cents + b.cents;
            return {
              prompt: `Buy the ${a.item} and the ${b.item}. What is the total?`,
              visual: V.tags(items),
              input: centsOrChoice(tot),
              hint: 'Add the tens first, then the fives.',
              explain: `${money(a.cents)} + ${money(b.cents)} = <b>${money(tot)}</b>.`
            };
          },
          () => {
            let p1 = a.cents;
            let p2 = b.cents;
            if (p1 + p2 < 105) p2 = 105 - p1 + 5 * rand(0, 8);
            const tot = p1 + p2;
            const its = [{ item: a.item, cents: p1 }, { item: b.item, cents: p2 }];
            return {
              prompt: `${pick(NAMES)} buys the ${a.item} and the ${b.item} and pays with $2. How much change?`,
              visual: V.row(V.tags(its), V.coin(200)),
              input: { kind: 'number', answer: 200 - tot, suffix: 'c' },
              hint: 'Find the total first. Then count up to $2.',
              explain: `${money(p1)} + ${money(p2)} = ${money(tot)}. ${money(tot)} + ${200 - tot}c = $2. Change: <b>${200 - tot}c</b>.`
            };
          },
          () => {
            const k = rand(2, 3);
            const tot = a.cents * k;
            return {
              prompt: `How much do ${k} ${a.item} cost?`,
              visual: V.tags([a]),
              input: centsOrChoice(tot),
              hint: `Add ${money(a.cents)} ${k} times.`,
              explain: `${Array(k).fill(money(a.cents)).join(' + ')} = <b>${money(tot)}</b>.`
            };
          },
          () => {
            const tot = a.cents + b.cents;
            return {
              prompt: `Pay for the ${a.item} and the ${b.item} with coins.`,
              visual: V.tags([a, b]),
              input: { kind: 'coins', target: tot, coins: ALL },
              hint: 'Find the total first, then choose coins.',
              explain: `${money(a.cents)} + ${money(b.cents)} = ${money(tot)}. One way: ${fewest(tot).map(money).join(' + ')} = <b>${money(tot)}</b>.`
            };
          },
          () => {
            const tot = a.cents + b.cents + items[2].cents;
            const yes = tot <= 200;
            return {
              prompt: `You have $2. Can you buy all three things?`,
              visual: V.row(V.tags(items), V.coin(200)),
              input: yesNo(yes),
              hint: 'Add all three prices. Is it $2 or less?',
              explain: `${items.map((x) => money(x.cents)).join(' + ')} = ${money(tot)}. ${yes ? 'That is $2 or less, so <b>Yes</b>.' : 'That is more than $2, so <b>No</b>.'}`
            };
          }
        );
      }
    }
  ]
};
