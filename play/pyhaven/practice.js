'use strict';
// Short practice. 'order' mixes up the lines of a working program. 'fix' breaks one thing in it. Python itself decides if it is solved.
const drills=[];
function order(title,skill,goal,hint,code,inputs=''){drills.push({kind:'order',title,skill,goal,hint,code,cases:inputs.split('|').map(s=>s?s.split('/'):[])});}
function repair(title,skill,goal,hint,code,good,bad,inputs=''){drills.push({kind:'fix',title,skill,goal,hint,code,broken:code.replace(good,()=>bad),cases:inputs.split('|').map(s=>s?s.split('/'):[])});}
order('Morning greeting','Order','Store the name first, then greet Pip.','A name needs a value before you can print it.','name = "Pip"\nprint("Good morning", name)');
order('Three coins','Variables','Start with 2 coins, find 1 more, then show the total.','The line with += changes coins, so it goes in the middle.','coins = 2\ncoins += 1\nprint(coins)');
order('Umbrella day','Conditions','Ask about the weather. Print Umbrella for rain and Sunhat for anything else.','if and else line up. The line under each one moves right.','sky = input("Sky? ")\nif sky == "rain":\n    print("Umbrella")\nelse:\n    print("Sunhat")','rain|sun');
order('Add the apples','Loops','Add 3, 4 and 5 apples and print only the final total.','Only one line belongs inside the loop.','total = 0\nfor apples in [3, 4, 5]:\n    total += apples\nprint(total)');
order('Pack the bag','Lists','Start with an empty bag, pack a map and a lamp, then count the items.','Make the list before you append to it.','bag = []\nfor item in ["map", "lamp"]:\n    bag.append(item)\nprint(len(bag))');
order('Climb the stairs','While loops','Climb two stairs at a time and print each stair until you reach 6.','Both the step and the print go inside the loop.','stair = 0\nwhile stair < 6:\n    stair += 2\n    print(stair)');
order('Double it','Functions','Write a function that returns double a number, then print double 7.','return belongs inside the function. The call comes after it.','def double(n):\n    return n * 2\nprint(double(7))');
order('Only the long words','Filters','Print only the words with more than three letters.','The if sits inside the loop, and the print sits inside the if.','words = ["owl", "heron", "fox", "otter"]\nfor word in words:\n    if len(word) > 3:\n        print(word)');
order('Find the tallest','Searching','Go through the trees and keep the tallest one.','Start with zero. Swap it only when a tree is taller.','tallest = 0\nfor height in [4, 9, 6]:\n    if height > tallest:\n        tallest = height\nprint(tallest)');
order('Seats in rows','Nested loops','Print a map of 2 rows with 3 seats each.','Reset the row inside the first loop, and print it there too.','for row in range(2):\n    line = ""\n    for seat in range(3):\n        line += "o"\n    print(line)');
order('Count the birds','Dictionaries','Count how many times each bird was seen.','Use get to start each bird at zero.','seen = {}\nfor bird in ["wren", "crow", "wren"]:\n    seen[bird] = seen.get(bird, 0) + 1\nprint(seen)');
order('Ask until it is a number','Errors','Read an age. Print Oops when the text is not a number.','try holds the line that may fail. except catches it.','try:\n    age = int(input("Age? "))\n    print("Next year:", age + 1)\nexcept ValueError:\n    print("Oops")','11|ten');
repair('The missing quote','Strings','Mend the line so it prints Hello, river.','Every opening quote needs a partner.','print("Hello, river")','river"','river');
repair('Two names','Names','The program should print 12. Make both names match.','Capital letters count.','score = 12\nprint(score)','(score)','(Score)');
repair('A hidden step','Indentation','Print three stars, one on each line. The second line has lost its spaces.','A line inside a loop starts four spaces to the right.','for n in range(3):\n    print("*")','    print','print');
repair('One short','Ranges','Print the numbers from 1 to 5.','range stops just before its second number.','for n in range(1, 6):\n    print(n)','6)','5)');
repair('Text or number','Types','Add one year to the age you type in.','input gives text. Turn it into a whole number first.','age = int(input("Age? "))\nprint(age + 1)','int(input("Age? "))','input("Age? ")','9|12');
repair('Equal or not','Comparing','Print Open when the code is 7.','One = stores a value. Two compare.','code = int(input("Code? "))\nif code == 7:\n    print("Open")\nelse:\n    print("Shut")','== 7','= 7','7|3');
repair('The last one','Indexes','Print the last bird in the list.','The first position is 0. Python also counts back from -1.','birds = ["wren", "crow", "swift"]\nprint(birds[-1])','[-1]','[3]');
repair('Free for under fives','Conditions','Children under 5 go free. A child of 5 pays.','Is 5 under 5?','age = int(input("Age? "))\nif age < 5:\n    print("Free")\nelse:\n    print("Pays")','<','<=','4|5|6');
repair('The endless climb','While loops','Climb to 3 and stop. Right now the height never changes.','Something inside the loop must move towards the end.','height = 0\nwhile height < 3:\n    height += 1\nprint("Top at", height)','+= 1','+= 0');
repair('Lost answer','Functions','The function works out the area but does not hand it back. It should print 12.','print shows a value. return hands it back to the caller.','def area(w, h):\n    return w * h\nprint(area(3, 4))','return w * h','w * h');
repair('Fair shares','Division','Share 7 pears between 2 friends. Print how many each gets, then how many are left.','// gives whole shares, and % gives what is left.','pears = 7\nprint(pears // 2)\nprint(pears % 2)','// 2','/ 2');
repair('Too many resets','Logic','Add up the numbers 1, 2 and 3. The answer should be 6.','Look at which line runs again and again.','total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)','total = 0\nfor n in [1, 2, 3]:\n','for n in [1, 2, 3]:\n    total = 0\n');
// The same mix every time, and never the finished order.
function mixed(d,i){
  const lines=d.code.split('\n').map(l=>l.trim()),n=lines.length,out=lines.map((_,k)=>k);
  let s=i*7+3;
  for(let k=n-1;k>0;k--){s=(s*31+17)%1009;const j=s%(k+1);[out[k],out[j]]=[out[j],out[k]];}
  if(out.every((v,k)=>v===k))out.reverse();
  return out.map(k=>({line:lines[k],pad:0}));
}
const stacked=rows=>rows.map(r=>'    '.repeat(r.pad)+r.line).join('\n');
function practice(n){
  const i=Number(n)-1,d=drills[i];
  if(!d){
    const group=(kind,title,about)=>'<h2>'+title+'</h2><p class="sub lead">'+about+'</p><div class="drills">'+drills.map((q,k)=>q.kind!==kind?'':'<a class="drill '+(data.drills.includes(k)?'won':'')+'" href="'+url('practice/'+(k+1))+'" data-go="practice/'+(k+1)+'"><b>'+(data.drills.includes(k)?icon('check',18):k+1)+'</b><span>'+q.title+'<small>'+q.skill+'</small></span></a>').join('')+'</div>';
    app.innerHTML='<section class="wrap section"><div class="shelf"><h1>Practice</h1><span class="xp">'+icon('star',18,'#ffc548')+data.drills.length+' of '+drills.length+' solved</span></div><p class="sub lead">Two or three minutes each, for 5 XP.</p>'+group('order','Put the lines in order','Every line is here, but they are mixed up and have lost their spaces.')+group('fix','Find the bug','Each program has one thing wrong. Run it, read the clue and mend it.')+'</section>';
    return;
  }
  lab={p:null,step:0,answers:[],seed:1,drill:i,ref:d.code,cases:d.cases,start:d.broken||'',rows:d.kind==='order'?mixed(d,i):null};
  app.innerHTML='<section class="wrap section studio drillpage"><div class="labhead">'+link('practice','round back',icon('down',21))+'<div><h1>'+d.title+'</h1><p class="sub">Practice '+(i+1)+' of '+drills.length+' · '+d.skill+'</p></div></div><div class="panel"><p><b>'+(d.kind==='fix'?'Find the bug. ':'Put the lines in order. ')+'</b>'+text(d.goal)+'</p><details><summary>'+icon('bulb',18)+'Hint</summary><p>'+text(d.hint)+'</p></details></div><div class="desk2">'+(d.kind==='order'?'<section class="bench"><div class="bar2"><b>'+icon('indent',20)+'Your program</b></div><ol id="rows"></ol></section>':'')+editorBox('practice.py')+consoleBox+'</div></section>';
  openEditor();
  if(d.kind==='order'){$('.editor').classList.add('behind');drawRows();}else setCode(d.broken);
  cleanup=closeLab;
}
function drawRows(focus){
  $('#rows').innerHTML=lab.rows.map((r,i)=>'<li style="--pad:'+r.pad+'"><code>'+text(r.line)+'</code><span class="moves">'+[['up','Move up','down',i===0],['down','Move down','down',i===lab.rows.length-1],['left','Move left','outdent',r.pad===0],['right','Move right','indent',r.pad===3]].map(([m,t,ic,off])=>'<button type="button" class="round mv-'+m+'" data-lab="row-'+m+'" data-row="'+i+'" title="'+t+'" aria-label="'+t+': '+text(r.line)+'" '+(off?'disabled':'')+'>'+icon(ic,18)+'</button>').join('')+'</span></li>').join('');
  setCode(stacked(lab.rows));
  if(focus){const b=$('[data-lab="row-'+focus[0]+'"][data-row="'+focus[1]+'"]');(b.disabled?$('[data-row="'+focus[1]+'"]:not(:disabled)'):b).focus();}
}
function practiceClick(a,el){
  if(!a.startsWith('row-')||!lab.rows)return;
  const m=a.slice(4),i=Number(el.dataset.row),r=lab.rows[i];
  let at=i;
  if(m==='left')r.pad--;
  if(m==='right')r.pad++;
  if(m==='up'||m==='down'){at=i+(m==='up'?-1:1);[lab.rows[i],lab.rows[at]]=[lab.rows[at],r];}
  drawRows([m,at]);
}
function drillWon(){
  const i=lab.drill,fresh=!data.drills.includes(i);
  if(fresh){data.drills.push(i);save();renderHeader();ping(1);}
  const next=drills.findIndex((_,k)=>k>i&&!data.drills.includes(k));
  $('#report').innerHTML='<div class="note good"><b>'+icon('check',20)+'Solved!'+(fresh?' +5 XP':'')+'</b><p>'+text(drills[i].hint)+'</p>'+link(next<0?'practice':'practice/'+(next+1),'primary',next<0?'All practice':'Next: '+drills[next].title)+'</div>';
}
