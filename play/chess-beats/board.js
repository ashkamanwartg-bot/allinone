// Board projection and shared pointer, keyboard and touch controls
const pos=s=>[(x(s)+.5)*100,(8.5-y(s))*100]
function trail(a,b,kind='attack',bend=false){
 if(!a||!b||a===b)return ''
 const [ax,ay]=pos(a),[bx,by]=pos(b),corner=Math.abs(ax-bx)===200?[bx,ay]:[ax,by]
 const d='M'+ax+' '+ay+(bend?' L'+corner.join(' '):'')+' L'+bx+' '+by
 return `<path class="line ${kind}" d="${d}"/><path class="flow ${kind}" d="${d}"/>`
}
function boardModel(){
 const t=task(),{w,p,to,from}=q,k=at(p,'k'),other=at(p,w===0?'r':'n')
 let b={...p},piece=from,rings=t.rings||[],ghost='',guide='',lines='',show=false,highlights=[],exits=[],legalDots=[],danger=[]
 const watch=stage===3||stage===6, place=stage===8&&!state.testing
 if(done||t.after||t.reverse||watch&&state.frame>=1||stage===9){
  piece=to;b=moved(p,from,to);show=!t.reverse
  if(t.type==='take'){
   b=moved(b,k,q.reply)
   if(done){b=moved(b,to,other);piece=other}
   show=false
  }
 }else if(place){
  piece=state.created||'';delete b[from];if(piece)b[piece]=p[from]
  rings=[to];guide=to;if(piece)lines+=trail(piece,to,'guide',!w)
 }else if(t.type==='build'){delete b[from];ghost=from}
 else if(stage===1){
  b=state.free.p;piece=state.free.s;show=true
 }else if(state.preview||t.sample){
  piece=state.preview||t.sample;b=moved(p,from,piece);show=true;ghost=from
 }
 if(done){rings=[];ghost=''}
 if(!done&&t.type==='move'&&!watch&&!place&&!state.preview&&!t.after||!done&&t.type==='build'||stage===1){
  if(stage===1||stage===0||stage===4||hint>=1||state.selected)
   legalDots=stage===1?freeMoves():legal(p,from)
 }
 if(!done&&stage===0&&!state.preview&&!hint&&!state.selected){guide=to;lines+=trail(from,to,'guide',!w)}
 if(!done&&hint>=2&&!place&&!watch){
  guide=t.square; rings=[guide]
  if(['move','build','take'].includes(t.type))lines+=trail(t.type==='take'?to:from,guide,'guide',!w)
 }
 if(!done&&place&&hint>=2)rings=[to,from]
 if(!done&&state.bad)danger=[state.bad]
 if(show&&piece){
  if(w!==2){
   let hits=targets(b,w,piece)
   if(watch&&state.frame<3)hits=hits.slice(0,Math.max(0,state.frame-1))
   highlights=hits
   if(!w)hits.forEach(a=>lines+=trail(piece,a,'attack',true))
   else if(hits.length)lines+=trail(piece,hits.at(-1))
   if(watch&&state.frame===3&&w===1){ghost=other;delete b[other]}
  }else{
   const ch=new Chess(fen(b,'b'))
   if(ch.inCheck()&&(!watch||state.frame>=2)){highlights=[k];lines+=trail(piece,k)}
   if(!watch||state.frame>=3){
    exits=targets(b,2,piece)
    danger.push(...squares.filter(s=>dist(s,k)===1&&!exits.includes(s)))
   }
  }
 }
 if(watch&&state.frame===0){guide=to;lines+=trail(from,to,'guide',!w)}
 if(state.bad&&!state.preview&&state.bad!==piece&&t.type==='move'&&w>0){
  let block=between(from,state.bad).find(a=>p[a])
  if(block)danger.push(block)
 }
 return {b,piece,rings,ghost,guide,lines,highlights,exits,legalDots,danger,place,watch}
}
function renderBoard(){
 const node=document.getElementById('board')
 if(!node)return
 const {b,piece,rings,ghost,guide,lines,highlights,exits,legalDots,danger,place,watch}=boardModel(), t=task()
 const focus=node.contains(document.activeElement)
 const canMove=(!done&&!watch&&stage!==9&&t.type!=='choice'&&t.type!=='tap')
 const held=canMove&&t.type!=='build'&&!place
 let tab=cursor||piece||q.from
 const cells=squares.map((s,i)=>{
  let man=b[s],color=man===man?.toUpperCase()?'white':'black',point=rings.includes(s)||s===guide
  const dark=(x(s)+y(s))%2===1
  const title=s+(man?', '+color+' '+names[man.toLowerCase()]:'')+(point?', marked':'')+(legalDots.includes(s)?', reachable':'')+(highlights.includes(s)?', targeted':'')
  return `<div role="gridcell" data-square="${s}" tabindex="${s===tab?'0':'-1'}" aria-label="${title}" class="cell${dark?' dark':''}${held&&piece===s?' active':''}${danger.includes(s)?' wrong':''}${exits.includes(s)?' safe':''}${highlights.includes(s)?' hit':''}${s===piece&&done?' solved':''}">
  ${i%8===0?'<small class="rank">'+y(s)+'</small>':''}${y(s)===1?'<small class="file">'+s[0]+'</small>':''}
  ${point?'<i class="ring '+(s===guide?'gold':'')+'"></i>':legalDots.includes(s)?'<i class="dot"></i>':''}
  ${s===ghost?'<div class="ghost">'+chessman(s===at(q.p,'n')?'n':q.p[q.from])+'</div>':''}
  ${man?'<div class="man '+(s===piece?'hero':'')+' '+(ghost===s?'faded':'')+'">'+chessman(man)+'</div>':''}
  </div>`
 })
 node.innerHTML=Array.from({length:8},(_,j)=>'<div role="row">'+cells.slice(8*j,8*j+8).join('')+'</div>').join('')+`<svg class="trails" viewBox="0 0 800 800" aria-hidden="true">${lines}</svg>`
 if(focus)node.querySelector('[tabindex="0"]').focus({preventScroll:true})
}
let cursor='',drag=null,hovered=''
function overSquare(e){
 const b=document.getElementById('board').getBoundingClientRect()
 return sq(Math.floor((e.clientX-b.left)*8/b.width),8-Math.floor((e.clientY-b.top)*8/b.height))
}
function endDrag(){
 if(drag){drag.clone?.remove();drag.el?.classList.remove('lift');drag=null}
 document.querySelector('.hovered')?.classList.remove('hovered');hovered=''
}
function bindBoard(){
 const board=document.getElementById('board')
 if(!board)return
 board.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||done||[3,6,9].includes(stage)||task().type==='choice')return
  const s=overSquare(e);if(!s)return
  const el=board.querySelector('[data-square="'+s+'"] .man.hero')||(state.preview&&s===q.from?board.querySelector('.ghost'):null)
  drag={s,el:task().type==='tap'?null:el,x:e.clientX,y:e.clientY,id:e.pointerId}
  board.setPointerCapture(e.pointerId)
  if(el)audio.touch(y(s)-1)
 }
 board.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const {el,x:a,y:b}=drag
  if(!el||!drag.clone&&Math.hypot(e.clientX-a,e.clientY-b)<6)return
  if(!drag.clone){
   let c=drag.clone=el.cloneNode(true)
   c.className='dragging';c.style.width=el.getBoundingClientRect().width+'px';el.classList.add('lift');document.body.append(c)
  }
  drag.clone.style.left=e.clientX+'px';drag.clone.style.top=e.clientY+'px'
  const s=overSquare(e)
  if(s!==hovered){
   board.querySelector('.hovered')?.classList.remove('hovered');hovered=s
   if(s){board.querySelector('[data-square="'+s+'"]').classList.add('hovered');audio.touch(y(s)-1)}
  }
 }
 board.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const s=overSquare(e),was=drag.s,moving=drag.clone
  endDrag()
  if(s&&(moving||s===was)){cursor=s;pickSquare(s)}
 }
 board.onpointercancel=endDrag
 board.onkeydown=e=>{
  const s=e.target.dataset.square;if(!s)return
  if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)pickSquare(s);return}
  const d={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
  if(!d)return
  e.preventDefault()
  cursor=sq(x(s)+d[0],y(s)+d[1])||s
  e.target.tabIndex=-1;const c=board.querySelector('[data-square="'+cursor+'"]');c.tabIndex=0;c.focus()
 }
 board.onclick=e=>{if(e.detail===0&&e.target.closest('.cell'))pickSquare(e.target.closest('.cell').dataset.square)}
}
function fly(a,b,slow=false){
 if(!a||!b||a===b||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const el=document.querySelector('[data-square="'+b+'"] .hero')
 if(!el)return
 let dx=(x(a)-x(b))*100,dy=(y(b)-y(a))*100
 const jumpPath=q.w===0
 let frames=[{transform:'translate('+dx+'%,'+dy+'%)'}, {transform:'translate('+(jumpPath?(Math.abs(dx)===200?0:dx):dx/2)+'%,'+(jumpPath?(Math.abs(dx)===200?dy:0):dy/2)+'%) scale(1.12)'},{transform:'none'}]
 el.animate(frames,{duration:slow?1150:370,easing:'ease-in-out'})
}
