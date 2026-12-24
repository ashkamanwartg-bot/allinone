'use strict';

const arrow = code => `<span class="arrow ${code}" role="img" aria-label="${direction[code][2]}">${icon('dir')}</span>`;
const sweet = n => `<span role="img" aria-label="${sweets[n]}">${icon('sweet'+n)}</span>`;
const pause = duration => new Promise(resolve=>setTimeout(resolve,reduced?20:duration));
const action = (key,label,cls='flat',off=false) => `<button data-action="${key}" class="${cls}" ${off?'disabled':''}>${label}</button>`;
function initialGame(i,j,variant){
  const world=worlds[i],level=variant||world.levels[j];
  return {world,level,i,j,practice:!!variant,face:level.face,position:level.map?startPoint(level.map):null,steps:level.start?[...level.start]:[],
    times:1, selected:-1, answer:[], round:0, running:false, complete:false, wrong:-1, hint:false};
}
function play(i,j,variant=null){
  popup.close();
  session++; game=initialGame(i,j,variant);if(!variant)region=Math.floor(i/6);
  const {world:w,level:l}=game;
  page=variant?'practice':'play';head();
  document.body.dataset.page='play';
  main.innerHTML=`<section class="player" style="--shade:${w.shade};--accent:${w.color}">
    <div class="player-bar">${variant?'<button data-page="practice" class="flat">'+icon('dice')+'Practice</button>':'<button data-page="map" class="flat">'+icon('map')+' Map</button>'}
      <h1>${w.title}</h1>
      ${variant?'<button data-practice="'+i+'" class="flat">'+icon("again")+'New</button>':`<div class="levels" aria-label="Puzzles">${w.levels.map((lev,n)=>`<button data-world="${i}" data-level="${n}" aria-label="Puzzle ${n+1}. ${lev.name}" ${n===j?'aria-current="step"':''}>${won(i,n)?icon('star'):n+1}</button>`).join('')}</div>`}
    </div>
    <div class="lesson">
      <div class="task">${bot}<div><h2 tabindex="-1">${l.name}</h2><p>${w.prompt}</p></div>
      <div class="assist">${action('demo',icon('play')+'Show me')}${action('hint',icon('light')+'Hint')}</div></div>
      <div id="feedback" role="status" aria-live="polite">${w.lesson}</div>
      <div class="game-body ${l.map?'spatial':'symbols game-'+i}">
        <div id="board"></div>
        <div id="controls"></div>
      </div>
    </div>
    </section>`;
  if(i>=6&&!l.map)beginChallenge();else {setBoard(); controls();}
  window.scrollTo(0,0);
  $('.task h2').focus({preventScroll:true});
}
function tell(text,type=''){
  const el=$('#feedback');
  el.className=type;
  el.innerHTML=text;
}
function setBoard(){
  const {world,level:l,i,round,answer}=game;
  const board=$('#board');
  if(l.map){
    const n=l.map.length;
    const cells=l.map.flatMap(row=>Array.from(row,c=>{
      const name=c==='#'?'obstacle':c==='B'?'start':i===21?'paint here':c==='F'?'flag':c==='*'?'star':'path';
      const picture=i===21?'':c==='#'?icon(i===3?'ice':'tree'):c==='F'?icon('flag'):c==='*'?icon('star'):'';
      return `<span class="tile ${c==='#'?'wall':''} ${i===21&&c==='B'?'visited':''}" aria-label="${name}">${picture}</span>`;
    })).join('');
    board.innerHTML=`<div class="grid-board theme${i}" style="--n:${n}" role="group" aria-label="${n} by ${n} maze">${cells}<div class="walker">${bot}${i===18?'<span class="facing">'+icon('dir')+'</span>':''}</div></div>`;
    place();
  } else if(i===1){
    const width=l.size===6?6:l.group.length;
    const parts=Array.from({length:l.size},(_,k)=>{
      const h=l.holes.indexOf(k),missing=h===answer.length,filled=h>=0&&h<answer.length;
      return `<span class="piece ${h>=0?'hole':''} ${missing?'current':''} ${filled?'chosen':''}">${h<0?sweet(l.group[k%l.group.length]):filled?sweet(answer[h]):'?'}</span>`;
    });
    board.innerHTML=`<div class="pattern" style="--cols:${width}">${parts.join('')}</div>`;
  } else if(i===2){
    board.innerHTML=`<div class="code-key"><strong>Key</strong>${[...l.key].map((c,k)=>`<span aria-label="${symbols[k]} means ${c}">${icon(symbols[k])} = ${c}</span>`).join('')}</div>
      <div class="message">${[...l.word].map((c,k)=>`<div><span role="img" aria-label="${symbols[l.key.indexOf(c)]}">${icon(symbols[l.key.indexOf(c)])}</span><span class="piece hole ${k===answer.length?'current':''} ${answer[k]?'chosen':''}">${answer[k]||'?'}</span></div>`).join('')}</div>`;
  } else {
    board.innerHTML=`<div class="flight">
      <div class="space"><div class="ship">${icon('rocket')}</div><div class="pad"></div></div>
      <div class="readings"><p>Rocket ${round+1} of ${l.rounds.length}</p>
      ${l.rounds[round].map((v,n)=>`<div class="${v?'yes':'no'}"><span>${icon(v?'check':'close')}</span>${l.items[n]}<b>${v?'Yes':'No'}</b></div>`).join('')}</div>
    </div>`;
  }
}
function place(){
  const [r,c]=game.position;
  if(game.i===18)$('.facing').style.transform='rotate('+game.face*90+'deg)';
  $('.walker').style.transform='translate('+c*100+'%,'+r*100+'%)';
}
function controls(){
  const {i,level:l,steps,selected,wrong,times,answer}=game;
  const el=$('#controls');
  if(l.map){
    const debug=i===4, loop=i===3;
    const limit=moveLimit(game);
    const text=i===23?'Your functions':debug?'Find the bug':loop?'Inside the loop':'Your code';
    el.innerHTML=`<div class="control-title"><h3>${text}</h3><div>
    ${!debug?action('undo',icon('undo')+' Undo','small',!steps.length):''}
    ${action('clear',icon('again')+(debug?'Reset':'Clear'),'small')}</div></div>
    <div class="program ${loop?'loop':''}">${steps.map((dir,k)=>`<button class="block ${k===selected?'selected':''} ${wrong===k?'bad':''}" data-step="${k}" aria-label="Step ${k+1}, ${cmdName(dir)}, tap to ${debug?'replace':'remove'}">${cmdIcon(dir)}</button>`).join('')}${!steps.length?'<span class="placeholder">Choose a move below</span>':''}${loop&&l.limit>steps.length&&steps.length?'<span class="slot">?</span>':''}</div>
    ${loop?`<div class="repeat-count">${icon('repeat')} Repeat ${[1,2,3,4].map(n=>`<button data-repeat="${n}" aria-pressed="${n===times}">${n}</button>`).join('')}</div>`:''}
    <div class="directions dir${i}" aria-label="Move choices">${commands(i).map(dir=>`<button data-move="${dir}" aria-label="Move ${cmdName(dir)}" ${!debug&&steps.length>=limit?'disabled':''}>${cmdIcon(dir,true)}</button>`).join('')}</div>
    ${action('run',icon('play')+'Run','primary run',steps.length===0)}`;
  }else if(i===5){
    el.innerHTML=`<h3>${l.rule}</h3><div class="choices">${action('wait',icon('wait')+'Wait','flat wait-btn')}${action('launch',icon('rocket')+'Launch','primary')}</div>`;
  }else{
    const options=i===1?[1,0,2]:[...l.key].sort();
    const length=i===1?l.holes.length:l.word.length;
    el.innerHTML=`<div class="choices">${options.map(v=>`<button class="choice" data-pick="${v}" aria-label="${i===1?sweets[v]:v}" ${answer.length===length?'disabled':''}>${i===1?sweet(v):v}</button>`).join('')}</div>
    <div class="actions">${action('undo',icon('undo')+'Undo','flat',!answer.length)}${action('check',icon('check')+'Check','primary',answer.length!==length)}</div>`;
  }
}
function gameAction(d){
  if(!game||game.running||game.complete)return;
  const g=game,{level:l,world:w,steps,i}=g;
  if(d.action==='demo')return demonstrate();
  if(d.action==='hint'){
    g.hint=!g.hint;
    tell(g.hint?icon('light')+' '+l.hint:w.lesson,g.hint?'clue':'');
    $('.assist [data-action="hint"]').setAttribute('aria-pressed',g.hint);
    return;
  }
  if(d.action==='clear')return play(i,g.j,g.practice?l:null);
  if(i>=6&&!l.map)return challengeAction(d);
  if(d.action==='run')return runProgram();
  if(d.action==='check')return checkAnswer();
  if(d.action==='wait'||d.action==='launch')return checkFlight(d.action==='launch');

  g.wrong=-1;
  tell(g.hint?icon('light')+' '+l.hint:w.lesson,g.hint?'clue':'');
  if(d.move){
    if(i===4){
      if(g.selected<0){tell('First, tap the arrow you want to change.','clue');return;}
      steps[g.selected]=d.move;g.selected=-1;
    } else if(steps.length<moveLimit(g))steps.push(d.move);
  }
  if(d.step!==undefined){
    if(i===4){
      g.selected=+d.step;
      tell('Pick a new arrow for step '+(g.selected+1)+'.','clue');
    }else steps.splice(+d.step,1);
  }
  if(d.repeat)g.times=+d.repeat;
  if(d.action==='undo'){
    if(l.map&&i!==4)steps.pop();
    else g.answer.pop();
  }
  if(d.pick!==undefined)g.answer.push(i===1?+d.pick:d.pick);
  if(l.map){
    g.position=startPoint(l.map);g.face=l.face;
    if(i>=18)setBoard();else {place();document.querySelectorAll('.visited').forEach(el=>el.classList.remove('visited'));}
  } else setBoard();
  controls();
}
function lock(on){
  game.running=on;
  $('#controls').inert=on;
  $('.assist').inert=on;
}
async function runProgram(){
  const g=game,{level:l,steps,times,i}=g;
  if(!steps.length)return;
  if(i>=18)return runAdvanced();
  const token=session;
  lock(true);
  g.position=startPoint(l.map);g.wrong=-1;g.selected=-1;
  setBoard();controls();
  await pause(200);
  if(token!==session)return;
  const blocks=document.querySelectorAll('.block');
  for(let k=0;k<steps.length*times;k++){
    const step=k%steps.length;
    blocks.forEach((b,n)=>b.classList.toggle('active',step===n));
    const {to,kind,blocked}=follow(l.map,g.position,steps[step]);
    const round=Math.floor(k/steps.length)+1;
    const prefix=i===3?'Loop '+round+' of '+times+' · ':'';
    if(blocked){
      $('.walker').classList.add('bump');
      tell(prefix+'Step '+(step+1)+(kind?' hit a '+(i===3?'block of ice':'tree')+'!':' went off the path!')+' Try another direction.','error');
      g.wrong=step;lock(false);controls();return;
    }
    const [r,c]=g.position;
    document.querySelectorAll('.tile')[r*l.map.length+c].classList.add('visited');
    g.position=to;place();
    tell(prefix+'Step '+(step+1)+' · Move '+direction[steps[step]][2]+'.','doing');
    await pause(510);
    if(token!==session)return;
  }
  if(cellAt(l.map,g.position)==='F')return win([
    'Your arrows made a sequence. Byte followed all '+steps.length+' steps in order!',
    '', '',
    'You repeated '+steps.length+' step'+(steps.length>1?'s':'')+' × '+times+' to make '+steps.length*times+' moves!',
    'You tested the code and fixed the bug'+((l.bugs||(!g.practice&&g.j===2))?'s':'')+'. That’s debugging!'
  ][i]);
  lock(false);controls();
  tell(i===3?'Byte missed the flag. Try changing the steps or the repeat number.':i===4?'Byte missed the flag. Which arrow took a wrong turn?':'Byte needs more steps. Keep adding arrows to reach the flag.','clue');
}
function checkAnswer(){
  const g=game,{level:l,answer,i}=g;
  const expected=i===1?l.holes.map(k=>l.group[k%l.group.length]):[...l.word];
  const wrong=expected.findIndex((v,k)=>v!==answer[k]);
  if(wrong<0){
    return win(i===1?'You found the repeating group of '+l.group.length+' sweets. You can predict what comes next!':'The message says “'+l.word+'”! You used one letter for each symbol.');
  }
  g.answer.length=wrong; setBoard();controls();
  tell(i===1?'Try the highlighted space again. Compare it with the same spot in the first group.':'Look up the '+symbols[l.key.indexOf(l.word[wrong])]+' in the key. Which letter goes with it?','clue');
}
async function checkFlight(launch){
  const token=session,g=game,{level:l,round}=g;
  const row=l.rounds[round],ready=isReady(l,row);
  const why=l.op==='and'?(ready?'All checks are green.':'Every check must be green.'):l.op==='or'?(ready?'OR needs at least one green check.':'Neither check is green.'):ready?'The tank is full.':'The tank needs fuel.';
  if(ready!==launch){
    tell(why+' Try again.','error');
    return;
  }
  lock(true);
  tell((ready?'Lift off! ':'Good call! ')+why,'doing');
  $('.space').classList.add(ready?'lift':'hold');
  await pause(1300);
  if(token!==session)return;
  if(round+1===l.rounds.length)return win(l.op==='and'?'AND means every part must be true. You checked them all!':l.op==='or'?'OR means one or both can be true. You found all the safe launches!':'You made a decision using an if-then rule!');
  g.round++;lock(false);setBoard();controls();tell('Check the next rocket. '+l.rule);
}
function win(reason){
  const g=game,{i,j,world:w}=g;
  g.complete=true;lock(false);
  if(g.practice)return practiceWin(g,reason);
  const first=!won(i,j);
  progress.add(indexKey(i,j));persist();head();
  const gold=first&&count(i)===6,badge=first&&(count(i)===3||gold),final=first&&progress.size===total;
  const next=Array.from({length:total},(_,k)=>(indexKey(i,j)+1+k)%total).find(n=>!progress.has(n));
  const nextI=Math.floor(next/6);
  $('#controls').innerHTML=action('results','See result','primary');
  document.querySelector('[data-action="results"]').onclick=()=>result();
  $('.assist').inert=true;
  tell(reason,'doing');
  $('.levels [aria-current]').innerHTML=icon('star');
  function result(){
    dialog(final?'All 144 stars!':gold?'Gold badge!':badge?'Badge earned!':first?'Star earned!':'Great work!',`
      <div class="prize">${icon(badge?'trophy':'star')}</div>
      ${badge?'<h3>'+w.badge+'</h3>':''}
      ${stars(i)}<p>${reason}</p>
      ${next!==undefined?`<button class="primary" data-world="${nextI}" data-level="${next%6}" autofocus>${nextI===i?'Next puzzle':'Play '+worlds[nextI].title}</button>`:'<button class="primary" data-page="badges" autofocus>See my badges</button>'}
      <div class="actions"><button data-page="map" class="flat">${icon('map')}Map</button><button data-world="${i}" data-level="${j}" class="flat">${icon('again')}Replay</button></div>`,'result');
    if(!reduced){
      const shower=document.createElement('div');shower.className='shower';popup.append(shower);
      for(let k=0;k<34;k++){
        const conf=document.createElement('i');conf.className='confetti';
        conf.style.cssText='left:'+Math.random()*100+'%;background:'+worlds[k%6].color+';animation-delay:'+Math.random()*.47+'s';
        shower.append(conf);
      }
    }
  }
  result();
}
function demonstrate(){
  const {i,world:w}=game;
  if(i>=6)return challengeDemo(i,w);
  const illustrations=[
    '<div class="mini route"><span></span>'+icon('flag')+bot+'</div><div class="example-steps">'+arrow('R')+arrow('U')+'</div>',
    sweet(0)+sweet(2)+sweet(0)+sweet(2),
    '<div class="decode"><div>'+icon('gem')+' = A &nbsp; '+icon('moon')+' = B</div><div>'+icon('moon')+icon('gem')+'</div><div><b>B</b><b>A</b></div></div>',
    '<div class="example-steps">3 × '+arrow('L')+'</div><div class="mini slide">'+icon('flag')+bot+'</div>',
    '<s>'+arrow('D')+'</s>'+arrow('R')+icon('flag'),
    icon('check')+' YES '+icon('rocket')
  ];
  const message=[
    'Each arrow moves Byte one square. In this little maze, go right, then up. Run makes Byte follow the arrows.',
    'Say “candy, lollipop” twice. That pair repeats. Another pink candy comes next!',
    'Here a moon means B and a gem means A. Together they spell BA. Try the key on your puzzle.',
    'Put one left arrow inside the loop. Repeat it 3 times. That moves Byte 3 squares left!',
    'If the flag is on the right, a down arrow is a bug. Tap that step, then choose right instead.',
    'Imagine the rule is “Launch if the door is shut.” Door shut? Launch! Door open? Wait. Use the rule on your rocket.'
  ];
  dialog(w.skill,`<p>${w.lesson}</p><div class="demo demo${i}">${illustrations[i]}</div><p>${message[i]}</p><button class="primary" data-action="close" autofocus>Let’s try!</button>`);
}

