const panel=document.getElementById('panel')
let tune=[],timers=[],reportOpen=false
function modal(title,html,wide=false,mode=''){
 if(!panel.open){clockIn('');audio.stop()}
 panel.className=(wide?'wideDialog ':'')+mode
 panel.innerHTML='<div class="modalhead"><h2 id="panelTitle">'+title+'</h2>'+button('close','','square','close','Close')+'</div><div class="content">'+html+'</div>'
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
panel.addEventListener('cancel',e=>{e.preventDefault();hideDialog()})
function hideDialog(){
 if(!panel.open)return
 timers.forEach(clearTimeout);timers=[]
 panel.close();panel.replaceChildren();clockIn(keyOf())
}
function notice(s){modal('Listen', '<p>'+esc(s)+'</p>')}
function showMap(){
 const cards=worlds.map((l,i)=>`<article><h3>World ${i+1} · ${l.title}</h3><p>${stars(student,i)} of 12 stars · Set ${student.rounds[i]%4+1}</p><div class="row">${button('world:'+i,'Start story','purple','flag')+button('practice:'+i,'Practice','white')+button('startSet:'+i,'Replay','yellow','reset')}</div></article>`).join('')
 modal('World map',`<p>Chapter 1 · Chess tactics</p>${cards}<article><h3>Boss Battle!</h3><p>Six mixed positions from all three worlds.</p><div class="row">${button('boss','Start battle','purple','star')+button('againBoss','New set','white','reset')}</div></article>
 <h3>Jump to a step · World ${world+1}</h3><div class="row">${stageNames.slice(0,9).map((s,i)=>button('chapter:'+i,s,'white')).join('')}</div>
 ${student.made.length?'<h3>My puzzles</h3><div class="row">'+student.made.map((m,i)=>button('custom:'+i,'Puzzle '+(i+1)+' · World '+(m.w+1),'yellow')).join('')+'</div>':''}
 <p>Replay rotates through four board sets and brings tricky questions back first.</p><div class="row">${button('profiles',esc(student.name),'white','user')+button('parents','For parents','white','book')+button('teacher','Teacher view','white','teach')}</div>`,true)
}
function showAudio(){
 const s=audio.settings
 modal('Sound studio',Object.entries({music:'Background music',effects:'Piece sounds & beats',voice:'Read automatically',mute:'Mute all'}).map(([k,label])=>'<div class="toggle"><b>'+label+'</b>'+button('sound:'+k,s[k]?'On':'Off',s[k]?'purple':'white')+'</div>').join('')+'<p>Each rank lifts the pitch. Every step plays a note. Two targets make a harmony. Use the speaker on the card to hear it once.</p>')
}
function showParents(){
 modal('For parents',`<h3>Chess Beats · Ages 9–18</h3>
 <p>Grades 4–12. Best for learners who already know how chess pieces move and what check means.</p>
 <h3>What your child learns</h3><p>Spot a knight fork, pin a knight to its king with a rook, and check every escape before declaring checkmate. The chapter uses simplified positions with White to move.</p>
 <h3>How it works</h3><p>Explore, predict and test on the board. Watch a slow replay, solve with help and then independently. Each world names the rule, offers 12 graded puzzles and ends with building a puzzle. Six mixed rounds follow.</p>
 <p>Use touch, a mouse or the arrow keys with Enter. Select the highlighted piece or tap a destination directly. The board shows outcomes even with sound off.</p>
 <h3>Reading companion</h3><p><a href="https://www.newinchess.com/everyone-s-first-chess-workbook" target="_blank" rel="noopener">Everyone’s First Chess Workbook</a> by Peter Giannatos progresses from board vision to tactics and combinations. Chess Beats uses its own positions and explanations.</p>
 <h3>LearnFun</h3><p>Ask about a class on WhatsApp. The button opens a draft for you to send.</p>
 <a class="btn yellow" target="_blank" rel="noopener" href="https://wa.me/918002416363?text=Hello%20LearnFun%2C%20I%20would%20like%20to%20book%20a%20demo%20chess%20class.">Book a Demo Class</a>
 <p>WhatsApp <a class="btn white" target="_blank" rel="noopener" href="https://wa.me/918002416363">+91 80024 16363</a></p>
 <p>Phone <a href="tel:+918839694312">+91 88396 94312</a> · <a href="https://learnfunlive.com" rel="noopener" target="_blank">learnfunlive.com</a></p>`,true)
}
function profileList(teacher=false){
 return '<div class="row">'+library.people.map((p,i)=>button((teacher?'report:':'person:')+i,esc(p.name),student===p?'purple':'white',student===p?'check':'user')).join('')+'</div>'
}
function showProfiles(){
 modal('Players',profileList()+'<h3>New player</h3><form id="add"><label for="player">Nickname</label><input autocomplete="off" id="player" required maxlength="24" placeholder="Your nickname"><button class="yellow">Add player</button></form><p>Profiles, puzzles and reports stay in this browser. Anyone using this browser can switch players or see the teacher view.</p>')
 document.getElementById('add').onsubmit=e=>{
  e.preventDefault();const field=document.getElementById('player'),name=field.value.trim()
  if(!name||library.people.some(p=>p.name.toLowerCase()===name.toLowerCase())){
   field.setCustomValidity('Use a new nickname.');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return
  }
  library.people.push(blank(name));switchTo(library.people.length-1)
 }
}
function switchTo(i,report=false){
 hideDialog();clockIn('');library.active=i;student=library.people[i];streak=0;queue=[];persist();resume()
 if(report)showTeacher()
}
function confirmWipe(){
 modal('Reset player?',`<p>This removes all answers, stars and saved puzzles for <strong>${esc(student.name)}</strong> on this browser.</p><div class="row">${button('teacher','Cancel','white')+button('confirmWipe','Reset this player','yellow')}</div>`)
}
function resetProfile(){library.people[library.active]=blank(student.name);switchTo(library.active,true)}
function showTeacher(){
 tick()
 const h=student.history
 let rows=''
 const analytics=worlds.map((l,w)=>{
  const score=stars(student,w),needs=revise(w),master=score===12&&needs.length===0
  const seen=h.some(r=>r.w===w&&r.status==='retry')
  const missing=needs.map(i=>'Q'+(i-4)).join(', ')
  return '<article><h3>'+l.term+' · '+score+'/12</h3><p><b>'+(master?'Mastered':seen||needs.length?'Revise':score?'In progress':'Not yet assessed')+'</b>'+(missing?' · '+missing:'')+'</p>'+(seen&&!master?'<p>Possible misconception — '+l.misread+'</p>':'')+'<p>Next practice — '+(master?'Try the mixed boss battle.':l.next)+'</p></article>'
 }).join('')
 const answers=h.filter(r=>['correct','retry','built','prediction'].includes(r.status))
 const namesOf={correct:'Solved step',retry:'Retry',hint:'Hint',built:'Built',prediction:'Prediction',explore:'Explore'}
 for(const r of h.slice().reverse()){
  const label='World '+(r.w+1)+' · '+(r.key[0]==='p'?'Q'+(r.id-4):r.key[0]==='b'?'Boss '+(+r.key.slice(1)+1):r.key[0]==='c'?'Creation '+(+r.key.slice(1)+1):stageNames[r.key.split('-')[1]])
  rows+='<tr><td>'+label+'<br>Set '+(r.version+1)+'</td><td>'+esc(r.task)+'<br><strong>'+esc(r.answer)+'</strong></td><td>'+namesOf[r.status]+'<br>'+duration(r.elapsed)+'</td></tr>'
 }
 modal('Teacher view',`<div class="noprint">${profileList(true)}<div class="row">${button('profiles','Players','white','user')+button('print','Print','yellow')+button('wipe','Reset player','white','reset')}</div></div>
 <h3>${esc(student.name)} · ${stars()}/36 stars</h3>
 <p>${answers.length} answers · ${h.filter(r=>r.status==='retry').length} retries · ${h.filter(r=>r.status==='hint').length} hints · ${duration(Object.values(student.seconds).reduce((a,b)=>a+b,0))} on task</p>
 <p>Mastery requires all 12 practice stars with no retries or hints on the latest attempt for each puzzle. Review suggestions are estimates based on the tactic missed.</p>
 ${analytics}
 <h3>Solutions and explanations</h3><div class="row">${[0,1,2,3].map(i=>button('answers:'+i,'Set '+(i+1),'purple','book')).join('')}</div>
 ${student.made.map((m,i)=>'<p>Creation '+(i+1)+' · '+m.from+' → '+m.to+'. '+proof(m)+'</p>').join('')}
 <h3>Attempt history</h3>${rows?'<p>Newest first. Time is cumulative per activity, across sets.</p><table><thead><tr><th>Activity</th><th>Prompt and answer</th><th>Result</th></tr></thead><tbody>'+rows+'</tbody></table>':'<p>Play a move or use a hint to start the log.</p>'}`,true,'teacher')
}
function answerKey(v){
 let html='<div class="row">'+button('backTeacher','Report','white','teach')+button('print','Print','yellow')+'</div>'
 for(let w=0;w<3;w++){
  html+='<h3>World '+(w+1)+' · '+worlds[w].term+'</h3><p>'+worlds[w].idea+'</p>'
  puzzles[w][v].forEach((m,i)=>{
   const stage=[0,2,4,5,6][i]??7
   const boss=i>=17?bossOrder.indexOf(w,(i-17)*3):-1
   const title=i<5?['Story and free play','Predict and watch','Together','Solo','Rule and sample creation'][i]:i<17?'Q'+(i-4)+' · '+levelName(i)+' · '+forms[i-5]:'Boss '+(boss+1)
   html+='<article><b>'+title+'</b><p>'+solution(m,stage,i,boss)+'</p><details><summary>Starting position</summary><code>'+fen(m.p)+'</code></details></article>'
  })
 }
 modal('Answer key · Set '+(v+1),html,true,'teacher')
}
function showPad(){
 const names=['E','G','A','C','D','E']
 modal('Victory jam!',tempo('dancing')+'<p>Play the six bars or press keys 1–6. Record up to 12 notes and replay your tune.</p><div id="pads">'+names.map((name,i)=>button('key:'+i,name,'pad '+(i%2?'yellow':'purple'))).join('')+'</div><p id="melody">'+(tune.map(i=>names[i]).join(' ')||'Tap a bar to begin.')+'</p><div class="row">'+(tune.length?button('tune','Play tune','yellow','play')+button('clearTune','Clear','white','reset'):'')+button('close','Continue','purple')+'</div>'+(!audio.settings.effects||audio.settings.mute?'<p>Silent mode is on. Bars still light up.</p>':''),false,'jam')
}
function flashKey(i){
 const k=panel.querySelector('[data-do="key:'+i+'"]')
 if(!k)return
 audio.key(i);k.classList.add('shine');timers.push(setTimeout(()=>k.classList.remove('shine'),210))
}
function padNote(i){
 tune.push(i);if(tune.length>12)tune.shift()
 showPad();flashKey(i);panel.querySelector('[data-do="key:'+i+'"]').focus({preventScroll:true})
}
function playTune(){timers.forEach(clearTimeout);panel.querySelectorAll('.shine').forEach(b=>b.classList.remove('shine'));timers=tune.map((v,i)=>setTimeout(()=>flashKey(v),280*i))}
