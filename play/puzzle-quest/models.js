"use strict";
// All generators are deterministic. They share a serializable board state and a pure answer check.
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const times=(n,f)=>seq(n,f).join('');
const sum=a=>a.reduce((s,v)=>s+v,0);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const diff=(a,b)=>a.reduce((n,x,i)=>n+(x!==b[i]),0);
const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const choose=(n,k)=>k<0||k>n?0:k===0?1:Math.round(seq(k,i=>(n-i)/(k-i)).reduce((a,x)=>a*x,1));
const fac=n=>n<2?1:n*fac(n-1);
const gcd=(n,d)=>d?gcd(d,n%d):Math.abs(n);
const frac=(a,b)=>b===a?'1':a===0?'0':(a/gcd(a,b))+'/'+(b/gcd(a,b));
const pretty=x=>String(x).replaceAll('-','−');
function shuffle(array,seed) {
 const a=[...array];
 let t=(seed+1)*177;
 for(let i=a.length-1;i>0;i--){
   t=(t*48271)%2147483647;
   swap(a,i,t%(i+1));
 }
 return a;
}
const action=(k,label,cls='',aria='',disabled=false,extra='')=>
  `<button type="button" class="${cls}" data-move="${k}" ${aria?'aria-label="'+aria+'"':''} ${disabled?'disabled':''} ${extra}>${label}</button>`;
const cell=(i,label,cls,wide,disabled=false,desc='')=>action(i,label,'tile '+cls,
  `Row ${1+Math.floor(i/wide)}, column ${1+i%wide}, ${desc||label||'empty'}`,disabled);
const grid=(cols,count,render,cls='')=>`<div class="grid ${cls}" style="--cols:${cols}">${times(count,render)}</div>`;
const row=(html,cls='')=>`<div class="pieces ${cls}">${html}</div>`;
const note=text=>`<div class="caption">${text}</div>`;
const math=text=>`<div class="math">${text}</div>`;
const svg=(w,h,inner,label)=>`<svg class="diagram" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const stepper=(text,prev,next)=>row(action('prev','−','adjust','Decrease',prev)+`<b>${text}</b>`+action('next','+','adjust','Increase',next),'stepper');
const step=(max,min=0,key='v')=>(s,k)=>{s[key]=clamp(s[key]+(k==='next'?1:-1),min,max)};
const pick=(a,i)=>{a[i]=!a[i]};
function exchange(s,k,key='a'){
 const i=+k;
 if(s.sel==null){s.sel=i;return}
 swap(s[key],s.sel,i);
 s.sel=null;
}
function board(name,prompt,help,start,answer,draw,move,hints,why,check,moves){
 return {name,prompt,help,start,answer,draw,move,hints,why,moves,check:check||(s=>eq(s,answer)?'':'Look at the highlighted clues and try another move.')};
}
function ask(name,prompt,help,start,value,draw,move,hints,why,opts={}){
 const answer=String(value);
 const check=s=>{
   const raw=String(s.input??'').trim().replaceAll('−','-').replace(/\s*\/\s*/g,'/');
   if(!raw)return opts.choices?'Choose a prediction first.':'Enter your prediction first.';
   if(opts.choices)return raw===answer?'':opts.retry||hints[0];
   if(!/^[+-]?(?:\d{1,9}(?:\.\d{1,12})?|\.\d{1,12})(?:\/\d{1,9})?$/.test(raw))return 'Use a number or a fraction such as 3/4.';
   const [a,b=1]=raw.split('/').map(Number),[p,q=1]=answer.split('/').map(Number);
   if(!b)return 'The bottom number of a fraction must be above zero.';
   if(Math.abs(a/b-p/q)<1e-10)return '';
   if(opts.retry)return opts.retry;
   return (a/b<p/q?'That’s a little low. ':'That’s too high. ')+hints[0];
 };
 return {...board(name,prompt,help,{...start,input:''},{...start,input:answer},draw,move,hints,why,check),...opts,numeric:!opts.choices};
}
function exploreGrid(w,h,s,style=()=>'',label=()=>'',cls=''){
 return grid(w,w*h,i=>cell(i,label(i),style(i)+(s.mark[i]?' marked':''),w,false,
   (label(i)||'square')+(s.mark[i]?', marked':'')),cls);
}
const mark=(s,k)=>pick(s.mark,+k);
function splitArray(w,h,s){
 return grid(w,w*h,i=>`<span class="block ${i%w<s.v?'sea':'gold'}"></span>`,'array')+
   stepper(`${h} × ${s.v} &nbsp;+&nbsp; ${h} × ${w-s.v}`,s.v===0,s.v===w);
}
// A small breadth-first search gives a shortest legal demonstration from any reachable position.
function shortest(start,goal,edges){
 const queue=[[start,[]]],seen=new Set([JSON.stringify(start)]);
 for(let i=0;i<queue.length;i++){
   const [s,moves]=queue[i];
   if(goal(s))return moves;
   for(const [key,next] of edges(s)){
     const id=JSON.stringify(next);
     if(!seen.has(id)){seen.add(id);queue.push([next,[...moves,key]])}
   }
 }
 return null;
}
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function solvedPath(start,moves,move){
 const copy=structuredClone(start);
 for(const m of moves)move(copy,m);
 return copy;
}
function makePuzzle(book,c,n){
 const id=book.chapters[c][0];
 return {...activities[id](n,Math.floor(n/8),n%8),kind:id};
}
