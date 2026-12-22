"use strict";
activities.list=(n,t,j)=>{
 const a=11+n*2,d=t+2,m=6+j+t*3,b=a+(m-1)*d;
 return ask('Landing pads',`How many numbers from ${a} through ${b} are on a list that starts at ${a} and increases by ${d}?`,
 'Add one landing pad at a time. Both end pads count.',{v:2},m,
 s=>row(times(s.v,i=>`<span class="block sea">${a+i*d}</span>`))+stepper('Last pad · '+(a+(s.v-1)*d),s.v===1,s.v===m),step(m,1),
 ['Calculate the number of jumps first.',`Divide ${b-a} by ${d}. Include the start.`],
 `${b} − ${a} = ${b-a}. That makes ${m-1} jumps, but ${m} pads including the first one.`,{goal:m});
};
activities.restrict=(n,t,j)=>{
 const w=4+t+j%3,h=3+Math.floor(j/3)+t,f=j%w;
 const excluded=i=>i%w===f||t>0&&Math.floor(i/w)===1||t===2&&i%w===Math.floor(i/w);
 const bad=seq(w*h).filter(excluded).length;
 return ask('Restricted zone',`A grid has ${h} rows and ${w} columns. Remove column ${f+1}${t?', row 2':''}${t===2?' and all cells with matching row and column numbers':''}. How many cells survive?`,
 'Tap to cross out forbidden cells. Number from 1 at the top left.',{mark:[]},w*h-bad,s=>exploreGrid(w,h,s,()=>'',()=>'', 'crossout')+note(s.mark.filter(Boolean).length+' crossed out'),mark,
 ['Count everything before removing cells.',`Remove each forbidden cell just once, even at an overlap. The union covers ${bad} cells.`],
 `Start with ${w*h} cells. Column ${f+1} removes ${h}${t?', then row 2 removes '+(w-1)+' more':''}${t===2?', then the diagonal removes '+(bad-h-w+1)+' more':''}. That leaves ${w*h-bad}.`,{moves:seq(w*h).filter(excluded)});
};
activities.repeat=(n,t,j)=>{
 const r=2+t,b=1+j%2,u=1+Math.floor(j/2),str='A'.repeat(r)+'B'.repeat(b)+letters.slice(2,2+u),m=str.length;
 const value=fac(m)/(fac(r)*fac(b));
 return ask('Signal flags',`How many distinct strings can you make using every flag in ${str} exactly once?`,'Swap two flags. Does swapping identical letters change the message?',
 {a:[...str]},value,s=>row(s.a.map((x,i)=>action(i,x,'token '+(s.sel===i?'selected':''))).join(''))+note(s.a.join('')),(s,k)=>exchange(s,k),
 ['Imagine labelling every flag first. Multiply the choices at each position.',`There are ${m}! labelled orders. Divide by ${r}! for the A flags${b>1?' and '+b+'! for the B flags':''}.`],
 `There are ${fac(m)} labelled orders. Each visible message occurs ${fac(r)*fac(b)} times from swaps of matching letters. The result is ${value}. Here n! multiplies 1 through n.`);
};
for(const id of ['team','final'])activities[id]=(n,t,j)=>{
 const m=6+j+t,k=2+t,r=id==='final'?2+t:0;
 const value=choose(m,k)-choose(m-r,k)*(r?1:0);
 return ask(r?'Rescue team':'Crew selection',`Choose ${k} of ${m} astronauts. ${r?'At least one of the '+r+' specialists must join. ':''}How many different teams are possible if order doesn’t matter?`,
 'Try building a team. Tap a letter to add or remove a member.'+(r?' Stars are specialists.':''),{mark:[]},value,
 s=>row(times(m,i=>action(i,(i<r?'★ ':'')+letters[i],'token '+(s.mark[i]?'selected':''))))+
 note(s.mark.filter(Boolean).length+' selected'+(r?' · '+s.mark.slice(0,r).filter(Boolean).length+' specialists':'')),mark,
 [r?'Subtract teams with no specialist.':'Count ordered crews, then remove the repeats.',`Choosing ${k} from ${m} gives ${seq(k,i=>m-i).join(' × ')} divided by ${fac(k)}.`],
 `Count ${k} slots in order and divide by ${k}! = ${fac(k)} orders per team. This gives ${choose(m,k)} teams.${r?' The '+(m-r)+' non-specialists can form '+choose(m-r,k)+' teams alone, so '+value+' teams qualify.':''}`);
};
for(const id of ['paths','detour'])activities[id]=(n,t,j)=>{
 const w=3+j%4,h=2+Math.floor(j/4)+t*2,x=1+j%(w-1),y=1+j%(h-1);
 const pass=id==='detour',avoid=pass&&t!==0,via=choose(x+y,x)*choose(w+h-x-y,w-x),all=choose(w+h,w);
 const ways=seq((w+1)*(h+1),()=>0);
 ways.forEach((_,i)=>{ways[i]=i===0?1:(i%(w+1)?ways[i-1]:0)+(ways[i-w-1]||0)});
 return ask(pass?'Relay station':'Star paths',`Travel ${w} steps right and ${h} down. How many routes ${pass?(avoid?'avoid':'pass through')+' the gold relay at ('+x+' right, '+y+' down)':'reach the star'}?`,
 'Tap a cell for its number of routes from S without restrictions. Add the counts above and to the left.',{mark:[]},pass?avoid?all-via:via:all,
 s=>grid(w+1,ways.length,i=>cell(i,i===0?'S':i===ways.length-1?'★':s.mark[i]?ways[i]:'·',i===0?'sea':pass&&i===y*(w+1)+x?'gold':s.mark[i]?'tint':'',w+1)),mark,
 ['Choose positions for right steps among all steps.',pass?`There are ${choose(x+y,x)} routes to the relay. Multiply by the routes from it to the star.`:`Choose ${w} positions out of ${w+h}. Divide (${w+h})! by ${w}! and ${h}!.`],
 `Choosing ${w} of ${w+h} move positions gives ${all} unrestricted paths.${pass?' Paths through the relay number '+choose(x+y,x)+' × '+choose(w+h-x-y,w-x)+' = '+via+'.'+(avoid?' Subtract these to get '+(all-via)+'.':''):''}`);
};
for(const id of ['chance','double'])activities[id]=(n,t,j)=>{
 const a=2+j%4+t,b=3+Math.floor(j/4)+t,m=a+b,two=id==='double';
 const aim=two?['gold then teal, replacing the first','two golds without replacement','gold then teal without replacement'][t]:['gold','teal','anything except teal'][t];
 const p=two?a*(t===1?a-1:b):t===1?b:a,q=two?m*(t===0?m:m-1):m;
 const success=(i,k)=>two?i<a&&(t===1?k<a:k>=a):t===1?i>=a:i<a;
 return ask('Capsule lab',`Draw at random from ${a} gold and ${b} teal capsules. What is the probability of ${aim}? Give a fraction.`,
 'Run experiments, then work out the exact chance. Samples can vary.',{runs:0,hits:0},frac(p,q),
 s=>row(times(m,i=>`<i class="orb ${i<a?'gold':'sea'}">${i<a?'G':'T'}</i>`))+row(action(1,'Draw','token')+action(50,'Run 50','token'))+
 note(`${s.hits} hits in ${s.runs} trials`)+(s.runs?note('Last draw · '+s.last):''),(s,k)=>{
   for(let v=0;v<+k;v++){
    const i=Math.floor(Math.random()*m);
    let u=Math.floor(Math.random()*(two&&t>0?m-1:m));
    if(two&&t>0&&u>=i)u++;
    s.runs++;s.hits+=Number(success(i,u));s.last=(i<a?'gold':'teal')+(two?' → '+(u<a?'gold':'teal'):'');
   }
 },[two?'Multiply the two chances in order.':'Divide the number that qualify by the total.',two?`There are ${t?m-1:m} capsules to choose from on draw two.`:`There are ${m} equally likely capsules.`],
 `${two?a+'/'+m+' × '+(t===1?a-1:b)+'/'+(t===0?m:m-1)+' = ':''}${p}/${q}${frac(p,q)!==p+'/'+q?' = '+frac(p,q):''}. ${two&&t?'The first capsule stayed out.':'Count only the outcomes matching the event.'}`);
};
activities.dice=(n,t,j)=>{
 const m=4+j%4,threshold=m+(j<4?0:2);
 const eligible=(a,b)=>!t||t===1&&a%2===0||t===2&&a!==b;
 const pairs=seq(m*m,i=>[1+Math.floor(i/m),1+i%m]).filter(x=>eligible(...x)),p=pairs.filter(([a,b])=>a+b>=threshold).length,q=pairs.length;
 return ask('Dice radar',`Roll two fair ${m}-sided dice numbered 1 to ${m}. ${['','The first is even. ','The dice differ. '][t]}What is the chance the sum is at least ${threshold} under these conditions?`,
 'Rows give the first die, columns the second. Tap possible pairs to mark their sums.',{mark:[]},frac(p,q),
 s=>grid(m,m*m,i=>{const a=Math.floor(i/m)+1,b=i%m+1,ok=eligible(a,b);return cell(i,ok?a+b:'×',!ok?'locked':s.mark[i]?'gold':'',m,!ok)})+note(s.mark.filter(Boolean).length+' selected'),mark,
 ['Crosses are impossible given the condition. Skip them completely.',`There are ${q} possible ordered pairs left. Count the sums of ${threshold} or more.`],
 `Of ${q} possible pairs, ${p} reach the target. All surviving pairs are equally likely, so the probability is ${frac(p,q)}.`,{moves:pairs.filter(([a,b])=>a+b>=threshold).map(([a,b])=>(a-1)*m+b-1)});
};
activities.area=(n,t,j)=>{
 const w=5+j%4+t,h=4+Math.floor(j/4)+t,a=2+t,b=1+j%3;
 const gold=i=>t===0?i%w<a:t===1?i%w<a&&i<w*b:i%w<a||i<w*b;
 const p=seq(w*h).filter(gold).length;
 return ask('Touchdown',`A probe lands uniformly on this ${w} by ${h} rectangle. What fraction of landings should hit gold?`,'Tap squares to keep track of the area you have counted.',{mark:[]},frac(p,w*h),
 s=>exploreGrid(w,h,s,i=>gold(i)?'gold':'tint',()=>'', 'map')+note(s.mark.filter(Boolean).length+' marked'),mark,
 ['Compare the gold area with the entire rectangle.',[`Count ${a} full columns.`,`The gold rectangle is ${a} by ${b}.`,`Count ${a} columns and ${b} rows, then subtract the overlap.`][t]],
 `Gold covers ${[a+' × '+h,a+' × '+b,a+' × '+h+' + '+b+' × '+w+' − '+a+' × '+b][t]} = ${p} squares. Divide by ${w*h} to get ${frac(p,w*h)}.`);
};
activities.value=(n,t,j)=>{
 const cash=[0,2+j,4+t,6+j+t,...(t?[0,3]:[]),...(t===2?[-3,7]:[])],fee=t+1,m=cash.length;
 return ask('Prize wheel',`A spin costs ${fee}. Each equal sector pays the amount shown. What is the expected net gain per spin?`,
 'Spin for a sample. For the true mean, weigh all sectors equally.',{v:0,runs:0,sum:0},frac(sum(cash)-fee*m,m),
 s=>`<div class="wheel" style="background:repeating-conic-gradient(from -${180/m}deg,#8eebda 0deg ${360/m}deg,#ffdc55 ${360/m}deg ${720/m}deg)">${cash.map((v,i)=>`<b style="transform:rotate(${360*i/m}deg) translateY(-74px) rotate(${-360*i/m}deg)">${v}</b>`).join('')}<i style="transform:rotate(${s.v}deg)"></i></div>`+
 row(action(0,'Spin','token'))+note(`${s.runs} spins · net ${s.sum}`),(s,k)=>{const i=Math.floor(Math.random()*m);s.v=720+360*i/m;s.runs++;s.sum+=cash[i]-fee},
 ['Find the mean payout, then subtract the fee.',`The sector values add to ${sum(cash)} over ${m} sectors.`],
 `Gross mean = ${sum(cash)}/${m}. Subtract ${fee} per spin, leaving ${frac(sum(cash)-fee*m,m)} on average.`);
};

