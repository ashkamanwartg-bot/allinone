import {gcd,lcm,name,combine,count,cmp,working} from '../engine/math.js'
export const lesson={id:'6.5',title:'Add fractions with different denominators',aim:'I can count equal parts to add fractions.',standard:'5.NF.A.1–2',rounds:['Sound test','In the groove','Around the venue','Headliner']}
const stories=[
'The bass plays A of a bar, then a bell plays B. How much plays in all?',
'Two strips of stage tape measure A yard and B yard. Find the total length in yards.',
'A spotlight stays on for A minute, then B minute more. How long is it on?',
'Pour A cup of mango juice and B cup of water. How many cups are in the mix?',
'We spent A hour on vocals and B hour on drums. How many hours did we rehearse?',
'The crew unrolls A meter of red cord and B meter of blue. How many meters in all?',
'One speaker uses A of a battery charge. The next uses B. What fraction is used?',
'A show runs for T hours. The first set takes A hour. How long is the second set?',
'The poster uses A sheet of foil and then B sheet more. How many sheets does it use?',
'The crew walks A mile to the hall and B mile back to the van. Find the distance in miles.'
]
const plan=[['build','match','type0','step','dot'],['type1','step','line','type2','build'],['type3','type4','type5','type8','type9'],['missing7','dot','missing','digit','dot']]
const pick=a=>a[Math.floor(Math.random()*a.length)]
const choices=[[2,4],[2,6],[3,6],[2,3],[2,8],[4,8],[3,9],[2,10],[5,10],[3,4],[4,6],[2,5],[3,5],[4,5],[3,8],[6,8],[5,6],[7,8]]
export function make(i,avoid=''){
 let raw=plan[Math.floor(i/5)][i%5],kind=raw.replace(/\d/g,''),story=raw.match(/\d/)?.[0]
 for(let t=0;t<500;t++){
 let [p,q]=pick(choices.slice(i<5?0:i<10?2:5,i<5?9:i<10?14:i<15?16:18))
 if(Math.random()<.5)[p,q]=[q,p]
 const piece=d=>[pick(Array.from({length:d-1},(_,j)=>j+1).filter(n=>gcd(n,d)===1)),d]
 let a=piece(p),b=piece(q)
 if(kind==='digit'){let nums=pick([[1,2,3,4],[1,2,4,5],[1,2,3,5],[1,3,4,5]]);let best
 for(let x of nums)for(let y of nums)for(let h of nums)for(let k of nums){
 if(new Set([x,y,h,k]).size!==4)continue
 const z=combine([x,y],[h,k]);if(!best||cmp(z,best)<0){best=z;a=[x,y];b=[h,k]}
 }}
 let key=[name(a),name(b)].join('+'),z=combine(a,b),d=lcm(a[1],b[1])
 if(key===avoid||i<5&&cmp(z,[1,1])>0||i===15&&cmp(z,[1,1])<=0||i===19&&cmp(z,[1,1])<=0||kind==='line'&&d>20)continue
 let answer=kind==='missing'?b:kind==='step'?[count(a,d),1]:z
 let fake=[a[0]+b[0],a[1]+b[1]]
 let prompt=story!==undefined?stories[story].replace(/\b[ABT]\b/g,k=>name({A:a,B:b,T:z}[k])):({
 build:'Build both parts. Enter the total.',type:'Find the total.',match:'Read the two strips. Enter their sum.',
 step:`Rename ${name(a)} in parts of size 1/${d}. How many parts?`,
 line:'Mark the sum on the number line.',
 dot:`Dot got ${name(fake)}. Fix the total and choose why.`,
 missing:'Find the missing part.',digit:'Use each digit once. Build the smallest sum.'
 })[kind]
 return {a,b,d,kind,answer,prompt,key,story,why:kind==='step'?`${name(a)} is ${count(a,d)} of the ${d} equal parts.`:kind==='missing'?`Adding ${name(b)} fills the gap to ${name(z)}.`:`${count(a,d)} + ${count(b,d)} gives ${count(z,d)} equal parts of size 1/${d}.`,mistakes:['Adds denominators','Changes the size of a piece when renaming','Counts only the part past one whole']}
 }
 throw Error('No fresh question')
}
export const deck=()=>{let seen=new Set;return plan.flat().map((_,i)=>{let q=make(i);for(let j=0;j<35&&seen.has(q.key);j++)q=make(i,q.key);seen.add(q.key);return q})}
export function solution(q){
 let steps=working(q)
 if(q.kind==='equivalent')return [name(q.a)+' = '+count(q.a,q.d)+'/'+q.d]
 if(q.kind==='digit')steps.unshift('Put the two smallest digits on top. Pair the larger top with the larger bottom to make its share smaller. Swapping the two whole fractions works too.')
 if(q.kind==='dot')steps.unshift('Adding the bottoms changes the piece size. Cut both parts into matching pieces first.')
 if(q.kind==='step')return [steps[0],steps[1],q.why]
 return steps
}
