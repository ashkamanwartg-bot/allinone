'use strict';
// The workshop: an editor, a console and the checks. Python runs in a worker, so a runaway loop can always be stopped.
let python=null, pythonReady=false, task=null, slowTimer, cm=null, lab=null;
function wakePython(){
  if(python)return;
  pythonReady=false;
  const mine=python=new Worker(window.localWorker?URL.createObjectURL(new Blob([window.localWorker],{type:'text/javascript'})):'worker.js');
  mine.onerror=()=>{if(mine===python)finishTask({crash:'Python could not start. Check your connection and try again.'},true);};
  mine.onmessage=({data:m})=>{
    if(mine!==python)return;
    if(m.ready){pythonReady=true;engine();if(task)sendTask();}
    else finishTask(m.crash?{crash:m.crash}:{result:m.result},!!m.crash);
  };
  engine();
}
function sendTask(){
  clearTimeout(slowTimer);
  slowTimer=setTimeout(()=>finishTask({slow:true},true),task.limit);
  python.postMessage(task.request);
}
function finishTask(answer,restart){
  clearTimeout(slowTimer);
  const t=task;task=null;
  if(restart){python?.terminate();python=null;pythonReady=false;engine();if(!answer.crash)wakePython();}
  t?.done(answer);
}
function askPython(request,limit=9000){
  if(task)finishTask({stopped:true},true);
  return new Promise(done=>{task={request,done,limit};wakePython();if(pythonReady)sendTask();});
}
function engine(){
  const el=$('#engine');if(!el)return;
  el.className=pythonReady?'ready':'';
  el.textContent=pythonReady?'Python is ready':python?'Getting Python ready…':'Python is asleep';
}
const ready=code=>!/_{3}/.test(code);
const noteKey=()=>lab.p?lab.p.id+'-'+lab.step:'play';
function startCode(p,k){
  if(!p)return samples[0][1];
  if(k===0)return p.steps[0].starter;
  const before=data.notes[p.id+'-'+(k-1)];
  return (before&&count(p)>=k&&ready(before)?before.trimEnd():p.steps[k-1].ref)+'\n'+p.steps[k].starter;
}
const samples=[
 ['Say hello','name = input("Your nickname? ")\nprint("Hello", name)\nfor n in range(1, 4):\n    print("*" * n)'],
 ['Roll five dice','import random\nfor turn in range(5):\n    print("Roll", turn + 1, "is", random.randint(1, 6))'],
 ['Count letters','word = input("Word? ").lower()\nfor letter in sorted(set(word)):\n    print(letter, word.count(letter))'],
 ['Times table','n = int(input("Number? "))\nfor k in range(1, 11):\n    print(f"{k} x {n} = {k * n}")'],
 ['Empty page','']
];
function editorBox(name){
 return '<section class="bench editor"><div class="bar2"><b>'+icon('code',20)+text(name)+'</b><div class="row">'+
  [['outdent','Move left'],['indent','Move right'],['undo','Undo'],['reset','Clear my changes'],['save','Download the .py file'],['expand','Bigger workshop']].map(([a,t])=>'<button type="button" class="round" data-lab="'+a+'" title="'+t+'" aria-label="'+t+'">'+icon(a,19)+'</button>').join('')+
  '</div></div><div id="gaps" hidden></div><textarea id="code" aria-label="Python code"></textarea><div class="runrow"><button type="button" class="primary" data-lab="run">'+icon('play',15,'currentColor')+'Run</button>'+
  '<button type="button" class="primary sun" data-lab="check" hidden>'+icon('check',18)+'Check my code</button><button type="button" class="secondary" data-lab="stop" hidden>'+icon('stop',14,'currentColor')+'Stop</button><span class="sub keys">Ctrl + Enter runs</span></div></section>';
}
const consoleBox='<section class="bench console" aria-label="Console"><div class="bar2"><b>'+icon('playground',20)+'Console</b><span id="engine"></span></div><pre id="out" aria-live="polite"></pre><form id="ask" hidden><input id="reply" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button class="primary">Send</button><div id="tries"></div></form><div id="report" role="status"></div></section>';
function studio(p){
 const k=p?Math.min(count(p),2):0;
 lab={p,step:k,answers:[],seed:1,drill:null};
 if(p){data.last=p.id;save();}
 if(!p){
  app.innerHTML='<section class="wrap section studio free"><div class="shelf"><h1>Playground</h1><label class="level">'+icon('book')+'<select id="samples" aria-label="Examples"><option value="">Try an example</option>'+samples.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select>'+icon('down',16)+'</label></div><p class="sub lead">A blank desk for your own ideas. Your code stays in this browser.</p><div class="desk2">'+editorBox('playground.py')+consoleBox+'</div></section>';
  $('#samples').onchange=e=>{if(e.target.value==='')return;const code=samples[e.target.value][1];e.target.value='';replaceCode(code,'Use this example? It replaces the code in your playground.');};
 }else{
  app.innerHTML='<section class="wrap section studio"><div class="labhead">'+link('projects','round back',icon('down',21))+'<div><h1>'+p.name+'</h1><p class="sub"><span class="dot '+p.level+'"></span>'+p.level+' · '+p.skills+' · '+p.time+' min</p></div><span id="star"></span></div>'+
  '<div class="desk"><aside class="brief"><img src="'+cover(p)+'" alt="" width="474" height="262"><div id="brief"></div></aside><div class="desk2">'+editorBox(p.slug.replaceAll('-','_')+'.py')+consoleBox+'</div></div></section>';
  setBookmark(p);
 }
 openEditor();
 if(p)openStep(k);else setCode(data.notes.play??samples[0][1]);
 cleanup=closeLab;
}
function closeLab(){
  if(task)finishTask({stopped:true},true);
  cm?.toTextArea();cm=null;lab=null;
}
function setBookmark(p){
  const el=$('#star');if(!el)return;
  el.innerHTML=btn('star-'+p.id,'round '+(star(p)?'selected':''),icon('Saved',21,star(p)?'currentColor':'none'),(star(p)?'Remove bookmark for ':'Bookmark ')+p.name);
}
function openEditor(){
  cm=CodeMirror.fromTextArea($('#code'),{mode:'python',lineNumbers:true,indentUnit:4,tabSize:4,lineWrapping:true,autoCloseBrackets:true,matchBrackets:true,styleActiveLine:true,viewportMargin:Infinity,screenReaderLabel:'Python code',
   extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    '),'Shift-Tab':c=>c.indentSelection('subtract'),'Ctrl-Enter':()=>run(),'Cmd-Enter':()=>run(),'Ctrl-/':'toggleComment','Cmd-/':'toggleComment',Esc:()=>$('[data-lab=run]').focus()}});
  cm.on('change',()=>{
    if(!lab)return;
    if(lab.drill===null){data.notes[noteKey()]=cm.getValue();save();}
    if(task)finishTask({stopped:true},true);
    markGaps();quiet();
  });
  $('#ask').onsubmit=e=>{
    e.preventDefault();
    const v=$('#reply').value;$('#ask').hidden=true;lab.answers.push(v);play();
  };
  wakePython();engine();
}
function setCode(code){cm.setValue(code);cm.clearHistory();markGaps();quiet();requestAnimationFrame(()=>cm?.refresh());}
function markGaps(){
  cm.getAllMarks().filter(m=>m.gap).forEach(m=>m.clear());
  let n=0;
  for(const m of cm.getValue().matchAll(/_{3}/g)){
    n++;cm.markText(cm.posFromIndex(m.index),cm.posFromIndex(m.index+3),{className:'gap'}).gap=true;
  }
  const el=$('#gaps');el.hidden=!n;
  if(n)el.innerHTML='<button type="button" data-lab="gap">'+icon('bulb',17)+(n===1?'1 blank to fill':n+' blanks to fill')+' · find it</button>';
  const c=$('[data-lab=check]');if(c)c.hidden=!lab.p&&lab.drill===null||!!n;
}
function nextGap(){
  const at=cm.getValue().indexOf('___');if(at<0)return;
  cm.focus();cm.setSelection(cm.posFromIndex(at),cm.posFromIndex(at+3));
}
function quiet(){
  $('#out').textContent='';$('#report').innerHTML='';$('#ask').hidden=true;
  $('#out').dataset.empty=lab.p||lab.drill!==null?'Press Run to see what your code prints.':'Your output will appear here.';
  cm.eachLine(l=>cm.removeLineClass(l,'background','oops'));
  busy(false);
}
function busy(on){
  $('[data-lab=stop]').hidden=!on;$('[data-lab=run]').disabled=on;
  const c=$('[data-lab=check]');if(c)c.disabled=on;
}
function openStep(k){
  const p=lab.p,s=p.steps[k],won=count(p);
  lab.step=k;
  $('#brief').innerHTML='<ol class="trail">'+p.steps.map((x,i)=>'<li><button type="button" data-lab="step-'+i+'" '+(i===k?'aria-current="step"':'')+(i>won?' disabled':'')+' title="'+text(x.title)+'" aria-label="Step '+(i+1)+', '+text(x.title)+(won>i?', done':'')+'" class="'+(won>i?'won':'')+'">'+(won>i?icon('check',18):i+1)+'</button></li>').join('')+'</ol>'+
   '<h2>'+text(s.title)+'</h2><p>'+text(s.goal)+'</p>'+(s.starter.includes('___')?'<p class="sub">Put Python in place of each <code>___</code>.</p>':'')+
   '<details><summary>'+icon('bulb',18)+'Hint</summary><p>'+text(s.hint)+'</p></details><div class="row"><button type="button" class="secondary" data-lab="example">'+icon('folder',18)+'See what it prints</button><button type="button" class="plain" data-lab="answer">Show one answer</button></div><div id="example"></div>';
  setCode(data.notes[p.id+'-'+k]??startCode(p,k));
  const at=cm.getValue().indexOf('___');
  if(at>=0)cm.scrollIntoView(cm.posFromIndex(at),60);
}
const helpers={
 SyntaxError:'Python cannot read this line. Look for a missing quote, bracket or colon, here or just above.',
 IndentationError:'Check the spaces at the start of the line. Lines inside a loop or an if need four more.',
 TabError:'Use four spaces, not a mix of tabs and spaces.',
 NameError:'Python does not know this name. Check the spelling and capital letters, and give it a value first.',
 TypeError:'Two kinds of value are mixed. input() gives text, and int() turns digits into a number.',
 ValueError:'The value has the wrong form. When a whole number is needed, type digits only.',
 IndexError:'That position is past the end. Positions start at 0.',
 KeyError:'That key is not in the dictionary. .get() lets you choose a spare answer.',
 AttributeError:'This kind of value has no tool with that name. Check the spelling after the dot.',
 ZeroDivisionError:'A number cannot be divided by zero.',
 UnboundLocalError:'This name has no value inside the function yet.',
 RecursionError:'The function keeps calling itself. Check the case that should stop it.'
};
function showError(r){
  if(r.line&&r.line<=cm.lineCount()){cm.addLineClass(r.line-1,'background','oops');cm.scrollIntoView({line:r.line-1,ch:0},60);}
  $('#report').innerHTML='<div class="note bad"><b>'+(r.line?'Line '+r.line+': ':'')+text(r.kind)+'</b><p>'+text(helpers[r.kind]||'Read the message and look at the marked line.')+'</p><code>'+text(r.error)+'</code></div>';
}
function trouble(a){
  if(a.stopped)return true;
  if(!a.slow&&!a.crash)return false;
  $('#report').innerHTML='<div class="note bad"><b>'+(a.slow?'This ran for too long':'Python stopped')+'</b><p>'+(a.slow?'Does your loop ever end? Check the value that should change each time.':text(a.crash))+'</p></div>';
  return true;
}
function blanks(){
  if(ready(cm.getValue()))return false;
  nextGap();$('#report').innerHTML='<div class="note"><b>There is still a blank</b><p>Put Python in place of the marked <code>___</code>, then run again.</p></div>';
  return true;
}
function run(){
  if(!cm||blanks())return;
  if(!cm.getValue().trim()){$('#report').innerHTML='<div class="note"><p>Write a line of Python first, such as <code>print("Hi")</code>.</p></div>';return;}
  quiet();lab.answers=[];lab.seed=Math.floor(Math.random()*1e6);
  $('#out').dataset.empty=pythonReady?'Running…':'Getting Python ready. The first time takes a little longer…';
  play();
}
// A program that asks a question is run again from the top with every answer so far, and the same dice.
async function play(){
  busy(true);
  const mine=lab,a=await askPython({mode:'run',source:cm.getValue(),answers:lab.answers,seed:lab.seed});
  if(mine!==lab||!cm)return;
  busy(false);
  if(trouble(a))return;
  const r=a.result,out=$('#out');
  out.textContent=r.out;out.scrollTop=out.scrollHeight;
  if(r.kind)return showError(r);
  if(r.ask){
    const at=lab.answers.length,cases=lab.p?.inputs||lab.cases||[];
    const tries=[...new Set(cases.map(c=>c[at]).filter(x=>x!==undefined))].slice(0,4);
    $('#tries').innerHTML=tries.length?'Try '+tries.map(t=>'<button type="button" class="chip" data-try="'+text(t)+'">'+text(t)+'</button>').join(''):'';
    $('#ask').hidden=false;$('#reply').value='';$('#reply').focus({preventScroll:true});
    return;
  }
  out.dataset.empty='The program finished without printing anything.';
  extras(r.out);
  if((lab.p||lab.drill!==null)&&!$('#report').innerHTML)$('#report').innerHTML='<p class="sub">Happy with it? Press <b>Check my code</b>.</p>';
}
function extras(out){
  const inks=out.match(/^#[0-9a-f]{6}$/gm);
  if(inks)$('#report').innerHTML='<div class="swatches">'+inks.slice(0,20).map(c=>'<i style="background:'+c+'" title="'+c+'"></i>').join('')+'</div>';
  if(lab.p?.slug==='wind-chimes'&&/\b(low|mid|high)\b/.test(out))$('#report').innerHTML='<button type="button" class="secondary" data-lab="chimes">'+icon('volume',18)+'Play pattern</button>';
}
async function chimes(){
  if(!data.sound){data.sound=true;save();renderHeader();}
  await ping(0);
  const line=$('#out').textContent.split('\n').filter(l=>/^(rest|low|mid|high)( (rest|low|mid|high))*$/.test(l)).slice(-1)[0]||'';
  line.split(' ').forEach((b,i)=>{if(b!=='rest')setTimeout(()=>ping({low:3,mid:4,high:5}[b]),320*(i+1));});
}
const shown=v=>v===''?'(nothing)':v;
async function check(){
  if(!cm||blanks())return;
  quiet();busy(true);
  $('#out').dataset.empty=pythonReady?'Checking…':'Getting Python ready. The first time takes a little longer…';
  const mine=lab,p=lab.p,k=lab.step,want=lab.drill===null?p.steps[k]:{ref:lab.ref,skill:''};
  const a=await askPython({mode:'check',source:cm.getValue(),ref:want.ref,cases:p?p.inputs:lab.cases,skill:want.skill},15000);
  if(mine!==lab||!cm)return;
  busy(false);$('#out').dataset.empty='';
  if(trouble(a))return;
  const r=a.result;
  if(r.internal){$('#report').innerHTML='<div class="note bad"><p>The check itself had a problem. Please try again.</p></div>';return;}
  const miss=r.tests.find(t=>!t.pass);
  if(miss){
    if(miss.kind){$('#out').textContent=miss.out;showError(miss);}
    else $('#report').innerHTML='<div class="note bad"><b>Not yet. Compare the two.</b>'+(miss.given.length&&/input\(/.test(want.ref)?'<p>With '+miss.given.map(g=>'<code>'+text(g)+'</code>').join(' then ')+'</p>':'')+(miss.ask?'<p>Your code asks for one answer too many.</p>':'')+'<div class="compare"><div>Should print<pre>'+text(shown(miss.want))+'</pre></div><div>Yours prints<pre>'+text(shown(miss.out))+'</pre></div></div></div>';
  }else if(r.missing){
    $('#report').innerHTML='<div class="note"><b>The output is right!</b><p>This step is about <code>'+text(r.missing)+'</code>. Use it in your code, then check again.</p></div>';
  }else if(lab.drill!==null)drillWon();else stepWon(p,k,r.tests.length);
  $('#report').scrollIntoView({block:'nearest'});
}
function stepWon(p,k,n){
  const fresh=count(p)===k;
  if(fresh){data.done[p.id]=k+1;save();renderHeader();ping(k===2?2:1);}
  const last=k===2,next=course.find(q=>q.id>p.id&&count(q)<3)||course.find(q=>count(q)<3);
  const trail=$$('.trail button');trail[k].className='won';trail[k].innerHTML=icon('check',18);if(trail[k+1])trail[k+1].disabled=false;
  $('#report').innerHTML='<div class="note good"><b>'+icon('check',20)+(last?p.name+' is built!':'Step '+(k+1)+' works!')+(fresh?' +10 XP':'')+'</b><p>'+(n>1?'It passed all '+n+' tests.':'It passed the test.')+'</p>'+
   (last?'<p><b>Make it yours.</b> '+text(p.extension)+'</p><div class="row">'+(next?link(projectRoute(next),'primary','Next: '+next.name):link('progress','primary','See my progress'))+'<button type="button" class="secondary" data-lab="remix">'+icon('playground',18)+'Remix in the playground</button></div>':
   '<button type="button" class="primary" data-lab="step-'+(k+1)+'">Next: '+text(p.steps[k+1].title)+'</button>')+'</div>';
}
function replaceCode(code,question,then=setCode){
  if(!cm.getValue().trim()||cm.getValue()===code||confirm(question))then(code);
}
async function example(){
  const p=lab.p,s=p.steps[lab.step],mine=lab,el=$('#example');
  el.innerHTML='<p class="sub">Running the finished step…</p>';busy(true);
  const a=await askPython({mode:'example',ref:s.ref,source:'',cases:p.inputs,skill:''});
  if(mine!==lab||!cm||!$('#example'))return;
  busy(false);
  const given=p.inputs[0]||[],used=(s.ref.match(/input\(/g)||[]).length;
  el.innerHTML=a.result?'<div class="sample">'+(given.length&&used?'<p class="sub">With '+given.slice(0,used).map(g=>'<code>'+text(g)+'</code>').join(' then ')+' it prints</p>':'<p class="sub">It prints'+(/random/.test(s.ref)?', for example':'')+'</p>')+'<pre>'+text(a.result.out)+'</pre></div>':a.stopped?'':'<p class="sub">Python could not run the example. Please try again.</p>';
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-try]');
  if(t&&lab){$('#reply').value=t.dataset.try;$('#ask').requestSubmit();return;}
  const el=e.target.closest('[data-lab]');if(!el||!lab)return;
  const a=el.dataset.lab;
  if(a==='run')run();
  if(a==='check')check();
  if(a==='stop'&&task){finishTask({stopped:true},true);busy(false);$('#out').dataset.empty='Stopped.';$('#report').innerHTML='<p class="sub">Stopped. Change the code and run again.</p>';}
  if(a==='gap')nextGap();
  if(a==='indent'||a==='outdent'){cm.indentSelection(a==='indent'?'add':'subtract');cm.focus();}
  if(a==='undo'){cm.undo();cm.focus();}
  if(a==='reset'){const c=lab.drill!==null?lab.start:lab.p?startCode(lab.p,lab.step):samples[0][1];replaceCode(c,'Start this code again? Your changes here will be lost.');}
  if(a==='save')download((lab.p?lab.p.slug.replaceAll('-','_'):lab.drill!==null?'practice':'playground')+'.py',cm.getValue()+'\n','text/x-python');
  if(a==='expand'){const on=document.body.classList.toggle('focus');el.setAttribute('aria-pressed',on);requestAnimationFrame(()=>cm?.refresh());}
  if(a==='example')example();
  if(a==='answer')modal('One answer','<p>There are other ways to do it. Compare this with yours.</p><pre class="answer-code">'+text(lab.p.steps[lab.step].ref)+'</pre><div class="row"><button type="button" class="primary" data-lab="take">Put it in the editor</button>'+btn('close','secondary','Keep mine')+'</div>');
  if(a==='take'){dialog.close();setCode(lab.p.steps[lab.step].ref);}
  if(a==='chimes')chimes();
  if(a==='remix'){
    const code='# '+lab.p.extension+'\n'+cm.getValue();
    if(!data.notes.play||data.notes.play===samples[0][1]||confirm('This replaces the code in your playground.')){data.notes.play=code;save();go('playground');}
  }
  if(a.startsWith('step-')){if(task)finishTask({stopped:true},true);openStep(Number(a.slice(5)));if(innerWidth<900)$('.brief').scrollIntoView();}
  practiceClick(a,el);
});
