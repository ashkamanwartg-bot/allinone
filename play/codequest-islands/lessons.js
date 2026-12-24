'use strict';
// Each grid uses the same language. B is Byte, F is the flag, # is a wall.
const worlds = [
  {
    title:'Maze Island', color:'#32b64b', shade:'#188238', skill:'Sequencing', badge:'Pathfinder',
    lesson:'A sequence is a list of steps. Byte follows each arrow in order.',
    prompt:'Tap arrows to reach the flag. Then press Run!',
    levels:[
      {name:'First steps', map:['##F','##.','B..'], hint:'Start with two steps right. Which way leads to the flag now?'},
      {name:'Around the trees',map:['#..F','#.##','..##','B###'],hint:'Go up one square, then turn right. Look for the path between the trees.'},
      {name:'Hidden trail', map:['F..##','##...','#..#.','#.###','#...B'],hint:'Start with three steps left. Go up twice, then follow the winding trail.'}
    ]
  },
  {
    title:'Pattern Park', color:'#f55394', shade:'#bf2468',skill:'Patterns',badge:'Pattern Pro',
    lesson:'A pattern repeats a group in the same order. Find the group and say it out loud.',
    prompt:'Which sweets are missing? Tap them in order.',
    levels:[
      {name:'Sweet pairs',group:[0,1],size:6,holes:[5],hint:'Say pink, blue, pink, blue. What comes after pink?'},
      {name:'Candy triples',group:[1,2,0],size:9,holes:[5,6],hint:'Look at the first three. After the lollipop, finish the group and start it again.'},
      {name:'Double trouble',group:[2,0,0,1],size:12,holes:[5,7,10],hint:'Each group has four sweets. The two pink candies always stay together.'}
    ]
  },
  {
    title:'Secret Codes',color:'#ff9b1c',shade:'#de6705',skill:'Symbol codes',badge:'Secret Agent',
    lesson:'A code key tells you which letter each picture stands for. The same picture always means the same letter.',
    prompt:'Use the key. Tap letters to read the spy message.',
    levels:[
      {name:'A sunny clue', key:'NUS',word:'SUN',hint:'Find the first picture in the key. Tap the letter beside that picture.'},
      {name:'Treasure trail',key:'TPAM',word:'MAP',hint:'Read the pictures from left to right. The first picture stands for M.'},
      {name:'A spy’s friend',key:'TBOR',word:'ROBOT',hint:'The second and fourth pictures match. Use the same letter for both.'}
    ]
  },
  {
    title:'Loop Lagoon',color:'#3389ff',shade:'#1657ce',skill:'Loops',badge:'Loop Legend',
    lesson:'A loop does the same steps again. Repeat 3 means to run the whole group three times.',
    prompt:'Pick arrows and a repeat number to reach the flag.',
    levels:[
      {name:'Ice slide',map:['####','B..F','####','####'],limit:1,hint:'One arrow can take you far! Choose right and count the squares to the flag.'},
      {name:'Snow stairs',map:['#.F','..#','B##'],limit:2,hint:'The first two steps are up, then right. How many times do you need that pair?'},
      {name:'Glacier climb',map:['###F','##..','#..#','B.##'],limit:2,hint:'Try one step right and one up. Count the little staircases.'}
    ]
  },
  {
    title:'Bug Hunt',color:'#9c67eb',shade:'#7041c2',skill:'Debugging',badge:'Bug Detective',
    lesson:'A bug is a mistake in the code. Watch Byte move to find it. Fixing a bug is called debugging.',
    prompt:'Tap a wrong arrow. Choose a new one, then run.',
    levels:[
      {name:'Wrong turn',map:['##F','##.','B..'],start:'RLUU',hint:'Try Run first. Watch the second arrow. Should Byte go back to the start?'},
      {name:'Garden gate',map:['..#F','#...','#.##','B..#'],start:'RUURUU',hint:'There is one bug. At step five, Byte must go around the tree.'},
      {name:'Two bugs',map:['##.F','.#.#','...#','B###'],start:'ULRRUR',hint:'Two arrows need fixing. Check steps two and four. Test after each change.'}
    ]
  },
  {
    title:'Rocket Logic',color:'#ff6446',shade:'#d23829',skill:'If-then rules',badge:'Logic Pilot',
    lesson:'An if-then rule tells a computer when to act. Launch if the rule is true. Otherwise, wait.',
    prompt:'Check the rule for each rocket. Launch or wait?',
    levels:[
      {name:'Fuel check',rule:'Launch if the tank is full.',items:['Full tank'],op:'one',rounds:[[1],[0],[1]],hint:'A check means yes. A cross means no. Wait if the tank is not full.'},
      {name:'All systems go',rule:'Launch if the tank is full AND the sky is clear.',items:['Full tank','Clear sky'],op:'and',rounds:[[1,0],[1,1],[0,1]],hint:'AND means both. You need two checks to launch.'},
      {name:'Backup power',rule:'Launch if the sun is out OR the battery is charged.',items:['Sun is out','Battery charged'],op:'or',rounds:[[0,0],[0,1],[1,1],[1,0]],hint:'OR means either one works. Only wait if you see two crosses.'}
    ]
  }
];
const direction = {U:[-1,0,'up'], R:[0,1,'right'], D:[1,0,'down'], L:[0,-1,'left']};
const sweets = ['pink candy','blue gumdrop','orange lollipop'];
const symbols = ['sun','gem','heart','moon'];
const isReady = (level,row) => level.op === 'or' ? row.some(Boolean) : row.every(Boolean);
const cellAt = (map,point) => map[point[0]]?.[point[1]];
function startPoint(map) {
  let r = map.findIndex(row=>row.includes('B'));
  return [r,map[r].indexOf('B')];
}
function follow(map,from,dir) {
  const [dy,dx] = direction[dir];
  const to = [from[0]+dy,from[1]+dx];
  const kind = cellAt(map,to);
  return {to, kind, blocked: !kind || kind === '#'};
}

