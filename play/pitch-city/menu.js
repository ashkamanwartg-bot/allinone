const safety='https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages';
function modal(title,contents){
  stopReading();
  if(mode==='live')finish();
  if(mode==='waiting'){cleanup();timerArea()}
  panel.innerHTML='<div class="modalHead row between"><h2 id="panelTitle">'+title+'</h2>'+btn('close',I('x'),'iconBtn','aria-label="Close"')+'</div><div class="inner">'+contents+'<div id="panelStatus" role="status"></div></div>';
  if(!panel.open)panel.showModal();panel.scrollTop=0;
}
function grades(){
  modal('Choose a game',[2,8].map(g=>btn('grade'+g,'<span class="preview g'+g+'"></span><span><small>Grade '+g+' · '+tracks[g].focus+'</small><strong>'+tracks[g].name+'</strong></span>'+(g===grade?I('check'):'') ,'selectGame')).join('')+'<p class="note">Each game keeps its own stars on this device.</p>');
}
function coach(relay=false){
  const adult=grade===2||relay;
  modal('AI speaking coach','<div class="chips"><b>Grade '+grade+'</b><span>'+track.name+'</span></div>'+
  (grade===8?'<div class="switch">'+btn('coach','Teen prompt',!relay?'on':'')+btn('relay','Adult-led prompt',relay?'on':'')+'</div>':'')+
  (adult?'<p><b>For a grown-up</b> · You run the entire chat. Read each question to the child, listen away from ChatGPT, then type a short summary without names. Keep Voice off.</p>':
    '<p><b>For eligible teens</b> · Use your own account only if you’re at least 13, meet the local minimum age and have a parent or guardian’s permission if under 18. Otherwise, let an adult run the chat.</p>')+
  '<p class="note">Copy the prompt, open ChatGPT and send it in a new chat. '+(adult?'Only an adult should interact with ChatGPT.':'Then select '+external('https://help.openai.com/en/articles/20001274-chatgpt-voice','Voice')+' and answer aloud.')+' Leave out personal details. '+external(safety,'Age guidance')+'</p>'+
  '<textarea readonly id="prompt" aria-label="Practice prompt">'+(grade===2?prompts.child:relay?prompts.relay:prompts.teen)+'</textarea><div class="actions">'+
  external('https://chatgpt.com/','Open ChatGPT')+btn('copy',I('copy',18)+'Copy prompt','primary')+'</div><p class="note">Optional practice · The game sends nothing to ChatGPT. You choose what to paste.</p>');
}
async function copy(){
  const field=$('#prompt');let ok=false;
  try{await navigator.clipboard.writeText(field.value);ok=true}catch{field.focus();field.select();try{ok=document.execCommand('copy')}catch{}}
  if(ok){const b=$('[data-do="copy"]');if(b)b.innerHTML=I('check',18)+'Copied!';}
  else{field.focus();field.select();alertUser('The prompt is selected. Use your device’s Copy command.')}
}
function books(){
  modal('Books & guide','<div class="chips"><b>Grade '+grade+'</b><span>'+I('clock',17)+track.time+'</span></div><h3>Today’s session</h3>'+
  '<p>Play both levels. Read the passage out loud, solve the word challenge, then speak three times per level. The goal is a guide. Finish at your own pace. Check your own work for a star each turn.</p><aside>'+I('bulb',22)+track.guide+'</aside>'+
  '<h3>Our book picks</h3><p class="note">These books inspired the activities. Both games use original texts, so you can play without the books.</p>'+
  track.books.map(([title,by,url,reason],i)=>'<section class="book"><span class="eyebrow">'+(i?'Vocabulary':'Public speaking')+'</span><h4>'+external(url,title)+'</h4><small>'+by+'</small><p>'+reason+'</p></section>').join('')+
  '<h3>Practice & privacy</h3><p class="note">No student login or microphone is needed for the game. Your choices, best star counts, number of talks and sound setting are saved in this browser when available. Optional playback uses a temporary recording on this device. A timer stops after three minutes. The AI coach provides a copyable prompt for a separate ChatGPT conversation. An adult must handle that conversation for children under 13. '+external(safety,'Read the age guidance')+'.</p>'+btn('map',I('map',19)+'See the level plan','soft'));
}
function map(){
  let html='<p>Play the first two levels today. The next ten are planned for later sessions.</p>'+track.levels.map((l,i)=>btn('go'+i,art(i)+'<span><small>Level '+(i+1)+'</small><b>'+l.title+'</b></span>'+stars(progress[i]),'mapNow')).join('')+
  '<h3>Coming later</h3>';
  for(let i=0;i<track.later.length;i+=2)html+='<div class="later"><div>'+(3+i/2)+'</div><span><b>'+track.later[i]+'</b><small>'+track.later[i+1]+'</small></span></div>';
  modal(track.name+' map',html);
}
function score(){
  modal('Your stars','<div class="chips"><b>Grade '+grade+'</b><span>'+track.name+'</span></div><p>Each time you speak and check your work you can earn a star. Collect all six!</p>'+
    track.levels.map((l,i)=>btn('go'+i,art(i)+'<span><small>Level '+(i+1)+'</small><b>'+l.title+'</b></span>'+stars(progress[i]),'mapNow')).join('')+
    '<p class="note">'+(stored?'Progress is kept in this browser when storage is available. Replaying a level keeps your best score.':'Browser storage is off. Stars last until you close or refresh this page.')+'</p>'+btn('reset','Reset Grade '+grade+' progress','text'));
}
const handlers={
  home,grades,books,map,coach:()=>coach(),relay:()=>coach(true),copy,score,
  close:()=>panel.close(),read,quiz,listen,timer,finish,redo:()=>step==='spin'?spinner():perform(),earn,choose,spinner,spin,
  sound:()=>{Sound.toggle();header()},
  restart:()=>{round=0;choose()},
  reset:()=>modal('Reset stars?', '<p>This clears all Grade '+grade+' stars and choices in this browser. The other game stays the same.</p><div class="actions">'+btn('score','Keep stars','soft')+btn('clear','Reset stars','primary')+'</div>'),
  clear:()=>{progress.fill(0);choices[grade].fill(0);save(grade,progress);save('c'+grade,choices[grade]);panel.close();home()}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
  const a=b.dataset.do;
  if(!/^(answer|earn|timer|finish|sound|listen|spin$)/.test(a))Sound.tap();
  if(a.startsWith('grade')&&a!=='grades'){
    panel.close();if(a==='grade'+grade)return;spun=null;location.hash=a;return;
  }
  if(a.startsWith('go')){panel.close();startLevel(+a.slice(2));return}
  if(a.startsWith('answer')){answer(+a.slice(-1));return}
  if(a.startsWith('pick')){select(+a.slice(-1));return}
  handlers[a]?.();
});
panel.addEventListener('click',e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
window.addEventListener('hashchange',loadGrade);
window.addEventListener('pagehide',cleanup);
window.addEventListener('pageshow',e=>{if(e.persisted)loadGrade()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='live')finish();if(mode==='waiting'){cleanup();timerArea()}stopReading()}});
loadGrade();

