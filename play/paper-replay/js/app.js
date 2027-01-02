/* Paper Replay: screens and navigation */
(() => {
'use strict';
const { $, $$, esc, T, say, hush, au, burst, nib, CH, log, save, shuffle, clamp } = C, S = () => C.S;
const app = $('#app'), L4 = ['a', 'b', 'c', 'd'];
const SEC = [['A', 'One mark', 'All 20 are compulsory. Write the letter and the answer.', 1], ['B', 'Two marks', 'Answer any 7. Question 30 is compulsory.', 2], ['C', 'Three marks', 'Answer any 7. Question 40 is compulsory.', 3], ['D', 'Five marks', 'Answer 41 to 47. Choose (a) or (b) in each.', 5]];
const byId = id => QS.find(q => q.id === id), name = q => 'Q' + q.id.replace(/([ab])$/, ' ($1)');
let cur = null, scene = null, solved = {}, run = 0, t0 = 0, popped = false;

const ask = (box, [q, opts, hint], id, done, o = {}) => {
  const list = shuffle(opts.map((t, i) => ({ t, ok: i === 0 }))); let miss = 0;
  box.innerHTML = `<p class="askq">${T(q)}</p><div class="opts${opts.some(t => !/bmatrix/.test(t) && t.replace(/\\[a-z]+|[${}]/g, '').length > 20) ? ' long' : opts.length === 3 ? ' three' : ''}">${list.map(x => `<button class="opt">${T(x.t, { big: 1 })}</button>`).join('')}</div><p class="fb" role="status"></p>`;
  $$('.opt', box).forEach((b, i) => b.onclick = e => {
    if (b.disabled) return; const ok = list[i].ok; if (!miss || ok) log({ id, k: o.k || 'step', ok: ok && !miss, a: list[i].t, c: opts[0], miss });
    if (ok) { b.classList.add('ok'); $$('.opt', box).forEach(x => { x.disabled = true; }); au.right(run++); if (!miss && run % 5 === 0) burst(run + ' IN A ROW!', e.clientX, e.clientY); $('.fb', box).innerHTML = o.silent ? '' : 'Yes.'; done(miss); }
    else { miss++; run = 0; b.disabled = true; b.classList.add('no'); au.wrong(); $('.fb', box).innerHTML = T(hint); }
  });
};
const shrink = () => $$('.eq,.qtext,.opt,.sheet li>span,.fcard>div').forEach(e => { e.style.fontSize = ''; for (let i = 0; i < 8; i++) { const a = e.clientWidth, b = e.scrollWidth; if (b <= a + 1) break; e.style.fontSize = Math.max(0.45, a / b * 0.97) * parseFloat(getComputedStyle(e).fontSize) + 'px'; } });
const tight = () => { const s = $('.q:not(.two):not(.one) .scroll'); if (!s) return; s.classList.remove('tight'); if (s.scrollHeight > s.clientHeight + 4) s.classList.add('tight'); s.onscroll = () => s.classList.toggle('more', s.scrollHeight - s.clientHeight - s.scrollTop > 12); s.onscroll(); };
/* maths fonts arrive late the first time, so measure again */
if (document.fonts) document.fonts.addEventListener('loadingdone', () => requestAnimationFrame(() => { tight(); shrink(); }));
window.APPFIT = () => {
  const w = $('.stagewrap'); if (!w) return; const s = $('.stage', w), c = $('.ctl', w), cs = getComputedStyle(w), W = w.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), wide = innerWidth > innerHeight || innerWidth >= 900;
  const H = wide ? w.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (c.childElementCount ? c.offsetHeight + 10 : 0) : innerHeight * 0.42, x = Math.floor(Math.min(W - 6, (H - 6) * 4 / 3)); s.style.width = x + 'px'; s.style.height = x * 0.75 + 'px';
};
addEventListener('resize', () => { APPFIT(); shrink(); });

/* ---------- home: the paper is the map ---------- */
const state = q => { const a = S().tw[q.id] || []; return a[0] && a[1] ? 2 : S().seen[q.id] ? 1 : 0; };
const tile = q => `<a class="tile s${state(q)}${q.first && S().mine ? ' flag' : ''}" href="#/q/${q.id}"><b>${q.id.replace(/([ab])$/, '$1')}</b><span>${esc(q.t)}</span><i>${['', 'watched', 'solved'][state(q)]}</i></a>`;
function home() {
  const s = S(), n = QS.filter(q => state(q) === 2).length, seen = QS.filter(q => state(q)).length, at = byId(s.at), next = at && state(at) < 2 ? at : (s.mine && QS.find(q => q.first && !state(q))) || QS.find(q => !state(q)) || QS[0];
  const body = s.view === 'sec' ? SEC.map(([k, t, d, m]) => `<section class="sec"><header><h2>Section ${k}</h2><p><b>${t} each.</b> ${d}</p></header><div class="tiles">${QS.filter(q => q.m === m).map(tile).join('')}</div></section>`).join('')
    : Object.entries(CH).map(([c, t]) => { const l = QS.filter(q => q.ch === +c); return l.length ? `<section class="sec"><header><h2>${esc(t)}</h2><p>${l.length} questions, ${l.reduce((a, q) => a + q.m, 0)} marks printed in this paper.</p></header><div class="tiles">${l.map(tile).join('')}</div></section>` : ''; }).join('');
  app.className = 'home'; app.innerHTML = `<div class="hero"><div class="hl"><p class="kick">${s.mine ? 'Class 12 Maths, Full Test 1, 30 December 2026' : 'Tamil Nadu State Board, Class 12 Maths, full test, 90 marks'}</p><h1>${s.mine ? 'Your' : 'A full'} paper, played back step by step</h1><p class="lead">All 47 questions, with both choices in Section D. Watch each line happen, see what to write for full marks, then solve a similar one yourself.</p><div class="row"><a class="btn go" href="#/q/${next.id}">${seen ? 'Continue with' : 'Start with'} ${name(next)}</a><a class="btn" href="#/mix">Mixed practice</a><a class="btn" href="#/formulas">All formulas</a></div><div class="meter" role="img" aria-label="${n} of ${QS.length} questions solved"><i style="width:${seen / QS.length * 100}%"></i><b style="width:${n / QS.length * 100}%"></b></div><p class="mt"><b>${n}</b> of ${QS.length} solved by you, <b>${seen}</b> watched</p></div>
  <div class="hr"><div class="say"><p>${T(s.mine ? 'From the ticks on your paper: **18 of the 20** one-mark answers are right. Question 16 has the wrong tick, and I see no tick on question 6. Start with those two.' : 'Try each question first. Then I play the answer line by line and show you **what to write in the exam**.')}</p></div>${nib('happy')}</div></div>
  <div class="seg" role="group" aria-label="Arrange questions"><button data-v="sec" aria-pressed="${s.view === 'sec'}">As in the paper</button><button data-v="ch" aria-pressed="${s.view === 'ch'}">By chapter</button></div>${body}`;
  $$('.seg button').forEach(b => b.onclick = () => { s.view = b.dataset.v; save(); au.tap(); const y = scrollY; home(); scrollTo(0, y); });
  $('#info').hidden = false;
}

/* ---------- one question ---------- */
const parts = q => ['look', ...q.steps, 'sheet', 'rem', 'twin'];
function open(q, i = 0) { cur = { q, i }; solved = {}; scene = null; t0 = Date.now(); S().at = q.id; save(); draw(); }
function bar() {
  const { q, i } = cur, p = parts(q); $('#where').innerHTML = `<b>${name(q)}</b><div class="dots" role="group" aria-label="Parts of this question">${p.map((x, j) => `<button data-j="${j}" class="${j < i ? 'past' : j === i ? 'now' : ''}" aria-label="${x === 'look' ? 'Question' : x === 'sheet' ? 'Exam answer' : x === 'rem' ? 'Remember' : x === 'twin' ? 'Your turn' : 'Step ' + j}"${j === i ? ' aria-current="step"' : ''}></button>`).join('')}</div>`;
  $$('#where button').forEach(b => b.onclick = () => go(+b.dataset.j));
}
const go = i => { const n = parts(cur.q).length; if (i < 0) { location.hash = '#/'; return; } if (i >= n) { nextQ(); return; } cur.i = i; au.step(i); draw(); };
const nextQ = () => { const j = QS.indexOf(cur.q); location.hash = QS[j + 1] ? '#/q/' + QS[j + 1].id : '#/'; };
const nav = (label = 'Next', off = false) => `<div class="nav"><button class="btn back">Back</button><button class="btn go next"${off ? ' disabled' : ''}>${label}</button></div>`;
const wire = () => { $('.back', app).onclick = () => go(cur.i - 1); $('.next', app).onclick = () => go(cur.i + 1); };
const marks = m => m === 1 ? '1 mark' : m + ' marks';
function draw() {
  hush(); const { q, i } = cur, p = parts(q)[i]; bar(); $('#info').hidden = true; if (typeof p === 'string' && scene) { scene.kill(); scene = null; }
  ({ look, sheet, rem, twin }[p] || step)(q, p, i); shrink(); requestAnimationFrame(shrink); scrollTo(0, 0); if (S().set.voice) say(voiceText());
}
const voiceText = () => { const { q, i } = cur, p = parts(q)[i]; return p === 'look' ? q.q : p === 'sheet' ? 'This is what to write in the exam.' : p === 'rem' ? 'Remember. ' + q.see + ' ' + q.trap : p === 'twin' ? q.tw[0].q : solved[i] || !p.a ? p.h + '. ' + p.s : p.h + '. ' + p.a[0]; };
function look(q) {
  app.className = 'q two lk';
  app.innerHTML = `<section class="paper"><p class="tag">${marks(q.m)}<span>${esc(CH[q.ch])}</span></p><div class="qn">${q.id}</div><div class="qtext${q.q.length < 130 ? ' short' : ''}">${T(q.q.replace(/[$][.]$/, () => '$'), { big: 1 })}</div></section><section class="panel"><div class="scroll">${nib('think')}<div class="askbox"></div><div class="after" hidden></div></div>${nav('Play the steps')}</section>`;
  const box = $('.askbox'), af = $('.after');
  if (q.o) {
    box.innerHTML = `<p class="askq">Try it once more before the replay.</p><div class="opts">${q.o.map((t, j) => `<button class="opt"><em>(${L4[j]})</em>${T(t, { big: 1 })}</button>`).join('')}</div>`;
    const b = $$('.opt', box); b.forEach((e, j) => e.onclick = ev => {
      b.forEach(x => { x.disabled = true; }); const ok = j === q.a; log({ id: q.id, k: 'look', ok, a: `(${L4[j]}) ${q.o[j]}`, c: `(${L4[q.a]}) ${q.o[q.a]}` }); e.classList.add(ok ? 'ok' : 'no'); S().pick[q.id] = j; save();
      if (ok) { au.right(run++); burst('YES!', ev.clientX, ev.clientY); } else { run = 0; au.wrong(); }
      af.hidden = false; af.innerHTML = `<p>${ok ? 'Right. Now see **why**, and learn a fast way to do it.' : 'Not this one. Play the steps and find where it turns.'}</p>`.replace(/\*\*(.+?)\*\*/, '<b>$1</b>') + (!S().mine ? '' : `<p class="tick">${q.tick === null ? 'I see no tick for this one on your paper.' : q.tick === q.a ? `Your paper has (${L4[q.tick]}) ticked.` + (ok ? ' That is correct.' : ' Look at it again after the replay.') : `Your paper has (${L4[q.tick]}) ticked. That is not the answer.`}</p>`); $('.nib', app).outerHTML = nib(ok ? 'cheer' : 'oops');
    });
  } else ask(box, q.f, q.id, m => { af.hidden = false; af.innerHTML = `<p>${T(q.f[2 + 1] || q.see)}</p>`; $('.nib', app).outerHTML = nib(m ? 'happy' : 'cheer'); }, { k: 'look' });
  wire();
}
function step(q, p, i) {
  const fns = q.steps.map(s => s.p), need = p.a && !solved[i];
  if (!scene || !$('.stagewrap')) { app.className = 'q'; app.innerHTML = `<section class="stagewrap"><div class="stage"></div><div class="ctl"></div></section><section class="panel"></section>`; APPFIT(); scene = Scene($('.stage'), $('.ctl')); }
  const pn = $('.panel');
  const show = () => {
    solved[i] = 1; const w = [].concat(p.w || []);
    $('.body', pn).innerHTML = `${p.s ? `<p class="why">${T(p.s, { big: 1 })}</p>` : ''}${p.m ? [].concat(p.m).map(m => `<div class="eq">${C.tex(m, 1)}</div>`).join('') : ''}${w.length ? `<div class="strip"><small>${q.o ? 'Rough work' : 'Write this'}${p.k ? `<b>${p.k === 1 ? '+1 mark' : '+' + p.k + ' marks'}</b>` : ''}</small>${w.map(x => `<p>${T(x)}</p>`).join('')}</div>` : ''}`;
    scene.go(fns, i - 1); $('.next', pn).disabled = false; if (!q.o && w.length) au.pen(); shrink(); requestAnimationFrame(() => { tight(); shrink(); APPFIT(); });
  };
  pn.innerHTML = `<div class="scroll"><h2><em>${i}</em>${T(p.h)}</h2><div class="askbox"></div><div class="body"></div></div><div class="tools"><button class="mini rep">Play again</button>${need ? '<button class="mini tell">Show me</button>' : ''}</div>${nav(i === q.steps.length ? 'See the exam answer' : 'Next', need)}`;
  wire(); $('.rep').onclick = () => { if (scene.shown >= 0) { scene.replay(fns); au.tap(); } };
  if (need) {
    if (scene.shown !== i - 2 && i > 1) scene.go(fns, i - 2);
    const fold = () => { const x = $('.askbox', pn); x.className = 'askbox done'; x.innerHTML = `<p class="askq">${T(p.a[0])}</p><p class="ans">${T(p.a[1][0])}</p>`; };
    ask($('.askbox', pn), p.a, q.id, () => { const t = $('.tell'); if (t) t.remove(); fold(); show(); if (S().set.voice) say(p.s || p.h); });
    $('.tell').onclick = e => { e.currentTarget.remove(); log({ id: q.id, k: 'hint', ok: false, a: 'asked to see it', c: p.a[1][0] }); fold(); show(); };
  } else show();
}
const lines = q => q.ans ? q.ans.map(a => ({ x: a[0], k: a[1] })) : q.steps.flatMap(s => { const w = [].concat(s.w || []); return w.map((x, j) => ({ x, k: j === w.length - 1 ? s.k || 0 : 0 })); });
const sheetHtml = q => `<div class="sheet${q.o ? ' rough' : ''}"><p class="sno">${q.id.replace(/([ab])$/, ' ($1)')}</p>${q.o ? '<p class="rl">Rough work</p>' : ''}<ol>${lines(q).map(l => `<li><span>${T(l.x, { big: 1 })}</span>${l.k && !q.o ? `<b>${l.k}</b>` : ''}</li>`).join('')}</ol>${q.o ? `<p class="final">Answer: (${L4[q.a]}) ${T(q.o[q.a], { big: 1 })}</p>` : ''}</div>`;
function sheet(q) {
  app.className = 'q two wideleft'; let hid = false;
  app.innerHTML = `<section class="desk">${sheetHtml(q)}</section><section class="panel"><div class="scroll"><h2>${q.o ? 'In the exam, write only the last line' : 'What to write in the exam'}</h2><p class="why">${q.o ? 'Write the letter and the answer together. Do the working quickly on the last page.' : `The red numbers show where the ${q.m} marks can come from. They are our suggestion, not the official key.`}</p>${q.tip ? `<div class="note"><b>For full marks</b><p>${T(q.tip)}</p></div>` : ''}<button class="btn test">Test me: hide the lines</button><p class="why small testp" hidden>Write the next line on paper. Then tap the hidden line to check it.</p></div>${nav('What to remember')}</section>`;
  wire(); const li = $$('.sheet li'); gsap.from(li, { opacity: 0, x: -14, duration: 0.35, stagger: C.calm.matches ? 0 : 0.16, onStart: () => au.pen() });
  $('.test').onclick = e => { hid = !hid; gsap.killTweensOf(li); gsap.set(li, { opacity: 1, x: 0 }); li.forEach((l, j) => { l.classList.toggle('hid', hid); l.tabIndex = hid ? 0 : -1; l.onclick = hid ? () => { if (l.classList.contains('hid')) { l.classList.remove('hid'); au.step(j); } } : null; l.onkeydown = hid ? ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); l.click(); } } : null; }); e.currentTarget.textContent = hid ? 'Show all lines' : 'Test me: hide the lines'; $('.testp').hidden = !hid; };
}
function rem(q) {
  app.className = 'q two wideleft';
  app.innerHTML = `<section class="desk cards">${q.rem.map(([n, f]) => `<div class="fcard"><h3>${T(n)}</h3><div>${C.tex(f, 1)}</div></div>`).join('')}</section><section class="panel"><div class="scroll"><h2>Remember</h2><div class="note see"><b>When you see this, think</b><p>${T(q.see)}</p></div><div class="note trap"><b>Where marks are lost</b><p>${T(q.trap)}</p></div></div>${nav('Your turn')}</section>`;
  wire(); gsap.from('.fcard', { y: 30, opacity: 0, rotate: 2, duration: 0.4, stagger: 0.12, ease: 'back.out(1.6)' });
}
const num = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, ''); const m = s.match(/^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/); return m ? +m[1] / (m[2] === undefined ? 1 : +m[2]) : NaN; };
/* one practice question inside a box. done(right first time) */
function practice(box, x, id, j, done) {
  const sol = ok => `<div class="sol"><b>${ok ? 'Correct.' : 'Worked answer'}</b><p>${T(x.s, { big: 1 })}</p></div>`;
  box.innerHTML = `<p class="ptext">${T(x.q, { big: 1 })}</p><div class="in"></div><div class="out" role="status"></div>`; const inn = $('.in', box), out = $('.out', box); let miss = 0;
  const win = (e, ok) => { out.innerHTML = sol(true); const a = S().tw[id] = S().tw[id] || [0, 0]; if (j !== null) { a[j] = ok ? 2 : Math.max(a[j], 1); } save(); if (ok) burst('SOLVED!', e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); shrink(); done(ok); };
  if (x.o) { ask(inn, [' ', x.o, 'Not that one. Use the same steps as in the replay.'], id, m => win({}, !m), { k: 'twin', silent: 1 }); $('.askq', inn).remove(); return; }
  inn.innerHTML = `<form class="type"><input inputmode="text" autocomplete="off" aria-label="Your answer" placeholder="Answer, like 5 or 3/4"><button class="btn go">Check</button></form><button class="mini give" type="button">Show the working</button>`;
  $('form', inn).onsubmit = e => { e.preventDefault(); const r = $('input', inn), v = num(r.value); if (Number.isNaN(v)) { out.innerHTML = '<p class="fb">Type a number, a decimal, or a fraction like 3/4.</p>'; return; } const ok = Math.abs(v - num(x.a)) < 0.006 * Math.max(1, Math.abs(num(x.a)) * 0.2); log({ id, k: 'twin', ok: ok && !miss, a: r.value, c: String(x.a), miss }); if (ok) { r.disabled = true; $('button', inn).disabled = true; $('.give', inn).remove(); au.right(run++); win($('button', inn).getBoundingClientRect().x ? { clientX: $('button', inn).getBoundingClientRect().x, clientY: $('button', inn).getBoundingClientRect().y } : {}, !miss); } else { miss++; run = 0; au.wrong(); out.innerHTML = `<p class="fb">${miss > 1 ? 'Still not it. You can open the working and compare line by line.' : 'Not yet. Check the signs, then try again.'}</p>`; } };
  $('.give', inn).onclick = () => { log({ id, k: 'hint', ok: false, a: 'opened the working', c: String(x.a) }); out.innerHTML = sol(false); inn.innerHTML = ''; shrink(); const a = S().tw[id] = S().tw[id] || [0, 0]; if (j !== null) a[j] = Math.max(a[j], 0); save(); done(false); };
}
function twin(q) {
  app.className = 'q one'; S().seen[q.id] = 1; log({ id: q.id, k: 'time', s: Math.min(3600, Math.round((Date.now() - t0) / 1000)) }); t0 = Date.now(); let n = 0; const last = QS.indexOf(q) === QS.length - 1;
  app.innerHTML = `<section class="panel wide"><div class="scroll"><h2>Your turn</h2><div class="twins"><div class="tw"><h3>Same kind</h3><div></div></div><div class="tw"><h3>A little harder</h3><div></div></div></div></div>${nav(last ? 'Back to the paper' : 'Next question: ' + name(QS[QS.indexOf(q) + 1]))}</section>`; wire();
  $$('.tw>div').forEach((b, j) => practice(b, q.tw[j], q.id, j, () => { if (++n === 2) { au.cheer(); } }));
}

