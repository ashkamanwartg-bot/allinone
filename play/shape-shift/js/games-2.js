/* Shape Shift missions 5 to 8: Net, Fit, Beam, Layers. Same layout as games-1.js. */
(function (g) {
  'use strict';
  const SS = g.SS, C = SS.C, G = SS.games, R = SS.range, f = SS.f, svg = SS.svg, P = SS.shape, { star, rot, at, label, btn } = SS;
  const HUE = [C.ruby, C.gold, C.leaf, C.sky], HUE2 = HUE.concat(['#FF8A3D', '#B9E769', '#FFB3C1', '#9AD9FF']);
  const mix = (a, b, t) => a + (b - a) * t;

  /* =============== 5. NET =============== */
  const NETS = P.of(6).filter(SS.net.ok), FAKES = P.of(6).filter(c => !SS.net.ok(c)), square4 = c => { const s = new Set(c.map(String)); return c.some(([x, y]) => s.has(x + 1 + ',' + y) && s.has(x + ',' + (y + 1)) && s.has(x + 1 + ',' + (y + 1))); };
  const longest = c => Math.max(...P.size(c)), easyFake = FAKES.filter(c => square4(c) || longest(c) > 5), hardFake = FAKES.filter(c => !square4(c) && longest(c) < 6);
  const wide = (r, c) => { let k = r.pick(P.all(c)); if (P.size(k)[1] > P.size(k)[0]) k = P.turn(k); return k; };
  const hub = c => R(c.length).sort((a, b) => { const n = i => P.near(c[i]).filter(p => c.some(q => q[0] === p[0] && q[1] === p[1])).length; return n(b) - n(a); })[0];
  /* a net folded by t, seen by a camera that swings from above to the side */
  const folded = (cells, t, face, o = {}) => {
    const F = SS.net.fold(cells, t, hub(cells)), [w, h] = P.size(cells), mid = q => q.o.map((k, i) => k + (q.u[i] + q.v[i]) / 2), m = F.map(mid), avg = [0, 1, 2].map(i => m.reduce((a, q) => a + q[i], 0) / m.length), c = [mix(w / 2, avg[0], t), mix(-h / 2, avg[1], t), mix(0, avg[2], t)];
    return SS.sheets(F.map((q, i) => ({ ...q, o: q.o.map((k, j) => k - c[j]), ...face(i) })), (o.yaw || 0) * t + (o.spin || 0), mix(90, o.pitch || 32, t), mix(1, o.grow || 1.55, t) * (o.s || 70), o.line || 4);
  };
  const STAR = `<path d="M.5 .14L.6 .39L.87 .4L.66 .57L.73 .83L.5 .68L.27 .83L.34 .57L.13 .4L.4 .39Z" fill="${C.ruby}" stroke="${C.ink}" stroke-width=".03" stroke-linejoin="round"/>`, RING = `<circle cx=".5" cy=".5" r=".24" fill="none" stroke="${C.ink}" stroke-width=".13"/>`;
  G.net1 = {
    say: 'Tap the face opposite the star.', hint: 'In a straight row, skip one square.',
    gen: (r, i) => { const row = NETS.filter(c => longest(c) >= 4), c = wide(r, i < 2 ? row.find(k => P.free(k) === P.free([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]])) : i < 4 ? r.pick(row) : r.pick(NETS)); const s = r.int(0, 5); return { c, s, a: SS.net.opposite(c, s) }; },
    fig(q, o = {}) { const t = o.t || 0, pick = o.ans ? q.a : o.pick; return svg(380, 262, folded(q.c, t, i => ({ fill: i === q.s ? C.gold : i === pick ? (i === q.a ? '#8DF0D2' : '#FFC2CC') : '#fff', back: '#DCEFF9', art: i === q.s ? STAR : i === pick && i === q.a ? RING : '', attr: btn(i, i === q.s ? 'Star face' : 'Face ' + (i + 1)) }), { yaw: -36, spin: o.spin || 0, pitch: 28 }), 'A cube net with a star', -190, -131); },
    ans: () => 'The ringed face', why: () => 'Opposite faces never touch.',
    solve: q => `Fold the net in your head. Faces that share an edge on the net can never be opposite. In a straight row of three or more, the opposite face is two squares along: skip one. If there is no straight row, fold the star’s neighbours up first. The face left without a shared edge or corner is the opposite one (ringed).`,
    mount(ctx, q) {
      let on = false; const draw = o => ctx.paint(this.fig(q, o)); draw();
      ctx.on('[data-c]', async el => {
        const i = +el.dataset.c; if (on || i === q.s) return; on = true; const pick = i; ctx.swish(); R(5).forEach(k => ctx.note(k + 1, .5, k * .15)); await ctx.tw(950, t => draw({ t, pick }), 'io');
        if (i === q.a) { await ctx.tw(1100, t => draw({ t: 1, pick, spin: 180 * t }), 'io'); return ctx.win('Opposite face'); }
        ctx.miss('Those two touch. Skip one square.', 'A face next to the star'); await ctx.wait(700); await ctx.tw(600, t => draw({ t: 1 - t, pick })); on = false; draw();
      });
      return { steps: [`[data-c="${q.a}"]`] };
    }
  };

  G.net2 = {
    pick: true, place: 'stage', say: 'Which one can’t fold into a cube?', hint: 'Look for four squares in a block.',
    gen(r, i, n) { const card = c => ({ k: P.free(c), c, svg: this.card(c, 0) }); const pool = i < 3 ? easyFake : i < 5 ? r.pick([easyFake, hardFake]) : hardFake; const bad = r.pick(pool); return { bad, hint: square4(bad) ? 'Look for four squares in a block.' : 'Look for two faces that land together.', ...SS.options(r, card(wide(r, bad)), r.shuffle(NETS).slice(0, n + 1).map(c => card(wide(r, c))), n) }; },
    card(c, t, crash) { return svg(350, 236, folded(c, t, i => ({ fill: crash && crash.has(i) ? '#FF8FA3' : C.gold, back: SS.shade(C.gold, -.2) }), { yaw: -34, pitch: 30, s: 64, grow: 1.6 }), '', -175, -118); },
    crash(c) { const e = SS.net.ends(c); return new Set(R(6).filter(i => e.indexOf(e[i]) !== e.lastIndexOf(e[i]))); },
    fig: () => '', ans: q => 'Net ' + 'ABCDE'[q.a], why: () => 'Two faces crash. One side stays open.',
    solve: q => square4(q.bad) ? 'Four squares in a 2 × 2 block can never be part of a cube net: at any corner of a cube only three faces meet.' : longest(q.bad) > 4 ? 'More than four squares in a straight line wrap right round the cube, so two of them land on the same side and another side stays open.' : 'Fold it in your head: two squares land on the same side of the cube, so one side stays open. The other nets all fold into a closed cube.',
    async tapped(ctx, q, i, el) { const c = q.opts[i].c, bad = this.crash(c), box = el.querySelector('.pic'); ctx.swish(); await ctx.tw(900, t => { box.innerHTML = this.card(c, i === q.a ? t * .97 : t, i === q.a && t > .7 ? bad : null); }, 'io'); if (i === q.a) ctx.thud(); else { await ctx.wait(500); await ctx.tw(400, t => { box.innerHTML = this.card(c, 1 - t); }); } },
    miss: 'That one folds. Find the crash.'
  };

  const PIP = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.25, .75], [.75, .75], [.5, .5]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] };
  const pips = n => PIP[n].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${n === 1 ? .14 : .095}" fill="${n === 1 ? C.ruby : C.ink}"/>`).join('');
  const STEP = { E: [1, 0], W: [-1, 0], N: [0, 1], S: [0, -1] }, TURN = { E: [[0, 1, 0], 90], W: [[0, 1, 0], -90], N: [[1, 0, 0], -90], S: [[1, 0, 0], 90] };
  /* die = [top, bottom, front, back, right, left] */
  const roll = (d, k) => { const [t, b, fr, ba, ri, le] = d; return { E: [le, ri, fr, ba, t, b], W: [ri, le, fr, ba, b, t], N: [fr, ba, b, t, ri, le], S: [ba, fr, t, b, ri, le] }[k]; };
  SS.rollDie = roll;
  G.net3 = {
    pick: true, say: 'Roll it along the path. What’s on top?', hint: 'Say the new top after each roll.',
    gen(r, i, n) { const len = [2, 2, 3, 3, 4, 4, 5][i] || r.int(3, 5); return SS.until(() => { let d = [1, 6, 2, 5, 3, 4]; R(12).forEach(() => { d = roll(d, r.pick(['E', 'N', 'W', 'S'])); }); const start = d, path = [], cells = [[0, 0]]; for (let j = 0; j < len; j++) { const [x, y] = cells[j], ok = Object.keys(STEP).filter(k => !cells.some(c => c[0] === x + STEP[k][0] && c[1] === y + STEP[k][1])); if (!ok.length) return null; const k = r.pick(ok); path.push(k); cells.push([x + STEP[k][0], y + STEP[k][1]]); d = roll(d, k); } const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]); if (Math.max(...xs) - Math.min(...xs) > 3 || Math.max(...ys) - Math.min(...ys) > 2 || len > 2 && new Set(path).size < 2 || cells[0][0] - Math.min(...xs) > 1 && cells[0][1] === Math.max(...ys)) return null; const top = d[0], others = r.shuffle(R(6).map(k => k + 1).filter(k => k !== top)), o = SS.options(r, { k: top, txt: '' + top }, [7 - top, start[0]].concat(others).filter(k => k !== top).map(k => ({ k, txt: '' + k })), n); o.opts.sort((a, b) => a.k - b.k); o.a = o.opts.findIndex(x => x.k === top); return { start, path, cells, top, ...o }; }); },
    fig(q, o = {}) {
      const yaw = -32, pitch = 38, s = 72, j = o.ans ? q.path.length : o.j || 0, t = o.t || 0, cam = SS.cam(yaw, pitch); let d = q.start; q.path.slice(0, j).forEach(k => { d = roll(d, k); }); const [cx, cy] = q.cells[j], xs = q.cells.map(c => c[0]), ys = q.cells.map(c => c[1]), c0 = [(Math.min(...xs) + Math.max(...xs) + 1) / 2, (Math.min(...ys) + Math.max(...ys) + 1) / 2];
      const L = v => [v[0] - c0[0], v[1] - c0[1], v[2]], floor = q.cells.map((c, k) => ({ o: L([c[0], c[1], 0]), u: [1, 0, 0], v: [0, 1, 0], fill: k === q.path.length ? C.gold : k ? '#fff' : '#CFEAF9' }));
      const A = q.cells.map(c => cam(L([c[0] + .5, c[1] + .5, 0])).slice(0, 2).map(k => k * s)), last = A[A.length - 1], prev = A[A.length - 2], an = Math.atan2(last[1] - prev[1], last[0] - prev[0]) * 180 / Math.PI;
      const way = `<path d="M${A.map(p => p.map(f).join(' ')).join('L')}" fill="none" stroke="${C.ruby}" stroke-width="7" stroke-dasharray="13 10" stroke-linejoin="round"/><path transform="translate(${last.map(f)}) rotate(${f(an)})" d="M16 0L-9 -12V12Z" fill="${C.ruby}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
      const k = q.path[j], [axis, deg] = t && k ? TURN[k] : [[0, 0, 1], 0], pin = [cx + (k === 'E' ? 1 : 0), cy + (k === 'N' ? 1 : 0), 0], sp = v => SS.spin(v, axis, deg * t);
      const die = SS.FACES.map((F, i) => { const o0 = F.q[0], u = F.q[1].map((v, z) => v - o0[z]), v = F.q[3].map((w, z) => w - o0[z]), w0 = [o0[0] + cx, o0[1] + cy, o0[2]], w = t ? sp(w0.map((a, z) => a - pin[z])).map((a, z) => a + pin[z]) : w0; return { o: L(w), u: sp(u), v: sp(v), fill: '#fff', art: pips(d[i]), solid: true }; });
      const pts = q.cells.flatMap(c => [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1.45], [1, 1, 1.45], [1, 0, 1.45], [0, 1, 1.45]].map(e => cam(L([c[0] + e[0], c[1] + e[1], e[2]])).map(k => k * s))), x0 = Math.min(...pts.map(p => p[0])) - 14, x1 = Math.max(...pts.map(p => p[0])) + 14, y0 = Math.min(...pts.map(p => p[1])) - 58, y1 = Math.max(...pts.map(p => p[1])) + 14, W = Math.max(x1 - x0, 330), mx = (x0 + x1) / 2;
      return svg(W, y1 - y0, SS.sheets(floor, yaw, pitch, s, 3.5) + way + SS.sheets(die, yaw, pitch, s, 4) + at(mx, y0 + 27, `<rect x="-152" y="-20" width="304" height="40" rx="20" fill="${C.ink}"/>` + label(0, 0, 'Opposite faces add to 7', 24, '#fff')), 'A die and a path', mx - W / 2, y0);
    },
    ans: q => '' + q.top, why: q => `${q.top} on top. Opposites make 7.`,
    solve(q) { let d = q.start; const NAME = { E: 'right', W: 'left', N: 'back', S: 'front' }, s = q.path.map(k => { d = roll(d, k); return `to the ${NAME[k]}: top is ${d[0]}`; }); return `At the start the top is ${q.start[0]}, the front is ${q.start[2]} and the right side is ${q.start[4]}. The hidden faces are 7 minus those. When the die rolls one way, the face on the other side comes up. ${s.join('; ')}. So the answer is ${q.top}.`; },
    async reveal(ctx, q) { for (let j = 0; j < q.path.length; j++) { await ctx.tw(360, t => ctx.paint(this.fig(q, { j, t: t * .999 }))); ctx.thud(); ctx.note(j * 2 + 1, .6); ctx.paint(this.fig(q, { j: j + 1 })); await ctx.wait(110); } }
  };

  /* =============== 6. FIT =============== */
  const partition = (r, w, h, sizes) => SS.until(() => { const free = new Set(R(w * h).map(k => k % w + ',' + Math.floor(k / w))), out = []; for (const n of sizes) { const nb = k => P.near(k.split(',').map(Number)).map(String).filter(v => free.has(v)), start = [...free].sort((a, b) => nb(a).length - nb(b).length)[0]; if (!start) return null; const c = [start]; free.delete(start); while (c.length < n) { const e = [...new Set(c.flatMap(nb))]; if (!e.length) return null; const k = r.pick(e); c.push(k); free.delete(k); } const cells = c.map(k => k.split(',').map(Number)), [a, b] = P.size(P.norm(cells)); if (a > 3 || b > 3) return null; out.push(cells); } return free.size ? null : out; });
  G.fit1 = {
    say: 'Drag to fill. Tap a piece to turn it.', hint: 'Start with a corner.',
    gen(r, i) { const [w, h, sizes, spin] = [[3, 2, [3, 3], 0], [3, 3, [3, 3, 3], 1], [4, 3, [4, 4, 4], 1], [4, 3, [3, 4, 5], 1], [4, 4, [4, 4, 4, 4], 1], [5, 3, [5, 5, 5], 1], [4, 4, [3, 4, 4, 5], 1]][i] || [4, 4, [4, 4, 4, 4], 1]; return SS.until(() => { const p = partition(r, w, h, r.shuffle(sizes)), pieces = p.map(c => { const x = Math.min(...c.map(a => a[0])), y = Math.min(...c.map(a => a[1])), n = P.norm(c), t = spin ? r.int(0, 3) : 0; return { goal: n, x, y, t, cells: P.spins(n)[t] }; }); return i > 1 && pieces.filter(q => q.goal.length === 3 && Math.min(...P.size(q.goal)) === 1).length > 1 ? null : { w, h, pieces: r.shuffle(pieces) }; }); },
    /* where things sit, in squares */
    plan(q, tall) { const n = q.pieces.length, cols = Math.min(2, n), rows = Math.ceil(n / cols), b = 3.35; if (tall) { const W = Math.max(q.w, cols * b) + .6; return { W, H: q.h + rows * b + 1.1, bx: (W - q.w) / 2, by: .4, home: k => [(W - cols * b) / 2 + (k % cols) * b, q.h + 1 + Math.floor(k / cols) * b], b }; } const H = Math.max(q.h, rows * b) + .5; return { W: q.w + cols * b + 1.5, H, bx: .5, by: (H - q.h) / 2, home: k => [q.w + 1.3 + (k % cols) * b, (H - rows * b) / 2 + Math.floor(k / cols) * b], b }; },
    fig(q, o = {}) {
      const s = 60, L = this.plan(q, o.tall), st = o.st || q.pieces.map((p, k) => { const [w, h] = P.size(p.cells), [x, y] = L.home(k); return o.ans ? { cells: p.goal, x: L.bx + p.x, y: L.by + p.y, on: true } : { cells: p.cells, x: x + (L.b - w) / 2, y: y + (L.b - h) / 2 }; });
      const board = `<rect x="${f(L.bx * s - 9)}" y="${f(L.by * s - 9)}" width="${q.w * s + 18}" height="${q.h * s + 18}" rx="10" fill="${C.ink}"/>` + R(q.w * q.h).map(k => `<rect x="${f((L.bx + k % q.w) * s)}" y="${f((L.by + Math.floor(k / q.w)) * s)}" width="${s}" height="${s}" fill="#F3FAF7" stroke="#9FBFB5" stroke-width="2"/>`).join('');
      const list = st.map((p, k) => ({ p, k })).sort((a, b) => (a.p.drag ? 2 : a.p.on ? 0 : 1) - (b.p.drag ? 2 : b.p.on ? 0 : 1));
      return svg(L.W * s, L.H * s, board + list.map(({ p, k }) => { const up = p.on ? 0 : p.drag ? 10 : 6, x = p.x * s, y = p.y * s; const [w, h] = P.size(p.cells), a = p.a || 0; return `<g data-p="${k}" class="piece" tabindex="0" role="button" aria-label="Piece ${k + 1}. Arrow keys move, Enter turns, Space drops" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)} ${w * s / 2} ${h * s / 2})">${up ? P.draw(p.cells, s, C.ink, { x: up, y: up, line: 3 }) : ''}${P.draw(p.cells, s, HUE[k % 4], { line: 3.5 })}${p.cells.map(c => `<path d="M${c[0] * s + 10} ${c[1] * s + 13}h${s * .34}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join('')}</g>`; }).join(''), 'A board and puzzle pieces');
    },
    ans: q => q.pieces.length + ' pieces placed', why: () => 'Full! No gaps, no overlaps.',
    solve: q => `The board has ${q.w * q.h} squares, and so do the ${q.pieces.length} pieces together. Start in a corner: only a few pieces fit there. The picture shows one way; other ways are fine too.`,
    mount(ctx, q) {
      const self = this, s = 60, L = this.plan(q, ctx.tall); let move = null; const home = (k, cells) => { const [w, h] = P.size(cells), [x, y] = L.home(k); return [x + (L.b - w) / 2, y + (L.b - h) / 2]; };
      const st = q.pieces.map((p, k) => { const [x, y] = home(k, p.cells); return { cells: p.cells, x, y }; }), draw = () => ctx.paint(self.fig(q, { st, tall: ctx.tall })); draw();
      const cellsAt = (p, x, y) => p.cells.map(c => (c[0] + x) + ',' + (c[1] + y)), used = k => new Set(st.flatMap((p, j) => j !== k && p.on ? cellsAt(p, p.gx, p.gy) : []));
      const drop = k => { const p = st[k], gx = Math.round(p.x - L.bx), gy = Math.round(p.y - L.by), u = used(k), cs = cellsAt(p, gx, gy), over = p.cells.some(c => { const x = p.x + c[0] + .5 - L.bx, y = p.y + c[1] + .5 - L.by; return x > 0 && y > 0 && x < q.w && y < q.h; }), ok = cs.every(c => { const [x, y] = c.split(',').map(Number); return x >= 0 && y >= 0 && x < q.w && y < q.h && !u.has(c); }); p.drag = false; if (ok) { Object.assign(p, { on: true, gx, gy, x: L.bx + gx, y: L.by + gy }); ctx.thud(); ctx.note(st.filter(a => a.on).length * 2, .8); } else { p.on = false; [p.x, p.y] = home(k, p.cells); if (over) { ctx.tick(); ctx.nudge('No fit there. Turn it or move it.'); } } draw(); if (st.every(a => a.on)) ctx.win('Board filled'); };
      const turn = async k => { const p = st[k]; if (p.busy) return; if (p.on) { p.on = false; [p.x, p.y] = home(k, p.cells); ctx.tick(); return draw(); } p.busy = true; ctx.note(6 + k, .5); await ctx.tw(170, t => { p.a = 90 * t; draw(); }); p.a = 0; p.cells = P.turn(p.cells); [p.x, p.y] = home(k, p.cells); p.busy = false; draw(); };
      ctx.listen('pointerdown', e => { const el = e.target.closest('[data-p]'); if (!el || ctx.over) return; const k = +el.dataset.p; if (st[k].busy) return; const m = ctx.point(e); move = { k, x: st[k].x, y: st[k].y, m, far: 0, id: e.pointerId }; e.preventDefault(); });
      ctx.listen('pointermove', e => { if (!move || e.pointerId !== move.id) return; const m = ctx.point(e), dx = (m[0] - move.m[0]) / s, dy = (m[1] - move.m[1]) / s, p = st[move.k]; move.far = Math.max(move.far, Math.hypot(dx, dy)); if (move.far < .14) return; p.on = false; p.drag = true; p.x = move.x + dx; p.y = move.y + dy; draw(); }, window);
      ctx.listen('pointerup', e => { if (!move || e.pointerId !== move.id) return; const { k, far } = move; move = null; far < .14 ? turn(k) : drop(k); }, window);
      ctx.listen('pointercancel', () => { if (!move) return; const { k } = move; move = null; drop(k); }, window);
      ctx.listen('keydown', e => { const el = e.target.closest && e.target.closest('[data-p]'); if (!el) return; const k = +el.dataset.p, p = st[k], d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); if (p.on) p.on = false; p.drag = true; p.x = Math.round(p.x - L.bx) + L.bx + d[0]; p.y = Math.round(p.y - L.by) + L.by + d[1]; draw(); } else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); turn(k); } else if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); drop(k); } });
      const place = k => async () => { if (k === 0) st.forEach((p, j) => { p.on = false; [p.x, p.y] = home(j, p.cells); }); const p = st[k], t = q.pieces[k]; for (let z = 0; z < 4 && P.key(p.cells) !== P.key(t.goal); z++) { await turn(k); await ctx.wait(80); } const [x, y] = [p.x, p.y]; p.drag = true; await ctx.tw(480, e => { p.x = mix(x, L.bx + t.x, e); p.y = mix(y, L.by + t.y, e); draw(); }, 'io'); drop(k); };
      return { steps: q.pieces.map((_, k) => place(k)), hand: k => `[data-p="${k}"]` };
    }
  };

  const tint = (cells, inv) => cells.map(([x, y]) => [x, y, (x + y + inv) % 2]), tintKey = t => { let best = null, c = t; for (let k = 0; k < 4; k++) { const x = Math.min(...c.map(p => p[0])), y = Math.min(...c.map(p => p[1])), s = c.map(p => [p[0] - x, p[1] - y, p[2]].join()).sort().join(' '); if (best == null || s < best) best = s; c = c.map(([a, b, h]) => [-b, a, h]); } return best; };
  const spinT = (c, n) => { let o = c; for (let i = 0; i < n; i++) o = o.map(([a, b, h]) => [-b, a, h]); const x = Math.min(...o.map(p => p[0])), y = Math.min(...o.map(p => p[1])); return o.map(p => [p[0] - x, p[1] - y, p[2]]); };
  const board = (h) => h ? C.leaf : '#fff', drawT = (t, s) => P.draw(t, s, p => board(p[2]), { line: 3 });
  G.fit2 = {
    pick: true, say: 'Which piece fixes the board?', hint: 'Check the shape. Then the colours.',
    gen(r, i, n) {
      const size = i < 3 ? 4 : 5, w = 6, h = 5; return SS.until(() => {
        const base = r.pick(P.of(size).filter(c => Math.max(...P.size(c)) < 4 && !(size === 4 && P.size(c).join() === '2,2'))), c = r.pick(P.all(base)), [a, b] = P.size(c), ox = r.int(0, w - a), oy = r.int(0, h - b), hole = c.map(p => [p[0] + ox, p[1] + oy]), right = tint(hole, 0).map(p => [p[0] - ox, p[1] - oy, p[2]]), inv = right.map(p => [p[0], p[1], 1 - p[2]]), flip = right.map(p => [-p[0], p[1], p[2]]), other = r.sample(P.of(size).filter(k => P.free(k) !== P.free(c) && Math.max(...P.size(k)) < 4), 4).map(k => tint(k, r.int(0, 1)));
        const O = t => { const k = i ? r.int(0, 3) : 0, m = spinT(t, k), [x, y] = [Math.max(...m.map(p => p[0])) + 1, Math.max(...m.map(p => p[1])) + 1]; return { k: tintKey(t), spin: k, svg: svg(3 * 36 + 10, 3 * 36 + 10, at((3 - x) * 18, (3 - y) * 18, drawT(m, 36)), '', -5, -5) }; }, o = SS.options(r, O(right), [inv, flip, flip.map(p => [p[0], p[1], 1 - p[2]])].concat(other).map(O), n);
        return o && { w, h, hole, ox, oy, right, spin: o.opts[o.a].spin, ...o };
      });
    },
    fig(q, o = {}) { const s = 66, has = new Set(q.hole.map(String)), t = o.ans ? 1 : o.t; const [a, b] = [Math.max(...q.right.map(p => p[0])) + 1, Math.max(...q.right.map(p => p[1])) + 1]; return svg(q.w * s + 24, q.h * s + 24, R(q.w * q.h).map(k => { const x = k % q.w, y = Math.floor(k / q.w), gap = has.has(x + ',' + y); return `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${gap ? '#0E2A2B' : board((x + y) % 2)}" stroke="${C.ink}" stroke-width="3.5"/>`; }).join('') + (t == null ? '' : `<g transform="translate(${f(mix(q.w * s / 2 - a * s / 2, q.ox * s, t))} ${f(mix(q.h * s + 40, q.oy * s, t))}) rotate(${f(q.spin * 90 * (1 - t))} ${a * s / 2} ${b * s / 2})">${drawT(q.right, s)}</g>`), 'A checkerboard with a hole', -12, -12); },
    ans: q => 'Piece ' + 'ABCDE'[q.a], why: () => 'Right shape and right colours.',
    solve: q => `The hole has ${q.hole.length} squares. First keep only the pieces with that shape: you may turn a piece, but not flip it over. Then check one corner square: its colour must follow the board. Only piece ${'ABCDE'[q.a]} passes both checks.`,
    async reveal(ctx, q) { ctx.swish(); await ctx.tw(800, t => ctx.paint(this.fig(q, { t })), 'io'); ctx.thud(); ctx.note(5); }
  };

  const PIECES = { I2: [[0, 0], [1, 0]], I3: [[0, 0], [1, 0], [2, 0]], L3: [[0, 0], [1, 0], [0, 1]], T4: [[0, 0], [1, 0], [2, 0], [1, 1]], O4: [[0, 0], [1, 0], [0, 1], [1, 1]] };
  const unions = {}, joins = (a, b) => { const id = a + b; if (unions[id]) return unions[id]; const m = new Map(), A = PIECES[a], has = new Set(A.map(String)); P.spins(PIECES[b]).forEach(B => { for (let x = -4; x < 5; x++) for (let y = -4; y < 5; y++) { const c = B.map(p => [p[0] + x, p[1] + y]); if (c.some(p => has.has(String(p))) || !c.some(p => P.near(p).some(n => has.has(String(n))))) continue; const all = A.concat(c), k = P.free(all); if (!m.has(k)) { const mx = Math.min(...all.map(p => p[0])), my = Math.min(...all.map(p => p[1])), sh = p => [p[0] - mx, p[1] - my]; m.set(k, { a: A.map(sh), b: c.map(sh), all: all.map(sh) }); } } }); return (unions[id] = m); };
  SS.joins = joins; SS.PIECES = PIECES;
  const PAIRS = [['L3', 'I2'], ['L3', 'L3'], ['I3', 'L3'], ['T4', 'I2'], ['O4', 'L3'], ['L3', 'L3'], ['T4', 'L3']];
  G.fit3 = {
    pick: true, say: 'Join these two. Which shape is impossible?', hint: 'Find one piece inside. See what’s left.',
    gen(r, i, n) { const [a, b] = PAIRS[i] || ['L3', 'L3'], m = joins(a, b), size = PIECES[a].length + PIECES[b].length, ok = c => Math.max(...P.size(c)) < 5; const bad = r.pick(P.of(size).filter(c => !m.has(P.free(c)) && ok(c))), good = r.shuffle([...m.values()].filter(v => ok(v.all))), O = (c, v) => ({ k: P.free(c), c, v }), o = SS.options(r, O(r.pick(P.all(bad))), good.map(v => O(v.all, v)), n), [W, H] = [0, 1].map(k => Math.max(...o.opts.map(p => P.size(p.c)[k]))); o.opts.forEach(p => { const [w, h] = P.size(p.c); p.svg = svg(W * 30 + 10, H * 30 + 10, at((W - w) * 15, (H - h) * 15, P.draw(p.c, 30, C.gold)), '', -5, -5); }); return { pa: a, pb: b, ...o }; },
    fig(q, o = {}) { const s = 50, A = PIECES[q.pa], B = PIECES[q.pb], [w1, h1] = P.size(A), [w2] = P.size(B), W = 440, x1 = (W - (w1 + w2) * s - 70) / 2; const top = at(x1, 14, P.draw(A, s, C.ruby, { line: 4 })) + label(x1 + w1 * s + 35, 14 + s * .9, '+', 44) + at(x1 + w1 * s + 70, 14, P.draw(B, s, C.sky, { line: 4 })); void h1; const n = o.ans ? q.opts.length : o.n || 0; if (!n) return svg((w1 + w2) * s + 130, 130, top, 'Two pieces to join', x1 - 30, 0); const e = W / q.opts.length, u = Math.min(24, e / 4.6); return svg(W, 270, top + q.opts.slice(0, n).map((p, k) => { const [w, h] = P.size(p.c); return at(k * e + (e - w * u) / 2, 160 + (4 * u - h * u) / 2, p.v ? P.draw(p.v.a, u, C.ruby) + P.draw(p.v.b, u, C.sky) : P.draw(p.c, u, '#D5DDDA')) + label(k * e + e / 2, 258, 'ABCDE'[k] + (p.v ? '' : ' ✕'), 20, p.v ? C.ink : '#B3122F'); }).join(''), 'Two pieces and the shapes they make'); },
    ans: q => 'Shape ' + 'ABCDE'[q.a], why: () => 'Every other shape splits in two.',
    solve: q => `Find the first piece inside each shape and look at what is left. If the leftover squares make the second piece, the shape works. In shape ${'ABCDE'[q.a]} no position leaves the right piece. The picture shows how the others split.`,
    async reveal(ctx, q) { for (let n = 1; n <= q.opts.length; n++) { ctx.note(q.opts[n - 1].v ? n : 0, .7); ctx.paint(this.fig(q, { n })); await ctx.wait(230); } }
  };

  /* =============== 7. BEAM =============== */
  /* directions: 0 right, 1 down, 2 left, 3 up */
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]], BEND = { '/': [3, 2, 1, 0], '\\': [1, 0, 3, 2] };
  const trace = (N, m, s) => { let [x, y, d] = s; const pts = [[x - D[d][0], y - D[d][1]]]; let hits = []; for (let k = 0; k < 200; k++) { if (x < 0 || y < 0 || x >= N || y >= N) { pts.push([x, y]); return { pts, hits, exit: x + ',' + y }; } const v = m[x + ',' + y]; if (v) { pts.push([x, y]); hits.push(x + ',' + y); d = BEND[v][d]; } x += D[d][0]; y += D[d][1]; } return { pts, hits, exit: null }; };
  SS.trace = trace;
  const flipM = v => v === '/' ? '\\' : '/', beamPts = pts => 'M' + pts.map(p => p.map(k => f((k + .5) * 74)).join(' ')).join('L');
  const table = (q, m, o = {}) => {
    const s = 74, W = q.N * s, mid = k => (k + .5) * s, [sx, sy, sd] = q.s, b = o.beam, src = [sx - D[sd][0], sy - D[sd][1]];
    return `<rect width="${W}" height="${W}" rx="8" fill="#F3FAF7" stroke="${C.ink}" stroke-width="6"/>${R(q.N - 1).map(k => `<path d="M${(k + 1) * s} 0V${W}M0 ${(k + 1) * s}H${W}" stroke="#BBD6CD" stroke-width="2.5"/>`).join('')}` + (b ? `<path d="${beamPts(b)}" fill="none" stroke="${C.ink}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="${beamPts(b)}" fill="none" stroke="${C.ruby}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${beamPts(b)}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` : '')
      + Object.entries(m).map(([k, v]) => { const [x, y] = k.split(',').map(Number), a = v === '/' ? -45 : 45; return `<g ${o.tap ? btn(k, `Mirror, row ${y + 1}, column ${x + 1}`) : ''} transform="translate(${mid(x)} ${mid(y)})">${o.tap ? `<circle r="33" fill="${C.gold}" fill-opacity=".5" stroke="${C.ink}" stroke-width="3" stroke-dasharray="6 6"/>` : ''}<g transform="rotate(${a})"><rect x="-32" y="-7" width="64" height="14" rx="6" fill="${C.sky}" stroke="${C.ink}" stroke-width="4"/><path d="M-22 -2h26" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>`; }).join('')
      + `<g transform="translate(${mid(src[0])} ${mid(src[1])}) rotate(${sd * 90})"><rect x="-32" y="-17" width="46" height="34" rx="9" fill="${C.ruby}" stroke="${C.ink}" stroke-width="4.5"/><path d="M12 -11L32 0L12 11Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/></g>`;
  };
  const makeBeam = (r, N, count, lo, hi) => SS.until(() => { const s = r.pick([[0, r.int(0, N - 1), 0], [r.int(0, N - 1), 0, 1]]), m = {}; r.sample(R(N * N).map(k => k % N + ',' + Math.floor(k / N)), count).forEach(k => { m[k] = r.pick(['/', '\\']); }); const t = trace(N, m, s), src = (s[0] - D[s[2]][0]) + ',' + (s[1] - D[s[2]][1]); return t.exit && t.exit !== src && t.hits.length >= lo && t.hits.length <= hi ? { N, s, mir: m, src, exit: t.exit } : null; });
  const beamBox = (q, inner, name) => svg(q.N * 74 + 156, q.N * 74 + 156, inner, name, -78, -78), out = k => k.split(',').map(v => (+v + .5) * 74);
  G.beam1 = {
    gen(r, i) { const [N, c, lo, hi] = [[3, 3, 1, 2], [4, 5, 2, 3], [4, 6, 3, 4], [4, 5, 2, 3], [4, 6, 3, 4], [5, 8, 3, 5], [5, 9, 4, 6]][i] || [5, 9, 4, 6]; return SS.until(() => { const q = makeBeam(r, N, c, lo, hi), on = [...new Set(trace(N, q.mir, q.s).hits)], start = { ...q.mir }; r.sample(on, r.int(1, Math.min(on.length, 3))).forEach(k => { start[k] = flipM(start[k]); }); if (trace(N, start, q.s).exit === q.exit) return null; const live = i < 3; return { ...q, start, live, say: live ? 'Tap mirrors. Hit the star.' : 'Set the mirrors. Then fire!', hint: live ? 'Follow the beam from the start.' : 'Trace the beam with your finger.' }; }); },
    fig(q, o = {}) { const m = o.ans ? q.mir : o.m || q.start, t = trace(q.N, m, q.s); return beamBox(q, table(q, m, { tap: true, beam: o.ans || (o.show == null ? q.live : o.show) ? o.pts || t.pts : null }) + at(...out(q.exit), star(32, C.gold, 0, 0, 5)), 'Mirrors and a beam'); },
    ans: () => 'Beam hits the star', why: q => `${trace(q.N, q.mir, q.s).hits.length} bounces. Each one is a ¼ turn.`,
    solve: q => `Work forwards from the start and backwards from the star. Where the two paths meet, set the mirror that joins them. Each mirror turns the beam by a quarter turn. One answer uses ${trace(q.N, q.mir, q.s).hits.length} bounces; other settings that hit the star also count.`,
    mount(ctx, q) {
      let m = { ...q.start }, on = false; const draw = o => ctx.paint(this.fig(q, { m, ...o })), hit = () => trace(q.N, m, q.s).exit === q.exit; draw();
      if (!q.live) ctx.ctl.innerHTML = '<div class="moves"><button class="move hot" data-k="fire"><span>FIRE!</span></button></div>';
      ctx.on('[data-c]', el => { if (on) return; const k = el.dataset.c; m = { ...m, [k]: flipM(m[k]) }; ctx.note(2 + trace(q.N, m, q.s).hits.length, .7); ctx.tick(); draw(); if (q.live && hit()) ctx.win('Star hit'); });
      ctx.on('[data-k="fire"]', async () => { if (on) return; on = true; await fire(ctx, trace(q.N, m, q.s), pts => draw({ show: true, pts })); if (hit()) return ctx.win('Star hit'); ctx.miss('Missed! Trace it back from the star.', 'Beam missed the star'); await ctx.wait(1000); on = false; draw(); });
      return { steps: Object.keys(q.mir).filter(k => q.mir[k] !== q.start[k]).map(k => `[data-c="${k}"]`).concat(q.live ? [] : ['[data-k="fire"]']) };
    }
  };
  async function fire(ctx, t, draw) { for (let k = 1; k < t.pts.length; k++) { const a = t.pts[k - 1], b = t.pts[k], far = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); await ctx.tw(80 + far * 65, e => draw(t.pts.slice(0, k).concat([[mix(a[0], b[0], e), mix(a[1], b[1], e)]]))); ctx.note(k + 1, .75); } }

  const ring = (N, k) => { const [x, y] = k.split(',').map(Number); return y < 0 ? x : x >= N ? N + y : y >= N ? 3 * N - 1 - x : 4 * N - 1 - y; };
  G.beam2 = {
    pick: true, say: 'Where does the beam come out?', hint: 'Each mirror gives a quarter turn.',
    gen(r, i, n) { const [N, c, lo, hi] = [[3, 4, 2, 3], [4, 7, 2, 4], [4, 8, 3, 5], [4, 9, 4, 6], [5, 12, 4, 7], [5, 14, 5, 9], [5, 15, 6, 10]][i] || [4, 9, 4, 6]; return SS.until(() => { const q = makeBeam(r, N, c, lo, hi), t = trace(N, q.mir, q.s), w = new Set(); t.hits.forEach(k => { const e = trace(N, { ...q.mir, [k]: flipM(q.mir[k]) }, q.s).exit; if (e && e !== q.exit && e !== q.src) w.add(e); }); r.shuffle(R(N).flatMap(k => [`-1,${k}`, `${N},${k}`, `${k},-1`, `${k},${N}`])).forEach(k => { if (k !== q.exit && k !== q.src) w.add(k); }); const g = [q.exit, ...[...w].slice(0, n - 1)].sort((a, b) => ring(N, a) - ring(N, b)); return { ...q, hits: t.hits.length, opts: g.map((k, j) => ({ k, txt: 'ABCDE'[j], gate: true })), a: g.indexOf(q.exit) }; }); },
    fig(q, o = {}) { return beamBox(q, table(q, q.mir, { beam: o.ans ? trace(q.N, q.mir, q.s).pts : o.pts }) + q.opts.map((p, j) => at(...out(p.k), `<g ${o.still ? '' : `data-o="${j}" class="tap" role="button" aria-label="Gate ${p.txt}"`}><circle r="42" fill="transparent"/><circle r="30" fill="${o.ans && j === q.a ? C.gold : '#fff'}" stroke="${C.ink}" stroke-width="5"/>${label(0, 0, p.txt, 34)}</g>`)).join(''), 'A beam, mirrors and lettered gates'); },
    ans: q => 'Gate ' + 'ABCDE'[q.a], why: q => `${q.hits} bounces, out at ${'ABCDE'[q.a]}.`,
    solve: q => `Follow the beam one square at a time. At every mirror it makes a quarter turn: a ╱ mirror sends right to up and down to left; a ╲ mirror sends right to down and up to left. After ${q.hits} bounces it leaves at gate ${'ABCDE'[q.a]}.`,
    async reveal(ctx, q) { await fire(ctx, trace(q.N, q.mir, q.s), pts => ctx.paint(this.fig(q, { pts }))); }
  };

  const gearPath = (n, r) => { const p = [], a = 2 * Math.PI / n, o = r + 6, i = r - 7; for (let k = 0; k < n; k++) { const c = k * a; for (const [d, q] of [[-.30, i], [-.15, o], [.15, o], [.30, i]]) p.push([Math.cos(c + d * a) * q, Math.sin(c + d * a) * q].map(f).join(' ')); } return 'M' + p.join('L') + 'Z'; };
  const segDist = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(p[0] - a[0] - vx * t, p[1] - a[1] - vy * t); };
  const belt = (a, b, cross) => { const ra = a.r * .5, rb = b.r * .5, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx), k = Math.acos((cross ? ra + rb : ra - rb) / d), L = s => { const u = th + s * k, v = cross ? u + Math.PI : u; return `M${f(a.x + ra * Math.cos(u))} ${f(a.y + ra * Math.sin(u))}L${f(b.x + rb * Math.cos(v))} ${f(b.y + rb * Math.sin(v))}`; }; const p = L(1) + L(-1); return `<path d="${p}" stroke="${C.ink}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${p}" stroke="#FF8A3D" stroke-width="5" fill="none" stroke-linecap="round"/>`; };
  G.beam3 = {
    pick: true, say: 'A turns ↻. How many gears turn ↻?', hint: 'Neighbours turn opposite ways.',
    gen(r, i, n) {
      const count = [5, 6, 6, 7, 7, 8, 8][i] || r.int(6, 8), belts = i < 2 ? 0 : i < 4 ? 1 : 2, W = 620, H = 400; return SS.until(() => {
        const g = [{ x: r.int(60, 180), y: r.int(80, 320), n: 12, r: 43, dir: 1, a: 0 }], use = new Set(r.sample(R(count - 1).map(k => k + 1), belts));
        for (let k = 1; k < count; k++) { let done = false; for (let z = 0; z < 60 && !done; z++) { const up = k > 2 && r() < .3 ? r.int(1, k - 2) : k - 1, p = g[up], teeth = r.pick([8, 10, 12, 14]), q = { n: teeth, r: teeth * 3.6, up }, th = r() * 2 * Math.PI, link = use.has(k), gap = link ? r.int(52, 90) : 0, d = p.r + q.r + gap; q.x = p.x + Math.cos(th) * d; q.y = p.y + Math.sin(th) * d; const pad = q.r + 12; if (q.x < pad || q.y < pad || q.x > W - pad || q.y > H - pad) continue; if (g.some((o, j) => j !== up && Math.hypot(o.x - q.x, o.y - q.y) < o.r + q.r + 20)) continue; if (link && g.some((o, j) => j !== up && segDist([o.x, o.y], [p.x, p.y], [q.x, q.y]) < o.r + 26)) continue; if (g.some((o, j) => o.link && segDist([q.x, q.y], [o.x, o.y], [g[o.up].x, g[o.up].y]) < q.r + 26 && o.up !== k && j !== up)) continue; q.link = link ? r.pick(['open', 'cross']) : null; q.dir = q.link === 'open' ? p.dir : -p.dir; const c = (th - p.a) * p.n; q.a = link ? 0 : th + Math.PI + (c - Math.PI) / q.n; g.push(q); done = true; } if (!done) return null; }
        const cw = g.filter(q => q.dir > 0).length; if (cw === count || Math.max(...g.map(q => q.x)) - Math.min(...g.map(q => q.x)) < 280) return null; const o = SS.numOptions(r, cw, [count - cw, Math.ceil(count / 2), cw + 1, cw - 1], n, 1, count); if (!o) return null; return { g, cw, count, belts, ...o };
      });
    },
    fig(q, o = {}) { const t = o.ans ? 0 : o.t || 0, show = o.ans || o.show; const xs = q.g.flatMap(k => [k.x - k.r, k.x + k.r]), ys = q.g.flatMap(k => [k.y - k.r, k.y + k.r]), x0 = Math.min(...xs) - 24, y0 = Math.min(...ys) - 54, W = Math.max(...xs) + 24 - x0, H = Math.max(...ys) + 24 - y0; let c = 0;
      return svg(W, H, q.g.map((k, i) => `<g transform="translate(${f(k.x)} ${f(k.y)})"><g transform="rotate(${f(k.a * 180 / Math.PI + k.dir * t * 43 / k.r)})"><path d="${gearPath(k.n, k.r)}" fill="${show ? k.dir > 0 ? C.gold : '#9CC9FF' : i ? '#fff' : C.ruby}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><circle r="${f(k.r * .5)}" fill="${show ? '#fff' : i ? '#DCEFF9' : '#fff'}" stroke="${C.ink}" stroke-width="3.5"/>${i && !show ? `<circle cx="${f(k.r * .3)}" r="4" fill="${C.ink}"/>` : ''}</g></g>`).join('') + q.g.filter(k => k.link).map(k => belt(q.g[k.up], k, k.link === 'cross')).join('') + q.g.map((k, i) => at(k.x, k.y, show ? (k.dir > 0 ? label(0, 0, ++c, 26) : label(0, 0, '↺', 24)) : i ? '' : label(0, 0, 'A', 30))).join('') + at(q.g[0].x, q.g[0].y - q.g[0].r - 20, `<path d="M-30 6 Q0 -24 26 2" fill="none" stroke="${C.ruby}" stroke-width="8" stroke-linecap="round"/><path d="M35 14L14 8L31 -9Z" fill="${C.ruby}"/>`), 'Gears that touch, some with belts', x0, y0); },
    ans: q => '' + q.cw, why: q => q.belts ? 'Touching flips. Open belt keeps. Crossed belt flips.' : 'Touching gears flip direction.',
    solve: q => `Start at A (↻) and move outwards. Gears that touch turn opposite ways.${q.belts ? ' A plain belt keeps the direction the same. A crossed belt flips it.' : ''} Counting A itself, ${q.cw} of the ${q.count} gears turn ↻ (gold in the picture).`,
    async reveal(ctx, q) { let last = -1; await ctx.tw(1900, t => { const b = Math.floor(t * 8); if (b !== last) { last = b; ctx.note(b % 2 ? 4 : 2, .45); } ctx.paint(this.fig(q, { t: t * 210, show: t > .25 })); }, 'lin'); }
  };

  /* =============== 8. LAYERS =============== */
  const hits = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const labelSpot = (list, k) => { const a = list[k]; let best = null; for (let x = a.x + 26; x <= a.x + a.w - 26; x += 9) for (let y = a.y + 26; y <= a.y + a.h - 26; y += 9) { const clear = Math.min(x - a.x, a.x + a.w - x, y - a.y, a.y + a.h - y, ...list.slice(k + 1).map(b => Math.hypot(Math.max(b.x - x, 0, x - b.x - b.w), Math.max(b.y - y, 0, y - b.y - b.h)))); if (!best || clear > best[2]) best = [x, y, clear]; } return best; };
  G.layer1 = {
    say: 'Peel the sheets. Top one first!', hint: 'Find one that nothing covers.',
    gen(r, i) { const n = [4, 4, 5, 5, 6, 6, 7][i] || 6; return SS.until(() => { const s = []; for (let k = 0; k < n; k++) { const long = r() < .55, w = long ? r.int(260, 440) : r.int(120, 200), h = long ? r.int(66, 100) : r.int(110, 210), v = r() < .5, q = { w: v && long ? h : w, h: v && long ? Math.min(w, 340) : h }; q.x = r.int(6, 594 - q.w); q.y = r.int(6, 374 - q.h); s.push(q); } for (let k = 0; k < n; k++) { if (!s.some((b, j) => j !== k && hits(s[k], b))) return null; const p = labelSpot(s, k); if (!p || p[2] < 24) return null; s[k].at = p.slice(0, 2); } const chain = R(n - 1).filter(k => hits(s[k], s[k + 1])).length; if (chain < n - 2) return null; return { s, hue: r.shuffle(HUE2).slice(0, n) }; }); },
    fig(q, o = {}) { const gone = new Set(o.gone || []), x0 = Math.min(...q.s.map(k => k.x)) - 14, y0 = Math.min(...q.s.map(k => k.y)) - 14, x1 = Math.max(...q.s.map(k => k.x + k.w)) + 20, y1 = Math.max(...q.s.map(k => k.y + k.h)) + 20; return svg(x1 - x0, y1 - y0, q.s.map((k, i) => gone.has(i) ? '' : `<g ${btn(i, 'Sheet ' + 'ABCDEFG'[i])} transform="translate(${f(o.up && o.up[i] ? o.up[i][0] : 0)} ${f(o.up && o.up[i] ? o.up[i][1] : 0)})" opacity="${o.up && o.up[i] ? f(o.up[i][2]) : 1}"><rect x="${k.x + 7}" y="${k.y + 7}" width="${k.w}" height="${k.h}" rx="8" fill="${C.ink}" opacity=".28"/><rect x="${k.x}" y="${k.y}" width="${k.w}" height="${k.h}" rx="8" fill="${q.hue[i]}" stroke="${C.ink}" stroke-width="${o.flash === i ? 9 : 4.5}"/>${at(...k.at, `<circle r="20" fill="#fff" stroke="${C.ink}" stroke-width="3"/>` + label(0, 0, o.ans ? q.s.length - i : 'ABCDEFG'[i], 24))}</g>`).join(''), 'Overlapping sheets', x0, y0); },
    ans: q => 'Peel order: ' + q.s.map((_, i) => 'ABCDEFG'[i]).reverse().join(', '), why: () => 'Nothing covers it, so it’s on top.',
    solve: q => `Look at each crossing: the sheet you can see all the way across is higher. The one that nothing covers comes off first. One correct order is ${q.s.map((_, i) => 'ABCDEFG'[i]).reverse().join(', ')}. The numbers in the picture show it.`,
    mount(ctx, q) {
      let gone = [], on = false; const draw = o => ctx.paint(this.fig(q, { gone, ...o })); draw();
      ctx.on('[data-c]', async el => { const i = +el.dataset.c; if (on || gone.includes(i)) return; on = true; const over = R(q.s.length).filter(j => j > i && !gone.includes(j) && hits(q.s[i], q.s[j])); if (over.length) { ctx.miss('Stuck! Something covers it.', 'Pulled a covered sheet'); await ctx.tw(420, t => draw({ up: { [i]: [Math.sin(t * 18) * 9, 0, 1] }, flash: over[over.length - 1] })); on = false; return draw(); } ctx.swish(); ctx.note(10 - gone.length * 1, .8); await ctx.tw(300, t => draw({ up: { [i]: [60 * t, -260 * t, 1 - t] } })); gone.push(i); draw(); on = false; if (gone.length === q.s.length) ctx.win('All peeled'); });
      return { steps: R(q.s.length).reverse().map(i => `[data-c="${i}"]`) };
    }
  };

  /* circle, triangle, square: find the number by which shapes it is inside */
  const SHAPES = ['circle', 'triangle', 'square'], inPoly = (p, v) => { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) if ((v[i][1] > p[1]) !== (v[j][1] > p[1]) && p[0] < (v[j][0] - v[i][0]) * (p[1] - v[i][1]) / (v[j][1] - v[i][1]) + v[i][0]) c = !c; return c; };
  const inside = (s, p) => s.v ? inPoly(p, s.v) : Math.hypot(p[0] - s.x, p[1] - s.y) < s.r, edge = (s, p) => s.v ? Math.min(...s.v.map((a, i) => segDist(p, a, s.v[(i + 1) % s.v.length]))) : Math.abs(Math.hypot(p[0] - s.x, p[1] - s.y) - s.r);
  const regular = (n, x, y, r, a) => R(n).map(k => { const t = a + k * 2 * Math.PI / n; return [x + r * Math.cos(t), y + r * Math.sin(t)]; }), FILL = [C.sky, C.gold, C.ruby];
  const icon = (k, no) => `<svg class="ico" viewBox="-24 -24 48 48" role="img" aria-label="${no ? 'not in the ' : 'in the '}${SHAPES[k]}">${k === 0 ? `<circle r="17" fill="${FILL[0]}" stroke="${C.ink}" stroke-width="4"/>` : k === 1 ? `<path d="M0 -18L18 14H-18Z" fill="${FILL[1]}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>` : `<rect x="-15" y="-15" width="30" height="30" fill="${FILL[2]}" stroke="${C.ink}" stroke-width="4"/>`}${no ? `<path d="M-20 -20L20 20" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-20 -20L20 20" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` : ''}</svg>`;
  SS.regions = q => q.spots.map(p => q.sh.reduce((a, s, k) => a | (inside(s, p.at) ? 1 << k : 0), 0));
  G.layer2 = {
    gen(r, i) {
      return SS.until(() => {
        const j = () => r.int(-26, 26), sh = [{ x: 215 + j(), y: 170 + j(), r: r.int(112, 138) }, { v: regular(3, 340 + j(), 185 + j(), r.int(165, 190), -Math.PI / 2 + r() * .5 - .25) }, { v: regular(4, 270 + j(), 255 + j(), r.int(135, 160), Math.PI / 4 + r() * .7 - .35) }]; if (sh.some(s => (s.v || [[s.x - s.r, s.y - s.r], [s.x + s.r, s.y + s.r]]).some(p => p[0] < 8 || p[1] < 8 || p[0] > 552 || p[1] > 412))) return null;
        const best = {}; for (let x = 20; x < 550; x += 8) for (let y = 20; y < 410; y += 8) { const p = [x, y], code = sh.reduce((a, s, k) => a | (inside(s, p) ? 1 << k : 0), 0); if (!code) continue; const c = Math.min(...sh.map(s => edge(s, p))); if (!best[code] || c > best[code][1]) best[code] = [p, c]; }
        const codes = Object.keys(best).map(Number).filter(k => best[k][1] > 23); if (codes.length < 6) return null; const nums = r.sample(R(19).map(k => k + 1), codes.length), spots = codes.map((k, z) => ({ at: best[k][0], n: nums[z], code: k })), two = [3, 5, 6].filter(k => codes.includes(k)), many = i > 2 && two.length > 1;
        if (many) return { sh, spots, want: two, many, say: 'Tap every number inside exactly 2 shapes.', hint: 'Count the shapes around each number.' };
        const t = r.pick(codes.filter(k => i < 1 ? [3, 5, 6].includes(k) : ![1, 2, 4].includes(k) || i > 1)); if (!t) return null; const yes = R(3).filter(k => t >> k & 1), no = R(3).filter(k => !(t >> k & 1)); return { sh, spots, want: [t], many: false, html: `Tap the number:<span class="icos">${yes.map(k => icon(k)).join('')}${no.map(k => icon(k, true)).join('')}</span>`, say: `Tap the number in the ${yes.map(k => SHAPES[k]).join(' and the ')}${no.length ? ', not in the ' + no.map(k => SHAPES[k]).join(' or the ') : ''}.`, hint: 'Trace one shape with your finger.' };
      });
    },
    fig(q, o = {}) { const on = new Set(o.ans ? q.want : o.on || []), draw = (s, a) => s.v ? SS.poly(s.v, a + ' stroke-linejoin="round"') : `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" ${a}/>`; return svg(560, 420, q.sh.map((s, k) => draw(s, `fill="${FILL[k]}" fill-opacity=".34"`)).join('') + q.sh.map((s, k) => draw(s, `fill="none" stroke="${C.ink}" stroke-width="11"`) + draw(s, `fill="none" stroke="${FILL[k]}" stroke-width="5"`)).join('') + q.spots.map(p => `<g ${btn(p.code, 'Number ' + p.n)}><circle cx="${p.at[0]}" cy="${p.at[1]}" r="38" fill="transparent"/><circle cx="${p.at[0]}" cy="${p.at[1]}" r="30" fill="${on.has(p.code) ? C.gold : o.bad === p.code ? '#FFC2CC' : '#fff'}" fill-opacity="${on.has(p.code) || o.bad === p.code ? 1 : .01}" ${on.has(p.code) ? `stroke="${C.ink}" stroke-width="4"` : ''}/>${label(...p.at, p.n, 34)}</g>`).join(''), 'Overlapping circle, triangle and square with numbers'); },
    ans: q => q.spots.filter(p => q.want.includes(p.code)).map(p => p.n).join(', '), why: q => q.many ? 'Inside exactly two. Found them all!' : 'In, in, out. Check each shape.',
    solve(q) { return `Check one shape at a time and cross out numbers that fail. ${q.spots.map(p => `${p.n} is in the ${R(3).filter(k => p.code >> k & 1).map(k => SHAPES[k]).join(' and ')}`).join('; ')}. Answer: ${this.ans(q)}.`; },
    mount(ctx, q) { let on = []; const draw = bad => ctx.paint(this.fig(q, { on, bad })); draw(); ctx.on('[data-c]', async el => { const k = +el.dataset.c, p = q.spots.find(s => s.code === k); if (on.includes(k)) return; if (q.want.includes(k)) { on.push(k); ctx.note(3 + on.length * 2, .8); draw(); if (on.length === q.want.length) ctx.win(this.ans(q)); return; } const c = R(3).filter(j => k >> j & 1).length; ctx.miss(q.many ? `That one is in ${c}.` : 'Check each shape again.', '' + p.n); draw(k); await ctx.wait(600); draw(); }); return { steps: q.want.map(k => `[data-c="${k}"]`) }; }
  };

  const mirrorX = (m, w) => m.map((_, k) => SS.maskX(m[Math.floor(k / w) * w + w - 1 - k % w])), mirrorY = (m, w) => { const h = m.length / w; return m.map((_, k) => SS.maskY(m[(h - 1 - Math.floor(k / w)) * w + k % w])); };
  const film = (m, w, s, o = {}) => { const h = m.length / w; return `<rect width="${w * s}" height="${h * s}" fill="#D9F1FF" fill-opacity="${o.see || 1}" stroke="${C.ink}" stroke-width="${o.line || 5}" stroke-linejoin="round"/>` + m.map((v, k) => SS.mask(v, k % w * s, Math.floor(k / w) * s, s, C.ruby, `stroke="${C.ruby}" stroke-width=".6"${o.see ? ' opacity=".85"' : ''}`)).join('') + R(w - 1).map(k => `<path d="M${(k + 1) * s} 0V${h * s}" stroke="${C.ink}" stroke-width="1.6" opacity=".35"/>`).join('') + R(h - 1).map(k => `<path d="M0 ${(k + 1) * s}H${w * s}" stroke="${C.ink}" stroke-width="1.6" opacity=".35"/>`).join(''); };
  const half = (m, w, side) => { const h = m.length / w; return side === 'L' ? m.filter((_, k) => k % w < w / 2) : side === 'R' ? m.filter((_, k) => k % w >= w / 2) : side === 'T' ? m.slice(0, w * h / 2) : m.slice(w * h / 2); };
  const closeUp = (m, w, folds) => { for (const d of folds) { if (d === 'L') { const a = half(m, w, 'L'), b = mirrorX(half(m, w, 'R'), w / 2); w /= 2; m = a.map((v, k) => v | b[k]); } else { const a = half(m, w, 'T'), b = mirrorY(half(m, w, 'B'), w); m = a.map((v, k) => v | b[k]); } } return [m, w]; };
  SS.closeUp = closeUp;
  G.layer3 = {
    pick: true, hint: 'The moving half flips over.',
    gen(r, i, n) {
      const [w, h, folds] = i < 2 ? [4, 3, ['L']] : i === 2 ? [3, 4, ['T']] : [4, 4, ['L', 'T']]; return SS.until(() => {
        const m = R(w * h).map(() => r() < (folds.length > 1 ? .36 : .5) ? r.pick([3, 6, 12, 9, 3, 6, 12, 9, 15]) : 0), [right, rw] = closeUp(m, w, folds); if (right.every(Boolean) && right.every(v => v === 15) || right.filter(Boolean).length < 3 || m.filter(Boolean).length < 4) return null;
        const flat = folds.reduce(([a, k], d) => d === 'L' ? [half(a, k, 'L').map((v, j) => v | half(a, k, 'R')[j]), k / 2] : [half(a, k, 'T').map((v, j) => v | half(a, k, 'B')[j]), k], [m, w])[0], only = folds.reduce(([a, k], d) => d === 'L' ? [half(a, k, 'L'), k / 2] : [half(a, k, 'T'), k], [m, w])[0], one = right.slice(), z = r.int(0, right.length - 1); one[z] = one[z] === 15 ? 9 : one[z] ? 15 : 6; const two = right.slice(), y = (z + 1) % right.length; two[y] = two[y] ? 0 : 12;
        const O = a => ({ k: a.join(), svg: svg(rw * 40 + 10, right.length / rw * 40 + 10, film(a, rw, 40, { line: 4 }), '', -5, -5) }), o = SS.options(r, O(right), [flat, only, mirrorX(right, rw), one, mirrorY(right, rw), two].map(O), n); return o && { sheet: m, w, h, folds, right, rw, say: folds.length > 1 ? 'See-through sheet. Fold twice. What shows?' : 'See-through sheet. Fold it. What shows?', ...o };
      });
    },
    fig(q, o = {}) {
      const s = 70, W = q.w * s, H = q.h * s, j = o.ans ? q.folds.length : o.j || 0, [m, w] = closeUp(q.sheet, q.w, q.folds.slice(0, j)), d = q.folds[j], h = m.length / w, ghost = `<rect width="${W}" height="${H}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="10 9" opacity=".45"/>`; let body;
      if (!d || !o.t) { body = film(m, w, s); if (j === 0 && !o.ans) body += (q.folds.includes('L') ? `<path d="M${W / 2} -14V${H + 14}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="13 9"/><path d="M${W * .78} -14 Q${W / 2} -62 ${W * .24} -20" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${W * .24 - 14} -8l5 -25l17 16z" fill="${C.ink}"/>` : '') + (q.folds.includes('T') ? `<path d="M-14 ${H / 2}H${W + 14}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="13 9"/><path d="M-14 ${H * .78} Q-62 ${H / 2} -20 ${H * .24}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M-8 ${H * .24 - 14}l-25 5l16 17z" fill="${C.ink}"/>` : ''); }
      else { const k = f(Math.cos(Math.PI * o.t)) || .01; if (d === 'L') { const x = w * s / 2; body = film(half(m, w, 'L'), w / 2, s) + `<g transform="translate(${x} 0) scale(${k} 1)">${film(half(m, w, 'R'), w / 2, s, { see: .6 })}</g>`; } else { const y = h * s / 2; body = film(half(m, w, 'T'), w, s) + `<g transform="translate(0 ${y}) scale(1 ${k})">${film(half(m, w, 'B'), w, s, { see: .6 })}</g>`; } }
      return svg(W + 100, H + 90, ghost + body, 'A see-through sheet with fold lines', -72, -62);
    },
    ans: q => 'Option ' + 'ABCDE'[q.a], why: () => 'Flip the moving half, then stack.',
    solve: q => `The half that moves turns over, so its picture becomes a mirror image. ${q.folds.length > 1 ? 'Fold right onto left first, then bottom onto top. ' : ''}Then lay it on the half that stays: a red part shows if it is red on either layer. Check one slanted edge near the fold line first, because it rules out most options.`,
    async reveal(ctx, q) { for (let j = 0; j < q.folds.length; j++) { ctx.swish(); await ctx.tw(700, t => ctx.paint(this.fig(q, { j, t: Math.max(.01, t * .999) }))); ctx.note(3 + j * 3); } ctx.paint(this.fig(q, { ans: true })); }
  };

  SS.missions = [
    { id: 'turn', name: 'Turn', rule: 'Four quarter turns = home. Just count what’s left over.' },
    { id: 'flip', name: 'Flip', rule: 'Same distance from the line. Left and right swap.' },
    { id: 'fold', name: 'Fold', rule: 'Every fold doubles the holes, like a mirror.' },
    { id: 'stack', name: 'Stack', rule: 'Count layer by layer. Tall towers hide short ones.' },
    { id: 'net', name: 'Net', rule: 'In a straight row, skip one: that’s the opposite face.' },
    { id: 'fit', name: 'Fit', rule: 'Match the shape first. Then check the colours.' },
    { id: 'beam', name: 'Beam', rule: 'Mirror = quarter turn. Touching gears go opposite ways.' },
    { id: 'layer', name: 'Layers', rule: 'Nothing covers it? Then it’s on top.' }
  ];
  SS.game = (m, l) => G[SS.missions[m - 1].id + l];
  SS.make = (m, l, set, i, n) => { const t = SS.game(m, l), q = t.gen(SS.rng(`${m}.${l}.${set}.${i}`), i, n || (l === 3 ? 5 : 4)); for (const k of ['m', 'l', 'set', 'i']) if (k in q) throw Error('Field name clash: ' + k); return Object.assign(q, { m, l, set, i }); };
  if (typeof module !== 'undefined') module.exports = SS;
})(typeof window !== 'undefined' ? window : globalThis);
