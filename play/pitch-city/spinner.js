// Talk Spinner: an endless speaking round for when both levels are done.
const talks={
  2:{
    title:'Talk Spinner',skill:'Spin a silly story, then tell it!',
    who:['a shy octopus','a sleepy robot','a tiny giant','a brave snail','a singing cactus','a dragon with a cold','a lost cloud','a penguin in boots'],
    where:['inside a teapot','on the moon','at the bottom of the sea','on a rainbow bridge','in a toy shop at night','on a runaway train','in a giant’s pocket','at a pirate party'],
    what:['loses its favourite hat','finds a door that hums','must make a king laugh','has to share one last cookie','hears a tap, tap, tap','turns bright green','makes a new friend','wins a very odd race'],
    task:(a,b,c)=>'Tell a story about <mark>'+a+'</mark> <mark>'+b+'</mark> who <mark>'+c+'</mark>. What happens at the end?',
    cues:['First … Then … At last …','Use a funny voice for one character.','Add a sound, like WHOOSH or PLOP!','Tell us how it felt.'],
    check:'I told a beginning, a middle and an end.',goal:30
  },
  8:{
    title:'Hot Topic Spinner',skill:'Spin a topic and argue it with no notes.',
    who:['every student','your school council','a town mayor','a busy parent','a phone company','a head teacher','a sports coach','a group of ten-year-olds'],
    where:['homework should be replaced by projects','school should start an hour later','phones should be locked away in lessons','every student should learn to cook','cities should close one street to cars','exams should allow one page of notes','students should help choose the lunch menu','everyone should learn public speaking'],
    what:['open with a question','include a ten-second story','answer the strongest objection','use one comparison','use the word feasible','name one trade-off','end with a clear request','pause for two full seconds'],
    task:(a,b,c)=>'Convince <mark>'+a+'</mark> that <mark>'+b+'</mark>. Your twist: <mark>'+c+'</mark>.',
    cues:['My point is … One reason is … For example … So …','Some people say … I see why, but …','Picture this …','Now argue the other side. Which was harder?'],
    check:'I gave a point, a reason and an example.',goal:60
  }
};
let spun=null,spins=0;
const any=(list,not)=>{let v;do{v=list[Math.floor(Math.random()*list.length)]}while(v===not&&list.length>1);return v};
function spinPick(){
  const t=talks[grade],o=spun||{};
  spun={who:any(t.who,o.who),where:any(t.where,o.where),what:any(t.what,o.what),cue:any(t.cues,o.cue)};
}
function spinner(){
  const t=talks[grade],total=safeRead('talks'+grade,0);
  cleanup();step='spin';if(!spun)spinPick();
  draw('<div class="game"><div class="strip">'+btn('home',I('home',17)+'Levels','link')+'<strong class="talkCount">'+I('voice',19)+total+' talk'+(total===1?'':'s')+' given</strong></div>'+
    '<section class="board spin"><article><div class="row between"><h1>'+t.title+'</h1>'+listenButton()+'</div>'+
    '<div class="reels" aria-hidden="true"><div>'+spun.who+'</div><div>'+spun.where+'</div><div>'+spun.what+'</div></div>'+
    '<p class="task" aria-live="polite">'+t.task(spun.who,spun.where,spun.what)+'</p>'+
    '<aside class="cue">'+I('voice')+'<div>'+spun.cue+'</div></aside><div id="timerArea"></div></article></section></div>');
  timerArea();
}
function spin(){
  if(mode==='live')return;
  const t=talks[grade],reels=[...document.querySelectorAll('.reels div')];
  const quick=matchMedia('(prefers-reduced-motion: reduce)').matches;
  spinPick();if(quick){spinner();return}
  document.querySelectorAll('.board.spin .actions button').forEach(b=>b.disabled=true);
  const run=++spins;let n=0;
  const roll=setInterval(()=>{
    if(run!==spins||step!=='spin'||!document.body.contains(reels[0])){clearInterval(roll);return}
    n++;Sound.spin(n);
    reels.forEach((r,i)=>r.textContent=any([t.who,t.where,t.what][i]));
    if(n>=10){clearInterval(roll);spinner();Sound.right()}
  },85);
}
const spinText=()=>{const t=talks[grade];return t.task(spun.who,spun.where,spun.what).replace(/<[^>]+>/g,'')};
function talkDone(){
  if(!$('#did')?.checked)return;
  save('talks'+grade,safeRead('talks'+grade,0)+1);
  Sound.star();confetti();spinPick();spinner();alertUser('Great talk! Here is a new one.');
}
