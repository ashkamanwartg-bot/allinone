"use strict";
// Each set keeps the worked lesson and produces five distinct practice questions.
function extraSet(id){
  const pick=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const fractionText=(n,d)=>{
    const g=gcd(n,d);
    return d===g?String(n/g):`${n/g}/${d/g}`;
  };
  const dollars=n=>(n/100).toFixed(2);
  const make=()=>{
    const a=pick(2,9),b=pick(2,9),c=pick(11,45),d=pick(12,28),x=pick(125,924),y=pick(15,97);
    const p=pick(2,8),q=pick(2,9),m=pick(1,p-1),n=pick(1,q-1);
    const whole=pick(1,5),common=p*q/gcd(p,q);
    const pair=`${m}/${p}`,other=`${n}/${q}`;
    const N=num,F=fractionText;
    switch(id){
      case "place-3":return N(`${x/100} × 10² = ?`,x,`Multiplying by 100 moves each digit two places to the left. The result is ${x}.`);
      case "place-5":return N(`Round ${x/100} to the nearest tenth.`,Math.round(x/10)/10,`The hundredths digit is ${x%10}. ${x%10>=5?"Round up":"Keep the tenths digit"} to get ${Math.round(x/10)/10}.`);
      case "whole-1":case "whole-2":{
        const val=id==="whole-1"?c:x;
        return N(`${val} × ${d} = ?`,val*d,`Split ${d} into ${d-d%10} and ${d%10}. Add ${val*(d-d%10)} + ${val*(d%10)} = ${val*d}.`);
      }
      case "whole-3":return N(`${c*d} ÷ ${d} = ?`,c,`${d} × ${c-c%10} = ${d*(c-c%10)}. The remaining ${d*(c%10)} holds ${c%10} groups. That’s ${c} groups altogether.`);
      case "whole-4":return N(`What is the remainder when ${c*d+a} is divided by ${d}?`,a,`${d} × ${c} = ${c*d}. Subtract from ${c*d+a} to get ${a}.`);
      case "fraction-1":return N(`What numerator makes ${pair} = ?/${p*b}?`,m*b,`Multiply both numbers by ${b}. ${pair} = ${m*b}/${p*b}.`);
      case "fraction-2":return N(`How many pieces of size 1/${p} make ${whole} ${pair}?`,whole*p+m,`Each whole holds ${p} pieces. ${whole} × ${p} + ${m} = ${whole*p+m}.`);
      case "fraction-3":case "fraction-4":{
        if(p===q)return null;
        const add=id==="fraction-3",v=m*common/p,w=n*common/q;
        const k=add?v+w:whole*common+v-w;
        return N(`${add?"":whole+" "}${pair} ${add?"+":"−"} ${other} = ?`,F(k,common),`Use denominator ${common}. ${add?v:whole*common+v}/${common} ${add?"+":"−"} ${w}/${common} = ${k}/${common}. In simplest form this is ${F(k,common)}.`);
      }
      case "fraction-6":return N(`Share ${c} loaves equally among ${b} campers. How many loaves per person?`,F(c,b),`The share is ${c} ÷ ${b}, or ${c}/${b}. This equals ${F(c,b)}.`);
      case "fraction-7":return N(`${pair} × ${other} = ?`,F(m*n,p*q),`Multiply the numerators and denominators to get ${m*n}/${p*q}. Simplify to ${F(m*n,p*q)}.`);
      case "fraction-8":return N(`What is ${pair} of ${whole} ${other}?`,F(m*(whole*q+n),p*q),`Rewrite the mixed number as ${whole*q+n}/${q}. Multiply by ${pair} to get ${F(m*(whole*q+n),p*q)}.`);
      case "fraction-9":return a%2?N(`${b} ÷ 1/${p} = ?`,b*p,`Each of the ${b} wholes contains ${p} pieces. Count ${b*p} pieces.`):N(`1/${p} ÷ ${b} = ?`,`1/${p*b}`,`Divide each of ${p} pieces into ${b} equal bits. Each is 1/${p*b} of the whole.`);
      case "fraction-10":return N(`${pair} ÷ ${other} = ?`,F(m*q,p*n),`Multiply ${pair} by ${q}/${n} to get ${m*q}/${p*n}. This equals ${F(m*q,p*n)}.`);
      case "decimal-1":case "decimal-2":{
        const add=id==="decimal-1",v=add?x+y:x-y,op=add?"+":"−";
        return N(`${dollars(x)} ${op} ${dollars(y)} = ?`,dollars(v),`Count hundredths. ${x} ${op} ${y} = ${v} hundredths or ${dollars(v)}.`);
      }
      case "decimal-3":return N(`${c/10} × ${b/10} = ?`,dollars(c*b),`${c} × ${b} = ${c*b}. Tenths times tenths make hundredths, so the product is ${dollars(c*b)}.`);
      case "decimal-4":return N(`${dollars(c*b)} ÷ ${dollars(b)} = ?`,c,`Multiply both numbers by 100. ${c*b} ÷ ${b} = ${c}.`);
      case "rules-1":return N(`${a} × (${c} − ${b}) = ?`,a*(c-b),`First find ${c} − ${b} = ${c-b}. Then ${a} × ${c-b} = ${a*(c-b)}.`);
      case "measure-4":return N(`A box measures ${a} × ${b} × ${p} cm. Find its volume in cm³.`,a*b*p,`The base has ${a*b} square centimeters. Multiply by ${p} to get ${a*b*p} cubic centimeters.`);
    }
  };
  const set=[];
  for(let attempt=0;attempt<100&&set.length<5;attempt++){
    const q=make();
    if(q&&!set.some(old=>old.prompt===q.prompt))set.push(q);
  }
  return set;
}
const extraIDs=["place-3","place-5","whole-1","whole-2","whole-3","whole-4","fraction-1","fraction-2","fraction-3","fraction-4","fraction-6","fraction-7","fraction-8","fraction-9","fraction-10","decimal-1","decimal-2","decimal-3","decimal-4","rules-1","measure-4"];
function extraPicker(){
  if(state.subject!=="math")return "";
  const last=state.last.math;
  return `<section class="panel extras"><div><h3>Extra math practice</h3><p>Five new problems each time. No timer.</p></div><div class="actions"><select id="skill" aria-label="Extra practice skill">${extraIDs.map(id=>`<option value="${id}" ${id===(extraIDs.includes(last)?last:"fraction-3")?"selected":""}>${lessons[id].title}</option>`).join("")}</select>${btn("Start set"+icon("arrow"),"set","primary")}</div></section>`;
}
function drill(id){
  if(!extraIDs.includes(id))return go("practice");
  pickSubject("math");
  const u=lessons[id],qs=extraSet(id);
  current={u,extra:true,r:{i:0,missed:[]},qs};
  showQuestion();
}
function finishDrill(){
  const {r,u,qs}=current;
  main.innerHTML=`<section class="panel result">${icon("award",58)}<h1>Set complete!</h1><h3>${u.title}</h3><p>${qs.length-r.missed.length} of ${qs.length} on your own</p><div class="actions">${btn("Fresh set"+icon("arrow"),"replay","primary")}${link("Review lesson","learn/"+u.id)}${link("Practice","practice","plain")}</div></section>`;
  main.focus();window.scrollTo(0,0);
}
