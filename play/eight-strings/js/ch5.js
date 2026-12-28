/* 5 · Midnight Broom: one press one spark, spawning, copying a sprite, and a rule that drives the whole game. Follows the idea of the book's Doom on the Broom. */
(function (root) {
  'use strict';
  const BC = root.BC, { next, S } = BC.kit;
  const O1 = `
+ when flag clicked
+ go to x: (0) y: (0)
+ set [Score] to (0)
+ set [Lives~Score] to (3) | How many chances? | Choose Lives. | Three.
+ set [Game Speed~Score] to (1) | One number will drive every creature in the game. | Choose Game Speed. | Start at 1.
+ forever
+   if <key [right arrow] pressed?> then | Let the player turn the broom. | Ask about a key. | The right arrow.
+     turn right ((Game Speed) * (4)) degrees | How far? Let the Game Speed help to decide. | We need a times sum. | First the Game Speed, | times 4.
!   if <key [left arrow] pressed?> then | And the same for the left. This one comes ready-made.
!     turn left ((Game Speed) * (4)) degrees
`, O2 = next(O1, ['after', 'forever', `+   set [Game Speed~Score] to (((Score) / (10)) + (1)) | Now the rule. The more you score, the quicker everything gets. | Choose Game Speed. | The outside sum adds two things. | The first thing is a sharing sum. | The Score, | shared by 10. | Then add 1, so it never stops.`]),
    O3 = next(O2, ['end', `
+ when I receive [hit] | Something reached the owl.
+ change [Lives~Score] by (-1) | Take one chance away. | Choose Lives. | Minus 1.
+ start sound [boing] | A bump. | Choose boing.
+ if <(Lives) < (1)> then | Any chances left? | We need to compare. Which sign means less than? | Lives. | Less than 1 means none.
+   broadcast [game over~hit] | Then tell everybody. | Choose game over.
`]);
  const P1 = `
+ when flag clicked
+ hide
+ forever
+   if <key [space] pressed?> then | Is the player asking for a spark? | A key question. Space is right already.
+     create clone of [myself] | Then make one.
+     wait until <not <key [space] pressed?>> | Do not make another until the finger has gone. | Which block turns yes into no? | Is space pressed?
`, P2 = next(P1, ['end', `
+ when I start as a clone | The life of one spark.
+ go to [Owl] | Begin at the owl. | Choose Owl.
+ point in direction ([direction] of [Owl]) | Which way? Look up what the owl is doing. | A block that reads a fact. | From the Owl.
+ move (40) steps | Out to the tip of the broom. | 40 steps.
+ show
+ start sound [twang] | Listen! | Choose twang.
+ repeat until <touching [edge] ?> | Fly on until something is true. | A touching question. | The edge.
+   move (10) steps
+ delete this clone | Clean up after yourself.
`]);
  const B1 = `
+ when flag clicked
+ hide | The first bat never flies. It only makes others.
+ forever
+   wait (pick random (2) to (5)) seconds | Nobody should know when the next one is coming. | Roll a dice for the time. | At least 2 seconds. | At most 5.
+   create clone of [myself]

+ when I start as a clone
+ go to x: (0) y: (0) | To pick a fair spot far away, begin in the middle.
+ point in direction (pick random (-179) to (180)) | Face any way at all. | A dice. | One end of the dial. | The other end.
+ move (300) steps | Now go out as far as the stage allows. | 300 is plenty.
+ show
`, B3 = keepShow(B1, `
+ point towards [Owl] | Turn round and look at the owl. | Choose Owl.
+ repeat until <touching [Owl] ?> | Fly until it gets there. | A touching question. | The Owl.
+   move (Game Speed) steps | How fast? Use the number that drives everything. | Drop Game Speed in.
+ broadcast [hit] | It got through! Tell the others.
+ delete this clone
`), B4 = next(B3, ['after', 'move (Game Speed)', `
+   if <touching [Spark] ?> then | On the way, watch for sparks. | A touching question. | A Spark.
+     change [Score] by (1)
+     start sound [pop]
+     delete this clone | This bat has gone home.
`]);
  function keepShow(t, lines) { return next(t, ['after', 'show', lines]); }
  const SW = `
* when flag clicked | A swift is a bat in a hurry. Here is a copy of the bat’s first script.
* hide
* wait (10~1) seconds | Give the player some peace at first. Wait 10 seconds.
* forever
*   wait (pick random (6~2) to (10~5)) seconds | Swifts should be rare. From 6 | to 10 seconds.
*   create clone of [myself]

* when I start as a clone | And a copy of the second script.
* go to x: (0) y: (0)
* point in direction (pick random (-179) to (180))
* move (300) steps
* show
* point towards [Owl]
* repeat until <touching [Owl] ?>
*   move ((Game Speed) * (2)~Game Speed) steps | Twice as fast as a bat. | The Game Speed | times 2.
*   if <touching [Spark] ?> then
*     change [Score] by (2~1) | Harder to hit, so worth more: 2.
*     start sound [pop]
*     delete this clone
* broadcast [hit]
* delete this clone
`;

  BC.CH.push({
    id: 5, title: 'Midnight Broom', idea: 'Rules that drive the game', world: '#8FA3C9', book: 'Doom on the Broom', pages: '108 to 127', powers: ['sequence', 'connect', 'track'], toy: 'machine',
    skills: ['One press makes one spark', 'Not: turn a yes into a no', 'Start in the middle to be fair', 'One number that drives every sprite', 'A rule built from two sums', 'Copy a sprite, then change its values'],
    project: { backdrops: ['bg-woods'], vars: { Score: 0, Lives: 3, 'Game Speed': 1 }, msgs: ['hit', 'game over'], sprites: [S('Spark', ['spark'], 0, 0, { size: 80, hidden: true }), S('Puff', ['puff'], 0, 0, { hidden: true }), S('Bat', ['bat1', 'bat2'], -160, 110, { size: 75, rot: 'left-right' }), S('Swift', ['swift1', 'swift2'], 170, 120, { size: 75, rot: 'left-right' }), S('Kite', ['kite'], 170, -110, { size: 80, rot: 'left-right' }), S('Owl', ['owl'], 0, 0, { size: 80 }), S('Notice', ['b-over'], 0, 0, { hidden: true })] },
    keys: ['left arrow', 'right arrow', 'space'], mouse: false,
    hook: { say: 'Olwen the owl is learning to ride a broom. The night creatures all want a turn!', ask: 'Press the flag. Turn with left and right. Press space to send a spark, and shoo them home.', wonder: 'The game gets faster while you play. Nobody is pushing a button. What is?' },
    plan: [['Owl', 'Turns, and looks after Lives and Game Speed'], ['Spark', 'Makes one copy for each press of space'], ['Bat', 'Comes from anywhere, straight to the owl'], ['Swift', 'Is a bat with new values: rare and quick'], ['Kite', 'Comes closer in a spiral'], ['Puff', 'Bursts in a ring when the owl is bumped']],
    missions: [
      { name: 'Turn the broom', goal: 'Left and right should turn the owl. Game Speed decides how fast.', needs: ['Score', 'Lives', 'Game Speed'], show: ['Score', 'Lives', 'Game Speed'], parts: [['Owl', O1]], predict: ['Game Speed is 1, so each turn is 4 degrees. How big is each turn when Game Speed is 2?', ['4 degrees', '6 degrees', '8 degrees'], 2, '2 × 4 = 8. One small number makes the whole owl quicker.'], run: 'Press the flag. Turn all the way round.', done: m => m.count.motion_turnright > 10 || m.count.motion_turnleft > 10, idea: ['One number, many jobs', 'When many things should change together, let them all look at the same variable.'] },
      { name: 'One press, one spark', goal: 'Each press of space should make one copy, even if you hold it down.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Spark', P1]], predict: ['What if we left out the wait until block and held space for one second?', ['One spark', 'About 30 sparks', 'No sparks'], 1, 'The loop goes round 30 times a second, and each time the answer would be yes.'], run: 'Press the flag, then press space a few times. You cannot see the sparks yet.', done: m => m.count.clones >= 3, idea: ['Not', 'Not flips an answer. “Wait until not pressed” means: wait until the finger has gone.'] },
      { name: 'Away it flies', goal: 'A spark leaves the tip of the broom and flies to the edge.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Spark', P2]], predict: ['The spark is in the air. You turn the owl. What does the spark do?', ['It turns as well', 'It keeps going the same way', 'It comes back'], 1, 'It read the owl’s direction once, at the start. After that it does not look again.'], run: 'Press the flag. Turn and send sparks all around.', done: m => m.count['sound twang'] >= 3, idea: ['Look once, or keep looking', 'A block above the loop reads a fact once. The same block inside the loop would read it again and again.'] },
      { name: 'Something in the dark', goal: 'Every few seconds, a bat should appear far away.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Bat', B1]], predict: ['Why does the bat go to the middle first?', ['To frighten the owl', 'So that every direction is equally far away', 'It has to rest'], 1, 'Start in the middle, face any way, walk out. That gives a fair spot all round the edge.'], run: 'Press the flag. Wait. Where do they appear?', done: m => m.count.looks_show >= 3 || m.count.clones >= 3, idea: ['Spawning', 'A hidden sprite that makes clones at surprise times is called a spawner. Many games use one.'] },
      { name: 'Straight for the owl', goal: 'Each bat flies to the owl. If it arrives, it sends the message hit.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Bat', B3]], predict: ['When does the broadcast block run?', ['On every trip round the loop', 'Only when the loop has finished', 'Never'], 1, 'It stands below the loop. The loop finishes only when the bat touches the owl.'], run: 'Press the flag. Let one bat arrive.', done: m => m.count['msg hit'] >= 1, idea: ['After the loop', 'Blocks below a repeat until run once, when the answer has turned to yes.'] },
      { name: 'The rule', goal: 'A spark sends a bat home for 1 point. The points make everything faster.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Bat', B4], ['Owl', O2]], predict: ['The rule is: Score ÷ 10, then add 1. What is Game Speed when the Score is 20?', ['2', '3', '21'], 1, '20 ÷ 10 is 2. Then add 1. That makes 3.'], run: 'Press the flag. Send a few bats home and watch Game Speed.', done: m => m.vars.Score >= 2, idea: ['A rule', 'Put a number in, follow the rule, get a number out. In maths this is called a function.'] },
      { name: 'Three lives', goal: 'Each hit takes a life. With no lives left, the game ends.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Owl', O3], ['Notice', `
! when flag clicked
! hide

! when I receive [game over]
! go to [front] layer
! show
! start sound [gong]
! stop [all]
`]], predict: ['Who should change the number of lives?', ['Every bat, swift and kite', 'Only the owl, when it hears hit'], 1, 'With one place to count, there is only one script to check if something goes wrong.'], run: 'Press the flag. Let three creatures through.', done: m => m.count['msg hit'] >= 3 || m.count['msg game over'], idea: ['One place for each job', 'Many senders, one listener. The bats only say what happened. The owl decides what it means.'] },
      { name: 'A ring of puffs', solo: true, goal: 'When it receives hit, the puff goes to the Owl, then 24 times: create a clone of itself and turn right 15 degrees. Each clone shows, then 12 times moves 6 steps and changes the ghost effect by 8, and is deleted.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Puff', `
! when I receive [hit]
! go to [Owl]
! repeat (24)
!   create clone of [myself]
!   turn right (15) degrees

! when I start as a clone
! show
! repeat (12)
!   move (6) steps
!   change [ghost] effect by (8)
! delete this clone
`]], extra: ['wait (1) seconds', 'forever'], tip: '24 turns of 15 degrees: 24 × 15 = 360. That is one whole ring.', run: 'Press the flag and let a bat bump the owl.', done: m => m.count['msg hit'] >= 1 && m.count.clones >= 24, idea: ['A loop makes a circle', 'Turn a little, make one, turn a little, make one. When the turns add up to 360, the ring closes.'] },
      { name: 'The swift', goal: 'Copy the bat. Then change its values to make it rare, quick and worth 2.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Swift', SW]], predict: ['Game Speed is 3. How fast does a swift fly?', ['3', '5', '6'], 2, '3 × 2 = 6. A swift is always twice as fast as a bat, however fast the game is.'], run: 'Press the flag. The first swift comes after about 16 seconds.', done: m => m.clock > 420, idea: ['Twice as fast, always', 'Times 2 keeps the swift ahead at every speed. Add 2 would matter less and less as the game speeds up.'] },
      { name: 'The spiral kite', solo: true, goal: 'Flag: hide, then forever wait 8 to 12 seconds and create a clone of itself. Clone: go to 0, 0, point in a random direction, move 300, show. Repeat until touching the Owl: point towards the Owl, turn right 80 degrees, move Game Speed × 3 steps, and if touching a Spark, change Score by 3 and delete this clone. After the loop: broadcast hit and delete this clone.', show: ['Score', 'Lives', 'Game Speed'], parts: [['Kite', `
! when flag clicked
! hide
! forever
!   wait (pick random (8) to (12)) seconds
!   create clone of [myself]

! when I start as a clone
! go to x: (0) y: (0)
! point in direction (pick random (-179) to (180))
! move (300) steps
! show
! repeat until <touching [Owl] ?>
!   point towards [Owl]
!   turn right (80) degrees
!   move ((Game Speed) * (3)) steps
!   if <touching [Spark] ?> then
!     change [Score] by (3)
!     delete this clone
! broadcast [hit]
! delete this clone
`]], extra: ['turn left (15) degrees'], tip: 'Face the owl, then turn away by 80 degrees. Almost sideways, but a tiny bit closer each time.', run: 'Play the whole game. How far can you get?', done: m => m.clock > 420, idea: ['Almost sideways', 'At 90 degrees it would circle for ever. At 80, each step goes a little inwards. That makes a spiral.'] }
    ],
    bugs: [
      { say: 'Hold space, and a whole stream of sparks pours out.', sprite: 'Spark', code: `
when flag clicked
hide
forever
  if <key [space] pressed?> then
    create clone of [myself]
    wait until <key [space] pressed?>

when I start as a clone
go to [Owl]
point in direction ([direction] of [Owl])
move (40) steps
show
repeat until <touching [edge] ?>
  move (10) steps
delete this clone
`, at: 5, o: ['Put a not in front of the question', 'Change space to any', 'Take the block out'], a: 0, fix: [['wait until <key [space] pressed?>', 'wait until <not <key [space] pressed?>>']], w: 'It waits until space is pressed, and it is. So there is no wait at all. It should wait until space is not pressed.' },
      { say: 'All the sparks fly to the right, whichever way the owl is looking.', sprite: 'Spark', code: `
when flag clicked
hide
forever
  if <key [space] pressed?> then
    create clone of [myself]
    wait until <not <key [space] pressed?>>

when I start as a clone
go to [Owl]
point in direction (90)
move (40) steps
show
repeat until <touching [edge] ?>
  move (10) steps
delete this clone
`, at: 8, o: ['Use the direction of the Owl', 'Use a random direction', 'Use 0'], a: 0, fix: [['direction (90)', 'direction ([direction] of [Owl])']], w: '90 is always right. The spark has to look up which way the owl is facing now.' },
      { say: 'At the start of the game nothing moves. The bats hang still.', sprite: 'Owl', code: `
when flag clicked
go to x: (0) y: (0)
set [Score] to (0)
set [Lives] to (3)
forever
  set [Game Speed] to ((Score) / (10))
  if <key [right arrow] pressed?> then
    turn right (4) degrees
  if <key [left arrow] pressed?> then
    turn left (4) degrees
`, at: 5, o: ['Add 1 after sharing', 'Share by 1', 'Set the Score to 100'], a: 0, fix: [['((Score) / (10))', '(((Score) / (10)) + (1))']], w: 'With a score of 0, the rule gives 0 ÷ 10 = 0. Adding 1 makes sure there is always some speed.' },
      { say: 'One bat bumps the owl, and all three lives are gone.', sprite: 'Bat', code: `
when flag clicked
hide
forever
  wait (2) seconds
  create clone of [myself]

when I start as a clone
go to x: (0) y: (0)
point in direction (pick random (-179) to (180))
move (300) steps
show
point towards [Owl]
forever
  move (3) steps
  if <touching [Owl] ?> then
    broadcast [hit]
`, at: 14, o: ['Delete the clone after the broadcast', 'Send the message twice', 'Make the bat smaller'], a: 0, fix: [['    broadcast [hit]\n', '    broadcast [hit]\n    delete this clone\n']], w: 'The bat stays and goes on touching the owl, so it sends hit 30 times a second. After one bump, it should go.' }
    ],
    easy: [
      { k: 'pick', q: 'The answer to “is space pressed?” is no. What does “not (is space pressed?)” answer?', o: ['Yes', 'No'], a: 0, w: 'Not flips the answer. No becomes yes.' },
      R => { const a = R.int(2, 6), b = R.pick([2, 3, 4]); return { k: 'num', q: `The rule is: Game Speed × ${b}. Game Speed is ${a}. What comes out?`, a: a * b, w: `${a} × ${b} = ${a * b}.` }; },
      { k: 'pick', q: 'Which sprite makes the spark’s clones?', o: ['The owl', 'The hidden first spark', 'The bat'], a: 1, w: 'The first spark is hidden and never flies. It only listens for the key and makes copies.' },
      R => { const n = R.pick([[36, 10], [24, 15], [12, 30], [8, 45], [18, 20]]); return { k: 'num', q: `Each clone turns ${n[1]} degrees more than the last. How many clones make a whole ring of 360?`, a: n[0], w: `360 ÷ ${n[1]} = ${n[0]}.` }; },
      { k: 'order', q: 'Write the life of a spark. It appears, flies to the edge, and is deleted.', code: ['when I start as a clone', 'show', 'repeat until <touching [edge] ?>\n  move (10) steps', 'delete this clone'], w: 'Delete is the end of its life, so it must come after the flight.' },
      R => { const l = R.int(3, 6), h = R.int(1, l - 1); return { k: 'num', q: `Olwen has ${l} lives. She hears hit ${h} ${h > 1 ? 'times' : 'time'}. How many lives are left?`, a: l - h, w: `Each hit takes 1. ${l} − ${h} = ${l - h}.` }; },
      { k: 'ear', q: 'Which script is playing? Listen for the notes after the loop.', o: ['when flag clicked\nrepeat (3)\n  move (10) steps\nhide', 'when flag clicked\nrepeat (3)\n  move (10) steps\n  hide', 'when flag clicked\nhide\nrepeat (3)\n  move (10) steps'], a: 0, w: 'Three notes the same, and then one different note at the end. That block is below the loop.' }
    ],
    medium: [
      R => { const s = R.int(1, 6) * 10; return { k: 'num', q: 'What is Game Speed at the end?', code: `when flag clicked\nset [Score] to (${s})\nset [Game Speed] to (((Score) / (10)) + (1))`, vars: { Score: 0, 'Game Speed': 0 }, see: 'var:Game Speed', a: s / 10 + 1, w: `Inside first: ${s} ÷ 10 = ${s / 10}. Then add 1.` }; },
      { k: 'pick', q: 'A rule machine turns 1 into 3, 2 into 5, and 3 into 7. What is the rule?', o: ['Add 2', 'Times 2, then add 1', 'Times 3'], a: 1, w: 'Try each one. 1 × 2 + 1 = 3. 2 × 2 + 1 = 5. 3 × 2 + 1 = 7. All three fit.' },
      { k: 'fill', q: 'Hold the mouse button, and Pluck should jump only once. Which block is missing?', code: 'when flag clicked\nforever\n  if <mouse down?> then\n    change y by (20)\n    ???', o: ['wait until <not <mouse down?>>', 'wait until <mouse down?>', 'stop [all]'], a: 0, w: 'Wait until the finger has gone. Then one press makes one jump.' },
      R => { const g = R.int(2, 4), t = R.int(3, 6) * 10; return { k: 'num', q: `A bat flies ${g} steps a turn. A swift flies twice as fast. The owl is ${t * g * 2} steps away. How many turns does the swift need?`, a: t, w: `The swift does ${g * 2} steps a turn. ${t * g * 2} ÷ ${g * 2} = ${t}.` }; },
      { k: 'pick', q: 'What does Pluck do here?', code: 'when flag clicked\nrepeat until <touching [edge] ?>\n  move (10) steps\nsay [Done]', o: ['Says Done at every step', 'Says Done once, at the edge', 'Never says Done'], a: 1, w: 'Say stands below the loop. It waits for the loop to finish.' },
      R => { const a = R.int(2, 5), b = R.int(2, 9); return { k: 'num', q: 'What is Pluck’s x at the end?', code: `when flag clicked\nset [Game Speed] to (${a})\nmove (((Game Speed) * (10)) + (${b})) steps`, vars: { 'Game Speed': 0 }, see: 'x', a: a * 10 + b, w: `${a} × 10 = ${a * 10}. Then add ${b}: ${a * 10 + b}.` }; },
      { k: 'pick', q: 'Three broadcasts arrive: hit, hit, win. Lives is 3. The owl has “when I receive hit: change Lives by -1”. What is Lives now?', o: ['0', '1', '2'], a: 1, w: 'Only the two hits matter to this script. 3 − 2 = 1.' }
    ],
    hard: [
      { k: 'pick', q: 'Which rule turns 2 into 7 and 5 into 13?', o: ['Add 5', 'Times 2, then add 3', 'Times 3, then add 1'], a: 1, w: 'Add 5 gives 7 and 10. Times 3 add 1 gives 7 and 16. Only times 2 add 3 gives 7 and 13. Always test a rule twice!' },
      R => { const a = R.int(2, 4), s = R.int(2, 4); let x = 0, g = 1; for (let i = 0; i < a; i++) { x += g * 10; g *= s; } return { k: 'num', q: 'What is Pluck’s x at the end?', code: `when flag clicked\nset [Game Speed] to (1)\nrepeat (${Math.min(a, 3)})\n  move ((Game Speed) * (${10})) steps\n  set [Game Speed] to ((Game Speed) * (${s > 3 ? 3 : s}))`, vars: { 'Game Speed': 0 }, see: 'x', a: (() => { let x = 0, g = 1; const m = s > 3 ? 3 : s; for (let i = 0; i < Math.min(a, 3); i++) { x += g * 10; g *= m; } return x; })(), w: `Game Speed is multiplied by ${s > 3 ? 3 : s} after each move. Write down every move, then add them up.` }; },
      { k: 'bug', q: 'Pluck should look at the mouse once, then fly straight. Now it keeps turning. Which block is in the wrong place?', code: 'when flag clicked\nrepeat (20)\n  point towards [mouse-pointer]\n  move (5) steps', at: 2, fix: 'when flag clicked\npoint towards [mouse-pointer]\nrepeat (20)\n  move (5) steps', w: 'Inside the loop it looks again every time. Above the loop it looks once.' },
      { k: 'pick', q: 'Bats: a new one every 4 seconds. You can send one home every 5 seconds. What will happen after a long time?', o: ['The number of bats stays the same', 'There are more and more bats', 'There will be no bats'], a: 1, w: 'In 20 seconds 5 arrive and only 4 leave. The gap keeps growing.' },
      R => { const d = R.pick([30, 45, 60, 90]), n = 360 / d; return { k: 'num', q: `Pluck repeats: move 20, turn right ${d} degrees. After how many turns does Pluck first come back to the start?`, a: n, w: `The turns must add up to a whole circle: 360 ÷ ${d} = ${n}.` }; },
      { k: 'fill', q: 'The score should go up by 1 for the first hit, 2 for the second, 3 for the third. Which block is missing?', code: 'when flag clicked\nset [Score] to (0)\nset [Hits] to (0)\nrepeat (3)\n  change [Hits] by (1)\n  ???', vars: { Score: 0, Hits: 0 }, o: ['change [Score] by (1)', 'change [Score] by (Hits)', 'set [Score] to (Hits)'], a: 1, w: 'Hits is 1, then 2, then 3. Adding Hits each time gives 1 + 2 + 3 = 6.' },
      { k: 'pick', q: 'Olwen says: “It is not true that no bat came.” What does she mean?', o: ['No bat came', 'At least one bat came', 'All the bats came'], a: 1, w: 'Two nots undo each other. “Not no bat” means some bat did come. It does not say how many.' }
    ],
    knobs: [['Lives', 'Owl', 'set [Lives]', 'VALUE', 1, 9, 1], ['Spark speed', 'Spark', 'move (10)', 'STEPS', 4, 30, 2], ['Spiral angle', 'Kite', 'turn right (80)', 'DEGREES', 45, 90, 5], ['Owl size', 'Owl', null, 'size', 40, 140, 10]],
    remix: ['Add a kind whale that gives you an extra life when a spark touches it.', 'Make a shy wisp that fades in and out with the ghost effect.', 'Can the owl fly about the stage as well as turn?', 'Point the owl towards the mouse and shoot with the mouse button.'],
    words: [['rule', 'What to do with a number to get a new one.'], ['function', 'A rule: one number goes in and one comes out.'], ['spawn', 'To make a new creature appear in a game.'], ['degree', 'A tiny turn. 360 of them make a whole circle.'], ['life', 'One more chance to keep playing.'], ['spiral', 'A curve that goes round and gets closer to the middle.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
