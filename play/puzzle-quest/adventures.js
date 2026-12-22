"use strict";
activities.mirror=(n,t,j)=>{
 const w=[6,6,8][t],h=[4,6,6][t], horizontal=t===1;
 const fold=i=>horizontal?(h-1-Math.floor(i/w))*w+i%w:i+w-1-2*(i%w);
 const fixed=i=>i<fold(i);
 const left=shuffle(seq(w*h).filter(fixed),n+7).slice(0,4+2*t+j%3);
 const target=seq(w*h,i=>left.includes(i)||left.includes(fold(i)));
 const start=target.map((v,i)=>fixed(i)?v:t===2&&(v!==((i+n)%3===0)));
 const draw=s=>grid(w,w*h,i=>cell(i,s.a[i]?'<i></i>':'',fixed(i)?(target[i]?'sea':'locked'):s.a[i]?'gold':'',w,fixed(i),s.a[i]?'filled':'blank'),'reflection '+(horizontal?'across':'vertical'));
 return board('Mirror mosaic',`Complete the reflection ${horizontal?'below':'to the right of'} the dotted line. ${t===2?'Some tiles need erasing.':''}`,
 'Tap or drag on the blank side to paint. Start on gold to erase.',{a:start},{a:target},draw,(s,k)=>pick(s.a,+k),
 ['Start with the squares touching the dotted line.',s=>{
   const i=target.findIndex((v,i)=>s.a[i]!==v);
   return i<0?'Both halves match. Check your work.':`${target[i]?'Fill':'Clear'} row ${1+Math.floor(i/w)}, column ${i%w+1}. Its partner is the same distance from the line.`;
 }],`A reflection keeps the distance to the mirror. Each of the ${left.length} teal tiles has exactly one gold partner directly ${horizontal?'below':'across from'} it.`,
 s=>{const d=diff(s.a,target);return d?`${d} ${d===1?'pair still needs':'pairs still need'} a change. Look for extras as well as gaps.`:''});
};
activities.array=(n,t,j)=>{
 const w=5+j%4+t*2,h=3+Math.floor(j/4)+t*2,cut=2+j%3;
 const name=['Jewel wall','Missing rows','The extra strip'][t];
 return ask(name,[`How many jewels fill ${h} rows of ${w}?`,`There are ${h*w} jewels, ${w} per row. How many rows?`,`How many jewels remain when you remove ${cut} columns from a ${h} × ${w} wall?`][t],
 'Use − and + to slide the colour split. Both colours count toward the whole wall.',{v:Math.floor(w/2)},[h*w,h,h*(w-cut)][t],
 s=>splitArray(w,h,s),step(w),[t===2?'Match the teal strip to the removed columns.':'Each row has the same number of jewels.',`Try a split after column ${cut}. The teal side holds ${h} × ${cut}.`],
 [`Each row has ${cut} + ${w-cut} jewels. The two parts total ${h*cut} + ${h*(w-cut)} = ${w*h}.`,`One complete row uses ${w} jewels. ${h*w} ÷ ${w} = ${h} rows. Check by multiplying back.`,`Remove ${h*cut} jewels. That leaves ${w*h} − ${h*cut} = ${h*(w-cut)}, the same as ${h} × ${w-cut}.`][t],{goal:cut});
};
activities.powers=(n,t,j)=>{
 const a=2+j%4,b=2+Math.floor(j/4)+t,p=a**b;
 return ask('Vine power',[`Each tip grows ${a} new tips per round. Starting at one, how many after ${b} rounds?`,`One tip becomes ${p} by multiplying by ${a} each round. How many rounds?`,`After ${b} rounds one tip has grown into ${p}. What whole number is the multiplier?`][t],
 'Use + to grow a round. Watch how many times the factor appears.',{v:1},[p,b,a][t],s=>
 math(t===2?`? <sup>${b}</sup> = ${p}`:`${a}<sup>${t===1?'?':b}</sup> = ${t?p:'?'}`)+
 row(times(s.v,i=>`${i?'×':''}<span class="block sea pop">${t===2?'?':a}</span>`))+
 stepper(`Round ${s.v}`,s.v===0,s.v===b)+note(s.v===0?'Start with 1':s.v===b||t===2?'Predict this product':`${a**s.v} tips so far`),
 step(b),[t===2?'Try a small whole number as every factor.':'The exponent tells you how many factors to multiply.',t===2?`Compare ${p} with 3 raised to power ${b}, which is ${3**b}.`:`After two rounds you have ${a} × ${a} tips.`],
 `The exponent ${b} means ${b} copies of the base ${a} multiplied together. ${seq(b,()=>a).join(' × ')} = ${p}.`,{goal:b});
};
function network(m,v){
 const pt=i=>[175+110*Math.sin(i*2*Math.PI/m),135-110*Math.cos(i*2*Math.PI/m)];
 return svg(350,270,times(v,i=>times(i,k=>`<line x1="${pt(i)[0]}" y1="${pt(i)[1]}" x2="${pt(k)[0]}" y2="${pt(k)[1]}" stroke="#486bc4" stroke-width="3"/>`))+
 times(m,i=>`<circle cx="${pt(i)[0]}" cy="${pt(i)[1]}" r="14" fill="${i<v?'#ffcf40':'white'}" stroke="currentColor" stroke-width="3"/>`),'Connections between '+v+' of '+m+' points')+
 stepper(`${v} of ${m} connected`,v<=1,v>=m);
}
activities.count=(n,t,j)=>{
 const w=2+j%4,h=3+Math.floor(j/4),m=4+j;
 if(t===2)return ask('Secret handshakes',`Each of ${m} detectives greets every other detective once. How many handshakes?`,'Connect one detective at a time. Count the new lines.',{v:2},choose(m,2),s=>network(m,s.v),step(m,1),
 ['A greeting between A and B also counts for B and A.',`Each detective meets ${m-1} others. Divide the total by two.`],`${m} × ${m-1} counts each handshake twice. ${m*(m-1)} ÷ 2 = ${choose(m,2)}.`,{goal:m});
 return ask('Undercover',`Choose one of ${h} hats and one of ${w} coats${t?' with one of 3 badges':''}. How many different disguises?`,
 'Mark each hat and coat pairing you have counted.',{mark:[]},h*w*(t?3:1),
 s=>note('Hat rows × coat columns')+exploreGrid(w,h,s,()=>'',i=>letters[Math.floor(i/w)]+(i%w+1))+note(t?'Repeat the grid for each of 3 badges.':'Each square is one disguise.'),mark,
 ['Hold the hat fixed. How many coats go with it?',`There are ${h} rows of ${w}${t?' for each badge':''}.`],`${h} hats × ${w} coats${t?' × 3 badges':''} = ${h*w*(t?3:1)} different looks.`);
};
activities.divide=(n,t,j)=>{
 const d=3+j%4,q=3+Math.floor(j/4)+t*2,r=t?1+j%(d-1):0,N=q*d+r;
 return ask('Case files',`Pack ${N} tags into files of ${d}. ${['How many full files?','How many tags are left over?','How many more tags would fill the last file?'][t]}`,
 'Use + to pack one full file, or − to unpack it.',{v:0},[q,r,d-r][t],s=>
 grid(d,N,i=>`<i class="block ${i<s.v*d?'sea':'gold'}"></i>`,'array chips')+stepper(`${s.v} files packed`,s.v===0,s.v===q),step(q),
 ['Pack as many full files as possible.',`The largest multiple of ${d} no bigger than ${N} is ${q*d}.`],
 `${N} = ${q} × ${d}${r?' + '+r:''}. ${q} files are full${r?' and '+r+' tags remain':''}. ${t===2?'The gap is '+d+' − '+r+' = '+(d-r)+'.':''}`,{goal:q});
};
activities.order=(n,t,j)=>{
 if(t===2)return witness(j);
 const m=4+t, names=shuffle(['Bo','Ivy','Max','Zee','Leo','Uma','Dot','Rio'],n+5).slice(0,m);
 const clues=seq(m-1,i=>i%2?`${names[i+1]} stands immediately right of ${names[i]}.`:`${names[i]} stands ${t?'somewhere ':''}left of ${names[i+1]}.`);
 return board('The line-up','Arrange the detectives from left to right so every clue is true.','Tap two names to swap their places.',
 {a:shuffle(names.slice(1),n+41).concat(names[0])}, {a:names},s=>row(s.a.map((x,i)=>action(i,x,'token '+(i===s.sel?'selected':''))).join(''))+
 `<ol class="clues">${shuffle(clues,n).map(c=>`<li>${c}</li>`).join('')}</ol>`,(s,k)=>exchange(s,k),
 ['Find the name that never appears to the right of another.',`The chain begins with ${names[0]}, then ${names[1]}.`],
 `Reading the clues as a chain gives ${names.join(' → ')}. Every link points to the right.`,
 s=>{const i=clues.findIndex((_,i)=>s.a.indexOf(names[i])>=s.a.indexOf(names[i+1])||(i%2&&s.a.indexOf(names[i+1])-s.a.indexOf(names[i])!==1));return i<0?'':'Check this clue again. '+clues[i]});
};
function solid(w,d,h,v,missing){
 let blocks='';
 for(let z=0;z<v;z++)for(let i=0;i<w;i++)for(let j=0;j<d;j++){
   if(z===h-1&&i+j>=w+d-1-missing)continue;
   const x=(i-j)*24,y=(i+j)*12-28*z;
   blocks+=`<g class="cube" transform="translate(${x} ${y})" stroke="#153058" stroke-width="1.8" stroke-linejoin="round">
    <path fill="#${z%2?'5ab6ff':'35cebe'}" d="M-24 0L0 12V40L-24 28Z"/>
    <path fill="#${z%2?'4072ca':'0d8d93'}" d="M24 0L0 12V40L24 28Z"/>
    <path fill="#${z%2?'b6e5ff':'97f4d7'}" d="M0 -12L24 0L0 12L-24 0Z"/></g>`;
 }
 return svg(48*(w+d)+60,2*((w+d)*12+28*h+22),`<g transform="translate(${48*d+30} ${56*h-22}) scale(2)">${blocks}</g>`,'Block tower showing '+v+' layers')+
 stepper(`${v} of ${h} layers`,v===1,v===h);
}
activities.cubes=(n,t,j)=>{
 const w=2+j%4,d=2+Math.floor(j/4),h=2+t,N=w*d*h,area=2*(w*d+w*h+d*h);
 return ask('Sky builders',[`A ${w} × ${d} tower is ${h} cubes high. How many cubes in all?`,`Find the outside surface area of a ${w} × ${d} × ${h} block, including its base. Each face is a unit square.`,`One top corner is missing from a ${w} × ${d} × ${h} block. How many unit cubes remain?`][t],
 'Peel off layers with − and put them back with +.',{v:h},[N,area,N-1][t],s=>solid(w,d,h,s.v,t===2?1:0),step(h,1),
 [t===1?'Opposite faces come in matching pairs.':'Work out the number in a complete floor.',t===1?`Add ${w*d}, ${w*h} and ${d*h}, then double.`:`A complete floor holds ${w*d} cubes.`],
 t===1?`Top, front and side have areas ${w*d}, ${w*h} and ${d*h}. Their opposites match, so 2 × (${w*d} + ${w*h} + ${d*h}) = ${area}.`:`Each complete layer holds ${w*d}. ${h} layers give ${N}${t===2?', minus the missing cube, leaving '+(N-1):''}.`);
};
activities.jump=(n,t,j)=>{
 const a=j-5,b=2+j%4,delta=t===0?b:t===1?-b:b*3,final=a+delta;
 return ask('Cloud lift',`Start on floor ${pretty(a)}. ${['Go up '+b+' floors.','Go down '+b+' floors.','Subtract −'+b+' three times.'][t]} Where do you land?`,
 'Move the lift one floor at a time. Teal marks the starting floor once you move.',{v:a},final,s=>
 grid(7,28,i=>cell(i,pretty(i-10),i-10===s.v?'gold':i-10===a?'sea':'',7), 'floors')+
 stepper(`Floor ${pretty(s.v)} · start ${pretty(a)}`,s.v===-10,s.v===17),
 (s,k)=>{s.v=k==='prev'?s.v-1:k==='next'?s.v+1:+k-10},
 ['Crossing zero counts just like any other step.',`Move ${Math.abs(delta)} floors ${delta<0?'down':'up'}.`],
 `${t===2?'Subtracting a negative is adding its opposite. ':''}${pretty(a)} ${delta<0?'−':'+'} ${Math.abs(delta)} = ${pretty(final)}.`,{goal:final});
};
activities.balance=(n,t,j)=>{
 const x=2+j,a=2+j%3+t,b=1+(j*3)%7,c=t===2?a-1-j%2:0,d=(a-c)*x+b;
 const expr=`${a}x + ${b} = ${c?c+'x + ':''}${d}`;
 return ask('Cargo balance',`What value of x balances ${expr}?`,'Test a weight for each x. The heavier side sinks.',{v:0},x,s=>{
  const l=a*s.v+b,r=c*s.v+d;
  return math(expr)+svg(420,160,`<path d="M210 60L170 145H250Z" fill="#ffb04a" stroke="currentColor" stroke-width="4"/>
  <g style="transform-origin:210px 60px;transition:transform .28s;transform:rotate(${clamp(r-l,-10,10)}deg)">
  <rect x="28" y="51" width="364" height="20" rx="9" stroke="currentColor" stroke-width="4" fill="#669bf6"/>
  ${[l,r].map((m,i)=>`<rect x="${40+i*260}" y="8" width="80" height="42" rx="12" fill="#60dfc0" stroke="currentColor" stroke-width="3"/><text x="${80+i*260}" y="38" text-anchor="middle" font-size="27" font-weight="900">${m}</text>`).join('')}</g>`,'Left weighs '+l+' and right weighs '+r)+stepper(`x = ${s.v}`,s.v===0,s.v===14);
 },step(14),[c?'Take the same number of x boxes off both sides.':`Subtract ${b} from both sides first.`,`After removing matching weights, ${a-c} boxes weigh ${d-b}.`],
 `Removing ${c?c+'x and ':''}${b} from both sides leaves ${a-c} × x = ${d-b}. Divide by ${a-c} to get x = ${x}.`,{goal:x});
};

