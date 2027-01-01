/* Tough Nuts: the screens and the lesson flow */
(function (root) {
  'use strict';
  const TN = root.TN, P = TN.P, A = TN.audio, { el, btn, esc, SIZES } = TN, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], G = root.gsap, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NUTS = 8, BIG = 10, ORDER = ['p', 'w', 'c']; let db = TN.db(), run = null, cur = null, K = null; const kid = () => db.kids.find(k => k.id === db.cur) || null, save = () => { if (!(run && run.teach)) TN.save(TN.KEY, db); }, wait = ms => new Promise(r => setTimeout(r, TN.fast ? 0 : ms));
  const UI = TN.ui = { get run() { return run; }, get cur() { return cur; }, get K() { return K; } };

  /* ---------- words the child can tap ---------- */
  const words = t => String(t).split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
  function say(t, box, quiet) { box.innerHTML = words(t); box.dataset.say = t; if (!quiet) read(box); }
  function read(box, done) { const ws = [...box.querySelectorAll('.w')]; mood('talk'); A.speak(box.dataset.say, { word: i => ws.forEach((w, k) => w.classList.toggle('lit', k === i)), done: () => { ws.forEach(w => w.classList.remove('lit')); mood(); if (done) done(); } }); }
  document.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) { w.classList.add('lit'); setTimeout(() => w.classList.remove('lit'), 700); A.speak(w.textContent, { force: true }); } });
  let who = 'dot', base = 'happy'; function mood(m) { const b = $('#face'); if (!b) return; b.innerHTML = TN[who](m || base); } const cast = (w, m = 'happy') => { who = w; base = m; mood(); };

  /* ---------- small effects ---------- */
  function burst(at, n = 26) { if (calm || !G || TN.fast) return; const r = at.getBoundingClientRect(), box = $('#fx'); for (let i = 0; i < n; i++) { const d = el('i', 'bit'); d.style.background = Object.values(P.C)[i % 4]; if (i % 3 === 0) d.style.borderRadius = '50%'; d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px'; box.append(d); const a = Math.random() * 6.300, v = 90 + Math.random() * 210; G.to(d, { x: Math.cos(a) * v, y: Math.sin(a) * v + 130, rotation: Math.random() * 500, opacity: 0, duration: .9 + Math.random() * .6, ease: 'power2.out', onComplete: () => d.remove() }); } }
  function shout(t) { if (TN.fast) return; const d = el('div', 'shout', `<b>${t}</b>`); $('#fx').append(d); setTimeout(() => d.remove(), 900); }
  const pop = e => { if (!calm && G && !TN.fast) G.fromTo(e, { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, ease: 'back.out(1.7)', clearProps: 'transform,opacity' }); };

  /* ---------- screens ---------- */
  function show(n) { document.body.dataset.screen = n; $$('main > section').forEach(s => { s.hidden = s.id !== n; }); $('#top').hidden = n === 'cover'; scrollTo(0, 0); }
  const title = t => { $('#where').textContent = t; document.title = t ? t + ' | Tough Nuts' : 'Tough Nuts: Grade 1 Maths Puzzles for Bright Kids | LearnFun'; };
  const lesOf = id => kid() && kid().les[id], doneL = id => !!(lesOf(id) && lesOf(id).done), LIST = TN.LIST(), nextUp = () => { const k = kid(), f = k && k.start ? LIST.indexOf(k.start) : 0; return LIST.slice(f).find(i => !doneL(i)) || LIST.find(i => !doneL(i)) || null; };
  const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; }; TN.go = go;
  function route() {
    A.hush(); A.think(false); run = null; cur = null; closeCard(); TN.stopBand && TN.stopBand(); $('#teachbar').hidden = true; document.body.classList.remove('teaching'); TN.penOff && TN.penOff(); const [p, a, b] = location.hash.slice(1).split('/');
    if (p === 'teach' && TN.lesson(a)) return lesson(a, b || 'door', true);
    if (!p || p === 'parents') { show('cover'); title(''); if (p) $('#parents').scrollIntoView(); return; }
    if (!kid()) return hello();
    if (p === 'play' && TN.lesson(a)) return lesson(a); if (p === 'big' && TN.CH[a - 1]) return bigNut(+a); if (p === 'jar') return jar(); if (p === 'find') return find(); if (p === 'words' && TN.CH[a - 1]) return TN.words(+a, show, title); if (p === 'band') return TN.band(show, title, kid()); return tree();
  }
  addEventListener('hashchange', route);

  /* ---------- the card that opens over everything ---------- */
  function card(html, cls = '') { const c = $('#card'); c.hidden = false; c.innerHTML = `<div class="sheet ${cls}" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; const s = c.firstChild; pop(s); s.focus({ preventScroll: true }); return s; } TN.card = card;
  function closeCard() { const c = $('#card'); c.hidden = true; c.innerHTML = ''; } TN.closeCard = closeCard;
  const x = s => { const b = btn('ib x', TN.icon('close'), () => { closeCard(); A.tick(); }, 'Close'); s.prepend(b); };

  /* ---------- name and first size ---------- */
  function hello(then) {
    show('cover'); let size = 'w'; const s = card(`<h2>Who is climbing?</h2><label class="fld">Your first name<input id="nm" maxlength="14" autocomplete="off" placeholder="Name"></label><p class="big">Pick a nut to start with. You can change it any time.</p><div class="sizes">${ORDER.map(z => `<button type="button" class="size" data-z="${z}" aria-pressed="${z === size}">${TN.nut(z)}<b>${SIZES[z].name}</b><small>${SIZES[z].about}</small></button>`).join('')}</div><div class="row"><button type="button" class="btn go" id="okgo">Start climbing</button><button type="button" class="btn sm" id="okfind">Find my branch</button></div><p class="small">"Find my branch" is six quick questions. It picks a good place to start.</p>`, 'hello'); x(s);
    s.querySelectorAll('.size').forEach(b => { b.onclick = () => { size = b.dataset.z; s.querySelectorAll('.size').forEach(o => o.setAttribute('aria-pressed', o === b)); A.pop(ORDER.indexOf(size)); }; }); const mk = h => () => { const k = TN.newKid(s.querySelector('#nm').value.trim() || 'Climber'); k.size = size; db.kids.push(k); db.cur = k.id; save(); closeCard(); go(h); }; s.querySelector('#okgo').onclick = mk('play/1.1'); s.querySelector('#okfind').onclick = mk('find');
  }

  /* ---------- the tree ---------- */
  const SKY = ['#ffe3c2', '#ffeccb', '#e9f3dc', '#d6f0ea', '#cfeaf8', '#c3e0fb', '#b5d2fa', '#adc0f6', '#a9adef', '#8f8fe0', '#6a68c4', '#3f3f94'];
  const badge = id => { const l = lesOf(id) || {}; return ORDER.map(z => `<i class="${l[z] ? 'got' : ''}">${TN.nut(z)}</i>`).join(''); };
  function tree() {
    show('tree'); title('The nut tree'); A.use(1); const k = kid(), up = nextUp(), box = $('#tree');
    box.innerHTML = `<div class="crown"><h1>Hi ${esc(k.name)}!</h1><p>${LIST.filter(doneL).length} of ${LIST.length} lessons done</p><div class="row"><a class="btn sm" href="#band">Nut Band</a>${k.jar.length ? `<a class="btn sm" href="#jar">Nut jar: ${k.jar.length}</a>` : ''}</div></div><div class="climb">` + TN.CH.map(c => { const all = c.les.every(l => doneL(l.id)); return `<section class="house ${c.n % 2 ? 'l' : 'r'}${c.n > 9 ? ' night' : ''}" style="--sky:${SKY[c.n - 1]};--next:${SKY[c.n] || SKY[11]}" id="h${c.n}"><div class="hut"><header><span class="hn">${c.n}</span><div><h2>${c.name}</h2><p>${c.topic}</p></div></header><ol>${c.les.map(l => `<li><a class="les${doneL(l.id) ? ' done' : ''}${l.id === up ? ' up' : ''}" href="#play/${l.id}"><b>${l.name}</b><span class="nb" aria-hidden="true">${badge(l.id)}</span></a></li>`).join('')}</ol><div class="row"><a class="btn sm big1${all ? ' ready' : ''}" href="#big/${c.n}">${k.big[c.n] ? 'Big Nut again' : 'The Big Nut'}</a><a class="btn sm" href="#words/${c.n}">Words</a></div></div></section>`; }).reverse().join('') + `</div>` + (up ? `<a class="btn go xxl cont" href="#play/${up}">${LIST.some(doneL) ? 'Keep climbing' : 'Start climbing'}: ${TN.lesson(up).name}</a>` : '<p class="btn go xxl cont">You climbed the whole tree!</p>');
    const c = up ? $('#h' + up.split('.')[0]) : $('.crown'); if (c) setTimeout(() => c.scrollIntoView({ block: 'center' }), 30);
  }

  /* ---------- a lesson ---------- */
  function lesson(id, at, teach) {
    const L = TN.lesson(id), k = kid(), set = teach ? 90 : ((k.sets[id] || 0) + 1); if (!teach) { k.sets[id] = set; save(); }
    run = { kind: 'lesson', id, L, set, teach, size: teach ? 'w' : k.size || 'p', n: { p: 0, w: 0, c: 0 }, seen: new Set(), won: { p: 0, w: 0, c: 0 }, solo: 0, good: 0, bad: 0, nuts: 0, streak: 0, jar: [], steps: ['door', 'try', 'idea0', 'idea1', 'idea2', 'zip', 'us0', 'us1', ...TN.range(1, NUTS).map(i => 'nut' + i)], i: 0 };
    if (at) run.i = Math.max(0, run.steps.indexOf(at)); A.use(L.ch); show('play'); title(L.name); if (teach) teachbar(); step();
  }
  const freshQ = z => { for (let g = 0; g < 60; g++) { const q = TN.make(`${run.id}-${z}-${run.set}-${run.n[z]++}`), key = q.ask + (q.pic || '') + JSON.stringify([q.opts, q.items, q.cells, q.start]); if (!run.seen.has(key)) { run.seen.add(key); return q; } } return TN.make(`${run.id}-${z}-${run.set}-${run.n[z]++}`); };
  function step() { const s = run.steps[run.i]; bar(); if (!s) return finish(); if (s === 'door') return door(); if (s === 'try') return ask(freshQ('p'), { k: 'try', lead: 'Try this first. Just explore!' }); if (s.startsWith('idea')) return idea(+s[4]); if (s === 'zip') return zipSays(); if (s.startsWith('us')) return ask(freshQ('p'), { k: 'together', lead: 'Let us do this one together.', hint: true }); return ask(freshQ(run.size), { k: 'nut' }); }
  const next = () => { A.hush(); if (!run) return; run.i++; A.whoosh(); step(); }; UI.next = next;
  function bar() { const n = run.steps.length; $('#bar').innerHTML = run.kind === 'lesson' ? `<div class="part${run.i < 6 ? ' on' : ''}"><i style="width:${Math.min(100, run.i / 6 * 100)}%"></i><span>Learn</span></div><div class="part${run.i >= 6 && run.i < 8 ? ' on' : ''}"><i style="width:${Math.max(0, Math.min(100, (run.i - 6) / 2 * 100))}%"></i><span>Together</span></div><div class="part wide${run.i >= 8 ? ' on' : ''}"><i style="width:${run.nuts / NUTS * 100}%"></i><span>Nuts ${run.nuts} of ${NUTS}</span></div>` : `<div class="part wide on"><i style="width:${run.i / n * 100}%"></i><span>${run.i} of ${n}</span></div>`; }
  function stage(cls) { closeCard(); cur = null; K = null; $('#play').className = 'play ' + cls; $('#board').className = 'board'; $('#board').innerHTML = ''; $('#ctl').innerHTML = ''; $('#ctl').className = 'ctl'; $('#acts').innerHTML = ''; $('#note').innerHTML = ''; $('#note').hidden = true; $('#look').hidden = true; $('#tag').innerHTML = ''; A.think(false); }

  function door() {
    const L = run.L, v = L.video[0]; stage('door'); cast('dot'); $('#tag').textContent = `Lesson ${L.id}`; $('#board').innerHTML = `<div class="pic">${L.idea[0].p}</div>`; say(`${L.name}. ${L.goal}.`, $('#say'));
    $('#ctl').append(...L.video.map((w, i) => btn('btn vid', `${TN.icon('play')}<span>Watch: ${esc(w[1])}</span>`, () => watch(w)))); $('#acts').append(btn('btn go xl', 'Start', next));
    if (doneL(L.id) && !run.teach) $('#acts').prepend(btn('btn', 'Just nuts', () => { run.i = 8; A.whoosh(); step(); }));
  }
  function watch(v) { A.hush(); A.hold(true); const s = card(`<h2>${esc(v[1])}</h2><p class="small">While you watch, look for one thing you can tell Dot.</p><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?rel=0&modestbranding=1&playsinline=1" title="${esc(v[1])}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="small">Video by ${esc(v[2])} on YouTube. <a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener">Open it on YouTube</a></p><div class="row"><button type="button" class="btn go">Done watching</button></div>`, 'watch'); const end = () => { closeCard(); A.hold(false); }; s.querySelector('.go').onclick = end; TN.endWatch = end; } TN.watch = watch;

  function idea(k) { const I = run.L.idea[k]; stage('idea'); cast('dot'); $('#tag').textContent = `See it, step ${k + 1} of 3`; const p = el('div', 'pic', I.p); $('#board').append(p); pop(p); say(I.t, $('#say')); if (k === 2) A.chord(); else A.note(k * 2); if (k && !(run.teach && k === 0)) $('#acts').append(btn('btn', 'Back', () => { run.i--; step(); })); $('#acts').append(btn('btn go xl', k === 2 ? 'I see it' : 'Next', next)); }

  function zipSays() {
    const z = run.L.zip; stage('zips'); cast('zip', 'think'); $('#tag').textContent = 'Zip rushed! Help him.'; const q = { ask: z.say + ' ' + z.ask, mode: 'pick', opts: TN.rng(run.id + 'zip').shuffle(z.opts), pic: z.pic, hint: 'Do it slowly yourself. Then look at what Zip did.', why: [z.why], id: run.id, size: 'z', code: run.id + '-zip' }; q.ans = q.opts.indexOf(z.opts[0]); ask(q, { k: 'zip', keep: true });
  }

  /* ---------- asking a question ---------- */
  function ask(q, o) {
    if (!o.keep) { stage(o.k === 'nut' ? 'nut z-' + q.size : 'q'); cast(o.k === 'big' ? 'zip' : 'dot'); $('#tag').innerHTML = o.k === 'nut' || o.k === 'big' || o.k === 'jar' ? `${TN.nut(q.size)}<span>${SIZES[q.size].name}</span>` : esc(o.lead || ''); }
    cur = { q, main: q, o, tries: 0, t0: Date.now(), miss: [], hint: 0, cracked: 0, shown: 0, rush: 0, crack: null, notes: [], done: false }; draw(q); if (o.hint) note(q.hint, 'hint', true);
  }
  function draw(q) { $('#play').classList.toggle('long', q.ask.length > 95); cur.q = q; cur.v = null; cur.t1 = Date.now(); K = TN.mount(q, $('#board'), $('#ctl'), v => { cur.v = v; const c = $('#check'); if (c) c.disabled = v === null; }, !!cur.crack); say(q.ask, $('#say')); $('#look').hidden = true; $('#play').classList.remove('looking', 'won'); acts(); A.think(true); }
  function acts() {
    const q = cur.q, m = cur.main, a = $('#acts'); a.innerHTML = ''; if (cur.done) return;
    a.append(btn('btn hint', 'Hint', () => { cur.hint = 1; note(q.hint || q.why[0], 'hint'); }));
    if (m.crack && !cur.crack && !cur.cracked) a.append(btn('btn crackit', 'Crack it', crackIt)); if (cur.tries > 1 && !cur.crack) a.append(btn('btn', 'Show me', showMe)); if (cur.tries && !cur.crack && m.size === 'c' && cur.o.k === 'nut' && !run.teach) a.append(btn('btn', 'Save for later', toJar));
    if (cur.o.k === 'find') { a.innerHTML = ''; a.append(btn('btn', 'I don’t know yet', () => { cur.shown = 1; log(); save(); next(); })); }
    const c = btn('btn go check', 'Check', check); c.id = 'check'; c.disabled = cur.v === null; a.append(c); if (K.reset && ['tap', 'fill', 'sort'].includes(q.mode)) c.before(btn('btn', 'Clear', () => { K.reset(); A.tick(); }));
  }
  function note(t, cls = '', quiet) { const n = $('#note'); n.hidden = false; n.className = 'note ' + cls; say(t, n, true); if (!quiet) read(n); pop(n); }
  const slow = q => Math.min(6000, 900 + 230 * (q.ask.split(/\s+/).length + (q.mode === 'pick' && !q.sign ? 4 : 0)));

  async function check() {
    if (!cur || cur.done || cur.v === null || K.busy || $('#play').classList.contains('looking')) return; const me = cur, q = cur.q; let msg = ''; if (K.run) { msg = await K.run(); if (cur !== me) return; }
    if (TN.check(q, cur.v)) return cur.crack ? crackWon() : won();
    cur.tries++; cur.miss.push(TN.say(q, cur.v)); const fast = Date.now() - cur.t1 < slow(q); if (fast && !run.teach) cur.rush++; run.streak = 0; A.soft(); if (!calm && G && !TN.fast) G.fromTo('#board', { x: -7 }, { x: 0, duration: .45, ease: 'elastic.out(1.200,.3)', clearProps: 'transform' });
    const trap = q.trap && q.trap[cur.v]; if (K.miss) K.miss(); else if (['num'].includes(q.mode)) K.reset(); cast(who, 'oops'); setTimeout(() => cur === me && !cur.done && cast(who, 'happy'), 1400); cur.t1 = Date.now();
    if (cur.crack) { if (cur.tries > 2 + cur.crack.t) { note(q.why[0], 'hint'); K.show(); } else note('Not yet. Look again at this small part.', 'try'); return; }
    if (cur.tries >= 4) return showMe(); acts(); if (fast && !run.teach && !trap) return look(q, msg); note(msg || trap || (cur.tries > 1 && q.crack ? 'This is a tough one. Tap "Crack it" and we will do it in small bits.' : 'Not yet. ' + q.hint), 'try');
  }
  UI.check = check; TN.testAsk = q => ask(q, { k: 'nut' });   // used by tools/headless.mjs

  /* a fast wrong answer: slow down, tap every clue, then try again */
  function look(q, msg) {
    const L = $('#look'), clues = q.ask.split(/(?<=[.?!])\s+/); if (q.pic || q.mode !== 'num') clues.push('Now look at the picture.'); if (clues.length < 2) clues.push(q.hint); L.hidden = false; $('#play').classList.add('looking'); L.className = clues.length > 4 ? 'many' : ''; L.innerHTML = `<div class="ldot">${TN.dot('think')}</div><h3>Look twice</h3><p>That was fast! Tap each clue.</p>`; let left = clues.length; const me = cur;
    clues.forEach((c, i) => { const b = btn('clue', esc(c), () => { if (b.classList.contains('ok')) return; b.classList.add('ok'); A.note(i * 2); A.speak(c); if (!--left) setTimeout(() => { if (cur !== me) return; L.hidden = true; $('#play').classList.remove('looking'); cur.t1 = Date.now(); note(msg || 'Now try again. ' + q.hint, 'try', true); }, TN.fast ? 0 : 500); }); L.append(b); }); A.speak('Look twice. Tap each clue.');
  }

  /* ---------- cracking a hard nut into small ones ---------- */
  function crackIt() { cur.cracked = 1; cur.crack = { k: 0, t: 0, n: cur.main.crack.length }; const g = el('div', $('#board').className.replace('locked', '') + ' still', $('#board').innerHTML); g.inert = true; g.querySelectorAll('[id]').forEach(n => n.removeAttribute('id')); cur.ghost = cur.main.pic || g.innerHTML ? g : null; A.crack(); shout('CRACK!'); crackShow(); }
  function crackShow() { const c = cur.crack, m = cur.main; cur.crack.t = cur.tries; draw(m.crack[c.k]); $('#tag').innerHTML = `${TN.nut(m.size, c.k + 1)}<span>Small bit ${c.k + 1} of ${c.n}</span>`; $('#play').classList.add('cracking'); if (cur.notes.length) notes(); else $('#note').hidden = true; if (!m.crack[c.k].pic && cur.ghost && !$('#board').children.length) $('#board').append(cur.ghost); }
  const notes = () => { const n = $('#note'); n.hidden = false; n.className = 'note found'; n.innerHTML = '<b>You found</b>' + cur.notes.map(t => `<span>${esc(t)}</span>`).join(''); };
  function crackWon() { const c = cur.crack, q = cur.q, a = TN.say(q); cur.notes.push((q.ask.includes('?') && /[+−] |^\?/.test(q.ask) && q.mode === 'num' ? q.ask.replace(/^What is |^And /, '').replace(/\? = |= \?$/g, m => m.startsWith('?') ? a + ' = ' : '= ' + a).replace(/\?$/, ' = ' + a).replace(/^\? /, a + ' ').replace(/ \? /, ' ' + a + ' ').replace(/  +/g, ' ') : a)); A.win(c.k); K.lock(); burst($('#ctl'), 10); c.k++; const me = cur; setTimeout(() => { if (cur !== me) return; if (c.k < c.n) return crackShow(); cur.crack = null; cur.tries = Math.min(cur.tries, 1); draw(cur.main); $('#play').classList.remove('cracking'); $('#tag').innerHTML = `${TN.nut(cur.main.size, 4)}<span>Now the whole nut!</span>`; notes(); }, TN.fast ? 0 : 750); }

  function log() { if (run.teach) return; const k = kid(), c = cur; k.log.push({ t: Date.now(), c: c.main.code, k: c.o.k, n: c.miss.length, h: c.hint, cr: c.cracked, s: c.shown, r: c.rush, ms: Date.now() - c.t0, m: c.miss.slice(0, 5) }); if (k.log.length > 800) k.log.splice(0, k.log.length - 800); }
  function jarAdd(code) { const k = kid(); if (!run.teach && !k.jar.includes(code)) { k.jar.push(code); if (k.jar.length > 20) k.jar.shift(); } }
  function toJar() { log(); jarAdd(cur.main.code); save(); run.size = 'w'; run.good = 0; A.drop(2); shout('SAVED!'); ask(freshQ('w'), { k: 'nut' }); note('That nut is in your jar. You can crack it later.', 'hint', true); }

  /* wrong too often: show the steps, then a twin with new numbers */
  function showMe() { cur.shown = 1; cur.done = true; K.show(); K.lock(); $('#play').classList.add('won'); $('#play').classList.remove('cracking'); A.think(false); if (!run.teach) { log(); const m = cur.main.code; if (!/zip/.test(m)) jarAdd(m); save(); } run.good = 0; run.bad++; why('Here is how.'); const a = $('#acts'); a.innerHTML = ''; const c = cur; if (c.main.code.includes('zip')) a.append(btn('btn go xl', 'Next', next)); else a.append(btn('btn go xl', 'Try one like it', () => { const q = twin(c.main); if (run.teach || c.o.k !== 'nut') ask(q, c.o); else ask(q, { ...c.o, twin: true }); })); }
  function twin(q) { const [id, z, s] = q.code.split('-'); for (let i = 0; i < 80; i++) { const t = TN.make(`${id}-${z}-${s}t${run.i}-${i}`); if (t.tpl === q.tpl && t.ask + t.pic !== q.ask + q.pic) return t; } return q; }
  function why(head) { const n = $('#note'), w = cur.main.why; n.hidden = false; n.className = 'note why'; n.innerHTML = `<b>${esc(head)}</b>` + w.map(t => `<p>${words(t)}</p>`).join(''); n.dataset.say = w.join(' '); if (cur.shown) A.speak(w.join(' ')); if (!calm && G && !TN.fast) G.from(n.children, { opacity: 0, x: 14, stagger: .18, duration: .3 }); }

  const CHEER = ['Yes!', 'You got it!', 'That is right!', 'Good thinking!'], SLOWC = ['You looked twice!', 'You stayed with it!', 'You fixed it!'];
  function won() {
    const c = cur, z = c.main.size, clean = !c.miss.length && !c.hint && !c.cracked; c.done = true; K.lock(); A.think(false); $('#play').classList.add('won'); $('#play').classList.remove('cracking'); run.streak = clean ? run.streak + 1 : 0; A.win(run.streak); log();
    cast(who, 'cheer'); setTimeout(() => cur === c && cast(who, 'happy'), 1600); burst($('#board')); const k = kid();
    if (c.o.k === 'nut') { run.nuts++; run.won[z]++; if (clean) run.solo++; if (!run.teach) k.nuts[z]++; $('#tag').innerHTML = `${TN.nut(z, 4)}<span>${SIZES[z].name} cracked!</span>`; if (z === 'c') { shout('BOOM!'); A.crack(); } else if (run.streak && run.streak % 3 === 0) shout('LEVEL UP!'); if (clean) { run.good++; run.bad = 0; } else { run.good = 0; if (c.miss.length > 1) run.bad++; } }
    if (c.o.k === 'jar') { k.jar = k.jar.filter(j => j !== c.o.code); k.nuts[z]++; shout('CRACK!'); } if (c.o.k === 'big') { k.nuts[z]++; $('#tag').innerHTML = `${TN.nut('c', Math.min(4, Math.ceil((run.i + 1) / BIG * 4)))}<span>The Big Nut</span>`; } save(); bar();
    why(c.miss.length ? SLOWC[c.miss.length % 3] : CHEER[run.i % 4]); A.speak(c.miss.length ? SLOWC[c.miss.length % 3] : CHEER[run.i % 4]);
    const a = $('#acts'); a.innerHTML = ''; if (c.o.k === 'nut' && run.nuts < NUTS) {   // choose the next nut, with a good one already picked
      const i = ORDER.indexOf(z); let s = i; if (run.good >= 2 && i < 2) { s = i + 1; run.good = 0; } else if (run.bad >= 2 && i > 0) { s = i - 1; run.bad = 0; } run.size = ORDER[s]; const pick = d => { run.size = ORDER[d]; run.good = run.bad = 0; keepSize(); next(); }; const o = el('div', 'nexts'); if (s > 0) o.append(btn('btn sm nx', `${TN.nut(ORDER[s - 1])}Easier`, () => pick(s - 1))); if (s < 2) o.append(btn('btn sm nx', `${TN.nut(ORDER[s + 1])}Harder`, () => pick(s + 1))); a.append(o, btn('btn go xl nx', `${TN.nut(ORDER[s])}Next`, () => { keepSize(); next(); }));
    } else a.append(btn('btn go xl', 'Next', next)); const g = a.querySelector('.go'); if (g && !TN.fast) g.focus({ preventScroll: true });
  }
  const keepSize = () => { if (!run.teach) { kid().size = run.size; save(); } };

  /* ---------- the end of a lesson ---------- */
  function finish() {
    if (run.kind === 'find') return found(); const k = kid(), id = run.id; stage('done'); if (run.teach) { run.i = 0; return go('teach/' + run.id); }
    if (run.kind === 'lesson') { const l = k.les[id] = k.les[id] || {}; l.done = Date.now(); l.plays = (l.plays || 0) + 1; ORDER.forEach(z => { if (run.won[z]) l[z] = (l[z] || 0) + run.won[z]; }); }
    if (run.kind === 'big') k.big[run.ch] = Date.now(); save(); A.fanfare();
    const j = LIST.indexOf(id), c = run.kind === 'big' ? TN.CH[run.ch - 1] : run.L && TN.CH[run.L.ch - 1], last = run.kind === 'lesson' && c.les[c.les.length - 1].id === id, to = run.kind === 'big' ? (TN.CH[run.ch] ? ['play/' + TN.CH[run.ch].les[0].id, `Next treehouse: ${TN.CH[run.ch].name}`] : ['tree', 'See your tree']) : run.kind === 'jar' ? ['tree', 'Back to the tree'] : last ? ['big/' + c.n, 'Crack the Big Nut'] : ['play/' + LIST[j + 1], 'Next: ' + TN.lesson(LIST[j + 1]).name];
    const head = run.kind === 'big' ? `${c.name} is yours!` : run.kind === 'jar' ? 'Jar done!' : 'Lesson done!', all = ORDER.flatMap(z => Array(run.won[z] || 0).fill(z)); if (run.kind === 'big') title(c.name);
    const s = card(`<div class="cast">${TN.zip('cheer')}${TN.dot('cheer')}</div><h2>${esc(head)}</h2>${all.length ? `<div class="haul">${all.map(z => TN.nut(z, 4)).join('')}</div>` : ''}<p class="big">${run.kind === 'lesson' ? (run.won.c ? `You cracked ${run.won.c} ${run.won.c === 1 ? 'coconut' : 'coconuts'}!` : `${run.solo} of ${NUTS} nuts with no help.`) : run.kind === 'big' ? 'You opened a new sound for the Nut Band.' : 'You came back and did it.'}</p>${run.kind === 'lesson' ? `<p class="tell">Tell someone: ${esc(run.L.plan.ask[0])}</p>` : ''}<div class="row"><button type="button" class="btn go xl" id="on">${esc(to[1])}</button></div><div class="row">${run.kind === 'lesson' ? '<button type="button" class="btn sm" id="more">8 more nuts</button>' : ''}${run.kind === 'big' ? '<a class="btn sm" href="#band">Play the Nut Band</a>' : ''}<a class="btn sm" href="#tree">The tree</a></div>`, 'done'); burst(s, 50); s.querySelector('#on').onclick = () => go(to[0]); const m = s.querySelector('#more'); if (m) m.onclick = () => { run.steps.push(...TN.range(1, NUTS).map(i => 'more' + i)); run.nuts = 0; run.solo = 0; run.won = { p: 0, w: 0, c: 0 }; closeCard(); step(); }; A.speak(head);
  }

  /* ---------- the Big Nut: ten mixed questions, two of them from earlier ---------- */
  function mixed(list, kind, extra) { run = { kind, steps: list.map((_, i) => 'q' + i), qs: list, i: 0, won: { p: 0, w: 0, c: 0 }, solo: 0, good: 0, bad: 0, nuts: 0, streak: 0, n: {}, seen: new Set(), size: 'w', id: '', ...extra }; show('play'); mixStep(); }
  function mixStep() { bar(); const q = run.qs[run.i]; if (!q) return finish(); ask(q, { k: run.kind, code: q.code }); if (run.kind === 'big') $('#tag').innerHTML = `${TN.nut('c', Math.min(4, Math.floor(run.i / BIG * 4)))}<span>The Big Nut</span>`; }
  const step0 = step; step = function () { return run.qs ? mixStep() : step0(); };
  function bigNut(n) { const k = kid(), c = TN.CH[n - 1], set = 'b' + (k.big[n] ? Math.floor(Date.now() / 6e4) : 1), r = TN.rng(n + set), old = TN.CH.slice(0, n - 1).flatMap(x => x.les.map(l => l.id)); const qs = TN.range(0, BIG - 1).map(i => i === 3 || i === 6 ? TN.make(`${old.length ? r.pick(old) : c.les[i % c.les.length].id}-w-${set}-${i}`) : TN.make(`${c.les[i % c.les.length].id}-${i < 4 ? 'w' : 'c'}-${set}-${i}`)); A.use(n); title('The Big Nut'); mixed(qs, 'big', { ch: n }); shout('BIG NUT!'); }
  function jar() { const k = kid(); title('Nut jar'); if (!k.jar.length) return go('tree'); mixed(k.jar.slice(0, 8).map(c => TN.make(c)), 'jar'); }
  function find() { title('Find my branch'); mixed(['1.3', '4.3', '5.3', '7.4', '8.2', '10.1'].map((id, i) => TN.make(`${id}-w-find-${i}`)), 'find'); }
  function found() { const k = kid(), m = k.log.slice(-6).filter(l => l.k === 'find' && (l.n || l.s))[0], id = m ? m.c.split('-')[0] : '11.1', ch = TN.CH[id.split('.')[0] - 1]; k.start = ch.les[0].id; save(); const s = card(`<div class="cast">${TN.dot('cheer')}</div><h2>Your branch: ${ch.name}</h2><p class="big">Start here: ${ch.topic.toLowerCase()}. All the other branches are open too.</p><div class="row"><button type="button" class="btn go xl">Climb up</button><a class="btn sm" href="#tree">See the whole tree</a></div>`, 'done'); s.querySelector('.go').onclick = () => go('play/' + k.start); }

  /* ---------- live teaching ---------- */
  function teachbar() {
    document.body.classList.add('teaching'); const b = $('#teachbar'); b.hidden = false; b.innerHTML = ''; const jump = (t, s) => btn('btn sm', t, () => { run.i = run.steps.indexOf(s); step(); }); const L = run.L, sel = el('select'); sel.setAttribute('aria-label', 'Lesson'); sel.innerHTML = LIST.map(i => `<option value="${i}"${i === L.id ? ' selected' : ''}>${i} ${TN.lesson(i).name}</option>`).join(''); sel.onchange = () => go('teach/' + sel.value);
    b.append(sel, jump('Try', 'try'), jump('Idea', 'idea0'), jump('Zip', 'zip'), ...ORDER.map(z => btn('btn sm nx', TN.nut(z) + SIZES[z].name, () => { run.size = z; run.i = 8; run.nuts = 0; step(); })), btn('btn sm', 'New numbers', () => { if (cur && !/zip/.test(cur.main.code)) ask(twin(cur.main), cur.o); }), btn('btn sm', 'Answer', () => { if (cur && !cur.done) { if (cur.crack) { cur.crack = null; draw(cur.main); } showMe(); } }), btn('btn sm', 'Pen', () => TN.pen()), btn('btn sm', 'Notes', () => { const s = card(`<h2>${L.id} ${L.name}</h2><h3>Ask</h3><ul>${L.plan.ask.map(t => `<li>${esc(t)}</li>`).join('')}</ul><h3>Watch for</h3><p>${esc(L.plan.watch)}</p><h3>Away from the screen</h3><p>${esc(L.plan.off)}</p>`, 'notes'); x(s); }));
  }

  /* ---------- sound, focus, settings ---------- */
  function settings() {
    const S = A.S, s = card(`<h2>Settings</h2>${[['music', 'Music'], ['sfx', 'Sounds when you tap'], ['voice', 'Read aloud'], ['slow', 'Slow voice']].map(([k, t]) => `<label class="sw"><input type="checkbox" data-k="${k}"${S[k] ? ' checked' : ''}><span>${t}</span></label>`).join('')}<label class="fld">Volume<input type="range" id="vol" min="0" max="1" step=".05" value="${S.vol}"></label><h3>Who is playing?</h3><div class="row">${db.kids.map(k => `<button type="button" class="btn sm${k.id === db.cur ? ' go' : ''}" data-kid="${k.id}">${esc(k.name)}</button>`).join('')}<button type="button" class="btn sm" id="newkid">New climber</button></div><p class="small"><a href="teacher.html">Teacher page</a> · <a href="#parents" id="topar">For parents</a></p>`, 'set'); x(s);
    s.querySelectorAll('[data-k]').forEach(i => { i.onchange = () => { A.start(); A.set(i.dataset.k, i.checked); }; }); s.querySelector('#vol').oninput = e => A.set('vol', +e.target.value); s.querySelectorAll('[data-kid]').forEach(b => { b.onclick = () => { db.cur = b.dataset.kid; save(); closeCard(); go('tree'); }; }); s.querySelector('#newkid').onclick = () => { closeCard(); hello(); }; s.querySelector('#topar').onclick = closeCard;
  }
  function boot() {
    $('#bBack').innerHTML = TN.icon('back'); $('#bGear').innerHTML = TN.icon('gear'); $('#bFocus').innerHTML = TN.icon('focus'); $('#again').innerHTML = TN.icon('again'); A.onChange(S => { $('#bMute').innerHTML = TN.icon(S.mute ? 'mute' : 'sound'); $('#bMute').setAttribute('aria-pressed', S.mute); });
    $('#bBack').onclick = () => { if (run && run.teach) location.href = 'teacher.html'; else go(document.body.dataset.screen === 'tree' ? '' : 'tree'); }; $('#bMute').onclick = () => { A.start(); A.set('mute', !A.S.mute); }; $('#bGear').onclick = settings; $('#bFocus').onclick = () => { const f = document.body.classList.toggle('focus'); $('#bFocus').setAttribute('aria-pressed', f); }; $('#again').onclick = () => { if ($('#play').classList.contains('won') || !$('#note').hidden && $('#note').dataset.say && !cur) read($('#say')); else read($('#say')); };
    $('#coverArt').innerHTML = `<div class="cz">${TN.zip('cheer')}</div><div class="cn">${TN.nut('c', 2)}</div><div class="cd">${TN.dot('happy')}</div>`; $('#sizesDemo').innerHTML = ORDER.map((z, i) => `<li>${TN.nut(z)}<div><b>${SIZES[z].name}</b><span>${['Warm up. One small step.', 'A bit of thinking. Two steps.', 'A real puzzle. Crack it into small bits any time.'][i]}</span></div></li>`).join('');
    $('#syllabus').innerHTML = TN.CH.map(c => `<li><b>${c.n}. ${c.topic}</b><span>${c.les.map(l => l.name).join(', ')}</span></li>`).join(''); const pb = $('#goPlay'); pb.textContent = kid() ? 'Keep climbing' : 'Play'; pb.onclick = () => { A.start(); const f = nextUp(); kid() ? go(LIST.some(doneL) ? 'tree' : 'play/' + (f || '1.1')) : hello(); };
    document.addEventListener('pointerdown', () => A.start(), { once: true }); document.addEventListener('keydown', e => { if (!e.target.matches || e.target.matches('input,select,textarea')) return; if (e.key === 'Escape' && !$('#card').hidden) { TN.endWatch ? (TN.endWatch(), TN.endWatch = null) : closeCard(); return; } if (!$('#card').hidden || document.body.dataset.screen !== 'play' || !K || !cur || cur.done || $('#play').classList.contains('looking')) return; if (e.key === 'Enter' && !e.target.matches('button:not(.key):not(.opt):not(.tile)')) { e.preventDefault(); check(); } else if (K.keys(e)) e.preventDefault(); });
    addEventListener('storage', e => { if (e.key === TN.KEY) db = TN.db(); }); route();
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', boot) : boot();
})(window);
