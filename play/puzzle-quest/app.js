"use strict";
const $=q=>document.querySelector(q), main=$('main'),modal=$('dialog');
const icons={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 heart:'M12 21C0 13 0 7 4 4.5 7 3 10 4 12 7c2-3 5-4 8-2.5C24 7 24 13 12 21Z',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 trophy:'M7 3h10v6c0 9-10 9-10 0V3M7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-5 1h10',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-10q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5',
 settings:'M10 2h4l.7 2.5 2 .8L19 4l2 3-1.4 2.3.7 1.6L22 12l-1 3.5-2.6.3-.9 1.6.5 2.5-3.5 1.7L13 20h-2l-1.8 1.6L6 20l.5-2.6-1-1.6-2.5-.3L2 12l1.7-1.1.7-1.6L3 7l2-3 2.3 1.3 2-.8ZM15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0',
 dice:'M8 3l11 3q3 .8 2 4l-3 10q-.6 2-3.6 1.2L4 18q-2-.5-1.3-3.4L5 5q.6-2.7 3-2Zm.5 4.6h.1m7.6 2.1h.1M12 12h.1m-3.7 2.7h.1m6.2 1.7h.1',
 sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 down:'M6 9l6 6 6-6',right:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',play:'M7 4l12 8-12 8Z',
 puzzle:'M4 4h6a3 3 0 1 1 5 0h5v6a3 3 0 1 0 0 5v5h-6a3 3 0 1 0-5 0H4v-6a3 3 0 1 1 0-5Z',
 close:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',undo:'M9 5 3 11l6 6m-6-6h11q7 0 7 8',
 reset:'M4 9a9 9 0 1 1 1 9M4 3v6h6',hint:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 3h4',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
const ico=(name,size=22)=>`<svg class="ico ${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="${name==='play'?'currentColor':name==='star'?'#ffcc36':'none'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.25"><path d="${icons[name]}"/></svg>`;
const btn=(k,label,cls='',aria='',disabled=false)=>`<button data-act="${k}" class="${cls}" ${aria?'aria-label="'+aria+'" title="'+aria+'"':''} ${disabled?'disabled':''}>${label}</button>`;
const key='learnfun-puzzle-quest-v1';
let profile={stars:{},attempts:{},saved:[],sound:true,reduced:false,work:{}},persist=true;
try{Object.assign(profile,JSON.parse(localStorage.getItem(key))||{})}catch{persist=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(profile))}
 catch{if(persist)toast('Storage unavailable. Progress will last for this tab.');persist=false}
}
let timer,audio;
function toast(message){
 const el=$('#notice');el.textContent=message;el.classList.add('open');
 clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('open'),2500);
}
function tone(win=false){
 if(!profile.sound||!window.AudioContext)return;
 try{
  audio??=new AudioContext(); if(audio.state==='suspended')audio.resume();
  (win?[523,659,784,1047]:[587]).forEach((hz,i)=>{
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.09;
   o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.009);
   g.gain.exponentialRampToValueAtTime(.0001,t+(win?.34:.12));
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.38);
  });
 }catch{}
}
const bookOf=id=>books.find(b=>b.id===id);
const style=b=>`--accent:${b.color};--x:${books.indexOf(b)%2*100}%;--y:${Math.floor(books.indexOf(b)/2)*50}%`;
const art=(b,cls='')=>`<div class="art ${cls}" aria-hidden="true" style="${style(b)}"><i></i></div>`;
const pages=b=>b.chapters.length*perChapter;
const ref=(b,c,n)=>b.id+'/'+c+'/'+n;
const chapter=(b,c)=>'Chapter '+((b.first||1)+c);
const won=(b,c,n)=>profile.stars[ref(b,c,n)];
const done=(b,c)=>Object.keys(profile.stars).filter(k=>k.startsWith(b.id+'/'+(c==null?'':c+'/'))).length;
const link=(b,c,n)=>'#play/'+ref(b,c,n);
function resume(b,c){
 const last=profile.work[b.id];
 if(last&&(c==null||last.c===c)&&!won(b,last.c,last.n))return link(b,last.c,last.n);
 for(let i=c??0;i<(c==null?b.chapters.length:c+1);i++)for(let j=0;j<perChapter;j++)if(!won(b,i,j))return link(b,i,j);
 return link(b,c??0,0);
}
const count=()=>Object.keys(profile.stars).length;
const meter=(v,m)=>`<span class="meter" aria-hidden="true"><i style="width:${v/m*100}%"></i></span>`;
let age=0,view='',game=null;
function header(){
 document.body.classList.toggle('reduce',profile.reduced);
 $('header').innerHTML=`<div class="wrap bar">
  <a class="logo" href="#library"><img src="/play/logic-lagoon/assets/mark.svg" alt="">Learn<span>Fun</span></a>
  <nav aria-label="Book menu">${[['library','book','Library'],['saved','heart','Saved'],['progress','trophy','My progress']].map(([k,i,t])=>`<a href="#${k}" ${view===k||k==='library'&&['book','play'].includes(view)?'aria-current="page"':''}>${ico(i)}${t}</a>`).join('')}</nav>
  <div class="extras"><a class="stars" href="#progress" aria-label="${count()} stars">${ico('star',25)} ${count()}</a>
  ${btn('sound',ico(profile.sound?'sound':'mute'),'round',profile.sound?'Mute sounds':'Turn sounds on')}
  ${btn('settings',ico('settings'),'round','Settings')}</div></div>`;
}
const fav=b=>btn('save/'+b.id,ico('heart',21),'round favorite '+(profile.saved.includes(b.id)?'liked':''),(profile.saved.includes(b.id)?'Unsave ':'Save ')+b.name);
const stats=b=>`<div class="stats">${ico('book',17)} ${b.chapters.length} chapters <i></i> ${ico('puzzle',16)} ${pages(b)} puzzles</div>`;
function card(b){
 return `<article class="card panel" style="${style(b)}"><a href="#book/${b.id}">
  <div class="cover">${art(b)}<span class="age">Ages ${b.ages.join('–')}</span></div>
  <div class="copy"><h3>${b.name}</h3><span class="playdisc">${ico('play',21)}</span>
  <p>Topics from ${b.title}</p>${done(b)?meter(done(b),pages(b))+note(done(b)+' of '+pages(b)+' solved'):stats(b)}</div></a>${fav(b)}</article>`;
}
function library(){
 const saved=view==='saved',list=books.filter(b=>(!saved||profile.saved.includes(b.id))&&(!age||age>=b.ages[0]&&age<=b.ages[1]));
 const last=bookOf(profile.last);
 main.innerHTML=`${saved?'':`<section class="hero panel"><div class="sky"></div><div class="hero-content">
  <h1>Puzzle <em>Quest</em></h1><p>6 interactive books. 1,032 puzzles.</p>
  <div class="buttons">${last?`<a class="primary" href="${resume(last)}">${ico('play',19)} Continue</a>`:''}${btn('random',ico('dice',26)+(last?'':'Surprise me'),last?'round dice-only':'primary','Surprise me')}</div></div></section>`}
  <div class="section-title"><h2>${saved?'Saved books':'Choose a book'}<i class="rays"></i></h2>
  <label class="filter">${ico('sliders',19)}<select aria-label="Filter by age" id="age">${[0,...seq(8,i=>9+i)].map(a=>`<option value="${a}" ${age===a?'selected':''}>${a?'Age '+a:'All ages'}</option>`).join('')}</select>${ico('down',17)}</label></div>
  ${list.length?`<div class="cards">${list.map(card).join('')}</div>`:`<section class="blank panel">${ico('heart',40)}<h3>${age?'No saved books for this age':'Save your favourites'}</h3><p>Tap the heart on a book to keep it here.</p><a class="primary" href="#library">Explore books</a></section>`}`;
}
function openBook(b){
 main.innerHTML=`<a class="back" href="#library">${ico('back')} Library</a><section class="feature panel" style="${style(b)}">${art(b)}
  <div><p class="eyebrow">Topics from ${b.title} · Ages ${b.ages.join('–')}</p><h1>${b.name}</h1><p>${b.intro}</p>
  <div class="buttons"><a class="primary" href="${resume(b)}">${ico('play',19)} ${profile.work[b.id]?'Continue':'Start playing'}</a>${btn('source/'+b.id,ico('info',18)+' About the book','plain')}</div></div></section>
  <div class="section-title"><h2>Chapters</h2><b>${done(b)} / ${pages(b)} solved</b></div>
  <section class="chapters" style="${style(b)}">${b.chapters.map(([id,name],c)=>`<div class="panel chapter">
  <a href="${resume(b,c)}"><strong>${(b.first||1)+c}</strong><div><h3>${name}</h3><p>${activities[id](0,0,0).name} · ${done(b,c)}/24 solved</p></div>${ico('play',20)}</a>
  ${btn('pick/'+b.id+'/'+c,ico('grid',19),'round','Choose a puzzle in '+name)}</div>`).join('')}</section>`;
}
function progress(){
 const assisted=Object.values(profile.stars).filter(x=>x==='guided').length;
 main.innerHTML=`<div class="section-title"><h1>My progress</h1></div><section class="panel summary">
 ${ico('star',48)}<div><h2>${count()} of ${totalPuzzles.toLocaleString('en-US')} puzzles solved</h2><p>${count()-assisted} independently · ${assisted} with help</p></div></section>
 <p class="legend">Hints and worked solutions count as help. Replaying a puzzle independently can upgrade its star. ${persist?'Progress is saved in this browser.':'Progress is temporary on this device.'}</p>
 <section class="chapters">${books.map(b=>`<a href="#book/${b.id}" style="${style(b)}" class="report panel">${art(b)}<div><h3>${b.name}</h3>${meter(done(b),pages(b))}<p>${done(b)} / ${pages(b)} solved</p></div>${ico('right')}</a>`).join('')}</section>`;
}
function dialog(title,content){
 modal.innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${title}</h2>${btn('close',ico('close'),'round','Close')}</div>${content}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function picker(b,c){
 dialog(b.chapters[c][1],`<p>${b.name} · ${chapter(b,c)}</p>`+rounds.map((x,r)=>`<h3>${x}</h3><div class="numbers">${times(8,i=>{
   const n=8*r+i;
   return `<a href="${link(b,c,n)}" class="${won(b,c,n)?'finished':''}" ${game?.id===ref(b,c,n)?'aria-current="page"':''}>${n+1}${won(b,c,n)?ico('star',16):''}</a>`;
 })}</div>`).join(''));
}
function settings(){
 dialog('Settings',`<label class="setting">Puzzle sounds <input type="checkbox" data-setting="sound" ${profile.sound?'checked':''}></label><label class="setting">Reduce motion <input type="checkbox" data-setting="reduced" ${profile.reduced?'checked':''}></label><p>Device motion preferences also apply. ${persist?'Stars and your last board in each book stay in this browser.':'Storage is unavailable. Keep this tab open to keep progress.'}</p>${btn('credits','Books &amp; credits','plain')}`);
}
function sources(b){
 dialog(b?b.title:'Books & credits',`<p>These are LearnFun’s own puzzles on the topics of each book, in the same order. LearnFun is not connected with the books, their authors or their publishers. The challenges, stories and illustrations are original. Age ranges are suggested starting points.</p>`+(b?[b]:books).map(v=>`<div class="credit"><h3>${v.title}</h3><b>${v.author}</b><p>${v.intro}</p><a href="${v.url}" target="_blank" rel="noopener">Source book ↗</a>　<a href="${v.contents}" target="_blank" rel="noopener">Contents ↗</a></div>`).join('')+'<p>Artwork generated with ImageGen. Type set in Lilita One and Nunito.</p>');
}
