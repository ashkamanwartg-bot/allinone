/* Sky Islands: questions for patterns, measurement, time, shape, direction, data, and new puzzles. */
(() => {
  "use strict";
  const NAMES = ["Mia", "Noah", "Ava", "Leo", "Zara", "Arjun", "Kai", "Ruby", "Sam", "Isla"];
  const SETS = [["🔴", "🔵", "🟢", "🟡", "🟣"], ["⭐", "🌙", "☀️", "☁️", "🌈"], ["🐨", "🦘", "🐢", "🐬", "🦜"], ["🍎", "🍌", "🍇", "🍓", "🍋"], ["🔺", "🟦", "🟠", "💚", "⬛"]];
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  // Australian seasons
  const SEASONS = [["Summer", "☀️", [11, 0, 1]], ["Autumn", "🍂", [2, 3, 4]], ["Winter", "🧣", [5, 6, 7]], ["Spring", "🌸", [8, 9, 10]]];
  const seasonOf = m => SEASONS.find(s => s[2].includes(m));

  const ch = (prompt, answer, options, hint, why, more = {}) => ({ k: "choice", prompt, answer, options, hint, why, text: prompt, ...more });
  const num = (t, prompt, answer, likely, hint, why, more) => ch(prompt, answer, t.nums(answer, likely), hint, why, more);
  const words = (t, answer, others, n = 4) => t.mix([answer, ...t.some(others.filter(x => x !== answer), n - 1)]).map(v => ({ v, t: v }));
  const ordinal = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");

  const UNITS = { 1: [[0, 1]], 2: [[0, 1, 2], [0, 0, 1], [0, 1, 1]], 3: [[0, 0, 1, 2], [0, 1, 0, 2], [0, 0, 1, 1], [0, 1, 2, 1]] };
  function pattern(t, L) {
    const marks = t.some(t.P(SETS), 3), unit = t.P(UNITS[L]);
    return { marks, unit: unit.map(i => marks[i]), letters: unit.map(i => "ABC"[i]).join(""), at: n => marks[unit[n % unit.length]] };
  }
  const marksOf = list => list.map(v => ({ v, t: v }));

  // ---------- paths on a grid ----------
  const DIRS = [["⬆️", "up", -1, 0], ["⬇️", "down", 1, 0], ["⬅️", "left", 0, -1], ["➡️", "right", 0, 1]];
  const inside = (r, c, n) => r >= 0 && r < n && c >= 0 && c < n;
  function reach(size, start, goal, rocks) {
    const seen = new Map([[String(start), 0]]), queue = [start];
    while (queue.length) {
      const [r, c] = queue.shift();
      for (const [, , dr, dc] of DIRS) {
        const next = [r + dr, c + dc], key = String(next);
        if (inside(next[0], next[1], size) && !seen.has(key) && !rocks.has(key)) { seen.set(key, seen.get(String([r, c])) + 1); queue.push(next); }
      }
    }
    return seen.get(String(goal));
  }
  function walk(t, size, length) {
    // a route that never steps back onto itself
    for (;;) {
      const start = [t.R(0, size - 1), t.R(0, size - 1)], cells = [start], moves = [];
      while (moves.length < length) {
        const [r, c] = cells.at(-1);
        const open = DIRS.filter(([, , dr, dc]) => inside(r + dr, c + dc, size) && !cells.some(x => x[0] === r + dr && x[1] === c + dc));
        if (!open.length) break;
        const d = t.P(open); moves.push(d); cells.push([r + d[2], c + d[3]]);
      }
      if (moves.length === length) return { start, moves, cells, end: cells.at(-1) };
    }
  }
  const grouped = moves => moves.reduce((list, [, name]) => { const last = list.at(-1); if (last?.[0] === name) last[1]++; else list.push([name, 1]); return list; }, []);
  const arrows = moves => moves.map(m => m[0]).join("");

  const SHAPE_SIDES = { triangle: 3, thin: 3, corner: 3, square: 4, rectangle: 4, long: 4, trapezium: 4, rhombus: 4, pentagon: 5, hexagon: 6, arrow: 7, circle: 0, oval: 0 };
  const TRIANGLES = ["triangle", "thin", "corner"], FOURS = ["square", "rectangle", "long", "trapezium", "rhombus"], ROUND = ["circle", "oval"], MANY = ["pentagon", "hexagon", "arrow"];
  const CALL = { thin: "thin triangle", corner: "right-angled triangle", long: "tall rectangle", arrow: "block arrow" };
  const call = s => CALL[s] || s;
  const SOLID = { cube: [6, 8], cuboid: [6, 8], sphere: [0, 0], cylinder: [2, 0], cone: [1, 0] };
  const OBJECTS = { sphere: [["⚽", "soccer ball"], ["🍊", "orange"], ["🌏", "globe"], ["🎱", "pool ball"]], cube: [["🎲", "dice"], ["🧊", "ice cube"]], cylinder: [["🥫", "tin can"], ["🥁", "drum"], ["🔋", "battery"]], cone: [["🍦", "ice-cream cone"], ["🌋", "volcano"]], cuboid: [["📦", "box"], ["🧱", "brick"], ["📕", "book"]] };

  window.SKYQ.add({
    // ---------- H. patterns ----------
    repeat(L, t) {
      const p = pattern(t, L), len = p.unit.length * 2 + t.R(1, p.unit.length), seq = Array.from({ length: len }, (_, i) => p.at(i)), answer = p.at(len);
      return ch("What comes next?", answer, marksOf(t.mix(p.marks)), "Say it aloud. Where does it start again?", `The part that repeats is ${p.unit.join(" ")}.`, { scene: { t: "beads", items: seq }, text: `What comes next? ${seq.join(" ")} __` });
    },
    unit(L, t) {
      const p = pattern(t, L), seq = Array.from({ length: p.unit.length * 3 }, (_, i) => p.at(i)), right = p.unit.join("");
      const turns = p.unit.map((_, i) => [...p.unit.slice(i), ...p.unit.slice(0, i)].join(""));
      const [a, b, c] = p.marks;
      const wrong = t.some([a + b, a + a + b, a + b + b, a + b + c, a + a + b + b, a + b + a + c, b + a + c].filter((s, i, l) => !turns.includes(s) && l.indexOf(s) === i), 2);
      return ch("Which part keeps repeating?", right, marksOf(t.mix([right, ...wrong])), "Find where the first picture starts the same way again.", `${right} comes again and again.`, { keep: true, scene: { t: "list", items: [seq.join(" ")] }, text: `Which part keeps repeating? ${seq.join(" ")}` });
    },
    paint(L, t) {
      const p = pattern(t, L), shown = Array.from({ length: Math.max(4, p.unit.length + (L === 1 ? 2 : 1)) }, (_, i) => p.at(i)), blanks = L + 1;
      const answer = Array.from({ length: blanks }, (_, i) => p.at(shown.length + i)).join("");
      const next = Array.from({ length: blanks }, (_, i) => p.at(shown.length + i));
      return { k: "paint", shown, next, blanks, colours: t.mix(p.marks), prompt: `Paint the next ${blanks}.`, answer, hint: "Say the repeating part, then carry on.", why: `The repeating part is ${p.unit.join(" ")}.`, text: `Finish the pattern: ${shown.join(" ")} ${"__ ".repeat(blanks).trim()}` };
    },
    gap(L, t) {
      const p = pattern(t, L), len = p.unit.length * 3, seq = Array.from({ length: len }, (_, i) => p.at(i)), size = L === 3 ? 2 : 1, at = t.R(p.unit.length, len - size - 1);
      const right = seq.slice(at, at + size).join(""), items = seq.map((v, i) => i >= at && i < at + size ? null : v);
      const pool = L === 3 ? p.marks.flatMap(x => p.marks.map(y => x + y)) : p.marks;
      return ch("What is missing?", right, marksOf(t.mix([right, ...t.some(pool.filter(x => x !== right), 2)])), "Look for the same spot earlier in the pattern.", `The part that repeats is ${p.unit.join(" ")}.`, { keep: true, scene: { t: "row", items }, text: `Fill the gap: ${items.map(x => x ?? "__").join(" ")}` });
    },
    code(L, t) {
      const CODES = L === 1 ? ["AB", "AAB", "ABB"] : L === 2 ? ["AAB", "ABB", "ABC", "AB"] : ["AABB", "ABCB", "ABAC", "AABC"];
      const marks = t.some(t.P(SETS), 3), code = t.P(CODES), draw = c => [...c.repeat(2)].map(x => marks["ABC".indexOf(x)]).join(" ");
      if (L > 1 && t.R(0, 1)) return ch(`Which one is an ${code} pattern?`, code, t.some(CODES.filter(c => c !== code), 2).concat(code).sort().map(c => ({ v: c, t: draw(c), say: c })), "Give each new picture a new letter.", `${draw(code)} is ${code}.`, { keep: true, text: `Which one is an ${code} pattern?  ${t.mix(CODES).map(draw).join("   |   ")}` });
      return ch("Which letters match this pattern?", code, t.mix(CODES).map(v => ({ v, t: v })), "The first picture is A. A new picture gets the next letter.", `It goes ${code}, ${code}.`, { keep: true, scene: { t: "list", items: [draw(code)] }, text: `Which letters match? ${draw(code)}` });
    },
    nth(L, t) {
      const p = pattern(t, Math.min(2, L)), n = L === 1 ? t.R(6, 8) : L === 2 ? t.R(9, 12) : t.R(14, 24), answer = p.at(n - 1);
      const seq = Array.from({ length: p.unit.length * 2 }, (_, i) => p.at(i));
      return ch(`What will the ${ordinal(n)} one be?`, answer, marksOf(t.mix(p.marks)), `The pattern comes in groups of ${p.unit.length}.`, `Count on in groups of ${p.unit.length}. The ${ordinal(n)} is ${answer}.`, { scene: { t: "list", items: [seq.join(" ") + " …"] }, text: `${seq.join(" ")} … What is the ${ordinal(n)} one?` });
    },
    grow(L, t) {
      const step = L === 1 ? t.P([2, 5, 10]) : L === 2 ? t.P([3, 4, 5, 2]) : t.P([3, 4, 6, 9]), back = L === 3 && t.R(0, 1) === 1;
      const start = L === 1 ? step * t.R(0, 5) : t.R(1, 20);
      let items = Array.from({ length: 5 }, (_, i) => start + i * step);
      if (back) items.reverse();
      const answer = items.pop();
      return num(t, "What comes next?", answer, [answer + 1, answer - 1, items[3] + 1], "How big is each jump?", `The numbers go ${back ? "down" : "up"} by ${step}.`, { scene: { t: "row", items: [...items, null] }, text: `What comes next? ${items.join(", ")}, __` });
    },
    dots(L, t) {
      const step = L === 1 ? t.R(1, 3) : L === 2 ? t.R(2, 5) : t.R(2, 4), first = t.R(1, L === 1 ? 4 : 5), ask = L === 1 ? t.R(4, 5) : L === 2 ? t.R(5, 6) : t.R(7, 10);
      const at = k => first + step * (k - 1), counts = [at(1), at(2), at(3)];
      return num(t, `How many dots in picture ${ask}?`, at(ask), [at(ask - 1), at(ask) + step, at(3) + 1], "How many more dots each time?", `It grows by ${step}, so picture ${ask} has ${at(ask)}.`, { scene: { t: "dots", counts }, text: `Picture 1 has ${counts[0]} dots, picture 2 has ${counts[1]}, picture 3 has ${counts[2]}. How many in picture ${ask}?` });
    },

    // ---------- I. length, mass and capacity ----------
    longer(L, t) {
      const set = t.some([["pencil", "✏️"], ["worm", "🪱"], ["ribbon", "🎀"], ["snake", "🐍"], ["carrot", "🥕"], ["brush", "🖌️"]], L + 1), lengths = t.some([2, 3, 4, 5, 6, 7, 8, 9, 10], L + 1);
      const ranked = set.map((s, i) => [s, lengths[i]]).sort((a, b) => b[1] - a[1]), long = t.R(0, 1) === 1;
      const pick = L === 1 ? (long ? 0 : 1) : L === 2 ? (long ? 0 : 2) : (long ? 1 : 2);
      const word = L === 1 ? (long ? "longer" : "shorter") : L === 2 ? (long ? "longest" : "shortest") : (long ? "second longest" : "second shortest"), answer = ranked[pick][0][0];
      return ch(`Which is ${word}?`, answer, set.map(s => ({ v: s[0], t: `${s[1]} ${s[0]}` })), "They all start at the same line. Look at the other end.", `From longest: ${ranked.map(r => r[0][0]).join(", ")}.`, { scene: { t: "ruler", bars: set.map((s, i) => [s[1], 0, lengths[i]]) }, text: `${set.map((s, i) => `${s[0]} ${lengths[i]} blocks`).join(", ")}. Which is ${word}?` });
    },
    measure(L, t) {
      const [e, thing] = t.P([["✏️", "pencil"], ["🐍", "snake"], ["🥕", "carrot"], ["🪱", "worm"], ["🎀", "ribbon"], ["🚂", "train"]]);
      const len = L === 1 ? t.R(3, 7) : L === 2 ? t.R(6, 12) : t.R(4, 9), from = L === 3 ? t.R(1, 3) : 0;
      return { k: "measure", e, len, from, prompt: `Lay blocks under the ${thing}. How long is it?`, answer: len, hint: from ? "The blocks start where the object starts, not at the edge." : "Add blocks until they reach the end. No more.", why: `The ${thing} is ${len} blocks long.`, text: `Blocks are laid end to end under a ${thing}. Exactly ${len} fit from one end to the other. How many blocks long is the ${thing}?` };
    },
    goodmeasure(L, t) {
      const [e, thing] = t.P([["✏️", "pencil"], ["🥕", "carrot"], ["🎀", "ribbon"], ["🐍", "snake"]]), len = t.R(4, 7);
      const modes = L === 1 ? ["good", "gap"] : L === 2 ? ["good", "gap", "overlap"] : ["good", "gap", "overlap", "late"], who = t.some(NAMES, modes.length);
      const options = t.mix(modes).map((mode, i) => ({ v: mode, t: who[i], say: who[i], pic: { t: "units", e, len, mode } }));
      const winner = options.find(o => o.v === "good").t;
      return ch(`Who measured the ${thing} correctly?`, "good", options, "Look for gaps, overlaps and where the blocks start.", `${winner} started at the end and left no gaps or overlaps.`, { keep: true, text: `${options.map(o => `${o.t}'s blocks ${({ good: "touch end to end", gap: "have gaps", overlap: "overlap", late: "start part way along" })[o.v]}`).join("; ")}. Who measured the ${len}-block ${thing} correctly?` });
    },
    units(L, t) {
      const THINGS = ["desk", "table", "mat", "window", "bench", "bookshelf"], thing = t.P(THINGS);
      const UNITS = [["paper clip", 1], ["crayon", 2], ["pencil", 3], ["ruler", 6], ["broom", 12]];
      const [small, big] = t.some(UNITS, 2).sort((a, b) => a[1] - b[1]);
      if (L === 1) { const more = t.R(0, 1) === 1, answer = more ? small[0] : big[0]; return ch(`You measure a ${thing}. Which unit will you need ${more ? "MORE" : "FEWER"} of?`, answer, words(t, answer, [small[0], big[0]], 2), "Picture laying them end to end.", `A ${small[0]} is shorter, so you need more of them.`, { text: `Measuring a ${thing}: will you need ${more ? "more" : "fewer"} ${small[0]}s or ${big[0]}s?` }); }
      if (L === 2) { const n = t.R(3, 7), m = n + t.R(2, 8), [a, b] = t.some(["spoons", "shoes", "sticks", "blocks", "straws"], 2); return ch(`A ${thing} is ${n} ${a} long, or ${m} ${b} long. Which unit is longer?`, a, words(t, a, [a, b], 2), "Fewer units means each one is bigger.", `It takes only ${n} ${a}, so each is longer.`); }
      const n = t.R(3, 8), k = t.P([2, 3]), s = n * k;
      return num(t, `A ${thing} is ${n} shoes long. Each shoe is ${k} blocks long. How many blocks long is the ${thing}?`, s, [n + k, s - k, s + k], `Count in ${k}s, once for each shoe.`, `${n} lots of ${k} is ${s} blocks.`);
    },
    lendiff(L, t) {
      const [a, b] = t.some([["snake", "🐍"], ["worm", "🪱"], ["ribbon", "🎀"], ["carrot", "🥕"], ["pencil", "✏️"]], 2);
      if (L === 1) { const x = t.R(5, 10), y = t.R(2, x - 2); return num(t, `How many blocks longer is the ${a[0]}?`, x - y, [x, x + y, y], "Count only the part that sticks out.", `${x} − ${y} = ${x - y}.`, { scene: { t: "ruler", bars: [[a[1], 0, x], [b[1], 0, y]] }, text: `The ${a[0]} is ${x} blocks and the ${b[0]} is ${y}. How much longer is the ${a[0]}?` }); }
      if (L === 2) { const x = t.R(4, 11), y = t.R(3, 20 - x); return num(t, `A ${x}-block ${a[0]} and a ${y}-block ${b[0]} are laid end to end. How long are they together?`, x + y, [Math.abs(x - y), x + y - 1], "End to end means add.", `${x} + ${y} = ${x + y}.`); }
      const x = t.R(3, 7), k = t.R(2, 5), total = x + x + k;
      return num(t, `A ${a[0]} is ${x} blocks long. A ${b[0]} is ${k} blocks longer. How long are they end to end?`, total, [x + k, 2 * x, total - 1], `First find how long the ${b[0]} is.`, `The ${b[0]} is ${x + k}, and ${x} + ${x + k} = ${total}.`);
    },
    massblocks(L, t) {
      const [a, b] = t.some([["apple", "🍎"], ["banana", "🍌"], ["ball", "⚽"], ["book", "📕"], ["shoe", "👟"], ["cup", "☕"]], 2);
      if (L === 1) { const x = t.R(3, 12); let y = t.R(3, 11); if (y >= x) y++; const heavy = t.R(0, 1) === 1, answer = (x > y) === heavy ? a[0] : b[0]; return ch(`Which is ${heavy ? "heavier" : "lighter"}?`, answer, [a, b].map(o => ({ v: o[0], t: `${o[1]} ${o[0]}` })), "More cubes to balance it means more mass.", `The ${a[0]} needs ${x} cubes and the ${b[0]} needs ${y}.`, { scene: { t: "eqs", lines: [`${a[1]} = ${x} cubes`, `${b[1]} = ${y} cubes`] }, text: `The ${a[0]} balances ${x} cubes and the ${b[0]} balances ${y}. Which is ${heavy ? "heavier" : "lighter"}?` }); }
      if (L === 2) { const x = t.R(9, 18), y = t.R(3, x - 2); return num(t, `How many cubes heavier is the ${a[0]} than the ${b[0]}?`, x - y, [x + y, y, x], "Find the difference.", `${x} − ${y} = ${x - y}.`, { scene: { t: "eqs", lines: [`${a[1]} = ${x} cubes`, `${b[1]} = ${y} cubes`] }, text: `The ${a[0]} balances ${x} cubes and the ${b[0]} balances ${y}. How many cubes heavier is the ${a[0]}?` }); }
      const each = t.R(2, 6), n = t.R(2, 3), more = t.P([1, 4].filter(v => v !== n));
      return num(t, `${n} ${a[0]}s balance ${n * each} cubes. All ${a[0]}s are the same. How many cubes balance ${more} ${a[0]}${more > 1 ? "s" : ""}?`, more * each, [n * each + 1, n * each - 1, each + more], `First find the cubes for one ${a[0]}.`, `One ${a[0]} is ${each} cubes, so ${more} ${more > 1 ? "are" : "is"} ${more * each}.`, { scene: { t: "eqs", lines: [`${a[1].repeat(n)} = ${n * each} cubes`, `${a[1].repeat(more)} = ?`] } });
    },
    capacity(L, t) {
      const names = t.some(NAMES, 3);
      if (L === 1) {
        const sizes = t.mix([[34, 46], [56, 78], [80, 112]]), most = t.R(0, 1) === 1, area = s => s[0] * s[1], sorted = [...sizes].sort((a, b) => area(b) - area(a)), target = most ? sorted[0] : sorted.at(-1);
        const answer = names[sizes.indexOf(target)];
        return ch(`Whose cup holds the ${most ? "most" : "least"}?`, answer, names.map(v => ({ v, t: v })), "Think about how much fits inside.", `${answer}'s cup is the ${most ? "biggest" : "smallest"}.`, { scene: { t: "cups", list: sizes.map((s, i) => [names[i], s[0], s[1], 0]) }, text: `${names.map((n, i) => `${n}'s cup is ${["small", "medium", "large"][[34, 56, 80].indexOf(sizes[i][0])]}`).join(", ")}. Which holds the ${most ? "most" : "least"}?` });
      }
      if (L === 2) {
        const levels = t.some([15, 30, 45, 60, 75, 90], 3), most = t.R(0, 1) === 1, answer = names[levels.indexOf(most ? Math.max(...levels) : Math.min(...levels))];
        return ch(`The cups are the same. Who has the ${most ? "most" : "least"} juice?`, answer, names.map(v => ({ v, t: v })), "Look at how high the juice is.", `${answer}'s juice is the ${most ? "highest" : "lowest"}.`, { scene: { t: "cups", list: levels.map((h, i) => [names[i], 60, 100, h]) }, text: `${names.map((n, i) => `${n}'s cup is ${levels[i]}% full`).join(", ")}. Who has the ${most ? "most" : "least"}?` });
      }
      const cups = t.R(2, 5), jugs = t.R(2, 4), s = cups * jugs;
      return num(t, `A jug fills ${cups} cups. A bucket holds ${jugs} jugs. How many cups can the bucket fill?`, s, [cups + jugs, s - cups, s + cups], "Count the cups for one jug at a time.", `${jugs} jugs of ${cups} cups is ${s} cups.`);
    },
    sortsize(L, t) {
      const LISTS = [["lightest to heaviest", [["🪶", "feather"], ["🍎", "apple"], ["🧱", "brick"], ["🐕", "dog"], ["🚗", "car"], ["🐘", "elephant"], ["✈️", "plane"]]],
        ["shortest to tallest", [["🐜", "ant"], ["🐁", "mouse"], ["🐈", "cat"], ["🧒", "child"], ["🦒", "giraffe"], ["🏢", "building"], ["⛰️", "mountain"]]],
        ["holds least to holds most", [["🥄", "spoon"], ["☕", "cup"], ["🫖", "teapot"], ["🪣", "bucket"], ["🛁", "bathtub"], ["🏊", "pool"]]]];
      const [rule, all] = t.P(LISTS), chosen = t.some(all.map((_, i) => i), L + 2), sorted = [...chosen].sort((a, b) => a - b);
      const tiles = chosen.map(i => all[i][1]);
      if (String(chosen) === String(sorted)) tiles.reverse();
      const labels = Object.fromEntries(all.map(([e, n]) => [n, `${e} ${n}`]));
      return { k: "order", tiles, labels, prompt: `Put them in order: ${rule}.`, answer: sorted.map(i => all[i][1]).join(","), hint: "Find the two ends first.", why: `The order is ${sorted.map(i => all[i][1]).join(", ")}.`, text: `Order from ${rule}: ${tiles.join(", ")}` };
    },

    // ---------- J. time ----------
    days(L, t) {
      const d = t.R(0, 6), day = i => DAYS[((i % 7) + 7) % 7];
      let prompt, answer;
      if (L === 1) { const after = t.R(0, 1) === 1; prompt = `Which day comes just ${after ? "after" : "before"} ${day(d)}?`; answer = day(d + (after ? 1 : -1)); }
      else if (L === 2) [prompt, answer] = t.P([[`Today is ${day(d)}. What was yesterday?`, day(d - 1)], [`Today is ${day(d)}. What is tomorrow?`, day(d + 1)], [`Yesterday was ${day(d)}. What is tomorrow?`, day(d + 2)], [`Tomorrow is ${day(d)}. What was yesterday?`, day(d - 2)]]);
      else { const k = t.P([8, 9, 10, 13, 14, 15, 3, 4]), back = k < 5 && t.R(0, 1) === 1; prompt = back ? `Today is ${day(d)}. What day was it ${k} days ago?` : `Today is ${day(d)}. What day will it be in ${k} days?`; answer = day(d + (back ? -k : k)); }
      return ch(prompt, answer, words(t, answer, DAYS), L === 3 ? "Seven days later is the same day again." : "Say the days of the week in order.", `The answer is ${answer}.`);
    },
    months(L, t) {
      const m = t.R(0, 11), month = i => MONTHS[((i % 12) + 12) % 12];
      let prompt, answer;
      if (L === 1) { const after = t.R(0, 2) > 0; prompt = `Which month comes just ${after ? "after" : "before"} ${month(m)}?`; answer = month(m + (after ? 1 : -1)); }
      else if (L === 2) [prompt, answer] = t.P([[`Which month is between ${month(m - 1)} and ${month(m + 1)}?`, month(m)], [`Which is the ${ordinal(m + 1)} month of the year?`, month(m)], [`Which month comes two months after ${month(m)}?`, month(m + 2)]]);
      else { const k = t.R(3, 7), back = t.R(0, 1) === 1; prompt = back ? `Which month is ${k} months before ${month(m)}?` : `Which month is ${k} months after ${month(m)}?`; answer = month(m + (back ? -k : k)); }
      return ch(prompt, answer, words(t, answer, MONTHS), "After December comes January again.", `The answer is ${answer}.`);
    },
    seasons(L, t) {
      const names = SEASONS.map(s => s[0]), options = answer => SEASONS.map(([n, e]) => ({ v: n, t: `${e} ${n}`, say: n }));
      const m = t.R(0, 11), s = t.R(0, 3);
      if (L === 1) { const answer = seasonOf(m)[0]; return ch(`In Australia, which season is ${MONTHS[m]} in?`, answer, options(), "Summer starts in December.", `${MONTHS[m]} is in ${answer.toLowerCase()}.`); }
      if (L === 2) {
        if (t.R(0, 1)) { const answer = MONTHS[SEASONS[s][2][0]]; return ch(`Which month starts ${names[s].toLowerCase()} in Australia?`, answer, t.mix(SEASONS.map(x => MONTHS[x[2][0]])).map(v => ({ v, t: v })), "Summer starts in December. Each season is three months.", `${names[s]} starts in ${answer}.`); }
        const after = t.R(0, 1) === 1, answer = names[(s + (after ? 1 : 3)) % 4]; return ch(`Which season comes ${after ? "after" : "before"} ${names[s].toLowerCase()}?`, answer, options(), "Summer, autumn, winter, spring, and round again.", `It is ${answer.toLowerCase()}.`);
      }
      const k = t.P([3, 4, 6, 9]), answer = seasonOf((m + k) % 12)[0];
      return ch(`It is ${MONTHS[m]} in Australia. What season will it be in ${k} months?`, answer, options(), `Count ${k} months on, then find its season.`, `${k} months after ${MONTHS[m]} is ${MONTHS[(m + k) % 12]}, which is in ${answer.toLowerCase()}.`);
    },
    howlong(L, t) {
      const EVENTS = { minutes: ["brushing your teeth", "eating a sandwich", "tying your shoes", "having a shower"], hours: ["a night's sleep", "a school day", "a long car trip", "a day at the beach"], weeks: ["the summer school holidays", "growing a bean plant", "a school term"], years: ["a puppy becoming an old dog", "a gum tree growing tall", "growing from a baby to a school child"] };
      const UNIT = Object.keys(EVENTS);
      if (L === 1) { const [i, j] = t.some([0, 1, 2, 3], 2), a = t.P(EVENTS[UNIT[i]]), b = t.P(EVENTS[UNIT[j]]), more = t.R(0, 1) === 1, answer = (i > j) === more ? a : b; return ch(`Which takes ${more ? "longer" : "less time"}?`, answer, t.mix([a, b]).map(v => ({ v, t: v })), "Picture doing each one.", `${answer} takes ${more ? "longer" : "less time"}.`, { text: `Which takes ${more ? "longer" : "less time"}: ${a} or ${b}?` }); }
      if (L === 2) { const u = t.P(UNIT), e = t.P(EVENTS[u]); return ch(`Would you measure ${e} in minutes, hours, weeks or years?`, u, UNIT.map(v => ({ v, t: v })), "Is it quicker than a day, or much longer?", `We measure ${e} in ${u}.`, { keep: true }); }
      const [big, small, k] = t.P([["weeks", "days", 7], ["years", "months", 12], ["days", "hours", 24]]), n = big === "days" ? t.R(1, 2) : big === "years" ? t.R(1, 4) : t.R(2, 8), s = n * k;
      const extra = t.R(0, 1) ? t.R(1, 5) : 0;
      return num(t, `How many ${small} are in ${n} ${n > 1 ? big : big.slice(0, -1)}${extra ? ` and ${extra} ${extra > 1 ? small : small.slice(0, -1)}` : ""}?`, s + extra, [n + k + extra, s + extra - 1, s], `One ${big.slice(0, -1)} has ${k} ${small}.`, `${n} lots of ${k} ${small}${extra ? ` and ${extra} more` : ""} is ${s + extra}.`);
    },
    sequence(L, t) {
      const DAY = [["⏰", "wake up"], ["🥣", "eat breakfast"], ["🎒", "go to school"], ["🥪", "eat lunch"], ["🏡", "walk home"], ["🍝", "eat dinner"], ["🛁", "have a bath"], ["🛌", "go to sleep"]];
      const GROW = [["🌰", "plant a seed"], ["💧", "water it"], ["🌱", "a shoot comes up"], ["🌿", "leaves grow"], ["🌻", "a flower opens"], ["🍂", "petals fall"]];
      const all = t.P([DAY, GROW]), chosen = t.some(all.map((_, i) => i), L + 2), sorted = [...chosen].sort((a, b) => a - b), tiles = chosen.map(i => all[i][1]);
      if (String(chosen) === String(sorted)) tiles.reverse();
      return { k: "order", tiles, labels: Object.fromEntries(all.map(([e, n]) => [n, `${e} ${n}`])), prompt: "Tap them in the order they happen.", answer: sorted.map(i => all[i][1]).join(","), hint: "Which one must happen before the others?", why: `The order is: ${sorted.map(i => all[i][1]).join(", ")}.`, text: `Put in order: ${tiles.join(", ")}` };
    },
    calendar(L, t) {
      const m = t.R(0, 11), start = t.R(0, 6), length = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
      const scene = { t: "calendar", title: MONTHS[m], start, days: length }, dayOf = date => DAYS[(start + date - 1) % 7], lead = `In a ${MONTHS[m]} that starts on a ${DAYS[start]}`;
      if (L === 1) { const d = t.R(2, 28), answer = dayOf(d); return ch(`What day is the ${ordinal(d)}?`, answer, words(t, answer, DAYS), "Find the number, then look up to the top of its column.", `The ${ordinal(d)} is a ${answer}.`, { scene, text: `${lead}, what day is the ${ordinal(d)}?` }); }
      if (L === 2) { const w = t.R(0, 6), k = t.R(1, 4), first = 1 + ((w - start + 7) % 7), date = first + 7 * (k - 1); return num(t, `What is the date of the ${ordinal(k)} ${DAYS[w]}?`, date, [date - 7, date + 7, date + 1], `Find the ${DAYS[w].slice(0, 3)} column and count down.`, `It is the ${ordinal(date)}.`, { scene, text: `${lead}, what is the date of the ${ordinal(k)} ${DAYS[w]}?` }); }
      const d = t.R(2, 10), weeks = t.R(1, 2), extra = t.R(1, 4), date = d + weeks * 7 + extra;
      return num(t, `Today is the ${ordinal(d)}. What date is it in ${weeks} week${weeks > 1 ? "s" : ""} and ${extra} day${extra > 1 ? "s" : ""}?`, date, [date - 7, d + weeks + extra, date + 1], "A week is one step down the calendar.", `It is the ${ordinal(date)}.`, { scene: { ...scene, mark: d }, text: `Today is the ${ordinal(d)}. What date is it in ${weeks} week(s) and ${extra} day(s)?` });
    },

    // ---------- K. shapes and objects ----------
    sides(L, t) {
      const turn = () => t.R(0, 7) * 15;
      if (L < 3) {
        const s = t.P(L === 1 ? [...TRIANGLES, "square", "rectangle", "long"] : ["trapezium", "rhombus", "pentagon", "hexagon", "arrow", "thin", "corner"]), n = SHAPE_SIDES[s], what = t.P(["sides", "corners"]), rot = turn();
        return num(t, `How many ${what} does it have?`, n, [n + 1, n - 1, n + 2], "Touch each one once as you count.", `It has ${n} ${what}.`, { scene: { t: "shape", shape: s, rot }, text: `How many ${what} does a ${call(s)} have?` });
      }
      const set = Array.from({ length: t.R(2, 3) }, () => t.P(["triangle", "square", "rectangle", "pentagon", "hexagon", "circle"])), total = set.reduce((a, s) => a + SHAPE_SIDES[s], 0);
      return num(t, "How many straight sides altogether?", total, [total + 1, total - 1, set.length * 4], "Count one shape at a time, then add.", `${set.map(s => SHAPE_SIDES[s]).join(" + ")} = ${total}. A circle has no straight sides.`, { scene: { t: "shapes", list: set }, text: `How many straight sides altogether: ${set.map(call).join(", ")}?` });
    },
    pickshape(L, t) {
      const RULES = L === 1 ? [["all the triangles", TRIANGLES, [...FOURS, ...ROUND]], ["all the shapes with no corners", ROUND, [...TRIANGLES, ...FOURS]], ["all the shapes with 4 sides", FOURS, [...TRIANGLES, ...ROUND]]]
        : L === 2 ? [["all the triangles", TRIANGLES, [...FOURS, "pentagon", "arrow"]], ["all the shapes with 4 sides", FOURS, [...TRIANGLES, "pentagon", "hexagon"]]]
        : [["all the shapes with more than 4 sides", MANY, [...FOURS, ...TRIANGLES]], ["all the shapes with fewer than 4 sides", TRIANGLES, [...FOURS, ...MANY]], ["all the shapes with exactly 4 corners", FOURS, [...MANY, ...TRIANGLES]]];
      const [rule, yes, no] = t.P(RULES), total = [6, 8, 9][L - 1], good = t.R(2, Math.min(4, total - 3));
      const shapes = t.mix([...Array.from({ length: good }, () => t.P(yes)), ...Array.from({ length: total - good }, () => t.P(no))]).map(s => [s, t.R(0, 11) * 15]);
      const answer = shapes.map(([s], i) => yes.includes(s) ? i : -1).filter(i => i >= 0).join(",");
      return { k: "pick", cols: total === 9 ? 3 : total / 2, prompt: `Tap ${rule}.`, items: shapes.map(([s, rot]) => ({ shape: s, rot, say: call(s) })), answer, hint: "A shape keeps its name when it turns. Count its sides.", why: `There are ${good}.`, text: `Circle ${rule}: ${shapes.map(([s]) => call(s)).join(", ")}` };
    },
    samediff(L, t) {
      const GROUPS = L === 1 ? [["triangles", TRIANGLES], ["shapes with no corners", ROUND], ["four-sided shapes", FOURS]] : L === 2 ? [["triangles", TRIANGLES], ["four-sided shapes", FOURS]] : [["shapes with more than 4 sides", MANY], ["four-sided shapes", FOURS], ["shapes with no corners", ROUND]];
      const [rule, members] = t.P(GROUPS), mixed = t.mix(members), shown = Array.from({ length: 3 }, (_, i) => [mixed[i % mixed.length], t.R(0, 11) * 15]);
      const right = mixed[3] || t.P(members), wrong = t.some(Object.keys(SHAPE_SIDES).filter(s => !members.includes(s)), L + 1);
      return ch("Which one belongs with these?", right, t.mix([right, ...wrong]).map(s => ({ v: s, shape: s, rot: t.R(0, 11) * 15, t: "", say: call(s) })), "What do all three have in common?", `They are all ${rule}.`, { keep: true, scene: { t: "shapes", list: shown.map(x => x[0]), turns: shown.map(x => x[1]) }, text: `A ${shown.map(x => call(x[0])).join(", a ")} belong together. Which of these joins them: ${[right, ...wrong].map(call).sort().join(", ")}?` });
    },
    things(L, t) {
      // a cube is also a cuboid, so the two never appear together
      const skip = t.P(["cube", "cuboid"]), kinds = Object.keys(OBJECTS).filter(k => k !== skip);
      if (L === 1) { const set = t.some(kinds, 3), answer = t.P(set), shown = set.map(k => [k, t.P(OBJECTS[k])]); return ch(`Which one is shaped like a ${answer}?`, answer, shown.map(([k, [e, n]]) => ({ v: k, t: `${e} ${n}`, say: n })), "Picture the shape, then look for it.", `The ${shown.find(x => x[0] === answer)[1][1]} is shaped like a ${answer}.`, { text: `Which is shaped like a ${answer}: ${shown.map(x => x[1][1]).join(", ")}?` }); }
      if (L === 2) { const k = t.P(kinds), [e, n] = t.P(OBJECTS[k]); return ch(`What shape is the ${n}?`, k, t.mix([k, ...t.some(kinds.filter(x => x !== k), 2)]).map(v => ({ v, solid: v, t: v, say: v })), "Is it round? Does it have flat faces?", `The ${n} is a ${k}.`, { scene: { t: "picture", e }, text: `What 3D shape is a ${n}?` }); }
      const pair = t.P(["sphere", "cylinder", "cuboid"]), two = t.some(OBJECTS[pair], 2), others = t.some(kinds.filter(x => x !== pair), 3).map(k => t.P(OBJECTS[k]));
      const items = t.mix([...two, ...others]), answer = items.map((x, i) => two.includes(x) ? i : -1).filter(i => i >= 0).join(",");
      return { k: "pick", cols: 5, prompt: "Find the two things that are the same shape.", items: items.map(([e, n]) => ({ html: `<span class="toy">${e}<b>${n}</b></span>`, say: n })), answer, hint: "Ignore colour and size. Look at the outline.", why: `${two[0][1]} and ${two[1][1]} are both shaped like a ${pair}.`, text: `Which two are the same shape: ${items.map(x => x[1]).join(", ")}?` };
    },
    faces(L, t) {
      const names = Object.keys(SOLID);
      if (L === 1) {
        const [rule, yes] = t.P([["can roll", ["sphere", "cylinder", "cone"]], ["can stack on top of each other", ["cube", "cuboid", "cylinder"]], ["have a flat circle face", ["cylinder", "cone"]], ["have no curved parts", ["cube", "cuboid"]], ["have square or rectangle faces", ["cube", "cuboid"]]]);
        const set = t.mix(names), answer = set.map((n, i) => yes.includes(n) ? i : -1).filter(i => i >= 0).join(",");
        return { k: "pick", cols: 5, prompt: `Tap all the objects that ${rule}.`, items: set.map(n => ({ html: window.SKYW ? window.SKYW.solid(n) : n, say: n })), answer, hint: "Imagine holding each one.", why: `${yes.join(", ")} ${rule}.`, text: `Which of these ${rule}: ${set.join(", ")}?` };
      }
      if (L === 2) { const n = t.P(names), what = n === "cube" || n === "cuboid" ? t.P(["flat faces", "corners"]) : "flat faces", answer = SOLID[n][what === "corners" ? 1 : 0]; return num(t, `How many ${what} does a ${n} have?`, answer, [answer + 1, answer - 1, answer + 2], "Count the top, the bottom and all the way round.", `A ${n} has ${answer} ${what}.`, { scene: { t: "solid", solid: n } }); }
      const a = t.P(["cube", "cuboid"]), b = t.P(["cylinder", "cone"]), x = t.R(1, 3), y = t.R(1, 3), total = x * 6 + y * SOLID[b][0];
      return num(t, `How many flat faces altogether on ${x} ${a}${x > 1 ? "s" : ""} and ${y} ${b}${y > 1 ? "s" : ""}?`, total, [total + 1, (x + y) * 6, total - 2], "Find the faces on one of each first.", `${x * 6} and ${y * SOLID[b][0]} make ${total}.`);
    },

    // ---------- L. position and directions ----------
    follow(L, t) {
      const size = L === 1 ? 4 : 5;
      let path, parts;
      do { path = walk(t, size, L === 1 ? t.R(1, 3) : L === 2 ? t.R(3, 4) : t.R(5, 7)); parts = grouped(path.moves); }
      while (L === 1 ? parts.length !== 1 : L === 2 ? parts.length !== 2 : parts.length < 3);
      const words = parts.map(([d, n]) => `${n} ${d}`).join(", then ");
      return { k: "move", size, start: path.start, prompt: `Move the kangaroo ${words}.`, answer: String(path.end), hint: "Do one instruction at a time.", why: `Go ${words}.`, text: `On a ${size} by ${size} grid, start at row ${path.start[0] + 1}, column ${path.start[1] + 1}. Move ${words}. Where are you?` };
    },
    findstar(L, t) {
      const size = L === 1 ? 4 : 5, need = L === 1 ? 2 : L === 2 ? 4 : 6, stones = L === 1 ? 0 : L === 2 ? 5 : 8;
      let start, goal, rocks, steps;
      do {
        start = [t.R(0, size - 1), t.R(0, size - 1)]; goal = [t.R(0, size - 1), t.R(0, size - 1)];
        rocks = new Set();
        while (rocks.size < stones) { const key = String([t.R(0, size - 1), t.R(0, size - 1)]); if (key !== String(start) && key !== String(goal)) rocks.add(key); }
        steps = reach(size, start, goal, rocks);
      } while (!(steps >= need));
      return { k: "move", size, start, goal, rocks: [...rocks], prompt: stones ? "Get the kangaroo to the star. It cannot cross rocks." : "Get the kangaroo to the star.", answer: String(goal), hint: "Trace a path with your eyes before you move.", why: `The shortest way takes ${steps} steps.`, text: `Draw a path to the star on a ${size} by ${size} grid with ${stones} rocks. Start row ${start[0] + 1}, column ${start[1] + 1}; star row ${goal[0] + 1}, column ${goal[1] + 1}.` };
    },
    whereend(L, t) {
      const size = L === 1 ? 3 : 4, ANIMALS = [["🐨", "koala"], ["🐢", "turtle"], ["🦜", "parrot"], ["🐬", "dolphin"], ["🐊", "crocodile"], ["🐍", "snake"], ["🦆", "duck"]];
      const path = walk(t, size, L === 1 ? 2 : L === 2 ? t.R(3, 4) : t.R(5, 6)), set = t.some(ANIMALS, 4), cells = { [path.start]: "🦘", [path.end]: set[0][0] };
      for (const [e] of set.slice(1)) { let key; do key = String([t.R(0, size - 1), t.R(0, size - 1)]); while (cells[key]); cells[key] = e; }
      const steps = grouped(path.moves).map(([d, n]) => `${n} ${d}`).join(", ");
      return ch("The kangaroo follows the arrows. Who does it reach?", set[0][1], t.mix(set).map(([e, n]) => ({ v: n, t: `${e} ${n}`, say: n })), "Move your finger one arrow at a time.", `It reaches the ${set[0][1]}.`, { scene: { t: "route", size, cells, arrows: arrows(path.moves) }, text: `A kangaroo moves ${steps} on a ${size} by ${size} grid starting at row ${path.start[0] + 1}, column ${path.start[1] + 1}. The ${set[0][1]} is at row ${path.end[0] + 1}, column ${path.end[1] + 1}. Who does it reach?` });
    },
    writepath(L, t) {
      const size = L === 1 ? 3 : 4;
      const path = walk(t, size, L === 1 ? 3 : L === 2 ? 4 : 6), free = [];
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!path.cells.some(x => x[0] === r && x[1] === c)) free.push(`${r},${c}`);
      const rocks = new Set(t.some(free, Math.min(free.length, L === 1 ? 0 : L === 2 ? 3 : 4)));
      const works = moves => { let [r, c] = path.start; for (const [, , dr, dc] of moves) { r += dr; c += dc; if (!inside(r, c, size) || rocks.has(`${r},${c}`)) return false; } return r === path.end[0] && c === path.end[1]; };
      const right = arrows(path.moves), wrong = new Set();
      while (wrong.size < 2) {
        const moves = [...path.moves], i = t.R(0, moves.length - 1);
        moves[i] = t.P(DIRS);
        if (t.R(0, 1)) moves[t.R(0, moves.length - 1)] = t.P(DIRS);
        if (!works(moves)) wrong.add(arrows(moves));
      }
      const cells = { [path.start]: "🦘", [path.end]: "⭐" };
      for (const key of rocks) cells[key] = "🪨";
      return ch("Which directions reach the star?", right, t.mix([right, ...wrong]).map(v => ({ v, t: v, say: DIRS.reduce((s, d) => s.replaceAll(d[0], d[1] + " "), v).trim() })), "Test each set, one arrow at a time.", `${right} gets there.`, { keep: true, scene: { t: "route", size, cells }, text: `Which reaches the star from row ${path.start[0] + 1}, column ${path.start[1] + 1} to row ${path.end[0] + 1}, column ${path.end[1] + 1}?  ${[right, ...wrong].sort().join("   ")}` });
    },
    turns(L, t) {
      const WAYS = ["⬆️", "➡️", "⬇️", "⬅️"], NAMES4 = ["up", "right", "down", "left"], TURN = [["turn right", 1], ["turn left", 3], ["do a half turn", 2]];
      const start = t.R(0, 3), moves = Array.from({ length: L }, () => t.P(TURN)), end = moves.reduce((a, [, k]) => (a + k) % 4, start);
      const words = moves.map(m => m[0]).join(", then ");
      return ch(`You are facing ${NAMES4[start]}. You ${words}. Which way are you facing?`, NAMES4[end], WAYS.map((e, i) => ({ v: NAMES4[i], t: e, say: NAMES4[i] })), "Turn your own body, or turn the page.", `You end up facing ${NAMES4[end]}.`, { keep: true, scene: { t: "compass", at: start } });
    },

    // ---------- M. data ----------
    tallyread(L, t) {
      const rows = t.some([["🐶", "dogs"], ["🐱", "cats"], ["🐠", "fish"], ["🐦", "birds"], ["🐰", "rabbits"]], 3);
      if (L < 3) { const n = L === 1 ? t.R(3, 20) : t.R(21, 39); return num(t, "What number do these tally marks show?", n, [n - 1, n + 1, n - 5], "Count the bundles in fives, then the singles.", `It shows ${n}.`, { scene: { t: "tally", n }, text: `Tally: ${"||||/ ".repeat(Math.floor(n / 5))}${"|".repeat(n % 5)}  What number is this?` }); }
      const counts = t.some([4, 6, 7, 9, 11, 12, 14, 16], 3), data = rows.map((r, i) => [r[0], r[1], counts[i]]), sorted = [...data].sort((a, b) => b[2] - a[2]);
      const total = t.R(0, 1) === 1, answer = total ? counts.reduce((a, b) => a + b, 0) : sorted[0][2] - sorted[2][2];
      const prompt = total ? "How many pets altogether?" : `How many more ${sorted[0][1]} than ${sorted[2][1]}?`;
      return num(t, prompt, answer, [answer + 1, answer - 1, sorted[0][2]], "Write each number first.", `The answer is ${answer}.`, { scene: { t: "tallytable", rows: data }, text: `Tallies: ${data.map(d => `${d[1]} ${d[2]}`).join(", ")}. ${prompt}` });
    },
    tallymake(L, t) {
      const GROUPS = [["animals", ["🐶", "🐱", "🐰", "🐢"]], ["fruit", ["🍎", "🍌", "🍇", "🍓"]], ["vehicles", ["🚗", "🚌", "🚲", "✈️"]]];
      if (L === 3) {
        const [[kind, yes], [, no], [, no2]] = t.mix(GROUPS), n = t.R(9, 16), items = t.mix([...Array.from({ length: n }, () => t.P(yes)), ...Array.from({ length: t.R(6, 10) }, () => t.P([...no, ...no2]))]);
        return { k: "tally", scene: { t: "heap", items }, prompt: `Make a tally of all the ${kind}.`, answer: n, hint: `Go along each row and mark every one of the ${kind}.`, why: `There are ${n} ${kind}.`, text: `Make a tally of the ${kind}: ${items.join(" ")}` };
      }
      const [a, b, c] = t.some(t.P(GROUPS)[1], 3), n = L === 1 ? t.R(4, 9) : t.R(8, 15), items = t.mix([...Array(n).fill(a), ...Array(t.R(2, L * 4)).fill(b), ...Array(L === 2 ? t.R(2, 6) : 0).fill(c)]);
      return { k: "tally", scene: { t: "heap", items }, prompt: `Make a tally of the ${a}.`, answer: n, hint: "Make one mark, then look for the next one.", why: `There are ${n}.`, text: `Make a tally of ${a}: ${items.join(" ")}` };
    },
    graphs(L, t) {
      const rows = t.some([["🍎", "apple"], ["🍌", "banana"], ["🍇", "grapes"], ["🍊", "orange"], ["🥝", "kiwi"], ["🍉", "melon"]], L === 3 ? 4 : 3);
      const counts = t.some([2, 3, 4, 5, 6, 7, 8, 9], rows.length), data = rows.map((r, i) => [r[0], r[1], counts[i]]), scene = { t: "graph", rows: data }, list = data.map(d => `${d[1]} ${d[2]}`).join(", ");
      const sorted = [...data].sort((a, b) => b[2] - a[2]);
      if (L === 1) { if (t.R(0, 1)) { const d = t.P(data); return num(t, `How many children chose ${d[1]}?`, d[2], counts, `Find the ${d[0]} row and count.`, `The ${d[1]} row has ${d[2]}.`, { scene, text: `Votes: ${list}. How many chose ${d[1]}?` }); } const most = t.R(0, 1) === 1, d = most ? sorted[0] : sorted.at(-1); return ch(`Which was chosen ${most ? "most" : "least"}?`, d[1], data.map(x => ({ v: x[1], t: `${x[0]} ${x[1]}`, say: x[1] })), `Look for the ${most ? "longest" : "shortest"} row.`, `${d[1]} has ${d[2]}.`, { scene, text: `Votes: ${list}. Which was chosen ${most ? "most" : "least"}?` }); }
      if (L === 2) { const [a, b] = t.some(data, 2).sort((x, y) => y[2] - x[2]), diff = a[2] - b[2]; return num(t, `How many more chose ${a[1]} than ${b[1]}?`, diff, [a[2], a[2] + b[2], diff + 1], "Match the two rows. Count the extra ones.", `${a[2]} − ${b[2]} = ${diff}.`, { scene, text: `Votes: ${list}. How many more chose ${a[1]} than ${b[1]}?` }); }
      const total = counts.reduce((a, b) => a + b, 0), top = sorted[0];
      if (total - top[2] === top[2] || t.R(0, 1)) return num(t, "How many children voted altogether?", total, [total - 1, total + 1, top[2]], "Count each row, then add the rows.", `${counts.join(" + ")} = ${total}.`, { scene, text: `Votes: ${list}. How many voted altogether?` });
      const rest = total - top[2], asked = Math.abs(rest - top[2]), more = rest >= top[2];
      return num(t, `${more ? "The other fruits together got" : `${top[1]} got`} how many more votes than ${more ? top[1] : "all the others together"}?`, asked, [top[2], rest, asked + 1], "Add up the other rows first.", `The others have ${rest} and ${top[1]} has ${top[2]}.`, { scene, text: `Votes: ${list}. What is the difference between ${top[1]} and all the others together?` });
    },
    graphmake(L, t) {
      const cats = t.some([["🐶", "dogs"], ["🐱", "cats"], ["🐠", "fish"], ["🐰", "rabbits"], ["🐢", "turtles"], ["🦜", "parrots"]], L + 1);
      const counts = cats.map(() => t.R(L === 1 ? 2 : 3, L === 1 ? 5 : L === 2 ? 7 : 8));
      const items = t.mix(cats.flatMap(([e], i) => Array(counts[i]).fill(e)));
      return { k: "graph", cats, scene: { t: "heap", items }, prompt: "Sort them into the picture graph.", answer: counts.join(","), hint: "Do one kind at a time. Count, then build.", why: `There are ${cats.map((c, i) => `${counts[i]} ${c[1]}`).join(", ")}.`, text: `Draw a picture graph for: ${items.join(" ")}` };
    },
    table(L, t) {
      const set = t.some([["🔴", "red"], ["🔵", "blue"], ["🟢", "green"], ["🟡", "yellow"], ["🟣", "purple"]], 3);
      const total = L === 1 ? t.R(7, 10) : L === 2 ? t.R(11, 15) : t.R(16, 22);
      let counts;
      do { const a = t.R(1, total - 2), b = t.R(1, total - a - 1); counts = [a, b, total - a - b]; } while (new Set(counts).size !== 3);
      const items = t.mix(set.flatMap(([e], i) => Array(counts[i]).fill(e))), top = counts.indexOf(Math.max(...counts)), low = counts.indexOf(Math.min(...counts));
      const scene = { t: "heap", items }, lead = `Favourite colours: ${items.join(" ")}.`;
      if (L === 1) { const i = t.R(0, 2); return num(t, `Each dot is one child's favourite colour. How many chose ${set[i][1]}?`, counts[i], counts, "Tick each one in your head as you count.", `${counts[i]} chose ${set[i][1]}.`, { scene, text: `${lead} How many chose ${set[i][1]}?` }); }
      if (L === 2) return ch("Which colour was chosen most?", set[top][1], set.map(([e, n]) => ({ v: n, t: `${e} ${n}`, say: n })), "Count each colour and remember the numbers.", `${set[top][1]} was chosen ${counts[top]} times.`, { scene, text: `${lead} Which was chosen most?` });
      const d = counts[top] - counts[low];
      return num(t, `How many more chose ${set[top][1]} than ${set[low][1]}?`, d, [counts[top], d + 1, d - 1], "Count both colours, then find the difference.", `${counts[top]} − ${counts[low]} = ${d}.`, { scene, text: `${lead} How many more chose ${set[top][1]} than ${set[low][1]}?` });
    },
    missingdata(L, t) {
      const [a, b, c] = t.some(["cats", "dogs", "fish", "rabbits", "turtles"], 3), x = t.R(3, 8), y = t.R(2, 7);
      if (L === 1) return num(t, `${x} children chose ${a} and ${y} chose ${b}. How many children chose a pet?`, x + y, [Math.abs(x - y), x + y + 1], "Both groups count.", `${x} + ${y} = ${x + y}.`);
      if (L === 2) { const z = t.R(2, 6), total = x + y + z; return num(t, `${total} children voted. ${x} chose ${a}, ${y} chose ${b} and the rest chose ${c}. How many chose ${c}?`, z, [total - x, total - y, z + 1], "Take away the votes you know.", `${total} − ${x} − ${y} = ${z}.`); }
      const k = t.R(1, 4), dogs = x + k, z = t.R(2, 5), total = x + dogs + z;
      return num(t, `${x} children chose ${a}. ${k} more chose ${b} than ${a}. The rest of the ${total} chose ${c}. How many chose ${c}?`, z, [total - x - k, total - x, z + k], `Work out ${b} first.`, `${b}: ${dogs}. ${total} − ${x} − ${dogs} = ${z}.`);
    },

    // ---------- N. beyond Year 1 ----------
    halves(L, t) {
      const HALF = ["halfsquare", "halfcircle"], QUARTER = ["quarters", "quartercircle"];
      const SAY = { halfsquare: "a square cut down the middle", halfcircle: "a circle cut down the middle", unequal: "a square cut into a thin and a wide piece", quarters: "a square cut into four equal squares", quartercircle: "a circle cut into four equal slices", strips: "a square cut into four uneven strips" };
      if (L < 3) {
        const want = L === 1 ? "halves" : "quarters", right = t.P(L === 1 ? HALF : QUARTER), wrong = L === 1 ? ["unequal", t.P([...QUARTER, "strips"])] : ["strips", t.P(HALF)];
        const cuts = t.mix([right, ...wrong]), shade = t.R(0, 1);
        return ch(`Which shape is cut into ${want}?`, right, cuts.map(c => ({ v: c, t: "", say: SAY[c], pic: { t: "frac", cut: c, shade } })), `${want === "halves" ? "Two" : "Four"} parts, all the same size.`, `${SAY[right]} makes ${want}.`, { keep: true, text: `Which shows ${want}: ${cuts.map(c => SAY[c]).join(", or ")}${shade ? " (one part coloured)" : ""}?` });
      }
      const cut = t.P([...HALF, ...QUARTER]), parts = HALF.includes(cut) ? 2 : 4, shade = t.R(1, parts - 1);
      if (t.R(0, 1)) return num(t, "How many more parts must you colour to make one whole?", parts - shade, [shade, parts], "A whole is every part coloured.", `${parts} parts make the whole, and ${shade} are coloured.`, { scene: { t: "frac", cut, shade }, text: `${SAY[cut]}: ${shade} coloured. How many more parts make one whole?` });
      const answer = parts === 2 ? "one half" : ["one quarter", "two quarters", "three quarters"][shade - 1];
      return ch("How much is coloured?", answer, ["one half", "one quarter", "two quarters", "three quarters"].map(v => ({ v, t: v })), "Count all the parts, then the coloured ones.", `${shade} of ${parts} equal parts is ${answer}.`, { keep: true, scene: { t: "frac", cut, shade }, text: `${shade} of the ${parts} equal parts of ${SAY[cut].replace(/ cut.*/, "")} are coloured. What fraction is that?` });
    },
    sub2(L, t) {
      if (L === 1) { const a = t.R(3, 9), b = t.R(1, a - 1); return num(t, `${a * 10} − ${b * 10} = ?`, (a - b) * 10, [a - b, (a + b) * 10], `${a} tens take away ${b} tens.`, `${a - b} tens is ${(a - b) * 10}.`, { scene: { t: "blocks", tens: a, ones: 0 }, text: `${a * 10} − ${b * 10} = __` }); }
      if (L === 2) { const tens = t.R(2, 9), o = t.R(3, 9), b = t.R(1, o), n = tens * 10 + o; return num(t, `${n} − ${b} = ?`, n - b, [n - b * 10, n + b, n - b - 10], "Take from the ones. The tens stay.", `${o} − ${b} = ${o - b}, so ${n - b}.`, { text: `${n} − ${b} = __` }); }
      const a = t.R(41, 99), b = t.R(12, a - 11);
      return num(t, `${a} − ${b} = ?`, a - b, [a - b + 10, a + b, a - b - 10], "Take away the tens, then the ones.", `${a} − ${b - (b % 10)} = ${a - b + (b % 10)}, then − ${b % 10} = ${a - b}.`, { text: `${a} − ${b} = __` });
    },
    evenodd(L, t) {
      if (L < 3) {
        const want = t.P(["even", "odd"]), set = new Set();
        while (set.size < 8) set.add(t.R(1, L === 1 ? 20 : 120));
        const nums = [...set];
        if (!nums.some(n => n % 2 === (want === "even" ? 0 : 1))) nums[0] += 1;
        const answer = nums.map((n, i) => n % 2 === (want === "even" ? 0 : 1) ? i : -1).filter(i => i >= 0).join(",");
        return { k: "pick", cols: 4, prompt: `Tap all the ${want} numbers.`, items: nums.map(n => ({ html: `<span class="toy"><b>${n}</b></span>`, say: String(n) })), answer, hint: "Look at the last digit. Even numbers end in 0, 2, 4, 6 or 8.", why: "Even numbers can be split into pairs with none left.", text: `Circle the ${want} numbers: ${nums.join(", ")}` };
      }
      const a = t.R(3, 19), b = t.R(3, 19), answer = (a + b) % 2 ? "odd" : "even";
      return ch(`Will ${a} + ${b} be even or odd?`, answer, ["even", "odd"].map(v => ({ v, t: v })), "Pair up each number. What is left over?", `${a} + ${b} = ${a + b}, which is ${answer}.`, { keep: true });
    },

    // ---------- puzzles ----------
    riddle(L, t) {
      if (L === 1) { const n = t.R(4, 18), lo = n - t.R(2, 3), k = t.R(1, 3); return num(t, `I am bigger than ${lo}. I am ${k} less than ${n + k}. What am I?`, n, [lo, n + k, n - 1], `Count back ${k} from ${n + k}.`, `${n + k} − ${k} = ${n}.`); }
      if (L === 2) { const tens = t.R(2, 9), ones = t.R(1, 9), n = tens * 10 + ones; return num(t, `I am between ${tens * 10} and ${tens * 10 + 10}. My two digits add up to ${tens + ones}. What am I?`, n, [ones * 10 + tens, tens * 10 + tens + ones, n + 1], `My tens digit is ${tens}.`, `${tens} + ${ones} = ${tens + ones}, so I am ${n}.`); }
      const a = t.R(3, 9), d = t.R(1, Math.min(a, 5)), b = a - d, n = a * 10 + b;
      return num(t, `My two digits add up to ${a + b}. My tens digit is ${d} more than my ones digit. What number am I?`, n, [b * 10 + a, (a + b) * 10, n + 9], "Try pairs that make the total.", `${a} + ${b} = ${a + b} and ${a} is ${d} more than ${b}, so ${n}.`);
    },
    cubes(L, t) {
      const rows = L === 3 ? 3 : 2, cols = 3, top = L === 1 ? 2 : L + 1, heights = [];
      // taller towers stand at the back, so no tower is completely hidden
      for (let r = 0; r < rows; r++) { heights.push([]); for (let c = 0; c < cols; c++) heights[r].push(Math.min(t.R(r + c === 0 ? 2 : L === 3 ? 0 : 1, top), r ? heights[r - 1][c] : top, c ? heights[r][c - 1] : top)); }
      const n = heights.flat().reduce((a, b) => a + b, 0);
      return num(t, "How many blocks are there? Count the hidden ones too.", n, [n - 1, n + 1, n - 2], "Count one tower at a time. Every top block sits on others.", `The towers are ${heights.flat().filter(Boolean).join(" + ")} = ${n}.`, { scene: { t: "cubes", heights }, text: `Blocks are stacked in towers of height ${heights.map(r => r.join(" ")).join(" / ")}. How many blocks?` });
    },
    mirror(L, t) {
      const cols = L === 3 ? 6 : 4, rows = L === 1 ? 3 : L === 2 ? 4 : 5, half = cols / 2, n = [2, 4, 7][L - 1];
      const left = t.some(Array.from({ length: rows * half }, (_, i) => [Math.floor(i / half), i % half]), n);
      const on = new Set(left.map(([r, c]) => r * cols + c)), answer = left.map(([r, c]) => r * cols + (cols - 1 - c)).sort((a, b) => a - b);
      const items = Array.from({ length: rows * cols }, (_, i) => ({ fixed: i % cols < half, cls: (on.has(i) ? "on " : "") + (i % cols === half ? "edge" : ""), say: `row ${Math.floor(i / cols) + 1}, column ${(i % cols) + 1}` }));
      return { k: "pick", mirror: true, cols, items, prompt: "Make the right side a mirror of the left.", answer: answer.join(","), hint: "A square next to the middle line stays next to the middle line.", why: "Each square is the same distance from the line, on the other side.", text: `Mirror art: colour the right half to match. Left squares (row, column): ${left.map(([r, c]) => `${r + 1},${c + 1}`).join("; ")}.` };
    },
    magic(L, t) {
      const BASE = [8, 1, 6, 3, 5, 7, 4, 9, 2], LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      let cells = [...BASE];
      for (let i = t.R(0, 3); i > 0; i--) cells = [6, 3, 0, 7, 4, 1, 8, 5, 2].map(k => cells[k]);
      if (t.R(0, 1)) cells = [2, 1, 0, 5, 4, 3, 8, 7, 6].map(k => cells[k]);
      const add = L === 1 ? 0 : t.R(1, 6);
      cells = cells.map(v => v + add);
      const sum = 15 + 3 * add, holes = [1, 2, 4][L - 1];
      const solvable = shown => { const g = [...shown]; let more = true; while (more) { more = false; for (const l of LINES) { const gaps = l.filter(i => g[i] === ""); if (gaps.length === 1) { g[gaps[0]] = sum - l.reduce((a, i) => a + (g[i] === "" ? 0 : g[i]), 0); more = true; } } } return !g.includes(""); };
      let hidden, shown;
      do { hidden = t.some([0, 1, 2, 3, 4, 5, 6, 7, 8], holes); shown = cells.map((v, i) => hidden.includes(i) ? "" : v); } while (!solvable(shown));
      const ask = hidden[0], answer = cells[ask];
      shown[ask] = null;
      return num(t, "What number belongs in the yellow square?", answer, [answer + 1, answer - 1, sum - answer], `Find a line with only one gap. It must make ${sum}.`, `The missing number is ${answer}.`, { scene: { t: "magic", cells: shown, sum }, text: `Magic square, every line makes ${sum}: ${shown.map((v, i) => (v === null ? "?" : v === "" ? "_" : v) + (i % 3 === 2 ? " / " : " ")).join("")}` });
    }
  });
})();