/* ---------- mixed practice: what was missed comes first ---------- */
function mix() {
  const pool = shuffle(QS.flatMap(q => q.tw.map((x, j) => ({ q, x, j, w: (S().tw[q.id] || [])[j] === 2 ? 2 : S().seen[q.id] ? 0 : 1 })))).sort((a, b) => a.w - b.w).slice(0, 10); let i = 0, ok = 0;
  const one = () => {
    $('#where').innerHTML = `<b>Mix ${Math.min(i + 1, 10)} of 10</b>`; app.className = 'q one'; $('#info').hidden = true;
    if (i >= pool.length) { app.innerHTML = `<section class="panel wide end">${nib('cheer')}<h2>${ok} of 10 right first time</h2><p class="why">${ok > 7 ? 'You can do these without help now.' : 'Questions you missed will come back in the next round.'}</p><div class="nav"><a class="btn" href="#/">Back to the paper</a><button class="btn go again">Ten more</button></div></section>`; $('.again').onclick = mix; au.cheer(); return; }
    const p = pool[i]; app.innerHTML = `<section class="panel wide"><div class="scroll"><h2>${esc(p.q.t)}</h2><div class="tw solo"><div></div></div></div><div class="nav"><a class="btn" href="#/q/${p.q.id}">Replay ${name(p.q)}</a><button class="btn go next" disabled>Next</button></div></section>`;
    practice($('.solo>div'), p.x, p.q.id, p.j, r => { ok += r; $('.next').disabled = false; }); $('.next').onclick = () => { i++; au.step(i); one(); }; shrink();
  }; one();
}

