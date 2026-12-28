/* 2 · Moonlit Pantry: questions with two answers, walls, and messages. Follows the idea of the book's Cheese Chase. */
(function (root) {
  'use strict';
  const BC = root.BC, { put, more, edit, S } = BC.kit;
  const N1 = `
+ when flag clicked
+ go to x: (-200) y: (75) | Begin in the first corridor. | Far to the left. | A little above the middle.
+ forever | A game keeps asking: is a key down now? And now?
+   if <key [any~space] pressed?> then | Only run if the answer is yes. | The hole needs a question about the keyboard. | It does not matter which key. Choose any.
+     move (5) steps | Yes? Then scurry. | 5 is quick, but easy to steer.
`, N2 = put(N1, 'forever', `
+   if <key [right arrow] pressed?> then | Before Nib moves, find out which way. | Another question. | The right arrow.
+     point in direction (90) | 90 faces right.
+   if <key [left arrow] pressed?> then | Now the other way. | Ask again. | The left arrow.
+     point in direction (-90) | Left is the opposite of right, so put a minus in front.
`), N3 = put(N2, 'point in direction (-90)', `
*   if <key [up arrow~left arrow] pressed?> then | Here is a copy of the last question. Snap it underneath. | A copy still has the old key in it. Which key now?
*     point in direction (0~-90) | Up is the top of the dial. What number is that?
*   if <key [down arrow~left arrow] pressed?> then
*     point in direction (180~-90) | Down is half a turn away from up.
`), N4 = put(N3, 'move (5) steps', `
+     if <touching [Shelves] ?> then | After the step, look around. | Which question tells us we hit something? | The shelves are the walls.
+       move (-5) steps | We went too far. Undo it! | The same step, backwards.
`);
  const C1 = `
+ when flag clicked
+ set [Score] to (0)
+ forever
+   go to x: (pick random (-200) to (200)) y: (pick random (-150) to (150)) | Put the cheese somewhere new. | Roll for left and right. | Far left. | Far right. | Roll for up and down. | Near the bottom. | Near the top.
+   wait until <touching [Nib] ?> | Now the script should pause until something is true. | Until what? | Until Nib arrives.
+   start sound [squeak] | Yum! | Choose squeak.
+   change [Score] by (10) | Cheese is worth 10.
`;
  const B1 = `
+ when flag clicked
+ go to x: (90) y: (-90)
+ forever
+   move (4) steps | Straight down the corridor.
+   if <touching [Shelves] ?> then
+     move (-4) steps | Back out of the wall first.
+     if <(pick random (1) to (2)) = (1)> then | Now choose a way to turn. This block has two paths. | We need a question that compares two things. | First, roll a dice. | It only needs two sides. | Is it a 1?
+       turn right (90) degrees | One path: a square turn to the right.
      else
+       turn left (90) degrees | The other path: a square turn to the left.
+   next costume
`, B2 = put(B1, 'turn left', `
+   if <touching [Nib] ?> then | One more question on each trip. | | Has it bumped into Nib?
+     broadcast [game over] | A broadcast is a message that every sprite can hear.
`);
  const O1 = `
+ when flag clicked
+ hide | The notice stays out of sight until the end.

+ when I receive [game over] | It listens for the message.
+ go to [front] layer
+ show
+ start sound [oh] | | Choose oh.
+ stop [all]
`, O2 = put(O1, 'show', `
+ if <(Score) > (High Score)> then | Before the game stops, is this the best score ever? | A question that compares. Which sign means more than? | First hole: the score now. | Second hole: the best one so far.
+   set [High Score~Score] to (Score) | Yes: remember it. | We are changing the High Score, not the Score. | Copy the Score into it.
`);

  BC.CH.push({
    id: 2, title: 'Moonlit Pantry', idea: 'If, else and messages', world: '#EFD8AE', book: 'Cheese Chase', pages: '50 to 71', powers: ['decide', 'connect'], toy: 'fork',
    skills: ['Ask about a key, then act', 'Try, check, undo: how walls work', 'If and else: a fork in the road', 'Wait until something is true', 'Sprites talk with broadcasts', 'Keep the best score with a comparison'],
    project: { backdrops: ['bg-pantry'], vars: { Score: 0, 'High Score': 0 }, msgs: ['game over'], sprites: [S('Shelves', ['maze'], 0, 0), S('Cheese', ['cheese'], 90, 90, { size: 62 }), S('Beetle', ['beet1', 'beet2'], 90, -90, { size: 55 }), S('Wisp', ['wisp'], 200, -150, { size: 50, rot: "don't rotate" }), S('Nib', ['nib1', 'nib2'], -200, 75, { size: 45 }), S('Notice', ['b-over'], 0, 0, { hidden: true })] },
    keys: ['up arrow', 'down arrow', 'left arrow', 'right arrow'], mouse: false,
    hook: { say: 'It is midnight. Nib the mouse can smell cheese somewhere between the shelves.', ask: 'Press the flag. Steer Nib with the arrow keys. Eat the cheese, and keep away from the beetle and the wisp.', wonder: 'The shelves are only a picture. So what stops Nib from walking through them?' },
    plan: [['Nib', 'Turns and runs when a key is pressed'], ['Shelves', 'Is a picture that others can bump into'], ['Cheese', 'Waits to be eaten, then moves'], ['Beetle', 'Runs straight, and picks a turn at every wall'], ['Wisp', 'Comes and goes, and drifts through walls'], ['Notice', 'Waits in secret until the game is over']],
    missions: [
      { name: 'Run on a key', goal: 'Nib should run while a key is held down.', parts: [['Nib', N1]], predict: ['Hold the up arrow. Which way will Nib run?', ['Up', 'To the right', 'Nib will not move'], 1, 'The script says “any key: move”. Nothing in it mentions up, so Nib keeps facing right.'], run: 'Press the flag. Hold the up arrow, then the left arrow.', done: m => m.count.motion_movesteps > 25, idea: ['Exactly what you say', 'The computer does not guess what you meant. It only does what the blocks say.'] },
      { name: 'Turn first', goal: 'The right and left arrows should turn Nib before the move.', parts: [['Nib', N2]], predict: ['Why do the turning blocks go above the move?', ['So Nib turns first, then runs the new way', 'It makes no difference', 'So Nib runs faster'], 0, 'Blocks run from the top down. Turn first, and the move goes the right way at once.'], run: 'Press the flag. Try right and left.', done: m => m.count.motion_pointindirection > 20 && Math.abs(m.find('Nib').dir) === 90, idea: ['Order matters', 'Same blocks, different order, different game.'] },
      { name: 'Copy, then change', goal: 'Copy a question for up and for down. Then mend the copies.', parts: [['Nib', N3]], predict: ['What if you forget to change the 0 in the copy for up?', ['The up arrow would turn Nib to the left', 'The up arrow would do nothing', 'The game would stop'], 0, 'The copy still says -90, which is left. A copy keeps every old value until you change it.'], run: 'Press the flag. Run in all four directions.', done: m => m.count.motion_pointindirection > 40, idea: ['Copies carry old values', 'Copying is quick, but read each copy again. What must be different this time?'] },
      { name: 'Solid shelves', goal: 'If Nib touches the shelves, undo the step.', parts: [['Nib', N4]], predict: ['Nib steps into the wall and back out. Will you see it shake?', ['Yes, it will tremble', 'No, both moves happen before the picture is drawn'], 1, 'The stage is only drawn at the end of each trip round the loop. The bad step is undone before anyone sees it.'], run: 'Press the flag. Run straight into a wall.', done: m => m.count.motion_movesteps > 60, idea: ['Try, check, undo', 'Do the move. Check it. If it was a bad move, take it back. Chess programs think this way too.'] },
      { name: 'Find the cheese', goal: 'The cheese waits. When Nib arrives it adds 10 and moves.', needs: ['Score'], show: ['Score'], parts: [['Cheese', C1]], predict: ['What is this script doing while Nib is far away?', ['Moving the cheese around', 'Nothing. It has paused at the wait until block', 'Adding points'], 1, 'Wait until holds the script right there. The blocks below run only when the answer turns to yes.'], run: 'Press the flag. Eat two pieces of cheese.', done: m => m.vars.Score >= 20, idea: ['Wait until', 'It keeps asking one question, and lets the script go on only when the answer is yes.'] },
      { name: 'The beetle at the crossroads', goal: 'At a wall the beetle rolls a dice: right on a 1, left if not.', show: ['Score'], parts: [['Beetle', B1]], predict: ['The dice shows a 2. What does the beetle do?', ['Turns right', 'Turns left', 'Turns right and then left'], 1, '2 is not 1, so the answer is no, and the else path runs. Never both paths, and never neither.'], run: 'Press the flag. Follow the beetle for a while.', done: m => m.count.motion_turnleft + m.count.motion_turnright >= 5, idea: ['If and else', 'One question, two paths. Exactly one of them runs.'] },
      { name: 'Caught!', goal: 'When the beetle touches Nib, send a message. The notice hears it and ends the game.', show: ['Score'], parts: [['Beetle', B2], ['Notice', O1]], predict: ['Who can hear a broadcast?', ['Only the Notice', 'Every sprite', 'Only the nearest sprite'], 1, 'Everybody hears it. Only a sprite with a “when I receive” block does something about it.'], run: 'Press the flag. Run into the beetle on purpose.', done: m => m.count['msg game over'], idea: ['Broadcast', 'One sprite cannot reach into another. It sends a message, and each listener decides what to do.'] },
      { name: 'The wisp', solo: true, goal: 'The wisp starts at x 200, y -150. Forever: hide, wait 5 to 10 seconds, show, wait 3 to 6 seconds. A second script, forever: point towards Nib, move 1 step, and if touching Nib, broadcast game over.', show: ['Score'], parts: [['Wisp', `
! when flag clicked
! go to x: (200) y: (-150)
! forever
!   hide
!   wait (pick random (5) to (10)) seconds
!   show
!   wait (pick random (3) to (6)) seconds

! when flag clicked
! forever
!   point towards [Nib]
!   move (1) steps
!   if <touching [Nib] ?> then
!     broadcast [game over]
`]], extra: ['if <touching [Shelves] ?> then', 'move (-5) steps'], tip: 'Notice that no block asks about the shelves. That is why it can drift through them.', run: 'Press the flag and wait for it to appear.', done: m => m.count.looks_show >= 1 && m.count.motion_pointtowards > 60, idea: ['What you leave out matters', 'The wisp passes through walls because nobody told it to stop. A missing rule is also a rule.'] },
      { name: 'Beat your best', goal: 'At the end, keep the score only if it beats the best one.', needs: ['High Score'], show: ['Score', 'High Score'], parts: [['Notice', O2]], predict: ['The high score is 50. You finish with 50. Is there a new high score?', ['Yes', 'No, because 50 is not more than 50'], 1, 'More than does not include equal. The box already holds 50, so nothing needs to change.'], run: 'Eat some cheese, then get caught. Look at the High Score.', done: m => m.count['msg game over'] && m.vars['High Score'] > 0, idea: ['Keep the biggest', 'Compare the new one with the best so far. Swap only if it wins. That is how computers find the biggest of a million numbers.'] }
    ],
    bugs: [
      { say: 'Press the left arrow. Nib runs to the right!', sprite: 'Nib', code: `
when flag clicked
go to x: (-200) y: (75)
forever
  if <key [right arrow] pressed?> then
    point in direction (90)
  if <key [left arrow] pressed?> then
    point in direction (90)
  if <key [up arrow] pressed?> then
    point in direction (0)
  if <key [down arrow] pressed?> then
    point in direction (180)
  if <key [any] pressed?> then
    move (5) steps
    if <touching [Shelves] ?> then
      move (-5) steps
`, at: 6, o: ['Change 90 to -90', 'Change the key to right arrow', 'Change 90 to 0'], a: 0, fix: [['<key [left arrow] pressed?> then\n    point in direction (90)', '<key [left arrow] pressed?> then\n    point in direction (-90)']], w: 'Somebody copied the first question and changed the key, but not the direction.' },
      { say: 'Nib sinks into the shelves and gets stuck inside.', sprite: 'Nib', code: `
when flag clicked
go to x: (-200) y: (75)
forever
  if <key [right arrow] pressed?> then
    point in direction (90)
  if <key [left arrow] pressed?> then
    point in direction (-90)
  if <key [any] pressed?> then
    move (5) steps
    if <touching [Shelves] ?> then
      move (5) steps
`, at: 10, o: ['Change 5 to -5', 'Change 5 to 10', 'Remove the if'], a: 0, fix: [['[Shelves] ?> then\n      move (5)', '[Shelves] ?> then\n      move (-5)']], w: 'This block should undo the step. Another 5 pushes Nib deeper into the wall.' },
      { say: 'The beetle always turns right, so it runs in a small square.', sprite: 'Beetle', code: `
when flag clicked
go to x: (90) y: (-90)
forever
  move (4) steps
  if <touching [Shelves] ?> then
    move (-4) steps
    if <(pick random (1) to (1)) = (1)> then
      turn right (90) degrees
    else
      turn left (90) degrees
  next costume
`, at: 6, o: ['Roll from 1 to 2', 'Ask if it equals 2', 'Swap the two turns'], a: 0, fix: [['(1) to (1)', '(1) to (2)']], w: 'A dice from 1 to 1 has only one side. The answer is always yes, so the else path never gets a turn.' },
      { say: 'A bad game wipes out your good high score.', sprite: 'Notice', code: `
when flag clicked
hide

when I receive [game over]
go to [front] layer
show
if <(Score) < (High Score)> then
  set [High Score] to (Score)
start sound [oh]
stop [all]
`, at: 5, o: ['Change < to >', 'Change < to =', 'Swap Score for 100'], a: 0, fix: [['(Score) < (High', '(Score) > (High']], w: 'It saved the score when it was less than the best. We want to save it when it is more.' }
    ],
    easy: [
      { k: 'pick', q: 'Which block has two paths, one for yes and one for no?', o: ['::if <> then', '::if <> then\n  show\nelse\n  hide', '::wait until <>'], a: 1, w: 'The word else begins the path for no.' },
      { k: 'pick', q: 'Nib is touching the cheese. What does Pluck do?', code: 'if <touching [mouse-pointer] ?> then\n  say [Yum!]\nelse\n  say [Hungry!]', o: ['Says Yum!', 'Says Hungry!', 'Says both'], a: 0, w: 'Touching: yes. So the first path runs and the else path is skipped.' },
      R => { const a = R.int(1, 4) * 10, n = R.int(2, 5); return { k: 'num', q: `Score is ${a}. Nib eats ${n} pieces of cheese. Each one adds 10. What is the score?`, a: a + n * 10, w: `${n} lots of 10 is ${n * 10}. Add the ${a} you had: ${a + n * 10}.` }; },
      { k: 'pick', q: 'Which direction number faces up?', o: ['0', '90', '180'], a: 0, w: '0 is up, 90 is right, 180 is down and -90 is left.' },
      { k: 'order', q: 'Make a wall: step forward, and if that touches the shelf, step back.', code: ['when flag clicked', 'move (5) steps', 'if <touching [edge] ?> then\n  move (-5) steps'], w: 'Try the move, then check it, then undo it if you must.' },
      { k: 'ear', q: 'Listen. Which script is playing?', o: ['when flag clicked\nshow\nhide\nshow', 'when flag clicked\nif <touching [edge] ?> then\n  hide\nshow', 'when flag clicked\nrepeat (3)\n  show'], a: 2, w: 'One low note for the loop, and then the same note three times.' },
      { k: 'pick', q: 'If it rains, Nib stays indoors. Tonight Nib is outdoors. What do you know?', o: ['It is raining', 'It is not raining', 'You cannot tell'], a: 1, w: 'If it were raining, Nib would be inside. Nib is outside, so it cannot be raining.' }
    ],
    medium: [
      R => { const s = R.int(1, 9) * 5; return { k: 'num', q: 'What number does Pluck’s x end on?', code: `when flag clicked\nset [Score] to (${s})\nif <(Score) > (20)> then\n  move (100) steps\nelse\n  move (30) steps`, vars: { Score: 0 }, see: 'x', a: s > 20 ? 100 : 30, w: `Is ${s} more than 20? ${s > 20 ? 'Yes, so the first path runs: 100.' : 'No, so the else path runs: 30.'}` }; },
      { k: 'fill', q: 'The cheese must stay still until Nib arrives. Which block is missing?', code: 'when flag clicked\nforever\n  go to [random position]\n  ???\n  start sound [squeak]', o: ['wait until <touching [mouse-pointer] ?>', 'wait (1) seconds', 'show'], a: 0, w: 'Wait 1 second moves on whether Nib came or not. Wait until holds on for the yes.' },
      { k: 'pick', q: 'A beetle’s path has 3 crossroads. At each one it turns left or right. How many different routes are there?', o: ['3', '6', '8'], a: 2, w: 'Every crossroads doubles the routes: 2, then 4, then 8.' },
      R => { const best = R.int(4, 8) * 10, list = R.mix([best - 20, best + 10, best - 10]); return { k: 'num', q: `The high score is ${best}. The next three games score ${list.join(', ')}. What is the high score now?`, a: best + 10, w: `Only ${best + 10} is more than ${best}. The other scores change nothing.` }; },
      { k: 'pick', q: 'Which question gives yes about half of the time?', o: ['::<(pick random (1) to (2)) = (1)>', '::<(pick random (1) to (10)) = (1)>', '::<(pick random (1) to (1)) = (1)>'].map(s => s.replace('::<', '::').replace(/>$/, '')), a: 0, w: 'Two sides on the dice, and one of them is a yes. That is one time in two.' },
      { k: 'spot', q: 'Where will Pluck stop?', code: 'when flag clicked\npoint in direction (0)\nmove (100) steps\npoint in direction (-90)\nmove (150) steps', s: [[-150, 100], [150, 100], [-150, -100], [100, -150]], a: 0, w: '0 is up, so 100 up. Then -90 is left, so 150 to the left.' },
      { k: 'pick', q: 'The notice never appears when the game ends. What is missing?', code: 'when flag clicked\nhide\n\nwhen I receive [game over]\nstart sound [oh]\nstop [all]', o: ['A show block after “when I receive”', 'A second hide block', 'A forever loop'], a: 0, w: 'It hid itself at the start. Nothing ever tells it to show again.', msgs: ['game over'] }
    ],
    hard: [
      R => { const a = R.int(3, 7); return { k: 'num', q: 'Pluck starts at x: 0. What is Pluck’s x at the end?', code: `when flag clicked\nrepeat (10)\n  if <(x position) < (${a * 10})> then\n    move (20) steps\n  else\n    move (-10) steps`, see: 'x', a: (() => { let x = 0; for (let i = 0; i < 10; i++) x += x < a * 10 ? 20 : -10; return x; })(), w: `Pluck climbs in 20s until x is ${a * 10} or more. Then it steps back 10, and forward again. Follow all 10 trips, one at a time.` }; },
      { k: 'pick', q: 'Three jars. One holds jam, one honey, one salt. All the labels are wrong. The jar marked “jam” does not hold honey. What is in the jar marked “jam”?', o: ['Jam', 'Honey', 'Salt'], a: 2, w: 'Its label is wrong, so it is not jam. It is not honey either. Only salt is left.' },
      { k: 'bug', q: 'Pluck should say Safe! only when it is not touching the edge. Now it says Safe! all the time. Which block is wrong?', code: 'when flag clicked\nforever\n  if <touching [edge] ?> then\n    say [Ouch!]\n  say [Safe!]', at: 4, fix: 'when flag clicked\nforever\n  if <touching [edge] ?> then\n    say [Ouch!]\n  else\n    say [Safe!]', w: 'Below the if it always runs and covers up Ouch! It belongs in an else path.' },
      { k: 'pick', q: 'These two ifs could be one if and else. When would they behave differently?', code: 'if <(Score) > (10)> then\n  change [Score] by (-10)\nif <(Score) < (11)> then\n  say [Low]', vars: { Score: 0 }, o: ['Never', 'When the first path changes the score and makes the second one true', 'Only when the score is 0'], a: 1, w: 'Say the score is 15. The first if makes it 5, and then the second question is also yes. With else, only one path could run.' },
      R => { const w = R.int(2, 4), s = R.int(3, 5); return { k: 'num', q: `A wisp hides for ${w * 2} seconds and shows for ${s} seconds, again and again. It starts by hiding. In the first 60 seconds, how many times does it appear?`, a: (() => { let t = 0, n = 0; while (t + w * 2 < 60) { t += w * 2; n++; t += s; } return n; })(), w: `Hiding and showing takes ${w * 2 + s} seconds together. Count how many times it can finish hiding before 60 seconds are gone.` }; },
      { k: 'fill', q: 'Find the biggest: keep the new number only if it wins. Which question fits?', code: 'when flag clicked\nset [Best] to (0)\nrepeat (5)\n  set [New] to (pick random (1) to (100))\n  ???', vars: { Best: 0, New: 0 }, o: ['if <(New) > (Best)> then\n  set [Best] to (New)', 'if <(New) < (Best)> then\n  set [Best] to (New)', 'if <(New) = (Best)> then\n  set [Best] to (New)'], a: 0, w: 'If the new number is more than the best so far, it becomes the best. After five rolls, Best holds the biggest.' },
      { k: 'pick', q: 'Every beetle has six legs. This creature has six legs. Is it a beetle?', o: ['Yes, it must be', 'No, it cannot be', 'You cannot be sure'], a: 2, w: 'Beetles have six legs, but so do ants and moths. An if does not work backwards.' }
    ],
    knobs: [['Nib’s speed', 'Nib', 'move (5)', 'STEPS', 2, 10, 1], ['Beetle speed', 'Beetle', 'move (4)', 'STEPS', 1, 10, 1], ['Cheese points', 'Cheese', 'change [Score]', 'VALUE', 5, 50, 5], ['Wisp speed', 'Wisp', 'move (1)', 'STEPS', 0.5, 4, 0.5]],
    remix: ['Can the cheese vanish and move if Nib takes more than 8 seconds?', 'Make bumping into the shelves cost 1 point.', 'Give Nib a burst of speed while the space key is held.', 'Can the Wisp get faster when the score passes 50?'],
    words: [['question', 'An if block asks one. The answer is yes or no.'], ['else', 'The path that runs when the answer is no.'], ['broadcast', 'A message that every sprite can hear.'], ['receive', 'To hear a message and start a script.'], ['compare', 'To check if one thing is more than, less than or equal to another.'], ['undo', 'To take back the last step.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
