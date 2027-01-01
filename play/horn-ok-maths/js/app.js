/* Horn OK Maths: the screens and the lesson flow */
(function (root) {
  'use strict';
  const HO = root.HO, P = HO.P, A = HO.audio, { el, btn, esc, GEARS, range } = HO, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], G = root.gsap, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOADS = 10, BIG = 12, FIRST = 8; let db = HO.db(), run = null, cur = null, K = null;
  const kid = () => db.kids.find(k => k.id === db.cur) || null, save = () => { if (!(run && run.teach)) HO.save(HO.KEY, db); }, moves = () => !calm && G && !HO.fast;
  const UI = HO.ui = { get run() { return run; }, get cur() { return cur; }, get K() { return K; } }; HO.kid = kid; HO.keep = save;

  /* ---------- words the child can tap ---------- */
  const words = t => String(t).split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
  function say(t, box, quiet) { box.innerHTML = words(t); box.dataset.say = t; box.also = null; if (!quiet) read(box); }
  /* a question with no picture is told on the board, one card for each sentence. The bubble keeps the last one: what to find */
  const cut = t => t.split(/(?<=[.?!]["”]?)\s+/), line = t => `<p>${t.split(/\s+/).map(w => `<span class="w${/\d/.test(w) ? ' n' : ''}">${esc(w)}</span>`).join(' ')}</p>`;
  function tell(q) { const S = cut(q.ask), box = $('#say'), b = $('#board'), one = S.length === 1; if (q.pic || cur.part || q.mode !== 'num' && (q.mode !== 'pick' || one)) return say(q.ask, box); const st = el('div', 'story' + (one ? ' one' : ''), (one ? S : S.slice(0, -1)).map(line).join('')); b.prepend(st); b.classList.add('told'); say(one ? 'Work it out.' : S[S.length - 1], box, true); box.dataset.say = q.ask; box.also = st; box.solo = one; read(box); }
  function read(box, done) { const ws = [...(box.also ? box.also.querySelectorAll('.w') : []), ...(box.also && box.solo ? [] : box.querySelectorAll('.w'))]; mood('talk'); A.speak(box.dataset.say, { word: i => ws.forEach((w, k) => w.classList.toggle('lit', k === i)), done: () => { ws.forEach(w => w.classList.remove('lit')); mood(); if (done) done(); } }); }
  document.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) { w.classList.add('lit'); setTimeout(() => w.classList.remove('lit'), 700); A.speak(w.textContent, { force: true }); } });
  let who = 'bijli', base = 'happy'; function mood(m) { const b = $('#face'); if (b) b.innerHTML = HO[who](m || base); } const cast = (w, m = 'happy') => { who = w; base = m; mood(); };

  /* ---------- small effects ---------- */
  function burst(at, n = 26) { if (!moves()) return; const r = at.getBoundingClientRect(), box = $('#fx'); for (let i = 0; i < n; i++) { const d = el('i', 'bit'); d.style.background = [P.C.gold, P.C.pink, P.C.leaf, P.C.blue][i % 4]; if (i % 3 === 0) d.style.borderRadius = '50%'; d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px'; box.append(d); const a = Math.random() * 6.3, v = 90 + Math.random() * 230; G.to(d, { x: Math.cos(a) * v, y: Math.sin(a) * v + 130, rotation: Math.random() * 500, opacity: 0, duration: .9 + Math.random() * .6, ease: 'power2.out', onComplete: () => d.remove() }); } }
  function shout(t) { if (HO.fast) return; const d = el('div', 'shout', `<b>${t}</b>`); $('#fx').append(d); setTimeout(() => d.remove(), 950); } HO.shout = shout; HO.burst = burst;
  const pop = e => { if (moves()) G.fromTo(e, { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, ease: 'back.out(1.7)', clearProps: 'transform,opacity' }); };

  /* ---------- screens ---------- */
  function show(n) { document.body.dataset.screen = n; $$('main > section').forEach(s => { s.hidden = s.id !== n; }); $('#top').hidden = n === 'cover'; scrollTo(0, 0); }
  const title = t => { $('#where').textContent = t; document.title = t ? t + ' | Horn OK Maths' : 'Horn OK Maths: Grade 2 Maths Games and Practice | LearnFun'; };
  const LIST = HO.LIST(), doneL = id => !!(kid() && kid().les[id] && kid().les[id].done), nextUp = () => { const k = kid(), f = k && k.start ? LIST.indexOf(k.start) : 0; return LIST.slice(f).find(i => !doneL(i)) || LIST.find(i => !doneL(i)) || null; };
  const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; }; HO.go = go;
  const truckOf = (k, o) => HO.truck(k.paint, { name: k.name, ...o }); HO.truckOf = truckOf;
  const honk = (k, f) => A.horn(k ? k.horn : HO.HORN, k && k.voice || 'harmonium', f); HO.honk = honk;
  function route() {
    A.hush(); A.think(false); run = null; cur = null; closeCard(); $('#teachbar').hidden = true; document.body.classList.remove('teaching'); HO.penOff(); const [p, a, b] = location.hash.slice(1).split('/');
    if (p === 'teach' && HO.lesson(a)) return lesson(a, b || 'door', true);
    if (!p || p === 'parents') { show('cover'); title(''); if (p) $('#parents').scrollIntoView(); return; }
    if (!kid()) return hello(location.hash.slice(1));
    if (p === 'play' && HO.lesson(a)) return lesson(a); if (p === 'big' && HO.CH[a - 1]) return bigLoad(+a); if (p === 'fix') return garage(); if (p === 'ten') return ten(); if (p === 'find') return find();
    if (p === 'words' && HO.CH[a - 1]) return HO.words(+a, show, title); if (p === 'paint') return HO.paintShop(show, title); if (p === 'horn') return HO.hornMaker(show, title); return road(a);
  }
  addEventListener('hashchange', route);

  /* ---------- the card that opens over everything ---------- */
  function card(html, cls = '') { const c = $('#card'); c.hidden = false; c.innerHTML = `<div class="sheet ${cls}" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; const s = c.firstChild; pop(s); s.focus({ preventScroll: true }); return s; } HO.card = card;
  function closeCard() { const c = $('#card'); c.hidden = true; c.innerHTML = ''; }
  const x = s => s.prepend(btn('ib x', HO.icon('close'), () => { closeCard(); A.tick(); if (document.body.dataset.screen === 'cover' && location.hash && !kid()) location.hash = ''; }, 'Close'));

  /* ---------- name and first gear ---------- */
  const ABOUT = { 1: 'One small step', 2: 'Think a bit more', 3: 'A real puzzle' };
  function hello() {
    show('cover'); let g = 1; const s = card(`<h2>Who is driving today?</h2><label class="fld">Your first name<input id="nm" maxlength="12" autocomplete="off" placeholder="Name"></label><p class="big">Pick a gear. You can change it any time.</p><div class="gears">${[1, 2, 3].map(z => `<button type="button" class="gearb" data-g="${z}" aria-pressed="${z === g}">${HO.gear(z)}<b>${GEARS[z].name}</b><small>${ABOUT[z]}</small></button>`).join('')}</div><div class="row"><button type="button" class="btn go xl" id="okgo">Start the truck</button><button type="button" class="btn" id="okfind">Find my stop</button></div><p class="small">"Find my stop" asks six questions and picks a good place to begin.</p>`, 'hello'); x(s);
    s.querySelectorAll('.gearb').forEach(b => { b.onclick = () => { g = +b.dataset.g; s.querySelectorAll('.gearb').forEach(o => o.setAttribute('aria-pressed', o === b)); A.jump(g * 2); }; }); const mk = h => () => { const k = HO.newKid(s.querySelector('#nm').value.trim() || 'Driver'); k.gear = g; db.kids.push(k); db.cur = k.id; save(); closeCard(); honk(k); go(h); }; s.querySelector('#okgo').onclick = mk('play/1.1'); s.querySelector('#okfind').onclick = mk('find');
  }

  /* ---------- the road ---------- */
  const dots = id => { const l = kid().les[id] || {}; return [1, 2, 3].map(g => `<i class="g${g}${l[g] ? ' got' : ''}"></i>`).join(''); };
  function road(at) {
    show('road'); title('The road'); const k = kid(), up = nextUp(), here = +(at || (up || '11.1').split('.')[0]), done = LIST.filter(doneL).length, box = $('#road');
    box.innerHTML = `<div class="lane" tabindex="0" aria-label="The road. Scroll sideways to see all 11 stops.">${HO.CH.map(c => { const all = c.les.every(l => doneL(l.id)); return `<section class="stop${c.n === 6 ? ' night' : ''}" id="s${c.n}" style="--sky:${HO.skyOf(c.n)}"><div class="view">${HO.scene(c.n)}<header><b class="sn">${c.n}</b><div><h2>${c.name}</h2><p>${c.topic}</p></div></header>${c.n === here ? `<button type="button" class="parked" aria-label="Sound the horn">${truckOf(k)}</button>` : ''}</div><div class="tar"></div><div class="side"><ol>${c.les.map((l, i) => `<li><a class="ms${doneL(l.id) ? ' done' : ''}${l.id === up ? ' up' : ''}" href="#play/${l.id}"><span class="stone">${doneL(l.id) ? P.thing(HO.stickerOf(l.id)) : `<b>${i + 1}</b>`}</span><span class="mn">${l.name}</span><span class="gd" aria-hidden="true">${dots(l.id)}</span></a></li>`).join('')}</ol><div class="row"><a class="btn sm${all && !k.big[c.n] ? ' go' : ''}" href="#big/${c.n}">${k.big[c.n] ? 'Big Load again' : 'The Big Load'}</a><a class="btn sm" href="#words/${c.n}">Words</a></div></div></section>`; }).join('')}</div><button type="button" class="ib arrow prev" aria-label="Stop before">${HO.icon('back')}</button><button type="button" class="ib arrow nxt" aria-label="Next stop">${HO.icon('back')}</button>
      <nav class="dock" aria-label="Your truck">${up ? `<a class="btn go xl cont" href="#play/${up}">${done ? 'Drive on' : 'Start'}: ${HO.lesson(up).name}</a>` : '<a class="btn go xl cont" href="#ten">All 47 done! Play Today’s Ten</a>'}<a class="btn" href="#paint">Paint shop</a><a class="btn" href="#horn">Horn</a>${done > 1 ? '<a class="btn" href="#ten">Today’s Ten</a>' : ''}${k.fix.length ? `<a class="btn" href="#fix">Garage: ${k.fix.length}</a>` : ''}</nav>`;
    const lane = box.querySelector('.lane'), to = (n, smooth) => { const s = $('#s' + n); if (s) lane.scrollTo({ left: s.offsetLeft - (lane.clientWidth - s.offsetWidth) / 2, behavior: smooth && !calm ? 'smooth' : 'instant' }); }, mid = () => { const m = lane.scrollLeft + lane.clientWidth / 2; return HO.CH.findIndex(c => { const s = $('#s' + c.n); return s.offsetLeft + s.offsetWidth > m; }) + 1 || 11; };
    let last = here; A.use(here); to(here); box.querySelector('.prev').onclick = () => { A.whoosh(false); to(Math.max(1, mid() - 1), true); }; box.querySelector('.nxt').onclick = () => { A.whoosh(); to(Math.min(11, mid() + 1), true); }; lane.onscroll = () => { const m = mid(); if (m !== last) { last = m; A.use(m); A.note(m); } };
    lane.onwheel = e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); lane.scrollLeft += e.deltaY; } }; const t = box.querySelector('.parked'); if (t) t.onclick = () => { honk(k); shout('HONK!'); };
  }

  /* ---------- a lesson ---------- */
  function lesson(id, at, teach) {
    const L = HO.lesson(id), k = kid(), set = teach ? 90 : ((k.sets[id] || 0) + 1); if (!teach) { k.sets[id] = set; k.days[new Date().toLocaleDateString('en-CA')] = 1; save(); }
    run = { kind: 'lesson', id, L, set, teach, gear: teach ? 2 : k.gear || 1, n: { 1: 0, 2: 0, 3: 0 }, seen: new Set(), won: { 1: 0, 2: 0, 3: 0 }, solo: 0, good: 0, bad: 0, loads: 0, streak: 0, steps: ['door', 'toy', 'idea0', 'idea1', 'idea2', 'slip', 'us0', 'us1', ...range(1, LOADS).map(i => 'load' + i)], i: 0 };
    if (at) run.i = Math.max(0, run.steps.indexOf(at)); A.use(L.ch); show('play'); title(L.name); if (teach) teachbar(); step();
  }
  const fresh = z => { let q; for (let g = 0; g < 60; g++) { q = HO.make(`${run.id}-${z}-${run.set}-${run.n[z]++}`); const key = HO.same(q); if (!run.seen.has(key)) { run.seen.add(key); break; } } return q; };
  let step = () => { const s = run.steps[run.i]; bar(); if (!s) return finish(); if (s === 'door') return door(); if (s === 'toy') return ask(HO.make(`${run.id}-toy-${run.set}-0`), { k: 'toy', lead: 'Play first. Just try it!' }); if (s.startsWith('idea')) return idea(+s[4]); if (s === 'slip') return ask(HO.make(`${run.id}-slip-0-0`), { k: 'slip', lead: 'Oh, Chutney! Help fix it.' }); if (s.startsWith('us')) return ask(fresh(1), { k: 'us', lead: 'Let us do this one together.', hint: true }); return ask(fresh(run.gear), { k: 'load' }); };
  const next = () => { if (!run) return; A.hush(); run.i++; A.whoosh(); step(); }; UI.next = next; UI.step = () => step();
  function bar() {
    const n = run.steps.length, L = run.kind === 'lesson', p = L && run.i < FIRST ? run.i / FIRST * 45 : L ? 45 + Math.min(1, run.loads / (run.steps.length - FIRST)) * 55 : run.i / n * 100, t = !L ? `${Math.min(run.i + 1, n)} of ${n}` : run.i < 6 ? 'Learn' : run.i < FIRST ? 'Together' : `Boxes ${run.loads} of ${run.steps.length - FIRST}`;
    let b = $('#bar'); if (!b.firstChild) b.innerHTML = '<div class="rd"><i></i></div><div class="tt"></div><span></span>'; b.querySelector('i').style.width = p + '%'; const tt = b.querySelector('.tt'); tt.style.left = `calc((100% - 62px) * ${p / 100})`; tt.innerHTML = HO.truck(kid() ? kid().paint : {}, { crew: false, clean: true }); b.querySelector('span').textContent = t; b.setAttribute('aria-label', t);
  }
  function stage(cls) { closeCard(); cur = null; K = null; $('#play').className = 'play ' + cls; const b = $('#board'); b.removeAttribute('style'); b.className = 'board'; b.innerHTML = ''; $('#ctl').innerHTML = ''; $('#ctl').className = 'ctl'; $('#acts').innerHTML = ''; $('#note').innerHTML = ''; $('#note').hidden = true; $('#look').hidden = true; $('#tag').innerHTML = ''; A.think(false); }
  const picIn = s => { const p = el('div', 'pic', s); $('#board').append(p); pop(p); HO.countable(p); return p; };

  function door() {
    const L = run.L, c = HO.CH[L.ch - 1]; stage('door'); cast('bijli'); $('#tag').textContent = `${c.name}, lesson ${L.id.split('.')[1]}`; $('#board').style.setProperty('--sky', HO.skyOf(L.ch)); $('#board').innerHTML = `<div class="dview">${HO.scene(L.ch)}<div class="roll">${kid() ? truckOf(kid()) : HO.truck()}</div></div>`; say(`${L.name}. ${L.goal}.`, $('#say'));
    if (doneL(L.id) && !run.teach) $('#acts').append(btn('btn', 'Just boxes', () => { run.i = FIRST; A.whoosh(); step(); })); $('#acts').append(btn('btn go xl', 'Let’s go', () => { honk(kid()); next(); }));
  }
  function idea(k) { const I = run.L.idea[k]; stage('idea'); cast('bijli'); $('#tag').textContent = `See how it works, ${k + 1} of 3`; picIn(I.p); say(I.t, $('#say')); if (k === 2) A.chord(); else A.note(k * 2); if (k) $('#acts').append(btn('btn', 'Back', () => { run.i--; step(); })); $('#acts').append(btn('btn go xl', k === 2 ? 'I see it' : 'Next', next)); }

  /* ---------- asking a question ---------- */
  const COUNTS = ['load', 'big', 'ten', 'fix'], gearTag = (z, t) => `${HO.gear(z)}<span>${t || GEARS[z].name}</span>`;
  function ask(q, o) {
    stage(COUNTS.includes(o.k) ? 'load z-' + q.gear : 'q ' + o.k); cast(o.k === 'slip' ? 'chutney' : o.k === 'big' ? 'chutney' : 'bijli', o.k === 'slip' ? 'think' : 'happy'); $('#tag').innerHTML = COUNTS.includes(o.k) ? gearTag(q.gear, run.label) : esc(o.lead || '');
    cur = { q, main: q, o, tries: 0, t0: Date.now(), miss: [], hint: 0, small: 0, shown: 0, rush: 0, part: null, notes: [], done: false }; draw(q); if (o.hint) note(q.hint, 'hint', true);
  }
  function draw(q) { $('#play').classList.toggle('long', q.ask.length > 95 && !!q.pic); cur.q = q; cur.v = null; cur.t1 = Date.now(); K = HO.mount(q, $('#board'), $('#ctl'), v => { cur.v = v; const c = $('#check'); if (c) c.disabled = v === null; }, !!cur.part); tell(q); $('#look').hidden = true; $('#play').classList.remove('looking', 'won'); acts(); A.think(true); }
  function acts() {
    const q = cur.q, m = cur.main, a = $('#acts'); a.innerHTML = ''; if (cur.done) return;
    if (cur.o.k === 'find') a.append(btn('btn', 'I don’t know yet', () => { cur.shown = 1; log(); save(); next(); }));
    else { a.append(btn('btn hint', 'Hint', () => { cur.hint = 1; note(q.hint || q.why[0], 'hint'); })); if (m.steps && !cur.part && !cur.small) a.append(btn('btn smallb', 'Small steps', smallSteps)); if (cur.tries > 1 && !cur.part) a.append(btn('btn', 'Show me', showMe)); }
    const c = btn('btn go check', 'Check', check); c.id = 'check'; c.disabled = cur.v === null; a.append(c); if (K.reset && ['tap', 'fill', 'sort', 'match', 'pay'].includes(q.mode)) c.before(btn('btn', 'Clear', () => { K.reset(); A.tick(); }));
  }
  function note(t, cls = '', quiet) { const n = $('#note'); n.hidden = false; n.className = 'note ' + cls; say(t, n, true); if (!quiet) read(n); pop(n); }
  const slow = q => Math.min(6000, 900 + 230 * (q.ask.split(/\s+/).length + (q.mode === 'pick' && !q.sign ? 4 : 0)));

  function check() {
    if (!cur || cur.done || cur.v === null || $('#play').classList.contains('looking')) return; const me = cur, q = cur.q;
    if (HO.check(q, cur.v)) return cur.part ? partWon() : won();
    cur.tries++; cur.miss.push(HO.say(q, cur.v)); const fast = Date.now() - cur.t1 < slow(q); if (fast && !run.teach) cur.rush++; run.streak = 0; A.soft(); if (moves()) G.fromTo('#board', { x: -7 }, { x: 0, duration: .45, ease: 'elastic.out(1.2,.3)', clearProps: 'transform' });
    const trap = q.trap && q.trap[cur.v], tip = K.tip && K.tip(cur.v); if (K.miss) K.miss(); else if (q.mode === 'num') K.reset(); cast(who, 'oops'); setTimeout(() => cur === me && !cur.done && cast(who, 'happy'), 1400); cur.t1 = Date.now();
    if (cur.part) { if (cur.tries > 2 + cur.part.t) { note(q.why[0], 'hint'); K.show(); } else note('Not yet. Look at this small step again.', 'try'); return; }
    if (cur.tries >= 4) return showMe(); acts(); if (fast && !run.teach && !trap && !tip) return look(q); note(trap || tip || (cur.tries > 1 && q.steps && !cur.small ? 'This is a big one. Tap "Small steps" and we will do it bit by bit.' : 'Not yet. ' + q.hint), 'try');
  }
  UI.check = check; HO.testAsk = q => ask(q, { k: 'load' });   // used by tools/headless.mjs

  /* a fast wrong answer: slow down, tap every clue, then try again */
  function look(q) {
    const L = $('#look'), clues = q.ask.split(/(?<=[.?!])\s+/); if (q.pic) clues.push('Now look at the picture.'); if (clues.length < 2) clues.push(q.hint); L.hidden = false; $('#play').classList.add('looking'); L.className = clues.length > 4 ? 'many' : ''; L.innerHTML = '<h3>Look twice</h3><p>That was fast! Tap each clue.</p>'; let left = clues.length; const me = cur;
    clues.forEach((c, i) => { const b = btn('clue', esc(c), () => { if (b.classList.contains('ok')) return; b.classList.add('ok'); A.note(i * 2); A.speak(c); if (!--left) setTimeout(() => { if (cur !== me) return; L.hidden = true; $('#play').classList.remove('looking'); cur.t1 = Date.now(); note('Now try again. ' + q.hint, 'try', true); }, HO.fast ? 0 : 500); }); L.append(b); }); A.speak('Look twice. Tap each clue.');
  }

  /* ---------- a hard question, done in small steps ---------- */
  function smallSteps() { cur.small = 1; cur.part = { k: 0, t: 0, n: cur.main.steps.length }; A.crack(); partShow(); }
  function partShow() { const c = cur.part, m = cur.main; c.t = cur.tries; draw(m.steps[c.k]); $('#tag').innerHTML = gearTag(m.gear, `Small step ${c.k + 1} of ${c.n}`); $('#play').classList.add('parts'); if (cur.notes.length) notes(); else $('#note').hidden = true; if (!m.steps[c.k].pic) { const g = el('div', 'still'); g.inert = true; g.innerHTML = `<p class="bigq">${esc(m.ask)}</p>` + (m.pic ? `<div class="pic">${m.pic}</div>` : ''); $('#board').prepend(g); } }
  const notes = () => { const n = $('#note'); n.hidden = false; n.className = 'note found'; n.innerHTML = '<b>You found</b>' + cur.notes.map(t => `<span>${esc(t)}</span>`).join(''); };
  const fact = q => { const a = HO.say(q); return q.mode === 'num' && /^[\d\s+−×÷?=]+$/.test(q.ask) ? q.ask.replace('?', a) : a; };
  function partWon() { const c = cur.part; cur.notes.push(fact(cur.q)); A.win(c.k); K.lock(); burst($('#ctl'), 10); c.k++; const me = cur; setTimeout(() => { if (cur !== me) return; if (c.k < c.n) return partShow(); cur.part = null; cur.tries = Math.min(cur.tries, 1); draw(cur.main); $('#play').classList.remove('parts'); $('#tag').innerHTML = gearTag(cur.main.gear, 'Now the whole question'); notes(); }, HO.fast ? 0 : 750); }

  function log() { if (run.teach) return; const k = kid(), c = cur; k.log.push({ t: Date.now(), c: c.main.code, k: c.o.k, n: c.miss.length, h: c.hint, cr: c.small, s: c.shown, r: c.rush, ms: Date.now() - c.t0, m: c.miss.slice(0, 5) }); if (k.log.length > 900) k.log.splice(0, k.log.length - 900); }
  const real = code => /-[123]-/.test(code), toGarage = code => { const k = kid(); if (!run.teach && real(code) && !k.fix.includes(code)) { k.fix.push(code); if (k.fix.length > 20) k.fix.shift(); } };

  /* wrong too often: show the steps, then a twin with new numbers */
  function showMe() { cur.shown = 1; cur.done = true; if (K.show) K.show(); K.lock(); $('#play').classList.add('won'); $('#play').classList.remove('parts'); A.think(false); if (!run.teach) { log(); toGarage(cur.main.code); save(); } run.good = 0; run.bad++; why('Here is how.'); const a = $('#acts'); a.innerHTML = ''; const c = cur; if (/slip/.test(c.main.code)) a.append(btn('btn go xl', 'Next', next)); else a.append(btn('btn go xl', 'Try one like it', () => ask(twin(c.main), c.o))); }
  function twin(q) { const [id, z, s] = q.code.split('-'); for (let i = 0; i < 90; i++) { const t = HO.make(`${id}-${z}-${s}t${run.i}-${i}`); if (t.tpl === q.tpl && HO.same(t) !== HO.same(q)) return t; } return q; }
  function why(head) { const n = $('#note'), w = cur.main.why; n.hidden = false; n.className = 'note why'; n.innerHTML = `<b>${esc(head)}</b>` + w.map(t => `<p>${words(t)}</p>`).join(''); n.dataset.say = w.join(' '); if (cur.shown) A.speak(w.join(' ')); if (moves()) G.from(n.children, { opacity: 0, x: 14, stagger: .18, duration: .3 }); }

  const CHEER = ['Yes!', 'You got it!', 'That is right!', 'Good thinking!'], SLOWC = ['You looked again!', 'You stayed with it!', 'You fixed it!'], BOOM = ['HONK HONK!', 'ZOOM!', 'FULL SPEED!'];
  function won() {
    const c = cur, z = c.main.gear, clean = !c.miss.length && !c.hint && !c.small, k = kid(); c.done = true; K.lock(); A.think(false); $('#play').classList.add('won'); $('#play').classList.remove('parts'); run.streak = clean ? run.streak + 1 : 0; A.win(run.streak); log();
    cast(who, 'cheer'); setTimeout(() => cur === c && cast(who, 'happy'), 1600); burst($('#board'));
    if (COUNTS.includes(c.o.k)) { run.won[z]++; if (clean) run.solo++; if (!run.teach) k.won[z]++; if (clean) { run.good++; run.bad = 0; } else { run.good = 0; if (c.miss.length > 1) run.bad++; } if (run.streak && run.streak % 3 === 0) { shout(BOOM[run.streak / 3 % 3]); honk(k); } }
    if (c.o.k === 'load') run.loads++; if (c.o.k === 'fix') k.fix = k.fix.filter(j => j !== c.o.code); save(); bar();
    const w = c.miss.length ? SLOWC[c.miss.length % 3] : CHEER[run.i % 4]; why(w); A.speak(w); const a = $('#acts'); a.innerHTML = '';
    if (c.o.k === 'load' && run.loads < run.steps.length - FIRST) {   // choose the next gear, with a good one already picked
      let s = z; if (run.good >= 2 && z < 3) { s = z + 1; run.good = 0; } else if (run.bad >= 2 && z > 1) { s = z - 1; run.bad = 0; } run.gear = s; const pick = d => { run.gear = d; run.good = run.bad = 0; keepGear(); next(); }, o = el('div', 'nexts'); if (s > 1) o.append(btn('btn sm nx', `${HO.gear(s - 1)}Easier`, () => pick(s - 1))); if (s < 3) o.append(btn('btn sm nx', `${HO.gear(s + 1)}Harder`, () => pick(s + 1))); a.append(o, btn('btn go xl nx', `${HO.gear(s)}Next`, () => { keepGear(); next(); }));
    } else a.append(btn('btn go xl', 'Next', next)); const g = a.querySelector('.go'); if (g && !HO.fast) g.focus({ preventScroll: true });
  }
  const keepGear = () => { if (!run.teach) { kid().gear = run.gear; save(); } };

  /* ---------- the end of a lesson ---------- */
  function finish() {
    if (run.kind === 'find') return found(); const k = kid(), id = run.id, kind = run.kind; stage('done'); if (run.teach) return go('teach/' + id); let gift = '';
    if (kind === 'lesson') { const l = k.les[id] = k.les[id] || {}, first = !l.done; l.done = Date.now(); l.plays = (l.plays || 0) + 1; [1, 2, 3].forEach(z => { if (run.won[z]) l[z] = (l[z] || 0) + run.won[z]; }); gift = HO.stickerOf(id); if (first) HO.giveSticker(k, id); }
    if (kind === 'big') k.big[run.ch] = Date.now(); save(); A.fanfare(); setTimeout(() => $('.sheet.done') && honk(k), 1500);
    const j = LIST.indexOf(id), c = kind === 'big' ? HO.CH[run.ch - 1] : run.L && HO.CH[run.L.ch - 1], last = kind === 'lesson' && c.les[c.les.length - 1].id === id, up = nextUp(), to = kind === 'big' ? (HO.CH[run.ch] ? ['play/' + HO.CH[run.ch].les[0].id, `Next stop: ${HO.CH[run.ch].name}`] : ['road', 'See your road']) : kind === 'lesson' ? (last ? ['big/' + c.n, 'Deliver the Big Load'] : ['play/' + LIST[j + 1], 'Next: ' + HO.lesson(LIST[j + 1]).name]) : up ? ['play/' + up, 'Drive on: ' + HO.lesson(up).name] : ['road', 'The road'];
    const head = { lesson: 'Delivered!', big: `${c ? c.name : ''}: all done!`, fix: 'All fixed!', ten: 'Ten done!' }[kind], n = run.won[1] + run.won[2] + run.won[3]; if (kind === 'big') title(c.name);
    const s = card(`<h2>${esc(head)}</h2><div class="gift"><div class="gt">${truckOf(k, { mood: 'cheer' })}</div>${gift ? `<div class="gs">${P.thing(gift)}<b>New sticker</b></div>` : ''}</div><p class="big">${kind === 'lesson' ? `${run.solo} of ${n} right first time, with no help.${run.won[3] ? ` ${run.won[3]} in gear 3!` : ''}` : kind === 'big' ? 'You opened a new sound for your horn.' : `${run.solo} of ${n} right first time.`}</p>${kind === 'lesson' ? `<p class="tell">Tell someone: ${esc(run.L.plan.ask[0])}</p>` : ''}<div class="row"><button type="button" class="btn go xl" id="on">${esc(to[1])}</button></div><div class="row">${kind === 'lesson' ? '<button type="button" class="btn sm" id="more">10 more boxes</button>' : ''}<a class="btn sm" href="#paint">Paint shop</a>${kind === 'big' ? '<a class="btn sm" href="#horn">Horn</a>' : ''}<a class="btn sm" href="#road">The road</a></div>`, 'done'); burst(s, 50); s.querySelector('#on').onclick = () => go(to[0]); s.querySelector('.gt').onclick = () => honk(k); const m = s.querySelector('#more'); if (m) m.onclick = () => { run.steps = [...run.steps.slice(0, FIRST), ...range(1, LOADS).map(i => 'more' + i)]; run.i = FIRST; run.loads = 0; run.solo = 0; run.won = { 1: 0, 2: 0, 3: 0 }; closeCard(); step(); }; A.speak(head);
  }

  /* ---------- mixed sets: the Big Load, Today's Ten, the garage ---------- */
  function mixed(list, kind, extra) { run = { kind, steps: list.map((_, i) => 'q' + i), qs: list, i: 0, won: { 1: 0, 2: 0, 3: 0 }, solo: 0, good: 0, bad: 0, loads: 0, streak: 0, gear: 2, id: '', ...extra }; show('play'); mixStep(); }
  function mixStep() { bar(); const q = run.qs[run.i]; if (!q) return finish(); A.use(+q.id.split('.')[0]); ask(q, { k: run.kind, code: q.code, lead: 'Just do what you can.' }); }
  const step0 = step; step = () => run.qs ? mixStep() : step0();
  function bigLoad(n) { const k = kid(), c = HO.CH[n - 1], set = 'b' + (k.big[n] ? Math.floor(Date.now() / 6e4) : 1), r = HO.rng(n + set), old = HO.CH.slice(0, n - 1).flatMap(a => a.les.map(l => l.id)), qs = range(0, BIG - 1).map(i => i === 4 || i === 8 ? HO.make(`${old.length ? r.pick(old) : c.les[i % c.les.length].id}-2-${set}-${i}`) : HO.make(`${c.les[i % c.les.length].id}-${i < 3 ? 1 : i < 8 ? 2 : 3}-${set}-${i}`)); title('The Big Load'); mixed(qs, 'big', { ch: n, label: 'The Big Load' }); shout('BIG LOAD!'); }
  function garage() { const k = kid(); if (!k.fix.length) return go('road'); title('Garage'); mixed(k.fix.slice(0, 8).map(HO.make), 'fix', { label: 'Garage' }); }
  /* ten mixed questions from finished lessons. Lessons that went badly, or were long ago, come up more */
  function ten() {
    const k = kid(), day = new Date().toLocaleDateString('en-CA'), set = 'd' + day.replace(/-/g, '') + (k.tens || 0), r = HO.rng(k.id + set), ids = LIST.filter(doneL); if (!ids.length) return go('road'); k.tens = (k.tens || 0) + 1; save();
    const score = id => { const l = k.log.filter(a => a.c.startsWith(id + '-')).slice(-12); return l.filter(a => a.n || a.s).length / (l.length || 1) * 2 + Math.min(2, (Date.now() - k.les[id].done) / 6e8) + r() * .8; }, pool = ids.map(id => [id, score(id)]).sort((a, b) => b[1] - a[1]).slice(0, 7).map(a => a[0]); title('Today’s Ten'); mixed(r.shuffle(range(0, 9)).map((v, i) => HO.make(`${pool[i % pool.length]}-${i < 3 ? 1 : i < 8 ? 2 : 3}-${set}-${v}`)), 'ten', { label: 'Today’s Ten' });
  }
  const FIND = ['1.2', '3.2', '6.2', '6.3', '8.2', '10.3'];
  function find() { title('Find my stop'); mixed(FIND.map((id, i) => HO.make(`${id}-${i < 2 ? 1 : 2}-find-${i}`)), 'find'); }
  function found() { const k = kid(), m = k.log.slice(-6).filter(l => l.k === 'find' && (l.n || l.s))[0], id = m ? m.c.split('-')[0] : '7.1', ch = HO.CH[id.split('.')[0] - 1]; k.start = ch.les[0].id; save(); const s = card(`<div class="cast">${HO.bijli('cheer')}</div><h2>Start at ${ch.name}</h2><p class="big">${ch.topic}. All the other stops are open too.</p><div class="row"><button type="button" class="btn go xl">Drive there</button><a class="btn sm" href="#road">See the whole road</a></div>`, 'done'); s.querySelector('.go').onclick = () => go('play/' + k.start); }

  /* ---------- live teaching ---------- */
  function teachbar() {
    document.body.classList.add('teaching'); const b = $('#teachbar'); b.hidden = false; b.innerHTML = ''; const jump = (t, s) => btn('btn sm', t, () => { run.i = run.steps.indexOf(s); step(); }), L = run.L, sel = el('select'); sel.setAttribute('aria-label', 'Lesson'); sel.innerHTML = LIST.map(i => `<option value="${i}"${i === L.id ? ' selected' : ''}>${i} ${HO.lesson(i).name}</option>`).join(''); sel.onchange = () => go('teach/' + sel.value);
    b.append(sel, jump('Play', 'toy'), jump('Idea', 'idea0'), jump('Mistake', 'slip'), ...[1, 2, 3].map(z => btn('btn sm nx', HO.gear(z) + GEARS[z].name, () => { run.gear = z; run.i = FIRST; run.loads = 0; step(); })), btn('btn sm', 'New numbers', () => { if (cur && !/slip/.test(cur.main.code)) ask(twin(cur.main), cur.o); }), btn('btn sm', 'Answer', () => { if (cur && !cur.done) { if (cur.part) { cur.part = null; draw(cur.main); } showMe(); } }), btn('btn sm', 'Pen', () => HO.pen()), btn('btn sm', 'Notes', () => x(card(`<h2>${L.id} ${L.name}</h2><h3>Ask</h3><ul>${L.plan.ask.map(t => `<li>${esc(t)}</li>`).join('')}</ul><h3>Watch for</h3><p>${esc(L.plan.watch)}</p><h3>Away from the screen</h3><p>${esc(L.plan.off)}</p>`, 'notes'))));
  }

  /* ---------- sound, focus, settings ---------- */
  function settings() {
    const S = A.S, s = card(`<h2>Settings</h2>${[['music', 'Music'], ['sfx', 'Sounds when you tap'], ['voice', 'Read aloud'], ['slow', 'Slow voice']].map(([k, t]) => `<label class="sw"><input type="checkbox" data-k="${k}"${S[k] ? ' checked' : ''}><span>${t}</span></label>`).join('')}<label class="fld">Volume<input type="range" id="vol" min="0" max="1" step=".05" value="${S.vol}"></label><h3>Who is driving?</h3><div class="row">${db.kids.map(k => `<button type="button" class="btn sm${k.id === db.cur ? ' go' : ''}" data-kid="${k.id}">${esc(k.name)}</button>`).join('')}<button type="button" class="btn sm" id="newkid">New driver</button></div><p class="small"><a href="teacher.html">Teacher page</a> <a href="#parents">For parents</a></p>`, 'set'); x(s);
    s.querySelectorAll('[data-k]').forEach(i => { i.onchange = () => { A.start(); A.set(i.dataset.k, i.checked); }; }); s.querySelector('#vol').oninput = e => A.set('vol', +e.target.value); s.querySelectorAll('[data-kid]').forEach(b => { b.onclick = () => { db.cur = b.dataset.kid; save(); go('road'); }; }); s.querySelector('#newkid').onclick = () => { closeCard(); hello(); };
  }
  function boot() {
    $('#bBack').innerHTML = HO.icon('back'); $('#bGear').innerHTML = HO.icon('gear'); $('#bFocus').innerHTML = HO.icon('focus'); $('#again').innerHTML = HO.icon('again'); A.onChange(S => { $('#bMute').innerHTML = HO.icon(S.mute ? 'mute' : 'sound'); $('#bMute').setAttribute('aria-pressed', S.mute); });
    $('#bBack').onclick = () => { const s = document.body.dataset.screen; if (run && run.teach) location.href = 'teacher.html#plans/' + run.id; else go(s === 'road' ? '' : run && run.L ? 'road/' + run.L.ch : 'road'); }; $('#bMute').onclick = () => { A.start(); A.set('mute', !A.S.mute); }; $('#bGear').onclick = settings; $('#bFocus').onclick = () => $('#bFocus').setAttribute('aria-pressed', document.body.classList.toggle('focus')); $('#again').onclick = () => read($('#say'));
    const k = kid(); $('#coverArt').innerHTML = k ? truckOf(k, { mood: 'cheer' }) : HO.truck({ body: 0, trim: 0, on: [['lotus', .03, .06, 2], ['parrot', .36, .02, 2.5], ['star', .71, .06, 2]] }, { mood: 'cheer', name: 'Your' }).replace('YOUR’S', 'HORN OK').replace('HORN OK TRUCK', 'HORN OK'); $('#coverArt').onclick = () => { A.start().then(() => honk(kid())); shout('HONK!'); };
    $('#gearsDemo').innerHTML = [['Gear 1', 'One small step, often with things to move or count.'], ['Gear 2', 'The same idea in a new shape, or two steps.'], ['Gear 3', 'A puzzle with a twist. "Small steps" breaks it down.']].map((t, i) => `<li>${HO.gear(i + 1)}<div><b>${t[0]}</b><span>${t[1]}</span></div></li>`).join('');
    $('#syllabus').innerHTML = HO.CH.map(c => `<li><b>${c.n}. ${c.topic}</b><span>${c.les.map(l => l.name).join('; ')}</span></li>`).join(''); const pb = $('#goPlay'); pb.textContent = k ? 'Drive on' : 'Start'; pb.onclick = () => { A.start(); kid() ? go('road') : hello(); };
    document.addEventListener('pointerdown', () => A.start(), { once: true }); document.addEventListener('keydown', e => { if (!e.target.matches || e.target.matches('input,select,textarea')) return; if (e.key === 'Escape' && !$('#card').hidden && !$('.sheet.done')) { closeCard(); return; } if (!$('#card').hidden || document.body.dataset.screen !== 'play' || !K || !cur || cur.done || $('#play').classList.contains('looking')) return; if (e.key === 'Enter' && !e.target.matches('button:not(.key):not(.opt):not(.tile)')) { e.preventDefault(); check(); } else if (K.keys(e)) e.preventDefault(); });
    addEventListener('storage', e => { if (e.key === HO.KEY) db = HO.db(); }); route();
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', boot) : boot();
})(window);
