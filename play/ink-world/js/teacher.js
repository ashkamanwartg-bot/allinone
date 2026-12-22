/* Ink World — the teacher page: open a student's report, see how they are doing, and print worked solutions. */
(function () {
  'use strict';
  const I = window.INK, R = window.InkReport, $ = (s, r = document) => r.querySelector(s), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const md = s => esc(s).split('**').map((x, i) => { const y = x.split('*').map((z, j) => j % 2 ? `<i>${z}</i>` : z).join(''); return i % 2 ? `<b>${y}</b>` : y; }).join('').replace(/\{\}/g, '<span class="blank"></span>');
  const LV = k => I.LEVELS.find(l => l.id === k), TIER = ['', 'Easy', 'Medium', 'Hard'], when = t => new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), secs = ms => ms < 60000 ? `${Math.max(1, Math.round(ms / 1000))} s` : `${Math.round(ms / 6000) / 10} min`;
  const WHERE = { place: 'Lesson', practice: 'Practice', boss: 'Boss battle', review: 'Smudge list' }, where = w => WHERE[w] || w[0].toUpperCase() + w.slice(1);
  let S = null, tab = 'over';

  /* ---------- one question with its answer and worked solution ---------- */
  function solution(q, n, extra = '') {
    const opts = q.kind === 'choice' || q.kind === 'multi' ? `<p class="opts2">${q.options.map(o => `<span class="${[].concat(q.answer).includes(o) ? 'right' : ''}">${md(o)}</span>`).join('')}</p>` : q.kind === 'sort' ? `<p>Cards: ${q.items.map(i => esc(i.t)).join(', ')}</p>` : q.kind === 'order' ? `<p>Cards: ${q.items.map(esc).join(', ')}</p>` : q.kind === 'build' ? `<p>Pieces: ${q.parts.map(esc).join(', ')}</p>` : q.kind === 'spot' ? `<p>“${q.tokens.map(t => esc(t.t)).join(' ').replace(/ ([.,!?;:])/g, '$1')}”</p>` : '';
    return `<li class="sol"><div class="qh"><b>${n}</b><p>${md(q.prompt)}${q.line ? ` <span class="ln">${md(q.line)}</span>` : ''}</p></div>${opts}<p class="ans"><b>Answer:</b> ${md(I.answerText(q))}</p>${q.steps.length ? `<ol class="steps">${q.steps.map(s => `<li>${md(s)}</li>`).join('')}</ol>` : ''}${q.hints.length ? `<details><summary>Hints the student can open</summary><ul>${q.hints.map(h => `<li>${md(h)}</li>`).join('')}</ul></details>` : ''}${extra}</li>`;
  }

  /* ---------- reading progress ---------- */
  function load(data, from) { if (!data || !Array.isArray(data.log)) { status('That file is not an Ink World report. Ask the student to use Menu, then Show my teacher, then Save full report.', true); return; } S = data; status(from); draw(); }
  const status = (t, bad) => { const s = $('#status'); s.textContent = t; s.className = bad ? 'bad' : ''; };
  function here() { try { const d = JSON.parse(localStorage.getItem('ink-world')); if (d && d.log && (d.log.length || d.level)) { load(d, 'Showing the progress saved in this browser.'); return; } } catch (e) { /* storage blocked */ } status('There is no progress in this browser yet. Open a report file from a student.'); draw(); }
  async function openFile(f) { try { const d = JSON.parse(await f.text()); load(d, `Showing ${d.name || 'a student'}, saved ${d.saved ? when(d.saved) : 'on another device'}.`); } catch (e) { status('That file could not be read. It should end in .json.', true); } }

  /* ---------- tabs ---------- */
  const none = '<p class="empty">Nothing to show yet. Open a student’s report file above.</p>';
  const VIEW = {
    over() {
      if (!S || !S.log.length) return none; const s = R.stats(S), max = Math.max(1, ...Object.values(s.days)), recent = Object.entries(s.days).slice(-14);
      const next = s.weak.length ? `Start with <b>${esc(s.weak[0].n.name)}</b> (${esc(s.weak[0].n.topic.toLowerCase())}): ${s.pct2(s.weak[0].ok, s.weak[0].tries)}% right first time. Use Easy practice, then the Guide spelling mode.` : s.pct >= 85 && (S.level || 1) < 3 ? `Answers are strong at this level. Try <b>${LV((S.level || 1) + 1).name}</b> next.` : s.shaky.length ? `Ask for the <b>Smudge list</b>. It brings back ${S.miss.length} missed questions.` : 'Carry on to the next place.';
      return `<div class="nums"><div><b>${s.total}</b>questions answered</div><div><b>${s.pct}%</b>right first time</div><div><b>${s.done}</b>of ${I.PLACES.length} places finished</div><div><b>${s.mastered.length}</b>words mastered</div><div><b>${s.hints}</b>hints opened</div><div><b>${R.mins(s.ms).replace('under a minute', '&lt;1 min')}</b>on questions</div></div>
        <section><h2>What to do next</h2><p>${next}</p></section>
        <section><h2>Common mistakes</h2>${s.tags.length ? `<table><thead><tr><th>Mistake</th><th>Times</th><th>Where</th><th>Example</th></tr></thead><tbody>${s.tags.slice(0, 8).map(([t, v]) => { const e = v.ex.find(x => x.wrong && x.wrong.length) || v.ex[0], q = I.get(e.id, e.seed); return `<tr><td><b>${esc(t)}</b></td><td>${v.n}</td><td>${esc([...v.places].slice(0, 3).join(', '))}</td><td>${e.wrong && e.wrong.length ? `chose “${esc(e.wrong[0])}”, needed “${esc(I.answerText(q))}”` : `asked to see “${esc(I.answerText(q))}”`}</td></tr>`; }).join('')}</tbody></table>` : '<p>No mistakes so far.</p>'}</section>
        <section><h2>Questions each day</h2><div class="days">${recent.map(([d, n]) => `<div><i style="height:${Math.max(6, n / max * 100)}%"></i><b>${n}</b><span>${new Date(d + 'T12:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span></div>`).join('')}</div></section>`;
    },
    places() {
      if (!S || !S.log.length) return none; const s = R.stats(S);
      return I.DISTRICTS.map(d => `<section><h2>${d.name}</h2><table><thead><tr><th>Place</th><th>Topic</th><th>Questions</th><th>Right first time</th><th>Hints</th><th>Time</th><th>Best lesson score</th></tr></thead><tbody>${d.places.map(id => { const p = s.places.find(x => x.n.id === id), k = s.pct2(p.ok, p.tries), done = (S.place || {})[id]; return `<tr class="${p.tries ? '' : 'dim'}"><td><b>${p.n.n}. ${p.n.name}</b></td><td>${p.n.topic}</td><td>${p.tries}</td><td>${p.tries ? `<span class="meter"><i style="width:${k}%"></i></span> ${k}%` : 'not started'}</td><td>${p.hints}</td><td>${p.tries ? R.mins(p.ms) : ''}</td><td>${done ? `${done.best} of 10 (${LV(done.level).name})` : ''}</td></tr>`; }).join('')}</tbody></table></section>`).join('');
    },
    words() {
      if (!S || !Object.keys(S.words || {}).length) return none; const s = R.stats(S), li = (a, t) => a.length ? `<ul class="wl">${a.map(k => { const w = I.WORDS[k]; return w ? `<li><b>${esc(w.w)}</b> ${esc(w.mean)} <span>${S.words[k].ok} right, ${S.words[k].no} missed</span></li>` : ''; }).join('')}</ul>` : `<p>${t}</p>`, rest = Object.keys(S.words).filter(k => !s.mastered.includes(k) && !s.shaky.includes(k));
      return `<section><h2>Needs another look (${s.shaky.length})</h2>${li(s.shaky, 'None right now.')}</section><section><h2>Mastered (${s.mastered.length})</h2><p>Right first time at least twice, and more often than not.</p>${li(s.mastered, 'None yet. A word counts after two first-time answers.')}</section><section><h2>On the way (${rest.length})</h2>${li(rest, 'None.')}</section>`;
    },
    answers() {
      if (!S || !S.log.length) return none; const log = S.log.slice().reverse(), only = $('#only') && $('#only').checked, list = log.filter(e => !only || !e.ok).slice(0, 150);
      return `<label class="chk"><input type="checkbox" id="only" ${only ? 'checked' : ''}> Only show questions that needed another try</label><p>Newest first${list.length === 150 ? ', latest 150' : ''}.</p><ol class="sols">${list.map((e, i) => { const q = I.get(e.id, e.seed); if (!q) return ''; return solution(q, i + 1, `<p class="did ${e.ok ? 'ok' : ''}"><b>${e.ok ? 'Right first time' : e.shown ? 'Asked to see the answer' : `Right on try ${e.tries}`}</b> · ${esc(I.place(q.place).name)} · ${where(e.where)} · ${secs(e.ms)} · ${e.hints} ${e.hints === 1 ? 'hint' : 'hints'} · ${when(e.at)}${e.wrong && e.wrong.length ? `<br>Tried: ${e.wrong.map(w => `“${esc(I.plain(w))}”`).join(', ')}` : ''}</p>`); }).join('')}</ol>`;
    },
    writing() {
      const w = S && S.writing || {}, got = I.PLACES.filter(n => w[n.id]); if (!got.length) return none;
      return got.map(n => { const t = w[n.id].text, used = n.list.filter(x => t.toLowerCase().includes(x.w.toLowerCase())).map(x => x.w); return `<section><h2>${esc(w[n.id].title)}</h2><p>${n.name} · ${when(w[n.id].at)}</p><blockquote>${esc(t).replace(/\n/g, '<br>')}</blockquote><p>${used.length ? `Lesson words used: <b>${used.map(esc).join(', ')}</b>` : 'No lesson words used yet.'}</p></section>`; }).join('');
    },
    solve() {
      const f = $('#pick'), v = f ? { set: f.set.value, place: f.place.value, tier: +f.tier.value, round: Math.max(1, Math.min(500, +f.round.value || 1)) } : { set: 'bank', place: 'w1', tier: 1, round: 1 }, needs = { bank: ['place'], place: ['place', 'tier', 'round'], practice: ['place', 'tier', 'round'], boss: ['tier', 'round'] }[v.set] || ['tier', 'round'];
      const n = I.place(v.place) || I.PLACES[0], opt = (a, cur) => a.map(([k, t]) => `<option value="${k}" ${String(k) === String(cur) ? 'selected' : ''}>${esc(t)}</option>`).join(''), isBoss = v.set.startsWith('boss-');
      let qs = [], head = ''; const got = a => a.map(x => I.get(x.id, x.seed)).filter(Boolean);
      if (v.set === 'bank') { qs = n.qs.map(q => I.ready(q, 'teacher')); head = `${n.name}: all ${qs.length} hand-written questions, easy to hard`; }
      if (v.set === 'place') { qs = got(I.placeSet(n.id, v.tier, v.round)); head = `${n.name}: lesson questions, ${LV(v.tier).name}, visit ${v.round}`; }
      if (v.set === 'practice') { qs = got(I.practiceSet(v.place === 'all' ? null : n.id, v.tier, v.round)); head = `${v.place === 'all' ? 'Mixed' : n.name} practice, ${TIER[v.tier]}, round ${v.round}`; }
      if (isBoss) { const d = v.set.slice(5); qs = got(I.bossSet(d, v.tier, v.round)); head = `${d === 'city' ? 'The last battle' : 'Rubout in ' + I.DISTRICTS.find(x => x.id === d).name}, ${LV(v.tier).name}, battle ${v.round}`; }
      const names = v.set === 'practice' ? TIER.slice(1).map((t, i) => [i + 1, t]) : I.LEVELS.map(l => [l.id, l.name]);
      return `<form id="pick" class="pickf"><label>Set<select name="set">${opt([['bank', 'All questions for one place'], ['place', 'Lesson questions'], ['practice', 'Practice round'], ...I.DISTRICTS.map(d => ['boss-' + d.id, 'Boss: ' + d.name]), ['boss-city', 'Boss: the last battle']], v.set)}</select></label><label ${needs.includes('place') ? '' : 'hidden'}>Place<select name="place">${opt([...(v.set === 'practice' ? [['all', 'All mixed']] : []), ...I.PLACES.map(p => [p.id, `${p.n}. ${p.name}: ${p.topic}`])], v.place)}</select></label><label ${needs.includes('tier') ? '' : 'hidden'}>${v.set === 'practice' ? 'How hard' : 'Level'}<select name="tier">${opt(names, v.tier)}</select></label><label ${needs.includes('round') ? '' : 'hidden'}>${v.set === 'place' ? 'Visit' : 'Round'}<input name="round" type="number" min="1" max="500" value="${v.round}"></label><button type="button" class="tb" id="print">Print</button></form>
        <h2>${esc(head)}</h2><p>${v.set === 'bank' ? 'These questions are shared between lessons, practice and boss battles.' : v.set === 'place' ? 'The student sees these questions in this order. Visit 1 is their first time in this place.' : 'The student sees these questions in this order. Rounds count up from 1 each time they finish a set.'}</p><ol class="sols">${qs.map((q, i) => solution(q, i + 1, `<p class="did">${esc(I.place(q.place).name)} · ${TIER[q.t]}${q.tag ? ` · If missed: ${esc(q.tag.toLowerCase())}` : ''}</p>`)).join('')}</ol>`;
    },
    plan() {
      return `<section><h2>What each place teaches</h2><table><thead><tr><th>Place</th><th>Topic</th><th>Big idea</th><th>Writing mission</th></tr></thead><tbody>${I.PLACES.map(n => `<tr><td><b>${n.n}. ${n.name}</b></td><td>${n.topic}</td><td>${md(n.rule.title)}</td><td>${esc(n.make.title)}</td></tr>`).join('')}</tbody></table></section>
        <section><h2>A 40-minute lesson</h2><ol><li><b>5 min.</b> Smudge list: bring back missed questions.</li><li><b>8 min.</b> The comic opening and the lab. Ask “What do you notice?” before the rule appears.</li><li><b>7 min.</b> Predict, then the rule. Ask the student to say the rule in their own words.</li><li><b>12 min.</b> The ten questions. Sit out for the last three.</li><li><b>8 min.</b> The writing mission. Read it aloud together.</li></ol></section>
        <section><h2>Word lists</h2>${I.PLACES.map(n => `<details><summary>${n.n}. ${n.name} (${n.list.length} words)</summary>${[1, 2, 3].map(t => `<h3>${LV(t).name}</h3><ul class="wl">${n.byTier(t).map(w => `<li><b>${esc(w.w)}</b> ${esc(w.mean)}</li>`).join('')}</ul>`).join('')}</details>`).join('')}</section>`;
    }
  };
  function draw() {
    $('#who').textContent = S ? `${S.name || 'Student'} · ${S.level ? LV(S.level).name : 'no level chosen'}` : 'No student open'; document.querySelectorAll('[role=tab]').forEach(b => { b.setAttribute('aria-selected', b.dataset.tab === tab); b.tabIndex = b.dataset.tab === tab ? 0 : -1; });
    const V = $('#view'), html = VIEW[tab](); V.innerHTML = html; V.setAttribute('aria-labelledby', 't-' + tab); const f = $('#pick'); if (f) { f.onchange = e => { const k = e.target.name; draw(); const again = $(`#pick [name=${k}]`); if (again) again.focus(); }; f.onsubmit = e => e.preventDefault(); $('#print').onclick = () => { document.querySelectorAll('details').forEach(d => { d.open = false; }); print(); }; } const o = $('#only'); if (o) o.onchange = draw;
  }
  const tabs = [...document.querySelectorAll('[role=tab]')]; tabs.forEach((b, i) => { b.onclick = () => { tab = b.dataset.tab; draw(); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); } }; });
  $('#file').onchange = e => { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; }; $('#here').onclick = here;
  addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) openFile(f); });
  here(); window.InkTeacher = { load, show(t) { tab = t; draw(); } };
})();