/* ---------- formulas, answers, teacher ---------- */
function formulas() {
  app.className = 'page'; app.innerHTML = `<h1>Formulas this paper used</h1><button class="btn prt">Print</button>` + Object.entries(CH).map(([c, t]) => { const m = new Map(); QS.filter(q => q.ch === +c).forEach(q => q.rem.forEach(([n, f]) => { if (!m.has(f)) m.set(f, [n, q]); })); return m.size ? `<section><h2>${esc(t)}</h2><div class="cards">${[...m].map(([f, [n, q]]) => `<div class="fcard"><h3>${T(n)}</h3><div>${C.tex(f, 1)}</div><a href="#/q/${q.id}">${name(q)}</a></div>`).join('')}</div></section>` : ''; }).join(''); $('.prt').onclick = () => print();
}
function answers() {
  app.className = 'page'; app.innerHTML = `<h1>All exam answers</h1><button class="btn prt">Print</button>` + SEC.map(([k, t, , m]) => `<section><h2>Section ${k}: ${t.toLowerCase()}</h2>${QS.filter(q => q.m === m).map(q => `<article class="key"><div class="kq">${T(q.q, { big: 1 })}</div>${sheetHtml(q)}<details><summary>Practice questions and answers</summary>${q.tw.map(x => `<p>${T(x.q)}</p><p class="ka">${T(x.s)}</p>`).join('')}</details></article>`).join('')}</section>`).join(''); $('.prt').onclick = () => { $$('details').forEach(d => { d.open = true; }); print(); };
}
function teacher() {
  const g = S().log, st = id => { const l = g.filter(e => e.id === id), a = l.filter(e => ['step', 'twin', 'look'].includes(e.k)); return { n: a.length, ok: a.filter(e => e.ok).length, h: l.filter(e => e.k === 'hint').length, t: l.filter(e => e.k === 'time').reduce((x, e) => x + e.s, 0), w: a.filter(e => !e.ok).slice(-2) }; };
  const all = QS.map(q => [q, st(q.id)]), used = all.filter(([q, s]) => s.n || S().seen[q.id]), ch = Object.entries(CH).map(([c, t]) => { const l = all.filter(([q]) => q.ch === +c), n = l.reduce((a, x) => a + x[1].n, 0), ok = l.reduce((a, x) => a + x[1].ok, 0); return [t, n, ok, l.filter(([q]) => state(q) === 2).length, l.length]; });
  app.className = 'page'; app.innerHTML = `<h1>Teacher page</h1><div class="row"><a class="btn" href="#/answers">All exam answers</a><a class="btn" href="#/formulas">All formulas</a><button class="btn wipe">Clear progress</button></div>
  <section><h2>By chapter</h2><div class="tb"><table><tr><th>Chapter</th><th>Answers tried</th><th>Right first time</th><th>Questions solved</th><th>Next</th></tr>${ch.map(([t, n, ok, d, l]) => `<tr><td>${t}</td><td>${n}</td><td>${n ? Math.round(ok / n * 100) + '%' : 'none yet'}</td><td>${d} of ${l}</td><td>${d === l ? 'Strong' : n && ok / n < 0.6 ? 'Revise together' : n ? 'Keep practising' : 'Not started'}</td></tr>`).join('')}</table></div></section>
  <section><h2>By question</h2>${used.length ? `<div class="tb"><table><tr><th>Question</th><th>Topic</th><th>Tried</th><th>Right first time</th><th>Help used</th><th>Minutes</th><th>Latest mistakes</th></tr>${used.map(([q, s]) => `<tr><td><a href="#/q/${q.id}">${name(q)}</a></td><td>${esc(q.t)}</td><td>${s.n}</td><td>${s.ok}</td><td>${s.h}</td><td>${Math.round(s.t / 6) / 10}</td><td>${s.w.map(e => `${T(e.a)}, correct: ${T(e.c)}`).join('<br>') || 'none'}</td></tr>`).join('')}</table></div>` : '<p>Nothing tried yet on this device.</p>'}</section>
  <section><h2>How to use this in class</h2><ol class="how"><li>Ask for the first move before you open the steps.</li><li>Play the steps together. Stop at each choice and ask why.</li><li>On the exam answer screen, press "Test me" and let the student write on paper.</li><li>Finish with the two "Your turn" questions. Mixed practice brings back what was missed.</li></ol><p>Progress is saved only in this browser. The step marks are a suggestion, not the official key. The ticks for Section A were read from the photo of the paper.</p></section>`;
  $('.wipe').onclick = () => { if (confirm('Clear all progress on this device?')) { C.reset(); teacher(); } };
}
function contact() { app.className = 'page'; app.innerHTML = `<h1>Contact LearnFun</h1><section><p>Live maths and programming classes for school students.</p><div class="row"><a class="btn go" href="https://wa.me/918002416363?text=I%20would%20like%20to%20book%20a%20demo%20class" target="_blank" rel="noopener">WhatsApp: +91 80024 16363</a><a class="btn" href="tel:+918839694312">Phone: +91 88396 94312</a><a class="btn" href="https://learnfun.in" target="_blank" rel="noopener">learnfun.in</a></div></section>`; }

