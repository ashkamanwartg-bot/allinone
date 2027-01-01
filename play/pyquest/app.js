'use strict';
const $ = q => document.querySelector(q);
const main = $('#main'), modal = $('#dialog');
const levels = ['Beginner','Intermediate','Advanced'];
const avatars = ['cat','frog','penguin','snake'];
const storageKey = 'pyquest-v1';
const initial = {work:{}, saved:[], avatar:'cat', sounds:true, recent:''};
let state, category = 'All', level = 'all', toastTimer, soundContext;
try {
  state = {...initial, ...JSON.parse(localStorage.getItem(storageKey))};
} catch {
  state = initial;
  $('#storage').hidden = false;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    $('#storage').hidden = true;
  } catch { $('#storage').hidden = false; }
}
function escapeText(str) {
  return String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function markup(str) {
  return escapeText(str).replace(/\|([^|]+)\|/g, '<code>$1</code>');
}
function toast(text) {
  clearTimeout(toastTimer);
  $('#toast').textContent = text;
  $('#toast').classList.add('shown');
  toastTimer = setTimeout(() => $('#toast').classList.remove('shown'), 2100);
}
function sound(mode = 'tap') {
  if (!state.sounds || !window.AudioContext) return;
  try {
    const ctx = soundContext ||= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const tone = ctx.createOscillator(), gain = ctx.createGain();
    const t = ctx.currentTime, success = mode === 'success';
    tone.type = success ? 'sine' : 'triangle';
    tone.frequency.setValueAtTime(success ? 470 : 590, t);
    tone.frequency.exponentialRampToValueAtTime(success ? 1100 : 340, t + (success ? 0.15 : 0.07));
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (success ? 0.35 : 0.105));
    tone.connect(gain).connect(ctx.destination);
    tone.start();
    tone.stop(t + 0.4);
  } catch { /* All cues also have a visual equivalent. */ }
}
function showDialog(title, content) {
  modal.innerHTML = `<div class="modal-title"><h2 id="dialog-title">${title}</h2><button class="icon-btn" data-action="close" aria-label="Close">${icon('close')}</button></div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function guide() {
  showDialog('How it works', `<div class="guide">
    <div>${icon('grid',26)}<p><b>Choose a project</b>Follow the learning path or pick any project. Each step has a picture guide and one goal.</p></div>
    <div>${icon('code',26)}<p><b>Edit and run</b>Change the Python code and press Run code. Watch Output for a drawing, a message or a question.</p></div>
    <div>${icon('hint',26)}<p><b>Try a hint</b>Get a clue, see a working example or reset the step. Try as many times as you like.</p></div>
    <div>${pixel('star',26)}<p><b>Earn 10 XP per step</b>Each step counts once, even if you use help. Your work stays in this browser. Use a made-up name in your programs.</p></div>
    </div><button class="btn primary" data-action="close">Got it ${icon('check')}</button>`);
}
const done = p => state.work[p.id]?.solved || 0;
const complete = p => done(p) === p.steps.length;
const totalSteps = () => projects.reduce((n,p) => n + done(p), 0);
const xp = () => totalSteps() * 10;
function suggested() {
  const last = projects.find(p => p.id === state.recent);
  return [last, ...projects.filter(p => state.work[p.id]), ...projects].find(p => p && !complete(p));
}
function drawHeader(active) {
  const link = (page, label, symbol) => `<a href="#${page}" ${active === page ? 'aria-current="page"' : ''}>${icon(symbol,21)}${label}</a>`;
  $('#bar').innerHTML = `<a class="brand" href="#projects" aria-label="PyQuest projects">${pixel('snake',53)}<span>Py<em>Quest</em></span></a>
    <nav aria-label="Main">${link('projects','Projects','grid')}${link('path','Learning path','book')}${link('playground','Playground','code')}${link('progress','My Progress','trophy')}</nav>
    <div class="player">
      <a class="xp" href="#progress" title="See your experience points">${pixel('star',24)}<span id="xp">${xp()} XP</span></a>
      <button class="icon-btn sound" data-action="sound" aria-label="Sound effects" aria-pressed="${state.sounds}" title="Turn sound ${state.sounds ? 'off' : 'on'}">${icon(state.sounds ? 'sound' : 'mute',23)}</button>
      <button class="profile" data-action="avatar" aria-label="Choose your avatar"><span class="avatar">${pixel(state.avatar,31)}</span>${icon('down',17)}</button>
    </div>`;
}
function chooseAvatar() {
  showDialog('Choose your avatar', `<p>Pick a companion for your coding quests.</p>
    <div class="avatars">${avatars.map(a => `<button data-avatar="${a}" aria-pressed="${a === state.avatar}"><span class="avatar">${pixel(a,38)}</span>${a}</button>`).join('')}</div>`);
}
function artStyle(p) {
  if (p.art>=12) {
    const n=p.art-12;
    return `--sheet:var(--chapters);background-size:400% 400%;background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%`;
  }
  return `background-position:${(p.art % 3) * 50}% ${Math.floor(p.art / 3) * 100 / 3}%`;
}
function saveButton(p) {
  const saved = state.saved.includes(p.id);
  return `<button class="save" data-save="${p.id}" aria-label="${saved ? 'Remove from saved' : 'Save'} ${p.name}" title="${saved ? 'Remove from saved' : 'Save project'}" aria-pressed="${saved}">${icon('heart',20)}</button>`;
}
function badge(p) {
  return `<span class="level level-${p.level}"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>${levels[p.level]}</span>`;
}
function card(p) {
  const progress = complete(p) ? icon('check',15) + ' Done' : state.work[p.id] ? `Step ${done(p)+1} of ${p.steps.length}` : '';
  return `<article class="project">
    <a href="#project/${p.id}" class="project-link">
      <div class="cover" style="${artStyle(p)}">${progress ? `<span class="status ${complete(p) ? 'done' : ''}">${progress}</span>` : ''}</div>
      <div class="details">
        <div class="meta">${badge(p)}<span>${icon('time',16)}${p.minutes} min</span></div>
        <h3>${p.name} ${icon('right',21)}</h3>
        <p>${p.summary}</p>
      </div>
    </a>${saveButton(p)}</article>`;
}
function drawGallery() {
  const chosen = projects.filter(p => (category === 'All' || p.group === category ||
    category === 'Saved' && state.saved.includes(p.id)) && (level === 'all' || levels[p.level] === level));
  $('#cards').innerHTML = chosen.length ? chosen.map(card).join('') : `<div class="empty">${icon('heart',32)}
    <h3>${category === 'Saved' && !state.saved.length ? 'Tap a heart to save a project here.' : 'No projects match these filters.'}</h3>
    <button class="btn" data-action="all">Show all projects</button></div>`;
  document.querySelectorAll('[data-category]').forEach(b => b.setAttribute('aria-pressed', b.dataset.category === category));
  $('#found').textContent = `${chosen.length} projects shown`;
}
function home() {
  const next = suggested(), resume = next && state.work[next.id];
  const filters = { All:'grid', Basics:'book', Games:'game', Art:'art', Apps:'terminal', Saved:'heart' };
  main.innerHTML = `<section class="banner" aria-labelledby="welcome">
    <div class="scene"></div>
    <div class="intro">
      <h1 id="welcome">${!next ? 'You did it!' : 'Let’s code <em>Python!</em>'}</h1>
      <p>${!next ? 'All quests complete. Make something of your own!' : resume ? `Next up • ${next.name}, step ${done(next)+1} of ${next.steps.length}` : 'Build games, create art, and solve puzzles with code.'}</p>
      <div class="actions"><a class="btn primary" href="#${next ? 'project/'+next.id : 'playground'}">${icon('play',19)}${!next ? 'Playground' : resume ? 'Continue coding' : 'Start coding'}</a>
      <button class="btn" data-action="guide">${icon('help')}How it works</button></div>
    </div>
  </section>
  <section class="library" aria-labelledby="library-title">
    <div class="toolbar">
      <h2 id="library-title">${pixel('alien',36)}Project library</h2>
      <div class="filters" role="group" aria-label="Filter projects">${Object.entries(filters).map(([name,symbol]) => `<button data-category="${name}">${icon(symbol,18)}${name}</button>`).join('')}</div>
      <label class="select">${icon('filter',18)}
        <select aria-label="Difficulty" id="level"><option value="all">All levels</option>${levels.map(name => `<option ${name === level ? 'selected' : ''}>${name}</option>`).join('')}</select>${icon('down',16)}</label>
    </div>
    <span id="found" role="status" class="sr"></span>
    <div id="cards"></div>
  </section>
  <footer>${pixel('snake',33)}PyQuest <span>•</span> ${projects.length} Python projects by <a href="/">LearnFun</a> <button data-action="guide">How it works</button></footer>`;
  drawGallery();
  $('#level').onchange = e => { level = e.target.value; drawGallery(); };
}
function progress() {
  const next = suggested();
  const max = projects.reduce((n,p) => n + p.steps.length, 0);
  main.innerHTML = `<section class="progress-head">
    <div><h1>My Progress</h1><p>Earn 10 XP each time you solve a new step.</p></div>
    <a class="btn primary" href="#${next ? 'project/'+next.id : 'playground'}">${icon('play',18)}${next ? state.recent ? 'Continue coding' : 'Start coding' : 'Open Playground'}</a>
  </section>
  <section class="score">
    <div>${pixel('star',38)}<strong>${xp()} XP</strong><span>Points earned</span></div>
    <div>${pixel('alien',38)}<strong>${totalSteps()} / ${max}</strong><span>Steps solved</span></div>
    <div>${pixel('snake',48)}<strong>${projects.filter(complete).length} / ${projects.length}</strong><span>Projects finished</span></div>
  </section>
  <h2 class="history">Your projects</h2><section class="records">${projects.map(p => `<a href="#project/${p.id}">
      <div class="cover" style="${artStyle(p)}"></div>
      <div><h3>${p.name}</h3><span>${done(p)} of ${p.steps.length} steps</span>
      <div class="meter">${p.steps.map((_,i) => `<i class="${done(p)>i ? 'filled':''}"></i>`).join('')}</div></div>
      <b>${complete(p) ? 'Review' : state.work[p.id] ? 'Resume' : 'Start'} ${icon('right',17)}</b>
    </a>`).join('')}</section><footer>Progress is saved in this browser when storage is available.</footer>`;
}
function navigate() {
  endRun();
  closeActivity?.();
  if (modal.open) modal.close();
  const [, page, id] = location.hash.match(/^#([^/]+)(?:\/([^/]+))?$/) || [];
  const p = ['project','lesson'].includes(page) ? projects.find(item => item.id === id) : null;
  onPath = page === 'lesson' && !!p && !!stageOf(p.id);
  const active = onPath ? 'path' : ['playground','progress','path'].includes(page) ? page : 'projects';
  drawHeader(active);
  if (p || active === 'playground') openStudio(p);
  else if(active==='path') showStage(Number(id)||1);
  else if (active === 'progress') progress();
  else home();
  document.title = (p?.name || {projects:'Python projects for kids',path:'Learning path',progress:'My Progress',playground:'Playground'}[active]) + ' • PyQuest';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
document.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!target) return;
  const d = target.dataset;
  if (d.action !== 'sound') sound();
  if (target.classList.contains('skip')) {
    event.preventDefault();
    main.focus();
  } else if (d.pathAction) pathAction(d);
  else if (d.category || d.action === 'all') {
    if (d.action === 'all') level = $('#level').value = 'all';
    category = d.category || 'All';
    drawGallery();
  } else if (d.save) {
    const p = projects.find(p => p.id === d.save);
    const remove = state.saved.includes(d.save);
    state.saved = remove ? state.saved.filter(id => id !== d.save) : [...state.saved, d.save];
    save();
    if (category === 'Saved' && $('#cards')) drawGallery();
    else target.outerHTML = saveButton(p);
    if (event.detail === 0) ($('[data-save="'+p.id+'"]') || $('[data-category="Saved"]')).focus();
    toast(remove ? 'Removed from saved' : 'Project saved');
  } else if (d.avatar) {
    state.avatar = d.avatar;
    save();
    $('.profile .avatar').innerHTML = pixel(d.avatar,31);
    modal.close();
  } else if (d.action === 'sound') {
    state.sounds = !state.sounds;
    save();
    target.setAttribute('aria-pressed',state.sounds);
    target.title = state.sounds ? 'Turn sound off' : 'Turn sound on';
    target.innerHTML = icon(state.sounds ? 'sound' : 'mute',23);
    sound();
    toast(state.sounds ? 'Sound on' : 'Sound off');
  } else if (d.action === 'avatar') chooseAvatar();
  else if (d.action === 'guide') guide();
  else if (d.action === 'close') modal.close();
  else if (d.studio) studioAction(d.studio);
});
window.addEventListener('hashchange',navigate);
navigate();
