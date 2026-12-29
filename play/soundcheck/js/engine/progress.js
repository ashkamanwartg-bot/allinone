const key='learnfun.soundcheck.65.v1'
let temp={}
export let offline=false
export function read(k,valid){
 if(temp[k])return structuredClone(temp[k])
 try{let v=JSON.parse(localStorage.getItem(key+k));if(v&&!/[<>]/.test(JSON.stringify(v))&&valid(v))return v}
 catch(e){offline=true}
 return temp[k]||null
}
export function save(k,v){
 temp[k]=structuredClone(v)
 try{localStorage.setItem(key+k,JSON.stringify(v))}catch{offline=true}
}
export function addMiss(list,q){
 if(!list.some(r=>r.q.key===q.key&&r.q.kind===q.kind))list.push({q,day:Date.now(),stage:0})
}
export function due(list){return list.find(r=>r.stage<3&&Date.now()-r.day>=[0,3,7][r.stage]*86400000)}
export function valid(s){
 const frac=f=>Array.isArray(f)&&f.length===2&&f.every(n=>Number.isInteger(n)&&n>=0&&n<=999)&&f[1]>0
 const question=q=>q&&typeof q.prompt==='string'&&[q.a,q.b,q.answer].every(frac)&&q.d>0&&q.d<=120
 return Array.isArray(s.dates)&&s.pad&&Number.isInteger(s.pad.phase)&&s.pad.phase>=0&&s.pad.phase<=3&&s.pad.ticks>=2&&s.pad.ticks<=56&&(s.step!==11||s.creation?.length===3)&&(!s.replacement||question(s.replacement))&&s.version===1&&Number.isInteger(s.step)&&s.step>=0&&s.step<=11&&Array.isArray(s.qs)&&s.qs.length===20&&s.qs.every(question)&&s.index>=0&&s.index<20&&s.pad&&Array.isArray(s.pad.parts)&&s.pad.parts.every(frac)&&Array.isArray(s.records)&&Array.isArray(s.misses)&&s.misses.every(r=>question(r.q))&&((s.step!==10&&!s.review)||question(s.review))&&(!s.creation||s.creation.every(frac))&&Array.isArray(s.pad.nums)&&Array.isArray(s.pad.digits)&&typeof s.pad.value==='string'&&Object.values(s.pad).flat().every(v=>!/[<>"]/.test(String(v)))
}
