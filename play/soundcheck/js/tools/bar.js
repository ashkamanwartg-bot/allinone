import {name,fmt,total,count,cmp,lcm} from '../engine/math.js'
import {icon} from './art.js'
export function tray(list,placed=[],free=false){
 return `<div class="tray">${list.map((f,i)=>`<button data-do="piece" data-i="${i}" class="piece c${free?placed.length%3:i%3} ${!free&&placed[i]?'used':''}" aria-pressed="${!free&&!!placed[i]}" aria-label="${!free&&placed[i]?'Remove':'Place'} ${name(f)}">${free?'':icon(i?'note':'drum')}${fmt(name(f))}</button>`).join('')}</div>`
}
export function bars(parts,d=0,opts={}){
 const z=total(parts),rows=opts.rows||Math.max(1,Math.ceil(z[0]/z[1])),num=Math.max(1,d)
 let out=''
 for(let r=0;r<rows;r++){
 let start=0
 const boxes=parts.map((f,i)=>{
 let from=start-r;start+=f[0]/f[1];let end=Math.min(1,start-r),x=Math.max(0,from),w=end-x
 if(w<1e-7)return ''
 const good=d&&Number.isInteger(count(total(parts.slice(0,i+1)),d))
 return `<div class="block c${opts.colors?.[i]??i%3} ${good?'hit':''} ${opts.lit===i?'lit':''}" style="left:${100*x}%;width:${w*100}%">${w>=.16&&!opts.hide&&from>=-1e-8&&start-r<=1.0000001?fmt(name(f)):''}${good?'<i class="diamond"></i>':''}</div>`
 }).join('')
 const ticks=d?Array.from({length:num-1},(_,j)=>`<path d="M${(j+1)*1000/num} 0v100" vector-effect="non-scaling-stroke" stroke="#161a3a" opacity="${(j+1)%5===0?.85:.48}" stroke-width="${(j+1)%5===0?2:1.3}"/>`).join(''):''
 out+=`<div class="measure"><div class="bar" data-drop>${boxes}<svg preserveAspectRatio="none" viewBox="0 0 1000 100" aria-hidden="true">${ticks}</svg>${opts.marker!=null&&opts.marker>=r&&opts.marker<=r+1?`<i class="marker" style="left:${(opts.marker-r)*100}%"></i>`:''}${opts.loop?'<i class="needle"></i>':''}${!parts.length&&!opts.line?'<strong>Drop here</strong>':''}</div><div class="ruler"><b>${r}</b><b>${r+1}${r===0?' bar':''}</b></div></div>`
 }
 return `<div class="measures ${rows>1?'double':''} ${num>16?'fine':''}" role="img" aria-label="${rows} bar display, ${d||'no'} subdivisions per bar. ${parts.map(name).join(' plus ')}">${out}</div>`
}
export function slider(k,v,min,max,label,value,step=1){
 return `<div class="slide"><button class="square" aria-label="Decrease ${label}" data-do="adjust" data-k="${k}" data-i="-1">−</button><label>${label} <output>${fmt(value)}</output><input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" data-range="${k}" value="${v}"></label><button class="square" aria-label="Increase ${label}" data-k="${k}" data-do="adjust" data-i="1">+</button></div>`
}
export function alignment(parts,d){
 if(!parts.length)return ''
 const labels=parts.map((f,i)=>{
 const n=count(f,d),end=count(total(parts.slice(0,i+1)),d)
 return `<span class="tag c${i}">${Number.isInteger(end)?'◆':'◇'} ${Number.isInteger(n)?n+' parts':'Between ticks'}</span>`
 })
 return `<div class="aligned">${labels.join('')}</div>`
}
export function drag(app,move){
 let held
 app.addEventListener('pointerdown',e=>{
 const b=e.target.closest('.piece');if(!b||e.button!==0)return
 held={b,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)
 })
 app.addEventListener('pointermove',e=>{
 if(!held)return
 const {b,x,y}=held
 if(Math.hypot(e.clientX-x,e.clientY-y)<7&&!held.ghost)return
 if(!held.ghost){held.ghost=b.cloneNode(true);held.ghost.classList.add('ghost');document.body.append(held.ghost)}
 held.ghost.style.left=e.clientX+'px';held.ghost.style.top=e.clientY+'px'
 })
 function end(e){
 if(held?.ghost){
 held.ghost.remove()
 if(e.type==='pointerup'&&document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]'))move(+held.b.dataset.i)
 else{const el=held.b,suppress=e=>e.stopPropagation();el.addEventListener('click',suppress,{once:true});setTimeout(()=>el.removeEventListener('click',suppress),150)}
 }
 held=null
 }
 app.addEventListener('pointerup',end);app.addEventListener('pointercancel',end)
}
