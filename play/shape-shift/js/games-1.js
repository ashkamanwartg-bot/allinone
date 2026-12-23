/* Shape Shift missions 1 to 4: Turn, Flip, Fold, Stack.
   Each game has:
     say     the one short line the student sees        hint   one short nudge
     gen     makes a question from a seeded random      fig    draws it (also used on the teacher page)
     why     one short line after a right answer        solve  the full working, for the teacher
     mount   the hands-on part ("do" games)             reveal shows the answer happening (option games)  */
(function (g) {
  'use strict';
  const SS = g.SS, C = SS.C, G = SS.games, R = SS.range, f = SS.f, svg = SS.svg, txt = SS.txt;
  const rot = (a, x = 0, y = 0) => `rotate(${f(a)} ${x} ${y})`, at = (x, y, inner, extra = '') => `<g transform="translate(${f(x)} ${f(y)}) ${extra}">${inner}</g>`;
  const label = (x, y, s, size = 20, fill = C.ink) => txt(x, y, s, size, `fill="${fill}" class="lab"`);
  const starPath = (r, x = 0, y = 0) => 'M' + R(10).map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return f(x + q * Math.cos(a)) + ' ' + f(y + q * Math.sin(a)); }).join('L') + 'Z';
  const star = (r, fill, x = 0, y = 0, w = 3) => `<path d="${starPath(r, x, y)}" fill="${fill}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/>`;
  Object.assign(SS, { star, rot, at, label });

  /* =============== 1. TURN =============== */
  /* a square picture, 100 wide, centred on 0,0. No two turns of it look the same. */
  const tile = t => {
    const base = `<rect x="-48" y="-48" width="96" height="96" rx="7" fill="${t.bg}" stroke="${C.ink}" stroke-width="4"/>`;
    if (t.rocket) return base + `<path d="M-15 22 L-30 38 L-14 33Z M15 22 L30 38 L14 33Z" fill="${C.ruby}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-9 32 L0 45 L9 32Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M0 -42 C20 -26 20 10 13 33 L-13 33 C-20 10 -20 -26 0 -42Z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -42 C10 -34 15 -24 16.5 -14 L-16.5 -14 C-15 -24 -10 -34 0 -42Z" fill="${C.ruby}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><circle cy="4" r="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="3.5"/>`;
    return base + `<path transform="rotate(${t.c * 90})" d="M-46 -46 h50 a50 50 0 0 1 -50 50 z" fill="${t.h[0]}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><path transform="rotate(${t.e * 90})" d="M-20 -46 L20 -46 L0 -12Z" fill="${t.h[1]}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><circle transform="rotate(${t.d * 90})" cx="26" cy="-26" r="13" fill="${t.h[2]}" stroke="${C.ink}" stroke-width="3.5"/>`;
  };
  const makeTile = (r, rocket) => { if (rocket) return { rocket: true, bg: r.pick([C.gold, '#BFE3FF', '#CDF5E6']) }; const c = r.int(0, 3), far = [(c + 1) % 4, (c + 2) % 4], h = r.shuffle([C.ruby, C.leaf, C.sky]); return { bg: r.pick(['#fff', '#FFE9A8']), c, e: r.pick(far), d: (c + r.pick([1, 2])) % 4, h }; };
  const WORD = { 1: '¼ turn right', 2: 'half turn', 3: '¼ turn left' };
  /* a curved arrow for buttons: quarters 1..3, or -1 for left */
  const arrow = (q, size = 64) => { const left = q < 0, k = Math.abs(q), a0 = -90, a1 = a0 + 90 * k * (left ? -1 : 1), P = a => [Math.cos(a * Math.PI / 180) * 30, Math.sin(a * Math.PI / 180) * 30], s = P(a0), e = P(a1), tip = a1 + (left ? -1 : 1) * 18; return `<svg viewBox="-46 -46 92 92" width="${size}" height="${size}" aria-hidden="true"><path d="M${s.map(f)} A30 30 0 ${k > 2 ? 1 : 0} ${left ? 0 : 1} ${e.map(f)}" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><g transform="translate(${P(tip).map(f)}) rotate(${a1 + (left ? -90 : 90)})"><path d="M15 0 L-7 -15 L-7 15Z" fill="currentColor"/></g></svg>`; };
  SS.arrow = arrow; SS.tile = tile;

  G.turn1 = {
    say: 'One move. Make it match.', hint: 'Watch one corner. Where does it go?',
    gen: (r, i) => ({ t: makeTile(r, i < 2), from: i ? r.int(0, 3) : 0, turn: r.int(1, 3) }),
    fig: (q, o = {}) => { const a = q.from * 90 + (o.ans ? q.turn * 90 : o.a || 0), v = o.tall; const x = v ? 100 : 322; return svg(v ? 200 : 422, v ? 452 : 232, at(100, 134, `<g transform="${rot(a)} scale(1.9)">${tile(q.t)}</g>`) + label(100, 20, 'YOU', 24) + at(x, v ? 356 : 134, `<g transform="${rot((q.from + q.turn) * 90)} scale(1.9)">${tile(q.t)}</g>`) + label(x, v ? 244 : 20, 'GOAL', 24, '#B3122F'), 'Your tile and the goal tile'); },
    ans: q => WORD[q.turn], why: q => `Yes! A ${WORD[q.turn]}.`,
    solve: q => `Pick one feature on the tile and follow it. After a ${WORD[q.turn]} every feature lands where the goal shows it. ${q.turn === 2 ? 'A half turn sends each corner to the opposite corner.' : 'A quarter turn moves each corner to the next corner.'}`,
    mount(ctx, q) {
      let on = false; const draw = a => ctx.paint(G.turn1.fig(q, { a, tall: ctx.tall })); draw(0);
      ctx.ctl.innerHTML = `<div class="moves">${[[3, -1, '¼ left'], [2, 2, 'half'], [1, 1, '¼ right']].map(([k, a, w]) => `<button class="move" data-k="${k}">${arrow(a)}<span>${w}</span></button>`).join('')}</div>`;
      ctx.on('[data-k]', async el => {
        if (on) return; on = true; const k = +el.dataset.k, to = k === 3 ? -90 : k * 90; R(k === 3 ? 1 : k).forEach(j => ctx.note(j * 2 + 2, .7, j * .16)); await ctx.tw(560, t => draw(to * t), 'back');
        if (k === q.turn) return ctx.win(WORD[k]); ctx.miss('Not a match. Watch one corner.', WORD[k]); await ctx.wait(650); await ctx.tw(380, t => draw(to * (1 - t))); on = false;
      });
      return { steps: [`[data-k="${q.turn}"]`] };
    }
  };

  const STAMP = [C.ruby, C.gold, C.leaf], turned = (s, k) => R(4).map(i => s[(i - k + 8) % 4]);
  const card = (s, a, next) => `<g transform="${rot(a)}"><rect x="-90" y="-90" width="180" height="180" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="5"/>${s.map((v, i) => v == null ? '' : `<g transform="${rot(i * 90)}">${star(24, STAMP[v], 0, -58, 4)}</g>`).join('')}</g>${next == null ? '' : `<path d="M-15 -124 h30 l-15 20z" fill="${C.ink}"/>${star(17, STAMP[next], 0, -138, 3.5)}`}`;
  G.turn2 = {
    say: 'Stamp and turn. Build the goal.', hint: 'The first stamp travels the furthest.',
    gen: (r, i) => { const k = [1, 2, 2, 3, 3, 3, 3][i] || 3; return SS.until(() => { let s = [null, null, null, null], path = ''; for (let j = 0; j < k; j++) { s[0] = j; path += 'S'; const n = j < k - 1 ? r.int(1, 3) : r.int(k === 1 ? 1 : 0, 3); s = turned(s, n); path += 'T'.repeat(n); if (j < k - 1 && s[0] != null) return null; } return { k, goal: s, path }; }); },
    fig: (q, o = {}) => { const v = o.tall, s = o.ans ? q.goal : o.s || [null, null, null, null], n = s.filter(x => x != null).length; const x = v ? 96 : 312; return svg(v ? 192 : 408, v ? 496 : 262, at(96, 164, card(s, o.a || 0, o.ans || n >= q.k ? null : n)) + at(x, v ? 400 : 164, card(q.goal, 0)) + label(x, v ? 290 : 54, 'GOAL', 24, '#B3122F'), 'Your card and the goal card'); },
    ans: q => q.path.replace(/S/g, 'Stamp ').replace(/T/g, 'Turn ').trim(), why: () => 'Built it! First stamp, longest trip.',
    solve: q => `Stamps always land at the top, in the order red, gold, green. Work backwards from the goal: each colour must turn far enough to reach its place. Moves: ${q.path.split('').map(x => x === 'S' ? 'stamp' : 'turn').join(', ')}.`,
    mount(ctx, q) {
      let s = [null, null, null, null], on = false, past = []; const draw = a => ctx.paint(G.turn2.fig(q, { s, a })); draw(0);
      ctx.ctl.innerHTML = `<div class="moves two"><button class="move" data-k="S"><svg viewBox="-34 -34 68 68" width="64" height="64" aria-hidden="true">${star(28, C.ruby)}</svg><span>stamp</span></button><button class="move" data-k="T">${arrow(1)}<span>turn</span></button><button class="move thin" data-k="U"><span>↶ undo</span></button></div>`;
      const spot = (x, j) => x.indexOf(j), count = () => s.filter(x => x != null).length;
      ctx.on('[data-k]', async el => {
        if (on) return; const k = el.dataset.k, n = count();
        if (k === 'U') { if (past.length) { s = past.pop(); ctx.tick(); draw(0); } return; }
        if (k === 'T') { if (!n) { ctx.tick(); return ctx.nudge('Stamp first.'); } on = true; past.push(s); ctx.note(4 + past.length % 4, .5); await ctx.tw(300, t => draw(90 * t)); s = turned(s, 1); draw(0); on = false; }
        else {
          if (n >= q.k) { ctx.tick(); return ctx.nudge('No more stamps. Turn it.'); } if (s[0] != null) { ctx.tick(); return ctx.nudge('That spot is full. Turn first.'); }
          past.push(s); s = s.slice(); s[0] = n; ctx.note(2 + n * 2, .8); ctx.thud(); draw(0);
          if (n && (spot(s, n) - spot(s, n - 1) + 4) % 4 !== (spot(q.goal, n) - spot(q.goal, n - 1) + 4) % 4) { ctx.miss('Undo. Turn more or less.', 'Stamp in the wrong place'); ctx.wag('[data-k="U"]'); return; }
        }
        if (s.every((x, i) => x === q.goal[i])) ctx.win(q.path);
      });
      return { steps: q.path.split('').map(k => `[data-k="${k}"]`) };
    }
  };

  const gcd = (a, b) => b ? gcd(b, a % b) : a, frac = (a, b) => { const d = gcd(a, b); a /= d; b /= d; return { k: a + '/' + b, html: `<span class="fr"><b>${a}</b><b>${b}</b></span>`, txt: a + '/' + b }; };
  const wheel = (q, a) => { const P = (k, r = 118) => { const t = (k / q.N) * 2 * Math.PI - Math.PI / 2 + a * Math.PI / 180; return [Math.cos(t) * r, Math.sin(t) * r]; }; return `<path d="M-60 178 L0 0 L60 178" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linejoin="round"/><path d="M-60 178 L0 0 L60 178" fill="none" stroke="${C.gold}" stroke-width="6"/><path d="M-90 180 H90" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><circle r="118" fill="none" stroke="${C.ink}" stroke-width="7"/>${R(q.N).map(k => { const p = P(k); return `<path d="M0 0L${p.map(f)}" stroke="${C.ink}" stroke-width="3.5"/>`; }).join('')}<circle r="13" fill="${C.ruby}" stroke="${C.ink}" stroke-width="4"/>${R(q.N).map(k => { const [x, y] = P(k), s = k === q.at; return at(x, y, `<path d="M-19 -15 H19 L15 17 H-15Z" fill="${s ? C.ruby : '#fff'}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>${s ? star(11, C.gold, 0, 0, 2) : `<path d="M-12 -8 H12 L11 3 H-11Z" fill="#BFE3FF"/>`}`); }).join('')}<path d="M-13 -168 h26 l-13 20z" fill="${C.ruby}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`; };
  G.turn3 = {
    pick: true, hint: 'Four quarter turns bring it home.',
    gen(r, i, n) {
      if (i % 2 === 0) return SS.until(() => { const N = [8, 0, 12, 0, 12, 0, 6][i] || r.pick([8, 12]), at_ = r.int(1, N - 1), need = N - at_; if (need === at_ || need < 2) return null; const w = r.shuffle([[1, N], [need + 1, N], [need - 1, N], [1, 2], [1, 4], [3, 4], [1, 3], [2, 3]]).filter(([a, b]) => a > 0 && a < b); const o = SS.options(r, frac(need, N), [frac(at_, N)].concat(w.map(x => frac(...x))), n); return o && { kind: 'wheel', N, at: at_, need, say: 'Turn ↻ until ★ is on top. How far?', hint: 'Count the seats ★ must move.', ...o }; });
      const t = makeTile(r, false), left = i > 2 && r() < .5, times = SS.until(() => { const k = r.int(5, 7 + i * 2); return k % 4 && k; }), end = (left ? -times : times) % 4, face = (k, m) => ({ k: (m ? 'm' : '') + ((k % 4 + 4) % 4), svg: svg(108, 108, `<g transform="${rot(k * 90)}"><g ${m ? 'transform="scale(-1 1)"' : ''}>${tile(t)}</g></g>`, '', -54, -54) });
      return { kind: 'many', t, left, times, end, say: `Turn it ¼ ${left ? '↺' : '↻'}, ${times} times. What now?`, ...SS.options(r, face(end), [face(end + 2), face(end + 1), face(end + 3), face(end, true), face(end + 1, true)], n) };
    },
    fig: (q, o = {}) => q.kind === 'wheel' ? svg(330, 370, wheel(q, o.ans ? 360 * q.need / q.N : o.a || 0), 'Big wheel with one star seat', -165, -176) : svg(330, 300, at(0, 0, `<g transform="${rot(o.ans ? q.end * 90 : o.a || 0)} scale(2)">${tile(q.t)}</g>`) + at(0, -124, `<rect x="-62" y="-19" width="124" height="38" rx="19" fill="${C.ink}"/>` + label(0, 0, `${o.n || 0} / ${q.times}`, 25, '#fff')), 'A tile to turn', -165, -150),
    ans: q => q.kind === 'wheel' ? frac(q.need, q.N).txt + ' of a turn' : `The tile after ${WORD[(q.end % 4 + 4) % 4]}`,
    why: q => q.kind === 'wheel' ? `${q.need} of ${q.N} seats = ${frac(q.need, q.N).txt}.` : `${q.times} quarter turns = ${q.times % 4} left over.`,
    solve: q => q.kind === 'wheel' ? `The wheel has ${q.N} seats. The star is ${q.at} seats past the top, so it has ${q.N} − ${q.at} = ${q.need} seats still to go. That is ${q.need}/${q.N}${gcd(q.need, q.N) > 1 ? ' = ' + frac(q.need, q.N).txt : ''} of a turn.` : `Every 4 quarter turns bring the tile home. ${q.times} ÷ 4 = ${Math.floor(q.times / 4)} remainder ${q.times % 4}, so it looks the same as after ${q.times % 4} quarter turn${q.times % 4 > 1 ? 's' : ''} to the ${q.left ? 'left' : 'right'}.`,
    async reveal(ctx, q) {
      const n = q.kind === 'wheel' ? q.need : q.times, step = q.kind === 'wheel' ? 360 / q.N : q.left ? -90 : 90, ms = Math.min(230, 1900 / n);
      for (let k = 0; k < n; k++) { ctx.note(q.kind === 'wheel' ? k : [0, 2, 4, 7][k % 4], .6); await ctx.tw(ms, t => ctx.paint(this.fig(q, { a: step * (k + t), n: k + 1 }))); }
    }
  };

  /* =============== 2. FLIP =============== */
  const MIR = { v: (q, [x, y]) => [q.w - 1 - x, y], h: (q, [x, y]) => [x, q.h - 1 - y], d: (q, [x, y]) => [y, x] };
  const cellGrid = (w, h, s, fill, attr) => R(h).map(y => R(w).map(x => `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${fill(x, y)}" stroke="${C.ink}" stroke-width="2.5" ${attr ? attr(x, y) : ''}/>`).join('')).join('');
  const line = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.ruby}" stroke-width="7" stroke-linecap="round" stroke-dasharray="16 11"/>`;
  const btn = (k, name) => `data-c="${k}" class="tap" tabindex="0" role="button" aria-label="${name}"`;
  Object.assign(SS, { cellGrid, mline: line, btn });
  G.flip1 = {
    say: 'Paint the mirror twin.', hint: 'Same distance from the red line.',
    gen: (r, i) => { const type = ['v', 'v', 'h', 'd', 'd', 'v', 'd'][i] || 'd', [w, h] = type === 'd' ? [5, 5] : type === 'v' ? [6, 4] : [6, 4], n = Math.min(5, 3 + (i >> 1)), side = r() < .5; const own = R(w * h).map(k => [k % w, Math.floor(k / w)]).filter(([x, y]) => type === 'v' ? (x < w / 2) === side : type === 'h' ? (y < h / 2) === side : side ? x > y : x < y); return { type, w, h, give: r.sample(own, n).map(String) }; },
    twins: q => q.give.map(k => MIR[q.type](q, k.split(',').map(Number)).join()),
    fig(q, o = {}) { const s = 70, W = q.w * s, H = q.h * s, on = new Set(o.ans ? this.twins(q) : o.on || []), bad = new Set(o.bad || []); return svg(W + 60, H + 60, cellGrid(q.w, q.h, s, (x, y) => { const k = x + ',' + y; return q.give.includes(k) ? C.leaf : bad.has(k) ? '#FFC2CC' : on.has(k) ? C.gold : '#fff'; }, (x, y) => btn(x + ',' + y, `Row ${y + 1}, column ${x + 1}`)) + (q.type === 'v' ? line(W / 2, -18, W / 2, H + 18) : q.type === 'h' ? line(-18, H / 2, W + 18, H / 2) : line(-14, -14, W + 14, H + 14)), 'Grid with a mirror line', -30, -30); },
    ans: q => `${q.give.length} twin squares`, why: () => 'Perfect twin! Same distance, other side.',
    solve: q => `Each green square has a twin on the other side of the red mirror line, the same distance away. ${q.type === 'd' ? 'On a slanted line, swap across and down: 3 across and 1 down becomes 1 across and 3 down.' : 'Count squares to the line, then count the same number past it.'}`,
    mount(ctx, q) {
      const want = this.twins(q); let on = [], stop = false; const draw = bad => ctx.paint(this.fig(q, { on, bad })); draw();
      ctx.on('[data-c]', async el => {
        const k = el.dataset.c; if (stop) return; if (q.give.includes(k)) return ctx.tick();
        const [x, y] = k.split(',').map(Number); if (on.includes(k)) { on = on.filter(v => v !== k); ctx.tick(); return draw(); }
        on.push(k); ctx.note((q.h - y) + (q.type === 'v' ? Math.abs(x - 2.5) | 0 : x), .75); draw(); if (on.length < want.length) return;
        const bad = on.filter(v => !want.includes(v)); if (!bad.length) return ctx.win('All twins painted');
        stop = true; ctx.miss(bad.length === 1 ? 'One is off. Count to the line.' : 'Some are off. Count to the line.', `${bad.length} squares off`); draw(bad); await ctx.wait(900); on = on.filter(v => want.includes(v)); draw(); stop = false;
      });
      return { steps: want.map(k => `[data-c="${k}"]`) };
    }
  };

  const SEG = { a: [6, 0, 28, 0], b: [34, 6, 34, 28], c: [34, 40, 34, 62], d: [6, 68, 28, 68], e: [0, 40, 0, 62], f: [0, 6, 0, 28], g: [6, 34, 28, 34] }, DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const digital = s => { let x = 0, out = ''; for (const ch of s) { if (ch === ':') { out += `<circle cx="${x + 4}" cy="22" r="5"/><circle cx="${x + 4}" cy="46" r="5"/>`; x += 22; } else { for (const k of DIG[+ch]) out += `<path d="M${SEG[k][0] + x} ${SEG[k][1]}L${SEG[k][2] + x} ${SEG[k][3]}"/>`; x += 52; } } const w = x - 18; return `<g transform="translate(${-w / 2} -34)" stroke="#5CF2C4" stroke-width="9" stroke-linecap="round" fill="#5CF2C4">${out}</g>`; };
  const analog = t => { const h = (t / 60) * 30, m = (t % 60) * 6; return `<circle r="92" fill="#fff" stroke="${C.ink}" stroke-width="6"/>${R(12).map(k => `<path d="M0 -84V${k % 3 ? -74 : -64}" transform="${rot(k * 30)}" stroke="${C.ink}" stroke-width="${k % 3 ? 4 : 8}"/>`).join('')}<path d="M0 0V-46" transform="${rot(h)}" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M0 0V-72" transform="${rot(m)}" stroke="${C.ruby}" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="${C.ink}"/>`; };
  const clock = t => { t = (t + 720) % 720; return `${Math.floor(t / 60) || 12}:${String(t % 60).padStart(2, '0')}`; }, swap25 = s => s.replace(/[25]/g, c => c === '2' ? '5' : '2'), back = s => s.split('').reverse().join('');
  G.flip2 = {
    pick: true, say: 'This is a mirror. What’s the real time?', hint: 'Left and right are swapped.',
    gen(r, i, n) {
      if (i % 2 === 0) return SS.until(() => { const d = '01258', h = r.pick(['01', '02', '05', '08', '10', '11', '12']), m = r.pick([...'01235'].filter(x => x !== '3')) + r.pick([...d]), t = h + ':' + m, see = swap25(back(t)); if (see === t) return null; const alt = r.pick(['01', '02', '05', '10', '11', '12']) + ':' + m, o = SS.options(r, { k: t, txt: t }, [see, back(t), swap25(t), alt, h + ':' + r.pick(['10', '15', '20', '50', '51'])].map(k => ({ k, txt: k })), n); return o && { kind: 'digital', t, see, ...o }; });
      return SS.until(() => { const t = r.int(1, 11) * 60 + r.int(1, 11) * 5, m = t % 60, see = (720 - t) % 720; if (Math.abs(t - see) < 45 || m === 30) return null; const O = k => ({ k: clock(k), txt: clock(k) }), o = SS.options(r, O(t), [see, t - m + (60 - m) % 60, see - see % 60 + m, t + 60, t - 60].map(O), n); return o && { kind: 'analog', t, see: clock(see), ...o }; });
    },
    fig(q, o = {}) { const k = o.ans ? 1 : o.k == null ? -1 : o.k; return svg(380, 300, `<rect x="-172" y="-132" width="344" height="264" rx="34" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/><rect x="-148" y="-108" width="296" height="216" rx="20" fill="${q.kind === 'digital' ? '#0E3B3C' : '#D7F3FF'}" stroke="${C.ink}" stroke-width="5"/><g transform="scale(${f(k)} 1)">${q.kind === 'digital' ? digital(q.t) : analog(q.t)}</g><path d="M-132 -30L-70 -92M-132 10L-110 -12" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`, 'A clock seen in a mirror', -190, -150); },
    ans: q => q.opts[q.a].txt, why: q => `Flip it back: ${q.opts[q.a].txt}.`,
    solve: q => q.kind === 'digital' ? `A mirror swaps left and right, so read the digits from right to left. Each digit flips too: 2 and 5 change places, while 0, 1 and 8 stay the same. The picture looks like ${q.see}, so the real time is ${q.t}.` : `A mirror swaps left and right, so both hands jump to the other side of the 12–6 line. The picture looks like ${q.see}. The two times always add up to 12 hours, so the real time is ${clock(q.t)}.`,
    async reveal(ctx, q) { ctx.note(3); await ctx.tw(700, t => ctx.paint(this.fig(q, { k: -Math.cos(Math.PI * t) }))); ctx.note(7); }
  };

  const orbit = (k, N, four) => { let [x, y] = k.split(',').map(Number); const s = new Set(), M = N - 1; for (const [a, b] of four ? [[x, y], [y, x]] : [[x, y]]) for (const p of [[a, b], [M - a, b], [a, M - b], [M - a, M - b]]) s.add(p.join()); return s; };
  G.flip3 = {
    pick: true, hint: 'Do one mirror. Then the next.',
    gen(r, i, n) { const four = i > 2, N = 6; return SS.until(() => { const give = r.sample(R(36).map(k => k % 6 + ',' + Math.floor(k / 6)), r.int(2, four ? 3 : 4)), full = new Set(); give.forEach(k => orbit(k, N, four).forEach(v => full.add(v))); const need = full.size - give.length; if (need < 4 || need > 15) return null; const o = SS.numOptions(r, need, [full.size, need - give.length, need + 2, Math.round(need / 2)].filter(v => v < 30), n, 1); return o && { N, four, give, full: [...full], need, say: four ? 'Paint to match all 4 mirrors. How many?' : 'Paint to match both mirrors. How many?', ...o }; }); },
    fig(q, o = {}) { const s = 56, W = 6 * s, on = new Set(o.ans ? q.full : o.on || []), n = [...on].filter(k => !q.give.includes(k)).length; return svg(W + 60, W + 104, cellGrid(6, 6, s, (x, y) => { const k = x + ',' + y; return q.give.includes(k) ? C.leaf : on.has(k) ? C.gold : '#fff'; }, (x, y) => btn(x + ',' + y, `Row ${y + 1}, column ${x + 1}`)) + line(W / 2, -16, W / 2, W + 16) + line(-16, W / 2, W + 16, W / 2) + (q.four ? line(-10, -10, W + 10, W + 10) + line(W + 10, -10, -10, W + 10) : '') + label(W / 2, W + 48, `Painted: ${n}`, 28), 'Grid with mirror lines', -30, -30); },
    ans: q => q.need + ' squares', why: q => `${q.need} new squares.`,
    solve: q => `Reflect every green square in each mirror line until nothing new appears. The finished picture has ${q.full.length} squares. ${q.give.length} were there already, so ${q.full.length} − ${q.give.length} = ${q.need} must be added.`,
    live(ctx, q) { let on = []; ctx.on('.stage [data-c]', el => { const k = el.dataset.c; if (q.give.includes(k)) return ctx.tick(); on = on.includes(k) ? on.filter(v => v !== k) : on.concat(k); ctx.note(on.length % 10, .6); ctx.paint(this.fig(q, { on })); }); },
    async reveal(ctx, q) { const add = q.full.filter(k => !q.give.includes(k)); for (let i = 1; i <= add.length; i++) { ctx.note(i, .6); ctx.paint(this.fig(q, { on: add.slice(0, i) })); await ctx.wait(110); } }
  };

  /* =============== 3. FOLD =============== */
  /* folds: 'L' the right half folds over onto the left. 'T' the bottom half folds up onto the top. */
  const S0 = 58, PAPER = '#FFE08A', BACK = '#FFB84D';
  const opened = (q, k) => { let s = [k.split(',').map(Number)]; if (q.folds.includes('T')) s = s.concat(s.map(([x, y]) => [x, 3 - y])); if (q.folds.includes('L')) s = s.concat(s.map(([x, y]) => [3 - x, y])); return s.map(String); };
  const hole = (x, y, r = 15) => `<circle cx="${f((x + .5) * S0)}" cy="${f((y + .5) * S0)}" r="${r}" fill="${C.mist}" stroke="${C.ink}" stroke-width="4"/>`;
  /* the sheet with fold a done by t (0 open, 1 closed), earlier folds closed */
  const folding = (q, st) => {
    const W = 4 * S0, H = W / 2, order = q.folds, box = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    const w = order.slice(0, st.a).includes('L') ? H : W, h = order.slice(0, st.a).includes('T') ? H : W, k = Math.cos(Math.PI * st.t), now = order[st.a];
    let out = `<rect width="${W}" height="${W}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="9 9" opacity=".45"/>`; const layer = st.a && !now ? 1 : 0;
    const holes = (st.holes || []), on = (x0, x1, y0, y1) => holes.filter(c => { const [x, y] = c.split(',').map(Number); return x >= x0 && x < x1 && y >= y0 && y < y1; }).map(c => hole(...c.split(',').map(Number))).join('');
    if (!now) return out + box(0, 0, w, h, layer ? BACK : PAPER) + on(0, w / S0, 0, h / S0);
    if (now === 'L') return out + box(0, 0, H, h, PAPER) + on(0, 2, 0, h / S0) + `<g transform="translate(${H} 0) scale(${f(k) || .01} 1) translate(${-H} 0)">${box(H, 0, H, h, k < 0 ? BACK : PAPER)}${on(2, 4, 0, h / S0)}</g>`;
    return out + box(0, 0, w, H, PAPER) + on(0, w / S0, 0, 2) + `<g transform="translate(0 ${H}) scale(1 ${f(k) || .01}) translate(0 ${-H})">${box(0, H, w, H, k < 0 ? BACK : PAPER)}${on(0, w / S0, 2, 4)}</g>`;
  };
  G.fold1 = {
    say: 'Punch! Tap every hole in the open sheet.', hint: 'Open it like a book. Holes copy across.',
    gen: (r, i) => { const folds = [['L'], ['T'], ['L'], ['L', 'T'], ['L', 'T'], ['L', 'T'], ['L', 'T']][i] || ['L', 'T'], w = folds.includes('L') ? 2 : 4, h = folds.includes('T') ? 2 : 4; const q = { folds, punch: r.sample(R(w * h).map(k => k % w + ',' + Math.floor(k / w)), [1, 1, 2, 1, 1, 2, 2][i] || 2) }; q.all = q.punch.flatMap(k => opened(q, k)); return q; },
    fig(q, o = {}) { const W = 4 * S0, v = o.tall, x2 = v ? 0 : W + 50, y2 = v ? W + 74 : 0, on = new Set(o.ans ? q.all : o.on || []), bad = new Set(o.bad || []), st = o.st || { a: q.folds.length, t: 0, holes: q.punch }; return svg(v ? W + 24 : 2 * W + 74, v ? 2 * W + 122 : W + 56, folding(q, st) + label(W / 2, -24, 'FOLDED', 24) + at(x2, y2, `<rect width="${W}" height="${W}" fill="${PAPER}" stroke="${C.ink}" stroke-width="5"/>` + R(16).map(k => { const x = k % 4, y = k >> 2, c = x + ',' + y; return `<rect x="${x * S0}" y="${y * S0}" width="${S0}" height="${S0}" fill="${bad.has(c) ? '#FFC2CC' : 'transparent'}" stroke="${C.ink}" stroke-opacity=".22" stroke-width="2" ${btn(c, `Row ${y + 1}, column ${x + 1}`)}/>${on.has(c) || bad.has(c) ? `<g pointer-events="none">${hole(x, y)}</g>` : ''}`; }).join('') + (q.folds.includes('L') ? `<path d="M${W / 2} 0V${W}" stroke="${C.ruby}" stroke-width="5" stroke-dasharray="13 9" pointer-events="none"/>` : '') + (q.folds.includes('T') ? `<path d="M0 ${W / 2}H${W}" stroke="${C.ruby}" stroke-width="5" stroke-dasharray="13 9" pointer-events="none"/>` : '') + label(W / 2, -24, `OPEN: tap ${q.all.length}`, 24)), 'A folded sheet with holes and an open sheet to tap', -12, -42); },
    ans: q => q.all.length + ' holes', why: q => `${q.folds.length === 1 ? 'One fold: holes ×2.' : 'Two folds: holes ×4.'}`,
    solve: q => `Undo the folds one at a time. Each time the sheet opens, every hole copies across the fold line like a mirror. ${q.punch.length} hole${q.punch.length > 1 ? 's' : ''} and ${q.folds.length} fold${q.folds.length > 1 ? 's' : ''} make ${q.all.length} holes.`,
    mount(ctx, q) {
      const self = this; let on = [], stop = false, st = null; const draw = bad => ctx.paint(self.fig(q, { on, bad, tall: ctx.tall, st })); st = { a: 0, t: 0 }; draw();
      const ready = (async () => { await ctx.wait(260); for (let a = 0; a < q.folds.length; a++) { ctx.swish(); await ctx.tw(520, t => { st = { a, t }; draw(); }); } st = { a: q.folds.length, t: 0 }; draw(); await ctx.wait(160); ctx.thud(); ctx.note(5); st = null; draw(); })();
      ctx.on('[data-c]', async el => {
        const k = el.dataset.c; if (stop) return; if (on.includes(k)) { on = on.filter(v => v !== k); ctx.tick(); return draw(); }
        const y = +k.split(',')[1]; on.push(k); ctx.note(8 - y * 2 + q.punch.length, .75); draw(); if (on.length < q.all.length) return; stop = true;
        const bad = on.filter(v => !q.all.includes(v));
        if (!bad.length) { for (let a = q.folds.length - 1; a >= 0; a--) { ctx.swish(); await ctx.tw(460, t => { st = { a, t: 1 - t, holes: q.all }; draw(); }); } return ctx.win(q.all.length + ' holes'); }
        ctx.miss('Some missed. Mirror over the red line.', `${bad.length} holes off`); draw(bad); await ctx.wait(950); on = on.filter(v => q.all.includes(v)); draw(); stop = false;
      });
      return { ready, steps: q.all.map(k => `[data-c="${k}"]`) };
    }
  };

  /* paper snowflake: a 3 by 3 quarter with cuts (triangle masks), opened to 6 by 6 */
  const openUp = (m, fx, fy) => R(36).map(k => { const x = k % 6, y = Math.floor(k / 6), a = x < 3 ? x : fx ? 5 - x : x - 3, b = y < 3 ? y : fy ? 5 - y : y - 3; let v = m[b * 3 + a]; if (x > 2 && fx) v = SS.maskX(v); if (y > 2 && fy) v = SS.maskY(v); return v; });
  const flake = (cuts, n, s, bg = C.mist) => { const W = n * s, all = (fill, w) => cuts.map((m, k) => SS.mask(m, (k % n) * s, Math.floor(k / n) * s, s, fill, `stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"`)).join(''); const id = SS.uid('c'); return `<clipPath id="${id}"><rect width="${W}" height="${W}"/></clipPath><rect width="${W}" height="${W}" fill="${C.leaf}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><g clip-path="url(#${id})">${all(C.ink, 7)}${all(bg, 1)}</g>`; };
  G.fold2 = {
    pick: true, say: 'Open it up. Which snowflake?', hint: 'Each side is a mirror copy.',
    gen(r, i, n) {
      return SS.until(() => {
        const m = Array(9).fill(0), k = 2 + (i > 2) + (i > 4), tri = i > 1; r.sample(R(9), k).forEach((c, j) => m[c] = tri && j < 2 ? r.pick([3, 6, 12, 9]) : 15); if (m[0] && m[1] && m[3] || m.filter(Boolean).length < 2) return null;
        const O = c => ({ k: c.join(), svg: svg(6 * 26 + 8, 6 * 26 + 8, flake(c, 6, 26, '#fff'), '', -4, -4) }), right = openUp(m, 1, 1), spin = m.map((_, j) => SS.maskY(SS.maskX(m[8 - j]))), one = m.slice(), z = one.findIndex(v => !v), y = one.findIndex(Boolean); one[z] = one[y]; one[y] = 0;
        const o = SS.options(r, O(right), r.shuffle([openUp(m, 0, 0), openUp(spin, 1, 1), openUp(m, 1, 0), openUp(m, 0, 1), openUp(one, 1, 1)]).map(O), n); return o && { cut: m, full: right, ...o };
      });
    },
    fig(q, o = {}) { const s = 48, W = 6 * s, st = o.ans ? 2 : o.st || 0, t = o.t || 0; const quarter = flake(q.cut, 3, s, '#fff'), sx = st >= 1 ? -1 : t ? -Math.cos(Math.PI * (1 - t)) : null, H = 3 * s; let out = `<rect width="${W}" height="${W}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="10 9" opacity=".45"/>`;
      const half = sx == null ? quarter : quarter + `<g transform="translate(${W} 0) scale(-1 1)"><g transform="translate(${H} 0) scale(${f(-sx) || .01} 1) translate(${-H} 0)">${quarter}</g></g>`; const k = st === 1 ? -Math.cos(Math.PI * t) : 0;
      out += half; if (st === 2 || st === 1 && t) out += `<g transform="translate(0 ${W}) scale(1 -1)"><g transform="translate(0 ${H}) scale(1 ${f(st === 2 ? 1 : k) || .01}) translate(0 ${-H})">${half}</g></g>`;
      if (st === 0 && !t) out += `<path d="M${H} -8V${H + 8}M-8 ${H}H${H + 8}" stroke="${C.ruby}" stroke-width="7" stroke-dasharray="14 9" stroke-linecap="round"/>` + label(H + 62, H / 2, 'fold', 24, '#B3122F') + label(H / 2, H + 26, 'fold', 24, '#B3122F'); return svg(W + 28, W + 28, out, 'A folded sheet with cuts', -14, -14); },
    ans: q => 'Option ' + 'ABCDE'[q.a], why: () => 'Mirror right, then mirror down.',
    solve: () => 'The red dashed edges are the folds. Open the sheet to the right: the cuts appear again as a mirror image, not a copy that slides across. Then open it downwards and mirror the whole top half. Check one slanted cut or one corner cut against each option.',
    async reveal(ctx, q) { ctx.swish(); await ctx.tw(560, t => ctx.paint(this.fig(q, { st: 0, t: Math.max(.02, t) }))); ctx.note(4); ctx.swish(); await ctx.tw(560, t => ctx.paint(this.fig(q, { st: 1, t: Math.max(.02, t) }))); ctx.note(8); ctx.paint(this.fig(q, { ans: true })); }
  };

  G.fold3 = {
    pick: true, hint: 'A flap flips over, like a page.',
    gen(r, i, n) {
      const two = i > 1; return SS.until(() => {
        const nums = r.shuffle(R(9).map(k => k + 1)), all = R(9), L = r.sample(all, two ? r.int(5, 6) : 3), Rt = two ? r.sample(all, r.int(5, 6)) : null, side = two ? 'both' : r.pick(['left', 'right']), over = k => Math.floor(k / 3) * 3 + 2 - k % 3, sum = l => l.reduce((a, k) => a + nums[k], 0);
        const a = L.map(over), b = two ? Rt.map(over) : a, see = a.filter(k => b.includes(k)); if (two && (see.length < 2 || see.length > 3)) return null; const flat = two ? L.filter(k => Rt.includes(k)) : L;
        const o = SS.numOptions(r, sum(see), [sum(flat), two ? sum(see) + nums[r.pick(a.filter(k => !see.includes(k)))] : sum(see) + 2, sum(see) - nums[see[0]]], n, 1); return o && sum(flat) !== sum(see) && { nums, side, L: side === 'right' ? null : L, R: side === 'left' ? null : two ? Rt : L, see, say: two ? 'Close both flaps. Add what you see.' : 'Close the flap. Add what you see.', ...o };
      });
    },
    fig(q, o = {}) { const s = 62, W = 3 * s, t = o.ans ? 1 : o.t || 0, tr = o.ans && !o.t ? 1 : o.u || 0, flap = (w, x0, k, hue) => { const k2 = Math.cos(Math.PI * k); const holes = w.map(c => `M${x0 + c % 3 * s + 9} ${Math.floor(c / 3) * s + 9}h${s - 18}v${s - 18}h${18 - s}z`).join(''); const hinge = x0 < 0 ? 0 : W; return `<g transform="translate(${hinge} 0) scale(${f(k2) || .01} 1) translate(${-hinge} 0)"><path fill-rule="evenodd" d="M${x0} 0h${W}v${W}h${-W}z${holes}" fill="${k2 < 0 ? SS.shade(hue, -.12) : hue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/></g>`; }; const x = q.L ? -W : 0, w = W + (q.L ? W : 0) + (q.R ? W : 0);
      return svg(w + 20, W + 20, R(9).map(k => `<rect x="${k % 3 * s}" y="${Math.floor(k / 3) * s}" width="${s}" height="${s}" fill="${o.ans && q.see.includes(k) ? C.gold : '#fff'}" stroke="${C.ink}" stroke-width="3"/>` + label((k % 3 + .5) * s, (Math.floor(k / 3) + .5) * s, q.nums[k], 38)).join('') + (q.L ? flap(q.L, -W, t, C.leaf) : '') + (q.R ? flap(q.R, W, q.L ? tr : t, C.ruby) : ''), 'Numbers with folding flaps', x - 10, -10); },
    ans: q => q.see.map(k => q.nums[k]).join(' + ') + ' = ' + q.opts[q.a].txt, why: q => q.see.map(k => q.nums[k]).join(' + ') + ' = ' + q.opts[q.a].txt,
    solve(q) { return `A flap turns over when it closes, so its left column lands on the right. Mirror the windows first, then place them on the numbers. ${q.side === 'both' ? 'A number shows only if both flaps have a window there. ' : ''}You see ${this.ans(q)}.`; },
    async reveal(ctx, q) { ctx.swish(); await ctx.tw(620, t => ctx.paint(this.fig(q, { t }))); if (q.side === 'both') { ctx.swish(); await ctx.tw(620, u => ctx.paint(this.fig(q, { t: 1, u }))); } ctx.paint(this.fig(q, { ans: true })); for (let j = 0; j < q.see.length; j++) { ctx.note(q.nums[q.see[j]]); await ctx.wait(200); } }
  };

  /* =============== 4. STACK =============== */
  const cubesOf = (H, col) => { const o = []; H.forEach((row, y) => row.forEach((h, x) => { for (let z = 0; z < h; z++) o.push([x, y, z, col ? col(x, y, z) : C.leaf]); })); return o; };
  const dims = H => [H[0].length, H.length, Math.max(...H.flat())], LAYER = [C.leaf, C.gold, C.ruby, C.sky];
  const makeStack = (r, w, d, max, min) => SS.until(() => { const H = R(d).map(() => R(w).map(() => r.int(0, max))), flat = H.flat(), used = flat.filter(Boolean).length; if (Math.max(...flat) !== max || used < min || H.some(row => !row.some(Boolean)) || R(w).some(x => !H.some(row => row[x]))) return null; const seen = new Set([R(w * d).find(k => flat[k])]), q = [...seen]; while (q.length) { const k = q.pop(), x = k % w, y = Math.floor(k / w); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const j = (y + b) * w + x + a; if (x + a >= 0 && x + a < w && y + b >= 0 && y + b < d && flat[j] && !seen.has(j)) { seen.add(j); q.push(j); } }); } return seen.size === used ? H : null; });
  const YAW = -34, PIT = 30, frame = (q, extra = 1) => { const [w, d, h] = dims(q.H), rr = Math.hypot(w, d, h) / 2 * extra; return rr; };
  const scene = (q, o, inner, r2, name) => svg(r2 * 2.1 * 44, r2 * 2 * 44, inner, name, -r2 * 1.05 * 44, -r2 * 44);
  const spinner = (ctx, draw) => ctx.drag((dx, dy, v) => { v.yaw = v.yaw0 - dx * .5; v.pitch = Math.max(6, Math.min(88, v.pitch0 + dy * .4)); draw(v); }, { yaw: YAW, pitch: PIT });
  G.stack1 = {
    pick: true, say: 'Drag to spin. How many cubes?', hint: 'Count layer by layer.',
    gen(r, i, n) { const [w, d, m, k] = [[2, 2, 2, 3], [3, 2, 2, 4], [3, 2, 3, 5], [3, 3, 2, 6], [3, 3, 3, 6], [3, 3, 3, 7], [3, 3, 4, 7]][i] || [3, 3, 3, 7], H = makeStack(r, w, d, m, k), sum = H.flat().reduce((a, b) => a + b, 0), tops = H.flat().filter(Boolean).length; return { H, sum, layers: R(m).map(z => H.flat().filter(h => h > z).length), ...SS.numOptions(r, sum, [sum - 1, sum + 1, sum - 2, tops, sum + 2], n, 2) }; },
    fig(q, o = {}) { const v = o.v || { yaw: YAW, pitch: PIT }, z = o.ans ? 1 : o.z || 0, [w, d, h] = dims(q.H), rr = frame(q) * 1.03 + z * (.4 + .3 * h), c = [w / 2, d / 2, h / 2]; let t = SS.cubes(cubesOf(q.H, z ? (x, y, k) => LAYER[k] : null), { ...v, s: 44, c, gap: [0, 0, z * .8] }); if (z === 1) { const p = SS.cam(v.yaw, v.pitch); q.layers.forEach((n, k) => { const y = p([0, 0, (k + .5 - c[2]) * 1.8 + .4])[1] * 44; t += at((Math.hypot(w, d) / 2 + .7) * 44, y, `<circle r="23" fill="${LAYER[k]}" stroke="${C.ink}" stroke-width="4"/>` + label(0, 0, n, 25, k === 2 ? '#fff' : C.ink)); }); } return scene(q, o, t, rr, 'A stack of cubes'); },
    ans: q => q.sum + ' cubes', why: q => q.layers.join(' + ') + ' = ' + q.sum,
    solve: q => `Count one layer at a time, from the floor up: ${q.layers.join(' + ')} = ${q.sum}. Every cube that sits high has cubes under it, so hidden cubes are counted too.`,
    live(ctx, q) { spinner(ctx, v => ctx.paint(this.fig(q, { v }))); },
    async reveal(ctx, q) { const v0 = ctx.v || { yaw: YAW, pitch: PIT }; await ctx.tw(700, t => ctx.paint(this.fig(q, { z: Math.max(.01, t * .999), v: { yaw: v0.yaw + (YAW - v0.yaw) * t, pitch: v0.pitch + (24 - v0.pitch) * t } }))); q.layers.forEach((n, k) => ctx.note(k * 2 + 1, .7, k * .18)); ctx.paint(this.fig(q, { z: 1, v: { yaw: YAW, pitch: 24 } })); }
  };

  const seen = (H, view) => { const [w, d, h] = dims(H); if (view === 'top') return R(d).map(y => R(w).map(x => +(H[d - 1 - y][x] > 0))); const top = view === 'front' ? R(w).map(x => Math.max(...H.map(row => row[x]))) : H.map(row => Math.max(...row)); return R(h).map(z => top.map(t => +(t >= h - z))); };
  const VIEW = { top: [0, 90], front: [0, 0], right: [-90, 0] }, look = m => m.map(r => r.join('')).join('/');
  const flat = m => { const W = m[0].length, H = m.length, s = 30, k = Math.max(W, H, 3) * s; return svg(k + 12, k + 12, m.map((row, y) => row.map((v, x) => v ? `<rect x="${x * s + (k - W * s) / 2}" y="${y * s + (k - H * s)}" width="${s}" height="${s}" fill="${C.leaf}" stroke="${C.ink}" stroke-width="3"/>` : '').join('')).join(''), '', -6, -6); };
  G.stack2 = {
    pick: true, say: 'Look from the arrow. What do you see?', hint: 'Keep only the tallest in each line.',
    gen(r, i, n) {
      const view = ['front', 'top', 'right', 'front', 'right', 'top', 'right'][i] || r.pick(['front', 'right', 'top']), [w, d, m, k] = i < 2 ? [3, 2, 2 + (i > 0), 4] : [3, 3, 3, 5]; return SS.until(() => {
        const H = makeStack(r, w, d, m, k), right = seen(H, view), flip = right.map(x => x.slice().reverse()); if (view === 'top' && right.flat().every(Boolean)) return null; const O = x => ({ k: look(x), svg: flat(x) });
        const edits = SS.range(8).map(() => { const e = right.map(x => x.slice()); if (view === 'top') { const y = r.int(0, e.length - 1), x = r.int(0, e[0].length - 1); e[y][x] ^= 1; } else { const x = r.int(0, e[0].length - 1), h = e.reduce((a, row) => a + row[x], 0), nh = h === e.length || h > 1 && r() < .5 ? h - 1 : h + 1; e.forEach((row, z) => row[x] = +(nh >= e.length - z)); } return e; }).filter(e => e.every(x => x.some(Boolean)) && e[0].some((_, x) => e.some(row => row[x])));
        const others = ['front', 'top', 'right'].filter(v => v !== view && view !== 'top').map(v => seen(H, v)); const o = SS.options(r, O(right), [flip, others[0], edits[0], edits[1], right.slice().reverse()].concat(edits).filter(Boolean).filter(x => view === 'top' || x[x.length - 1].every(Boolean)).map(O), n); return o && { H, view, right, ...o };
      });
    },
    fig(q, o = {}) { const v = o.ans ? { yaw: VIEW[q.view][0], pitch: VIEW[q.view][1] } : o.v || { yaw: YAW, pitch: PIT }, [w, d, h] = dims(q.H), rr = frame(q) * 1.03 + .55, c = [w / 2, d / 2, h / 2], p = SS.cam(v.yaw, v.pitch); const [a, b, side] = q.view === 'front' ? [[0, -d / 2 - 1.55, -h / 2 + .05], [0, -d / 2 - .3, -h / 2 + .05], [1, 0, 0]] : q.view === 'right' ? [[w / 2 + 1.55, 0, -h / 2 + .05], [w / 2 + .3, 0, -h / 2 + .05], [0, 1, 0]] : [[0, 0, h / 2 + 1.45], [0, 0, h / 2 + .35], [Math.cos(v.yaw * Math.PI / 180), -Math.sin(v.yaw * Math.PI / 180), 0]]; const mix = (t, s) => a.map((k, i) => k + (b[i] - k) * t + side[i] * s), arrow3 = SS.poly([mix(0, -.2), mix(.5, -.2), mix(.5, -.5), mix(1, 0), mix(.5, .5), mix(.5, .2), mix(0, .2)].map(k => p(k).map(j => j * 44)), `fill="${C.ruby}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"`);
      const body = SS.cubes(cubesOf(q.H), { ...v, s: 44, c }); return scene(q, o, body + (o.ans || o.noArrow ? '' : arrow3), rr, `A stack of cubes with an arrow pointing at it from the ${q.view}`); },
    ans: q => 'Option ' + 'ABCDE'[q.a], why: q => q.view === 'top' ? 'From above, height disappears.' : 'Only the tallest in each line shows.',
    solve: q => q.view === 'top' ? 'From above you cannot tell how tall a tower is. Draw one square for every tower standing on the floor.' : `Look along each row of towers from the ${q.view === 'front' ? 'front' : 'right side'}. A shorter tower never shows past a taller one, so only the tallest in each line shows. From left to right the heights are ${q.right[0].map((_, x) => q.right.reduce((s, row) => s + row[x], 0)).join(', ')}.`,
    async help(ctx, q) { const [y, p] = VIEW[q.view]; await ctx.tw(700, t => ctx.paint(this.fig(q, { noArrow: t > .4, v: { yaw: YAW + (y - YAW) * .72 * t, pitch: PIT + (p - PIT) * .72 * t } }))); await ctx.wait(700); await ctx.tw(500, t => ctx.paint(this.fig(q, { noArrow: t < .6, v: { yaw: YAW + (y - YAW) * .72 * (1 - t), pitch: PIT + (p - PIT) * .72 * (1 - t) } }))); },
    async reveal(ctx, q) { const [y, p] = VIEW[q.view]; ctx.swish(); await ctx.tw(1000, t => ctx.paint(this.fig(q, { noArrow: true, v: { yaw: YAW + (y - YAW) * t, pitch: PIT + (p - PIT) * t } })), 'io'); ctx.note(5); }
  };

  const boxLines = (w, d, h, v, s) => { const p = SS.cam(v.yaw, v.pitch), P = (x, y, z) => p([x - w / 2, y - d / 2, z - h / 2]).slice(0, 2).map(k => f(k * s)); const e = []; for (const a of [0, 1]) for (const b of [0, 1]) e.push([[0, a * d, b * h], [w, a * d, b * h]], [[a * w, 0, b * h], [a * w, d, b * h]], [[a * w, b * d, 0], [a * w, b * d, h]]); return e.map(([a, b]) => `M${P(...a)}L${P(...b)}`).join(''); };
  const painted = (q, x, y, z) => (x === 0) + (x === q.w - 1) + (y === 0) + (y === q.d - 1) + (z === 0) + (z === q.h - 1);
  G.stack3 = {
    pick: true, hint: 'Count one layer at a time.',
    gen(r, i, n) {
      if (i % 2 === 0) return SS.until(() => { const [w, d, m, k] = [[3, 2, 2, 4], 0, [3, 3, 2, 6], 0, [3, 3, 3, 6], 0, [4, 3, 3, 8]][i] || [3, 3, 3, 6], H = makeStack(r, w, d, m, k), sum = H.flat().reduce((a, b) => a + b, 0), box = w * d * m, need = box - sum; if (need < 3) return null; return { kind: 'box', H, need, box, sum, say: 'Fill the box. How many more cubes?', ...SS.numOptions(r, need, [sum, need - 1, need + 1, need + 2, need - 2], n, 1) }; });
      return SS.until(() => { const [a, b, c] = [0, [3, 3, 3], 0, [4, 3, 3], 0, [4, 4, 3]][i] || [4, 3, 3], k = r.int(i === 1 ? 1 : 0, 3), q = { kind: 'paint', w: a, d: b, h: c, k }; const T = [0, 0, 0, 0]; R(a).forEach(x => R(b).forEach(y => R(c).forEach(z => T[painted(q, x, y, z)]++))); q.need = T[k]; q.box = a * b * c; const o = SS.numOptions(r, T[k], T.filter((_, j) => j !== k).concat([T[k] + 4, T[k] + 2]), n, 0); return o && { ...q, T, say: `Paint the outside. How many cubes get ${k} painted face${k === 1 ? '' : 's'}?`, hint: ['Look deep inside.', 'Look at the middle of each side.', 'Look along the edges.', 'Look at the corners.'][k], ...o }; });
    },
    fig(q, o = {}) {
      const v = o.v || { yaw: YAW, pitch: PIT }; if (q.kind === 'paint') { const t = o.ans ? 1 : o.t || 0, c = [q.w / 2, q.d / 2, q.h / 2], list = []; R(q.w).forEach(x => R(q.d).forEach(y => R(q.h).forEach(z => { const hit = painted(q, x, y, z) === q.k, out = [z === q.h - 1, z === 0, y === 0, y === q.d - 1, x === q.w - 1, x === 0]; list.push([x, y, z, fi => out[fi] ? (t && hit ? C.gold : C.ruby) : '#FFFFFF', t && !hit ? 1 - t * .84 : 1]); }))); const rr = Math.hypot(q.w, q.d, q.h) / 2 * (1.03 + .5 * t); return scene(q, o, SS.cubes(list, { ...v, s: 44, c, gap: [t * .55, t * .55, t * .55], line: 2.5 }), rr, 'A painted block of cubes'); }
      const [w, d, h] = dims(q.H), c = [w / 2, d / 2, h / 2], rr = frame(q) * 1.03 + .1, L = boxLines(w, d, h, v, 44), list = cubesOf(q.H), holes = []; R(h).forEach(z => R(d).forEach(y => R(w).forEach(x => { if (z >= q.H[y][x]) holes.push([x, y, z, C.gold]); }))); const n = o.ans ? holes.length : o.n || 0; return scene(q, o, `<path d="${L}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 8" opacity=".6"/>` + SS.cubes(list.concat(holes.slice(0, n)), { ...v, s: 44, c }) + `<path d="${L}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 8" opacity=".35"/>` + (o.n ? at(-rr * 44 + 34, -rr * .9 * 44 + 34, `<circle r="28" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>` + label(0, 0, o.n, 30)) : ''), rr, 'Cubes inside a box outline');
    },
    ans: q => q.need + ' cubes', why: q => q.kind === 'box' ? `${q.box} − ${q.sum} = ${q.need}` : [`${q.need} hidden in the middle.`, `${q.need} in the middle of the sides.`, `${q.need} along the edges.`, 'Always the 8 corners.'][q.k],
    solve: q => q.kind === 'box' ? `A full box holds ${dims(q.H).join(' × ')} = ${q.box} cubes. There are ${q.sum} cubes now, so ${q.box} − ${q.sum} = ${q.need} are missing.` : `In a ${q.w} × ${q.d} × ${q.h} block: corner cubes have 3 painted faces (${q.T[3]}), edge cubes have 2 (${q.T[2]}), cubes in the middle of a side have 1 (${q.T[1]}), and cubes deep inside have 0 (${q.T[0]}). Check: ${q.T[3]} + ${q.T[2]} + ${q.T[1]} + ${q.T[0]} = ${q.box}. The answer is ${q.need}.`,
    live(ctx, q) { spinner(ctx, v => ctx.paint(this.fig(q, { v }))); },
    async reveal(ctx, q) { const v = ctx.v || undefined; if (q.kind === 'paint') { ctx.swish(); await ctx.tw(900, t => ctx.paint(this.fig(q, { t, v }))); ctx.note(6); return; } for (let k = 1; k <= q.need; k++) { ctx.note(k - 1, .6); ctx.paint(this.fig(q, { n: k, v })); await ctx.wait(Math.min(150, 1500 / q.need)); } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
