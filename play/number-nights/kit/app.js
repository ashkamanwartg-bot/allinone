/* Number Nights kit — screens, questions, progress. Reads everything it shows from window.NIGHT. */
(function () {
  'use strict';
  const N = window.NIGHT, A = window.NAudio, { Stage } = window.NStage, { plain } = window.NK, $ = s => document.querySelector(s), app = $('#app'), WA = 'https://wa.me/918002416363';
  const S = new Stage(N), calm = () => S.still, cap = s => s[0].toUpperCase() + s.slice(1), unit = n => `${n} ${N.unit[n === 1 ? 0 : 1]}`; window.NSTAGE = S;
  const startHTML = app.innerHTML; document.body.dataset.layout = N.layout || 'side'; document.body.classList.add('n' + N.n);
  const UI = Object.assign({ map: 'Map', chapter: 'Chapter', make: 'Make something', words: 'Word booth' }, N.ui);

  /* ---------- progress ---------- */
  const blank = () => ({ pts: 0, ch: {}, rounds: { easy: 1, medium: 1, hard: 1 }, done: { easy: 0, medium: 0, hard: 0, boss: 0 }, log: [], encore: [], words: {}, film: false, best: 0 });
  let st = blank(); try { st = Object.assign(st, JSON.parse(localStorage.getItem(N.key)) || {}); } catch (e) { /* start fresh */ } let streak = 0;
  const save = () => { try { localStorage.setItem(N.key, JSON.stringify(st)); } catch (e) { /* storage blocked: play on without saving */ } $('#pts').textContent = st.pts; $('#pts').parentNode.setAttribute('aria-label', unit(st.pts)); };
  const earn = n => { st.pts += n; save(); const b = $('#pts').parentNode; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };

  /* ---------- helpers ---------- */
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const btn = (t, cls, fn) => { const b = el(`<button class="btn ${cls || ''}"></button>`); b.textContent = t; b.onclick = () => fn(b); return b; };
  const fmt = md => String(md).split('**').map((seg, i) => { const h = seg.split(/(\s+)/).map(w => w.trim() ? `<span class="w">${w}</span>` : w).join(''); return i % 2 ? `<b>${h}</b>` : h; }).join('');
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>';
  app.addEventListener('click', e => { const w = e.target.closest('.w'); if (!w) return; w.classList.add('lit'); setTimeout(() => w.classList.remove('lit'), 700); A.tap(w.textContent.length); A.speak(w.textContent.replace(/[.,!?:;"]+$/g, ''), true); });
  for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => A.start(), { once: true });
  function mascot(cls) { const m = document.createElement('div'); m.className = 'mas ' + (cls || ''); m.innerHTML = N.mascot; m.dataset.mood = 'happy'; let t; m.mood = (k, ms) => { clearTimeout(t); m.dataset.mood = k; if (ms) t = setTimeout(() => { m.dataset.mood = 'happy'; }, ms); }; return m; }
  const pop = (sel, from) => { if (window.gsap && !calm() && !document.hidden && app.querySelector(sel)) window.gsap.from(app.querySelectorAll(sel), Object.assign({ y: 46, scale: .95, duration: .5, stagger: .05, ease: 'back.out(1.6)', clearProps: 'transform' }, from)); };
  const progress = p => { $('#prog i').style.width = p + '%'; $('#prog').setAttribute('aria-valuenow', Math.round(p)); };
  const tint = c => { if (c) document.body.style.setProperty('--tint', c); };
  function view(name, title, color) { document.body.dataset.view = name; $('#where').textContent = title || N.title; A.hush(); clearStage(); tint(color); app.innerHTML = ''; app.scrollTop = 0; }
  function clearStage() { S.stop(); S.onChange = null; S.onTick = N.tick ? (...a) => N.tick(A, ...a) : () => {}; }

  /* − value + : each stepper changes one number in the picture. Dragging the picture moves the stepper too. */
  function steppers(defs, onMove) {
    const box = el('<div class="steppers"></div>'), all = defs.map(d => {
      const s = el(`<div class="stepper" role="group" aria-label="${d.label}"><button class="btn" aria-label="Less">−</button><output aria-live="polite"></output><button class="btn" aria-label="More">+</button></div>`), [a, b] = s.querySelectorAll('button'), o = s.querySelector('output');
      const val = k => typeof d[k] === 'function' ? d[k](S.s) : d[k], sync = () => { const v = S.s[d.key]; o.textContent = d.show ? d.show(v, S.s) : v; a.disabled = v <= val('min'); b.disabled = v >= val('max'); };
      const move = k => { const v = Math.max(val('min'), Math.min(val('max'), Math.round((S.s[d.key] + k * (d.by || 1)) * 1000) / 1000)); if (v === S.s[d.key]) return; S.s[d.key] = v; changed(); }; a.onclick = () => move(-1); b.onclick = () => move(1); box.append(s); return sync;
    });
    const changed = () => { const c = N.scenes[S.s.c]; if (c.change) c.change(S, S.s); all.forEach(f => f()); onMove && onMove(S.s); }; box.sync = () => all.forEach(f => f()); S.onChange = changed; box.sync(); return box;
  }

  /* ---------- the activity screen ---------- */
  function scene(badge) {
    clearStage(); const root = el(`<section class="scene"><div class="hole"></div><div class="side"><div class="say"><div class="bubble"><p class="prompt"></p><button class="hear" aria-label="Hear it again" title="Hear it again">${EAR}</button></div></div><div class="fb" role="status" hidden></div><div class="play"></div><div class="acts"></div></div></section>`), q = s => root.querySelector(s), m = mascot(), fb = q('.fb'); let text = '';
    q('.say').prepend(m); if (badge) $('#where').textContent = badge; const speak = f => { m.mood('talk'); A.speak(text, f, () => { if (m.dataset.mood === 'talk') m.mood('happy'); }); };
    const x = {
      root, S, A, btn, el, play: q('.play'), acts: q('.acts'), mood: m.mood, steppers, badge: t => { $('#where').textContent = t; },
      prompt(md, quiet) { text = md; q('.prompt').innerHTML = fmt(md); if (!quiet) speak(); },
      tell(kind, msg) { fb.hidden = !msg; fb.className = 'fb ' + (kind || ''); fb.innerHTML = msg ? fmt(msg) : ''; if (msg) A.speak(msg); },
      pow(t) { const p = el('<div class="pow" aria-hidden="true"></div>'); p.textContent = t; q('.hole').append(p); setTimeout(() => p.remove(), 1150); },
      clear() { x.play.innerHTML = ''; x.acts.innerHTML = ''; x.tell(); S.onChange = null; }, alive: () => root.isConnected,
      line(t) { const l = el('<p class="line" aria-live="polite"></p>'); l.textContent = t || ''; x.play.append(l); return l; },
      chips(label, n) { const c = el(`<div class="chips" aria-label="${label}"></div>`); c.show = a => { c.innerHTML = a.map(t => `<span class="chip">${t}</span>`).join('') + '<span class="chip empty"></span>'.repeat(Math.max(0, n - a.length)); }; c.show([]); x.play.append(c); return c; },
      go(label, fn) { const b = btn(label, 'go big', fn); x.acts.append(b); b.focus({ preventScroll: true }); return b; },
      win(k, word) { A.good(k); m.mood('wow', 1100); S.cheer(); if (word) x.pow(word); }, oops() { A.soft(); m.mood('think', 1300); }
    };
    q('.hear').onclick = () => speak(true); app.innerHTML = ''; app.append(root); app.scrollTop = 0; S.mount(N.layout === 'float' ? root : q('.hole'), q('.hole')); pop('.bubble', { y: -20 }); return x;
  }

  /* ---------- routes ---------- */
  const go = r => { if (location.hash.slice(1) === r) render(); else location.hash = r; };
  function render() { const [n, a] = (location.hash.slice(1) || 'start').split('/'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); (({ start, film, where, map, chapter, level, boss, encore, make, words, done })[n] || start)(a); }
  addEventListener('hashchange', render);
  const nextCh = () => N.chapters.find(c => !(st.ch[c.id] || {}).done);

  let heroT;
  function start() {
    view('start', 'Number Nights · Night ' + N.n, N.color); app.innerHTML = startHTML; const hero = app.querySelector('.hero'), nx = nextCh(), cta = app.querySelector('.cta'); cta.innerHTML = '';
    cta.append(btn(st.film ? (nx ? 'Keep going' : 'Practise') : N.start || 'Start the night', 'go big', () => { A.start(); go(!st.film ? 'film' : nx ? 'chapter/' + nx.id : 'level/easy'); })); if (st.film) cta.append(btn(UI.map, '', () => go('map')));
    const m = mascot('hero-mas'); m.mood('dance'); hero.append(m); S.mount(hero, app.querySelector('.hero-hole')); let i = 0; S.run(N.hero[0]); clearInterval(heroT); heroT = setInterval(() => { if (!hero.isConnected) return clearInterval(heroT); S.run(N.hero[++i % N.hero.length]); }, N.heroMs || 3200);
  }
  function film() {
    view('film', N.filmTitle || 'Tonight…', N.color); const root = el('<section class="film"><div class="hole"></div><div class="cap"><div class="bubble"><p class="prompt" aria-live="polite"></p><div class="row"></div></div></div></section>'), p = root.querySelector('.prompt'), row = root.querySelector('.row'), m = mascot(); root.querySelector('.cap').prepend(m); app.append(root); S.mount(root, root.querySelector('.hole')); let i = -1;
    const step = async () => { const me = ++i, [t, cmds, mood] = N.film[i]; p.innerHTML = fmt(t); m.mood(mood || 'talk'); A.speak(t); A.note(5 + i * 2); row.innerHTML = ''; if (i < N.film.length - 1) row.append(btn('Skip', 'lite', end), btn('Next', 'go', step)); else row.append(btn('Let\'s find out', 'go big', end)); row.lastChild.focus({ preventScroll: true }); for (const c of [].concat(cmds)) { await S.run(c); await S.wait(900); if (i !== me || !root.isConnected) return; } };
    const end = () => { st.film = true; save(); go('where'); }; step();
  }
  const card = (c, no, title, sub, tag, fn, cls) => { const b = el(`<button class="card ${cls || ''}" style="--c:${c}"><i class="no ${String(no).length > 1 ? 'sm' : ''}" aria-hidden="true">${no}</i><span class="tx"><strong>${title}</strong><span>${sub}</span>${tag ? `<em>${tag}</em>` : ''}</span></button>`); b.onclick = () => { A.tap(4); fn(); }; return b; };
  function where() {
    view('page', 'Pick a start', N.color); const c = N.chapters, root = el('<section class="page mid"><h1>Where do you want to start?</h1><div class="cards"></div><p class="lead">You can change this any time.</p></section>');
    root.querySelector('.cards').append(card(c[0].color, 1, 'From the beginning', c[0].name, '', () => go('chapter/' + c[0].id)), card(c[2].color, 3, 'I know a bit', `Skip to ${c[2].name}`, '', () => go('chapter/' + c[2].id)), card(N.levels.hard, '!', 'Challenge me', 'Go straight to hard questions', '', () => go('level/hard'))); app.append(root); pop('.card');
  }
  function map() {
    view('map', UI.map, N.color); const nx = nextCh(), root = el(`<section class="page"><h1>${UI.map}</h1><div class="cards a"></div><h2>Practice</h2><div class="cards b"></div><h2>Extras</h2><div class="cards c"></div></section>`), [a, b, c] = ['.a', '.b', '.c'].map(s => root.querySelector(s));
    N.chapters.forEach((k, i) => { const s = st.ch[k.id] || {}; a.append(card(k.color, i + 1, k.name, k.idea, s.done ? 'Done' : s.step ? 'Keep going' : k === nx ? 'Start here' : '', () => go('chapter/' + k.id), k === nx ? 'next' : '')); });
    for (const l of N.LEVELS) b.append(card(N.levels[l], { easy: '★', medium: '★★', hard: '★★★' }[l], cap(l), '12 questions', `Round ${st.rounds[l]}`, () => go('level/' + l))); b.append(card(N.levels.boss, '♛', 'Boss', `${N.BOSS.length} tricky questions`, st.done.boss ? 'Beaten' : '', () => go('boss')));
    if (st.encore.length) b.append(card('#fff', '↻', 'Encore', 'Another go at the tricky ones', `${Math.min(8, st.encore.length)} waiting`, () => go('encore'))); c.append(card(N.levels.medium, '✎', N.make.name, N.make.about, '', () => go('make')), card(N.levels.easy, 'abc', UI.words, `Hear and spell ${N.words.length} maths words`, `${Object.keys(st.words).length} of ${N.words.length}`, () => go('words'))); if (NIGHTS[N.n]) c.append(card(N.color, '→', `Night ${N.n + 1}`, nightName(N.n + 1), '', () => { location.href = nightUrl(N.n + 1); })); app.append(root); pop('.card');
  }

  /* ---------- a chapter: tinker → predict → name the rule → 5 questions ---------- */
  function chapter(id) {
    const ci = N.chapters.findIndex(c => c.id === id), c = N.chapters[ci]; if (!c) return go('map'); view('chapter', c.name, c.color); const s = st.ch[id] = st.ch[id] || { step: 0, visit: 1 }; if (s.step >= 8) { s.step = 0; s.visit = (s.visit || 1) + 1; } const at = k => { s.step = k; save(); progress(k / 8 * 100); };
    const lab = () => { at(0); N.labs[id](scene(c.name), S, predict); };
    function predict() {
      at(1); const list = c.predict.game || [c.predict], x = scene('What do you think?'); let i = 0;
      const ask = () => { const p = list[i]; x.clear(); if (list.length > 1) x.badge(`Guess ${i + 1} of ${list.length}`); x.prompt(p.prompt); S.run(p.view); const o = el(`<div class="opts ${size(p.options)}"></div>`);
        p.options.forEach(v => o.append(btn(v, '', b => { o.querySelectorAll('button').forEach(z => { z.disabled = z !== b; }); const ok = v === p.answer; if (ok) b.classList.add('yes'); S.run(p.reveal); ok ? x.win(2, 'YES!') : (A.tap(1), x.mood('think', 1400)); x.tell(ok ? 'good' : 'tip', ok ? p.yes || p.why : p.no || p.why); i++; x.go(i < list.length ? 'Next guess' : 'Show me the rule', i < list.length ? ask : rule); }))); x.play.append(o); }; ask();
    }
    function rule() {
      at(2); const r = c.rule, x = scene('The rule'); x.prompt(r.title, true); const ol = el('<ol class="steps rule"></ol>'); x.play.append(ol); let i = 0; const b = btn('Next step', 'go big', () => step()); x.acts.append(b);
      const step = () => { ol.innerHTML = ''; const [t, cmd] = r.steps[i]; ol.append(el(`<li class="now"><span>${fmt(t)}</span></li>`)); ol.style.counterReset = `s ${i}`; S.run(cmd); A.note(4 + i); x.mood('talk'); A.speak(t, false, () => x.mood('happy')); x.badge(`The rule · ${i + 1} of ${r.steps.length}`); pop('.steps .now', { y: 20 }); i++; if (i === r.steps.length) { b.textContent = 'Now I\'ll try'; b.onclick = () => quiz(0); } }; step();
    }
    function quiz(k) { const qs = N.chapterSet(id, s.visit), tag = ['Together', 'With hints', 'With hints', 'On your own', 'On your own']; const one = i => { at(3 + i); if (i >= 5) return finish(); ask(qs[i], { where: 'chapter:' + id, badge: `${tag[i]} · ${i + 1} of 5`, coach: !i }, () => one(i + 1)); }; one(k); }
    function finish() { const first = !s.done; s.done = true; s.step = 8; if (first) earn(10); save(); const nx = N.chapters[ci + 1], x = scene(`${UI.chapter} complete`); x.prompt(c.found); S.run(c.end || c.rule.steps[c.rule.steps.length - 1][1]); x.mood('wow', 1700); x.pow('DONE!'); A.win(); S.cheer(undefined, undefined, 70); const a = el('<p class="ans"></p>'); a.textContent = unit(st.pts) + (first ? ' (+10)' : ''); x.play.append(a); x.go(nx ? `Next: ${nx.name}` : 'On to practice', () => go(nx ? 'chapter/' + nx.id : 'level/easy')); x.acts.append(btn(UI.map, 'lite', () => go('map'))); }
    const k = s.step || 0; ([lab, predict, rule][k] || (() => quiz(k - 3)))();
  }
  const size = o => o.some(v => String(v).length > 16) ? 'long' : o.length > 4 ? 'many' : o.some(v => String(v).length > 7) ? 'mid' : '';

  /* ---------- one question ---------- */
  function ask(q, ctx, next) {
    const x = scene(ctx.badge), t0 = Date.now(), given = [], tags = []; let tries = 0, hints = 0, over = false, value = null; x.prompt(q.prompt); S.run(q.view);
    const check = btn('Check', 'go', () => submit(q.kind === 'stage' ? q.value(S.s) : value)), hint = btn('Hint', 'lite', giveHint), ready = v => { value = v; check.disabled = v === null; }; check.disabled = q.kind !== 'stage'; let again;
    if (q.kind === 'choice') { const o = el(`<div class="opts ${size(q.options)}"></div>`); q.options.forEach(v => o.append(btn(typeof v === 'number' ? window.NK.num(v) : v, '', b => { if (over) return; if (v !== q.answer) { b.classList.add('out'); b.disabled = true; } submit(v); }))); x.play.append(o); }
    else if (q.kind === 'multi') { const on = new Set(), o = el('<div class="opts many"></div>'); if (q.options.some(v => String(v).length > 7)) o.classList.add('wide'); q.options.forEach((v, i) => { const b = btn(typeof v === 'number' ? window.NK.num(v) : v, '', () => { on.has(v) ? on.delete(v) : on.add(v); b.setAttribute('aria-pressed', on.has(v)); A.tap(i); ready(on.size ? [...on] : null); }); b.setAttribute('aria-pressed', 'false'); o.append(b); }); x.play.append(o); }
    else if (q.kind === 'pad') {
      let s = '', neg = false; const box = el('<div class="pad"><output aria-label="Your answer">?</output></div>'), o = box.firstChild, show = () => { o.textContent = (neg ? '−' : '') + (s || (neg ? '' : '?')); const v = parseFloat(s); ready(isNaN(v) ? null : neg ? -v : v); };
      const put = k => { if (over) return; if (k === 'x') { s ? s = s.slice(0, -1) : neg = false; } else if (k === '−') neg = !neg; else if (k === '.') { if (!s.includes('.')) s = (s || '0') + '.'; } else s = (s + k).replace(/^0+(?=\d)/, '').slice(0, 7); A.tap(+k || 0); show(); };
      const del = btn('⌫', '', () => put('x')); del.setAttribute('aria-label', 'Delete'); box.append(del); for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]) box.append(btn(k, '', () => put(k))); if (q.neg) { const b = btn('−', 'wide', () => put('−')); b.setAttribute('aria-label', 'Minus sign'); box.append(b); } if (q.dec) { const b = btn('.', 'wide', () => put('.')); b.setAttribute('aria-label', 'Decimal point'); box.append(b); } x.play.append(box); again = () => { s = ''; neg = false; show(); };
      const h = e => { if (!x.alive()) return removeEventListener('keydown', h); if (over || document.querySelector('dialog[open]')) return; if (/^\d$/.test(e.key)) put(e.key); else if (e.key === 'Backspace') put('x'); else if (e.key === '-' && q.neg) put('−'); else if (e.key === '.' && q.dec) put('.'); else if (e.key === 'Enter' && value !== null && !e.target.closest('button')) submit(value); }; addEventListener('keydown', h);
    } else if (q.kind === 'order') { let v = []; const row = el('<div class="order" aria-live="polite"></div>'), o = el(`<div class="opts ${q.options.some(s => String(s).length > 7) ? 'many wide' : 'many'}"></div>`), undo = btn('Undo', 'lite', () => { v.pop(); A.tap(0); draw(); }), draw = () => { row.innerHTML = q.options.map((_, i) => `<span class="${v[i] !== undefined ? 'full' : ''}">${v[i] !== undefined ? v[i] : i + 1}</span>`).join(''); [...o.children].forEach((b, i) => { b.disabled = v.includes(q.options[i]); }); undo.disabled = !v.length; ready(v.length === q.options.length ? v.slice() : null); }; q.options.forEach((n, i) => o.append(btn(n, '', () => { v.push(n); A.note(4 + i); draw(); }))); x.play.append(row, o); x.acts.append(undo); again = () => { v = []; draw(); }; draw(); }
    else if (q.kind === 'stage') x.play.append(steppers(q.steppers, s => q.sound ? q.sound(A, s) : A.tap(Object.values(s).find(v => typeof v === 'number') || 0)));
    x.acts.append(hint); if (q.kind !== 'choice') x.acts.append(check); if (ctx.coach) x.tell('tip', q.hints[0]);

    function giveHint() { if (over) return; hints++; const i = ctx.coach ? hints : hints - 1; if (i === 0) { x.tell('tip', q.hints[0]); hint.textContent = 'Another hint'; } else if (i === 1) { x.tell('tip', q.hints[1]); if (q.kind !== 'stage') S.run(q.show); hint.textContent = 'See it solved'; } else return solve(false); x.mood('think', 1500); A.note(2, .5); }
    function submit(v) {
      if (over || v === null || v === undefined) return; given.push(q.showValue ? q.showValue(v) : Array.isArray(v) ? v.join(q.kind === 'order' ? ' → ' : ', ') : String(v)); if (N.judge(q, v)) return solve(true);
      tries++; streak = 0; const [m, tag] = q.why(v); if (tag) tags.push(tag); x.oops(); x.tell('try', m); if (tries >= 2 && !hints) hint.classList.add('yes'); if (again) again();
    }
    function solve(ok) {
      over = true; const first = ok && !tries, clean = first && !hints; streak = first ? streak + 1 : 0; st.best = Math.max(st.best, streak);
      st.log.push({ t: Date.now(), w: ctx.where, id: q.id, seed: q.seed, s: q.skill, l: q.level, p: plain(q.prompt), a: N.answerText(q), g: given, ok: first, h: hints, seen: !ok, sec: Math.min(600, Math.round((Date.now() - t0) / 1000)), tags }); if (st.log.length > 600) st.log = st.log.slice(-600);
      if (ctx.where === 'encore') { if (clean) st.encore = st.encore.filter(e => e !== q.id); } else if (!clean && !st.encore.includes(q.id)) st.encore.push(q.id); if (ok) earn(clean ? 3 : 1); else save();
      x.clear(); const a = el('<p class="ans"></p>'); a.textContent = N.answerText(q); x.play.append(a, el(`<ol class="steps">${q.steps.map(s => `<li><span>${fmt(s)}</span></li>`).join('')}</ol>`)); S.run(q.end || q.show); if (ok) { x.win(streak, streak >= 5 && streak % 5 === 0 ? `${streak} IN A ROW!` : clean ? (N.cries || ['YES!', 'BOOM!', 'ZAP!', 'PERFECT!'])[st.log.length % 4] : 'GOT IT!'); x.badge(`+${unit(clean ? 3 : 1)}`); } else x.badge('Here is how it works');
      x.go(ctx.last ? 'Finish' : 'Next', next); if (ok && streak && streak % 5 === 0) x.acts.append(btn('♪ Jam break', 'lite', jam)); ctx.result && ctx.result(clean);
    }
  }

  /* ---------- rounds ---------- */
  function run(qs, where, name, end) { let clean = 0; const miss = new Set(), one = i => { progress(i / qs.length * 100); if (i >= qs.length) return end(clean, [...miss]); ask(qs[i], { where, badge: `${name} · ${i + 1} of ${qs.length}`, last: i === qs.length - 1, result: c => c ? clean++ : miss.add(qs[i].skill) }, () => one(i + 1)); }; one(0); }
  function result({ title, clean, total, miss, buttons }) { view('page', 'Results'); document.body.dataset.result = total; progress(100); A.win(); const root = el(`<section class="page"><h1>${title}</h1><div class="score"><div><b>${clean}/${total}</b>right first time, no hints</div><div><b>${st.pts}</b>${N.unit[1]} in total</div></div><div>${miss.length ? `<p class="lead">Good to practise next:</p><ul>${miss.map(m => `<li>${N.skills[m]}</li>`).join('')}</ul>` : '<p class="lead">Nothing tripped you up. Try something harder!</p>'}</div><div class="row"></div></section>`); buttons.forEach(([t, r, c]) => root.querySelector('.row').append(btn(t, c, () => go(r)))); app.append(root); pop('.score div,.row .btn'); }
  function level(l) { if (!N.LEVELS.includes(l)) return go('map'); const r = st.rounds[l], qs = N.levelSet(l, r), nx = { easy: 'medium', medium: 'hard', hard: 'boss' }[l]; view('level', cap(l), N.levels[l]); run(qs, `${l}:${r}`, cap(l), (clean, miss) => { st.done[l]++; st.rounds[l]++; earn(10); result({ title: `${cap(l)} round ${r} done!`, clean, total: qs.length, miss, buttons: [[nx === 'boss' ? 'Face the boss' : `Next: ${cap(nx)}`, nx === 'boss' ? 'boss' : 'level/' + nx, 'go big'], ['New round, new numbers', 'level/' + l, ''], ...(st.encore.length ? [['Encore: tricky ones', 'encore', '']] : []), [UI.map, 'map', 'lite']] }); }); }
  function boss() { view('boss', 'Boss', N.levels.boss); run(N.BOSS, 'boss', 'Boss', (clean, miss) => { st.done.boss++; earn(25); result({ title: 'You beat the boss!', clean, total: N.BOSS.length, miss, buttons: [[N.make.name, 'make', 'go big'], ['Finish the night', 'done', ''], [UI.map, 'map', 'lite']] }); }); }
  function encore() { if (!st.encore.length) return go('map'); view('encore', 'Encore', N.color); const seed = 'encore-' + Date.now(), qs = st.encore.slice(0, 8).map(i => N.make_(i, seed)).filter(Boolean); run(qs, 'encore', 'Encore', (clean, miss) => result({ title: 'Encore finished!', clean, total: qs.length, miss, buttons: [...(st.encore.length ? [['More encore', 'encore', 'go big']] : [[UI.map, 'map', 'go big']]), ['Hard questions', 'level/hard', '']] })); }
  /* the way on: every night leads to the next one */
  const NIGHTS = ['endless-zoom', 'nothing-shop', 'dot-disco', 'root-cellar', 'stack-attack', 'spiral-season', 'pinball-pyramid', 'backstage-shuffle', 'hotel-forever', 'frost-forge', 'proof-court', 'grand-gala'], two = n => String(n).padStart(2, '0'), nightUrl = n => `../night${two(n)}-${NIGHTS[n - 1]}/index.html`, nightName = n => NIGHTS[n - 1].split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  function done() { view('page', 'Good night', N.color); A.win(); const t = N.chapters.filter(c => (st.ch[c.id] || {}).done).length, root = el(`<section class="page"><h1>${N.bye || 'Good night!'}</h1><div class="score"><div><b>${st.pts}</b>${N.unit[1]}</div><div><b>${t}/${N.chapters.length}</b>${UI.chapter.toLowerCase()}s</div><div><b>${st.log.length}</b>questions tried</div><div><b>${st.best}</b>best streak</div></div><p class="lead">${N.bed}</p><div class="row"></div></section>`); const row = root.querySelector('.row'); if (NIGHTS[N.n]) row.append(btn(`Next night: ${nightName(N.n + 1)}`, 'go big', () => { location.href = nightUrl(N.n + 1); })); row.append(btn(UI.map, N.n < 12 ? '' : 'go big', () => go('map')), btn('All the nights', '', () => { location.href = '../index.html'; })); app.append(root); pop('.score div'); }
  function make() { view('make', N.make.name, N.color); progress(0); const x = scene(N.make.name); N.make.run(x, S); x.acts.append(btn('Save the picture', 'go', () => { const a = el(`<a download="${N.slug || 'night' + N.n}.png"></a>`); a.href = S.cv.toDataURL('image/png'); document.body.append(a); a.click(); a.remove(); x.tell('good', 'Saved in your downloads.'); A.win(); }), btn(UI.map, 'lite', () => go('map'))); }

  /* ---------- words ---------- */
  function words() { view('page', UI.words, N.color); const root = el(`<section class="page"><h1>${UI.words}</h1><p class="lead">Tap a word to hear it. Then try to spell it.</p><div class="cards"></div></section>`); N.words.forEach((w, i) => root.querySelector('.cards').append(card(N.chapters[i % N.chapters.length].color, w[0][0].toUpperCase(), w[0], w[2], st.words[w[0]] ? st.words[w[0]] + ' done' : '', () => { A.speak(`${w[0]}. ${w[2]}`, true); spell(w); }))); app.append(root); pop('.card'); }
  function spell([word, say, mean, tipText], mode) {
    mode = mode || 'Guide'; view('page', 'Spell it', N.color); let at = 0, miss = 0; const root = el('<section class="page mid"><div class="row m" role="group" aria-label="Help level"></div><p class="lead d"></p><div class="letters" aria-live="polite"></div><p class="lead tip"></p><div class="keys"></div><div class="row z"></div></section>'), q = s => root.querySelector(s), L = q('.letters'), tip = q('.tip'), entry = N.words.find(w => w[0] === word); q('.d').innerHTML = fmt(mean);
    for (const m of ['Guide', 'Hint', 'Master']) { const b = btn(m, 'lite', () => spell(entry, m)); b.setAttribute('aria-pressed', m === mode); q('.m').append(b); }
    const draw = () => { L.innerHTML = [...word].map((c, i) => i < at ? `<span>${c}</span>` : `<span class="gh ${i === at ? 'cur' : ''}">${mode === 'Guide' || (mode === 'Hint' && (i === 0 || (miss > 1 && i === at))) ? c : ''}</span>`).join(''); };
    const type = c => { if (at >= word.length) return; if (c === word[at]) { A.note(4 + at); at++; miss = 0; tip.textContent = ''; draw(); if (at === word.length) win(); } else { miss++; A.soft(); tip.textContent = miss > 1 ? tipText : 'Not that one. Say the word slowly and listen.'; draw(); } };
    const win = () => { const rank = { Guide: 1, Hint: 2, Master: 3 }; if ((rank[st.words[word]] || 0) < rank[mode]) { st.words[word] = mode; earn(rank[mode]); } A.win(); A.speak([...word].join(', ') + '. ' + word, true); tip.textContent = `You spelled ${word}!`; q('.keys').hidden = true; const nm = { Guide: 'Hint', Hint: 'Master' }[mode], nx = N.words[(N.words.indexOf(entry) + 1) % N.words.length]; q('.z').innerHTML = ''; q('.z').append(nm ? btn(`Try ${nm} mode`, 'go big', () => spell(entry, nm)) : btn('Next word', 'go big', () => spell(nx)), btn('All words', 'lite', words)); q('.z').firstChild.focus(); };
    for (const r of ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']) { const d = el('<div></div>'); for (const c of r) { const b = el(`<button class="${'aeiou'.includes(c) ? 'v' : ''}">${c}</button>`); b.onclick = () => type(c); d.append(b); } q('.keys').append(d); } q('.z').append(btn('Hear it', 'lite', () => A.speak(word, true)), btn('Letter by letter', 'lite', () => A.speak([...word].join(', '), true)), btn('All words', 'lite', words)); app.append(root); draw(); tip.textContent = mode === 'Master' ? '' : say;
    const h = e => { if (!root.isConnected) return removeEventListener('keydown', h); if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !document.querySelector('dialog[open]')) type(e.key.toLowerCase()); }; addEventListener('keydown', h);
  }

  /* ---------- menu and jam ---------- */
  function menu() {
    const d = $('#menu'); d.innerHTML = `<div class="dl"><h2>Menu</h2><label>Volume<input type="range" min="0" max="1" step=".05" value="${A.S.vol}"></label><div class="s"></div><div class="row"></div><p><a href="teacher.html">Teacher and parent page</a><br>LearnFun: <a href="https://learnfun.in" target="_blank" rel="noopener">learnfun.in</a> · <a href="${WA}" target="_blank" rel="noopener">WhatsApp +91 80024 16363</a> · <a href="tel:+918839694312">Phone +91 88396 94312</a></p></div>`;
    d.querySelector('input').oninput = e => { A.set('vol', +e.target.value); A.tap(3); }; const sw = (t, get, set) => { const b = el(`<button class="sw" role="switch" aria-checked="${get()}">${t}</button>`); b.onclick = () => { set(!get()); b.setAttribute('aria-checked', get()); A.tap(4); }; d.querySelector('.s').append(b); };
    [['Music', 'music'], ['Sound effects', 'sfx'], [`${N.mascotName} reads aloud`, 'voice']].forEach(([t, k]) => sw(t, () => A.S[k], v => A.set(k, v))); sw('Focus mode', () => document.body.classList.contains('focus'), v => document.body.classList.toggle('focus', v));
    d.querySelector('.row').append(btn('Close', 'go', () => d.close()), btn(UI.map, 'lite', () => { d.close(); go('map'); }), btn('Start screen', 'lite', () => { d.close(); go('start'); }), btn('All nights', 'lite', () => { location.href = '../index.html'; })); d.showModal();
  }
  function jam() { const d = $('#jam'); d.innerHTML = '<div class="dl"><h2>Jam break!</h2><p>Tap the pads, or press 1 to 8. Every mix sounds good.</p><div class="pads"></div></div>'; const hit = (b, i) => { i < 4 ? A.chord([i, i + 2, i + 4]) : A.note(i + 3); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 140); }, bs = window.NK.range(0, 7).map(i => { const b = el(`<button style="--c:${S.look.pop[i % S.look.pop.length]}" aria-label="Pad ${i + 1}"></button>`); b.onpointerdown = () => hit(b, i); b.onclick = e => { if (!e.detail) hit(b, i); }; return b; }); d.querySelector('.pads').append(...bs); d.querySelector('.dl').append(btn('Back to it', 'go', () => d.close())); d.onkeydown = e => { if (/^[1-8]$/.test(e.key)) hit(bs[e.key - 1], e.key - 1); }; d.showModal(); }
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  $('#bMap').onclick = () => go('map'); $('#bMenu').onclick = menu; $('#bMute').onclick = () => { A.start(); A.set('mute', !A.S.mute); }; $('#bPts').onclick = () => go('map');
  A.onChange(s => { document.body.classList.toggle('muted', s.mute); $('#bMute').setAttribute('aria-pressed', !s.mute); }); save(); if (document.fonts && document.fonts.load) document.fonts.load(`40px ${S.look.font}`).catch(() => {}); render();
})();
