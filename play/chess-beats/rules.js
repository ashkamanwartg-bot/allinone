const files='abcdefgh', squares=Array.from({length:64},(_,i)=>files[i%8]+(8-Math.floor(i/8)))
const x=s=>files.indexOf(s[0]), y=s=>+s[1], sq=(a,b)=>a>=0&&a<8&&b>=1&&b<=8?files[a]+b:null
const dist=(a,b)=>Math.max(Math.abs(x(a)-x(b)),Math.abs(y(a)-y(b)))
const jump=(a,b)=>Math.abs((x(a)-x(b))*(y(a)-y(b)))===2
const straight=(a,b)=>a!==b&&(x(a)===x(b)||y(a)===y(b))
const between=(a,b)=>squares.filter(s=>straight(a,b)&&dist(a,s)+dist(s,b)===dist(a,b)&&straight(a,s)&&straight(s,b)).sort((c,d)=>dist(c,a)-dist(d,a))
const at=(p,piece)=>Object.keys(p).find(s=>p[s]===piece)
function fen(p,turn='w'){
 let t=''
 for(let j=8;j>=1;j--)t+=files.split('').map(a=>p[a+j]||'1').join('').replace(/1+/g,v=>v.length)+(j>1?'/':'')
 return t+' '+turn+' - - 0 1'
}
function moved(p,from,to){
 const b={...p};delete b[from];b[to]=p[from];return b
}
function legal(p,from){
 return new Chess(fen(p)).moves({square:from,verbose:true}).filter(m=>!m.captured).map(m=>m.to)
}
function targets(p,w,s){
 const king=at(p,'k'),other=at(p,w===0?'r':'n')
 if(!w)return [king,other].filter(a=>jump(s,a))
 if(w===1){
  if(!straight(s,other)||between(s,other).some(a=>p[a]))return []
  return between(s,king).filter(a=>p[a]).join('')===other?[other,king]:[other]
 }
 const c=new Chess(fen(p,'b'))
 return c.moves({square:king,verbose:true}).map(a=>a.to)
}
function success(p,w,s){
 if(w===2)return new Chess(fen(p,'b')).isCheckmate()
 return targets(p,w,s).length===2
}
function validStart(p,w){
 const a=new Chess(fen(p)), b=new Chess(fen(p,'b'))
 if(a.inCheck()||b.inCheck())return false
 if(w===1&&success(p,w,at(p,'R')))return false
 return true
}
function starts(q){
 let p=moved(q.p,q.from,q.to)
 return squares.filter(s=>!p[s]&&(q.w===0?jump(s,q.to):straight(s,q.to)&&between(s,q.to).every(a=>!p[a]))&&validStart(moved(p,q.to,s),q.w))
}
const names={k:'king',r:'rook',p:'pawn',n:'knight',b:'bishop',q:'queen'}
