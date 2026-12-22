"use strict";
function remember(){
 const {b,c,n,s,guided,solved}=game;
 profile.work[b.id]={c,n,s:solved?null:s,guided:!solved&&guided};
 profile.last=b.id;
 save();
}
function play(b,c,n){
 const q=makePuzzle(b,c,n),id=ref(b,c,n),ch=b.chapters[c];
 const last=profile.work[b.id],resume=last?.c===c&&last.n===n&&last.s;
 game={b,c,n,q,id,s:structuredClone(resume||q.start),history:[],guided:!!(resume&&last.guided),hint:0};
 main.innerHTML=`<div class="crumbs"><a class="back" href="#book/${b.id}">${ico('back')} ${b.name}</a>
 ${btn('pick/'+b.id+'/'+c,ico('grid',18)+' Puzzle '+(n+1)+' / 24 '+ico('down',16),'picker')}</div>
 <div class="game panel" style="${style(b)}">
  <div class="task"><div class="eyebrow">${chapter(b,c)} · ${ch[1]} <span>${rounds[Math.floor(n/8)]}</span></div>
   <h1>${q.name}</h1><div class="coach">${art(b,'portrait')}<p>${q.prompt}</p></div>
   <div class="guidance"><p>${q.help}</p>${btn('comic',ico('book',18)+' Learn with '+b.guide,'plain')}</div>
  </div>
  <div class="stage"><div id="model"></div><div class="tools">${btn('undo',ico('undo',18)+' Undo','plain','Undo move')+btn('reset',ico('reset',18)+' Reset','plain','Reset puzzle')}</div></div>
  <div class="answer">
    <div role="status" id="feedback"></div>
    <form id="guess">
     ${q.numeric?`<div class="entry"><input autocomplete="off" spellcheck="false" placeholder="Your answer" aria-label="Your answer" id="prediction" maxlength="24" inputmode="${/[\/-]/.test(q.answer.input)||['chance','double','dice','value','area','jump','paradox'].includes(ch[0])?'text':'numeric'}"></div>`:q.choices?row(q.choices.map((v,i)=>action('choice'+i,v,'token')).join('')):''}
     <button type="submit" class="primary">${ico('check')} Check answer</button>
    </form>
    <div class="buttons help">${btn('hint',ico('hint',19)+' Hint','plain')+btn('solution','Show solution','plain')}</div>
  </div>
 </div>`;
 paint(); remember();
}
function paint(focus){
 const {s,q,history,solved}=game;
 renderModel($('#model'),q,s);
 if(q.numeric&&$('#prediction'))$('#prediction').value=s.input;
 if(q.choices)q.choices.forEach((v,i)=>{
  const el=$('[data-move="choice'+i+'"]');if(el){el.classList.toggle('selected',s.input===v);el.setAttribute('aria-pressed',String(s.input===v))}
 });
 $('[data-act="undo"]').disabled=!history.length||solved===true;
 if(focus!=null)$('[data-move="'+focus+'"]')?.focus({preventScroll:true});
}
function feedback(text='',style=''){
 const el=$('#feedback');el.className=style;el.textContent=text;
}
function guide(){
 const {b,c}=game,chapter=b.chapters[c];
 dialog('Learn with '+b.guide,`<div class="comic">${(game.q.comic||chapter.slice(2)).map((line,i)=>`<div class="frame">${art(b)}<div class="bubble">${line}</div></div>`).join('')}</div>
 <p>${game.q.help}</p><div class="buttons">${btn('close','Try it '+ico('right'),'primary')}</div>`);
}
function help(solution){
 const {b,q,s}=game; game.guided=true; remember();
 if(solution){
   workedExample(q,b);
 }else{
   const h=q.hints[game.hint++%q.hints.length];feedback(typeof h==='function'?h(s):h,'tip');
 }
}
function checkGuess(){
 const {q,s,id,b,c,n,guided}=game;
 if(game.solved)return;
 const issue=q.check(s);
 profile.attempts[id]=(profile.attempts[id]||0)+1;
 if(issue){feedback(issue,'retry');save();return}
 const first=!profile.stars[id];
 if(first||!guided)profile.stars[id]=guided?'guided':'independent';
 game.solved=true;remember();header();tone(true);
 const next=n<23?link(b,c,n+1):c+1<b.chapters.length?link(b,c+1,0):'#book/'+b.id;
 $('.answer').innerHTML=`<div class="success" role="status"><h2>${ico('star',32)} ${first?'Star earned!':'Solved!'}</h2><p>${q.why}</p>
 <div class="buttons"><a class="primary" href="${next}">${n<23?'Next puzzle':c+1<b.chapters.length?'Next chapter':'Back to book'} ${ico('right')}</a>${btn('again','Replay','plain')}</div></div>`;
 $('.stage').inert=true;$('.game').classList.add('solved');
 $('.success .primary').focus({preventScroll:true});
 $('.success').scrollIntoView({block:'nearest'});
 const stage=$('.stage');stage.style.position='relative';
 if(!profile.reduced&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<22;i++){
    const chip=document.createElement('i'),angle=i*Math.PI/11;
    chip.className='solving-fx';chip.style.background=['#ffce31','#ff7392','#8d92ff','#50e6d4'][i%4];
    chip.style.setProperty('--dx',Math.cos(angle)*stage.clientWidth*.43+'px');
    chip.style.setProperty('--dy',Math.sin(angle)*stage.clientHeight*.43+'px');
    stage.append(chip);setTimeout(()=>chip.remove(),950);
  }
 }
}
function move(k,keyboard){
 const {s,q,history}=game;
 if(game.solved)return;
 const old=structuredClone(s);
 let issue;
 if(k.startsWith('choice'))s.input=q.choices[+k.slice(6)];
 else issue=q.move(s,k);
 if(issue)feedback(issue,'retry');
 else if(!eq(s,old)){
   feedback();history.push(old);if(history.length>80)history.shift();
   paint(keyboard?k:null);remember();tone();
 }
}
function route(){
 if(modal.open)modal.close();
 const [where,id,c,n]=location.hash.slice(1).split('/');
 if(where==='main'){main.focus();return}
 game=null;
 const b=bookOf(id);
 view=['library','saved','progress','book','play'].includes(where)?where:'library';
 if(view==='play'&&(!b?.chapters[+c]||!Number.isInteger(+n)||+n<0||+n>=24))view='book';
 if(view==='book'&&!b)view='library';
 header();
 if(view==='play')play(b,+c,+n);
 else if(view==='book')openBook(b);
 else if(view==='progress')progress();
 else library();
 document.title=($('.game h1')?.textContent||b?.name||'Puzzle Quest')+' • LearnFun';
 window.scrollTo(0,0);main.focus({preventScroll:true});
}
function handle(cmd,el){
 const [type,id,c]=cmd.split('/'),b=bookOf(id);
 switch(type){
  case 'sound':profile.sound=!profile.sound;save();header();tone();$('[data-act=sound]').focus({preventScroll:true});return;
  case 'settings':settings();return;
  case 'credits':case 'source':sources(b);return;
  case 'close':modal.close();return;
  case 'pick':picker(b,+c);return;
  case 'save':{
    const had=profile.saved.includes(id);
    profile.saved=had?profile.saved.filter(x=>x!==id):[...profile.saved,id];
    save();if(view==='saved')library();else{const parent=el.parentNode;el.outerHTML=fav(b);parent.querySelector('button').focus({preventScroll:true})}
    toast(had?'Removed from saved books':'Book saved');tone();return;
  }
  case 'random':{
    const list=books.filter(b=>!age||age>=b.ages[0]&&age<=b.ages[1]);
    const random=m=>Math.floor(Math.random()*m);
    const book=list[random(list.length)];
    location.hash=link(book,random(book.chapters.length),random(8));return;
  }
  case 'autoStep':case 'prevStep':case 'nextStep':stepReplay(type);return;
  case 'comic':guide();return;
  case 'hint':case 'solution':help(type==='solution');return;
  case 'undo':if(game.history.length){game.s=game.history.pop();paint();feedback();remember()}return;
  case 'reset':game.history.push(game.s);if(game.history.length>80)game.history.shift();game.s=structuredClone(game.q.start);paint();feedback();remember();return;
  case 'again':route();return;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act],[data-move],a');
 if(!el)return;
 if(el.dataset.act)handle(el.dataset.act,el);
 else if(el.dataset.move!=null&&game&&!modal.open)move(el.dataset.move,e.detail===0);
 else if(el.tagName==='A'){
   if(el.hash===location.hash&&modal.open)modal.close();
   if(el.hash==='#main'){e.preventDefault();main.focus()}
   else if(el.hash==='#library'||el.hash==='#saved')age=0;
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='age'){age=+e.target.value;library();$('#age').focus({preventScroll:true})}
 if(e.target.dataset.setting){profile[e.target.dataset.setting]=e.target.checked;save();header()}
});
document.addEventListener('input',e=>{
 if(e.target.id==='prediction'){game.s.input=e.target.value;feedback();remember()}
});
document.addEventListener('submit',e=>{if(e.target.id==='guess'){e.preventDefault();checkGuess()}});
window.addEventListener('hashchange',route);
route();
