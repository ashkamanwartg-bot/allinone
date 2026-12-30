const qmap=Object.fromEntries(courses.slice(0,2).flatMap(t=>t.flatMap(l=>l.questions.map(q=>[q.id,{q,l}]))))
const dateLabel=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})
function entries(s){return [...Object.entries(s.work),...Object.entries(s.daily).map(([k,w])=>['daily-'+k,w])].sort((a,b)=>b[1].at-a[1].at)}
function brief(id,w){
 const l=lookup[id]
 return '<b>'+(l?l.title:'Daily quest')+'</b><small>'+dateLabel(w.at)+' · '+(w.done?'Complete':'In progress')+' · '+(id[0]==='2'?wc(w.story)+' words':score(w)+' first try · '+w.items.filter(q=>q.hint).length+' with clues')+'</small>'
}
function progress(){
 const items=entries(state)
 sheet('progress',banner('home','All adventures')+'<div class="row wrap"><div><p class="kicker">'+esc(state.alias)+'</p><h1>My progress</h1></div><div class="buttons">'+btn('change','Change nickname','soft small','Pencil')+btn('export','Download report','btn small','FileDown')+'</div></div><div class="stats four">'+btn('trip:list',icon('CalendarDays')+'<b>'+flown()+' / '+trips.length+'</b>Sessions'+meter(flown(),trips.length),'stat t3')+labels.map((name,t)=>btn('track:'+t,icon(symbol[t])+'<b>'+done(t)+' / '+courses[t].length+'</b>'+name+meter(done(t),courses[t].length),'stat t'+t)).join('')+'</div><div class="row wrap"><h2>Recent practice</h2>'+btn('daily','Daily quest','soft','Sparkles')+'</div>'+
 (items.length?items.map(([id,w])=>'<div class="entry"><span>'+brief(id,w)+'</span>'+(lookup[id]?btn('lesson:'+id,w.done?'Review':'Continue','soft small'):id==='daily-'+day()?btn('daily','View','soft small'):'')+'</div>').join(''):'<p>Complete an adventure to collect three stars. The daily quest earns five.</p>')+
 '<div class="helpbox"><b>Share with your teacher</b><p>Your answers and drafts stay in this browser. Use a nickname. Download the report and give it to your teacher privately.</p><div class="buttons">'+btn('restore','Load saved report','soft small','FileUp')+btn('clear','Clear this device','plain small','Trash2')+'</div></div>')
}
function notebook(){
 let a=lookup[state.assign],stories=Object.entries(state.work).filter(([id])=>id[0]==='2'),pins=state.pins.filter(id=>qmap[id]),missed=[...new Set(Object.entries(state.work).flatMap(([id,w])=>w.items.map((x,i)=>x.hint||x.tries.length>1?id+'-'+i:null).filter(Boolean)))]
 sheet('notebook',banner('home','All adventures')+'<div class="row wrap"><h1>Notebook</h1>'+btn('feedback','Open teacher note','btn small','FileUp')+'</div>'+
 (a?'<div class="helpbox"><b>Teacher’s pick</b><p>'+a.title+'</p>'+btn('lesson:'+a.id,'Open activity','btn small')+'</div>':'')+
 Object.entries(state.notes).map(([id,n])=>'<blockquote><b>'+esc(lookup[id]?.title||'Your teacher')+'</b><br>'+esc(n)+'</blockquote>').join('')+
 '<h2>Saved clues</h2>'+(pins.length?pins.map(id=>{let {q,l}=qmap[id];const answer=entries(state).flatMap(([,r])=>r.items).find(x=>x.qid===id&&x.ok)?.tries.at(-1);return '<div class="entry"><span><b>'+esc(q.text)+'</b>'+(answer?'<p class="correct">'+esc(answer)+'</p>':'')+'<small>'+esc(q.hint)+' · '+l.title+'</small></span>'+round('unpin:'+id,'X','Remove saved clue')+'</div>'}).join(''):'<p>After you solve a clue, choose “Save to notebook” to keep it here.</p>')+
 '<h2>Worth another try</h2>'+(missed.length?missed.map(id=>{let {q,l}=qmap[id];return '<div class="entry"><span>'+esc(q.text)+'<small>'+l.title+'</small></span>'+btn('lesson:'+l.id,'Review','soft small')+'</div>'}).join(''):'<p>Clues you needed help with will appear here.</p>')+
 '<h2>My stories</h2>'+(stories.length?stories.map(([id,w])=>'<div class="entry"><span>'+brief(id,w)+'</span>'+btn('lesson:'+id,'Open','soft small')+'</div>').join(''):btn('track:2','Start a story','soft','Feather')))
}
function download(data,name){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function importFile(mode){
 const f=$('#file');f.value='';f.accept=mode==='key'?'.html':'.json'
 f.onchange=async()=>{
 let file=f.files[0];if(!file)return
 try{
 if(file.size>5500000)throw Error()
 const raw=await file.text()
 if(mode==='key'){
 let txt=raw.split('<script type="application/json" id="desk-key">')[1]?.split('</script>')[0]
 const k=JSON.parse(txt)
 if(k.name!=='Wordwind Valley • Teacher desk'||!all.every(l=>k.keys[l.id]?.length))throw Error()
 key=k;viewing=-1;teacherTab='work';return teacher()
 }
 const d=JSON.parse(raw)
 if(mode==='feedback'){
 if(d.type!=='wordwind-note'||d.for!==state.id||!lookup[d.pick]||typeof d.text!=='string')return toast('Choose the note for this learner’s report.')
 state.assign=d.pick;state.notes[d.pick]=d.text.slice(0,1000);save();notebook();return
 }
 if(d.type!=='wordwind-1'||!valid(d.student))throw Error()
 if(mode==='restore'){
 if(!confirm('Replace practice on this device with the saved report?'))return
 state=d.student;save();progress();return
 }
 let list=historyList.filter(s=>s.id!==d.student.id)
 historyList=[d.student,...list];viewing=0;teacherTab='work'
 if(teacherFile)writeStore('wordwind.class',historyList)
 teacher()
 }catch{toast(mode==='key'?'Choose the private Wordwind-Teacher.html file.':'That file did not match. Choose an original Wordwind report or note.')}
 }
 f.click()
}
function valid(s){
 if(!s||typeof s.alias!=='string'||s.alias.length>30||typeof s.id!=='string'||!/^[a-z0-9]+$/.test(s.id)||!Array.isArray(s.pins)||!s.notes||!s.daily||!s.work||!validTrips(s.trips))return false
 const ok=(w,id)=>w&&Array.isArray(w.items)&&w.items.length<10&&w.items.every(x=>Array.isArray(x.tries)&&x.tries.every(t=>typeof t==='string')&&(!x.qid||!!qmap[x.qid]))&&(id[0]!=='2'||(typeof w.story==='string'&&Array.isArray(w.plan)&&Array.isArray(w.checks)))
 return Object.keys(s.work).every(id=>Object.hasOwn(lookup,id)&&ok(s.work[id],id))&&Object.keys(s.daily).every(d=>/^\d+-\d+-\d+$/.test(d)&&ok(s.daily[d],'daily'))&&s.pins.every(p=>Object.hasOwn(qmap,p))&&Object.keys(s.notes).every(id=>Object.hasOwn(lookup,id))
}
function detail(id,w){
 let l=lookup[id]
 if(id[0]==='2')return '<p><b>Plan</b></p><ol>'+w.plan.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><blockquote>'+esc(w.story||'No draft yet')+'</blockquote><p>'+w.checks.filter(Boolean).length+' of 3 checks complete</p>'+model(id)
 return w.items.map((item,i)=>{
 const q=l?.questions[i]||qmap[item.qid]?.q;if(!q)return ''
 let [t,j,k]=q.id.split('-'),correct=key.keys[t+'-'+j][k]
 return '<div class="answerline"><b>'+(i+1)+'. '+esc(q.text)+'</b><p>Attempts　'+esc(item.tries.join(' → ')||'No attempt')+'</p><p class="correct">Answer　'+esc(correct)+'</p><small>'+(item.hint?'Used a clue · ':'')+(item.ok?'Solved':'In progress')+'</small></div>'
 }).join('')
}
function model(id){
 return '<div class="helpbox"><b>One possible opening</b><p>'+esc(key.keys[id])+'</p><b>Look for</b><p>'+lookup[id].tip+'</p><p>Discuss one strength and one revision. Check sequence, precise words, and sentence boundaries. Different endings are welcome.</p></div>'
}
function selectLesson(id,ident){
 return '<select aria-label="Activity" id="'+ident+'">'+courses.map((arr,t)=>'<optgroup label="'+labels[t]+'">'+arr.map((l,i)=>'<option value="'+l.id+'" '+(id===l.id?'selected':'')+'>'+(i+1)+'. '+l.title+'</option>').join('')+'</optgroup>').join('')+'</select>'
}
function teacher(){
 if(!key)return modal('Teacher desk','<div class="helpbox">'+icon('Lock')+'<p>Unlock with your private teacher file to review practice on this device.</p>'+btn('unlock','Choose teacher file','btn','KeyRound')+'</div><p>Working on another device? Open <b>Wordwind-Teacher.html</b> there and load the student’s saved report.</p><p class="muted">Only share the student website. Keep the teacher file private.</p>')
 let s=viewing===-1?state:historyList[viewing],items=s?entries(s):[],l=lookup[teacherLesson],answers=key.keys[l.id]
 let body=teacherTab==='work'?
 '<div class="row wrap"><h2>Learner reports</h2>'+btn('report','Load report','btn small','FileUp')+'</div><div class="buttons">'+(!teacherFile?btn('student:-1','This device',viewing===-1?'btn small':'soft small'):'')+historyList.map((x,i)=>btn('student:'+i,esc(x.alias),viewing===i?'btn small':'soft small')).join('')+'</div>'+
 (s?'<div class="row wrap"><h2>'+esc(s.alias)+' · '+stars(s)+' stars</h2><div class="buttons">'+btn('note','Write feedback','soft small','Pencil')+(viewing!==-1?btn('remove','Remove report','plain small','Trash2'):'')+'</div></div>'+
 '<p>'+items.filter(([id,w])=>w.done).length+' completed activities. Open each activity to review responses.</p>'+tripReport(s)+items.map(([id,w])=>'<details class="report"><summary>'+brief(id,w)+'</summary>'+detail(id,w)+(w.old?.length?'<details><summary>Earlier attempts</summary>'+w.old.map(o=>'<h3>'+dateLabel(o.at)+'</h3>'+(id[0]==='2'?'<blockquote>'+esc(o.story)+'</blockquote>':detail(id,o))).join('')+'</details>':'')+'</details>').join(''):
 '<div class="helpbox"><h2>Review your student’s practice</h2><p>Ask your student to choose <b>My progress</b> and <b>Download report</b>. Load that file here to see each try, hints and story drafts.</p><p>Reports you load here stay in this browser until removed. A new report from the same learner replaces the previous copy.</p></div>'):
 teacherTab==='plans'?plans():teacherTab==='keys'?'<label>Select a lesson'+selectLesson(l.id,'selectLesson')+'</label><h2>'+l.title+'</h2><p>'+l.tip+'</p>'+(l.passage?'<blockquote>'+l.passage+'</blockquote>':'')+
 (l.questions?l.questions.map((q,i)=>'<div class="answerline"><b>'+(i+1)+'. '+(q.rule?esc(i?answers[i-1]:l.start)+' · '+q.rule+' · ':'')+esc(q.text)+'</b><p class="correct">'+esc(answers[i])+'</p><small>'+esc(q.hint)+'</small></div>').join(''):'<blockquote>'+l.text+'</blockquote>'+model(l.id)):
 '<h2>A 45-minute session</h2><p>Each of the 24 sessions has seven steps. The child presses Start, and each step leads to the next.</p>'+STEPS.map(s=>'<p><b>'+s.min+' minutes · '+s.name+'</b>　'+({warm:'Words from earlier sessions come back, with the missed ones first.',words:'Six words: hear each one, say it in a sentence, fit it in a gap, then spell it.',read:'A short reading with the new words, three questions, a proof sentence, the order of events and one minute of talk.',climb:'A ladder that ends on a word linked to the first.',fix:'One grammar rule, five mistakes to find and two sentences to build.',write:'A short piece with two or more of the new words.',last:'Five quick questions on today’s words.'})[s.k]+'</p>').join('')+'<p>If a step ends early, use its bonus round. If the class runs late, tap any later step at the top. Session plans shows every answer.</p><h2>A 15-minute routine</h2><p><b>5 minutes</b>　Choose a vocabulary lesson or ladder. Ask why the word fits before checking.</p><p><b>8 minutes</b>　Choose a story. Add a word from today’s game to the draft.</p><p><b>2 minutes</b>　Choose one line to improve. Download a fresh report for review.</p><p>Stars recognise completion. First-try results and support used are recorded separately. Story quality is for you to assess.</p>'
 sheet('teacher','<div class="row wrap"><h1>Teacher desk</h1>'+btn('lock',teacherFile?'Student view':'Lock desk','soft','Lock')+'</div><div class="pages">'+[['work','Student work'],['plans','Session plans'],['keys','Answer key'],['guide','Teaching guide']].map(([k,n])=>btn('tab:'+k,n,teacherTab===k?'btn small':'soft small')).join('')+'</div>'+body,'desk')
 if($('#planPick'))$('#planPick').onchange=e=>{planShown=+e.target.value;teacher()}
 if($('#selectLesson'))$('#selectLesson').onchange=e=>{teacherLesson=e.target.value;teacher()}
}
function note(){
 let s=viewing===-1?state:historyList[viewing]
 modal('Guide '+esc(s.alias),'<label>Next activity'+selectLesson(teacherLesson,'pick')+'</label><label>Your feedback<textarea id="message" maxlength="1000" placeholder="I noticed… Next time, try…"></textarea></label><p>'+ (viewing===-1?'This note will appear in the student’s notebook.':'Give the note file to your student to open in Notebook.')+'</p>'+btn('send',viewing===-1?'Save note':'Download note','btn','Send'))
}
function send(){
 let s=viewing===-1?state:historyList[viewing],n={type:'wordwind-note',for:s.id,pick:$('#pick').value,text:$('#message').value.trim()}
 if(!n.text){$('#message').setCustomValidity('Add a short note first.');$('#message').reportValidity();return}
 if(viewing===-1){state.assign=n.pick;state.notes[n.pick]=n.text;save();toast('Note saved to Notebook.')}else download(n,'Wordwind-Note')
 pop.close()
}
function handle(action,el){
 const [a,b]=action.split(':'),q=lesson?.questions?.[step]
 if(!['pick','next','sound','stage','lesson','track','letter','daily','listen','trip'].includes(a))ring('tap',track)
 if('speechSynthesis'in window&&a!=='listen')speechSynthesis.cancel()
 switch(a){
 case 'home':return home()
 case 'trip':return tripAct(action.slice(5),el)
 case 'settings':return settings()
 case 'sound':muted=!muted;localStorage.setItem('wv.quiet',muted?'yes':'no');nav();if(!muted)ring('right');if(pop.open)settings();return
 case 'motion':motion=!motion;writeStore('wordwind.motion',motion);nav();return settings()
 case 'close':return pop.close()
 case 'progress':return progress()
 case 'notebook':return notebook()
 case 'meet':ring('finish',1);return modal('Hi, I’m Pip!','<div class="pilot" aria-hidden="true"></div><p>Ready to fly? Start with five word questions, earn stars and save a tricky clue to your notebook.</p>'+btn('daily','Play daily quest','btn','Sparkles'))
 case 'letter':{
 const el=$('#word')
 if(!el||el.disabled||busy)return
 el.value=b==='back'?el.value.slice(0,-1):(el.value+b).slice(0,15)
 el.dispatchEvent(new Event('input',{bubbles:true}));ring('key',b==='back'?1:b.charCodeAt(0)%6)
 return
 }
 case 'daily':ring('open');return start('daily')
 case 'track':ring('open',+b);return trail(+b)
 case 'page':return trail(track,+b)
 case 'lesson':ring('open',+b[0]);return start(b)
 case 'pick':return pick(+b)
 case 'hint':record.items[step].hint=true;save();return feedback((q.tip||lesson.tip)+' '+q.hint,'hint')
 case 'next':if(step+1===lesson.questions.length)return finish();step++;ring('tap',track);return quiz()
 case 'pin':if(!state.pins.includes(q.id)){state.pins.push(q.id);save()}$('[data-act="pin"]').textContent='Saved';return toast('Saved in Notebook')
 case 'unpin':state.pins=state.pins.filter(x=>x!==b);save();return notebook()
 case 'listen':return listen()
 case 'retry':return start(lesson.id,true)
 case 'idea':return feedback('Picture the first five seconds. What can your character hear? What do they do with their hands?','hint')
 case 'stage':return goStage(+b)
 case 'export':download({type:'wordwind-1',student:state},'Wordwind-'+state.alias.replace(/[^a-z0-9]/gi,'-')+'-'+day());return toast('Report downloaded. Share it privately with your teacher.')
 case 'change':return modal('Your nickname','<p>Choose a nickname instead of your full name.</p><input aria-label="Nickname" maxlength="24" id="alias" value="'+esc(state.alias)+'">'+btn('savealias','Save nickname'))
 case 'savealias':state.alias=$('#alias').value.trim()||'Sky Fox';save();return progress()
 case 'restore':return importFile('restore')
 case 'clear':if(confirm('Clear all student work and saved notes on this device? Download a report first if you need a copy.')){state=fresh();save();home()}return
 case 'teacher':if(teacherFile){key=privateKey;historyList=readStore('wordwind.class',[]);viewing=0}return teacher()
 case 'unlock':return importFile('key')
 case 'lock':key=null;historyList=[];return home()
 case 'student':viewing=+b;return teacher()
 case 'tab':teacherTab=b;return teacher()
 case 'report':return importFile('report')
 case 'remove':if(confirm('Remove this copy of the report from the teacher desk?')){historyList.splice(viewing,1);viewing=teacherFile?0:-1;if(teacherFile)writeStore('wordwind.class',historyList);teacher()}return
 case 'note':return note()
 case 'send':return send()
 case 'feedback':return importFile('feedback')
 }
}
document.addEventListener('click',e=>{let button=e.target.closest('button[data-act]');if(button){e.preventDefault();handle(button.dataset.act,button)}})
document.addEventListener('keydown',e=>{
 if(section!=='play'||pop.open||track===2||e.target.matches('input,textarea,select'))return
 if(e.key==='Enter'&&e.target===app&&chosen){e.preventDefault();check()}
 if(track===0&&/^[123]$/.test(e.key))document.querySelectorAll('.option')[Number(e.key)-1]?.click()
})
$('#breeze').innerHTML=Array.from({length:16},(_,i)=>'<i style="--t:'+(12+i%6*3)+'s;--y:'+(8+i*53%87)+'%;--d:-'+(i*31%23)+'s"></i>').join('')
if(teacherFile)teacher();else home()
