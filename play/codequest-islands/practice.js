'use strict';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const between=(a,b)=>a+Math.floor(Math.random()*(b+1-a));
function practicePage(){
 return `<section class="collection"><div class="headline">${title('Practice')}<p>Try a fresh puzzle. Your stars stay the same.</p>
 <button class="primary surprise" data-practice="-1">${icon('dice')} Surprise me</button></div>
 ${regions.map((name,k)=>`<div class="practice-group"><h2>${name}</h2>
 <div class="practice-row">${worlds.slice(k*6,k*6+6).map((w,n)=>`<button data-practice="${k*6+n}">${islandPic(k*6+n)}<span>${w.title}</span></button>`).join('')}</div></div>`).join('')}</section>`;
}
function freshLevel(i,j){
 const l=worlds[i].levels[j];
 const randRow=n=>Array.from({length:n},()=>between(0,3));
 if([0,4,18,19,21].includes(i)){
   const n=between(3,5);
   const [h,v]=[pick(['L','R']),pick(['U','D'])];
   const moves=mix([...h.repeat(n-1),...v.repeat(n-1)]);
   const start=[v==='U'?n-1:0,h==='R'?0:n-1];
   let r=start[0],c=start[1];const points=[];
   for(const d of moves){r+=direction[d][0];c+=direction[d][1];points.push([r,c]);}
   let opts={},hint='First go '+direction[moves[0]][2]+'. Follow the bends in the path.';
   if(i===4){
     const bug=between(0,moves.length-1),wrong=[...moves];
     wrong[bug]=pick(Object.keys(direction).filter(d=>d!==moves[bug]));
     opts.start=wrong.join('');hint='Look at step '+(bug+1)+'. Which way should Byte go?';
   }
   if(i===18)opts.face=between(0,3);
   if(i===19){opts.gems=mix(points.slice(0,-1)).slice(0,2);opts.open=[[between(0,n-1),between(0,n-1)]];}
   return route('',n,...start,moves.join(''),hint,opts);
 }
 if(i===1){
   const group=mix([0,1,2]);if(Math.random()<.5)group.push(between(0,2));
   const size=group.length*3;
   return {group,size,holes:mix(Array.from({length:2*group.length},(_,k)=>k+group.length)).slice(0,3).sort((a,b)=>a-b),hint:'The first row is complete. Copy it for the next two rows.'};
 }
 if(i===2||i===11)return {...encodeWord(pick(clueWords),Math.random),hint:'Match each sign to its letter in the key. Repeated letters always use the same picture.'};
 if(i===3){
   const n=between(3,5),h=pick(['L','R']),v=pick(['U','D']),pair=pick([h+v,v+h]);
   return route('',n,v==='U'?n-1:0,h==='R'?0:n-1,pair.repeat(n-1),'Repeat the first two steps. Count the stairs.',{limit:2});
 }
 if(i===5)return {...l,rounds:mix(l.rounds)};
 if(i===6||i===7){
   const n=between(3,5);
   const rows=Array.from({length:n},()=>Array.from({length:n},()=>between(0,1)).join(''));
   if(!rows.join('').includes('1'))rows[0]='1'.repeat(n);
   return {...l,rows};
 }
 if(i===8){const n=between(3,5);return {...l,n,targets:mix(addresses(n)).slice(0,between(2,5))};}
 if(i===9)return {...l,seq:randRow(between(3,6))};
 if(i===10)return {...l,...spies(j,Math.random)};
 if(i===12||i===13)return {...l,line:randRow(between(4,7)),arrivals:between(0,2)};
 if(i===14||i===15){
   let nums=mix([1,2,3,4,5,6,7,8,9]).slice(0,between(3,6));
   if(nums.every((n,k)=>!k||n>nums[k-1]))nums.reverse();
   return {...l,nums};
 }
 if(i===16){
   let lights;do{lights=Array.from(l.lights,()=>between(0,1)).join('');}while(circuit(l,lights));
   return {...l,lights};
 }
 if(i===17){
   const begin=between(1,7),limit=between(2,4);
   let goal=begin;
   for(let k=0;k<limit;k++)goal=pick(goal>7?[goal+1,goal-1]:[goal+1,goal*2]);
   if(begin===goal)goal=begin+1;
   return {...l,begin,limit,goal};
 }
 if(i===20){const n=between(3,5);return {...l,n,path:mix([...'U'.repeat(n-1),...'R'.repeat(n-1)]).join('')};}
 if(i===22){
   const a=between(1,5),b=between(1,5),jar=pick(['A','B']);
   return {...l,a,b,jar,changes:mix(['A+'+between(1,3),'B+'+between(1,3),'A-1','B-1'])};
 }
 const h=pick(['L','R']),v=pick(['U','D']);
 const macros={A:pick([h+v,v+h]),B:pick([v,h])};
 const path=mix(['A','B','A','B']).map(k=>macros[k]).join('');
 return route('',5,v==='U'?4:0,h==='R'?0:4,path,'Trace both groups of arrows with your finger.',{macros});
}
function practice(i){
 if(i<0)i=between(0,worlds.length-1);
 const j=between(0,5);
 const level=freshLevel(i,j);
 play(i,j,{...level,name:'Practice · '+worlds[i].skill});
}
function practiceWin(g,reason){
 const results=()=>dialog('Practice complete!',`<div class="prize">${icon('check')}</div><p>${reason}</p>
 <button class="primary" data-practice="${g.i}" autofocus>${icon('again')}New puzzle</button>
 <button class="flat" data-page="practice">Choose an activity</button>`);
 $('#controls').innerHTML=action('results','See result','primary');
 $('#controls button').onclick=results;
 $('.assist').inert=true;tell(reason,'doing');results();
}

