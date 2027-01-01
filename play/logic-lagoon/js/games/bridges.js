"use strict";
const bridges=(()=>{
 const chapters=[
   ['Easy','Count both ends','Tap two islands in a line. Give each island as many bridges as its number.'],
   ['Medium','Single or double?','Tap a bridge to double it. Tap once more to clear it.'],
   ['Hard','Keep an exit','Leave a way out of each group. Can every island reach the rest?'],
   ['Expert','Crossing routes','Picture both routes at a crossing. Which one can you rule out?'],
   ['Reefs','Rocky passages','Bridges cannot go through rocks. Count the open routes first.'],
   ['Fog','Hidden numbers','A ? has no fixed total. Connect it using the numbers around it.'],
   ['Master','Plan ahead','Try a route. Check whether its neighbors still have room.'],
   ['Storm','Reefs and fog','Avoid rocks. Each ? must connect, with no fixed total.'],
   ['Legend','The final crossing','Avoid rocks and connect every ?. Test each group for a way out.']
 ];
 const names=chapters.map(c=>c[0]);
 const geometry=new WeakMap();
 function routes(p){
   if(geometry.has(p))return geometry.get(p);
   const around=p.cells.map(()=>[]),at=new Map(),reefs=new Set(p.reefs);
   const links=p.edges.map(([a,b],i)=>{
     around[a].push(i);around[b].push(i);
     const first=p.cells[a],last=p.cells[b],vertical=first%p.w===last%p.w;
     const link={a,b,vertical,blocked:false,cross:[]};
     const step=vertical?p.w:1;
     for(let j=first+step;j<last;j+=step){
       if(reefs.has(j))link.blocked=true;
       if(at.has(j)){
         const prev=at.get(j);
         link.cross.push(prev.i);prev.link.cross.push(i);
       }
       at.set(j,{i,link});
     }
     return link;
   });
   const graph={links,around};geometry.set(p,graph);
   return graph;
 }
 function inspect({p,board}){
   const {around,links}=routes(p);
   const counts=around.map(list=>sum(list.map(i=>board[i])));
   const over=[],bad=new Set(),cross=new Set(),blocked=[];
   let matched=0;
   counts.forEach((v,i)=>{
     if(!p.targets[i])return;
     if(v>p.targets[i])over.push(i);
     if(v===p.targets[i])matched++;
   });
   const unseen=new Set(p.cells.keys()),groups=[];
   links.forEach((e,i)=>{
     if(!board[i])return;
     if(e.blocked)blocked.push(i);
     if(e.cross.some(j=>board[j]))cross.add(i);
   });
   while(unseen.size){
     const group=new Set([unseen.values().next().value]);
     for(const a of group){
       unseen.delete(a);
       for(const j of around[a])if(board[j])p.edges[j].forEach(b=>group.add(b));
     }
     groups.push([...group]);
   }
   const sealed=groups.length>1?groups.filter(g=>g.every(i=>p.targets[i]&&counts[i]===p.targets[i])):[];
   for(const i of [...cross,...blocked])bad.add(i);
   return {counts,over,bad,cross,blocked,groups,sealed,matched,max:p.targets.filter(Boolean).length};
 }
 function report(s,d=inspect(s)){
   if(d.over.length>1)return 'Each red island has too many bridges. Can you match the numbers again?';
   if(d.over.length){
     const i=d.over[0];
     return `This island has ${d.counts[i]} bridges. It needs ${s.p.targets[i]}. Which bridge could you change?`;
   }
   if(d.blocked.length)return 'A rock blocks this route. Which other way can you go?';
   if(d.cross.size)return 'Two bridges cross. Which way around could you go?';
   if(d.sealed.length)return 'The islands with orange rings are cut off. Can you make room for a way out?';
   if(d.groups.length>1&&d.matched===d.max)return 'The numbers match. Can you join the separate groups?';
   return '';
 }
 function capacity({p,board},j,a,counts){
   const link=routes(p).links[j];
   if(link.blocked||link.cross.some(k=>board[k]))return 0;
   const b=link.a===a?link.b:link.a;
   return Math.max(0,Math.min(2-board[j],p.targets[b]?p.targets[b]-counts[b]:2));
 }
 function play(s,i,type){
   const {p,board,selected}=s;
   if(type==='cell'){
     if(selected===i){s.selected=null;return}
     if(selected===null){s.selected=i;return 'Choose a neighbor in the same row or column.'}
     s.selected=null;
     const j=p.edges.findIndex(pair=>pair.includes(selected)&&pair.includes(i));
     if(j<0)return 'Pick the next island in a straight line, with no island between.';
     i=j;
   }
   s.selected=null;
   // Every physical route is editable, even when it breaks a puzzle rule.
   board[i]=(board[i]+1)%3;
 }
 // Count the most recently added spans as the extras. Use the undo snapshots
 // so the colours follow edits and reloads without storing a second game state.
 function extraSpans({p,board,history},d){
   const extra=new Set();
   for(const i of d.over){
     const spans=routes(p).around[i].flatMap(j=>range(board[j]).map(k=>({
       key:j+':'+k,added:history.findLastIndex(previous=>previous[j]<=k)
     })));
     spans.sort((a,b)=>b.added-a.added);
     for(const span of spans.slice(0,d.counts[i]-p.targets[i]))extra.add(span.key);
   }
   return extra;
 }
 function hint(s){
   const {p,board}=s,d=inspect(s);
   const make=(j,msg)=>({index:j,cells:p.edges[j],value:board[j]+Math.sign(p.answer[j]-board[j]),msg});
   const excess=(v,i)=>v>p.answer[i];
   let extra=board.findIndex((v,i)=>excess(v,i)&&(d.bad.has(i)||p.edges[i].some(a=>d.over.includes(a))));
   if(extra<0)extra=board.findIndex(excess);
   if(extra>=0){
     const cause=routes(p).links[extra].blocked?'A rock blocks this route.':d.cross.has(extra)?'These routes cross.':
       d.over.some(v=>p.edges[extra].includes(v))?'The red island has too many bridges.':
       d.sealed.some(g=>p.edges[extra].every(v=>g.includes(v)))?'This group needs a way out.':'This route takes space another island needs.';
     return make(extra,cause+' Try one fewer bridge here.');
   }
   for(const [i,adj] of routes(p).around.entries()){
     const need=p.targets[i]-d.counts[i];
     if(need<=0)continue;
     const caps=adj.map(j=>capacity(s,j,i,d.counts)),room=sum(caps);
     const k=caps.findIndex(v=>room-v<need);
     if(k>=0){
       const other=room-caps[k];
       return make(adj[k],other?`The ${p.targets[i]} needs ${need} more. The other routes can hold only ${other}.`:
         `The ${p.targets[i]} needs ${need} more. This is its only open route.`);
     }
   }
   // If there is a single possible exit from a component it must be used.
   if(d.groups.length>1)for(const g of d.groups){
     const exits=[];
     for(const a of g)if(!p.targets[a]||d.counts[a]<p.targets[a]){
       for(const j of routes(p).around[a]){
         if(p.edges[j].some(i=>!g.includes(i))&&capacity(s,j,a,d.counts))exits.push(j);
       }
     }
     if(exits.length===1)return make(exits[0],'This is the only open route to the rest of the map.');
   }
   const j=board.findIndex((v,i)=>v<p.answer[i]);
   if(j<0)return null;
   return make(j,board[j]?'Try a double bridge here. How does that change both totals?':'Try one bridge here. Now recount the options at both ends.');
 }
 function solved(s){
   const d=inspect(s);
   return !d.bad.size&&d.matched===d.max&&d.groups.length===1;
 }
 const point=(p,c)=>[(c%p.w+.5)*100/p.w,(Math.floor(c/p.w)+.5)*100/p.h];
 const rock=`<svg class="reef" viewBox="0 0 66 50" aria-hidden="true">
 <ellipse cx="33" cy="38" rx="31" ry="9" fill="#cafffa" stroke="#fff" stroke-width="2"/>
 <path d="M5 34 15 17 25 16 32 5 45 7 51 23 57 23 62 36 43 40 23 39Z" fill="#5c6784" stroke="#253e59" stroke-width="3" stroke-linejoin="round"/>
 <path d="M32 7 44 8 37 16 26 17M16 19 28 18 20 25 12 26M50 25 57 25 59 30 48 31" fill="#b6c5d8"/>
 <path d="M37 17 44 9 50 27 45 35 34 36Z" fill="#3c4766"/></svg>`;
 function draw(s){
   const {p,selected,board,hint}=s;
   const d=inspect(s),extra=extraSpans(s,d);
   const roads=routes(p).links.map(({a,b,vertical},j)=>{
     const [x,y]=point(p,p.cells[a]),[u,v]=point(p,p.cells[b]);
     const lit=hint?.index===j;
     const css=[vertical?'ns':'ew',board[j]?'built':'',board[j]===2?'twin':'',lit?'marked':'',
       selected!==null&&p.edges[j].includes(selected)?'possible':'',d.bad.has(j)?'conflict':''].join(' ');
     const spans=range(board[j]).map(k=>`<i class="plank${extra.has(j+':'+k)?' extra':''}"></i>`).join('');
     return `<span class="lane ${css}" data-edge="${j}" aria-hidden="true" style="left:${x}%;top:${y}%;${vertical?'height':'width'}:${vertical?v-y:u-x}%"><span class="deck">${spans}</span></span>`;
   }).join('');
   const rocks=(p.reefs||[]).map(c=>{
     const [x,y]=point(p,c);
     return `<span class="rock" style="left:${x}%;top:${y}%">${rock}</span>`;
   }).join('');
   const dots=p.cells.map((c,i)=>{
     const target=p.targets[i],have=d.counts[i],full=target&&have===target,over=target&&have>target;
     const [x,y]=point(p,c);
     const css=[full?'full':'',over?'over':'',!target?'mystery':'',d.sealed.some(g=>g.includes(i))?'warning':'',
       selected!==null&&p.edges.some(e=>e.includes(i)&&e.includes(selected)&&i!==selected)?'near':''].join(' ');
     const badge=have?`<small>${full?'✓':target?have+'/'+target:have}</small>`:'';
     const blocked=routes(p).around[i].filter(j=>routes(p).links[j].blocked).map(j=>{
       const other=p.cells[p.edges[j].find(k=>k!==i)];
       return 'rock '+(Math.abs(other-c)<p.w?(other<c?'left':'right'):(other<c?'above':'below'));
     });
     return cell(s,i,`<span class="land">${target||'?'}</span>${badge}`,
       [loc(c,p.w),target?'needs '+target:'no fixed total',have+' built'+(over?', too many bridges':''),...blocked].join(', '),css,`left:${x}%;top:${y}%`);
   }).join('');
   return boardGrid(s,roads+rocks+dots,'archipelago'+(p.w>=4?' many-islands':'')+(p.w>=7?' dense':''));
 }
 games.bridge={title:'Island Bridges',desc:'108 puzzles, from Easy to Legend.',skill:'Counting, elimination and connectivity',
   prompt:'Connect all the islands.',guide:chapters[0][2],
   lesson:(_,n)=>({guide:chapters[tierOf(n)][2]}),
   rules:['Tap two neighboring islands in a row or column, or drag between them. Tap the bridge again to double it. A third tap clears it.',
     'Count each bridge at both ends. A green check means the number matches. A red 3/2 means you built 3 bridges where you need 2.',
     'Join every island into one group. Bridges cannot cross each other or rocks. A ? must connect but has no fixed number.',
     'Try any route. You can change your bridges or tap Undo to take back one move.'],
   recap:'A bridge counts at both ends. Every island must also have a path to the others.',
   draw,play,hint,feedback:report,apply:change,solved,count:s=>{const d=inspect(s);return [d.matched,d.max,'Islands matched']}
 };
 return {chapters,names,report,inspect,routes,point};
})();
