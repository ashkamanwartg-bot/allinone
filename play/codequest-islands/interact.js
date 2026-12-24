'use strict';
async function flashSequence(){
  const token=session,g=game,{level:l,data:d}=g;
  g.answer=[];d.ready=false;drawChallenge();lock(true);
  const lamps=document.querySelectorAll('.lamp');
  tell('Watch each signal. Remember the order.','doing');
  await pause(350);
  for(const n of l.seq){
    if(token!==session)return;
    lamps[n].classList.add('shine');
    tell('Signal · '+tokenName(n),'doing');
    await new Promise(resolve=>setTimeout(resolve,790));
    if(token!==session)return;
    lamps[n].classList.remove('shine');
    await new Promise(resolve=>setTimeout(resolve,240));
  }
  if(token!==session)return;
  lock(false);d.ready=true;drawChallenge();tell('Your turn! Tap the pictures in the same order.','clue');
}
async function doneChallenge(g){
  const token=session;
  lock(true);tell('You got it!','doing');
  $('#board').classList.add('solved');
  await pause(580);
  if(token===session)win(g.world.reason);
}
function challengeAction(evt){
  const g=game,{i,level:l,data:d,answer:a}=g;
  const v=evt.choice,k=Number(v),rank=a.length;
  const reject=(why,n=k)=>{d.error=n;drawChallenge();tell(why,'error')};
  const finish=()=>{drawChallenge();doneChallenge(g);};
  if(evt.action==='watch')return flashSequence();
  if(evt.action==='back'){
    if(i===15&&d.history.length)d.order=d.history.pop();
    else if(i===17&&d.history.length){d.value=d.history.pop();a.pop();}
    else if(i===11)a.pop();
    drawChallenge();tell(g.world.lesson);return;
  }
  const test=evt.action==='verify';
  if(v===undefined&&!test)return;
  d.error=null;
  let feedback='';
  if(i===6||i===7){
    if(test){
      const expected=expectedPaint(i,l);
      const bad=[...expected].findIndex((bit,n)=>d.painted.has(n)!==(bit==='1'));
      if(bad<0)return finish();
      const row=Math.floor(bad/l.rows[0].length)+1;
      return reject('Look at row '+row+'. '+(i===6?'Check the matching digit.':'Check the same distance from the mirror.')+' Tap the marked square.',bad);
    }
    d.painted.has(k)?d.painted.delete(k):d.painted.add(k);
  }else if(i===8){
    const spot=l.targets[rank];if(v!==spot)return reject('Find column '+spot[0]+' and row '+spot[1]+'. Try where they meet.',v);
    a.push(v);if(a.length===l.targets.length)return finish();
    feedback='Found it! Now look for '+l.targets[a.length]+'.';
  }else if(i===9){
    if(!d.ready)return flashSequence();
    if(k!==l.seq[rank])return reject('That signal was different. Keep your correct choices, or watch again.');
    a.push(k);
    if(a.length===l.seq.length)return finish();
    feedback='Yes! What did you see next?';
  }else if(i===10){
    const picked=l.suspects[k];
    if(matchAgent(l,picked))return finish();
    const why=picked[0]!==l.target[0]?'coat color':picked[1]!==l.target[1]?'badge picture':'hat clue';
    return reject('Check the '+why+'. Every clue must fit.');
  }else if(i===11){
    if(test){
      const missed=[...l.word].findIndex((x,n)=>l.key[a[n]]!==x);
      if(missed===-1)return finish();
      a.length=missed;return reject('Find '+l.word[missed]+' in the key. Choose its symbol next.');
    }
    if(rank<l.word.length)a.push(k);
  }else if(i===12||i===13){
    const next=i===12?d.line[0]:d.line.at(-1);
    if(k!==next)return reject(i===12?'Start at the front on the left. That parcel came first.':'Check the very top. Take the newest block first.');
    const incoming=l.line[rank+d.line.length];
    if(i===12)d.line.shift();else d.line.pop();
    a.push(k);
    if(incoming!==undefined)d.line.push(incoming);
    if(!d.line.length)return finish();
    feedback=incoming===undefined?'Good! Which comes next?':i===12?'A parcel joined the back of the queue.':'A new block landed on top!';
  }else if(i===14){
    if(k!==sortNums(l)[rank])return reject('Try the '+(l.down?'biggest':'smallest')+' number still available.');
    a.push(k);if(a.length===l.nums.length)return finish();
  }else if(i===15){
    if(test){
      const wrong=d.order.findIndex((v,n)=>v>d.order[n+1]);
      if(wrong<0)return finish();
      return reject('Compare '+d.order[wrong]+' and '+d.order[wrong+1]+'. The smaller bubble belongs on the left.');
    }
    d.history.push(d.order.slice());
    const left=d.order[k],right=d.order[k+1];
    [d.order[k],d.order[k+1]]=[right,left];
    feedback=left>right?'Good swap! The smaller bubble is on the left.':'Now the bigger bubble is first. Swap them back or use Undo.';
  }else if(i===16){
    if(test){
      if(circuit(l,d.bits))return finish();
      return reject('The bulb is dark. Check each part of the rule. Off switches should be gray.');
    }
    const b=[...d.bits];b[k]=b[k]==='1'?'0':'1';d.bits=b.join('');
    feedback=circuit(l,d.bits)?'The bulb is on! Tap Check.':'Keep going. Which switch needs to change?';
  }else if(i===17){
    if(k===1&&d.value===0)return reject('You have zero. Try adding one first.');
    if(rank>=l.limit)return;
    d.history.push(d.value);a.push(k);d.value=[d.value+1,d.value-1,d.value*2][k];
    if(d.value===l.goal)return finish();
    feedback=a.length===l.limit?'Out of moves. Undo a step or reset and try another order.':'Now you have '+d.value+'. The target is '+l.goal+'.';
  }else if(i===20){
    if(test){
      if(reachable(l,d).has(d.end))return finish();
      return reject('Follow the green track. Turn the last connected tile or its neighbor to close the gap.');
    }
    d.turns[k]++;
    const seen=reachable(l,d);
    document.querySelectorAll('.bridge').forEach(tile=>{
      const n=Number(tile.dataset.choice);
      tile.classList.toggle('linked',seen.has(n));
      if(n===k){
        tile.querySelector('.track').style.setProperty('--turn',d.turns[k]*90+'deg');
        const label=tile.getAttribute('aria-label').split(', ').slice(0,2).join(', ');
        tile.setAttribute('aria-label',label+', '+d.tracks[k].map(t=>direction[headings[(t+d.turns[k])%4]][2]).join(' and '));
      }
    });
    tell(seen.has(d.end)?'The track reaches the flag. Tap Check!':'Green means connected to the start. Keep going.',seen.has(d.end)?'doing':'');
    return;
  }else if(i===22){
    if(jarScore(l)===k)return finish();
    return reject('Jar '+l.jar+' starts at '+(l.jar==='A'?l.a:l.b)+'. Apply only the changes marked '+l.jar+'.');
  }
  drawChallenge();
  tell(feedback||(g.hint?l.hint:g.world.lesson),feedback?'doing':g.hint?'clue':'');
}
function challengeDemo(i,w){
 const examples=[
   '1 0 1<br><span class="mini-pixels">🟦 ⬜ 🟦</span>',
   '🟪 ⬜ ⬜ &nbsp;│&nbsp; ⬜ ⬜ 🟪',
   tileGrid(3,'<b></b><b>A</b><b>B</b><b>1</b><i>·</i><i>·</i><b>2</b><i>·</i>'+icon('star'),'example-grid'),
   icon('sun')+' &nbsp; '+icon('moon'),
   cluePicture([0,1,0])+' '+cluePicture([0,2,0]),
   'A = '+icon('sun')+' &nbsp; B = '+icon('moon')+'<br>AB &nbsp; '+icon('sun')+icon('moon'),
   '1 &nbsp;'+pack(1)+' &nbsp; 2 &nbsp;'+pack(0),
   '<div class="tower">'+pack(0)+pack(1)+'</div>',
   '3 &nbsp; 1 &nbsp; 2<br>1 &nbsp; 2 &nbsp; 3',
   '1 &nbsp; 3 ⇄ 2<br>1 &nbsp; 2 &nbsp; 3',
   'A on &nbsp; AND &nbsp; B on<br>'+icon('light'),
   '2 + 1 = 3<br>3 × 2 = 6',
   arrow('U')+' &nbsp; ↷ &nbsp; '+arrow('R'),
   icon('star')+bot+icon('flag'),
   '● ── ┐<br>&nbsp; &nbsp; &nbsp; &nbsp; '+icon('flag'),
   bot+arrow('R')+arrow('R')+'<br>🟩 🟩 🟩',
   'A = 2<br>2 + 3 = 5<br>5 − 1 = 4',
   'A = '+arrow('R')+arrow('R')+'<br>A A = '+arrow('R').repeat(4)
 ];
 dialog(w.skill,`<p>${w.lesson}</p><div class="demo extra-example"><div>${examples[i-6]}</div></div><p>${w.example}</p><button class="primary" data-action="close" autofocus>Let’s try!</button>`);
}

