/* Shape Shift: screens, questions, breaks, contest round and saved progress. */
(function () {
  'use strict';
  const SS = window.SS, A = window.SSAudio, Zip = window.SSZip, $ = s => document.querySelector(s), R = SS.range, C = SS.C, KEY = 'shapeshift-v1', LET = 'ABCDE';
  const wait = ms => new Promise(r => setTimeout(r, SS.fast ? 0 : ms));

  /* ---------- saved progress ---------- */
  let S = { v: 1, lv: {}, log: [], demo: {}, contest: [], secs: 0 };
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) S = Object.assign(S, o); } catch (e) { /* storage blocked: progress lasts for this visit */ }
  const save = () => { try { if (S.log.length > 600) S.log = S.log.slice(-600); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } };
  const lvKey = (m, l) => m + '.' + l, lv = (m, l) => S.lv[lvKey(m, l)] || { set: 0, stars: 0 }, tuned = m => [1, 2, 3].every(l => lv(m, l).stars), tunedAll = () => R(8).every(k => tuned(k + 1));
  const nextUp = () => { for (let m = 1; m < 9; m++) for (let l = 1; l < 4; l++) if (!lv(m, l).stars) return [m, l]; return null; };

  /* ---------- small screen effects ---------- */
  const fx = $('#fx'), fc = fx.getContext('2d'); let bits = [], fxOn = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti(x, y, n = 46) { if (calm || SS.fast) return; const hue = SS.HUES; for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 4 + Math.random() * 11; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6, s: 7 + Math.random() * 9, c: hue[i % 4], t: 0, k: i % 3 }); } if (!fxOn) { fxOn = true; requestAnimationFrame(drawFx); } }
  function drawFx() { const w = fx.width = innerWidth, h = fx.height = innerHeight; fc.clearRect(0, 0, w, h); bits = bits.filter(b => b.t < 80 && b.y < h + 30); for (const b of bits) { b.t++; b.vy += .42; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.r += .16; fc.save(); fc.translate(b.x, b.y); fc.rotate(b.r); fc.globalAlpha = Math.min(1, (80 - b.t) / 22); fc.fillStyle = b.c; fc.strokeStyle = C.ink; fc.lineWidth = 2; fc.beginPath(); if (b.k === 0) fc.rect(-b.s / 2, -b.s / 2, b.s, b.s); else if (b.k === 1) fc.arc(0, 0, b.s / 2, 0, 7); else { fc.moveTo(0, -b.s / 1.6); fc.lineTo(b.s / 1.8, b.s / 2); fc.lineTo(-b.s / 1.8, b.s / 2); fc.closePath(); } fc.fill(); fc.stroke(); fc.restore(); } if (bits.length) requestAnimationFrame(drawFx); else { fxOn = false; fc.clearRect(0, 0, w, h); } }
  function burst(word, cls = '') { const el = document.createElement('div'), s = $('#stage').getBoundingClientRect(); el.className = 'burst ' + cls; el.setAttribute('aria-hidden', 'true'); el.innerHTML = `<svg viewBox="-150 -92 300 184"><path d="M${R(24).map(i => { const a = i / 24 * 2 * Math.PI, k = i % 2 ? .72 : 1; return SS.f(Math.cos(a) * 145 * k) + ' ' + SS.f(Math.sin(a) * 88 * k); }).join('L')}Z"/></svg><b>${word}</b>`; el.style.left = s.left + s.width / 2 + 'px'; el.style.top = s.top + Math.max(70, s.height * .2) + 'px'; document.body.append(el); setTimeout(() => el.remove(), SS.fast ? 0 : 1050); }
  const WORDS = ['ZING!', 'POP!', 'PLINK!', 'ZAP!', 'WOW!', 'BOOM!'];

  /* ---------- the harp strings at the top: progress you can strum ---------- */
  let count = 5, lit = [];
  function strings() { const el = $('#strings'); el.innerHTML = R(count).map(i => `<i data-s="${i}" class="${lit[i] || ''}"><u></u></i>`).join(''); el.setAttribute('aria-valuemax', count); el.setAttribute('aria-valuenow', lit.filter(Boolean).length); }
  function strum(box, sel, play) { let last = null; const at = e => { const el = document.elementFromPoint(e.clientX, e.clientY), s = el && el.closest && el.closest(sel); if (!s || !box.contains(s)) { last = null; return; } if (s === last) return; last = s; twang(s); play(s); }; box.addEventListener('pointermove', at); box.addEventListener('pointerdown', e => { last = null; at(e); if (box.hasPointerCapture && box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId); }); box.addEventListener('pointerleave', () => { last = null; }); }
  const twang = s => { s.classList.remove('twang'); void s.getBoundingClientRect(); s.classList.add('twang'); };
  strum($('#strings'), 'i', s => { const i = +s.dataset.s, ch = A.now(); A.harp(ch[1 + i % 5] + 12, .5); });

  /* ---------- the big harp map ---------- */
  const ICON = {
    turn: '<path d="M-15 6A16 16 0 1 1 6 16" fill="none" stroke-width="7"/><path d="M-2 7L10 17L-4 26Z" fill="#0E2A2B" stroke="none"/>', flip: '<path d="M-5 -16L-22 14H-5Z" fill="#12B48B"/><path d="M5 -16L22 14H5Z" fill="#fff"/><path d="M0 -24V24" stroke="#E8274B" stroke-dasharray="6 5" stroke-width="5"/>',
    fold: '<path d="M-18 -18H18V18H-18Z" fill="#fff"/><path d="M18 -18V18L-18 18Z" fill="#FFB84D"/>', stack: '<path d="M0 -22L19 -11V11L0 22L-19 11V-11Z" fill="#12B48B"/><path d="M-19 -11L0 0L19 -11M0 0V22" fill="none"/>', net: '<path d="M-8 -23H8V-8H23V8H8V23H-8V8H-23V-8H-8Z" fill="#FFC629"/><path d="M-8 -8H8V8H-8Z" fill="#E8274B"/>',
    fit: '<path d="M-19 -19H19V0H0V19H-19Z" fill="#3E8EF7"/><path d="M5 5H20V20H5Z" fill="#fff"/>', beam: '<path d="M-24 10H0V-22" fill="none" stroke="#E8274B" stroke-width="7"/><path d="M-13 -3L13 23" stroke-width="9"/><path d="M-12 -2L12 22" stroke="#9AD9FF" stroke-width="4"/>', layer: '<path d="M0 -2L23 10L0 22L-23 10Z" fill="#E8274B"/><path d="M0 -20L23 -8L0 4L-23 -8Z" fill="#FFC629"/>'
  };
  const icon = (id, size) => `<svg viewBox="-30 -30 60 60" ${size ? `width="${size}" height="${size}"` : ''} aria-hidden="true"><g stroke="#0E2A2B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${ICON[id]}</g></svg>`;
  function drawHarp() {
    const box = $('#harp'), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; const f = SS.f, tight = w < 560, x0 = tight ? 34 : 70, x1 = w - (tight ? 12 : 40), gap = (x1 - x0) / 8, X = k => x0 + (k + .5) * gap, u = x => (x - 20) / (w - 40);
    const top = x => 62 + Math.sin(u(x) * Math.PI * 1.55 + .3) * 26, bot = x => h - 40 - u(x) ** 1.25 * h * (tight ? .2 : .26), sample = (fn, a, b) => R(25).map(i => { const x = a + (b - a) * i / 24; return f(x) + ' ' + f(fn(x)); }).join('L'), up = nextUp(), size = tight ? Math.min(66, gap * 1.72) : Math.min(96, gap * .92);
    const bar = (d, wd) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${wd + 11}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.gold}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#FFE9A0" stroke-width="${wd * .26}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-3 -4)"/>`;
    const my = k => { const t = top(X(k)), b = bot(X(k)); return t + (b - t) * (tight ? (k % 2 ? .72 : .36) : (k % 2 ? .6 : .42)); };
    box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${bar(`M22 ${f(top(22))}V${f(bot(22))}`, tight ? 14 : 20)}${bar('M' + sample(bot, 22, w - 22), tight ? 18 : 28)}${R(8).map(k => { const on = tuned(k + 1), x = X(k), a = top(x), b = bot(x); return `<g class="str ${on ? 'on' : ''}" data-s="${k}"><path class="grab" d="M${f(x)} ${f(a)}V${f(b)}"/><path class="wire" d="${on ? `M${f(x)} ${f(a)}V${f(b)}` : `M${f(x)} ${f(a)}Q${f(x + (k % 2 ? 9 : -9))} ${f((a + b) / 2)} ${f(x)} ${f(b)}`}"/></g>`; }).join('')}${bar('M' + sample(top, 22, w - 22), tight ? 16 : 24)}<circle cx="22" cy="${f(top(22))}" r="${tight ? 15 : 22}" fill="${C.ruby}" stroke="${C.ink}" stroke-width="5"/></svg>` + SS.missions.map((m, k) => { const st = [1, 2, 3].map(l => lv(k + 1, l).stars ? 1 : 0), now = up && up[0] === k + 1; return `<button class="peg ${tuned(k + 1) ? 'done' : ''} ${now ? 'now' : ''}" data-m="${k + 1}" style="left:${f(X(k))}px;top:${f(my(k))}px;--s:${f(size)}px" aria-label="${m.name}: ${st.reduce((a, b) => a + b)} of 3 levels done"><span class="disc">${icon(m.id)}</span><b>${m.name}</b><span class="dots">${st.map(v => `<i class="${v ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join('');
  }
  strum($('#harp'), '.str', s => { const k = +s.dataset.s; tuned(k + 1) ? A.note(k + 2, .8) : A.tick(); });
  addEventListener('resize', () => { if (screen_ === 'map') drawHarp(); else if (run && run.ctx && !run.ctx.over && run.kind !== 'demo' && !run.watching && !run.ctx.busy && stageTall() !== run.ctx.tall) mount(null, run.ctx); });

  /* ---------- screens ---------- */
  let screen_ = 'map', run = null;
  const show = s => { screen_ = s; document.body.dataset.screen = s; $('#map').hidden = s !== 'map'; $('#play').hidden = s !== 'play'; $('#card').hidden = true; $('#card').innerHTML = ''; window.scrollTo(0, 0); };
  const stopRun = () => { if (run && run.ctx) { run.ctx.alive = false; run.ctx.off.abort(); } if (run) run.dead = true; hand(null); A.hush(); };
  function goMap() { stopRun(); run = null; A.think(false); show('map'); const up = nextUp(), done = R(8).filter(k => tuned(k + 1)).length; $('#go').innerHTML = up ? (S.log.length ? 'Keep going' : 'Play') : 'Play again'; $('#tally').textContent = done ? `${done} of 8 strings fixed` : 'Fix 8 strings. Win back the music.'; drawHarp(); }
  const card = (html, cls = '') => { const c = $('#card'); c.className = cls; c.innerHTML = html; c.hidden = false; const b = c.querySelector('[data-first]'); if (b && !SS.fast) setTimeout(() => b.focus({ preventScroll: true }), 60); return c; };

  /* ---------- the ghost hand that shows how ---------- */
  const handEl = $('#hand');
  function hand(p) { handEl.hidden = !p; if (p) handEl.style.transform = `translate(${p[0]}px,${p[1]}px)`; }
  const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------- one question ---------- */
  const stageTall = () => stage.clientHeight > stage.clientWidth * 1.08, stage = $('#stage'), ctl = $('#ctl'), play = $('#play');
  const EASE = { io: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, out: t => 1 - (1 - t) ** 3, back: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, lin: t => t };
  function bubble(html, mood, ms) { $('#prompt').innerHTML = html; const b = $('#bubble'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); if (mood) Zip.mood($('#zip'), mood, ms); }
  function makeCtx(q, G, tall) {
    const off = new AbortController(), ctx = {
      q, stage, ctl, tall, alive: true, over: false, off, v: null, misses: [], hints: 0, t0: Date.now(),
      paint(html) { const a = document.activeElement, k = a && stage.contains(a) && ['data-c', 'data-p', 'data-o'].map(n => a.hasAttribute(n) && `[${n}="${a.getAttribute(n)}"]`).find(Boolean); stage.innerHTML = html; if (k) { const n = stage.querySelector(k); if (n) n.focus({ preventScroll: true }); } },
      listen: (type, fn, on = stage) => on.addEventListener(type, e => { if (ctx.alive && !ctx.over) fn(e); }, { signal: off.signal, passive: false }),
      on: (sel, fn) => play.addEventListener('click', e => { if (!ctx.alive || ctx.over || run.watching && e.isTrusted) return; const s = sel.replace(/^\.stage /, ''), el = e.target.closest(s); if (el && play.contains(el) && !(sel.startsWith('.stage') && !stage.contains(el))) fn(el, e); }, { signal: off.signal }),
      tw: (ms, fn, ease = 'out') => new Promise(ok => { if (SS.fast) { fn(1); return setTimeout(ok); } let t0 = 0; const step = now => { if (!ctx.alive) return; t0 = t0 || now; const t = Math.min(1, (now - t0) / ms); fn(EASE[ease](t)); t < 1 ? requestAnimationFrame(step) : ok(); }; requestAnimationFrame(step); }),
      wait: ms => new Promise(ok => setTimeout(() => { if (ctx.alive) ok(); }, SS.fast ? 0 : ms)),
      point(e) { const s = stage.querySelector('svg'), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [p.x, p.y]; },
      drag(fn, v0) { const v = ctx.v = { ...v0, yaw0: v0.yaw, pitch0: v0.pitch }; ctx.turnBy = (dx, dy) => fn(dx, dy, v); let from = null; stage.classList.add('spin'); ctx.listen('pointerdown', e => { if (ctx.busy) return; from = [e.clientX, e.clientY, v.yaw, v.pitch]; try { stage.setPointerCapture(e.pointerId); } catch (err) { /* old browser */ } e.preventDefault(); }); ctx.listen('pointermove', e => { if (!from || ctx.busy) return; v.yaw0 = from[2]; v.pitch0 = from[3]; fn(e.clientX - from[0], e.clientY - from[1], v); }); const end = () => { from = null; }; ctx.listen('pointerup', end); ctx.listen('pointercancel', end); ctx.listen('keydown', e => { const d = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 25], ArrowDown: [0, -25] }[e.key]; if (d && !ctx.busy) { e.preventDefault(); v.yaw0 = v.yaw; v.pitch0 = v.pitch; fn(...d, v); } }); stage.tabIndex = 0; stage.setAttribute('aria-label', 'Drag, or use the arrow keys, to spin the cubes'); },
      note: A.note, thud: A.thud, tick: A.tick, swish: A.swish,
      wag(sel) { const el = play.querySelector(sel); if (el) { el.classList.remove('wag'); void el.offsetWidth; el.classList.add('wag'); } },
      nudge: msg => bubble(msg, 'think', 1600),
      miss(msg, detail) { ctx.misses.push(detail || ''); A.soft(); if (run.kind === 'contest') return; bubble(msg, 'oops', 2200); if (ctx.misses.length > 2) $('#hint').classList.add('pulse'); },
      win(detail) { if (ctx.over || !ctx.alive) return; ctx.over = true; won(ctx, detail); }
    }; void G; return ctx;
  }
  function mountPick(ctx, q, G) {
    const onStage = G.place === 'stage', n = q.opts.length, pics = !!q.opts[0].svg, gate = !!q.opts[0].gate; let busy = false;
    const list = `<div class="opts n${n} ${pics ? 'pics' : ''}">${q.opts.map((o, i) => `<button class="opt" data-o="${i}" aria-label="Answer ${LET[i]}${o.txt && !gate ? ': ' + o.txt : ''}">${gate ? '' : `<i>${LET[i]}</i>`}<span class="pic">${o.svg || o.html || o.txt}</span></button>`).join('')}</div>`;
    if (onStage) { stage.innerHTML = list; ctl.innerHTML = ''; } else { ctx.paint(G.fig(q, { tall: ctx.tall })); ctl.innerHTML = list; }
    if (G.live) G.live(ctx, q);
    ctx.on('[data-o]', async el => {
      const i = +el.dataset.o, b = play.querySelector(`.opt[data-o="${i}"]`); if (busy || b.disabled) return; busy = ctx.busy = true; b.classList.add('chosen'); A.tick(); if (G.tapped) await G.tapped(ctx, q, i, b);
      const ok = i === q.a, test = run.kind === 'contest'; if (test && !ok) { ctx.miss('', LET[i] + (q.opts[i].txt && !gate ? ' (' + q.opts[i].txt + ')' : '')); b.classList.add('wrong'); }
      if (ok || test) { if (G.reveal) await G.reveal(ctx, q); play.querySelector(`.opt[data-o="${q.a}"]`).classList.add('right'); busy = false; return ctx.win(LET[i]); }
      b.disabled = true; b.classList.replace('chosen', 'wrong'); ctx.miss(G.miss || q.hint || G.hint, LET[i] + (q.opts[i].txt && !gate ? ' (' + q.opts[i].txt + ')' : '')); busy = ctx.busy = false;
    });
    return { steps: [`.opt[data-o="${q.a}"]`] };
  }
  const line = (q, G) => q.html || q.say || G.say;
  /* the picture is laid out for the shape of its box, which is only known once the buttons are in */
  function mount(tall, keep) {
    const q = run.q, G = SS.game(q.m, q.l), guess = tall == null ? innerHeight > innerWidth : tall; if (run.ctx) { run.ctx.alive = false; run.ctx.off.abort(); } const ctx = run.ctx = makeCtx(q, G, guess); if (keep) { ctx.misses = keep.misses; ctx.hints = keep.hints; ctx.t0 = keep.t0; ctx.shown = keep.shown; }
    stage.innerHTML = ctl.innerHTML = ''; stage.className = 'stage' + (G.place === 'stage' ? ' bare' : ''); stage.removeAttribute('tabindex'); stage.removeAttribute('aria-label'); play.dataset.game = SS.missions[q.m - 1].id + q.l;
    $('#next').hidden = true; $('#hint').hidden = run.kind !== 'practice' && run.kind !== 'fix'; $('#hint').textContent = 'Hint'; $('#hint').classList.remove('pulse'); $('#skip').hidden = run.kind !== 'contest';
    bubble(line(q, G), 'talk', 1400); run.inst = G.pick ? mountPick(ctx, q, G) : G.mount(ctx, q); play.classList.toggle('noctl', !ctl.firstChild); play.classList.toggle('widectl', !!(q.opts && q.opts[0].svg && q.opts.length > 4)); if (tall == null && stageTall() !== guess) return mount(!guess, keep); return ctx;
  }
  /* play a question by itself: used for the demo, for "Show me" and by the tests */
  async function auto(ctx, slow = 1) {
    const inst = run.inst, me = run; if (inst.ready) await inst.ready; if (me.dead || !ctx.alive) return; me.watching = true;
    if (ctx.turnBy && slow && !SS.fast) { const r = stage.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .6; ctx.v.yaw0 = ctx.v.yaw; ctx.v.pitch0 = ctx.v.pitch; hand([x, y]); await ctx.wait(350); await ctx.tw(1500, t => { const d = Math.sin(t * 2 * Math.PI) * 150; ctx.turnBy(d, 0); hand([x + d, y]); }, 'lin'); }
    for (const [i, s] of inst.steps.entries()) {
      if (!ctx.alive || ctx.over) break; if (typeof s === 'function') { const h = inst.hand && play.querySelector(inst.hand(i)); if (h && !SS.fast) hand(mid(h)); await ctx.wait(260 * slow); hand(null); await s(); await ctx.wait(140 * slow); continue; }
      let el = play.querySelector(s); if (!el) continue; if (!SS.fast) { hand(mid(el)); await ctx.wait(430 * slow); handEl.classList.add('tap'); await ctx.wait(130); handEl.classList.remove('tap'); } el = play.querySelector(s); if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true })); await ctx.wait(330 * slow); if (ctx.busy) hand(null);
      for (let k = 0; k < 400 && ctx.alive && ctx.busy && !ctx.over; k++) await new Promise(r => setTimeout(r, SS.fast ? 0 : 30));
    }
    me.watching = false; if (run === me) hand(null);
  }
  const record = (ctx, extra) => { const q = ctx.q, e = { t: Date.now(), m: q.m, l: q.l, set: q.set, i: q.i, n: q.opts ? q.opts.length : 0, ok: !ctx.misses.length && !ctx.shown, miss: ctx.misses.slice(0, 6), h: ctx.hints, shown: !!ctx.shown, ms: Math.min(Date.now() - ctx.t0, 6e5), ...extra }; S.log.push(e); S.secs += Math.round(e.ms / 1000); save(); return e; };
  function won(ctx) {
    const G = SS.game(ctx.q.m, ctx.q.l), me = run; hand(null); $('#hint').hidden = $('#skip').hidden = true;
    if (run.kind === 'demo') { me.demoDone(); return; }
    if (run.kind === 'contest') return contestDone(ctx);
    const clean = !ctx.misses.length && !ctx.shown; run.streak = clean ? run.streak + 1 : 0; record(ctx, { mode: run.kind === 'fix' ? 'f' : 'p' }); if (clean) run.first++; else run.again = Math.min(2, run.again + 1);
    lit[run.at] = clean ? 'gold' : 'warm'; strings(); const s = play.querySelector ? $('#strings').children[run.at] : null; if (s) twang(s);
    if (ctx.shown) { A.note(4); bubble(G.why(ctx.q), 'happy'); } else { A.good(run.streak); const r = stage.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, run.streak > 2 ? 80 : 40); burst(run.streak === 3 ? '3 IN A ROW!' : run.streak === 5 ? 'ALL 5!' : WORDS[(run.at + ctx.q.m + ctx.q.l) % WORDS.length], run.streak >= 3 ? 'big' : ''); bubble(G.why(ctx.q), run.streak >= 3 ? 'dance' : 'cheer'); }
    showNext();
  }
  const showNext = (t = 'Next') => { const b = $('#next'); b.textContent = t; b.hidden = false; if (!SS.fast) setTimeout(() => { if (!b.hidden) b.focus({ preventScroll: true }); }, 350); };

  /* hints: a word, then a look, then a full show */
  async function hint() {
    const ctx = run && run.ctx; if (!ctx || ctx.over || ctx.busy || run.watching) return; const q = ctx.q, G = SS.game(q.m, q.l), k = ++ctx.hints, b = $('#hint'); b.classList.remove('pulse'); A.note(1, .5); A.note(3, .5, .09);
    if (k === 1) { bubble(q.hint || G.hint, 'think', 2600); b.textContent = 'Another hint'; return; }
    if (k === 2) {
      b.textContent = 'Show me';
      if (G.help) { ctx.busy = true; bubble('Watch closely…', 'think', 2400); await G.help(ctx, q); ctx.busy = false; return bubble(line(q, G)); }
      if (G.pick) { const w = R(q.opts.length).filter(i => i !== q.a && !play.querySelector(`.opt[data-o="${i}"]`).disabled); w.slice(0, w.length > 2 ? 2 : 1).forEach(i => { const o = play.querySelector(`.opt[data-o="${i}"]`); o.disabled = true; o.classList.add('gone'); }); return bubble('I took some wrong ones away.', 'happy', 2000); }
      if (q.path) return bubble(q.path.slice(0, Math.ceil(q.path.length / 2)).split('').map(x => x === 'S' ? 'Stamp' : 'turn').join(', ') + '…', 'think', 3000);
      ctx.busy = true; bubble('Quick peek!', 'think', 1800); const o = document.createElement('div'); o.className = 'peek'; o.innerHTML = G.fig(q, { ans: true, tall: ctx.tall }); stage.append(o); await wait(1700); o.remove(); ctx.busy = false; return;
    }
    ctx.shown = true; b.hidden = true; bubble('Watch me!', 'talk', 1500); if (G.mount && q.goal && q.path) { mount(); run.ctx.shown = true; run.ctx.hints = 3; run.ctx.misses = ctx.misses; $('#hint').hidden = true; } await auto(run.ctx, .8);
  }

  /* ---------- a level: a short demo, five questions, up to two rematches ---------- */
  async function level(m, l, o = {}) {
    stopRun(); show('play'); A.start(); A.think(true); const me = run = { kind: 'practice', m, l, set: o.set || lv(m, l).set + 1, at: 0, first: 0, again: 0, streak: 0 };
    count = 5; lit = []; strings(); location.replace('#play/' + m + '/' + l); $('#where').textContent = `${SS.missions[m - 1].name} ${l}`;
    if (!S.demo[lvKey(m, l)] && !o.noDemo) {
      me.kind = 'demo'; me.q = SS.make(m, l, 'demo', 0); play.classList.add('demo'); const ctx = mount(); showNext('Skip'); $('#next').classList.add('quiet'); const G = SS.game(m, l); A.speak(me.q.say || G.say);
      const done = new Promise(ok => { me.demoDone = ok; }); (async () => { await ctx.wait(900); await auto(ctx); })(); await done; if (me.dead) return; me.watching = false; hand(null);
      if (!me.skipped) { A.good(0); bubble('Your turn!', 'cheer'); burst('YOUR TURN!', 'big'); await wait(1050); } if (me.dead) return; play.classList.remove('demo'); $('#next').classList.remove('quiet'); S.demo[lvKey(m, l)] = 1; save(); me.kind = 'practice';
    } else play.classList.remove('demo');
    ask(0);
  }
  function ask(i) { run.at = i; run.q = SS.make(run.m, run.l, run.set, i); mount(); const G = SS.game(run.m, run.l); if (i === 0 || run.q.say !== run.said) A.speak(run.q.say || G.say); run.said = run.q.say; if (i > 4) burst('REMATCH!'); }
  function next() {
    if (!run) return; if (run.kind === 'demo') { run.skipped = true; run.ctx.alive = false; run.ctx.off.abort(); hand(null); return run.demoDone(); } if (run.kind === 'contest') return contestNext(); if (run.kind === 'fix') return fixNext();
    const i = run.at + 1; if (i < 5) return ask(i); if (i - 5 < run.again) { count = i + 1; strings(); return ask(i); } finish();
  }
  function finish() {
    const { m, l, first, set } = run, stars = first >= 5 ? 3 : first >= 3 ? 2 : 1, was = tuned(m), old = lv(m, l); S.lv[lvKey(m, l)] = { set: Math.max(old.set, set), stars: Math.max(old.stars, stars), last: Date.now() }; save(); stopRun(); A.think(false); A.gliss(true);
    const now = !was && tuned(m), c = card(`<div class="panel round"><div class="zipbox">${Zip.svg()}</div><h2>${['Good work!', 'Great round!', 'Perfect round!'][stars - 1]}</h2><p class="stars" aria-label="${stars} of 3 stars">${R(3).map(k => `<svg viewBox="-36 -36 72 72" class="${k < stars ? 'on' : ''}" style="--d:${k * .16}s">${SS.star(32, k < stars ? C.gold : '#DCE8E4', 0, 2, 5)}</svg>`).join('')}</p><p class="big">${first} of 5 first time</p><div class="row"><button class="btn go" data-first data-act="after" data-now="${now ? 1 : ''}">Next</button><button class="btn" data-act="again">Again, new numbers</button></div></div>`, 'cover'); Zip.mood(c, 'dance'); confetti(innerWidth / 2, innerHeight / 3, 90); run = { m, l };
  }
  const RULEPIC = () => { const q = SS.make(run.m, 1, 'rule', 1), G = SS.game(run.m, 1); return G.fig(q, { ans: true }); };
  function after(now) { const { m, l } = run; if (l === 1) return breakTime(m % 2 ? 'jam' : 'move', () => level(m, 2)); if (l === 2) return rule(m); if (now) return fixed(m); goOn(m); }
  function rule(m) { const M = SS.missions[m - 1], c = card(`<div class="panel rule"><p class="tag">The trick</p><h2>${M.rule}</h2><div class="rulepic">${RULEPIC()}</div><div class="row"><button class="btn go" data-first data-act="l3">Contest level</button></div></div>`, 'cover'); A.speak(M.rule); void c; }
  function goOn(m) { const up = nextUp(); if (!up) return finale(); const to = up[0]; if (m && to > m) return breakTime(to % 2 ? 'move' : 'jam', () => level(...up)); level(...up); }
  function fixed(m) { const n = R(8).filter(k => tuned(k + 1)).length, c = card(`<div class="panel tuned"><h2>String ${n} of 8 fixed!</h2><svg class="onestring" viewBox="0 0 600 170" aria-hidden="true">${R(8).map(k => { const on = tuned(k + 1), x = 55 + k * 70; return `<path d="M${x} 10${on ? 'V160' : `Q${x + (k % 2 ? 14 : -14)} 85 ${x} 160`}" class="${on ? 'on' : ''} ${k === m - 1 ? 'fresh' : ''}"/>`; }).join('')}</svg><div class="zipbox">${Zip.svg()}</div><div class="row"><button class="btn go" data-first data-act="on">Next mission</button></div></div>`, 'cover'); Zip.mood(c, 'cheer'); R(8).filter(k => tuned(k + 1)).forEach((k, i) => A.note(k + 2, .8, .3 + i * .16)); confetti(innerWidth / 2, innerHeight / 2, 120); burst('PLINK!', 'big'); }
  function finale() { const c = card(`<div class="panel tuned"><h2>The sky harp sings!</h2><p class="big">All 8 strings fixed.</p><div class="zipbox">${Zip.svg()}</div><div class="row"><button class="btn go" data-first data-act="contest">Contest round</button><button class="btn" data-act="jam">Play the harp</button><button class="btn" data-act="map">Map</button></div></div>`, 'cover'); Zip.mood(c, 'dance'); [4, 5, 6, 8, 9, 8, 6, 5, 4, 6, 5, 4].forEach((k, i) => A.note(k + 1, .8, i * .24)); A.gliss(true, 18); confetti(innerWidth / 2, innerHeight / 2, 160); }

  /* ---------- breaks: strum the harp, or stand up and jump ---------- */
  let brk = null;
  function breakTime(kind, then) { stopRun(); run = null; show('play'); A.think(false); brk = { kind, then, alive: true }; kind === 'jam' ? jam() : move(); }
  const endBreak = () => { if (!brk) return; const t = brk.then; brk.alive = false; brk = null; $('#card').className = ''; t ? t() : goMap(); };
  function jam() {
    const me = brk, n = innerWidth < 600 ? 10 : 16; card(`<div class="jam"><h2>Strum it!</h2><div class="jamharp" id="jamharp">${R(n).map(k => `<i data-s="${k}" style="--h:${100 - k * (40 / n)}%"><u></u></i>`).join('')}<div class="zipfly">${Zip.svg()}</div></div><button class="btn go" data-act="endbreak">Next</button></div>`, 'cover sky'); const box = $('#jamharp'), z = box.querySelector('.zipfly');
    strum(box, 'i', s => { const k = +s.dataset.s, ch = A.now(), oct = Math.floor(k / 5); A.harp(ch[1 + k % 5] + 12 * oct, .8); const r = s.getBoundingClientRect(); confetti(r.left, r.top + r.height * .4, 3); }); box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); z.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`; });
    A.gliss(true, 12); Zip.mood(box, 'dance'); setTimeout(() => { if (me.alive && !SS.fast) { const b = $('#card .btn.go'); if (b) b.classList.add('pulse'); } }, 20000);
  }
  async function move() { const me = brk, c = card(`<div class="jam move"><h2>Stand up!</h2><p class="huge" id="jumps">10 jumps</p><div class="zipbox">${Zip.svg()}</div><button class="btn go" data-act="endbreak">Next</button></div>`, 'cover sky'); A.speak('Stand up! Ten jumps with me.'); Zip.mood(c, 'happy'); await wait(2600); for (let k = 1; k <= 10 && me.alive; k++) { $('#jumps').textContent = k; c.querySelector('.zipbox').classList.remove('hop'); void c.offsetWidth; c.querySelector('.zipbox').classList.add('hop'); A.note(k, .8); A.thud(); await wait(700); } if (me.alive) { $('#jumps').textContent = 'Yes!'; Zip.mood(c, 'cheer'); A.gliss(true); const b = c.querySelector('.btn.go'); if (b) b.classList.add('pulse'); } }

  /* ---------- contest round: ten mixed questions with the real scoring rule ---------- */
  const POOL = { 3: [[2, 2], [3, 2], [4, 1], [4, 2], [5, 2], [6, 2], [7, 2]], hard: [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3]] };
  SS.contest = no => { const r = SS.rng('contest' + no), a = r.sample(POOL[3], 4).map(g => [...g, r.int(1, 3), 3]), b = r.shuffle(POOL.hard); return a.concat(b.slice(0, 3).map(g => [...g, r.int(1, 3), 4]), b.slice(3, 6).map(g => [...g, r.int(4, 6), 5])); };
  function contest() { stopRun(); show('play'); A.start(); run = null; card(`<div class="panel rules"><h2>Contest round</h2><ul class="score"><li><b class="ok">+3 +4 +5</b><span>right</span></li><li><b class="no">−1</b><span>wrong</span></li><li><b>0</b><span>skip</span></li></ul><p class="big">10 questions. Not sure? Skip it!</p><div class="row"><button class="btn go xl" data-first data-act="startcontest">Go</button></div></div>`, 'cover'); }
  function startContest() { const no = S.contest.length + 1; show('play'); A.think(true); location.replace('#contest'); run = { kind: 'contest', no, list: SS.contest(no), at: -1, score: 10, res: [], t0: Date.now() }; count = 10; lit = []; strings(); contestNext(); }
  function contestNext() { const i = ++run.at; if (i >= run.list.length) return contestEnd(); const [m, l, d, pts] = run.list[i]; run.pts = pts; run.q = SS.make(m, l, 'c' + run.no, d, 5); $('#where').textContent = `${pts} points`; mount(); A.speak(run.q.say || SS.game(m, l).say); }
  function contestDone(ctx) { const ok = !ctx.misses.length, d = ok ? run.pts : -1; run.score += d; record(ctx, { mode: 'c' }); run.res.push({ q: [run.q.m, run.q.l, run.q.set, run.q.i], got: d }); lit[run.at] = ok ? 'gold' : 'miss'; strings(); const G = SS.game(ctx.q.m, ctx.q.l); if (ok) { A.good(run.at % 5); burst('+' + d, 'big'); confetti(innerWidth / 2, innerHeight / 2, 40); } bubble((ok ? '' : '−1. ') + G.why(ctx.q), ok ? 'cheer' : 'oops'); showNext(); }
  function skip() { if (!run || run.kind !== 'contest' || run.ctx.over || run.ctx.busy) return; run.ctx.over = true; record(run.ctx, { mode: 'c', skip: true, ok: false }); run.res.push({ q: [run.q.m, run.q.l, run.q.set, run.q.i], got: 0 }); lit[run.at] = 'skip'; strings(); A.tick(); contestNext(); }
  function contestEnd() {
    const { score, res, t0 } = run, mins = Math.max(1, Math.round((Date.now() - t0) / 60000)), rec = { t: Date.now(), score, max: 49, mins, res }; S.contest.push(rec); save(); const best = Math.max(...S.contest.map(c => c.score)); stopRun(); A.think(false); A.gliss(true, 16); const todo = res.filter(r => r.got <= 0); run = { todo };
    const c = card(`<div class="panel round"><h2>${score === 49 ? 'Perfect score!' : score >= 35 ? 'Superb!' : score >= 22 ? 'Strong round!' : 'Good practice!'}</h2><p class="huge">${score}<small> / 49</small></p><ul class="marks">${res.map((r, i) => `<li class="${r.got > 0 ? 'ok' : r.got ? 'no' : ''}"><i>${i + 1}</i>${icon(SS.missions[r.q[0] - 1].id, 34)}<b>${r.got > 0 ? '+' + r.got : r.got ? '−1' : '0'}</b></li>`).join('')}</ul><p>${mins} min. Best score: ${best}.</p><div class="row">${todo.length ? `<button class="btn go" data-first data-act="fix">Fix ${todo.length}</button>` : ''}<button class="btn ${todo.length ? '' : 'go'}" data-act="contest">New round</button><button class="btn" data-act="map">Map</button></div></div>`, 'cover'); void c; confetti(innerWidth / 2, innerHeight / 3, 100);
  }
  function fix() { const todo = run.todo; show('play'); A.think(true); run = { kind: 'fix', todo, at: -1, first: 0, again: 0, streak: 0 }; count = todo.length; lit = []; strings(); fixNext(); }
  function fixNext() { const i = ++run.at; if (i >= run.todo.length) { stopRun(); run = null; const c = card(`<div class="panel round"><div class="zipbox">${Zip.svg()}</div><h2>All fixed!</h2><div class="row"><button class="btn go" data-first data-act="contest">New round</button><button class="btn" data-act="map">Map</button></div></div>`, 'cover'); Zip.mood(c, 'dance'); A.gliss(true); return; } const [m, l, set, d] = run.todo[i].q; run.q = SS.make(m, l, set, d, 5); $('#where').textContent = 'Fix it'; mount(); }

  /* ---------- buttons ---------- */
  const ACT = { after: el => after(!!el.dataset.now), again: () => level(run.m, run.l, { noDemo: true }), l3: () => level(run.m, 3), on: () => goOn(run.m), contest, startcontest: startContest, fix, map: goMap, jam: () => breakTime('jam', null), endbreak: endBreak };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) { A.tick(); ACT[b.dataset.act](b); } });
  $('#go').onclick = () => { const up = nextUp(); A.start(); level(...(up || [1, 1])); }; $('#goContest').onclick = contest; $('#goJam').onclick = () => { A.start(); breakTime('jam', null); };
  $('#harp').addEventListener('click', e => { const p = e.target.closest('.peg'); if (!p) return; const m = +p.dataset.m, l = [1, 2, 3].find(k => !lv(m, k).stars) || 0; A.start(); A.note(m + 1); if (l) return level(m, l); pickLevel(m); });
  function pickLevel(m) { show('play'); run = { m }; card(`<div class="panel round"><h2>${SS.missions[m - 1].name}</h2><p class="big">Pick a level. New questions each time.</p><div class="row lv">${[1, 2, 3].map(l => `<button class="btn" data-lv="${l}">${['Easy', 'Medium', 'Contest'][l - 1]}</button>`).join('')}</div><div class="row"><button class="btn quiet" data-act="map">Map</button></div></div>`, 'cover').querySelectorAll('[data-lv]').forEach(b => { b.onclick = () => level(m, +b.dataset.lv); }); }
  $('#next').onclick = next; $('#hint').onclick = hint; $('#skip').onclick = skip; $('#bMap').onclick = () => { brk = brk && (brk.alive = false, null); location.hash = ''; goMap(); };
  $('#bubble').onclick = () => { const q = run && run.q; if (q) { A.start(); Zip.mood($('#zip'), 'talk', 1500); A.speak(q.say || SS.game(q.m, q.l).say, true); } };
  $('#bMute').onclick = () => { A.start(); A.set('mute', !A.S.mute); }; A.onChange(s => { document.body.classList.toggle('muted', s.mute); $('#bMute').setAttribute('aria-pressed', s.mute); });
  $('#bFocus').onclick = () => { const on = document.body.classList.toggle('focus'); $('#bFocus').setAttribute('aria-pressed', on); if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen(); };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { document.body.classList.remove('focus'); $('#bFocus').setAttribute('aria-pressed', false); } });
  const menu = $('#menu'); $('#bMenu').onclick = () => { const s = A.S; menu.innerHTML = `<h2>Settings</h2><label class="sw"><span>Music</span><input type="checkbox" data-k="music" ${s.music ? 'checked' : ''}></label><label class="sw"><span>Zip’s voice</span><input type="checkbox" data-k="voice" ${s.voice ? 'checked' : ''}></label><label class="sw"><span>Volume</span><input type="range" min="0" max="1" step=".05" value="${s.vol}" data-k="vol"></label><div class="row"><button class="btn" id="mDemo">Show demos again</button><a class="btn" href="teacher.html">Teacher page</a></div><div class="row"><button class="btn go" id="mClose">Done</button></div>`; menu.showModal(); $('#mClose').onclick = () => menu.close(); $('#mDemo').onclick = e => { S.demo = {}; save(); e.target.textContent = 'Demos are back'; }; };
  menu.addEventListener('input', e => { const k = e.target.dataset.k; if (k) { A.start(); A.set(k, e.target.type === 'range' ? +e.target.value : e.target.checked); } }); menu.addEventListener('click', e => { if (e.target === menu) menu.close(); });
  document.addEventListener('keydown', e => { if (menu.open || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute && t.getAttribute('role') === 'button' && !e.defaultPrevented) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; } if (screen_ !== 'play' || !run || !run.ctx || !$('#card').hidden) return; const i = LET.toLowerCase().indexOf(e.key.toLowerCase()), k = e.key.length === 1 && i >= 0 ? i : /^[1-5]$/.test(e.key) ? +e.key - 1 : -1, b = k >= 0 && play.querySelector(`.opt[data-o="${k}"]`); if (b) b.click(); });
  addEventListener('pointerdown', () => A.start(), { once: true });

  /* ---------- start ---------- */
  $('#zip').innerHTML = Zip.svg(); $('#zipHero').innerHTML = Zip.svg(); Zip.mood($('#zipHero'), 'happy');
  const route = () => { const h = location.hash.slice(1).split('/'); if (h[0] === 'play' && +h[1] >= 1 && +h[1] <= 8 && +h[2] >= 1 && +h[2] <= 3) { if (!run || run.m !== +h[1] || run.l !== +h[2]) level(+h[1], +h[2]); } else if (h[0] === 'contest') { if (!run || run.kind !== 'contest') contest(); } else if (!run) goMap(); };
  addEventListener('hashchange', route); route(); if (document.fonts) document.fonts.ready.then(() => { if (screen_ === 'map') drawHarp(); });
  window.SSApp = { level, next, hint, contest, startContest, get run() { return run; }, get S() { return S; }, auto: () => auto(run.ctx, 0), save, breakTime, goMap, skip };
})();
