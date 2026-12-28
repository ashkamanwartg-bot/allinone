/* 1 · Starfall Cove: sequence, loops, random numbers and the first if. Follows the idea of the book's Star Hunter. */
(function (root) {
  'use strict';
  const BC = root.BC, { put, more, S } = BC.kit;
  const OTTER = `
+ when flag clicked | Every script needs a starter. The green flag is ours.
+ forever | The otter must keep following. Which block never stops?
+   go to [mouse-pointer] | Now give the loop one job. | Not a random place. We want the mouse.
`, OTTER2 = more(OTTER, `
+ when flag clicked | One sprite can have two scripts. This one is only for paddling.
+ forever
+   next costume | A costume is a picture. Swap pictures and the legs move.
+   wait (0.2) seconds | Without a rest the legs blur. | A short rest: less than half a second.
`);
  const D1 = `
+ when flag clicked | This script belongs to Drifter, the pink jelly.
+ go to x: (170) y: (100) | Start far from the otter, to be fair. | x is left and right. 170 is over on the right. | y is up and down. 100 is high up.
+ forever
+   move (2) steps | One small move, again and again. | Slow and dreamy: just 2.
+   if on edge, bounce | What should happen at the wall of the stage?
`, D2 = put(D1, 'go to x', `+ point in direction (pick random (-179) to (180)) | Right now it always leaves the same way. Turn it before the loop. | A surprise direction needs a dice. Drop one in the hole. | All the way round one side is -179. | And round the other side is 180.`),
    D3 = put(D2, 'if on edge', `
+   if <touching [Otter] ?> then | A question, asked on every trip round the loop. | The pointy hole wants a yes or no question. | Which sprite are we asking about?
+     start sound [oh] | This only happens when the answer is yes. | A soft falling sound: oh.
+     stop [all] | And the game is over.
`), D4 = BC.kit.edit(D3, 'move (2) steps', `-   move (2) steps | Always 2 is too easy. Take it out.
+   move ((Score) / (3)) steps | Let the score decide the speed. | A sum can go in a hole too. Pick the block that divides. | What is being shared out? The Score. | Divide by 3, so it grows gently.`);
  const CATCH = `if <touching [Otter] ?> then\n    start sound [oh]\n    stop [all]`;

  BC.CH.push({
    id: 1, title: 'Starfall Cove', idea: 'Loops, chance and the first if', world: '#9BD8DC', book: 'Star Hunter', pages: '30 to 47', powers: ['loop', 'decide'], toy: 'pond',
    skills: ['A forever loop keeps a game alive', 'x and y find any place on the stage', 'Random numbers make every game new', 'An if waits for a yes', 'A variable can set a speed'],
    project: { backdrops: ['bg-sea'], vars: { Score: 0 }, sprites: [S('Star', ['star'], 90, 60, { size: 72 }), S('Drifter', ['jellyA1', 'jellyA2'], 170, 100, { size: 62, rot: "don't rotate" }), S('Chaser', ['jellyB1', 'jellyB2'], -180, 110, { size: 62, rot: "don't rotate" }), S('Patroller', ['jellyC1', 'jellyC2'], 0, -130, { size: 62, rot: "don't rotate" }), S('Otter', ['otter1', 'otter2'], 0, 0, { size: 62, rot: 'left-right' })] },
    keys: [], mouse: true,
    hook: { say: 'Stars fell into the cove last night. The otter wants every one of them.', ask: 'Press the flag. Lead the otter with your mouse or finger. Catch stars, and keep away from the jellies.', wonder: 'Three jellies, three habits. Can you tell how each one decides where to go?' },
    plan: [['Otter', 'Goes wherever the pointer goes'], ['Star', 'Hides somewhere new each time it is caught'], ['Drifter', 'Wanders and bounces off the edges'], ['Chaser', 'Always turns towards the otter'], ['Patroller', 'Visits the same three places, over and over']],
    missions: [
      { name: 'Follow the pointer', first: 'We will build this game one small piece at a time. The otter comes first.', goal: 'The otter should go wherever your pointer goes.', parts: [['Otter', OTTER]], predict: ['What if we had left out the forever loop?', ['The otter follows, but slowly', 'The otter jumps once, then stays there', 'Nothing changes'], 1, 'Without the loop the block runs once. One look at the mouse, one jump, finished.'], run: 'Press the flag. Then move over the stage.', done: m => m.count.motion_goto > 40 && Math.hypot(m.find('Otter').x, m.find('Otter').y) > 20, idea: ['Forever', 'A forever loop runs its blocks, then starts again at the top. The computer checks the mouse 30 times every second.'] },
      { name: 'Paddle', goal: 'The otter should paddle while it swims.', parts: [['Otter', OTTER2]], predict: ['There are two forever loops now. Which one runs?', ['Only the first one', 'They take turns, one minute each', 'Both, at the same time'], 2, 'Each script runs by itself. That is why the otter can follow and paddle together.'], run: 'Press the flag and swim about.', done: m => m.count.looks_nextcostume > 6, idea: ['Two jobs, two scripts', 'Give each job its own script. Small scripts are easy to read and easy to mend.'] },
      { name: 'The Drifter', goal: 'The pink jelly should float along and turn back at the edges.', parts: [['Drifter', D1]], predict: ['Drifter moves 2 steps, 30 times a second. How far in one second?', ['2 steps', '32 steps', '60 steps'], 2, '30 lots of 2 is 60. Tiny steps add up when a loop repeats them.'], run: 'Press the flag. Watch it meet the edge.', done: m => m.count.bounce >= 1, idea: ['Small steps', 'Smooth movement is only a small step repeated very quickly.'] },
      { name: 'Any direction', goal: 'Drifter should set off a different way in every game.', parts: [['Drifter', D2]], predict: ['Where does the new block belong?', ['Before the loop, so it turns once', 'Inside the loop, so it turns all the time'], 0, 'Inside the loop it would spin to a new direction 30 times a second and only shiver on the spot.'], run: 'Press the flag three times. Does it leave the same way?', done: m => m.count.motion_movesteps > 60, idea: ['Random', 'Pick random is a dice. You choose the lowest and the highest number. The computer rolls.'] },
      { name: 'If it touches you', goal: 'If Drifter touches the otter, the game should stop.', parts: [['Drifter', D3]], predict: ['Drifter floats past and never touches the otter. What do the two blocks inside the if do?', ['They run anyway', 'They are skipped, every time round', 'They run once at the end'], 1, 'The answer keeps being no, so the loop steps over them and carries on.'], run: 'Press the flag. Let Drifter bump into the otter.', done: m => m.count['sound oh'] >= 1, idea: ['If', 'An if block asks a yes or no question. Yes: run what is inside. No: skip it.'] },
      { name: 'A star to catch', goal: 'Touching the star should add 1 point and send the star somewhere new.', needs: ['Score'], show: ['Score'], parts: [['Star', `
+ when flag clicked
+ set [Score] to (0) | A new game starts with no points.
+ forever
+   if <touching [Otter] ?> then | The star asks the same kind of question. | Drop the question in. | It is asking about the otter.
+     start sound [sparkle] | A happy sound this time. | Choose sparkle.
+     change [Score] by (1)
+     go to x: (pick random (-200) to (200)) y: (pick random (-150) to (150)) | Now hide somewhere new. | Roll a dice for left and right. | Far left. | Far right. | Roll another for up and down. | Near the bottom. | Near the top.
`]], predict: ['What if the star did not move after being caught?', ['You would score 1 point', 'The score would race up, 30 points a second', 'The game would stop'], 1, 'The loop asks again and again. The answer would stay yes, so every trip adds a point.'], run: 'Press the flag. Catch three stars.', done: m => m.vars.Score >= 3, idea: ['Variable', 'A variable is a box with a name. The box called Score remembers one number for the whole game.'] },
      { name: 'The Chaser', solo: true, goal: 'The amber jelly starts at x -180, y 110. Then, forever: point towards the Otter, move 1.5 steps, and if it touches the Otter, play oh and stop all.', show: ['Score'], parts: [['Chaser', `
! when flag clicked
! go to x: (-180) y: (110)
! forever
!   point towards [Otter]
!   move (1.5) steps
!   if <touching [Otter] ?> then
!     start sound [oh]
!     stop [all]
`]], extra: ['if on edge, bounce', 'go to [random position]'], tip: 'You have built every part of this before. Think about what goes inside the loop.', run: 'Press the flag. Can you catch stars while it follows?', done: m => m.count.motion_pointtowards > 60, idea: ['Aim, then step', 'Turning towards the otter on every trip makes it follow. Two blocks make a hunter.'] },
      { name: 'Faster with every star', goal: 'Drifter should speed up as the score grows.', show: ['Score'], parts: [['Drifter', D4]], predict: ['The score is 0 when the game begins. How fast is Drifter then?', ['It does not move at all', 'It moves 3 steps', 'It moves very fast'], 0, '0 shared by 3 is 0, so it waits. After 3 stars it moves 1 step each time, after 6 it moves 2.'], run: 'Press the flag. Catch a few stars and watch the pink jelly.', done: m => m.vars.Score >= 3, idea: ['A value can drive a value', 'Put a variable where a number was, and the game changes itself while you play.'] },
      { name: 'The Patroller', solo: true, goal: 'The mint jelly glides for ever between three places, 3 seconds each: (0, -130), then (200, 100), then (-200, 100). A second script watches for the Otter: if touching, play oh and stop all.', show: ['Score'], parts: [['Patroller', `
! when flag clicked
! forever
!   glide (3) secs to x: (0) y: (-130)
!   glide (3) secs to x: (200) y: (100)
!   glide (3) secs to x: (-200) y: (100)

! when flag clicked
! forever
!   if <touching [Otter] ?> then
!     start sound [oh]
!     stop [all]
`]], extra: ['point towards [Otter]'], tip: 'Why two scripts? A glide keeps its script busy for 3 whole seconds.', run: 'Play the whole game. How many stars can you catch?', done: m => m.count.motion_glidesecstoxy >= 2, idea: ['A busy script cannot look', 'While a glide runs, nothing else in that script happens. A second script keeps watch.'] }
    ],
    bugs: [
      { say: 'The otter jumps to the pointer once and then stays still.', sprite: 'Otter', code: `
when flag clicked
repeat (1)
  go to [mouse-pointer]
`, at: 1, o: ['Change repeat 1 into forever', 'Add a wait block', 'Make the otter bigger'], a: 0, fix: [['repeat (1)', 'forever']], w: 'Repeat 1 looks at the pointer one time. Forever keeps looking.' },
      { say: 'The score climbs by itself, even when the otter is nowhere near.', sprite: 'Star', code: `
when flag clicked
set [Score] to (0)
forever
  if <touching [Otter] ?> then
    start sound [sparkle]
    go to x: (pick random (-200) to (200)) y: (pick random (-150) to (150))
  change [Score] by (1)
`, at: 6, o: ['Change 1 to 0', 'Move it inside the if', 'Move it above forever'], a: 1, fix: [['\n  change [Score] by (1)', ''], ['start sound [sparkle]\n', 'start sound [sparkle]\n    change [Score] by (1)\n']], w: 'Outside the if it runs on every trip round the loop. Inside, it needs a yes first.' },
      { say: 'Chaser is scared of the otter. It swims away!', sprite: 'Chaser', code: `
when flag clicked
go to x: (-180) y: (110)
forever
  point towards [Otter]
  move (-1.5) steps
  if <touching [Otter] ?> then
    start sound [oh]
    stop [all]
`, at: 4, o: ['Change -1.5 to 1.5', 'Point towards the Star instead', 'Take out the if'], a: 0, fix: [['move (-1.5)', 'move (1.5)']], w: 'It looks at the otter, then steps backwards. A minus number of steps goes the other way.' },
      { say: 'Drifter trembles on the spot and goes nowhere.', sprite: 'Drifter', code: `
when flag clicked
set [Score] to (6)
go to x: (170) y: (100)
forever
  point in direction (pick random (-179) to (180))
  move ((Score) / (3)) steps
  if on edge, bounce
`, at: 4, o: ['Move it above the loop', 'Change it to point in direction 90', 'Put a wait after it'], a: 0, fix: [['  point in direction (pick random (-179) to (180))\n', ''], ['y: (100)\n', 'y: (100)\npoint in direction (pick random (-179) to (180))\n']], w: 'Inside the loop it picks a new way 30 times a second, so the little steps cancel out. Choose once, then go.' }
    ],
    easy: [
      { k: 'pick', q: 'The otter must follow the pointer for the whole game. Which loop?', o: ['::repeat (10)', '::forever', '::wait (1) seconds'], a: 1, w: 'Forever never runs out. Repeat 10 would stop after ten looks.' },
      R => { const a = R.int(3, 9), b = R.pick([5, 10, 20]); return { k: 'num', q: 'Pluck starts at x: 0. What is Pluck’s x at the end?', code: `when flag clicked\nrepeat (${a})\n  move (${b}) steps`, see: 'x', a: a * b, w: `${a} lots of ${b} is ${a * b}.` }; },
      { k: 'spot', q: 'Where will Pluck go?', code: 'when flag clicked\ngo to x: (-100) y: (100)', s: [[100, 100], [-100, -100], [100, -100], [-100, 100]], a: 3, w: 'x is -100, so left. y is 100, so up.' },
      { k: 'order', q: 'When it is caught, the star makes a sound, grows a little, then jumps away. Put the blocks in order.', code: ['when this sprite clicked', 'start sound [sparkle]', 'change size by (10)', 'go to [random position]'], w: 'The starter goes on top. After that, the order in the story is the order in the script.' },
      { k: 'ear', q: 'Listen to the tune. Which script is playing?', o: ['when flag clicked\nrepeat (3)\n  next costume', 'when flag clicked\nshow\nnext costume\nhide'], a: 0, w: 'You hear the same note again and again. That is what a loop sounds like.' },
      R => { const n = R.pick([5, 6, 8]); return { k: 'pick', q: `A block says “pick random 1 to ${n}”. Which number can never come out?`, o: ['1', String(n), String(n + 1)], a: 2, w: `The dice can land on 1, on ${n}, and on everything between. ${n + 1} is outside.` }; },
      R => { const a = R.int(3, 8), b = R.int(2, 6); return { k: 'num', q: `Score is ${a}. You catch ${b} more stars, and then a jelly touches you. What is the final score?`, a: a + b, w: `${a} + ${b} = ${a + b}. Touching a jelly ends the game, but nothing in the script takes points away.` }; }
    ],
    medium: [
      R => { const a = R.int(2, 5) * 10, b = R.int(2, 6) * 10; return { k: 'num', q: 'Pluck starts at y: 0. What is Pluck’s y at the end?', code: `when flag clicked\nchange y by (${a + b})\nchange y by (-${a})`, see: 'y', a: b, w: `Up ${a + b}, then down ${a}. That leaves ${b}.` }; },
      R => { const k = R.int(2, 9); return { k: 'num', q: 'How far does Pluck move?', code: `when flag clicked\nset [Score] to (${k * 3})\nmove ((Score) / (3)) steps`, vars: { Score: 0 }, see: 'x', a: k, w: `First work out the hole: ${k * 3} ÷ 3 = ${k}. Then move ${k} steps.` }; },
      { k: 'fill', q: 'A jelly should float about and never get stuck at the edge. Which block is missing?', code: 'when flag clicked\npoint in direction (45)\nforever\n  move (2) steps\n  ???', o: ['if on edge, bounce', 'next costume', 'show'], a: 0, w: 'On every trip it checks the edge. At the edge it turns back.' },
      { k: 'pick', q: 'This jelly touches the otter and nothing happens. Why?', code: 'when flag clicked\nif <touching [mouse-pointer] ?> then\n  stop [all]\nforever\n  move (2) steps', o: ['The question is asked only once, at the start', 'The jelly is too slow', 'Stop all does not work'], a: 0, w: 'The if stands outside the loop. The script asks once and never looks again.' },
      { k: 'spot', q: 'Where will Pluck stop?', code: 'when flag clicked\ngo to x: (-150) y: (0)\nrepeat (3)\n  change x by (50)\nchange y by (100)', s: [[0, 100], [-100, 100], [150, 0], [0, 0]], a: 0, w: 'From -150, three moves of 50 reach 0. Then up 100, once, because that block is outside the loop.' },
      R => { const a = R.int(1, 3), b = a + R.int(1, 3), t = R.pick([10, 20]); return { k: 'num', q: `Drifter moves ${a} steps each turn. Chaser moves ${b}. After ${t} turns, how many more steps has Chaser moved?`, a: (b - a) * t, w: `Chaser gains ${b - a} each turn. ${t} × ${b - a} = ${(b - a) * t}.` }; },
      { k: 'pick', q: 'One jelly drifts, one chases, one patrols. Amber never turns towards the otter. Mint visits the same three places. Which one chases?', o: ['Amber', 'Mint', 'Pink'], a: 2, w: 'Not Amber, because it never turns to the otter. Not Mint, because it patrols. Only Pink is left.' }
    ],
    hard: [
      R => { const a = R.int(2, 4), b = R.int(3, 5); return { k: 'num', q: 'How many times will Pluck hop?', code: `when flag clicked\nrepeat (${a})\n  repeat (${b})\n    change y by (10)\n    change y by (-10)`, see: 'count:motion_changeyby:2', a: a * b, w: `The inside loop hops ${b} times. The outside loop does all of that ${a} times. ${a} × ${b} = ${a * b}.` }; },
      { k: 'bug', q: 'Pluck should say Done! once, after swimming. Which block is in the wrong place?', code: 'when flag clicked\nrepeat (10)\n  move (10) steps\n  say [Done!] for (1) seconds', at: 3, fix: 'when flag clicked\nrepeat (10)\n  move (10) steps\nsay [Done!] for (1) seconds', w: 'Inside the loop it is said ten times. Move it below the loop.' },
      R => { const n = R.int(3, 5); let s = 0; for (let i = 1; i <= n; i++) s += i; return { k: 'num', q: 'The step grows on every trip. What is Pluck’s x at the end?', code: `when flag clicked\nset [Score] to (0)\nrepeat (${n})\n  change [Score] by (3)\n  move ((Score) / (3)) steps`, vars: { Score: 0 }, see: 'x', a: s, w: `The steps are ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')}, because Score goes up by 3 each time. That makes ${s}.` }; },
      { k: 'pick', q: 'Both scripts start with the flag. What happens?', code: 'when flag clicked\nglide (2) secs to x: (100) y: (0)\n\nwhen flag clicked\nsay [Hello!] for (2) seconds', o: ['Pluck glides, then talks', 'Pluck talks while gliding', 'Only the first script runs'], a: 1, w: 'Scripts with the same starter begin together.' },
      R => { const a = R.int(5, 9) * 10, b = R.int(1, 4) * 10; return { k: 'num', q: 'Pluck starts at x: 0, facing right. What is Pluck’s x at the end?', code: `when flag clicked\nmove (${a}) steps\nturn right (180) degrees\nmove (${b}) steps`, see: 'x', a: a - b, w: `${a} to the right. Half a turn. Then ${b} back. ${a} − ${b} = ${a - b}.` }; },
      { k: 'fill', q: 'Pluck must finish exactly at the start. Which block is missing?', code: 'when flag clicked\nrepeat (3)\n  move (90) steps\n  ???', o: ['turn right (60) degrees', 'turn right (90) degrees', 'turn right (120) degrees'], a: 2, see: 'home', w: 'A whole turn is 360. Three equal corners share it: 360 ÷ 3 = 120.' },
      { k: 'pick', q: 'Look at these jelly speeds: 0, 0, 0, 1, 1, 1, 2, 2, 2. The score went 0, 1, 2, 3 and so on. Which rule fits?', o: ['Score × 3', 'Score ÷ 3, leaving off any part steps', 'Score − 3'], a: 1, w: 'The speed goes up by one after every 3 points. That is sharing by 3.' }
    ],
    knobs: [['Chaser speed', 'Chaser', 'move', 'STEPS', 0.5, 6, 0.5], ['Patrol time', 'Patroller', 'glide', 'SECS', 1, 6, 0.5], ['Points', 'Star', 'change [Score]', 'VALUE', 1, 10, 1], ['Otter size', 'Otter', null, 'size', 30, 110, 5]],
    remix: ['Can the otter change colour with every star it catches?', 'Give Chaser a rest: 3 seconds of hunting, then 1 second of sleep.', 'Can you make Drifter shrink when the score passes 10?', 'Make a golden star that is worth 5 points but moves around.'],
    words: [['loop', 'Blocks that run again and again.'], ['sprite', 'A character or a thing on the stage.'], ['costume', 'One of the pictures a sprite can wear.'], ['random', 'Chosen by chance, like the roll of a dice.'], ['variable', 'A named box that remembers one thing.'], ['direction', 'The way a sprite is facing, in degrees.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
