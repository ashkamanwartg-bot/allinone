'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=n=>String(n).padStart(2,'0')
const levels=['All levels','Beginner','Intermediate','Advanced']
const categories=['All projects','Games','Math','Art','Words','Tools','Simulations']
const main=$('#main'), modal=$('#pop')
const key='learnfun-python-arcade-1'
let data={stars:{},saved:[],drafts:{},last:0},volatile=false
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{volatile=true}
let toastClock,selection='All projects',level=0,find='',project=null,stage=0,cm,run,serial=0,scrollBack=0,showSaved=false,screen='',pending=null
const toast=message=>{clearTimeout(toastClock);$('#toast').textContent=message;$('#toast').classList.add('on');toastClock=setTimeout(()=>$('#toast').classList.remove('on'),2800)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{if(!volatile)toast("Storage unavailable. Download your code to keep it.");volatile=true}
 const el=$('#store');if(el)el.textContent=volatile?'This session only':'Saved on this device'
}
const points=id=>data.stars[id]||0
const complete=id=>points(id)===7
const finished=()=>course.filter(p=>complete(p.id)).length
const xp=()=>course.reduce((n,p)=>n+10*(points(p.id)&1)+15*(points(p.id)&2)+2.5*(points(p.id)&4),0)
const link=(id,s)=>'#project/'+id+(s===undefined?'':'/'+s)
const where=id=>[0,1,2].find(i=>!(points(id)&(1<<i)))??0
function nextId(){
 if(data.last&&!complete(data.last))return data.last
 return course.find(p=>!complete(p.id))?.id||1
}
function popup(title,contents){
 modal.innerHTML='<div class="dialogtitle"><h2>'+title+'</h2><button aria-label="Close" class="square" data-act="close">'+icon('close')+'</button></div>'+contents
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function head(){
 const tabs=[['projects','library','Projects'],['playground','terminal','Playground'],['progress','trophy','My progress']]
 $('#top').innerHTML='<div class="frame topbar"><a class="brand" href="#projects">'+logo+'<b>Python<span>Arcade</span></b></a><nav>'+tabs.map(([url,symbol,title])=>'<a href="#'+url+'" '+(screen===url||(screen==='project'&&url==='projects')?'aria-current="page"':'')+'>'+icon(symbol,20)+title+'</a>').join('')+'</nav><div class="right"><a class="xp" title="Experience points" href="#progress">'+pixelStar+' <span id="xp">'+xp()+' XP</span></a><button class="help" aria-label="Python guide" data-act="guide">'+icon('book',21)+' <span>Guide</span></button></div></div>'
}
function difficulty(p){
 return '<span class="level l'+p.level+'"><span class="bars"><i></i><i></i><i></i></span>'+levels[p.level]+'</span>'
}
function picture(id){ // id is a place in the picture sheets, not a project number
 const first=id<=12,cols=first?3:4,rows=first?4:6,number=first?1:2+Math.floor((id-13)/24),idx=first?id-1:(id-13)%24
 const x=idx%cols,y=Math.floor(idx/cols)
 const cropY=number===3?[0,19.9,40.2,61.1,80.5,100][y]:100*y/(rows-1)
 return '<div class="pic atlas'+number+'" style="--x:'+100*x/(cols-1)+'%;--y:'+cropY+'%" aria-hidden="true"></div>'
}
const bookMark=id=>'<button class="pin" data-act="pin" data-id="'+id+'" aria-label="Bookmark '+esc(course[id-1].name)+'" title="Save project" aria-pressed="'+data.saved.includes(id)+'">'+icon('saved',19,data.saved.includes(id))+'</button>'
function card(p){
 const progress=points(p.id),count=[1,2,4].filter(n=>progress&n).length
 return '<article class="card"><a href="'+link(p.id)+'"><div class="poster">'+picture(p.pic)+'<span class="num">#'+pad(p.id)+'</span></div><div class="caption"><h3>'+esc(p.name)+'</h3><div class="meta">'+difficulty(p)+'<span class="duration">'+icon('clock',16)+(5*p.level+5)+' min</span></div>'+(count?'<div class="status">'+(count===3?icon('check',15)+' Completed':count+' of 3 steps done')+'</div>':'')+'</div></a>'+bookMark(p.id)+'</article>'
}
function library(){
 const next=nextId()
 main.innerHTML='<section class="hero"><div class="intro"><h1>Python Arcade</h1><p>Learn Python by building '+course.length+' games, puzzles and mini projects.</p><div class="actions"><a href="'+link(next)+'" class="btn gold">'+icon('play',18,true)+(data.last?'Continue coding':'Start coding')+'</a><button class="btn milk" data-act="surprise">'+icon('dice',20)+'Surprise me</button></div></div></section>'+
 '<section class="library" aria-labelledby="library"><div class="librarytop"><h2 id="library">Project library <span id="n"></span></h2><div class="controls"><label class="search">'+icon('search',21)+'<input id="query" type="search" placeholder="Search projects..." aria-label="Search by title, number or skill" value="'+esc(find)+'"></label><label class="select">'+icon('level',18)+'<select aria-label="Difficulty" id="difficulty">'+levels.map((l,i)=>'<option value="'+i+'" '+(i===level?'selected':'')+'>'+l+'</option>').join('')+'</select>'+icon('down',16)+'</label></div></div>'+
 '<div class="filters">'+categories.map((c,i)=>'<button data-act="group" data-id="'+i+'" aria-pressed="'+(selection===c)+'">'+(i?icon(c):icon('library',17))+c+'</button>').join('')+'<button data-act="saved" aria-pressed="'+showSaved+'">'+icon('saved',17)+'Saved</button></div><div id="results" aria-live="polite"></div></section>'
 $('#query').oninput=e=>{find=e.target.value;grid()}
 $('#difficulty').onchange=e=>{level=+e.target.value;grid()}
 grid()
}
function matches(){
 const query=find.trim().toLowerCase().replace(/^#|^project\s+/,'')
 return course.filter(p=>(!level||level===p.level)&&(selection==='All projects'||selection===p.category)&&(!showSaved||data.saved.includes(p.id))&&(/^\d+$/.test(query)?p.id===+query:(p.name+' '+p.topic+' '+p.category+' '+p.desc+' '+units[p.unit-1][0]).toLowerCase().includes(query)))
}
// The whole library is shown unit by unit. Search results and filters are one plain grid.
function byUnit(list){
 if(list.length<course.length)return '<div class="grid">'+list.map(card).join('')+'</div>'
 return units.map(([name,about],i)=>'<section class="unit"><h3><span>'+(i+1)+'</span>'+name+'</h3><p>'+about+'</p><div class="grid">'+list.filter(p=>p.unit===i+1).map(card).join('')+'</div></section>').join('')
}
function grid(){
 const result=matches()
 $('#n').textContent=result.length
 $('#results').innerHTML=result.length?byUnit(result):'<section class="blank"><h3>'+(showSaved&&!data.saved.length?'No saved projects yet':'No matching projects')+'</h3><p>'+(showSaved&&!data.saved.length?'Use the bookmark on any project to save it here.':'Try another title, project number or skill.')+'</p><button class="btn milk" data-act="clear">See all projects</button></section>'
}
function progressPage(){
 const done=finished(),started=course.filter(p=>!complete(p.id)&&(points(p.id)||data.drafts[p.id+'-1']||data.drafts[p.id+'-0']||data.last===p.id))
 const earned=course.reduce((n,p)=>n+[1,2,4].filter(m=>m&points(p.id)).length,0)
 main.innerHTML='<div class="pagehead"><h1>My progress</h1><a class="btn gold" href="'+link(nextId())+'">'+icon('play',17,true)+(data.last?'Continue coding':'Start coding')+'</a></div><section class="panel stats"><div><h2>'+done+' of '+course.length+' projects</h2><p>'+earned+' of '+course.length*3+' steps finished · '+xp()+' XP</p><progress value="'+earned+'" max="'+course.length*3+'"></progress></div>'+picture(83)+'</section>'+
 '<section class="panel"><h2>My project map</h2><p>Earn 10 XP for exploring, 30 for passing the code checks and 10 for the quiz. Complete all three to turn a square green.</p><div class="map">'+course.map(p=>'<a class="'+(complete(p.id)?'done':points(p.id)?'part':'')+'" title="'+esc(p.name)+'" href="'+link(p.id)+'" aria-label="'+esc(p.name)+(complete(p.id)?' complete':points(p.id)?' in progress':'')+'">'+pad(p.id)+'</a>').join('')+'</div></section>'+
 (started.length?'<h2>In progress</h2><div class="grid">'+started.map(card).join('')+'</div>':'')+
 '<section class="panel"><h2>Topic progress</h2><div class="topics">'+categories.slice(1).map(c=>{const group=course.filter(p=>p.category===c);const n=group.filter(p=>complete(p.id)).length;return '<div><b>'+c+'</b> · '+n+' / '+group.length+'<progress value="'+n+'" max="'+group.length+'"></progress></div>'}).join('')+'</div></section><p>'+(volatile?'Progress is temporary in this browser.':'Your code and progress stay in this browser on this device.')+'</p>'
}
const hello='name = input("Choose a nickname: ")\nprint("Hello,", name)\nfor i in range(1, 4):\n    print("*" * i)\n'
const steps=['Explore','Code challenge','Quick quiz']
function stepTabs(){
 if(!project)return
 $('#steps').innerHTML=steps.map((s,i)=>'<a class="'+(stage===i?'active':'')+'" '+(stage===i?'aria-current="step"':'')+' href="'+link(project.id,i)+'"><span class="'+(points(project.id)&1<<i?'passed':'')+'">'+(points(project.id)&1<<i?icon('check',16):i+1)+'</span>'+s+'</a>').join('')
}
function earn(bit){
 if(!project||points(project.id)&bit)return
 data.stars[project.id]=points(project.id)|bit
 save();stepTabs();$('#xp').textContent=xp()+' XP'
 toast(complete(project.id)?'Project complete!  +'+(bit===2?30:10)+' XP':'Step complete!  +'+(bit===2?30:10)+' XP')
}
function nextButton(){
 if(!project)return ''
 let idx=where(project.id),all=complete(project.id)
 return '<a class="btn gold" href="'+(all?(finished()===course.length?'#progress':link(nextId())):link(project.id,idx))+'">'+(all?(finished()===course.length?'See progress':'Next project'):steps[idx])+'</a>'
}
function quiz(p){
 let order=[[1,3,2],[2,1,3],[3,2,1],[2,3,1],[1,2,3],[3,1,2]][(p.id*17+Math.floor(p.id/5))%6]
 return '<section class="panel quiz"><div class="eyebrow">Quick quiz · 10 XP</div><h2>'+esc(p.quiz[0])+'</h2><div id="answers">'+order.map((n,i)=>'<button data-act="answer" data-id="'+n+'"><b>'+'ABC'[i]+'</b>'+esc(p.quiz[n])+'</button>').join('')+'</div><div id="quizResult" role="status"></div><hr><h3>Remix idea</h3><p>'+esc(p.bonus)+'</p><button class="btn milk" data-act="remix">'+icon('terminal')+'Try in playground</button></section>'
}
function lab(p){
 let desc='',heading=''
 if(p){
  data.last=p.id;save()
  heading='<div class="crumb"><a href="#projects">Projects</a> / #'+pad(p.id)+' · Unit '+p.unit+', '+units[p.unit-1][0]+'</div><div class="titleRow"><h1>'+esc(p.name)+'</h1>'+bookMark(p.id)+difficulty(p)+'</div><div id="steps"></div>'
  let goal=!stage?'<div class="eyebrow">Explore · 10 XP</div><h2>'+esc(p.topic)+'</h2><p>'+esc(p.desc)+'</p><p>Press <b>Run</b> and answer in the console, or use <b>Run example</b> to try these inputs.</p><p class="example">'+p.tests[0].input.map(x=>'<code>'+esc(x)+'</code>').join(' ')+'</p><button data-act="demo" class="btn milk">'+icon('play',16)+'Run example</button><button class="text" data-act="trace">Step through example</button>':
  '<div class="eyebrow">Code challenge · 30 XP</div><h2>Fill the gaps</h2><p>Replace each <code>___</code> in the editor. Then press <b>Check code</b> to try three tests.</p><p>'+esc(p.task)+'</p><button class="btn milk" data-act="blank">'+icon('code')+'Find a gap</button><details><summary>Need a hint?</summary><p>'+esc(p.hint)+'</p></details><button class="text" data-act="solution">View solution</button>'
  desc='<aside class="panel instructions">'+picture(p.pic)+'<div class="inset">'+goal+'</div></aside>'
 }else heading='<div class="pagehead"><h1>Playground</h1><button class="btn milk" data-act="examples">'+icon('book')+'Examples</button></div>'
 main.innerHTML=heading+(stage===2?quiz(p):'<div class="work '+(!p?'free':'')+'">'+desc+'<div class="desk"><section class="editor"><div class="toolbar"><b>'+icon('code')+' '+(p?'project_'+pad(p.id):'playground')+'.py</b><div><button data-act="reset" class="square" aria-label="Reset code" title="Reset code">'+icon('reset')+'</button><button data-act="download" class="square" aria-label="Download Python file" title="Download Python file">'+icon('download')+'</button><button data-act="run" class="btn gold">'+icon('play',15,true)+'Run</button>'+(stage===1?'<button data-act="check" class="btn mint">'+icon('check')+'Check code</button>':'')+'</div></div><textarea id="editor" aria-label="Python code"></textarea><div class="under"><span id="store">'+(volatile?'This session only':'Saved on this device')+'</span><span>Ctrl + Enter to run</span></div></section>'+
 '<section class="console"><div class="consoleHead"><b>'+icon('terminal')+'Console</b><span id="runStatus">Ready</span><button class="text" data-act="stop" hidden>'+icon('stop',12,true)+'Stop</button>'+'</div><div id="live" aria-live="polite"><pre id="out">Your output will appear here.</pre><form id="prompt" hidden><input id="reply" aria-label="Program input" placeholder="Type here..." autocomplete="off"><button class="btn mint">Send</button></form><div id="result"></div></div></section></div></div>')
 if(p)stepTabs()
 if(stage===2)return
 const id=draftKey()
 $('#editor').value=data.drafts[id]??defaultCode()
 cm=CodeMirror.fromTextArea($('#editor'),{mode:'python',lineNumbers:true,indentUnit:4,tabSize:4,lineWrapping:true,autoCloseBrackets:true,matchBrackets:true,screenReaderLabel:'Python editor',extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    '),'Shift-Tab':c=>c.indentSelection('subtract'),'Ctrl-Enter':()=>execute('run'),'Cmd-Enter':()=>execute('run'),Esc:()=>$('#reply:not([hidden])')?.focus()}})
 cm.on('change',()=>{data.drafts[id]=cm.getValue();save();mark();if(run)cancel();$('#result').innerHTML='';$('#runStatus').textContent='Ready'})
 mark()
 $('#prompt').onsubmit=e=>{e.preventDefault();if(!run)return;let value=$('#reply').value;$('#reply').value='';$('#prompt').hidden=true;append(value+'\n');$('#runStatus').textContent='Running';run.answer(value)}
}

