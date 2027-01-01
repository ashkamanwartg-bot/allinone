function draftKey(){return project?project.id+'-'+stage:'free'}
function defaultCode(){return !project?hello:stage?project.start:project.code}
function mark(){
 cm.getAllMarks().filter(m=>m.isGap).forEach(m=>m.clear())
 if(stage===1)for(const m of cm.getValue().matchAll(/___/g)){
   let highlight=cm.markText(cm.posFromIndex(m.index),cm.posFromIndex(m.index+3),{className:'gap'})
   highlight.isGap=true
 }
}
function blank(){
 const at=cm.getValue().indexOf('___')
 if(at<0)return toast('All gaps filled. Try Check code.')
 cm.focus()
 cm.setSelection(cm.posFromIndex(at),cm.posFromIndex(at+3))
}
function append(chunk){
 const el=$('#out')
 el.append(document.createTextNode(chunk))
 el.scrollTop=el.scrollHeight
}
function cancel(){
 serial++
 run?.stop();run=null
 if($('#runStatus')){
  $('#runStatus').textContent='Stopped'
  $('#prompt').hidden=true;$('[data-act=stop]').hidden=true
 }
}
const helpful=error=>{
 if(/Indentation|indented/.test(error))return 'Indent the lines inside a loop or condition by four spaces.'
 if(/SyntaxError/.test(error))return 'Check the punctuation on this line and just above it. Look for a missing quote, bracket or colon.'
 if(/NameError/.test(error))return 'Check the spelling and capitalization of each name. Give it a value before using it.'
 if(/ValueError/.test(error))return 'Try the sample inputs. When a whole number is needed, use digits only.'
 if(/IndexError/.test(error))return 'Positions start at zero. Check that the position is smaller than the length.'
 if(/TypeError/.test(error))return 'Check your data types. input() gives text, and int() converts number text to an integer.'
 if(/ZeroDivision/.test(error))return 'The number after /, // or % cannot be zero.'
 return 'Check the highlighted location and try a smaller input.'
}
function runError(r){
 const msg=r.error||'No output'
 if(r.line&&r.line<=cm.lineCount()){
   cm.setCursor(r.line-1,0);cm.scrollIntoView({line:r.line-1,ch:0},60)
 }
 $('#runStatus').textContent='Try again'
 $('#result').innerHTML='<div class="issue">'+esc(msg)+'</div><p>'+helpful(msg)+'</p>'
}
async function execute(mode){
 if(!cm)return
 cancel()
 const token=serial,source=cm.getValue(),p=project,out=$('#out'),result=$('#result'),state=$('#runStatus'),stop=$('[data-act=stop]')
 out.textContent='';result.innerHTML='';$('#reply').value=''
 if(!source.trim()){state.textContent='Ready';append('Write a line of Python first. Try print("Hello!")');return}
 if(stage===1&&source.includes('___')){state.textContent='Gap found';append('Replace the highlighted underscores with Python before you run.');blank();return}
 const focusConsole=()=>{$('.console').scrollIntoView({block:'nearest'})}
 state.textContent='Running';stop.hidden=false
 if(innerWidth<850)focusConsole()
 const stream=m=>{
    if(token!==serial)return
    if(m.chunk!==undefined)append(m.chunk)
    if(m.ask!==undefined){
     state.textContent='Waiting for input';append(m.ask);$('#prompt').hidden=false;$('#reply').focus({preventScroll:true});focusConsole()
    }
 }
 let tests=mode==='check'?p.tests:[mode==='demo'?p.tests[0]:null]
 for(const [idx,test] of tests.entries()){
   if(mode==='check')state.textContent='Checking '+(idx+1)+' of 3'
   run=runCode(source,test?.input,stream)
   let r=await run.result
   if(token!==serial||r.stopped)return
   run=null
   if(r.error){stop.hidden=true;runError(r);focusConsole();return}
   if(mode==='check'){
     const passed=!r.remaining&&test.output===r.output
     append((passed?'Passed':'Try again')+'  ·  Test '+(idx+1)+'  ·  '+test.input.join(' / ')+'\n')
     if(!passed){
       stop.hidden=true;state.textContent='Try again'
       result.innerHTML='<div class="issue">'+(r.remaining?'Read all of the inputs.':'Compare the two outputs.')+'</div><div class="compare"><div>Expected<pre>'+esc(test.output||'(empty)')+'</pre></div><div>Yours<pre>'+esc(r.output||'(empty)')+'</pre></div></div>'
       focusConsole();return
     }
   }else if(mode==='demo')append('Example input · '+test.input.join(' / ')+'\n\n'+r.output)
 }
 stop.hidden=true;state.textContent='Finished'
 if(!out.textContent)out.textContent='No output. Try print() to show a value.'
 if(p&&(!stage||mode==='check')){
   earn(stage===0?1:2)
   result.innerHTML='<div class="success">'+icon('check')+(mode==='check'?'All three tests passed!':'Exploration complete')+'</div>'+nextButton()
 }else if(stage===1)result.innerHTML='<button class="btn mint" data-act="check">Check code</button>'
 focusConsole()
}
const examples=[
 ['Your first program','print("Hello, arcade!")','print sends a value to the console. Quotes mark a piece of text.'],
 ['Variables and numbers','score = 8\nscore += 2\nprint(score)','A variable gives a value a name. += adds to the old value.'],
 ['Ask a question','fruit = input("Fruit: ")\nprint("I like", fruit)','input waits for text. Use int(input("Number: ")) to read a whole number.'],
 ['Choose a path','n = int(input("Number: "))\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")','% finds a remainder. == compares values. Indent the lines inside each branch by four spaces.'],
 ['Repeat with a loop','for n in range(1, 6):\n    print("*" * n)','range stops before its last number. Multiplying text makes copies.'],
 ['Lists and positions','pets = ["cat", "owl"]\npets.append("duck")\nprint(pets[0], len(pets))','A list keeps items in order. Index 0 is the first item. len counts them.'],
 ['Dictionaries','colors = {"sun":"gold", "sky":"blue"}\nprint(colors["sky"])','A dictionary links keys with values. Look up a key using brackets.'],
 ['Make a function','def double(n):\n    return n * 2\nprint(double(6))','def names a reusable set of instructions. return sends back the answer.'],
 ['Random dice','import random\nprint(random.randint(1, 6))','A module gives you extra tools. Run this a few times and watch what changes.']
]
function guide(quick){
 popup(quick?'Playground examples':'Python field guide',(quick?'':'<p>New to Python? Run the first program below, then try <a href="#project/1">Robot Greeter</a>. The six units go from easy to hard, but you can start anywhere.</p><ol><li><b>Explore</b> the working code. Type your answers into the console or run the example.</li><li><b>Code challenge</b> gives you a separate copy. Replace the gaps and check all three tests.</li><li><b>Quick quiz</b> checks the idea. Then try the remix or pick another project.</li></ol>')+
 examples.map(([title,code,ex],i)=>'<details '+(!i?'open':'')+'><summary>'+title+'</summary><p>'+esc(ex)+'</p><pre class="sample">'+esc(code)+'</pre><button class="btn mint" data-act="sample" data-id="'+i+'">Try in playground</button></details>').join('')+
 '<p>Search by #number, title or topic. Use the bookmark to save a project. Progress is kept separately for each browser and device.</p>')
}
function replaceConfirm(title,desc,code,fn,txt='Replace code'){
 pending=fn
 popup(title,'<p>'+desc+'</p><pre class="sample">'+esc(code)+'</pre><div class="actions"><button class="btn gold" data-act="accept">'+txt+'</button><button class="btn milk" data-act="close">Cancel</button></div>')
}
function sendFree(code){
 const use=()=>{data.drafts.free=code;save();modal.close();if(screen==='playground'){cm.setValue(code);cm.clearHistory()}else location.hash='playground'}
 if(data.drafts.free&&data.drafts.free!==hello&&data.drafts.free!==code)replaceConfirm('Change playground code?','This will replace your current playground draft.',code,use)
 else use()
}
function download(){
 const blob=new Blob([cm.getValue()+'\n'],{type:'text/plain;charset=utf-8'})
 const a=document.createElement('a');a.download=project?'project_'+pad(project.id)+'.py':'playground.py';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button[data-act]'),a=e.target.closest('a[href^="#"]')
 if(a){
   modal.close()
   if(a.classList.contains('brand')){find='';selection=categories[0];level=0;showSaved=false;scrollBack=0;if(screen==='projects'){library();scrollTo(0,0)}}
 }
 if(!target)return
 let action=target.dataset.act,id=+target.dataset.id
 if(action==='pin'){
   let on=!data.saved.includes(id)
   data.saved=on?[...data.saved,id]:data.saved.filter(n=>n!==id);save()
   target.setAttribute('aria-pressed',on);target.innerHTML=icon('saved',19,on)
   toast(on?'Project saved':'Bookmark removed')
   if(screen==='projects'&&showSaved)grid()
   return
 }
 if(['group','saved','clear'].includes(action)){
   if(action==='clear'){find='';level=0;selection=categories[0];showSaved=false;library();return}
   if(action==='group'){selection=categories[id];if(id===0)showSaved=false}
   else showSaved=!showSaved
   $$('[data-act=group]').forEach(b=>b.setAttribute('aria-pressed',categories[b.dataset.id]===selection))
   $('[data-act=saved]').setAttribute('aria-pressed',showSaved)
   grid();return
 }
 if(action==='answer'){
   if(id===1){earn(4);$$('#answers button').forEach(b=>b.disabled=true);target.classList.add('correct');$('#quizResult').innerHTML='<div class="success">'+icon('check')+'Correct!</div><p>'+esc(project.hint)+'</p>'+nextButton()}
   else{target.disabled=true;target.classList.add('wrong');$('#quizResult').innerHTML='<p>Try again. '+esc(project.hint)+'</p>'}
   return
 }
 if(action==='surprise'){const options=matches().length?matches():course;location.hash=link(options[Math.floor(Math.random()*options.length)].id)}
 if(action==='guide'||action==='examples')guide(action==='examples')
 if(action==='close')modal.close()
 if(action==='about')popup('About Python Arcade','<p>Python Arcade is a free set of '+course.length+' small Python projects from LearnFun. Each one has a working program to explore, a code challenge with three tests, and a quick quiz. The projects, lessons and pictures were made for this arcade. Some are well-known puzzles that coders everywhere enjoy, such as prime numbers and the Game of Life.</p><p>The editor runs a browser subset of Python 3 using Skulpt. Try math, random, string and collections. Desktop files, graphics windows, operating system functions and installing packages are unavailable. Only run code you understand.</p><p>The editor uses CodeMirror 5. Typefaces include Nunito, Fredoka and Lilita One. Third-party license notices are included with the app.</p><button class="text" data-act="licenses">License notices</button>')
 if(action==='licenses')popup('License notices','<pre class="legal">'+esc(typeof notices==='string'?notices:'See the included license files.')+'</pre>')
 if(action==='sample')sendFree(examples[id][1])
 if(action==='remix')sendFree('# '+project.bonus+'\n'+(data.drafts[project.id+'-0']??project.code))
 if(action==='solution')replaceConfirm('One solution','Compare this with your attempt. Loading the solution replaces your challenge draft.',project.code,()=>cm.setValue(project.code),'Load solution')
 if(action==='reset')replaceConfirm('Reset this editor?','Your saved progress stays in place. This draft will return to the starting code.',defaultCode(),()=>cm.setValue(defaultCode()),'Reset code')
 if(action==='accept'){modal.close();pending?.();pending=null}
 if(action==='blank')blank()
 if(action==='stop')cancel()
 if(action==='download')download()
 if(['run','check','demo'].includes(action))execute(action)
})
function route(){
 if(screen==='projects')scrollBack=window.scrollY
 const previous=screen
 modal.close();cancel()
 if(cm){cm.toTextArea();cm=null}
 let [page,num,part]=location.hash.slice(1).split('/')
 project=page==='project'&&course[Number(num)-1]||null
 screen=project?'project':['playground','progress'].includes(page)?page:'projects'
 stage=project?(['0','1','2'].includes(part)?Number(part):where(project.id)):0
 head()
 document.title=(project?.name||({projects:'Python Arcade',progress:'My progress',playground:'Playground'})[screen])+' · LearnFun'
 main.className='frame '+screen
 if(screen==='projects')library()
 else if(screen==='progress')progressPage()
 else lab(project)
 window.scrollTo(0,screen==='projects'&&previous==='project'?scrollBack:0)
 if(cm)requestAnimationFrame(()=>cm?.refresh())
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
route()
