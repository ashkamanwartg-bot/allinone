"use strict";
activities.coins=(n,t,j)=>{
 const lo=[1,2,5][t],hi=[5,7,12][t],m=7+j+t,x=2+(j*3)%(m-2),total=m*lo+(hi-lo)*x;
 return ask('The ticket till',`${m} coins worth ${lo} or ${hi} each add to ${total}. How many are worth ${hi}?`,'Flip coins to change their value and test the total.',{mark:[]},x,
 s=>grid(Math.min(5,m),m,i=>cell(i,s.mark[i]?hi:lo,s.mark[i]?'gold':'sea',5),'coins')+math('Total = '+(m*lo+(hi-lo)*s.mark.filter(Boolean).length)),mark,
 [`Try ${m} coins worth ${lo} each.`,`Each flip adds ${hi-lo}. The gap to close is ${total-m*lo}.`],
 `All small coins give ${m*lo}. Divide the extra value by the increase per flip. (${total} − ${m*lo}) ÷ ${hi-lo} = ${x}.`,{moves:seq(x)});
};
activities.patch=(n,t,j)=>{
 const w=5+j%4+t,h=4+(j>>2)+t,a=1+j%3,b=1+t;
 return ask('Clipped corner',`A ${w} by ${h} rectangle loses a ${a} by ${b} corner. What area remains in unit squares?`,
 'Tap the grid to bring back the missing corner or hide it again.',{full:false},w*h-a*b,
 s=>action('restore',grid(w,w*h,i=>`<span class="block ${i%w>=w-a&&Math.floor(i/w)<b?s.full?'gold':'void':'sea'}"></span>`,'array'),'cloth','Toggle corner')+note(s.full?'Gold marks the missing piece.':'The corner has been removed.'),
 s=>{s.full=!s.full},['Start with the area of the complete rectangle.',`The missing piece covers ${a*b} squares.`],
 `The whole rectangle covers ${w*h} squares. Subtract the corner once to get ${w*h} − ${a*b} = ${w*h-a*b}.`);
};
activities.lines=(n,t,j)=>{
 const m=4+j+t,w=choose(m,2);
 return ask('String of lights',[`Join each pair of ${m} lights once. How many wires?`,`${m} lights are already wired in a ring. How many more wires join every pair?`,`Add 2 lights to a fully connected set of ${m-2}. How many new wires connect every pair?`][t],
 'Add connections one light at a time. Watch for repeated pairs.',{v:t===2?m-2:2},[w,w-m,w-choose(m-2,2)][t],
 s=>network(m,s.v),step(m,1),['Count pairs by thinking about the newer endpoint.',`A full set needs ${m} × ${m-1} ÷ 2 wires. Subtract any wires already there.`],
 `There are ${w} pairs.${t===1?' The ring already connects '+m+' of them, leaving '+(w-m)+'.':t===2?' We already have '+choose(m-2,2)+' wires. We need '+(w-choose(m-2,2))+' more.':' Multiply the number of lights by the partners per light, then halve to avoid double counting.'}`,{goal:m});
};
const neighbors=(i,w,h)=>[i-w,i+w,...(i%w?[i-1]:[]),...(i%w<w-1?[i+1]:[])].filter(k=>k>=0&&k<w*h);
activities.slide=(n,t,j)=>{
 const goal=[1,2,3,4,5,0];
 const edges=a=>neighbors(a.indexOf(0),3,2).map(k=>{const b=a.slice();swap(b,k,b.indexOf(0));return [k,b]});
 // Use breadth-first layers so each starting board has a known minimum move count.
 const queue=[goal],seen=new Set([goal.join()]),depth=[0];
 for(let i=0;i<queue.length;i++)for(const [,next] of edges(queue[i]))if(!seen.has(next.join())){
   seen.add(next.join());queue.push(next);depth.push(depth[i]+1);
 }
 const dist=4+t*4+(j>>2),a=queue.filter((_,i)=>depth[i]===dist)[j%4];
 const path=s=>shortest(s,b=>eq(b,goal),edges);
 const route=(a,moves)=>{const b=a.slice();return moves.map(k=>{const num=b[k];swap(b,k,b.indexOf(0));return num}).join(' → ')};
 return board('Mind the gap','Arrange 1 to 5 in reading order, with the gap at bottom right.','Slide a tile beside the gap. Only horizontal and vertical moves work.',
 {a},{a:goal},s=>grid(3,6,i=>cell(i,s.a[i]||'',s.a[i]===0?'gap':s.a[i]===i+1?'sea':'gold',3,!neighbors(s.a.indexOf(0),3,2).includes(i)),'big'),
 (s,k)=>swap(s.a,+k,s.a.indexOf(0)),['A tile that is home might have to move again.',s=>eq(s.a,goal)?'Every tile is home.':'Slide '+s.a[path(s.a)[0]]+' into the gap next.'],
 `Move these tiles in order from the start. ${route(a,path(a))}. Working around the gap places the last two tiles together.`,
 s=>eq(s.a,goal)?'':'Read across the top, then across the bottom. The gap goes last.');
};
activities.route=(n,t,j)=>{
 const w=3+t,h=3+t;
 let path,edges;
 for(let seed=n*100;;seed++){
   path=[seed%(w*h)]; edges=[];
   for(let i=0;i<6+t*4+j%4;i++){
     const u=path.at(-1),v=shuffle(neighbors(u,w,h),seed*137+i*19).find(v=>!edges.some(e=>e.includes(u)&&e.includes(v)));
     if(v===undefined)break;
     path.push(v);edges.push([u,v]);
   }
   if(edges.length>=6+t*4+j%4)break;
 }
 const used=a=>a.slice(1).map((v,i)=>edges.findIndex(e=>e.includes(v)&&e.includes(a[i])));
 const points=[...new Set(path)];
 return board('Parade route','Trace every road once. You may visit a junction more than once.',
 'Pick a letter to start, then tap connected letters. Gold roads are used.',
 {a:[]},{a:path},s=>{
  const taken=used(s.a);
  return `<div class="roads" style="--w:${w}">${svg(w*60,h*60,edges.map(([u,v],i)=>`<line x1="${u%w*60+30}" y1="${Math.floor(u/w)*60+30}" x2="${v%w*60+30}" y2="${Math.floor(v/w)*60+30}" stroke="${taken.includes(i)?'#f5a72e':'#5876a1'}" stroke-width="9"/>`).join(''),'Parade roads')}${points.map(i=>`<div style="left:${(i%w+.5)*100/w}%;top:${(Math.floor(i/w)+.5)*100/h}%">${action(i,letters[i],'token '+(s.a.at(-1)===i?'selected':''))}</div>`).join('')}</div>`+note(`${taken.length} of ${edges.length} roads`);
 },(s,k)=>{
   const a=s.a,u=a.at(-1),v=+k;
   if(u==null||u!==v&&edges.some((e,i)=>e.includes(u)&&e.includes(v)&&!used(a).includes(i)))a.push(v);
   else return 'Choose a blue road from your current junction, or undo a step.';
 },['An odd number of roads at a junction makes it a possible end.',`One route begins ${path.slice(0,3).map(i=>letters[i]).join(' → ')}. Save a way out of each loop.`],
 `One stroke works in this order. ${path.map(i=>letters[i]).join(' → ')}. Every road appears once.`,
 s=>s.a.length===path.length?'':'Some roads are still blue. If you’re stuck, undo to an earlier fork.');
};
activities.group=(n,t,j)=>{
 const m=6+t*2,k=2+t,nums=shuffle(seq(20,i=>i+1),n+131).slice(0,m);
 const idx=shuffle(seq(m),n+7).slice(0,k),target=sum(idx.map(i=>nums[i]));
 const picked=s=>nums.filter((_,i)=>s.a[i]);
 return board('Acrobat crew',`Choose ${k} weights that add up to ${target}.`,'Tap a weight to add it or remove it. Any team with the right total works.',
 {a:[]},{a:nums.map((_,i)=>idx.includes(i))},
 s=>grid(m/2,m,i=>cell(i,nums[i],s.a[i]?'sea':'',m/2))+math(`${picked(s).length} of ${k} · total ${sum(picked(s))}`),(s,k)=>pick(s.a,+k),
 ['Try pairing a large weight with a small one.',`A possible team includes ${nums[idx[0]]}. Find ${target-nums[idx[0]]} more.`],
 `One team weighs ${idx.map(i=>nums[i]).join(' + ')} = ${target}. Its size is exactly ${k}.`,
 s=>picked(s).length!==k?'Choose exactly '+k+' weights.':sum(picked(s))===target?'':'Your total is '+Math.abs(sum(picked(s))-target)+(sum(picked(s))>target?' too high.':' too low.'));
};
activities.queens=(n,t,j)=>{
 const w=4+t,example=[[1,3,0,2],[0,2,4,1,3],[1,3,5,0,2,4]][t];
 if(j%2)example.reverse();
 const a=seq(w*w,i=>example[Math.floor(i/w)]===i%w);
 const barred=shuffle(seq(w*w).filter(i=>!a[i]),n+100).slice(0,3+t);
 const attack=(s,i)=>s.a.some((x,k)=>x&&i!==k&&(k%w===i%w||Math.floor(k/w)===Math.floor(i/w)||Math.abs(k%w-i%w)===Math.abs(Math.floor(k/w)-Math.floor(i/w))));
 return board('Royal spotlights',`Place ${w} queens so no two share a row, column or diagonal.`,
 'Tap to place or lift a queen. Crosses block placement only. Red queens can see each other.',
 {a:a.map(()=>false)},{a},s=>grid(w,w*w,i=>cell(i,barred.includes(i)?'×':s.a[i]?'♛':'',s.a[i]?attack(s,i)?'conflict':'gold':barred.includes(i)?'locked':(i+Math.floor(i/w))%2?'tint':'',w,barred.includes(i)),'queen')+note(s.a.filter(Boolean).length+' of '+w+' queens'),
 (s,k)=>pick(s.a,+k),['Use one queen per row. Check both diagonals after each placement.',`Try column ${example[0]+1} in row 1 and column ${example[1]+1} in row 2.`],
 `One solution uses columns ${example.map(x=>x+1).join(', ')} in order from the top. No pair moves as far sideways as it moves down, so no diagonals clash.`,
 s=>s.a.some((x,i)=>x&&attack(s,i))?'Move a red queen out of the line of sight.':s.a.filter(Boolean).length===w?'':'Every row needs a queen.');
};
activities.jugs=(n,t,j)=>{
 const A=3+t*2,B=seq(20,i=>A+1+i).filter(x=>x%A!==0)[j],target=B-1===A?A-1:B-1;
 const labels=['Fill A','Fill B','Empty A','Empty B','A → B','B → A'];
 const options=([a,b])=>[[A,b],[a,B],[0,b],[a,0],[a-Math.min(a,B-b),Math.min(B,b+a)],[Math.min(A,a+b),b-Math.min(b,A-a)]];
 const edges=s=>options(s).map((a,i)=>[i,a]);
 const path=s=>shortest(s,a=>a.includes(target),edges);
 const moves=path([0,0]),move=(s,k)=>{s.a=options(s.a)[k]};
 return board('Two jugs',`Get exactly ${target} L in either jug.`,'Fill or empty a jug completely. A pour stops when the first jug empties or the second fills.',
 {a:[0,0]},solvedPath({a:[0,0]},moves,move),
 s=>row([A,B].map((m,i)=>`<div><div class="jug"><i style="height:${s.a[i]*100/m}%"></i><strong>${s.a[i]} L</strong></div>${letters[i]} · ${m} L</div>`).join(''),'jugs')+row(labels.map((x,i)=>action(i,x,'token',x,eq(s.a,options(s.a)[i]))).join('')),move,
 ['Pour a full jug into the other and look at the difference.',s=>path(s.a).length?'A useful next step is “'+labels[path(s.a)[0]]+'”.':'You have the target.'],
 `Start empty. ${moves.map(i=>labels[i]).join(' → ')}. The capacity of the receiving jug determines how much is left.`,s=>s.a.includes(target)?'':'Neither jug holds '+target+' L yet.',moves);
};

