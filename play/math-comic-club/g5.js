// Grade 5, "Snack Factory": Dividing Whole Numbers (the district's Topic 5, lessons 5-1 to 5-8).
(() => {
  const { n, rnd, pick, nz, Q, P } = MC;
  // cookies on a tray: d down, a tens part and a ones part. Labels are what the student is allowed to see.
  MC.tray = (d, T, O, { tens = "", ones = "", top1 = "", top2 = "" } = {}) => {
    const u = 250 / Math.max(T * 10 + O, 24), a = T * 10 * u, b = Math.max(O * u, 44), h = 96;
    return `<svg class="traypic" viewBox="0 0 360 150" role="img" aria-label="A tray ${d} cookies tall, split into a tens part and a ones part"><g stroke="#1B1B2F" stroke-width="4"><rect x="44" y="34" width="${a}" height="${h}" fill="#FFD23F"/><rect x="${44 + a}" y="34" width="${b}" height="${h}" fill="#FFB27A"/></g>
      <g text-anchor="middle"><text x="22" y="88">${d}</text><text x="${44 + a / 2}" y="24">${top1}</text><text x="${44 + a + b / 2}" y="24">${top2}</text><text x="${44 + a / 2}" y="89">${tens}</text><text x="${44 + a + b / 2}" y="89">${ones}</text></g></svg>`;
  };
  // long division, one digit at a time, as sentences
  const longSteps = (N, d) => {
    const s = String(N), out = []; let cur = 0, on = false;
    for (let i = 0; i < s.length; i++) {
      cur = cur * 10 + +s[i]; const q = Math.floor(cur / d);
      if (!on && !q && i < s.length - 1) continue;
      out.push(q ? `${d} fits in ${n(cur)} <b>${q}</b> time${q > 1 ? "s" : ""}: ${d} × ${q} = ${n(d * q)}. ${n(cur)} − ${n(d * q)} = ${cur - d * q}.` : `${d} does not fit in ${cur}. Write <b>0</b> in the answer.`);
      on = true; cur -= d * q;
    }
    out.push(`So ${n(N)} ÷ ${d} = <b>${n(Math.floor(N / d))}${N % d ? ` R ${N % d}` : ""}</b>. Check: ${d} × ${n(Math.floor(N / d))}${N % d ? ` + ${N % d}` : ""} = ${n(N)}.`);
    return out;
  };
  const qr = (N, d) => [{ pre: "Answer", a: Math.floor(N / d) }, { pre: "remainder", a: N % d }];
  const qrCheck = (N, d) => ([q, r]) => r >= d ? `Remy is ${n(r)}, but another group of ${d} would still fit in that.` : q * d + r === N ? "" : q * d > N ? `${d} × ${n(q)} = ${n(q * d)}. That is more than ${n(N)}.` : N - q * d >= d ? `${d} × ${n(q)} = ${n(q * d)}. There is room for more groups.` : `The answer ${n(q)} is right. Now find what is left: ${n(N)} − ${d} × ${n(q)}.`;

  // stories where something is left over. up: one more group is needed. drop: only full groups count. rem: the leftover is the answer.
  const STORY = {
    up: [
      (N, d) => [`${N} kids are going to the science museum. Each bus holds ${d} kids. How many buses do they need?`, "buses", "The last few kids need a bus too."],
      (N, d) => [`Biscuit baked ${N} cookies. Each jar holds ${d}. How many jars will hold <b>all</b> the cookies?`, "jars", "The leftover cookies need a jar too, even if it is not full."],
      (N, d) => [`A book has ${N} pages. You read ${d} pages a day. How many days until you finish it?`, "days", "The last few pages still take one more day."],
    ],
    drop: [
      (N, d) => [`A ribbon is ${N} inches long. Each bow uses ${d} inches. How many whole bows can you make?`, "bows", "The leftover ribbon is too short for another bow."],
      (N, d) => [`Biscuit has ${N} cookies and only ships full crates of ${d}. How many crates does he ship?`, "crates", "The leftover cookies do not fill a crate."],
      (N, d) => [`You have $${N}. Movie tickets cost $${d} each. How many tickets can you buy?`, "tickets", "The leftover dollars are not enough for another ticket."],
    ],
    rem: [
      (N, d) => [`${N} cookies are packed in full boxes of ${d}. Remy eats whatever is left. How many does Remy eat?`, "cookies", "The question asks about the leftovers, so the remainder is the answer."],
      (N, d) => [`${N} players make as many teams of ${d} as they can. How many players are not on a team?`, "players", "The question asks who is left out, so the remainder is the answer."],
      (N, d) => [`A board ${N} inches long is cut into ${d}-inch shelves. How many inches of board are left?`, "inches", "The question asks what is left, so the remainder is the answer."],
    ],
  };
  const ACT = { up: "Add one more group", drop: "Leave Remy out", rem: "Remy is the answer" };
  const real = (kind, N, d) => kind === "up" ? Math.ceil(N / d) : kind === "drop" ? Math.floor(N / d) : N % d;
  const leftover = (lo, hi, d1, d2) => { let N, d; do { d = rnd(d1, d2); N = rnd(lo, hi); } while (N % d === 0 || N < d * 2 || N % d === Math.floor(N / d) || N % d === Math.ceil(N / d)); return [N, d]; };

  MC.ISSUES ??= {};
  MC.ISSUES[5] = {
    title: "Dividing Whole Numbers", tag: "3,600 cookies. 40 boxes. One very hungry blob.",
    chapters: [
      { id: "5-1", school: "Lesson 5-1", name: "Zero Zappers", goal: "Divide big round numbers in your head.", bg: "zap", who: ["biscuit", "yell"],
        comic: [
          { bg: "factory", cap: "The Snack Factory, 7:58 a.m.", say: [["biscuit", "yell", "3,600 cookies! 40 boxes! The truck leaves in TWO MINUTES!"]] },
          { bg: "violetdots", say: [["remy", "smug", "Long division in two minutes? Good luck, fluffball. More cookies for me."]] },
          { bg: "zap", say: [["biscuit", "smug", "Who said <i>long</i>? Watch me zap some zeros."]], fx: "ZAP!" },
        ],
        guess: { q: "3,600 ÷ 40 has a little fact hiding inside it. Which one?", opts: ["36 ÷ 4", "36 ÷ 40", "3 ÷ 4"], ok: 0, after: "36 ÷ 4 = 9 is in there. But is the real answer 9, 90 or 900? Go and zap to find out." },
        idea: { t: "Zap both, or zap nothing", say: "Ten times fewer cookies in ten times fewer boxes? Each box gets the same!", p: ["Divide <b>both</b> numbers by 10 and the answer does not change.", "3,600 ÷ 40 = 360 ÷ 4 = <b>90</b>", "Check it backwards: 90 × 40 = 3,600."] },
        gen: l => {
          const d = rnd(2, 9), q = rnd(2, 9), z = l === 0 ? 10 : l === 1 ? 100 : 1000, N = d * q * z, D = d * 10, a = q * z / 10;
          if (l === 2 && rnd(0, 1)) return Q(`${n(d * q * 100)} ÷ <span class="hole">?</span> = ${n(q * 10)}`, D, { see: v => MC.PICS.fit(d * q * 100, q * 10, v), hint: `Think of the fact first: ${d * q} ÷ ? = ${q}. Then count the zeros.`, work: [`${d * q} ÷ ${d} = ${q}, so the missing number starts with ${d}.`, `${n(D)} × ${n(q * 10)} = ${n(d * q * 100)}, so it is <b>${n(D)}</b>.`], wrong: { [d]: `${d} × ${n(q * 10)} = ${n(d * q * 10)}. You need 10 times more than that.`, [d * 100]: "Too many zeros. Multiply back to check." } });
          return Q(`${n(N)} ÷ ${n(D)} = <span class="hole">?</span>`, a, { see: v => MC.PICS.fit(N, D, v), hint: "Zap one zero from each number. Then use the fact you know.", work: [`Zap a zero from each: ${n(N / 10)} ÷ ${d}.`, `${d * q} ÷ ${d} = ${q}${a === q ? "" : `, so ${n(N / 10)} ÷ ${d} = ${n(a)}`}.`, `Check: ${n(a)} × ${n(D)} = ${n(N)}.`], wrong: { [a * 10]: "That is 10 times too big. Zap the <b>same</b> number of zeros from both numbers.", [a / 10]: "That is 10 times too small. Count the zeros that are left." } });
        } },
      { id: "5-2", school: "Lesson 5-2", name: "Close Enough!", goal: "Estimate with numbers that divide easily.", bg: "gold", who: ["biscuit", "hmm"],
        comic: [
          { bg: "pinkdots", cap: "Party order!", say: [["biscuit", "hmm", "437 cookies for 62 kids. About how many does each kid get?"]] },
          { bg: "violetdots", say: [["remy", "happy", "About none. I got here first."]] },
          { bg: "gold", say: [["biscuit", "happy", "Find numbers that get along! 62 is nearly 60. And 60 <i>loves</i> 420."]], fx: "AHA!" },
        ],
        guess: { q: "437 ÷ 62 is closest to…", opts: ["7", "70", "700"], ok: 0, after: "62 kids with 70 cookies each would need over 4,000 cookies. An estimate catches silly answers fast." },
        idea: { t: "Use friendly numbers", say: "Friendly numbers are close AND divide with no fuss.", p: ["Round the divisor to a ten: 62 → <b>60</b>.", "Pick the multiple of 60 nearest to 437: <b>420</b>.", "420 ÷ 60 = 7, so 437 ÷ 62 is <b>about 7</b>.", "Mathematicians call these <b>compatible numbers</b>."] },
        gen: l => {
          const f = rnd(2, 9) * 10, q = rnd(3, 9), s = l === 2 ? 10 : 1, d = f + pick([-2, -1, 1, 2]), F = f * q * s, N = F + nz(-8, 8) * (l === 2 ? 5 : 1), work = [`${d} is close to ${f}.`, `${n(N)} is close to ${n(F)}, and ${f} goes into ${n(F)} evenly.`, `${n(F)} ÷ ${f} = <b>${n(q * s)}</b>.`];
          if (l === 0) { let r = Math.round(N / 10) * 10; if (r % f === 0) r += 10; return P(`Which friendly pair makes ${n(N)} ÷ ${d} easy to estimate?`, [[`${n(F)} ÷ ${f}`], [`${n(r)} ÷ ${f}`, `Close, but ${f} does not go into ${n(r)} evenly.`], [`${n(f * (q + (q > 6 ? -3 : 3)))} ÷ ${f}`, `It divides nicely, but that is far from ${n(N)}.`], [`${n(F)} ÷ ${f / 10}`, `${f / 10} is nowhere near ${d}.`]], { see: () => MC.PICS.fit(N, f), hint: "Look for two things: close to the real numbers, and no remainder.", work }); }
          if (l === 1) return Q(`Use ${n(F)} ÷ ${f} to estimate ${n(N)} ÷ ${d}. It is about <span class="hole">?</span>`, q, { see: v => MC.PICS.fit(N, d, v), hint: `How many ${f}s make ${n(F)}?`, work, wrong: { [q * 10]: `${q * 10} × ${f} = ${n(q * 10 * f)}. That is 10 times too many.` } });
          return P(`${n(N)} ÷ ${d} is about…`, [[n(q * s)], [n(q), "That is 10 times too small. Multiply back to check."], [n(q * 100), "That is 10 times too big. Multiply back to check."], [n((q > 6 ? q - 4 : q + 4) * s), `${n((q > 6 ? q - 4 : q + 4) * s)} × ${f} = ${n((q > 6 ? q - 4 : q + 4) * s * f)}. You can get closer to ${n(N)}.`]], { see: v => MC.PICS.fit(N, d, v), hint: `Round ${d} to ${f}. Then find a multiple of ${f} close to ${n(N)}.`, work });
        } },
      { id: "5-3", school: "Lesson 5-3", name: "The Giant Cookie Tray", goal: "See division as a rectangle with a missing side.", bg: "tray", who: ["biscuit", "wow"],
        comic: [
          { bg: "tray", cap: "The biggest tray in New Jersey.", say: [["biscuit", "wow", "408 cookies, and 17 in every column. How many columns wide is it?"]] },
          { bg: "violetdots", say: [["remy", "smug", "Measure it. Oh wait. I ate the ruler."]] },
          { bg: "gold", say: [["biscuit", "happy", "Then we <i>build</i> it. Tens first, then ones!"]], fx: "CLANG!" },
        ],
        guess: { q: "A tray 17 tall holds 408 cookies. How wide is it?", opts: ["Between 10 and 20", "Between 20 and 30", "Between 30 and 40"], ok: 1, after: "17 × 20 = 340 fits. 17 × 30 = 510 is too many. So it is twenty-something!" },
        idea: { t: "Find the missing side", say: "Two small rectangles are easier than one giant one.", p: ["408 ÷ 17 asks: 17 × <b>?</b> = 408.", "Tens: 17 × <b>20</b> = 340. There are 68 left.", "Ones: 17 × <b>4</b> = 68. There are 0 left.", "The width is 20 + 4 = <b>24</b>."] },
        gen: l => {
          const d = rnd(12, l === 2 ? 38 : 19), T = rnd(1, l === 2 ? 3 : 4), O = rnd(2, 9), N = d * (T * 10 + O), t = d * T * 10, work = [`Tens: ${d} × ${T * 10} = ${n(t)}.`, `Left: ${n(N)} − ${n(t)} = ${n(N - t)}.`, `Ones: ${d} × ${O} = ${n(d * O)}.`, `Width: ${T * 10} + ${O} = <b>${T * 10 + O}</b>.`];
          if (l === 0) return Q(`The tray holds ${n(N)} cookies. The yellow part uses ${n(t)}. How many are in the orange part?`, N - t, { vis: MC.tray(d, T, O, { top1: T * 10, tens: n(t), ones: "?" }), see: v => MC.PICS.parts(N, [t, v]), hint: `Take the yellow part away: ${n(N)} − ${n(t)}.`, work: work.slice(0, 2) });
          if (l === 1) return Q("How wide is the whole tray?", T * 10 + O, { vis: MC.tray(d, T, O, { tens: n(t), ones: n(d * O), top1: "?", top2: "?" }), see: v => MC.PICS.fit(N, d, v), hint: `${d} × ? = ${n(t)} for the yellow part. ${d} × ? = ${n(d * O)} for the orange part.`, work: [`Yellow: ${d} × ${T * 10} = ${n(t)}.`, `Orange: ${d} × ${O} = ${n(d * O)}.`, `${T * 10} + ${O} = <b>${T * 10 + O}</b>.`], wrong: { [T * 10 * O]: "The parts sit side by side, so <b>add</b> their widths.", [T + O]: `The yellow part is ${T} <b>tens</b> wide.` } });
          return Q(`${n(N)} cookies fill a tray ${d} tall. How wide is it?`, T * 10 + O, { see: v => MC.PICS.fit(N, d, v), hint: `Try tens first: ${d} × 10 = ${d * 10}. How many tens fit in ${n(N)}?`, work, wrong: { [T * 10 * O]: "Add the tens part and the ones part. Don't multiply them." } });
        } },
      { id: "5-4", school: "Lesson 5-4", name: "Load the Truck", goal: "Divide by taking away big friendly chunks.", bg: "truck", who: ["remy", "smug"],
        comic: [
          { bg: "truck", say: [["biscuit", "hmm", "768 cookies. 24 fit in a crate. How many crates?"]] },
          { bg: "violetdots", say: [["remy", "smug", "Load them one crate at a time. See you in spring."]] },
          { bg: "crates", say: [["biscuit", "yell", "Or TEN crates at once! Grab the biggest friendly chunk you can!"]], fx: "VROOM!" },
        ],
        guess: { q: "768 cookies, 24 in a crate. Which first load is the biggest that still works?", opts: ["10 crates", "20 crates", "40 crates"], ok: 1, after: "20 crates hold 480 cookies. 40 crates would need 960, and you don't have that many." },
        idea: { t: "Any chunks work. Big ones are faster.", say: "Load, take away, repeat. Then add up the crates!", p: ["768 − 480 (<b>20</b> crates) = 288", "288 − 240 (<b>10</b> crates) = 48", "48 − 48 (<b>2</b> crates) = 0", "20 + 10 + 2 = <b>32</b> crates. These chunks are called <b>partial quotients</b>."] },
        gen: l => {
          const d = rnd(12, l === 2 ? 45 : 32);
          if (l === 0) { const c = MC.shuffle([[20, 5, 2], [10, 5, 1], [20, 10, 3], [10, 10, 2], [30, 5, 1]])[0], r = rnd(1, d - 1), t = c[0] + c[1] + c[2], N = d * t + r; let left = N; const rows = c.map(k => [k, (left -= k * d)]);
            return Q(`${n(N)} cookies, ${d} in a crate. Here is the ledger. What is ${n(N)} ÷ ${d}?`, [{ pre: "Answer", a: t }, { pre: "remainder", a: r }], { vis: MC.table(["Crates loaded", "Cookies left"], [rows.map(x => x[0]), rows.map(x => n(x[1]))]), see: (v, w) => MC.PICS.fit(N, d, v, w), hint: "Add up the crates. The last number of cookies left is the remainder.", work: [`${c.join(" + ")} = <b>${t}</b> crates.`, `${r} cookies are left, and that is less than ${d}. So the remainder is <b>${r}</b>.`], check: qrCheck(N, d) }); }
          if (l === 1) { const a = rnd(1, 3) * 10, b = rnd(3, 9), N = d * (a + b); return Q(`${n(N)} ÷ ${d}: you loaded ${a} crates, and ${n(d * b)} cookies are left. How many crates in <b>all</b>?`, a + b, { see: v => MC.PICS.fit(N, d, v), hint: `How many ${d}s fit in ${n(d * b)}? Then add the ${a} you already loaded.`, work: [`${d} × ${b} = ${n(d * b)}, so ${b} more crates.`, `${a} + ${b} = <b>${a + b}</b>.`], wrong: { [b]: `That is just the new crates. Add the ${a} you loaded first.` } }); }
          const q = rnd(13, 29), r = rnd(1, d - 1), N = d * q + r, big = q >= 20 ? 20 : 10; return Q(`${n(N)} ÷ ${d}`, qr(N, d), { see: (v, w) => MC.PICS.fit(N, d, v, w), hint: `Start with ${big} crates: ${d} × ${big} = ${n(d * big)}. How many cookies are left after that?`, work: [`${big} crates: ${n(N)} − ${n(d * big)} = ${n(N - d * big)}.`, `${q - big} more: ${d} × ${q - big} = ${n(d * (q - big))}. ${n(N - d * big)} − ${n(d * (q - big))} = ${r}.`, `${big} + ${q - big} = ${q}, so the answer is <b>${q} R ${r}</b>.`], check: qrCheck(N, d) });
        } },
      { id: "5-5", school: "Lessons 5-5 to 5-7", name: "One Digit at a Time", goal: "Do long division with a 2-digit divisor.", bg: "rose", who: ["biscuit", "yell"],
        comic: [
          { bg: "crates", say: [["biscuit", "sad", "8,352 cookies. 36 in a box. My ledger is three pages long."]] },
          { bg: "violetdots", say: [["remy", "happy", "Giving up? I'll fetch a napkin."]] },
          { bg: "rose", say: [["biscuit", "yell", "NEVER! Divide. Multiply. Subtract. Bring down!"]], fx: "KAPOW!" },
        ],
        guess: { q: "In 8,352 ÷ 36, where does the first digit of the answer go?", opts: ["In the thousands, over the 8", "In the hundreds, over the 3", "In the tens, over the 5"], ok: 1, after: "36 does not fit in 8. It does fit in 83, and that is 83 hundreds. So the answer starts in the hundreds." },
        idea: { t: "Divide, multiply, subtract, bring down", say: "If it doesn't fit, write a zero. Zeros hold the place!", p: ["Ask: how many 36s fit in <b>83</b>? Two.", "Multiply 36 × 2 = 72. Subtract: 11 left.", "Bring down the next digit and ask again.", "Too big? Try one less. If what is left is 36 or more, try one more."] },
        gen: l => {
          if (l === 0) { const d = rnd(13, 48), q = rnd(2, 9), c = d * q + rnd(0, d - 1), t = Math.round(d / 10) * 10; return Q(`How many ${d}s fit in ${c}?`, q, { see: v => MC.PICS.fit(c, d, v), hint: `${d} is about ${t}. How many ${t}s fit in ${c}? Then test it with ${d}.`, work: [`${d} × ${q} = ${d * q}, and that fits.`, `${d} × ${q + 1} = ${d * (q + 1)}, which is too big.`, `So <b>${q}</b> fit.`], check: ([v]) => v > q ? `${d} × ${n(v)} = ${n(d * v)}. That is more than ${c}. Try fewer.` : `${d} × ${n(v)} = ${n(d * v)}. That leaves ${n(c - d * v)}, so another ${d} still fits.` }); }
          let d, q; if (l === 1) { d = rnd(13, 36); q = rnd(11, Math.min(48, Math.floor(980 / d))); } else { d = rnd(14, 42); q = rnd(0, 2) ? rnd(104, Math.floor(9500 / d)) : pick([1, 2]) * 100 + rnd(2, 9); }
          const N = d * q + rnd(l === 1 ? 1 : 0, d - 1); return Q(`${n(N)} ÷ ${d}`, qr(N, d), { see: (v, w) => MC.PICS.fit(N, d, v, w), hint: `Start from the left. ${String(N).slice(0, 2) >= d ? `How many ${d}s fit in ${String(N).slice(0, 2)}?` : `${d} is too big for ${String(N).slice(0, 2)}, so use ${String(N).slice(0, 3)}.`}${N % d === 0 ? " The remainder can be 0." : ""}`, work: longSteps(N, d), check: v => /0/.test(String(q).slice(1)) && String(v[0]) === String(q).replace(/(?<=.)0/, "") ? "A digit is missing. When the divisor does not fit, write a 0." : qrCheck(N, d)(v) });
        } },
      { id: "5-6", school: "Lesson 5-8", name: "What About Remy?", goal: "Decide what the remainder means in a story.", bg: "bus", who: ["remy", "sad"],
        comic: [
          { bg: "violetdots", say: [["remy", "sad", "Nobody ever knows what to do with me."]] },
          { bg: "pinkdots", say: [["biscuit", "happy", "That's because it depends on the <i>story</i>, Remy."]] },
          { bg: "bus", cap: "130 kids. 48 seats on a bus.", say: [["biscuit", "hmm", "That's 2 full buses and 34 kids left. Do we leave them here?"], ["remy", "yell", "NO WAY!", "r"]] },
        ],
        guess: { q: "130 kids, 48 on each bus. How many buses?", opts: ["2 buses", "3 buses", "2 R 34 buses"], ok: 1, after: "2 buses leave 34 kids on the sidewalk. And nobody has ever ridden in a 2 R 34 bus." },
        idea: { t: "Three jobs for a remainder", say: "Finally! I have a purpose!", sayWho: "remy", p: ["<b>Everyone must fit</b> (buses, jars, days): add one more group.", "<b>Only full groups count</b> (bows, tickets, crates): leave the remainder out.", "<b>The question asks what's left</b>: the remainder <i>is</i> the answer.", "Always read the question again before you answer."] },
        gen: l => {
          const kind = pick(["up", "drop", "rem"]), [N, d] = l === 0 ? leftover(60, 240, 12, 30) : l === 1 ? leftover(80, 300, 11, 32) : leftover(350, 980, 14, 38), [t, unit, why] = pick(STORY[kind])(N, d), q = Math.floor(N / d), r = N % d, a = real(kind, N, d);
          if (l === 0) return P(`${t}<br><b>${N} ÷ ${d} = ${q} R ${r}</b>`, [[`${a} ${unit}`], ...["up", "drop", "rem"].filter(k => k !== kind).map(k => [`${real(k, N, d)} ${unit}`, `That is what you get if you ${k === "up" ? "add one more group" : k === "drop" ? "leave Remy out" : "use the remainder"}. ${why}`])], { see: v => MC.PICS.fit(N, d, kind === "rem" ? undefined : v), hint: "Picture it. What happens to the leftover part in this story?", work: [why, `The answer is <b>${a} ${unit}</b>.`] });
          if (l === 2 && kind !== "rem" && rnd(0, 1)) { const c = rnd(3, 9), s = kind === "up" ? [`A factory must pack ${N} cookies. A box holds ${d}, and each box costs $${c}. How much do enough boxes cost?`, "The leftover cookies need a box too."] : [`A factory has ${N} cookies. It sells only full boxes of ${d}, for $${c} each. How much money does it make?`, "The leftover cookies do not fill a box, so they are not sold."]; return Q(s[0], [{ pre: "$", a: a * c }], { see: () => MC.PICS.fit(N, d), hint: "First find how many boxes. Then use the price.", work: [`${N} ÷ ${d} = ${q} R ${r}.`, `${s[1]} So there are ${a} boxes.`, `${a} × $${c} = <b>$${a * c}</b>.`], wrong: { [a]: "That is how many boxes. Now use the price.", [(kind === "up" ? q : q + 1) * c]: s[1] + " Check the number of boxes." } }); }
          return Q(t, [{ a, post: unit }], { see: v => MC.PICS.fit(N, d, kind === "rem" ? undefined : v), hint: `Divide first: ${N} ÷ ${d}. Then ask what the leftover means here.`, work: [`${N} ÷ ${d} = ${q} R ${r}.`, `${why} The answer is <b>${a} ${unit}</b>.`], wrong: Object.fromEntries(["up", "drop", "rem"].filter(k => k !== kind).map(k => [real(k, N, d), `You divided well. Now read the question again. ${why}`])) });
        } },
    ],
  };
  MC.ACT = ACT;
})();
