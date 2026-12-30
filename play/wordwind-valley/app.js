'use strict'
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#popup'),header=$('header')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const icon=(name,cl='')=>'<svg aria-hidden="true" class="icon '+cl+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'
const btn=(cmd,label,cl='btn',name='',extra='')=>'<button class="'+cl+'" data-act="'+cmd+'" '+extra+'>'+(name?icon(name):'')+label+'</button>'
const round=(cmd,name,label,cls='')=>btn(cmd,'','round '+cls,name,'aria-label="'+label+'" title="'+label+'"')
const star='<svg class="gold" viewBox="0 0 32 32" aria-hidden="true"><path d="M14 3Q16 0 18 3L22 10L29 11Q32 12 30 15L24 21L25 28Q25 31 22 30L16 27L9 30Q6 31 6 28L7 21L2 15Q0 12 3 11L11 10Z" fill="#ffca39" stroke="#cc7511" stroke-width="2"/><path d="M11 13L14 12L16 7" stroke="#fff7ae" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
const labels=['Vocabulary','Word Ladders','Creative Writing'],symbol=['BookOpen','Route','Feather'],kind=['lessons','ladders','stories']
const desc=['Explore words and their meanings.','Solve clues and build new words.','Plan, write and polish your stories.']
const all=courses.flat(),lookup=Object.fromEntries(all.map(x=>[x.id,x]))
const storeKey='wordwind.student.1',teacherFile=!!$('#desk-key'),privateKey=teacherFile?JSON.parse($('#desk-key').textContent):null
let key=privateKey,historyList=readStore('wordwind.class',[]),state=readStore(storeKey,fresh()),section='home',track=0,lesson,record,step=0,chosen='',busy=false,teacherTab='work',viewing=0,filter=0,teacherLesson='0-0',toastTimer,writingStage=0,elapsed=0,rev=false
let motion=readStore('wordwind.motion',!matchMedia('(prefers-reduced-motion: reduce)').matches)
function fresh(){return {alias:'Sky Fox',work:{},daily:{},notes:{},pins:[],active:'',id:Math.random().toString(36).slice(2)}}
function readStore(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function writeStore(k,x){try{localStorage.setItem(k,JSON.stringify(x))}catch{toast('Storage is full. Save a report before leaving.')} }
function save(){writeStore(storeKey,state)}
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500)}
function burst(){
 if(!motion)return
 for(let i=0;i<26;i++){
 let e=document.createElement('i');e.className='confetti';e.style.cssText='--dx:'+(Math.random()-.5)*650+'px;--dy:'+(-100-Math.random()*370)+'px;background:'+['#ffbf37','#ee7851','#57c8b4','#9276ef'][i%4]
 document.body.append(e);setTimeout(()=>e.remove(),1250)
 }
}
function modal(title,body){pop.innerHTML='<div class="row"><h2>'+title+'</h2>'+round('close','X','Close window')+'</div>'+body;if(!pop.open)pop.showModal()}
function day(){let d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function done(t,s=state){return courses[t].filter(l=>s.work[l.id]?.done||s.work[l.id]?.earned).length}
function stars(s=state){return Object.values(s.work).filter(w=>w.done||w.earned).length*3+Object.values(s.daily).filter(w=>w.done||w.earned).length*5+flown(s)*10}
function meter(n,total){return '<div class="meter"><span style="width:'+100*n/total+'%"></span></div>'}
function nav(){
 document.body.classList.toggle('still',!motion)
 header.innerHTML='<div class="bar">'+btn('home','<img alt="" width="51" height="45" src="assets/mark.svg"><span>Wordwind<span> Valley</span></span>','brand')+
 '<nav>'+[['home','Explore','Compass'],['progress','My progress','ChartNoAxesColumn'],['notebook','Notebook','NotebookPen']].map(([cmd,label,ico])=>btn(cmd,label,((section===cmd||(cmd==='home'&&['track','play','end','trip'].includes(section)))?'current':'')+' navitem',ico)).join('')+'</nav>'+
 '<div class="controls">'+btn('progress',star+stars(),'coins','','title="My stars" aria-label="'+stars()+' stars. View progress"')+round('sound',muted?'VolumeX':'Volume2',muted?'Turn on sounds':'Mute sounds')+btn('teacher','<span>Teacher</span>','teacherlink '+(section==='teacher'?'current':''),'GraduationCap','aria-label="Teacher desk"')+'</div></div>'
}
function show(at,html,cl='',keep=false){
 if(pop.open)pop.close()
 if(section==='teacher'&&at!=='teacher'&&!teacherFile){key=null;historyList=[]}
 section=at;document.body.dataset.page=at;nav()
 app.className=cl;app.innerHTML=html
 if(!keep){app.focus({preventScroll:true});window.scrollTo(0,0)}
 busy=false
}
function banner(cmd,text,ico='Compass'){return '<div class="row breadcrumb">'+btn(cmd,text,'plain',ico)+round('settings','Settings','Sound and motion settings')+'</div>'}
function sheet(at,body,cl='',keep=false){show(at,'<section class="sheet '+cl+'">'+body+'</section>','inside',keep)}
function home(){
 const a=state.active&&lookup[state.active],note=lookup[state.assign],daily=state.daily[day()],now=nextTrip(),half=state.trips?.[now]&&!state.trips[now].finished&&state.trips[now]
 const action=note&&!state.work[note.id]?.done?['lesson:'+note.id,'Teacher’s pick','BookMarked']:a&&!state.work[a.id]?.done?['lesson:'+a.id,'Continue practice','Play']:['daily',daily?.done?'Daily quest complete':daily?'Continue daily quest':'Daily quest',daily?.done?'CircleCheck':'Sparkles']
 const sparkle='<svg class="glint" viewBox="0 0 44 50" aria-hidden="true"><path d="M21 1Q24 22 42 25Q25 28 21 49Q17 28 1 25Q18 22 21 1" stroke="#fffde7" stroke-width="3" fill="#ffcd3e"/></svg>'
 show('home','<div class="hero"><button class="meet" aria-label="Meet Pip, your flying guide" title="Meet Pip" data-act="meet"></button><div class="headline"><div class="eyebrow"><span></span>Grades 3 and 4 English<span></span></div><h1>Choose your<br><em>adventure!</em>'+sparkle+sparkle+'</h1><div class="start">'+btn('trip:open:'+now,(half?'Continue':state.trips?.[now]?'Look at':'Start')+' session '+(now+1),'quest','Play')+'<span class="steps">'+(half?'Step '+(half.k+1)+' of 7 · '+trips[now].title:'45 minutes, 7 steps')+'</span>'+btn(action[0],action[1],'soft small',action[2])+'</div></div>'+round('settings','Settings','Sound and motion settings','landsettings')+
 '</div><div class="trails"><button class="trail t3" data-act="trip:list"><span class="postcard"><span></span></span><span class="cardbody"><strong>Sessions</strong><span class="desc">45 minutes, one step after another.</span><span class="bottom"><span class="growth"><span class="row"><b>'+flown()+' / '+trips.length+' sessions</b></span>'+meter(flown(),trips.length)+'</span><span class="play">'+icon('Play')+'</span></span></span></button>'+labels.map((name,t)=>{
 const n=done(t),total=courses[t].length
 return '<button class="trail t'+t+'" data-act="track:'+t+'"><span class="postcard"><span></span></span><span class="cardbody"><strong>'+name+'</strong><span class="desc">'+desc[t]+'</span><span class="bottom"><span class="growth"><span class="row"><b>'+n+' / '+total+' '+kind[t]+'</b></span>'+meter(n,total)+'</span><span class="play">'+icon(n===total?'Check':'Play')+'</span></span></span></button>'
 }).join('')+'</div>','landing')
}
function settings(){modal('Your settings','<div class="setting">'+icon('Music')+'Instrument sounds'+btn('sound',muted?'Off':'On','btn small')+'</div><div class="setting">'+icon('Sparkles')+'Animation'+btn('motion',motion?'On':'Off','btn small')+'</div><p class="muted">Your work is saved in this browser. Download a report from My progress before switching devices.</p>'+btn('progress','My progress','soft','ChartNoAxesColumn'))}
function trail(t,p=-1){
 track=t;let set=courses[t],first=set.findIndex(l=>!state.work[l.id]?.done)
 if(p<0)p=first<0?0:Math.floor(first/10)
 sheet('track',banner('home','All adventures')+'<div class="headrow"><div><p class="kicker">'+done(t)+' of '+set.length+' '+kind[t]+' complete</p><h1>'+labels[t]+'</h1><p>'+desc[t]+'</p></div><span class="postcard"><span></span></span></div>'+
 '<div class="pages">'+Array.from({length:Math.ceil(set.length/10)},(_,i)=>btn('page:'+i,(i*10+1)+'–'+Math.min((i+1)*10,set.length),p===i?'btn small':'soft small')).join('')+'</div>'+
 '<div class="list">'+set.slice(p*10,p*10+10).map((l,j)=>{
 let w=state.work[l.id],status=w?.done?'Completed':w?'Continue':l.id===state.assign?'Teacher’s pick':t===2?'Plan & write':l.questions.length+(t?' clues':' questions')
 return btn('lesson:'+l.id,'<span class="num">'+(j+1+p*10)+'</span><span><b>'+l.title+'</b><small>'+status+'</small></span>'+icon(w?.done?'CircleCheck':w?'BookMarked':'Play'),'listitem '+(w?.done?'complete':''))
 }).join('')+'</div>','t'+t)
}
function dailyLesson(){
 let seed=Array.from(day()).reduce((a,c)=>(a*33+c.charCodeAt(0))%9967,1)
 let qs=Array.from({length:5},(_,i)=>{const l=courses[0][(seed+i*7)%courses[0].length];return {...l.questions[(seed+i)%5],topic:l.title,tip:l.tip,passage:l.passage}})
 return {id:'daily',title:'Daily quest',questions:qs}
}
function start(id,restart=false,review=false){
 rev=review;const daily=id==='daily';lesson=daily?dailyLesson():lookup[id];track=daily?0:Number(id[0]);let records=daily?state.daily:state.work,k=daily?day():id
 if(!records[k]||restart){
 let prev=records[k]
 records[k]={at:Date.now(),items:[],done:false,old:prev?.old||[]}
 if(prev?.done) {records[k].earned=true;records[k].old.push({at:prev.at,items:prev.items,story:prev.story});records[k].old=records[k].old.slice(-4)}
 if(track===2)Object.assign(records[k],{plan:prev?.plan||['','',''],story:prev?.story||'',checks:[false,false,false]})
 }
 record=records[k];if(!daily&&!record.done)state.active=id;save()
 if(record.done)return finish(false)
 if(track===2){writingStage=record.stage||0;return writer()}
 step=record.items.findIndex(x=>!x.ok)
 if(step===-1)step=record.items.length
 if(step>=lesson.questions.length)return finish()
 quiz()
}
function exitbar(){return banner(lesson.id==='daily'?'home':'page:'+Math.floor(Number(lesson.id.split('-')[1])/10),lesson.id==='daily'?'All adventures':labels[track],lesson.id==='daily'?'Compass':symbol[track])}
function flight(n,total){
 const x=100*(n-1)/total
 return '<div class="flight" style="--x:'+x+'%">'+meter(n-1,total)+'<svg viewBox="0 0 50 44" class="paper" aria-hidden="true"><path d="M3 6L47 19 5 38 13 22Z" fill="#fffdf1" stroke="#174a60" stroke-width="3" stroke-linejoin="round"/><path d="M13 22L46 19 17 28 7 36Z" fill="#ffc541" stroke="#174a60" stroke-width="2.5" stroke-linejoin="round"/></svg>'+star+'</div>'
}
function tray(q){
 return '<div class="lettertray">'+[...q.letters].map(c=>btn('letter:'+c,c.toUpperCase(),'keycap','','type="button"')).join('')+btn('letter:back','','keycap erase','Eraser','type="button" aria-label="Remove last letter"')+'</div>'
}
function lead(n,total){
 return '<div class="row level"><strong>'+lesson.title+'</strong><span>'+(track===1?'Rung ':track===2?'Step ':'Question ')+n+' of '+total+'</span></div>'+flight(n,total)
}
function quiz(){
 let q=lesson.questions[step],w=record.items[step]??={tries:[],hint:false,qid:q.id},ladder=track===1
 chosen='';const from=step?record.items[step-1].tries.at(-1):lesson.start
 const passage=q.passage||lesson.passage
 const word=ladder?'<div class="rung">'+[...from].map(l=>'<b>'+esc(l.toUpperCase())+'</b>').join('')+'</div><div class="rule">'+q.rule+'</div>':''
 let answer=ladder?'<label class="wordfield"><input aria-label="Your new word" id="word" placeholder="Type here" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="15"><small>'+q.size+' letters · Type or tap the tiles</small></label>'+tray(q):'<div class="choices">'+q.options.map((a,i)=>btn('pick:'+i,'<span>'+String.fromCharCode(65+i)+'</span>'+esc(a),'option')).join('')+'</div>'
 sheet('play',exitbar()+lead(step+1,lesson.questions.length)+'<div class="exercise">'+(passage?'<blockquote>'+passage+'</blockquote>':'')+word+
 '<div class="row"><h2>'+esc(q.text)+'</h2>'+round('listen','Volume2','Read the question aloud')+'</div><form id="answer">'+answer+
 '<div id="feedback" role="status"></div><div class="row actions">'+btn('hint','Hint','soft','Lightbulb','type="button"')+'<button class="btn" type="submit" id="check" disabled>Check answer</button></div></form></div>','compact t'+track)
 save();if(w.hint)feedback(q.hint,'hint')
 if(ladder){if(matchMedia('(pointer:fine)').matches)$('#word').focus({preventScroll:true});$('#word').oninput=e=>{chosen=e.target.value.toLowerCase().trim();$('#check').disabled=!chosen}}
 $('#answer').onsubmit=e=>{e.preventDefault();check()}
}
function feedback(msg,kind){let box=$('#feedback');box.className=kind;box.innerHTML=icon(kind==='right'?'CircleCheck':'Lightbulb')+'<span>'+esc(msg)+'</span>'}
function pick(i){
 if(busy||record.items[step].ok)return
 let q=lesson.questions[step];chosen=q.options[i]
 document.querySelectorAll('.option').forEach((el,n)=>{el.classList.toggle('chosen',i===n);el.setAttribute('aria-pressed',i===n)})
 $('#check').disabled=false;ring('choice',track)
}
async function check(){
 if(busy||!chosen)return
 const q=lesson.questions[step],w=record.items[step]
 if(w.ok)return
 if(track===1&&!/^[a-z]+$/.test(chosen)){feedback('Use letters only.','hint');return}
 busy=true;let a=chosen
 try{
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(q.id+'|'+a.trim().toLowerCase()))
 if(section!=='play'||lesson.questions[step]!==q)return
 const good=Array.from(new Uint8Array(hash).slice(0,16),v=>v.toString(16).padStart(2,'0')).join('')===q.verify
 if(w.tries.length<12)w.tries.push(a);else w.tries[11]=a
 w.ok=good;record.at=Date.now()
 if(good){
 ring('right',track);feedback((w.tries.length>1?'You got it! ':'Well done! ')+(track===1?'“'+a+'” fits the clue.':q.hint),'right')
 let pct=100*(step+1)/lesson.questions.length
 $('.flight').style.setProperty('--x',pct+'%')
 $('.flight .meter span').style.width=pct+'%'
 document.querySelectorAll('.option, #word,.keycap').forEach(el=>el.disabled=true)
 $('.actions').innerHTML=btn('pin',state.pins.includes(q.id)?'Saved':'Save to notebook','soft','BookMarked','type="button"')+btn('next',step===lesson.questions.length-1?'Finish':'Next','btn','','type="button"')
 $('[data-act="next"]').focus({preventScroll:true})
 if(step+1===lesson.questions.length){record.done=true;if(state.active===lesson.id)state.active='';nav()}
 }else{
 ring('again',track);feedback('Try again. '+q.hint,'hint');w.hint=true
 if(track===1){$('#word').focus();$('#word').select()}else{$('.chosen').classList.add('miss');$('.chosen').disabled=true;chosen='';$('#check').disabled=true}
 }
 save()
 }catch(e){feedback('Please open the app from its downloaded file or a secure website to check answers.','hint')}
 finally{busy=false}
}
function listen(){
 if(!('speechSynthesis'in window))return toast('Read aloud is unavailable in this browser.')
 speechSynthesis.cancel()
 let q=lesson.questions?.[step]
 let u=new SpeechSynthesisUtterance(q?[q.passage||lesson.passage, q.rule,q.text.replace('____','blank'),...(q.options||[])].filter(Boolean).join('. '):lesson.text+' '+lesson.tip)
 u.lang='en-IN';u.rate=.88;u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')toast('Read aloud needs an English voice on this device.')};speechSynthesis.speak(u)
}
function wc(s){return s.trim()?s.trim().split(/\s+/).length:0}
const checks=['My story has a beginning, a problem and an ending.','I showed feelings with actions, sounds or details.','I checked capitals, spelling and punctuation.']
function writer(){
 const n=writingStage,w=record,l=lesson
 w.stage=n;save()
 let content=n===0?['Who is there? Where are they?','What goes wrong?','What choice changes the ending?'].map((s,i)=>'<label>'+s+'<input data-plan="'+i+'" value="'+esc(w.plan[i])+'" maxlength="240"></label>').join(''):
 (n===1?'<details><summary>My plan</summary><p>'+w.plan.map(esc).join(' · ')+'</p></details>':'')+'<label>'+(n===1?'Write your first draft':'Polish your story')+'<textarea maxlength="6500" id="story" placeholder="Start with a sound, an action or a line of speech…">'+esc(w.story)+'</textarea></label><div class="row"><small id="count">'+wc(w.story)+' words</small><small>Saved on this device</small></div>'+
 (n===2?checks.map((s,i)=>'<label class="tick"><input type="checkbox" data-tick="'+i+'" '+(w.checks[i]?'checked':'')+'>'+s+'</label>').join(''):'')
 sheet('play',exitbar()+lead(n+1,3)+'<div class="exercise writing"><div class="row"><h2>'+['Plan your story','Write your story','Read it once more'][n]+'</h2>'+round('listen','Volume2','Read the story idea aloud')+'</div><blockquote>'+l.text+'<br><b>'+l.tip+'</b></blockquote><p><b>Try these words</b>　'+l.bank+'</p>'+content+'<div id="feedback" role="status"></div><div class="row actions">'+(n?btn('stage:'+(n-1),'Back','soft'):btn('idea','Idea starter','soft','Lightbulb'))+btn('stage:'+(n+1),['Write draft','Review','Finish story'][n])+'</div></div>','compact t2')
 $('.writing').oninput=e=>{
 const d=e.target.dataset
 if('plan'in d)w.plan[d.plan]=e.target.value
 if('tick'in d)w.checks[d.tick]=e.target.checked
 if(e.target.id==='story'){w.story=e.target.value;$('#count').textContent=wc(w.story)+' words'}
 w.at=Date.now();save()
 }
}
function goStage(i){
 if(i>writingStage){
 if(i===1&&record.plan.some(s=>!s.trim()))return feedback('Add a short idea to all three boxes first.','hint')
 if(i>=2&&wc(record.story)<15)return feedback('Add a little more detail. Aim for at least 15 words.','hint')
 if(i===3&&record.checks.includes(false))return feedback('Read your story and tick each check before you finish.','hint')
 }
 ring('right',2);writingStage=i;if(i===3)return finish();writer()
}
function score(w){return w.items.filter(q=>q.ok&&q.tries.length===1&&!q.hint).length}
function finish(celebrate=true){
 record.done=true;if(state.active===lesson.id)state.active='';save()
 let writing=track===2,daily=lesson.id==='daily',next=courses[track][Number(lesson.id.split('-')[1])+1]
 sheet('end','<div class="finish"><div class="bigstars">'+star.repeat(daily?5:3)+'</div><h1>'+(writing?'Story ready!':daily?'Daily quest complete!':'Adventure complete!')+'</h1><h2>'+lesson.title+'</h2>'+
 (writing?'<p>'+wc(record.story)+' words · Ready for your teacher to read</p><blockquote>'+esc(record.story)+'</blockquote>':'<p>You solved all '+record.items.length+' clues. You got '+score(record)+' right on your first try without help.</p>')+
 '<div class="buttons">'+btn('export','Download report','soft','FileDown')+btn('retry',writing?'Revise story':'Practise again','soft','RotateCcw')+(next&&!daily?btn('lesson:'+next.id,'Next '+['lesson','ladder','story'][track]):btn('home','Explore'))+'</div>'+btn('home','All adventures','plain','Compass')+'</div>','compact t'+track)
 if(celebrate){ring('finish',track);burst()}
}