for(const id of ['pascal','hockey','binomial'])activities[id]=(n,t,j)=>{
 const N=5+t*2+Math.floor(j/4),k=1+j%4+(t===2?1:0),a=2+t,stick=id==='hockey',bin=id==='binomial';
 const target=choose(N,k),value=bin?target*a**(N-k):target;
 const chain=seq(N-k+1,i=>choose(k-1+i,k-1));
 const prompt=stick?'Sum the gold diagonal. What number belongs at the bend?':bin?`What is the coefficient of x^${k} in (x + ${a})^${N}?`:`Fill the missing entry in row ${N}, position ${k}. Start both counts at zero.`;
 return ask(stick?'Hockey stick':bin?'Bracket signals':'Pascal’s triangle',prompt,
 'Tap any visible number to highlight its two parents. Each edge is 1.',{p:[N,k]},value,s=>
 (bin?math(`(x + ${a})<sup>${N}</sup>`):'')+
 `<div class="triangle" style="--width:${N+1}">${times(N+1,r=>row(times(r+1,c=>{
   const missing=r===N&&c===k;
   const parent=r===s.p[0]-1&&(c===s.p[1]||c===s.p[1]-1);
   return action(r+'-'+c,missing?'?':choose(r,c),missing?'missing':stick&&c===k-1&&r<N?'gold':parent?'sea':eq(s.p,[r,c])?'selected':'','Row '+r+', position '+c+', '+(missing?'unknown':choose(r,c)));
 })))}</div>`,
 (s,key)=>{s.p=key.split('-').map(Number)},
 [stick?'Trace the gold cells down and to the right.':bin?'Choose which brackets contribute x. Each remaining bracket contributes the constant.':'Add the two cells immediately above the gap.',
 stick?chain.join(' + '):bin?`Multiply the missing entry by ${a} raised to power ${N-k}.`:`Add ${choose(N-1,k-1)} and ${choose(N-1,k)}.`],
 stick?`${chain.join(' + ')} = ${target}. Pascal’s rule adds one more diagonal cell at each step, so the sum appears just below and right of the last cell.`:bin?
 `Choose ${k} of ${N} factors for x in ${target} ways. The other ${N-k} factors give ${a}^${N-k}. Multiply to get ${value}.`:
 `Add the parent entries. ${choose(N-1,k-1)} + ${choose(N-1,k)} = ${target}. This also counts ways to choose ${k} objects from ${N}.`);
};
