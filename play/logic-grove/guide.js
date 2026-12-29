// Pip's local field guide. Each activity has a goal, a strategy, and an explanation.
const topics={
loop:['Meadow Loop','Paths','Draw one loop through every dot. Skip the rocks!','Which dots have only two ways out? Both of those paths belong in the loop.','From a dot you can step to a neighbor above, below, left or right. Wind through all the dots once and come home to the first one. No crossings or branches.'],
pair:['Moon Pairs','Paths','Link each dark moon to a light moon in one straight line.','Find a moon with only one possible partner. Join those two before looking for another pair.','Each pair must share a row or a column. A line stops at the first moon it meets. Keep the lines apart.'],
four:['Break the Streak','Patterns','Fill the gaps with X and O. Stop each streak before it reaches four!','Try reading a line with one gap. A row like O O _ O has room for an X.','A streak is a line of the same mark. Look along each row, column and both slanting directions. Three in a line is fine.'],
sudoku:['Grove Sudoku','Numbers','Give each number one spot in every row, column and thick box.','Look for a group with one open spot. Count through the number keys to hear which one is missing.'],
snake:['Number Trail','Numbers','Make a trail from 1 to the largest number. Step sideways, up or down.','Find two clues just two counts apart. Where could you put the number between them?','Number every stepping stone exactly once. Each number must share a side with the next one.'],
dots:['Firefly Loop','Paths','Finish the firefly trail. Visit all the lights and return to the first one.','Leave a way into the last part of the board. Closing a small loop would trap the other lights outside.','Every firefly needs two links to nearby fireflies. Use only horizontal and vertical links. The brown ones stay put.'],
abc:['Letter Lookout','Letters','Fit A, B and C once in each row and column. Follow the letters outside.','Stand at one edge in your imagination. Which letter should you meet first?','Look in from any outside clue. The first letter you reach must match it. Empty squares let you see farther.'],
match:['Forest Friends','Paths','Draw a trail between each pair of matching symbols.','Look for friends near the rim. Joining them around the outside can leave room in the middle.','Each pair needs its own path. Use steps up, down, left and right. Keep each square for at most one path.'],
mines:['Hidden Blossoms','Patterns','Find the blossoms hiding beside the numbers.','A zero means all the squares around it are clear. You can cross them off.','A number tells you how many flowers touch that square, even at a corner. Flowers grow only in unnumbered squares.'],
orbit:['Campsite Crew','Patterns','Pitch one tent next to each blue spring. Leave space between tents.','Rows marked zero make good paths through camp. Cross them off before pitching a tent.','Each spring needs its own tent one step up, down, left or right. The outside numbers count tents. No two tents may even meet at a corner.'],
region:['Letter Islands','Letters','Use the full alphabet shown below, once in each row, column and island.','Find an island short of one letter. Is there a row inside it where that letter still fits?','The heavy outlines mark islands. Each island, each row and each column needs one of every letter on the keys.'],
quad:['Four Corners','Numbers','Fill each row and column with all the digits. Read the tiny clue cards.','A repeated number on a card needs two squares on opposite corners.','A card lists the numbers in the four squares that meet behind it. Arrange those numbers in any order that works.'],
touch:['Shy Letters','Letters','Put each letter in every row and column once. Matching letters need space.','Imagine a little fence around every A. Keep the other A’s beyond those fences.','Two matching letters cannot share a corner. Look along both diagonals when placing a letter.'],
parity:['Odd & Even','Numbers','Play Sudoku with a twist. Use even digits on green and odd digits on cream.','Try counting in pairs. The last number in each pair belongs on green.','Choose from 2, 4 and 6 on green and 1, 3 and 5 on cream. Use each digit once per row, column and outlined box.'],
rail:['Valley Railway','Paths','Lay one track from A to B. Match the numbers at the edges.','Count each train station as one square. A row at its limit has no room for more track.','Travel across or down the grid in either direction. Keep the brown rails, with no forks or crossings. Edge numbers count all the squares with track.'],
cross:['Crossing Trails','Paths','Visit every dot in one loop. You can go straight through a crossing.','Trace the path with a finger. If it reaches a crossing, keep going straight.','Brown pieces are fixed. A dot gets a straight piece, a turn or two straight pieces that cross. Finish with one unbroken loop.'],
count:['Counting Loop','Paths','Make one loop. Each number counts the dots it touches on your loop.','Count the corners around a clue as well as its sides. A full count leaves no room to skip any neighbors.','Travel sideways or up and down. Skip the numbers and as many dots as you need. At each clue count all nearby dots on your path, including diagonal neighbors.'],
arrow:['Wind Chasers','Numbers','Follow the wind from 1 upward. The arrows let you skip over squares.','Start near the last number. Look for an arrow that points to it from an open square.','An arrow points along a straight or diagonal line to the next number. Each square gets a different number, even the ones you fly over.'],
split:['Patchwork Picnic','Patterns','Share the picnic blanket equally. Make four pieces of the same shape.','Start with a corner that sticks out. What shape could fit there and in three other places?','Give each piece its own color. Squares inside a piece must share sides to stay together. You may turn the pieces, but you cannot flip them over.'],
fleet:['Harbor Hideout','Patterns','Find the boats using the row and column totals. Leave a gap between boats.','Start at a rounded end. The next bit of boat must lie on the flat side.','Boats run along rows or columns. Keep them apart even at corners. A circle is a tiny boat, a solid square is a middle section and waves mean water.'],
yin:['Sun & Shadow','Patterns','Make one light patch and one dark patch. Mix both colors in every 2 × 2 square.','If three circles in a tiny square match, you already know the color of the fourth.','Fill all the squares. You must be able to travel between any two circles of the same color along other circles of that color using only side steps.'],
pic:['Secret Picture','Patterns','Shade the squares to uncover a picture. Follow the numbers along the edges.','A long strip can slide only so far. Try it at both ends and shade the squares it covers both times.','Read groups from left to right or from top to bottom. A clue of 2 1 means two shaded squares together, a gap of at least one square, then one shaded square.'],
mosaic:['Magic Mosaic','Patterns','Each clue counts painted tiles in its own little neighborhood.','A corner has just four tiles to count, including the corner itself.','Count the clue tile and every tile that touches it by a side or a corner. You can paint over a clue.'],
bridge:['Sky Bridges','Paths','Link the islands into one network. The numbers count bridges at each island.','A narrow island with only one neighbor needs all its bridges on that side.','Reach every island by going straight across or down in either direction. Stop at the nearest island. Allow up to two bridges per link and no crossings.'],
rays:['Sunbeams','Patterns','Fill every empty square with a beam. Match the total length at each clue.','Imagine shining a torch from a number. How far could the light reach before meeting another number?','Look out from each number in all four directions. Count consecutive beams pointing directly back to it. Stop at an edge, a number or a sideways beam. Add the four counts.'],
rect:['Garden Plots','Patterns','Divide the garden into rectangles. Give each rectangle exactly one number.','A 3 needs a strip of three squares. A 4 can be a strip or a little square.','The number is how many squares belong in that plot. A square shape counts as a rectangle. Use all the land once.'],
domino:['Domino Pairs','Patterns','Join neighboring numbers to make the whole set of dominoes.','Find a double with only one possible home, such as two neighboring sixes.','Each domino covers two squares sharing an edge. Use every pair from 0–0 through 6–6 exactly once. A 2 next to a 5 is the same pair as a 5 next to a 2.'],
worms:['Counting Caterpillars','Numbers','Solve the Sudoku. Count up by one along each caterpillar.','A long caterpillar needs a small number at its tail. How high can it start and still finish by 6?','Fill each row, column and box with 1 to 6. Each colored trail starts at the narrow tail and finishes at the circle.'],
binary:['Zero & One','Patterns','Use as many zeros as ones in each row and column. Avoid runs of three.','Two matching digits with a gap between them tell you what goes in the gap.','Check for three equal neighbors across or down. Each type of digit fills half of each line.'],
futo:['Hungry Signs','Numbers','Fit each digit once per row and column. Point each sign toward the little number.','Follow three signs in a row. The number at the small end needs room for bigger neighbors.','The open end of a sign faces the larger number. For instance, 2 < 5 has the point beside 2.'],
pearl:['Pearl Path','Paths','Make a loop through every pearl. Turn at dark pearls. Go straight at light ones.','A turn on a dark pearl needs room for two steps along both arms.','At a dark pearl the path turns, with straight steps on either side. At a light pearl it goes straight and turns one square before or after it, or both. You may skip empty dots.'],
trail:['River Walk','Paths','Walk from A to B. The edge numbers count how many dots to visit.','A full column needs every dot in it. A zero column needs none.','Move to a neighboring dot by stepping up, down or sideways. Avoid the rocks and leave each dot behind after you visit it. Include A and B in your counts.'],
diagonal:['Hopping Trail','Numbers','Hop to the next number. You may jump to any touching square.','Look at a number near a corner. It has only three possible neighbors.','Number each square once, starting at 1. You can move a single step sideways, up, down or diagonally between consecutive numbers.'],
light:['Lantern Glow','Patterns','Light the garden without shining a lantern on another lantern.','A zero beside a corner can rule out two lantern spots at once.','Each lantern lights its row and column up to the dark blocks. A dark number counts lanterns sharing its sides. Light all the open squares.'],
overlap:['Linked Sudoku','Numbers','Solve the linked Sudoku grids. A shared box must fit both grids.','Switch between grids to see how one finished box changes the next puzzle.','For each grid use every digit once in each box, row and column. Tap a grid button to see just that part of the puzzle.'],
tower:['Hilltop Towers','Numbers','Use each tower height once in each row and column. Match the views from outside.','If you see only one tower, the tallest tower has to stand right in front of you.','Look along a line from an outside clue. Count a tower if it stands taller than every tower you already passed. The clue is that count.'],
cage:['Honeycomb Sudoku','Numbers','Solve the Sudoku. The tiny numbers are totals for the dotted groups.','Two squares adding up to 3 have to contain 1 and 2. Use other tiny sums the same way.','Each row, box and column needs every digit once. Inside each dotted line, add up the numbers to make the total shown. Keep the digits in that group different.']
};
const aliases={loop:'maze cycle rocks',snake:'counting trail steps',diagonal:'jump counting',pic:'nonogram pixel art painting',four:'tic tac toe noughts crosses',mines:'flowers garden neighbors',yin:'yin yang',light:'akari lamps',tower:'skyscrapers',bridge:'hashi',pearl:'masyu',quad:'quadruple',orbit:'tents camping',story:'riddle story deduction word problem',fleet:'ships boats',rays:'lines',futo:'futoshiki',cross:'weave',rail:'trains tracks railroad',dots:'connect dots',rect:'shikaku',binary:'binairo',region:'jigsaw',cage:'killer sudoku'};
const docs=levels.map(p=>{
 const [name,category,rule,hint,more='']=p.kind==='story'?[p.name,'Riddles',p.task,p.hint]:topics[p.kind];
 const fields=[name+' '+category+' '+(aliases[p.kind]||''),rule+' '+more+' '+(p.clues||[]).join(' '),hint+' '+p.trail];
 return {p,name,category,rule,hint,more,fields};
});
const wordList=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!('the of for what how this is does do me to i my about can in a an show find want play puzzles games'.split(' ').includes(w))).map(w=>w.length>3&&!w.endsWith('ss')?w.replace(/s$/,''):w);
const postings=new Map();
for(const doc of docs){
 doc.words=doc.fields.map(wordList);
 for(let word of unique(doc.words.flat())){
   if(!postings.has(word))postings.set(word,[]);
   postings.get(word).push(doc);
 }
}
// Field-weighted BM25. Search across activity names, goals, examples, clues and hints.
function retrieve(query,focus=null){
 query=query.replace(/^(?:puzzle|game)\s*#?(\d+)$/i,'$1');
 const terms=unique(wordList(query)),id=Number(query.match(/^(?:(?:puzzle|game)\s*)?#?0*(\d+)$/i)?.[1]);
 if(id)return docs.filter(d=>d.p.id===id);
 const scores=new Map();
 if(focus)scores.set(focus,15);
 if(!terms.length)return focus?[focus]:docs;
 for(let term of terms){
   const list=postings.get(term)||docs.filter(d=>d.words[0].some(w=>w.startsWith(term)));
   const idf=Math.log(1+(docs.length-list.length+.5)/(list.length+.5));
   for(let doc of list){
     let tf=sum(doc.words.map((ws,i)=>count(ws,w=>w===term||(!postings.has(term)&&w.startsWith(term)))*[4,2,1][i]));
     const score=idf*tf*2.3/(tf+1.3*(.25+.75*doc.words.flat().length/90));
     scores.set(doc,(scores.get(doc)||0)+score);
   }
 }
 return [...scores.keys()].sort((a,b)=>scores.get(b)-scores.get(a));
}
function ref(p){return 'Pip’s field guide · '+p.trail+' · Puzzle '+p.id}
function position(p,i){return 'row '+(Math.floor(i/p.n)+1)+', column '+(i%p.n+1)}
function answerName(p,v){
 return ({x:({light:'a lantern',mines:'a blossom',fleet:'a ship',orbit:'a tent',yin:'a dark circle'})[p.kind]||'a shaded square',o:'a light circle','-':'a horizontal line','|':'a vertical line','.':'an empty square'})[v]||printVal(p,v);
}
function stepAdvice(p,s){
 const tip=deduction(p,s);
 if(tip)return tip;
 if(p.lines){
   let wrong=Object.keys(s).find(e=>!p.target[e]||s[e]>p.target[e]);
   let e=wrong||Object.keys(p.target).find(e=>p.target[e]!==s[e]);
   let indices=nums(e), [i,j]=indices;
   const reason=p.kind==='loop'&&indices.some(v=>p.around(v).filter(x=>!p.wall.includes(x)).length===2)?'One of these dots has only two ways out. ':'';
   return {indices,text:wrong?'My route uses fewer lines between the two marked spots. Try removing one.':reason+'Try '+(s[e]?'a second line':'joining the two marked spots')+' from '+position(p,i)+' to '+position(p,j)+'.'};
 }
 if(p.kind==='story'){
   const i=p.answers.findIndex((v,i)=>s[i]!==v);
   return {text:'Try '+p.answers[i]+' for '+p.people[Math.floor(i/p.choices.length)]+'. Read the clues again with that choice.'};
 }
 if(['rect','split'].includes(p.kind)){
   let i=p.ids.find(i=>s[i]==='.');
   if(i===undefined)i=p.ids.find(i=>s[i]!=='#'&&group(p,i).some(j=>s[i]!==s[j]))??p.ids.find(i=>s[i]!=='#');
   return {text:'Try putting the highlighted squares together as one piece.',indices:group(p,i)};
 }
 const different=i=>s[i]!==p.target[i]&&!(s[i]==='-'&&p.target[i]==='.');
 let i=p.ids.find(i=>s[i]!=='.'&&different(i));
 if(i===undefined)i=p.ids.filter(different).sort((a,b)=>count(p.R[a/p.n|0],j=>s[j]==='.')-count(p.R[b/p.n|0],j=>s[j]==='.'))[0];
 return {indices:[i],text:'At '+position(p,i)+', try '+answerName(p,p.target[i])+'.'};
}
// Local generation combines the retrieved rule and strategy with live board facts.
// Reason from visible clues first. The reference solution is a fallback when a
// simple deduction cannot be made or the player asks for a specific step.
function deduction(p,s){
 const {kind:k,ids,n,R,C,around,data:t}=p;
 if(solved(p,s))return {text:'Everything fits! Press Check to collect your star.'};
 if(kinds(k,'loop dots')){
   for(let i of ids.filter(i=>!p.wall.includes(i))){
     let line=neighbors(s,i);
     if(line.length>2)return {indices:[i],text:'At '+position(p,i)+' you have '+line.length+' paths. A loop needs exactly two lines at each dot. Try removing one.'};
   }
   for(let i of ids.filter(i=>!p.wall.includes(i))){
     let options=around(i).filter(j=>!p.wall.includes(j)&&(s[edge(i,j)]||degree(s,j)<2));
     let missing=options.find(j=>!s[edge(i,j)]);
     if(options.length===2&&missing!==undefined&&p.target[edge(i,missing)])return {indices:[i,missing],text:'At '+position(p,i)+' there are only two ways out. The loop has to use both! Try joining the two highlighted dots.'};
   }
 }
 if(kinds(k,'sudoku region quad parity futo cage worms touch tower')){
   let max=k==='region'||k==='touch'?'ABCDEF'.slice(0,n):'123456789'.slice(0,n);
   const lines=[...R,...C];
   for(let l of lines){
     let seen=new Set();
     for(let i of l)if(s[i]!=='.'){
       if(seen.has(s[i]))return {indices:l.filter(j=>s[j]===s[i]),text:'The '+s[i]+' shows up twice in the same '+(l[1]===l[0]+1?'row':'column')+'. Keep just one.'};
       seen.add(s[i]);
     }
   }
   for(let i of ids.filter(j=>s[j]==='.')){
     let set=R[i/n|0].concat(C[i%n]),reason='row and column';
     if(kinds(k,'sudoku parity cage worms')){
       let w=p.box||(n===4?2:3),h=n/w;
       set.push(...ids.filter(j=>Math.floor(j%n/w)===Math.floor(i%n/w)&&Math.floor(j/n/h)===Math.floor(i/n/h)));
       reason+=', plus its box';
     }else if(k==='region'){set.push(...group(p,i,p.zones));reason+=', plus its island'}
     let options=[...max].filter(v=>!set.some(j=>s[j]===v));
     if(options.length===1&&options[0]===t[i])return {indices:[i],text:'Check '+position(p,i)+'. Look at its '+reason+'. The only choice left is '+options[0]+'.'};
   }
 }
 if(kinds(k,'mosaic mines light')){
   for(let j of k==='mosaic'?p.given:p.locked){
     let near=k==='mosaic'?[j,...around(j,true)]:around(j,k==='mines').filter(i=>!p.locked.includes(i));
     let lim=k==='mosaic'?clue(p,j):+s[j],on=near.filter(i=>s[i]==='x'),left=near.filter(i=>s[i]==='.');
     if(on.length>lim)return {indices:[j,...on],text:'The clue at '+position(p,j)+' needs '+lim+'. You have marked '+on.length+'. Try removing a mark.'};
     if(lim-on.length===left.length&&left.length&&left.every(i=>t[i]==='x'))return {indices:left,text:'The clue at '+position(p,j)+' needs '+lim+'. Every remaining spot around it must be filled.'};
   }
 }
 if(k==='pic'){
   for(let l of [...R,...C]){
     if(l.every(i=>t[i]==='x')&&l.some(i=>s[i]!== 'x'))return {indices:l,text:'This line needs '+l.length+' shaded squares. It is exactly '+l.length+' squares long, so you can shade all of it.'};
   }
 }
 if(isSeq(p)&&k!=='arrow'){
   for(let i of ids){
     if(s[i]==='.'||number(s[i])>=ids.length)continue;
     let next=(number(s[i])+1).toString(36),spots=around(i,k==='diagonal').filter(j=>s[j]==='.');
     if(!s.includes(next)&&spots.length===1&&t[spots[0]]===next)return {indices:spots,text:'There is just one open square next to '+number(s[i])+'. That’s where '+number(next)+' must go.'};
   }
 }
 return null;
}
function specificRule(d){
 const {p,rule,more}=d;
 let extra='';
 if(kinds(p.kind,'sudoku overlap parity cage worms')){
    let m=p.size||p.n,w=p.box||(m===4?2:3);
    extra=' This board uses 1 to '+m+' and boxes '+w+' squares wide by '+(m/w)+' tall.';
 }else if(p.kind==='abc')extra=' Leave '+(p.n-3)+' empty '+(p.n===4?'square':'squares')+' per line.';
 else if(p.kind==='split')extra=' Each piece must have '+((p.ids.length-p.wall.length)/4)+' squares.';
 else if(p.kind==='binary')extra=' Each line needs '+(p.n/2)+' zeros and '+(p.n/2)+' ones.';
 else if(p.kind==='loop')extra=' There are '+p.nodes.length+' dots to visit.';
 else if(isSeq(p))extra=' The last number is '+p.ids.length+'.';
 else if(p.kind==='fleet')extra=' Use ship lengths '+(p.n===7?'4, ':'')+'3, 3, 2, 2, 1 and 1.';
 else if(p.kind==='match')extra=' There are '+p.paths.length+' pairs to join.';
 else if(p.kind==='story')extra=' '+p.clues[0];
 return (more||rule)+extra;
}
function reply(query,current,s){
 const wanted=query.match(/(?:game|puzzle|number|#)\s*([0-9]{1,3})\b/i)||query.match(/^([0-9]{1,3})$/i);
 const terms=wordList(query);
 const askStep=/\b(next|stuck|move|wrong|right|step|now|check|solution|answer|correct)\b/i.test(query);
 const generic=askStep||/\b(this|here|please|start|hint|rules?|work|help|why|diagonals?|cross|undo|mark|more)\b/i.test(query);
 const focus=generic&&!wanted&&!terms.some(t=>t.length>2&&!['cross','next','line','number','move','step','answer','help','here','now','right','wrong','hint','rule','work','start','mark','solution','check'].includes(t)&&!current.words[0].includes(t)&&docs.some(x=>x.words[0].includes(t)));
 let hits=retrieve(wanted?wanted[1]:query,focus?current:null);
 let d=hits[0];
 if(!d||(!generic&&!wanted&&!wordList(query).length))return {text:'I couldn’t find that in the grove. Try a game number, “Sudoku” or “railway”.'};
 if(!wanted&&hits.includes(current)&&(current.p.kind===d.p.kind&&d.p.kind!=='story'||focus))d=current;
 let advice=d===current&&askStep?stepAdvice(d.p,s):null;
 let text=advice?.text||specificRule(d)+' '+d.hint;
 if(!advice&&/\b(diagonal|diagonally|diagonals)\b/i.test(query)&&kinds(d.p.kind,'loop dots count match rail trail snake pair bridge pearl cross'))text='Use only horizontal and vertical steps. '+specificRule(d);
 return {doc:d,indices:advice?.indices,text};
}
