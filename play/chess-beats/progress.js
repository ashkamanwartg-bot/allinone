const DB='learnfun.chessbeats.1'
const blank=name=>({name,history:[],rounds:[0,0,0,0],completed:{},made:[],resume:null,seconds:{},wins:0})
let saved,storageOK=true
try{saved=JSON.parse(localStorage.getItem(DB))}catch{storageOK=false}
let library=saved||{active:0,people:[blank('Player 1')]}
let student=library.people[library.active]
function persist(){try{localStorage.setItem(DB,JSON.stringify(library))}catch{storageOK=false}}
let stamp=Date.now(),currentKey=''
function clockIn(key){tick();currentKey=key;stamp=Date.now()}
function tick(){
 let now=Date.now()
 if(currentKey){
  let s=student.seconds
  s[currentKey]=(s[currentKey]||0)+Math.min(60,(now-stamp)/1000)
 }
 stamp=now
}
setInterval(()=>{if(!document.hidden&&currentKey){tick();persist()}},15000)
document.addEventListener('visibilitychange',()=>{if(document.hidden){tick();persist()}else stamp=Date.now()})
window.addEventListener('pagehide',()=>{tick();persist()})
function record(answer,status,detail=''){
 tick()
 student.history.push({key:keyOf(),w:q.w,id:qIndex,version,answer,status,detail,task:task().prompt,when:Date.now(),elapsed:Math.round(student.seconds[keyOf()]||0)})
 persist()
}
function stars(person=student,w=null){return Object.keys(person.completed).filter(k=>k.startsWith('p')&&(w===null||k.startsWith('p'+w+'-'))).length}
function revise(w){
 const latest=new Map()
 student.history.filter(r=>r.w===w&&r.key.startsWith('p')).forEach(r=>{
  let last=latest.get(r.id)
  if(!last||last.version!==r.version)last={version:r.version,hard:false}
  if(['hint','retry'].includes(r.status))last.hard=true
  latest.set(r.id,last)
 })
 return [...latest].filter(([,r])=>r.hard).map(([i])=>i)
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function duration(s){s=Math.round(s);return Math.floor(s/60)+'m '+(s%60)+'s'}
