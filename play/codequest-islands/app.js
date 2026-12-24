'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#main'), popup = $('#popup');
const indexKey = (i,j) => i*6+j;
const total = worlds.length*6;
let region=0;
const regions=['Adventure Map','Spy Islands','Machine Bay','Expert Isles'];
paths.dice='<rect x="2" y="2" width="20" height="20" rx="5" fill="#9764eb" stroke="#7442c1"/><g fill="white" stroke="none"><circle cx="7" cy="7" r="1.85"/><circle cx="17" cy="7" r="1.85"/><circle cx="12" cy="12" r="1.85"/><circle cx="7" cy="17" r="1.85"/><circle cx="17" cy="17" r="1.85"/></g>';
function regionTabs(){
  return '<div class="regions" role="group" aria-label="Choose islands">'+regions.map((name,k)=>'<button data-region="'+k+'" aria-pressed="'+(k===region)+'" aria-label="'+name+', islands '+(6*k+1)+' to '+(6*k+6)+'"><span>Islands </span>'+(6*k+1)+'–'+(6*k+6)+'</button>').join('')+'</div>';
}
const inRegion=render=>worlds.slice(6*region,6*region+6).map((w,k)=>render(w,k+6*region));
const saveKey = 'codequest.islands.v2';
let progress = new Set(), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let saved = true, game = null, page = 'map', session = 0;
try {
  const current=localStorage.getItem(saveKey);
  let data = JSON.parse(current||localStorage.getItem('codequest.islands.v1')||'{}');
  const stars=(data.stars||[]).filter(n=>Number.isInteger(n)&&n>=0&&n<(current?total:18));
  progress = new Set(current?stars:stars.map(n=>indexKey(Math.floor(n/3),n%3)));
  if(Number.isInteger(data.region)&&regions[data.region])region=data.region;
  reduced = data.reduced ?? reduced;
} catch { saved=false; }
function persist(){
  try { localStorage.setItem(saveKey,JSON.stringify({stars:[...progress],reduced,region})); saved=true; }
  catch { saved=false; }
}
const won = (i,j) => progress.has(indexKey(i,j));
const count = i => worlds[i].levels.filter((_,j)=>won(i,j)).length;
const badges = () => worlds.filter((_,i)=>count(i)>=3).length;
const nextLevel = i => Math.max(0,worlds[i].levels.findIndex((_,j)=>!won(i,j)));
function stars(i){
  return '<span class="stars" aria-label="'+count(i)+' of 6 stars">'+[0,1,2,3,4,5].map(j=>'<i class="'+(won(i,j)?'earned':'empty')+'">'+icon('star')+'</i>').join('')+'</span>';
}
function head(){
  document.documentElement.classList.toggle('still',reduced);
  $('header').innerHTML = `<div class="bar">
  <button class="brand" data-page="map" aria-label="CodeQuest home"><span class="brand-bot">${bot}</span><span>Code<b>Quest</b></span></button>
  <nav aria-label="Main">${[['map','map','Map'],['activities','activities','Activities'],['practice','dice','Practice'],['badges','trophy','Badges']].map(([key,pic,title])=>`<button data-page="${key}" ${page===key?'aria-current="page"':''}>${icon(pic)}${title}</button>`).join('')}</nav>
  <div class="tools"><button class="score" data-page="badges" aria-label="${progress.size} of 144 stars. See my badges">${icon('star')}${progress.size}<span>/ 144</span></button><button class="tool" data-action="settings" aria-label="Settings">${icon('settings')}</button></div>
  </div>`;
}
function show(view){
  if(popup.open) popup.close();
  game=null; session++;
  page=view; document.body.dataset.region=region; head();
  document.body.dataset.page=view;
  main.innerHTML=view==='map'?mapPage():view==='practice'?practicePage():collection(view==='badges');
  window.scrollTo(0,0);
}
function title(text){
  return `<h1 class="big"><span class="flair">${icon('sparkle')}${icon('sparkle')}</span>${text}<span class="flair">${icon('sparkle')}${icon('sparkle')}</span></h1>`;
}
function mapPage(){
  return `<section class="map-area" aria-label="Choose an island">
  <div class="sparkles" aria-hidden="true">${[[12,32],[15,74],[24,20],[31,50],[37,67],[43,88],[59,28],[62,61],[70,75],[82,58],[93,76],[89,30],[5,56],[94,50]].map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;animation-delay:-${i*.67}s"></i>`).join('')}</div>
  <div class="water">
    ${title(regions[region])}${regionTabs()}
    <svg class="trail desktop" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><path d="M190 259 C282 215 379 343 466 318 S658 190 756 256 C920 322 958 502 808 540 C720 575 659 503 544 555 S360 625 277 526"/></svg>
    <svg class="trail phone" viewBox="0 0 400 820" preserveAspectRatio="none" aria-hidden="true"><path d="M104 188 C184 133 234 254 296 226 S390 446 292 461 S157 385 104 422 S9 662 104 672 S258 754 296 701"/></svg>
    <span class="sail" aria-hidden="true">${icon('boat')}</span>
    ${inRegion((w,i)=>`
    <button class="station island${i%6}" style="--accent:${w.color};--shade:${w.shade};--delay:-${i*1.38}s" data-world="${i}" aria-label="${i+1}. ${w.title}, ${w.skill}. ${count(i)} of 6 stars">
      <span class="pool"></span><span class="land">${islandPic(i)}</span>
      <span class="sign"><b>${i+1}</b>${w.title}</span>
      ${stars(i)}
    </button>`).join('')}
    <button class="guide" data-action="guide" aria-label="How to play with Byte">
      ${bot}<span class="bubble">${progress.size===total?'All 144 stars!<br>Great work!':progress.size?'Let’s keep<br>exploring!':'Hi, I’m Byte!<br>Pick an island!'}</span>
    </button>
  </div>
  <button class="how" data-action="guide">${icon('help')}How to play</button>
  </section>`;
}
function collection(trophy) {
  return `<section class="collection"><div class="headline">${title(trophy?'My Badges':'Activities')}
    <p>${trophy? (badges()===24?'All 24 badges earned!':badges()+' of 24 badges. Earn 3 stars for a badge and 6 for gold!'):'24 islands · 144 puzzles. Choose a group to explore.'}</p>${regionTabs()}</div>
    <div class="cards">${inRegion((w,i)=>`
    <article style="--accent:${w.color};--shade:${w.shade}" class="card ${trophy?'award':''}">
      ${trophy?`<div class="medal ${count(i)===6?'full gold':count(i)>=3?'full':''}">${islandPic(i)}${count(i)>=3?icon('trophy'):''}</div>
        <h2>${w.badge}</h2><p>${w.skill}</p>${stars(i)}
        <button data-world="${i}" class="flat">${count(i)===6?'Replay':w.title}</button>`:
      `<div class="card-top">${islandPic(i)}<div><h2>${i+1}. ${w.title}</h2><p>${w.skill}</p></div></div>
        ${w.levels.map((l,j)=>`<button data-world="${i}" data-level="${j}" class="puzzle-link"><b>${j+1}</b>${l.name}<i class="${won(i,j)?'earned':'empty'}">${icon('star')}</i></button>`).join('')}` }
    </article>`).join('')}</div>
    ${trophy?`<div class="save-note">${saved?'Stars are saved in this browser.':'This browser can only keep stars until you leave.'}</div>`:''}</section>`;
}
function dialog(heading,content,classes=''){
  popup.className=classes;
  popup.innerHTML=`<button class="tool x" aria-label="Close" data-action="close">${icon('close')}</button><h2 id="popup-title">${heading}</h2>${content}`;
  if(!popup.open)popup.showModal();
  popup.scrollTop=0;
  (popup.querySelector('[autofocus]')||popup.querySelector('button')).focus({preventScroll:true});
}
function settings(){
  dialog('Settings',`<button class="setting" role="switch" aria-checked="${!reduced}" data-action="motion">Animations<span class="switch"></span></button>
   <p>${saved?'Your stars and badges are saved in this browser.':'Progress is temporary. Browser storage is unavailable.'}</p>
   <button class="flat" data-action="guide">${icon('help')} How to play</button>
   <button class="text-btn" data-action="reset" ${!progress.size?'disabled':''}>Reset progress</button>`);
}
function guide(){
  dialog('How to play',`<div class="intro">${bot}<strong>Hi, I’m Byte!<br>Let’s learn to code.</strong></div>
  <div class="explain">${icon('map')}<p>Pick a group of islands. Each island has six puzzles.</p>
  ${icon('light')}<p>Tap <b>Hint</b> for a clue or <b>Show me</b> for an example.</p>
  ${icon('star')}<p>Collect three stars for a badge. Earn all six for gold!</p>
  ${icon('dice')}<p>Try <b>Practice</b> for fresh puzzles without scoring.</p></div>
  <button class="primary" data-action="close" autofocus>Got it!</button><p><a href="/coding/">More free coding apps by LearnFun</a></p>`);
}
function reset(){
  dialog('Start over?',`<p>This will erase all stars and badges in this browser.</p><button class="primary" data-action="close" autofocus>Keep my stars</button><button class="text-btn" data-action="confirm-reset">Erase progress</button>`);
}
function respond(button){
  const d=button.dataset;
  if(d.region!==undefined){ region=+d.region;persist();return show(page); }
  if(d.page) return show(d.page);
  if(d.practice!==undefined)return practice(+d.practice);
  if(d.world!==undefined)return play(+d.world,d.level===undefined?nextLevel(+d.world):+d.level);
  switch(d.action){
    case 'settings':return settings();
    case 'motion':
      reduced=!reduced; persist(); head();button.setAttribute('aria-checked',String(!reduced));return;
    case 'guide':return guide();
    case 'reset':return reset();
    case 'confirm-reset':progress.clear();persist();return show('map');
    case 'close':return popup.close();
  }
  if(game) gameAction(d);
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(b&&!b.disabled)respond(b);
  if(event.target===popup){
    const r=popup.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)popup.close();
  }
});
document.addEventListener('keydown',event=>{
  if(!game||popup.open||event.ctrlKey||event.altKey||event.metaKey)return;
  if(event.key==='Escape')return show('map');
  if(game.running||game.complete||!game.level.map)return;
  const dir={ArrowUp:'U',ArrowRight:'R',ArrowDown:'D',ArrowLeft:'L'}[event.key];
  if(dir && !game.level.macros){
    event.preventDefault();const cmd=game.i===18?({L:'<',R:'>',U:'F'})[dir]:dir;
    if(cmd)gameAction({move:cmd});
  }
  if(event.key==='Backspace'){event.preventDefault();gameAction({action:'undo'});}
});
show('map');

