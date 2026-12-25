"use strict";
const $=s=>document.querySelector(s);
const main=$("#main"), modal=$("dialog"), storageKey="camp-five-v1";
let state={subject:"math",last:{},record:{},practice:{},sound:true,reduce:false};
let current,answer,selection,explained=false,completed=false,speaking=false;
const noSave=()=>$("#warning").textContent="Storage is unavailable. Keep this tab open to keep your work.";
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{noSave()}
}
try{
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(saved?.record&&saved.last&&saved.practice)state={...state,...saved};
}catch{noSave()}
const sub=()=>state.subject==="math"?"Math":"Reading";
const groups=()=>trails.filter(t=>t.subject===state.subject);
const stars=()=>Object.values(state.record).reduce((a,r)=>a+(r.stars||0),0);
const done=u=>state.record[u.id]?.stars===3;
const count=t=>t.units.filter(done).length;
const finished=t=>count(t)===t.units.length;
const bar=(a,b)=>`<span class="bar"><i style="width:${a*100/b}%"></i></span>`;
const btn=(label,act,cls="secondary")=>`<button class="${cls}" data-act="${act}">${label}</button>`;
const circle=(i,title,act)=>`<button class="circle" aria-label="${title}" title="${title}" data-act="${act}">${icon(i)}</button>`;
const link=(label,route,cls="secondary")=>`<a class="${cls}" href="#${route}">${label}</a>`;
const face='<span class="face" aria-hidden="true"></span>';
const topicArt=t=>`<span class="scene ${t.subject}" style="--x:${t.pos%2};--y:${Math.floor(t.pos/2)}"></span>`;
function pickSubject(s){
  state.subject=s==="reading"?"reading":"math";
  save();
}
function chrome(active){
  document.body.classList.toggle("reduced",state.reduce);
  $("header").innerHTML=`<div class="wrap top">${link(emblem+'<span>Camp <b>Five</b></span>',"home","brand")}
    <nav aria-label="Main">${[["home","compass","Explore"],["practice","target","Practice"],["progress","award","My progress"]].map(([k,i,label])=>`<a href="#${k}" ${active===k?'aria-current="page"':""}>${icon(i)}${label}</a>`).join("")}</nav>
    <div class="tools"><a class="score" href="#progress" title="Total stars">${icon("star",26)}<b id="stars">${stars()}</b><span class="sr"> total stars</span></a>${circle(state.sound?"sound":"mute",state.sound?"Mute sounds":"Enable sounds","sound")}${circle("settings","Settings and family guide","settings")}</div></div>`;
  $("footer").innerHTML=`<div class="wrap">${emblem} Camp Five <span>•</span> Grade 5 <span>•</span> <a href="/">LearnFun</a> ${btn("Family guide","family","plain")}${btn("How to play","how","plain")}</div>`;
}
const tabs=()=>`<div class="tabs" role="group" aria-label="Subject">${["math","reading"].map(k=>`<button data-act="${k}" aria-pressed="${k===state.subject}">${icon(k==="math"?"math":"book",20)}${k==="math"?"Math":"Reading"}</button>`).join("")}</div>`;
function suggested(){
  const last=lessons[state.last[state.subject]],units=groups().flatMap(t=>t.units);
  if(last&&!done(last))return last;
  const idx=units.indexOf(last);
  return [...units.slice(idx+1),...units.slice(0,idx+1)].find(u=>!done(u));
}
function home(){
  const u=suggested(),recent=state.last[state.subject];
  const heading=u?(recent?"Welcome back!":"Welcome, explorer!"):"Trailblazer!";
  const body=u?(recent?`Up next in ${u.trail.title} <br><strong>${u.title}</strong>`:"I’m Scout! Explore a trail, solve challenges, <br>and earn stars along the way."):`You finished every ${sub().toLowerCase()} trail. <br>Try a challenge to keep your skills sharp.`;
  main.innerHTML=`<section class="hero"><div class="intro"><span class="grade">${icon("pin",17)} New Jersey <i></i> Grade 5</span>
    <h1>${heading}</h1><p>${body}</p><div class="actions">${link((u?(recent?"Continue":"Start learning"):"Try practice")+icon("arrow"),u?"learn/"+u.id:"practice","primary")}${btn(icon("play",21)+"How to play","how","how")}</div></div></section>
    <div class="row sectionTitle"><h2>${icon("route",34)} Learning trails</h2>${tabs()}</div>
    <div class="cards">${groups().map(t=>`<a class="card" href="#trail/${t.id}"><div class="cover">${topicArt(t)}<span class="tag">${finished(t)?icon("check",18):t.pos+1}</span></div><div class="info"><h3>${t.title}</h3><div>${count(t)} / ${t.units.length} lessons</div>${bar(count(t),t.units.length)}<span class="go">${icon("arrow",20)}</span></div></a>`).join("")}</div>`;
}
const back=(label="All trails",route="home")=>link(icon("back",19)+label,route,"back");
function trailPage(t){
  const first=t.units.find(u=>!done(u))||t.units[0];
  main.innerHTML=`${back()}<section class="trailhead panel"><div class="cover">${topicArt(t)}</div><div><span class="eyebrow">${sub()} • Trail ${t.pos+1}</span><h1>${t.title}</h1><p>${t.summary}</p>${link((finished(t)?"Play again":count(t)||state.record[first.id]?"Continue":"Start trail")+icon("arrow"),"learn/"+first.id,"primary")}</div></section>
    <div class="row sectionTitle"><h2>Lessons</h2><b>${count(t)} of ${t.units.length} complete</b></div>
    <div class="list">${t.units.map((u,i)=>link(`<b class="num">${done(u)?icon("check",22):i+1}</b><span>${u.title}</span><div class="ratings">${many(3,j=>`<i class="${j<(state.record[u.id]?.stars||0)?"won":""}">${icon("star")}</i>`)}</div>${icon("next",18)}`,"learn/"+u.id,"lesson")).join("")}</div>`;
}
function practice(){
  const s=state.practice[state.subject],active=s&&s.i<s.set.length;
  main.innerHTML=`<div class="row sectionTitle"><h1>Practice</h1>${tabs()}</div><section class="panel practice"><div class="cover">${topicArt(groups()[state.subject==="math"?2:3])}</div><div><span class="eyebrow">${sub()} • 8 questions</span><h2>Trail challenge</h2>
  <p>Try one question from every trail. I’ll suggest lessons based on your first answers. You can still ask for a hint and try again.</p>
  ${btn((active?`Resume ${s.i+1} of 8`:"Start challenge")+icon("arrow"),"mix","primary")}</div></section>
  ${s?.i===8?review(s):""}${extraPicker()}
  <div class="row sectionTitle"><h2>Choose a skill</h2></div><div class="list">${groups().map(t=>`<details class="panel"><summary>${t.title}</summary>${t.units.map(u=>link(u.title+icon("arrow",18),"learn/"+u.id,"lesson")).join("")}</details>`).join("")}</div>`;
}
function review(s){
  const missed=s.set.filter(id=>s.missed.includes(id));
  return `<div class="row sectionTitle"><h2>${8-missed.length} of 8 on your own</h2></div><p>${missed.length?"Here are the skills where a hint or another try helped. Pick one to study.":"You finished the challenge without a hint or a second try!"}</p><div class="list">${missed.map(id=>link(lessons[id].title+icon("arrow"),"learn/"+id,"lesson")).join("")}</div>`;
}
function progress(){
  const all=groups().flatMap(t=>t.units),complete=all.filter(done),need=all.filter(u=>state.record[u.id]?.help);
  main.innerHTML=`<div class="row sectionTitle"><h1>My progress</h1>${tabs()}</div>
    <section class="panel stats"><div>${icon("star",34)}<strong>${stars()}</strong> Total stars</div><div>${icon("flag",34)}<strong>${complete.length} / ${all.length}</strong> ${sub()} lessons</div><div>${icon("award",34)}<strong>${groups().filter(finished).length} / 8</strong> ${sub()} badges</div></section>
    <div class="row sectionTitle"><h2>${complete.length===all.length?"Every badge earned!":"Trail badges"}</h2></div><p>Finish all the lessons on a trail to earn its badge. Each solved lesson question earns one star, including retries.</p>
    <div class="badges">${groups().map(t=>link(`<div class="badge ${finished(t)?"earned":""}">${topicArt(t)}</div><strong>${t.title}</strong><span>${finished(t)?"Earned":`${count(t)} / ${t.units.length} lessons`}</span>`,"trail/"+t.id,"panel")).join("")}</div>
    ${need.length?`<div class="row sectionTitle"><h2>Try again on your own</h2></div><p>These lessons took a hint or an extra try. Replay all three questions without help to clear a lesson.</p><div class="list">${need.map(u=>link(u.title+icon("arrow"),"learn/"+u.id,"lesson")).join("")}</div>`:""}
    ${state.practice[state.subject]?.i===8?review(state.practice[state.subject]):""}
    <div class="row sectionTitle"><h2>Field notes</h2></div><p>Writing and speaking activities use your own checklist. Share your work with a teacher or family member for feedback.</p>
    <div class="list">${all.flatMap(u=>u.qs.slice(0,3).map((q,i)=>[u,i,state.record[u.id]?.drafts?.[i]])).filter(([,i,d])=>d).map(([u,i,d])=>`<details class="panel"><summary>${u.title}</summary><p>${txt(u.qs[i].prompt)}</p><label class="field note"><span>Revise your notes</span><textarea rows="6" maxlength="5000" data-unit="${u.id}" data-index="${i}">${txt(d)}</textarea></label></details>`).join("")||"No notes saved in this subject yet."}</div>`;
}
function begin(id,mix=false){
  const s=state.practice[state.subject];
  if(mix&&(!s||s.i>=8))return go("practice");
  const u=lessons[mix?s.set[s.i]:id];
  if(!u)return go("home");
  pickSubject(u.trail.subject);
  let r=mix?s:state.record[u.id]??={i:0,stars:0,drafts:{}};
  if(!mix){
    state.last[state.subject]=u.id;
    if(r.i===3){r.i=0;r.thisHelp=false}
  }
  current={mix,u,r};
  save();showQuestion();
}
function showQuestion(){
  const {mix,u,r,extra}=current, q=extra?current.qs[r.i]:u.qs[mix?3:r.i], total=extra?current.qs.length:mix?8:3;
  current.total=total;
  current.q=q;
  selection=[];answer="";completed=false;explained=false;
  current.options=q.options?shuffle(q.options):q.type==="order"?shuffle(q.data):[];
  if(q.type==="shade")selection=Array(q.data).fill(false);
  if(q.type==="plot"||q.type==="report")selection=Array(q.data.length).fill(0);
  if(q.type==="draft")answer=r.drafts?.[r.i]||"";
  const intro=!mix&&r.i===0;
  const reading=u.trail.subject==="reading",useText=q.art&&reading;
  main.innerHTML=`<div class="row crumb">${mix||extra?back("Practice","practice"):back(u.trail.title,"trail/"+u.trail.id)}<div class="step">${mix?"Challenge":"Question"} ${r.i+1} of ${total} ${bar(r.i,total)}</div></div>
  <div class="row unitTitle"><h1>${u.title}</h1>${btn(icon("sound",19)+"Listen","listen","listen")}</div>
  <div class="work">
   <section class="panel teach">
    <div class="row coach">${face}<div><b>${useText?"Field notes":intro?"Learn with Scout":"Scout’s example"}</b><small>${mix?"Trail challenge":u.trail.title}</small></div></div>
    ${useText?q.art:""}
    <div id="teaching" class="${intro?"":"conceal"}"><p>${u.tip}</p>${u.example}</div>
    ${!intro&&(mix||useText)?btn(icon("bulb",20)+"Show example","hint","secondary small"):""}
   </section>
   <section class="panel quiz"><span class="eyebrow">${intro?"Your turn":mix?"Trail challenge":r.i===total-1?"Final question":"Keep going"}</span><h2 id="prompt">${txt(q.prompt)}</h2>
    ${useText?"":q.art}<form id="solve"><div id="input"></div><div id="feedback" role="status"></div><div class="actions" id="controls"></div></form>
   </section></div>`;
  if(!mix&&!useText)$("#teaching").classList.remove("conceal");
  if(mix&&!useText)$("#teaching").insertAdjacentHTML("beforebegin",'<p class="solo">Try this one on your own. Open the example if you need a reminder.</p>');
  paint();buttons();
  $("#solve").onsubmit=e=>{e.preventDefault();if(completed)next();else check()};
  main.focus({preventScroll:true});window.scrollTo(0,0);
}
function shuffle(items){
  const copy=items.slice();
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  if(copy.length>1&&copy.every((x,i)=>items[i]===x)&&current?.q?.type==="order")copy.push(copy.shift());
  return copy;
}
function paint(){
  const {q,options}=current;
  let ui="";
  switch(q.type){
    case "number":
      ui=`<label class="field"><span>Your answer</span><input id="number" type="text" maxlength="32" autocomplete="off" inputmode="${q.answer.includes("/")?"text":"decimal"}" placeholder="${q.answer.includes("/")?"e.g. 1/2 or 1 1/2":"Type a number"}" value="${txt(answer)}"></label>`;break;
    case "choice":
      ui=`<div class="choices">${options.map((x,i)=>`<button type="button" data-pick="${i}" aria-pressed="${x===answer}"><b>${"ABCD"[i]}</b>${txt(x)}</button>`).join("")}</div>`;break;
    case "digit":
      ui=`<div class="digits">${[...q.data].map((x,i)=>x==="."?"<b>.</b>":`<button type="button" data-pick="${i}" aria-pressed="${answer===String(i)}">${x}</button>`).join("")}</div>`;break;
    case "shade":
      ui=`<div class="shade">${many(q.data,i=>`<button type="button" data-pick="${i}" aria-label="Part ${i+1}" aria-pressed="${selection[i]}"></button>`)}</div><p>${Number(answer)} / ${q.data} shaded</p>`;break;
    case "point":
      ui=plane(...(answer?answer.split(",").map(Number):[-1,-1]),true)+`<div class="xy">${answer?`(${answer.replace(",",", ")})`:"Tap a point"}</div>`;break;
    case "order":
      ui=`<div class="ordering">${selection.length?selection.map(i=>`<b>${txt(options[i])}</b>`).join(" → "):"Your sequence"}</div><div class="choices order">${options.map((x,i)=>`<button type="button" data-pick="${i}" ${selection.includes(i)?"disabled":""}>${txt(x)}</button>`).join("")}</div><button type="button" class="plain" data-act="undo">${icon("undo",18)} Undo</button>`;break;
    case "plot":
      ui=`<div class="plot live">${selection.map((n,i)=>`<button type="button" data-pick="${i}" aria-label="${q.data[i]}, ${n} marks"><span>${"×<br>".repeat(n)}</span><b>${q.data[i]}</b></button>`).join("")}</div>`;break;
    case "report":
      ui=`<div class="report">${selection.map((n,i)=>`<div><b>${q.data[i]}</b><button type="button" data-pick="${i}" aria-label="Add one ${q.data[i]} vote">+</button><span style="width:${n*9}%">${n}</span></div>`).join("")}<button class="plain" type="button" data-act="clear">Clear chart</button></div>`;break;
    case "draft":
      ui=`<label class="field"><span>My notes</span><textarea rows="5" maxlength="5000" placeholder="Write here…">${txt(answer)}</textarea></label><strong>Check your own work</strong>${q.data.map(c=>`<label class="check"><input type="checkbox">${txt(c)}</label>`).join("")}`;break;
  }
  $("#input").innerHTML=ui;
  for(const b of $("#input").querySelectorAll("button"))b.type="button";
}
function buttons(){
  $("#controls").innerHTML=completed?`<button type="submit" class="primary">${current.r.i===current.total?"See results":"Next question"}${icon("arrow")}</button>`:`<button class="primary" type="submit">${current.q.type==="draft"?"Finish self-check":"Check answer"}${icon("check",20)}</button><button type="button" class="plain" data-act="hint">${icon("bulb",20)}Hint</button>`;
}
function select(b){
  const {q,options}=current;
  const i=Number(b.dataset.pick);
  switch(q.type){
    case "choice":answer=options[i];break;
    case "digit":answer=String(i);break;
    case "point":answer=b.dataset.point;break;
    case "shade":selection[i]=!selection[i];answer=String(selection.filter(Boolean).length);break;
    case "order":
      if(b.dataset.act==="undo")selection.pop();else selection.push(i);
      answer=selection.map(j=>options[j]).join("|");break;
    case "plot":case "report":
      if(b.dataset.act==="clear")selection.fill(0);else selection[i]=(selection[i]+1)%(q.type==="plot"?5:7);
      answer=selection.join(",");break;
  }
  const index=[...$("#input").querySelectorAll("button")].indexOf(b);
  paint();const list=$("#input").querySelectorAll("button");
  (list[index]?.disabled?$("#input button:not(:disabled)"):list[index])?.focus({preventScroll:true});
}
function parseNumber(value){
  const s=String(value).trim();
  if(/^(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$|^\.\d+$/.test(s))return Number(s.replace(/,/g,""));
  const m=s.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
  if(!m||Number(m[3])===0||m[1]&&Number(m[2])>=Number(m[3]))return NaN;
  return Number(m[1]||0)+Number(m[2])/Number(m[3]);
}
function helped(){
  const {r,mix,u}=current;
  if(current.extra){if(!r.missed.includes(r.i))r.missed.push(r.i);return}
  if(mix){if(!r.missed.includes(u.id))r.missed.push(u.id)}
  else r.help=r.thisHelp=true;
  save();
}
function feedback(html,good=false){
  $("#feedback").className=good?"good":"retry";$("#feedback").innerHTML=html;
  const a=$("#controls");if(a.getBoundingClientRect().bottom>innerHeight)a.scrollIntoView({block:"end"});
}
function solution(q){
  let key=q.answer;
  if(q.type==="digit")key=q.data[key];
  if(q.type==="point")key="("+key.replace(",",", ")+")";
  if(q.type==="shade")key=key+" of "+q.data+" pieces";
  if(q.type==="order")key=key.replaceAll("|"," → ");
  if(q.type==="report"||q.type==="plot")key=q.data.map((x,i)=>x+" ("+key.split(",")[i]+")").join(" • ");
  return `<b>${txt(key)}</b><div>${txt(q.why)}</div>Try it now.`;
}
function clue(q,u){
  if(q.type==="digit"){
    const target=q.answer-q.data.indexOf(".");
    return `Start at the point in ${q.data}. Count ${Math.abs(target)} place${Math.abs(target)===1?"":"s"} to the ${target>0?"right":"left"}.`;
  }
  if(q.type==="shade")return q.data===8?"Think of two equal groups of four. Shade one group.":"Split nine pieces into three equal groups. Shade two of the groups.";
  if(q.type==="point")return "Start at the bottom left. Count spaces across first. Keep your finger in that column as you count up.";
  if(q.type==="order")return "Which item belongs first? Build one pair at a time. Tap Undo if you need to change your last pick.";
  if(q.type==="plot")return "Read one length at a time. Add a mark in its column, even if you’ve seen that length before.";
  if(q.type==="report")return "Read the votes left to right. Tap the matching plus sign once for each vote.";
  if(q.type==="draft")return "Use the checklist as a plan. Write a rough version first, then read each sentence aloud to catch missing words.";
  if(u.id==="fraction-3"||u.id==="fraction-4")return "List multiples of the two bottom numbers until you find a match. How many of the new pieces is each old piece worth?";
  if(u.id==="whole-2")return "Check your tens row. A 4 in the tens place really means 40, so start that row with a zero on the right.";
  if(u.id==="decimal-1"||u.id==="decimal-2")return "Think in cents. Write each amount with two digits after the point, then work from the right.";
  if(u.trail.id==="fiction"||u.trail.id==="facts")return "Look back at the passage. Which sentence can you point to as proof? Cross out choices that add details the author never gave.";
  return u.tip;
}
function hint(){
  if(completed)return;
  const {q,u}=current;
  helped();
  $("#teaching").classList.remove("conceal");
  $(".solo")?.remove();
  if($(".teach button"))$(".teach button").remove();
  feedback(`<b>Scout’s hint</b> ${clue(q,u)} ${q.type==="draft"?"":'<button type="button" class="plain" data-act="explain">Show solution</button>'}`);
}
function check(){
  const {q,r,mix,u}=current;
  const written=q.type==="draft";
  if(written){
    if(!answer.trim()||$("#input input:not(:checked)"))return feedback("Write your response and tick each item you’ve checked.");
  }else{
    if(answer===""||q.type==="order"&&selection.length<q.data.length)return feedback("Give it a try first. If you feel stuck, tap Hint.");
    const numeric=q.type==="number";
    if(numeric&&!Number.isFinite(parseNumber(answer)))return feedback("Enter a number like 12, 0.5, 2/3 or 1 1/2. The bottom number can’t be zero.");
    const ok=numeric?Math.abs(parseNumber(answer)-parseNumber(q.answer))<1e-10:answer===q.answer;
    if(!ok){
      helped();
      return feedback(explained?solution(q):`<b>Try again.</b> ${clue(q,u)}<button type="button" class="plain" data-act="explain">Show solution</button>`);
    }
  }
  completed=true;r.i++;
  if(!mix&&!current.extra){
    r.stars=Math.max(r.stars,r.i);
    if(r.i===3)r.help=!!r.thisHelp;
    $("#stars").textContent=stars();
  }
  save();chime();
  $(".teach button")?.remove();
  $(".solo")?.remove();
  $("#teaching").classList.remove("conceal");
  $("#input").querySelectorAll("button,input,textarea").forEach(b=>b.disabled=true);
  buttons();
  feedback(`${icon(written||mix||current.extra?"check":"star",24)}<b>${written?"Self-check complete":explained?"You worked it out!":"You got it!"}</b><div>${txt(q.why)}</div>`,true);
  $("#controls button").focus({preventScroll:true});
}
function next(){
  const {r,u,mix}=current;
  if(current.extra)return r.i===current.total?finishDrill():showQuestion();
  if(mix){
    if(r.i===8){
      main.innerHTML=`<section class="panel result">${icon("award",65)}<h1>Challenge complete!</h1>${review(r)}<div class="actions">${link("Explore trails","home","primary")}${link("More practice","practice")}</div></section>`;current=null;
    }else begin("",true);
  }else if(r.i<3)showQuestion();
  else{
    const t=u.trail,all=groups().every(finished),up=suggested();
    main.innerHTML=`<section class="panel result"><div class="badge earned">${topicArt(t)}</div><div class="ratings">${many(3,()=>icon("star",46))}</div><h1>${all?"All "+sub()+" trails complete!":finished(t)?"Trail badge earned!":"Lesson complete!"}</h1>
      <p>${u.title} • 3 of 3 solved</p><p>${r.help?"Try this lesson again later without help.":`You finished ${count(t)} of ${t.units.length} lessons on this trail.`}</p>
      <div class="actions">${up?link("Next lesson"+icon("arrow"),"learn/"+up.id,"primary"):link("See progress","progress","primary")}${link("All lessons","trail/"+t.id)}${btn("Replay","replay","plain")}</div>${up?`<p>Up next • ${up.title}</p>`:""}${extraIDs.includes(u.id)?link("Try 5 new problems","extra/"+u.id,"plain"):""}</section>`;
  }
  main.focus();window.scrollTo(0,0);
}
