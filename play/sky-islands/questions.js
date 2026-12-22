/* Sky Islands: makes a new question every time. Level 1 is Easy, 2 Medium, 3 Hard.
   More makers are added by q-number.js and q-world.js.
   make(skill, level 1-3, random, options) returns plain data:
     k        how the child answers: choice, keypad, pick, order, frame, line, build, scale, clock,
              coins, share, measure, tally, graph, paint, move, sudoku
     prompt   what Tiko asks          scene    the picture (drawn by widgets.js)
     answer   the right value         options  [{ v, t }] for choice questions
     hint     after one miss          why      after two misses
     text     the whole question in words, for printing and search pages
   test-sky.mjs checks thousands of them. */
window.SKYQ = (() => {
  const EMOJI = [["🍎", "apples"], ["🐠", "fish"], ["⭐", "stars"], ["🐞", "ladybirds"], ["🎈", "balloons"], ["🍓", "strawberries"], ["🦋", "butterflies"], ["🐢", "turtles"]];
  const ANIMALS = [["🐶", "dog"], ["🐱", "cat"], ["🐰", "rabbit"], ["🐸", "frog"], ["🐼", "panda"], ["🦊", "fox"], ["🐷", "pig"], ["🐵", "monkey"], ["🐯", "tiger"]];
  const NAMES = ["Riya", "Sam", "Asha", "Leo", "Zara", "Kabir", "Mia", "Arjun"];
  const COLOURS = [["red", "🔴"], ["blue", "🔵"], ["green", "🟢"], ["yellow", "🟡"], ["purple", "🟣"]];
  const SHAPES = { circle: 0, oval: 0, triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6 };
  const SOLIDS = { cube: ["dice", "gift box"], cuboid: ["brick", "cereal box"], sphere: ["orange", "marble"], cylinder: ["tin can", "drum"], cone: ["party hat", "ice-cream cone"] };
  const M = "−";

  // the same seed gives the same questions, so a printed sheet or a built page does not change
  function seeded(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  function tools(rnd) {
    const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
    const P = list => list[R(0, list.length - 1)];
    const mix = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const some = (list, n) => mix(list).slice(0, n);
    // number choices: likely mistakes first, then near neighbours
    const nums = (answer, likely = [], count = 4) => {
      const set = new Set([answer]);
      for (const n of likely) if (set.size < count && Number.isInteger(n) && n >= 0) set.add(n);
      for (let d = 1; set.size < count; d++) for (const n of mix([answer + d, answer - d])) if (set.size < count && n >= 0) set.add(n);
      return [...set].sort((a, b) => a - b).map(v => ({ v, t: String(v) }));
    };
    const words = list => mix(list).map(v => ({ v, t: v }));
    return { R, P, mix, some, nums, words };
  }

  const many = (e, n) => e.repeat(n);

  const MAKERS = {
    tenframe(L, { R, nums }) {
      if (L === 1) {
        const n = R(2, 9), empty = R(0, 1) === 1, answer = empty ? 10 - n : n;
        return { k: "choice", prompt: empty ? "How many boxes are empty?" : "How many counters?", scene: { t: "frame", n }, answer, options: nums(answer, [10 - answer, answer + 1]), hint: "The top row holds 5.", why: empty ? `${n} are full, so ${10 - n} are empty.` : n > 5 ? `5 on top and ${n - 5} below make ${n}.` : `There are ${n}.`, text: `A ten frame has ${n} counters. ${empty ? "How many boxes are empty?" : "How many counters?"}` };
      }
      const n = R(11, 19);
      if (L === 2) { const parts = R(0, 1) === 1, what = parts ? `1 ten and ${n - 10} ones` : n; return { k: "frame", cells: 20, preset: 0, prompt: `Show ${what} on the frames.`, answer: n, hint: `Fill one whole frame. That is 10. Then add ${n - 10} more.`, why: `${n} is 10 and ${n - 10}.`, text: `Show ${what} on two ten frames.` }; }
      const more = R(0, 1) === 1, k = R(3, 9), answer = more ? 20 - n : n - k;
      return { k: "choice", prompt: more ? "How many more to fill both frames?" : `How many must you take away to leave ${k}?`, scene: { t: "frame", n, size: 20 }, answer, options: nums(answer, [n - 10, answer + 1]), hint: more ? "Count only the empty boxes." : `Take away the ones past 10 first, then keep going to ${k}.`, why: more ? `${n} and ${20 - n} make 20.` : `${n} − ${answer} = ${k}.`, text: `Two ten frames hold ${n} counters. ${more ? "How many more make 20?" : `How many must go to leave ${k}?`}` };
    },
    ordinal(L, { R, P, some, nums }) {
      const row = some(ANIMALS, L === 1 ? 4 : 6), th = ["1st", "2nd", "3rd", "4th", "5th", "6th"];
      if (L === 3) {
        const i = R(0, 2), j = R(i + 2, 5), answer = j - i - 1;
        return { k: "choice", prompt: `How many animals are between the ${row[i][1]} and the ${row[j][1]}?`, scene: { t: "queue", items: row.map(a => a[0]) }, answer, options: nums(answer, [answer + 1, answer + 2]),
          hint: "Do not count the two named animals.", why: `There ${answer === 1 ? "is 1 animal" : `are ${answer} animals`} between them.`, text: `${row.map(a => a[0]).join(" ")} How many are between the ${row[i][1]} and the ${row[j][1]}?` };
      }
      const i = R(0, row.length - 1), right = L === 2 && R(0, 1) === 1, pos = right ? row.length - i : i + 1;
      return { k: "choice", prompt: `Who is ${th[pos - 1]} from the ${right ? "right" : "left"}?`, scene: { t: "queue", items: row.map(a => a[0]), from: right ? "right" : "left" }, answer: row[i][1], options: row.map(a => ({ v: a[1], t: a[0], say: a[1] })),
        hint: `Start at the flag and count: 1st, 2nd, 3rd.`, why: `Counting from the ${right ? "right" : "left"}, the ${row[i][1]} is ${th[pos - 1]}.`, text: `${row.map(a => a[0]).join(" ")} Who is ${th[pos - 1]} from the ${right ? "right" : "left"}?` };
    },

    balance(L, { R }) {
      const a = L === 3 ? R(2, 6) : L === 1 ? R(3, 10) : R(5, 12), b = L === 3 ? R(2, 6) : 0, right = L === 1 ? R(0, 2) : R(1, a + b - 1), answer = a + b - right;
      const left = b ? [a, b] : [a];
      return { k: "scale", prompt: "Add blocks until both sides balance.", left, right, answer, hint: "The side that is down is heavier. Add to the higher side.", why: `${left.join(" + ")} = ${right ? right + " + " : ""}${answer}.`, text: `${left.join(" + ")} = ${right ? right + " + " : ""}__` };
    },

    counton(L, { R, nums }) {
      const max = L === 1 ? 10 : 20, a = L === 1 ? R(1, 6) : R(5, 14), b = R(2, L === 1 ? 10 - a : Math.min(6, 20 - a)), s = a + b;
      if (L === 3) return { k: "choice", prompt: `${a} + ? = ${s}`, scene: { t: "line", max, from: a, to: s }, answer: b, options: nums(b, [b + 1, s]), hint: "Count the jumps, not the numbers.", why: `From ${a} to ${s} is ${b} jumps.`, text: `${a} + __ = ${s}` };
      return { k: "line", max, start: a, jump: b, prompt: `${a} + ${b}: where does the frog land?`, answer: s, hint: `The frog is on ${a}. Jump ${b} times to the right.`, why: `${a} + ${b} = ${s}.`, text: `Start at ${a}. Jump on ${b}. Where do you land?` };
    },
    countback(L, { R, nums }) {
      const max = L === 1 ? 10 : 20, a = L === 1 ? R(5, 10) : R(11, 19), b = R(2, L === 1 ? a - 1 : 7), d = a - b;
      if (L === 3) return { k: "choice", prompt: `How far is it from ${d} to ${a}?`, scene: { t: "line", max, from: d, to: a }, answer: b, options: nums(b, [b + 1, b - 1, a + d]), hint: "Count the jumps between them.", why: `${a} ${M} ${d} = ${b}.`, text: `What is the difference between ${a} and ${d}?` };
      return { k: "line", max, start: a, jump: -b, prompt: `${a} ${M} ${b}: where does the frog land?`, answer: d, hint: `The frog is on ${a}. Jump ${b} times to the left.`, why: `${a} ${M} ${b} = ${d}.`, text: `Start at ${a}. Jump back ${b}. Where do you land?` };
    },
    family(L, { R, mix, nums }) {
      const a = R(2, L === 1 ? 7 : 9); let b = R(2, L === 1 ? 6 : 9); if (b === a) b = a + 1;
      const s = a + b;
      if (L === 2) {
        const right = `${s} ${M} ${a} = ${b}`;
        const opts = mix([right, `${a} ${M} ${b} = ${s}`, `${s} + ${a} = ${b}`]).map(v => ({ v, t: v }));
        return { k: "choice", prompt: `Which belongs with ${a} + ${b} = ${s}?`, answer: right, options: opts, hint: "Start with the biggest number when you take away.", why: `${s} is the whole. Taking ${a} leaves ${b}.`, text: `Which belongs with ${a} + ${b} = ${s}?  ${opts.map(o => o.v).join("   ")}` };
      }
      const prompt = L === 1 ? `${a} + ${b} = ${s}, so ${s} ${M} ${b} = ?` : `? ${M} ${a} = ${b}`;
      const answer = L === 1 ? a : s;
      return { k: "choice", prompt, scene: { t: "bond", w: L === 1 ? s : null, a, b }, answer, options: nums(answer, L === 1 ? [b, s] : [Math.abs(a - b), s + 1]), hint: "The same three numbers work together.", why: `${a}, ${b} and ${s} are one family.`, text: prompt.replace("?", "__") };
    },

    addtens(L, { R, P, nums }) {
      if (L === 1) { const a = R(1, 6), b = R(1, 9 - a); return { k: "choice", prompt: `${a * 10} + ${b * 10} = ?`, scene: { t: "blocks", tens: a, ones: 0, add: b }, answer: (a + b) * 10, options: nums((a + b) * 10, [a + b, (a + b) * 10 - 10, (a + b) * 10 + 10]), hint: `${a} tens and ${b} tens.`, why: `${a} tens + ${b} tens = ${a + b} tens.`, text: `${a * 10} + ${b * 10} = __` }; }
      if (L === 2) { const t = R(2, 8), o = R(1, 6), b = R(1, 9 - o), n = 10 * t + o; return { k: "choice", prompt: `${n} + ${b} = ?`, scene: { t: "blocks", tens: t, ones: o }, answer: n + b, options: nums(n + b, [n + b * 10, n + b + 1, n + b + 10]), hint: "Add the ones. The tens stay.", why: `${o} + ${b} = ${o + b} ones, so ${n + b}.`, text: `${n} + ${b} = __` }; }
      const n = R(21, 69), kind = P(["more", "less", "add"]), k = kind === "add" ? R(2, 3) * 10 : 10, ans = kind === "less" ? n - 10 : n + k;
      const prompt = kind === "add" ? `${n} + ${k} = ?` : `What is 10 ${kind} than ${n}?`;
      return { k: "choice", prompt, answer: ans, options: nums(ans, [kind === "less" ? n - 1 : n + 1, n + (kind === "less" ? 10 : k / 10), ans + 10]), hint: "Only the tens digit changes.", why: `The answer is ${ans}.`, text: kind === "add" ? `${n} + ${k} = __` : prompt };
    },
    chart(L, { R, P, nums }) {
      const c = R(12, 87), mid = c % 10 < 2 ? c + 2 - c % 10 : c % 10 > 9 ? c - 1 : c % 10 === 0 ? c - 1 : c;
      const cells = [-11, -10, -9, -1, 0, 1, 9, 10, 11].map(d => mid + d);
      const gap = L === 1 ? P([3, 5]) : L === 2 ? P([1, 7]) : P([0, 2, 6, 8]), answer = cells[gap];
      const shown = cells.map((v, i) => i === gap ? null : L === 3 && i !== 4 && Math.abs(i - gap) !== 1 ? "" : v);
      return { k: "choice", prompt: "Which number hides here?", scene: { t: "grid", cells: shown }, answer, options: nums(answer, [answer + 1, answer - 10, answer + 10]), hint: "Across changes by 1. Down changes by 10.", why: `It is ${answer}.`, text: `On a hundred chart, which number is ${["up and left of", "above", "up and right of", "left of", "", "right of", "down and left of", "below", "down and right of"][gap]} ${mid}?` };
    },

    shapes2d(L, { R, P, some, words, nums }) {
      const names = Object.keys(SHAPES), turn = () => R(0, 3) * 15;
      if (L === 1) {
        // a square is a rectangle too, so the two never sit side by side
        const skip = P(["square", "rectangle"]), set = some(["circle", "triangle", "square", "rectangle", "oval"].filter(x => x !== skip), 3), answer = P(set);
        return { k: "choice", prompt: `Tap the ${answer}.`, answer, options: set.map(v => ({ v, shape: v, rot: turn(), t: "", say: v })), hint: "Count the sides and corners.", why: SHAPES[answer] ? `A ${answer} has ${SHAPES[answer]} sides.` : `A ${answer} is round, with no corners.`, text: `Which is the ${answer}: ${[...set].sort().join(", ")}?` };
      }
      if (L === 2) { const s = P(names.filter(x => SHAPES[x])), n = SHAPES[s], what = P(["sides", "corners"]); return { k: "choice", prompt: `How many ${what} does it have?`, scene: { t: "shape", shape: s, rot: turn() }, answer: n, options: nums(n, [n + 1, n - 1, n + 2]), hint: "Touch each one once as you count.", why: `A ${s} has ${n} ${what}.`, text: `How many ${what} does a ${s} have?` }; }
      const kind = P(["has", "most", "fewest"]);
      if (kind === "has") {
        const s = P(["triangle", "pentagon", "hexagon", "circle"]), rule = SHAPES[s] ? SHAPES[s] + " sides" : "no corners";
        const set = [s, ...some(["triangle", "square", "pentagon", "hexagon", "circle"].filter(x => x !== s), 2)];
        return { k: "choice", prompt: `Which shape has ${rule}?`, answer: s, options: words(set).map(o => ({ ...o, say: o.v })), hint: "Picture each shape and count.", why: `It is the ${s}.`, text: `Which shape has ${rule}: ${[...set].sort().join(", ")}?` };
      }
      const set = some(["triangle", "square", "pentagon", "hexagon"], 3), sorted = [...set].sort((a, b) => SHAPES[a] - SHAPES[b]), answer = kind === "most" ? sorted.at(-1) : sorted[0];
      return { k: "choice", prompt: `Which shape has the ${kind} sides?`, answer, options: set.map(v => ({ v, t: v })), hint: "Count the sides of each one.", why: `A ${answer} has ${SHAPES[answer]} sides.`, text: `Which has the ${kind} sides: ${[...set].sort().join(", ")}?` };
    },
    solids(L, { P, some }) {
      const skip = P(["cube", "cuboid"]), names = Object.keys(SOLIDS).filter(x => x !== skip);
      if (L === 1) { const set = some(names, 3), answer = P(set); return { k: "choice", prompt: `Tap the ${answer}.`, answer, options: set.map(v => ({ v, solid: v, t: "", say: v })), hint: "Think of something real with that shape.", why: `A ${SOLIDS[answer][0]} is shaped like a ${answer}.`, text: `Which is the ${answer}: ${[...set].sort().join(", ")}?` }; }
      if (L === 2) {
        const s = P(names), thing = P(SOLIDS[s]), set = some(names.filter(n => n !== s), 2).concat(s);
        return { k: "choice", prompt: `Which shape is a ${thing}?`, answer: s, options: some(set, 3).map(v => ({ v, solid: v, t: v, say: v })), hint: `Picture a ${thing}. Is it round? Does it have corners?`, why: `A ${thing} is a ${s}.`, text: `What shape is a ${thing}?` };
      }
      const q = P([["can roll and can also stack", "cylinder", ["sphere", "cube"]], ["has a point at the top", "cone", ["cylinder", "cube"]], ["has six square faces", "cube", ["cylinder", "cone"]], ["rolls every way and has no flat face", "sphere", ["cylinder", "cone"]],
        ["has exactly two flat circle faces", "cylinder", ["cone", "sphere"]], ["has one flat circle face and a point", "cone", ["cylinder", "sphere"]], ["has flat faces that are rectangles, not all squares", "cuboid", ["sphere", "cone"]], ["has 8 corners and 6 matching faces", "cube", ["sphere", "cylinder"]], ["cannot roll and has a face longer than it is wide", "cuboid", ["cylinder", "cone"]]]);
      return { k: "choice", prompt: `Which shape ${q[0]}?`, answer: q[1], options: some([q[1], ...q[2]], 3).map(v => ({ v, solid: v, t: v, say: v })), hint: "Imagine holding each one.", why: `The ${q[1]} ${q[0]}.`, text: `Which shape ${q[0]}?` };
    },
    position(L, { R, P, some }) {
      const cells = some(ANIMALS, 9), find = (r, c) => cells[r * 3 + c];
      let r = R(0, 2), c = R(0, 2), dr = 0, dc = 0, say;
      const moves = L === 1 ? [[-1, 0, "just above"], [1, 0, "just below"]] : [[0, -1, "just to the left of"], [0, 1, "just to the right of"]];
      if (L < 3) {
        const inside = () => moves.filter(([y, x]) => r + y >= 0 && r + y < 3 && c + x >= 0 && c + x < 3);
        if (!inside().length) r = c = 1;
        [dr, dc, say] = P(inside());
      } else {
        r = R(0, 1); c = R(0, 1); dr = 1; dc = 1;
        const from = find(r, c), a = find(r + 1, c + 1);
        return { k: "choice", prompt: `Start at the ${from[1]}. Go one right, then one down. Who is there?`, scene: { t: "posgrid", items: cells.map(x => x[0]) }, answer: a[1], options: some([a, find(r, c + 1), find(r + 1, c), from], 4).map(x => ({ v: x[1], t: x[0], say: x[1] })), hint: "Move your finger one step at a time.", why: `You land on the ${a[1]}.`, text: `In a 3 by 3 grid, start at the ${from[1]}, go one right and one down.` };
      }
      const from = find(r, c), answer = find(r + dr, c + dc);
      const others = some(cells.filter(x => x !== answer && x !== from), 3);
      return { k: "choice", prompt: `Who is ${say} the ${from[1]} ${from[0]}?`, scene: { t: "posgrid", items: cells.map(x => x[0]) }, answer: answer[1], options: some([answer, ...others], 4).map(x => ({ v: x[1], t: x[0], say: x[1] })), hint: `Find the ${from[1]} first.`, why: `The ${answer[1]} is ${say} the ${from[1]}.`, text: `In a picture grid, who is ${say} the ${from[1]}?` };
    },

    weight(L, { R, some, mix }) {
      const all = [["melon", "🍉"], ["apple", "🍎"], ["feather", "🪶"], ["book", "📕"], ["leaf", "🍃"], ["rock", "🪨"], ["sock", "🧦"], ["pumpkin", "🎃"]];
      const [a, b, c] = some(all, 3); // the order here is the puzzle's order, not real life
      const pans = (heavy, light) => R(0, 1) ? { l: heavy[1], r: light[1], down: "l" } : { l: light[1], r: heavy[1], down: "r" };
      if (L < 3) {
        const want = L === 1 ? "heavier" : "lighter", ans = want === "heavier" ? a : b;
        return { k: "choice", prompt: `Which is ${want} on this balance?`, scene: { t: "pans", list: [pans(a, b)] }, answer: ans[0], options: mix([a, b]).map(o => ({ v: o[0], t: `${o[1]} ${o[0]}` })), hint: "The heavier side goes down.", why: `The side with the ${a[0]} is down, so it is heavier.`, text: `A balance shows the ${a[0]} side down and the ${b[0]} side up. Which is ${want}?` };
      }
      return { k: "choice", prompt: "Which is the lightest of all?", scene: { t: "pans", list: [pans(a, b), pans(b, c)] }, answer: c[0], options: mix([a, b, c]).map(o => ({ v: o[0], t: `${o[1]} ${o[0]}` })), hint: "Which one is up every time it is weighed against a heavier one?", why: `${a[0]} beats ${b[0]}, and ${b[0]} beats ${c[0]}.`, text: `The ${a[0]} is heavier than the ${b[0]}. The ${b[0]} is heavier than the ${c[0]}. Which is lightest?` };
    },
    clock(L, { R, P, mix }) {
      const h = R(1, 12), next = h % 12 + 1, prev = (h + 10) % 12 + 1;
      const name = (hh, m) => m ? `half past ${hh}` : `${hh} o'clock`;
      if (L === 1) return { k: "choice", prompt: "What time is it?", scene: { t: "clock", h, m: 0 }, answer: name(h, 0), options: mix([name(h, 0), name(next, 0), name(prev, 0)]).map(v => ({ v, t: v })), hint: "The short hand points to the hour.", why: `It is ${name(h, 0)}.`, text: `The short hand is on ${h} and the long hand is on 12. What time is it?` };
      if (L === 2) { const m = P([0, 30]); return { k: "clock", prompt: `Set the clock to ${name(h, m)}.`, answer: `${h}:${m ? "30" : "00"}`, hint: m ? "For half past, the long hand points to 6." : "For o'clock, the long hand points to 12.", why: `The short hand is ${m ? "just past" : "on"} ${h}, the long hand on ${m ? 6 : 12}.`, text: `Draw the hands to show ${name(h, m)}.` }; }
      if (R(0, 1)) return { k: "choice", prompt: "What time is it?", scene: { t: "clock", h, m: 30 }, answer: name(h, 30), options: mix([name(h, 30), name(next, 30), name(prev, 30), name(6, 0)]).map(v => ({ v, t: v })), hint: "Half past: the hour hand has just gone past the hour.", why: `It is ${name(h, 30)}.`, text: `The long hand is on 6 and the short hand is just past ${h}. What time is it?` };
      const later = R(1, 3), a = (h + later - 1) % 12 + 1;
      return { k: "choice", prompt: `What time will it be ${later} hour${later > 1 ? "s" : ""} later?`, scene: { t: "clock", h, m: 0 }, answer: name(a, 0), options: mix([name(a, 0), name(a % 12 + 1, 0), name((a + 10) % 12 + 1, 0)]).map(v => ({ v, t: v })), hint: "Move the short hand forward, one number for each hour.", why: `${later} after ${name(h, 0)} is ${name(a, 0)}.`, text: `It is ${name(h, 0)}. What time is it ${later} hour(s) later?` };
    },
    // ---------- puzzles ----------
    sudoku(L, { mix, some }) {
      const marks = some(["🍎", "🍌", "🍇", "🍓", "⭐", "🐠", "🌸"], 4);
      const base = [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3, 2, 1, 0];
      const rows = mix([0, 1]).flatMap(band => mix([0, 1]).map(r => band * 2 + r)), cols = mix([0, 1]).flatMap(band => mix([0, 1]).map(c => band * 2 + c));
      const full = rows.flatMap(r => cols.map(c => base[r * 4 + c]));
      const ok = (g, i, v) => { const r = i >> 2, c = i % 4; for (let j = 0; j < 16; j++) if (j !== i && g[j] === v && ((j >> 2) === r || j % 4 === c || ((j >> 3) === (i >> 3) && ((j % 4) >> 1) === (c >> 1)))) return false; return true; };
      const solutions = g => { const i = g.indexOf(-1); if (i < 0) return 1; let n = 0; for (let v = 0; v < 4 && n < 2; v++) if (ok(g, i, v)) { g[i] = v; n += solutions(g); g[i] = -1; } return n; };
      const grid = [...full]; let holes = [3, 6, 9][L - 1];
      for (const i of mix([...Array(16).keys()])) { if (!holes) break; const keep = grid[i]; grid[i] = -1; if (solutions([...grid]) === 1) holes--; else grid[i] = keep; }
      return { k: "sudoku", prompt: "Fill it: every row, column and box has all four.", marks, grid, answer: full.join(""), hint: "Find a row with only one empty square.", why: "Look again at each row, column and small box.", text: `Picture sudoku: ${grid.map((v, i) => (v < 0 ? "_" : marks[v]) + (i % 4 === 3 ? " / " : "")).join("")}` };
    },
    fruit(L, { R, some, nums }) {
      const [a, b, c] = some(["🍎", "🍌", "🍇", "🍓", "🍋"], 3), x = R(2, 6), y = R(1, 6), z = R(1, 5);
      const lines = [`${a} + ${a} = ${2 * x}`]; let ask = a, answer = x;
      if (L >= 2) { lines.push(`${a} + ${b} = ${x + y}`); ask = b; answer = y; }
      if (L === 3) { lines.push(`${b} + ${c} = ${y + z}`); ask = c; answer = z; }
      return { k: "choice", prompt: `What number is ${ask}?`, scene: { t: "eqs", lines }, answer, options: nums(answer, [answer + 1, L === 1 ? 2 * x : x + y]), hint: `Start with the first line: two ${a} that are the same.`, why: `${a} is ${x}${L >= 2 ? `, ${b} is ${y}` : ""}${L === 3 ? `, ${c} is ${z}` : ""}.`, text: `${lines.join("   ")}   ${ask} = __` };
    },
    pyramid(L, { R, nums }) {
      if (L === 1) { const a = R(1, 6), b = R(1, 6); return { k: "choice", prompt: "What goes on top?", scene: { t: "pyramid", rows: [[null], [a, b]] }, answer: a + b, options: nums(a + b, [Math.abs(a - b), a + b + 1]), hint: "Add the two blocks below.", why: `${a} + ${b} = ${a + b}.`, text: `A pyramid has ${a} and ${b} below. What goes on top?` }; }
      const a = R(1, 5), b = R(1, 5), c = R(1, 5), top = a + 2 * b + c;
      if (L === 2) return { k: "choice", prompt: "What goes on the very top?", scene: { t: "pyramid", rows: [[null], ["", ""], [a, b, c]] }, answer: top, options: nums(top, [a + b + c, top - 1, top + 1]), hint: "Fill the middle row first.", why: `The middle row is ${a + b} and ${b + c}, so the top is ${top}.`, text: `Number pyramid with bottom row ${a}, ${b}, ${c}. What is the top?` };
      return { k: "choice", prompt: "Which number is missing at the bottom?", scene: { t: "pyramid", rows: [[top], [a + b, ""], [a, null, c]] }, answer: b, options: nums(b, [a + b, b + 1, c]), hint: `The first middle block is ${a + b}. It sits on ${a} and ?.`, why: `${a} + ${b} = ${a + b}.`, text: `Pyramid: bottom ${a}, ?, ${c}; the block above the first two is ${a + b}. Find ?` };
    },
    queue(L, { R, P, nums }) {
      const n = P(NAMES);
      if (L === 1) { const p = R(3, 7); return { k: "choice", prompt: `${n} is number ${p} in a line. How many are ahead of ${n}?`, scene: { t: "queue", items: Array(p + 2).fill("🧒"), mark: p - 1 }, answer: p - 1, options: nums(p - 1, [p, p + 1]), hint: "Do not count yourself.", why: `${p - 1} children are in front.`, text: `${n} is number ${p} in a line. How many are ahead?` }; }
      const f = R(2, 5), b = R(2, 5);
      if (L === 2) { const t = f + 1 + b; return { k: "choice", prompt: `${f} children are in front of ${n} and ${b} are behind. How many are in the line?`, answer: t, options: nums(t, [f + b, t + 1]), hint: `Remember to count ${n} too.`, why: `${f} + 1 + ${b} = ${t}.`, text: `${f} children are in front of ${n} and ${b} behind. How many in the line?` }; }
      const t = f + b - 1;
      return { k: "choice", prompt: `${n} is number ${f} from the front and number ${b} from the back. How many are in the line?`, answer: t, options: nums(t, [f + b, f + b + 1, f + b - 2]), hint: `Draw a circle for ${n}. Draw the others on both sides. ${n} is only one child.`, why: `${f - 1} ahead, ${n}, and ${b - 1} behind: ${t}.`, text: `${n} is number ${f} from the front and ${b} from the back. How many in the line?` };
    },
    clues(L, { P, some, mix, R }) {
      const who = some(NAMES, L === 3 ? 4 : 3), t = P([["taller", "tallest", "shortest"], ["older", "oldest", "youngest"], ["faster", "fastest", "slowest"]]);
      const lines = who.slice(0, -1).map((n, i) => `${n} is ${t[0]} than ${who[i + 1]}.`);
      const low = L === 1 ? false : R(0, 1) === 1, answer = low ? who.at(-1) : who[0];
      return { k: "choice", prompt: `Who is the ${low ? t[2] : t[1]}?`, scene: { t: "eqs", lines: L === 1 ? lines : mix(lines) }, answer, options: mix(who).map(v => ({ v, t: v })), hint: "Put the names in a line, one clue at a time.", why: `From ${t[1]}: ${who.join(", ")}.`, text: `${lines.join(" ")} Who is the ${low ? t[2] : t[1]}?` };
    },
    odd(L, { R, P, some, mix }) {
      if (L === 1) {
        const groups = [["🍎", "🍌", "🍇", "🍓"], ["🐶", "🐱", "🐰", "🐸"], ["🚗", "🚌", "🚲", "🚂"], ["⚽", "🏀", "🎾", "🏐"]];
        const [g, other] = some(groups, 2), answer = P(other), set = mix([...some(g, 3), answer]);
        return { k: "choice", prompt: "Which one does not belong?", answer, options: set.map(v => ({ v, t: v })), hint: "What are three of them?", why: "Three are the same kind of thing.", text: `Odd one out: ${set.join(" ")}` };
      }
      const step = L === 2 ? P([10, 5]) : 2, good = some([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).map(k => k * step);
      let bad = R(1, 8) * step + (step === 2 ? 1 : R(1, step - 1));
      const set = mix([...good, bad]);
      return { k: "choice", keep: true, prompt: "Which number does not belong?", answer: bad, options: set.map(v => ({ v, t: String(v) })), hint: L === 2 ? `Think about counting in ${step}s.` : "Which can be shared fairly between two?", why: step === 2 ? `${bad} is odd. The others are even.` : `The others are in the count of ${step}s. ${bad} is not.`, text: `Odd one out: ${set.join(", ")}` };
    },
    figures(L, { P, nums }) {
      const list = [
        [["sq", 2, 2, "squares", 5], ["tri", 1, 0, "triangles", 3], ["strip", 2, 0, "rectangles", 3], ["sq", 3, 1, "squares", 3]],
        [["tri", 2, 0, "triangles", 6], ["strip", 3, 0, "rectangles", 6], ["sq", 3, 2, "squares", 8], ["sq", 4, 2, "squares", 11], ["sq", 2, 2, "rectangles", 9]],
        [["sq", 3, 3, "squares", 14], ["tri", 3, 0, "triangles", 10], ["strip", 4, 0, "rectangles", 10], ["strip", 5, 0, "rectangles", 15], ["tri", 4, 0, "triangles", 15], ["sq", 4, 3, "squares", 20], ["sq", 3, 2, "rectangles", 18]]][L - 1];
      const [fig, a, b, what, answer] = P(list);
      const named = fig === "sq" ? `a ${a} by ${b} grid of squares` : fig === "strip" ? `${a} boxes joined in a row` : `a triangle cut by ${a} line${a > 1 ? "s" : ""} from its top point`;
      return { k: "choice", prompt: `How many ${what} can you find?`, scene: { t: "figure", fig, a, b }, answer, options: nums(answer, [fig === "sq" ? a * b : a + 1, answer - 1, answer + 1]), hint: "Count the small ones, then look for bigger ones made of several.", why: `There are ${answer} ${what}, counting the big ones too.`, text: `Count all the ${what} in ${named}.` };
    }
  };

  function answerText(q) {
    if (q.k === "choice") { const o = q.options.find(o => o.v === q.answer); return String(o.say || o.t || q.answer); }
    if (q.k === "pick") return q.mirror ? "the mirror picture" : q.answer.split(",").map(i => q.items[i].say).join(", ");
    if (q.k === "order") return q.answer.replaceAll(",", ", ");
    if (q.k === "share") return `${q.answer.split(",")[0]} on each plate`;
    if (q.k === "graph") return q.cats.map(([, name], i) => `${q.answer.split(",")[i]} ${name}`).join(", ");
    if (q.k === "line") return String(q.answer * (q.step || 1));
    if (q.k === "coins" || q.k === "move" || q.k === "sudoku") return q.why;
    return String(q.answer);
  }

  // A number or a name dropped into a sentence can leave "1 ones" or "a oval"
  const ONE = { ones: "one", dots: "dot", lots: "lot", apples: "apple", stars: "star", shells: "shell", balloons: "balloon", strawberries: "strawberry", butterflies: "butterfly", turtles: "turtle", cookies: "cookie", flowers: "flower", fish: "fish" };
  const tidy = s => typeof s !== "string" ? s : s
    .replace(new RegExp(`(?<![\\w.$])1 (${Object.keys(ONE).join("|")})\\b( are)?`, "g"), (_, w, are) => `1 ${ONE[w]}${are ? " is" : ""}`)
    .replace(/(?<![\w.$])1 person get\b/g, "1 person gets")
    .replace(/\b([Aa]) (?=(oval|orange|ice|April|August|October)\b)/g, "$1n ");

  /* Medium and Hard ask the child to type a number rather than pick one, so it cannot be guessed. */
  function make(id, level = 1, rnd = Math.random, opts = {}) {
    const L = Math.min(3, Math.max(1, Math.round(level)));
    const q = MAKERS[id](L, tools(rnd), opts);
    if (L > 1 && !opts.choices && !q.keep && q.k === "choice" && q.options.every(o => typeof o.v === "number")) q.k = "keypad";
    for (const key of ["prompt", "text", "why", "hint"]) q[key] = tidy(q[key]);
    if (q.scene?.stops) q.scene.stops = q.scene.stops.map(tidy);
    return { ...q, skill: id, level: L };
  }
  const add = more => Object.assign(MAKERS, more);

  // Models a child can simply play with before any question
  const EXPLORE = {
    tenframe: { k: "frame", cells: 20, preset: 0 }, make10: { k: "frame", cells: 10, preset: 0 },
    share: { k: "share", e: "🍪", total: 12, plates: 3 },
    measure: { k: "measure", e: "✏️", len: 8 }, tallymake: { k: "tally" },
    counton: { k: "line", max: 20, start: 0, free: true }, countback: { k: "line", max: 20, start: 10, free: true },
    balance: { k: "scale", left: [5], right: 0 }, place: { k: "build" }, addtens: { k: "build" },
    clock: { k: "clock" }, pay: { k: "coins" }
  };

  return { make, add, seeded, answerText, explore: id => EXPLORE[id], get ids() { return Object.keys(MAKERS); } };
})();
