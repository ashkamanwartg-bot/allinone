// Each frame describes a value, an operation and its consequence.
// Older projects retain their stored drafts and step identifiers.
const diagrams = {
  robot:['"Hello!"~print( )~Hello!', 'Hello!~edit the text~I am Bolt!', 'line one~another print~two lines'],
  dice:['roll~store 6~⚅','1 to 6~pick a roll~⚂ or ⚄?','⚂ + ⚃~3 + 4~7'],
  turtle:['start →~90 steps~────▶','east →~right 90°~south ↓','one side~repeat × 4~□','choose ink~trace 4 sides~🟪'],
  treasure:['ask~type red~door = red','red door~check ==~Gold!','blue door~else~Try again!'],
  rocket:['start 1~stop before 6~1 2 3 4 5','start 5~step −1~5 4 3 2 1','5 → 1~leave loop~Liftoff!'],
  pet:['pet = Mochi~greet pet~Hello Mochi','2 snacks~use one~1 left','play~Purr!~2 left'],
  fortune:['Yes, No~add Maybe~3 answers','0, 1, 2~index 2~Maybe','ask~random pick~Yes?'],
  heart:['red ink~size 18~●','lift pen~5 positions~● ● ● ● ●','0 0 1 0 0~dot at 2~♡'],
  quiz:['BANANA~lowercase~banana','1 point~2 legs ✓~2 points','score = 2~full score~Gold medal!'],
  alien:['power 4~double it~8 damage','shield 12~minus 6~6 left','12 → 8 → 4~stop at 0~Clear!'],
  rainbow:['6 inks~use shade~6 sides','i = 6~6 % 6~0 again','turn 59~59 × 3~177 steps'],
  castle:['rooms~tower~a key','garden~no match~Empty','tower~key found~Escape!']
};
for(const project of projects.slice(0,12)){
  project.steps.forEach((s,i)=>s.diagram=diagrams[project.id][i].split('~'));
}

function diagram() {
  return `<div class="flow">${step.diagram.map((token,i)=>`<div class="frame">
    <span>${i+1}</span><strong>${visualToken(token)}</strong></div>${i<2?icon('right',17):''}`).join('')}</div>`;
}
function visualToken(token) {
  if(token==='□' || token==='🟪') return '<i class="token-square" role="img" aria-label="Square"></i>';
  if(token==='☆')return pixel('star',38);
  if(token==='♡')return icon('heart',36);
  if(token==='⚅')return '<span class="token-die" aria-label="six">⚅</span>';
  if(token==='●')return '<i class="token-dot" role="img" aria-label="Red dot"></i>';
  if(token==='● ● ● ● ●')return '<i class="token-dots" role="img" aria-label="Five red dots"></i>';
  return escapeText(token);
}
function editLine(s) {
  const seed=s.example.split('\n');
  return s.solution.split('\n').findIndex((v,i)=>v!==seed[i]);
}
function visualSteps() {
  return `${diagram()}
    <p class="predict">${current.group==='Art'?'Picture the path, then try it.':'Predict the result, then run your code.'}</p>
    <button class="trace" data-studio="walk">${icon('play',14)}See the example</button>`;
}
const demoAnswers = {
  treasure:[['red'],['red'],['blue']], pet:[[],[],['play']],
  fortune:[[],[],['Can cats dance?']], quiz:[['BANANA'],['banana','2'],['banana','2']],
  castle:[[],['garden'],['hall','tower']]
};
function showVisualGuide() {
  if(job) return;
  const s=step;
  const example=s.solution.split('\n');
  const changed=Math.max(0,editLine(s));
  const codeWindow = example.slice(Math.max(0,changed-1),changed+2).map((line,i)=>
    `<span class="${i+Math.max(0,changed-1)===changed?'focus-line':''}">${colorCode(line)}</span>`).join('');
  showDialog('Visual guide', `<div class="walkthrough">
    <h3>${s.title}</h3>${diagram()}
    <p>${markup(s.hint)}</p>
    <pre class="example">${codeWindow}</pre>
    <div class="replay"><canvas width="800" height="520" aria-label="Example drawing" hidden></canvas>
      <pre class="transcript">Running the example…</pre>
      <div class="trace-bar" hidden><button class="icon-btn" aria-label="Previous move">${icon('back',16)}</button>
        <input aria-label="Example move" type="range" min="1" value="1" step="1"><button class="icon-btn" aria-label="Next move">${icon('right',16)}</button></div>
      <small></small>
    </div>
    <button class="btn primary" data-action="close">Try it yourself ${icon('code',17)}</button></div>`);
  const replies=[...(demoAnswers[current.id]?.[record.index]||[])];
  const transcript=$('.transcript'), canvas=$('.walkthrough canvas');
  const steps=[];
  const model=runPython(s.solution,(type,data)=>{
    if(!transcript.isConnected) return;
    if(type==='print' && data.trim()) steps.push(data.trim());
    if(type==='input') {
      const answer=replies.shift() || '';
      steps.push(data+' '+answer);
      model.answer(answer);
    }
    if(type==='error')transcript.textContent=data;
    if(type!=='done') return;
    const moves=data.map((cmd,i)=>[cmd,i]).filter(([[cmd]])=>['forward','backward','circle','dot','goto'].includes(cmd));
    const count=moves.length||steps.length;
    const slider=$('.trace-bar input'), [prev,next]=$('.trace-bar').querySelectorAll('button');
    slider.max=count;
    slider.value=count;
    function show() {
      const n=Number(slider.value);
      if(moves.length){
        const [cmd,i]=moves[n-1];
        canvas.hidden=false;
        transcript.hidden=true;
        paint(canvas,data,n===count?data.length:i+1);
        $('.replay small').textContent=`Move ${n} of ${count} · ${cmd[0]}(${cmd.slice(1).join(', ')})`;
      } else {
        transcript.textContent=steps.slice(0,n).join('\n');
        $('.replay small').textContent=`Example output · ${n} of ${count}`;
      }
      prev.disabled=n===1;
      next.disabled=n===count;
    }
    $('.trace-bar').hidden=count<2;
    slider.oninput=show;
    prev.onclick=()=>{slider.stepDown();show();};
    next.onclick=()=>{slider.stepUp();show();};
    show();
  });
  const closed = () => { if (modal.open) return; modal.removeEventListener('close',closed); model.stop(); };
  modal.addEventListener('close',closed);
}
