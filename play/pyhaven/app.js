'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'), dialog=$('dialog'), header=$('#header');
const text=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=f=>window.embedded?.[f]||'art/'+f;
const cover=p=>img(p.id+'.webp');
const key='pyhaven.local.v1';
let data={stars:[],done:{},notes:{},drills:[],last:0,sound:false,name:'Explorer'};
try { Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}')); } catch {}
let warn=false, notice;
function toast(msg){
  $('#toast').textContent=msg;$('#toast').classList.add('on');clearTimeout(notice);notice=setTimeout(()=>$('#toast').classList.remove('on'),3000);
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(data));}catch{if(!warn){warn=true;toast('Storage is full or disabled. Download your work before leaving.');}}
}
const count=p=>data.done[p.id]||0;
const builds=()=>course.filter(p=>count(p)===3).length;
const points=()=>course.reduce((a,p)=>a+count(p)*10,0)+data.drills.length*5;
const star=p=>data.stars.includes(p.id);
let synth;
async function ping(n=0){
  if(!data.sound || !window.Tone)return;
  try{
    await Tone.start();
    if(!synth)synth=new Tone.Synth({oscillator:{type:'sine'},envelope:{attack:.005,decay:.16,sustain:.02,release:.34},volume:-20}).toDestination();
    synth.triggerAttackRelease([540,830,1100,365,475,615][n],0.075);
  }catch{}
}
let cat='All projects',level='All levels',query='',page=12,homeScroll=0,route='',cleanup=()=>{};
const levels=['All levels','Beginner','Intermediate','Advanced'];
const cats={'All projects':'projects',Games:'Games',Puzzles:'Puzzles',Art:'Art',Simulations:'Simulations',Tools:'Tools',Saved:'Saved'};
const nav=[['projects','Projects'],['practice','Practice'],['playground','Playground'],['progress','My progress']];
const projectRoute=p=>'build/'+p.slug;
const rootURL=new URL('./',document.baseURI);
// Opening a project changes the address, so the folder that files are loaded from is pinned here.
if(!window.embedded){const b=$('base')||document.head.insertBefore(document.createElement('base'),document.head.firstChild);b.href=rootURL.href;}
const url=r=>window.embedded?'#'+r:r.startsWith('build/')?new URL('projects/'+r.slice(6)+'.html',rootURL).href:new URL('./'+(r==='projects'?'':'#'+r),rootURL).href;
const link=(r,cls,label)=>'<a href="'+url(r)+'" class="'+cls+'" data-go="'+r+'">'+label+'</a>';
const btn=(a,cls,label,title='')=>'<button type="button" class="'+cls+'" data-act="'+a+'"'+(title?' title="'+text(title)+'" aria-label="'+text(title)+'"':'')+'>'+label+'</button>';
const progressBar=(v,total)=>'<div class="bar" role="progressbar" aria-label="Progress" aria-valuenow="'+v+'" aria-valuemin="0" aria-valuemax="'+total+'"><span style="width:'+v*100/total+'%"></span></div>';
function renderHeader(){
 const active=route.split('/')[0]==='build'?'projects':route.split('/')[0];
 header.innerHTML='<div class="wrap top">'+link('projects','brand','<img width="42" height="42" alt="" src="'+img('mark.svg')+'">PyHaven')+
 '<nav aria-label="Main">'+nav.map(([r,l])=>link(r,r===active?'active':'',icon(r,20)+l)).join('')+'</nav>'+
 '<div class="tools">'+btn('sound','round sound',icon(data.sound?'volume':'mute',21),data.sound?'Mute sound':'Turn sound on')+
 link('progress','xp',icon('star',21,'#ffc548')+points()+' XP')+
 btn('profile','avatar','<img src="'+img('pip.svg')+'" alt="">','Profile and settings')+'</div></div>';
}
function modal(title,body){
 dialog.innerHTML='<div class="modalhead"><h2>'+text(title)+'</h2>'+btn('close','round',icon('close'),'Close')+'</div>'+body;
 if(!dialog.open)dialog.showModal();
}
function profile(){
 modal('Your profile','<form id="profile"><div class="person"><img src="'+img('pip.svg')+'" alt="Pip, the red panda"><label>Nickname<input maxlength="24" id="nickname" value="'+text(data.name)+'" autocomplete="off"></label></div><p>'+points()+' XP · '+builds()+' of '+course.length+' projects complete</p><p class="sub">Your nickname, drafts and progress stay in this browser. Use a made-up nickname and keep personal details out of code.</p><div class="row"><button class="primary">Save profile</button>'+btn('export','secondary',icon('save')+'Back up progress')+'</div><details><summary>Restore progress</summary><p>Choose your own PyHaven backup. Restoring replaces your current drafts and progress on this device.</p><input type="file" id="import" accept=".json"></details></form>');
 $('#profile').onsubmit=e=>{e.preventDefault();data.name=$('#nickname').value.trim()||'Explorer';save();dialog.close();if(route==='progress')render();toast('Profile saved');};
 $('#import').onchange=async e=>{
   try{
    const file=e.target.files[0];if(!file)return;if(file.size>3000000)throw Error();
    const backup=JSON.parse(await file.text());
    if(backup.app!=='PyHaven1')throw Error();
    const d=backup.data, done={}, notes={};
    for(const p of course)if([1,2,3].includes(d.done[p.id]))done[p.id]=d.done[p.id];
    for(const [k,v] of Object.entries(d.notes))if(/^(play|[0-9]+-[012])$/.test(k)&&typeof v==='string')notes[k]=v;
    const next={name:String(d.name).slice(0,24),stars:course.filter(p=>d.stars.includes(p.id)).map(p=>p.id),drills:drills.map((_,i)=>i).filter(n=>d.drills.includes(n)),done,notes,last:course.some(p=>p.id===d.last)?d.last:0,sound:false};
    if(confirm('Replace this browser’s drafts and progress with the backup?')){cleanup();data=next;save();dialog.close();go('progress');}
   }catch{toast('Please choose a valid PyHaven backup.');}
 };
}
function download(file,body,mime='text/plain'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:mime}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function how(){
 modal('How to build a project','<ol class="guide"><li><b>Pick a project.</b> Start with Sky Lanterns if Python is new to you. Each project has three steps.</li><li><b>Fill the blanks.</b> Replace each <code>___</code> with Python. Try the hint or inspect an example if you get stuck.</li><li><b>Run and experiment.</b> Type answers in the console when asked. Change an input and watch what happens.</li><li><b>Check your code.</b> Pass the tests for 10 XP per step. Try the remix and download your finished .py file.</li></ol><p>Practise indentation and debugging for 5 XP per challenge. Progress saves on this browser.</p>'+link(projectRoute(course[0]),'primary',icon('play',15,'currentColor')+'Open Sky Lanterns'));
}
function card(p){
 const done=count(p), saved=star(p);
 return '<article class="card"><div class="art"><img src="'+cover(p)+'" alt="" loading="'+(p.id<5?'eager':'lazy')+'" width="474" height="262"><span class="tag '+p.level+'">'+p.level+'</span>'+
 btn('star-'+p.id,'pin '+(saved?'selected':''),icon('Saved',19,saved?'currentColor':'none'),(saved?'Remove bookmark for ':'Bookmark ')+p.name)+'</div><div class="copy"><h3>'+link(projectRoute(p),'stretch',p.name)+'</h3><p>'+p.summary+'</p><div class="cardinfo"><span class="c-'+p.category+'">'+icon(p.category,17)+p.category+'</span><span>'+icon('clock',16)+p.time+' min</span></div>'+
 (done?'<div class="mini">'+progressBar(done,3)+(done===3?'Complete':done+' / 3')+'</div>':'')+'</div></article>';
}
function home(){
 let next=course.find(p=>data.last===p.id && count(p)<3)||course.find(p=>count(p)<3)||course[0];
 let resume=!!data.last||points()>0;
 app.innerHTML='<section class="hero"><div class="wrap"><div class="intro"><h1>Build with <span>Python<svg aria-hidden="true" viewBox="0 0 226 16" preserveAspectRatio="none"><path d="M4 13Q94 -5 220 10Q165 6 62 13L79 9Q30 12 4 16" fill="#f6b83f"/></svg></span></h1>'+
 '<p>Bring games, art, and puzzles to life with 36 hands-on Python projects. Code right in your browser.</p><div class="row">'+link(projectRoute(next),'primary big',icon('play',16,'currentColor')+(resume?(builds()===36?'Revisit projects':'Continue building'):'Start first project'))+btn('how','secondary big',icon('book',20)+'How it works')+'</div></div></div></section>'+
 '<section class="wrap library" aria-labelledby="library"><div class="shelf"><h2 id="library">Project library <span id="total"></span></h2><div class="filters"><label class="search">'+icon('search',20)+'<input type="search" placeholder="Search projects..." aria-label="Search projects" value="'+text(query)+'"></label><label class="level">'+icon('levels')+'<select aria-label="Difficulty">'+levels.map(l=>'<option '+(level===l?'selected':'')+'>'+l+'</option>').join('')+'</select>'+icon('down',16)+'</label></div></div><div class="categories" role="group" aria-label="Project category"></div><div id="results"></div></section>';
 $('.search input').oninput=e=>{query=e.target.value;page=12;listing();};
 $('select').onchange=e=>{level=e.target.value;page=12;listing();};
 listing();
}
function listing(){
 const filtered=course.filter(p=>(cat==='All projects'||cat===p.category||cat==='Saved'&&star(p))&&(level==='All levels'||level===p.level)&&[p.name,p.skills,p.summary,p.category,p.level,...p.steps.map(s=>s.title+' '+s.skill)].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 $('.categories').innerHTML=Object.entries(cats).map(([label,i])=>'<button type="button" data-cat="'+label+'" aria-pressed="'+(cat===label)+'" class="chip c-'+i+'">'+icon(i,18)+label+'</button>').join('');
 $('#total').textContent=filtered.length;
 $('#results').innerHTML=filtered.length?'<div class="grid">'+filtered.slice(0,page).map(card).join('')+'</div>'+(filtered.length>page?'<div class="more">'+btn('more','secondary','Show more projects '+icon('down',16))+'</div>':''):'<div class="empty">'+icon(cat==='Saved'?'Saved':'search',35)+'<h3>'+(cat==='Saved'&&!data.stars.length?'No bookmarks yet':'No matching projects')+'</h3><p>'+(cat==='Saved'&&!data.stars.length?'Tap the bookmark on any project to keep it here.':'Try a different word or clear your filters.')+'</p>'+btn('clear','secondary','View all projects')+'</div>';
}
function progress(){
 const started=course.filter(p=>count(p)>0||Object.hasOwn(data.notes,p.id+'-0'));
 app.innerHTML='<section class="wrap section"><div class="shelf"><h1>My progress</h1>'+btn('profile','secondary',icon('settings')+text(data.name))+'</div><div class="stats">'+[['star',points(),'XP earned'],['projects',builds()+' / 36','Projects built'],['practice',data.drills.length+' / '+drills.length,'Challenges solved']].map(a=>'<div>'+icon(a[0],26)+'<b>'+a[1]+'</b>'+a[2]+'</div>').join('')+'</div><h2>Skill trail</h2><div class="panel tracks">'+levels.slice(1).map(l=>{let group=course.filter(p=>p.level===l), n=group.reduce((s,p)=>s+count(p),0);return '<div><b>'+l+'</b>'+progressBar(n,group.length*3)+'<span>'+n+' of '+group.length*3+' steps</span></div>';}).join('')+'</div><h2>My projects</h2>'+(started.length?'<div class="grid">'+started.map(card).join('')+'</div>':'<p>Your projects will appear here as soon as you start.</p>'+link(projectRoute(course[0]),'primary','Start Sky Lanterns'))+'</section>';
}
function showAbout(){
 modal('About PyHaven','<p>PyHaven is an independent workshop for learning Python by making small programs. Pip the red panda is your guide.</p><p>The project-based approach was inspired by <i>The Big Book of Small Python Projects</i> by Al Sweigart. The lessons, artwork and programs here are original.</p><h3>Privacy &amp; code</h3><p>Drafts, bookmarks, settings and scores stay in browser storage. Clearing browser data removes them. Use Profile to save a backup. Python runs locally in a web worker. Only run code you trust. This is a learning tool, not a secure sandbox.</p><p class="sub">Built with Pyodide, CPython, CodeMirror, Tone.js, Fredoka and Nunito. '+(window.embedded?'Open the accompanying release for license files.':'<a href="credits.html" target="_blank" rel="noopener">Open-source notices</a>')+'</p>');
}
function fromUrl(){
 return location.hash.slice(1)||(/\/projects\/(.+)\.html$/.exec(location.pathname)?.[1]?'build/'+RegExp.$1:'projects');
}
function go(r){
 if(route==='projects')homeScroll=scrollY;
 if(r===route&&r==='projects'){homeScroll=0;cat='All projects';level=levels[0];query='';}
 history.pushState({},'',url(r));render(r);
}
function render(r=fromUrl()){
 cleanup();cleanup=()=>{};dialog.close();document.body.classList.remove('focus');
 route=r;
 const p=course.find(x=>projectRoute(x)===r);
 const drill=r.split('/')[0]==='practice';
 if(p||r==='playground')studio(p);
 else if(drill)practice(r.split('/')[1]);
 else if(r==='progress')progress();
 else{route='projects';home();}
 renderHeader();
 document.title=p?p.name+' – Python '+p.category+' Project | PyHaven':route==='projects'?'PyHaven – 36 Hands-on Python Projects for Teens':(drill?'Practice':r==='progress'?'My progress':'Playground')+' | PyHaven';
 window.scrollTo(0,route==='projects'?homeScroll:0);
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act],[data-go],[data-cat]');if(!el||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const {act:a,go:r,cat:c}=el.dataset;
 if(r){e.preventDefault();go(r);return;}
 if(c){cat=c;page=12;listing();return;}
 if(a==='close')dialog.close();
 if(a==='how')how();
 if(a==='sound'){data.sound=!data.sound;save();renderHeader();ping();toast(data.sound?'Sound on':'Sound off');}
 if(a==='profile')profile();
 if(a==='about')showAbout();
 if(a==='export')download('PyHaven-progress.json',JSON.stringify({app:'PyHaven1',data}),'application/json');
 if(a==='more'){page+=12;listing();}
 if(a==='clear'){cat='All projects';level=levels[0];query='';page=12;home();}
 if(a.startsWith('star-')){
  let p=course[Number(a.slice(5))-1];if(star(p))data.stars=data.stars.filter(n=>n!==p.id);else data.stars.push(p.id);
  save();toast(star(p)?'Saved to bookmarks':'Bookmark removed');
  if(route==='projects')listing();else if(route==='progress')progress();else setBookmark(p);
 }
});
window.addEventListener('popstate',()=>render());
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>0){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
if('scrollRestoration' in history)history.scrollRestoration='manual';
render();
