/* Number Line: seats for digits, zero, below zero, primes, numbers that never end, two-lamp counting */
(function (root) {
  const AL = root.AL, { N, P, L } = AL.q, { T, R, C, Ln, Pg, Pl, Pt, tap, hand, tag } = AL.d, K = AL.K, n = AL.n, cl = AL.clamp;
  const stop = (id, o) => AL.stop('number', id, o);

  /* ===== 1. PLACE VALUE ===== */
  const seatVals = b => b === 60 ? [60, 1] : b === 10 ? [100, 10, 1] : [b * b, b, 1], seatTotal = s => { const v = seatVals(s.b); return s.d.slice(-v.length).reduce((t, d, i) => t + d * v[i], 0); };
  const addBead = (s, i, k, api) => {
    const v = seatVals(s.b), off = 3 - v.length; let d = s.d[i] + k;
    if (d < 0) { AL.audio.soft(); return; }
    if (d >= s.b) { if (i <= off) { AL.audio.soft(); api.say('That was the last seat. There is no room for a bigger bundle here.'); return; } s.d[i] = d - s.b; addBead(s, i - 1, 1, api); AL.audio.snap(); api.say(`${s.b} beads make a bundle. The bundle moves one seat left and counts as 1.`); return; }
    s.d[i] = d; AL.audio.note(i * 3 + Math.min(d, 9));
  };
  const seats = {
    s: { b: 10, d: [0, 0, 0] },
    draw(s, W, H) {
      const v = seatVals(s.b), k = v.length, off = 3 - k, top = cl(H * .17, 52, 110), bh = 52, gap = W * .025, cw = (W - gap * (k + 1)) / k, gy = top + 40, gh = H - gy - bh - 22; let o = '';
      o += T(W / 2, top * .5, '= ' + n(seatTotal(s)), cl(H * .13, 34, 78), { d: 1 });
      v.forEach((val, j) => {
        const i = j + off, x = gap + j * (cw + gap), d = Math.round(s.d[i]), cols = s.b === 60 ? 10 : s.b === 10 ? 2 : 1, rows = Math.ceil((s.b - 1) / cols), cs = Math.min((cw - 14) / cols, (gh - 14) / rows), x0 = x + cw / 2 - cs * cols / 2, y0 = gy + gh / 2 - cs * rows / 2;
        o += R(x, top, cw, H - top - 8, '#fff', { r: 16, sh: 5 }) + R(x, top, cw, 34, [K.rose, K.peach, K.sky][i], { r: 14 }) + T(x + cw / 2, top + 18, `seat worth ${n(val)}`, cl(cw * .085, 13, 20));
        for (let q = 0; q < s.b - 1; q++) { const cx = x0 + (q % cols + .5) * cs, cy = y0 + (rows - 1 - Math.floor(q / cols) + .5) * cs; o += C(cx, cy, cs * .38, q < d ? [K.red, K.orange, K.blue][i] : '#EFEBF8', { w: q < d ? Math.min(3, cs * .09) : 0 }) + (q < d && cs > 18 ? C(cx - cs * .12, cy - cs * .13, cs * .08, '#fff', { w: 0 }) : ''); }
        const by = H - bh - 14, bw = Math.min(54, (cw - 16) / (s.b === 60 ? 3.4 : 2.6)), bts = s.b === 60 ? [[-1, '−'], [1, '+'], [10, '+10']] : [[-1, '−'], [1, '+']], tw = bts.length * bw + (bts.length - 1) * 6;
        bts.forEach(([a, t], q) => { o += tap(`${a < 0 ? 'less' : a > 1 ? 'ten' : 'more'}:${i}`, `${t} bead, seat worth ${val}`, R(x + cw / 2 - tw / 2 + q * (bw + 6), by, bw, bh, a < 0 ? '#fff' : K.sun, { r: 12, sh: 3 }) + T(x + cw / 2 - tw / 2 + q * (bw + 6) + bw / 2, by + bh / 2, t, a > 1 ? 18 : 30, { d: 1 })); });
        o += T(x + cw - 24, gy + 20, d, 30, { d: 1, halo: true });
      });
      return o;
    },
    tap(s, k, i, api) { addBead(s, i, k === 'less' ? -1 : k === 'ten' ? 10 : 1, api); },
    ui: [{ k: 'b', n: 'Beads in a bundle', seg: [[2, '2'], [5, '5'], [10, '10'], [60, '60']], go: s => { s.d = [0, 0, 0]; } }, { b: 'Empty the seats', go: s => { s.d = [0, 0, 0]; } }]
  };
  stop('place', {
    name: 'Seats for Digits', when: 'About 2000 BCE', where: 'Babylon', sky: 'desert', hook: 'How can ten little marks write every number there is?',
    lead: 'Scribes in Babylon found the trick: let the *seat* do half the work.', lab: seats,
    goals: [
      { say: 'Drop beads into the seats to build *34*.', ok: s => s.b === 10 && seatTotal(s) === 34, do: { b: 10, d: [0, 3, 4] } },
      { say: 'Now turn 34 into *134* with one single bead.', set: { b: 10, d: [0, 3, 4] }, ok: s => s.b === 10 && seatTotal(s) === 134, do: { d: [1, 3, 4] } },
      { say: 'Babylon bundled by 60. Build *75* their way.', set: { b: 60, d: [0, 0, 0] }, ok: s => s.b === 60 && seatTotal(s) === 75, do: { d: [0, 1, 15] } }
    ],
    pred: { set: { b: 10, d: [0, 0, 5] }, q: 'These 5 beads move one seat to the left. What happens to their value?', o: ['It becomes 10 times bigger', 'It goes up by 10', 'It stays 5'], a: 0, to: { d: [0, 5, 0] }, say: '5 became 50. Same beads, new seat, ten times the value.' },
    rule: { big: 'digit × seat', say: 'Each seat is worth *ten times* the seat on its right. A digit tells you how many, and its seat tells you of what.', pic: { b: 10, d: [1, 3, 4] }, term: ['place value', 'what a digit is worth because of where it sits'], story: 'Babylonian scribes pressed wedge marks into wet clay and bundled by 60. Ten marks and seats of ten came later, from India.', now: 'You still bundle by 60: seconds into minutes, minutes into hours.' },
    bank: [[
      r => { const d = r.mix([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), k = r.i(1, 3), num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3], a = d[3 - k] * 10 ** k; return N(`What is the digit ${d[3 - k]} worth in ${n(num)}?`, a, { b: n(num), w: { [d[3 - k]]: 'That is the digit alone. Now look at which seat it sits in.' }, h: ['Count the seats from the right: ones, tens, hundreds, thousands.', `The ${d[3 - k]} sits in the ${['ones', 'tens', 'hundreds', 'thousands'][k]} seat.`], s: [`The ${d[3 - k]} is in the ${['ones', 'tens', 'hundreds', 'thousands'][k]} seat.`, `${d[3 - k]} × ${n(10 ** k)} = ${n(a)}`] }); },
      r => { const a = r.i(2, 9), c = r.i(1, 9), v = a * 100 + c; return N(`${a} hundreds, no tens, ${c} ones. Which number is it?`, v, { b: `${a} · _ · ${c}`, w: { [a * 10 + c]: 'The tens seat went missing. Keep it, even when it is empty.' }, h: ['Three seats: hundreds, tens, ones.', 'An empty seat still needs a mark: 0.'], s: [`${a} hundreds = ${a * 100}`, 'No tens, so the tens seat shows 0', `${a * 100} + ${c} = ${v}`] }); },
      r => { const a = r.i(1, 4), c = r.i(2, 59); return N(`In Babylon, seats are worth 60 and 1. What number is ${a} sixties and ${c} ones?`, a * 60 + c, { l: { b: 60, d: [0, 0, 0] }, h: ['Work out the sixties first.', `${a} × 60 = ${a * 60}. Then add the ones.`], s: [`${a} × 60 = ${a * 60}`, `${a * 60} + ${c} = ${a * 60 + c}`] }); }
    ], [
      r => { const h = r.i(1, 5), m = r.i(5, 55); return N(`A film lasts ${h} h ${m} min. How many minutes is that?`, h * 60 + m, { b: `${h} h ${m} min`, u: 'min', w: { [h * 100 + m]: 'Hours bundle by 60, not by 100.' }, h: ['One hour is one bundle of 60 minutes.', `${h} × 60 = ${h * 60}`], s: [`${h} × 60 = ${h * 60}`, `${h * 60} + ${m} = ${h * 60 + m} min`] }); },
      r => { const a = r.i(2, 4), c = r.i(16, 58), v = a * 60 + c; return L(`Build ${v} with bundles of 60.`, { b: 60, d: [0, 0, 0] }, s => s.b === 60 && seatTotal(s) === v, { d: [0, a, c] }, { h: [`How many whole sixties fit in ${v}?`, `${a} sixties make ${a * 60}. What is left over?`], s: [`${v} ÷ 60 = ${a}, remainder ${c}`, `Sixties seat: ${a}. Ones seat: ${c}`] }); },
      r => { const d = [r.i(1, 4), r.i(0, 4), r.i(0, 4)], v = d[0] * 25 + d[1] * 5 + d[2]; return N(`On planet Five, seats are worth 25, 5 and 1. What is their number ${d.join('')} in our numbers?`, v, { b: `${d.join('')}_{five}`, w: { [+d.join('')]: 'That reads it with our seats. Theirs are worth 25, 5 and 1.' }, h: ['Multiply each digit by its seat.', `${d[0]} × 25 = ${d[0] * 25}`], s: [`${d[0]} × 25 = ${d[0] * 25}`, `${d[1]} × 5 = ${d[1] * 5}`, `${d[2]} × 1 = ${d[2]}`, `${d[0] * 25} + ${d[1] * 5} + ${d[2]} = ${v}`] }); },
      r => { const a = r.i(5, 9), c = r.i(1, a - 2); return N(`Swap the digits of ${a}${c}. By how much does the number drop?`, 9 * (a - c), { b: `${a}${c} → ${c}${a}`, h: ['Write both numbers and subtract.', `${a}${c} − ${c}${a}`], s: [`${a}${c} − ${c}${a} = ${9 * (a - c)}`, `The ${a} lost 9 lots of ${a}, the ${c} gained 9 lots of ${c}, so the drop is 9 × ${a - c} = ${9 * (a - c)}`] }); }
    ], [
      r => { const c = r.i(1, 4), a = c + r.i(2, 5), k = a - c; return N(`A two-digit number has digits that add to ${a + c}. Swap them and it drops by ${9 * k}. What is the number?`, a * 10 + c, { b: '? ?', w: { [c * 10 + a]: 'So close. That one would grow when swapped. We need the one that drops.' }, h: ['A swap changes a number by 9 times the gap between its digits.', `${9 * k} ÷ 9 = ${k}, so the digits are ${k} apart.`], s: [`Gap between digits: ${9 * k} ÷ 9 = ${k}`, `Digits add to ${a + c} and differ by ${k}: they are ${a} and ${c}`, `It drops when swapped, so the bigger digit comes first: ${a * 10 + c}`] }); },
      r => { const h = r.i(1, 4), m = r.i(3, 58), s = r.i(5, 55), t = h * 3600 + m * 60 + s; return N(`${n(t)} seconds is ${h} hour${h > 1 ? 's' : ''}, some minutes, and some seconds. How many minutes?`, m, { b: `${n(t)} s`, h: [`Take away the ${h > 1 ? h + ' hours' : 'hour'} first. One hour is 3,600 seconds.`, `${n(t)} − ${n(h * 3600)} = ${n(t - h * 3600)}. How many whole sixties fit?`], s: [`${h} × 3,600 = ${n(h * 3600)}`, `${n(t)} − ${n(h * 3600)} = ${n(t - h * 3600)}`, `${n(t - h * 3600)} ÷ 60 = ${m}, remainder ${s}`, `So ${m} minutes`] }); },
      r => { const d = [r.i(1, 4), r.i(0, 4), r.i(0, 4)], v = d[0] * 25 + d[1] * 5 + d[2]; return N(`Write our number ${v} the planet Five way, with seats 25, 5 and 1.`, +d.join(''), { b: `${v} = ?_{five}`, h: ['Start with the biggest seat. How many 25s fit?', `${d[0]} lots of 25 is ${d[0] * 25}. That leaves ${v - d[0] * 25}.`], s: [`${v} ÷ 25 = ${d[0]}, leaving ${v - d[0] * 25}`, `${v - d[0] * 25} ÷ 5 = ${d[1]}, leaving ${d[2]}`, `Digits: ${d.join('')}`] }); }
    ]]
  });

  /* ===== 2. ZERO ===== */
  const cups = {
    s: { d: 4 },
    draw(s, W, H) {
      const J = 12, z = s.d <= 0, c = z ? 0 : J / s.d, port = W < Math.max(H * 1.1, 430), jw = port ? W * .24 : W * .2, jh = port ? H * .34 : H * .6, jx = W * .04, jy = port ? H * .2 : H * .24; let o = '';
      const gx = port ? W * .33 : W * .3, gy = H * .2, gw = W - gx - W * .03, gh = H * .76, m = Math.ceil(c - 1e-9);
      o += T(W / 2, H * .09, z ? '12 ÷ 0 = ?' : `12 ÷ ${n(+s.d.toFixed(5))} = ${n(+c.toFixed(2))}`, cl(H * .12, 28, 64), { d: 1 });
      o += R(jx, jy, jw, jh, '#fff', { r: 14, sh: 5 }) + R(jx + 5, jy + jh * .16, jw - 10, jh * .84 - 5, K.blue, { r: 10, w: 0 }) + T(jx + jw / 2, jy + jh * .55, '12 L', cl(jw * .28, 20, 44), { d: 1, f: '#fff' });
      if (z) { for (let i = 0; i < 90; i++) { const a = i * 2.4, q = Math.sqrt(i / 90) * Math.min(gw, gh) * .48; o += C(gx + gw / 2 + Math.cos(a) * q, gy + gh / 2 + Math.sin(a) * q, 5, i % 2 ? K.rose : K.sky, { w: 1.5 }); } return o + T(gx + gw / 2, gy + gh * .42, 'cups of nothing', cl(gw * .09, 20, 40), { d: 1, halo: true }) + T(gx + gw / 2, gy + gh * .58, 'never empty the jug', cl(gw * .07, 16, 30), { halo: true }); }
      let cols = 1; while (Math.floor(gw / (gw / cols)) * Math.max(1, Math.floor(gh / (gw / cols * 1.15))) < m) cols++;
      const cs = Math.min(gw / cols, gh), hh = Math.min(cs * 1.15, gh);
      for (let i = 0; i < m; i++) { const part = Math.min(1, c - i), x = gx + (i % cols) * cs, y = gy + Math.floor(i / cols) * hh, p = cs * .1; o += cs > 12 ? Pt(`M${x + p} ${y + p}L${x + cs - p} ${y + p}L${x + cs - p * 2} ${y + hh - p}L${x + p * 2} ${y + hh - p}Z`, '#fff', K.ink, Math.min(3, cs * .06)) + Pt(`M${x + p * 1.6} ${y + hh - p * 1.4 - (hh * .68) * part}H${x + cs - p * 1.6}L${x + cs - p * 2.3} ${y + hh - p * 1.4}H${x + p * 2.3}Z`, K.blue, K.blue, 1) : R(x + 1, y + 1, cs - 2, hh - 2, K.blue, { r: 2, w: 0 }); }
      return o;
    },
    pitch: s => s.d > 0 ? Math.round(Math.log2(12 / s.d) * 1.6) : null,
    ui: [{ k: 'd', n: 'Litres in one cup', min: 1, max: 12, step: 1, f: v => n(+v.toFixed(5)) + ' L' }, { b: 'Halve the cup', go: (s, a) => a.to({ d: s.d / 2 }, .4), no: s => s.d < .03 }, { b: 'Start with 4 L cups', go: s => { s.d = 4; } }]
  };
  stop('zero', {
    name: 'The Useful Nothing', when: '628 CE', where: 'Bhinmal, India', sky: 'palace', hook: 'Zero is nothing. So why did it take so long to find?',
    lead: 'Brahmagupta wrote down rules for zero as a number you can *work with*. One rule still causes trouble.', lab: cups,
    goals: [
      { say: 'Pour 12 litres into cups. Choose a cup so you fill exactly *3*.', set: { d: 12 }, ok: s => s.d === 4, do: { d: 4 } },
      { say: 'Smaller cups, more of them. Fill exactly *24*.', ok: s => s.d === .5, do: { d: .5 } },
      { say: 'Keep halving. Get past *300* cups.', ok: s => s.d > 0 && 12 / s.d > 300, do: { d: .03125 } }
    ],
    pred: { set: { d: .03125 }, q: 'The cups shrink all the way to size 0. How many cups of size 0 empty the jug?', o: ['No number works', '0 cups', '12 cups'], a: 0, to: { d: 0 }, say: 'Pour out a million cups of nothing and 12 litres are still there. No number answers 12 ÷ 0.' },
    rule: { big: 'a × 0 = 0', say: 'Add zero and nothing changes. Multiply by zero and you get zero. But *dividing by zero has no answer*, because no number of nothings makes a something.', pic: { d: .5 }, term: ['zero', 'the number that counts an empty set, and holds an empty seat'], story: 'Brahmagupta gave rules for adding, taking away and multiplying with zero. He also tried to divide by it. Mathematicians argued about that one for centuries.', now: 'Ask a calculator for 12 ÷ 0 and it says “error”. Programs must check for zero first, or they crash.' },
    bank: [[
      r => { const a = r.i(12, 99); return N(`${a} × 0`, 0, { b: `${a} × 0`, w: { [a]: 'That is adding zero. Multiplying means zero lots of it.' }, h: [`Think of 0 bags with ${a} marbles in each.`, 'No bags, no marbles.'], s: [`0 lots of ${a} is 0`] }); },
      r => { const a = r.i(3, 40); return N(`Share 0 mangoes among ${a} friends. How many each?`, 0, { b: `0 ÷ ${a}`, h: ['There is nothing in the basket.', `Check: ? × ${a} = 0`], s: [`0 × ${a} = 0, so 0 ÷ ${a} = 0`] }); },
      r => { const d = r.of([.5, .25, 2, 3, 6, 1.5]); return N(`How many ${n(d)} L cups does 12 L fill?`, 12 / d, { l: { d: 4 }, h: [d < 1 ? `How many of these cups make 1 litre?` : `How many ${n(d)}s make 12?`, d < 1 ? `${1 / d} cups make 1 litre, and there are 12 litres.` : `${n(d)} × ? = 12`], s: d < 1 ? [`1 litre fills ${1 / d} cups`, `12 × ${1 / d} = ${12 / d}`] : [`${n(d)} × ${12 / d} = 12`, `So ${12 / d} cups`] }); }
    ], [
      r => { const a = r.i(4, 30); return P(r, `What is ${a} ÷ 0?`, 'It has no answer', [['0', `Check it: 0 × 0 is 0, not ${a}.`], [String(a), `Check it: ${a} × 0 is 0, not ${a}.`], ['1', `Check it: 1 × 0 is 0, not ${a}.`]], { b: `${a} ÷ 0`, h: [`Turn it round: which number times 0 makes ${a}?`, 'Anything times 0 is 0.'], s: [`We need ? × 0 = ${a}`, 'But every number times 0 is 0', 'So no number works: it has no answer'] }); },
      r => { const v = r.i(2, 9), d = r.of([.1, .2, .05]); return N(`How many ${d} L cups does ${v} L fill?`, Math.round(v / d), { b: `${v} ÷ ${d}`, h: [`How many ${d} L cups make 1 litre?`, `${Math.round(1 / d)} cups make 1 litre.`], s: [`1 ÷ ${d} = ${Math.round(1 / d)}`, `${v} × ${Math.round(1 / d)} = ${Math.round(v / d)}`] }); },
      r => { const a = r.i(11, 48), b = r.i(3, 19), c = r.i(5, 60); return N(`(${a} − ${a}) × ${b} + ${c}`, c, { b: `(${a} − ${a}) × ${b} + ${c}`, h: ['Brackets first.', `0 × ${b} = 0`], s: [`${a} − ${a} = 0`, `0 × ${b} = 0`, `0 + ${c} = ${c}`] }); },
      r => { const a = r.i(2, 9), c = r.i(1, 9); return P(r, `In ${a}0${c}, what job is the 0 doing?`, 'Holding the empty tens seat', [['Nothing, you can drop it', `Drop it and ${a}0${c} turns into ${a}${c}.`], [`Making the ${c} ten times bigger`, `The ${c} still sits in the ones seat.`], ['Showing there are no ones', `There are ${c} ones.`]], { b: `${a}0${c}`, h: ['Name the seat the 0 sits in.', `What happens to the ${a} if the 0 leaves?`], s: ['The seats are hundreds, tens, ones', `0 sits in the tens seat: no tens, but the seat stays, so the ${a} still means ${a * 100}`] }); }
    ], [
      r => { const a = r.i(3, 25); return N(`x × (x − ${a}) = 0, and x is not 0. What is x?`, a, { b: `x(x − ${a}) = 0`, h: ['If two numbers multiply to 0, one of them must be 0.', `x is not 0, so x − ${a} must be 0.`], s: ['A product is 0 only when one part is 0', `x is not 0, so x − ${a} = 0`, `x = ${a}`] }); },
      r => P(r, 'This “proof” says 2 = 1. Which line breaks the rules?', 'Line 4', [['Line 2', 'Multiplying both sides by a is fine.'], ['Line 3', 'Taking b² from both sides is fine.'], ['Line 5', 'Line 5 follows from line 4. The damage came earlier.']], { card: ['1.  a = b', '2.  a² = ab', '3.  a² − b² = ab − b²', '4.  a + b = b     (divide both by a − b)', '5.  2b = b,  so  2 = 1'], h: ['Which line divides by something? What is that something worth?', 'If a = b, then a − b is…'], s: ['a = b, so a − b = 0', 'Line 4 divides both sides by a − b, which is dividing by zero', 'So line 4 is broken, and the “proof” falls apart'] }),
      r => { const a = r.i(2, 9), b = r.i(2, 9) + 10; return N(`(x − ${a})(x − ${b}) = 0. Two values of x work. What do they add up to?`, a + b, { b: `(x − ${a})(x − ${b}) = 0`, h: ['The product is 0 when either bracket is 0.', `x = ${a} works. What is the other one?`], s: [`x − ${a} = 0 gives x = ${a}`, `x − ${b} = 0 gives x = ${b}`, `${a} + ${b} = ${a + b}`] }); }
    ]]
  });

  /* ===== 3. NEGATIVE NUMBERS ===== */
  const sg = v => v < 0 ? '−' + -v : v > 0 ? '+' + v : '0';
  const rods = {
    s: { p: 0, m: 0, tk: 0 },
    draw(s, W, H) {
      const v = s.p - s.m, z = Math.min(s.p, s.m), k = Math.max(s.p, s.m, 6), cw = Math.min((W * .92) / k, H * .24, 92), x0 = W / 2 - cw * k / 2, y1 = H * .2, y2 = y1 + cw * 1.12; let o = T(W / 2, H * .08, sg(v), cl(H * .13, 34, 80), { d: 1, f: v < 0 ? K.ink : K.red });
      const chip = (x, y, neg, pair) => R(x + 4, y + 4, cw - 10, cw - 10, neg ? K.ink : K.red, { r: 12, sh: pair ? 0 : 4, o: pair ? .38 : null }) + T(x + cw / 2 - 1, y + cw / 2, neg ? '−1' : '+1', cw * .34, { d: 1, f: '#fff', o: pair ? .75 : null });
      for (let i = 0; i < s.p; i++) o += chip(x0 + i * cw, y1, false, i < z); for (let i = 0; i < s.m; i++) o += chip(x0 + i * cw, y2, true, i < z);
      for (let i = 0; i < z; i++) o += Ln(x0 + i * cw + cw / 2, y1 + cw * .84, x0 + i * cw + cw / 2, y2 + cw * .12, K.orange, 5);
      if (z) o += T(x0, y2 + cw + 12, `${z} pair${z > 1 ? 's' : ''} worth 0`, cl(cw * .24, 14, 20), { a: 'start', f: '#8A4B00' });
      const ly = Math.min(H * .88, H - 34), u = W * .92 / 20, lx = q => W / 2 + q * u; o += Ln(lx(-10), ly, lx(10), ly, K.ink, 4); for (let q = -10; q <= 10; q++) o += Ln(lx(q), ly - 7, lx(q), ly + 7, K.ink, q ? 2 : 5) + (W > 600 || q % 5 === 0 ? T(lx(q), ly + 22, q < 0 ? '−' + -q : q, 14) : '');
      return o + Pt(`M${lx(cl(v, -10, 10))} ${ly - 8}l-13 -22h26z`, v < 0 ? K.ink : K.red, K.ink, 3);
    },
    pitch: s => 5 + s.p - s.m,
    ui: [{ b: 'Put in +1', go: s => { s.p++; }, no: s => s.p > 9 }, { b: 'Put in −1', go: s => { s.m++; }, no: s => s.m > 9 }, { b: 'Take out +1', go: s => { s.p--; }, no: s => s.p < 1 }, { b: 'Take out −1', go: s => { s.m--; s.tk++; }, no: s => s.m < 1 }, { b: 'Add a zero pair', go: s => { s.p++; s.m++; }, no: s => Math.max(s.p, s.m) > 9 }, { b: 'Clear', go: s => { s.p = s.m = s.tk = 0; } }]
  };
  stop('negative', {
    name: 'Below Zero', when: 'About 100 BCE', where: 'China', sky: 'pagoda', hook: 'How can taking something away leave you with more?',
    lead: 'Chinese clerks did sums with rods in two colours: one for what you *have*, one for what you *owe*.', lab: rods,
    goals: [
      { say: 'Red is +1. Black is −1. Show the number *−3*.', set: { p: 0, m: 0, tk: 0 }, ok: s => s.p - s.m === -3, do: { p: 0, m: 3 } },
      { say: 'Show −3 again, but with *seven* chips on the table.', ok: s => s.p - s.m === -3 && s.p + s.m === 7, do: { p: 2, m: 5 } },
      { say: 'You have 2. Now *take out three −1 chips*. (Zero pairs can help.)', set: { p: 2, m: 0, tk: 0 }, ok: s => s.tk === 3 && s.p - s.m === 5, do: { p: 5, m: 0, tk: 3 } }
    ],
    pred: { set: { p: 4, m: 2, tk: 0 }, q: 'The table shows 4 − 2 = 2. We take out both −1 chips. What is it worth now?', o: ['4', '0', '2'], a: 0, to: { p: 4, m: 0 }, say: 'Losing two debts makes you 2 richer. Taking away −2 is the same as adding 2.' },
    rule: { big: 'a − (−b) = a + b', say: 'A +1 and a −1 cancel to zero. So *taking away a negative* leaves you with more, just like cancelling a debt.', pic: { p: 2, m: 5, tk: 0 }, term: ['negative number', 'a number less than zero'], story: 'The Chinese book “Nine Chapters” used red rods for gains and black rods for debts. Some European mathematicians still called negatives “absurd” over 1,500 years later.', now: 'Lift buttons below ground, winter temperatures, bank overdrafts, goal difference.' },
    bank: [[
      r => { const a = r.i(3, 9), b = r.i(1, 12); return N(`−${a} + ${b}`, b - a, { l: { p: 0, m: 0 }, w: { [-(a + b)]: 'You added both as debts. The second one is a gain.' }, h: [`Start at −${a} on the line and walk ${b} to the right.`, 'Pairs of +1 and −1 vanish. What is left?'], s: [`Start at −${a}`, `Go ${b} to the right: you land on ${sg(b - a).replace('+', '')}`] }); },
      r => { const a = r.mix([2, 5, 8, 11, 14, 17]).slice(0, 4), m = Math.max(...a); return P(r, 'Which place is coldest?', `−${m}°`, a.filter(x => x !== m).map(x => [`−${x}°`, `−${m} is further below zero than −${x}.`]), { b: '❄ °C', h: ['Colder means further below zero.', 'On the number line, colder is further left.'], s: [`Order from the left: ${a.slice().sort((x, y) => y - x).map(x => '−' + x).join(', ')}`, `−${m}° is furthest left, so it is coldest`] }); },
      r => { const a = r.i(2, 9), b = a + r.i(2, 9); return N(`${a} − ${b}`, a - b, { b: `${a} − ${b}`, w: { [b - a]: 'Right size, wrong side of zero.' }, h: [`Walk ${a} steps down to 0. How many steps are left?`, `${b} − ${a} = ${b - a} steps go below zero.`], s: [`${a} − ${a} = 0`, `${b - a} more steps down: −${b - a}`] }); }
    ], [
      r => { const a = r.i(2, 12), b = r.i(2, 12); return N(`${a} − (−${b})`, a + b, { b: `${a} − (−${b})`, w: { [a - b]: 'That is taking away a gain. Here you lose a debt.' }, h: [`Someone cancels your debt of ${b}.`, 'Taking away a negative adds.'], s: [`− (−${b}) is the same as + ${b}`, `${a} + ${b} = ${a + b}`] }); },
      r => { const a = r.i(2, 12), b = r.i(2, 12); return N(`−${a} − ${b}`, -a - b, { b: `−${a} − ${b}`, w: { [a + b]: 'Two debts do not make a gain when you add them together.', [b - a]: 'That walks right. Taking away walks left.' }, h: [`Start at −${a}. Which way does taking away go?`, `Walk ${b} more steps left.`], s: [`Start at −${a} and go ${b} left`, `−(${a} + ${b}) = −${a + b}`] }); },
      r => { const k = r.i(1, 4), e = k + 2 * r.i(1, 3); return L(`Show −${k} using exactly ${e} chips.`, { p: 0, m: 0, tk: 0 }, s => s.p - s.m === -k && s.p + s.m === e, { p: (e - k) / 2, m: (e + k) / 2 }, { h: [`First show −${k} with ${k} black chips.`, 'Zero pairs add chips but never change the value.'], s: [`${k} black chips show −${k}`, `${e} − ${k} = ${e - k} more chips: that is ${(e - k) / 2} zero pair${e - k > 2 ? 's' : ''}`] }); },
      r => { const a = r.i(2, 9), b = r.i(2, 9); return N(`${a} × (−${b})`, -a * b, { b: `${a} × (−${b})`, w: { [a * b]: 'Right size. But these are debts.' }, h: [`${a} people each owe ${b}.`, `${a} lots of −${b}`], s: [`${a} lots of −${b} is −${a * b}`] }); }
    ], [
      r => { const a = r.i(3, 9), b = r.i(3, 9); return N(`(−${a}) × (−${b})`, a * b, { b: `(−${a}) × (−${b})`, w: { [-a * b]: 'Follow the pattern in the hint and see which way it climbs.' }, h: [`Watch: 2 × −${b} = −${2 * b}, 1 × −${b} = −${b}, 0 × −${b} = 0. What comes next?`, `Each step goes up by ${b}.`], s: [`Pattern: 1 × −${b} = −${b}, 0 × −${b} = 0, −1 × −${b} = ${b}`, `${a} steps up from zero: ${a} × ${b} = ${a * b}`] }); },
      r => { const a = r.i(4, 18), b = r.i(5, 28); return N(`Dawn is −${a}°C and noon is ${b}°C. By how many degrees did it warm up?`, a + b, { b: `−${a}° → ${b}°`, u: '°C', w: { [b - a]: 'Do not forget the climb from below zero up to 0.' }, h: ['Climb to 0 first, then keep going.', `From −${a} to 0 is ${a} degrees.`], s: [`${b} − (−${a})`, `= ${b} + ${a} = ${a + b}`] }); },
      r => { const a = r.i(5, 15), b = r.i(2, 6), c = r.i(2, 6), v = -a + b * c; return N(`−${a} − (−${b}) × ${c}`, v, { b: `−${a} − (−${b}) × ${c}`, w: { [(-a + b) * c]: 'Multiply before you take away.' }, h: ['Multiply first.', `(−${b}) × ${c} = −${b * c}`], s: [`(−${b}) × ${c} = −${b * c}`, `−${a} − (−${b * c}) = −${a} + ${b * c}`, `= ${n(v)}`] }); }
    ]]
  });

  /* ===== 4. PRIMES ===== */
  const isP = x => { if (x < 2) return false; for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; }, facs = x => AL.range(x, i => i + 1).filter(i => x % i === 0), split = x => { const o = []; for (let p = 2; x > 1; p++) while (x % p === 0) { o.push(p); x /= p; } return o; };
  const PC = { 2: K.red, 3: K.blue, 5: K.green, 7: K.violet };
  const sieve = {
    s: { cut: [], hot: 0 },
    draw(s, W, H) {
      const cols = [10, 12, 20].reduce((a, k) => Math.min(W / k, H / Math.ceil(100 / k)) > Math.min(W / a, H / Math.ceil(100 / a)) * 1.02 ? k : a), rows = Math.ceil(100 / cols), c = Math.min(W * .97 / cols, H * .97 / rows), x0 = (W - c * cols) / 2, y0 = (H - c * rows) / 2; let o = '';
      for (let i = 1; i <= 100; i++) {
        const x = x0 + ((i - 1) % cols) * c, y = y0 + Math.floor((i - 1) / cols) * c, by = s.cut.find(p => i > p && i % p === 0), key = s.cut.includes(i), dead = i === 1 || by;
        o += tap(`n:${i}`, `${i}${dead ? ', crossed out' : ''}`, (key ? C(x + c / 2 + 2, y + c / 2 + 3, c * .43, K.ink, { w: 0 }) : '') + (key ? C(x + c / 2, y + c / 2, c * .43, PC[i] || K.orange) : R(x + 2, y + 2, c - 4, c - 4, dead ? '#EFECF7' : '#fff', { r: 8, w: dead ? 0 : 2.5 })) + T(x + c / 2, y + c / 2 + 1, i, c * (c < 34 ? .48 : .4), { d: 1, f: key ? '#fff' : dead ? '#8D88A6' : K.ink }) + (by ? Ln(x + c * .2, y + c * .8, x + c * .8, y + c * .2, PC[by] || K.orange, 3, { o: .75 }) : ''));
      }
      return o;
    },
    tap(s, k, i, api) {
      if (i === 1) { AL.audio.soft(); api.say('1 has only one factor, itself. A prime needs exactly two, so 1 sits out.'); return; }
      if (s.cut.includes(i)) return; const by = s.cut.find(p => i % p === 0);
      if (by) { AL.audio.soft(); api.say(`${i} is already crossed out: it is ${by} × ${i / by}.`); return; }
      const fresh = AL.range(100, q => q + 1).filter(q => q > i && q % i === 0 && !s.cut.some(p => q % p === 0)); s.cut.push(i); AL.range(Math.min(8, 1 + fresh.length), q => AL.audio.note(q + 2, .6, q * .05)); api.say(fresh.length ? `Kept ${i}. Crossed out ${fresh.length} of its multiples.` : `Kept ${i}. Nothing new to cross out!`);
    },
    ui: [{ b: 'Start again', go: s => { s.cut = []; } }]
  };
  stop('primes', {
    name: 'The Number Sieve', when: 'About 240 BCE', where: 'Alexandria, Egypt', sky: 'harbour', hook: 'Which numbers can never be built from smaller ones?',
    lead: 'Eratosthenes shook the numbers through a sieve. What stayed in were the *building blocks*.', lab: sieve,
    goals: [
      { say: 'Tap *2*. Keep it, and lose everything it divides.', set: { cut: [] }, ok: s => s.cut.includes(2), do: { cut: [2] } },
      { say: 'Keep going: *3*, then *5*, then *7*.', ok: s => [2, 3, 5, 7].every(p => s.cut.includes(p)), do: { cut: [2, 3, 5, 7] } },
      { say: 'Tap any number still standing. Does it cross out anything new?', set: { cut: [2, 3, 5, 7] }, ok: s => s.cut.some(p => p > 7), do: { cut: [2, 3, 5, 7, 11] } }
    ],
    pred: { set: { cut: [2, 3, 5, 7] }, q: 'After 2, 3, 5 and 7, why does nothing new get crossed out up to 100?', o: ['Because 11 × 11 is already past 100', 'Because 11 is odd', 'Because there are no more primes'], a: 0, to: { cut: [2, 3, 5, 7, 11, 13] }, say: 'Any smaller multiple of 11, like 77, already has a factor of 2, 3, 5 or 7. So it went earlier.' },
    rule: { big: '12 = 2 × 2 × 3', say: 'A *prime* has exactly two factors: 1 and itself. Every other whole number above 1 is a product of primes, in just one way.', pic: { cut: [2, 3, 5, 7] }, term: ['prime number', 'a whole number with exactly two factors, 1 and itself'], story: 'Around 300 BCE Euclid proved the primes never run out. Eratosthenes, who also measured the size of the Earth, gave us the sieve.', now: 'Huge primes lock your messages and bank details. You will build that lock on the Puzzle Line.' },
    bank: [[
      r => { const p = r.of([23, 29, 31, 37, 41, 43, 47, 53, 59]), w = r.mix([[21, 3], [27, 3], [33, 3], [39, 3], [49, 7], [51, 3], [57, 3], [35, 5]]).slice(0, 3); return P(r, 'Which one is prime?', p, w.map(([x, f]) => [x, `${x} = ${f} × ${x / f}`]), { l: { cut: [] }, h: ['Try dividing each one by 2, 3, 5 and 7.', 'Digits that add to a multiple of 3 give it away: that number divides by 3.'], s: [...w.map(([x, f]) => `${x} = ${f} × ${x / f}, not prime`), `${p} has no factors except 1 and ${p}, so it is prime`] }); },
      r => { const x = r.of([35, 49, 77, 91, 55, 65, 39, 51, 85, 95]), f = split(x)[0]; return N(`What is the smallest prime that divides ${x}?`, f, { b: `${x} = ? × …`, h: ['Try 2, then 3, then 5, then 7.', `${f} works for ${x}. Check the ones before it too.`], s: [`Primes smaller than ${f} do not divide ${x}`, `${x} = ${f} × ${x / f}, so the answer is ${f}`] }); },
      r => { const x = r.of([8, 14, 20, 24, 32, 38, 48, 54, 62]); let p = x + 1; while (!isP(p)) p++; return N(`What is the next prime after ${x}?`, p, { l: { cut: [] }, h: ['Skip the even numbers.', 'Test each odd number with 3, 5 and 7.'], s: [...AL.range(p - x - 1, i => x + 1 + i).filter(q => q % 2).map(q => `${q} = ${split(q).join(' × ')}, not prime`), `${p} is prime`] }); }
    ], [
      r => { const x = r.of([12, 18, 20, 28, 30, 36, 42, 45, 48]), f = facs(x); return N(`How many factors does ${x} have? Count 1 and ${x} too.`, f.length, { b: `${x}`, h: ['Look for pairs that multiply to it.', `1 × ${x}, ${f[1]} × ${x / f[1]}, and so on.`], s: [`Factors: ${f.join(', ')}`, `That is ${f.length}`] }); },
      r => { const [x, p] = r.of([[97, 7], [113, 7], [139, 11], [151, 11], [179, 13], [211, 13]]), q = AL.range(20, i => i).filter(isP), nx = q[q.indexOf(p) + 1]; return N(`You test ${x} for being prime. What is the largest prime you need to try dividing by?`, p, { b: `${x}`, h: ['If a number splits as a × b, the smaller part squared is not more than the number.', `${p} × ${p} = ${p * p}, and ${nx} × ${nx} = ${nx * nx}`], s: [`${p}² = ${p * p} is not past ${x}`, `${nx}² = ${nx * nx} is past ${x}`, `So you can stop after ${p}`] }); },
      r => { const x = r.of([60, 84, 90, 72, 126, 150, 132]), f = split(x), str = f.join(' × '), b1 = f.slice(), b2 = f.slice(2); b1.pop(); return P(r, `Which one is ${x} split all the way into primes?`, str, [[`${f[0] * f[1]} × ${f.slice(2).join(' × ')}`, `${f[0] * f[1]} is not prime. Split it again.`], [`${b1.join(' × ')}`, `That multiplies to ${b1.reduce((a, c) => a * c, 1)}, not ${x}.`], [`2 × ${x / 2}`, `${x / 2} is not prime. Keep splitting.`]], { b: `${x}`, h: ['Every part must be prime, and they must multiply back.', 'Check each number in the list: is it 2, 3, 5, 7, 11…?'], s: [`${x} = 2 × ${x / 2}`, `Keep splitting until every part is prime: ${str}`] }); },
      r => { const p = r.of([11, 13, 17, 19]), k = r.of([4, 6, 8, 9, 12]); return N(`What is the largest prime factor of ${p * k}?`, p, { b: `${p * k}`, h: ['Divide out the small primes until none of them fit.', `${p * k} = ${k} × ?`], s: [`${p * k} = ${split(p * k).join(' × ')}`, `The largest prime there is ${p}`] }); }
    ], [
      r => { const [set, v] = r.of([[[2, 3, 5], 31], [[2, 3, 7], 43], [[3, 5], 16], [[2, 5, 7], 71], [[3, 7], 22]]), last = set.at(-1), li = set.slice(0, -1).join(', ') + ' and ' + last; return N(`Find the smallest number above 1 that leaves remainder 1 when you divide it by ${li}.`, v, { b: `? ÷ ${set.join(', ')}`, h: [`First find the smallest number that ${li} all divide.`, `${set.join(' × ')} = ${v - 1}`], s: [`${set.join(' × ')} = ${v - 1} divides by all of them`, `Add 1: ${v} leaves remainder 1 every time`, 'Euclid used this trick to prove that primes never run out'] }); },
      r => { const p = r.of([7, 11, 13, 17]), q = r.of([19, 23, 29, 31, 37]); return N(`Goldbach's puzzle: every even number we have tested above 2 is two primes added. ${p + q} = ${p} + ?`, q, { b: `${p + q} = ${p} + ?`, h: ['Subtract, then check that the answer is prime.', `${p + q} − ${p}`], s: [`${p + q} − ${p} = ${q}`, `${q} is prime. It works here, but nobody has proved it works for every even number.`] }); },
      r => { const a = r.of([10, 20, 30, 40, 50, 60]), b = a + 20, l = AL.range(20, i => a + 1 + i).filter(isP); return N(`How many primes are there between ${a} and ${b}?`, l.length, { b: `${a} … ${b}`, h: ['Write the odd numbers, and drop the ones ending in 5.', 'Now test what is left with 3 and 7.'], s: [`The primes are ${l.join(', ')}`, `That is ${l.length}`] }); }
    ]]
  });

  /* ===== 5. IRRATIONAL ===== */
  const dec = (v, k) => { let t = String(v).padStart(k + 1, '0'); return k ? t.slice(0, -k) + '.' + t.slice(-k) : t; }, sq = (v, k) => dec(BigInt(v) * BigInt(v), 2 * k).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  const zoom = {
    s: { L: 1, k: 0, pick: -1, z: 1 },
    draw(s, W, H) {
      const k1 = s.k + 1, port = W < Math.max(H * 1.15, 430), y = H * .68, x0 = W * .05, u = W * .9 / 10, sz = Math.min(H * .34, W * .3); let o = '';
      o += R(W * .06, H * .08, sz, sz, K.sun, { r: 4, sh: 5 }) + T(W * .06 + sz / 2, H * .08 + sz / 2, 'area 2', sz * .2, { d: 1 }) + T(W * .06 + sz / 2, H * .08 + sz + 20, 'side = ?', cl(sz * .15, 15, 24));
      const tx = W * .06 + sz + W * .05; o += T(tx, H * .14, s.k ? 'trapped between' : 'somewhere between', cl(H * .045, 15, 24), { a: 'start', f: K.grey }) + T(tx, H * .25, dec(s.L, s.k), cl((W - tx) / (s.k * .62 + 2.4), 20, 62), { a: 'start', d: 1, f: K.red }) + T(tx, H * .38, dec(s.L + 1, s.k), cl((W - tx) / (s.k * .62 + 2.4), 20, 62), { a: 'start', d: 1, f: K.blue });
      o += Ln(x0, y, x0 + 10 * u, y, K.ink, 5);
      for (let j = 0; j < 10; j++) { const on = s.pick === j; o += tap(`j:${j}`, `Between ${dec(s.L * 10 + j, k1)} and ${dec(s.L * 10 + j + 1, k1)}`, R(x0 + j * u + 2, y - H * .13, u - 4, H * .13 - 3, on ? K.rose : '#fff', { r: 8 }) + T(x0 + (j + .5) * u, y - H * .065, '?', u * .42, { d: 1, f: on ? K.red : '#A39FBC' })); }
      for (let j = 0; j <= 10; j++) o += Ln(x0 + j * u, y - 6, x0 + j * u, y + 10, K.ink, 3) + (port && j % 2 && s.k > 1 ? '' : T(x0 + j * u, y + 25, j === 10 ? '' : (s.k > 1 ? '…' : '') + dec(s.L * 10 + j, k1).slice(s.k > 1 ? -2 : 0), cl(u * .3, 12, 19)));
      if (s.pick >= 0) { const a = s.L * 10 + s.pick; o += T(W / 2, H * .87, `${dec(a, k1)}² = ${sq(a, k1)}`, cl(W * .035, 14, 24), { f: K.red }) + T(W / 2, H * .95, `${dec(a + 1, k1)}² = ${sq(a + 1, k1)}`, cl(W * .035, 14, 24), { f: '#1B62C9' }); } else o += T(W / 2, H * .9, 'Tap the gap where the side is hiding', cl(W * .032, 15, 24), { f: K.grey });
      return o;
    },
    tap(s, key, j, api) {
      const a = s.L * 10 + j, k = s.k + 1, two = 2n * 10n ** BigInt(2 * k); s.pick = j;
      if (BigInt(a) ** 2n > two) { AL.audio.soft(); api.say('Even the left end squares to more than 2. Look further left.'); } else if (BigInt(a + 1) ** 2n < two) { AL.audio.soft(); api.say('Both ends square to less than 2. Look further right.'); }
      else { AL.audio.win(s.k); s.L = a; s.k = k; s.pick = -1; api.say(`Caught it for now: ${dec(a, k)}² is under 2, ${dec(a + 1, k)}² is over. Zoom in!`); }
    },
    ui: [{ b: 'Zoom back out', go: s => { s.L = 1; s.k = 0; s.pick = -1; } }]
  };
  stop('irrational', {
    name: 'The Number That Never Lands', when: 'About 450 BCE', where: 'Greek Italy', sky: 'temple', hook: 'A square has area 2. Can you write down its side?',
    lead: 'The followers of Pythagoras believed every length was a fraction. Then somebody measured *this square*.', lab: zoom,
    goals: [
      { say: 'The side times itself must make 2. Tap the gap where it hides.', set: { L: 1, k: 0, pick: -1 }, ok: s => s.k >= 1, do: { L: 14, k: 1 } },
      { say: 'Zoom in. Trap it to *3* decimal places.', ok: s => s.k >= 3, do: { L: 1414, k: 3 } },
      { say: 'Keep going to *6* places. Is it ever exactly on a mark?', ok: s => s.k >= 6, do: { L: 1414213, k: 6 } }
    ],
    pred: { q: 'If you keep zooming for a whole year, will you land exactly on the number?', o: ['No, it never ends and never repeats', 'Yes, after a few hundred digits', 'Yes, it starts repeating'], a: 0, to: { L: 14142135623, k: 10, pick: -1 }, say: 'Ten places, and still no landing. It can be proved that no fraction squares to exactly 2.' },
    rule: { big: '√2 = 1.41421…', say: 'Some lengths are real but are *not fractions*. Their decimals go on forever without settling into a repeating pattern.', pic: { L: 1414, k: 3 }, term: ['irrational number', 'a number that cannot be written as one whole number over another'], story: 'A legend says Hippasus gave away this secret and was drowned at sea for it. The drowning may be only a story. The number is not.', now: 'A4 paper: its long side is √2 times its short side, so half a sheet keeps the same shape.' },
    bank: [[
      r => { const a = r.i(3, 9), x = a * a + r.i(1, 2 * a); return P(r, `Where does √${x} sit?`, `Between ${a} and ${a + 1}`, [[`Between ${a - 1} and ${a}`, `${a}² = ${a * a}, still under ${x}.`], [`Between ${a + 1} and ${a + 2}`, `${a + 1}² = ${(a + 1) ** 2}, already past ${x}.`], [`Between ${Math.floor(x / 2)} and ${Math.floor(x / 2) + 1}`, 'A square root is not half of the number.']], { b: `√${x}`, h: ['Which square numbers are on each side of it?', `${a}² = ${a * a}`], s: [`${a}² = ${a * a} and ${a + 1}² = ${(a + 1) ** 2}`, `${x} is between them, so √${x} is between ${a} and ${a + 1}`] }); },
      r => { const a = r.i(6, 20); return N(`√${a * a}`, a, { b: `√${a * a}`, w: { [a * a / 2]: 'Half is not the root. Which number times itself?' }, h: ['Which number times itself makes this?', `Try ${a - 1}² = ${(a - 1) ** 2}. A bit more?`], s: [`${a} × ${a} = ${a * a}`, `√${a * a} = ${a}`] }); },
      r => { const x = r.of([2, 3, 5, 6, 7, 10]), c = r.of([9, 16, 25, 36]); return P(r, 'Which one can never be written as a fraction?', `√${x}`, [[`√${c}`, `√${c} = ${Math.sqrt(c)}, a whole number.`], ['0.75', '0.75 = {3/4}'], ['0.3333…', 'It repeats, and it equals {1/3}.']], { b: '? ≠ {a/b}', h: ['Repeating decimals are always fractions.', 'Which root is not a whole number?'], s: [`√${c} = ${Math.sqrt(c)}, 0.75 = 3 quarters and 0.3333… = 1 third`, `√${x} is not whole, and roots like that are irrational`] }); }
    ], [
      r => { const x = r.i(30, 390), a = Math.floor(Math.sqrt(x - .5)); return N(`What is the largest whole number whose square is less than ${x}?`, a, { b: `?² < ${x}`, h: ['Try 10² = 100, then go up or down.', `${a + 1}² = ${(a + 1) ** 2}. Too big?`], s: [`${a}² = ${a * a}, less than ${x}`, `${a + 1}² = ${(a + 1) ** 2}, not less than ${x}`, `So ${a}`] }); },
      r => { const x = r.of([3, 5, 7, 8, 11]), lo = Math.floor(Math.sqrt(x) * 10), f = v => n(v / 10), q = v => n(v * v / 100); return P(r, `Trap √${x} to one decimal place.`, `${f(lo)} to ${f(lo + 1)}`, [[`${f(lo - 1)} to ${f(lo)}`, `${f(lo)}² = ${q(lo)}, still under ${x}.`], [`${f(lo + 1)} to ${f(lo + 2)}`, `${f(lo + 1)}² = ${q(lo + 1)}, already over ${x}.`], [`${f(lo + 2)} to ${f(lo + 3)}`, `${f(lo + 2)}² = ${q(lo + 2)}, already over ${x}.`]], { b: `√${x} ≈ ?`, h: ['Square the ends. One must be under, one over.', `${f(lo)}² = ${q(lo)}`], s: [`${f(lo)}² = ${q(lo)}, under ${x}`, `${f(lo + 1)}² = ${q(lo + 1)}, over ${x}`, `So √${x} is between ${f(lo)} and ${f(lo + 1)}`] }); },
      r => { const a = r.i(3, 12); return N(`A square has side ${a}. A new square is built on its diagonal. What is the area of the new square?`, 2 * a * a, { b: '◩ → ?', w: { [4 * a * a]: 'That would be a square with double the side. The diagonal is shorter than that.', [a * a]: 'That is the first square. The diagonal is longer than the side.' }, h: ['Cut the first square along its diagonal: two triangles.', 'The new square is made of four of those triangles.'], s: [`First square: ${a} × ${a} = ${a * a}, which is 2 triangles`, 'The square on the diagonal is 4 triangles, so it is twice as big', `2 × ${a * a} = ${2 * a * a}`] }); },
      r => P(r, 'What do the decimals of √2 do?', 'Go on forever with no repeating block', [['Stop after enough digits', 'If they stopped, √2 would be a fraction.'], ['Repeat after a while', 'Repeating decimals are fractions too.'], ['Turn into all zeros', 'That is the same as stopping.']], { b: '1.41421…', h: ['Which decimals come from fractions?', 'Fractions stop or repeat. √2 is not a fraction.'], s: ['Every fraction stops or repeats', '√2 is not a fraction', 'So it does neither: it goes on forever with no repeating block'] })
    ], [
      r => P(r, 'Suppose √2 = {p/q} in lowest terms. Then p² = 2q², so p is even. Then q must be even too. What went wrong?', 'The fraction was not in lowest terms after all', [['Even numbers cannot be squared', 'They can: 4² = 16.'], ['p must be odd', 'p² = 2q² forces p to be even.'], ['Nothing went wrong', 'Two even numbers can both be halved. Look at “lowest terms”.']], { b: 'p² = 2q²', h: ['Two even numbers share a factor. Which one?', 'Lowest terms means there is no shared factor.'], s: ['p and q both even means both divide by 2', 'But we said the fraction was in lowest terms', 'That is impossible, so √2 cannot be a fraction at all'] }),
      r => { const [a, b, v] = r.of([[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9], [2, 32, 8], [2, 50, 10], [6, 24, 12]]); return N(`√${a} × √${b}`, v, { b: `√${a} × √${b}`, w: { [a * b]: 'That is the number under the root. Now take the root.' }, h: ['Two roots multiplied can go under one root.', `√${a} × √${b} = √${a * b}`], s: [`√${a} × √${b} = √${a * b}`, `√${a * b} = ${v}`] }); },
      r => { const k = r.i(3, 9), m = r.of([2, 3, 5]); return N(`√${k * k * m} = k × √${m}. What is k?`, k, { b: `√${k * k * m} = k√${m}`, h: [`${k * k * m} ÷ ${m} = ?`, `${k * k * m} = ${k * k} × ${m}, and √${k * k} is a whole number.`], s: [`${k * k * m} = ${k * k} × ${m}`, `√${k * k * m} = √${k * k} × √${m} = ${k}√${m}`, `k = ${k}`] }); }
    ]]
  });

  /* ===== 6. BINARY ===== */
  const LV = [32, 16, 8, 4, 2, 1], val = on => on.reduce((t, v, i) => t + v * LV[i], 0), bits = v => LV.map(l => v & l ? 1 : 0), bin = v => v.toString(2);
  const lamps = {
    s: { on: [0, 0, 0, 0, 0, 0] },
    draw(s, W, H) {
      const u = W * .96 / 6, x0 = W * .02, r = Math.min(u * .4, H * .17), y = H * .42; let o = T(W / 2, H * .12, val(s.on), cl(H * .19, 48, 120), { d: 1 }) + Ln(0, H * .24, W, H * .24, K.ink, 4);
      LV.forEach((v, i) => { const x = x0 + (i + .5) * u, on = s.on[i]; o += tap(`l:${i}`, `Lamp worth ${v}, ${on ? 'on' : 'off'}`, Ln(x, H * .24, x, y - r, K.ink, 4) + (on ? C(x, y, r * 1.32, K.sun, { w: 0, o: .35 }) : '') + C(x, y, r, on ? K.sun : '#D9D4EA', { w: 4 }) + C(x - r * .35, y - r * .38, r * .16, '#fff', { w: 0, o: on ? .95 : .5 }) + T(x, y + 2, v, r * .74, { d: 1, f: on ? K.ink : '#6E688A' }) + R(x - r * .55, y + r + 14, r * 1.1, H * .2, '#fff', { r: 12, sh: 4 }) + T(x, y + r + 16 + H * .1, on ? 1 : 0, cl(H * .12, 26, 60), { d: 1, f: on ? K.red : K.ink })); });
      return o + T(W / 2, H * .94, 'Tap a lamp', 17, { f: K.grey });
    },
    tap(s, k, i) { s.on[i] = s.on[i] ? 0 : 1; if (s.on[i]) AL.audio.note((5 - i) * 2); else AL.audio.tick(); },
    ui: [{ b: 'All off', go: s => { s.on = [0, 0, 0, 0, 0, 0]; } }, { b: 'Count up by 1', go: s => { s.on = bits((val(s.on) + 1) % 64); AL.audio.note(val(s.on) % 12); } }]
  };
  stop('binary', {
    name: 'Two Marks Are Enough', when: '1703', where: 'Hanover, Germany', sky: 'canal', hook: 'Could you count with only ON and OFF?',
    lead: 'Leibniz showed that 0 and 1 can write every number. About 250 years later, machines *agreed*.', lab: lamps,
    goals: [
      { say: 'Each lamp adds its number when it is on. Light up *5*.', set: { on: [0, 0, 0, 0, 0, 0] }, ok: s => val(s.on) === 5, do: { on: bits(5) } },
      { say: 'Now light up *19*.', ok: s => val(s.on) === 19, do: { on: bits(19) } },
      { say: 'What is the biggest number six lamps can show? Light it.', ok: s => val(s.on) === 63, do: { on: bits(63) } }
    ],
    pred: { set: { on: bits(31) }, q: 'Five lamps are on, showing 31. Add just 1. What will the lamps do?', o: ['Five go off and one comes on', 'One more comes on, the rest stay', 'They all go off'], a: 0, to: { on: bits(32) }, say: '31 + 1 = 32. All five bundles spill over into one new lamp, like 99 + 1 = 100.' },
    rule: { big: '19 = 10011_{two}', say: 'In *binary* each seat is worth *double* the seat on its right: 1, 2, 4, 8, 16… Every whole number has exactly one pattern of ons and offs.', pic: { on: bits(19) }, term: ['binary', 'writing numbers with only the digits 0 and 1'], story: 'Leibniz was thrilled to learn that the ancient Chinese I Ching used patterns of whole and broken lines that match 0 and 1.', now: 'This page, your photos and your music are all stored as long rows of 0s and 1s.' },
    bank: [[
      r => { const v = r.i(4, 15); return N(`What number is ${bin(v)} in binary?`, v, { l: { on: [0, 0, 0, 0, 0, 0] }, w: { [+bin(v)]: 'Read it with seats 8, 4, 2, 1 instead of tens.' }, h: ['Seats from the right: 1, 2, 4, 8.', 'Add the seats that hold a 1.'], s: [`Seats with a 1: ${LV.filter(l => v & l).join(' + ')}`, `= ${v}`] }); },
      r => { const v = r.i(9, 30); return L(`Light up ${v}.`, { on: [0, 0, 0, 0, 0, 0] }, s => val(s.on) === v, { on: bits(v) }, { h: ['Start with the biggest lamp that fits.', `${LV.find(l => l <= v)} fits. How much is left?`], s: [`${v} = ${LV.filter(l => v & l).join(' + ')}`, `Pattern: ${bin(v)}`] }); },
      r => { const k = r.i(4, 8); return N(`Lamps are worth ${AL.range(4, i => 2 ** (k - 4 + i)).join(', ')}. What is the next lamp worth?`, 2 ** k, { b: `${AL.range(4, i => 2 ** (k - 4 + i)).join(', ')}, ?`, h: ['Compare each lamp with the one before.', 'Each lamp doubles.'], s: [`${2 ** (k - 1)} × 2 = ${2 ** k}`] }); }
    ], [
      r => { const v = r.i(33, 62); return N(`What number is ${bin(v)} in binary?`, v, { b: `${bin(v)}_{two}`, h: ['Seats: 32, 16, 8, 4, 2, 1.', `The first 1 is worth 32.`], s: [`${LV.filter(l => v & l).join(' + ')}`, `= ${v}`] }); },
      r => { const v = r.i(17, 31); return N(`Write ${v} in binary.`, +bin(v), { raw: 1, b: `${v} = ?_{two}`, h: ['Use seats 16, 8, 4, 2, 1.', `16 fits, leaving ${v - 16}.`], s: [`${v} = ${LV.filter(l => v & l).join(' + ')}`, `Put 1 in those seats and 0 in the others: ${bin(v)}`] }); },
      r => { const k = r.i(3, 8); return N(`How many different patterns can ${k} lamps make? Count “all off” too.`, 2 ** k, { b: `${k} lamps`, w: { [2 * k]: 'Each new lamp doubles the count. It does not just add 2.', [2 ** k - 1]: 'You left out “all off”.' }, h: ['One lamp has 2 patterns. Two lamps have 4.', 'Every extra lamp doubles the patterns.'], s: [`2 multiplied ${k} times`, `2^{${k}} = ${2 ** k}`] }); },
      r => { const k = r.i(4, 9); return N(`What is the biggest number you can show with ${k} lamps?`, 2 ** k - 1, { b: `${'1'.repeat(k)}_{two}`, w: { [2 ** k]: 'That is the value of the next lamp. You have not got that one.' }, h: ['Turn them all on. What would the next lamp be worth?', `The next lamp is worth ${2 ** k}. You are one short of it.`], s: [`All on: ${AL.range(k, i => 2 ** (k - 1 - i)).join(' + ')}`, `= ${2 ** k} − 1 = ${2 ** k - 1}`] }); }
    ], [
      r => { const a = r.i(5, 15), b = r.i(5, 15); return N(`${bin(a)} + ${bin(b)}. Give the answer in binary.`, +bin(a + b), { raw: 1, b: `${bin(a)} + ${bin(b)}`, w: { [a + b]: 'Right number! Now write it with 0s and 1s.' }, h: ['Change both to our numbers, add, then change back.', `${a} + ${b} = ${a + b}`], s: [`${bin(a)} is ${a}, ${bin(b)} is ${b}`, `${a} + ${b} = ${a + b}`, `${a + b} = ${LV.filter(l => (a + b) & l).join(' + ')} = ${bin(a + b)}`] }); },
      r => { const v = r.of([100, 200, 365, 500, 1000, 700]), k = bin(v).length; return N(`How many lamps do you need to show ${v}?`, k, { b: `${v}`, h: [`With k lamps, the biggest number is 2^{k} − 1.`, `2^{${k - 1}} − 1 = ${2 ** (k - 1) - 1}. Enough?`], s: [`${k - 1} lamps reach ${2 ** (k - 1) - 1}: too small`, `${k} lamps reach ${2 ** k - 1}: enough`, `So ${k}`] }); },
      r => { const k = r.i(5, 10); return N(`I pick a number from 1 to ${n(2 ** k)}. You ask yes-or-no questions. How many do you need to be sure?`, k, { b: `1 … ${n(2 ** k)}`, h: ['Ask: “Is it in the top half?” Each answer halves what is left.', `How many times can you halve ${n(2 ** k)} before you reach 1?`], s: [`${AL.range(k + 1, i => n(2 ** (k - i))).join(' → ')}`, `That is ${k} halvings, so ${k} questions`] }); }
    ]]
  });
})(typeof window !== 'undefined' ? window : globalThis);