/* ---------- routes ---------- */
function route() {
  hush(); if (scene) { scene.kill(); scene = null; } const [, a, b] = location.hash.split('/'), q = a === 'q' && byId(b); document.body.dataset.r = a || 'home'; $('#panel').hidden = true; $('#snd').setAttribute('aria-expanded', false); $('#where').innerHTML = ''; $('#info').hidden = true; cur = null;
  if (q) { open(q); document.title = name(q) + ': ' + q.t + ' | Paper Replay'; } else { ({ mix, formulas, answers, teacher, contact }[a] || home)(); document.title = 'Class 12 Maths Full Test Solutions, Step by Step | Paper Replay by LearnFun'; shrink(); } scrollTo(0, 0);
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (!cur || e.target.closest('input,button,a,li')) return; if (e.key === 'ArrowRight' || e.key === 'Enter') { const n = $('.next', app); if (n && !n.disabled) n.click(); } if (e.key === 'ArrowLeft') go(cur.i - 1); });
/* sound panel and focus mode */
const set = () => { const s = S().set; $('#mus').checked = s.music; $('#sfx').checked = s.sfx; $('#voi').checked = s.voice; $('#vol').value = s.vol; $('#snd').classList.toggle('off', !s.music && !s.sfx); $('#snd').textContent = !s.music && !s.sfx ? 'Sound off' : 'Sound on'; };
['mus', 'sfx', 'voi', 'vol'].forEach(i => { $('#' + i).oninput = e => { const s = S().set; if (i === 'vol') s.vol = +e.target.value; else s[{ mus: 'music', sfx: 'sfx', voi: 'voice' }[i]] = e.target.checked; save(); au.apply(); set(); if (i === 'voi') s.voice && cur ? say(voiceText()) : hush(); }; });
$('#snd').onclick = e => { const p = $('#panel'); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); };
$('#mute').onclick = () => { const s = S().set, on = s.music || s.sfx; s.music = s.sfx = !on; save(); au.apply(); set(); };
document.addEventListener('pointerdown', e => { if (!e.target.closest('#panel,#snd')) { $('#panel').hidden = true; $('#snd').setAttribute('aria-expanded', false); } });
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('#panel').hidden) { $('#panel').hidden = true; $('#snd').setAttribute('aria-expanded', false); } else if (document.body.classList.contains('focus')) $('#foc').click(); });
$('#rd').onclick = () => { if (cur) say(voiceText()); else say('Choose a question from the paper.'); };
$('#foc').onclick = e => { const f = document.body.classList.toggle('focus'); e.currentTarget.setAttribute('aria-pressed', f); e.currentTarget.textContent = f ? 'Leave focus' : 'Focus'; APPFIT(); shrink(); };
set(); document.fonts.ready.then(() => { shrink(); APPFIT(); }); route(); window.APP = { go, get cur() { return cur; }, get scene() { return scene; } };
})();
