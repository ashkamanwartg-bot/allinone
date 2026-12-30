// The guided session: seven steps, one after another, about 45 minutes in all. Texts and answers come from trips.js.
const STEPS=[
 {k:'warm',name:'Warm up',min:5,icon:'Sparkles'},{k:'words',name:'New words',min:10,icon:'BookMarked'},{k:'read',name:'Read',min:9,icon:'BookOpen'},{k:'climb',name:'Ladder',min:5,icon:'Route'},
 {k:'fix',name:'Fix it',min:6,icon:'WandSparkles'},{k:'write',name:'Write',min:8,icon:'Feather'},{k:'last',name:'Last check',min:2,icon:'Flag'}]
const HOUR=STEPS.reduce((n,s)=>n+s.min,0)
let run=null,rec=null,st=null,it=null,tries=0,helped=false,solved=false,spare={},lastTouch=Date.now(),aloud=0
const tripsOf=s=>s.trips??={}
const flown=(s=state)=>Object.values(s.trips||{}).filter(r=>r.finished||r.earned).length
function dice(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mix(list,seed){const r=dice(seed),a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function nextTrip(){const T=tripsOf(state),open=trips.findIndex((_,n)=>T[n]&&!T[n].finished);if(open>=0)return open;const n=trips.findIndex((_,n)=>!T[n]);return n<0?0:n}
function minutes(ms){return Math.max(1,Math.round(ms/60000))}

/* what is in each step: short codes, so a half-finished step opens again exactly as it was */
function plan(k,n){
 const six=[0,1,2,3,4,5],T=trips[n],go=(c,a)=>a.map(i=>c+':'+n+':'+i)
 if(k==='warm'){
  const all=tripsOf(state),old=[],add=x=>{if(old.length<4&&!old.includes(x))old.push(x)}
  Object.entries(all).filter(([m])=>+m!==n).flatMap(([,r])=>r.miss||[]).slice(-3).forEach(add)
  for(const back of [1,2,4,7,3,5])if(all[n-back]?.st?.words)mix(six,n+'r'+back).slice(0,2).forEach(i=>add((n-back)+':'+i))
  const list=old.map((x,j)=>(j%2?'g:':'m:')+x)
  for(let i=0;list.length<6;i++)list.push('b:'+(n*6+i)%warmers.length)
  return mix(list,'warm'+n)
 }
 if(k==='words')return [...go('c',[0,1,2]),...go('g',mix([0,1,2],n)),...go('c',[3,4,5]),...go('g',mix([3,4,5],n)),...go('s',mix(six,'s'+n))]
 if(k==='read')return ['r:'+n,...go('q',[0,1,2]),'p:'+n,'o:'+n,'t:'+n]
 if(k==='climb')return go('l',T.ladder.map((_,i)=>i))
 if(k==='fix')return ['k:'+n,...go('f',[0,1,2,3,4]),...go('u',[0,1])]
 if(k==='write')return ['w:'+n]
 const hard=(rec?.miss||[]).filter(x=>x.startsWith(n+':')),list=[...new Set([...hard,...mix(six,'last'+n).map(i=>n+':'+i)])].slice(0,5)
 return list.map((x,j)=>(j%2?'m:':'d:')+x)
}
function more(k,n){
 if(k==='warm')return [6,7,8,9].map(i=>'b:'+(n*6+i+40)%warmers.length)
 if(k==='words')return ['x:'+n]
 if(k==='read')return ['a:'+n]
 if(k==='climb')return trips[n].ladder.map((_,i)=>'y:'+n+':'+i).reverse()
 if(k==='fix'){const m=n?n-1:trips.length-1;return mix([0,1,2,3,4],'more'+n).slice(0,3).map(i=>'f:'+m+':'+i)}
 return []
}
const EXTRA={warm:['Four more questions','Sparkles'],words:['Match the meanings','Dices'],read:['Read it aloud','Volume2'],climb:['Climb back down','Route'],fix:['Fix three more','WandSparkles']}

function itemFor(spec){
 const [c,s,i]=spec.split(':'),T=trips[s],W=T?.words?.[i],others=T&&W?T.words.filter(w=>w!==W&&w.w!==W.not):[]
 const pick=o=>({type:'pick',...o,all:mix([o.a,...o.no],spec)})
 if(c==='b'){const w=warmers[s];return pick({q:w.q,a:w.a,no:w.no,tip:w.tip,why:w.tip})}
 if(c==='m')return pick({word:s+':'+i,q:'Which word means “'+W.mean+'”?',a:W.w,no:mix(others,spec).slice(0,3).map(w=>w.w),tip:W.gap.replace('____','…'),why:W.eg})
 if(c==='d')return pick({word:s+':'+i,q:'What does “'+W.w+'” mean?',a:W.mean,no:mix(others,spec).slice(0,2).map(w=>w.mean),tip:W.eg,why:W.eg})
 if(c==='g')return pick({word:s+':'+i,lead:'Which word fits?',q:W.gap,a:W.w,no:mix(others,spec).slice(0,3).map(w=>w.w),tip:'Look for a word that means “'+W.mean+'”.',why:W.w+': '+W.mean})
 if(c==='q'){const q=T.ask[i];return pick({q:q.q,a:q.a,no:q.no,tip:'Look back at the story and find the part that tells you.',why:q.why,story:true})}
 if(c==='l'||c==='y'){
  const L=T.ladder,r=L[i],up=c==='l'
  return up?{type:'rung',from:r.from,a:r.a,rule:r.rule,q:r.clue+'.',lead:+i===0?'Climb from '+L[0].from.toUpperCase()+' to '+L.at(-1).a.toUpperCase():'',tip:'It has '+r.a.length+' letters. It starts with '+r.a[0].toUpperCase()+' and ends with '+r.a.at(-1).toUpperCase()+'.'}
  :{type:'rung',from:r.a,a:r.from,rule:{'Add one letter':'Remove one letter','Remove one letter':'Add one letter'}[r.rule]||r.rule,q:'Which word was here on the way up?',tip:(+i?L[i-1].clue+'. ':'')+'It starts with '+r.from[0].toUpperCase()+'.'}
 }
 if(c==='f'){const f=T.fix[i],tok=(f.pre+'\u0001'+f.bad.replaceAll(' ','\u0002')+f.post).split(' ').map(x=>({t:x.replace('\u0001','').replaceAll('\u0002',' '),bad:x.includes('\u0001')}));return {type:'fix',f,tok,all:mix([f.a,...f.no],spec),tip:trips[s].rule}}
 if(c==='u')return {type:'build',a:T.build[i],tiles:mix(T.build[i].split(' ').map((t,j)=>({t,j})),spec),line:[]}
 return {type:{c:'card',s:'spell',r:'story',p:'proof',o:'order',t:'talk',k:'rule',w:'write',x:'match',a:'aloud'}[c],T,W,word:W&&s+':'+i}
}

/* screens */
function stepper(){
 return '<div class="tripbar">'+round('trip:list','CalendarDays','All sessions')+'<b>'+(run.n+1)+'. '+run.T.title+'</b><span class="clock" title="Time in this session">'+icon('Clock3')+'<span id="clock">'+Math.floor(rec.ms/60000)+' min</span></span>'+round('settings','Settings','Sound and motion settings')+'</div><ol class="stepper">'+STEPS.map((s,k)=>{
  const d=rec.st[s.k]?.done,now=k===rec.k
  return '<li class="'+(now?'now ':'')+(d?'done':'')+'">'+btn('trip:go:'+k,'<i>'+icon(d&&!now?'Check':s.icon)+'</i><span>'+s.name+'</span>','','','aria-label="Step '+(k+1)+' of 7, '+s.name+(d?', done':'')+'"'+(now?' aria-current="step"':''))+'</li>'}).join('')+'</ol>'
}
function board(body,cl=''){
 const s=STEPS[rec.k],total=st.list.length
 sheet('trip',stepper()+'<div class="row level"><strong>'+s.name+'</strong><span>'+(total>1&&st.i<total?(st.i+1)+' of '+total+' · ':'')+'about '+s.min+' min</span></div>'+(total>1?meter(st.i,total):'')+'<div class="exercise">'+body+'</div>','trip t3 '+cl)
}
const foot=(label='Next',left='')=>'<div id="feedback" role="status"></div><div class="row actions"><span>'+left+'</span><button class="btn" data-act="trip:next" id="tnext" '+(solved?'':'disabled')+'>'+label+'</button></div>'
const hintBtn=()=>btn('trip:hint','Hint','soft','Lightbulb')
const ask=(q,say=true)=>'<div class="row"><h2>'+esc(q)+'</h2>'+(say?round('trip:say','Volume2','Read it aloud'):'')+'</div>'
function passage(mode=''){
 const T=run.T,seen=new Set()
 const mark=s=>esc(s).replace(new RegExp('\\b('+T.words.map(w=>w.w).join('|')+')\\b','gi'),m=>{const i=T.words.findIndex(w=>w.w===m.toLowerCase());if(seen.has(i))return m;seen.add(i);return '<button class="nw" data-act="trip:mean:'+i+'">'+m+'</button>'})
 let n=-1
 return '<div class="story '+mode+'"><h3>'+T.title+'</h3>'+T.read.map(p=>'<p>'+p.map(s=>{n++;return mode==='tap'?'<button class="line" data-act="trip:line:'+n+'">'+esc(s)+'</button>':mark(s)}).join(' ')+'</p>').join('')+'</div>'
}
function draw(){
 if(st.i>=st.list.length)return pit()
 it=itemFor(st.list[st.i]);tries=0;helped=false;solved=false
 const T=run.T
 ;({
 pick(){
  const body=(it.lead?'<p class="kicker">'+it.lead+'</p>':'')+ask(it.q)+'<div class="choices">'+it.all.map((o,i)=>btn('trip:pick:'+i,'<span>'+String.fromCharCode(65+i)+'</span>'+esc(o),'option')).join('')+'</div>'+foot('Next',hintBtn())
  it.story?board('<div class="pair"><details class="lookback"'+(matchMedia('(min-width:900px)').matches?' open':'')+'><summary>Look back at the story</summary>'+passage()+'</details><div>'+body+'</div></div>','wide'):board(body)
 },
 card(){solved=true;board('<div class="wordcard"><p class="kicker">New word</p><h2>'+it.W.w+'</h2>'+btn('trip:say','Hear it','soft','Volume2')+'<p class="mean">'+esc(it.W.mean)+'</p><blockquote>'+esc(it.W.eg).replace(new RegExp('\\b('+it.W.w+')\\b','i'),'<b>$1</b>')+'</blockquote><p><b>Your turn.</b> Say a sentence of your own with this word.</p></div>'+foot('I said it'))},
 spell(){
  it.at=0;it.tiles=mix([...it.W.w],st.list[st.i]+'k')
  board(ask('Spell the word that means “'+it.W.mean+'”.')+'<div class="slots">'+[...it.W.w].map((_,i)=>'<b id="slot'+i+'"></b>').join('')+'</div><div class="lettertray free">'+it.tiles.map((c,i)=>btn('trip:key:'+i,c.toUpperCase(),'keycap')).join('')+'</div>'+foot('Next',hintBtn()))
 },
 story(){solved=true;board('<p class="kicker">Tap an underlined word to see what it means</p>'+passage()+foot('I have read it',btn('trip:say','Read it to me','soft','Volume2')))},
 proof(){board('<p class="kicker">Be a detective. Tap the sentence.</p>'+ask(T.proof.q)+passage('tap')+foot('Next',hintBtn()))},
 order(){it.at=0;it.all=mix(T.order,'o'+T.id);board(ask('What happened first? Tap in order.')+'<div class="choices">'+it.all.map((o,i)=>btn('trip:event:'+i,'<span></span>'+esc(o),'option')).join('')+'</div>'+foot('Next',hintBtn()))},
 talk(){solved=true;board('<div class="wordcard"><p class="kicker">Talk about it</p><h2>'+esc(T.talk)+'</h2><p>Tell your teacher or someone at home. Try to talk for one whole minute.</p>'+btn('trip:minute','Start one minute','soft','Clock3','id="minute"')+'</div>'+foot('We talked'))},
 rule(){solved=true;board('<div class="wordcard"><p class="kicker">Today’s rule</p><h2>'+esc(T.focus)+'</h2><p class="mean">'+esc(T.rule)+'</p></div>'+foot('Got it',btn('trip:say','Hear it','soft','Volume2')))},
 fix(){board('<p class="kicker">One thing is wrong</p><h2 id="fixask">Tap the mistake.</h2><div class="tokens">'+it.tok.map((x,i)=>btn('trip:tok:'+i,esc(x.t),'token')).join('')+'</div><div id="cure"></div>'+foot('Next',hintBtn()))},
 build(){board('<h2>Put the sentence in order.</h2><div class="tokens line" id="line"></div><div class="tokens" id="pool"></div>'+foot('Next',hintBtn()));tiles()},
 rung(){
  const extra=mix('aeiorstnlmdp','x'+st.list[st.i]),set=new Set([...it.from,...it.a]);for(const c of extra)if(set.size<8)set.add(c)
  board((it.lead?'<p class="kicker">'+it.lead+'</p>':'')+'<div class="rung">'+[...it.from].map(l=>'<b>'+l.toUpperCase()+'</b>').join('')+'</div><div class="rule">'+it.rule+'</div>'+ask(it.q)+'<form id="climb"><label class="wordfield"><input aria-label="Your new word" id="word" placeholder="Type here" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="12"><small>'+it.a.length+' letters</small></label><div class="lettertray">'+[...set].sort().map(c=>btn('trip:type:'+c,c.toUpperCase(),'keycap','','type="button"')).join('')+btn('trip:type:back','','keycap erase','Eraser','type="button" aria-label="Remove last letter"')+'</div><div id="feedback" role="status"></div><div class="row actions">'+btn('trip:hint','Hint','soft','Lightbulb','type="button"')+'<button class="btn" id="tnext" type="submit">Check</button></div></form>')
  if(matchMedia('(pointer:fine)').matches)$('#word').focus({preventScroll:true})
  $('#climb').onsubmit=e=>{e.preventDefault();solved?ahead():rung()}
 },
 match(){it.left=mix(T.words.map((_,i)=>i),'left'+T.id);it.todo=mix(T.words.map((_,i)=>i),'todo'+T.id);board('<p class="kicker">Match the meanings</p><h2 id="mword"></h2><div class="choices">'+it.left.map(i=>btn('trip:match:'+i,'<span>'+icon('Star')+'</span>'+esc(T.words[i].mean),'option')).join('')+'</div>'+foot());$('#mword').textContent=T.words[it.todo[0]].w},
 aloud(){solved=true;aloud=0;board('<p class="kicker">Read it aloud, with a voice for each person</p>'+passage()+foot('Next',btn('trip:watch','Start the clock','soft','Clock3','id="watch"')))},
 write(){
  const need=T.words.map(w=>'<span class="chip" data-w="'+w.w+'">'+w.w+'</span>').join('')
  board(ask(T.write)+'<div class="helpbox"><b>First line, if you need one</b><p>'+esc(T.open)+'</p>'+btn('trip:opener','Use this line','soft small','Pencil')+'</div><p><b>Use two or more of today’s words.</b></p><div class="chips">'+need+'</div><label>Your writing<textarea id="story" maxlength="4000" placeholder="Start here…">'+esc(rec.story||'')+'</textarea></label><div class="row"><small id="count"></small><small>Aim for 40 words or more</small></div><ul class="checks" id="checks"></ul><div id="feedback" role="status"></div><div class="row actions"><span></span>'+btn('trip:wrote','I have finished writing')+'</div>')
  $('#story').oninput=e=>{rec.story=e.target.value;state.trips[run.n]=rec;judge();save()};judge()
 }})[it.type]()
}
function judge(){
 const s=rec.story||'',low=s.toLowerCase(),used=run.T.words.filter(w=>new RegExp('\\b'+w.w+'(s|es|d|ed|ing)?\\b').test(low)).length
 document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',new RegExp('\\b'+c.dataset.w+'(s|es|d|ed|ing)?\\b').test(low)))
 $('#count').textContent=wc(s)+' words'
 const t=s.trim(),list=[[used>1,'I used two of today’s words.'],[/^[“"'‘]?[A-Z]/.test(t),'I started with a capital letter.'],[/[.!?][”"'’]?$/.test(t),'I ended with a full stop, ? or !'],[!!t&&!/(^|\s)i(\s|['’]m|$)/.test(t),'The word I is always a capital.']]
 $('#checks').innerHTML=list.map(([ok,x])=>'<li class="'+(ok?'ok':'')+'">'+icon(ok?'CircleCheck':'CircleHelp')+x+'</li>').join('')
}
function tiles(){
 const inLine=it.line.map(j=>it.tiles.find(x=>x.j===j)),show=(x,on)=>btn('trip:tile:'+x.j,esc(x.t),'token'+(on?' set':''))
 $('#line').innerHTML=inLine.map(x=>show(x,true)).join('')||'<small>Tap the words below.</small>'
 $('#pool').innerHTML=it.tiles.filter(x=>!it.line.includes(x.j)).map(x=>show(x)).join('')
}

/* answers */
function note1(msg,kind){feedback(msg,kind)}
function well(msg){
 solved=true;ring('right',run.n%3)
 note1((tries||helped?'You got it! ':['Well done! ','Yes! ','Great! '][st.i%3])+(msg||''),'right')
 const first=!tries&&!helped;st.got[st.i]=first?1:2
 if(it.word){
  const [s]=it.word.split(':'),r=state.trips[s];if(r){r.miss=(r.miss||[]).filter(x=>x!==it.word);if(!first)r.miss.push(it.word)}
 }
 const b=$('#tnext');if(b){b.disabled=false;b.textContent=st.i+1===st.list.length?'Finish step':'Next';b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',behavior:motion?'smooth':'auto'})}
 document.querySelectorAll('[data-act="trip:hint"]').forEach(x=>x.disabled=true);save()
}
function oops(msg,el){tries++;ring('again',run.n%3);if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}if(msg)note1(msg,'hint')}
function rung(){
 const w=$('#word').value.toLowerCase().trim();if(!w)return
 if(w===it.a){$('#word').disabled=true;document.querySelectorAll('.keycap').forEach(k=>k.disabled=true);return well('“'+w.toUpperCase()+'” is right.')}
 oops(w.length!==it.a.length?'The answer has '+it.a.length+' letters.':tries?it.tip:'Not that one. Read the clue and the rule again.',$('#word'));$('#word').select()
}
function ahead(){if(!solved)return;st.got[st.i]??=0;st.i++;ring('tap');save();draw()}
function key1(i,el){
 if(solved||el.disabled)return
 if(it.tiles[i]===it.W.w[it.at]){$('#slot'+it.at).textContent=it.tiles[i].toUpperCase();el.disabled=true;it.at++;ring('key',it.at%6);if(it.at===it.W.w.length){tries=it.slips>1?it.slips:0;well(it.W.w+': '+it.W.mean)}}
 else{it.slips=(it.slips||0)+1;ring('again');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');note1('Try a different letter for space '+(it.at+1)+'.','hint')}
}
function hint(){
 helped=true;ring('hint')
 if(it.type==='spell'){const i=it.tiles.findIndex((c,j)=>c===it.W.w[it.at]&&!document.querySelector('[data-act="trip:key:'+j+'"]').disabled);it.slips=(it.slips||0)+2;return key1(i,document.querySelector('[data-act="trip:key:'+i+'"]'))}
 if(it.type==='proof'){const k=run.T.read.findIndex(p=>p.includes(run.T.proof.a));return note1('Look in part '+(k+1)+' of the story.','hint')}
 if(it.type==='order')return note1('Next comes: “'+run.T.order[it.at].split(' ').slice(0,3).join(' ')+'…”','hint')
 if(it.type==='build')return note1('It starts with “'+it.a.split(' ').slice(0,2).join(' ')+'”.','hint')
 note1(it.tip,'hint')
}
function pickOne(i,el){
 if(solved)return
 if(it.all[i]===it.a){el.classList.add('good');document.querySelectorAll('.option').forEach(b=>b.disabled=true);return well(it.why)}
 el.classList.add('miss');el.disabled=true;oops(tries?it.tip:'Not that one. Try again.')
}
function token(i,el){
 if(solved||it.found)return
 if(!it.tok[i].bad)return oops('That part is fine. Look again.',el)
 it.found=true;el.classList.add('miss');$('#fixask').textContent='Good spotting! Now fix it.';ring('choice');$('#feedback').className='';$('#feedback').innerHTML=''
 $('#cure').innerHTML='<div class="choices three">'+it.all.map((o,j)=>btn('trip:cure:'+j,esc(o),'option')).join('')+'</div>'
}
function cure(i,el){
 if(solved)return
 if(it.all[i]!==it.f.a){el.disabled=true;el.classList.add('miss');return oops(tries?it.f.why:'Not yet. Try another one.')}
 const t=document.querySelector('.token.miss'),k=it.tok.find(x=>x.bad);t.classList.remove('miss');t.classList.add('set');t.textContent=k.t.replace(it.f.bad,()=>it.f.a);document.querySelectorAll('#cure .option').forEach(b=>b.disabled=true);el.classList.add('good');well(it.f.why)
}
function tile(j){
 if(solved)return
 it.line.includes(j)?it.line=it.line.filter(x=>x!==j):it.line.push(j);ring('key',it.line.length%6);tiles()
 if(it.line.length<it.tiles.length)return
 if(it.line.map(j=>it.tiles.find(x=>x.j===j).t).join(' ')===it.a){document.querySelectorAll('.token').forEach(b=>b.disabled=true);return well(it.a)}
 oops('Not yet. The first word has a capital letter. The last one ends the sentence. Tap a word to take it out.',$('#line'))
}
function speak(text){
 if(!('speechSynthesis'in window))return toast('Read aloud is unavailable in this browser.')
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replaceAll('____','blank'));u.lang='en-IN';u.rate=.88;speechSynthesis.speak(u)
}
function sayIt(){
 const T=run.T
 speak({pick:()=>[it.lead,it.q,...it.all].filter(Boolean).join('. '),card:()=>it.W.w+'. '+it.W.mean+'. '+it.W.eg,spell:()=>it.W.w,story:()=>T.read.flat().join(' '),rung:()=>it.rule+'. '+it.q,rule:()=>T.rule,proof:()=>T.proof.q,order:()=>'What happened first? '+it.all.join(' '),write:()=>T.write}[it.type]?.()||T.title)
}

/* between steps, and the end */
function pit(){
 const s=STEPS[rec.k],marks=st.got.filter(x=>x),right=st.got.filter(x=>x===1).length,left=Math.round(s.min-st.ms/60000),ex=EXTRA[s.k]
 if(!st.done){st.done=true;ring('finish',run.n%3)}
 save()
 if(s.k==='last'||STEPS.every(x=>rec.st[x.k]?.done))return landing()
 const next=STEPS[rec.k+1]||STEPS.find(x=>!rec.st[x.k]?.done),nk=STEPS.indexOf(next)
 st.i=st.list.length
 board('<div class="finish"><div class="bigstars">'+star.repeat(!marks.length?3:right/marks.length>.8?3:right/marks.length>.5?2:1)+'</div><h1>'+s.name+' done!</h1>'+(marks.length?'<p>You got '+right+' of '+marks.length+' right the first time.</p>':'<p>'+(s.k==='write'?wc(rec.story||'')+' words written. Read them to someone.':'Good work.')+'</p>')+
 '<div class="buttons">'+(ex&&!st.bonus?btn('trip:bonus',ex[0],'soft',ex[1]):'')+btn('trip:go:'+nk,'Next: '+next.name,'btn big',next.icon)+'</div>'+(ex&&!st.bonus&&left>1?'<p class="muted">You have about '+left+' minutes left for this step, so there is time for the bonus.</p>':'')+'</div>')
 $('.finish .btn').focus({preventScroll:true})
}
function tally(r){const g=Object.values(r.st).flatMap(s=>s.got||[]).filter(x=>x);return [g.filter(x=>x===1).length,g.length]}
function shareText(n,r){
 const [a,b]=tally(r),miss=(r.miss||[]).map(x=>trips[x.split(':')[0]].words[x.split(':')[1]].w)
 return 'Wordwind Valley, session '+(n+1)+': '+trips[n].title+'\nName: '+state.alias+'\nTime: '+minutes(r.ms)+' minutes\nRight first time: '+a+' of '+b+(miss.length?'\nWords to practise: '+[...new Set(miss)].join(', '):'')+(r.story?'\n\nMy writing:\n'+r.story.slice(0,1500):'')
}
function landing(){
 const fresh=!rec.finished,n=run.n,[a,b]=tally(rec),miss=[...new Set((rec.miss||[]).filter(x=>x.startsWith(n+':')))].map(x=>run.T.words[x.split(':')[1]].w),skipped=STEPS.filter(x=>!rec.st[x.k]?.done)
 if(skipped.length&&fresh){
  board('<div class="finish"><h1>Nearly there!</h1><p>You still have '+(skipped.length===1?'one step':skipped.length+' steps')+' to do.</p><div class="buttons">'+skipped.map(x=>btn('trip:go:'+STEPS.indexOf(x),x.name,'btn',x.icon)).join('')+'</div>'+btn('trip:end','Finish here for today','plain')+'</div>');return
 }
 if(fresh){rec.finished=true;rec.at=Date.now();save()}
 const nextOne=trips.findIndex((_,m)=>!state.trips[m]?.finished)
 sheet('trip',banner('trip:list','All sessions','CalendarDays')+'<div class="finish"><div class="bigstars">'+star.repeat(5)+'</div><h1>Session '+(n+1)+' complete!</h1><h2>'+run.T.title+'</h2><div class="stats three"><div class="stat"><b>'+minutes(rec.ms)+' min</b>of practice</div><div class="stat"><b>'+a+' / '+b+'</b>right first time</div><div class="stat"><b>'+wc(rec.story||'')+'</b>words written</div></div>'+
 '<p><b>'+(miss.length?'Practise these again:':'New words you know now:')+'</b> '+(miss.length?miss:run.T.words.map(w=>w.w)).join(', ')+'</p>'+(rec.story?'<blockquote>'+esc(rec.story)+'</blockquote>':'')+
 '<div class="buttons">'+btn('trip:send','Send to my teacher','btn big','Send')+btn('trip:copy','Copy','soft','Copy')+'</div><p class="muted">Send opens WhatsApp. You choose who gets it. Ask a grown-up first.</p>'+
 '<div class="buttons">'+(nextOne>=0?btn('trip:open:'+nextOne,'Session '+(nextOne+1),'soft','Play'):'')+btn('trip:again:'+n,'Do this one again','soft','RotateCcw')+btn('home','Home','soft','House')+'</div><p class="muted">For parents: LearnFun also teaches live online. <a href="https://learnfunlive.com/" target="_blank" rel="noopener">See the classes</a></p></div>','trip t3 compact')
 if(fresh){ring('finish',2);burst()}
}
function tripList(){
 const T=tripsOf(state),n=nextTrip()
 sheet('trip',banner('home','All adventures')+'<div class="headrow"><div><p class="kicker">'+flown()+' of '+trips.length+' sessions complete</p><h1>45-minute sessions</h1><p>Seven steps, one after the other: warm up, new words, read, ladder, fix, write and a last check.</p>'+btn('trip:open:'+n,(T[n]?.finished?'Look at':T[n]?'Continue':'Start')+' session '+(n+1),'btn big','Play')+'</div></div><div class="list tripslist">'+
 trips.map((t,i)=>{const r=T[i];return btn('trip:open:'+i,'<span class="num">'+(i+1)+'</span><span><b>'+t.title+'</b><small>'+(r?.finished?'Complete · '+minutes(r.ms)+' min':r?'Step '+(r.k+1)+' of 7':t.focus)+'</small></span>'+icon(r?.finished?'CircleCheck':r?'BookMarked':'Play'),'listitem '+(r?.finished?'complete':''))}).join('')+'</div>','t3')
}
function openTrip(n,again){
 const T=tripsOf(state),old=T[n];run={n,T:trips[n]}
 if(!old||again)T[n]={at:Date.now(),k:0,st:{},ms:0,story:'',miss:old?.miss||[],...(old&&(old.finished||old.earned)&&{earned:true})}
 rec=T[n];if(rec.finished){st={list:[],i:0,got:[]};return landing()}
 goStep(rec.k)
}
function goStep(k){
 if(rec.finished)return landing()
 const s=STEPS[k].k;rec.k=k;st=rec.st[s]??={list:plan(s,run.n),i:0,got:[],ms:0};rec.at=Date.now();save()
 st.done&&st.i>=st.list.length?pit():draw()
}
function tripAct(cmd,el){
 lastTouch=Date.now();const [a,b]=cmd.split(':')
 ;({list:tripList,open:()=>{ring('open',2);openTrip(+b)},again:()=>openTrip(+b,true),go:()=>{ring('open',b%3);goStep(+b)},next:ahead,hint,say:sayIt,
 pick:()=>pickOne(+b,el),mean:()=>{const w=run.T.words[b];ring('tap');toast(w.w+': '+w.mean)},key:()=>key1(+b,el),tok:()=>token(+b,el),cure:()=>cure(+b,el),tile:()=>tile(+b),
 type:()=>{const w=$('#word');if(w.disabled)return;w.value=b==='back'?w.value.slice(0,-1):(w.value+b).slice(0,12);ring('key',b.charCodeAt(0)%6)},
 line:()=>{if(solved)return;const s=run.T.read.flat()[b];if(s===run.T.proof.a){el.classList.add('good');well('That sentence proves it.')}else oops(tries?'Look in part '+(run.T.read.findIndex(p=>p.includes(run.T.proof.a))+1)+' of the story.':'Good try. Another sentence proves it better.',el)},
 event:()=>{if(solved||el.classList.contains('good'))return;if(it.all[b]===run.T.order[it.at]){it.at++;el.classList.add('good');el.querySelector('span').textContent=it.at;ring('choice');if(it.at===4)well('That is the right order.')}else oops('Something else happened before that.',el)},
 match:()=>{const w=it.todo[0];if(+b!==w)return oops('Not that one. Say the word in a sentence first.',el);el.classList.add('good');el.disabled=true;it.todo.shift();ring('choice');if(it.todo.length)$('#mword').textContent=run.T.words[it.todo[0]].w;else well('All six matched.')},
 minute:()=>{let t=60;const x=$('#minute');x.disabled=true;const id=setInterval(()=>{if(!x.isConnected)return clearInterval(id);lastTouch=Date.now();t--;x.textContent=t>0?t+' seconds':'One minute! Well done';if(t<=0){clearInterval(id);ring('finish')}},1000);x.textContent='60 seconds'},
 watch:()=>{const x=$('#watch');if(!aloud){aloud=Date.now();x.textContent='Stop the clock';return}const sec=Math.max(1,(Date.now()-aloud)/1000);aloud=0;x.textContent='Start again';note1('You read for '+Math.round(sec)+' seconds. '+(sec>20?'That is about '+Math.round(run.T.count/sec*60)+' words a minute. ':'')+'Now try it with more feeling.','right')},
 opener:()=>{const s=$('#story');if(!s.value.includes(run.T.open))s.value=run.T.open+' '+s.value;s.dispatchEvent(new Event('input'));s.focus()},
 wrote:()=>{if(wc(rec.story||'')<15)return note1('Write a little more first. Try for at least 15 words.','hint');st.got[0]=0;st.i=1;save();draw()},
 bonus:()=>{st.list.push(...more(STEPS[rec.k].k,run.n));st.bonus=true;save();draw()},
 end:()=>{rec.finished=true;rec.at=Date.now();save();landing();burst()},
 send:()=>window.open('https://wa.me/?text='+encodeURIComponent(shareText(run.n,rec)),'_blank','noopener'),
 copy:()=>navigator.clipboard?.writeText(shareText(run.n,rec)).then(()=>toast('Copied. Paste it to your teacher.'),()=>toast('Copy did not work here.'))
 })[a]?.()
}
setInterval(()=>{
 if(section!=='trip'||!run||!rec||rec.finished||!$('#clock')||document.hidden||Date.now()-lastTouch>180000)return
 rec.ms+=1000;if(st&&!(st.done&&st.i>=st.list.length))st.ms+=1000
 $('#clock').textContent=Math.floor(rec.ms/60000)+' min';if(rec.ms%10000===0)save()
},1000)
for(const e of ['keydown','pointerdown','scroll'])addEventListener(e,()=>{lastTouch=Date.now()},{passive:true})
document.addEventListener('keydown',e=>{
 if(section!=='trip'||!it||pop.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return
 if(it.type==='pick'&&/^[1-4]$/.test(e.key))document.querySelector('[data-act="trip:pick:'+(e.key-1)+'"]:not(:disabled)')?.click()
 if(it.type==='spell'&&/^[a-z]$/i.test(e.key)){const free=it.tiles.map((c,i)=>[c,i]).filter(([c,i])=>c===e.key.toLowerCase()&&!document.querySelector('[data-act="trip:key:'+i+'"]')?.disabled)[0];if(free)document.querySelector('[data-act="trip:key:'+free[1]+'"]').click()}
})

/* for the teacher desk */
function tripReport(s){
 const list=Object.entries(s.trips||{}).filter(([n])=>trips[n]);if(!list.length)return ''
 return '<h2>Sessions</h2>'+list.map(([n,r])=>{const [a,b]=tally(r),miss=[...new Set(r.miss||[])].filter(x=>trips[x.split(':')[0]]?.words[x.split(':')[1]]).map(x=>trips[x.split(':')[0]].words[x.split(':')[1]].w)
 return '<details class="report"><summary><b>'+(+n+1)+'. '+trips[n].title+'</b><small>'+dateLabel(r.at)+' · '+(r.finished?'Complete':'Step '+(Number(r.k)+1)+' of 7')+' · '+minutes(r.ms)+' min · '+a+' of '+b+' first try</small></summary>'+STEPS.map(x=>{const g=(r.st[x.k]?.got||[]).filter(y=>y);return '<div class="answerline"><b>'+x.name+'</b><p>'+(!r.st[x.k]?'Not opened':(r.st[x.k].done?'Done':'Started')+(g.length?' · '+g.filter(y=>y===1).length+' of '+g.length+' first try':'')+' · '+minutes(r.st[x.k].ms||0)+' min')+'</p></div>'}).join('')+(miss.length?'<p><b>Practise again:</b> '+miss.join(', ')+'</p>':'')+(r.story?'<blockquote>'+esc(r.story)+'</blockquote>':'')+'</details>'}).join('')
}
let planShown=0
function plans(){
 const t=trips[planShown],li=(q,a,w='')=>'<div class="answerline"><b>'+esc(q)+'</b><p class="correct">'+esc(a)+'</p><small>'+esc(w)+'</small></div>'
 return '<label>Select a session<select id="planPick">'+trips.map((x,i)=>'<option value="'+i+'" '+(i===planShown?'selected':'')+'>'+(i+1)+'. '+x.title+'</option>').join('')+'</select></label><p><b>'+STEPS.map(s=>s.name+' '+s.min).join(' · ')+'</b> minutes</p><h2>New words</h2>'+t.words.map(w=>li(w.w,w.mean,w.gap)).join('')+'<h2>Read</h2><blockquote>'+t.read.map(p=>esc(p.join(' '))).join('\n\n')+'</blockquote>'+t.ask.map(q=>li(q.q,q.a,q.why)).join('')+li(t.proof.q,t.proof.a)+li('Order',t.order.join(' → '))+li('Talk',t.talk)+'<h2>Ladder</h2>'+t.ladder.map(r=>li(r.from+' · '+r.rule+' · '+r.clue,r.a)).join('')+'<h2>'+esc(t.focus)+'</h2><p>'+esc(t.rule)+'</p>'+t.fix.map(f=>li(f.pre+f.bad+f.post,f.pre+f.a+f.post,f.why)).join('')+t.build.map(b=>li('Build',b)).join('')+'<h2>Write</h2>'+li(t.write,t.open)
}
function validTrips(T){
 if(T===undefined)return true
 const num=x=>typeof x==='number'&&isFinite(x)
 return !!T&&typeof T==='object'&&Object.entries(T).every(([n,r])=>/^\d+$/.test(n)&&trips[n]&&r&&num(r.at)&&num(r.ms)&&num(r.k)&&r.k>=0&&r.k<STEPS.length&&(r.story===undefined||typeof r.story==='string')&&(!r.miss||Array.isArray(r.miss)&&r.miss.every(x=>/^\d+:[0-5]$/.test(x)&&trips[x.split(':')[0]]))&&r.st&&Object.entries(r.st).every(([k,s])=>STEPS.some(x=>x.k===k)&&s&&num(s.i)&&num(s.ms)&&Array.isArray(s.got)&&s.got.every(x=>x===null||num(x))&&Array.isArray(s.list)&&s.list.every(x=>/^[a-z]:\d+(:\d+)?$/.test(x)&&(x[0]==='b'?warmers:trips)[x.split(':')[1]])))
}
