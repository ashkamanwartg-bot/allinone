"use strict";
function popup(title,content){
  modal.innerHTML=`<div class="row"><h2 id="dialog-title">${title}</h2>${circle("close","Close","close")}</div>${content}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function how(){
  popup("How to play",`<div class="row coach">${face}<strong>Hi, I’m Scout! Let’s try one.</strong></div>
  <p>Choose a trail. Check my example, then solve three questions to finish a lesson. Each answer earns a star when you get it right.</p>
  <div class="try"><b>Tap two pieces to shade half.</b><div class="shade">${many(4,i=>`<button aria-label="Piece ${i+1}" data-act="sample" aria-pressed="false"></button>`)}</div><div id="sample" role="status">0 / 4 shaded</div></div>
  <p>Stuck? Tap <b>Hint</b> or <b>Show solution</b>. You can try again as many times as you like.</p>
  ${btn("Got it"+icon("check"),"close","primary")}`);
}
function settings(){
  popup("Settings",`<label class="check big"><input type="checkbox" id="sound" ${state.sound?"checked":""}> Sound effects and read-aloud</label>
    <label class="check big"><input type="checkbox" id="motion" ${state.reduce?"checked":""}> Reduce motion</label>
    <p>Progress and writing stay in this browser. Clearing browser data can remove them.</p>
    <div class="actions">${btn("Family guide","family")}${btn("How to play","how","plain")}</div>`);
}
function family(){
  popup("Family guide",`<h3>Where to begin</h3><p>If you know the current skill, open that trail and choose a lesson. Otherwise use Practice for a short sample from each trail. It suggests what to review. It cannot determine school or tutoring placement.</p>
  <h3>What’s included</h3><p>Original practice based on New Jersey’s grade 5 <a href="https://www.nj.gov/education/standards/math/2023/5.shtml" target="_blank" rel="noopener">mathematics</a> and <a href="https://www.nj.gov/education/standards/ela/2023/5.shtml" target="_blank" rel="noopener">English language arts</a> standards. Dividing by a non-unit fraction is an extra challenge. For a student using <a href="https://www.kumon.com/resources/how-kumons-curriculum-supports-elementary-school-learning/" target="_blank" rel="noopener">Kumon</a>, check their latest worksheet with their instructor. Camp Five is independent and has no access to assignments.</p>
  <h3>Help the learning stick</h3><p>Ask “How did you know?” Have the student explain a diagram or point to a line of evidence. Revisit hard skills on another day. Stars count completed questions, including retries and self-checks. Practice uses separate questions and tracks help separately.</p>
  <p>Read longer books together. Listen to the student read aloud, hold the partner discussions and check drafts in My progress. Give one specific idea for revision. Writing and speaking need human feedback.</p>
  <h3>Lesson guide</h3>${trails.map(t=>`<details><summary>${t.title}</summary>${t.units.map(u=>`<p>${link(u.title,"learn/"+u.id,"intext")}<br>${u.code}</p>`).join("")}</details>`).join("")}`);
}
let audioContext;
function chime(){
  if(!state.sound||!window.AudioContext)return;
  try{
    audioContext??=new AudioContext();
    const c=audioContext, o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
    o.frequency.setValueAtTime(540,t);o.frequency.exponentialRampToValueAtTime(960,t+.13);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.25);
    o.connect(g).connect(c.destination);o.start();o.stop(t+.26);
  }catch{}
}
function stop(){
  if(speaking)window.speechSynthesis?.cancel();
  speaking=false;
  if($(".listen"))$(".listen").innerHTML=icon("sound",19)+"Listen";
}
function listen(){
  if(speaking)return stop();
  const unavailable=()=>popup("Read aloud",`<p>A voice isn’t available in this browser. Read the text with a partner or try an installed English voice.</p>`);
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return unavailable();
  if(!state.sound){state.sound=true;save();chrome(current.mix||current.extra?"practice":"home")}
  const words=[$(".teach").innerText,$(".quiz h2").innerText,$(".quiz .passage")?.innerText,$(".choices")?.innerText,$("#feedback").innerText].filter(Boolean).join(". ").replace(/×/g," times ").replace(/÷/g," divided by ").replace(/−/g," minus ").replace(/(\d+)\/(\d+)/g,"$1 over $2");
  const voice=new SpeechSynthesisUtterance(words);
  voice.lang="en-US";voice.rate=.9;
  voice.onend=()=>{if(speaking===voice)stop()};
  voice.onerror=()=>{if(speaking===voice){stop();unavailable()}};
  speaking=voice;$(".listen").textContent="Stop reading";window.speechSynthesis.speak(voice);
}
function go(hash){
  if(location.hash==="#"+hash)render();else location.hash=hash;
}
function render(){
  stop();modal.close();current=null;
  const [page,id]=location.hash.slice(1).split("/");
  const t=page==="learn"?lessons[id]?.trail:trails.find(x=>x.id===id);
  if(t&&(page==="trail"||page==="learn"))pickSubject(t.subject);
  chrome(["practice","mix","extra"].includes(page)?"practice":page==="progress"?"progress":"home");
  main.className="wrap "+(page==="trail"?"narrow":"");
  if(page==="trail"&&t)trailPage(t);
  else if(page==="learn"&&lessons[id])begin(id);
  else if(page==="practice")practice();
  else if(page==="extra")drill(id);
  else if(page==="mix")begin("",true);
  else if(page==="progress")progress();
  else home();
  document.title=(main.querySelector("h1")?.textContent||"Grade 5")+" • Camp Five";
  main.focus({preventScroll:true});window.scrollTo(0,0);
}
function startMix(){
  let s=state.practice[state.subject];
  if(!s||s.i>=8){
    const round=(s?.round??-1)+1;
    const set=groups().map(t=>{
      const core=t.units.filter(u=>u.code!=="Extension"||done(u));
      return (core.find(u=>state.record[u.id]?.help&&!s?.set.includes(u.id))||core[round%core.length]).id;
    });
    state.practice[state.subject]={set,round,missed:[],i:0};
    save();
  }
  go("mix");
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button,a");
  if(!b||b.disabled)return;
  const act=b.dataset.act;
  if(b.tagName==="A"){
    if(modal.open)modal.close();
    if(b.hash&&b.hash===location.hash&&b.getAttribute("href").startsWith("#")){e.preventDefault();render()}
    return;
  }
  if(act!=="listen")stop();
  if(b.closest("#input")&&!completed){select(b);return}
  switch(act){
    case "math":case "reading":{
      const y=scrollY;pickSubject(act);render();window.scrollTo(0,y);$(`.tabs [data-act="${act}"]`)?.focus({preventScroll:true});break;
    }
    case "sample":{
      b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");
      const n=modal.querySelectorAll('[aria-pressed="true"]').length;
      $("#sample").textContent=n===2?"That’s it! 2/4 = 1/2.":`${n} / 4 shaded. ${n>2?"Tap a shaded piece to undo.":"Try one more."}`;
      if(n===2)chime();
      break;
    }
    case "mix":startMix();break;
    case "set":go("extra/"+$("#skill").value);break;
    case "settings":settings();break;
    case "how":how();break;
    case "close":modal.close();break;
    case "family":family();break;
    case "sound":state.sound=!state.sound;save();chrome($("nav a[aria-current]").hash.slice(1));chime();break;
    case "listen":listen();break;
    case "hint":hint();break;
    case "explain":explained=true;feedback(solution(current.q));break;
    case "replay":render();break;
  }
});
document.addEventListener("input",e=>{
  const el=e.target;
  if(el.id==="number")answer=el.value.trim();
  if(el.dataset.unit){
    state.record[el.dataset.unit].drafts[el.dataset.index]=el.value;save();
  }else if(el.tagName==="TEXTAREA"){
    answer=el.value;current.r.drafts[current.r.i]=answer;save();
  }
  if(el.id==="sound"||el.id==="motion"){
    state[el.id==="sound"?"sound":"reduce"]=el.checked;save();chrome($("nav a[aria-current]").hash.slice(1));
  }
});
window.addEventListener("hashchange",render);
render();
