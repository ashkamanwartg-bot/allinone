/* Coo Crew shell: everything the five apps share.
   Cover, comic, map, missions, hints, rule cards, rewards, jam, settings and saving.
   An app gives it puzzles (Coo.apps.appN) and a scene (Coo.scenes.appN). */
(function (root) {
  'use strict';
  const K = root.Coo, $ = K.$, $$ = K.$$, el = K.el, A = K.audio, I = K.icon;
  let app, scene, S, run = null, ctx = null, streak = 0, idle = 0, lastFocus = null;
  const keep = () => K.save('coo-' + app.id, S);
  const M = m => app.missions[m - 1], LAST = () => app.missions.length;
  const YAY = ['COO-L!', 'ZOOM!', 'POP!', 'YES!', 'TA-DA!', 'WOW!', 'BINGO!', 'COO COO!'];

  /* ---------- words you can tap ---------- */
  /* "{U}" and "{CAT}" become pictures. Everything else is a word that speaks when tapped. */
  function token(t) {
    const m = t.match(/^\{(.+?)\}(\W*)$/); if (!m) return null; const k = m[1];
    const own = scene.token && scene.token(k); if (own) return own;
    if (K.cardName[k]) return { html: `<i class="chip" style="--c:${K.cardHue[k]}">${K.arrow(k)}</i>`, word: K.cardName[k] };
    return { html: `<i class="chip pic">${K.pic(k)}</i>`, word: k.toLowerCase() };
  }
  const plain = text => text.split(' ').map(w => { const t = token(w); return t ? t.word : w; }).join(' ').replace(/\b[A-Z]{2,}\b/g, w => w.toLowerCase());
  function words(text) {
    return `<span class="sr">${plain(text)}</span><span aria-hidden="true">${text.split(' ').map(w => { const t = token(w); return t ? `<span class="w" data-w="${t.word}">${t.html}</span>` : `<span class="w" data-w="${w.replace(/[^\w'’-]/g, '')}">${w}</span>`; }).join(' ')}</span>`;
  }
  document.addEventListener('click', e => { const w = e.target.closest && e.target.closest('.w'); if (!w || !w.dataset.w) return; K.pop(w, 'lit', 600); A.start().then(() => A.speak(w.dataset.w, true)); A.tick(); });
  function say(text, mood = 'talk', quiet) {
    $('#say').innerHTML = words(text); $('#bubble').dataset.long = text.length > 62 ? 'yes' : text.length > 34 ? 'mid' : ''; face(mood);
    if (!quiet) A.speak(plain(text), false, () => { if ($('#cooSay .coo') && $('#cooSay .coo').dataset.mood === 'talk') face('idle'); }); else if (mood === 'talk') face('idle');
    run && (run.said = text);
  }
  let faceT = 0;
  function face(mood, ms) { clearTimeout(faceT); const c = $('#cooSay .coo'); if (c) c.dataset.mood = mood; if (ms) faceT = setTimeout(() => face('idle'), ms); }

  /* ---------- screens ---------- */
  function show(name) {
    leave(); document.body.dataset.screen = name; for (const s of ['cover', 'map', 'play', 'make', 'jam']) { const n = $('#' + s); if (n) n.hidden = s !== name; }
    A.hush(); A.think(name === 'play'); scrollTo(0, 0);
  }
  function leave() { clearTimeout(idle); hand(null); if (ctx) { ctx.alive = false; if (ctx.game && ctx.game.destroy) ctx.game.destroy(); ctx = null; } }
  const sheetEsc = e => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); };

  function cover() {
    show('cover'); const c = S.cur, going = c && M(c.m);
    $('#goPlay').innerHTML = `${I.play}<span>${going ? 'Keep going' : 'Play'}</span>`; $('#where').textContent = '';
  }
  async function begin(quiet) {
    A.set('mute', !!quiet); if (!quiet) A.start();
    if (!S.seen.comic) return comic();
    if (S.cur && M(S.cur.m)) return mission(S.cur.m, { set: S.cur.set, at: S.cur.i }); map();
  }
  /* the comic that opens each app */
  function comic() {
    let k = 0; const P = app.comic;
    const draw = () => {
      const p = P[k]; card(`<div class="comic p${k}" style="--bg:${p.bg}"><div class="art">${p.art(K)}</div><p class="speech big">${words(p.text)}</p></div>
        <div class="row"><button class="btn ghost" data-a="skip">Skip</button><span class="dots">${P.map((_, j) => `<i class="${j <= k ? 'on' : ''}"></i>`).join('')}</span><button class="btn go" data-a="on">${k < P.length - 1 ? 'Next' : 'Start'} ${I.next}</button></div>`, 'comicbox');
      A.speak(plain(p.text)); A.note(k * 2 + 3); if (k === 1) A.whoosh();
      on('skip', pickStart); on('on', () => { k++; if (k < P.length) draw(); else pickStart(); });
    };
    draw();
  }
  /* egg, chick or big bird: a quick, wordless way to choose where to begin */
  function pickStart() {
    S.seen.comic = 1; keep(); const egg = c => `<svg viewBox="0 0 120 130" aria-hidden="true"><g stroke="${K.INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`;
    card(`<h2>How big is your bird?</h2><div class="picks">
      <button class="pickb" data-a="s1">${egg('<path d="M60 14c26 0 40 40 40 64 0 24-18 38-40 38S20 102 20 78c0-24 14-64 40-64Z" fill="#FFF3DC"/><path d="m22 70 14-9 12 11 12-11 12 11 12-11 14 10" fill="none"/>')}<b>Egg</b><span>I am new</span></button>
      <button class="pickb" data-a="s3">${egg('<path d="M60 26c28 0 42 22 42 46 0 26-18 42-42 42S18 98 18 72c0-24 14-46 42-46Z" fill="#FFD23F"/><path d="M54 26c-4-14 6-20 8-12 4-8 12 0 4 12" fill="#FFD23F"/><circle cx="46" cy="58" r="6" fill="#231B3B"/><circle cx="74" cy="58" r="6" fill="#231B3B"/><path d="m52 70 8 11 8-11Z" fill="#FF8A3D"/><path d="M22 78c-10-2-14 6-10 12M98 78c10-2 14 6 10 12M48 114v10M72 114v10" fill="none"/>')}<b>Chick</b><span>I know a bit</span></button>
      <button class="pickb" data-a="s5">${K.coo({ hat: app.hat, mood: 'happy' })}<b>Big bird</b><span>Challenge me</span></button></div><p class="small">You can change this any time on the map.</p>`, 'pickbox');
    A.speak('How big is your bird?'); [1, 3, 5].forEach(m => on('s' + m, () => mission(m)));
  }

  /* ---------- the map ---------- */
  function map() {
    show('map'); closeCard(); $('#where').textContent = app.name; const n = app.missions.length;
    const next = app.missions.findIndex((_, k) => !(S.missions[k + 1] || {}).done) + 1 || n;
    const X = [12, 31, 50, 69, 88], Y = [66, 34, 66, 34, 60];
    $('#map').innerHTML = `<h2 class="maph">${app.name}</h2><div class="path" style="--n:${n}">
      ${app.missions.map((q, k) => { const s = S.missions[k + 1] || {}; return `<button class="node ${s.done ? 'done' : ''} ${k + 1 === next ? 'now' : ''} ${q.boss ? 'boss' : ''}" data-m="${k + 1}" style="--k:${k}"><span class="disc">${q.pic(K)}</span><b><em>${q.boss ? '★' : k + 1}</em> ${q.name}</b><span class="stars" aria-label="${s.stars || 0} of 3 stars">${[1, 2, 3].map(j => `<i class="${(s.stars || 0) >= j ? 'on' : ''}">${I.star}</i>`).join('')}</span></button>`; }).join('')}
      </div><div class="mapside"><button class="btn go xl" id="mapGo">${I.play} ${(S.missions[next] || {}).done ? 'Play again' : 'Mission ' + next}</button><button class="btn" id="mapMake">${I.make} Make your own</button><button class="btn" id="mapJam">${I.sound} Music jam</button>${S.tricky.length ? `<button class="btn warm" id="mapTricky">${I.again} Tricky ones (${S.tricky.length})</button>` : ''}</div>`;
    $$('#map .node').forEach(b => b.onclick = () => { A.note(+b.dataset.m); mission(+b.dataset.m); });
    $('#mapGo').onclick = () => mission(next); $('#mapMake').onclick = make; $('#mapJam').onclick = () => jam(map); if ($('#mapTricky')) $('#mapTricky').onclick = tricky;
  }

  /* ---------- a mission: 8 puzzles, with the rule named after the first few ---------- */
  function mission(m, o = {}) {
    const s = S.missions[m] || (S.missions[m] = { set: 0, stars: 0 }); const set = o.set || s.set + 1;
    closeCard(); run = { kind: 'mission', m, set, i: o.at || 0, clean: s.partial && s.partial.set === set && o.at ? s.partial.clean : 0, list: null };
    if (run.i >= K.PER) run.i = 0; load();
  }
  function tricky() { closeCard(); run = { kind: 'tricky', list: S.tricky.slice(0, 8), i: 0, clean: 0 }; load(); }
  function load() {
    const t = run.list ? run.list[run.i] : { m: run.m, i: run.i, set: run.set }, n = run.list ? run.list.length : K.PER;
    show('play'); const p = app.make(t.m, t.i, t.set); Object.assign(p, t); p.level = K.levelOf(t.i); if (M(t.m).boss) p.level = 'hard';
    if (!run.list) { S.cur = { m: run.m, i: run.i, set: run.set }; keep(); }
    $('#where').innerHTML = run.list ? 'Tricky ones' : `<em>${M(t.m).boss ? '★' : t.m}</em> ${M(t.m).name}`;
    $('#pips').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < run.i ? 'on' : k === run.i ? 'now' : ''}"></i>`).join(''); $('#pips').setAttribute('aria-label', `Puzzle ${run.i + 1} of ${n}`); $('#pips').hidden = false;
    $('#play').dataset.level = p.level; $('#play').className = 'game-' + (p.kind || 'x');
    const stage = $('#stage'), panel = $('#panel'); stage.innerHTML = ''; panel.innerHTML = ''; stage.className = panel.className = '';
    const c = ctx = { p, stage, panel, alive: true, busy: false, over: false, tries: 0, hints: 0, shown: false, t0: Date.now(), tags: [], ans: [], say, face, audio: A,
      lock(b) { c.busy = b; $('#play').classList.toggle('busy', b); $('#go').disabled = b || c.goOff; $('#reset').disabled = $('#hint').disabled = b; },
      ready(on) { c.goOff = !on; if (!c.over) $('#go').disabled = c.busy || !on; $('#go').classList.toggle('pulse', on && !c.over); },
      changed() { c.touched = Date.now(); guide(); }, win: (o) => win(c, o), miss: (o) => miss(c, o) };
    $('#go').className = 'btn go'; $('#go').hidden = false; $('#reset').hidden = false; $('#hint').hidden = false; $('#hint').classList.remove('wiggle'); $('#hint').innerHTML = `${I.bulb}<span>Hint</span>`; $('#slow').hidden = !scene.slow;
    c.game = scene.mount(p, c); const g = c.game;
    $('#go').innerHTML = `${I.play}<span>${g.goLabel || 'Go!'}</span>`; if (g.goLabel === null) $('#go').hidden = true; else c.ready(!!g.startReady); if (g.noReset) $('#reset').hidden = true;
    if (g.resize) g.resize(); c.lock(false); say(p.say); guide(); K.pop(stage, 'enter', 600);
  }
  /* I do, we do, you do: a hand shows every step of puzzle 1, only the first step of puzzle 2, then steps away */
  function guide() {
    hand(null); clearTimeout(idle); const c = ctx; if (!c || c.over || c.busy || K.fast || !c.game || !c.game.point) return; const i = c.p.i, mine = run.kind === 'mission' && !M(c.p.m).boss;
    const go = () => { if (ctx === c && !c.over && !c.busy) { const t = c.game.point(); hand(t === 'go' ? $('#go') : t); } };
    if (mine && i === 0) setTimeout(go, c.touched ? 350 : 900); else if (mine && i === 1 && !c.touched) setTimeout(go, 2600);
    idle = setTimeout(() => { if (ctx === c && !c.over) $('#hint').classList.add('wiggle'); }, 24000);
  }
  function hand(t) {
    let h = $('#hand'); if (!t) { if (h) h.hidden = true; return; }
    if (!h) { h = el(`<div id="hand" aria-hidden="true"><svg viewBox="0 0 48 56"><path d="M18 30V9a5 5 0 0 1 10 0v15l9 2c5 1 7 4 6 9l-2 11c-1 5-4 7-9 7H22c-4 0-6-1-8-5L6 35c-2-5 4-8 7-4Z" fill="#fff" stroke="${K.INK}" stroke-width="3.5" stroke-linejoin="round"/></svg></div>`); document.body.append(h); }
    const r = t.getBoundingClientRect(); if (!r.width) return; h.hidden = false; h.style.left = r.left + r.width / 2 + 'px'; h.style.top = r.top + r.height / 2 + 'px';
  }

  function log(c, ok) {
    const e = { m: c.p.m, i: c.p.i, set: c.p.set, ok, tries: c.tries, hints: c.hints, shown: c.shown ? 1 : 0, ms: Math.min(Date.now() - c.t0, 6e5), tags: c.tags.slice(0, 6), ans: c.ans.slice(0, 4), t: Date.now() };
    S.log.push(e); if (S.log.length > 700) S.log.splice(0, S.log.length - 700);
    const same = q => q.m === e.m && q.i === e.i && q.set === e.set; const hard = c.shown || c.tries >= 3; S.tricky = S.tricky.filter(q => !same(q)); if (hard) S.tricky.push({ m: e.m, i: e.i, set: e.set }); if (S.tricky.length > 24) S.tricky.shift();
  }
  function win(c, o = {}) {
    if (c.over || !c.alive) return; c.over = true; c.lock(false); hand(null); clearTimeout(idle); const clean = !c.tries && !c.hints && !c.shown;
    streak = clean ? streak + 1 : 0; if (clean) run.clean++; S.crumbs += c.shown ? 1 : clean ? 3 : 2; log(c, 1);
    if (run.kind === 'mission') { S.missions[c.p.m].partial = { set: run.set, clean: run.clean }; S.cur = { m: run.m, i: run.i + 1, set: run.set }; } keep();
    A.win(streak); K.confetti(); K.burst(YAY[(c.p.i + c.p.m + c.p.set) % YAY.length]); const pip = $('#pips .now'); if (pip) pip.className = 'on';
    say(o.why || c.p.why, 'cheer'); setTimeout(() => { if (ctx === c) face('happy'); }, 2600); if (streak && streak % 4 === 0) face('dance');
    for (const b of ['#hint', '#reset', '#slow']) $(b).hidden = true; const g = $('#go'); g.hidden = false; g.disabled = false; g.className = 'btn go next pulse'; g.innerHTML = `<span>Next</span>${I.next}`; if (!K.fast) g.focus({ preventScroll: true });
    $('#play').classList.add('won');
  }
  function miss(c, o = {}) {
    if (!c.alive || c.over) return; c.tries++; streak = 0; if (o.tag) c.tags.push(o.tag); if (o.ans) c.ans.push(String(o.ans).slice(0, 90)); c.lock(false); A.soft(); say(o.msg || 'Not yet. Try again!', 'think');
    if (c.tries >= 2) $('#hint').classList.add('wiggle'); K.pop($('#stage'), 'nudge', 500); guide();
  }
  async function hint() {
    const c = ctx; if (!c || c.busy || c.over) return; c.hints++; hand(null); $('#hint').classList.remove('wiggle'); A.note(6); const lv = Math.min(c.hints, 3);
    if (lv < 3) { say(c.game.hint(lv) || c.p.hints[lv - 1], 'think'); if (lv === 2) $('#hint').innerHTML = `${I.play}<span>Show me</span>`; return; }
    c.shown = true; c.lock(true); say('Watch me. Then you try!', 'talk'); await c.game.solve(); if (!c.alive) return; await K.wait(900); if (!c.alive) return;
    c.game.reset(); c.lock(false); c.hints = 2; say('Your turn now!', 'happy'); c.changed();
  }
  function next() {
    if (!ctx || !ctx.over) return; const p = ctx.p; run.i++; const n = run.list ? run.list.length : K.PER;
    if (run.i >= n) return run.list ? trickyDone() : finish();
    if (run.kind === 'mission' && p.i === K.RULE_AT && M(p.m).rule) return rule(p.m);
    load();
  }
  /* the idea gets its name only after the child has used it */
  function rule(m, after) {
    const r = M(m).rule; card(`<div class="rule"><span class="tag">You found it!</span><h2>${words(r.title)}</h2><div class="rulepic">${r.pic(K)}</div><p class="big">${words(r.text)}</p></div><div class="row end"><button class="btn round" data-a="hear" aria-label="Hear it">${I.hear}</button><button class="btn go" data-a="on">${after ? 'Close' : 'Keep going'} ${I.next}</button></div>`, 'rulebox');
    const t = () => A.speak(plain(r.title + '. ' + r.text), false); t(); A.note(5); A.note(7, .7, .15); A.note(9, .7, .3); on('hear', () => A.speak(plain(r.title + '. ' + r.text), true)); on('on', () => { closeCard(); if (!after) load(); });
  }
  function finish() {
    const m = run.m, s = S.missions[m], stars = run.clean >= 6 ? 3 : run.clean >= 3 ? 2 : 1, boss = M(m).boss; s.set = run.set; s.done = 1; s.stars = Math.max(s.stars || 0, stars); delete s.partial; S.cur = m < LAST() ? { m: m + 1, i: 0, set: (S.missions[m + 1] || { set: 0 }).set + 1 } : null; keep(); leave(); A.fanfare(); K.confetti(true);
    const nxt = app.nextApp;
    card(`<div class="done">${K.coo({ hat: app.hat, mood: 'dance' })}<h2>${boss ? app.badge : M(m).cheer || 'Mission done!'}</h2><div class="bigstars">${[1, 2, 3].map(j => `<i class="${stars >= j ? 'on' : ''}" style="--k:${j}">${I.star}</i>`).join('')}</div><p class="big">${words(boss ? 'You are a real agent now.' : stars === 3 ? 'Eight puzzles! Super thinking.' : 'Eight puzzles! You kept trying.')}</p></div>
      <div class="col">${boss ? (nxt ? `<a class="btn go xl" href="../${nxt.dir}/">Next app: ${nxt.name} ${I.next}</a>` : `<a class="btn go xl" href="../">See all apps ${I.next}</a>`) : `<button class="btn go xl" data-a="on">Next: ${M(m + 1).name} ${I.next}</button>`}
      <div class="row">${m % 2 === 0 ? `<button class="btn" data-a="jam">${I.sound} Music jam</button>` : `<button class="btn" data-a="make">${I.make} Make your own</button>`}<button class="btn" data-a="again">${I.again} New puzzles</button><button class="btn" data-a="map">${I.map} Map</button></div></div>`, 'donebox');
    A.speak(boss ? app.badge : 'Mission done!'); on('on', () => mission(m + 1)); on('again', () => mission(m)); on('map', map); on('jam', () => jam(() => m < LAST() ? mission(m + 1) : map())); on('make', make);
  }
  function trickyDone() { leave(); A.fanfare(); K.confetti(true); card(`<div class="done">${K.coo({ hat: app.hat, mood: 'cheer' })}<h2>Not so tricky!</h2><p class="big">${words(S.tricky.length ? 'You went back and tried again.' : 'You fixed every tricky one.')}</p></div><div class="row"><button class="btn go xl" data-a="map">Map ${I.next}</button></div>`, 'donebox'); on('map', map); }

  /* ---------- make your own ---------- */
  function make() {
    show('make'); closeCard(); $('#where').textContent = 'Make your own'; $('#pips').hidden = true; run = null; const box = $('#make'); box.innerHTML = '';
    const c = ctx = { alive: true, busy: false, free: true, audio: A, say() {}, face() {} }; c.game = scene.sandbox(box, c); A.think(true);
  }

  /* ---------- music jam: a short break with real instruments ---------- */
  function jam(after) {
    show('jam'); closeCard(); $('#where').textContent = 'Music jam'; $('#pips').hidden = true; A.start(); A.think(false);
    const HUE = ['#F2584B', '#FF9F43', '#FFC629', '#6CC644', '#17A673', '#2BB6C9', '#2F7DE1', '#6B4FD8', '#B05BE0', '#E63E6D'], DR = ['BOOM', 'TSS', 'DUM', 'TOK'], keys = 'asdfghjkl;';
    $('#jam').innerHTML = `<div class="jamcoo">${K.coo({ hat: app.hat, mood: 'dance' })}</div><div class="pads">${HUE.map((h, i) => `<button class="pad" style="--c:${h};--h:${i}" data-n="${i}" aria-label="Note ${i + 1}"></button>`).join('')}</div><div class="drums">${DR.map((d, i) => `<button class="pad drum" data-d="${i}">${d}</button>`).join('')}</div><button class="btn go xl" id="jamOn">Back to the mission ${I.next}</button>`;
    const hit = b => { K.pop(b, 'hit', 260); if (b.dataset.n) A.note(+b.dataset.n, .8); else A.drum(+b.dataset.d); K.pop($('.jamcoo'), 'bop', 260); };
    $$('#jam .pad').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); if (b.releasePointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId); hit(b); }); b.addEventListener('pointerenter', e => { if (e.buttons) hit(b); }); b.addEventListener('click', e => { if (!e.detail) hit(b); }); });
    ctx = { alive: true, game: { key(e) { const k = keys.indexOf(e.key.toLowerCase()), d = '1234'.indexOf(e.key); if (e.key && k >= 0) hit($(`.pad[data-n="${k}"]`)); else if (e.key && d >= 0) hit($(`.pad[data-d="${d}"]`)); } } }; $('#jamOn').onclick = after || map;
  }

  /* ---------- pop-up cards and settings ---------- */
  function card(html, cls = '') { const c = $('#card'); if (c.hidden) lastFocus = document.activeElement; c.hidden = false; c.innerHTML = `<div class="box ${cls}" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; $('.box', c).scrollTop = 0; const f = $('.btn.go', c) || $('button', c); if (f && !K.fast) f.focus({ preventScroll: true }); }
  const on = (a, f) => { const b = $(`#card [data-a="${a}"]`); if (b) b.onclick = () => { A.tick(); f(); }; };
  function closeCard() { $('#card').hidden = true; $('#card').innerHTML = ''; A.hush(); }
  function sheet() {
    lastFocus = document.activeElement; const s = $('#sheet'); s.hidden = false; const T = [['voice', 'Voice'], ['music', 'Music'], ['sfx', 'Sounds']];
    s.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="Settings"><div class="row between"><h2>Settings</h2><button class="btn round" data-x aria-label="Close">${I.close}</button></div>
      ${T.map(([k, n]) => `<button class="switch" role="switch" data-k="${k}" aria-checked="${A.S[k]}"><span>${n}</span><i></i></button>`).join('')}
      <label class="vol"><span>Volume</span><input type="range" min="0" max="100" value="${A.S.mute ? 0 : Math.round(A.S.vol * 100)}"></label>
      <div class="col"><a class="btn" href="../">${I.home} All five apps</a><a class="btn" href="../teacher.html?app=${app.id}">Teacher page</a><button class="btn ghost" data-wipe>${I.trash} Start this app again</button></div></div>`;
    $$('.switch', s).forEach(b => b.onclick = () => { const v = !A.S[b.dataset.k]; if (v && A.S.mute) A.set('mute', false); A.start(); A.set(b.dataset.k, v); b.setAttribute('aria-checked', v); A.tick(); });
    $('input', s).oninput = e => { A.start(); A.set('vol', e.target.value / 100); if (+e.target.value === 0) A.set('mute', true); }; $('input', s).onchange = () => A.note(5);
    $('[data-x]', s).onclick = closeSheet; s.onclick = e => { if (e.target === s) closeSheet(); };
    $('[data-wipe]', s).onclick = e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.innerHTML = `${I.trash} Tap again to clear all stars`; b.classList.add('warm'); return; } S = { missions: {}, log: [], seen: {}, tricky: [], cur: null, crumbs: 0 }; keep(); closeSheet(); cover(); };
    $('[data-x]', s).focus(); addEventListener('keydown', sheetEsc);
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; removeEventListener('keydown', sheetEsc); if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); }
  function focusMode(on) {
    document.body.classList.toggle('focusmode', on); $('#bFocus').setAttribute('aria-pressed', on); $('#unfocus').hidden = !on;
    try { if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* full screen is a bonus */ }
    if (ctx && ctx.game && ctx.game.resize) setTimeout(ctx.game.resize, 60);
  }

  /* ---------- start ---------- */
  K.start = function (id) {
    app = K.apps[id]; scene = K.scenes[id]; S = K.progress(id); A.use(id); document.body.dataset.app = id;
    $('#cooSay').innerHTML = K.coo({ hat: app.hat }); $('#coverArt').innerHTML = scene.cover(K);
    $('#bMap').innerHTML = I.map; $('#bMenu').innerHTML = I.menu; $('#bFocus').innerHTML = I.focus; $('#hear').innerHTML = I.hear; $('#reset').innerHTML = `${I.again}<span class="sr">Start this puzzle again</span>`; $('#slow').innerHTML = `${I.slow}<span class="sr">Slow motion</span>`; $('#unfocus').innerHTML = I.close; $('#goQuiet').innerHTML = `${I.mute}<span>Play quietly</span>`; $('#goMap').innerHTML = `${I.map}<span>Map</span>`;
    A.onChange(s => { $('#bMute').innerHTML = s.mute ? I.mute : I.sound; $('#bMute').setAttribute('aria-pressed', s.mute); });
    /* the first tap anywhere wakes the sound, also when a link opened a mission directly */
    const wake = e => { if (A.S.mute || (e.target.closest && e.target.closest('#goQuiet, #bMute'))) return; ['pointerup', 'keydown'].forEach(k => removeEventListener(k, wake, true)); A.start(); }; ['pointerup', 'keydown'].forEach(k => addEventListener(k, wake, true));
    $('#goPlay').onclick = () => begin(false); $('#goQuiet').onclick = () => begin(true); $('#goMap').onclick = () => { A.start(); map(); }; $('#bMap').onclick = () => { A.tick(); if (document.body.dataset.screen === 'map') cover(); else map(); }; $('#bMenu').onclick = sheet;
    $('#bMute').onclick = () => { A.start(); A.set('mute', !A.S.mute); A.tick(); }; $('#bFocus').onclick = () => focusMode(!document.body.classList.contains('focusmode')); $('#unfocus').onclick = () => focusMode(false);
    addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('focusmode')) focusMode(false); });
    $('#go').onclick = () => { if (!ctx) return; if (ctx.over) next(); else if (!ctx.busy && !ctx.goOff && ctx.game.go) { hand(null); clearTimeout(idle); A.hush(); ctx.game.go(); } };
    $('#hint').onclick = hint; $('#reset').onclick = () => { if (ctx && !ctx.busy && !ctx.over) { A.whoosh(false); ctx.game.reset(); ctx.changed(); } };
    $('#slow').onclick = () => { K.slow = K.slow > 1 ? 1 : 2.4; $('#slow').setAttribute('aria-pressed', K.slow > 1); A.tick(); };
    const hear = () => { A.start().then(() => { face('talk'); A.speak(plain(run ? run.said : ''), true, () => face('idle')); }); }; $('#hear').onclick = hear; $('#cooSay').onclick = hear;
    addEventListener('keydown', e => { if (!$('#card').hidden || !$('#sheet').hidden || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (ctx && ctx.game && ctx.game.key && !ctx.over && !ctx.busy) ctx.game.key(e); });
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { hand(null); if (ctx && ctx.game && ctx.game.resize) ctx.game.resize(); guide(); }, 120); });
    cover();
    const h = location.hash.match(/^#m(\d)(?:\/(\d))?(?:\/(\d+))?$/); if (h && M(+h[1])) mission(+h[1], { at: +(h[2] || 1) - 1, set: +(h[3] || 0) || undefined }); else if (location.hash === '#map') map(); else if (location.hash === '#make') make(); else if (location.hash === '#jam') jam(map);
    K.ui = { get S() { return S; }, get ctx() { return ctx; }, get run() { return run; }, app, mission, map, make, jam, next, hint, rule, comic, pickStart, cover, finish, sheet, focusMode, closeCard };
  };
})(window);