const traits=[['gold','round','shiny'],['blue','tiny','striped'],['red','soft','warm'],['green','bright','smooth'],['tall','quiet','kind'],['silver','flat','heavy'],['pink','fuzzy','small'],['black','square','thin']];
for(const [mode,id] of ['lamps','cross','crooked'].entries()){
 activities[id]=(n,t,j)=>{
   const [x,y]=traits[(j+mode*2)%8],rows=[x,'non-'+x],cols=[y,'non-'+y];
   const name=i=>rows[i>>1]+' and '+cols[i%2];
   const cells=shuffle([0,1,2,3],n+mode*30),target=[0,0,0,0];
   const clues=[],explain=[];
   if(mode===0&&t===2){
     const a=cells[0];
     target[a]=1;target[a^1]=2;
     clues.push(`There are ${rows[a>>1]} tokens. All are ${cols[a%2]}.`);
     explain.push(`Mark ${name(a)} full. The other half of that row must be empty.`);
   }else{
     cells.slice(0,mode===0?1:2+t).forEach((i,k)=>{
       target[i]=1+((k+t+j+(mode===0?t:0))%2);
       if(mode===0)target[i]=1+t;
       clues.push(`${target[i]===1?'Some':'No'} tokens are both ${name(i)}.`);
       explain.push(`${name(i)} is ${target[i]===1?'occupied':'empty'}.`);
     });
   }
   const initial=mode===2?[...target]:[0,0,0,0];
   if(mode===2)initial[cells[1]]=(initial[cells[1]]+1)%3;
   const draw=s=>`<div class="counterboard"><b></b>${cols.map(c=>`<b>${c}</b>`).join('')}${rows.map((r,k)=>`<b>${r}</b>`+times(2,u=>{
     const i=2*k+u;
     return action(i,['?','●','×'][s.a[i]],'counter state'+s.a[i],name(i)+' '+['unknown','some','none'][s.a[i]]);
   })).join('')}</div>`+note(' ? Unknown　 ● Some　 × None');
   return board(['The token vault','Cross the clues','Repair the register'][mode],clues.join(' '),
     (mode===2?'Correct one mistaken cell. ':'')+'Tap to cycle through some, none and unknown. Mark only what the clues prove.',
     {a:initial},{a:target},draw,(s,k)=>{s.a[k]=(s.a[k]+1)%3},
     ['Match the first property with a row and the second with a column.',s=>{const i=s.a.findIndex((v,i)=>v!==target[i]);return i<0?'Your evidence is consistent.':`Look at ${name(i)}. Do the clues force something there?`}],
     explain.join(' ')+(target.includes(0)?' Leave all other cells unknown.':''),
     s=>{const d=diff(s.a,target);return !d?'':`Check ${d} more ${d===1?'cell':'cells'}. A blank claim and a claim of emptiness are different.`});
 };
}
activities.hit=(n,t,j)=>{
 const [a,b,c]=traits[j],valid=[0,3,4,6].includes((j+t*3)%8);
 const p=[
  [`Every ${a} token is ${b}.`,`Every ${b} token is ${c}.`,valid?`Every ${a} token is ${c}.`:`Every ${c} token is ${a}.`],
  [`Some ${a} tokens are ${b}.`,`No ${b} tokens are ${c}.`,valid?`Some ${a} tokens are not ${c}.`:`No ${a} tokens are ${c}.`],
  [`All ${a} tokens are ${b}.`,valid?`Some ${a} tokens are ${c}.`:`Some ${b} tokens are ${c}.`,valid?`Some ${b} tokens are ${c}.`:`Some ${a} tokens are ${c}.`]
 ][t];
 const why=valid?[`Follow both arrows. A ${a} token must be ${b}, and therefore ${c}.`,`Take the ${a}, ${b} witness. It cannot be ${c}, so at least one ${a} token is not ${c}.`,`That ${a}, ${c} token must also be ${b}. It proves the claim.`][t]:
 [`One token can have all three traits and another can be only ${c}. Both clues hold but the second token breaks the claim.`,`One token could be ${a} and ${b}, while another is ${a} and ${c} but not ${b}. The claim wrongly says “no”.`,`A token could be ${a} and ${b} only. Another could be ${b} and ${c} only. No token needs all three traits.`][t];
 return ask('Hit or miss?',`Must this follow? “${p[2]}”`,'Use the trait switches to imagine a token. Can you make a counterexample?',{mark:[]},valid?'Must follow':'Could fail',
 s=>`<ol class="clues"><li>${p[0]}</li><li>${p[1]}</li></ol>`+row([a,b,c].map((x,i)=>action(i,x,'token '+(s.mark[i]?'selected':''))).join(''))+note('Test token · '+([a,b,c].filter((_,i)=>s.mark[i]).join(' + ')||'no traits')),mark,
 ['A single exception can disprove a universal claim.',t===1?'One witness proves “some”. It says nothing about the others.':'All A are B does not imply all B are A.'],why,{choices:['Must follow','Could fail']});
};

