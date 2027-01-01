'use strict';
// The learning path puts the projects in order by coding idea. Glossary words link to a project that uses them.
let onPath=false;
const pathList = [
  ['Warm up','Four quick puzzles before your first program.','robot',[]],
  ['Say it and store it','Print messages, name values and repair small mistakes.','bugs',['robot','dice','pet','bugs']],
  ['Choose what happens','Ask a question and let your program decide.','hop',['treasure','quiz','hop','cards']],
  ['Repeat it','Let loops do the long jobs, in numbers and in drawings.','starmap',['rocket','turtle','orders','starmap','heart']],
  ['Collect and look up','Keep things in lists and dictionaries.','owl',['fortune','eggs','streak','owl','castle']],
  ['Make your own tools','Write functions and borrow ready-made ones.','lock',['alien','modules','mandala','mail','lock']],
  ['Bigger builds','Put every idea together.','leaves',['rainbow','wave','cat','leaves','lights']],
  ['Word list','Find a coding word or look up a project.','modules',[]]
];
const pathOrder=pathList.flatMap(c=>c[3]);
const lookup=id=>projects.find(p=>p.id===id);
const stageOf=id=>1+pathList.findIndex(c=>c[3].includes(id));
const nextOnPath=id=>lookup(pathOrder[pathOrder.indexOf(id)+1]);

