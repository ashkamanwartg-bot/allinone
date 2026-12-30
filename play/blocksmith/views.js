'use strict';
function crumbs(l){return `<div class="crumbs"><a href="#learn">Learning path</a> / <a href="#unit/${l.unit+1}">Unit ${l.unit+1}</a> / Lesson ${l.num}</div>`}
function lessonView(l){
 current=l;state.last=l.id;expanded.add(l.unit);save();
 const v=videos[l.vid],checked=state.steps[l.id]||[];
 main.innerHTML=crumbs(l)+`<div class="lesson-title"><div><h1>${l.title}</h1><p>${l.goal}</p></div>${stats(l)}</div>
 <div class="columns detail"><div class="stack">
 <section class="card pad"><div class="row smallhead">${pic(l.unit)}<h2>${units[l.unit].title}</h2></div>
 <p class="concept">${l.idea}</p><h3>${l.id===28?'Try it in Code lab':l.id>=42?'Try it together':'Try it in Studio'}</h3><p class="small">Check off each step as you go.</p>
 <div class="tasks">${l.steps.map((t,i)=>`<label><input type="checkbox" data-step="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('')}</div>
 ${l.code?`<div class="codeblock"><div class="row between"><strong>${l.id===26?'Luau · two separate scripts':l.id===40?'Luau · find the bug':'Luau'}</strong><button data-action="copy">${icon('copy',16)}Copy code</button></div><pre tabindex="0"><code>${esc(l.code)}</code></pre></div>`:''}
 ${l.lab>=0?`<a class="secondary" href="#lab/${l.lab+1}/${l.id+1}">${icon('lab')}Practise in Code lab</a>`:''}</section>
 <section class="card pad" id="check"><h2>Quick check</h2><p>${l.question}</p>
 <div class="answers">${[0,1,2].map((i)=>((i+[2,0,1,1,2,1,0][l.id%7])%3)).map((j,k)=>`<button data-action="answer" data-id="${j}"><b>${String.fromCharCode(65+k)}</b>${l.choices[j]}</button>`).join('')}</div>
 <div id="feedback" role="status"></div><div id="finish"></div></section>
 </div>
 <aside><section class="card side"><h2>Watch the tutorial</h2>${player(v)}<h3>${v.title}</h3><p class="prompt">${v.look}</p></section>
 <section class="card side docbox"><div class="row">${icon('docs',23)}<h2>Roblox Creator Hub</h2></div><p>${l.doc}</p><a target="_blank" rel="noopener noreferrer" class="secondary" href="${docLink(l)}">Read official guide</a></section>
 <section class="card side unitlist"><h3>In this unit</h3>${units[l.unit].items.map(k=>`<a href="#lesson/${k.id+1}" class="${k.id===l.id?'here':''}">${done(k.id)?icon('check',17):k.num} ${k.title}</a>`).join('')}</section></aside></div>`;
 updateFinish();
}
function updateFinish(){
 let l=current,remaining=3-(state.steps[l.id]?.length||0),passed=$('.answers .correct');
 $('#finish').innerHTML=done(l.id)?`<div class="row between"><strong class="good">${icon('check')} Lesson complete</strong>${state.done.length===45?'<button class="primary" data-action="progress">See badges</button>':lessonBtn(next(),'Next lesson')}</div>`:
 `<div class="row between"><span class="small">${remaining?remaining+' step'+(remaining===1?'':'s')+' left to check off':passed?'Ready to earn 25 XP!':'Answer the question to finish.'}</span><button class="primary" data-action="finish" ${remaining||!passed?'disabled':''}>Finish lesson</button></div>`;
}
function finishLesson(){
 const l=current;
 if(done(l.id)||state.steps[l.id]?.length!==3||!$('.answers .correct'))return;
 state.done.push(l.id);save();renderHeader('learn');updateFinish();
 const g=units[l.unit],all=state.done.length===45;
 show(all?'Course complete!':count(g)===5?'Unit complete!':'Lesson complete!',`<div class="celebrate">${pic(count(g)===5?g.id:3)}<h2>+25 XP</h2>
 <p>${count(g)===5?'You earned the '+g.badge+' badge!':l.title+' is complete.'}</p>
 ${all?'<p>You finished all 45 lessons. Show someone how Sky Steps works!</p><button data-action="progress" class="primary">See my badges</button>':`<p class="small">Up next · ${next().title}</p>${lessonBtn(next(),'Next lesson')}`}
 <a class="text" href="#learn">Back to learning path</a></div>`);
}
function library(page){
 const videoMode=page==='videos';
 main.innerHTML=`<div class="pagehead"><h1>${nav[page]}</h1><p>${videoMode?'Watch a tutorial, then try it in a lesson.':'Find a topic and open the official Roblox Creator Hub guide.'}</p></div>
 <div class="tools"><label>${icon('search')}<input type="search" placeholder="Search ${videoMode?'videos':'guides'}" aria-label="Search ${videoMode?'videos':'guides'}"></label><label><select aria-label="Filter by unit"><option value="all">All units</option>${units.map(g=>`<option value="${g.id}">${g.id+1}. ${g.title}</option>`).join('')}</select>${icon('down',18)}</label></div>
 <div class="catalog ${videoMode?'':'guides'}" id="results"></div>`;
 const refresh=()=>{
 const q=$('input[type=search]').value.toLowerCase().trim(); filter=$('select').value;
 const records=new Map();
 for (const l of lessons){
  const v=videos[l.vid],id=videoMode?l.vid:l.path;
  if(filter!=='all'&&l.unit!==Number(filter))continue;
  if(![l.title,l.goal,units[l.unit].title,l.doc,...(videoMode?[v.title,v.author,v.look]:[l.idea,l.path])].join(' ').toLowerCase().includes(q))continue;
  if(!records.has(id))records.set(id,l);
 }
 $('#results').innerHTML=[...records.values()].map(l=>{
 const v=videos[l.vid];
 return videoMode?`<article class="card video-card">${thumb(v)}<div><button class="vidtitle" data-action="watch" data-id="${l.vid}">${v.title}</button><p class="sub">${v.author}</p><a class="text" href="#lesson/${l.id+1}">${icon('learn',17)}${l.title}</a></div></article>`:
 `<article class="card guide">${pic(l.unit)}<div><a class="vidtitle" target="_blank" rel="noopener noreferrer" href="${docLink(l)}">${l.doc}</a><p>${l.idea}</p>
 <div class="row"><a class="text" target="_blank" rel="noopener noreferrer" href="${docLink(l)}">${icon('docs',17)}Read guide</a><a href="#lesson/${l.id+1}" class="text">Lesson ${l.id+1}</a></div></div></article>`
 }).join('')||'<p class="empty">No matches. Try another word or select All units.</p>';
 };
 $('select').onchange=refresh;$('input[type=search]').oninput=refresh;refresh();
}
let labId=0;
function labView(index,back){
 labId=index;const [title,task,code,target,hint]=labs[index];
 main.innerHTML=`${back?`<div class="crumbs"><a href="#lesson/${back.id+1}">Return to ${back.title}</a></div>`:''}
 <div class="pagehead"><h1>Code lab</h1><p>Try seven short Luau challenges. Run your code and compare the output.</p></div>
 <div class="columns lab"><section class="card pad"><div class="eyebrow">CHALLENGE ${index+1} OF 7</div><h2>${title}</h2><p>${task}</p>
 <div class="codeblock"><div class="row between"><strong>Luau practice</strong><button data-action="reset">Reset code</button></div><textarea aria-label="Your Luau code" maxlength="4000" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea></div>
 <div class="row editorbuttons"><button class="primary" data-action="run">${icon('play',18)} Run code</button><button class="text" data-action="hint">Show hint</button></div>
 <div class="note" id="hint" hidden>${hint}</div>
 <div class="outputs"><div><h3>Target</h3><pre>${esc(target)}</pre></div><div><h3>Your output</h3><pre id="output" aria-live="polite">Run code to start</pre></div></div>
 <div id="result" role="status"></div></section>
 <aside><section class="card side unitlist"><h2>Challenges</h2>${labs.map(([name],i)=>`<a data-lab="${i}" class="${index===i?'here':''}" href="#lab/${i+1}${back?'/'+(back.id+1):''}"><span>${state.solved.includes(i)?icon('check',17):i+1}</span> ${name}</a>`).join('')}</section>
 <section class="card side"><h3>What can I run?</h3><p class="prompt">This practice runner supports print, numbers, strings, booleans, variables, if / else, counting loops, simple functions and lists. Use Roblox Studio for full Luau, game objects, events and services.</p></section></aside></div>`;
 const edit=$('textarea');edit.value=state.code[index]??code;
 edit.oninput=()=>{state.code[index]=edit.value;save();$('#result').textContent='';$('#output').textContent='Run to update'};
 edit.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter')runLab()};
}
function runLab(){
 const code=$('textarea').value,out=$('#output'),msg=$('#result');msg.className='';
 try{
 const output=runLuau(code);out.textContent=output||'(no output)';
 if(output===labs[labId][3]){
  if(!state.solved.includes(labId)){state.solved.push(labId);save()}
  $('[data-lab="'+labId+'"] span').innerHTML=icon('check',17);
  const back=Number(location.hash.split('/')[2]);
  msg.className='good';msg.innerHTML=`Output matches! ${lessons[back-1]?`<a class="text" href="#lesson/${back}">Return to lesson</a>`:labId<6?`<a class="text" href="#lab/${labId+2}">Next challenge</a>`:'<a class="text" href="#learn">Back to learning path</a>'}`
 }else msg.textContent='Compare the two outputs and try another change.';
 }catch(e){out.textContent=e.message;msg.textContent='Check the line above or use the hint.'}
}
function route(){
 if(pop.open)pop.close();
 const [page,n,b]=location.hash.slice(1).split('/'),l=lessons[Number(n)-1];
 const path=page==='lesson'&&l?'lesson':Object.hasOwn(nav,page)?page:'learn';
 renderHeader(path==='lesson'?'learn':path);
 if(path==='lesson')lessonView(l);
 else if(path==='videos'||path==='docs')library(path);
 else if(path==='lab')labView(labs[Number(n)-1]?Number(n)-1:0,lessons[Number(b)-1]);
 else{
  if(page==='unit'&&units[Number(n)-1])expanded.add(Number(n)-1);
  else if(lastPath)expanded.add(next().unit);
  home();
 }
 document.title=(path==='lesson'?l.title:nav[path])+' | Blocksmith · Roblox Studio';
 main.focus({preventScroll:true});window.scrollTo(0,0);
 if(page==='unit'&&units[Number(n)-1])$('#u'+(Number(n)-1)).scrollIntoView({block:'start'});
 lastPath=path;
}
document.addEventListener('change',e=>{
 const c=e.target;if(!c.matches('[data-step]'))return;
 const steps=new Set(state.steps[current.id]||[]),i=Number(c.dataset.step);
 if(c.checked)steps.add(i);else steps.delete(i);
 state.steps[current.id]=[...steps];save();updateFinish();
});
document.addEventListener('click',async e=>{
 const a=e.target.closest('a');
 if(a&&a.hash&&a.hash===location.hash&&a.origin===location.origin){e.preventDefault();route();return}
 const btn=e.target.closest('[data-action]');if(!btn)return;
 const {action,id}=btn.dataset,idx=Number(id);
 switch(action){
 case 'close':pop.close();break;
 case 'family':family();break;
 case 'profile':show('Builder profile',`<div class="row profileline"><span class="face"></span><div><strong>Level ${Math.floor(state.done.length/5)+1} builder</strong><p class="sub">${state.done.length*25} XP · ${badges()} badges</p></div></div>
 <button data-action="progress" class="quick">${icon('badge')}Your progress</button><button data-action="family" class="quick">${icon('info')}Family guide</button>`);break;
 case 'progress':progress();break;
 case 'watch':{
 const v=videos[id];show(v.title,player(v,true)+`<p>${v.look}</p><div class="unitlist"><h3>Related lessons</h3>${lessons.filter(l=>l.vid===id).map(l=>`<a href="#lesson/${l.id+1}">${icon('learn')} ${l.title}</a>`).join('')}</div>`,true);break}
 case 'play':btn.closest('.player').outerHTML=player(videos[id],true);break;
 case 'expand':{
 const open=expanded.has(idx);if(open)expanded.delete(idx);else expanded.add(idx);
 btn.setAttribute('aria-expanded',String(!open));btn.parentNode.classList.toggle('open',!open);$('#list'+id).hidden=open;break;}
 case 'answer':{
 const f=$('#feedback');
 document.querySelectorAll('.answers button').forEach(x=>x.className='');
 btn.className=idx===0?'correct':'wrong';f.className=idx===0?'good':'again';
 f.textContent=idx===0?'That’s right! '+current.why:'Try again. '+current.why;
 updateFinish();break}
 case 'finish':finishLesson();break;
 case 'copy':{
 const code=$('code');
 try{await navigator.clipboard.writeText(code.textContent);tell('Code copied')}
 catch{const range=document.createRange();range.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(range);tell(document.execCommand('copy')?'Code copied':'Code selected. Use Ctrl+C or ⌘C.')}break}
 case 'run':runLab();break;
 case 'reset':$('textarea').value=labs[labId][2];$('textarea').oninput();$('textarea').focus();break;
 case 'hint':$('#hint').hidden=!$('#hint').hidden;btn.textContent=$('#hint').hidden?'Show hint':'Hide hint';break;
 }
});
window.addEventListener('hashchange',route);route();
