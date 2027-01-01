'use strict';
let current, step, record, job;
const demos = {
  Welcome: 'print("Hello, world!")\n\nfor n in range(1, 6):\n    print("*" * n)',
  'Tiny chat': 'hero = input("Pick a hero name: ")\nprint("Welcome to the team,", hero)',
  'Silly names': 'import random\nfirst = ["Flying", "Lucky", "Dancing"]\nlast = ["Otter", "Wizard", "Pickle"]\nprint(random.choice(first), random.choice(last))',
  'Turtle star': 'from turtle import *\ncolor("blueviolet")\npensize(5)\nfor point in range(5):\n    forward(140)\n    right(144)',
  Blank: ''
};

function openStudio(project) {
  current = project;
  step = null;
  if (project) {
    record = state.work[project.id] ||= { solved:0, index:0, drafts:{}, start:{} };
    state.recent = project.id;
    step = project.steps[record.index];
    record.start[record.index] ??= step.example;
    record.drafts[record.index] ??= record.start[record.index];
    save();
  } else {
    state.scratch ??= demos.Welcome;
  }
  const back = `<a href="${onPath?'#path/'+stageOf(project.id):'#projects'}" class="icon-btn" aria-label="${onPath?'Back to the path':'Back to projects'}">${icon('back')}</a>`;
  main.innerHTML = `<div class="studio">
    <div class="heading">${back}
    ${project ? `<div class="cover" style="${artStyle(project)}"></div><h1>${project.name}</h1>${badge(project)}
      <div class="steps">${project.steps.map((s, i) =>
        `<button data-studio="step-${i}" aria-label="Step ${i + 1}. ${s.title}" title="${s.title}" class="${record.solved > i ? 'solved' : ''}"
        ${i === record.index ? 'aria-current="step"' : ''} ${i > record.solved ? 'disabled' : ''}>${record.solved > i && i !== record.index ? icon('check',18) : i+1}</button>`).join('')}</div>` :
      `<h1>Playground</h1><div class="tools"><button class="btn" data-studio="examples">${icon('book')}Examples</button><button class="btn" data-studio="reference">${icon('help')}Python tips</button></div>`}
    </div>
    ${step ? `<section class="instruction">
      <div><div class="eyebrow">Step ${record.index+1} of ${project.steps.length}</div>
      <h2>${step.title}</h2><p>${markup(step.goal)}</p></div>
      <div class="tools"><button class="btn" data-studio="hint">${icon('hint')}Hint</button><button class="btn" data-studio="solution">${icon('eye')}Solution</button></div>
      <div id="tip" hidden>${icon('hint')}<p>${markup(step.hint)}</p></div>
    </section>` : ''}
    <div class="panels">
      <section class="panel editor">
        <div class="panel-head"><h2>${icon('code',22)}main.py</h2>
          ${step && editLine(step)>=0 ? `<button class="jump" data-studio="jump" title="Find the line to edit">Line ${editLine(step)+1} ${icon('down',14)}</button>`:''}
          <button data-studio="download" aria-label="Download Python file" title="Download Python file">${icon('download')}</button>
          <button data-studio="reset" aria-label="Reset code" title="Reset code">${icon('reset')}</button>
        </div>
        <div class="codearea"><pre aria-hidden="true" id="gutter"></pre><div class="source">
          <pre id="highlight" aria-hidden="true"></pre><textarea wrap="off" autocapitalize="off" spellcheck="false" autocomplete="off" autocorrect="off" maxlength="35000" id="code" aria-label="Python code" aria-keyshortcuts="Control+Enter Meta+Enter"></textarea>
        </div></div>
        <div class="run-row"><button class="indent" data-studio="indent" title="Insert four spaces">Indent</button><button class="indent" data-studio="outdent" title="Remove up to four spaces">Outdent</button>
        <button class="btn primary" id="run" data-studio="run" title="Run code (Ctrl + Enter)">${icon('play',18)}Run code</button></div>
      </section>
      <section class="panel result" aria-labelledby="out-title">
        <div class="panel-head"><h2 id="out-title">${icon('terminal',21)}Output</h2>${step?'<button class="see-guide" data-studio="walk">'+icon('book',18)+'Visual guide</button>':''}<span class="run-state" role="status">Ready</span></div>
        <div class="console">
          <div id="welcome-out" class="${step?'preview':''}">${step?visualSteps():pixel('snake',90)+'<p>Press <b>Run code</b> to see<br>what happens here.</p>'}</div>
          <div id="visual" aria-hidden="true" hidden></div><pre id="prints"></pre>
          <form id="question" hidden><label for="answer"></label><div><input id="answer" maxlength="180" autocomplete="off" autocapitalize="off"><button class="btn purple" type="submit">Send ${icon('right',16)}</button></div></form>
          <canvas width="800" height="520" aria-label="Your turtle drawing" role="img" hidden></canvas>
        </div>
        <div class="feedback" role="status" hidden></div>
      </section>
    </div>
    <div class="studio-foot"><span>${icon('code',17)}Python 3 • Skulpt</span><button data-studio="reference">Python tips</button></div>
  </div>`;
  const area = $('#code');
  area.value = step ? record.drafts[record.index] : state.scratch;
  area.oninput = () => {
    if (job) endRun();
    saveCode();
    resetOutput();
  };
  area.onscroll = syncEditor;
  area.onkeydown = event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      if (!job) execute();
    } else if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      const line = area.value.slice(0,area.selectionStart).split('\n').at(-1);
      insert('\n' + line.match(/^\s*/)[0] + (line.trimEnd().endsWith(':') ? '    ' : ''));
    }
  };
  $('#question').onsubmit = event => {
    event.preventDefault();
    if (!job) return;
    const value = $('#answer').value;
    $('#question').hidden = true;
    $('#prints').textContent += $('#question label').textContent + ' ' + value + '\n';
    $('.run-state').textContent = 'Running…';
    job.answers.push(value);
    job.answer(value);
  };
  highlight();
  if (step && area.value===step.example) focusLine(false);
  resetOutput();
}
function focusLine(select) {
  const area=$('#code'), lines=area.value.split('\n');
  const n=Math.min(lines.length-1,Math.max(0,editLine(step)));
  if (select) {
    const pos=lines.slice(0,n).reduce((offset,line)=>offset+line.length+1,0);
    area.focus();
    area.setSelectionRange(pos,pos+lines[n].length);
  }
  const lineHeight=parseFloat(getComputedStyle(area).lineHeight);
  area.scrollTop=Math.max(0,(n+1)*lineHeight - area.clientHeight*.65);
  syncEditor();
}
function insert(text) {
  const area = $('#code');
  area.focus({preventScroll:true});
  if (!document.execCommand('insertText',false,text)) {
    area.setRangeText(text, area.selectionStart,area.selectionEnd,'end');
    area.dispatchEvent(new Event('input'));
  }
}
function saveCode() {
  const code = $('#code').value;
  if (step) record.drafts[record.index] = code;
  else state.scratch = code;
  highlight();
  save();
}
function syncEditor() {
  const a = $('#code');
  $('#gutter').scrollTop = a.scrollTop;
  $('#highlight').scrollTop = a.scrollTop;
  $('#highlight').scrollLeft = a.scrollLeft;
}
function colorCode(code) {
  const re = /#[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b(?:if|for|else|while|break|in|def|pass|return|import|from|as|elif|and|or|not|True|False|None|print|input|range|str|int|len|float|color|forward|right|left|goto|penup|dot)\b|\b\d+(?:\.\d+)?\b/g;
  let pos = 0, html = '';
  for (const match of code.matchAll(re)) {
    const token = match[0];
    const type = token[0] === '#' ? 'comment' : /^["']/.test(token) ? 'str' : /^\d/.test(token) ? 'num' :
      /^(print|input|range|str|int|len|float|color|forward|right|left|goto|penup|dot)$/.test(token) ? 'fn' : 'kw';
    html += escapeText(code.slice(pos,match.index)) + `<span class="${type}">${escapeText(token)}</span>`;
    pos = match.index + token.length;
  }
  return html + escapeText(code.slice(pos));
}
function highlight() {
  const code = $('#code').value;
  const focus=step?editLine(step):-1;
  $('#gutter').innerHTML = code.split('\n').map((_,i) => i===focus ? `<b>${i+1}</b>` : i+1).join('\n') + '\n ';
  $('#highlight').innerHTML = colorCode(code) + '\n ';
  syncEditor();
}
function feedback(style, message, actions='') {
  const node = $('.feedback');
  node.hidden = false;
  node.className = 'feedback ' + style;
  node.innerHTML = `<div>${message}</div>${actions}`;
}
function nextButton() {
  return playButton()+`<button class="btn purple" data-studio="next">${record.index === current.steps.length-1 ? 'Finish project' : 'Next step'} ${icon('right',17)}</button>`;
}
function resetOutput() {
  $('#prints').textContent = '';
  $('#visual').hidden = true;
  $('.console').classList.remove('illustrated');
  $('canvas').hidden = $('#question').hidden = $('.feedback').hidden = true;
  $('#welcome-out').hidden = false;
  $('.run-state').textContent = 'Ready';
  if (step && record.solved > record.index) feedback('success', 'Step completed', nextButton());
}
// Pair the actual printed values with a small visual. Unusual or long output
// always falls back to the plain console, so a child's edits remain legible.
function illustrate(result) {
  const {out, lines} = result;
  if (!out || out.length > 48 || lines.length > 6 || result.answers.length) return;
  let art = '';
  if (current.id === 'robot') art = pixel('robot',80);
  if (current.id === 'pet') art = pixel('cat',88);
  if (current.id === 'rocket' && out.endsWith('Liftoff!')) art = pixel('rocket',68);
  if (current.id === 'alien') art = pixel('alien',78);
  if (current.id === 'dice' && /^[1-6]$/.test(lines[0])) {
    const faces = [[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
    const die = n => '<span class="die">' + Array.from({length:9}, (_, i) =>
      faces[n].includes(i) ? '<i></i>' : '<span></span>').join('') + '</span>';
    const other = Number(lines[1]) - Number(lines[0]);
    if (lines.length === 1) art = die(lines[0]);
    if (lines.length === 2 && faces[other] && other > 0 && result.flat.includes('random.randint')) {
      art = die(lines[0]) + die(other);
    }
  }
  if (!art) return;
  $('#visual').innerHTML = art;
  $('#visual').hidden = false;
  $('.console').classList.add('illustrated');
}
function endRun() {
  if (!job) return;
  job.stop();
  job = null;
  $('#code').readOnly = false;
  if(step) $('.see-guide').disabled=false;
  $('#question').hidden = true;
  $('#run').innerHTML = icon('play',18) + 'Run code';
  $('#run').classList.remove('stopping');
}
function explain(message) {
  const tips = {
    SyntaxError:'Check for missing quotes, matching parentheses and a colon after if, for or while.',
    IndentationError:'Check the spaces at the start of each line. Put four spaces inside a loop or an if.',
    NameError:'Check the spelling and capital letters. Text needs quotes, and variables need a value first.',
    IndexError:'List positions begin at 0. The last position is one less than the length.',
    KeyError:'That name is missing from the dictionary. Try .get() to choose a fallback.',
    TypeError:'Check the kinds of values you used. input() gives you text. int() can turn digits into a number.',
    ImportError:'This module is unavailable in PyQuest. See Python tips for supported modules.',
    ZeroDivisionError:'A number cannot be divided by zero. Try a different divisor.'
  };
  return `<b>${escapeText(message)}</b> ${tips[message.split(':')[0]] || 'Check your code and try again.'}`;
}
function showResult() {
  if (matchMedia('(max-width: 760px)').matches) $('.result').scrollIntoView({block:'nearest'});
}
function execute() {
  const code = $('#code').value;
  const answers = [];
  let output = '';
  resetOutput();
  $('.feedback').hidden = $('#welcome-out').hidden = true;
  $('.run-state').textContent = 'Running…';
  $('#run').innerHTML = icon('stop',18) + 'Stop';
  $('#run').classList.add('stopping');
  $('#code').readOnly = true;
  if(step) $('.see-guide').disabled=true;
  job = runPython(code, (type, value) => {
    const screen = $('.console');
    if (type === 'print') {
      output += value;
      $('#prints').append(value);
      screen.scrollTop = screen.scrollHeight;
    } else if (type === 'input') {
      const form = $('#question');
      form.hidden = false;
      $('.run-state').textContent = 'Your turn';
      form.querySelector('label').textContent = value || 'Type an answer';
      $('#answer').value = '';
      $('#answer').focus();
      screen.scrollTop = screen.scrollHeight;
      showResult();
    } else if (type === 'error' || type === 'done') {
      endRun();
      if (type === 'error') {
        $('.run-state').textContent = 'Check code';
        feedback('mistake',explain(value));
      } else {
        $('.run-state').textContent = 'Finished';
        if (value.length) {
          $('canvas').hidden = false;
          paint($('canvas'),value);
        }
        if (!value.length && !output) $('#prints').append('No output. Try adding print("Hi!").');
        if (step) {
          const result = resultOf(code,output,answers,value);
          illustrate(result);
          if (step.check(result)) solvedStep(code);
          else if (record.solved > record.index) feedback('success','Step completed',nextButton());
          else feedback('retry', `<b>Try again</b>${markup(step.hint)}`);
        }
      }
      screen.scrollTop = screen.scrollHeight;
      showResult();
    }
  });
  job.answers = answers;
}
function solvedStep(code) {
  const fresh = record.solved === record.index;
  if (fresh) {
    record.solved++;
    if (!complete(current)) {
      record.start[record.solved] = current.steps[record.solved].starter(code);
    }
    save();
    $('#xp').textContent = xp() + ' XP';
    const buttons = document.querySelectorAll('.steps button');
    buttons[record.index].classList.add('solved');
    if (buttons[record.index+1]) buttons[record.index+1].disabled = false;
    sound('success');
  }
  feedback('success', `${pixel('star',24)}<b>${fresh ? 'Great job! +10 XP' : 'Step solved!'}</b>`,nextButton());
}
function goToStep(index) {
  if (index < 0 || index > record.solved || index >= current.steps.length) return;
  endRun();
  record.index = index;
  openStudio(current);
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
function finishDialog() {
  const next = onPath ? nextOnPath(current.id) : suggested();
  showDialog('Project complete!', `<div class="cover finish" style="${artStyle(current)}"></div>
    <h3>${current.name}</h3>
    <p>You solved all ${current.steps.length} steps and earned ${current.steps.length * 10} XP. Your code is saved here for another round.</p>
    <div class="dialog-actions">
      ${playButton()}
      <a class="btn primary" href="${next ? (onPath?'#lesson/':'#project/')+next.id : onPath?'#path/8':'#playground'}">${next ? 'Next project' : onPath?'Word list':'Playground'} ${icon('right',17)}</a>
      <a class="btn" href="#projects">All projects</a>
    </div>`);
  sound('success');
}
function confirmCode(title, text, code, label) {
  showDialog(title, `<p>${text}</p><pre class="example">${colorCode(code)}</pre><div class="dialog-actions">
    <button class="btn primary" id="replace-code">${label}</button><button class="btn" data-action="close">Keep my code</button>
  </div>`);
  $('#replace-code').onclick = () => {
    endRun();
    $('#code').value = code;
    saveCode();
    resetOutput();
    modal.close();
    $('#code').focus({preventScroll:true});
  };
}
function reference() {
  showDialog('Python tips', `<div class="reference">
    <p>Put text in quotes. A variable gives a value a name. Use a comma to print more than one thing.</p>
    <pre class="example">${colorCode('cat = "Luna"\nprint("Hello", cat)')}</pre>
    <p>Indent the lines you want to repeat. Use the Indent button for four spaces. Ctrl or ⌘ + Enter runs your program.</p>
    <pre class="example">${colorCode('for i in range(3):\n    print(i)')}</pre>
    <p>Start a drawing with <code>from turtle import *</code>. Use the pen to draw paths, dots and circles.</p>
    <pre class="example">${colorCode('from turtle import *\ncolor("green")\nforward(40)\nright(90)\ncircle(25)')}</pre>
    <p>PyQuest uses Skulpt, a browser version of Python 3. Try <code>random</code>, <code>math</code> and our small set of turtle commands. Some Python features and libraries are unavailable. Each run starts fresh and has a short time limit.</p>
    </div>`);
}
function studioAction(action) {
  if (action==='jump') focusLine(true);
  else if (action==='walk') showVisualGuide();
  else if (action==='play' && canPlay()) openActivity();
  else if (action.startsWith('step-')) goToStep(Number(action.slice(5)));
  else if (action === 'run') {
    if (job) {
      endRun();
      $('.run-state').textContent = 'Stopped';
      feedback('retry','Run stopped. Edit your program and try again.');
    } else execute();
  } else if (action === 'next') {
    if (record.index + 1 < current.steps.length) goToStep(record.index+1);
    else finishDialog();
  } else if (action === 'reference') reference();
  else if (action === 'examples') {
    showDialog('Try an example', `<div class="examples">${Object.keys(demos).map(name => `<button class="btn" data-example="${name}">${name} ${icon('right',18)}</button>`).join('')}</div>`);
    modal.querySelectorAll('[data-example]').forEach(b => b.onclick = () => {
      const name = b.dataset.example;
      confirmCode(name, 'Replace your Playground code with this example?', demos[name], 'Use example');
    });
  } else if (action === 'hint') {
    $('#tip').hidden = !$('#tip').hidden;
    $('[data-studio="hint"]').setAttribute('aria-expanded',String(!$('#tip').hidden));
  } else if (action === 'solution') {
    confirmCode('One solution',markup(step.hint),step.solution,'Use solution');
  } else if (action === 'reset') {
    confirmCode('Reset code?', 'This replaces your edits. You keep your XP.', step ? record.start[record.index] : demos.Welcome, 'Reset code');
  } else if (action === 'download') {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([$('#code').value], {type:'text/plain'}));
    link.download = (current?.id || 'playground') + '.py';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),5000);
  } else if (!job && action === 'indent') insert('    ');
  else if (!job && action === 'outdent') {
    const area = $('#code');
    const pos = area.selectionStart;
    const first = area.value.lastIndexOf('\n',pos-1)+1;
    const spaces = area.value.slice(first).match(/^ {0,4}/)[0].length;
    if (spaces) {
      area.setRangeText('',first,first+spaces,'preserve');
      area.focus({preventScroll:true});
      area.dispatchEvent(new Event('input'));
    }
  }
}
