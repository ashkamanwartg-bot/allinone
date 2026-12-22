"use strict";
// Chapter numbering follows each print volume. Each row has two original comic beats.
const books = [
 { id:'safari', name:'Shape Safari', guide:'Pip', ages:[9,12], color:'#68e6ae',
   title:'Beast Academy 4A', author:'Jason Batterson and Shannon Rogers',
   url:'https://beastacademy.com/books/4A', contents:'https://beastacademy.com/u/pdfs/4A/samples/4A_Guide_ToC.pdf',
   intro:'Reflect a pattern, split a multiplication into pieces and grow powers one layer at a time.',
   chapters:[
    ['mirror','Shapes','Half the carving fell off the temple door!','Fold along the dotted line in your mind. Which squares would touch?'],
    ['array','Multiplication','A wall of jewels! I’ll lose count before I reach the last row.','Slide the divider. Two smaller rectangles can be easier to count than one big rectangle.'],
    ['powers','Exponents','Every vine splits into more vines. How fast will this jungle grow?','Start with one tip. Each split multiplies the number of tips by the same factor.']
   ]},
 { id:'detectives', name:'Logic Detectives', guide:'Scout', ages:[9,12], color:'#c6adff',first:4,
   title:'Beast Academy 4B',author:'Jason Batterson and Shannon Rogers',
   url:'https://beastacademy.com/books/4B', contents:'https://beastacademy.com/u/pdfs/4B/samples/4B_Guide_ToC.pdf',
   intro:'Find every possible pairing, share the evidence equally and solve a line-up of clues.',
   chapters:[
    ['count','Counting','All these disguises and just one detective! How many looks can I make?','Keep one item fixed and try every partner. Then change the first item.'],
    ['divide','Division','We found a pile of evidence tags. Each file holds the same number.','Make equal groups. If the leftovers can still fill a file, make one more.'],
    ['order','Logic','The suspects mixed up their places for the photo.','Find a clue that pins down one place. Chain the other clues to it.']
   ]},
 { id:'sky', name:'Cube Kingdom', guide:'Jet', ages:[10,13],color:'#ffb768',
   title:'Beast Academy 5A',author:'Jason Batterson, Shannon Rogers and Kyle Guillet',
   url:'https://beastacademy.com/books/5A',contents:'https://beastacademy.com/u/pdfs/5A/samples/5A_Guide_ToC.pdf',
   intro:'Peel apart 3D buildings, jump across zero and balance equations to rebuild a floating city.',
   chapters:[
    ['cubes','3D Solids','Our sky tower is blocking its own view. There are cubes I can’t see!','Lift off the top layers. Picture a whole floor before you count the next one.'],
    ['jump','Integers','My lift goes below the clouds too. Zero is just another stop.','Face right for a positive step, left for a negative one. Subtracting reverses the step.'],
    ['balance','Expressions & Equations','The cargo lift only flies if the two sides weigh the same.','Every box marked x has the same weight. Remove matching weights from both sides.']
   ]},
 { id:'tower',name:'The Logic Tower',guide:'Sage',ages:[11,15],color:'#94cdff',
   title:'The Game of Logic',author:'Lewis Carroll',url:'https://www.gutenberg.org/ebooks/4763',contents:'https://www.gutenberg.org/files/4763/4763-h/4763-h.htm',
   intro:'Use Carroll’s counter diagrams to mark what must exist, what cannot exist and what we still don’t know.',
   chapters:[
    ['lamps','New Lamps for Old','A red dot means there’s at least one. A grey cross means there’s nothing there.','An unmarked room is a mystery. Don’t turn a mystery into an empty room!'],
    ['cross','Cross Questions','One spell talks about rows and another talks about columns.','Read the two labels together. A red dot has to match both of them.'],
    ['crooked','Crooked Answers','Someone made one mistake in the register. Can you repair the evidence?','Check each counter against the clues. You might need to erase a claim that nobody made.'],
    ['hit','Hit or Miss','A spell can sound convincing and still go wrong.','Imagine one object that breaks the claim but obeys every clue. If it can exist, the claim can fail.']
   ]},
 { id:'carnival',name:'Puzzle Carnival',guide:'Kit',ages:[11,16],color:'#ff9abc',
   title:'Amusements in Mathematics',author:'Henry Ernest Dudeney',url:'https://www.gutenberg.org/ebooks/16713',contents:'https://www.gutenberg.org/cache/epub/16713/pg16713-images.html',
   intro:'Try 15 kinds of classic puzzle, from moving counters and river crossings to magic squares and mazes.',
   chapters:[
    ['coins','Arithmetical and Algebraical Problems','The till is jammed and I know only the total and the number of coins.','Pretend every coin is cheap. Each swap to an expensive coin adds the same amount.'],
    ['patch','Geometrical Problems','Someone took a rectangular bite out of my patchwork tent!','Imagine the whole rectangle. Subtract the missing corner to find how much cloth remains.'],
    ['lines','Points and Lines Problems','Every pair of lights needs a wire. I keep counting the same wires twice.','Add one light at a time. Each new light connects to every earlier one.'],
    ['slide','Moving Counter Problems','These counters can trade places using just one gap.','Work from the last move backwards. Which counter could slide into the gap?'],
    ['route','Unicursal and Route Problems','The parade needs to use every road exactly once.','Every arrival needs a departure, except at the ends. Look for junctions with an odd number of roads.'],
    ['group','Combination and Group Problems','My acrobats need a team with just the right total weight.','Pick all but one. Subtract their total to see who could fill the gap.'],
    ['queens','Chessboard Problems','Each queen wants her own spotlight. No two may see each other.','Look along rows, columns and both diagonals. A blocked square still lets a queen see through it.'],
    ['jugs','Measuring, Weighing, and Packing Puzzles','Two jugs, no measuring marks. How can I serve the exact amount?','Pour until one jug empties or the other fills. The leftover water is your new measure.'],
    ['river','Crossing River Problems','The boat needs a driver. It can carry just one extra crate.','Leave incompatible crates together only with the driver. You may bring a crate back.'],
    ['take','Problems Concerning Games','The last ticket wins! I want a move that works against every reply.','Find a pile size where whatever your rival takes, you can take the rest. Repeat that pattern.'],
    ['switch','Puzzle Games','Each light switch changes a whole little neighborhood.','Two presses cancel. Try a plan for the first row, then clear it using the row below.'],
    ['magic','Magic Square Problems','My magic square tumbled out of a top hat.','Every line needs the same sum. The middle number belongs at the center.'],
    ['maze','Mazes and How to Thread Them','The exit is in sight but there are fences everywhere.','Follow one corridor at a time. At a dead end, backtrack to the last fork.'],
    ['paradox','The Paradox Party','If I travel back faster, can I just average my two speeds?','A slow trip takes more time. Count the hours for each leg before averaging.'],
    ['pattern','Unclassified Problems','There’s a secret rhythm to the flashing numbers.','Write the gap between each pair. Are the gaps changing by a fixed amount?']
   ]},
 {id:'orbit',name:'Probability Patrol',guide:'Nova',ages:[12,16],color:'#88e3f8',
  title:'Introduction to Counting & Probability',author:'David Patrick',url:'https://artofproblemsolving.com/store/book/intro-counting',contents:'https://aops-cdn.artofproblemsolving.com/products/intro-counting/toc.pdf',
  intro:'Count paths between stars, run chance experiments and discover patterns hiding in Pascal’s triangle.',
  chapters:[
    ['list','Counting Is Arithmetic','Counting the first and last landing pads is trickier than it looks.','Count the jumps, then include your starting pad.'],
    ['restrict','Basic Counting Techniques','Some coordinates are off limits. Counting the safe ones takes forever.','Count all pairs first. Cross out the forbidden ones exactly once.'],
    ['repeat','Correcting for Overcounting','I switched two identical signal flags. The message still looks the same!','First imagine little serial numbers on them. Divide out the swaps that disappear when you erase the numbers.'],
    ['team','Committees and Combinations','The crew list has no ranks. The same names in another order still make one team.','Count ordered selections, then divide by all the ways to order each selected team.'],
    ['paths','More With Combinations','To reach the station I can go east or south at each turn.','Every shortest route is a string of moves. Choose which slots contain the east moves.'],
    ['detour','Some Harder Counting Problems','A broken relay changes the number of available flight paths.','Split a route at the relay. Each way in pairs with each way out.'],
    ['chance','Introduction to Probability','I can’t predict a single draw. I can still measure my chances.','Count the outcomes that work and divide by the number of equally likely outcomes.'],
    ['double','Basic Probability Techniques','After drawing a capsule, do I put it back? It matters!','Update the supply before the second draw. Multiply along one path through both events.'],
    ['dice','Think About It!','Two dice can show the same sum in several ways.','Use a row for the first die and a column for the second. Keep only pairs that fit the clue.'],
    ['area','Geometric Probability','My probe can land anywhere on the map with equal density.','Compare areas. Each square of the same size has the same chance.'],
    ['value','Expected Value','An unlucky spin doesn’t tell me if this game pays well.','Imagine landing once on every equally likely sector. Share the total payout across those spins.'],
    ['pascal','Pascal’s Triangle','Two paths meet at each interior station. How many ways can we get there?','Add the counts from the two stations just above. The edge stations each have one path.'],
    ['hockey','The Hockey Stick Identity','My course down a diagonal takes a sharp turn at the bottom.','Add the diagonal. Pascal’s rule rolls that total into one entry in the next row.'],
    ['binomial','The Binomial Theorem','Every bracket sends either an x or a number into each product.','Choose which brackets supply x. Multiply the other numbers, then count all those choices.'],
    ['final','More Challenging Problems','The rescue crew needs at least one specialist. How many teams qualify?','Start with every possible crew. Subtract the crews made entirely of non-specialists.']
  ]}
];
const perChapter = 24;
const rounds = ['Explore','Practice','Challenge'];
const activities = {};
const totalPuzzles = books.reduce((sum,b)=>sum+b.chapters.length*perChapter,0);
