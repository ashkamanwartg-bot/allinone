import {name,fmt,eq,cmp,parse,combine,total,lcm,count,gcd,working,mixed} from './math.js'
import {read,save,valid,offline,addMiss,due} from './progress.js'
import {audio,init,update,speak,ring,verdict,loop,quiet} from './audio.js'
import {lesson,deck,make,solution} from '../data/ch06.js'
import {bars,tray,slider,alignment,drag} from '../tools/bar.js'
import {storyImage} from '../tools/story.js'
import {icon,brand,stage,watts,dot} from '../tools/art.js'
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop')
const titles=['Try it','Predict','Find out','Name it','Watch one','Together','With the tool','On your own','Practice','Make one','Review','My tour']
const pad=()=>({parts:[],nums:[],digits:[],value:'',ticks:4,mark:6,position:0,tries:0,why:-1,choice:-1,phase:0})
function fresh(prior){return {version:1,step:0,index:0,qs:deck(),pad:pad(),records:prior?.records?.slice(-250)||[],misses:prior?.misses||[],creation:prior?.creation||null,clean:true,dates:prior?.dates||[]}}
let liveSession=location.hash==='#class',s=read(liveSession?'class':'',valid),home=true,focusMode=liveSession,playing=false,auto,begin=Date.now(),prompt='',speech='',lock=0,previous=null
const P=()=>s.pad
const persist=()=>{if(s)save(liveSession?'class':'',s)}
function classBoard(){
 const options=titles.slice(0,10).map((title,i)=>btn('jump',title,'','data-i="'+i+'"')).join('')
 const rounds=lesson.rounds.map((item,i)=>btn('roundJump',(i+1)+' · '+item,'','data-i="'+i+'"')).join('')
 openModal('Live class', '<p>Jump to a fresh activity. Your student’s Play progress stays separate.</p><div class="links">'+options+'</div><h3>Practice rounds</h3><div class="links">'+rounds+'</div><p>'+btn('leave','End live class','main')+'</p>')
}
function historyMark(k,index,replace=false){
 history[replace?'replaceState':'pushState']({lesson:true,k,index,liveSession},'',liveSession?'#class':'#lesson')
}
const btn=(id,html,c='',more='')=>`<button type="button" class="${c}" data-do="${id}" ${more}>${html}</button>`
const ib=(id,ic,label)=>btn(id,icon(ic),'square',`title="${label}" aria-label="${label}"`)
const cta=(txt,ic='next')=>btn('go',txt+icon(ic),'main')
const controls=()=>ib('mute',audio.mute?'off':'on',audio.mute?'Turn sound on':'Mute sound')+ib('mix','mix','Sound settings')
const base=[[1,2],[1,3]],watch=[[1,4],[2,3]],together=[[2,5],[1,2]],guided=[[5,6],[1,4]],alone=[[3,8],[1,6]]
const palette=[[1,2],[1,3],[1,4],[1,6],[1,8],[1,12],[2,3],[3,8],[5,12]]
const placed=(pair,p)=>pair.filter((_,i)=>p.nums.includes(i))
const combo=(pair,d)=>pair.map(f=>[count(f,d),d])
const meter=(n=0)=>`<div class="progress" aria-label="Step ${n+1} of 11">${titles.slice(0,11).map((_,j)=>`<i class="${j<n?'done':j===n?'now':''}"></i>`).join('')}</div>`
function startScreen(){
 if(liveSession){liveSession=false;s=read('',valid)}
 home=true;focusMode=false;document.body.className='home'
 const cont=s?(s.step===11?'My tour':'Continue'):'Play'
 app.innerHTML=`<header>${brand}<nav>${controls()}</nav></header><section class="poster"><div class="headline"><div class="ticket">GRADE 5 <span>★</span> FRACTIONS</div><h1 aria-label="Soundcheck"><span>SOUND</span><span>CHECK</span></h1><h2>${lesson.title}</h2><div class="launch">${btn('start',icon('play')+cont,'main play')}${btn('live',icon('live')+'Live class','live')}</div>${s?`<p class="resume">${titles[s.step]} ${s.step===8?' • Round '+(Math.floor(s.index/5)+1):''} ${btn('restart','Start over','under')}</p>`:''}</div>${stage()}</section><footer><span>${icon('drum')} Drum bar</span><span>LESSON 6.5</span></footer>`
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)window.gsap?.from('.heroAmp',{y:-18,duration:.5,ease:'bounce.out'})
}
function openModal(label,body){
 pop.innerHTML=`<div class="modalHead"><h2>${label}</h2>${ib('close','close','Close')}</div>${body}`
 if(!pop.open)pop.showModal()
}
function settings(){
 openModal('Sound desk',`<p>${btn('mute',icon(audio.mute?'off':'on')+(audio.mute?'Turn sound on':'Mute all'))}</p>`+['beat','fx','voice'].map((k,i)=>`<label class="vol">${['Beat','Effects','Voice'][i]} <input type="range" min="0" max="100" value="${Math.round(audio[k]*100)}" data-mix="${k}"></label>`).join('')+`<p>${window.speechSynthesis?'Read aloud uses this device’s voice.':'Read aloud is unavailable in this browser.'}</p><p>Progress and creations stay in this browser. ${offline?'Storage is unavailable. Keep this tab open.':''}</p>`)
}
function task(a,b,kind='type',text='Enter the total.'){
 const d=lcm(a[1],b[1])
 return {a,b,kind,d,key:name(a)+'+'+name(b),answer:combine(a,b),prompt:text,why:`Count ${count(a,d)} and ${count(b,d)} equal pieces. Each is 1/${d} of a bar.`}
}
function question(){
 if((s.step===6||s.step===7)&&s.replacement)return s.replacement
 if(s.step===8)return s.qs[s.index]
 if(s.step===10)return s.review
 if(s.step===6)return task(...guided,'build','Fit both blocks. How many bars do they fill?')
 if(s.step===7)return task(...alone,'type','Add these without the bar.')
 if(s.step===5){
 const q=task(...together),p=P(),i=p.phase
 q.prompt=['Set the fewest equal parts that fit both blocks.','How many tenths fill the first block?','How many tenths fill the second block?','Add the two counts. Give the total as a fraction.'][i]
 q.answer=[[q.d,1],[count(q.a,q.d),1],[count(q.b,q.d),1],q.answer][i]
 q.why=[`${q.d} is the first positive multiple of 5 and 2.`,'Each fifth becomes two tenths. Two fifths make four tenths.','Half of ten equal parts is five. ',q.why][i];return q
 }
}
const input=(label='Your answer')=>`<label class="entry"><span class="sr">${label}</span><input id="answer" aria-label="${label}" autocomplete="off" maxlength="15" placeholder="${label}" value="${P().value}" inputmode="text"><button type="button" data-do="slash" aria-label="Insert fraction bar">⁄</button></label>`
function choices(texts,key){return `<div class="choices">${texts.map((v,i)=>btn(key,fmt(v),P()[key]===i?'selected':'',`aria-pressed="${P()[key]===i}" data-i="${i}"`)).join('')}</div>`}
function tools(pair,d,colors,options={}){
 return bars(pair,d,{colors,...options})+slider('ticks',d,2,options.max||12,'Equal parts',d)
}
function currentPair(){
 const p=P(),q=question()
 return s.step<=3?base:s.step===4?watch:q?[q.a,q.b]:p.parts
}
const buildQuestion=q=>['build','line','match','digit'].includes(q.kind)
function visual(){
 const p=P(),k=s.step,i=p.phase,d=p.ticks,q=question(),pair=currentPair()

 let a='',b='',t='',go='Next',char='watts',main='go',other='',talk='',ex=''
 if(k===0){
 t='Drag or tap both blocks into one bar.'
 a=tray(base,base.map((_,j)=>p.nums.includes(j)))+bars(placed(base,p),0,{colors:[...p.nums].sort()})
 talk='Drum first. Shaker next. Can we squeeze both in?'
 if(p.nums.length===2){t='Do both sounds fit in one bar?';b=choices(['Yes, with room left','No, they spill over'],'choice');go='Check'}else go=''
 }else if(k===1){
 t='Mark how much of the bar you think is full.'
 a=bars(base,0,{marker:p.mark/12})+slider('mark',p.mark,0,12,'My guess',name([p.mark,12]))
 char='dot';talk='I got 2/5. I added both tops and both bottoms.'
 if(p.committed){
 t='Compare Dot’s strip with the first block.'
 a=bars(base,0,{marker:p.mark/12})+'<div class="compare">Dot’s guess</div>'+bars([[2,5]],5,{colors:[2]})
 talk='My strip is shorter than the drum alone. What did I miss?'
 go='Test the guess'
 }else go='Lock my guess'
 }else if(k===2){
 t=i?'Now find a second way. Try 12 equal parts.':'Find the first tick count that fits both edges.'
 a=tools(base,d)+alignment(base,d)
 talk=d===4?'The drum ends on a mark. The shaker misses.':d===6||d===12?`Both edges fit! Count ${count(base[0],d)} and ${count(base[1],d)} parts.`:'Look for two diamonds. Each one means an edge fits.'
 go=i?'See the rule':'Check the edges'
 }else if(k===3){
 t=['Cut both blocks into pieces of the same size.','Give each block its new name.','Now count the pieces.'][i]
 const labels=combo(base,6)
 a=bars(base,6,{lit:i})+`<div class="equation">${i<2?`<span class="${i?'sea':'red'}">${fmt(name(base[i])+' = '+name(labels[i]))}</span>`:eq(labels)+' = '+fmt(name(total(base)))}</div>`
 talk=i===0?'The drum stays the same length. Each half now has three pieces.':i===1?'One third spans two of the same pieces.':'The bottom number names the size. The top counts how many.'
 go=i===2?'Watch Watts':'Next part'
 }else if(k===4){
 t=['Start with a quarter and two thirds.','Split each bar into twelfths.','Count the three pieces and the eight pieces.','Eleven twelfths fit. One space is empty.'][i]
 a=bars(pair,i?12:0)+`<div class="equation">${eq(i>=2?combo(pair,12):pair)}${i===3?fmt(' = '+name(total(pair))):''}</div>`
 talk=['Will the total pass one whole?','Twelve is a multiple of both four and three.','Both lengths stay the same when the ticks change.','That last space is my favorite rest.'][i]
 other=(i?ib('prevFrame','back','Previous step'):'')+ib('auto',auto?'pause':'play',auto?'Pause':'Play steps')+ib('replay','reset','Replay from start')
 go=i===3?'Your turn':'Step '+(i+2)+' of 4'
 }else if(k===9){
 const z=total(p.parts)
 t='Fill one bar with three different fractions.'
 a=bars(p.parts,24,{loop:true})+tray(palette,p.parts,true)
 b=`<div class="smallEq">${p.parts.map(f=>fmt(name(f))).join(' + ')||'Choose three sounds'}</div>`
 talk='Keep one whole in view. Use the gap to choose the next part.'
 other=ib('undo','back','Remove last block')+ib('clear','reset','Clear bar')
 if(p.parts.length===3&&!cmp(z,[1,1]))other+=btn('loop',icon(playing?'pause':'play')+(playing?'Stop':'Loop'))
 go='Save my beat'
 }else if(k===11){
 t='Your rhythm is on the tour!'
 a=bars(s.creation,24,{loop:true})+`<div class="equation">${s.creation.map(f=>fmt(name(f))).join(' + ')} = 1</div>`
 talk='Three different parts. One full bar. The crowd wants an encore.'
 other=btn('loop',icon(playing?'pause':'play')+(playing?'Stop':'Play my beat'))
 go='Fresh replay'
 }else{
 const {kind}=q,build=kind==='build',missing=kind==='missing',line=kind==='line',digit=kind==='digit',dotQ=kind==='dot',review=kind==='equivalent'
 const open=k===5||k===6||k===8&&s.index<5||p.tool||build
 t=q.prompt;ex=missing?name(q.a)+' + blank = '+name(total(pair)):name(q.a)+' + '+name(q.b)
 if(review)ex=name(q.a)+' = blank over '+q.d
 if(digit)ex=''
 if(dotQ)char='dot'
 let symbols=review?fmt(name(q.a)+' = □/'+q.d):missing?fmt(name(q.a)+' + □ = '+name(total(pair))):eq(pair)
 if(k===5&&i>0)symbols=fmt((i>=2?count(pair[0],10):'□')+'/10 + '+(i>=3?count(pair[1],10):'□')+'/10')
 if(digit){
 const digits=pair.flat().sort((a,b)=>a-b),u=p.digits
 symbols=fmtDigits(u)
 a=`<div class="equation big">${symbols}</div><div class="tray">${digits.map(n=>btn('digit',n,'square',`data-i="${n}" ${u.includes(n)?'disabled':''}`)).join('')}${ib('erase','back','Remove a digit')}</div>`
 if(p.tool)a+=`<p>Use the two smallest digits on top. Which top benefits more from a larger bottom?</p>`+bars([[1,Math.max(...digits)]],Math.max(...digits))
 }else if(kind==='match'&&!p.tool){
 a=pair.map((f,j)=>bars([f],f[1],{hide:true,colors:[j]})).join('');ex='Read the shaded lengths on the bars.'
 }else{
 a=`<div class="equation ${!open&&!line?'big':''}">${symbols}</div>`
 if(k===5)a+=i?bars(pair,10,{lit:i-1}):tools(pair,d)+alignment(pair,d)
 else if(line){
 a+=bars(p.tool?pair:[],q.d,{line:true,rows:2,marker:p.position/q.d})+slider('position',p.position,0,2*q.d,'Marker',name([p.position,q.d]))
 }else if(open){
 const placedParts=build?placed(pair,p):missing?[q.a]:review?[q.a]:pair
 if(build)a+=tray(pair,pair.map((_,j)=>p.nums.includes(j)))
 const dv=p.tool||review||p.ok?q.d:d
 const canZoom=q.d>16&&dv===q.d, enlarged=canZoom&&p.zoom
 const drawing=bars(placedParts,dv,{colors:build?[...p.nums].sort():undefined,rows:cmp(total(pair),[1,1])>0&&!review?2:1,marker:missing?count(total(pair),1):undefined})
 a+=enlarged?'<div class="scrollTicks" role="region" aria-label="Enlarged ticks, scroll sideways to see the entire bar" tabindex="0">'+drawing+'</div>':drawing
 if(!review&&!p.tool&&!p.ok)a+=slider('ticks',dv,2,Math.max(12,q.d),'Equal parts',dv)
 if(placedParts.length===2&&dv===q.d&&p.tool)a+='<div class="smallEq">'+eq(combo(pair,dv))+'</div>'
 if(canZoom)a+=`<div class="zoom">${btn('zoom',enlarged?'Full bar':'Magnify ticks')}</div>`
 }else if(q.story!==undefined&&!missing)a+=storyImage(q)
 else if(dotQ)a+=`<div class="miniArt">${dot()}</div>`
 }
 if(dotQ)b=choices(['Add the bottoms','Count equal-size pieces'],'why')
 if(!line&&!digit&&!(k===5&&i===0))b+=input(review||kind==='step'||k===5&&i<3?'How many parts?':'Your answer')
 go='Check'
 if(!p.tool&&(!open||build||kind==='match'))other=btn('hint',icon('help')+'Show tool','soft')
 if(k===5)talk=['Both fifths and halves must fit.','Count the first block’s spaces.','Now count the shaker’s spaces.','Keep the same size pieces.'][i]
 }
 if(p.ok){go='Next';other='';if(k>=6&&k<=8&&q&&q.kind!=='step'&&!p.round&&!p.tool&&!buildQuestion(q))a+='<div class="smallEq">'+fmt(name(q.a)+' + '+name(q.b)+' = '+mixed(total([q.a,q.b])))+'</div>'}
 if(p.tries>=3&&!p.ok)other+=btn('solution','See steps','soft')
 if(p.round){
 t='Round '+(Math.floor(s.index/5)+1)+' complete!'
 a=`<div class="endAmp">${watts('dancing')}</div><h2>${lesson.rounds[Math.floor(s.index/5)]}</h2>`;talk='Your place is saved. Ready for the next track?'
 b='';other=btn('leave','Take a break')+(s.index===4&&s.clean?btn('skip','Skip to round 3'):'');go=s.index===19?'Make a beat':'Next round'
 }
 prompt=t;speech=t+' '+(ex&&!p.round?ex:'')+' '+talk
 return {t,a,b,talk,go,char,other}
}
function fmtDigits(u){return [0,2].map(i=>`<span class="frac"><b>${u[i]||'□'}</b><b>${u[i+1]||'□'}</b></span>`).join(' + ')}
function draw(animate=false){
 if(home){startScreen();return}
 const k=s.step,p=P(),v=visual(),from=document.activeElement,at=from?.dataset.range
 const label=k===8?'Round '+(1+Math.floor(s.index/5))+' • '+(s.index%5+1)+' of 5':(k===11?'Saved':(k+1)+' of 11')
 document.body.className='lesson'+(focusMode?' focus':'')
 const buddy=v.char==='dot'?dot():watts(p.ok?'dancing':p.tries?'encouraging':k===2?'thinking':k===11?'pleased':'talking')
 app.innerHTML=`<header><nav>${ib('leave','home','Home')}${liveSession?btn('classBoard',icon('live')+'Class','classbtn'):''}${k&&k<11?ib('back','back','Go back'):''}<b>${titles[k]}</b></nav>${meter(k)}<nav><span class="count">${label}</span>${controls()}${ib('focus',focusMode?'exit':'focus',focusMode?'Exit focus':'Focus mode')}</nav></header>
 <section class="lessonBody">
 <div class="board"><div class="strip"><span>${icon('drum')} Drum bar</span><span>${k===8?lesson.rounds[Math.floor(s.index/5)]:'LESSON 6.5'}</span></div>
 <div class="display">${v.a}</div></div>
 <aside><div class="question"><h1 tabindex="-1">${fmt(v.t)}</h1>${window.speechSynthesis&&!audio.mute?ib('say','on','Read or replay question'):''}</div>
 ${v.talk&&!p.msg?`<div class="speech"><div>${buddy}</div><p>${fmt(v.talk)}</p></div>`:''}
 ${!p.ok?v.b:''}
 <div id="feedback" role="status" class="${p.ok?'positive':''}">${fmt(p.msg||'')}</div>
 <div class="actions">${v.other}</div>${v.go?cta(v.go,p.ok?'next':v.go.startsWith('Check')?'check':'next'):''}
 </aside></section>${offline?'<div class="warn">Progress held in this tab only</div>':''}`
 if(at)document.querySelector('[data-range="'+at+'"]')?.focus({preventScroll:true})
 else if(animate){$('h1').focus({preventScroll:true});if(!matchMedia('(prefers-reduced-motion:reduce)').matches)window.gsap?.from('.display',{opacity:0,y:8,duration:.19})}
 else if(from?.dataset.do){let match=[...app.querySelectorAll('button')].find(el=>el.dataset.do===from.dataset.do&&el.dataset.i===from.dataset.i&&el.dataset.k===from.dataset.k);if(match&&keyboard)match.focus({preventScroll:true});else if(keyboard)$('h1').focus({preventScroll:true})}
 if(p.msg)$('#announce').textContent=$('#feedback').innerText
 persist()
}
function stop(){clearInterval(auto);auto=null;playing=false;quiet()}
function goStep(k,index=s.index,record=true){
 stop();previous=null
 if(record&&k!==s.step&&k!==11)historyMark(k,index)
 if(s.step!==k)s.replacement=null;s.step=k;s.index=index;s.pad=pad();begin=Date.now()
 if(k===1&&s.guess!=null)s.pad.mark=s.guess
 if(k===10&&!s.review){
 let r=due(s.misses)
 s.review=r?.q||{...task([3,4],[0,1]),kind:'equivalent',prompt:'Quick review. How many eighths equal three quarters?',d:8,answer:[count([3,4],8),1],why:'Each quarter splits into two eighths.',key:'rename'}
 }
 draw(true)
}
function restart(){s=fresh(s);home=false;historyMark(0,0,true);goStep(0,0,false)}
function enter(live){
 liveSession=live;s=live?fresh():(s||fresh());focusMode=live;home=false;historyMark(s.step,s.index);begin=Date.now();draw(true)
}
function leave(){stop();persist();history.replaceState(null,'',location.pathname+location.search);startScreen()}
window.addEventListener('popstate',e=>{
 stop();if(pop.open)pop.close()
 if(e.state?.lesson&&liveSession!==!!e.state.liveSession){
 liveSession=!!e.state.liveSession;focusMode=liveSession;s=read(liveSession?'class':'',valid)
 }
 if(!e.state?.lesson||!s||e.state.k>=10&&!s.creation){startScreen();return}
 home=false;goStep(e.state.k,e.state.index,false)
})
function feedback(msg,ok=false){
 const p=P()
 p.msg=msg;p.ok=ok
 if(ok||s.step>=5){verdict(ok);if(!ok){p.tries++;if(p.tries>=2){p.tool=true;if(s.step===5&&p.phase===0)p.ticks=10;if(question()?.kind==='build')p.nums=[0,1]}}}
 draw()
}
function proceed(){
 const k=s.step,p=P(),q=question()
 if(p.round){if(s.index===19)goStep(9);else goStep(8,s.index+1);return}
 if(p.ok){
 if(k===5&&p.phase<3){s.pad={...pad(),phase:p.phase+1,ticks:10};draw(true);return}
 if(k===8){if(s.index%5===4){s.pad={...pad(),round:true};draw(true)}else goStep(8,s.index+1);return}
 if(k===10){let r=s.misses.find(m=>m.q.key===q.key&&m.q.kind===q.kind);if(r)r.stage++;s.dates.push(Date.now());s.review=null;goStep(11);return}
 goStep(k+1,k===7?0:s.index);return
 }
 if(k===0){
 if(p.choice!==0)return feedback(p.choice<0?'Pick one answer.':'Look at the empty space after the shaker. A spill would cross the end of the bar.')
 return feedback('Both fit. There is even a little silence left.',true)
 }
 if(k===1&&!p.committed){p.committed=true;s.guess=p.mark;draw();return}
 if(k===2){
 if(p.ticks!==(p.phase?12:6))return feedback(p.ticks===12?'Both fit. Find a smaller shared split first.':p.ticks===6?'Keep the lengths. Double the number of spaces.':'Look for a tick under the join and the end. Try a number that both 2 and 3 divide into.')
 if(!p.phase){p.phase=1;p.msg='';draw();return}
 return feedback('Same total! 5/6 and 10/12 end at the same point.',true)
 }
 if((k===3&&p.phase<2)||(k===4&&p.phase<3)){p.phase++;if(k===4&&p.phase===3)stop();if(k===3)ring(p.phase);draw(true);return}
 if(k===9){
 if(p.parts.length!==3||cmp(total(p.parts),[1,1]))return feedback(p.parts.length!==3?'Place three different blocks.':cmp(total(p.parts),[1,1])>0?'The beat spills past one bar. Swap a long block for a shorter one.':'There is still a gap. Swap a short block for a longer one.')
 s.creation=p.parts;goStep(10);return
 }
 if(k===11){restart();return}
 if(!q){goStep(k+1);return}
 const {a,b,d,kind,answer}=q,first=k===5&&p.phase===0
 let value=p.value.trim(),f=parse(value)
 if(first)f=[p.ticks,1]
 if(kind==='build'&&p.nums.length!==2){p.msg='Place both blocks before checking.';draw();return}
 if(kind==='line')f=[p.position,d]
 if(kind==='digit'){
 if(p.digits.length!==4){p.msg='Tap all four digits to fill the boxes.';draw();return}
 f=total([p.digits.slice(0,2),p.digits.slice(2)])
 }
 if(!f||kind==='dot'&&p.why<0){p.msg=!f?value?'Use a number or a fraction with a positive bottom number.':'Enter a number. Use the slash key for a fraction.':'Pick the reason that explains your total.';draw();return}
 const correct=!cmp(f,answer)&&(kind!=='dot'||p.why===1)
 let msg=q.why,mis='',z=combine(a,b),sumTops=a[0]+b[0],fake=[sumTops,a[1]+b[1]]
 if(!correct){
 const guess=name(f)
 if(first)msg=p.ticks%5===0?'The fifths fit, but the half ends between ticks.':'The fifths need a multiple of five. Look at the first edge.'
 else if(kind==='equivalent'||kind==='step'||k===5&&p.phase<3)msg=`That counts ${guess} pieces. Count spaces in the highlighted length, starting at zero.`
 else if(kind==='digit')msg=`You made ${mixed(reduceForDisplay(f))}. Put small digits on top and give the larger top the larger bottom.`
 else if(kind==='dot'&&!cmp(f,answer))msg='The amount fits. Check your reason. Did the equal pieces change size when you joined them?'
 else if(kind==='missing')msg=`With ${guess}, the two blocks reach ${name(combine(a,f))}. Compare that with ${name(z)}.`
 else if(!cmp(f,fake)){mis='Adds denominators';msg=`${guess} is shorter than the longer block alone. Use pieces of the same size.`}
 else if(!cmp(f,[sumTops,d])){mis='Keeps old counts';msg=`${guess} uses the new pieces with the old counts. Recount the spaces inside each block.`}
 else if(z[0]>z[1]&&!cmp(f,[z[0]%z[1],z[1]])){mis='Drops a whole';msg='You counted the tail. Put the full first bar back.'}
 else msg=`${guess} ${cmp(f,z)<0?'stops short of':'goes past'} the end of the two blocks. Count spaces of size 1/${d}.`
 if(k===8&&s.index<5)s.clean=false
 if(k>=6&&k<10)addMiss(s.misses,q)
 }else if(f[1]>1&&gcd(...f)>1&&kind!=='line')msg='Right amount! Can you simplify it? Divide both numbers by '+gcd(...f)+' to get '+name(reduceForDisplay(f))+'.'
 else if(kind==='digit')msg=`${name(answer)} is the minimum. The larger top gets the larger bottom.`
 s.records.push({key:q.key,step:k,prompt:q.prompt,response:value||name(f),correct,mis:mis||(!correct?msg:''),hint:!!p.tool,solution:!!p.shown,elapsed:Date.now()-begin,at:Date.now()})
 if(s.records.length>400)s.records.shift()
 feedback(msg,correct)
}
function reduceForDisplay(f){return total([f])}
function move(n){
 const p=P();if(playing)stop();p.msg='';p.ok=false;p.choice=-1
 if(s.step===9){
 if(p.parts.some(f=>!cmp(f,palette[n])))p.msg='Use a different length for each sound.'
 else if(p.parts.length>=3)p.msg='Remove the last part before choosing another.'
 else{p.parts.push(palette[n]);ring(p.parts.length-1)}
 }else if(p.nums.includes(n))p.nums=p.nums.filter(i=>i!==n)
 else{p.nums.push(n);ring(n*2)}
 draw()
}
function range(k,n,rerender=true){
 const p=P();p[k]=n;p.msg='';p.ok=false
 const pair=currentPair()
 if(k==='ticks'){
 const first=Number.isInteger(count(pair[0],n)),end=Number.isInteger(count(total(pair),n))
 if(first)ring(0);if(end)ring(2)
 }
 if(rerender)draw()
 else{
 const v=visual(),dst=$('.display'),before=dst.querySelector('.slide'),tmp=document.createElement('div');tmp.innerHTML=v.a
 const after=tmp.querySelector('.slide')
 if(after&&before){
 before.querySelector('output').innerHTML=after.querySelector('output').innerHTML
 const m=dst.querySelector('.measures');m?.replaceWith(tmp.querySelector('.measures'))
 if(tmp.querySelector('.aligned'))dst.querySelector('.aligned')?.replaceWith(tmp.querySelector('.aligned'))
 if($('.speech p'))$('.speech p').innerHTML=fmt(v.talk)
 }
 persist()
 }
}
function act(b){
 let id=b.dataset.do,i=Number(b.dataset.i),p=s?.pad
 if(id==='close'){pop.close();return}
 if(id==='mix'){settings();return}
 if(id==='mute'){audio.mute=!audio.mute;update();if(audio.mute)playing=false;else init();draw();if(pop.open)settings();return}
 if(id==='start'||id==='live'){enter(id==='live');return}
 if(id==='restart'){openModal('Start a new run?',`<p>Keep your saved beat and begin with fresh questions.</p>${btn('yes','Start over','main')}`);return}
 if(id==='yes'){pop.close();restart();return}
 if(id==='classBoard'){stop();draw();classBoard();return}
 if(id==='jump'||id==='roundJump'){pop.close();if(id==='roundJump'||i===8){s.qs=deck();s.clean=true}goStep(id==='jump'?i:8,id==='jump'?0:5*i);return}
 if(id==='leave'){if(pop.open)pop.close();leave();return}
 if(id==='focus'){focusMode=!focusMode;draw();return}
 if(id==='say'){speak(speech);return}
 if(id==='back'){if(s.step===8&&s.index>0)goStep(8,s.index-1);else goStep(s.step-1,s.step===9?19:0);return}
 if(id==='go'){if(performance.now()<lock)return;lock=performance.now()+275;proceed();return}
 if(id==='piece'){move(i);return}
 if(id==='choice'||id==='why'){p[id]=i;p.msg=''}
 if(id==='adjust'){const r=$('[data-range="'+b.dataset.k+'"]');range(b.dataset.k,Math.min(+r.max,Math.max(+r.min,+r.value+i)));return}
 if(id==='slash'){const el=$('#answer');el.setRangeText('/',el.selectionStart,el.selectionEnd,'end');p.value=el.value;el.focus();persist();return}
 if(id==='prevFrame'){stop();p.phase=Math.max(0,p.phase-1)}
 if(id==='replay'||id==='auto'){
 if(id==='auto'&&auto)stop()
 else{stop();if(p.phase===3||id==='replay')p.phase=0;auto=setInterval(()=>{p.phase++;if(p.phase===3)stop();draw(true)},3500)}
 }
 if(id==='hint'){p.tool=true;if(question()?.kind==='build')p.nums=[0,1];p.msg=''}
 if(id==='zoom')p.zoom=!p.zoom
 if(id==='digit'){p.digits.push(i);p.msg=''}
 if(id==='erase'){p.digits.pop();p.msg=''}
 if(id==='skip'){goStep(8,10);return}
 if(id==='clear'||id==='undo'){stop();p.msg='';if(id==='clear')p.parts=[];else p.parts.pop()}
 if(id==='loop'){
 playing=!playing
 loop(s.step===9?p.parts:s.creation,v=>{let el=$('.needle');if(el)el.style.left=v*100+'%'})
 }
 if(id==='solution'){
 const q=question();p.shown=true;persist()
 const steps=s.step===9?['Start with one half.','Add one third.','The remaining gap is one sixth.']:q.kind==='equivalent' ?['Split each original piece in two.',name(q.a)+' = '+count(q.a,q.d)+'/'+q.d+'.']:solution(q)
 openModal('One step at a time','<ol>'+steps.map(t=>'<li>'+fmt(t)+'</li>').join('')+'</ol>'+btn('close','Keep trying')+([6,7,8,10].includes(s.step)?btn('similar','New numbers','main'):''))
 return
 }
 if(id==='similar'){
 const q=question();pop.close()
 let q2=make(s.step===8?s.index:s.step===6?0:5,q.key)
 if(s.step===8)s.qs[s.index]=q2
 else if(s.step===10){let n=q.a[0]===1?3:1;s.review={...task([n,5],[0,1]),kind:'equivalent',d:10,answer:[count([n,5],10),1],key:'rename',prompt:'How many tenths match the fraction?',why:'Split each fifth into two tenths.'}}
 else s.replacement=q2
 s.pad=pad();s.pad.alt=1;begin=Date.now()
 }
 draw()
}
let keyboard=false
document.addEventListener('pointerdown',()=>{keyboard=false;init()})
document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled){init();act(b)}})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.dataset.mix){audio[el.dataset.mix]=el.value/100;update()}
 if(el.dataset.range)range(el.dataset.range,+el.value,false)
 if(el.id==='answer'){el.value=el.value.replace(/[^0-9./ ⁄]/g,'');P().value=el.value;persist()}
})
document.addEventListener('change',e=>{if(e.target.dataset.range)draw()})
document.addEventListener('keydown',e=>{
 keyboard=true
 if(e.key==='Escape'&&focusMode&&!pop.open){focusMode=false;draw()}
 if(e.key==='Enter'&&e.target.id==='answer'){e.preventDefault();$('[data-do="go"]')?.click()}
})
drag(app,move)
window.addEventListener('pagehide',()=>{persist();stop()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();persist()}else if(!home)draw()})
if(s&&(location.hash==='#lesson'||location.hash==='#class')){home=false;draw()}else startScreen()
