'use strict';
const paths={
 learn:'<path d="m2 8 10-5 10 5-10 5zM5 10v6q7 6 14 0v-6m3-2v7"/>',
 videos:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
 docs:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14"/>',
 lab:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 play:'<path d="M5 4q0-2 2-1l14 8q1.5 1 0 2L7 21q-2 1-2-1z" fill="currentColor" stroke="none"/>',
 down:'<path d="m6 9 6 6 6-6"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 bolt:'<path d="m14 2-11 12h8l-1 8 11-13h-8Z" stroke="#ec9202" fill="#ffc525" stroke-width="1.7"/>',
 check:'<path d="m5 12 4 4 10-10" stroke-width="3"/>',
 badge:'<path d="m7 14-2 8 7-4 7 4-2-8"/><circle cx="12" cy="9" r="7"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4q0-1-1-1H5Q3 3 3 5v9q0 1 1 1h1"/>',
 yt:'<rect x="1" y="4.4" width="22" height="15.2" rx="4.2" fill="#ff2736" stroke="none"/><path d="M10 8.5v7l6-3.5z" stroke="none" fill="white"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4"/>',
 flag:'<path d="M5 22V4c5-5 9 5 15 0v10c-6 5-10-5-15 0"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.2"/>'
};
const icon=(key,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
const $=s=>document.querySelector(s);
const main=$('main'), pop=$('#pop');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key='blocksmith-v1';
let state={done:[],steps:{},last:0,code:{},solved:[]},memoryOnly=false;
try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved?.done))Object.assign(state,saved)}catch{memoryOnly=true}
let timer;
function tell(msg){clearTimeout(timer);$('#status').textContent=msg;timer=setTimeout(()=>$('#status').textContent='',3100)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{memoryOnly=true}
 if(memoryOnly)tell('Browser storage is off. Progress lasts for this tab.');
}
const done=i=>state.done.includes(i);
const count=g=>g.items.filter(l=>done(l.id)).length;
const badges=()=>units.filter(g=>count(g)===g.items.length).length;
const next=()=>lessons.find(l=>!done(l.id)&&l.id>=state.last)||lessons.find(l=>!done(l.id))||lessons.at(-1);
let expanded=new Set([next().unit]),current,filter='all',lastPath='';
const nav={learn:'Learn',videos:'Video library',docs:'Studio docs',lab:'Code lab'};
const docLink=l=>'https://create.roblox.com/docs/'+l.path;
const pic=i=>`<span class="pic${i?'':' hat'}" aria-hidden="true" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*50}%"></span>`;
function renderHeader(page){
 $('nav').innerHTML=Object.entries(nav).map(([k,t])=>`<a href="#${k}" ${page===k?'aria-current="page"':''}>${icon(k,21)}<span>${t}</span></a>`).join('');
 $('#account').innerHTML=`<button data-action="progress" class="points" title="View progress">${icon('bolt',23)} ${state.done.length*25} XP</button><span class="vline"></span><button data-action="profile" class="profile" aria-label="Builder profile and family guide"><span class="face"></span>${icon('down',17)}</button>`;
}
function stats(l){return `<span class="meta">${icon('clock',18)} ${l.minutes} min <i></i> ${icon('bolt',20)} ${done(l.id)?'Earned':'+'}25 XP</span>`}
function lessonBtn(l,txt){return `<a class="primary" href="#lesson/${l.id+1}">${icon('play',19)}${txt}</a>`}
function home(){
 const l=next(),all=state.done.length===lessons.length;
 main.innerHTML=`<section class="hero"><div class="hero-art"></div><div class="herotext">
 <div class="kicker">${icon(all?'badge':'learn',18)}${all?'COURSE COMPLETE':'UNIT '+(l.unit+1)+' <b>•</b> LESSON '+l.num}</div>
 <h1>${all?'You did it, builder!':l.title}</h1><p>${all?'All nine badges are yours. Keep building your next game.':l.goal}</p>
 <div class="row heroactions">${all?'<button data-action="progress" class="primary">View badges</button>':lessonBtn(l,state.steps[l.id]||state.done.length?'Continue lesson':'Start lesson')+stats(l)}</div>
 </div></section>
 <div class="columns"><section class="path"><div class="sectionhead"><h2>Learning path</h2><span>${units.length} units <b>·</b> ${lessons.length} lessons</span></div>
 <div id="units">${units.map(groupView).join('')}</div></section>
 <aside>${progressBox()}
 <section class="card side media-box"><div class="row between"><h2>Featured video</h2>${icon('yt',27)}</div>
 ${thumb(videos[l.vid])}<button class="vidtitle" data-action="watch" data-id="${l.vid}">${videos[l.vid].title}</button><p class="sub">${videos[l.vid].author}</p></section>
 <section class="card side"><h2>Quick links</h2>
 <a class="quick" href="https://create.roblox.com/docs/studio/setup" target="_blank" rel="noopener noreferrer">${icon('file')}Get Roblox Studio</a>
 <a class="quick" href="#lesson/36">${icon('flag')}Sky Steps project</a>
 <button data-action="family" class="quick">${icon('info')}Family guide</button></section></aside></div>`;
}
function groupView(g){
 const open=expanded.has(g.id),n=count(g);
 return `<article class="card unit ${open?'open':''}" id="u${g.id}"><button class="unit-head" aria-expanded="${open}" aria-controls="list${g.id}" data-action="expand" data-id="${g.id}">
 ${pic(g.id)}<span class="unit-name"><span class="eyebrow">UNIT ${g.id+1}</span><strong>${g.title}</strong></span>
 <span class="unit-count">${n===5?icon('check',17):''}${n} / 5 <span>lessons</span></span><span class="chev">${icon('down',21)}</span></button>
 <div class="items" id="list${g.id}" ${open?'':'hidden'}>${g.items.map(l=>{
 const active=next().id===l.id&&!done(l.id);
 return `<a class="item ${active?'next':done(l.id)?'done':''}" href="#lesson/${l.id+1}">
 <span class="num">${done(l.id)?icon('check',18):active?icon('play',15):l.num}</span><span class="topic">${l.title}</span>
 <span class="kind" title="${l.code?'Coding activity':'Video and guide'}">${icon(l.code?'lab':'videos',18)}</span><span class="time">${l.minutes} min</span></a>`}).join('')}</div></article>`
}
function progressBox(){
 const n=state.done.length,p=Math.round(n/lessons.length*100);
 return `<section class="card side progress"><div class="row between"><h2>Your progress</h2><button class="text" data-action="progress">View all</button></div>
 <div class="row overall"><div class="ring" style="--p:${p}%"><strong>${p}%</strong></div>
 <div><strong>${n} of ${lessons.length} lessons</strong><p class="sub">${n===45?'All lessons complete':n===0?'Let’s get started!':(5-(n%5))*25+' XP to level '+(2+Math.floor(n/5))}</p></div></div>
 <div class="totals"><button data-action="progress">${icon('bolt',21)}Level ${Math.floor(n/5)+1}</button><button data-action="progress">${icon('badge',21)}${badges()} ${badges()===1?'badge':'badges'}</button></div></section>`;
}
function thumb(v,mode='watch'){
 const tile=Object.keys(videos).indexOf(v.key)-1;
 const art=tile<0?'--x:0%;--y:0%':'--x:'+((tile%5*103+1.5)/4.15)+'%;--y:'+[0.8,26.6,51.8,75.15,99.2][Math.floor(tile/5)]+'%';
 return `<button class="thumb ${tile<0?'':'custom'}" data-action="${mode}" data-id="${v.key}" style="${art}" aria-label="Play ${v.title} on YouTube"><span>${icon('play',24)}</span></button>`;
}
function player(v,load=false){
 const url='https://www.youtube.com/watch?v='+v.id;
 return `<div class="player">${load?`<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&amp;rel=0&amp;playsinline=1" title="${v.title}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`:thumb(v,'play')}
 <div class="row between by"><span>${icon('yt',22)} ${v.author}</span><a class="text" target="_blank" rel="noopener" href="${url}">Open on YouTube</a></div>
 <p class="small">${location.protocol==='file:'?'On a local file, select Open on YouTube if the player is blocked.':load?'If playback is blocked, use Open on YouTube.':'Press play to load the YouTube player.'}</p></div>`;
}
function show(title,content,big=false){
 pop.className=big?'big':'';
 pop.innerHTML=`<div class="row between modalhead"><h2 id="dialog-title">${title}</h2><button autofocus data-action="close" aria-label="Close" class="close">${icon('close')}</button></div>${content}`;
 if(!pop.open)pop.showModal();pop.scrollTop=0;
}
pop.onclose=()=>pop.replaceChildren();
pop.onclick=e=>{if(e.target===pop){let r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()}};
function progress(){
 show('Your progress',`<p>${state.done.length} of 45 lessons · ${state.done.length*25} XP · ${state.solved.length} of 7 coding challenges</p>
 <p class="small">Earn 25 XP for each lesson. Finish all five lessons in a unit to earn its badge.</p>
 <div class="badges">${units.map(g=>`<a href="#unit/${g.id+1}" class="badge ${count(g)===5?'earned':''}">${pic(g.id)}<strong>${g.badge}</strong><span>${count(g)===5?'Earned':count(g)+' / 5'}</span></a>`).join('')}</div>
 <p class="small">${memoryOnly?'Browser storage is off. Keep this tab open.':'Progress is saved in this browser on this device.'}</p>`)
}
function family(){
 show('Family guide',`<div class="reading">
 <h3>One lesson at a time</h3><p>Allow 10–20 minutes for the activity, plus any video time. Use a Windows PC or Mac for Roblox Studio. Sit together for installation, account setup and online resources. Check the <a class="text" href="https://create.roblox.com/docs/studio/setup" target="_blank" rel="noopener noreferrer">official setup guide</a>.</p>
 <h3>Build and explain</h3><p>Start with IslandLab in units 1–7. Make a separate Sky Steps project in unit 8. Ask your learner to predict a result, test it, then explain one change. Progress is based on the learner’s checklist and quiz. Blocksmith cannot see Studio.</p>
 <h3>Stay in control</h3><p>Keep games private. No spending, public sharing, or chat is needed. Review privacy settings together. Use your own parts and code. Skip unknown plug-ins, model scripts and invitations.</p>
 <h3>Videos and saving</h3><p>Videos are optional. YouTube loads only on request and may show ads, outside links or suggestions. Some tutorials use older menus. Use the written steps and Creator Hub when they differ.</p><p>This app saves lesson checks, lab drafts and XP only in this browser. Clearing site data removes them. Save your .rbxl project separately in Studio.</p></div>`)
}
