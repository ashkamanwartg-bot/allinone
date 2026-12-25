"use strict";
const trails=[], lessons={};
function trail(id,title,summary,subject="math"){
  trails.push({id,title,summary,subject,units:[],pos:trails.length%8});
}
function lesson(title,code,tip,example,...qs){
  const t=trails[trails.length-1], idx=t.units.length, id=t.id+"-"+(idx+1);
  const unit={id,idx,title,code,tip,example,qs,trail:t};
  lessons[id]=unit;
  t.units.push(unit);
}
const choose=(prompt,items,why,art="")=>{
  const options=items.split("|");
  return {prompt,answer:options[0],options,why,art,type:"choice"};
};
const num=(prompt,answer,why,art="")=>({prompt,answer:String(answer),why,art,type:"number"});
const task=(type,prompt,answer,why,data,art="")=>({prompt,answer,why,data,art,type});
const order=(prompt,items,why,art="")=>task("order",prompt,items.join("|"),why,items,art);
const draft=(prompt,checks,sample,art="")=>task("draft",prompt,null,sample,checks,art);
const txt=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const many=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join("");
const demo=(a,b="")=>`<div class="demo"><strong>${a}</strong>${b?`<span>${b}</span>`:""}</div>`;
const passage=(title,body)=>`<div class="passage"><h3>${title}</h3>${body.split("\n").map(s=>`<p>${s}</p>`).join("")}</div>`;
function parts(total,fill,color="mint"){
  return `<div class="strips ${color}" role="img" aria-label="${fill} of ${total} equal parts shaded">${many(total,i=>`<span class="${i<fill?"lit":""}"></span>`)}</div>`;
}
function fraction(a,b,c,d){
  return `<div class="bars">${parts(b,a)}<b>${a}/${b}</b>${d?parts(d,c,"gold")+`<b>${c}/${d}</b>`:""}</div>`;
}
function tiles(x,y,a,b){
  return `<div class="tiles" role="img" aria-label="${x} columns and ${y} rows. ${a} columns and ${b} rows shaded." style="grid-template-columns:repeat(${x},1fr)">${many(x*y,i=>`<i class="${i%x<a?"col":""} ${i< x*b?"row":""}"></i>`)}</div>`;
}
function chart(value,focus=-1){
  const digits=String(value),pos=digits.includes(".")?digits.indexOf("."):digits.length;
  const names=["1000","100","10","1","","1/10","1/100","1/1000"];
  return `<div class="places">${many(digits.length,i=>`<div class="${digits[i]==="."?"tiny":i===focus?"mark":""}"><span>${names[i-pos+4]}</span><b>${digits[i]}</b></div>`)}</div>`;
}
function cubes(w,d,h){
  const p=(x,y,z)=>[(x-y)*25,(x+y)*12-z*26].join(",");
  const side=(points,fill)=>`<polygon points="${points.map(a=>p(...a)).join(" ")}" fill="${fill}" stroke="#1b5461" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `<svg class="blocks" role="img" aria-label="${w} cubes across by ${d} deep by ${h} high" viewBox="${-25*d-3} ${-h*26-3} ${(w+d)*25+6} ${(w+d)*12+h*26+6}">${many(w,x=>many(d,y=>side([[x,y,h],[x+1,y,h],[x+1,y+1,h],[x,y+1,h]],"#bff8db")))+many(w,x=>many(h,z=>side([[x,d,z],[x+1,d,z],[x+1,d,z+1],[x,d,z+1]],"#46c3a6")))+many(d,y=>many(h,z=>side([[w,y,z],[w,y+1,z],[w,y+1,z+1],[w,y,z+1]],"#3099a1")))}</svg>`;
}
function paired(names,a,b,labels="Red tent|Blue tent"){
  const scale=88/Math.max(...a,...b);
  return `<div class="key">${labels.split("|").map(s=>`<b>${s}</b>`).join("")}</div><div class="paired">${many(a.length,i=>`<div><span style="height:${a[i]*scale}px">${a[i]}</span><span style="height:${b[i]*scale}px">${b[i]}</span><b>${names[i]}</b></div>`)}</div>`;
}
function plot(labels,counts){
  return `<div class="plot">${labels.map((x,i)=>`<div><span>${"×<br>".repeat(counts[i])}</span><b>${x}</b></div>`).join("")}</div>`;
}
function table(rows){
  return `<table>${rows.map((row,i)=>`<tr>${row.split("|").map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join("")}</tr>`).join("")}</table>`;
}
function plane(x,y,live=false){
  return `<div class="plane" ${live?'role="group" aria-label="Choose a point"':`role="img" aria-label="Point at ${x}, ${y}"`}>${many(36,i=>{
    const a=i%6,b=5-Math.floor(i/6),on=a===x&&b===y;
    const grid=`${a===0?`<b class="y">${b}</b>`:""}${b===0?`<b class="x">${a}</b>`:""}`;
    return `<div>${grid}${live?`<button data-point="${a},${b}" aria-label="x ${a}, y ${b}" aria-pressed="${on}"></button>`:`<i class="${on?"here":""}"></i>`}</div>`;
  })}<strong>x</strong><em>y</em></div>`;
}
function shapes(){
  return `<svg class="shapes" viewBox="0 0 340 100" role="img" aria-label="Square A, oblong rectangle B, slanted rhombus C, triangle D">
    <g stroke="#16465b" stroke-width="3" stroke-linejoin="round"><path fill="#73dfc1" d="M5 10h57v57H5z"/><path fill="#ffd26c" d="M78 23h84v44H78z"/><path fill="#ffa181" d="M214 14l38 28-38 28-38-28z"/><path fill="#c2afff" d="M300 8l35 59h-70z"/></g>
    <g fill="currentColor" text-anchor="middle" font-weight="900"><text x="34" y="95">A</text><text x="120" y="95">B</text><text x="214" y="95">C</text><text x="300" y="95">D</text></g></svg>`;
}
