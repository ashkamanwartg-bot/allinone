// Positions are minutes in a manifest, indexed first by passenger, then by ticket design.
function perm(a){return a.length?a.flatMap((v,i)=>perm(a.filter(x=>x!==v)).map(p=>[v,...p])):[[]]}
const sets=new Map()
export function possible(n){
 if(!sets.has(n)){
 const rows=perm(Array.from({length:n},(_,i)=>i))
 sets.set(n,rows.flatMap(a=>rows.map(b=>[...a,...b])))
 }
 return sets.get(n)
}
export function rng(seed){let x=seed+912427;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
export function mix(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function fits(s,[type,i,j,k]){
 switch(type){
 case 'at':return s[i]===j
 case 'out':return s[i]!==j
 case 'early':return s[i]<s[j]
 case 'gap':return s[j]-s[i]===k
 case 'apart':return Math.abs(s[i]-s[j])===k
 case 'far':return Math.abs(s[i]-s[j])>1
 case 'same':return s[i]===s[j]
 case 'other':return s[i]!==s[j]
 }
}
export function board(seed,n){
 const all=possible(n),r=rng(seed*293+71),answer=all[Math.floor(r()*all.length)]
 const pool=[]
 answer.forEach((at,i)=>{
 for(let j=0;j<n;j++)pool.push([j===at?'at':'out',i,j])
 answer.forEach((at2,j)=>{
 const k=at2-at
 if(i<n&&j>=n)pool.push([k?'other':'same',i,j])
 if(k>0){
 pool.push(['early',i,j],['gap',i,j,k],['apart',i,j,k])
 if(k>1)pool.push(['far',i,j])
 }
 })
 })
 let valid=all,clues=[]
 const order=mix(pool,r).sort(([a],[b])=>Number(a==='at'&&n>=4)-Number(b==='at'&&n>=4))
 if(n===3)order.unshift(['at',0,answer[0]])
 for(const clue of order){
 const next=valid.filter(v=>fits(v,clue))
 if(next.length<valid.length){valid=next;clues.push(clue)}
 if(valid.length===1)break
 }
 for(let i=clues.length-1;i>=0;i--){
 let rest=clues.filter((c,j)=>j!==i)
 if(!all.some(p=>p!==answer&&rest.every(c=>fits(p,c))))clues=rest
 }
 return {answer,clues}
}
export function phrase([type,i,j,k],g){
 const a=g.labels[i],b=g.labels[j],t=j<g.n?g.times[j]:''
 return ({
 at:`${a} checked in at ${t}.`,out:`${a} did not check in at ${t}.`,
 early:`${a} arrived before ${b}.`,gap:`${a} arrived ${k===1?'one minute':k+' minutes'} before ${b}.`,
 apart:`${a} and ${b} were ${k===1?'one minute':k+' minutes'} apart.`,
 far:`More than a minute separated ${a} and ${b}.`,
 same:`${a} traveled on ${b}.`,other:`${a} did not use ${b}.`
 })[type].replace(/^the /,'The ')
}
export function compatible(g,picks){
 return possible(g.n).filter(v=>picks.every((t,i)=>t<0||v[i]===t))
}
export function advice(g,picks,reveal=false){
 let left=compatible(g,picks)
 for(let i=0;i<g.clues.length;i++){
 const next=left.filter(a=>fits(a,g.clues[i]))
 if(!next.length)return `Compare clue ${i+1} with the earlier clues. Together they rule out your current timeline. Move a ticket or traveler, then check again.`
 if(reveal){
 for(let j=0;j<picks.length;j++){
 let t=next[0][j]
 if(picks[j]<0&&next.every(a=>a[j]===t)&&left.some(a=>a[j]!==t))
 return `Using clues 1–${i+1}, ${g.labels[j]} can only go at ${g.times[t]}. Check what that leaves for the other slots.`
 }
 }
 left=next
 }
 return picks.includes(-1)?'Your placements fit the clues so far. Fill the remaining slots.':'The timeline fits every clue. Use the marked minute to identify the traveler.'
}
