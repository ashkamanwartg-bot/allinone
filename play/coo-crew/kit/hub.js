/* The front page: fill the pigeonholes, show progress, and let the little birds sing. */
(function () {
  'use strict';
  const K = window.Coo, A = K.audio, $ = K.$, $$ = K.$$, INK = K.INK, IDS = ['app1', 'app2', 'app3', 'app4', 'app5'], HUE = ['#F2584B', '#F6903D', '#FFC629', '#5BBF6A', '#2FB4A8', '#2F7DE1', '#8B62D9', '#EC6FA8'];
  const PROP = { app1: `<span class="prop"><span class="pcard" style="--c:${K.cardHue.R}">${K.arrow('R')}</span></span>`, app2: `<span class="prop"><svg viewBox="-4 -4 72 60">${K.envelope('#fff', '#E0304E')}</svg></span>`, app3: `<span class="prop">${K.flag(1)}</span><span class="prop l">${K.flag(0)}</span>`, app4: `<span class="prop">${K.parcel({ c: 'red', s: 'box', t: true })}</span>`, app5: `<span class="prop">${K.food(6)}</span>` }, MOOD = ['happy', 'idle', 'cheer', 'happy', 'happy'];
  const P = IDS.map(K.progress), done = P.map(p => [1, 2, 3, 4, 5, 6].filter(m => (p.missions[m] || {}).done).length), next = Math.max(0, done.findIndex(d => d < 6)), any = P.some(p => p.log.length);
  IDS.forEach((id, i) => {
    const a = $(`.hole[data-app=${id}]`), stars = Object.values(P[i].missions).reduce((s, m) => s + (m.stars || 0), 0); $('.scene', a).innerHTML = K.coo({ hat: K.apps[id].hat, mood: MOOD[i], bag: i === 0 ? 1 : 0 }) + PROP[id];
    if (stars) $('.plate2', a).insertAdjacentHTML('beforeend', `<span class="st">${K.icon.star} ${stars} of 18</span>`); if (i === next) { a.classList.add('up'); a.insertAdjacentHTML('afterend', `<span class="now2">${any ? 'Next' : 'Start here'}</span>`); }
    const s = $(`.skills [data-app=${id}]`); if (s) s.innerHTML = K.coo({ hat: K.apps[id].hat });
    a.addEventListener('pointerenter', () => A.isReady() && A.note(i + 3, .5)); a.addEventListener('click', e => { if (!A.isReady() || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); A.note(i + 3); A.note(i + 5, .8, .1); setTimeout(() => { location.href = a.href; }, 230); });
  });
  const go = $('#go'); go.href = $(`.hole[data-app=${IDS[next]}]`).getAttribute('href'); go.innerHTML = `${K.icon.play} ${any ? 'Keep going' : 'Play'}`;
  $('#wire').innerHTML = HUE.map((c, i) => `<button class="wee" data-i="${i}" style="--d:${Math.round(22 * Math.sin(Math.PI * (i + .5) / 8)) - 14}" aria-label="Little bird, note ${i + 1}"><svg viewBox="0 0 60 66" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M24 56v8M36 56v8"/><path d="M30 8c16 0 24 12 24 27S46 58 30 58 6 50 6 35 14 8 30 8Z" fill="${c}"/><path d="M8 34c-6 4-7 12-3 17 6 0 10-4 11-9" fill="${c}"/><circle cx="24" cy="26" r="5" fill="#fff"/><circle cx="40" cy="26" r="5" fill="#fff"/><circle cx="25" cy="27" r="1.5"/><circle cx="39" cy="27" r="1.5"/><path class="beak" d="M27 33h10l-5 8Z" fill="#FF9A3D" stroke-width="3"/></g></svg></button>`).join('');
  $$('.wee').forEach(b => { b.onclick = () => { A.start(); A.note(+b.dataset.i + 2); K.pop(b, 'sing', 450); }; });
  A.use('app1'); const snd = $('#sound'), S = A.S, paint = () => { snd.innerHTML = S.mute ? K.icon.mute : K.icon.sound; snd.setAttribute('aria-pressed', String(!S.mute)); snd.setAttribute('aria-label', S.mute ? 'Turn sound on' : 'Turn sound off'); }; paint(); A.onChange(paint); snd.onclick = () => { A.set('mute', !S.mute); if (!S.mute) A.start(); };
})();
