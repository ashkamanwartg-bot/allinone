'use strict';

const O=Orchard;
const $=selector=>document.querySelector(selector);
const storeKey='math-orchard-v1';
let state=O.initial(), saved=true;
try {
  const data=JSON.parse(localStorage.getItem(storeKey));
  if (data?.games && data.stats && data.mode in O.modes) state=data;
} catch { saved=false; }

function save() {
  try { localStorage.setItem(storeKey,JSON.stringify(state)); }
  catch { saved=false; }
}

const soundAvailable='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let context;
function chime(type) {
  if(!state.sound || !window.AudioContext) return;
  try {
    context ??= new AudioContext();
    if (context.state==='suspended') context.resume();
    const osc=context.createOscillator(), gain=context.createGain();
    const t=context.currentTime;
    const fine=type==='win';
    osc.type='sine';
    osc.frequency.setValueAtTime(fine ? 520 : type==='pop' ? 370 : 250,t);
    osc.frequency.exponentialRampToValueAtTime(fine ? 1120 : 600,t+(fine ? .18 : .085));
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(.105,t+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,t+(fine ? .36 : .135));
    osc.connect(gain).connect(context.destination);
    osc.start(t); osc.stop(t+.4);
  } catch { /* A browser can block audio. All feedback is also on screen. */ }
}

