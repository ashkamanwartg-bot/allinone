/* Teacher page: reads the saved progress and rebuilds every question with its worked solution. */
(function () {
  'use strict';
  const SS = window.SS, $ = s => document.querySelector(s), KEY = 'shapeshift-v1', R = SS.range, LET = 'ABCDE', LV = ['Easy', 'Medium', 'Contest'];
  const SKILL = [['One turn', 'Turn a pattern', 'Parts of a full turn'], ['Mirror image', 'Clock in a mirror', 'Two mirror lines'], ['Holes in folded paper', 'Paper snowflakes', 'Flap with windows'], ['Hidden cubes', 'Side views', 'Fill the box'], ['Opposite faces', 'Which net fails', 'Rolling dice'], ['Fill the board', 'Missing board piece', 'Join two shapes'], ['Set the mirrors', 'Follow the beam', 'Gears'], ['Order of sheets', 'In or out of shapes', 'See-through sheet']];
  let S = { lv: {}, log: [], contest: [], secs: 0 }; try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) S = Object.assign(S, o); } catch (e) { /* storage blocked */ }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), pct = (a, b) => b ? Math.round(100 * a / b) : 0, mins = s => s < 90 ? Math.round(s) + ' sec' : Math.round(s / 60) + ' min';
  const link = (m, l, t) => `<a href="index.html#play/${m}/${l}">${t}</a>`;

  /* one question with picture, choices, answer and working */
  function sheet(q, head) {
    const G = SS.game(q.m, q.l), stage = G.place === 'stage', a = stage ? '' : G.fig(q, { still: true }), b = stage ? '' : G.fig(q, { ans: true, still: true });
    const opts = q.opts && !q.opts[0].gate ? `<div class="choices">${q.opts.map((o, i) => `<span class="${i === q.a ? 'yes' : ''}">${LET[i]} ${o.svg || o.html || o.txt}</span>`).join('')}</div>` : '';
    return `<article class="q">${head || ''}<p>${q.html || q.say || G.say}</p>${stage ? '' : `<div class="pics2"><figure>${a}<figcaption>Question</figcaption></figure><figure>${b}<figcaption>Solved</figcaption></figure></div>`}${opts}<p class="answer">Answer: ${G.ans(q)}</p><p>${G.solve(q)}</p></article>`;
  }

  /* ---------- progress ---------- */
  const tries = S.log.filter(e => !e.skip), at = (m, l, list = tries) => list.filter(e => e.m === m && e.l === l);
  function progress() {
    const ok = tries.filter(e => e.ok).length, done = Object.values(S.lv).filter(v => v.stars).length, best = S.contest.length ? Math.max(...S.contest.map(c => c.score)) + ' / 49' : 'Not yet';
    $('#tiles').innerHTML = [[tries.length, 'questions answered'], [tries.length ? pct(ok, tries.length) + '%' : '–', 'right first time'], [done + ' / 24', 'levels finished'], [mins(S.secs), 'spent solving'], [best, 'best contest score']].map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join('');
    const weak = []; for (let m = 1; m < 9; m++) for (let l = 1; l < 4; l++) { const t = at(m, l).slice(-10); if (t.length >= 3 && pct(t.filter(e => e.ok).length, t.length) < 65) weak.push([m, l, pct(t.filter(e => e.ok).length, t.length)]); } weak.sort((a, b) => a[2] - b[2]);
    $('#next').innerHTML = !tries.length ? '<h3>Nothing here yet</h3><p>Play one round in the app, then come back.</p>' : weak.length ? `<h3>Practise next</h3><ul>${weak.slice(0, 3).map(([m, l, p]) => `<li>${link(m, l, SKILL[m - 1][l - 1])}: ${p}% right first time lately. ${SS.missions[m - 1].rule}</li>`).join('')}</ul>` : '<h3>Going well</h3><p>No weak spots so far. Try a <a href="index.html#contest">contest round</a>.</p>';
    $('#table').innerHTML = `<caption class="skip">Results for every level</caption><thead><tr><th>Mission</th><th>Skill</th><th>Right first time</th><th>Answered</th><th>Time each</th><th>Hints</th><th>Status</th></tr></thead><tbody>${SS.missions.map((M, k) => R(3).map(j => { const t = at(k + 1, j + 1), n = t.length, good = t.filter(e => e.ok).length, st = S.lv[(k + 1) + '.' + (j + 1)], p = pct(good, n); return `<tr>${j ? '' : `<th rowspan="3">${M.name}</th>`}<td>${link(k + 1, j + 1, SKILL[k][j])} <em>${LV[j]}</em></td><td>${n ? `<span class="bar2"><i style="width:${p}%"></i></span>${p}%` : '–'}</td><td>${n || '–'}</td><td>${n ? mins(t.reduce((a, e) => a + e.ms, 0) / n / 1000) : '–'}</td><td>${n ? t.reduce((a, e) => a + e.h, 0) : '–'}</td><td>${!n && !st ? 'Not started' : n >= 5 && p >= 80 ? 'Mastered' : n >= 3 && p < 65 ? 'Needs practice' : 'Learning'}</td></tr>`; }).join('')).join('')}</tbody>`;
  }

  /* ---------- answers ---------- */
  let shown = 15;
  const make = e => SS.make(e.m, e.l, e.set, e.i, e.n || undefined), did = e => e.skip ? 'Skipped' : e.shown ? 'Watched the solution' + (e.miss.length ? '. Tried: ' + e.miss.filter(Boolean).join(', ') : '') : e.ok ? 'Right first time' : e.miss.filter(Boolean).length ? 'Tried first: ' + [...new Set(e.miss.filter(Boolean))].join(', ') : 'Took ' + (e.miss.length + 1) + ' tries';
  const pick = () => { const w = $('#which').value; return S.log.filter(e => w === 'all' || (w === 'contest' ? e.mode === 'c' : !e.ok || e.h > 0)).reverse(); };
  function answers() {
    const list = pick(); $('#log').innerHTML = list.slice(0, shown).map((e, i) => `<details class="${e.ok ? 'ok' : e.skip ? '' : 'no'}" data-i="${i}"><summary><i aria-hidden="true"></i><b>${SKILL[e.m - 1][e.l - 1]}</b><span>${esc(did(e))}${e.h ? `. Hints: ${e.h}` : ''}</span><em>${Math.round(e.ms / 1000)} sec, ${new Date(e.t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</em></summary></details>`).join('') || '<p>No answers to show yet.</p>'; $('#more').hidden = list.length <= shown;
    $('#log').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open && d.children.length === 1) d.insertAdjacentHTML('beforeend', sheet(make(list[+d.dataset.i]))); }));
  }
  $('#which').onchange = () => { shown = 15; answers(); }; $('#more').onclick = () => { shown += 30; answers(); }; $('#print').onclick = () => print();
  $('#csv').onclick = () => { const cell = v => { let s = String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }, plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; }, rows = [['Date', 'Mission', 'Skill', 'Level', 'Set', 'Question', 'Type', 'Right first time', 'What happened', 'Hints', 'Seconds', 'Correct answer']].concat(S.log.map(e => [new Date(e.t).toLocaleString(), SS.missions[e.m - 1].name, SKILL[e.m - 1][e.l - 1], LV[e.l - 1], e.set, e.i + 1, { c: 'Contest', f: 'Fix it', p: 'Practice' }[e.mode], e.ok ? 'yes' : 'no', did(e), e.h, Math.round(e.ms / 1000), plain(SS.game(e.m, e.l).ans(make(e)))])), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = 'shape-shift-progress.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  $('#reset').onclick = () => { if (!confirm('Erase all Shape Shift progress on this device? This cannot be undone.')) return; try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ } location.reload(); };

  /* ---------- question bank ---------- */
  $('#bm').innerHTML = SS.missions.map((m, i) => `<option value="${i + 1}">${i + 1} ${m.name}</option>`).join('');
  function bank() { const m = +$('#bm').value, l = +$('#bl').value, s = Math.max(1, Math.min(999, Math.round(+$('#bs').value) || 1)); $('#open').href = `index.html#play/${m}/${l}`; $('#cards').innerHTML = R(7).map(i => sheet(SS.make(m, l, s, i), `<header><span>${SKILL[m - 1][l - 1]}</span><span>${i < 5 ? 'Question ' + (i + 1) : 'Rematch ' + (i - 4)}</span></header>`)).join(''); }
  ['#bm', '#bl', '#bs'].forEach(s => $(s).addEventListener('change', bank));
  progress(); answers(); bank(); window.SSTeacher = { sheet, bank, S };
})();
