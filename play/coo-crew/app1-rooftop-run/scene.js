/* Rooftop Run: the rooftops, the hops and the falls. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = K.INK, A = K.audio, el = K.el;
  const TOPS = [['#E58A5C', '#B5552F'], ['#4DB5AD', '#2B7C78'], ['#EDBE5B', '#BD8526'], ['#A984C2', '#744F8A'], ['#F3E0BD', '#C9A877']];
  const HOME = `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M22 38h56v38H22Z" fill="#fff"/><path d="M12 42 50 6l38 36Z" fill="#F2584B"/><path d="M40 76V58a10 10 0 0 1 20 0v18Z" fill="#7A4A2A"/><path d="M50 36c-10-8-4-15 0-10 4-5 10 2 0 10Z" fill="#fff"/></g>`;
  const CAT = `<g class="cat" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M18 62c0-24 20-34 40-32 22 2 30 16 28 30-2 14-66 16-68 2Z" fill="#5B5470"/><path d="M80 62c12 2 12 14-4 12-16-2-28 2-40-2" fill="none" stroke-width="9"/><path d="M80 62c12 2 12 14-4 12-16-2-28 2-40-2" fill="none" stroke="#5B5470" stroke-width="4"/><path d="M14 58 12 38l11 7h12l10-7-1 20c0 14-30 14-30 0Z" fill="#746C8C"/><path class="nap" d="M19 56q4 4 7 0M32 56q4 4 7 0" fill="none" stroke-width="3"/><g class="wake" fill="#FFD23F" stroke-width="3"><circle cx="22" cy="55" r="4.5"/><circle cx="36" cy="55" r="4.5"/></g></g>`;
  const MAIL = `<g transform="translate(16 12) scale(1.06)">${K.envelope('#fff')}</g>`;

  function Board(host, b) {
    const M = 20, P = 88, W = b.w * 100 + M * 2, H = b.h * P + M * 2 + 42, r = K.rng('look' + b.w + b.gaps.join() + b.start);
    host.innerHTML = `<div class="skyline" aria-hidden="true"></div><svg class="roofs" viewBox="0 0 ${W} ${H}" role="group" aria-label="Rooftops, ${b.w} across and ${b.h} down"><g id="city"></g><g id="dots"></g><g id="who"></g></svg>`;
    const svg = host.querySelector('svg'), city = host.querySelector('#city'), dots = host.querySelector('#dots'), who = host.querySelector('#who'), X = x => M + x * 100 + 50, Y = y => M + 34 + y * P + 34;
    const looks = {}, look = k => looks[k] || (looks[k] = { c: r.int(0, 4), d: r.int(0, 6) });
    const me = { x: b.start[0], y: b.start[1], face: b.face || 'R', got: [] };
    function drawCity() {
      let s = `<rect x="${M - 14}" y="${M + 14}" width="${b.w * 100 + 28}" height="${b.h * P + 38}" rx="22" fill="#3D5F78" stroke="${INK}" stroke-width="6"/>`;
      for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
        const k = x + ',' + y, l = look(k), px = M + x * 100, py = M + 34 + y * P, goal = b.goal && b.goal.join() === k && !b.secret;
        if (b.gaps.includes(k)) { s += `<g class="roof gap" data-k="${k}" tabindex="-1"><rect x="${px}" y="${py - 4}" width="100" height="${P}" fill="#3D5F78"/><path d="M${px + 50} ${py + 6}v74" stroke="#fff" stroke-width="4" stroke-dasharray="12 12" opacity=".45"/>${l.d % 3 === 0 ? `<g stroke="${INK}" stroke-width="2.5"><rect x="${px + 62}" y="${py + 26}" width="17" height="30" rx="5" fill="#FFD23F"/><path d="M${px + 65} ${py + 34}h11v7h-11Z" fill="#BDEBFA"/></g>` : l.d % 3 === 1 ? `<g stroke="${INK}" stroke-width="2.5"><circle cx="${px + 24}" cy="${py + 34}" r="10" fill="#4CB36B"/><circle cx="${px + 78}" cy="${py + 60}" r="10" fill="#4CB36B"/></g>` : ''}</g>`; continue; }
        const [t, f] = TOPS[l.c]; s += `<g class="roof" data-k="${k}"><path d="M${px + 5} ${py + 52}h90v28a6 6 0 0 1-6 6H${px + 11}a6 6 0 0 1-6-6Z" fill="${f}" stroke="${INK}" stroke-width="4"/>${[0, 1, 2].map(j => `<rect x="${px + 17 + j * 25}" y="${py + 68}" width="15" height="13" rx="2.5" fill="${(l.d + j) % 3 ? '#FFE9A8' : '#7D5136'}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
          <rect class="lid" x="${px + 2}" y="${py - 6}" width="96" height="68" rx="11" fill="${t}" stroke="${INK}" stroke-width="4.5"/><path d="M${px + 13} ${py + 3}h52" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>${l.d === 1 ? `<path d="M${px + 74} ${py + 8}h14v12H${px + 74}Z" fill="#fff" opacity=".45"/>` : l.d === 2 ? `<circle cx="${px + 84}" cy="${py + 48}" r="6" fill="${f}"/>` : l.d === 3 ? `<path d="M${px + 12} ${py + 50}h20M${px + 12} ${py + 42}h12" stroke="${f}" stroke-width="4" stroke-linecap="round"/>` : ''}
          ${goal ? `<g class="homep" transform="translate(${px} ${py - 22})">${HOME}</g>` : ''}${b.cats.includes(k) ? `<g transform="translate(${px} ${py - 22})">${CAT}</g>` : ''}${b.letters.includes(k) ? `<g class="mail" data-mail="${k}" transform="translate(${px} ${py - 14}) ">${MAIL}</g>` : ''}</g>`;
      }
      city.innerHTML = s;
    }
    who.innerHTML = `<ellipse id="shade" rx="28" ry="9" fill="${INK}" opacity=".3"/><g id="face"><path d="M44-9 66 0 44 9Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g><g id="bird">${K.coo({ hat: 'goggles', bag: 1, at: 'x="-42" y="-86" width="84" height="101"' })}</g>`;
    const bird = who.querySelector('#bird'), shade = who.querySelector('#shade'), nose = who.querySelector('#face'), ANG = { R: 0, D: 90, L: 180, U: 270 };
    let ang = ANG[me.face];
    const pose = (px, py, up = 0, sx = 1, sy = 1, rot = 0, a = ang) => { bird.setAttribute('transform', `translate(${px} ${py - up}) rotate(${rot}) scale(${sx * (me.face === 'L' ? -1 : 1)} ${sy})`); shade.setAttribute('transform', `translate(${px} ${py + 8}) scale(${1 - up / 160})`); nose.style.display = b.rel ? '' : 'none'; nose.setAttribute('transform', `translate(${px} ${py - 8}) rotate(${a}) `); };
    const mood = m => { bird.querySelector('.coo').dataset.mood = m; };
    drawCity(); pose(X(me.x), Y(me.y));
    return {
      svg, me, X, Y, mood, drawCity, roof: k => city.querySelector(`[data-k="${k}"]`), roofs: () => [...city.querySelectorAll('.roof')],
      place(x, y, face) { me.x = x; me.y = y; me.face = face || me.face; me.got = []; ang = ANG[me.face]; city.querySelectorAll('.mail').forEach(m => { m.style.display = ''; }); pose(X(x), Y(y)); mood('idle'); shade.style.opacity = ''; },
      async hop(x, y, face, n) {
        const x0 = X(me.x), y0 = Y(me.y), x1 = X(x), y1 = Y(y); me.face = face; ang = ANG[face]; A.note(n); await K.tween(90, t => pose(x0, y0, 0, 1 + .14 * t, 1 - .18 * t));
        await K.tween(300, t => pose(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.sin(t * Math.PI) * 52, .95, 1.08), 'line'); me.x = x; me.y = y; const rf = this.roof(x + ',' + y); if (rf) K.pop(rf, 'land', 300);
        await K.tween(110, t => pose(x1, y1, 0, 1 + .16 * (1 - t), 1 - .2 * (1 - t))); const k = x + ',' + y;
        if (b.letters.includes(k) && !me.got.includes(k)) { me.got.push(k); const m = city.querySelector(`[data-mail="${k}"]`); A.note(n + 4, .8); A.note(n + 6, .8, .08); if (m) { const px = M + x * 100, py = M + 20 + y * P; await K.tween(220, t => { m.setAttribute('transform', `translate(${px + 24 * t} ${py - 40 * t}) scale(${1 - .5 * t})`); }); m.style.display = 'none'; m.setAttribute('transform', `translate(${px} ${py})`); } }
      },
      async spin(to, by, n) { A.note(n); A.tick(); const a0 = ang, a1 = a0 + by * 90; me.face = to; await K.tween(260, t => { ang = a0 + (a1 - a0) * t; pose(X(me.x), Y(me.y), Math.sin(t * Math.PI) * 14, 1, 1, by * 16 * Math.sin(t * Math.PI)); }, 'inout'); ang = ANG[to]; pose(X(me.x), Y(me.y)); },
      async fall(to, kind) {
        const x0 = X(me.x), y0 = Y(me.y), x1 = x0 + (X(to.x) - x0) * (kind === 'cat' ? .55 : 1), y1 = y0 + (Y(to.y) - y0) * (kind === 'cat' ? .55 : 1); mood('oops');
        await K.tween(280, t => pose(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.sin(t * Math.PI * .8) * 50), 'line');
        if (kind === 'cat') { const c = this.roof(to.x + ',' + to.y); c.classList.add('awake'); A.thud(); await K.wait(420); await K.tween(260, t => pose(x1 + (x0 - x1) * t, y1 + (y0 - y1) * t, Math.sin(t * Math.PI) * 40, 1, 1, -30 * (1 - t)), 'line'); await K.wait(420); c.classList.remove('awake'); }
        else { shade.style.opacity = 0; A.whoosh(false); await K.tween(420, t => pose(x1, y1 + 26 * t, 0, 1 - .72 * t, 1 - .72 * t, 260 * t), 'in'); await K.wait(160); A.whoosh(true); await K.tween(520, t => pose(x1 + (x0 - x1) * t, y1 + (y0 - y1) * t, Math.sin(t * Math.PI) * 90, .4 + .6 * t, .4 + .6 * t, 0), 'inout'); shade.style.opacity = ''; }
        mood('idle');
      },
      trail(cells, cls = '') { dots.innerHTML = cells.map((c, i) => i ? `<circle class="${cls}" cx="${X(c.x)}" cy="${Y(c.y) - 12}" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/>` : '').join('') + cells.slice(1).map((c, i) => `<circle cx="${(X(c.x) + X(cells[i].x)) / 2}" cy="${(Y(c.y) + Y(cells[i].y)) / 2 - 12}" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join(''); },
      glow(k) { city.querySelectorAll('.glow').forEach(g => g.classList.remove('glow')); if (k) { const g = this.roof(k); if (g) g.classList.add('glow'); } }
    };
  }

  /* play a program on the board; returns what K.walk found */
  async function run(bd, b, prog, light, alive, upTo = 99) {
    const w = K.walk(b, prog); bd.place(b.start[0], b.start[1], b.face || 'R'); bd.trail([]); bd.glow(); await K.wait(180); let j = 1;
    for (let i = 0; i < prog.length && i < upTo; i++) {
      if (!alive()) return null; light(i); if (w.bad && w.at === i) { await bd.fall(w.to, w.bad); return w; }
      const s = w.path[j++]; if (s.turn) await bd.spin(s.face, s.turn === 'TL' ? -1 : 1, 2 + (i % 8)); else await bd.hop(s.x, s.y, s.face, 2 + (i % 8)); await K.wait(70);
    }
    light(-1); return w;
  }
  const keys = b => b.rel ? ['TL', 'F', 'TR'] : ['U', 'L', 'R', 'D'];
  const mirror = l => l.map(c => ({ L: 'R', R: 'L', TL: 'TR', TR: 'TL' })[c] || c);
  const oopsText = w => ({ gap: `Card ${w.at + 1} hops into a gap.`, edge: `Card ${w.at + 1} hops off the roof.`, cat: `Card ${w.at + 1} wakes the cat!` })[w.bad];

  function mount(p, c) {
    const bd = Board(c.stage, p); if (p.kind === 'trace') return trace(p, c, bd);
    const alive = () => c.alive, tray = K.tray(c.panel, { max: p.max, keys: keys(p), can: () => !c.busy && !c.over, before: p.live ? live : null, onChange: l => { bd.trail([]); bd.glow(); c.ready(l.length > 0 && !p.live); if (!p.live) { bd.place(p.start[0], p.start[1], p.face || 'R'); } if (bd.up) c.changed(); } });
    bd.up = true; if (p.budget) c.panel.classList.add('tight');
    /* the very first puzzle: every tap moves Coo straight away, and the cards pile up as a program */
    function live(card) { const w = K.walk(p, tray.list.concat(card)); if (w.bad) { A.soft(); K.pop(tray.keyFor(card), 'wiggle', 600); c.say('No roof there!', 'think', true); return false; } setTimeout(async () => { c.lock(true); const s = w.path[w.path.length - 1]; await bd.hop(s.x, s.y, s.face, 2 + tray.list.length); if (!c.alive) return; if (w.end.join() === p.goal.join()) { c.say('Home! Now watch your cards.', 'happy'); await K.wait(900); if (!c.alive) return; await run(bd, p, tray.list, i => tray.light(i), alive); if (!c.alive) return; bd.mood('cheer'); c.win(); } else { c.lock(false); c.changed(); } }); return true; }
    const good = () => { for (let n = tray.list.length; n >= 0; n--) { const w = K.walk(p, tray.list.slice(0, n)); if (!w.bad) { const e = w.path[w.path.length - 1], left = K.route(p, { x: e.x, y: e.y, face: e.face, got: w.got }); if (left && n + left.length <= p.max) return { n, e, left }; } } };
    async function go() {
      const l = tray.list.slice(); c.lock(true); bd.mood('idle'); const w = await run(bd, p, l, i => tray.light(i), alive); if (!w || !c.alive) return;
      const home = w.end.join() === p.goal.join(), all = w.got.length === p.letters.length;
      if (!w.bad && home && all) { bd.mood('cheer'); tray.clear(); return c.win(); }
      const swap = K.walk(p, mirror(l)), mix = !swap.bad && swap.end.join() === p.goal.join() && l.some(x => mirror([x])[0] !== x); let msg, tag, at = -1;
      if (w.bad) { at = w.at; msg = oopsText(w); tag = mix ? 'Mixed up left and right' : { gap: 'Hopped into a gap', edge: 'Hopped off the roofs', cat: 'Hopped onto the cat' }[w.bad]; }
      else if (home) { msg = p.letters.length - w.got.length > 1 ? 'Home! But some mail is still out there.' : 'Home! But one letter is still out there.'; tag = 'Missed a letter'; }
      else { const past = w.path.slice(0, -1).some(s => s.x === p.goal[0] && s.y === p.goal[1]); msg = past ? 'Coo hopped past home!' : mix ? 'Look at your left and right cards.' : 'Coo stopped here. What comes next?'; tag = past ? 'Went past home' : mix ? 'Mixed up left and right' : 'Stopped too soon or in the wrong place'; bd.mood('think'); }
      c.miss({ msg, tag, ans: l.map(x => K.cardName[x]).join(', ') }); if (at >= 0) { tray.clear(); const cd = tray.card(at); if (cd) cd.classList.add('oops'); }
    }
    return {
      startReady: false, goLabel: p.live ? null : 'Go!', go, key: tray.key, reset() { tray.set([]); bd.place(p.start[0], p.start[1], p.face || 'R'); bd.trail([]); bd.glow(); },
      point() { const g = good(); if (g.n < tray.list.length) return tray.undo; return g.left.length ? tray.keyFor(g.left[0]) : 'go'; },
      hint(n) {
        const g = good(), cells = [{ x: g.e.x, y: g.e.y }]; K.walk({ ...p, start: [g.e.x, g.e.y], face: g.e.face }, g.left).path.slice(1).forEach(s => { if (!s.turn) cells.push(s); });
        if (g.n < tray.list.length) { const cd = tray.card(g.n); if (cd) cd.classList.add('oops'); }
        if (n === 1) { if (cells[1]) bd.glow(cells[1].x + ',' + cells[1].y); return g.n < tray.list.length ? `Look at card ${g.n + 1}.` : p.rel && g.left[0] !== 'F' ? 'Turn to the glowing roof first.' : 'Hop to the glowing roof next.'; }
        bd.trail(cells); return g.n < tray.list.length ? `Card ${g.n + 1} is wrong. Follow the dots.` : 'Follow the dots.';
      },
      async solve() { const keep = tray.list.slice(); bd.trail([]); bd.glow(); tray.set(p.sol); await K.wait(300); await run(bd, p, p.sol, i => tray.light(i), alive); void keep; },
      async auto() { tray.set([]); for (const x of p.sol) { tray.keyFor(x).click(); for (let i = 0; p.live && i < 400 && (c.busy || i < 1) && !c.over; i++) await new Promise(r => setTimeout(r, 2)); } if (!p.live) K.$('#go').click(); },
      wrong() { if (p.live) return false; tray.set([p.sol[0] === 'U' ? 'D' : p.sol[0] === 'F' ? 'TL' : p.sol[0]].slice(0, 1)); K.$('#go').click(); return true; }
    };
  }

  /* read a program and say where Coo will stop */
  function trace(p, c, bd) {
    p.secret = true; bd.drawCity(); const alive = () => c.alive; let part = 0;
    c.panel.append(el(`<div class="tray read" style="--cols:${p.prog.length > 6 ? 5 : 4}">${p.prog.map((x, i) => `<div class="slot"><span class="pcard" data-i="${i}" style="--c:${K.cardHue[x]}" role="img" aria-label="Card ${i + 1}: ${K.cardName[x]}">${K.arrow(x)}</span></div>`).join('')}</div>`));
    const light = i => c.panel.querySelectorAll('.pcard').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('did', k < i); });
    const bind = () => bd.roofs().forEach(r => { if (r.classList.contains('gap')) return; r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); r.setAttribute('aria-label', 'Roof, column ' + (+r.dataset.k.split(',')[0] + 1) + ', row ' + (+r.dataset.k.split(',')[1] + 1)); r.classList.add('pick'); r.onclick = () => guess(r.dataset.k); r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); guess(r.dataset.k); } }; }); bind();
    async function guess(k) {
      if (c.busy || c.over) return; c.lock(true); const r = bd.roof(k); bd.glow(k); A.snap(); r.classList.add('flag'); await K.wait(350); if (!c.alive) return;
      const ok = k === p.goal.join(); const path = K.walk(p, p.prog).path;
      if (ok) { await run(bd, p, p.prog, light, alive); if (!c.alive) return; bd.mood('cheer'); light(-1); return c.win(); }
      const seen = path.findIndex(s => s.x + ',' + s.y === k), m = K.walk({ ...p, gaps: [], cats: [] }, mirror(p.prog)), mix = !m.bad && m.end.join() === k;
      await run(bd, p, p.prog, light, alive, 1); if (!c.alive) return; light(-1); r.classList.remove('flag'); bd.glow();
      c.miss({ msg: mix ? 'Check left and right. Start from Coo.' : seen > 0 ? 'Coo is there for a bit. Then what?' : 'Watch card 1. Now you do the rest.', tag: mix ? 'Mixed up left and right' : seen > 0 ? 'Stopped reading too early' : 'Lost the place while reading', ans: `column ${+k[0] + 1}, row ${+k[2] + 1}` });
    }
    return {
      goLabel: null, noReset: true, reset() { bd.place(p.start[0], p.start[1], p.face || 'R'); light(-1); bd.glow(); bd.trail([]); }, point: () => bd.roof(p.goal.join()),
      hint(n) { part = n === 1 ? Math.max(1, Math.floor(p.prog.length / 3)) : Math.max(1, p.prog.length - (p.prog.length > 5 ? 2 : 1)); c.lock(true); run(bd, p, p.prog, light, alive, part).then(() => { if (!c.alive) return; light(part); c.lock(false); }); return n === 1 ? 'Coo did some cards. You do the rest.' : 'Just a little bit more to go.'; },
      async solve() { await run(bd, p, p.prog, light, alive); }, async auto() { bd.roof(p.goal.join()).onclick(); }, wrong() { const r = bd.roofs().find(x => x.onclick && x.dataset.k !== p.goal.join()); r.onclick(); return true; }
    };
  }

  /* build your own rooftops, then find the shortest program */
  function sandbox(host, c) {
    const b = { w: 6, h: 4, start: [0, 3], goal: [5, 0], gaps: ['2,3', '2,2', '4,1'], cats: ['3,1'], letters: ['1,0'] }; let tool = 'gap';
    host.innerHTML = `<div class="mk"><div class="mkstage"></div><div class="mkside"><p class="mksay">Pick a tool. Tap a roof.</p><div class="tools">${[['gap', 'Gap', `<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="6" fill="#3D5F78" stroke="${INK}" stroke-width="3"/><path d="M20 8v24" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/></svg>`], ['cat', 'Cat', `<svg viewBox="0 20 100 70">${CAT}</svg>`], ['mail', 'Mail', `<svg viewBox="4 10 90 60">${MAIL}</svg>`], ['home', 'Home', `<svg viewBox="4 0 92 82">${HOME}</svg>`]].map(([k, n, s]) => `<button class="tool ${k === tool ? 'on' : ''}" data-t="${k}">${s}<b>${n}</b></button>`).join('')}</div><div class="mkprog"></div><div class="row"><button class="btn go mkgo">${K.icon.play} Go!</button></div></div></div>`;
    const say = t => { host.querySelector('.mksay').textContent = t; A.speak(t); }, bd = Board(host.querySelector('.mkstage'), b); let busy = false;
    const tray = K.tray(host.querySelector('.mkprog'), { max: 14, keys: ['U', 'L', 'R', 'D'], can: () => !busy, onChange: () => { bd.trail([]); bd.place(...b.start, 'R'); } });
    host.querySelectorAll('.tool').forEach(t => { t.onclick = () => { tool = t.dataset.t; host.querySelectorAll('.tool').forEach(x => x.classList.toggle('on', x === t)); A.tick(); }; });
    bd.svg.addEventListener('click', e => {
      const r = e.target.closest('.roof'); if (!r || busy) return; const k = r.dataset.k; if (k === b.start.join() || (k === b.goal.join() && tool !== 'home')) return; const had = { gap: b.gaps, cat: b.cats, mail: b.letters }[tool]; const was = had && had.includes(k);
      b.gaps = b.gaps.filter(x => x !== k); b.cats = b.cats.filter(x => x !== k); b.letters = b.letters.filter(x => x !== k); if (tool === 'home') b.goal = k.split(',').map(Number); else if (!was) ({ gap: b.gaps, cat: b.cats, mail: b.letters })[tool].push(k);
      A.pop(+k[0]); bd.drawCity(); bd.place(...b.start, 'R'); const w = K.route(b); say(w ? 'Good city! Can you get home?' : 'Oh no. There is no way home!');
    });
    async function go() {
      if (busy) return; const best = K.route(b); if (!best) return say('There is no way home. Move something!'); if (!tray.list.length) return say('Add some cards first.'); busy = true; const l = tray.list.slice(), w = await run(bd, b, l, i => tray.light(i), () => c.alive); busy = false; if (!w || !c.alive) return; tray.clear();
      if (w.bad) return say(oopsText(w)); if (w.end.join() !== b.goal.join()) return say('Coo is not home yet.'); if (w.got.length < b.letters.length) return say('Home! But some mail is still out there.');
      A.win(3); K.confetti(); bd.mood('cheer'); say(l.length > best.length ? `Home with ${l.length} cards! Can you do it with ${best.length}?` : `${l.length} cards. No one can do it with fewer!`);
    }
    host.querySelector('.mkgo').onclick = go; return { key: tray.key, board: b, tray, go };
  }

  function cover() {
    const bl = (x, y, w, t, f, win = 3) => `<path d="M${x} ${y}h${w}v700H${x}Z" fill="${f}"/><path d="M${x - 16} ${y - 58}h${w + 32}v66H${x - 16}Z" fill="${t}"/><path d="M${x} ${y - 42}h${w * .45}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/><g fill="#FFE9A8">${Array.from({ length: win * 3 }, (_, k) => `<rect x="${x + 30 + (k % win) * (w - 50) / win}" y="${y + 48 + Math.floor(k / win) * 108}" width="46" height="66" rx="8"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><linearGradient id="dawn" x2="0" y2="1"><stop offset="0" stop-color="#FFD08A"/><stop offset=".6" stop-color="#FFB48A"/><stop offset="1" stop-color="#F58F86"/></linearGradient><pattern id="tone" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="4" fill="#F2584B" opacity=".22"/></pattern></defs>
      <rect y="-1200" width="1600" height="1202" fill="#FFD08A"/><rect width="1600" height="900" fill="url(#dawn)"/><circle cx="1330" cy="380" r="270" fill="#FFE9A0"/><path d="M0 0h1600v300L0 620Z" fill="url(#tone)"/>
      <g fill="#E98A7E">${[[0, 560, 150], [170, 610, 110], [300, 520, 170], [500, 600, 130], [660, 540, 150], [840, 610, 120], [980, 520, 130], [1130, 590, 100], [1500, 540, 100]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}v400H${x}Z"/>`).join('')}</g>
      <g stroke="${INK}" stroke-width="8" stroke-linejoin="round">${bl(-30, 790, 260, '#4DB5AD', '#2B7C78')}${bl(300, 800, 270, '#EDBE5B', '#BD8526')}${bl(640, 790, 250, '#A984C2', '#744F8A')}${bl(940, 770, 170, '#4DB5AD', '#2B7C78', 2)}${bl(1150, 742, 380, '#E58A5C', '#B5552F', 4)}
      <g transform="translate(1000 500) rotate(-14) scale(2.1)">${K.envelope('#fff')}</g><path d="M905 640q60-150 90-90" fill="none" stroke-dasharray="3 24" stroke-linecap="round"/></g>${K.coo({ hat: 'goggles', bag: 1, mood: 'happy', at: 'x="1150" y="230" width="378" height="454"' })}</svg>`;
  }
  K.scenes.app1 = { mount, sandbox, cover, slow: true, token: k => k === 'home' ? { html: `<i class="chip pic"><svg viewBox="4 0 92 82">${HOME}</svg></i>`, word: 'home' } : k === 'mail' ? { html: `<i class="chip pic"><svg viewBox="16 20 68 48">${MAIL}</svg></i>`, word: 'letter' } : null };
})(window);
