/* Centum: address routes, top bar, home, sound panel */
(() => {
'use strict';
const { $, $$, CHAPTERS, STAGES, au, toast } = C, V = window.VIEWS, app = $('#app'), info = $('#info'); let cur = null, chNow = 0, stNow = '';
const setTop = () => {
  $('#marks').textContent = C.S.marks; $('#snd').innerHTML = C.icon(C.S.set.vol > 0.01 && (C.S.set.music || C.S.set.sfx) ? 'on' : 'off');
  $('#where').innerHTML = UI.where ? UI.where() : chNow ? `<span class="chn">${chNow}</span><nav class="pips" aria-label="Stages of this chapter">${STAGES.map(([s, n]) => `<a href="#/c/${chNow}/${s}" class="${C.S.done[chNow + '/' + s] ? 'ok' : ''}" aria-label="${n}${C.S.done[chNow + '/' + s] ? ', done' : ''}" ${s === stNow ? 'aria-current="page"' : ''}><i aria-hidden="true"></i><span>${n}</span></a>`).join('')}</nav>` : '';
};
const UI = window.UI = { top: setTop, where: null };
document.addEventListener('marks', setTop);

V.home = el => { PLANKIT.home(el); info.hidden = false; };
V.contact = el => { el.innerHTML = `<section class="page"><h1 class="pow">Contact LearnFun</h1><p class="lead">We teach maths and programming to children and teenagers in live, activity-based classes.</p><div class="grid3"><article class="tile"><h2>WhatsApp</h2><p>+91 80024 16363</p><a class="btn go" href="https://wa.me/918002416363" target="_blank" rel="noopener">Message on WhatsApp</a></article><article class="tile"><h2>Phone</h2><p>+91 88396 94312</p><a class="btn go" href="tel:+918839694312">Call us</a></article><article class="tile"><h2>Website</h2><p>learnfun.in</p><a class="btn go" href="https://learnfun.in" target="_blank" rel="noopener">Open learnfun.in</a></article></div></section>`; };

const TITLES = { home: 'Tamil Nadu Class 12 Maths Exam Practice', ride: 'Learn by touching, one stop at a time', play: 'Complex numbers, one small step at a time', past: 'Past questions by chapter', videos: 'Video lessons and solved questions', papers: 'Past papers and mock papers', paper: 'Past paper answers', exam: 'Exam hall', plan: '8-week study plan', revise: 'Revise', teacher: 'Teacher page', contact: 'Contact' };
const route = () => {
  const h = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent); cur && cur.end && cur.end(); cur = null; C.hush(); const ts = $('#toast'); if (ts) ts.classList.remove('on'); info.hidden = true; app.oninput = app.onclick = null; let k = h[0] || 'home'; chNow = 0; stNow = ''; UI.where = null; document.body.classList.remove('lesson'); $('#panel').hidden = true; $('#snd').setAttribute('aria-expanded', 'false');
  if (k === 'c') { const ch = +h[1], s = h[2] || 'film'; if (!CHAPTERS[ch] || !STAGES.some(x => x[0] === s)) { location.replace('#/'); return; } chNow = ch; stNow = s; document.body.classList.add('lesson'); setTop(); app.innerHTML = ''; cur = V[s](app, ch, h[3]) || null; document.title = `Ch ${ch} ${STAGES.find(x => x[0] === s)[1]}: ${CHAPTERS[ch][0]} | Centum`; }
  else { if (!TITLES[k]) k = 'home'; if ((k === 'play' ? h[1] : ['exam', 'paper', 'revise', 'ride'].includes(k) && h[1] !== 'all')) document.body.classList.add('lesson'); setTop(); app.innerHTML = ''; cur = V[k](app, h[1], h[2]) || null; document.title = TITLES[k] + ' | Centum by LearnFun'; }
  scrollTo(0, 0); app.scrollTop = 0; if (route.done && !app.contains(document.activeElement)) app.focus({ preventScroll: true }); route.done = 1; window.VIEW = cur;
};
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#panel').hidden) { $('#panel').hidden = true; $('#snd').focus(); } else if (document.body.classList.contains('focus')) focus(false); return; } if (cur && cur.key) cur.key(e); });

/* every tap plays a note: neighbours play neighbouring notes */
document.addEventListener('pointerdown', e => { const b = e.target.closest('button,a,summary'); if (!b || b.closest('.pads')) return; const sib = b.parentElement ? [...b.parentElement.children].indexOf(b) : 0; au.tap(sib); }, { passive: true });

/* sound panel */
const P = $('#panel'), sync = () => { $('#mus').checked = C.S.set.music; $('#sfx').checked = C.S.set.sfx; $('#vol').value = C.S.set.vol; $('#voi').checked = C.S.set.voice; setTop(); au.apply(); };
$('#snd').onclick = () => { P.hidden = !P.hidden; $('#snd').setAttribute('aria-expanded', String(!P.hidden)); sync(); if (!P.hidden) $('#mus').focus(); };
P.oninput = e => { const s = C.S.set, t = e.target; if (t.id === 'mus') s.music = t.checked; if (t.id === 'sfx') s.sfx = t.checked; if (t.id === 'vol') s.vol = +t.value; if (t.id === 'voi') { s.voice = t.checked; if (!t.checked) C.hush(); } C.save(); sync(); };
$('#mute').onclick = () => { const s = C.S.set, on = s.music || s.sfx; s.music = s.sfx = !on; if (on) C.hush(); C.save(); sync(); };
document.addEventListener('pointerdown', e => { if (!P.hidden && !P.contains(e.target) && !e.target.closest('#snd')) { P.hidden = true; $('#snd').setAttribute('aria-expanded', 'false'); } });
if (!C.canSpeak) $('#voi').closest('label').hidden = true;

/* focus mode: only the work stays on the screen */
const focus = on => { document.body.classList.toggle('focus', on); $('#foc').setAttribute('aria-pressed', String(on)); if (on) toast('Focus on. Press Esc or ✕ to leave.'); };
$('#foc').innerHTML = C.icon('focus'); $('#foc').onclick = () => focus(true); $('#unf').onclick = () => focus(false);
route();
})();
