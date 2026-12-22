"use strict";
// Play the same legal moves children use on their boards. No move mutates the learner's copy.
function replaySteps(q){
 const s=structuredClone(q.start),dest=q.answer.a,frames=[structuredClone(s)];
 const press=k=>{
   const error=q.move(s,k);
   if(error&&typeof error==='string')throw new Error(error);
   frames.push({...structuredClone(s),highlight:k});
 };
 if(q.goal!=null){
   const d=q.goal-s.v;
   for(let i=0;i<Math.abs(d);i++)press(d>0?'next':'prev');
 }else if(q.moves)q.moves.forEach(press);
 else if(q.numeric||q.choices)return frames;
 else if(q.kind==='route'||q.kind==='maze')dest.slice(s.a.length).forEach(press);
 else if(q.kind==='magic'||q.kind==='order'){
   for(let i=0;i<dest.length;i++)if(dest[i]!==s.a[i]){
    const other=s.a.indexOf(dest[i]);press(i);press(other);
   }
 }else if(q.kind==='slide'){
   shortest(s.a,a=>eq(a,dest),a=>neighbors(a.indexOf(0),3,2).map(i=>{
     const next=a.slice();swap(next,i,next.indexOf(0));return [i,next];
   })).forEach(press);
 }else if(['mirror','queens','group','lamps','crooked','cross'].includes(q.kind)){
   for(let i=0;i<dest.length;i++){
     if((s.a[i]??false)!==dest[i])press(i);
     if((s.a[i]??false)!==dest[i])press(i);
   }
 }
 return frames;
}
let replay;
function workedExample(q,b){
 const frames=replaySteps(q),length=frames.length-1;
 replay={frames,q,index:length};
 dialog('Worked solution',`<div class="worked" style="${style(b)}"><p>${q.prompt}</p><div id="example" inert></div>
   ${length?`<div class="replay">${btn('prevStep','−','adjust','Previous step')}${btn('autoStep',ico('play',17)+' Replay','token')}${btn('nextStep','+','adjust','Next step')}</div><p id="stepCount" aria-live="polite"></p>`:''}
   ${q.answer.input?math('Answer · '+pretty(q.answer.input)):''}<p>${q.why}</p></div><div class="buttons">${btn('close','Back to my puzzle','primary')}</div>`);
 if(length)renderFrame();
 else $('#example').innerHTML=q.draw(q.answer);
}
function renderFrame(){
 const {q,frames,index,interval}=replay,s=frames[index],end=frames.length-1;
 renderModel($('#example'),q,s);
 const focus=$('#example [data-move="'+s.highlight+'"]');
 if(focus)focus.classList.add('highlight');
 $('#stepCount').textContent=`Step ${index} of ${end}`;
 $('[data-act="prevStep"]').disabled=index===0;
 $('[data-act="nextStep"]').disabled=index===end;
 $('[data-act="autoStep"]').innerHTML=interval?'Pause':ico('play',17)+(index===end?' Replay':' Play');
}
function stepReplay(action){
 const end=replay.frames.length-1,running=!!replay.interval;
 clearInterval(replay.interval);replay.interval=null;
 if(action==='autoStep'){
   if(!running){
    if(replay.index===end)replay.index=0;
    replay.interval=setInterval(()=>{
      replay.index++;
      if(replay.index===end){clearInterval(replay.interval);replay.interval=null}
      renderFrame();
    },900);
   }
 }else replay.index=clamp(replay.index+(action==='nextStep'?1:-1),0,end);
 renderFrame();
}
modal.addEventListener('close',()=>{if(replay){clearInterval(replay.interval);replay=null}});
