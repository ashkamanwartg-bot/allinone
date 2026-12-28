'use strict';

const Arcade = (() => {
  const A=Adventure;
  const ids=Object.keys(A.games);
  const arc=()=>state.arc;
  const active=()=>arc().boards[arc().active];
  const piece=(id,cls='')=>`<span aria-hidden="true" class="sprite piece-${id} object ${cls}"></span>`;
  const art=id=>`<span aria-hidden="true" class="cover cover-${ids.indexOf(id)}"></span>`;
  const action=(op,n,html,cls='',label='',off=false,extra='')=>
    btn('arc-'+op,html,cls,label,`data-n="${n}" ${off?'disabled':''} ${extra}`);
  const playIcon=()=>`<span class="go">${icon('triangle')}</span>`;
  const heading=text=>`<h1 id="question" tabindex="-1" class="fun-title">${text}</h1>`;

  function menu(){
    const a=arc(),i=A.nextLesson(a);
    const items=ids.map(id=>{
      const [title,topic]=A.games[id];
      const wins=Object.keys(a.completed).filter(k=>k.startsWith(id+'.')).length;
      const saved=a.boards[a.last[id]];
      const last=saved && !saved.done?`Resume level ${saved.level+1}`:wins?`${wins} of ${A.levels} finished`:topic;
      return btn('arc-game',`${art(id)}
        <span class="tile-foot"><span><b>${title}</b><small>${last}</small></span>${playIcon()}</span>`,
        'game-tile theme-'+id,'',`data-game="${id}"`);
    }).join('');
    const done=i===-1;
    return `${heading('Pick a game!')}
      <div class="game-tiles">${items}</div>
      <div class="path-banner">
        <div class="pip-window"><span class="fox"></span></div>
        <div class="banner-copy"><small>${done?'All 16 lessons complete':'Lesson '+(i+1)+' of 16'}</small>
          <strong>${done?'Orchard champion!':A.lessons[i].title}</strong></div>
        ${action('unit',done?0:i,(done?'Review':A.progress(a,i)?'Continue':'Start lesson')+icon('next'),'primary')}
      </div>`;
  }

  function lessons(){
    const a=arc(),i=a.unit,lesson=A.lessons[i],start=A.firstOpen(a,i);
    const count=A.lessons.filter((_,j)=>A.progress(a,j)===3).length;
    return `${heading('My lessons')}
      <section class="course">
        <div class="course-top">${btn('arc-index','All lessons'+icon('down'),'','Choose a lesson by name')}<span>${star()} ${count} / ${A.lessons.length} complete</span></div>
        <div class="numbers">${A.lessons.map(({title},j)=>action('unit',j,
          `${j+1}${A.progress(a,j)===3?icon('check'):''}`,'unit',`Lesson ${j+1}. ${title}`,false,attr(j===i))).join('')}</div>
        <div class="lesson-info">
          <span class="teacher">${buddy(state.friend)}</span>
          <div><h2>${i+1}. ${lesson.title}</h2><p>${lesson.tip}</p><b>${lesson.sample}</b></div>
          ${soundAvailable?btn('arc-listen',icon('sound'),'listen','Read this lesson'):''}
        </div>
        <div class="assignments">${lesson.games.map((id,j)=>{
          const key=A.keyFor(i,j),cleared=a.completed[key];
          return action('open',key,`${art(id)}
          <span class="tile-foot"><span><small>${cleared?'Completed':j===start?'Play next':'Game '+(j+1)}</small>
          <b>${A.games[id][0]}</b></span>${cleared?star():playIcon()}</span>`,
          'game-tile theme-'+id+(j===start?' upcoming':''));
        }).join('')}</div>
        <div class="course-foot">
          ${action('unit',i-1,icon('back')+'Previous','mini','',!i)}
          <span>${A.progress(a,i)} of 3 done</span>
          ${i===A.lessons.length-1?btn('play','Games'+icon('next'),'mini'):action('unit',i+1,'Next lesson'+icon('next'),'mini')}
        </div>
      </section>`;
  }

  function levelList(b){
    const a=arc();
    const grid=each(A.levels,i=>{
      const key=b.id+'.'+i;
      const status=a.completed[key]?star():a.boards[key]?'Resume':'Play';
      return action('open',key,`<b>${i+1}</b><small>${status}</small>`,'level-pick','Level '+(i+1),false,attr(i===b.level));
    });
    show(A.games[b.id][0],`<p>Choose a level. You can try any one.</p><div class="level-picks">${grid}</div>`);
  }

  function subjectList(){
    const list=A.lessons.map((lesson,i)=>{
      const done=A.progress(arc(),i);
      return action('unit',i,`<b>${i+1}</b> ${lesson.title}
        <small>${done===3?icon('check'):done+' / 3'}</small>`,'','',false,attr(arc().unit===i));
    }).join('');
    show('All lessons',`<div class="subject-list">${list}</div>`);
  }

  function frog(b){
    return `<div class="water">${piece(1,'lotus')}
      <div class="pads">${b.pads.map(n=>{
        const index=b.line.indexOf(n),now=index===b.at,used=index>=0 && index<=b.at;
        return action('hop',n,piece(0)+(now?buddy(5):'')+`<b>${n}</b>`,
          'pad'+(used?' used':'')+(now?' here':''),now?'Frog on '+n:'Hop to '+n,used || b.done);
      }).join('')}</div></div>`;
  }

  function pairs(b){
    const row=answer=>b.cards.map((_,i)=>{
      const j=answer?b.order[i]:i;
      const found=b.found.includes(j),selected=!answer && b.pick===j;
      return action(answer?'match':'pick',j,
        `${!answer || found?sprite(j):''}<b>${answer?b.cards[j].value:b.cards[j].expr}</b>${found?icon('check'):''}`,
        'pair'+(selected?' selected':'')+(found?' matched':''),'',found,answer?'':attr(selected));
    }).join('');
    return `<div class="pair-grid" style="--cards:${b.cards.length}"><div>${row(false)}</div>
      <div>${row(true)}</div></div>`;
  }

  function hive(b){
    return `<div class="honey"><div class="bee">${piece(2)}<b>${b.found.length} / ${A.targets(b).length}</b></div>
      <div class="comb">${b.cells.map(n=>{
        const hit=b.found.includes(n);
        return action('gather',n,`<span>${n}</span>${hit?icon('check'):''}`,'hex'+(hit?' collected':''),'',hit || b.done);
      }).join('')}</div></div>`;
  }

  function train(b){
    return `<div class="railway">
      <div class="rolling">${piece(6,'engine')}${each(3,i=>{
        const v=A.trainValue(b,i);
        return (i?`<i>${i===2?'=':b.div?'÷':'×'}</i>`:'')+
          action('seat',i,`${piece(7)}<b>${v??'?'}</b>`,
            'wagon'+(b.focus===i?' ready':''),`Wagon ${i+1}, ${v??'empty'}`,b.done || b.fixed.includes(i));
      })}</div>
      <div class="cargo">${b.cars.map((v,i)=>action('load',i,v,'crate','Load '+v,b.done || b.focus<0 || b.slots.includes(i))).join('')}</div>
    </div>`;
  }

  function garden(b){
    const adjust=(axis,value,max,label)=>`<div class="adjust">
      ${action(axis,-1,'−','mini','Fewer '+label,value<=1)}
      <span>${value} ${label}</span>
      ${action(axis,1,'+','mini','More '+label,value===max)}
    </div>`;
    return `<div class="garden-layout">
      <div class="field" style="--columns:${b.w};--rows:${b.h}">
        ${each(b.w*b.h,i=>{
          const r=Math.floor(i/b.w)+1,c=i%b.w+1,selected=r<=b.down && c<=b.across;
          return action('plant',i,selected?piece(3):'','plot'+(selected?' planted':''),`${r} rows of ${c}`,b.done);
        })}
      </div>
      <div class="dimensions">${buddy(2)}<b>${b.down} × ${b.across} = ${b.down*b.across}</b>
        ${!b.done?adjust('rows',b.down,b.h,'rows')+adjust('cols',b.across,b.w,'across'):''}</div>
    </div>`;
  }

  function cafe(b){
    const left=A.remaining(b);
    return `<div class="counter">${piece(4)} ${left} left
      ${!b.done?action('each',0,'+1 each','mini','Give one cookie to each friend',left<b.guests):''}
      </div>
      <div class="guests" style="--guests:${b.guests}">${b.plates.map((n,i)=>
        action('give',i,`${buddy([6,2,3,7,9][i])}<span class="dish">
          ${each(Math.min(9,n),()=>piece(4))}</span><b>${n}</b>`,
          'guest',`Friend ${i+1}, ${n} cookies. Give a cookie`,b.done || !left)).join('')}</div>`;
  }

  function shop(b){
    const total=A.sum(b.paid);
    return `<div class="market">
      ${piece(8,'stall')}
      <div class="receipt">
        <div>${sprite(b.fruit)}<b>${b.kind==='change'?`${b.cash} ÷ ${b.cost}`:b.kind==='unit'?`${b.price} ÷ ${b.qty}`:`${b.qty} × ${b.cost}`}</b></div>
        <div>${b.kind==='change'?'Change':'Paid'} ${piece(5)}<strong>${total}</strong></div>
      </div></div>
      <div class="coins">${[1,2,5,10,20,50].filter(n=>n<=Math.max(10,b.target*2)).map(n=>
        action('coin',n,`${piece(5)}<span>${n}</span>`,'coin','Add '+n,b.done || total>=200)).join('')}</div>`;
  }

  const games={pond:frog,pairs,hive,train,garden,cafe,shop};
  const tips={
    pond:'Tap the next lily pad.',pairs:'Drag a fact to its answer or tap both cards.',hive:'Tap the honeycomb cells.',
    train:'Drag or tap a number. Tap a wagon to unload it.',
    garden:'Tap or drag to grow your patch.',cafe:'Tap a friend to deal a cookie.',shop:'Tap coins to make the amount.'
  };

  function controls(b) {
    if(b.done){
      const guided=b.lesson>=0;
      const label=guided ? (A.progress(arc(),b.lesson)<3?'Next game':b.lesson===15?'Lessons':'Next lesson') :
        b.level===A.levels-1?'More games':'Next level';
      const friend=b.friend?btn('rewards',buddy(b.friend),'new-pal','Meet '+O.friends[b.friend]):'';
      return `<div class="success"><div>${friend}${b.fresh?star():icon('check')} ${b.msg}</div>
        <div>${action('again',0,icon('undo')+'Replay','secondary')}${action('next',0,label+icon('next'),'primary')}</div></div>`;
    }
    const undo=['cafe','shop'].includes(b.id);
    const reset=undo||b.id==='train';
    const check=undo||b.id==='garden';
    const note=b.msg||tips[b.id];
    return `<div class="guidance ${b.msg?'advice':''}">${note}</div>
      ${reset || check?`<div class="move-tools">
        ${undo?action('undo',0,icon('undo')+'Undo','mini','',!(b.history||b.paid).length):''}
        ${reset?action('reset',0,'Clear','mini'):''}
        ${check?action('check',0,icon('check')+'Check','primary'):''}</div>`:''}`;
  }

  function board(b) {
    const guided=b.lesson>=0;
    const heading=guided?`Lesson ${b.lesson+1} · ${A.lessons[b.lesson].title}`:A.games[b.id][0];
    $('#modes').innerHTML=`${btn(guided?'lessons':'play',icon('back')+(guided?'Lessons':'Games'),'back-link')}
      <strong>${heading}</strong>
      ${guided?`<span class="where">Game ${b.level+1} / 3</span>`:
        btn('arc-levels','Level '+(b.level+1)+' / 8'+icon('down'),'where')}`;
    return `<div class="mission ${b.id==='shop'?'long':''}">
      <div class="mission-row">
        <h1 id="question" tabindex="-1">${A.goal(b)}</h1>
        ${soundAvailable?btn('arc-listen',icon('sound'),'listen','Read aloud'):''}
      </div>
      ${b.done?'':btn('arc-hint',icon('bulb')+(b.help?'Show me':'Hint'),'hint')}
      </div>
      <div class="stage stage-${b.id}">${games[b.id](b)}</div>
      ${controls(b)}`;
  }

  function paint(focus) {
    const game=$('#game'),page=state.page,guide=$('#guide'),modes=$('#modes');
    guide.innerHTML=''; modes.innerHTML='';
    game.className='arcade '+page;
    if(page==='hub') game.innerHTML=menu();
    if(page==='lessons') game.innerHTML=lessons();
    if(page==='level'){
      const b=active();
      game.className+=' card theme-'+b.id+(b.done?' won':'');
      game.innerHTML=board(b);
      guide.innerHTML=btn(b.done?'rewards':'arc-hint',
        `<span class="bubble">${b.done?b.friend?'New friend!':'Great work!':A.games[b.id][2]}</span><span class="fox"></span>`,
        'pip',b.done?'See rewards':'Get a hint from Pip');
    }
    if(!panel.open && focus){
      const target=$(focus);
      (target && !target.disabled?target:$('#question'))?.focus({preventScroll:true});
    }
  }

  function open(key,replay=false) {
    const a=arc(),old=a.boards[key],{id,lesson}=A.locate(key);
    if(!old || replay) a.boards[key]=A.create(key,(old?.replay??-1)+1);
    a.active=key;
    if(lesson<0) a.last[id]=key; else a.unit=lesson;
    state.page='level';
    resume();
  }

  function description(){
    if(state.page==='lessons') {
      const l=A.lessons[arc().unit];
      return l.title+'. '+l.tip+' '+l.sample;
    }
    if(state.page==='level'){
      const b=active();
      return A.goal(b)+' '+(b.msg || tips[b.id]);
    }
    return 'Pick a game or start a lesson.';
  }

  function click(op,el) {
    const a=arc(),b=active(),n=Number(el.dataset.n),id=el.dataset.game;
    switch(op){
      case 'game': {
        if(id==='baskets'){state.page='basket';resume();return;}
        const last=a.boards[a.last[id]];
        const first=Array.from({length:A.levels},(_,i)=>id+'.'+i).find(k=>!a.completed[k]);
        if(last && !last.done) return open(last.key);
        return open(first||id+'.0',!first);
      }
      case 'unit':
        a.unit=n; state.page='lessons';resume();return;
      case 'index': subjectList();return;
      case 'levels': levelList(b);return;
      case 'listen':
        if(!state.sound){state.sound=true;render();}
        speak(description());return;
      case 'open': {
        const key=el.dataset.n;
        return open(key,a.boards[key]?.done);
      }
      case 'again': return open(b.key,true);
      case 'next': {
        if(b.lesson>=0){
          const next=A.firstOpen(a,b.lesson);
          if(next!==undefined) return open(A.keyFor(b.lesson,next));
          if(b.lesson<15) a.unit=b.lesson+1;
          state.page='lessons'; resume(); return;
        }
        if(b.level===A.levels-1){state.page='hub';resume();return;}
        const key=b.id+'.'+(b.level+1);
        return open(key,a.boards[key]?.done);
      }
    }
    if(!b || b.done) return;
    const before=b.misses;
    if(op==='hint'){
      b.msg=A.hint(b,b.help>0); b.help++;
    } else {
      A.act(b,op,n);
    }
    if(b.done){
      A.complete(state,b);
      render('[data-do="arc-next"]'); chime('win');celebrate();
    } else {
      if(b.misses===before) chime('pop');
      let focus=actionSelector(el);
      if(op==='pick' && b.pick>=0) focus='[data-do="arc-match"]:enabled';
      if(op==='match' && b.pick<0) focus='[data-do="arc-pick"]:enabled';
      if(op==='gather'||op==='hop') focus=`[data-do="arc-${op}"]:enabled`;
      if(op==='load' && b.focus===-1) focus='[data-do="arc-seat"]:enabled';
      render(focus);
    }
    const live={pond:()=>`On ${b.line[b.at]}.`,pairs:()=>`${b.found.length} matched.`,
      hive:()=>`${b.found.length} found.`,train:()=>`${b.slots.filter(i=>i===-1).length} empty wagons.`,
      garden:()=>`${b.down} rows of ${b.across}.`,cafe:()=>`${A.remaining(b)} left.`,shop:()=>`${A.sum(b.paid)} coins.`};
    const feedback=b.msg||live[b.id]();
    if(b.msg) announce(feedback); else $('#status').textContent=feedback;
  }

  function report() {
    const a=arc(),wins=Object.keys(a.completed),free=wins.filter(k=>!k.startsWith('L')).length;
    const lessons=A.lessons.filter((l,i)=>A.progress(a,i)===3).length;
    const review=A.lessons.filter((_,i)=>[0,1,2].some(j=>{
      const b=a.boards[A.keyFor(i,j)];return b?.help || b?.misses;
    })).map(l=>l.title);
    return `<h3>Games and lessons</h3><p>${lessons} of 16 lessons complete. ${wins.length-free} of 48 lesson games and ${free} of 56 free-play levels finished.</p>
      ${review.length?`<h3>Hints or retries used</h3><p>${review.join(' · ')}</p>`:''}`;
  }
  // Every drag has a tap and keyboard alternative. Capture only after
  // movement so ordinary activation still follows browser conventions.
  let drag;
  const destinations={'arc-load':'.wagon','arc-pick':'[data-do="arc-match"]','arc-plant':'.plot'};
  document.addEventListener('pointerdown',event=>{
    if(event.button!==0 || !event.isPrimary || panel.open || state.page!=='level') return;
    const el=event.target.closest('button:enabled');
    const type=el?.dataset.do;
    if(!destinations[type]) return;
    drag={el,type,x:event.clientX,y:event.clientY,pointer:event.pointerId,board:active()};
  });
  function hit(event) {
    return document.elementFromPoint(event.clientX,event.clientY)?.closest(destinations[drag.type]+':enabled');
  }
  function preview(plot) {
    const b=drag.board,n=Number(plot.dataset.n),r=Math.floor(n/b.w)+1,c=n%b.w+1;
    document.querySelectorAll('.plot').forEach((el,i)=>{
      const on=Math.floor(i/b.w)<r && i%b.w<c;
      if(on!==el.classList.contains('planted')){
        el.classList.toggle('planted',on);
        el.innerHTML=on?piece(3):'';
      }
    });
    $('.dimensions b').textContent=`${r} × ${c} = ${r*c}`;
  }
  document.addEventListener('pointermove',event=>{
    if(!drag || event.pointerId!==drag.pointer || !drag.el.isConnected) return;
    const {el,type,x,y}=drag;
    if(!drag.moving){
      if(Math.hypot(event.clientX-x,event.clientY-y)<7) return;
      el.setPointerCapture(event.pointerId);
      drag.moving=true;
      if(type!=='arc-plant'){
        const rect=el.getBoundingClientRect();
        drag.ghost=document.createElement('div');
        drag.ghost.className='dragging';
        drag.ghost.style.width=rect.width+'px';
        drag.ghost.style.height=rect.height+'px';
        drag.ghost.textContent=el.textContent;
        document.body.append(drag.ghost);
      }
    }
    if(drag.ghost){
      drag.ghost.style.left=event.clientX+'px';
      drag.ghost.style.top=event.clientY+'px';
    }
    const target=hit(event);
    if(drag.target===target) return;
    drag.target?.classList.remove('drop-over');
    drag.target=target;
    if(target && type==='arc-plant') preview(target);
    else target?.classList.add('drop-over');
  });
  function endDrag(event) {
    if(!drag || event.pointerId!==drag.pointer) return;
    const {moving,el,type,board:b,ghost,target}=drag;
    const to=event.type==='pointerup' && moving?hit(event):null;
    drag=null;
    if(!moving) return;
    ghost?.remove();
    target?.classList.remove('drop-over');
    if(!el.isConnected || state.page!=='level' || b!==active()) return;
    // Replace the drag source before the native click so it cannot also
    // trigger a tap on the selected piece.
    if(!to){render();return;}
    const n=Number(to.dataset.n);
    if(type==='arc-pick'){
      b.pick=Number(el.dataset.n);click('match',to);
    } else if(type==='arc-load'){
      b.focus=n;click('load',el);
    } else click('plant',to);
  }
  document.addEventListener('pointerup',endDrag);
  document.addEventListener('pointercancel',endDrag);

  return {render:paint,click,description,report};
})();

