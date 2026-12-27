/* Centum: past questions by chapter. Which topics come again, how often, for how many marks */
(() => {
'use strict';
const { $, $$, esc, T, au, burst, meter, log, grade, addMarks, CHAPTERS, YEARS, paperName } = C, V = window.VIEWS, NY = YEARS.length, CHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const Q = id => BANK.MQ[id] || BANK.PB[id], isP = q => !!q.s;
/* marks printed for one question in one year: { 2024: 5, … } */
const hits = q => { const o = {}; (q.y || []).forEach(t => { const y = +String(t).slice(0, 4); if (!isP(q)) { o[y] = 1; return; } const v = (q.v || []).find(v => v.y.includes(t)); o[y] = Math.max(o[y] || 0, v ? v.m : q.m); }); return o; };
const add = L => { const o = {}; L.forEach(q => { const h = hits(q); for (const y in h) o[y] = (o[y] || 0) + h[y]; }); return o; };
const topic = id => { const L = TOPICS[id].map(Q), y = add(L), st = RIDEKIT.find(id); return { id, ch: +id.split('-')[0], t: TOPICNAMES[id], idea: st ? st.t : '', L, y, n: Object.keys(y).length, sum: Object.values(y).reduce((a, b) => a + b, 0) }; };
let TP; const all = () => TP = TP || Object.keys(TOPICS).filter(k => TOPICS[k].length).map(topic);
const byCh = ch => all().filter(t => t.ch === ch).sort((a, b) => b.n - a.n || b.sum - a.sum);
/* a written question counts as solved when its last line was reached */
const finished = l => l.k === 'write' || l.k === 'order' || l.k === 'step' && BANK.PB[l.id] && l.i === BANK.PB[l.id].s.length - 1;
const solved = q => isP(q) ? C.S.log.some(l => l.id === q.id && finished(l)) : C.S.log.some(l => l.k === 'mcq' && l.id === q.id);
const often = n => n >= 5 ? 'hot' : n >= 3 ? 'warm' : n ? 'some' : 'none';
const strip = t => `<span class="ys" role="img" aria-label="${t.n ? 'Asked in ' + Object.keys(t.y).map(paperName).join(', ') : 'Not asked in these papers'}">${YEARS.map(y => `<i class="${t.y[y] ? 'on' : ''}"><b>${t.y[y] || ''}</b><small>${String(y).slice(2)}</small></i>`).join('')}</span>`;
const says = n => n === NY ? `in all ${NY} papers` : n ? `in ${n} of ${NY} papers` : 'not yet asked';
const nav = ch => `<nav class="picks" aria-label="Chapters"><a class="btn small" href="#/past">All</a>${CHS.map(c => `<a class="pk ${c === ch ? 'on' : ''}" href="#/past/${c}" ${c === ch ? 'aria-current="page"' : ''} aria-label="Chapter ${c}: ${esc(CHAPTERS[c][0])}">${c}</a>`).join('')}</nav>`;
const row = (t, tag) => { const d = t.L.filter(solved).length; return `<li class="tp ${often(t.n)}"><a class="go1" href="#/past/${t.ch}/${t.id}"><h3>${tag === true ? `<em>Ch ${t.ch}</em> ` : ''}${esc(t.t)}</h3><p>${says(t.n)}. ${t.L.length} ${t.L.length === 1 ? 'question' : 'questions'}${d ? `, ${d} solved` : ''}</p></a>${strip(t)}<span class="two"><a class="btn go" href="#/past/${t.ch}/${t.id}">Solve</a><a class="btn" href="#/ride/${t.id}">See the idea</a></span></li>`; };

const wall = el => {
  const top = all().filter(t => t.n >= 5).sort((a, b) => b.n - a.n || b.sum - a.sum), M = CHS.map(c => ({ c, y: add(byCh(c).flatMap(t => t.L)) })), max = Math.max(...M.flatMap(m => Object.values(m.y)));
  el.innerHTML = `<section class="page past"><h1 class="pow">Past questions by chapter</h1><p class="lead">We sorted ${NY} public exam papers by topic, from ${paperName(YEARS[0])} to ${paperName(YEARS[NY - 1])}. The numbers in the boxes are marks. The same topics come again and again, so start with those.</p><h2>These topics come almost every year</h2><ol class="tps">${top.map(t => row(t, true)).join('')}</ol><h2>Marks from each chapter</h2><p>Tap a chapter to see its topics. Every paper prints 140 marks, and you answer 90 of them.</p><div class="tablewrap"><table class="heat"><thead><tr><th scope="col">Chapter</th>${YEARS.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${M.map(m => `<tr><th scope="row"><a href="#/past/${m.c}"><b>${m.c}</b> ${esc(CHAPTERS[m.c][0])}</a></th>${YEARS.map(y => `<td style="--h:${Math.round((m.y[y] || 0) / max * 100)}%"><span>${m.y[y] || 0}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">The questions use the textbook’s words where they come from the textbook. A few are our own questions of the same type, and they are labelled. A pattern is a good guide, not a promise, so do not leave out a chapter.</p></section>`;
};
const chapter = (el, ch) => {
  const L = byCh(ch), hot = L.filter(t => t.n >= 3), rest = L.filter(t => t.n < 3), i = CHS.indexOf(ch), nx = CHS[i + 1];
  el.innerHTML = `<section class="page past">${nav(ch)}<h1 class="pow">Chapter ${ch}</h1><p class="lead">${esc(CHAPTERS[ch][0])}. Tap a topic and solve all its questions, easy ones first.</p>${hot.length ? `<h2>Comes most often</h2><ol class="tps">${hot.map(t => row(t)).join('')}</ol>` : ''}<h2>${hot.length ? 'Comes sometimes' : 'Topics'}</h2><ol class="tps">${rest.map(t => row(t)).join('')}</ol>${nx ? `<div class="row"><a class="btn go" href="#/past/${nx}">Chapter ${nx} ➜</a></div>` : ''}</section>`;
};
const run = (el, ch, id) => {
  const t = all().find(x => x.id === id), L = t.L.slice().sort((a, b) => (a.m || 1) - (b.m || 1) || Object.keys(hits(b)).length - Object.keys(hits(a)).length), T0 = byCh(ch), nt = T0[T0.findIndex(x => x.id === id) + 1], fw = L.find(isP); let stop = () => {}, good = 0;
  let i = L.findIndex(q => !solved(q)); if (i < 0) i = 0;
  el.innerHTML = `<section class="stage study"><nav class="picks" aria-label="Questions of this topic"><a class="btn small" href="#/past/${ch}" aria-label="Back to chapter ${ch}">← Ch ${ch}</a><b class="grp tt">${esc(t.t)}</b>${L.map((q, k) => `<button class="pk" data-q="${k}" aria-label="Question ${k + 1}, ${q.m || 1} ${(q.m || 1) === 1 ? 'mark' : 'marks'}">${k + 1}${q.y && q.y.length ? '<i></i>' : ''}</button>`).join('')}</nav><div id="work"></div></section>`;
  const w = $('#work', el), marks = () => $$('.pk', el).forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('full', solved(L[j])); });
  const go = k => {
    stop(); stop = () => {}; w.onclick = null; w.innerHTML = '';
    if (k >= L.length) { const d = L.filter(solved).length; i = -1; marks(); w.innerHTML = `<div class="win">${meter('cheer', `${d}/${L.length}`)}<h1 class="pow">${esc(t.t)}</h1><p>${d} of ${L.length} questions solved. This topic came ${says(t.n)}.</p>${strip(t)}<div class="row">${nt ? `<a class="btn go" href="#/past/${ch}/${nt.id}">Next: ${esc(nt.t)} ➜</a>` : `<a class="btn go" href="#/past/${ch}">Chapter ${ch} topics</a>`}<a class="btn" href="#/ride/${id}">See the idea again</a></div></div>`; au.cheer(); if (d === L.length) burst('TOPIC DONE!'); return; }
    i = k; marks(); const nv = $('.picks', el), on = $('.pk.on', el); nv.scrollLeft = on.offsetLeft - nv.clientWidth / 2; const q = L[k];
    if (isP(q)) { const l = C.S.log.filter(x => x.id === q.id), m = l.some(x => x.k === 'step' || x.k === 'write') ? 'write' : l.length || q !== fw ? 'choose' : 'watch'; stop = SOLVE(w, q, m, { next: () => go(k + 1), done: marks }); }
    else LEARN.ask1(w, q, { next: () => go(k + 1), first: (ok, j, sec) => { if (ok) { good++; au.right(good); addMarks(1); } else good = 0; (C.S.ones = C.S.ones || {})[q.id] = ok ? 1 : 0; grade(q.id, ok); log({ k: 'mcq', id: q.id, ch: q.ch, ok, sec, pick: j }); marks(); } });
  };
  $('.picks', el).onclick = e => { const b = e.target.closest('button.pk'); if (b) go(+b.dataset.q); }; go(i);
  return { key: e => { if (i >= 0 && !isP(L[i])) LEARN.keyPick(w, e); }, end() { stop(); }, test: { L } };
};
V.past = (el, ch, id) => {
  const c = +ch; if (!c || !CHAPTERS[c]) { wall(el); return; }
  if (id && TOPICS[id] && TOPICS[id].length && +id.split('-')[0] === c) { document.body.classList.add('lesson'); return run(el, c, id); }
  chapter(el, c);
};
window.PASTKIT = { finished, solved, all, byCh, hits, often, strip, says };
})();