const starters=[
  ['Plan a route','Guide the otter','An otter wants the fish. It can step right (R) or down (D), one square at a time.',[
    ['🦦 □ □','The otter starts in the top left corner.'],
    ['□ □ 🐟','The fish is two squares to the right and one row down.'],
    ['R, R, D','Three small orders reach the fish. A program is a list of orders like this.']
  ],'Which other plan reaches the fish?',['R, D, D','D, R, R','R, R, R'],1,'One step down and two steps right, in any order, ends on the fish.'],
  ['Read a line of code','Name, brackets, message','Every part of a Python line has a job. Read this one piece by piece.',[
    ['print','The name of the job: put something on the screen.'],
    ['( )','The brackets hold what the job needs.'],
    ['"Moo!"','The quotes show where the message starts and stops. They are not printed.']
  ],'What does print("7 cows") show?',['"7 cows"','7 cows','7'],1,'Everything between the quotes is shown, without the quotes.'],
  ['Words or sums?','Quotes change the meaning','Python works out a sum, but it leaves a message in quotes alone.',[
    ['print(2 + 3) → 5','No quotes. Python does the sum.'],
    ['print("2 + 3") → 2 + 3','With quotes it is only a message.'],
    ['print("2" + "3") → 23','Two messages joined together.']
  ],'What does print("4" + "4") show?',['8','44','4 + 4'],1,'Both fours are in quotes, so they are joined, not added.'],
  ['Be a bug hunter','Guess, run, compare','Coders make mistakes every day. They have a good way to find them.',[
    ['Guess','Say what you think the code will do.'],
    ['Run','Press Run code and watch.'],
    ['Compare','A surprise is a clue. Change one thing and run again.']
  ],'Your program shows something strange. What is a good next move?',['Delete everything','Change ten lines at once','Change one thing, then run'],2,'With one change at a time you can see what made the difference.']
];
const glossary = [
  ['Argument','A value you give a function. In forward(50), it is 50.','turtle'],
  ['Boolean','A value that is either True or False.','cards'],
  ['Bug','A mistake in code. A logic bug can run and still give a wrong answer.','bugs'],
  ['Condition','A question Python can check, such as score > 2.','treasure'],
  ['Coordinate','A number that locates something. A pair (x, y) marks a point.','starmap'],
  ['Dictionary','A collection of keys paired with values, like a word and its translation.','owl'],
  ['Event','Something that happens, like a tap on a button.','lights'],
  ['Float','A number that can have a decimal part, such as 2.5.','modules'],
  ['Function','A named block of code you can run again with different inputs.','alien'],
  ['Import','Bring a module or one of its tools into a program.','modules'],
  ['Indent','Spaces at the front of a line that show which lines belong together.','bugs'],
  ['Index','The position of an item. The first position is 0.','fortune'],
  ['Input','Information you give a program. input() reads text.','quiz'],
  ['Integer','A whole number such as 9, 0 or −3.','dice'],
  ['List','Items in order between square brackets. A list can change.','streak'],
  ['Loop','Instructions repeated for each item or while a condition stays true.','rocket'],
  ['Module','A collection of reusable Python tools such as math.','modules'],
  ['Operator','A symbol that tells Python what to do. For example, * multiplies.','hop'],
  ['Output','What the program produces, such as a drawing or printed message.','robot'],
  ['Parameter','A name for an input in a function definition.','mandala'],
  ['Random','Picked by chance, like rolling a die.','dice'],
  ['Return','Send a result back to the place that called a function.','eggs'],
  ['Remainder','What is left after sharing equally. 20 % 6 is 2.','eggs'],
  ['String','Text such as "Hello!" written inside quotes.','robot'],
  ['Syntax','Rules for writing code, like closing each parenthesis.','bugs'],
  ['Turtle','A programmable drawing pen that can move, turn and leave a line.','turtle'],
  ['Variable','A name that refers to a value. Its value can change.','dice']
];
function showStage(number) {
  const total=pathList.length, n=pathList[number-1] ? number : 1;
  const [name,description,image,items]=pathList[n-1];
  const rows=n===1?starters.map(([title,sub],i)=>`<button class="path-row" data-path-action="start" data-index="${i}">
    <span class="round">${state.intro?.[i]?icon('check'):i+1}</span><span><strong>${title}</strong><small>${sub}</small></span>${icon('right')}</button>`).join(''):
    items.map(id=>{
      const p=lookup(id);
      return `<a href="#lesson/${id}" class="path-row">
       <span class="cover" style="${artStyle(p)}"></span>
       <span><strong>${p.name}</strong><small>${p.steps.length} steps · ${p.minutes} min</small></span>
       ${complete(p)?'<b>Done</b>':done(p)?'<b>'+done(p)+' solved</b>':''}${icon(complete(p)?'check':'right')}</a>`;
    }).join('');
  main.innerHTML=`<div class="path-head"><h1>Learning path</h1><p>Go from your first line to bigger builds, or jump to an idea.</p></div>
   <div class="path-layout"><nav class="stage-menu" aria-label="Stages">
   ${pathList.map(([title],i)=>`<a href="#path/${i+1}" ${i+1===n?'aria-current="page"':''}><span class="round">${i+1}</span>${title}</a>`).join('')}</nav>
   <section class="stage">
     <div class="stage-hero"><div class="cover" style="${artStyle(lookup(image))}"></div><div><div class="eyebrow">Part ${n} of ${total}</div><h2>${name}</h2><p>${description}</p></div></div>
     ${n===total?wordList():`<div class="path-rows">${rows}</div><a class="btn primary next-stage" href="#path/${n+1}">${pathList[n][0]} ${icon('right',18)}</a>`}
   </section></div>`;
  if(n===total) $('#find-word').oninput=filterWords;
}
function wordList() {
  return `<div class="ref">
    <details open><summary>Words</summary><label>Find a word or a project<input id="find-word" type="search" placeholder="Try loop or Star Map"></label>
    <div id="matches">${wordResults('')}</div></details>
    <details><summary>All projects in order</summary><div class="ref-list">${pathOrder.map(id=>`<a href="#lesson/${id}">${lookup(id).name} ${icon('right',15)}</a>`).join('')}</div></details>
    <details><summary>About PyQuest</summary><p>The projects, pictures and programs here were made for PyQuest. Your code runs in this browser with Skulpt (MIT and PSF licences). The fonts are Nunito and Lilita One (SIL Open Font License).</p></details>
  </div>`;
}
function wordResults(query) {
  const matching = s=>s.toLowerCase().includes(query);
  const links=projects.filter(p=>matching(p.name+' '+p.summary) || p.steps.some(s=>matching(s.title)));
  const words=glossary.filter(([word,meaning])=>matching(word+' '+meaning));
  return (!query?'':links.map(p=>`<a href="#project/${p.id}">${p.name} ${icon('right',16)}</a> `).join(''))+
    words.map(([word,meaning,id])=>`<p><strong>${word}</strong> ${escapeText(meaning)} <a href="#project/${id}">Try ${lookup(id).name}</a></p>`).join('') || 'No matches yet. Try another word.';
}
function filterWords() {
  $('#matches').innerHTML=wordResults($('#find-word').value.toLowerCase().trim());
}
function pathAction({pathAction:action,index,answer}) {
  const i=Number(index);
  const [title,,lead,steps,question,options,correct,why]=starters[i];
  if(action==='start'){
    showDialog(title,`<p>${lead}</p><div class="storyboard">${steps.map(([label,text],j)=>`<div><span class="round">${j+1}</span><p><strong>${escapeText(label)}</strong>${escapeText(text)}</p></div>`).join('')}</div>
      <h3>${question}</h3><div class="answers">${options.map((text,j)=>`<button class="btn" data-path-action="answer" data-index="${i}" data-answer="${j}">${escapeText(text)}</button>`).join('')}</div>
      <div id="intro-note" role="status"></div>`);
  } else if(Number(answer)===correct) {
    state.intro ||= {};
    state.intro[i]=true;
    save();
    sound('success');
    $('.path-rows [data-index="'+i+'"] .round').innerHTML=icon('check');
    $('.answers').hidden=true;
    $('#intro-note').innerHTML=`<p>Correct! ${why}</p>${i<3?`<button class="btn primary" data-path-action="start" data-index="${i+1}">Next puzzle ${icon('right')}</button>`:'<a class="btn primary" href="#path/2">Say it and store it →</a>'}`;
  } else $('#intro-note').textContent='Try again. '+why;
}
