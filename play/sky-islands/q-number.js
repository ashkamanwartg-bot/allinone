/* Sky Islands: questions for numbers, operations, money and sharing.
   Each maker takes (level 1 Easy, 2 Medium, 3 Hard), random helpers, options. */
(() => {
  "use strict";
  const M = "−";
  const ITEMS = [["🍎", "apples"], ["🐠", "fish"], ["⭐", "stars"], ["🐚", "shells"], ["🎈", "balloons"], ["🍓", "strawberries"], ["🦋", "butterflies"], ["🐢", "turtles"], ["🍪", "cookies"], ["🌸", "flowers"]];
  const NAMES = ["Mia", "Noah", "Ava", "Leo", "Zara", "Arjun", "Kai", "Ruby", "Sam", "Isla"];
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
  const name = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "") : "one hundred" + (n % 100 ? " and " + name(n % 100) : "");
  const flip = n => (n % 10) * 10 + Math.floor(n / 10);

  const ch = (prompt, answer, options, hint, why, more = {}) => ({ k: "choice", prompt, answer, options, hint, why, text: prompt, ...more });
  const num = (t, prompt, answer, likely, hint, why, more) => ch(prompt, answer, t.nums(answer, likely), hint, why, more);
  const list = values => values.map(v => ({ v, t: String(v) }));
  const many = (e, n) => e.repeat(n);
  const bags = (e, n) => ({ t: "bags", e, groups: [[10, Math.floor(n / 10)]], loose: n % 10 });

  function skipBy(step, L, t) {
    const { R, P } = t;
    const down = L === 3 && R(0, 1) === 1;
    let start;
    if (L === 1) start = step * R(0, step === 10 ? 7 : 6);
    else if (L === 2) start = step === 10 ? 10 * R(1, 7) : step * R(3, step === 2 ? 40 : 18);
    else start = R(1, step === 10 ? 7 : 40) * (step === 10 ? 10 : 1) + (step === 10 ? R(1, 9) : step === 5 ? R(1, 4) : 1);
    let items = Array.from({ length: 5 }, (_, i) => start + step * i);
    if (items[4] > 120) items = items.map(v => v - step * Math.ceil((items[4] - 120) / step));
    if (down) items.reverse();
    const at = L === 1 ? R(2, 4) : L === 2 ? R(1, 3) : P([0, 2, 4]), answer = items[at];
    items[at] = null;
    return num(t, "Which number is missing?", answer, [answer - step + 1, answer + step, answer + 1], `Find two numbers side by side. The jumps are ${step}.`, `We are counting ${down ? "back " : ""}in ${step}s, so it is ${answer}.`,
      { scene: { t: "row", items }, text: `Fill the gap: ${items.map(x => x ?? "__").join(", ")}` });
  }

  window.SKYQ.add({
    // ---------- A. numbers to 120 ----------
    count(L, t) {
      const [e, things] = t.P(ITEMS), n = L === 1 ? t.R(6, 15) : L === 2 ? t.R(21, 59) : t.R(60, 120);
      if (L === 1) return num(t, `How many ${things}?`, n, [n - 1, n + 1], "Tap each one as you count.", `There are ${n}.`, { scene: { t: "objects", e, n, layout: n > 10 ? "tens" : "scatter" }, text: `How many ${things}? ${many(e, n)}` });
      return num(t, `How many ${things}? Each bag holds 10.`, n, [n - 10, n + 10, flip(n)], "Count the bags in tens, then count on.", `${Math.floor(n / 10)} tens and ${n % 10} ones make ${n}.`, { scene: bags(e, n), text: `${Math.floor(n / 10)} bags of 10 ${things} and ${n % 10} more. How many ${things}?` });
    },
    numwords(L, t) {
      if (L === 1) { const n = t.R(0, 20); return num(t, `Tap the number "${name(n)}".`, n, [n + 10, n > 9 ? n - 10 : n + 1], "Say the word slowly.", `"${name(n)}" is ${n}.`); }
      if (L === 2) {
        const n = t.R(2, 9) * 10 + t.R(1, 9);
        const words = [...new Set([name(n), name(flip(n)), name(n > 90 ? n - 10 : n + 10), name(10 + (n % 10)), name(n + 1)])].slice(0, 4);
        return ch(`Which words say ${n}?`, name(n), t.mix(words).map(v => ({ v, t: v })), "Say the tens first, then the ones.", `${n} is ${name(n)}.`);
      }
      const n = t.R(0, 2) ? t.R(100, 120) : t.R(41, 99);
      return num(t, `Write the number "${name(n)}".`, n, [n - 100, n + 10, flip(n)], "Hundreds, then tens, then ones.", `"${name(n)}" is ${n}.`);
    },
    teenty(L, t) {
      const d = t.R(3, 9);
      if (L === 1) { const answer = t.R(0, 1) ? 10 + d : d * 10; return ch(`Tap "${name(answer)}".`, answer, list(t.mix([10 + d, d * 10, d, d * 10 + 1])), "Does the word end in teen or ty?", `${name(answer)} is ${answer}.`, { keep: true }); }
      if (L === 2) { const k = t.R(1, 9), n = d * 10 + k; return ch(`Tap "${name(n)}".`, n, list(t.mix([...new Set([n, flip(n), 10 + d, d * 10, n + 10])].slice(0, 4))), "Listen for the tens first.", `${name(n)} is ${n}.`, { keep: true }); }
      const x = t.R(0, 1) ? 10 + d : d * 10 + t.P([0, 9]), k = t.P([1, 10]), answer = x + k;
      return num(t, `What is ${k} more than ${name(x)}?`, answer, [x < 20 ? (x - 10) * 10 + k : x + 1, answer - 2], `First write ${name(x)} in numbers.`, `${x} and ${k} more is ${answer}.`);
    },
    neighbours(L, t) {
      const { R, P } = t;
      if (L === 3) {
        const n = P([R(97, 110), R(29, 89), 99, 100, 109, 110]), kind = P([["2 more than", 2], ["2 less than", -2], ["10 less than", -10], ["10 more than", 10]]), answer = n + kind[1];
        return num(t, `What is ${kind[0]} ${n}?`, answer, [n - kind[1], answer + 1, answer - 10], "Picture a hundred chart or a number line.", `${kind[0]} ${n} is ${answer}.`);
      }
      const n = L === 1 ? R(2, 29) : P([29, 39, 49, 59, 69, 79, 89, R(31, 98)]);
      const kind = L === 1 ? P(["after", "before"]) : P(["between", "before", "after"]);
      const answer = kind === "after" ? n + 1 : kind === "before" ? n - 1 : n;
      const items = kind === "after" ? [n, null] : kind === "before" ? [null, n] : [n - 1, null, n + 1];
      const prompt = kind === "between" ? `What comes between ${n - 1} and ${n + 1}?` : `What comes just ${kind} ${n}?`;
      return num(t, prompt, answer, kind === "after" ? [n - 1, n + 10] : [n + 1, n - 10], "After is one more. Before is one less.", `${answer - 1}, ${answer}, ${answer + 1}.`, { scene: { t: "row", items } });
    },
    order(L, t) {
      const count = [3, 4, 5][L - 1], set = new Set(), d = t.R(1, 9);
      // hard mode uses numbers that look alike, such as 16, 61, 66 and 106
      if (L === 3) for (const v of t.mix([10 + d, d * 10, d * 11, d * 10 + 1, 100 + d, 110 + d, 101, 110, 100].filter(v => v <= 120))) if (set.size < 5) set.add(v);
      while (set.size < count) set.add(t.R(1, L === 1 ? 20 : L === 2 ? 100 : 120));
      const down = L > 1 && t.R(0, 1) === 1, tiles = [...set], sorted = [...tiles].sort((a, b) => down ? b - a : a - b);
      if (String(tiles) === String(sorted)) tiles.reverse();
      return { k: "order", prompt: down ? "Tap the numbers, biggest first." : "Tap the numbers, smallest first.", tiles, answer: sorted.join(","), hint: `Which is the ${down ? "biggest" : "smallest"}? Tap that one first.`, why: `The order is ${sorted.join(", ")}.`,
        text: `Write from ${down ? "biggest to smallest" : "smallest to biggest"}: ${tiles.join(", ")}` };
    },
    compare(L, t) {
      const signs = [{ v: "<", t: "<", say: "is less than" }, { v: "=", t: "=", say: "is equal to" }, { v: ">", t: ">", say: "is greater than" }];
      if (L === 1) {
        const x = t.R(1, 20); let y = t.R(1, 19); if (y >= x) y++;
        const want = t.P(["bigger", "smaller"]), answer = want === "bigger" ? Math.max(x, y) : Math.min(x, y);
        return ch(`Which number is ${want}?`, answer, list([x, y]), "Which comes later when you count?", `${answer} is the ${want} one.`, { keep: true, text: `Which is ${want}, ${x} or ${y}?` });
      }
      let left, right, show;
      if (L === 2) {
        left = t.R(11, 120); right = t.R(0, 5) === 0 ? left : t.R(0, 1) && left < 100 && left % 10 ? flip(left) || t.R(11, 99) : t.R(11, 120);
        show = String(left);
      } else {
        const kind = t.R(0, 2), a = t.R(2, 9), b = t.R(1, 9);
        if (kind === 0) { left = a * 10 + b; show = `${a * 10} + ${b}`; right = t.P([left, flip(left) || left, left + 1]); }
        else if (kind === 1) { const n = t.R(20, 90); left = n + 10; show = `10 more than ${n}`; right = t.P([left, n + 1, n + 11]); }
        else { left = a * 10 + 10 + b; show = `${a} tens and ${10 + b} ones`; right = t.P([left, left + 1, a * 10 + b]); }
      }
      const answer = left > right ? ">" : left < right ? "<" : "=";
      return ch("Which sign goes in the middle?", answer, signs, L === 2 ? "Compare the tens first." : "Work out the number on the left first.", `${left} ${answer} ${right}.`, { scene: { t: "row", items: [show, null, right] }, text: `Write <, > or = : ${show} __ ${right}` });
    },
    moreless(L, t) {
      const [a, b] = t.some(ITEMS, 2), [p, q] = t.some(NAMES, 2);
      if (L === 1) {
        const x = t.R(3, 12); let y = t.R(3, 11); if (y >= x) y++;
        const want = t.P(["more", "fewer"]), answer = (want === "more") === (x > y) ? a[1] : b[1];
        return ch(`Which has ${want}?`, answer, [{ v: a[1], t: `${a[0]} ${a[1]}` }, { v: b[1], t: `${b[0]} ${b[1]}` }], "Match one with one.", `There are ${x} ${a[1]} and ${y} ${b[1]}.`, { scene: { t: "groups", a: [a[0], x], b: [b[0], y] }, text: `${many(a[0], x)} or ${many(b[0], y)}: which has ${want}?` });
      }
      if (L === 2) {
        const x = t.R(8, 16), y = t.R(2, x - 2);
        return num(t, `How many more blocks does ${p} have than ${q}?`, x - y, [x, x + y], "Match the towers. Count the extra blocks.", `${x} ${M} ${y} = ${x - y}.`, { scene: { t: "towers", list: [[p, x], [q, y]] }, text: `${p} has ${x} blocks and ${q} has ${y}. How many more does ${p} have?` });
      }
      const half = t.R(1, 5), y = t.R(2, 8), x = y + 2 * half;
      return num(t, `How many blocks must ${p} give ${q} so they have the same?`, half, [2 * half, half + 1], "Every block given away changes both towers.", `The difference is ${2 * half}. Move half of it: ${half}.`, { scene: { t: "towers", list: [[p, x], [q, y]] }, text: `${p} has ${x} blocks and ${q} has ${y}. How many must ${p} give ${q} to make them equal?` });
    },
    numline(L, t) {
      const step = L === 3 ? t.P([2, 5, 10]) : 1, max = L === 1 ? t.P([10, 12]) : L === 2 ? 20 : step === 2 ? 15 : step === 5 ? 16 : 12;
      const show = L === 1 ? [0, max / 2, max] : L === 2 ? [0, 10, 20] : [0, 2, max];
      let at; do at = t.R(1, max - 1); while (show.includes(at));
      const want = at * step;
      return { k: "line", max, start: 0, step, show, plain: true, prompt: `Tap where ${want} goes.`, answer: at, hint: L === 3 ? "Look at the first labels. How big is each jump?" : "Count on from a number you can see.", why: `${want} is ${at} jumps from 0.`,
        text: `A number line from 0 to ${max * step}${step > 1 ? ` counting in ${step}s` : ""}. Where does ${want} go?` };
    },

    // ---------- B. tens, ones and parts ----------
    bonds(L, t) {
      if (L === 3) {
        const w = t.R(11, 20), a = t.R(2, 7), b = t.R(2, w - a - 2), c = w - a - b;
        return num(t, `${a} + ${b} + ? = ${w}`, c, [w - a, c + 1], `First join ${a} and ${b}.`, `${a} + ${b} = ${a + b}, and ${c} more makes ${w}.`, { text: `${a} + ${b} + __ = ${w}` });
      }
      const w = L === 1 ? t.R(4, 10) : t.R(11, 20), a = t.R(1, w - 1), b = w - a, gap = L === 1 || t.R(0, 1) ? "b" : "a", answer = gap === "a" ? a : b, other = gap === "a" ? b : a;
      return num(t, "Which part is missing?", answer, [w + other, answer + 1, answer - 1], "The two parts join to make the whole.", `${a} + ${b} = ${w}.`, { scene: { t: "bond", w, a: gap === "a" ? null : a, b: gap === "b" ? null : b, dots: L === 1 }, text: `${other} and __ make ${w}` });
    },
    make10(L, t) {
      if (L === 1) { const n = t.R(1, 9), [, things] = t.P(ITEMS), story = t.R(0, 1) === 1, ask = story ? `I have ${n} ${things}. How many more make 10?` : "How many more make 10?"; return num(t, ask, 10 - n, [n, 11 - n, 9 - n], "Count the empty boxes.", `${n} + ${10 - n} = 10.`, { scene: { t: "frame", n }, text: story ? ask : `${n} + __ = 10` }); }
      const n = t.R(1, 9);
      if (L === 2) return t.R(0, 1) ? num(t, `? + ${n} = 10`, 10 - n, [10 + n, 11 - n], `What is the friend of ${n}?`, `${10 - n} + ${n} = 10.`, { text: `__ + ${n} = 10` })
        : num(t, `1${n} + ? = 20`, 10 - n, [20 - n, 11 - n], `Use the friend of ${n}.`, `1${n} + ${10 - n} = 20.`, { text: `1${n} + __ = 20` });
      const tens = t.R(2, 11), x = tens * 10 + n, next = tens * 10 + 10;
      return num(t, `${x} + ? = ${next}`, 10 - n, [next - n, 11 - n], `What is the friend of ${n}?`, `${n} and ${10 - n} make 10, so ${x} + ${10 - n} = ${next}.`, { text: `${x} + __ = ${next}` });
    },
    place(L, t) {
      if (L === 1) { const n = t.R(11, 29), tens = Math.floor(n / 10); return { k: "build", prompt: `Build ${n}.`, answer: n, hint: `${tens} ten${tens > 1 ? "s" : ""} first, then the ones.`, why: `${n} is ${tens} ten${tens > 1 ? "s" : ""} and ${n % 10} ones.`, text: `Draw tens and ones to show ${n}.` }; }
      if (L === 2) { const n = t.R(21, 99); return { k: "build", prompt: `Build ${n}.`, answer: n, hint: "Tens first, then ones.", why: `${n} is ${Math.floor(n / 10)} tens and ${n % 10} ones.`, text: `Draw tens and ones to show ${n}.` }; }
      if (t.R(0, 2) === 0) { const n = t.R(101, 120); return { k: "build", prompt: `Build ${n}.`, answer: n, hint: "Ten tens make one hundred.", why: `${n} is ${Math.floor(n / 10)} tens and ${n % 10} ones.`, text: `Draw tens and ones to show ${n}.` }; }
      const tens = t.R(2, 8), ones = t.R(11, 19), n = tens * 10 + ones;
      return { k: "build", prompt: `Build the number with ${tens} tens and ${ones} ones.`, answer: n, hint: "You can swap 10 ones for 1 ten.", why: `${ones} ones is 1 ten and ${ones - 10} ones, so ${n}.`, text: `Build the number with ${tens} tens and ${ones} ones. What is it?` };
    },
    digits(L, t) {
      const a = t.R(1, 9), b = t.R(0, 9), n = a * 10 + b;
      if (L === 1) { const what = t.P(["tens", "ones"]), answer = what === "tens" ? a : b; return num(t, `How many ${what} are in ${n}?`, answer, [what === "tens" ? b : a, n], "Count the rods for tens and the cubes for ones.", `${n} has ${a} tens and ${b} ones.`, { scene: { t: "blocks", tens: a, ones: b } }); }
      if (L === 2) {
        const x = t.R(2, 9); let y = t.R(1, 8); if (y >= x) y++;
        const m = x * 10 + y, front = t.R(0, 1) === 1, d = front ? x : y, answer = front ? x * 10 : y;
        return num(t, `What is the ${d} worth in ${m}?`, answer, [d === answer ? d * 10 : d, m], "Is it in the tens place or the ones place?", `The ${d} stands for ${answer}.`);
      }
      const tens = t.R(2, 9), diff = t.R(1, Math.min(tens, 4)), more = tens + diff <= 9 && t.R(0, 1) === 1, ones = more ? tens + diff : tens - diff, m = tens * 10 + ones;
      return num(t, `I have ${tens} tens. My ones digit is ${diff} ${more ? "more" : "less"} than my tens digit. What number am I?`, m, [ones * 10 + tens, tens * 10 + diff], `The tens digit is ${tens}. What is ${diff} ${more ? "more" : "less"}?`, `${tens} tens and ${ones} ones is ${m}.`);
    },
    partition(L, t) {
      const a = t.R(2, 9), b = t.R(1, 9), n = a * 10 + b;
      if (L === 1) return num(t, `${n} = ${a * 10} + ?`, b, [b * 10, a], "How many ones are left?", `${a * 10} + ${b} = ${n}.`, { scene: { t: "blocks", tens: a, ones: b }, text: `${n} = ${a * 10} + __` });
      if (L === 2) {
        const k = t.R(1, a - 1), part = n - k * 10;
        return t.R(0, 1) ? num(t, `${n} = ${k * 10} + ?`, part, [b, part - 10, part + 10], `Start at ${k * 10}. How far to ${n}?`, `${k * 10} + ${part} = ${n}.`, { text: `${n} = ${k * 10} + __` })
          : num(t, `${n} is ${k} tens and ? ones.`, part, [b, part - 10], "The other tens are now ones.", `${k} tens and ${part} ones make ${n}.`, { text: `${n} = ${k} tens and __ ones` });
      }
      const x = t.R(3, 9) * 10 + t.R(1, 9), tens = Math.floor(x / 10), ones = x % 10;
      const good = t.some(Array.from({ length: tens }, (_, k) => k), 3).map(k => `${k * 10 + 10} + ${x - k * 10 - 10}`);
      const bad = t.P([`${(tens - 1) * 10} + ${ones}`, `${tens * 10} + ${ones + 1}`, `${ones * 10} + ${tens}`].filter(s => s.split(" + ").reduce((p, q) => p + Number(q), 0) !== x));
      return ch(`Which does NOT make ${x}?`, bad, t.mix([...good, bad]).map(v => ({ v, t: v })), "Add each one. Three of them make the number.", `${bad} is not ${x}.`, { text: `Which does NOT make ${x}?  ${[...good, bad].sort().join(",  ")}` });
    },
    expanded(L, t) {
      const a = t.R(1, 9) * 10, b = t.R(1, 9), n = a + b;
      if (L === 1) return num(t, `${a} + ${b} = ?`, n, [a / 10 + b, b * 10 + a / 10], "Tens and ones: put them together.", `${a} and ${b} make ${n}.`);
      if (L === 2) return t.R(0, 1) ? num(t, `${a} + ? = ${n}`, b, [n, b * 10], "Which ones are missing?", `${a} + ${b} = ${n}.`) : num(t, `? + ${b} = ${n}`, a, [a / 10, n], "Which tens are missing?", `${a} + ${b} = ${n}.`);
      const c = t.R(1, 9), tens = t.R(0, 1) ? 10 : 0, x = 100 + tens + c;
      return num(t, `${c} + 100${tens ? " + 10" : ""} = ?`, x, [c + 100 + (tens ? 1 : 10), 100 + c * 10], "Start with the biggest part.", `100${tens ? " + 10" : ""} + ${c} = ${x}.`);
    },

    // ---------- C. skip counting and groups ----------
    by2: (L, t) => skipBy(2, L, t),
    by5: (L, t) => skipBy(5, L, t),
    by10: (L, t) => skipBy(10, L, t),
    bags(L, t) {
      const [e, things] = t.P(ITEMS);
      let groups, loose;
      if (L === 1) { groups = [[10, t.R(2, 5)]]; loose = t.R(1, 9); }
      else if (L === 2) { groups = [[5, t.R(3, 9)]]; loose = t.R(1, 4); }
      else { groups = [[10, t.R(2, 6)], [t.P([5, 2]), t.R(2, 5)]]; loose = t.R(1, 4); }
      const answer = groups.reduce((s, [size, count]) => s + size * count, loose);
      const words = groups.map(([size, count]) => `${count} bags of ${size}`).join(" and ");
      return num(t, `How many ${things} altogether?`, answer, [answer - loose, answer + 10, answer - 5], "Skip count the bags first, then count on the loose ones.", `${words} and ${loose} more make ${answer}.`, { scene: { t: "bags", e, groups, loose }, text: `${words} and ${loose} loose ${things}. How many altogether?` });
    },
    howmanygroups(L, t) {
      const [, things] = t.P(ITEMS);
      if (L === 1) { const size = t.P([10, 5]), k = t.R(2, 12), n = k * size, word = size === 10 ? "tens" : "fives"; return num(t, `How many ${word} are in ${n}?`, k, [n, k + 1], `Count in ${word} until you get there.`, `${k} ${word} make ${n}.`); }
      if (L === 2) { const n = t.R(2, 11) * 10 + t.R(1, 9), k = Math.floor(n / 10); return num(t, `You have ${n} ${things}. How many full tens can you make?`, k, [n % 10, k + 1], "Only count a ten if it is full.", `${k} full tens, with ${n % 10} left over.`); }
      const size = t.P([2, 5]), n = t.R(size === 2 ? 15 : 23, size === 2 ? 39 : 74), k = Math.floor(n / size);
      return num(t, `${n} ${things} go in boxes of ${size}. How many boxes can you fill?`, k, [k + 1, n % size, n - size], `Count in ${size}s and stop before you pass ${n}.`, `${k} boxes use ${k * size}, with ${n - k * size} left over.`);
    },
    coinskip(L, t) {
      let coins, unit = "c";
      if (L === 1) coins = t.R(0, 1) ? Array(t.R(2, 10)).fill(10) : Array(t.R(3, 12)).fill(5);
      else if (L === 2) { if (t.R(0, 1)) coins = Array(t.R(3, 9)).fill(20); else { coins = Array(t.R(3, 12)).fill(2); unit = "$"; } }
      else coins = [...Array(t.R(2, 7)).fill(10), ...Array(t.R(1, 5)).fill(5)];
      const answer = coins.reduce((a, b) => a + b, 0), tens = coins.filter(v => v === 10).length;
      return num(t, unit === "c" ? "How many cents?" : "How many dollars?", answer, [coins.length, answer - coins.at(-1), answer + coins.at(-1)], "Count the bigger coins first. Skip count.", `That makes ${unit === "c" ? answer + " cents" : "$" + answer}.`,
        { scene: { t: "coins", list: coins, unit }, text: L === 3 ? `${tens} ten-cent coins and ${coins.length - tens} five-cent coins. How many cents?` : unit === "c" ? `${coins.length} coins of ${coins[0]}c. How many cents?` : `${coins.length} coins of $2. How many dollars?` });
    },
    notes(L, t) {
      let money;
      if (L === 1) money = Array(t.R(2, 8)).fill(t.P([5, 10]));
      else if (L === 2) money = [...Array(t.R(1, 4)).fill(10), ...Array(t.R(1, 5)).fill(5)];
      else money = [...Array(t.R(1, 2)).fill(20), ...Array(t.R(1, 3)).fill(10), ...Array(t.R(1, 2)).fill(5), ...Array(t.R(1, 4)).fill(t.P([1, 2]))];
      const answer = money.reduce((a, b) => a + b, 0);
      const count = [...new Set(money)].map(v => `${money.filter(x => x === v).length} × $${v}`).join(", ");
      return num(t, "How many dollars?", answer, [money.length, answer - money.at(-1), answer + 5], "Start with the biggest. Count on.", `That makes $${answer}.`, { scene: { t: "coins", list: money, unit: "$" }, text: `${count}. How many dollars altogether?` });
    },

    // ---------- D. addition ----------
    add10(L, t) {
      if (L === 1) { const [e, things] = t.P(ITEMS), a = t.R(1, 6), b = t.R(1, 10 - a); return num(t, `How many ${things} altogether?`, a + b, [Math.abs(a - b), a + b - 1], "Count on from the bigger group.", `${a} + ${b} = ${a + b}.`, { scene: { t: "groups", a: [e, a], b: [e, b], plus: true }, text: `${a} + ${b} = __` }); }
      if (L === 2) { const s = t.R(5, 10), a = t.R(1, s - 1); return num(t, `${a} + ? = ${s}`, s - a, [s + a, s - a + 1], `Start at ${a}. How many more to ${s}?`, `${a} + ${s - a} = ${s}.`, { text: `${a} + __ = ${s}` }); }
      const c = t.R(2, 6), d = t.R(1, 4), b = t.R(1, c + d - 1), answer = c + d - b;
      return num(t, `? + ${b} = ${c} + ${d}`, answer, [c + d, c + d + b], "Work out the right side first.", `Both sides make ${c + d}, so it is ${answer}.`, { text: `__ + ${b} = ${c} + ${d}` });
    },
    doubles(L, t) {
      const [e] = t.P(ITEMS);
      if (L === 1) { const n = t.R(1, 6); return num(t, `Double ${n} is?`, 2 * n, [n, 2 * n + 1], "Double means the same again.", `${n} + ${n} = ${2 * n}.`, { scene: { t: "groups", a: [e, n], b: [e, n], plus: true, mirror: true }, text: `${n} + ${n} = __` }); }
      if (L === 2) { const n = t.R(6, 12); return t.R(0, 1) ? num(t, `Double ${n} is?`, 2 * n, [n + 2, 2 * n - 2], `Split ${n} into 5 and ${n - 5}, and double each.`, `${n} + ${n} = ${2 * n}.`) : num(t, `Double what number is ${2 * n}?`, n, [4 * n, n + 1], "Which number, added to itself, gives this?", `${n} + ${n} = ${2 * n}.`); }
      const n = t.R(3, 9), k = t.R(1, 4), add = t.R(0, 1) === 1, total = add ? 2 * n + k : 2 * n - k;
      return num(t, `I doubled my number and ${add ? "added" : "took away"} ${k}. I got ${total}. What is my number?`, n, [total - k, n + k, Math.round(total / 2)], "Work backwards, one step at a time.", `${total} ${add ? M : "+"} ${k} = ${2 * n}, and half of that is ${n}.`);
    },
    neardoubles(L, t) {
      const n = L === 1 ? t.R(2, 6) : t.R(5, 9);
      if (L === 3) { const x = t.R(5, 9), k = t.R(1, 3), s = 2 * x + k; return num(t, `${x} + ${k} + ${x} = ?`, s, [2 * x, s + 1], "Spot the double first.", `Double ${x} is ${2 * x}, and ${k} more is ${s}.`); }
      const k = t.P([1, -1]), swap = t.R(0, 1) === 1, a = swap ? n + k : n, b = swap ? n : n + k, s = a + b, small = Math.min(a, b);
      const scene = L === 1 ? { t: "groups", a: ["🔵", a], b: ["🔴", b], plus: true } : null;
      return num(t, `${a} + ${b} = ?`, s, [2 * a, 2 * b, s + 1], `Double ${small}, then one more.`, `${small} + ${small} = ${2 * small}, and 1 more is ${s}.`, { scene, text: `${a} + ${b} = __` });
    },
    add20(L, t) {
      const a = t.R(6, 9), b = t.R(11 - a, 9), s = a + b;
      if (L === 1) return num(t, `${a} + ${b} = ?`, s, [s - 1, s + 1, s - 10], `Fill the first frame. ${a} needs ${10 - a} more.`, `${a} + ${10 - a} = 10, and ${s - 10} more is ${s}.`, { scene: { t: "frame", n: a, b, size: 20 }, text: `${a} + ${b} = __` });
      if (L === 2) return num(t, `${a} + ${b} = ?`, s, [s - 1, s + 1, s - 10], `Make ten first: ${a} + ${10 - a}.`, `${a} + ${10 - a} = 10, and ${s - 10} more is ${s}.`, { text: `${a} + ${b} = __` });
      return t.R(0, 1) ? num(t, `${a} + ? = ${s}`, b, [s + a, b + 1], `Jump from ${a} to 10, then on to ${s}.`, `${a} + ${b} = ${s}.`, { text: `${a} + __ = ${s}` }) : num(t, `? + ${b} = ${s}`, a, [s + b, a - 1], `What goes with ${b} to make ${s}?`, `${a} + ${b} = ${s}.`, { text: `__ + ${b} = ${s}` });
    },
    addthree(L, t) {
      let nums;
      if (L === 1) { const a = t.R(1, 5), b = t.R(1, 4); nums = [a, b, t.R(1, 10 - a - b)]; }
      else if (L === 2) { const x = t.R(1, 9); nums = t.mix([x, 10 - x, t.R(2, 9)]); }
      else { const x = t.R(1, 9), y = t.R(1, 9); nums = t.mix([x, 10 - x, y, 10 - y]); if (t.R(0, 1)) nums = t.mix([x, 10 - x, t.R(2, 6), t.R(1, 4)]); }
      const s = nums.reduce((p, q) => p + q, 0);
      return num(t, `${nums.join(" + ")} = ?`, s, [s - 1, s + 1, s - 10], L === 1 ? "Add two, then add the third." : "Find two numbers that make 10.", `Altogether it is ${s}.`, { text: `${nums.join(" + ")} = __` });
    },
    turnaround(L, t) {
      const a = t.R(2, L === 1 ? 6 : 9); let b = t.R(2, L === 1 ? 6 : 9); if (b === a) b = a + 1;
      if (L === 1) return num(t, `${a} + ${b} = ${b} + ?`, a, [b, a + b], "The same two numbers, swapped round.", `${a} + ${b} is the same as ${b} + ${a}.`);
      if (L === 2) return num(t, `${a} + ${b} = ? + ${a}`, b, [a + b, a], "Which number is missing from the swap?", `${a} + ${b} = ${b} + ${a}.`);
      const k = t.P([1, 2, -1, -2].filter(v => b + v >= 1 && a - v >= 1)), other = b + k, answer = a - k;
      return num(t, `${a} + ${b} = ? + ${other}`, answer, [a + b, a, a + k], `${other} is ${Math.abs(k)} ${k > 0 ? "more" : "less"} than ${b}. So the other number must change too.`, `Both sides make ${a + b}.`);
    },
    truefalse(L, t) {
      const yes = t.R(0, 1) === 1, off = () => t.P([1, -1, 2]);
      let left, right, x, y;
      if (L === 1) { const a = t.R(1, 5), b = t.R(1, 5); left = `${a} + ${b}`; x = a + b; y = yes ? x : x + off(); right = String(y); }
      else if (L === 2) { const a = t.R(2, 7), b = t.R(2, 7); x = a + b; y = yes ? x : x + off(); const c = t.R(1, y - 1); left = `${a} + ${b}`; right = `${c} + ${y - c}`; }
      else { const a = t.R(11, 18), b = t.R(2, 8); x = a - b; y = yes ? x : x + off(); const c = t.R(1, Math.max(1, y - 1)); left = `${a} ${M} ${b}`; right = `${c} + ${y - c}`; }
      const answer = x === y ? "True" : "False";
      return ch(`${left} = ${right}`, answer, [{ v: "True", t: "True ✓" , say: "True" }, { v: "False", t: "False ✗", say: "False" }], "Work out each side. Are they the same?", `The left side is ${x} and the right side is ${y}.`, { text: `True or false?  ${left} = ${right}` });
    },

    // ---------- E. subtraction ----------
    sub10(L, t) {
      const [e, things] = t.P(ITEMS);
      if (L === 1) { const a = t.R(4, 10), b = t.R(1, a - 1); return num(t, `${b} ${things} are crossed out. How many are left?`, a - b, [a, b], "Count only what is not crossed out.", `${a} ${M} ${b} = ${a - b}.`, { scene: { t: "objects", e, n: a, cross: b, layout: "row" }, text: `${a} ${M} ${b} = __` }); }
      if (L === 2) { const a = t.R(5, 10), b = t.R(1, a - 1); return num(t, `${a} ${M} ? = ${a - b}`, b, [2 * a - b, b + 1], `How many must leave ${a}?`, `${a} ${M} ${b} = ${a - b}.`, { text: `${a} ${M} __ = ${a - b}` }); }
      const b = t.R(2, 7), d = t.R(1, 10 - b), a = b + d;
      return num(t, `? ${M} ${b} = ${d}`, a, [Math.abs(d - b), a + 1], "Put back what was taken away.", `${d} + ${b} = ${a}.`, { text: `__ ${M} ${b} = ${d}` });
    },
    sub20(L, t) {
      if (L === 1) { const o = t.R(3, 9), b = t.R(1, o - 1), a = 10 + o; return num(t, `${a} ${M} ${b} = ?`, a - b, [o - b, a + b], "The full ten stays. Take from the loose ones.", `${o} ${M} ${b} = ${o - b}, so ${a - b}.`, { scene: { t: "frame", n: a, size: 20, cross: b }, text: `${a} ${M} ${b} = __` }); }
      const o = t.R(1, 7), b = t.R(o + 1, 9), a = 10 + o, d = a - b;
      if (L === 2) return num(t, `${a} ${M} ${b} = ?`, d, [10 + b - o, d - 1, d + 1], `Take ${o} to get to 10. Then take ${b - o} more.`, `${a} ${M} ${o} = 10, and 10 ${M} ${b - o} = ${d}.`, { text: `${a} ${M} ${b} = __` });
      return t.R(0, 1) ? num(t, `${a} ${M} ? = ${d}`, b, [b - 1, b + 1, a + d], `Count up from ${d} to ${a}.`, `${d} + ${b} = ${a}.`, { text: `${a} ${M} __ = ${d}` }) : num(t, `? ${M} ${b} = ${d}`, a, [b - d, a - 1], "Add back what was taken.", `${d} + ${b} = ${a}.`, { text: `__ ${M} ${b} = ${d}` });
    },
    difference(L, t) {
      const [p, q] = t.some(NAMES, 2);
      if (L < 3) {
        const x = L === 1 ? t.R(5, 10) : t.R(11, 18), y = t.R(2, x - 2);
        return num(t, "What is the difference between the towers?", x - y, [x + y, x, y], "Count the blocks that stick up above the shorter tower.", `${x} ${M} ${y} = ${x - y}.`, { scene: { t: "towers", list: [[p, x], [q, y]] }, text: `What is the difference between ${x} and ${y}?` });
      }
      const a = t.R(11, 20), d = t.R(3, 9), less = t.R(0, 1) === 1, answer = less ? a - d : a + d;
      return num(t, less ? `What number is ${d} less than ${a}?` : `${a} is ${d} less than which number?`, answer, [less ? a + d : a - d, answer + 1], less ? "Count back." : `The number you want is bigger than ${a}.`, less ? `${a} ${M} ${d} = ${answer}.` : `${answer} ${M} ${d} = ${a}.`);
    },
    signs(L, t) {
      if (L < 3) {
        const big = L === 1 ? 10 : 20, plus = t.R(0, 1) === 1, c = t.R(L === 1 ? 3 : 9, big), b = t.R(1, c - 1), a = plus ? c - b : c, r = plus ? c : c - b;
        const answer = plus ? "+" : M;
        return ch(`${a} ? ${b} = ${r}`, answer, [{ v: "+", t: "+", say: "plus" }, { v: M, t: M, say: "take away" }], "Is the answer bigger or smaller than the first number?", `${a} ${answer} ${b} = ${r}.`, { keep: true, text: `Write + or ${M} :  ${a} __ ${b} = ${r}` });
      }
      const combos = [["+", "+"], ["+", M], [M, "+"], [M, M]], run = (a, b, c, [x, y]) => { const m = x === "+" ? a + b : a - b; return y === "+" ? m + c : m - c; };
      let a, b, c, want, r;
      do { a = t.R(6, 14); b = t.R(2, 6); c = t.R(1, 5); want = t.P(combos); r = run(a, b, c, want); } while (r < 0 || combos.filter(s => run(a, b, c, s) === r).length !== 1);
      return ch(`${a} ? ${b} ? ${c} = ${r}`, want.join(" "), combos.map(s => ({ v: s.join(" "), t: s.join("  "), say: s.map(x => x === "+" ? "plus" : "take away").join(" then ") })), "Try each pair and see which makes the number.", `${a} ${want[0]} ${b} ${want[1]} ${c} = ${r}.`, { text: `Which two signs?  ${a} __ ${b} __ ${c} = ${r}` });
    },
    fromtens(L, t) {
      if (L === 1) { const b = t.R(1, 9), [, things] = t.P(ITEMS), story = t.R(0, 1) === 1, ask = story ? `You have 10 ${things} and give away ${b}. How many are left?` : `10 ${M} ${b} = ?`; return num(t, ask, 10 - b, [10 + b, 11 - b], `What is the friend of ${b}?`, `${b} + ${10 - b} = 10.`, { scene: { t: "frame", n: 10, cross: b }, text: story ? ask : `10 ${M} ${b} = __` }); }
      if (L === 2) { const b = t.R(1, 19); return num(t, `20 ${M} ${b} = ?`, 20 - b, [30 - b, 21 - b, 10 - b], "Take the ten first if you can.", `20 ${M} ${b} = ${20 - b}.`, { text: `20 ${M} ${b} = __` }); }
      if (t.R(0, 1)) { const a = t.R(5, 12) * 10, b = t.R(1, a / 10 - 1) * 10; return num(t, `${a} ${M} ${b} = ?`, a - b, [a + b, a - b + 10], "Think in tens.", `${a / 10} tens take away ${b / 10} tens is ${(a - b) / 10} tens.`, { text: `${a} ${M} ${b} = __` }); }
      const a = t.R(3, 10) * 10, b = t.R(1, 9);
      return num(t, `${a} ${M} ${b} = ?`, a - b, [a - b + 10, a + b - 10], "Break open one ten.", `10 ${M} ${b} = ${10 - b}, so ${a - b}.`, { text: `${a} ${M} ${b} = __` });
    },
    chains(L, t) {
      const max = L === 1 ? 10 : 20, steps = L + 1;
      const start = t.R(2, max - 3), moves = [];
      let at = start;
      for (let i = 0; i < steps; i++) {
        const up = at < 2 ? true : at > max - 2 ? false : i === 0 ? t.R(0, 1) === 1 : moves[i - 1][0] !== "+";
        const k = t.R(1, Math.min(up ? max - at : at, L === 1 ? 4 : 7));
        moves.push([up ? "+" : M, k]); at += up ? k : -k;
      }
      const words = moves.map(([s, k]) => `${s === "+" ? "add" : "take away"} ${k}`);
      return num(t, "Where does the chain end?", at, [at + 1, at - 1, start], "Say the answer after each step.", `The chain ends at ${at}.`, { scene: { t: "list", items: [`Start ${start}`, ...moves.map(([s, k]) => `${s} ${k}`)] }, text: `Start at ${start}, then ${words.join(", then ")}. Where do you end?` });
    },

    // ---------- F. problems and money ----------
    joinstory(L, t) {
      const [a, b] = t.some(NAMES, 2), [e, things] = t.P(ITEMS);
      if (L < 3) {
        const x = L === 1 ? t.R(2, 7) : t.R(7, 12), y = L === 1 ? t.R(1, 10 - x) : t.R(3, 20 - x), s = x + y;
        const story = t.P([`${a} has ${x} ${things}. ${b} gives ${a} ${y} more. How many ${things} does ${a} have now?`, `${a} found ${x} ${things} and ${b} found ${y}. How many did they find altogether?`, `There are ${x} red ${things} and ${y} blue ${things}. How many ${things} are there?`]);
        return num(t, story, s, [Math.abs(x - y), s - 1], "The groups are coming together.", `${x} + ${y} = ${s}.`, { scene: L === 1 ? { t: "groups", a: [e, x], b: [e, y], plus: true } : { t: "bar", whole: null, parts: [x, y] } });
      }
      const x = t.R(4, 11), y = t.R(3, 20 - x), s = x + y;
      const story = t.P([`${a} had some ${things}. ${b} gave ${a} ${y} more. Now ${a} has ${s}. How many did ${a} have at first?`, `${a} had ${y} ${things} and got some more. Now there are ${s}. How many more did ${a} get?`]);
      const answer = story.includes("at first") ? x : s - y;
      return num(t, story, answer, [s + y, answer + 1], "Draw a bar for the total. Which part do you know?", `${y} + ${answer} = ${s}.`, { scene: { t: "bar", whole: s, parts: [null, y] } });
    },
    takestory(L, t) {
      const [a, b] = t.some(NAMES, 2), [e, things] = t.P(ITEMS);
      if (L < 3) {
        const x = L === 1 ? t.R(5, 10) : t.R(11, 20), y = L === 1 ? t.R(1, x - 1) : t.R(3, 9), d = x - y;
        const story = t.P([`${a} has ${x} ${things} and gives ${y} to ${b}. How many are left?`, `${x} ${things} were in a basket. ${y} were taken out. How many stayed in?`, `${a} had ${x} ${things}. ${y} floated away. How many does ${a} have now?`]);
        return num(t, story, d, [x + y, y], "Some are going away.", `${x} ${M} ${y} = ${d}.`, { scene: L === 1 ? { t: "objects", e, n: x, cross: y, layout: "row" } : { t: "bar", whole: x, parts: [y, null] } });
      }
      const x = t.R(11, 20), y = t.R(3, 9), d = x - y, first = t.R(0, 1) === 1;
      const story = first ? `${a} gave ${y} ${things} to ${b} and has ${d} left. How many did ${a} have at first?` : `${a} had ${x} ${things}. ${a} gave some away and has ${d} left. How many were given away?`;
      return num(t, story, first ? x : y, first ? [d - y, x + 1] : [x + d, y + 1], "Draw the whole and its two parts.", first ? `${y} + ${d} = ${x}.` : `${x} ${M} ${d} = ${y}.`, { scene: { t: "bar", whole: first ? null : x, parts: [first ? y : null, d] } });
    },
    comparestory(L, t) {
      const [a, b] = t.some(NAMES, 2), [, things] = t.P(ITEMS);
      if (L < 3) {
        const x = L === 1 ? t.R(5, 10) : t.R(11, 19), y = t.R(2, x - 2), more = t.R(0, 1) === 1;
        return num(t, `${a} has ${x} ${things}. ${b} has ${y}. How many ${more ? "more" : "fewer"} does ${more ? a : b} have?`, x - y, [x + y, x, y], "Match them up. Count the ones with no partner.", `${x} ${M} ${y} = ${x - y}.`, { scene: { t: "towers", list: [[a, x], [b, y]] } });
      }
      const x = t.R(7, 11), k = t.R(2, 5), fewer = t.R(0, 1) === 1, other = fewer ? x - k : x + k, total = x + other;
      return num(t, `${a} has ${x} ${things}. ${b} has ${k} ${fewer ? "fewer" : "more"} than ${a}. How many do they have altogether?`, total, [other, x + k, x * 2], `First work out how many ${b} has.`, `${b} has ${other}, and ${x} + ${other} = ${total}.`);
    },
    bus(L, t) {
      const stops = [], count = L, max = L === 1 ? 10 : 20;
      const start = t.R(3, L === 1 ? 7 : 12);
      let on = start;
      const changes = [];
      for (let i = 0; i < count; i++) {
        const up = on < 3 ? true : on > max - 3 ? false : t.R(0, 1) === 1;
        const k = t.R(1, Math.min(up ? max - on : on, 6));
        changes.push(up ? k : -k); on += up ? k : -k;
        stops.push(`${k} ${k === 1 ? "person" : "people"} get ${up ? "on" : "off"}.`);
      }
      const story = `A bus has ${start} people. ${stops.map((s, i) => `Stop ${i + 1}: ${s}`).join(" ")}`;
      if (L === 3 && t.R(0, 1)) {
        const hide = t.R(0, 2), k = Math.abs(changes[hide]), up = changes[hide] > 0;
        const shown = stops.map((s, i) => i === hide ? `Some people get ${up ? "on" : "off"}.` : s);
        return num(t, `At the end there are ${on}. How many got ${up ? "on" : "off"} at stop ${hide + 1}?`, k, [k + 1, on, start], "Follow the bus, and work out the hidden change.", `${k} got ${up ? "on" : "off"}.`, { scene: { t: "bus", on: start, stops: shown }, text: `A bus has ${start} people. ${shown.map((s, i) => `Stop ${i + 1}: ${s}`).join(" ")} At the end there are ${on}. How many got ${up ? "on" : "off"} at stop ${hide + 1}?` });
      }
      return num(t, "How many people are on the bus now?", on, [start, on + 1, on - 1], "Change the number at each stop.", `The bus ends with ${on}.`, { scene: { t: "bus", on: start, stops }, text: `${story} How many are on the bus now?` });
    },
    twostep(L, t) {
      const [a, b] = t.some(NAMES, 2), [, things] = t.P(ITEMS);
      if (L === 1) { const x = t.R(2, 4), y = t.R(1, 3), z = t.R(1, 3); return num(t, `${a} has ${x} ${things}, finds ${y} and then finds ${z} more. How many now?`, x + y + z, [x + y, x + y + z + 1], "Do one step, then the next.", `${x} + ${y} = ${x + y}, then + ${z} = ${x + y + z}.`); }
      if (L === 2) { const x = t.R(6, 11), y = t.R(3, 8), z = t.R(2, 7), r = x + y - z; return num(t, `${a} has ${x} ${things}. ${b} gives ${a} ${y} more, then ${a} uses ${z}. How many are left?`, r, [x + y, x - y + z, r + 1], "First join, then take away.", `${x} + ${y} = ${x + y}, then ${M} ${z} = ${r}.`); }
      const x = t.R(5, 9), k = t.R(2, 4), z = t.R(2, 5), r = x + (x + k) - z;
      return num(t, `${a} has ${x} ${things}. ${b} has ${k} more than ${a}. They put them together and give away ${z}. How many are left?`, r, [2 * x - z, x + k - z, r + z], `Work out how many ${b} has first.`, `${b} has ${x + k}. ${x} + ${x + k} = ${x + x + k}, then ${M} ${z} = ${r}.`);
    },
    pay(L, t) {
      const toy = t.P(["🪁 kite", "🧸 bear", "⚽ ball", "📕 book", "🚂 train", "🎨 paint set"]);
      if (L === 1) { const price = t.R(3, 9); return { k: "coins", unit: "$", values: [1, 2, 5], prompt: `Pay $${price} for the ${toy}.`, answer: price, hint: "Start with a big coin, then add smaller ones.", why: `Make $${price} with any coins that add up to it.`, text: `Show two ways to pay $${price} for the ${toy.split(" ").slice(1).join(" ")} with $1 and $2 coins and $5 notes.` }; }
      if (L === 2) { const price = t.R(11, 24); return { k: "coins", unit: "$", values: [1, 2, 5, 10], prompt: `Pay $${price} for the ${toy}.`, answer: price, hint: "Use $10 notes first.", why: `Make $${price} exactly.`, text: `Show how to pay $${price} exactly with notes and coins.` }; }
      const price = t.R(8, 39);
      let left = price, pieces = 0;
      const used = [20, 10, 5, 2, 1].flatMap(v => { const n = Math.floor(left / v); left -= n * v; pieces += n; return Array(n).fill(`$${v}`); });
      return { k: "coins", unit: "$", values: [1, 2, 5, 10, 20], fewest: true, prompt: `Pay $${price} using as FEW notes and coins as you can.`, answer: `${price}/${pieces}`, hint: "Take the biggest that fits, again and again.", why: `${pieces} pieces: ${used.join(", ")}.`, text: `What is the fewest notes and coins that make $${price}?` };
    },
    total(L, t) {
      const TOYS = [["🧸", "bear"], ["🪁", "kite"], ["⚽", "ball"], ["📕", "book"], ["🚗", "car"], ["🎲", "dice"], ["🖍️", "crayon box"], ["🦕", "dinosaur"]];
      if (L < 3) {
        const [p, q] = t.some(TOYS, 2), x = L === 1 ? t.R(2, 6) : t.R(6, 12), y = L === 1 ? t.R(1, 10 - x) : t.R(3, 20 - x);
        return num(t, `How much for the ${p[1]} and the ${q[1]}?`, x + y, [Math.abs(x - y), x + y + 1], "Add the two prices.", `$${x} + $${y} = $${x + y}.`, { scene: { t: "goods", items: [[p[0], p[1], x], [q[0], q[1], y]] }, text: `A ${p[1]} costs $${x} and a ${q[1]} costs $${y}. How many dollars for both?` });
      }
      const toys = t.some(TOYS, 5);
      let prices, i, j, want;
      // exactly one pair of toys makes the budget
      do { prices = t.some([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13], 5); [i, j] = t.some([0, 1, 2, 3, 4], 2).sort(); want = prices[i] + prices[j]; }
      while (prices.flatMap((x, a) => prices.slice(a + 1).map(y => x + y)).filter(s => s === want).length !== 1);
      return { k: "pick", cols: 5, prompt: `Choose 2 toys that cost exactly $${want} together.`, items: toys.map(([e, n], a) => ({ html: `<span class="toy">${e}<b>$${prices[a]}</b></span>`, say: `${n}, ${prices[a]} dollars` })), answer: `${i},${j}`, hint: "Pick one toy, then work out what is left.", why: `$${prices[i]} + $${prices[j]} = $${want}.`,
        text: `Which two cost exactly $${want}? ${toys.map(([, n], a) => `${n} $${prices[a]}`).join(", ")}` };
    },
    change(L, t) {
      const toy = t.P(["kite", "ball", "book", "puzzle", "car", "bear"]);
      if (L < 3) { const paid = L === 1 ? 10 : 20, price = L === 1 ? t.R(2, 9) : t.R(3, 19), back = paid - price; return num(t, `A ${toy} costs $${price}. You pay with $${paid}. How much change?`, back, [paid + price, back + 1, back - 1], `Count up from ${price} to ${paid}.`, `$${paid} ${M} $${price} = $${back}.`, { scene: { t: "coins", list: [paid], unit: "$" } }); }
      const paid = 20, x = t.R(4, 9), y = t.R(3, 9), back = paid - x - y;
      return num(t, `You buy a ${toy} for $${x} and a pencil set for $${y}. You pay with $${paid}. How much change?`, back, [paid - x, x + y, back + 1], "First find the total cost.", `$${x} + $${y} = $${x + y}, and $${paid} ${M} $${x + y} = $${back}.`);
    },

    // ---------- G. sharing and grouping ----------
    share(L, t) {
      const [e, things] = t.P(ITEMS);
      const plates = L === 1 ? 2 : L === 2 ? t.R(3, 4) : t.R(4, 5), each = L === 1 ? t.R(2, 6) : L === 2 ? t.R(2, 5) : t.R(4, 6), total = plates * each;
      return { k: "share", e, plates, total, prompt: `Share ${total} ${things} equally onto ${plates} plates.`, answer: Array(plates).fill(each).join(","), hint: "Give one to each plate, then go round again.", why: `Each plate gets ${each}.`, text: `Share ${total} ${things} equally between ${plates} plates. How many on each?` };
    },
    shareeach(L, t) {
      const [e, things] = t.P(ITEMS), kids = L === 1 ? 2 : t.R(3, 5), each = L === 1 ? t.R(2, 6) : t.R(2, 6), over = L === 3 ? t.R(1, kids - 1) : 0, total = kids * each + over;
      if (L < 3) return num(t, `${total} ${things} are shared between ${kids} children. How many does each child get?`, each, [total - kids, each + 1, kids], "Deal them out one at a time.", `${kids} lots of ${each} make ${total}.`, { scene: { t: "plates", e, counts: Array(kids).fill(0), pile: total } });
      const ask = t.R(0, 1) === 1;
      return num(t, `${total} ${things} are shared fairly between ${kids} children. ${ask ? "How many are left over?" : "How many does each child get?"}`, ask ? over : each, [ask ? each : over, total - kids, (ask ? over : each) + 1], `Share in rounds of ${kids}.`, `Each gets ${each} and ${over} ${over === 1 ? "is" : "are"} left over.`);
    },
    makegroups(L, t) {
      const [e, things] = t.P(ITEMS), size = L === 1 ? 2 : t.R(3, 5), k = L === 1 ? t.R(2, 7) : t.R(2, 5), over = L === 3 ? t.R(1, size - 1) : 0, total = size * k + over;
      if (L < 3) return num(t, `How many groups of ${size} can you make?`, k, [total - size, k + 1, size], `Count off ${size} at a time.`, `${k} groups of ${size} make ${total}.`, { scene: { t: "heap", items: Array(total).fill(e) }, text: `How many groups of ${size} can you make from ${total} ${things}?` });
      return num(t, `You have ${total} ${things} in groups of ${size}. How many MORE do you need to fill one more group?`, size - over, [over, size, k], "How many are left over after the full groups?", `${over} are left over, and ${size - over} more makes a group.`);
    },
    equalgroups(L, t) {
      const KINDS = [["👟", "shoes", "child", "children", 2], ["🚲", "wheels", "bike", "bikes", 2], ["🛞", "wheels", "car", "cars", 4], ["🖐️", "fingers", "hand", "hands", 5], ["🌸", "petals", "flower", "flowers", 5], ["🥚", "eggs", "nest", "nests", 3], ["🍪", "cookies", "jar", "jars", 10]];
      if (L < 3) {
        const [e, what, one, more, per] = t.P(L === 1 ? KINDS.filter(k => k[4] === 2 || k[4] === 3) : KINDS.filter(k => k[4] > 3)), n = t.R(2, L === 1 ? 6 : per === 10 ? 9 : 5), s = n * per;
        return num(t, `${n} ${more}. Each ${one} has ${per} ${what}. How many ${what}?`, s, [n + per, s - per, s + per], `Count in ${per}s.`, `${n} lots of ${per} is ${s}.`, { scene: per === 10 ? { t: "bags", e, groups: [[10, n]], loose: 0 } : { t: "plates", e, counts: Array(n).fill(per) } });
      }
      const cars = t.R(2, 6), bikes = t.R(2, 6), s = cars * 4 + bikes * 2;
      return num(t, `There are ${cars} cars and ${bikes} bikes. How many wheels altogether?`, s, [cars + bikes, (cars + bikes) * 4, s - 2], "Do the cars first, then the bikes.", `${cars * 4} car wheels and ${bikes * 2} bike wheels make ${s}.`);
    },
    arrays(L, t) {
      const [e, things] = t.P(ITEMS), rows = L === 1 ? 2 : t.R(3, 5), cols = L === 1 ? t.R(2, 6) : t.R(3, 6), s = rows * cols;
      if (L < 3) return num(t, `How many ${things}?`, s, [rows + cols, s - cols, s + cols], `Each row has ${cols}. Count in ${cols}s.`, `${rows} rows of ${cols} make ${s}.`, { scene: { t: "array", e, rows, cols }, text: `${rows} rows of ${cols} ${things}. How many?` });
      return num(t, `${s} ${things} are set out in rows of ${cols}. How many rows?`, rows, [cols, s - cols, rows + 1], `Count in ${cols}s until you reach ${s}.`, `${rows} rows of ${cols} make ${s}.`);
    },
    fair(L, t) {
      const [e, things] = t.P(ITEMS);
      if (L === 1) {
        const n = t.R(2, 5), who = t.some(NAMES, 3), pictures = [[n, n], [n, n + 1], [n + 2, n]];
        const options = t.mix([0, 1, 2]).map((k, i) => ({ v: k ? who[i] : "fair", t: who[i], pic: { t: "plates", e, counts: pictures[k] } }));
        options.forEach(o => { o.say = o.t; });
        const winner = options.find(o => o.v === "fair");
        return ch("Who shared fairly?", "fair", options, "Fair means both plates have the same.", `${winner.t} gave ${n} to each plate.`, { keep: true, text: `Who shared fairly? ${options.map(o => `${o.t}: ${o.pic.counts.join(" and ")} ${things}`).join("; ")}` });
      }
      if (L === 2) { const half = t.R(1, 4), low = t.R(1, 5), high = low + 2 * half; return num(t, "How many must move to make the plates fair?", half, [2 * half, half + 1, high], "Every one you move changes both plates.", `Move ${half}, and each plate has ${low + half}.`, { scene: { t: "plates", e, counts: [high, low] }, text: `One plate has ${high} ${things} and one has ${low}. How many must move to make them equal?` }); }
      const each = t.R(3, 7), d = t.R(1, 2), counts = t.mix([each - d, each + d, each]), extra = t.R(0, 1);
      if (extra) counts.push(each);
      return num(t, "If these were shared fairly, how many would be on each plate?", each, [each + d, each - d, counts.reduce((a, b) => a + b, 0)], "Move from the fullest plate to the emptiest.", `Every plate would have ${each}.`, { scene: { t: "plates", e, counts }, text: `Plates have ${counts.join(", ")} ${things}. Shared fairly, how many on each?` });
    },
    halfof(L, t) {
      const [e, things] = t.P(ITEMS);
      if (L < 3) { const h = L === 1 ? t.R(1, 5) : t.R(6, 10), n = 2 * h; return num(t, `What is half of these ${n} ${things}?`, h, [n, h + 1, h - 1], "Make two equal groups.", `${h} + ${h} = ${n}.`, { scene: L === 1 ? { t: "array", e, rows: 2, cols: h } : { t: "objects", e, n, layout: "tens" }, text: `What is half of ${n} ${things}?` }); }
      if (t.R(0, 1)) { const h = t.R(4, 12); return num(t, `Half of my ${things} is ${h}. How many ${things} do I have?`, 2 * h, [h, h + 2, 2 * h - 1], "There are two halves, both the same.", `${h} + ${h} = ${2 * h}.`); }
      const q = t.R(2, 6), n = 4 * q;
      return num(t, `${n} ${things} are shared between 4 friends. That is a quarter each. How many is a quarter?`, q, [2 * q, q + 1, n - 4], "Halve it, then halve it again.", `Half of ${n} is ${2 * q}, and half of that is ${q}.`);
    }
  });
})();
