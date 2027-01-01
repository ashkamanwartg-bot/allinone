"use strict";
{
 const totals=({p,board})=>p.cells.map((_,i)=>sum(p.edges.map((e,j)=>e.includes(i)?board[j]:0)));
 function connected({p,board},start){
   const seen=new Set([start]);
   for(const a of seen) p.edges.forEach(([u,v],j)=>{
     if(board[j] && (a===u||a===v)) seen.add(a===u?v:u);
   });
   return seen;
 }
 // Meadow Loop uses the original stone and trail rules.
 function draw(s){
   const {p,board,selected}=s,count=totals(s);
   const xy=i=>[p.cells[i]%p.w*100+50,Math.floor(p.cells[i]/p.w)*100+50];
   const roads=p.edges.map(([a,b],j)=>{
     const [x,y]=xy(a),[u,v]=xy(b);
     const line=(off,cls)=>`<path class="${cls}" d="M${x+(y===v?0:off)} ${y+(x===u?0:off)} L${u+(y===v?0:off)} ${v+(x===u?0:off)}"/>`;
     const road=d=>line(d,'rail')+line(d,'track');
     return `<g data-edge="${j}" class="${s.hint?.index===j?'edge-hint':''}">${line(0,'guide')}${board[j]?road(0):''}${line(0,'hit')}</g>`;
   }).join('');
   const svg=`<svg class="links" preserveAspectRatio="none" viewBox="0 0 ${p.w*100} ${p.h*100}" aria-hidden="true">${roads}</svg>`;
   const dots=p.cells.map((c,i)=>{
     const full=count[i]===p.targets[i],near=selected!==null && i!==selected && p.edges.some(e=>e.includes(i)&&e.includes(selected));
     const name=`Stone with ${count[i]} paths`;
     return cell(s,i,`<span class="land">${full?icon('check',22):''}</span>`,
       `${name}, ${loc(c,p.w)}`,`${full?'full':''} ${near?'near':''}`,`grid-column:${c%p.w+1};grid-row:${Math.floor(c/p.w)+1}`);
   }).join('');
   return boardGrid(s,svg+dots);
 }
 function play(s,i,type){
   const {p,board,selected}=s;
   if(type==='cell'){
     if(selected===i){s.selected=null;return}
     if(selected===null){s.selected=i;return 'Choose a stone right beside this one.'}
     const j=p.edges.findIndex(e=>e.includes(i)&&e.includes(selected));
     s.selected=null;
     if(j<0)return 'Go one step across or down, without skipping a space.';
     i=j;
   }
   s.selected=null;
   if(board[i]){board[i]=0;return}
   const [a,b]=p.edges[i],count=totals(s);
   if(count[a]>=2||count[b]>=2)return 'That stone already has two paths. Tap a path to lift it.';
   const group=connected(s,a);
   if(group.has(b)&&group.size!==p.cells.length)return 'That would close a small loop. Visit the other stones first.';
   board[i]=1;
 }
 function hint(s){
   const {p,board}=s,counts=totals(s);
   let index=board.findIndex((v,i)=>v>p.answer[i]),msg;
   if(index>=0)msg='Lift this path so the trail can reach all the stones.';
   else{
     for(const a of p.cells.keys()){
       const opts=p.edges.flatMap((e,i)=>e.includes(a)&&!board[i]&&e.every(k=>counts[k]<2)?[i]:[]);
       if(!opts.length||opts.length!==2-counts[a])continue;
       index=opts[0];
       msg='This stone needs two paths. There are just enough exits left.';
       break;
     }
     if(index<0){
       index=board.findIndex((v,i)=>v<p.answer[i]);
       msg='Follow this route to keep one long trail open.';
     }
   }
   if(index<0)return null;
   const [a,b]=p.edges[index];
   const label=[a,b].map(i=>spot(p.cells[i],p.w)).join('–');
   return {index,cells:[a,b],value:board[index]+Math.sign(p.answer[index]-board[index]),msg:label+' · '+msg};
 }
 games.loop={draw,play,hint,apply:change,
   count:s=>[totals(s).filter(v=>v===2).length,s.p.cells.length,'Stones with two paths'],
   solved:s=>totals(s).every(v=>v===2)&&connected(s,0).size===s.p.cells.length,
   title:'Meadow Loop',desc:'Make one unbroken loop.',skill:'Path planning',
   prompt:'Visit every stone once.',
   guide:'Join nearby stones up, down or across. Finish where you started.',
   rules:['Tap two neighboring stones or drag along the trail. Stay on the dotted lines.','Each stone needs two paths, one in and one out. Tap any path to remove it.','Make a single loop through every stone. Leave it open until every stone is on the trail.'],
   recap:'Each stone has one path in and one out. Walking the loop takes you back to the start.'};
}
