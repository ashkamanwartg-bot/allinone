import {dossier,short,cast} from './cases.js'
import {skyline,badge,faceCard} from './scenery.js'
import {phrase,advice,fits} from './logic.js'
const $=q=>document.querySelector(q),root=$('#desk'),modal=$('#popup')
const limit=80,brand='LearnFun Live',key='lf.gatelog.1.'
let ram={},volatile=false
function get(k){
 try{return JSON.parse(localStorage.getItem(key+k))??ram[k]}catch{volatile=true;return ram[k]}
}
function save(k,v){
 ram[k]=v
 try{localStorage.setItem(key+k,JSON.stringify(v))}catch{volatile=true}
}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
const num=x=>String(x+1).padStart(3,'0')
let g,s,page=0,sel=0,historyStack=[],future=[],msg='',last=get('active'),solved=new Set(Array.isArray(get('solved'))?get('solved').filter(i=>Number.isInteger(i)&&i>=0&&i<limit):[])
const button=(act,label,c='',i='',attrs='')=>`<button class="${c}" data-act="${act}" data-i="${i}" ${attrs}>${label}</button>`
function start(id){
 if(!Number.isInteger(id)||id<0||id>=limit)id=0
 g=dossier(id);const raw=get(id)
 const healthy=raw&&Array.isArray(raw.picks)&&raw.picks.length===2*g.n&&raw.picks.every(n=>Number.isInteger(n)&&n>=-1&&n<g.n)&&Array.isArray(raw.used)&&typeof raw.note==='string'
 s=healthy?raw:{picks:g.answer.map(()=>-1),used:[],note:'',closed:false}
 if(!g.answer.every((x,i)=>x===s.picks[i]))s.closed=false
 historyStack=[];future=[];page=Math.floor(id/10);msg='';save('active',id);draw();window.scrollTo(0,0)
}
function open(title,body){
 modal.innerHTML=`<div class="dialogTop"><h2>${title}</h2>${button('dismiss','×','circle','','aria-label="Close"')}</div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function choice(i){
 return i<0?'<span class="plus">+</span> Choose':i<g.n?faceCard(cast.indexOf(g.people[i]))+g.people[i]:badge(g.tokens[i-g.n])+g.tokens[i-g.n]
}
function renderRow(t){
 const pair=[s.picks.indexOf(t),s.picks.indexOf(t,g.n)]
 return `<div class="row ${t===g.target?'target':''}"><div class="time">${g.times[t]}${t===g.target?'<small>EVENT</small>':''}</div>${pair.map((i,k)=>button('slot',choice(i),'slot '+(i<0?'empty':''),t+k*g.n,`aria-label="${g.times[t]} ${k?'ticket':'traveler'} ${i<0?'unassigned':g.labels[i]}"`)).join('')}</div>`
}
function draw(){
 const ready=!s.picks.includes(-1)
 root.innerHTML=`<header><div class="word"><span class="rail">◆</span> MIDNIGHT LINE <span class="by">/ &nbsp; LearnFun Live</span></div><nav>${button('cases','Casebook <b>'+solved.size+' / '+limit+'</b>')}${button('help','?','circle','','aria-label="How to play"')}</nav></header>
 <section class="panorama"><div class="land">${skyline(g.id)}</div><div class="case"><div class="label">CASE ${num(g.id)} &nbsp; / &nbsp; ${g.place} STATION </div>
 <h1>${g.title}</h1><p>${g.setting} ${g.event}</p></div></section>
 <section class="spread"><article class="clues"><div class="cap"><h2>Field notes</h2>${button('notes','Notebook'+(s.note?' •':''),'outline')}</div>
 <p class="task">Find the traveler and ticket scanned at <strong>${g.times[g.target]} p.m.</strong></p>
 <div class="list">${g.clues.map((c,i)=>button('clue','<span>'+(s.used.includes(i)?'✓':i+1)+'</span><span>'+phrase(c,g)+'</span>','fact '+(s.used.includes(i)?'used':''),i,'aria-pressed="'+s.used.includes(i)+'"')).join('')}</div>
 <div class="manifest"><span>${g.people.join(' · ')}</span><span>${g.tokens.map(t=>'<span>'+badge(t)+' '+t+'</span>').join(' ')}</span></div><p class="small">Tap clues to mark them. Every clue is true.</p></article>
 <article class="schedule"><div class="cap"><h2>Gate log</h2>${button('hint','Get a hint','outline')}</div><p class="small">One traveler and one ticket per minute. Use each once.</p>
 <div class="row cols"><span>TIME</span><span>TRAVELER</span><span>TICKET</span></div>
 ${g.times.map((_,i)=>renderRow(i)).join('')}
 <div id="status" role="status">${msg}</div>
 <div class="actions">${button('undo','↶','circle','','aria-label="Undo" '+(!historyStack.length?'disabled':''))}${button('redo','↷','circle','','aria-label="Redo" '+(!future.length?'disabled':''))}${button('clear','Reset','outline')}${button('check',s.closed?'Solution →':ready?'File report →':'Check log','primary')}</div>
 </article></section>
 <footer>${volatile?'Storage unavailable. Keep this tab open.':'Saved on this device'} <span>${g.n} travelers • ${g.clues.length} clues</span></footer>`
 save(g.id,s)
}
function slots(n){
 sel=n;const k=n>=g.n?g.n:0,t=n%g.n
 open('At '+g.times[t]+' p.m.',`<p>Choose a ${k?'ticket':'traveler'}. An assigned entry will move here.</p><div class="options">${g.times.map((_,i)=>button('put',choice(k+i)+(s.picks[k+i]>=0?`<b>${g.times[s.picks[k+i]]}</b>`:''),'',k+i)).join('')}${button('put','Clear slot','outline',-1)}</div>`)
}
function record(){
 historyStack.push([...s.picks]);if(historyStack.length>60)historyStack.shift();future=[];msg='';s.closed=false
}
function archive(){
 const start=page*10
 open('Casebook',`<p>${solved.size} of ${limit} solved. All cases are nonviolent.</p><div class="pages">${Array.from({length:limit/10},(_,i)=>button('page',(i+1).toString(),i===page?'primary':'',i,'aria-label="Cases '+(i*10+1)+' through '+(i+1)*10+'"')).join('')}</div>
 <h3>${short(start).episode} • ${start<20?'Starter':start<60?'Intermediate':'Expert'}</h3><div class="archive">${Array.from({length:10},(_,i)=>{let v=short(start+i);return button('play','<b>'+num(v.id)+'</b> '+v.title+'<small>'+(solved.has(v.id)?'Solved ✓':g.id===v.id?'Current':v.place)+'</small>','',v.id)}).join('')}</div>`)
}
function end(){
 let pos=g.target,who=g.answer.indexOf(pos),token=g.answer.indexOf(pos,g.n)
 open('Case closed',`<p class="label">${g.place} • ${g.times[pos]} p.m.</p><h3>${g.labels[who]} used ${g.labels[token]}.</h3><p>${g.ending}</p>
 <details><summary>How the clues narrow it down</summary><ol>${deductions().map(t=>'<li>'+t+'</li>').join('')}</ol></details>
 ${button('cases','Casebook','outline')} ${g.id<limit-1&&g.id!==79?button('play','Next case →','primary',g.id+1):''}`)
}
function deductions(){
 let left=possible(g.n)
 return g.clues.map((c,i)=>{
 const prior=left;left=left.filter(p=>fits(p,c))
 const certain=g.labels.map((label,j)=>left.every(p=>p[j]===left[0][j])&&prior.some(p=>p[j]!==left[0][j])?label+' at '+g.times[left[0][j]]:'').filter(Boolean)
 return phrase(c,g)+' '+left.length+' possible '+(left.length===1?'log':'logs')+'. '+(certain.length?'Now fixed: '+certain.join(', ')+'.':'')
 })
}
import {possible} from './logic.js'
function action(a,i){
 if(a==='dismiss'){modal.close();return}
 if(a==='play'){modal.close();start(i);return}
 if(a==='slot'){slots(i);return}
 if(a==='cases'||a==='page'){page=a==='page'?i:Math.floor(g.id/10);archive();return}
 if(a==='help'){open('How to investigate','<p>Each minute, one person scans one ticket. A ticket’s time is its owner’s time. All the times are p.m. on the same night.</p><p>Tap a gate log slot to choose a traveler or ticket. Start with an exact time or the biggest gap. “Before” can mean any earlier minute. “One minute apart” works in either order.</p><p>Tap clues to mark your progress. Fill the whole log, then file your report. The event row identifies the traveler involved.</p><p>Progress stays in this browser. Use Undo or Redo to review moves.</p>');return}
 if(a==='notes'){open('Notebook','<p>Private notes for this case. Saved in this browser.</p><textarea aria-label="Your case notes" maxlength="2500" rows="7" placeholder="What can you rule out?">'+esc(s.note)+'</textarea>'+button('dismiss','Done','primary'));return}
 if(a==='clear'){open('Clear this log?',`<p>Keep your notes and clear the timeline for this case.</p>${button('reset','Clear timeline','primary')}`);return}
 if(a==='reset'){record();s.picks.fill(-1);modal.close()}
 if(a==='clue')s.used=s.used.includes(i)?s.used.filter(x=>x!==i):s.used.concat(i)
 if(a==='put'){
 record();let pos=sel%g.n,k=sel>=g.n?g.n:0
 for(let j=k;j<k+g.n;j++)if(s.picks[j]===pos)s.picks[j]=-1
 if(i>=0)s.picks[i]=pos
 modal.close()
 }
 if(a==='undo'||a==='redo'){
 let [x,y]=a==='undo'?[historyStack,future]:[future,historyStack]
 if(!x.length)return
 y.push(s.picks);s.picks=x.pop();s.closed=false;msg=''
 }
 if(a==='hint'||a==='check'){
 if(a==='check'&&s.picks.every((v,j)=>v===g.answer[j])){
 s.closed=true;solved.add(g.id);save('solved',[...solved]);msg='Solved. The gate log is complete.';draw();end();return
 }
 msg=advice(g,s.picks,a==='hint')
 if(a==='hint'){open('Dispatch desk','<p>'+msg+'</p>'+button('dismiss','Back to the log','primary'));return}
 }
 draw()
 if(a==='put')root.querySelector('[data-act="slot"][data-i="'+sel+'"]').focus({preventScroll:true})
 if(a==='clue')root.querySelector('[data-act="clue"][data-i="'+i+'"]').focus({preventScroll:true})
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)action(b.dataset.act,Number(b.dataset.i))})
document.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){s.note=e.target.value;save(g.id,s)}})
modal.addEventListener('close',()=>{if(!modal.open)root.querySelector('[data-act="notes"]').textContent='Notebook'+(s.note?' •':'')})
document.addEventListener('keydown',e=>{if(!modal.open&&(e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key)){e.preventDefault();action(e.key==='z'&&!e.shiftKey?'undo':'redo')}})
start(last)
