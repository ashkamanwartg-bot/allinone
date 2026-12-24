/* Bug Bakery: puzzles about finding and fixing mistakes.
   A recipe is {a: first cards, n: repeat count, b: cards in the loop, z: last cards}. A plain recipe only uses a.
   Cake cards are numbers 0 to 8. Trolley cards are arrows U R D L, walked on a floor with K.walk.
   Every puzzle keeps want (what was ordered), bug (the broken recipe), sol (one good recipe) and tools (what the child may do). */
(function (root) {
  'use strict';
  const K = root.Coo, INK = '#231B3B', NAME = ['plain', 'choc', 'berry', 'jam', 'cream', 'mint', 'cherry', 'candle', 'star'], ARROW = { U: 'up', R: 'right', D: 'down', L: 'left' };
  const nameOf = v => ARROW[v] || NAME[v], cls = v => Math.floor(v / 3), copy = q => ({ a: [...q.a], n: q.n, b: [...q.b], z: [...q.z] }), plain = a => ({ a, n: 0, b: [], z: [] });
  /* every card in the order it runs, with the place it came from */
  const trace = q => [...q.a.map((v, i) => ({ v, key: 'a' + i })), ...Array.from({ length: q.n }, (_, t) => q.b.map((v, i) => ({ v, key: 'b' + i, turn: t + 1 }))).flat(), ...q.z.map((v, i) => ({ v, key: 'z' + i }))], flat = q => trace(q).map(t => t.v);
  function check(p, q) {
    const f = flat(q);
    if (p.kind === 'walk') { const w = K.walk(p.board, f), home = !w.bad && w.end.join() === p.board.goal.join(); return { ok: home && w.got.length === p.board.letters.length, w, home, at: w.bad ? w.at : f.length }; }
    let at = 0; while (at < f.length && at < p.want.length && f[at] === p.want[at]) at++; return { ok: at === f.length && at === p.want.length, at };
  }
  /* the steps that turn recipe q into recipe sol, using only the allowed tools */
  function plan(q, sol, tools) {
    const ops = []; if (q.n !== sol.n) ops.push({ t: 'n', d: Math.sign(sol.n - q.n), to: sol.n });
    if (tools.includes('move')) { const c = [...q.a]; for (let i = 0; i < c.length; i++) if (c[i] !== sol.a[i]) { let j = c.findIndex((v, k) => k > i && v === sol.a[i] && sol.a[k] === c[i] && c[k] !== sol.a[k]); if (j < 0) j = c.findIndex((v, k) => k > i && v === sol.a[i] && c[k] !== sol.a[k]); if (j < 0) return ops; ops.push({ t: 'swap', s: 'a', i, j, v: c[i], w: c[j] }); [c[i], c[j]] = [c[j], c[i]]; } return ops; }
    for (const s of ['a', 'b', 'z']) {
      const c = q[s], g = sol[s], can = t => tools.includes(t) ? 1 : 1e6, D = Array.from({ length: c.length + 1 }, () => Array(g.length + 1).fill(0));
      for (let i = c.length; i >= 0; i--) for (let j = g.length; j >= 0; j--) { if (i === c.length && j === g.length) continue; const o = []; if (i < c.length && j < g.length) o.push(D[i + 1][j + 1] + (c[i] === g[j] ? 0 : can('change'))); if (i < c.length) o.push(D[i + 1][j] + can('cut')); if (j < g.length) o.push(D[i][j + 1] + can('add')); D[i][j] = Math.min(...o); }
      let i = 0, j = 0; while (i < c.length || j < g.length) { const d = D[i][j]; if (i < c.length && j < g.length && c[i] === g[j] && d === D[i + 1][j + 1]) { i++; j++; } else if (i < c.length && j < g.length && c[i] !== g[j] && d === D[i + 1][j + 1] + can('change')) { ops.push({ t: 'set', s, i, v: g[j], old: c[i] }); i++; j++; } else if (i < c.length && d === D[i + 1][j] + can('cut')) { ops.push({ t: 'cut', s, i, old: c[i] }); i++; } else { ops.push({ t: 'add', s, i, v: g[j] }); j++; } }
    }
    return ops;
  }
  function apply(q, o) { const r = copy(q); if (o.t === 'n') r.n = o.to; if (o.t === 'set') r[o.s][o.i] = o.v; if (o.t === 'cut') r[o.s].splice(o.i, 1); if (o.t === 'add') r[o.s].splice(o.i, 0, o.v); if (o.t === 'swap') [r[o.s][o.i], r[o.s][o.j]] = [r[o.s][o.j], r[o.s][o.i]]; return r; }

  /* a cake to order: sponge, filling, sponge, filling... and something on top */
  function cake(r, len, sp, fl, top = true) { const S = r.shuffle([0, 1, 2]).slice(0, sp), F = r.shuffle([3, 4, 5]).slice(0, fl), o = []; for (let j = 0; j < len; j++) o.push(top && j === len - 1 ? r.int(6, 8) : j % 2 ? r.pick(F) : r.pick(S)); return o; }
  const other = (r, v, near) => r.pick([0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== v && (cls(x) === cls(v)) === near));
  const shelf = (r, used, n) => { const o = [...new Set(used)]; for (const v of r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8])) if (o.length < n && !o.includes(v)) o.push(v); return o.sort((x, y) => x - y); };
  const pack = (kind, sol, bug, tools, more) => ({ kind, sol, bug, tools, want: kind === 'cake' ? flat(sol) : null, ...more });
  const swap2 = (l, i, j) => { const o = [...l]; [o[i], o[j]] = [o[j], o[i]]; return o; };

  function changed(r, len, bugs, near, size) { const want = cake(r, len, len > 5 ? 2 : r.int(1, 2), 2), at = r.shuffle(want.map((_, i) => i)).slice(0, bugs), bug = want.map((v, i) => at.includes(i) ? other(r, v, near) : v); const used = [...want, ...bug]; if (new Set(used).size > 6) return null; return pack('cake', plain(want), plain(bug), ['change'], { shelf: shelf(r, used, size) }); }
  function moved(r, len, far, twice) { const want = cake(r, len, 2, len > 5 ? 3 : 2); const i = r.int(0, len - 2), j = far ? r.int(i + 2, len - 1) : i + 1; if (!(j < len) || i === j || want[i] === want[j]) return null; let bug = swap2(want, i, j); if (twice) { const rest = want.map((_, k) => k).filter(k => k !== i && k !== j), [x, y] = r.shuffle(rest); if (want[x] === want[y]) return null; bug = swap2(bug, x, y); } return pack('cake', plain(want), plain(bug), ['move'], {}); }
  function counted(r, len, cut, add, size, set = 0) {
    const want = cake(r, len, 2, 2); let bug = [...want]; for (let k = 0; k < set; k++) { const i = r.int(0, len - 1); bug[i] = other(r, bug[i], true); } for (let k = 0; k < add; k++) bug.splice(r.int(0, bug.length - 1), 1); for (let k = 0; k < cut; k++) bug.splice(r.int(0, bug.length - 1), 0, r.int(0, 8));
    const used = [...want, ...bug], tools = set ? ['change', 'cut', 'add'] : ['cut', 'add'], sol = plain(want), b = plain(bug); if (new Set(used).size > 6 || plan(b, sol, tools).length !== cut + add + set) return null; return pack('cake', sol, b, tools, { shelf: shelf(r, used, size) });
  }
  function looped(r, body, n, pre, post, wrongN, wrongB, wrongP, size) {
    const S = r.shuffle([0, 1, 2]), F = r.shuffle([3, 4, 5]), b = body === 2 ? [S[0], F[0]] : r.pick([[S[0], F[0], F[1]], [S[0], F[0], S[1]]]), a = Array.from({ length: pre }, (_, i) => i ? F[1] : S[1]), z = post === 0 ? [] : post === 1 ? [r.int(6, 8)] : [S[1], r.int(6, 8)]; const sol = { a, n, b, z }, bug = copy(sol);
    if (wrongN) { const d = r.pick([-1, 1, 2]); bug.n = n + d; if (bug.n < 1 || bug.n > 5) return null; } if (wrongB) { const i = r.int(0, b.length - 1); bug.b[i] = other(r, b[i], true); } if (wrongP) { const s = post ? 'z' : 'a', i = r.int(0, sol[s].length - 1); bug[s][i] = other(r, sol[s][i], true); }
    const used = [...a, ...b, ...z, ...bug.a, ...bug.b, ...bug.z]; if (new Set(used).size > 6 || flat(bug).length > 13) return null; const only = wrongN && !wrongB && !wrongP; return pack('cake', sol, bug, only ? ['n'] : ['n', 'change'], only ? {} : { shelf: shelf(r, used, size) });
  }
  const DIR = ['U', 'R', 'D', 'L'], turnAway = (r, d) => r.pick(DIR.filter(x => x !== d));
  function lost(r, w, h, gaps, mail, lo, hi, set, cut, add) {
    const cells = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cells.push([x, y]); const c = r.shuffle(cells), board = { w, h, start: c[0], goal: c[1], letters: c.slice(2, 2 + mail).map(String), gaps: c.slice(2 + mail, 2 + mail + gaps).map(String), cats: [] }, sol = K.route(board); if (!sol || sol.length < lo || sol.length > hi || new Set(sol).size < 2) return null;
    let bug = [...sol]; const at = r.shuffle(sol.map((_, i) => i)).slice(0, set); at.forEach(i => { bug[i] = turnAway(r, bug[i]); }); for (let k = 0; k < add; k++) bug.splice(r.int(0, bug.length - 1), 1); for (let k = 0; k < cut; k++) bug.splice(r.int(0, bug.length), 0, r.pick(DIR));
    const tools = [...(set ? ['change'] : []), ...(cut || add ? ['cut', 'add'] : [])], p = pack('walk', plain(sol), plain(bug), tools, { board, shelf: DIR }); if (check(p, p.bug).ok || plan(p.bug, p.sol, tools).length !== set + cut + add) return null; if (w === 4 && K.walk(board, bug).path.length < 2) return null; return p;
  }
  function lostLoop(r, body, n, pre, post, wrongN, wrongB) {
    const b = Array.from({ length: body }, () => r.pick(DIR)), a = Array.from({ length: pre }, () => r.pick(DIR)), z = Array.from({ length: post }, () => r.pick(DIR)), sol = { a, n, b, z }; if (new Set(b).size < 2) return null; let x = 0, y = 0; const seen = new Set(['0,0']), pts = [[0, 0]]; for (const d of flat(sol)) { x += K.DIRS[d][0]; y += K.DIRS[d][1]; if (seen.has(x + ',' + y)) return null; seen.add(x + ',' + y); pts.push([x, y]); }
    const x0 = Math.min(...pts.map(q => q[0])), y0 = Math.min(...pts.map(q => q[1])), w = Math.max(...pts.map(q => q[0])) - x0 + 1, h = Math.max(...pts.map(q => q[1])) - y0 + 1; if (w > 6 || h > 5 || w < 3 || h < 3) return null; const on = pts.map(q => (q[0] - x0) + ',' + (q[1] - y0)), free = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!on.includes(i + ',' + j)) free.push(i + ',' + j);
    const at = s => s.split(',').map(Number), board = { w, h, start: at(on[0]), goal: at(on[on.length - 1]), letters: [], gaps: r.shuffle(free).slice(0, 5), cats: [] }, bug = copy(sol); if (wrongN) bug.n += r.pick([-1, 1]); if (wrongB) { const i = r.int(0, body - 1); bug.b[i] = turnAway(r, b[i]); } const p = pack('walk', sol, bug, wrongB ? ['n', 'change'] : ['n'], { board, shelf: DIR }); return check(p, bug).ok ? null : p;
  }

  const make = function (m, i, set) {
    const L = (...a) => a[i]; let say = '';
    const p = K.search(`bug-${m}-${i}-${set}`, r => {
      if (m === 1) { say = i < 5 ? 'One card is wrong. Find it and fix it!' : 'Two cards are wrong. Find both!'; return changed(r, L(3, 4, 5, 5, 6, 6, 7, 8), i < 5 ? 1 : 2, i > 1, L(4, 4, 4, 5, 5, 6, 6, 6)); }
      if (m === 2) { say = i < 6 ? 'Two cards are mixed up. Swap them!' : 'Four cards are mixed up! Swap them back.'; return moved(r, L(3, 4, 5, 5, 6, 7, 7, 8), i > 2, i > 5); }
      if (m === 3) { say = L('One card too many! Take it out.', 'A card is missing. Where does it go?', 'One card too many! Take it out.', 'A card is missing. Where does it go?', 'Two cards too many!', 'Two cards are missing!', 'One too many, and one missing!', 'Two are missing, and one is extra!'); return counted(r, L(3, 4, 5, 5, 5, 6, 6, 7), L(1, 0, 1, 0, 2, 0, 1, 1), L(0, 1, 0, 1, 0, 2, 1, 2), L(4, 4, 4, 5, 5, 6, 6, 6)); }
      if (m === 4) { const n = L(2, 3, 3, 3, 3, 4, 3, 3), wn = L(1, 1, 0, 1, 0, 1, 1, 1), wb = L(0, 0, 1, 0, 1, 0, 1, 1); say = wn && wb ? 'The number and the loop are both wrong!' : wn ? 'How many times should it repeat?' : 'Look inside the loop. One card is wrong.'; return looped(r, L(2, 2, 2, 3, 3, 2, 2, 3), n, L(0, 0, 0, 0, 1, 1, 1, 1), L(0, 1, 1, 1, 1, 2, 1, 1), wn, wb, 0, L(0, 0, 4, 0, 5, 0, 5, 6)); }
      if (m === 5) { say = L('One arrow is wrong. Get the cake to the table!', 'One arrow is wrong. Fix it!', 'One arrow is wrong. Fix it!', 'One arrow too many! Take it out.', 'An arrow is missing. Where does it go?', 'Pick up the cherry too. One arrow is wrong.', 'Two arrows are wrong!', 'Get both cherries. Two arrows are wrong!'); return lost(r, L(4, 4, 5, 5, 5, 5, 6, 6), L(3, 3, 3, 4, 4, 4, 4, 5), L(2, 3, 4, 5, 5, 4, 7, 8), L(0, 0, 0, 0, 0, 1, 0, 2), L(3, 4, 5, 5, 5, 6, 7, 8), L(4, 5, 6, 7, 7, 8, 9, 10), L(1, 1, 1, 0, 0, 1, 2, 2), L(0, 0, 0, 1, 0, 0, 0, 0), L(0, 0, 0, 0, 1, 0, 0, 0)); }
      say = L('Two cards are wrong. Find both!', 'Two arrows are wrong. Save the cake!', 'Check the loop. Two bugs!', 'So mixed up! Swap them back.', 'Two bugs! Change, add or take out.', 'This loop walks! Two bugs.', 'Three bugs in one cake!', 'Two bugs. And get both cherries!');
      if (i === 0) return changed(r, 7, 2, true, 6); if (i === 1) return lost(r, 6, 4, 6, 0, 7, 9, 2, 0, 0); if (i === 2) return looped(r, 2, 4, 1, 1, 1, 1, 0, 6); if (i === 3) return moved(r, 8, true, true); if (i === 4) { const c = r.int(0, 1); return counted(r, 6, c, 1 - c, 6, 1); }
      if (i === 5) return lostLoop(r, r.int(2, 3), 3, 1, r.int(0, 1), 1, 1); if (i === 6) return looped(r, 3, 3, 1, 1, 1, 1, 1, 6); return lost(r, 6, 5, 9, 2, 8, 11, 1, 1, 0) || lost(r, 6, 5, 9, 2, 8, 11, 1, 0, 1);
    });
    p.say = say; p.bugs = plan(p.bug, p.sol, p.tools).length;
    p.why = p.kind === 'walk' ? 'The cake is safe! You checked every arrow.' : p.sol.n ? 'You checked the number and the inside!' : p.tools[0] === 'move' ? 'Same cards, right order!' : p.tools.includes('cut') ? 'Just the right cards. Not one more!' : 'You found the wrong step and fixed it!';
    p.hints = ['Step through it. Stop when it looks wrong.', 'Look at the glowing card.']; return p;
  };

  /* ---------- food, drawn as round slices. The bottom middle is 0,0 and it goes up to -h ---------- */
  const H = [44, 44, 44, 16, 22, 18, 44, 60, 50], arc = x => 15 * Math.sqrt(Math.max(0, 1 - (x / 102) ** 2));
  const edge = (n, f) => { let d = ''; for (let k = 0; k < n; k++) { const a = 102 - 204 * k / n, b = 102 - 204 * (k + 1) / n, m = (a + b) / 2, deep = arc(m) + f(k); d += `C${a} ${deep + 5} ${b} ${deep + 5} ${b} ${arc(b)}`; } return d; };
  const sponge = (side, top, dots, mark) => `<path d="M-100-44V0A100 15 0 0 0 100 0V-44Z" fill="${side}"/><ellipse cy="-44" rx="100" ry="15" fill="${top}"/><path d="M-84-20V-8" stroke="#fff" stroke-width="8" opacity=".5"/><g fill="${dots}" stroke="none">${[[-52, -8], [-22, 0], [14, -12], [46, -2], [74, -16], [-2, -20], [-66, -20], [40, -22]].map(([x, y]) => mark(x, y)).join('')}</g>`;
  const icing = (h, side, top, n, f) => `<path d="M-102 ${-h}V0H102V${-h}Z" fill="${side}" stroke="none"/><path d="M-102 ${-h}V0M102 ${-h}V0" /><path d="M102 0${edge(n, f)}Z" fill="${side}"/><path d="M-101-1H101" stroke="${side}" stroke-width="7"/><ellipse cy="${-h}" rx="102" ry="15" fill="${top}"/>`;
  const ART = [
    () => sponge('#FFD98F', '#FFECC0', '#DFA24A', (x, y) => `<circle cx="${x}" cy="${y}" r="3.5"/>`), () => sponge('#8F5133', '#AE6C48', '#5A2E1A', (x, y) => `<path d="M${x - 6} ${y + 4}l6-10 6 10Z"/>`), () => sponge('#FF93B8', '#FFBFD5', '#D93B74', (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.8" ry="5" transform="rotate(20 ${x} ${y})"/>`),
    () => icing(16, '#E0304E', '#F4637A', 5, k => k % 2 ? 30 : 9), () => icing(22, '#FFFDF4', '#FFFFFF', 9, () => 13), () => icing(18, '#5FCFAB', '#A6ECD5', 11, k => k % 3 === 1 ? 34 : k % 3 ? 5 : 14),
    () => `<path d="M4-34C6-56 18-62 30-62" fill="none"/><circle cy="-17" r="21" fill="#E0304E"/><path d="M-10-20q2-8 9-9" stroke="#fff" fill="none"/>`, () => `<path d="M-9 0V-42H9V0Z" fill="#6FB6FF"/><path d="M-9-10 9-22M-9-26 9-38" stroke="#fff" stroke-width="6"/><path d="M-9 0V-42H9V0Z" fill="none"/><path d="M0-42v-6"/><path d="M0-76c10 10 10 24 0 28-10-4-10-18 0-28Z" fill="#FFB52E"/>`, () => `<path d="M0-54 9-35l21 3-15 14 4 21L0-7l-19 10 4-21-15-14 21-3Z" fill="#FFC93C"/><g fill="${INK}" stroke="none"><circle cx="-6" cy="-24" r="2.8"/><circle cx="6" cy="-24" r="2.8"/></g><path d="M-5-17q5 5 10 0" fill="none" stroke-width="3"/>`];
  const layer = v => ({ h: H[v], svg: `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${ART[v]()}</g>` });
  const tall = l => l.reduce((s, v) => s + H[v], 0);
  /* a whole cake as svg groups, bottom first */
  const stack = l => { let y = 0; return l.map((v, i) => { const q = layer(v), s = `<g class="layer" data-i="${i}" transform="translate(0 ${y})"><g class="li">${q.svg}</g></g>`; y -= q.h; return s; }).join(''); };
  K.food = v => `<svg viewBox="${v < 3 ? '-72 -66 144 88' : v < 6 ? '-72 -46 144 84' : v === 6 ? '-44 -70 88 80' : v === 7 ? '-44 -82 88 90' : '-44 -62 88 74'}" class="food" aria-hidden="true">${v < 6 ? `<g transform="scale(.64 1)">${layer(v).svg}</g>` : layer(v).svg}</svg>`;
  K.cakeArt = stack;
  const kitchen = '<path d="M-300 410h1500v140H-300Z" fill="#FF9FC0"/><path d="M-300 410h1500v24H-300Z" fill="#FFC3D7"/>', panel = inner => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round">${inner}</g></svg>`, put = (l, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="130" ry="20" fill="#fff" stroke-width="6"/>${stack(l)}</g>`;
  const pcs = l => l.map(v => `<span class="chipf">${v in ARROW ? K.arrow(v) : K.food(v)}</span>`).join('');
  K.apps.app5 = {
    id: 'app5', dir: 'app5-bug-bakery', name: 'Bug Bakery', hat: 'chef', badge: 'Bug Catcher!', idea: 'Debugging: find it, fix it', make, trace, flat, check, plan, apply, copy, plain, nameOf, NAME, layer, tall, stack,
    comic: [
      { bg: '#C9F0E4', text: 'The bakery is open. So many cakes to make!', art: K => panel(`${kitchen}${put([0, 3, 0, 4, 6], 690, 405, 1)}${K.coo({ hat: 'chef', mood: 'cheer', at: 'x="270" y="172" width="216" height="260"' })}`) },
      { bg: '#FFD9E6', text: 'Oh no! Glitch mixed up the recipes.', art: K => panel(`${kitchen}${put([0, 6, 1, 3, 2], 630, 405, 1.1)}${K.glitch({ at: 'x="540" y="70" width="180" height="180"' })}${K.coo({ hat: 'chef', mood: 'oops', at: 'x="200" y="178" width="216" height="260"' })}`) },
      { bg: '#C9F0E4', text: 'Go step by step. Find the bug. Fix it!', art: K => panel(`${kitchen}${put([1, 4, 1, 8], 650, 405, 1.1)}${K.coo({ hat: 'chef', mood: 'happy', at: 'x="240" y="172" width="216" height="260"' })}`) }],
    missions: [
      { name: 'Wrong Card', skill: 'Find one wrong step and change it', cheer: 'Bug caught!', pic: K => K.food(2), rule: { title: 'That is debugging!', text: 'Go one step at a time. Stop at the first wrong step.', pic: () => `${pcs([0, 3])}<span class="ring3">${pcs([6])}</span>${pcs([0])}` } },
      { name: 'Mixed Up', skill: 'Put steps back in the right order', cheer: 'All in order!', pic: K => K.icon.again, rule: { title: 'Order matters!', text: 'Same cards, but a new order makes a new cake.', pic: () => `${pcs([0, 6])}<b class="big">≠</b>${pcs([6, 0])}` } },
      { name: 'Count the Cards', skill: 'Spot an extra step or a missing step', cheer: 'Just right!', pic: () => '<b class="times">+1</b>', rule: { title: 'Not one more, not one less!', text: 'A step can be missing. A step can be extra.', pic: () => `${pcs([0, 3])}<b class="big">?</b>${pcs([6])}` } },
      { name: 'Loop Bugs', skill: 'Fix the number or the cards in a loop', cheer: 'Loop fixed!', pic: () => '<b class="times">×2</b>', rule: { title: 'Check a loop twice!', text: 'Is the number right? Are the cards inside right?', pic: () => `<b class="big">Repeat 3</b><span class="ring3">${pcs([1, 4])}</span>` } },
      { name: 'Cake Trolley', skill: 'Fix the steps of a path', cheer: 'Cake delivered!', pic: K => K.arrow('R'), rule: { title: 'Walk it yourself!', text: 'Follow each arrow with your finger. Where does it go wrong?', pic: () => `${pcs(['R', 'R'])}<span class="ring3">${pcs(['U'])}</span>${pcs(['R'])}` } },
      { name: 'Glitch Party', boss: true, skill: 'Mixed challenge with two or three bugs', pic: K => K.glitch({}) }],
    opText(o) { const at = { a: 'step', b: 'loop card', z: 'end card' }[o.s] + ' ' + (o.i + 1); return o.t === 'n' ? `Repeat ${o.to} times` : o.t === 'set' ? `Change ${at} from ${nameOf(o.old)} to ${nameOf(o.v)}` : o.t === 'cut' ? `Take out ${at} (${nameOf(o.old)})` : o.t === 'add' ? `Add ${nameOf(o.v)} as ${at}` : `Swap step ${o.i + 1} (${nameOf(o.v)}) with step ${o.j + 1} (${nameOf(o.w)})`; },
    describe(p) {
      const n = l => l.map(nameOf).join(', '), rec = q => q.n ? `${q.a.length ? n(q.a) + ', then ' : ''}repeat ${q.n}: [${n(q.b)}]${q.z.length ? `, then ${n(q.z)}` : ''}` : n(q.a); let q = p.bug; const ops = []; for (let k = 0; k < 12; k++) { const o = plan(q, p.sol, p.tools)[0]; if (!o) break; ops.push(this.opText(o)); q = apply(q, o); }
      const pos = s => { const [x, y] = Array.isArray(s) ? s : s.split(','); return `column ${+x + 1}, row ${+y + 1}`; };
      return { q: p.kind === 'walk' ? `Floor ${p.board.w} across, ${p.board.h} down. The trolley starts at ${pos(p.board.start)} and the table is at ${pos(p.board.goal)}.${p.board.letters.length ? ` Pick up: ${p.board.letters.map(pos).join('; ')}.` : ''} Blocked: ${p.board.gaps.map(pos).join('; ') || 'none'}. Broken program: ${rec(p.bug)}.` : `Ordered cake, from the bottom up: ${n(p.want)}. Broken recipe: ${rec(p.bug)}.`, a: ops.join('. ') + '.', why: `Fixed: ${rec(p.sol)}. ${p.kind === 'walk' ? 'Any fix that gets the cake to the table is accepted.' : 'Bake one step at a time beside the order. The first layer that does not match shows where the bug is.'}` };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
