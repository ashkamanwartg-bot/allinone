"use strict";
// Keep unchanged pieces still. Animate only the quantities, pieces or layer that just moved.
function renderModel(root,q,state){
 const previous=[...root.querySelectorAll('.tile,.block,.token,.cube,.jug i,.diagram g,.triangle button')];
 const animate=previous.length&&!profile.reduced&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const reorder=['magic','order','slide','repeat'].includes(q.kind);
 const positions=animate&&reorder?new Map(previous.filter(el=>el.textContent).map(el=>[el.textContent,el.getBoundingClientRect()])):null;
 root.innerHTML=q.draw(state);
 if(!animate)return;
 const pieces=[...root.querySelectorAll('.tile,.block,.token,.cube,.jug i,.diagram g,.triangle button')];
 pieces.forEach((el,i)=>{
   const old=previous[i];
   if(old?.isEqualNode(el)){el.style.animation='none';return}
   if(positions?.has(el.textContent)){
     const start=positions.get(el.textContent),end=el.getBoundingClientRect();
     el.animate([{transform:`translate(${start.x-end.x}px,${start.y-end.y}px) scale(1.08)`},{transform:'none'}],{duration:230,easing:'ease-out'});
   }else if(old&&q.kind==='balance'&&el.tagName==='g'){
     el.animate([{transform:old.style.transform},{transform:el.style.transform}],{duration:280,easing:'ease-out'});
   }else if(q.kind==='jugs'&&old&&el.matches('.jug i')){
     el.style.animation='none';
     el.animate([{height:old.style.height},{height:el.style.height}],{duration:310,easing:'ease-out'});
   }else if(el.matches('.cube')){
     el.animate([{translate:'0 -23px',opacity:.25},{translate:'0 0',opacity:1}],{duration:330,easing:'ease-out'});
   }else if(el.matches('.tile,.triangle button,.block')){
     el.animate([{scale:'.92',translate:'0 3px'},{scale:'1.04',translate:'0 -2px'},{scale:'1',translate:'0 0'}],{duration:205});
   }
 });
}
let brush;
document.addEventListener('pointerdown',e=>{
 if(!game||game.solved||modal.open||!e.isPrimary||e.button!==0||!['mirror','maze'].includes(game.q.kind))return;
 const piece=e.target.closest('#model .tile:enabled');
 if(!piece)return;
 const k=+piece.dataset.move;
 brush={id:e.pointerId,first:k,current:k,x:e.clientX,y:e.clientY,drag:false,fill:!game.s.a[k]};
});
document.addEventListener('pointermove',e=>{
 if(!brush||brush.id!==e.pointerId||!game)return;
 const piece=document.elementFromPoint(e.clientX,e.clientY)?.closest('#model .tile:enabled');
 if(!piece)return;
 const k=+piece.dataset.move;
 if(brush.current===k||Math.hypot(e.clientX-brush.x,e.clientY-brush.y)<8)return;
 if(!brush.drag){brush.drag=true;move(String(brush.first),false)}
 brush.current=k;
 if(game.q.kind==='mirror'&&game.s.a[k]!==brush.fill)move(String(k),false);
 if(game.q.kind==='maze'&&$('#model [data-move="'+k+'"]:enabled'))move(String(k),false);
});
function endBrush(e){
 if(brush?.id!==e.pointerId)return;
 if(brush.drag){
  const stop=ev=>{if(ev.detail&&ev.target.closest('#model')){ev.stopImmediatePropagation();ev.preventDefault()}};
  document.addEventListener('click',stop,{capture:true,once:true});
  setTimeout(()=>document.removeEventListener('click',stop,true),180);
 }
 brush=null;
}
document.addEventListener('pointerup',endBrush);
document.addEventListener('pointercancel',endBrush);
document.addEventListener('keydown',e=>{
 if(!game||game.solved||modal.open||!e.key.startsWith('Arrow'))return;
 const el=e.target.closest('#model .tile');
 if(!el)return;
 const tiles=[...el.parentElement.children],w=Number(el.parentElement.style.getPropertyValue('--cols'));
 const delta={ArrowDown:w,ArrowUp:-w,ArrowLeft:-1,ArrowRight:1}[e.key];
 if(!delta)return;
 e.preventDefault();
 for(let i=tiles.indexOf(el)+delta;i>=0&&i<tiles.length;i+=delta)if(!tiles[i].disabled){tiles[i].focus();break}
});
