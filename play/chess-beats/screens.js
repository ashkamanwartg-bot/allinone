const $=id=>document.getElementById(id)
let world=0,stage=0,qIndex=0,q,version=0,bossIndex=-1,custom=-1,queue=[]
let state,steps,sub=0,hint=0,done=false,streak=0,focusMode=false,anim=[],transitionToken=0
const task=()=>steps[sub],L=()=>worlds[q.w]
const bossOrder=[0,2,1,0,1,2]
const keyOf=()=>custom>=0?'c'+custom:bossIndex>=0?'b'+bossIndex:stage===7?'p'+world+'-'+qIndex:'s'+world+'-'+stage
function blankState(){return {bad:'',preview:'',note:'',free:{p:q.p,s:q.from,count:0},frame:0,created:'',testing:false,tries:0}}
function resume(){
 let r=student.resume
 if(!r)return go(0,0)
 queue=r.queue||[];go(r.w,r.stage,r.i,r.boss,r.custom)
}
function go(w,s,i=null,boss=-1,personal=-1){
 endDrag();clearAnimation();audio.stop();hideDialog()
 world=w;stage=s;bossIndex=boss;custom=personal
 if(boss>=0)world=bossOrder[boss]
 version=student.rounds[boss>=0?3:world]%4
 qIndex=boss>=0?17+Number(boss>=3):i??[0,0,1,1,2,3,4,5,4,4][s]
 q=custom>=0?student.made[custom]:puzzles[world][version][qIndex]
 if(stage===7&&boss<0&&custom<0&&(!queue.includes(qIndex)||s===7&&i===null))queue=Array.from({length:17-qIndex},(_,j)=>j+qIndex)
 steps=lesson(q,s,qIndex,boss>=0)
 state=blankState();sub=hint=0;done=false;cursor=''
 if(stage===9){student.completed[keyOf()]=true}
 student.resume={w:world,stage,i:qIndex,boss,custom,queue}
 clockIn(keyOf());persist();render(true)
 if(stage===3||stage===6)demo()
}
function practice(w,replay=false){
 if(replay)student.rounds[w]++
 const weak=revise(w)
 queue=[...new Set([...weak,...Array.from({length:12},(_,i)=>i+5)])]
 go(w,7,queue[0])
}
function next(){
 if(custom>=0){showMap();return}
 if(stage===9){
  if(bossIndex>=0){showMap();return}
  if(world<2)go(world+1,0);else go(0,7,null,0)
  return
 }
 if(stage===7){
  if(bossIndex>=0){go(0,bossIndex===5?9:7,null,Math.min(5,bossIndex+1));return}
  const remaining=queue.slice(queue.indexOf(qIndex)+1)
  if(remaining.length)go(world,7,remaining[0])
  else go(world,8)
 }else if(stage===6)practice(world)
 else go(world,stage+1)
}
function clearAnimation(){anim.forEach(clearTimeout);anim=[];transitionToken++}
function demo(){
 clearAnimation();state.frame=0;render()
 const timer=matchMedia('(prefers-reduced-motion: reduce)').matches?280:1550
 for(let f=1;f<=3;f++)anim.push(setTimeout(()=>{
  state.frame=f;render()
  if(f===1){fly(q.from,q.to,true);audio.move(q.from,q.to,0)}
  else audio.touch(f+2)
 },f*timer))
}
function freeMoves(){return legal(state.free.p,state.free.s)}
function attemptText(){
 const t=task(),{from,to,w}=q
 if(stage===8&&!state.testing)return ['Move backwards from the gold ring. '+L().clue,'Try the marked start at '+from+', or invent a different one.','Place the '+L().hero+' at '+from+', then test the move to '+to+'.'][hint-1]
 return [t.hint,'Look at '+t.square+'. '+(t.type==='choice'?'Picture the attack from there.':'Follow the gold ring.'),(t.type==='choice'?t.correct+'. ':t.type==='tap'?'Tap '+t.correct+'. ':'Move to '+t.correct+'. ')+(t.test&&t.test!==to||t.sample&&t.sample!==to?describe(q,t.test||t.sample)+'.':proof(q))][hint-1]
}
function help(){
 if(hint===3)hint=0
 hint++;state.bad=state.preview='';state.note=attemptText()
 record('Hint '+hint,'hint',state.note);audio.touch(hint);render()
}
function resetRound(){
 const keep=state.testing,created=state.created,tries=state.tries
 state=blankState();sub=hint=0;done=false;cursor=''
 Object.assign(state,{testing:keep,created,tries})
 state.note=stage===1?'Back at the start. Try another path.':'Board reset. Take another look.'
 if(stage===8&&!keep){state.created='';state.note='Choose a fresh start.'}
 render();audio.touch(0)
}
function reject(answer,reason,square='',preview=''){
 streak=0;state.tries++;state.bad=square;state.preview=preview;state.note=reason
 record(answer,'retry',reason);audio.miss();render()
}
function pass(answer,a,b){
 const t=task()
 record(answer,'correct',t.type==='choice'?t.hint:proof(q))
 state.bad=state.preview='';hint=0;state.selected=false
 if(sub<steps.length-1){
  sub++
  state.note=t.type==='choice'&&t.test?'Prediction locked in. Play it to see!':t.test?describe(q,t.test)+'. Try the winning move now.':t.sample?'Right! '+describe(q,t.sample)+'.':t.reverse?'Yes! Now play it forwards.':t.type==='move'?describe(q,q.to)+'.':'That’s right! Keep going.'
  render()
  if(a&&b){fly(a,b);audio.move(a,b,1)}else audio.touch(4)
  return
 }
 done=true;streak++
 student.completed[keyOf()]=true
 if(stage===7&&custom<0)student.wins++
 if(stage===8){
  if(!student.made.some(m=>m.from===q.from&&fen(m.p)===fen(q.p)))student.made.push({...q})
  state.note='Saved! Your puzzle is on the map.'
 }else state.note=stage<6?['Two targets in a single hop!','The knight can’t budge!','No escape for the king!'][world]:proof(q)
 persist();render()
 if(a&&b){fly(a,b);audio.move(a,b,world===2?0:2,true)}
 audio.win(streak)
 pop(streak%2?'POP!':'ZAP!')
 if(stage===7&&custom<0&&student.wins%4===0){state.reward=true;render();showPad()}
}
function answerChoice(a){
 if(task().type!=='choice'||done)return
 const t=task()
 if(t.test){state.prediction=a;record(a,'prediction');sub++;state.note='Prediction locked in. Play it to see!';state.preview=state.bad='';hint=0;render();return}
 if(t.correct===a)pass(a)
 else reject(a,t.sample?'You tested a legal move. '+describe(q,t.sample)+'. '+L().next:'You found the move. Check the highlighted piece. '+t.hint,t.square)
}
function pickSquare(s){
 if(done||[3,6,9].includes(stage))return
 const t=task(),{w,p,from,to}=q,moveHero=L().hero
 if(stage===8&&!state.testing){
  if(!starts(q).includes(s)){
   reject(s,s===to?'That’s the finish! Choose a different square to start.':'The finish is set. Pick an empty start with a legal '+(w?'straight slide':'L jump')+' to '+to+' and neither king in check.',s)
  }else{
   state.created=s;state.bad='';state.note='Start on '+s+'. Now test your puzzle.';record(s,'built');audio.touch(y(s));render()
  }
  return
 }
 if(t.type==='choice'){state.note='Choose a prediction or explanation on the card.';render();return}
 if(t.type==='tap'){
  if(s===t.correct)pass(s)
  else reject(s,t.reverse?'The finish is right. '+t.hint:t.rings?'You’re checking the landings. Look for the one that fails. '+t.hint:'You’re looking on the board. '+t.hint,s)
  return
 }
 let a=stage===1?state.free.s:t.type==='take'?to:from
 if(s===a){
  state.selected=!state.selected;state.preview=state.bad='';state.note=state.selected?'Now choose a landing square.':L().short;render();audio.touch(y(a));return
 }
 const possible=stage===1?freeMoves():t.type==='take'?[t.correct]:legal(p,from)
 if(!possible.includes(s)){
  let board=stage===1?state.free.p:p,block=w&&between(a,s).find(j=>board[j])
  const reason=t.type==='take'?'The king moved. Jump from '+to+' to the black rook.':block?'You’re on the right line. The piece on '+block+' blocks it. Try a clear path.':board[s]?'That square is occupied. Keep both sides on the board and try an empty square.':w?'The rook is ready. Slide straight along a clear row or column.':'Start at '+a+'. Go two squares one way, then one across.'
  reject(a+' → '+s,reason,s);return
 }
 if(stage===1){
  let f=state.free
  f.p=moved(f.p,a,s);f.s=s;f.count++;state.bad=''
  const n=targets(f.p,w,s).length,hit=success(f.p,w,s)
  state.note=hit?'You found it! Keep exploring or make a prediction.':w===2?(new Chess(fen(f.p,'b')).inCheck()?'The king is attacked.':'Can you attack the king too?'):'Try a new square. Listen for each target.'
  audio.move(a,s,n,hit);record(a+' → '+s,'explore',n+' '+L().metric);render();fly(a,s);return
 }
 if(s!==t.correct&&custom>=0&&success(moved(p,a,s),w,s)){
  q={...q,to:s}
  if(!w)q.reply=new Chess(fen(moved(p,a,s),'b')).moves({verbose:true}).find(m=>m.piece==='k')?.to
  pass(a+' → '+s,a,s);return
 }
 if(s!==t.correct){
  const reason=stage===8?'That move starts correctly. Finish on the square you marked, '+to+'.':t.test?'That’s a legal move. Test the marked square '+t.correct+' first.':'Legal move from '+a+'! '+describe(q,s)+'. Retry from '+a+'. '+L().next
  reject(a+' → '+s,reason,s,s);audio.move(a,s,targets(moved(p,a,s),w,s).length);fly(a,s);return
 }
 if(t.test){
  let expected=t.test===q.to?'Yes':'No'
  if(state.prediction!==expected){
   sub=0;hint=0;reject(state.prediction,'Good test! '+describe(q,s)+'. Use the board to predict again.',s,s);return
  }
 }
 pass(a+' → '+s,a,s)
}
function testMake(){
 if(!state.created)return
 let f=state.created
 q={...q,p:moved(q.p,q.from,f),from:f}
 steps=lesson(q,8,qIndex);steps[0].rings=[q.to];state.testing=true;hint=0;state.note='Play the move you built. Finish on '+q.to+'.';state.bad='';render()
}
function pop(word){
 if(focusMode)return
 $('fx').innerHTML='<span>'+word+'</span>'
 clearTimeout(pop.timeout);pop.timeout=setTimeout(()=>$('fx').replaceChildren(),1150)
}
function render(scene=false){
 const boss=bossIndex>=0
 const game=$('game'),t=task()
 let last=document.activeElement?.dataset?.do,wasBoard=document.activeElement?.dataset?.square
 let title=boss?'Boss Battle!':L().title
 if(custom>=0)title='My Puzzle'
 if(stage===9)title=boss?'Boss Beaten!':'World Clear!'
 let current=stage<3?stage:stage<6?3:stage-2
 let tag=boss?'Boss · '+(bossIndex+1)+' / 6':stage===7&&custom<0?levelName(qIndex)+' · '+(queue.indexOf(qIndex)+1)+' / '+queue.length:custom>=0?'Puzzle maker':'World '+(world+1)
 let metric='',msg=L().hook,heading='Your move',prompt=t.prompt,controls='',mood='happy'
 const advance=(s)=>button('next',s,'purple wide',stage===9?'flag':'play')
 const reset=button('reset','Reset','white','reset'),hintBtn=button('hint',hint===3?'Hints again':hint?'Hint '+(hint+1)+' / 3':'Get a hint','yellow','hint')
 if(stage===1){
  const f=state.free,n=targets(f.p,world,f.s).length
  
  heading='Free play';prompt=L().free;msg='Higher squares sound higher. Each step gets a note.'
  metric='<div class="metrics"><div><b>'+n+'</b> '+L().metric+'</div><div><b>'+f.count+'</b> moves</div></div>'
  controls=reset+(f.count?advance('Predict'):'')
 }else if(stage===3||stage===6){
  let term=stage===6
  heading=term?L().term:'Watch closely'
  mood='talking'
  msg=term?(state.frame===0?notation[world]:proof(q)):['Follow my knight. Listen for three steps.','Watch the rook slide behind the knight.','Follow the rook all the way to the edge.'][world]
  if(term&&state.frame===3)metric='<p class="symbols">'+notation[world]+'</p>'
  prompt=term?L().idea:[
   'White starts on '+q.from+'. Watch the marked path.',
   'The '+L().hero+' travels to '+q.to+'.',
   ['One L reaches the king.','The rook sees the knight.','The rook attacks the king.'][world],
   ['Another L reaches the rook. Both are under attack!','Imagine the knight jumping away. Nothing else would shield the king.','Every striped exit is unsafe or occupied. No piece can block or take the rook.'][world]
  ][state.frame]
  controls=button('demo','Replay','white','reset')+(state.frame>=3?advance(term?'Practice':'Try together'):'')
 }else if(stage===8&&!state.testing){
  heading='Puzzle maker';mood='thinking';msg='You set the start. I’ll mark the finish!'
  prompt='Choose an empty square for the '+L().hero+'. It must reach '+q.to+' in one move without starting in check.'
  controls=hintBtn+(state.created?button('test','Test puzzle','purple','play'):reset)
 }else if(stage===9){
  heading=boss?'Finale complete':'Great work!'
  msg=boss?'Every tactic in tune! Time for a victory solo.':'That deserves a victory riff!'
  prompt=boss?'You solved all six mixed positions. Try another set or play your own tune.':'You made a puzzle and earned '+stars(student,world)+' of 12 practice stars in this world.'
  mood='dancing'
  controls=boss?button('againBoss','New battle','yellow','reset')+advance('Map'):button('again','Replay','white','reset')+advance('Next World')
  if(boss)metric=button('pad','Music pad','yellow wide','note')
 }else{
  controls=hintBtn+reset
  if(stage===2){heading='Predict & test';msg='Think first. Then play the move to check your idea.'}
  if(stage===4){heading='Together';msg='I’ll help you spot the important pieces.'}
  if(stage===5){heading='Your turn';msg='Try it on your own. You can always ask for a hint.'}
  if(stage===7){
   heading=boss?'Round '+(bossIndex+1):custom>=0?'Play your creation':forms[qIndex-5]
   msg=boss?'Read the board. Which tactic will work here?':L().short
   if(t.type==='build')metric='<div class="reserve">'+chessman(q.p[q.from])+' Tap a landing to place me.</div>'
  }
  if(stage===8){heading='Test your puzzle';msg='One move from your new starting square.'}
  if(t.type==='choice')metric='<div class="choices">'+t.options.map((a,i)=>button('choose:'+i,a,'white')).join('')+'</div>'
  if(steps.length>1)heading+=' · '+(sub+1)+'/'+steps.length
 }
 if(state.note)msg=state.note
 if(state.bad)mood='encouraging'
 else if(hint||t.type==='choice')mood='thinking'
 if(done){
  mood='celebrating';heading=state.tries?'You got it!':'Brilliant!'
  metric=state.reward?button('pad','Play music pad','yellow wide','note'):''
  prompt=stage<6?['Both targets light up. The king must move first.','The rook, knight and king are in one line.','The king is attacked with no legal reply.'][world]:L().idea
  controls=advance(custom>=0?'My puzzles':stage===7?boss?bossIndex===5?'Finish battle':'Next round':qIndex===queue.at(-1)?'Make a puzzle':'Next puzzle':['Explore','Predict','Watch','Together','Solo','See the rule','Practice','Make','Finish world'][stage])
 }
 const long=msg.length>95
 const progress=Array.from({length:7},(_,i)=>'<i class="'+(i<current?'past':i===current?'now':'')+'"></i>').join('')
 const sticker='<div class="eyebrow"><span class="tag">'+icon(boss?'star':'flag')+tag+'</span>'+(!boss&&custom<0&&stage!==7&&stage!==9?'<span class="steps" role="img" aria-label="Step '+(current+1)+' of 7">'+progress+'</span>':'')+'</div>'
 const text=heading+'. '+prompt+' '+(state.note||stage===0?msg:'')
 state.speech=text
 drawBar()
 game.className=scene?'arrive':''
 game.innerHTML=`<section class="playfield"><div class="board-rim"><div id="board" role="grid" aria-label="Chessboard. White to move. Use arrow keys and Enter or tap a square."></div></div>
 <section class="side ${long?'long':''}">${sticker}
 <h1>${title.split(' ').map((w,i)=>'<span class="'+(i?'accent':'')+'">'+w+'</span>').join(' ')}</h1>
 <div class="story">${tempo(mood)}<div class="bubble">${esc(msg)}</div></div>
 <div class="card">
 <div class="cardhead"><h2>${icon(done?'check':stage===0?'target':stage===9?'star':'play')}${heading}</h2>${button('listen','','listen','sound','Read instructions aloud')}</div>
 <p>${esc(prompt)}</p>${metric}
 <div class="actions">${controls}</div>
 </div></section></section>`
 renderBoard();bindBoard()
 $('live').textContent=msg+' '+prompt
 if(scene){window.scrollTo({top:0,behavior:'instant'});audio.read(text)}
 else{
  if(wasBoard&&done)$('game').querySelector('[data-do="next"]')?.focus({preventScroll:true})
  else if(wasBoard&&!done)$('board')?.querySelector('[tabindex="0"]')?.focus({preventScroll:true})
  else if(last)Array.from(document.querySelectorAll('button')).find(b=>b.dataset.do===last)?.focus({preventScroll:true})
  if(![3,6].includes(stage))audio.read(text)
 }
}
function button(id,label,cls='',ico='',aria=''){
 return '<button type="button" data-do="'+id+'" class="'+cls+'"'+(aria?' aria-label="'+esc(aria)+'" title="'+esc(aria)+'"':'')+'>'+(ico?icon(ico):'')+label+'</button>'
}
function drawBar(){
 const n=stars(),m=audio.settings.mute
 document.body.classList.toggle('focus',focusMode)
 $('bar').innerHTML=`<div class="nav"><div class="logo"><img src="assets/crown.svg" alt="">Chess<span>Beats</span></div>
 <div class="score" aria-label="${n} of 36 practice stars">${icon('star')}<div class="track"><div style="width:${n/36*100}%"></div></div><b>${n} / 36</b></div>
 <div class="tools">${button('mute','','square',m?'mute':'sound',m?'Unmute':'Mute all')+button('audio','','square','mix','Sound settings')+button('focus','','square focusBtn',focusMode?'exit':'focus',focusMode?'Exit focus mode':'Focus mode')+button('map','<span>Map</span>','purple map','map','World map')}</div></div>`
 $('bottom').innerHTML=`<a class="learn" href="https://learnfunlive.com" rel="noopener" target="_blank">Learn<span>Fun</span></a><div>${button('profiles',esc(student.name),'plain','user')+button('parents','For parents','plain','book')+button('teacher','Teacher view','plain','teach')}</div>`
 if(!storageOK)$('bottom').insertAdjacentHTML('beforeend','<strong>Browser storage unavailable. Progress will last for this session.</strong>')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b)return
 const [act,n]=b.dataset.do.split(':'),a=+n
 const commands={
 next,hint:help,reset:resetRound,demo,test:testMake,choose:()=>answerChoice(task().options[a]),
 map:showMap,parents:showParents,teacher:()=>showTeacher(),profiles:showProfiles,close:hideDialog,
 mute:()=>{audio.toggle('mute');drawBar();if(!audio.settings.mute)audio.touch(4)},
 focus:()=>{focusMode=!focusMode;drawBar()},
 audio:showAudio,listen:()=>{if(!audio.canTalk){notice('Speech is unavailable on this device. '+state.speech);return}if(audio.settings.mute){audio.toggle('mute');drawBar()}audio.read(state.speech,true)},
 sound:()=>{audio.toggle(n);drawBar();showAudio();if(n==='voice'&&audio.settings.voice)audio.read(state.speech)},
 pad:showPad,key:()=>padNote(a),tune:playTune,clearTune:()=>{tune=[];showPad()},
 world:()=>go(a,0),chapter:()=>go(world,a),practice:()=>practice(a),again:()=>practice(world,true),
 boss:()=>go(0,7,null,0),againBoss:()=>{student.rounds[3]++;go(0,7,null,0)},
 custom:()=>go(student.made[a].w,7,5,-1,a),person:()=>switchTo(a),report:()=>switchTo(a,true),
 print:()=>window.print(),wipe:()=>confirmWipe(),confirmWipe:()=>resetProfile(),answers:()=>answerKey(a),backTeacher:()=>showTeacher(),startSet:()=>practice(a,true)
 }
 if(commands[act])commands[act]()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&focusMode&&!$('panel').open){focusMode=false;drawBar()}
 if($('panel').open&&$('pads')&&/^[1-6]$/.test(e.key)&&!e.repeat)padNote(+e.key-1)
})
resume()