function speak(text) {
  if(!soundAvailable || !state.sound) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text.replaceAll('×',' times ').replaceAll('÷',' divided by ').replaceAll('=',' equals '));
  u.lang='en-US'; u.rate=.88;
  u.onerror=event=>{
    if(!['canceled','interrupted'].includes(event.error)) {
      const note=$('#speechNote');
      if(note) note.textContent='No voice available on this device.';
    }
  };
  speechSynthesis.speak(u);
}
function stopReading() { if (soundAvailable) speechSynthesis.cancel(); }
function announce(text) {
  $('#status').textContent=text;
  if(state.read) speak(text);
}
function celebrate() {
  if (!state.motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box=$('#game').getBoundingClientRect();
  for (let i=0;i<35;i++) {
    const flake=document.createElement('i'), dx=(Math.random()-.5)*Math.min(760,innerWidth);
    flake.style.cssText=`left:${box.left+box.width/2}px;top:${box.top+box.height*.65}px;--dx:${dx}px;--dy:${-120-Math.random()*230}px;background:${['#ffb411','#ff557f','#42d276','#9260f3','#259aff'][i%5]};animation-delay:${i*6}ms`;
    $('#confetti').append(flake);
    setTimeout(()=>flake.remove(),1600);
  }
}

const sprite=(i,cls='')=>`<span class="sprite piece-${i} ${cls}" aria-hidden="true"></span>`;
const buddy=i=>i ? `<span class="sprite friend pet-${i}" aria-hidden="true"></span>` : sprite(7);
const star=()=>sprite(8,'star');
const btn=(action,body,cls='',label='',extra='')=>`<button type="button" data-do="${action}" class="${cls}" ${label?`aria-label="${label}" title="${label}"`:''} ${extra}>${body}</button>`;
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const attr=(on)=>`aria-pressed="${on}"`;
const panel=$('#panel');
function header() {
  const course=state.page==='lessons'||(state.page==='level' && state.arc?.active?.startsWith('L'));
  const tab=on=>on?'aria-current="page"':'';
  document.body.classList.toggle('quiet',!state.motion);
  $('#head').innerHTML=`<div class="head-inner">
    ${btn('play',appleMark+'<span>Math <b>Orchard</b></span>','brand','Math Orchard home')}
    <nav aria-label="Main" class="links">
      ${btn('play',icon('play')+'Games',course?'':'chosen','Games',tab(!course))}
      ${btn('lessons',icon('map')+'Lessons',course?'chosen':'','Lessons',tab(course))}
      ${btn('tables',icon('book')+'Tables')}
      ${btn('rewards',icon('trophy')+'Rewards')}
    </nav>
    <div class="tools">
      ${btn('rewards',star()+`<span>${state.stars}</span>`,'balance',`${state.stars} stars. See rewards`)}
      ${btn('sound',icon(state.sound?'sound':'muted'),'circle',state.sound?'Mute sounds':'Turn on sounds',attr(state.sound))}
      ${btn('settings',icon('gear'),'circle','Settings and help')}
    </div></div>`;
  $('#modes').innerHTML=Object.entries(O.modes).map(([k,name])=>
    btn('mode',icon(k)+name,'mode '+k,'',`data-mode="${k}" ${attr(state.mode===k)}`)).join('');
}

function current() {
  const r=O.game(state), q=r.questions[r.index], t=r.turn;
  const solved=r.solved>r.index;
  // A solved picture also models the inverse operation. Keep the original
  // question in the round for its score, history and next review.
  if (solved && t.flip) {
    return {r,q:{...q,op:q.op==='mul'?'div':'mul',kind:'count'},t,solved,building:false,dealing:false};
  }
  const building=q.kind==='build' && !O.full(q,t) && !solved;
  const dealing=q.op==='div' && q.kind==='count' && !solved;
  return {r,q,t,solved,building,dealing};
}
function promptText() {
  const {q,building,solved,r}=current();
  if(r.done) return 'Round complete. You collected five stars!';
  const eq=O.equation(q,solved?O.answer(q):'what').join(' ');
  return O.title(q,building)+(building?'':' '+eq+'?');
}

function coach({q,t,r,building,dealing,solved}) {
  if(r.done) return r.reward?'Meet your new friend!':'You picked five stars!';
  if(t.flip) return 'Same fruit, same groups!';
  if(solved) return ['You got it!','Nicely done!','That’s right!','Great thinking!','You did it!'][r.index];
  if(building) return 'Tap a basket to add fruit!';
  if(t.help) return 'You can take your time!';
  if (dealing) return O.full(q,t)?'Count one basket!':'Tap to share one in each basket!';
  if(q.kind==='story') return 'Picture the groups!';
  if(q.kind==='recall') return 'Try it from memory!';
  if(q.kind==='gap') return 'Find the missing number!';
  if(q.op==='div') return 'Count one basket!';
  return 'Tap a basket to count!';
}

function guide(view) {
  $('#guide').innerHTML=btn('guide',`<span class="bubble">${coach(view)}</span><span class="fox"></span>`,'pip',view.r.done?'Meet your friends':'Get a tip from Pip');
}
function progress(view) {
  const {r,t,solved}=view;
  const label=state.table ? btn('unpin',`${state.table} table ${icon('close')}`,'pinned','Return to all tables') : '';
  return `<div class="rail">
    <div class="progress">
      <span class="progress-text"><span>Question </span>${r.index+1} <span>of</span> 5</span>
      <div class="steps" aria-hidden="true">${each(5,i=>`<i class="${i<r.solved?'full':i===r.index?'now':''}"></i>`)}</div>
    </div>
    ${label}
    ${solved ? `<span class="earned">${star()} +1 star</span>` :
      btn('hint',icon('bulb')+(t.help?'Show me':'Hint'),'hint')}
  </div>`;
}

function equation(view) {
  const {q,t,solved,building}=view;
  const val=solved?O.answer(q):t.typed||'?';
  if(building) return '';
  return `<div class="equation ${solved?'right':''}" aria-label="${O.equation(q,val).join(' ')}">
    ${O.equation(q,'_').map((v,i)=>v==='_'?`<span class="blank">${val}</span>`:
      i===1?icon(q.op):i===3?'<span class="equals">=</span>':`<span>${v}</span>`).join('')}
  </div>`;
}

// Place each piece independently. Smaller fruit always appear in complete
// rows in front, so neither the basket rim nor another fruit hides a piece.
function fruitStack(fruit,n) {
  if(n===0) return '';
  const cols=n<=3?n:n===4?2:n<=9?3:4;
  const rows=Math.ceil(n/cols);
  const w=Math.min(101/cols,rows===3?25:40);
  const pitch=w*.95;
  return each(n,i=>{
    const row=Math.floor(i/cols), length=Math.min(cols,n-row*cols);
    const x=50+(i%cols-(length-1)/2)*pitch*(row && n===4 ? .83 : 1);
    const y=(rows===3?49:46)+w*(n===4 ? .51 : .73)*row;
    return `<span class="item" style="left:${x}%;bottom:${y}%;width:${w}%;z-index:${4-row}">${sprite(fruit)}</span>`;
  });
}

function baskets(view) {
  const {q,t,building,solved,dealing}=view, packed=O.packed(q,t);
  const show=!['story','recall','gap'].includes(q.kind) || solved || t.help;
  if(!show) return `<div class="think">${q.kind==='story'?sprite(q.fruit):buddy(state.friend)}</div>`;
  const cols=q.g<=5 ? q.g : Math.ceil(q.g/2);
  const rows=q.g>5 ? 2 : 1;
  return `<div class="baskets rows-${rows} cols-${cols}" style="--cols:${cols}">
    ${each(q.g,i=>{
      let n=building || dealing ? packed[i] : q.n;
      const order=t.counted.indexOf(i);
      let badge='';
      if(building || dealing) badge=n;
      else if(order!==-1 && !solved) badge=q.op==='mul' && q.kind!=='gap' ? (order+1)*n : n;
      const label=`Basket ${i+1}, ${O.count(q,n)}`;
      const inside=`<span class="pile">${fruitStack(q.fruit,n)}${sprite(6,'wicker')}
        ${badge!==''?`<b class="badge">${badge}</b>`:''}</span>`;
      return btn('basket',inside,'basket'+(badge!==''?' marked':''),label+(building?', add one':dealing?', share one each':solved?'':', count'),`data-i="${i}" ${solved?'disabled':''}`);
    })}
  </div>`;
}

function playArea(view) {
  const {q,t,building,dealing,solved}=view;
  const left=q.g*q.n-t.placed.length;
  const dealingControls=`<div class="deal">
    ${building && q.op==='mul'?`<span>${t.placed.length} picked</span>`:`<span>${left} left</span>`}
    ${btn('deal',q.op==='div'?'Share 1 each':'+1 in each','mini','',(!left || (building && O.packed(q,t).some(n=>n>=q.n)))?'disabled':'')}
    ${btn('undo',icon('undo'),'mini','Undo last move',t.placed.length?'':'disabled')}
  </div>`;
  const message=solved ? O.explain(q) : t.feedback;
  return `<div class="model ${building?'building':''} ${dealing?'dealing':''} ${message?'has-note':''}">
    ${baskets(view)}
    ${building||dealing?dealingControls:''}
    ${message?`<div class="note ${solved?'positive':''}">${solved?icon('check'):''}${message}</div>`:''}
    ${equation(view)}
  </div>`;
}

function actions(view) {
  const {r,q,t,building,solved}=view;
  if(solved) return `<div class="actions solved">${btn('flip',icon('mix')+(t.flip?'Flip back':'Flip fact'),'secondary','Show the related number fact',attr(!!t.flip))}${btn('next',(r.solved===5?'See rewards':'Next')+icon('next'),'primary')}</div>`;
  if(building) return `<div class="actions build-help">${q.op==='div'?'Put the same number in each basket.':`Make ${O.baskets(q.g)} with ${q.n} in each.`}</div>`;
  if(q.kind==='recall') {
    return `<div class="keypad">${each(10,i=>btn('number',String((i+1)%10),'key','',`data-n="${(i+1)%10}"`))}
      ${btn('erase',icon('erase'),'key','Delete a digit')}
      ${btn('check',icon('check'),'key submit','Check answer',t.typed?'':'disabled')}</div>`;
  }
  return `<div class="actions choices">${q.choices.map((n,i)=>
    btn('answer',n,'choice c'+i,'',`data-n="${n}" ${t.tried.includes(n)?'disabled':''}`)).join('')}</div>`;
}

function finish(r) {
  const pet=r.reward || state.friend;
  return `<div class="finish">
    <div class="prize">${buddy(pet)}</div>
    <h1 id="question" tabindex="-1">Round complete!</h1>
    <div class="stars">${each(5,star)}</div>
    <p>${r.reward?`${O.friends[pet]} joined your orchard!`:'You solved five more puzzles!'}</p>
    <div class="recap">${r.questions.map(q=>`<span>${O.equation(q,O.answer(q)).join(' ')}</span>`).join('')}</div>
    <div class="end-links">${btn('rewards',icon('trophy')+'Rewards','secondary')}${btn('next','Play again'+icon('next'),'primary')}</div>
  </div>`;
}
function render(focus='') {
  state.arc??={boards:{},completed:{},last:{},unit:0};
  state.page??='hub';
  document.body.dataset.page=state.page;
  const was=document.activeElement;
  const restore=was && !panel.open && was.matches('[data-do]') ? actionSelector(was) : '';
  header();
  if(state.page!=='basket'){
    Arcade.render(focus||restore);
    save();
    return;
  }
  const v=current(), {q,r,building}=v;
  guide(v);
  const game=$('#game');
  game.className='card '+(r.done?'completed':q.kind)+(state.table?' targeted':'')+(q.g>5?' many':'');
  game.innerHTML=btn('rewards',buddy(state.friend),'visitor','See your orchard friends')+
    (r.done ? finish(r) : `${progress(v)}
    <div class="prompt">
      <h1 id="question" tabindex="-1">${O.title(q,building)}</h1>
      ${soundAvailable?btn('listen',icon('sound'),'listen','Read aloud'):''}
    </div>
    <small role="status" id="speechNote"></small>
    ${playArea(v)}
    ${actions(v)}`);
  save();
  if(!panel.open && (focus || restore)) {
    const target=$(focus || restore);
    (target && !target.disabled?target:$('#question')).focus({preventScroll:true});
  }
}
function actionSelector(b) {
  const props=['i','n','mode'];
  return `[data-do="${b.dataset.do}"]`+props.map(a=>a in b.dataset?`[data-${a}="${b.dataset[a]}"]`:'').join('');
}

// Hints leave the puzzle playable. A second step explains the calculation.
function hint() {
  const {q,t,solved,building,dealing}=current();
  if (solved) return;
  t.assisted=true;
  if (t.help) {
    t.help=2;
    const {g,n}=q;
    const steps=each(g,i=>`<b>${(i+1)*n}</b>`);
    const group=q.op==='mul' && q.kind!=='gap';
    const how=group ? `Count up by ${n} for each basket.` :
      `Share ${g*n} one at a time, giving one to each basket. After ${n} turns, there are none left.`;
    show('Step by step',`<div class="example">
      <div class="example-pic">${baskets({...current(),building:false,dealing:false,solved:true})}</div>
      <p>${how}</p>
      ${group?`<div class="skip-count">${steps}</div>`:''}
      <strong>${O.equation(q,O.answer(q)).join(' ')}</strong><p>${O.explain(q)}</p>
      ${btn('close','My turn'+icon('next'),'primary')}
      </div>`);
    save();
    if (state.read) speak(how+' '+O.explain(q));
    return;
  }
  t.help=1;
  if(building) t.feedback=q.op==='mul'?`Stop at ${q.n} in each basket. Try +1 in each.`:'Give one to every basket before you start again.';
  else if (q.kind==='gap') t.feedback=q.op==='mul'?`Share ${q.g*q.n} between ${O.baskets(q.g)}.`:`Count groups of ${q.n} to reach ${q.g*q.n}.`;
  else if (dealing) t.feedback='Share one each until there are none left.';
  else t.feedback=q.op==='mul'?`Count by ${q.n}s. Tap each basket as you go.`:'Count the fruit in just one basket.';
  render(); announce(t.feedback);
}

function move(action,i) {
  const {q,t,building,dealing,solved,r}=current();
  if(solved || r.done) return;
  const counts=O.packed(q,t);
  if(action==='undo') {
    const size=t.moves?.pop()||1;
    t.placed.splice(-size);
    t.feedback='';
  } else if (building || dealing) {
    const all=dealing||action==='deal';
    const places=all?counts.map((_,j)=>j):[i];
    if (places.some(j=>counts[j]>=q.n)) {
      t.feedback=O.full(q,t)?'All shared! Count one basket.':'That basket is full. Try a different one.';
    } else {
      t.placed.push(...places);
      (t.moves??=[]).push(places.length);
      if (O.full(q,t)) {
        t.feedback=q.op==='div'?'All shared! How many in one basket?':'All packed! Now find the total.';
      } else t.feedback='';
    }
  } else {
    const pos=t.counted.indexOf(i);
    if (pos>=0) t.counted.splice(pos,1); else t.counted.push(i);
    const n=t.counted.length;
    if (q.kind==='gap' && q.op==='div') t.feedback=n?O.baskets(n)+' counted.':'';
    else if (q.op==='div'||q.kind==='gap') t.feedback=n?`${O.count(q,q.n)} in one basket.`:'';
    else t.feedback=n?`${n} ${n===1?'group':'groups'} of ${q.n} = ${n*q.n}`:'';
  }
  chime('pop');
  const built=building && O.full(q,t);
  render(built?'#question':'');
  const info=t.feedback || (q.op==='div'?`${q.g*q.n-t.placed.length} left`:`${t.placed.length} picked`);
  announce(info+(built?' '+promptText():''));
}

function attempt(value) {
  const v=current(),{q,t,r,solved,building}=v;
  if(solved || building || r.done || t.tried.includes(value) && q.kind!=='recall') return;
  if (value!==O.answer(q)) {
    t.tried.push(value); t.typed=''; t.assisted=true;
    if (t.tried.length>1) t.help=1;
    const high=value>O.answer(q);
    const idea=q.kind==='gap'?'Try filling the gap.':q.op==='mul'?`Count in groups of ${q.n}.`:
      v.dealing && !O.full(q,t)?'Try sharing the fruit.':'Count just one equal share.';
    t.feedback=`${value} is too ${high?'high':'low'}. ${idea}`;
    render(q.kind==='recall'?'[data-do="number"]':'#question');
    announce(t.feedback); return;
  }
  stopReading();
  O.solve(state);
  chime('win');
  render('[data-do="next"]'); celebrate();
  announce(coach(current())+' '+O.explain(q));
}

function typeNumber(value) {
  const {r,t,solved,q}=current();
  if(solved || r.done || q.kind!=='recall') return;
  if(value==='erase') t.typed=t.typed.slice(0,-1);
  else if(value==='check') { if(t.typed) attempt(Number(t.typed)); return; }
  else if(t.typed.length<3) t.typed=(t.typed+value).replace(/^0+(?=\d)/,'');
  t.feedback=''; chime('pop'); render();
  $('#status').textContent=t.typed||'Blank';
}

function resume() {
  panel.close();
  stopReading(); render('#question');
  if(state.read) speak(state.page==='basket'?promptText():Arcade.description());
  window.scrollTo(0,0);
}
function show(title,html,cls='') {
  panel.className=cls;
  panel.innerHTML=`<div class="panel-head"><h2 id="panelTitle" tabindex="-1">${title}</h2>${btn('close',icon('close'),'circle','Close')}</div><div class="panel-body">${html}</div>`;
  if(!panel.open) panel.showModal();
  panel.scrollTop=0;
  $('#panelTitle').focus({preventScroll:true});
}

let selectedTable=0, tableView='mul';
function tables(n,op) {
  selectedTable=n; tableView=op;
  show('Tables',`<p class="intro">Pick a number to explore its facts.</p>
    <div class="table-picker">${each(12,i=>btn('table',i+1,'','',`data-n="${i+1}" ${attr(n===i+1)}`))}</div>
    <div class="table-tabs">${['mul','div'].map(m=>btn('switch-table',icon(m)+O.modes[m],m,'',attr(m===op)+` data-mode="${m}"`)).join('')}</div>
    <div class="facts">${each(12,i=>{
      const a=i+1;
      return `<div>${op==='mul'?`${a} × ${n}`:`${a*n} ÷ ${n}`} = <b>${op==='mul'?a*n:a}</b></div>`;
    })}</div>
    <div class="end-links">${state.table?btn('unpin','All tables','secondary'):''}${btn('practise',`Practise ${n}s`+icon('next'),'primary')}</div>`,'tables');
}

function rewards() {
  const n=Math.min(state.rounds+1,O.friends.length);
  show('My rewards',`<div class="tally"><span>${star()} ${state.stars} ${state.stars===1?'star':'stars'}</span>
    <span>${icon('trophy')} ${state.rounds} ${state.rounds===1?'round':'rounds'}</span></div>
    <p class="intro">${n<O.friends.length?'Meet a friend after each lesson, three new free-play levels or a Fruit Baskets round. ':''}Pick a friend to play with you!</p>
    <div class="friends">${O.friends.map((name,i)=>{
      const locked=i>=n;
      return btn('friend',`${buddy(i)}<span>${locked?icon('lock')+'Round '+i:name}</span>${state.friend===i?icon('check'):''}`,
        'pet',locked?name+' unlocks after round '+i:'',`data-i="${i}" ${attr(state.friend===i)} ${locked?'disabled':''}`);
    }).join('')}</div>`,'rewards');
}
function toggle(k,title,subtitle,disabled=false) {
  return btn('toggle',`<span>${title}<small>${subtitle}</small></span><i></i>`,'setting','',`role="switch" aria-checked="${state[k]&&!disabled}" data-k="${k}" ${disabled?'disabled':''}`);
}
function settings(focus='') {
  const level=O.difficulty(state);
  show('Settings & help',`
    <h3>Fruit Baskets difficulty</h3>
    <div class="levels">${['Auto',...O.levels].map((label,i)=>btn('level',label,'','',attr(state.level===i-1)+` data-i="${i-1}"`)).join('')}</div>
    <p class="detail">${state.level===-1?`Now on ${O.levels[level]}. The level adjusts after each round. `:''}Numbers up to ${[5,10,12][level]}${state.table?` with the ${state.table} table`:''}.</p>
    ${toggle('sound','Sound effects','Play soft sounds when you tap and solve.')}
    ${toggle('read','Read questions aloud',soundAvailable?'Uses a voice from your browser.':'This browser has no speech support.',!soundAvailable)}
    ${toggle('motion','Animations','Show bounces and confetti.')}
    <div class="tools-help">${btn('help',icon('help')+'How to play','secondary')}${btn('grown','For grown-ups','secondary')}</div>`,'settings');
  if(focus) panel.querySelector(focus)?.focus({preventScroll:true});
}
function help() {
  show('How to play',`<div class="help">
    <h3>${icon('map')} Lessons</h3>
    <p>Choose a lesson to see an example. Try its three games in order or pick any one. Each new level earns a star. Finish a lesson or three new free-play levels to meet a friend.</p>
    <h3>${icon('play')} Games</h3>
    <p>Pick a game and tap its level number to change levels. Use Hint for a clue. In Fruit Baskets you can also choose a difficulty or a table.</p>
    <h3>${icon('mul')} Multiply</h3>
    <p>Tap the baskets to count equal groups. For 3 × 4, count 4, 8, 12.</p>
    <h3>${icon('div')} Divide</h3>
    <p>Share 12 apples between 3 baskets. Give each basket one apple at a time. Each gets 4.</p>
    <h3>${icon('mix')} Mixed</h3>
    <p>Try both kinds in one round. Tap a basket to pack it, pick an answer or type the missing number. After you solve one, tap Flip fact to see how multiplication and division fit together.</p>
    <h3>${icon('bulb')} Stuck?</h3>
    <p>Try Hint, then Show me. Take as many turns as you need. Each puzzle gives you one star.</p>
    ${btn('settings','Back to settings','secondary')}</div>`);
}

function grown() {
  const r=O.game(state), data=O.stats(state);
  const practice=data.review.map(k=>{
    const [op,g,n]=k.split('/');
    return op==='mul'?`${g} × ${n}`:`${g*n} ÷ ${g}`;
  });
  show('For grown-ups',`<div class="help">
    ${Arcade.report()}
    <h3>Fruit Baskets · ${O.modes[state.mode]} · ${state.table?state.table+' table':'All tables'}</h3>
    <p>${data.rounds} rounds completed in this set. ${r.clean} of ${r.solved} solved in this round on the first try without opening hints. Counting and sharing fruit are part of play.</p>
    <h3>Practise again</h3>
    <p>${practice.length?practice.join(' · '):'No facts waiting for review in this set.'}</p>
    <p>After a hint or retry, a fact can return in a later round. Ask your child to explain how the groups match the equation. Stars celebrate solving with or without help.</p>
    <h3>On this device</h3>
    <p>${saved?'Progress stays in this browser. Clearing site data, moving the file or switching devices can start a new record.':'Storage is unavailable. Progress may be lost when you close the page.'} No accounts or tracking.</p>
    <div class="end-links">${btn('settings','Settings','secondary')}${btn('reset','Reset progress','danger')}</div></div>`);
}

document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-do]');
  if(!b || b.disabled) return;
  const {do:action,mode,n,i,k}=b.dataset;
  if (!['listen','basket','answer','deal','undo','number','erase','check'].includes(action)) stopReading();
  if(action.startsWith('arc-')) return Arcade.click(action.slice(4),b);
  const v=state.page==='basket'?current():null;
  switch(action) {
    case 'play': state.page='hub'; resume(); break;
    case 'lessons': state.page='lessons'; resume(); break;
    case 'mode': state.mode=mode; resume(); break;
    case 'tables': tables(state.table || 2,state.mode==='div'?'div':'mul'); break;
    case 'table': tables(+n,tableView); panel.querySelector(`[data-n="${n}"]`).focus(); break;
    case 'switch-table': tables(selectedTable,mode); panel.querySelector(`[data-mode="${mode}"]`).focus(); break;
    case 'practise': state.page='basket'; state.mode=tableView; state.table=selectedTable; resume(); break;
    case 'unpin': state.page='basket'; state.table=0; resume(); break;
    case 'rewards': rewards(); break;
    case 'friend': state.friend=+i; resume(); chime('pop'); break;
    case 'settings': settings(); break;
    case 'grown': grown(); break;
    case 'help': help(); break;
    case 'level': state.level=+i; render(); settings(`[data-i="${i}"]`); break;
    case 'toggle':
      state[k]=!state[k];
      if(k==='read' && state.read) state.sound=true;
      render(); settings(`[data-k="${k}"]`);
      if(k==='sound') chime('pop');
      if(k==='read' && state.read) speak('Read aloud is on.');
      break;
    case 'reset':
      show('Start over?',`<p>This clears all stars, friends and rounds in Math Orchard on this browser.</p>
        <div class="end-links">${btn('grown','Keep playing','secondary')}${btn('clear','Clear progress','danger')}</div>`);
      break;
    case 'clear': state=O.initial(); resume(); break;
    case 'close': panel.close(); break;
    case 'sound': state.sound=!state.sound; render(); chime('pop'); break;
    case 'guide':
      if(v.r.done) rewards();
      else if(v.solved) { if(soundAvailable && state.sound) speak(O.explain(v.q)); else celebrate(); }
      else hint();
      break;
    case 'flip':
      v.t.flip=!v.t.flip;
      chime('pop'); render();
      announce(O.equation(current().q,O.answer(current().q)).join(' ')+'. '+O.explain(current().q));
      break;
    case 'listen':
      if(!state.sound) { state.sound=true; render(); }
      speak(promptText()+' '+(v.solved?O.explain(v.q):v.t.feedback)); break;
    case 'hint': hint(); break;
    case 'basket': case 'deal': case 'undo': move(action,+i); break;
    case 'answer': attempt(+n); break;
    case 'number': typeNumber(n); break;
    case 'check': case 'erase': typeNumber(action); break;
    case 'next':
      O.next(state); resume();
      if(current().r.done) { celebrate(); chime('win'); }
      break;
  }
});

panel.addEventListener('click',event=>{
  if(event.target===panel) {
    const b=panel.getBoundingClientRect();
    if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom) panel.close();
  }
});
panel.addEventListener('close',stopReading);
document.addEventListener('keydown',event=>{
  if(panel.open || state.page!=='basket' || event.altKey || event.ctrlKey || event.metaKey) return;
  const {r,q,solved}=current();
  if (r.done || solved || q.kind!=='recall') return;
  const key=event.key;
  if(/^\d$/.test(key) || key==='Backspace' || key==='Enter' && !event.target.closest('button:not(.key)')) {
    event.preventDefault();
    typeNumber(key==='Backspace'?'erase':key==='Enter'?'check':key);
  }
});
render();