activities.river=(n,t,j)=>{
 const names=shuffle(['Ink','Silk','Ice','Salt','Fire','Milk','Clay','Tea'],j+2).slice(0,t===2?4:3);
 const pairs=t?[[0,1],[1,2]]:[[0,1]];
 const start={side:0,a:names.map(()=>0)};
 const next=(s,k)=>{
   const side=1-s.side,a=s.a.slice();
   if(k>=0)a[k]=side;
   if(pairs.some(([u,v])=>a[u]===a[v]&&a[u]!==side))return null;
   return {side,a};
 };
 const options=s=>seq(names.length+1,i=>i-1).filter(k=>k<0||s.a[k]===s.side).map(k=>[k,next(s,k)]).filter(([,a])=>a);
 const path=s=>shortest(s,b=>b.a.every(Boolean),options);
 const move=(s,k)=>{const p=next(s,+k);if(p)Object.assign(s,p);else return 'Two rival crates would be left alone. Try a different passenger.'};
 const moves=path(start);
 return board('Ferry crossing','Get every crate to the far bank. Never leave these pairs together without the driver. '+pairs.map(([a,b])=>names[a]+' and '+names[b]).join(' · ')+'.',
 'Tap a crate to carry it across, or sail alone. You can bring a crate back.',start,solvedPath(start,moves,move),
 s=>`<div class="banks">${[0,1].map(k=>`<div><b>${k?'Far bank':'Near bank'}${s.side===k?' ⚑':''}</b>${shuffle(seq(names.length),n).filter(i=>s.a[i]===k).map(i=>action(i,names[i],'token','Carry '+names[i],s.side!==k)).join('')}</div>`).join('')}</div>`+row(action(-1,'Sail alone '+(s.side?'←':'→'),'token')),move,
 ['The flag shows where the driver is. Watch the bank you leave behind.',s=>{const k=path(s)[0];return k==null?'All aboard!':k<0?'Sail back alone.':'Carry '+names[k]+' next.'}],
 `From the near bank, alternate directions. ${moves.map(k=>names[k]||'Alone').join(' → ')}. The driver always supervises any rival pair.`,s=>s.a.every(Boolean)?'':'Some crates still need to cross.',moves);
};
activities.take=(n,t,j)=>{
 const max=3+t,pile=(max+1)*(2+Math.floor(j/max))+1+j%max;
 return ask('Last ticket wins',`There are ${pile} tickets. Take 1 to ${max} per turn. The last ticket wins. How many should you take first to force a win?`,
 'Try a first move. Look at the size of the remaining pile.',{v:1},pile%(max+1),s=>grid(max+1,pile,i=>`<span class="block ${i>=pile-s.v?'void':'gold'}"></span>`,'array chips')+stepper(`Take ${s.v} · ${pile-s.v} left`,s.v===1,s.v===max),step(max,1),
 [`Leave a multiple of ${max+1} to your rival.`,`If your rival takes 1, take ${max}. Keep the two moves adding to ${max+1}.`],
 `Take ${pile%(max+1)} to leave ${pile-pile%(max+1)}. Then answer every move of k with ${max+1} − k. Each pair clears a full group, so the final move is yours.`,{goal:pile%(max+1)});
};
activities.switch=(n,t,j)=>{
 const w=3+t,a=seq(w*w,()=>false),buttons=shuffle(seq(w*w),n+10).slice(0,t+2+j%2);
 const move=(s,k)=>[+k,...neighbors(+k,w,w)].forEach(i=>pick(s.a,i));
 return board('Lights out','Turn off every gold light. A tap flips the light and its neighbours above, below, left and right.',
 'Tap a light to flip its group. Tapping the same one again reverses the move.',solvedPath({a},buttons,move),{a},
 s=>grid(w,w*w,i=>cell(i,s.a[i]?'✦':'·',s.a[i]?'gold':'dim',w,false,s.a[i]?'lit':'off')),move,
 ['Choose the first row carefully, then press below any lights left on above.',`One solution starts at row ${1+Math.floor(buttons[0]/w)}, column ${1+buttons[0]%w}.`],
 `Press these (row, column) positions once each. ${buttons.map(i=>'('+(1+Math.floor(i/w))+', '+(1+i%w)+')').join(', ')}. Two flips cancel, so their order doesn’t matter.`,
 s=>s.a.some(Boolean)?'There are '+s.a.filter(Boolean).length+' lights left.':'',buttons);
};
activities.magic=(n,t,j)=>{
 const base=j+1,mul=t+1,target=[8,1,6,3,5,7,4,9,2].map(x=>base+(x-1)*mul),total=sum(target)/3;
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 const start=target.slice(),idx=shuffle(seq(9),n);
 for(let i=0;i<2+t;i++)swap(start,idx[i*2],idx[i*2+1]);
 const vals=s=>lines.map(row=>sum(row.map(i=>s.a[i])));
 return board('Magic square',`Make every row, column and both diagonals add to ${total}.`,'Swap two tiles by tapping them. Watch the eight sums below.',
 {a:start},{a:target},s=>grid(3,9,i=>cell(i,s.a[i],s.sel===i?'selected':'sea',3),'big')+['Rows','Columns','Diagonals'].map((l,i)=>note(l+'　'+vals(s).slice(i*3,i*3+3).map(x=>x===total?'✓':x).join('　'))).join(''),
 (s,k)=>exchange(s,k),[`The centre must equal one third of ${total}.`,`Put ${target[4]} in the centre. Opposite pairs must add to ${total-target[4]}.`],
 `Place ${target[4]} in the centre. Opposites now need a sum of ${total-target[4]}. One top row is ${target.slice(0,3).join(', ')}. Check the diagonals as well as the sides.`,
 s=>vals(s).every(x=>x===total)?'':`${vals(s).filter(x=>x===total).length} of 8 lines match. Try a swap between two unmatched lines.`);
};
activities.maze=(n,t,j)=>{
 const w=5+t,N=w*w,graph=seq(N,()=>[]),seen=new Set();
 function grow(i){
   seen.add(i);
   for(const k of shuffle(neighbors(i,w,w),n*91+i+14))if(!seen.has(k)){
     graph[i].push(k);graph[k].push(i);grow(k);
   }
 }
 grow(0);
 const path=i=>shortest(i,x=>x===N-1,x=>graph[x].map(k=>[k,k]));
 const route=[0,...path(0)];
 const dirs=(a,b)=>({1:'→','-1':'←',[w]:'↓',[-w]:'↑'})[b-a];
 return board('Find the exit','Reach the star without crossing a dark wall.','Tap or drag to a neighbour through an open side. Tap a previous step to rewind.',
 {a:[0]},{a:route},s=>grid(w,N,i=>{
   const sides=['top','right','bottom','left'].map((d,k)=>!graph[i].includes(i+[-w,1,w,-1][k])?'border-'+d+':2px solid #183258':'').join(';');
   return action(i,i===s.a.at(-1)?'●':i===N-1?'★':s.a.includes(i)?'·':'','tile '+(s.a.includes(i)?'sea':i===N-1?'gold':''),'Row '+(1+Math.floor(i/w))+' column '+(i%w+1),!graph[s.a.at(-1)].includes(i)&&!s.a.includes(i),`style="${sides}"`);
 },'maze'),(s,k)=>{if(s.a.includes(+k))s.a=s.a.slice(0,s.a.indexOf(+k)+1);else s.a.push(+k)},
 ['A dark border is a wall. At a dead end, follow the coloured path back.',s=>s.a.at(-1)===N-1?'You are at the star.':'Next step '+dirs(s.a.at(-1),path(s.a.at(-1))[0])],
 'This is the direct path through the openings. '+route.slice(1).map((v,i)=>dirs(route[i],v)).join(' '),s=>s.a.at(-1)===N-1?'':'Stay on open passages until the dot reaches the star.');
};
activities.paradox=(n,t,j)=>{
 const a=3+j+t*9,b=a*(2+t),D=b*3;
 return ask('A speed trick',`Ride ${D} km at ${a} km/h, then return at ${b} km/h. What is the average speed for the whole trip in km/h?`,
 'Switch between distance and time. Compare the two legs.',{v:0},frac(2*D,D/a+D/b),
 s=>['Out','Back'].map((x,i)=>`<div class="strip"><b>${x}</b><i style="width:${s.v&&i?50*a/b:50}%"></i>${s.v?(i?D/b:D/a)+' h':D+' km'}</div>`).join('')+row(action(0,s.v?'Compare distance':'Compare time','token')),s=>{s.v=1-s.v},
 ['Average speed is total distance divided by total time.',`Out takes ${D/a} hours and back takes ${D/b} hours.`],
 `The slower leg takes longer. Use ${2*D} km ÷ ${D/a+D/b} hours = ${frac(2*D,D/a+D/b)} km/h. Averaging the two speeds would assume equal times.`,{moves:[0]});
};
activities.pattern=(n,t,j)=>{
 const a=2+j,b=t+2+j%3,c=t+1,vals=seq(6,i=>a+b*i+c*i*(i-1)/2);
 return ask('Flash pattern','The gaps grow by a fixed amount each time. What number flashes next?','Use + to reveal the gaps one at a time.',{v:0},vals[5],s=>row(times(5,i=>`<span class="block sea">${vals[i]}</span>`)+'<span class="block gold">?</span>')+stepper('Gaps shown · '+s.v,s.v===0,s.v===4)+math(seq(s.v,i=>'+'+(b+c*i)).join('　')||'…'),step(4),['Subtract neighbouring terms.',`The gaps start at ${b} and increase by ${c}.`],`The gaps are ${seq(5,i=>b+c*i).join(', ')}. Add ${b+4*c} to ${vals[4]} to get ${vals[5]}.`,{goal:4});
};