function witness(j){
 // Each witness names two possible lockers. Generate testimony with one provable outcome.
 const lockers=['A','B','C','D'];
 const pairings=['AB','AC','AD','BC','BD','CD'];
 const truthful=1+j%2;
 const examples=[];
 for(const a of pairings)for(const b of pairings)for(const c of lockers){
   if(a===b)continue;
   const reports=[a,b,c];
   const score=lockers.map(x=>reports.filter(r=>r.includes(x)).length);
   if(score.filter(v=>v===truthful).length===1)examples.push({reports,score});
 }
 const {reports,score}=shuffle(examples,27)[j];
 const x=lockers[score.indexOf(truthful)];
 const statements=reports.map((r,i)=>`${['Bo','Ivy','Max'][i]} says “It’s in ${[...r].join(' or ')}.”`);
 return ask('The missing medal',`One locker holds the medal. Exactly ${truthful===1?'one witness tells':'two witnesses tell'} the truth. Which locker is it?`,
 'Test a locker to see which statements fit. Then choose your answer below.',{test:null},x,
 s=>`<ol class="clues">${statements.map((r,i)=>`<li>${r} ${s.test===null?'':reports[i].includes(s.test)?'✓':'×'}</li>`).join('')}</ol>`+
 row(lockers.map(l=>action(l,l,'token '+(s.test===l?'selected':''),'Test locker '+l)).join(''))+
 note(s.test===null?'Choose a locker to test':'If '+s.test+' holds the medal, '+score[lockers.indexOf(s.test)]+' of 3 reports fit.'),
 (s,k)=>{s.test=k},
 ['Suppose locker A holds the medal. Count the statements that would be true.','Repeat the test for all four lockers. Only one total matches the clue.'],
 `Testing A, B, C and D gives ${score.join(', ')} true reports in that order. Only locker ${x} fits the clue.`,
 {choices:lockers,moves:lockers,comic:['My witnesses disagree about the stolen medal!','Treat each locker as a possibility. If it holds the medal, who would be telling the truth?']});
}
