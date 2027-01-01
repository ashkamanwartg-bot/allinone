let stepTimer
function lineTip(text){
 const t=text.trim()
 if(!t)return 'The example is finished. Compare the final values with the output.'
 if(t.includes('input('))return 'Read the next sample answer'+(t.includes('int(')?' and turn it into a whole number.':'.')
 if(t.startsWith('print('))return 'Send the value inside the parentheses to the console.'
 if(t.startsWith('for '))return 'Look for another item in the sequence. If there is one, run the indented block again.'
 if(t.startsWith('while '))return 'Repeat the indented block while the test is true.'
 if(t.startsWith('if ')||t.startsWith('elif '))return 'Check the condition. Only run the indented block if the test is true.'
 if(t.startsWith('return '))return 'Send the answer back to the line that called the function.'
 if(t.startsWith('def '))return 'Define a reusable function. Its body waits until the function is called.'
 if(t.startsWith('class '))return 'Start a blueprint for objects of the same kind.'
 if(t.startsWith('import '))return 'Load a collection of useful Python tools.'
 if(t.startsWith('break'))return 'Leave this loop immediately.'
 if(t.startsWith('continue'))return 'Skip the rest of this turn and start the next one.'
 if(t.includes('.append('))return 'Add one new item to the end of the list.'
 if(t.includes('.add('))return 'Put this item into a set. A set only keeps one copy.'
 if(t.includes(' += '))return 'Add the value on the right to what is already stored.'
 if(t.includes(' -= '))return 'Subtract the value on the right and store the result.'
 if(t.includes(' *= '))return 'Multiply the current value by the amount on the right.'
 if(t.includes(' = '))return 'Work out the right side, then store the result in '+t.split(' = ')[0]+'.'
 return 'Follow the highlighted instruction, then check what changes.'
}
function showTrace(p){
 clearInterval(stepTimer);stepTimer=null
 const frames=traces[p.id-1],lines=p.code.split('\n'),last=frames.length-1,sample=p.tests[0]
 let index=0
 modal.classList.add('walk')
 popup(esc(p.name)+' · Step through','<p class="tracehelp">Follow the original example with input <b>'+esc(sample.input.join(' / '))+'</b>. The blue line runs next. Your edits stay in the editor.</p><div class="tracebody"><div id="listing">'+lines.map((s,i)=>'<div><i>'+(i+1)+'</i><span>'+esc(s)+'</span></div>').join('')+'</div><section><b>Variables</b><div id="values"></div><b>Output</b><pre id="log"></pre></section></div><p id="tip" aria-live="polite"></p><div class="scrub"><input type="range" min="0" max="'+last+'" value="0" aria-label="Example position"><b id="stepsleft"></b></div><div class="tracebuttons"><button class="btn milk" id="prev">Back</button><button class="btn milk" id="auto">Play</button><button class="btn gold" id="forward">Next line</button></div>')
 const slider=$('.scrub input')
 function pause(){clearInterval(stepTimer);stepTimer=null;$('#auto').textContent='Play'}
 function go(i){
    index=Math.max(0,Math.min(last,i))
    let [line,vars,len]=frames[index],before=index?frames[index-1][1]:{}
    slider.value=index;$('#stepsleft').textContent=(index+1)+' / '+frames.length
    $('#prev').disabled=index===0
    $('#forward').textContent=index===last?'Restart':'Next line'
    $('#tip').textContent=lineTip(lines[line-1]||'')
    const list=$('#listing')
    list.querySelector('.lit')?.classList.remove('lit')
    if(line){
       let live=list.children[line-1];live.classList.add('lit')
       if(live.offsetTop<list.scrollTop||live.offsetTop+live.clientHeight>list.scrollTop+list.clientHeight)list.scrollTop=live.offsetTop-list.clientHeight/2
    }else pause()
    $('#values').innerHTML=Object.keys(vars).map(k=>'<div class="'+(vars[k]!==before[k]?'changed':'')+'"><b>'+esc(k)+'</b> = '+esc(vars[k])+'</div>').join('')||'<span>Nothing stored yet</span>'
    const log=$('#log')
    log.textContent=sample.output.slice(0,len)||'No output yet';log.scrollTop=log.scrollHeight
 }
 $('#prev').onclick=()=>{pause();go(index-1)}
 $('#forward').onclick=()=>{pause();go(index===last?0:index+1)}
 $('#auto').onclick=()=>{if(stepTimer)return pause();if(index===last)go(0);$('#auto').textContent='Pause';stepTimer=setInterval(()=>go(index+1),780)}
 slider.oninput=()=>{pause();go(+slider.value)}
 const closed=()=>{if(modal.open)return;modal.removeEventListener('close',closed);clearInterval(stepTimer);stepTimer=null;modal.classList.remove('walk')};modal.addEventListener('close',closed)
 go(0)
}
document.addEventListener('click',e=>{if(e.target.closest('[data-act=trace]'))showTrace(project)})
