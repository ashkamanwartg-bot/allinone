const $=s=>document.querySelector(s);
const nav=$('#nav'), app=$('#app'), panel=$('#panel');
const glyphs={
  play:'<path d="M6 4.6V19.4Q6 22 8.5 20.6L20 13.4Q22 12 20 10.6L8.5 3.4Q6 2 6 4.6" fill="currentColor" stroke="none"/>',
  star:'<path d="m12 2 3.1 6.35 7 1.03-5.05 4.94 1.19 6.97L12 18l-6.24 3.29 1.19-6.97L1.9 9.38l7-1.03Z" fill="currentColor"/>',
  book:'<path d="M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1Zm0 0v15"/>',
  ai:'<path d="M10 3C9 10 8 11 2 12c6 1 7 2 8 9 1-7 2-8 8-9-6-1-7-2-8-9Zm9-2v6m-3-3h6m-2 13v4m-2-2h4"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  flag:'<path d="M5 22V4c5-5 9 4 16-1v11c-7 5-11-4-16 1" />',
  map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 11v1a7 7 0 1 0 14 0v-1m-7 7v3m-4 1h8"/>',
  voice:'<path d="M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q7 7 0 14"/>',
  retry:'<path d="M3 5v6h6m-6 0a9 9 0 1 1 1 6"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 15q-2 0-2-2V5q0-3 3-3h8q2 0 2 2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m17 7-3 7-7 3 3-7z" fill="currentColor"/>',
  bulb:'<path d="M9 17c0-3-4-4-4-8A7 7 0 0 1 19 9c0 4-4 5-4 8zm1 4h4"/>',
  cup:'<path d="M6 3h12v5c0 10-12 10-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v5m-5 0h10"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',
  spin:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8m0-5v5h-5M21 12a9 9 0 0 1-15 6.7L3 16m0 5v-5h5"/>',
  home:'<path d="M3 10 12 2l9 8v11h-6v-7H9v7H3z"/>',
  library:'<rect x="3" y="4" width="4" height="16" rx="1"/><rect x="7" y="4" width="5" height="16" rx="1"/><path d="m13 5 4-1 5 15-4 1z"/>'
};
const I=(n,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+glyphs[n]+'</svg>';
const logo='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#7047ec" d="M3 22C3 9 11 3 24 3s21 6 21 19-8 19-21 19c-2 0-4 0-6-.5L9 45q-2 1-2-1l1-9q-5-4-5-13Z"/><path stroke="#fff" stroke-width="3.6" stroke-linecap="round" d="M13 20v5m7-11v16m7-19v22m7-16v10"/></svg>';
const btn=(action,label,style='',attr='')=>'<button type="button" data-do="'+action+'" class="'+style+'" '+attr+'>'+label+'</button>';
const external=(url,text)=>'<a rel="noopener noreferrer" target="_blank" href="'+url+'">'+text+'</a>';
const art=(i,style='')=>'<div role="img" aria-label="'+track.levels[i].picture+'" class="art tile'+(i+(grade===8?2:0))+' '+style+'"></div>';
const star=(yes=true)=>'<span class="star '+(yes?'gold':'')+'">'+I('star',20)+'</span>';
const stars=n=>'<span class="stars" role="img" aria-label="'+n+' of 3 stars">'+[0,1,2].map(i=>star(i<n)).join('')+'</span>';
const levelLabel=i=>'<span class="eyebrow">Level '+(i+1)+'</span>';
const safeRead=(key,def)=>{try{return JSON.parse(localStorage.getItem('sq-v1-'+key))??def}catch{return def}};
let stored=true;
const save=(key,value)=>{try{localStorage.setItem('sq-v1-'+key,JSON.stringify(value))}catch{stored=false}};
const records={2:safeRead(2,[0,0]),8:safeRead(8,[0,0])};
const choices={2:safeRead('c2',[0,0]),8:safeRead('c8',[0,0])};
let grade,track,progress,idx=0,lesson,step='home',round=0,pick=0,solved=false,toastHandle;
let speaking=false,started=0,tick=0,elapsed=0,mode='ready',stream,recorder,clip,token=0;
const linkGrade=()=>location.hash==='#grade8'?8:location.hash==='#grade2'?2:Number(document.body.dataset.start);
function alertUser(message){
  const el=panel.open?$('#panelStatus'):$('#notice');if(!el)return;
  el.textContent=message;clearTimeout(toastHandle);toastHandle=setTimeout(()=>el.textContent='',4500);
}
function loadGrade(){
  cleanup();if(panel.open)panel.close();grade=linkGrade();track=tracks[grade];progress=records[grade];
  document.body.dataset.grade=grade; document.title=track.name+': Grade '+grade+' speaking game | LearnFun';
  home();
}
function header(){
  nav.innerHTML=btn('home',logo+'<span>Speak<span>Quest</span></span>','brand','aria-label="SpeakQuest home"')+
    '<div class="separator"></div>'+btn('grades','Grade '+grade+I('down',16),'grade','aria-haspopup="dialog" aria-label="Grade '+grade+', switch grade"')+
    '<div class="spacer"></div>'+btn('books',I('book')+'<span>Books<span class="wide"> & guide</span></span>','navlink','aria-label="Books and guide"')+
    btn('coach',I('ai')+'<span>AI coach</span>','coach','aria-label="AI coach"')+
    btn('sound',I(Sound.on?'sound':'mute'),'navlink soundBtn','aria-label="Sounds" aria-pressed="'+Sound.on+'"')+
    '<div class="separator last"></div>'+btn('score',star()+'<b>'+progress.reduce((a,b)=>a+b,0)+' <span>/ 6</span></b>','score','aria-label="View progress, '+progress.reduce((a,b)=>a+b,0)+' of 6 stars"');
}
function draw(html){
  stopReading();header();app.innerHTML=html;window.scrollTo(0,0);app.focus({preventScroll:true});
}
function home(){
  cleanup();step='home';
  const next=progress.findIndex(n=>n<3);
  draw('<section class="hero"><div class="intro"><div class="world">'+I('compass',18)+' World 1</div>'+
    '<h1>'+track.name+'</h1><p>'+track.intro+'</p>'+
    btn('go'+Math.max(next,0),I(next===-1?'retry':'play',22)+(next===-1?'Play again':(progress[next]?'Continue level ':'Start level ')+(next+1)),'primary heroPlay')+'</div></section>'+
    '<section class="levels"><div class="row between"><h2>Today’s levels</h2>'+btn('map',I('map',19)+'Level map','link')+'</div>'+
    '<div class="cards">'+track.levels.map((l,i)=>btn('go'+i,art(i)+'<span class="cardText">'+levelLabel(i)+'<strong>'+l.title+'</strong><span class="summary">'+l.skill+'</span>'+stars(progress[i])+'</span><span class="play">'+I(progress[i]===3?'retry':'play',22)+'</span>','card')).join('')+'</div>'+
    btn('spinner','<span class="spinBadge">'+I('spin',34)+'</span><span class="cardText"><span class="eyebrow">Bonus · never runs out</span><strong>'+talks[grade].title+'</strong><span class="summary">'+talks[grade].skill+'</span></span><span class="play">'+I('play',22)+'</span>','card spinCard')+'</section>'+
    '<footer><span>Free from <a href="https://learnfunlive.com/">LearnFun</a></span><span>Grown-ups: '+external('https://wa.me/918002416363','ask about live classes on WhatsApp')+'</span></footer>');
}
function startLevel(i){
  cleanup();idx=i;lesson=track.levels[i];round=progress[idx]%3;
  pick=choices[grade][idx];solved=false;read();
}
function shell(html){
  let stage=step==='read'?0:step==='pick'?1:round+2;
  const labels=['Read','Words','Speak 1','Speak 2','Speak 3'];
  draw('<div class="game"><div class="strip">'+btn('home',I('home',17)+'Levels','link')+
       '<div class="steps" aria-label="Step '+(stage+1)+' of 5">'+labels.map((name,j)=>'<span class="'+(j<stage?'done':j===stage?'active':'')+'">'+name+'</span>').join('')+'</div>'+stars(progress[idx])+'</div>'+
       '<section class="board"><div class="scene">'+art(idx)+'<div>'+levelLabel(idx)+'<h2>'+lesson.title+'</h2></div></div>'+
       '<article>'+html+'</article></section></div>');
}
function listenButton(){return btn('listen',I('sound',19)+'Listen','listen soft')}
function read(){
  step='read';
  shell('<div class="row between"><h1>Read aloud</h1>'+listenButton()+'</div><p class="story">'+lesson.reading.replace(/\*(.*?)\*/g,'<mark>$1</mark>')+'</p>'+
  '<aside>'+I('bulb',23)+'<div>'+lesson.tip+'</div></aside><div class="actions">'+btn('quiz','I read it aloud','primary')+'</div>');
}
function quiz(){
  step='pick';
  if(solved){return choose()}
  shell('<div class="row between"><h1>Word challenge</h1>'+listenButton()+'</div><p class="lead">'+lesson.question+'</p>'+
    '<div class="answers">'+lesson.answers.map((text,i)=>btn('answer'+i,'<span>'+('ABC'[i])+'</span>'+text,'answer')).join('')+'</div>'+
    '<div id="feedback" role="status"></div>'+btn('read',I('book',17)+'Read again','link back'));
}
function answer(i){
  if(i!==lesson.correct){$('[data-do="answer'+i+'"]').classList.add('miss');$('#feedback').textContent=lesson.clues[i];Sound.hint();return}
  solved=true;Sound.right();choose();
}
function choose(){
  shell('<div class="row between"><h1>'+ (grade===2?'You got it!':'Exactly right.') +'</h1>'+listenButton()+'</div><aside class="correct">'+I('check',23)+lesson.why+'</aside>'+
    '<p class="lead">'+lesson.choose+'</p><div class="answers">'+lesson.options.map((text,i)=>btn('pick'+i,'<span>'+('ABC'[i])+'</span>'+text,'answer')).join('')+'</div>'+
    (round?'<p class="note">Continue at turn '+(round+1)+' or '+btn('restart','practice from turn 1','text')+'.</p>':''));
}
function select(i){
  pick=i;choices[grade][idx]=i;save('c'+grade,choices[grade]);
  if(grade===8&&idx===0&&progress[1]===0){choices[8][1]=i;save('c8',choices[8])}
  perform();
}
function promptText(){
  const s=lesson.rounds[round][2].replaceAll('{pick}',lesson.options[pick].toLowerCase()).replaceAll('{twist}',lesson.twists[pick]);
  return s;
}
function perform(){
  cleanup();step='speak';const [label,target,,cue]=lesson.rounds[round];
  shell('<div class="row between"><div class="eyebrow">Speaking turn '+(round+1)+' of 3</div>'+listenButton()+'</div><h1>'+label+'</h1><p class="task">'+promptText()+'</p>'+
    '<aside class="cue">'+I('voice')+'<div>'+cue+'</div></aside><div id="timerArea"></div>');
  timerArea();
}
const turn=()=>step==='spin'?{goal:talks[grade].goal,check:talks[grade].check,tip:spun.cue}:{goal:lesson.rounds[round][1],check:lesson.rounds[round][4],tip:lesson.rounds[round][5]};
function timerArea(){
  let target=turn().goal, area=$('#timerArea');
  if(!area)return;
  if(mode==='finished'){
    const {check,tip}=turn();
    area.innerHTML='<div class="row timeEnd">'+I('clock',18)+'<strong>'+elapsed+'s</strong> of practice · '+target+'s goal</div><div id="replay"></div>'+
      '<label class="confirm"><input type="checkbox" id="did"> <span>'+check+'</span></label><p class="note">'+tip+'</p><div class="actions">'+
      btn('redo',I('retry',17)+'Try again','soft')+btn('earn',star()+(step==='spin'?'Next talk':'Claim star'),'primary','disabled')+'</div>';
    $('#did').onchange=e=>$('[data-do="earn"]').disabled=!e.target.checked;
    if(clip)showClip();
    return;
  }
  if(mode==='waiting'){
    area.innerHTML='<p class="note">Waiting for microphone access…</p>'+btn('redo','Use timer only','soft');return;
  }
  const live=mode==='live';
  area.innerHTML='<div class="timer"><div class="row between"><span class="row">'+I(live?'voice':'clock',19)+'<b id="seconds">'+(live?'0s':'Goal')+'</b><span> / '+target+'s</span></span><strong id="hint">'+(live?(stream?'Recording here':'Speak out loud'):'Take your time')+'</strong></div><div class="track"><div id="fill"></div></div></div>'+
  (!live?'<details class="recordOpt"><summary>Want to hear yourself?</summary><label><input id="rec" type="checkbox"> Record this turn on this device</label><div class="note">Only with a grown-up’s OK. No upload. The clip clears when you retry, leave or move on.</div></details>':'')+
  '<div class="actions">'+(!live?(step==='spin'?btn('spin',I('spin',18)+'Spin again','soft'):btn('choose','Change choice','link')):'')+
    (live?btn('finish',I('stop',18)+'I’m done','primary','disabled'):btn('timer',I('mic',21)+'Start speaking','primary'))+'</div>';
  if(!live)$('#rec').onchange=e=>$('[data-do="timer"]').innerHTML=I('mic',21)+(e.target.checked?'Record & speak':'Start speaking');
}
function stopStream(){
  if(recorder&&recorder.state!=='inactive')recorder.stop();
  if(stream)stream.getTracks().forEach(t=>t.stop());
  stream=null;recorder=null;
}
function cleanup(){
  token++;clearInterval(tick);stopReading();stopStream();
  if(clip){URL.revokeObjectURL(clip);clip=null}
  elapsed=0;mode='ready';
}
function showClip(){if($('#replay'))$('#replay').innerHTML='<audio controls aria-label="Listen to this turn" src="'+clip+'"></audio>'}
async function timer(){
  if(mode!=='ready')return;
  stopReading();const useMic=$('#rec').checked;let current=++token;
  if(useMic){
    mode='waiting';timerArea();
    try{
      if(!window.MediaRecorder||!navigator.mediaDevices)throw Error('unsupported');
      const grant=await navigator.mediaDevices.getUserMedia({audio:true});
      if(current!==token){grant.getTracks().forEach(t=>t.stop());return}
      stream=grant;recorder=new MediaRecorder(stream);
      const parts=[];recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
      recorder.onstop=()=>{if(token!==current)return;
        if(parts.length){clip=URL.createObjectURL(new Blob(parts,{type:parts[0].type}));showClip()}
        else alertUser('No clip available. You can try again with the timer.')};
      recorder.start();
    }catch(err){
      if(current!==token)return;
      stopStream();mode='ready';timerArea();alertUser('Microphone unavailable. Start again to use just the timer.');return;
    }
  }
  mode='live';timerArea();started=Date.now();
  let target=turn().goal;
  tick=setInterval(()=>{
    elapsed=Math.floor((Date.now()-started)/1000);
    $('#seconds').textContent=elapsed+'s';
    $('#fill').style.width=Math.min(100,100*elapsed/target)+'%';
    if(elapsed>=3)$('[data-do="finish"]').disabled=false;
    if(elapsed>=target)$('#hint').textContent='Goal reached! Finish your thought.';
    if(elapsed>=180)finish();
  },200);
}
function finish(){
  if(mode!=='live')return;
  clearInterval(tick);mode='finished';stopStream();timerArea();
}
function earn(){
  if(step==='spin'){talkDone();return}
  if(!$('#did')?.checked)return;
  cleanup();progress[idx]=Math.max(progress[idx],round+1);save(grade,progress);
  if(round<2){Sound.star();round++;perform();alertUser('Star earned! Try the next turn.');return}
  clearTimeout(toastHandle);$('#notice').textContent='';Sound.level();
  step='end';let next=idx===0?1:0;
  draw('<section class="end"><div class="prize">'+I('cup',52)+'</div>'+stars(3)+'<h1>'+lesson.badge+'!</h1><p>You finished <strong>'+lesson.title+'</strong>.</p>'+
    '<aside>'+I('voice')+lesson.reflect+'</aside><div class="actions">'+btn('home','All levels','soft')+
    (progress[next]<3?btn('go'+next,I('play',18)+'Play level '+(next+1),'primary'):btn('spinner',I('spin',20)+talks[grade].title,'primary'))+'</div>'+
    btn('go'+idx,I('retry',16)+'Play again','link back')+'</section>');
  confetti();
}
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let i=0;i<36;i++){
    const dot=document.createElement('i');dot.className='confetti';dot.style.cssText='left:'+Math.random()*100+'%;background:'+['#f9b40d','#7656ef','#16bfa5','#ff7170'][i%4]+';animation-delay:'+Math.random()*0.45+'s';
    app.append(dot);setTimeout(()=>dot.remove(),2500);
  }
}
function stopReading(){
  if('speechSynthesis' in window&&speaking){window.speechSynthesis.cancel()}
  speaking=false;const b=$('.listen');if(b)b.innerHTML=I('sound',19)+'Listen';
}
function listen(){
  if(speaking){stopReading();return}
  if(!window.speechSynthesis){alertUser('Read together with a partner. This browser has no read-aloud voice.');return}
  const content=step==='spin'?spinText()+' '+spun.cue:step==='read'?lesson.reading.replaceAll('*','')+' '+lesson.tip:step==='pick'?(solved?lesson.why+' '+lesson.choose+' '+lesson.options.join('. '):lesson.question+' '+lesson.answers.join('. ')):promptText()+' '+lesson.rounds[round][3];
  const u=new SpeechSynthesisUtterance(content);u.lang='en-US';u.rate=grade===2?.83:.95;
  speaking=u;
  u.onend=()=>{if(speaking===u)stopReading()};u.onerror=()=>{if(speaking===u){stopReading();alertUser('Read aloud with a partner. No voice is available here.')}};
  $('.listen').innerHTML=I('stop',15)+'Stop';
  window.speechSynthesis.speak(u);
}

