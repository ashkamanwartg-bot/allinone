// Each panel plays with the learner's own functions. The page only adds buttons and pictures.
const activities = {
  lock: lockGame, cat: catGame, streak: streakApp, owl: owlApp, mail: mailApp,
  hop: hopGame, leaves: leafGame, cards: cardGame, lights: lightGame, eggs: eggGame
};
let closeActivity;
function canPlay() {
  return current && activities[current.id] && record.index === current.steps.length-1;
}
function playButton() {
  if (!canPlay()) return '';
  return `<button class="btn primary launch" data-studio="play">${icon('play',16)}${current.group==='Apps' ? 'Open app' : 'Play game'}</button>`;
}
function openActivity() {
  closeActivity?.();
  showDialog(current.name, `<section id="activity"><p>Loading your Python…</p></section>
    <div class="activity-foot"><button data-studio="play">${icon('reset',17)}Restart</button><button data-action="close">Back to code ${icon('code',18)}</button></div>`);
  const area = $('#activity'), events = new AbortController();
  let respond, stopped = false;
  const timers = new Set();
  const finish = () => {
    stopped = true;
    interpreter.stop();
    timers.forEach(clearTimeout);
    events.abort();
    closeActivity = undefined;
  };
  closeActivity = finish;
  // A browser can report a close late, after the next panel is already open. That report is not about this panel.
  modal.addEventListener('close',() => { if (!modal.open) finish(); },{signal:events.signal});
  function fail() {
    finish();
    area.textContent = 'I could not use that result. Check the function name, its inputs and what it returns. Run the step again to test it.';
  }
  function call(name, args, callback) {
    if (respond || stopped) return;
    respond = callback;
    interpreter.call(name,args);
  }
  function wait(fn, delay) {
    if (!stopped) {
      const timer = setTimeout(()=>{timers.delete(timer);fn();},delay);
      timers.add(timer);
    }
  }
  function keys(table,move) {
    modal.addEventListener('keydown',e=>{
      if (Object.hasOwn(table,e.key)) { e.preventDefault(); move(table[e.key]); }
    }, {signal:events.signal});
  }
  const interpreter = runPython($('#code').value,(type,value)=>{
    if (stopped) return;
    try {
      if (type==='error' || type==='input') fail();
      if (type==='ready') activities[current.id]({area, call, wait, keys});
      if (type==='reply') {
        const show = respond;
        respond = null;
        show(value);
      }
    } catch { fail(); }
  },true);
}
const smallButton = (value,label) => `<button type="button" class="btn" data-choice="${value}">${label}</button>`;
function controls(area,fn) {
  area.onclick = e => {
    const target = e.target.closest('[data-choice]');
    if (target) fn(target.dataset.choice);
  };
}
const pick = n => Math.floor(Math.random()*n);
const say = text => { $('dialog output').textContent=text; };
const arrows = {ArrowLeft:'left',ArrowUp:'up',ArrowRight:'right',ArrowDown:'down'};
function lockGame({area,call}) {
  const secret=[pick(10),pick(10),pick(10)], wheels=[5,5,5];
  let tries=0;
  area.innerHTML=`<p>Turn the wheels and press Try. Each clue tells you which way to turn.</p>
    <div class="wheels">${[0,1,2].map(i=>`<div>${smallButton('+'+i,'+')}<b aria-label="Wheel ${i+1}">5</b>${smallButton('-'+i,'−')}<small></small></div>`).join('')}</div>
    <div class="choices">${smallButton('try','Try the lock')}</div><output aria-live="polite">Can you open it in 5 tries?</output>`;
  const words={open:'✓ open',up:'↑ higher',down:'↓ lower'};
  controls(area,choice=>{
    if(choice==='try') return call('clues',[secret,wheels],marks=>{
      tries++;
      area.querySelectorAll('small').forEach((el,i)=>{el.textContent=words[marks[i]]||marks[i];el.className=marks[i];});
      call('is_open',[marks],open=>{
        say(open?`Click! It opened in ${tries} ${tries===1?'try':'tries'}.`:`${tries} ${tries===1?'try':'tries'} so far. Follow the clues.`);
        if(open) area.querySelectorAll('button').forEach(b=>{b.disabled=true;});
      });
    });
    const i=Number(choice[1]);
    wheels[i]=(wheels[i]+(choice[0]==='+'?1:9))%10;
    area.querySelectorAll('b')[i].textContent=wheels[i];
    area.querySelectorAll('small')[i].textContent='';
  });
}
function catGame({area,call}) {
  const cat=[pick(6),pick(4)];
  let taps=0;
  area.innerHTML=`<p>The cat hides behind one window. Each tap shows how many steps away it is. Find it in 6 taps.</p>
    <div class="windows">${Array.from({length:24},(_,i)=>`<button data-choice="${i}" aria-label="Column ${i%6}, row ${Math.floor(i/6)}"></button>`).join('')}</div>
    <output aria-live="polite">Tap a window.</output>`;
  const panes=area.querySelectorAll('button');
  controls(area,choice=>{
    const i=Number(choice);
    call('steps_away',[cat,[i%6,Math.floor(i/6)]],steps=>call('clue',[steps],word=>{
      taps++;
      const pane=panes[i], found=steps===0;
      pane.disabled=true;
      pane.className=found?'found':steps<=2?'warm':'cold';
      pane.innerHTML=found?pixel('cat',34):escapeText(steps);
      say(found?`${word} That took ${taps} ${taps===1?'tap':'taps'}.`:`${word}. ${6-taps} ${6-taps===1?'tap':'taps'} left.`);
      if(!found && taps<6) return;
      if(!found) { say('The cat slipped away. It was behind the glowing window.'); const home=panes[cat[0]+6*cat[1]]; home.className='found'; home.innerHTML=pixel('cat',34); }
      panes.forEach(b=>{b.disabled=true;});
    }));
  });
}
function streakApp({area,call}) {
  const days=[1,1,0,1,1,1,0,1,1,1,1,0,1,1];
  area.innerHTML=`<p>Tap a day to mark it done or not done. Day 14 is today.</p>
    <div class="days">${days.map((_,i)=>`<button data-choice="${i}"></button>`).join('')}</div><output aria-live="polite"></output>`;
  function draw() {
    area.querySelectorAll('button').forEach((b,i)=>{
      b.setAttribute('aria-pressed',days[i]===1);
      b.setAttribute('aria-label',(i===13?'Today':'Day '+(i+1))+(days[i]?', done':', not done'));
      b.innerHTML=`<small>${i===13?'Today':i+1}</small>${icon('heart',20)}`;
    });
    call('streak',[days],now=>call('best',[days],top=>{
      $('dialog output').innerHTML=`<strong>${escapeText(now)} ${now===1?'day':'days'} in a row</strong>Best run: ${escapeText(top)}`;
    }));
  }
  controls(area,i=>{days[i]=1-days[i];draw();});
  draw();
}
function owlApp({area,call}) {
  area.innerHTML=`<p>The owl knows hello, friend, sun, moon, cat, water and house. Add more words in your code.</p>
    <label>Your words<input maxlength="80" value="hello cat and moon"></label>
    <div class="choices">${smallButton('spanish','To Spanish')}${smallButton('english','To English')}</div><output aria-live="polite">The translation appears here.</output>`;
  controls(area,way=>call('translate',[$('#activity input').value,way],text=>say(text||'Type a word first.')));
}
function mailApp({area,call}) {
  area.innerHTML=`<p>Fill in a made-up name and address, then post the letter.</p>
    <label>Name<input id="who" maxlength="24" value="Captain Otter"></label>
    <label>House number and street<input id="where" maxlength="34" value="12 Fern Lane"></label>
    <label>Weight in grams<input id="grams" type="number" min="1" max="200" value="45"></label>
    <div class="choices">${smallButton('post','Post it')}</div><div class="letter" hidden></div><output aria-live="polite">The mail room is open.</output>`;
  controls(area,()=>{
    const name=$('#who').value.trim(), address=$('#where').value.trim(), grams=Number($('#grams').value);
    if(!name || !/^\d+\s+\S/.test(address)) return say('Write a name, and start the address with a house number.');
    if(!Number.isInteger(grams) || grams<1 || grams>200) return say('Pick a weight from 1 to 200 grams.');
    call('post',[name,address,grams],([label,count,street])=>{
      const box=$('.letter');
      box.hidden=false;
      box.innerHTML=`<p><b>${escapeText(label)}</b><br>${escapeText(address)}</p><div>${Array.from({length:Math.min(10,Number(count))},()=>'<i>'+pixel('star',20)+'</i>').join('')}</div>`;
      say(`${count} ${count===1?'stamp':'stamps'}. It goes to the ${street} side of the street.`);
    });
  });
}
function hopGame({area,call,keys}) {
  const deck=[7,14,4,11,17,9,13,2];
  let spot=0, hops=0, carrots=0, goal=deck[pick(8)], over=false;
  area.innerHTML=`<p>Land exactly on the carrot. Collect three carrots in as few hops as you can.</p>
    <div class="stones" role="img"></div>
    <div class="choices">${smallButton('-3','← 3')}${smallButton('5','5 →')}</div><output aria-live="polite"></output>`;
  function draw() {
    $('.stones').innerHTML=Array.from({length:21},(_,i)=>`<i class="${i===spot?'rabbit':i===goal?'carrot':''}">${i===spot?'🐇':i===goal?'🥕':i}</i>`).join('');
    $('.stones').setAttribute('aria-label',`Rabbit on stone ${spot}. Carrot on stone ${goal}.`);
    say(over?`Three carrots in ${hops} hops!`:`Stone ${spot} · carrot on ${goal} · ${carrots} of 3 carrots · ${hops} hops`);
  }
  function move(size) {
    if(over) return;
    call('hop',[spot,Number(size)],next=>{
      if(!Number.isInteger(next)) throw new Error();
      spot=next; hops++;
      if(spot===goal) {
        carrots++;
        over=carrots===3;
        if(over) area.querySelectorAll('button').forEach(b=>{b.disabled=true;});
        else do goal=deck[pick(8)]; while(Math.abs(goal-spot)<2);
      }
      draw();
    });
  }
  controls(area,move);
  keys({ArrowLeft:'-3',ArrowRight:'5'},move);
  draw();
}
function leafGame({area,call,keys}) {
  // Each new leaf is close enough to reach, so a full meal is always possible.
  let spot=[pick(6),pick(5)], energy=6, leaves=[], over=false;
  for(let at=spot, left=energy; leaves.length<5;) {
    const free=Array.from({length:30},(_,i)=>[i%6,Math.floor(i/6)]).filter(([x,y])=>{
      const d=Math.abs(x-at[0])+Math.abs(y-at[1]);
      return d>1 && d<=Math.min(4,left) && !(x===spot[0]&&y===spot[1]) && !leaves.some(l=>l[0]===x&&l[1]===y);
    });
    if(!free.length) { at=spot; left=energy; leaves=[]; continue; }
    const next=free[pick(free.length)];
    left+=3-Math.abs(next[0]-at[0])-Math.abs(next[1]-at[1]);
    at=next;
    leaves.push(next);
  }
  area.innerHTML=`<p>Eat all five leaves. Each crawl costs 1 energy and each leaf gives 3 back.</p>
    <div class="tree" role="img"></div>
    <div class="choices">${['left','up','down','right'].map((d,i)=>smallButton(d,['←','↑','↓','→'][i])).join('')}</div><output aria-live="polite"></output>`;
  function draw() {
    $('.tree').innerHTML=Array.from({length:30},(_,i)=>{
      const me=spot[0]+6*spot[1]===i, leaf=leaves.some(([x,y])=>x+6*y===i);
      return `<i class="${me?'me':leaf?'leaf':''}">${me?'🐛':leaf?'🍃':''}</i>`;
    }).join('');
    $('.tree').setAttribute('aria-label',`Caterpillar at column ${spot[0]}, row ${spot[1]}. Leaves at ${leaves.map(l=>l.join(', ')).join('; ')||'none'}.`);
    say(!leaves.length?'All eaten! Time to build a cocoon.':energy<=0?'Out of energy. Restart and plan a shorter path.':`Energy ${energy} · ${5-leaves.length} of 5 leaves`);
  }
  function move(way) {
    if(over) return;
    call('crawl',[spot,way,leaves,energy],([s,l,e])=>{
      if(!Array.isArray(s) || !Array.isArray(l) || !Number.isFinite(e)) throw new Error();
      [spot,leaves,energy]=[s,l,e];
      over=!leaves.length || energy<=0;
      if(over) area.querySelectorAll('button').forEach(b=>{b.disabled=true;});
      draw();
    });
  }
  controls(area,move);
  keys(arrows,move);
  draw();
}
function cardGame({area,call}) {
  let card=2+pick(8), turn=0, run=0, top=0;
  area.innerHTML=`<p>Cards go from 1 to 10. Will the next one be higher or lower?</p>
    <div class="hand one"><b>${card}</b></div><div class="choices">${smallButton('lower','Lower')}${smallButton('higher','Higher')}</div><output aria-live="polite">Ten cards to go.</output>`;
  controls(area,choice=>{
    let next;
    do next=1+pick(10); while(next===card);
    call('judge',[card,next,choice],right=>call('streak',[run,right],n=>{
      run=n; top=Math.max(top,run); turn++;
      card=next;
      $('.hand b').textContent=card;
      const end=turn===10;
      say(end?`All ten cards played. Your best streak was ${top}.`:`${right?'Right!':'Not this time.'} Streak ${run} · ${10-turn} to go`);
      if(end) area.querySelectorAll('button').forEach(b=>{b.disabled=true;});
    }));
  });
}
function lightGame({area,call}) {
  let lights=Array(9).fill(false), presses=0, busy=true;
  area.innerHTML=`<p>Press a light to flip it and the ones next door. Turn all nine off.</p>
    <div class="lamps">${lights.map((_,i)=>`<button data-choice="${i}"></button>`).join('')}</div><output aria-live="polite"></output>`;
  function draw() {
    const out=!lights.includes(true);
    area.querySelectorAll('button').forEach((b,i)=>{
      b.className=lights[i]?'on':'';
      b.setAttribute('aria-label',`Light ${i}, ${lights[i]?'on':'off'}`);
      b.innerHTML=icon(lights[i]?'bulb':'moon',30);
      b.disabled=out && presses>0;
    });
    say(out&&presses?`Good night! All off in ${presses} ${presses===1?'press':'presses'}.`:`${lights.filter(Boolean).length} lights on · ${presses} ${presses===1?'press':'presses'}`);
  }
  // Start from a dark room and press a few lights, so every puzzle can be solved.
  const mix=Array.from({length:9},(_,i)=>i).sort(()=>Math.random()-.5).slice(0,3);
  (function shuffle() {
    if(!mix.length) { busy=false; return draw(); }
    call('press',[lights,mix.pop()],next=>{ lights=next; shuffle(); });
  })();
  controls(area,i=>{
    if(busy) return;
    call('press',[lights,Number(i)],next=>{
      if(!Array.isArray(next) || next.length!==9) throw new Error();
      lights=next; presses++; draw();
    });
  });
}
function eggGame({area,call}) {
  let order=0, right=0, eggs, boxes;
  area.innerHTML=`<p>Pack each order with as few boxes as you can. Your function checks the answer.</p><div class="order"></div>
    <div class="boxes">${['Box of 12','Box of 6','Single eggs'].map((name,i)=>`<div><span>${name}</span>${smallButton('-'+i,'−')}<b>0</b>${smallButton('+'+i,'+')}</div>`).join('')}</div>
    <div class="choices">${smallButton('send','Send the order')}</div><output aria-live="polite">Five orders today.</output>`;
  function fresh() {
    eggs=7+pick(42); boxes=[0,0,0];
    $('.order').innerHTML=`Order ${order+1} of 5: <strong>${eggs} eggs</strong>`;
    draw();
  }
  function draw() { area.querySelectorAll('.boxes b').forEach((b,i)=>{b.textContent=boxes[i];}); }
  controls(area,choice=>{
    if(choice!=='send') {
      const i=Number(choice[1]);
      boxes[i]=Math.max(0,Math.min(60,boxes[i]+(choice[0]==='+'?1:-1)));
      return draw();
    }
    call('pack',[eggs],best=>{
      const packed=boxes[0]*12+boxes[1]*6+boxes[2];
      if(packed!==eggs) return say(`You packed ${packed} eggs. The order is for ${eggs}.`);
      const good=best.every((n,i)=>n===boxes[i]);
      if(good) right++;
      say(good?'Perfect packing!':`All the eggs fit, but ${best.join(', ')} uses fewer boxes.`);
      order++;
      if(order<5) return fresh();
      area.querySelectorAll('button').forEach(b=>{b.disabled=true;});
      say(`The van is loaded. ${right} of 5 orders were packed perfectly.`);
    });
  });
  fresh();
}
