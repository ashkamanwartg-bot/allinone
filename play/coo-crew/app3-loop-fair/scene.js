/* Loop Fair: ropes of flags, the loop wheel and the tunes they make. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = K.INK, A = K.audio, el = K.el, NOTE = [2, 5, 4, 7, 9], NAME = ['red', 'yellow', 'blue', 'green', 'pink'];
  const spin = w => K.apps.app3.spin(w);

  /* ---------- the ropes: as many rows as it takes to draw the flags big ---------- */
  function Rope(host, n) {
    const box = el('<div class="ropes"></div>'); host.append(el('<div class="fairbg" aria-hidden="true"><svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice"><path d="M0 170Q300 70 620 150T1200 120V300H0Z" fill="#A9DB8E"/><g stroke="' + INK + '" stroke-width="6" stroke-linejoin="round">' + K.tent(70, 175, 120, 90, '#C2307A', '#FFF3DC') + K.tent(960, 165, 150, 110, '#2F7DE1', '#FFF3DC') + '</g><path d="M0 240Q400 190 800 235T1200 220V300H0Z" fill="#7CCB6B"/></svg></div>'), box);
    let pos = [], S = 60, svg, who; const g = { back: '', kids: [] };
    function plan() {
      const W = host.clientWidth || 900, H = host.clientHeight || 600; let best = null;
      for (let r = 1; r <= 5; r++) { const per = Math.ceil(n / r); if (r > 1 && n / r < 2) break; const s = Math.min((W - 56) / (per * 1.12), (H * .93) / (r * 1.6 + .42), 170); if (!best || s > best.s + .5) best = { r, per, s }; }
      const { r, per, s } = best; S = s; pos = []; const gapY = (H * .93 - s * .4) / r, paths = [];
      for (let q = 0; q < r; q++) { const k = Math.min(per, n - q * per), y0 = s * .66 + q * gapY, x0 = W / 2 - per * s * .56 - 8, x1 = W / 2 + per * s * .56 + 8, sag = Math.min(22, gapY * .1); paths.push(`<path d="M${x0} ${y0}Q${W / 2} ${y0 + sag * 2} ${x1} ${y0}" fill="none" stroke="${INK}" stroke-width="5"/><path d="M${x0} ${y0 - 14}v${Math.min(gapY, s * 1.3)}M${x1} ${y0 - 14}v${Math.min(gapY, s * 1.3)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${x0} ${y0 - 14}v${Math.min(gapY, s * 1.3)}M${x1} ${y0 - 14}v${Math.min(gapY, s * 1.3)}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 12"/><circle cx="${x0}" cy="${y0 - 14}" r="9" fill="#FFC629" stroke="${INK}" stroke-width="4"/><circle cx="${x1}" cy="${y0 - 14}" r="9" fill="#FFC629" stroke="${INK}" stroke-width="4"/>`); for (let i = 0; i < k; i++) { const x = W / 2 + (i - (per - 1) / 2) * s * 1.12, t = (x - x0) / (x1 - x0); pos.push({ x, y: y0 + sag * 4 * t * (1 - t), row: q }); } }
      box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Rope with ${n} places"><g class="marks"></g>${paths.join('')}<g class="hooks"></g><g class="ghosts"></g><g class="flags"></g><g class="who"></g></svg>`; svg = box.firstChild; who = svg.querySelector('.who'); who.innerHTML = K.coo({ hat: 'band', at: `x="${-S * .31}" y="${-S * .74}" width="${S * .62}" height="${S * .745}"` }); who.style.display = 'none';
    }
    const flagAt = (i, f, cls = '') => { const p = pos[i]; return `<g class="fl ${cls}" data-i="${i}" transform="translate(${p.x - S / 2} ${p.y - S * .05})"><g class="sw"><svg width="${S}" height="${S * 1.03}" viewBox="0 0 64 66" stroke="${INK}" stroke-width="4" stroke-linejoin="round">${K.flagArt(f)}</svg></g></g>`; };
    plan();
    return {
      get pos() { return pos; }, get S() { return S; }, get svg() { return svg; }, plan,
      ghosts(rope) { svg.querySelector('.ghosts').innerHTML = rope.map((f, i) => f === null ? '' : flagAt(i, f, 'gh')).join(''); },
      hooks(from = 0, mark = -1) { svg.querySelector('.hooks').innerHTML = pos.map((p, i) => i < from ? '' : `<g class="hook ${i === mark ? 'ask' : ''}"><path d="M${p.x} ${p.y}v${S * .14}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="${p.x}" cy="${p.y + S * .42}" r="${S * .27}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="${i === mark ? '' : '6 6'}"/><text x="${p.x}" y="${p.y + S * .44}" font-size="${S * .3}">${i + 1}</text></g>`).join(''); },
      full(rope) { svg.querySelector('.flags').innerHTML = rope.map((f, i) => flagAt(i, f)).join(''); },
      clear() { svg.querySelector('.flags').innerHTML = ''; who.style.display = 'none'; },
      groups(from, len, to, all) { let s = ''; for (let i = from; i < to; i++) { const g = Math.floor((i - from) / len), p = pos[i]; if (!all && g > 0) break; s += `<rect class="gr g${g % 2}${g ? '' : ' first'}" x="${p.x - S * .56}" y="${p.y - S * .16}" width="${S * 1.12}" height="${S * 1.3}"/>`; } svg.querySelector('.marks').innerHTML = s; },
      node: i => svg.querySelector(`.flags .fl[data-i="${i}"]`), hook: i => svg.querySelectorAll('.hook')[i],
      async hang(i, f, ms, ok = true) {
        const p = pos[Math.min(i, pos.length - 1)], over = i >= pos.length, x = p.x + (over ? S * .9 : 0); who.style.display = ''; const from = who._x === undefined ? { x: x - S, y: p.y } : { x: who._x, y: who._y }; await K.tween(ms * .5, t => { who._x = from.x + (x - from.x) * t; who._y = from.y + (p.y - from.y) * t; who.setAttribute('transform', `translate(${who._x} ${who._y - Math.sin(t * Math.PI) * S * .16})`); }, 'inout');
        if (over) return; svg.querySelector('.flags').insertAdjacentHTML('beforeend', flagAt(i, f, ok ? 'pop' : 'pop bad')); A.note(NOTE[f], .8); await K.wait(ms * .5);
      },
      start() { who._x = undefined; }, mood(m) { who.querySelector('.coo').dataset.mood = m; },
      async drop(i) { const n = this.node(i); if (!n) return; const p = pos[i]; await K.tween(480, t => n.setAttribute('transform', `translate(${p.x - S / 2 + 20 * t} ${p.y - S * .05 + S * 2.2 * t * t}) rotate(${70 * t})`), 'line'); n.remove(); }
    };
  }

  /* ---------- the loop wheel ---------- */
  function Wheel(host, p, w, o) {
    const lock = p.kind === 'count' || (p.kind === 'nest' && !p.open), B = w.body.length, nest = !!w.inner;
    const slot = (zone, i, f, extra = '') => `<button class="ws ${f === null ? '' : 'has'} ${extra}" data-z="${zone}" data-i="${i}" ${lock ? 'disabled' : ''} aria-label="${zone === 'body' ? 'Loop' : zone === 'pre' ? 'Start' : 'End'} place ${i + 1}: ${f === null ? 'empty' : NAME[f]}">${f === null ? '' : K.flag(f)}${extra.includes('inner') ? `<em>×${w.inner.k}</em>` : ''}</button>`;
    const box = el(`<div class="loopbox ${lock ? 'lock' : ''}"><div class="ends"></div><div class="lrow"><div class="lw"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFF" stroke="${INK}" stroke-width="5"/><path d="M100 26a74 74 0 1 1-52 22" fill="none" stroke="#FFD7E8" stroke-width="15" stroke-linecap="round"/><path d="M34 34l28 4-8 25Z" fill="#FFD7E8"/></svg><div class="hub"><b></b></div></div><div class="steps"></div></div><div class="pal">${lock ? '' : [0, 1, 2, 3, 4].map(f => `<button class="pf" data-f="${f}" aria-label="${NAME[f]} flag">${K.flag(f)}</button>`).join('')}</div></div>`); host.append(box);
    const lw = box.querySelector('.lw'), hub = box.querySelector('.hub b'), ends = box.querySelector('.ends'), steps = box.querySelector('.steps'); let sel = null;
    const stepper = (id, label, v) => `<div class="stepper" data-s="${id}"><span>${label}</span><button class="btn round up" aria-label="${label}: one more">${K.icon.plus}</button><b>${v}</b><button class="btn round dn" aria-label="${label}: one less">${K.icon.minus}</button></div>`;
    steps.innerHTML = (nest ? stepper('k', 'Small', w.inner.k) : '') + stepper('n', nest ? 'Big' : 'Turns', w.n);
    const order = () => [...(w.pre || []).map((_, i) => ['pre', i]), ...w.body.map((_, i) => ['body', i]), ...(w.post || []).map((_, i) => ['post', i])], free = () => order().find(([z, i]) => w[z][i] === null);
    function draw() {
      lw.querySelectorAll('.ws').forEach(x => x.remove()); w.body.forEach((f, i) => { const a = (i / B * 360 - 90) * Math.PI / 180, s = el(slot('body', i, f, nest && i === w.inner.at ? 'inner' : '')); s.style.left = 50 + Math.cos(a) * 36 + '%'; s.style.top = 50 + Math.sin(a) * 36 + '%'; lw.append(s); }); lw.dataset.n = B;
      ends.innerHTML = (w.pre && w.pre.length ? `<span>Start</span>${w.pre.map((f, i) => slot('pre', i, f)).join('')}` : '') + (w.post && w.post.length ? `<span>End</span>${w.post.map((f, i) => slot('post', i, f)).join('')}` : ''); ends.hidden = !ends.innerHTML;
      hub.textContent = '×' + w.n; steps.querySelector('[data-s=n] b').textContent = w.n; if (nest) steps.querySelector('[data-s=k] b').textContent = w.inner.k;
      const cur = sel || free(); box.querySelectorAll('.ws').forEach(b => { const z = b.dataset.z, i = +b.dataset.i; b.classList.toggle('cur', !lock && !!cur && cur[0] === z && cur[1] === i); b.onclick = () => { if (!o.can()) return; if (w[z][i] !== null) { w[z][i] = null; A.pop(1); } sel = [z, i]; changed(); }; });
    }
    const changed = () => { draw(); o.onChange(); };
    function put(f, at) { if (!o.can()) return; const t = at || sel || free(); if (!t) { K.pop(lw, 'full', 400); return; } w[t[0]][t[1]] = f; sel = null; A.note(NOTE[f]); A.snap(); changed(); }
    box.querySelectorAll('.pf').forEach(b => K.drag(b, { can: o.can, tap: () => put(+b.dataset.f), drop: (x, y) => { const s = [...box.querySelectorAll('.ws')].find(q => K.over(x, y, q, 6)); if (s) put(+b.dataset.f, [s.dataset.z, +s.dataset.i]); } }));
    steps.querySelectorAll('.stepper').forEach(s => { const id = s.dataset.s, go = d => { if (!o.can()) return; if (id === 'n') w.n = K.clamp(w.n + d, 1, 9); else w.inner.k = K.clamp(w.inner.k + d, 1, 6); A.note(id === 'n' ? w.n : w.inner.k + 3, .6); A.tick(); changed(); }; s.querySelector('.up').onclick = () => go(1); s.querySelector('.dn').onclick = () => go(-1); });
    draw(); return { box, draw, put, free, pf: f => box.querySelector(`.pf[data-f="${f}"]`), step: (id, d) => steps.querySelector(`[data-s=${id}] .${d > 0 ? 'up' : 'dn'}`), slot: (z, i) => box.querySelector(`.ws[data-z=${z}][data-i="${i}"]`), light(z, i) { box.querySelectorAll('.ws.on').forEach(x => x.classList.remove('on')); if (z) { const s = this.slot(z, i); if (s) s.classList.add('on'); } }, count(t) { hub.textContent = t; } };
  }
  /* which card of the wheel each flag comes from */
  function trail(w) { const o = []; (w.pre || []).forEach((_, i) => o.push(['pre', i, 0])); for (let t = 1; t <= w.n; t++) w.body.forEach((_, i) => { const k = w.inner && w.inner.at === i ? w.inner.k : 1; for (let q = 0; q < k; q++) o.push(['body', i, t]); }); (w.post || []).forEach((_, i) => o.push(['post', i, 0])); return o; }

  function mount(p, c) {
    if (p.kind === 'cut') return cut(p, c); if (p.kind === 'far') return far(p, c);
    const R = Rope(c.stage, p.rope.length), fresh = () => ({ pre: Array(p.preN || 0).fill(null), post: Array(p.postN || 0).fill(null), n: 1, body: p.kind === 'count' || (p.kind === 'nest' && !p.open) ? p.body.slice() : Array(p.body.length).fill(null), inner: p.inner ? { at: p.inner.at, k: 1 } : undefined }), w = fresh();
    const set = o => { Object.assign(w, { pre: (o.pre || []).slice(), post: (o.post || []).slice(), body: o.body.slice(), n: o.n, inner: o.inner ? { ...o.inner } : undefined }); W.draw(); };
    const can = () => !c.busy && !c.over; let touched = p.kind !== 'count' && p.kind !== 'nest';
    const scene = () => { if (p.blank) R.hooks(); else R.ghosts(p.rope); }; scene();
    const W = Wheel(c.panel, p, w, { can, onChange: () => { touched = true; R.clear(); c.ready(!W.free()); c.changed(); } });
    async function run() {
      const list = spin(w), tr = trail(w); R.clear(); R.start(); let bad = -1; const extra = list.length > p.rope.length, N = Math.min(list.length, p.rope.length + 1);
      for (let i = 0; i < N; i++) { if (!c.alive) return null; const [z, k, t] = tr[i]; W.light(z, k); W.count(t || '·'); if (t && (i === 0 || tr[i - 1][2] !== t)) A.drum(0); const ms = t > 2 ? 210 : t === 2 ? 290 : 400; if (i >= p.rope.length) { await R.hang(i, list[i], ms); break; } const ok = list[i] === p.rope[i]; await R.hang(i, list[i], ms, ok); if (!ok) { bad = i; break; } }
      W.light(); W.count('×' + w.n); return { bad, extra: bad < 0 && extra, short: bad < 0 ? Math.max(0, p.rope.length - list.length) : 0, list, tr };
    }
    async function go() {
      c.lock(true); const r = await run(); if (!r || !c.alive) return; if (r.bad < 0 && !r.extra && !r.short) { R.mood('cheer'); return c.win(); }
      const ans = `${w.pre.length ? w.pre.map(f => NAME[f]).join(' ') + ' + ' : ''}repeat ${w.n}: ${w.body.map((f, i) => NAME[f] + (w.inner && w.inner.at === i ? '×' + w.inner.k : '')).join(' ')}${w.post.length ? ' + ' + w.post.map(f => NAME[f]).join(' ') : ''}`; R.mood('oops');
      if (r.bad >= 0) { await K.wait(350); if (!c.alive) return; await R.drop(r.bad); if (!c.alive) return; const [z, k, t] = r.tr[r.bad]; const s = W.slot(z, k); c.miss({ msg: z === 'body' && t > 1 && p.kind !== 'nest' ? `Turn ${t} went wrong at flag ${r.bad + 1}.` : p.kind === 'nest' && !p.open ? `Flag ${r.bad + 1} is wrong. Count the small loop.` : `Look at flag ${r.bad + 1}. What should it be?`, tag: p.kind === 'nest' ? 'Mixed up the small and big loop' : t > 1 && z === 'body' ? 'The part does not repeat in the right place' : z === 'post' ? 'Wrong number of turns before the end' : 'Wrong flag in the loop', ans }); if (s && !s.disabled) K.pop(s, 'oops', 1500); return; }
      c.miss({ msg: r.extra ? 'Too many! There are no more hooks.' : `${r.short} ${r.short === 1 ? 'hook is' : 'hooks are'} still empty. More turns?`, tag: r.extra ? 'Too many turns' : 'Too few turns', ans }); setTimeout(() => { if (c.alive && !c.over) R.clear(); }, K.fast ? 0 : 1500);
    }
    const fix = () => { for (const z of ['pre', 'body', 'post']) for (let i = 0; i < (p[z] || []).length; i++) if (w[z][i] !== p[z][i]) return { z, i }; if (p.inner && w.inner.k !== p.inner.k) return { s: 'k', d: Math.sign(p.inner.k - w.inner.k) }; if (w.n !== p.n) return { s: 'n', d: Math.sign(p.n - w.n) }; return null; };
    const oneTurn = p.inner ? p.body.length - 1 + p.inner.k : p.body.length;
    return {
      go, startReady: !W.free(), resize() { R.plan(); scene(); }, reset() { set(fresh()); R.clear(); R.svg.querySelector('.marks').innerHTML = ''; c.ready(!W.free()); },
      point() { const f = fix(); if (!f) return 'go'; if (f.s) return W.step(f.s, f.d); if (w[f.z][f.i] !== null) return W.slot(f.z, f.i); const next = W.free(); return next && next[0] === f.z && next[1] === f.i ? W.pf(p[f.z][f.i]) : W.slot(f.z, f.i); },
      hint(n) {
        const pre = (p.pre || []).length; if (p.blank) { if (n === 1) return `One turn hangs ${p.body.length}. Count by ${p.body.length}s.`; R.groups(0, p.body.length, p.rope.length, true); return 'Each colour block is one turn.'; }
        R.groups(pre, oneTurn, p.rope.length - (p.post || []).length, n > 1); if (n === 1) return p.kind === 'nest' ? 'This is one big turn.' : 'One turn makes this part.';
        const f = fix(); if (f && f.z && w[f.z][f.i] === null) { w[f.z][f.i] = p[f.z][f.i]; W.draw(); c.ready(!W.free()); return 'I put one in. You do the rest.'; } return 'Now count the parts.';
      },
      async solve() { set(p); await K.wait(400); await run(); }, async auto() { set({ ...fresh() }); for (const z of ['pre', 'body', 'post']) (p[z] || []).forEach((f, i) => { if (w[z][i] === null) W.pf(f).click(); }); while (w.inner && w.inner.k < p.inner.k) W.step('k', 1).click(); while (w.n < p.n) W.step('n', 1).click(); K.$('#go').click(); },
      wrong() { set({ ...p, n: p.n + (p.n % 2 ? 1 : -1) }); c.ready(true); K.$('#go').click(); return true; }, key(e) { if (e.key >= '1' && e.key <= '5' && W.pf(+e.key - 1)) W.pf(+e.key - 1).click(); else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); W.step('n', e.key === 'ArrowUp' ? 1 : -1).click(); } }
    };
  }

  /* stretch a frame over the part that repeats */
  function cut(p, c) {
    const n = p.rope.length, R = Rope(c.stage, n); let u = 1, down = false; const can = () => !c.busy && !c.over;
    c.panel.innerHTML = `<div class="piece"><span>My part</span><div class="frow"></div></div><div class="stepline"><button class="btn round dn" aria-label="Make the part smaller">${K.icon.minus}</button><b></b><button class="btn round up" aria-label="Make the part bigger">${K.icon.plus}</button></div>`; const fr = c.panel.querySelector('.frow'), num = c.panel.querySelector('.stepline b');
    function bind() { R.full(p.rope); R.svg.querySelectorAll('.fl').forEach(g => { g.style.cursor = 'pointer'; }); R.svg.onpointerdown = e => { if (!can()) return; down = true; at(e); const mv = ev => { if (down) at(ev); }, up = () => { down = false; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); c.changed(); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); }; draw(); }
    const at = e => { const b = R.svg.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = -1, d = 1e9; R.pos.forEach((q, i) => { const k = Math.hypot(q.x - x, q.y + R.S * .5 - y); if (k < d) { d = k; best = i; } }); if (d < R.S * 1.1) set(best + 1); };
    const draw = () => { R.groups(0, u, n, true); fr.innerHTML = p.rope.slice(0, u).map(f => K.flag(f)).join(''); fr.style.setProperty('--k', Math.max(3, u)); num.textContent = u + (u === 1 ? ' flag' : ' flags'); };
    function set(k) { k = K.clamp(k, 1, n - 1); if (k === u) return; u = k; A.note(NOTE[p.rope[u - 1]]); A.tick(); draw(); }
    c.panel.querySelector('.dn').onclick = () => { if (can()) { set(u - 1); c.changed(); } }; c.panel.querySelector('.up').onclick = () => { if (can()) { set(u + 1); c.changed(); } }; bind();
    async function sweep(len) { for (let i = 0; i < n; i++) { if (!c.alive) return -2; const ok = p.rope[i] === p.rope[i % len], g = R.node(i); if (i % len === 0) A.drum(0); K.pop(g, 'hop', 300); A.note(NOTE[p.rope[i]], .8); await K.wait(i < len * 2 ? 280 : 170); if (!ok) return i; } return n % len ? -3 : -1; }
    return {
      startReady: true, goLabel: 'Check', resize() { R.plan(); bind(); }, reset() { u = 1; draw(); },
      async go() { c.lock(true); const k = u, r = await sweep(k); if (r === -2 || !c.alive) return; const ans = p.rope.slice(0, k).map(f => NAME[f]).join(' '); if (r === -1 && k === p.body.length) return c.win(); if (r >= 0) K.pop(R.node(r), 'badf', 1400); c.miss(r >= 0 ? { msg: `Flag ${r + 1} does not match. Change your part.`, tag: 'Chose a part that does not repeat', ans } : r === -3 ? { msg: 'It stops in the middle. Look again.', tag: 'Chose a part that does not repeat', ans } : { msg: 'It works! But can your part be smaller?', tag: 'Repeating part too big', ans }); },
      point: () => u === p.body.length ? 'go' : c.panel.querySelector(u < p.body.length ? '.up' : '.dn'), hint(q) { if (q === 1) { const f = p.rope[0]; for (let i = 0; i < n; i += p.body.length) K.pop(R.node(i), 'hop', 900); return `It starts again at the hopping ${NAME[f]} flags.`; } u = Math.max(1, p.body.length - 1); draw(); return 'Nearly! Stretch it by one more.'; },
      async solve() { u = p.body.length; draw(); await K.wait(400); await sweep(u); }, async auto() { this.reset(); for (let i = 1; i < p.body.length; i++) c.panel.querySelector('.up').click(); K.$('#go').click(); }, wrong() { set(p.body.length * 2); K.$('#go').click(); return true; }, key(e) { if (e.key === 'ArrowRight') set(u + 1); if (e.key === 'ArrowLeft') set(u - 1); }
    };
  }

  /* use the loop to jump ahead */
  function far(p, c) {
    const R = Rope(c.stage, p.at + 1), can = () => !c.busy && !c.over, scene = () => { R.full(p.rope.slice(0, p.show)); R.hooks(p.show, p.at); }; scene();
    c.panel.innerHTML = `<p class="ask">Flag ${p.at + 1} is</p><div class="pal big">${[0, 1, 2, 3, 4].map(f => `<button class="pf" data-f="${f}" aria-label="${NAME[f]} flag">${K.flag(f)}</button>`).join('')}</div>`; const pf = f => c.panel.querySelector(`[data-f="${f}"]`);
    async function fill(to) { R.start(); for (let i = p.show; i < to; i++) { if (!c.alive) return; if (i % p.body.length === 0) A.drum(0); await R.hang(i, p.rope[i], 230); } }
    async function guess(f) { if (!can()) return; c.lock(true); A.snap(); const ok = f === p.rope[p.at]; if (ok) { await fill(p.at + 1); if (c.alive) { R.mood('cheer'); c.win(); } return; } K.pop(pf(f), 'wiggle', 700); await K.wait(400); if (!c.alive) return; c.miss({ msg: `One turn is ${p.body.length} flags. Count turns to ${p.at + 1}.`, tag: 'Lost count along the rope', ans: NAME[f] }); }
    c.panel.querySelectorAll('.pf').forEach(b => { b.onclick = () => guess(+b.dataset.f); });
    return { goLabel: null, noReset: true, resize() { R.plan(); scene(); }, reset() { R.clear(); scene(); }, point: () => pf(p.rope[p.at]), hint(n) { R.groups(0, p.body.length, p.at + 1, true); if (n === 1) return `Each block is one turn of ${p.body.length}.`; const last = Math.floor(p.at / p.body.length) * p.body.length; return `A new turn starts at flag ${last + 1}.`; }, async solve() { R.groups(0, p.body.length, p.at + 1, true); await fill(p.at + 1); }, async auto() { pf(p.rope[p.at]).click(); }, wrong() { pf((p.rope[p.at] + 1) % 5).click(); return true; } };
  }

  /* a loop you can play like an instrument */
  function sandbox(host, c) {
    const song = [0, null, 2, 2, 4, null, 1, 3]; let on = false, at = -1, timer = 0, cur = 0, bpm = 260; host.innerHTML = `<div class="jamfair"><div class="jf-stage"></div><div class="jf-side"><p class="mksay">Tap a flag, then a place. Make a loop you can dance to!</p><div class="jslots">${song.map((_, i) => `<button class="ws" data-i="${i}" aria-label="Beat ${i + 1}"></button>`).join('')}</div><div class="pal">${[0, 1, 2, 3, 4].map(f => `<button class="pf" data-f="${f}" aria-label="${NAME[f]} flag">${K.flag(f)}</button>`).join('')}</div><div class="row"><button class="btn go jf-go"></button><button class="btn" data-fast>Faster</button><button class="btn" data-mix>${K.icon.again} Mix</button></div></div></div>`;
    const stage = host.querySelector('.jf-stage'), slots = [...host.querySelectorAll('.jslots .ws')], goB = host.querySelector('.jf-go'); let pick = 0, R;
    const rope = () => { stage.innerHTML = ''; R = Rope(stage, 16); draw(); }, draw = () => { slots.forEach((s, i) => { s.innerHTML = song[i] === null ? '' : K.flag(song[i]); s.classList.toggle('has', song[i] !== null); s.classList.toggle('on', i === at); s.classList.toggle('cur', i === cur); }); host.querySelectorAll('.pf').forEach(b => b.classList.toggle('sel', +b.dataset.f === pick)); R.ghosts([]); R.svg.querySelector('.hooks').innerHTML = ''; const full = [...song, ...song]; R.full(full.map(f => f === null ? 0 : f)); full.forEach((f, i) => { if (f === null) R.node(i).remove(); }); };
    const beat = () => { at = (at + 1) % 16; const i = at % 8; slots.forEach((s, k) => s.classList.toggle('on', k === i)); if (i % 4 === 0) A.drum(0); else if (i % 4 === 2) A.drum(1); if (song[i] !== null) { A.note(NOTE[song[i]], .85); K.pop(R.node(at), 'hop', 240); } }, play = v => { on = v; clearInterval(timer); if (v) { A.start(); at = -1; beat(); timer = setInterval(beat, bpm); } else slots.forEach(s => s.classList.remove('on')); goB.innerHTML = on ? 'Stop' : `${K.icon.play} Play`; };
    slots.forEach((s, i) => { s.onclick = () => { cur = i; song[i] = song[i] === pick ? null : pick; if (song[i] !== null) A.note(NOTE[pick]); else A.pop(0); draw(); }; }); host.querySelectorAll('.pf').forEach(b => { b.onclick = () => { pick = +b.dataset.f; A.note(NOTE[pick]); draw(); }; });
    goB.onclick = () => play(!on); host.querySelector('[data-fast]').onclick = e => { bpm = bpm > 220 ? 200 : bpm > 180 ? 150 : 260; e.target.textContent = bpm === 150 ? 'Slower' : 'Faster'; if (on) play(true); }; host.querySelector('[data-mix]').onclick = () => { song.forEach((_, i) => { song[i] = Math.random() < .35 ? null : Math.floor(Math.random() * 5); }); A.whoosh(); draw(); };
    rope(); play(false); return { resize: rope, destroy() { clearInterval(timer); }, key(e) { if (e.key === ' ') { e.preventDefault(); play(!on); } } };
  }

  function cover() {
    const sw = (x0, x1, y, sag, n, s, off) => { let o = `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}" fill="none"/>`; for (let i = 0; i < n; i++) { const t = (i + .5) / n; o += `<svg x="${x0 + (x1 - x0) * t - s / 2}" y="${y + sag * 4 * t * (1 - t) - 4}" width="${s}" height="${s * 1.03}" viewBox="0 0 64 66" stroke-width="5">${K.flagArt([0, 1, 2, 4][(i + off) % 4])}</svg>`; } return o; };
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><linearGradient id="fairsky" x2="0" y2="1"><stop offset="0" stop-color="#A9DBFF"/><stop offset="1" stop-color="#FFE3F0"/></linearGradient><pattern id="tone3" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4" fill="#fff" opacity=".75"/></pattern></defs><rect y="-1200" width="1600" height="1300" fill="#A9DBFF"/><rect width="1600" height="900" fill="url(#fairsky)"/><path d="M0 0h1600v170L0 520Z" fill="url(#tone3)"/><path d="M0 660Q400 520 820 640T1600 600V900H0Z" fill="#A9DB8E"/>
      <g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><g transform="translate(980 440)"><circle r="190" fill="none" stroke="#C2307A" stroke-width="22"/><circle r="190" fill="none"/><path d="M-190 0h380M0-190v380M-134-134l268 268M134-134l-268 268"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<g transform="rotate(${a}) translate(0 -190) rotate(${-a})"><path d="M-30 6h60l-8 40h-44Z" fill="${['#F2584B', '#FFC629', '#2F7DE1', '#17A673'][i % 4]}"/></g>`).join('')}<circle r="24" fill="#FFC629"/><path d="M0 24-90 330M0 24 90 330" stroke-width="14"/></g>
      ${K.tent(640, 640, 190, 150, '#2F7DE1', '#FFF3DC')}</g><path d="M0 760Q500 690 1000 750T1600 720V900H0Z" fill="#7CCB6B"/><g class="hi" stroke="${INK}" stroke-width="7" stroke-linejoin="round">${sw(-20, 820, 26, 26, 8, 78, 0)}${sw(820, 1640, 26, 34, 8, 84, 0)}</g>${K.coo({ hat: 'band', mood: 'dance', at: 'x="1140" y="330" width="390" height="468"' })}</svg>`;
  }
  K.scenes.app3 = { mount, sandbox, cover, slow: true };
})(window);
