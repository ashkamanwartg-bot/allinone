'use strict';
// Short movement strings build walkable boards. Direction letters describe a route through a square grid.
function route(name,n,r,c,path,hint,options={}) {
  const a=Array.from({length:n},()=>Array(n).fill('#'));
  function carve(d){
    const [dy,dx]=direction[d];r+=dy;c+=dx;
    if(r<0||c<0||c>=n||r>=n)throw Error('Outside '+name);
    a[r][c]='.';
  }
  const origin=[r,c];a[r][c]='.';
  [...path].forEach(carve);
  const end=[r,c];
  for(const [y,x] of (options.open||[]))a[y][x]='.';
  for(const [y,x] of (options.gems||[]))a[y][x]='*';
  a[origin[0]][origin[1]]='B';a[end[0]][end[1]]='F';
  return {name,map:a.map(row=>row.join('')),hint,...options};
}
const more=[
 [route('River bend',5,0,0,'RDDRRUUR','Go right once, down twice, then look for the opening above you.',{open:[[3,1],[4,1],[4,0]]}),
  route('The long way',5,4,0,'UURRUULL','The short way is blocked. Find the turn that goes around the trees.',{open:[[4,1],[4,2],[4,3],[3,3],[1,3],[1,4]]}),
  route('Forest explorer',6,5,5,'UULLDDLLUUUUURR','Start up twice. Follow the bend to the bottom, then look for the tall path.',{open:[[1,5],[0,5],[3,0],[0,4]]})],
 [{name:'Candy echoes',group:[0,2,1,2],size:12,holes:[4,7,9],hint:'Lollipops come second and fourth in every group.'},
  {name:'Twin gumdrops',group:[1,1,0,2],size:12,holes:[5,6,8,11],hint:'Each row starts with two blue gumdrops.'},
  {name:'Candy finale',group:[2,2,1,0],size:12,holes:[4,5,7,9,10],hint:'Read the first row out loud. Each row needs that same order.'}],
 [{name:'Hidden note',key:'NMEO',word:'MOON',hint:'The two matching pictures in the middle both stand for O.'},
  {name:'Lost fruit',key:'PLAE',word:'APPLE',hint:'Read each symbol. Look for the repeated P.'},
  {name:'The lookout',key:'OCNH',word:'NOON',hint:'Read from both ends. The first and last letters match.'}],
 [route('Sideways slide',4,0,3,'LDLDLD','The first turn goes left, then down. Count the pairs.',{limit:2}),
  route('Two and one',5,3,0,'RRURRU','The first group is two right and one up. How often does it repeat?',{limit:3}),
  route('Frosty zigzag',5,0,4,'DDLDDL','Go down twice, then left. A whole group has three arrows.',{limit:3})],
 [route('Garden maze',5,0,0,'RDDRRDD','Watch the third and sixth moves.',{start:'RDRRRUD',bugs:2}),
  route('Twin trails',5,4,4,'LLUULUUR','Check moves two and seven. Keep Byte on the path.',{start:'LRUULUDR',bugs:2}),
  route('Triple fix',5,4,0,'UURRUURR','Test steps one, four and six. Each has a bug.',{start:'RURDUDRR',bugs:3})],
 [{name:'Crew on board',rule:'Launch if the crew is in AND the door is shut.',items:['Crew in','Door shut'],op:'and',rounds:[[0,0],[1,0],[0,1],[1,1]],hint:'The door and the crew must both have a check.'},
  {name:'Radio rescue',rule:'Launch if the radio OR the beacon works.',items:['Radio works','Beacon works'],op:'or',rounds:[[1,1],[1,0],[0,0],[0,1]],hint:'One working signal is enough. Look for any check.'},
  {name:'Mission control',rule:'Launch if ALL three checks are green.',items:['Fuel ready','Crew ready','Sky clear'],op:'and',rounds:[[1,1,0],[1,1,1],[0,1,1],[1,0,1],[1,1,1]],hint:'Check every row. Just one cross means wait.'}]
];
worlds.forEach((w,i)=>w.levels.push(...more[i]));
const chapterInfo=[
 ['Pixel Port','Binary pictures','Pixel Artist','A computer can store a picture with two signs. A 1 turns a square on. A 0 leaves it off.','Tap squares to paint the 1s. Leave the 0s empty.','For 1 0 1, color the first and last squares. Read each row from left to right.','You turned rows of zeros and ones into a picture!',['Tiny cross','A little heart','Pixel ship','Happy bot','Space bug','Golden crown']],
 ['Mirror Lake','Reflection','Mirror Maker','A mirror flips a picture. The squares closest to the mirror stay closest.','Copy the left picture in the mirror on the right.','In a row of three, the leftmost dot moves to the far right. The middle dot stays in the middle.','You found each square the same distance from the mirror.',['Two spots','Arrow flip','Stairway','Half a heart','Butterfly','Owl eyes']],
 ['Grid Search','Coordinates','Map Reader','Every spot has an address. The letter picks a column. The number picks a row.','Tap the hidden treasure spots in order.','For B2, look under B and across from 2. Where they meet is your spot.','You followed column and row addresses to find every treasure.',['First find','Two coins','Island map','Buried gems','Hidden harbor','Gold rush']],
 ['Signal Hill','Events and memory','Signal Keeper','An event is something a program can notice. Each flash tells you which button to tap next.','Watch the lights. Tap them back in the same order.','If the sun lights up and then the moon, tap sun first and moon second. Watch again whenever you like.','You remembered the events and played them back in order.',['First beacon','Three flashes','Echo signal','Split signal','Long call','Radio hero']],
 ['Spy School','Logical clues','Super Sleuth','Every clue must match. Rule out one suspect at a time.','Read the clues. Tap the agent who matches all of them.','If the clues say blue and sun, a blue heart matches only one clue. Look for a blue sun.','You used all the clues together to find the agent.',['Color clue','Two clues','Secret hat','Disguise','Double check','Final suspect']],
 ['Key Factory','Encoding','Code Writer','To write a secret message, trade each letter for its picture in the key.','Turn the word into pictures. Tap one symbol per letter.','If A is a sun and B is a moon, write AB with a sun followed by a moon.','You changed letters into symbols. Someone with your key can read them.',['Cat code','Sky mail','Bee buzz','Spy ship','A tiny tree','Level up']],
 ['Parcel Post','Queues','Post Captain','A queue works like a line at a shop. The first parcel in is the first one out.','Send parcels in order, starting at the front of the line.','Red arrives, then blue. Red goes out first. A new parcel always joins the back of the line.','First in, first out. Your queue kept the parcels in arrival order.',['First delivery','Morning mail','Busy line','Special parcel','Mail rush','Final pickup']],
 ['Stack City','Stacks','Stack Builder','The last block you put on a stack is the first one you can take off.','Watch the blocks stack up. Choose the top block each time.','Put red down first, then blue on top. You must take blue off before red.','Last in, first out. You took the newest block off each time.',['Two blocks','Build high','One more','Stack attack','New arrivals','Tall tower']],
 ['Gem Sort','Ordering','Gem Keeper','Sorting puts things in order. Compare the numbers to find the next gem.','Tap gems in the order shown.','For small to big, the gems 3, 1, 2 become 1, 2, 3. For big to small, start with 3.','You sorted a mixed group by following one rule.',['First gems','Sparkle row','Reverse it','Gem vault','Crystal trail','Royal jewels']],
 ['Bubble Bay','Neighbor swaps','Swap Star','A neighbor swap trades two things beside each other. Move big numbers to the right.','Tap between two bubbles to swap them. Sort small to big.','For 1, 3, 2 swap the last pair. Keep swapping pairs that are the wrong way around.','Small swaps put the entire line in order. That is the idea behind bubble sort.',['Switch two','Bubble trio','Big splash','Ripple effect','Foam party','Bubble master']],
 ['Power Plant','Logic switches','Bright Spark','Each switch can be on or off. Use the rule to turn on the big lamp.','Flip the switches until the lamp lights up.','AND needs both. OR needs at least one. OFF means that switch must stay dark.','You made the whole rule true and powered the light.',['First light','Both on','One off','Two choices','Three switches','Night lights']],
 ['Gear Garden','Operations','Gear Genius','Each gear changes a number. Your next gear starts with the new number.','Tap gears to reach the target within the move limit.','Start at 2. A +1 gear makes 3. A double gear then makes 6. Change the order and you get a different answer.','You combined small operations to reach the target.',['One more','Double up','Step back','Odd flower','Twice as nice','Garden gate']],
 ['Turn Tower','Relative turns','Navigator','Forward means the direction Byte faces. Turning changes the direction without moving.','Turn Byte and move forward to the flag. Then run.','Facing up, turn right. Byte stays in place and now faces right. Forward moves one square right.','You steered using Byte’s own left and right.',['Turn right','Turn left','Sea breeze','Look behind','Zigzag','Lighthouse run']],
 ['Star Trail','Waypoints','Star Scout','A waypoint is a stop along a route. Visit all the stars before you finish.','Collect every star and stop on the flag.','If a star is one square left, go left to pick it up, then come back right to continue.','You planned a route with several stops.',['One stop','Two stops','Backtrack','Star chain','Make a detour','Star catcher']],
 ['Bridge Bay','Connections','Bridge Builder','A path works only when its ends line up. A quarter turn can connect two pieces.','Tap tiles to turn the track. Connect the green dot to the flag.','Start at the green dot. Turn its track to point to a neighbor. Turn that neighbor so both tracks meet.','Your connected path carried the signal all the way to the flag.',['Tiny turn','The bend','Around the bay','Rocky road','Crossing','Winding bridge']],
 ['Paint Lab','Drawing with code','Trail Artist','Every time Byte moves, a brush paints the new square. Plan a path to make a picture.','Paint every dotted square. Stay off the blank squares.','Two right moves paint the two squares beside you. Go back over painted squares if you need to.','You made a picture by telling a computer where to move.',['Little corner','Square frame','The letter T','Bold zigzag','Spiral art','Robot face']],
 ['Moon Base','Variables','Moon Keeper','A variable is a named place to keep a value. Add or take away to change what it holds.','Follow the changes. Pick the final number in the named jar.','A jar starts at 2. Add 3 to get 5. Take 1 away. The jar now holds 4. A different jar keeps its own number.','You tracked a changing value and kept the jars separate.',['Moon rocks','Take away','Two changes','Two jars','Space samples','Moon mission']],
 ['Dragon Peak','Functions','Dragon Coder','A function is a group of steps with a name. Use its name to run all its steps.','Combine A and B to reach the flag. Then run your code.','If A means two right moves, A A moves four squares right. Each letter runs its entire group.','You called reusable groups of steps by name. That is how functions work!',['Meet the dragon','Forest flight','Dragon stairs','Mountain pass','Castle gate','Dragon champion']]
];
const pixelRows=[
 ['010','111','010'],['101','111','010'],['0010','0110','1111','0110'],['0000','1001','0000','0110'],['01110','10101','11111','01010','10001'],['10101','11111','01110','01110','11111']
];
const mirrorRows=[['10','01'],['010','111','010'].map((r,k)=>k===1?r:'001'),['100','010','001'],['0110','1111','0111','0001'],['1000','1101','0111','1110','1010'],['01110','11011','10101','11011','01111']];
const stages=[
 [route('',3,2,0,'RR','Facing up, turn right once. Then move forward two times.',{face:0}),
  route('',3,2,2,'UULL','Move forward twice before turning left.',{face:0}),
  route('',4,0,0,'RRDDD','You start facing right. Turn right at the bend.',{face:1}),
  route('',4,3,2,'LUUURR','You face right. Turn twice to face left.',{face:1}),
  route('',4,3,0,'URURUR','Alternate between facing up and facing right.',{face:0}),
  route('',5,4,4,'LLUULUU','Start by moving two squares left. Then turn right to face up.',{face:3})],
 [route('',3,2,0,'RRUU','Visit the lower right corner first.',{gems:[[2,2]],open:[[1,0],[0,0],[0,1]]}),
  route('',4,3,0,'UUURRRDDD','Take the longer path along the top.',{gems:[[0,0],[0,3]],open:[[3,1],[3,2]]}),
  route('',4,3,1,'UUURR','Step left for the bottom star and back right before going up.',{gems:[[3,0],[1,1]],open:[[3,0]]}),
  route('',5,4,0,'RRUUUURRDD','Follow the stars from the bottom to the top, then to the right.',{gems:[[4,2],[0,2],[0,4]],open:[[2,3]]}),
  route('',5,4,0,'UUUURRRR','At row three, go right twice and return to the left edge.',{gems:[[2,2],[0,0],[0,3]],open:[[2,1],[2,2],[3,0]]}),
  route('',5,4,2,'UULLUURRRRDD','Start with a trip to the bottom right and back. Next, visit the left side.',{gems:[[4,4],[2,0],[0,1],[0,4]],open:[[4,3],[4,4],[2,3]]})],
 [],
 [route('',3,2,0,'UURR','Go up twice, then right twice.'),
  route('',3,2,0,'UURRDDL','Travel around the outside. You can stop when all dots are painted.'),
  route('',4,3,1,'UUULRRR','Paint the stem first. Then cover both sides of the top.'),
  route('',4,0,0,'RRRDLLLDDRRR','Start across the top, then go back across the second row.'),
  route('',5,4,0,'UUUURRRRDDDDLLUUR','Follow the outer edge up, right and down. Curl into the middle.'),
  route('',5,0,0,'RRRRDDDDLLLLUUU','Paint the rim. Visit each eye from the top row.',{open:[[1,1],[1,3],[3,1],[3,2],[3,3]]})],
 [],
 [['R','U','AAB',3,2,0],['UU','RR','AB',3,2,0],['RU','UR','AAA',4,3,0],['RR','UU','ABAB',5,4,0],['LU','RU','AABB',5,4,2],['RU','LU','AABBBA',7,6,2]].map(([a,b,seq,n,r,c],k)=>{
    const macros={A:a,B:b};
    return route('',n,r,c,[...seq].map(x=>macros[x]).join(''), 'Start with '+seq[0]+'. Trace each tiny arrow before choosing the next group.',{macros});
  })
];
const puzzleWords=['CAT','SKY','BEE','SHIP','TREE','LEVEL'];
const clueWords=['SUN','MOON','APPLE','MAP','ROBOT','NOON','CAT','FISH','BOOK','STAR','KITE','HILL','EYE','SEA','FROG','PEAR','BOAT','NEST','LION','WIND','SNOW','WAVE','BIRD','DUCK','POND','PINK','TREE','LEVEL','BALL','BEE','OWL','SHIP','SUNNY'];
const colors=['blue','red','gold','green'];
const levelsFor=[
 [0,1,2,3,4,5].map(k=>({rows:pixelRows[k]})),
 mirrorRows.map(rows=>({rows})),
 ['A1 C3','B2 C1 A3','C4 A2 D1','D1 A3 B2 C4','A5 E2 B4 C3','C2 D5 B3 A1 E4'].map((v,k)=>({targets:v.split(' '),n:3+Math.floor(k/2)})),
 ['01','201','1210','3021','21203','310223'].map(s=>({seq:Array.from(s,Number)})),
 [],
 [],
 ['012','2013','3021','13020','212031','1230032'].map((s,k)=>({line:Array.from(s,Number),arrivals:Math.max(0,k-2)})),
 ['01','120','3021','1203','21021','231030'].map((s,k)=>({line:Array.from(s,Number),arrivals:Math.max(0,k-2)})),
 [[3,1,2],[8,3,6,1],[1,4,2,7],[8,7,3,9,1],[2,8,7,1,4,9],[9,6,4,8,2,1,5]].map((nums,k)=>({nums,down:[2,5].includes(k)})),
 [[2,1,3],[3,1,2],[4,2,3,1],[3,5,1,2,4],[5,4,3,2,1],[6,2,4,5,3,1]].map(nums=>({nums})),
 [['A'],['A','B'],['A','!B'],['A|B','C'],['!A','B','C'],['A|C','!B','D']].map((rule,k)=>({rule,lights:['0','00','01','000','100','0100'][k]})),
 [[2,4,2],[3,6,1],[6,5,1],[3,7,2],[2,10,3],[4,15,3]].map(([begin,goal,limit])=>({begin,goal,limit})),
 stages[0],stages[1],
 [['RR',3],['UURR',3],['RURR',4],['UUURDDRR',4],['RRUULLUURRRR',5],['UUUURRDDDRRUUU',5]].map(([path,n])=>({path,n})),
 stages[3],
 [[1,0,'A+2','A'],[5,0,'A-3','A'],[3,0,'A+4 A-2','A'],[1,2,'B+3 A+1','B'],[5,3,'B+1 A-2 B+2 A+1','A'],[2,4,'A+3 B-2 A-4 B+5 B-1','B']].map(([a,b,changes,jar])=>({a,b,changes:changes.split(' '),jar})),
 stages[5]
];
function mix(items,rand=Math.random){
  const a=[...items];
  for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function seeded(x){return ()=>((x=(1664525*x+1013904223)>>>0)/4294967296)}
function encodeWord(word,rand){return {word,key:mix([...new Set(word)],rand).join('')};}
function spies(k,rand){
  const pool=mix([0,1,2,3],rand);
  const target=[pool[0],pool[1],k%2];
  const [a,b,c]=target;
  const suspects=[target,[pool[1],b,c],[a,pool[2],c],[a,b,1-c],[pool[1],pool[2],c],[pool[1],pool[2],1-c]];
  return {target,suspects:mix(suspects.slice(0,[2,3,4,4,5,6][k]),rand),negative:k>2};
}
const hints=[
 'Read one row at a time. Tap each square that lines up with a 1.',
 'Begin next to the mirror. Move one square farther away on both sides.',
 'Find the letter along the top. Move down until you reach the number.',
 'Watch again. Say the picture names out loud as they light up.',
 'Look at just one clue first. Ignore agents that do not match it.',
 'Find the first letter in the key. Write the symbol next to it, then move one letter right.',
 'Find the leftmost parcel. Match its picture with a button below.',
 'Choose the block at the very top. After each delivery, check the top again.',
 'Compare the numbers. Start with the smallest for small to big, or the largest for big to small.',
 'Find a bigger number just before a smaller one. Tap the swap between them.',
 'Check each line of the rule. Green switches are on. A gray switch is off.',
 'Try working backward. If the target is even, could doubling reach it?',
 '', '',
 'Start at the green dot and work toward the flag. Each blue line must touch the next one.',
 '',
 'Watch the letter on the jar. Ignore changes to the other jar.',
 ''
];
chapterInfo.forEach(([title,skill,badge,lesson,prompt,example,reason,names],k)=>{
  const {color,shade}=worlds[k%6];
  const levels=names.map((name,j)=>{
    let spec=levelsFor[k][j];
    if(k===4)spec=spies(j,seeded(73+j));
    if(k===5)spec=encodeWord(puzzleWords[j],seeded(40+j));
    return {hint:hints[k],...spec,name};
  });
  worlds.push({title,skill,badge,lesson,prompt,example,reason,color,shade,levels});
});

