/* Mystery Line: balancing, completing a square, equations as pictures, a triangle of routes, quarter-turn numbers, symmetry */
(function (root) {
  const AL = root.AL, { N, P, L } = AL.q, { T, R, C, Ln, Pg, Pl, Pt, tap, hand, tag } = AL.d, K = AL.K, n = AL.n, cl = AL.clamp, rad = Math.PI / 180;
  const stop = (id, o) => AL.stop('mystery', id, o), r2 = v => Math.round(v * 100) / 100;
  const pm = (v, first) => first ? (v < 0 ? '−' + -v : String(v)) : v < 0 ? ` − ${-v}` : ` + ${v}`, mx = m => m === 1 ? 'x' : m === -1 ? '−x' : n(m) + 'x', lineT = (m, c) => (m ? mx(m) : '') + (c || !m ? pm(c, !m) : '');

  /* ===== 1. BALANCE ===== */
  const wt = (x, k, v) => x * v + k, side = (x, k) => [x ? (x === 1 ? 'x' : x + 'x') : '', k || !x ? k : ''].filter(q => q !== '').join(' + '), solved = s => (s.a === 1 && !s.b && !s.c && s.d === s.v) || (s.c === 1 && !s.d && !s.a && s.b === s.v);
  const scale = {
    s: { a: 2, b: 3, c: 0, d: 11, v: 4 },
    draw(s, W, H) {
      const l = wt(s.a, s.b, s.v), r = wt(s.c, s.d, s.v), t = cl((r - l) * 2.2, -13, 13), X = W / 2, Y = H * .24, arm = W * .27, ty = Math.sin(t * rad) * arm, pw = W * .43, ph = H * .5; let o = Pg([[X - 34, H * .97], [X + 34, H * .97], [X + 7, Y], [X - 7, Y]], K.violet);
      o += T(X, H * .085, `${side(s.a, s.b)}  ${l === r ? '=' : l > r ? '>' : '<'}  ${side(s.c, s.d)}`, cl(H * .115, 24, 58), { d: 1, f: l === r ? K.ink : '#B3261E' }) + Ln(X - arm, Y - ty, X + arm, Y + ty, K.ink, 11) + C(X, Y, 12, K.sun);
      const pan = (px, py, x, k, sd) => {
        const top = py + H * .1; let q = Ln(px, py, px - pw * .4, top + ph * .88, K.ink, 3) + Ln(px, py, px + pw * .4, top + ph * .88, K.ink, 3) + Pt(`M${px - pw / 2} ${top + ph * .88}h${pw}q${-pw * .06} ${H * .07} ${-pw * .25} ${H * .07}h${-pw * .5}q${-pw * .19} 0 ${-pw * .25} ${-H * .07}z`, K.lilac, K.ink, 4);
        const all = [...AL.range(x, () => 1), ...AL.range(k, () => 0)], per = Math.max(4, Math.ceil(Math.sqrt(all.length * pw / ph * 1.1))), z = Math.min(pw * .9 / per, ph * .86 / Math.max(1, Math.ceil(all.length / per)), 64), base = top + ph * .86;
        all.forEach((bag, i) => { const row = Math.floor(i / per), nr = Math.min(per, all.length - row * per), x0 = px - nr * z / 2 + (i % per + .5) * z, y0 = base - (row + .5) * z; q += tap(`${bag ? 'bag' : 'one'}:${sd}`, bag ? 'mystery bag' : 'weight of 1', bag ? Pt(`M${x0 - z * .26} ${y0 - z * .22}Q${x0 - z * .56} ${y0 + z * .46} ${x0} ${y0 + z * .45}Q${x0 + z * .56} ${y0 + z * .46} ${x0 + z * .26} ${y0 - z * .22}L${x0 + z * .32} ${y0 - z * .42}H${x0 - z * .32}Z`, K.violet, K.ink, 3) + T(x0, y0 + z * .12, 'x', z * .5, { d: 1, f: '#fff' }) : R(x0 - z * .38, y0 - z * .34, z * .76, z * .76, K.sun, { r: z * .16 }) + T(x0, y0 + z * .05, 1, z * .42, { d: 1 })); }); return q;
      };
      return o + pan(X - arm * .98, Y - ty, s.a, s.b, 0) + pan(X + arm * .98, Y + ty, s.c, s.d, 1);
    },
    tap(s, k, sd, api) { const f = k === 'bag' ? (sd ? 'c' : 'a') : sd ? 'd' : 'b'; s[f]--; AL.audio.pop(sd * 3); api.say(wt(s.a, s.b, s.v) === wt(s.c, s.d, s.v) ? 'Level again. Both sides changed the same way.' : 'It tipped! Do the *same thing* to the other side.'); },
    pitch: s => cl(8 - Math.abs(wt(s.a, s.b, s.v) - wt(s.c, s.d, s.v)), 0, 8),
    ui: [{ b: 'Take 1 from both sides', go: s => { s.b--; s.d--; }, no: s => !s.b || !s.d }, { b: 'Take a bag from both', go: s => { s.a--; s.c--; }, no: s => !s.a || !s.c },
      { b: s => { const k = s.a || s.c; return k > 1 ? `Share both sides by ${k}` : 'Share both sides'; }, go: s => { const k = s.a || s.c; s.a /= k; s.b /= k; s.c /= k; s.d /= k; AL.audio.whoosh(); }, no: s => { const k = s.a || s.c; return !(k > 1 && [s.a, s.b, s.c, s.d].every(q => q % k === 0)) || wt(s.a, s.b, s.v) !== wt(s.c, s.d, s.v); } }]
  };
  stop('balance', {
    name: 'Keep It Level', when: 'About 820 CE', where: 'Baghdad', sky: 'dome', hook: 'How do you open a mystery bag without looking inside?',
    lead: 'Al-Khwarizmi wrote a book about moving things across a balance. One word in its title, *al-jabr*, became “algebra”.', lab: scale,
    goals: [
      { say: 'Every bag hides the same number. Keep it level and get *one bag alone*.', set: { a: 2, b: 3, c: 0, d: 11, v: 4 }, ok: solved, do: { a: 1, b: 0, c: 0, d: 4 } },
      { say: 'Bags on *both* sides now. Get one bag alone.', set: { a: 3, b: 1, c: 1, d: 11, v: 5 }, ok: solved, do: { a: 1, b: 0, c: 0, d: 5 } },
      { say: 'A heavier load. Same moves, more thinking.', set: { a: 5, b: 4, c: 2, d: 13, v: 3 }, ok: solved, do: { a: 1, b: 0, c: 0, d: 3 } }
    ],
    pred: { set: { a: 2, b: 2, c: 0, d: 10, v: 4 }, q: '2x + 2 = 10. You take 2 from the left pan only. What will the balance do?', o: ['The right side drops', 'The left side drops', 'It stays level'], a: 0, to: { b: 0 }, say: 'The left got lighter, so the right side sinks. An equation stays true only when both sides change together.' },
    rule: { big: 'same move, both sides', say: 'An equation is a level balance. Do the *same thing to both sides* and it stays true. Keep going until x stands alone.', pic: { a: 2, b: 3, c: 0, d: 11, v: 4 }, term: ['equation', 'a statement that two things are equal'], story: 'Al-Khwarizmi solved problems in words, about land, trade and inheritance. His name, said in Latin, also gave us “algorithm”.', now: 'Spreadsheets, recipes scaled up, phone plans compared: each one is finding x.' },
    bank: [[
      r => { const x = r.i(2, 15), b = r.i(2, 20); return N(`x + ${b} = ${x + b}. What is x?`, x, { b: `x + ${b} = ${x + b}`, w: { [x + 2 * b]: `You added ${b}. Take it off both sides instead.` }, h: [`Take ${b} from both sides.`, `${x + b} − ${b}`], s: [`x + ${b} − ${b} = ${x + b} − ${b}`, `x = ${x}`] }); },
      r => { const x = r.i(3, 12), a = r.i(2, 9); return N(`${a}x = ${a * x}. What is x?`, x, { b: `${a}x = ${a * x}`, w: { [a * x - a]: `${a}x means ${a} bags, so share instead of taking away.` }, h: [`${a} bags weigh ${a * x}. What does one weigh?`, `${a * x} ÷ ${a}`], s: [`Share both sides by ${a}`, `x = ${a * x} ÷ ${a} = ${x}`] }); },
      r => { const v = r.i(2, 5), a = r.i(2, 3), b = r.i(1, 4); return L(`Get one bag alone: ${a}x + ${b} = ${a * v + b}.`, { a, b, c: 0, d: a * v + b, v }, solved, { a: 1, b: 0, c: 0, d: v }, { h: ['Clear the loose 1s next to the bags first.', `Then share both sides by ${a}.`], s: [`Take ${b} from both sides: ${a}x = ${a * v}`, `Share by ${a}: x = ${v}`] }); }
    ], [
      r => { const x = r.i(2, 12), a = r.i(2, 9), b = r.i(2, 20); return N(`${a}x + ${b} = ${a * x + b}. What is x?`, x, { b: `${a}x + ${b} = ${a * x + b}`, h: [`Take ${b} from both sides first.`, `${a}x = ${a * x}`], s: [`${a}x = ${a * x + b} − ${b} = ${a * x}`, `x = ${a * x} ÷ ${a} = ${x}`] }); },
      r => { const x = r.i(2, 12), a = r.i(2, 9), b = r.i(2, 15); return N(`${a}x − ${b} = ${n(a * x - b)}. What is x?`, x, { b: `${a}x − ${b} = ${n(a * x - b)}`, h: [`Add ${b} to both sides.`, `${a}x = ${a * x}`], s: [`${a}x = ${n(a * x - b)} + ${b} = ${a * x}`, `x = ${a * x} ÷ ${a} = ${x}`] }); },
      r => { const x = r.i(2, 9), c = r.i(2, 4), a = c + r.i(2, 4), b = r.i(1, 9), d = (a - c) * x + b; return N(`${a}x + ${b} = ${c}x + ${d}. What is x?`, x, { b: `${a}x + ${b} = ${c}x + ${d}`, h: [`Take ${c} bags from both sides.`, `${a - c}x + ${b} = ${d}`], s: [`Take ${c}x from both: ${a - c}x + ${b} = ${d}`, `Take ${b} from both: ${a - c}x = ${d - b}`, `x = ${x}`] }); },
      r => { const x = r.i(2, 9), a = r.i(2, 6), b = r.i(1, 9); return N(`${a}(x + ${b}) = ${a * (x + b)}. What is x?`, x, { b: `${a}(x + ${b}) = ${a * (x + b)}`, h: [`${a} equal boxes. What is in one box?`, `x + ${b} = ${x + b}`], s: [`Share by ${a}: x + ${b} = ${x + b}`, `Take ${b}: x = ${x}`] }); }
    ], [
      r => { const s = r.i(6, 14), k = r.i(2, 4), y = r.i(2, 10), tot = s * k + y; return N(`A taxi costs ₹${y * 10} to start and ₹${k * 10} per km. A ride costs ₹${tot * 10}. How many km was it?`, s, { b: `${k * 10}x + ${y * 10} = ${tot * 10}`, u: 'km', h: ['Take off the starting price first.', `₹${s * k * 10} ÷ ₹${k * 10}`], s: [`${k * 10}x + ${y * 10} = ${tot * 10}`, `${k * 10}x = ${s * k * 10}`, `x = ${s} km`] }); },
      r => { const d = r.i(8, 13), k = r.of([3, 4, 5]), yrs = r.i(2, 8), c = d, p = k * c; const fut = p + yrs - (c + yrs); return N(`A parent is ${k} times as old as their child. The parent is ${fut} years older. How old is the child?`, c, { b: `${k}x − x = ${fut}`, w: { [p]: 'That is the parent. We want the child.' }, h: [`Call the child x. The parent is ${k}x.`, `The gap is ${k}x − x = ${k - 1}x.`], s: [`${k - 1}x = ${fut}`, `x = ${fut} ÷ ${k - 1} = ${c}`] }); },
      r => { const x = r.i(4, 15); return N(`Three numbers in a row add up to ${3 * x + 3}. What is the smallest?`, x, { b: `x + (x + 1) + (x + 2) = ${3 * x + 3}`, w: { [x + 1]: 'That is the middle one.' }, h: ['Call them x, x + 1 and x + 2.', `3x + 3 = ${3 * x + 3}`], s: [`3x + 3 = ${3 * x + 3}`, `3x = ${3 * x}`, `x = ${x}`] }); }
    ]]
  });

  /* ===== 2. COMPLETING THE SQUARE ===== */
  const sqLab = {
    s: { b: 6, p: 0, c: 0 },
    draw(s, W, H) {
      const h = s.b / 2, xl = 5.4, u = Math.min(W * .93 / (xl + s.b + .4), H * .8 / (xl + h + .3)), X = (W - (xl + s.b * (1 - s.p * .5)) * u) / 2, Y = H * .13, x = xl * u; let o = T(W / 2, H * .055, `x² + ${s.b}x${s.c ? ` + ${s.c}` : ''}`, cl(H * .08, 20, 42), { d: 1 });
      o += R(X, Y, x, x, K.violet, { r: 0 }) + T(X + x / 2, Y + x / 2, 'x²', x * .26, { d: 1, f: '#fff' });
      for (let i = 0; i < h; i++) o += R(X + x + i * u, Y, u, x, K.sun, { r: 0, w: 2.5 }); o += T(X + x + h * u / 2, Y + x / 2, `${h}x`, cl(u * h * .3, 16, 44), { d: 1 });
      const cx = X + x + h * u * 1.5, cy = Y + x / 2, tx = X + x / 2, ty = Y + x + h * u / 2, q = s.p, mxx = cx + (tx - cx) * q, my = cy + (ty - cy) * q + Math.sin(q * Math.PI) * H * .06; let g = ''; for (let i = 0; i < h; i++) g += R(-h * u / 2 + i * u, -x / 2, u, x, K.orange, { r: 0, w: 2.5 }); o += `<g transform="translate(${mxx.toFixed(1)} ${my.toFixed(1)}) rotate(${(90 * q).toFixed(1)})">${g}</g>` + T(mxx, my, `${h}x`, cl(u * h * .3, 16, 44), { d: 1 });
      if (s.p > .98) { const gx = X + x, gy = Y + x, m = h * h; o += R(gx, gy, h * u, h * u, 'none', { r: 0, dash: '7 7', w: 3 }); for (let i = 0; i < Math.min(s.c, m); i++) o += R(gx + (i % h) * u + 2, gy + Math.floor(i / h) * u + 2, u - 4, u - 4, K.green, { r: 3, w: 2 }); for (let i = m; i < s.c; i++) o += R(gx + h * u + 8 + ((i - m) % 3) * u * .6, gy + Math.floor((i - m) / 3) * u * .6, u * .5, u * .5, K.red, { r: 3, w: 2 }); if (s.c === m) o += tag(W / 2, H * .955, `(x + ${h})²`, cl(H * .06, 18, 32), K.mint); }
      return o;
    },
    pitch: s => s.c ? s.c % 13 : null,
    ui: [{ b: s => s.p < .5 ? 'Move half the strips below' : 'Put them back', go: (s, a) => { const up = s.p < .5; s.c = 0; AL.audio.whoosh(up); return a.to({ p: up ? 1 : 0 }, 1.1); } }, { k: 'c', n: 'Little squares in the corner', min: 0, max: 40, on: s => s.p > .98 }]
  };
  const sqWin = (s, b) => s.b === b && s.p === 1 && s.c === b * b / 4;
  stop('square', {
    name: 'The Missing Corner', when: 'About 820 CE', where: 'Baghdad', sky: 'dome', hook: 'Can you solve an equation by finishing a square?',
    lead: 'x² is a real square. 6x is six strips. Can the pieces make *one* big square?', lab: sqLab,
    goals: [
      { say: 'Move half the strips to the bottom. What is missing?', set: { b: 6, p: 0, c: 0 }, ok: s => s.p === 1, do: { p: 1 } },
      { say: 'Fill the empty corner exactly.', ok: s => sqWin(s, 6), do: { p: 1, c: 9 } },
      { say: 'Now with *10* strips. Split them, then fill the corner.', set: { b: 10, p: 0, c: 0 }, ok: s => sqWin(s, 10), do: { p: 1, c: 25 } }
    ],
    pred: { set: { b: 8, p: 0, c: 0 }, q: 'With 8 strips, how many little squares will the corner need?', o: ['16', '8', '64'], a: 0, to: { p: 1, c: 16 }, say: 'Half of 8 is 4, and the corner is 4 by 4. Halve it, then square it.' },
    rule: { big: 'x² + bx + (b/2)²', say: 'Halve the number of strips, square it, and add it. The odd shape becomes a *perfect square*, and a square is easy to undo.', pic: { b: 6, p: 1, c: 9 }, term: ['quadratic', 'an expression whose highest power is x²'], story: 'Al-Khwarizmi solved x² + 10x = 39 with exactly this picture. He gave only the positive answer, 3. A length could not be negative.', now: 'Quadratics steer basketball shots, braking distance, and mirror and lens design.' },
    bank: [[
      r => { const h = r.i(2, 9); return N(`x² + ${2 * h}x needs a corner to make a square. How many little squares?`, h * h, { b: `x² + ${2 * h}x + ?`, w: { [h]: 'That is one side of the corner. Now square it.', [4 * h * h]: 'Halve first, then square.' }, h: ['Half the strips go below.', `Half of ${2 * h} is ${h}. The corner is ${h} by ${h}.`], s: [`${2 * h} ÷ 2 = ${h}`, `${h}² = ${h * h}`] }); },
      r => { const h = r.of([2, 3, 4]); return L(`Complete the square for x² + ${2 * h}x.`, { b: 2 * h, p: 0, c: 0 }, s => sqWin(s, 2 * h), { p: 1, c: h * h }, { h: ['Move half the strips below first.', `The empty corner is ${h} by ${h}.`], s: [`Half of ${2 * h} is ${h}`, `Corner: ${h} × ${h} = ${h * h}`, `Whole square: (x + ${h})²`] }); },
      r => { const k = r.i(4, 15); return N(`x² = ${k * k}, and x is a length. What is x?`, k, { b: `x² = ${k * k}`, h: ['Which number times itself?', `Try ${k - 1}² = ${(k - 1) ** 2}.`], s: [`${k} × ${k} = ${k * k}`, `x = ${k}`] }); }
    ], [
      r => { const h = r.i(2, 6), x = r.i(1, 7), t = x * x + 2 * h * x; return N(`x² + ${2 * h}x = ${t}. Complete the square. What is the positive x?`, x, { b: `x² + ${2 * h}x = ${t}`, w: { [x + h]: `That is x + ${h}. Take off ${h}.` }, h: [`Add ${h * h} to both sides.`, `(x + ${h})² = ${t + h * h}`], s: [`x² + ${2 * h}x + ${h * h} = ${t + h * h}`, `(x + ${h})² = ${(x + h) ** 2}`, `x + ${h} = ${x + h}, so x = ${x}`] }); },
      r => { const h = r.i(2, 9); return P(r, `Which square is the same as x² + ${2 * h}x + ${h * h}?`, `(x + ${h})²`, [[`(x + ${2 * h})²`, `That would have ${4 * h} strips.`], [`(x + ${h * h})²`, 'Take the root of the corner, not the corner itself.'], [`x² + ${h}²`, 'You lost the strips in the middle.']], { b: `x² + ${2 * h}x + ${h * h}`, h: ['Half the strips on each side.', `Half of ${2 * h}`], s: [`(x + ${h})(x + ${h}) = x² + ${h}x + ${h}x + ${h * h}`, `= x² + ${2 * h}x + ${h * h}`] }); },
      r => { const a = r.i(2, 9), b = r.i(2, 9); return N(`(x + ${a})(x + ${b}) = x² + ?x + ${a * b}. What is the missing number?`, a + b, { b: `(x + ${a})(x + ${b})`, w: { [a * b]: 'That is the corner. How many strips are there?' }, h: ['Draw the rectangle: strips on the side and strips below.', `${a} strips and ${b} strips.`], s: [`${b}x + ${a}x = ${a + b}x`, `The missing number is ${a + b}`] }); },
      r => { const h = r.i(2, 6), k = h + r.i(1, 5); return N(`(x + ${h})² = ${k * k}. What is the *negative* value of x?`, -k - h, { b: `(x + ${h})² = ${k * k}`, w: { [k - h]: 'That is the positive one.', [h - k]: `x + ${h} can be −${k}. Then take off ${h}.` }, h: [`${k * k} is also (−${k})².`, `x + ${h} = −${k}`], s: [`x + ${h} = ${k} or −${k}`, `Negative one: x = −${k} − ${h} = −${k + h}`] }); }
    ], [
      r => { const x = r.i(4, 12), d = r.i(2, 7); return N(`A garden is ${d} m longer than it is wide. Its area is ${x * (x + d)} m². How wide is it?`, x, { b: `x(x + ${d}) = ${x * (x + d)}`, u: 'm', h: [`Find two numbers ${d} apart that multiply to ${x * (x + d)}.`, `Try widths near the square root of ${x * (x + d)}, which is about ${n(Math.round(Math.sqrt(x * (x + d))))}.`], s: [`x(x + ${d}) = ${x * (x + d)}`, `${x} × ${x + d} = ${x * (x + d)}`, `Width ${x} m`] }); },
      r => { const h = r.i(2, 7), c = r.i(1, 9); return N(`What is the *smallest* value x² − ${2 * h}x + ${h * h + c} can have?`, c, { b: `x² − ${2 * h}x + ${h * h + c}`, h: [`Complete the square: (x − ${h})² + ?`, 'A square is never less than 0.'], s: [`x² − ${2 * h}x + ${h * h} = (x − ${h})²`, `So it equals (x − ${h})² + ${c}`, `Smallest when x = ${h}: the value is ${c}`] }); },
      r => { const a = r.i(2, 9), b = r.i(2, 9) + 1; return N(`x² − ${a + b}x + ${a * b} = 0 has two answers. One is ${a}. What is the other?`, b, { b: `x² − ${a + b}x + ${a * b} = 0`, h: ['The two answers multiply to the last number.', `${a} × ? = ${a * b}`], s: [`x² − ${a + b}x + ${a * b} = (x − ${a})(x − ${b})`, `The answers are ${a} and ${b}, so the other is ${b}`] }); }
    ]]
  });

  /* ===== 3. COORDINATES ===== */
  const YR = 6, geomC = (W, H) => { const u = Math.min(H * .94 / 13, W * .97 / 13), xr = Math.min(10, Math.floor(W * .49 / u)); return { u, xr, X: v => W / 2 + v * u, Y: v => H / 2 - v * u }; }, onLine = (s, p) => Math.abs(s.m * p[0] + s.c - p[1]) < 1e-6, hx = s => Math.abs(2 * s.m + s.c) > YR ? (Math.abs(s.m + s.c) > YR ? -1 : 1) : 2;
  const plane = {
    s: { m: 0, c: 0, z: [] },
    draw(s, W, H) {
      const { u, xr, X, Y } = geomC(W, H); let o = '';
      for (let i = -xr; i <= xr; i++) o += Ln(X(i), Y(-YR), X(i), Y(YR), i ? '#DDD7EE' : K.ink, i ? 1.5 : 4); for (let i = -YR; i <= YR; i++) o += Ln(X(-xr), Y(i), X(xr), Y(i), i ? '#DDD7EE' : K.ink, i ? 1.5 : 4);
      for (let i = -xr; i <= xr; i++) if (i && i % 2 === 0) o += T(X(i), Y(0) + u * .42, n(i), cl(u * .36, 12, 17), { f: K.grey }); for (let i = -YR; i <= YR; i++) if (i && i % 2 === 0) o += T(X(0) - u * .42, Y(i), n(i), cl(u * .36, 12, 17), { f: K.grey });
      const pts = []; for (let i = -xr * 20; i <= xr * 20; i++) { const x = i / 20, y = s.m * x + s.c; if (Math.abs(y) <= YR + .01) pts.push([X(x), Y(y)]); } o += Pl(pts, K.violet, 7);
      s.z.forEach(p => { const hit = onLine(s, p), a = AL.range(10, i => { const q = u * (i % 2 ? .26 : .6), t = i * 36 * rad - Math.PI / 2; return [X(p[0]) + q * Math.cos(t), Y(p[1]) + q * Math.sin(t)]; }); o += Pg(a, hit ? K.sun : '#fff', { w: 3 }) + T(X(p[0]) + u * (p[0] > xr - 3 ? -.8 : .8), Y(p[1]) - u * .3, `(${n(p[0])}, ${n(p[1])})`, cl(u * .4, 13, 18), { halo: true, a: p[0] > xr - 3 ? 'end' : 'start' }); });
      const h = hx(s), y1 = s.m * h + s.c; o += Ln(X(0), Y(s.c), X(h), Y(s.c), K.orange, 4, { dash: '6 6' }) + Ln(X(h), Y(s.c), X(h), Y(y1), K.orange, 4, { dash: '6 6' }) + hand(X(0), Y(s.c), 'c', K.red, 14) + hand(X(h), Y(cl(y1, -YR, YR)), 'm', K.blue, 14);
      return o + tag(W * .02, H * .075, `y = ${lineT(s.m, s.c)}`, cl(H * .065, 18, 36), K.sun, { a: 'start' });
    },
    drag(s, k, x, y, W, H) { const { u } = geomC(W, H), v = (H / 2 - y) / u; if (k === 'c') s.c = cl(Math.round(v), -YR, YR); else { const h = hx(s); s.m = cl(Math.round((v - s.c) / h * 2) / 2, -4, 4); } },
    pitch: s => Math.round(s.m * 2 + s.c / 2 + 5),
    ui: [{ k: 'm', n: 'Steepness (m)', min: -4, max: 4, step: .5, f: n }, { k: 'c', n: 'Start height (c)', min: -6, max: 6, f: n }]
  };
  const both = z => s => z.every(p => onLine(s, p));
  stop('coords', {
    name: 'Equations You Can See', when: '1637', where: 'Leiden, Netherlands', sky: 'canal', hook: 'What does an equation look like?',
    lead: 'Descartes gave every point an address. Suddenly algebra had *pictures*, and pictures had algebra.', lab: plane,
    goals: [
      { say: 'Drag the red and blue dots. Run the line through both stars.', set: { m: 0, c: 0, z: [[0, 1], [3, 4]] }, ok: both([[0, 1], [3, 4]]), do: { m: 1, c: 1 } },
      { say: 'This one goes downhill.', set: { m: 0, c: 0, z: [[-2, 4], [2, -4]] }, ok: both([[-2, 4], [2, -4]]), do: { m: -2, c: 0 } },
      { say: 'A gentle slope, starting above zero.', set: { m: 0, c: 0, z: [[-4, -1], [4, 3]] }, ok: both([[-4, -1], [4, 3]]), do: { m: .5, c: 1 } }
    ],
    pred: { set: { m: 1, c: 1, z: [] }, q: 'Change y = x + 1 into y = 3x + 1. What will the line do?', o: ['Get steeper, same start point', 'Slide up by 3', 'Turn to go downhill'], a: 0, to: { m: 3 }, say: 'The number with x sets the steepness. The number on its own sets where it crosses the upright axis.' },
    rule: { big: 'y = mx + c', say: '*m* is how far up for each step right. *c* is where the line crosses the upright axis. Every point on the line makes the equation true.', pic: { m: .5, c: 1, z: [[-4, -1], [4, 3]] }, term: ['coordinates', 'a pair of numbers that give a point its address'], story: 'Descartes published it as an appendix to a book about thinking clearly. Pierre de Fermat had the same idea at the same time.', now: 'Every map pin, video game and screen pixel has coordinates.' },
    bank: [[
      r => { const m = r.i(2, 6), c = r.i(1, 9), x = r.i(2, 7); return N(`y = ${m}x + ${c}. What is y when x = ${x}?`, m * x + c, { b: `y = ${m}x + ${c}`, w: m + x === m * x ? {} : { [m + x + c]: `${m}x means ${m} times x.` }, h: [`Put ${x} in place of x.`, `${m} × ${x} = ${m * x}`], s: [`${m} × ${x} + ${c}`, `= ${m * x} + ${c} = ${m * x + c}`] }); },
      r => { const m = r.of([-2, -1, 1, 2]), c = r.i(-2, 2); return L(`Draw the line y = ${lineT(m, c)}.`, { m: 0, c: c === 0 ? 3 : 0, z: [] }, s => s.m === m && s.c === c, { m, c }, { h: [`Put the red dot at ${n(c)} on the upright axis.`, `For each step right, go ${m > 0 ? 'up' : 'down'} ${Math.abs(m)}.`], s: [`Start height c = ${n(c)}`, `Steepness m = ${n(m)}`] }); },
      r => { const a = r.i(2, 6), b = r.i(2, 6), sx = r.of([1, -1]), sy = r.of([1, -1]), ans = `(${n(a * sx)}, ${n(b * sy)})`; return P(r, `Go ${a} steps ${sx > 0 ? 'right' : 'left'} and ${b} steps ${sy > 0 ? 'up' : 'down'} from the middle. Where are you?`, ans, [[`(${n(-a * sx)}, ${n(b * sy)})`, 'Check the left–right sign.'], [`(${n(a * sx)}, ${n(-b * sy)})`, 'Check the up–down sign.'], [`(${n(-a * sx)}, ${n(-b * sy)})`, 'Both signs are flipped.']], { b: `${sx > 0 ? '→' : '←'} ${a}   ${sy > 0 ? '↑' : '↓'} ${b}`, h: ['The first number is left or right.', 'Left and down are negative.'], s: [`Across: ${n(a * sx)}. Up: ${n(b * sy)}.`, ans] }); }
    ], [
      r => { const m = r.of([2, 3, 4, -2, -3]), x = r.i(1, 4), d = r.i(2, 4), y = r.i(-3, 6); return N(`A line goes through (${x}, ${n(y)}) and (${x + d}, ${n(y + m * d)}). How steep is it?`, m, { b: `(${x}, ${n(y)}) → (${x + d}, ${n(y + m * d)})`, w: { [-m]: 'Right size. Is it going up or down?' }, h: ['Steepness = up ÷ across.', `Across ${d}, up ${n(m * d)}.`], s: [`Up: ${n(m * d)}. Across: ${d}.`, `${n(m * d)} ÷ ${d} = ${n(m)}`] }); },
      r => { const m = r.i(2, 6), c = r.i(3, 12); return N(`Where does y = ${m}x + ${c} cross the upright axis? Give the y value.`, c, { b: `y = ${m}x + ${c}`, w: m === c ? {} : { [m]: 'That is the steepness.' }, h: ['On the upright axis, x = 0.', `${m} × 0 + ${c}`], s: [`x = 0 gives y = ${c}`] }); },
      r => { const m = r.i(2, 6), c = r.i(1, 8), x = r.i(3, 9); return N(`The point (?, ${m * x + c}) is on y = ${m}x + ${c}. What is the missing number?`, x, { b: `${m * x + c} = ${m}x + ${c}`, h: ['Put the y value in and solve for x.', `${m}x = ${m * x}`], s: [`${m}x = ${m * x + c} − ${c} = ${m * x}`, `x = ${x}`] }); },
      r => { const m = r.i(2, 5), c = r.i(1, 6), d = c + r.i(1, 5); return P(r, `Which line never meets y = ${m}x + ${c}?`, `y = ${m}x + ${d}`, [[`y = ${m + 1}x + ${c}`, 'They cross on the upright axis: same start height.'], [`y = −${m}x + ${c}`, 'One climbs and one falls, so they cross.'], [`y = ${m > 2 ? m - 1 : ''}x + ${d}`, 'Different steepness always meets somewhere.']], { b: '∥', h: ['Lines that never meet have the same steepness.', `Look for ${m}x.`], s: [`Same steepness ${m}, different start height`, `y = ${m}x + ${d}`] }); }
    ], [
      r => { const x = r.i(2, 7), m = r.i(3, 6), k = r.i(1, 2), c = r.i(1, 5), d = (m - k) * x + c; return N(`Where do y = ${m}x + ${c} and y = ${k === 1 ? '' : k}x + ${d} cross? Give the x value.`, x, { b: `${m}x + ${c} = ${k === 1 ? '' : k}x + ${d}`, h: ['At the crossing both give the same y.', `${m - k}x = ${d - c}`], s: [`${m}x + ${c} = ${k === 1 ? '' : k}x + ${d}`, `${m - k}x = ${d - c}`, `x = ${x}`] }); },
      r => { const m = r.of([2, 4, 5]); return N(`A line is square to y = ${m}x. What is its steepness? Give a decimal.`, -1 / m, { b: '⊥', w: { [1 / m]: 'Right size, but one climbs and the other falls.', [-m]: 'That is its mirror image. Swap up and across too.' }, h: ['Turn the step “1 across, up m” by a quarter turn.', 'Up and across swap, and one sign flips.'], s: [`Step on the first line: 1 across, ${m} up`, `Quarter turn: ${m} across, 1 down`, `Steepness = −1 ÷ ${m} = −${1 / m}`] }); },
      r => { const a = r.i(1, 5) * 100, p = r.i(2, 4) * 10, q = p - 10, x = r.i(4, 12), b = a + 10 * x; return N(`Plan A costs ₹${a} plus ₹${p} per GB. Plan B costs ₹${b} plus ₹${q} per GB. At how many GB do they cost the same?`, x, { b: `${a} + ${p}x = ${b} + ${q}x`, u: 'GB', h: ['Two lines. Where do they cross?', `The gap at the start is ₹${b - a}. A closes it by ₹10 per GB.`], s: [`${p}x − ${q}x = ${b} − ${a}`, `10x = ${b - a}`, `x = ${x} GB`] }); }
    ]]
  });

  /* ===== 4. PASCAL'S TRIANGLE ===== */
  const ch = (a, b) => { let v = 1; for (let i = 0; i < b; i++) v = v * (a - i) / (i + 1); return Math.round(v); };
  const tri = {
    s: { r: 3, e: [], m: 1, h: [] },
    draw(s, W, H) {
      const rows = Math.min(16, Math.max(6, s.r + 1)), c = Math.min(W * .98 / rows, H * .97 / (rows * .9 + .1), 96), y0 = (H - c * (rows * .9 + .1)) / 2; let o = '';
      for (let i = 0; i < rows; i++) for (let j = 0; j <= i; j++) {
        const x = W / 2 + (j - i / 2) * c, y = y0 + (i * .9 + .5) * c, v = ch(i, j), open = i < s.r || (i === s.r && s.e.includes(j)), next = i === s.r && !open, on = open && s.m > 1 && v % s.m === 0, hot = s.h.length && s.h[0] === i && s.h[1] === j;
        if (i > s.r) continue; const box = R(x - c * .46, y - c * .4, c * .92, c * .8, open ? (hot ? K.sun : on ? K.violet : i === 0 ? K.lilac : '#fff') : '#F3EFFB', { r: c * .2, w: c > 34 ? 3 : 1.5, dash: next ? '6 5' : '', sh: open && c > 34 ? 3 : 0 }) + (c > 26 ? T(x, y + 1, open ? v : '?', Math.min(c * .42, c * 1.25 / String(v).length), { d: 1, f: on && !hot ? '#fff' : open ? K.ink : '#9C96B8' }) : '');
        o += tap(`b:${i * 100 + j}`, open ? `${v}, row ${i}` : 'empty brick', box);
      }
      return o;
    },
    tap(s, k, q, api) {
      const i = Math.floor(q / 100), j = q % 100, v = ch(i, j);
      if (i === s.r && !s.e.includes(j)) { s.e.push(j); AL.audio.note(Math.min(12, Math.round(Math.log2(v) * 1.6)) + 1); api.say(j && j < i ? `${ch(i - 1, j - 1)} + ${ch(i - 1, j)} = ${v}. Each brick is the two above it added.` : 'Only one brick above, so it stays 1.'); if (s.e.length > i) { s.r++; s.e = []; AL.audio.snap(); } }
      else { s.h = [i, j]; AL.audio.note(Math.min(12, Math.round(Math.log2(v) * 1.6)) + 1); api.say(`A ball dropped from the top has *${v}* ${v === 1 ? 'way' : 'different ways'} to reach this brick.`); }
    },
    ui: [{ b: 'Fill the next row', go: s => { s.r++; s.e = []; AL.audio.note(s.r % 12); }, no: s => s.r > 15 }, { k: 'm', n: 'Colour multiples of', seg: [[1, 'none'], [2, '2'], [3, '3'], [5, '5']] }, { b: 'Start again', go: s => { s.r = 3; s.e = []; s.h = []; s.m = 1; } }]
  };
  stop('pascal', {
    name: 'The Triangle of Routes', when: '11th–17th century', where: 'China, Persia, France', sky: 'pagoda', hook: 'How can one tiny rule hide a hundred patterns?',
    lead: 'Each brick is the *two bricks above it* added together. That is the whole rule.', lab: tri,
    goals: [
      { say: 'Tap the empty bricks. Grow the triangle to *6 rows*.', set: { r: 3, e: [], m: 1, h: [] }, ok: s => s.r >= 6, do: { r: 6 } },
      { say: 'Tap a brick that a ball can reach in exactly *10* ways.', ok: s => s.h.length > 0 && ch(s.h[0], s.h[1]) === 10, do: { h: [5, 2] } },
      { say: 'Grow it to *16 rows* and colour the multiples of *2*. Look at that!', ok: s => s.r >= 16 && s.m === 2, do: { r: 16, m: 2, h: [] } }
    ],
    pred: { set: { r: 5, e: [], m: 1, h: [] }, q: 'Row totals go 1, 2, 4, 8, 16. What will the next row add up to?', o: ['32', '24', '20'], a: 0, to: { r: 6 }, say: 'Every brick passes its number down to two bricks, so each row adds up to double the row above.' },
    rule: { big: '1  4  6  4  1', say: 'Row n counts *choices*. The 6 in row 4 is the number of ways to pick 2 things from 4. The same numbers appear when you multiply out (a + b)⁴.', pic: { r: 7, m: 1 }, term: ['combination', 'a way of choosing things when the order does not matter'], story: 'It has many names: Yang Hui’s triangle in China, Khayyam’s in Iran, Pascal’s in Europe. Indian scholars counted poetry rhythms with it even earlier.', now: 'Coin-toss odds, team choices, and the smoothing brush in photo apps.' },
    bank: [[
      r => { const i = r.i(4, 8), j = r.i(1, i - 1); return N(`Two bricks side by side say ${ch(i, j - 1)} and ${ch(i, j)}. What is the brick below them?`, ch(i + 1, j), { b: `${ch(i, j - 1)} + ${ch(i, j)} ↓`, h: ['Remember the one rule.', 'Add the two bricks above.'], s: [`${ch(i, j - 1)} + ${ch(i, j)} = ${ch(i + 1, j)}`] }); },
      r => { const i = r.i(4, 9); return N(`The top brick is row 0. What is the second number in row ${i}?`, i, { l: { r: 5 }, h: ['Look down the second slanted line: 1, 2, 3…', 'It matches the row number.'], s: [`Row 1 has 1, row 2 has 2, row 3 has 3, and so on`, `Row ${i} has ${i}`] }); },
      r => { const i = r.i(4, 9); return N(`The top brick is row 0. What does row ${i} add up to?`, 2 ** i, { b: `row ${i} = ?`, w: { [2 * i]: 'Each row doubles the one above. It is not just plus 2.' }, h: ['1, 2, 4, 8, 16…', `Start at 1 and double ${i} times.`], s: [`Double ${i} times: 2^{${i}} = ${2 ** i}`] }); }
    ], [
      r => { const a = r.i(4, 7); return N(`${a} friends. You can take 2 to the cinema. How many different pairs are there?`, ch(a, 2), { b: `${a} choose 2`, w: { [a * (a - 1)]: 'You counted each pair twice: A with B is the same as B with A.' }, h: [`Look in row ${a}, place 2 (start counting at 0).`, `${a} × ${a - 1} ÷ 2`], s: [`First friend: ${a} ways. Second: ${a - 1} ways.`, `Each pair is counted twice: ${a * (a - 1)} ÷ 2 = ${ch(a, 2)}`] }); },
      r => { const a = r.of([4, 5, 6]), k = r.of([1, 2, 3]); return N(`You toss ${a} coins. How many ways can you get exactly ${k} head${k > 1 ? 's' : ''}?`, ch(a, k), { b: `${a} coins, ${k} H`, h: [`Use row ${a} of the triangle.`, `Row ${a}: ${AL.range(a + 1, j => ch(a, j)).join(', ')}. Start counting at 0 heads.`], s: [`Row ${a}: ${AL.range(a + 1, j => ch(a, j)).join(', ')}`, `Place ${k}: ${ch(a, k)}`] }); },
      r => { const i = r.i(5, 8), j = r.i(1, 2); return N(`Row ${i} starts ${AL.range(j + 1, q => ch(i, q)).join(', ')}. What is the number the same distance from the *other* end as ${ch(i, j)}?`, ch(i, j), { b: `${AL.range(j + 1, q => ch(i, q)).join(', ')}, …`, h: ['Fold the triangle down the middle.', 'It is a mirror.'], s: ['The triangle is symmetrical', `So it is ${ch(i, j)} again`] }); },
      r => { const p = r.of([3, 4]), row = AL.range(p + 1, j => ch(p, j)), j = r.i(1, p - 1), term = `a${p - j > 1 ? '^{' + (p - j) + '}' : ''}b${j > 1 ? '^{' + j + '}' : ''}`; return N(`Multiply out (a + b)^{${p}}. How many lots of ${term} are there?`, row[j], { b: `(a + b)^{${p}}`, h: [`Row ${p} gives the numbers in front.`, `${row.join(', ')}`], s: [`Row ${p}: ${row.join(', ')}`, `The number in front of ${term} is ${row[j]}`] }); }
    ], [
      r => { const a = r.i(2, 4), b = r.i(2, 4); return N(`Walk ${a} blocks east and ${b} blocks north on a street grid. How many shortest routes are there?`, ch(a + b, a), { b: `${a} → and ${b} ↑`, h: [`Each route is ${a + b} steps. Choose which ${a} go east.`, `Row ${a + b}, place ${a}.`], s: [`${a + b} steps, choose ${a} to be east`, `Row ${a + b}: ${AL.range(a + b + 1, j => ch(a + b, j)).join(', ')}`, `Answer: ${ch(a + b, a)}`] }); },
      r => { const a = r.i(6, 10); return N(`${a} people each shake hands once with everyone else. How many handshakes?`, ch(a, 2), { b: `${a} people`, w: { [a * (a - 1)]: 'One handshake belongs to two people. Halve it.' }, h: ['Each handshake is a pair.', `${a} × ${a - 1} ÷ 2`], s: [`${a} × ${a - 1} = ${a * (a - 1)}`, `÷ 2 = ${ch(a, 2)}`] }); },
      r => { const k = r.i(3, 6); return N(`Add the third slanted line: 1 + 3 + 6 + … for ${k} numbers. The total hides in the next slanted line. What is it?`, ch(k + 2, 3), { b: `${AL.range(k, i => ch(i + 2, 2)).join(' + ')}`, h: ['Just add them, then find that number in the triangle.', 'It sits below and to one side of the last number: a hockey stick.'], s: [`${AL.range(k, i => ch(i + 2, 2)).join(' + ')} = ${ch(k + 2, 3)}`, `It is in row ${k + 2}, one step off the line`] }); }
    ]]
  });

  /* ===== 5. COMPLEX NUMBERS ===== */
  const cz = (x, y) => { x = r2(x); y = r2(y); const i = Math.abs(y) === 1 ? 'i' : n(Math.abs(y)) + 'i'; return !y ? n(x) : !x ? (y < 0 ? '−' : '') + i : `${n(x)} ${y < 0 ? '−' : '+'} ${i}`; }, isZ = (s, x, y) => Math.abs(s.x - x) < 1e-6 && Math.abs(s.y - y) < 1e-6;
  const spin = async (s, a, re, im) => { const r0 = Math.hypot(s.x, s.y), t0 = Math.atan2(s.y, s.x), k = Math.hypot(re, im), t = Math.atan2(im, re), nx = s.x * re - s.y * im, ny = s.x * im + s.y * re; s.g = [s.x, s.y]; AL.audio.whoosh(); await AL.tween(.7, q => { const R0 = r0 * (1 + (k - 1) * q); s.x = R0 * Math.cos(t0 + t * q); s.y = R0 * Math.sin(t0 + t * q); a.redraw(); }); s.x = Math.round(nx * 1e6) / 1e6; s.y = Math.round(ny * 1e6) / 1e6; s.k++; AL.audio.note(Math.round(k * 3 + s.k)); };
  const argand = {
    s: { x: 1, y: 0, g: [], k: 0 },
    draw(s, W, H) {
      const u = Math.min(H * .95 / 9, W * .97 / 9), xr = Math.min(8, Math.floor(W * .49 / u)), X = v => W / 2 + v * u, Y = v => H / 2 - v * u, big = Math.max(1, Math.max(Math.abs(s.x) / (xr - .3), Math.abs(s.y) / 4.1)); let o = '';
      for (let i = -xr; i <= xr; i++) o += Ln(X(i), Y(-4.3), X(i), Y(4.3), i ? '#DDD7EE' : K.ink, i ? 1.5 : 4) + (i && i % 2 === 0 ? T(X(i), Y(0) + u * .36, n(i), cl(u * .3, 12, 17), { f: K.grey }) : ''); for (let i = -4; i <= 4; i++) o += Ln(X(-xr), Y(i), X(xr), Y(i), i ? '#DDD7EE' : K.ink, i ? 1.5 : 4) + (i ? T(X(0) - u * .4, Y(i), cz(0, i), cl(u * .3, 12, 17), { f: K.grey }) : '');
      const arrow = (x, y, col, w, op) => { x /= big; y /= big; const a = Math.atan2(-y, x), ex = X(x), ey = Y(y), q = 18; return `<g opacity="${op}">` + Ln(X(0), Y(0), ex - Math.cos(a) * 12, ey - Math.sin(a) * 12, K.ink, w + 5) + Ln(X(0), Y(0), ex - Math.cos(a) * 12, ey - Math.sin(a) * 12, col, w) + Pg([[ex, ey], [ex - q * 1.5 * Math.cos(a - .42), ey - q * 1.5 * Math.sin(a - .42)], [ex - q * 1.5 * Math.cos(a + .42), ey - q * 1.5 * Math.sin(a + .42)]], col) + '</g>'; };
      if (s.g.length) o += arrow(s.g[0], s.g[1], '#CFC7E6', 7, .8); o += arrow(s.x, s.y, K.violet, 9, 1); return o + tag(W * .02, H * .08, cz(s.x, s.y), cl(H * .075, 20, 42), K.sun, { a: 'start' }) + (big > 1.01 ? T(W * .98, H * .95, 'zoomed out', 14, { a: 'end', f: K.grey }) : '');
    },
    ui: [{ b: '× i', go: (s, a) => spin(s, a, 0, 1), no: s => s.k > 11 }, { b: '× 2', go: (s, a) => spin(s, a, 2, 0), no: s => Math.hypot(s.x, s.y) > 12 }, { b: '× (−1)', go: (s, a) => spin(s, a, -1, 0) }, { b: '× (1 + i)', go: (s, a) => spin(s, a, 1, 1), no: s => Math.hypot(s.x, s.y) > 12 }, { b: 'Back to 1', go: s => { s.x = 1; s.y = 0; s.g = []; s.k = 0; } }]
  };
  stop('complex', {
    name: 'The Quarter-Turn Number', when: '1572–1806', where: 'Italy, then Paris', sky: 'dome', hook: 'Which number, times itself, makes −1?',
    lead: 'Multiplying by −1 spins an arrow *half* a turn. So what would spin it a *quarter* turn?', lab: argand,
    goals: [
      { say: 'Start at 1. Use only *× i* to reach *−1*.', set: { x: 1, y: 0, g: [], k: 0 }, ok: s => isZ(s, -1, 0) && s.k > 1, do: { x: -1, y: 0, k: 2 } },
      { say: 'This arrow is 3 + i. Turn it into *−1 + 3i* with one press.', set: { x: 3, y: 1, g: [], k: 0 }, ok: s => isZ(s, -1, 3), do: { x: -1, y: 3, k: 1 } },
      { say: 'From 1, reach *−2 + 2i*. It needs a turn *and* a stretch.', set: { x: 1, y: 0, g: [], k: 0 }, ok: s => isZ(s, -2, 2), do: { x: -2, y: 2, k: 3 } }
    ],
    pred: { set: { x: 2, y: 0, g: [], k: 0 }, q: 'Start at 2 and multiply by i four times. Where do you land?', o: ['Back at 2', 'At −2', 'At 16'], a: 0, to: { x: 2, y: 0, k: 4 }, say: 'Four quarter turns are one full turn: 2 → 2i → −2 → −2i → 2.' },
    rule: { big: 'i² = −1', say: '*i* is a quarter turn. Two quarter turns make a half turn, which is × (−1). Numbers can point in *any direction*, not just left and right.', pic: { x: 2, y: 2, g: [2, -2] }, term: ['complex number', 'a number with a normal part and an i part, like 3 + 2i'], story: 'Cardano and Bombelli met these numbers while solving cubic equations. People called them “imaginary”. Then Wessel and Argand drew them, and they made sense.', now: 'Engineers use i for electric current, sound and radio. Quantum physics is written with it.' },
    bank: [[
      r => { const a = r.i(1, 7), b = r.i(1, 7), c = r.i(1, 7), d = r.i(1, 7); return P(r, `(${cz(a, b)}) + (${cz(c, d)})`, cz(a + c, b + d), [[cz(a + d, b + c), 'You mixed the parts. Add plain with plain, i with i.'], [cz(a + c, b * d + (b * d === b + d ? 1 : 0)), 'Add the i parts, do not multiply them.'], [n(a + b + c + d), 'Plain and i parts stay separate.']], { b: `(${cz(a, b)}) + (${cz(c, d)})`, h: ['Walk one arrow, then the other.', 'Add the plain parts, then the i parts.'], s: [`Plain: ${a} + ${c} = ${a + c}`, `i parts: ${b} + ${d} = ${b + d}`, cz(a + c, b + d)] }); },
      r => { const a = r.i(2, 9); return P(r, `Turn ${a} by a quarter turn (× i). What do you get?`, `${a}i`, [[`−${a}`, 'That is a half turn.'], [`${a + 1}`, 'i turns the arrow. It does not add 1.'], [`−${a}i`, 'That is a quarter turn the other way.']], { l: { x: Math.min(a, 4), y: 0 }, h: ['It starts pointing right.', 'A quarter turn makes it point up.'], s: [`${a} × i = ${a}i, pointing straight up`] }); },
      r => { const t = r.of([[0, 2], [-1, 1], [-2, 0], [0, -2], [1, 1], [2, 2]]); const path = { '0,2': 'one × i and one × 2', '-1,1': 'one × (1 + i) and one × i', '-2,0': 'one × (−1) and one × 2', '0,-2': 'three × i and one × 2', '1,1': 'one × (1 + i)', '2,2': 'one × (1 + i) and one × 2' }[t]; return L(`Start at 1. Land on ${cz(...t)}.`, { x: 1, y: 0, g: [], k: 0 }, s => isZ(s, ...t), { x: t[0], y: t[1], k: 2 }, { h: ['Compare lengths: does it need a stretch?', 'Compare directions: how much of a turn?'], s: [`Use ${path}`, `That lands on ${cz(...t)}`] }); }
    ], [
      r => { const e = r.i(5, 23), v = ['1', 'i', '−1', '−i'], a = v[e % 4]; return P(r, `What is i^{${e}}?`, a, v.filter(x => x !== a).map(x => [x, `Four turns bring you home. What is ${e} ÷ 4, and what is left over?`]), { b: `i^{${e}}`, h: ['Every 4 quarter turns is a full circle.', `${e} = 4 × ${Math.floor(e / 4)} + ${e % 4}`], s: [`${e} ÷ 4 leaves ${e % 4}`, `So i^{${e}} = i^{${e % 4}} = ${a}`] }); },
      r => { const a = r.i(2, 6), b = r.i(1, 6); return P(r, `i × (${cz(a, b)})`, cz(-b, a), [[cz(b, a), 'i × i is −1, so that part turns negative.'], [cz(a, b + 1), 'Multiply, do not add.'], [cz(-a, b), 'The parts swap places when you turn.']], { b: `i × (${cz(a, b)})`, h: [`i × ${a} = ${a}i`, `i × ${b === 1 ? '' : b}i = −${b}`], s: [`i × ${a} = ${a}i`, `i × ${b === 1 ? 'i' : b + 'i'} = ${b === 1 ? '' : b}i² = −${b}`, cz(-b, a)] }); },
      r => { const a = r.i(2, 9); return P(r, `Which numbers solve x² = −${a * a}?`, `${a}i and −${a}i`, [[`${a} and −${a}`, `Those square to +${a * a}.`], ['There is no answer at all', 'Not on the old number line. But now numbers can turn.'], [`${a * a}i`, `Its square is −${a ** 4}.`]], { b: `x² = −${a * a}`, h: ['Two equal turns must make a half turn.', `(${a}i)² = ${a * a} × i²`], s: [`(${a}i)² = ${a * a} × (−1) = −${a * a}`, `(−${a}i)² gives the same`] }); },
      r => { const [a, b, c] = r.of([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); return N(`How long is the arrow ${a} + ${b}i?`, c, { b: `|${a} + ${b}i|`, w: { [a + b]: 'The arrow cuts straight across. Remember the Sliding Triangles?' }, h: [`It goes ${a} across and ${b} up.`, `${a}² + ${b}² = ${c * c}`], s: [`√(${a * a} + ${b * b}) = √${c * c} = ${c}`] }); }
    ], [
      r => { const a = r.i(1, 4), b = r.i(1, 4), c = r.i(1, 4), d = r.i(1, 4), x = a * c - b * d, y = a * d + b * c; return P(r, `(${cz(a, b)}) × (${cz(c, d)})`, cz(x, y), [[cz(a * c + b * d, y), 'i × i is −1, not +1.'], [cz(a * c, b * d), 'Every part must meet every part: four products.'], [cz(x + 1, y), 'Check the plain part again.']], { b: `(${cz(a, b)})(${cz(c, d)})`, h: ['Four products: first, outer, inner, last.', `The last one has i × i = −1.`], s: [`${a * c} + ${a * d}i + ${b * c}i + ${b * d}i²`, `i² = −1, so ${a * c} − ${b * d} = ${n(x)}`, `Answer: ${cz(x, y)}`] }); },
      r => { const k = r.of([2, 4, 6, 8]), v = { 2: [0, 2], 4: [-4, 0], 6: [0, -8], 8: [16, 0] }[k]; return P(r, `1 + i turns by 45° and stretches by √2. What is (1 + i)^{${k}}?`, cz(...v), [[cz(-v[0], -v[1]), 'Right length, opposite direction. Count the turns.'], [cz(v[1], v[0]), 'Check how far it has turned.'], [`1 + i^{${k}}`, 'You cannot send the power inside like that.']], { b: `(1 + i)^{${k}}`, h: ['(1 + i)² = 2i. Use it.', `(1 + i)^{${k}} = (2i)^{${k / 2}}`], s: ['(1 + i)² = 1 + 2i + i² = 2i', `(2i)^{${k / 2}} = ${2 ** (k / 2)} × i^{${k / 2}} = ${cz(...v)}`] }); },
      r => { const a = r.i(2, 6), b = r.i(2, 6); return N(`(${a} + ${b}i) × (${a} − ${b}i)`, a * a + b * b, { b: `(${a} + ${b}i)(${a} − ${b}i)`, w: { [a * a - b * b]: '−i² is +1, so the second part adds.' }, h: ['The two middle products cancel.', `${a * a} − ${b * b}i²`], s: [`${a * a} − ${a * b}i + ${a * b}i − ${b * b}i²`, `= ${a * a} + ${b * b} = ${a * a + b * b}`] }); }
    ]]
  });

  /* ===== 6. SYMMETRY ===== */
  const mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]], RT = [0, -1, 1, 0], FL = [-1, 0, 0, 1], ID = [1, 0, 0, 1], keyM = m => m.map(v => v + 0).join(), same = (a, b) => keyM(a) === keyM(b), ALL8 = (() => { const o = []; let m = ID; for (let f = 0; f < 2; f++) { for (let i = 0; i < 4; i++) { o.push(m); m = mul(RT, m); } m = mul(FL, m); } return o; })();
  const face = (x, y, z, m, a = 0, sx = 1) => { const h = z / 2, c = z * .3; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sx.toFixed(3)} 1) rotate(${a.toFixed(1)}) matrix(${m[0]} ${m[2]} ${m[1]} ${m[3]} 0 0)">` + R(-h, -h, z, z, '#fff', { r: z * .08, w: Math.max(2, z * .02) }) + `<path d="M${-h} ${-h}h${c}a${c} ${c} 0 0 1 ${-c} ${c}z" fill="${K.red}"/><path d="M${h} ${-h}v${c}a${c} ${c} 0 0 1 ${-c} ${-c}z" fill="${K.blue}"/><path d="M${h} ${h}h${-c}a${c} ${c} 0 0 1 ${c} ${-c}z" fill="${K.green}"/><path d="M${-h} ${h}v${-c}a${c} ${c} 0 0 1 ${c} ${c}z" fill="${K.sun}"/>` + R(-h, -h, z, z, 'none', { r: z * .08, w: Math.max(2, z * .02) }) + `<path d="M${-z * .13} ${z * .24}V${-z * .24}H${z * .15}M${-z * .13} ${-z * .02}H${z * .09}" fill="none" stroke="${K.ink}" stroke-width="${z * .08}" stroke-linecap="round" stroke-linejoin="round"/></g>`; };
  const move = async (s, a, k) => { if (k === 'R') await a.to({ an: 90 }, .5, 'io', true); else await a.to({ sx: -1 }, .5, 'io', true); s.m = mul(k === 'R' ? RT : FL, s.m); s.an = 0; s.sx = 1; s.q = (s.q + k).slice(-10); s.c++; AL.audio.note(k === 'R' ? 3 + s.c % 6 : 8); };
  const card = {
    s: { m: ID, an: 0, sx: 1, seen: [], q: '', c: 0, tg: [] },
    draw(s, W, H) {
      const port = W < Math.max(H * 1.15, 430), z = port ? Math.min(W * .5, H * .52) : Math.min(W * .4, H * .62), X = port ? W * .32 : W * .33, Y = H * .42; let o = R(X - z / 2 - 10, Y - z / 2 - 10, z + 20, z + 20, 'none', { r: 16, dash: '9 9', s: '#B9B0DA' }) + face(X, Y, z, s.m, s.an, s.sx);
      o += T(X, H * .8, s.q ? s.q.split('').join(' ') : 'no moves yet', cl(H * .06, 16, 30), { d: 1, f: s.q ? K.ink : K.grey }); const gx = port ? W * .8 : W * .78;
      if (s.tg.length) o += T(gx, H * .12, 'Match this', cl(W * .03, 15, 24), { d: 1 }) + face(gx, Y, z * .55, s.tg);
      else { const q = Math.min(W * .14, H * .176); ALL8.forEach((m, i) => { const x = gx + (i % 2 ? .58 : -.58) * q, y = H * .13 + Math.floor(i / 2) * q * 1.12; o += s.seen.includes(keyM(m)) ? face(x, y, q * .86, m) : R(x - q * .43, y - q * .43, q * .86, q * .86, '#F3EFFB', { r: 8, dash: '6 5' }) + T(x, y, '?', q * .4, { d: 1, f: '#A49DC0' }); }); o += T(gx, H * .86, `${s.seen.length} of 8 found`, cl(W * .026, 14, 22)); }
      return o + T(X, H * .92, s.c && same(s.m, ID) ? '★ back where it started' : ' ', cl(W * .026, 14, 22), { f: '#0B7A58' });
    },
    after(s) { const k = keyM(s.m); if (!s.seen.includes(k)) s.seen.push(k); },
    ui: [{ b: 'R: quarter turn', go: (s, a) => move(s, a, 'R') }, { b: 'F: flip left–right', go: (s, a) => move(s, a, 'F') }, { b: 'Start again', go: s => { s.m = ID; s.q = ''; s.c = 0; } }]
  };
  const RF = mul(RT, FL), FR = mul(FL, RT), pos = m => { const nm = ['no change', 'R', 'R R', 'R R R', 'F', 'F then R', 'F then R R', 'F then R R R'], l = [ID, RT, mul(RT, RT), mul(RT, mul(RT, RT)), FL, mul(RT, FL), mul(RT, mul(RT, FL)), mul(RT, mul(RT, mul(RT, FL)))]; return nm[l.findIndex(x => same(x, m))]; };
  AL.sym = { mul, RT, FL, ID, ALL8, pos };
  stop('symmetry', {
    name: 'Moves That Leave No Trace', when: '1832', where: 'Paris', sky: 'canal', hook: 'How many ways can you pick up a square and put it back?',
    lead: 'Évariste Galois was 20. He saw that *moves* themselves can be combined, almost like numbers.', lab: card,
    goals: [
      { say: 'Use only *R*. How many quarter turns bring the card home?', set: { m: ID, an: 0, sx: 1, seen: [keyM(ID)], q: '', c: 0, tg: [] }, ok: s => s.c >= 4 && same(s.m, ID), do: { m: ID, c: 4, q: 'RRRR' } },
      { say: 'Match the small card in as few moves as you can.', set: { m: ID, q: '', c: 0, tg: RF }, ok: s => same(s.m, RF), do: { m: RF, q: 'FR', c: 2 } },
      { say: 'Find *every* way the square can sit in its frame.', set: { m: ID, q: '', c: 0, tg: [], seen: [keyM(ID)] }, ok: s => s.seen.length === 8, do: { seen: ALL8.map(keyM) } }
    ],
    pred: { set: { m: ID, q: '', c: 0, tg: RF, seen: [keyM(ID)] }, q: 'The small card is *flip, then turn*. If you *turn, then flip*, will it match?', o: ['No, the order matters', 'Yes, it is the same', 'Only for some cards'], a: 0, to: { m: FR, q: 'RF', c: 2 }, say: 'Different! 3 × 5 = 5 × 3, but turn-then-flip is not flip-then-turn.' },
    rule: { big: 'F then R ≠ R then F', say: 'Every shape has a set of moves that put it back in its frame. Do one after another and you get *another move from the same set*. That is a *group*.', pic: { m: RF, q: 'FR', c: 2, seen: ALL8.map(keyM), tg: [] }, term: ['symmetry group', 'all the moves that leave a shape looking the same'], story: 'Galois wrote down his ideas in a letter the night before he died in a duel. It took other mathematicians years to understand them.', now: 'Crystals, Rubik’s Cube, wallpaper patterns, and the laws of physics.' },
    bank: [[
      r => { const [k, nm] = r.of([[3, 'triangle'], [5, '5-sided shape'], [6, '6-sided shape'], [8, '8-sided shape']]); return N(`How many mirror lines does a regular ${nm} have?`, k, { b: `${k} equal sides`, h: ['Try a fold through each corner.', 'It matches the number of sides.'], s: [`A regular shape with ${k} sides has ${k} mirror lines`] }); },
      r => { const k = r.i(5, 23); return N(`You turn the card R, ${k} times. How many turns is that really? (Answer 0, 1, 2 or 3.)`, k % 4, { l: { m: ID, seen: [], tg: [] }, h: ['4 turns do nothing.', `${k} = 4 × ${Math.floor(k / 4)} + ?`], s: [`${k} ÷ 4 leaves ${k % 4}`, `So it is the same as ${k % 4}`] }); },
      r => { const a = r.i(1, 5), m = AL.range(a, () => 0).reduce(q => mul(RT, q), FL); return L('Match the small card.', { m: ID, q: '', c: 0, tg: m, seen: [] }, s => same(s.m, m), { m, c: a + 1 }, { h: ['Is the F backwards? Then you need a flip.', 'Flip first, then keep turning.'], s: [`F, then R ${a % 4} time${a % 4 === 1 ? '' : 's'}`] }); }
    ], [
      r => { const [k, nm] = r.of([[3, 'triangle'], [5, '5-sided shape'], [6, '6-sided shape'], [7, '7-sided shape']]); return N(`How many different moves (turns and flips) put a regular ${nm} back in its frame? Count “do nothing”.`, 2 * k, { b: `${k} sides`, w: { [k]: 'Those are the turns. Now count the flips too.' }, h: ['The square had 4 turns and 4 flips.', `${k} turns and ${k} flips.`], s: [`${k} turns, counting “do nothing”`, `${k} flips`, `Total ${2 * k}`] }); },
      r => { const a = r.of(['A', 'M', 'T', 'U', 'V', 'W', 'Y']), b = r.mix(['F', 'G', 'J', 'L', 'P', 'R']).slice(0, 3); return P(r, 'Which letter looks the same in a mirror stood beside it?', a, b.map(x => [x, `${x} comes out backwards.`]), { b: 'A | ?', h: ['Fold it down the middle.', 'The left half must match the right half.'], s: [`${a} has an upright mirror line`, `${b.join(', ')} do not`] }); },
      r => { const k = r.i(1, 3); return P(r, `Which move undoes “R${k > 1 ? ', ' + k + ' times' : ''}”?`, `R, ${4 - k} time${4 - k > 1 ? 's' : ''}`, [[`F`, 'A flip does not undo a turn.'], [`R, ${k + 4} times`, `That is the same as R, ${k} time${k > 1 ? 's' : ''}, again.`], ['Nothing can', 'Every move in a group can be undone.']], { b: `R${k > 1 ? ' × ' + k : ''} → ?`, h: ['You need 4 turns in total to get home.', `4 − ${k}`], s: [`${k} + ${4 - k} = 4 turns, a full circle`] }); },
      r => { const k = r.of([3, 4, 5, 6, 8, 9, 10, 12]); return N(`A pattern looks the same after each turn of ${360 / k}°. How many times does it match itself in a full turn?`, k, { b: `${360 / k}°`, h: ['A full turn is 360°.', `360 ÷ ${360 / k}`], s: [`360 ÷ ${360 / k} = ${k}`] }); }
    ], [
      r => { const seq = AL.range(r.i(3, 4), () => r.of(['R', 'F'])), m = seq.reduce((q, k) => mul(k === 'R' ? RT : FL, q), ID), a = pos(m), all = ['no change', 'R', 'R R', 'R R R', 'F', 'F then R', 'F then R R', 'F then R R R']; return P(r, `Do these in order: ${seq.join(', ')}. Which short move is the same?`, a, r.mix(all.filter(x => x !== a)).slice(0, 3).map(x => [x, 'Follow the red corner through each move.']), { b: seq.join(' → '), h: ['Follow one corner and check if the letter is backwards.', `There ${seq.filter(x => x === 'F').length === 1 ? 'is 1 flip' : `are ${seq.filter(x => x === 'F').length} flips`}. ${seq.filter(x => x === 'F').length % 2 ? 'So it ends up backwards.' : 'So it ends the right way round.'}`], s: [`Do ${seq.join(', ')} on the card and look where the red corner lands`, `It matches: ${a}`] }); },
      r => { const [nm, f, k] = r.of([['cube', 6, 4], ['tetrahedron', 4, 3], ['octahedron', 8, 3], ['dodecahedron', 12, 5]]); return N(`How many ways can you turn a ${nm} so that it sits in the same place? It has ${f} faces, and each face has ${k} sides.`, f * k, { b: `${f} faces × ?`, h: ['Choose which face goes on the bottom.', `Then spin it: ${k} ways.`], s: [`${f} choices for the bottom face`, `${k} ways to spin it`, `${f} × ${k} = ${f * k}`] }); },
      r => { const a = r.of([2, 3, 4]), b = r.of([5, 7, 9]); const lcm = a * b; return N(`One wheel is back at its start after ${a} clicks. Another needs ${b} clicks. They turn together. After how many clicks are *both* back for the first time?`, lcm, { b: `${a} and ${b}`, h: ['It must be a multiple of both.', `Multiples of ${b}: ${b}, ${2 * b}, ${3 * b}… Which one does ${a} divide?`], s: [`Smallest number both divide: ${lcm}`] }); }
    ]]
  });
})(typeof window !== 'undefined' ? window : globalThis);
