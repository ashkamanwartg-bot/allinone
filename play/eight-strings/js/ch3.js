/* 3 · Firefly Field: clones, comparing numbers, and a timer. Follows the idea of the book's Circle Wars. */
(function (root) {
  'use strict';
  const BC = root.BC, { put, more, edit, next, S } = BC.kit;
  const L1 = `
! when flag clicked
! set [Score] to (0)
! broadcast [start]
! forever
!   go to [mouse-pointer]
`;
  const F1 = `
+ when I receive [start] | The first firefly waits for the message.
+ forever
+   point in direction (pick random (-179) to (180)) | Pick any way at all. | A dice for the direction. | One end of the dial. | The other end.
+   repeat (25) | Then fly that way for a little while. | 25 short moves.
+     move (10) steps
+     if on edge, bounce
`, F2 = next(F1, ['after', 'when I receive', `+ hide | The first one is only the pattern. Nobody should see it.`], ['after', 'if on edge', `+   create clone of [myself] | After each short flight, leave a copy behind.`], ['end', `
+ when I start as a clone | Copies begin here. The first one never runs this script.
+ show
+ set [ghost] effect to (50) | A soft, see-through glow. | Choose ghost. | Half see-through is 50.
`]), F3 = put(F2, 'set [ghost]', `
+ repeat (300) | A clone should not live for ever. 300 turns is 10 seconds. | Type 300.
+   point towards [Lantern] | Light goes to light. | Choose the Lantern.
+   move (1) steps | Very gently. | Just 1.
+ delete this clone | Time is up. Make room for new ones.
`), F4 = put(F3, 'move (1) steps', `
+   if <touching [Lantern] ?> then | Did it arrive? | A touching question. | At the lantern?
+     change [Score] by (1)
+     start sound [sparkle] | A bright sound. | Choose sparkle.
+     delete this clone | This one is caught. Take it away.
`), M1 = `
* when I receive [start] | A moth is almost a firefly. Here is a copy of the first script.
* hide
* forever
*   point in direction (pick random (-179) to (180))
*   repeat (60~25) | Moths are rare. Make each flight longer: 60.
*     move (10) steps
*     if on edge, bounce
*   create clone of [myself]

* when I start as a clone | And here is a copy of the second one. It still acts like a firefly.
* show
* set [ghost] effect to (50)
* repeat (300)
*   point towards [Lantern]
*   move (1.5~1) steps | Moths are quicker. Make it 1.5.
*   if <touching [Lantern] ?> then
*     change [Score] by (-3~1) | A moth dims the light. Take away 3.
*     start sound [gong~sparkle] | Give it a deeper sound: gong.
*     delete this clone
* delete this clone
`, L2 = more(L1, `
+ when I receive [start] | A second job for the lantern: watch the score.
+ forever
+   if <(Score) > (20)> then | When have we won? | We need to compare. Which sign means more than? | First hole: the Score. | More than 20 wins.
+     broadcast [win] | Tell everybody.
+   if <(Score) < (-20)> then | And when have we lost? | This time we need less than. | The Score again. | Less than minus 20 loses.
+     broadcast [lose] | Tell everybody.
`), L3 = edit(L2, 'broadcast [start]', `- broadcast [start] | The notice will start the game now. The lantern can stop doing it.`),
    L4 = next(L3, ['after', 'when I receive [start]', `+ reset timer | The clock has been running since the flag. Start it again from 0.`], ['after', 'forever', `+   set [Time~Score] to (round (timer)) | Copy the clock into a box we can see. | Choose Time. | We want a sum block that tidies the number. | What should it round? The timer.`, 2]);
  const O1 = `
+ when flag clicked
+ hide

+ when I receive [win] | The first ending.
+ switch costume to [win] | Wear the happy notice. | Choose win.
+ show
+ start sound [cheer] | A win needs a cheer. | Choose cheer.
+ stop [all]

! when I receive [lose]
! switch costume to [game over]
! show
! start sound [oh]
! stop [all]
`, O2 = next(O1, ['swap', 'hide', `+ switch costume to [help~win] | At the start, wear the notice with the rules. | Choose help.
+ show
+ wait until <key [space] pressed?> | Give the player time to read. | Wait for a key.
  hide
+ broadcast [start] | Now the game may begin.`]);

  BC.CH.push({
    id: 3, title: 'Firefly Field', idea: 'Clones and comparisons', world: '#A9BCE0', book: 'Circle Wars', pages: '74 to 87', powers: ['loop', 'decide', 'track'], toy: 'gate',
    skills: ['One pattern, many clones', 'A clone starts, lives and is deleted', 'More than and less than', 'Numbers below zero', 'A timer that starts when you are ready'],
    project: { backdrops: ['bg-field'], vars: { Score: 0, Time: 0 }, msgs: ['start', 'win', 'lose'], sprites: [S('Firefly', ['firefly'], -120, 60, { size: 85, rot: "don't rotate" }), S('Moth', ['moth1', 'moth2'], 130, 90, { size: 62, rot: "don't rotate" }), S('Lantern', ['lantern'], 0, 0, { size: 80 }), S('Notice', ['b-field', 'b-win', 'b-over'], 0, 0, { hidden: true })] },
    keys: ['space'], mouse: true,
    hook: { say: 'Grandmother’s lantern has gone dim. Fireflies can light it again, but moths love lanterns too.', ask: 'Press the flag, then space. Carry the lantern to the fireflies. Get past 20 to win.', wonder: 'We drew one firefly and one moth. So where do all the others come from?' },
    plan: [['Lantern', 'Follows your pointer and watches the score'], ['Firefly', 'Makes copies of itself that add 1'], ['Moth', 'Makes quicker copies that take away 3'], ['Notice', 'Shows the rules, and tells you how it ended']],
    missions: [
      { name: 'Carry the lantern', solo: true, goal: 'When the flag is clicked: set Score to 0, broadcast start, then forever go to the mouse-pointer.', needs: ['Score'], show: ['Score'], parts: [['Lantern', L1]], extra: ['wait (1) seconds', 'go to [random position]'], tip: 'You did this for the otter. The new part is the message in the middle.', run: 'Press the flag. Carry the lantern about.', done: m => m.count.motion_goto > 40, idea: ['You remembered', 'You built that from memory. Follow the pointer is now one of your tools.'] },
      { name: 'A firefly wanders', goal: 'The firefly should zigzag around the field.', show: ['Score'], parts: [['Firefly', F1]], predict: ['Repeat 25, move 10. How far does it fly before it picks a new way?', ['35 steps', '250 steps', '25 steps'], 1, '25 lots of 10 is 250. A small loop lives inside the big one.'], run: 'Press the flag. Watch the zigzag.', done: m => m.count.motion_pointindirection >= 4, idea: ['A loop inside a loop', 'The small loop finishes all its turns before the big loop takes its next one.'] },
      { name: 'Copies of itself', goal: 'Leave a glowing copy behind after every flight.', show: ['Score'], parts: [['Firefly', F2]], predict: ['One copy appears after each flight, about one a second. How many are there after 10 seconds?', ['1', 'About 10', 'About 100'], 1, 'The loop makes one clone each trip, and nothing takes them away yet.'], run: 'Press the flag. Count the lights.', done: m => m.count.clones >= 6, idea: ['Clone', 'A clone is a copy made while the game is running. It has the same looks and the same scripts.'] },
      { name: 'Drawn to the light', goal: 'Each copy drifts to the lantern for 10 seconds, then disappears.', show: ['Score'], parts: [['Firefly', F3]], predict: ['A new clone comes every second, and each one lives 10 seconds. How many will there be in the end?', ['It keeps growing for ever', 'It settles at about 10', 'It falls to 0'], 1, 'After 10 seconds, one leaves for each one that arrives. The number balances out.'], run: 'Press the flag. Hold the lantern still.', done: m => m.count.control_delete_this_clone >= 2, idea: ['A beginning and an end', 'Things that are made must also be cleared away. If not, a game fills up and slows down.'] },
      { name: 'Catch the glow', goal: 'A firefly that touches the lantern adds 1 point and is gone.', show: ['Score'], parts: [['Firefly', F4]], predict: ['Five clones are on the stage and one touches the lantern. How many are deleted?', ['All five', 'Only the one that touched', 'None'], 1, 'Each clone runs its own copy of the script and asks only about itself.'], run: 'Press the flag. Catch five fireflies.', done: m => m.vars.Score >= 5, idea: ['Each clone thinks for itself', 'You wrote one script. Every clone runs it, and each gets its own answers.'] },
      { name: 'Here come the moths', goal: 'Copy the firefly scripts. Then change four values to make a moth.', show: ['Score'], parts: [['Moth', M1]], predict: ['You catch 5 fireflies and 2 moths. What is the score?', ['7', '3', '-1'], 2, '5 for the fireflies. Two moths take away 3 each, which is 6. 5 − 6 = -1.'], run: 'Press the flag. Can you dodge the moths?', done: m => m.count['sound gong'] >= 1 || m.clock > 600, idea: ['Same shape, new values', 'A moth and a firefly share one plan. Only four values make them friend or trouble.'] },
      { name: 'Win or lose', goal: 'More than 20 wins. Less than -20 loses.', show: ['Score'], parts: [['Lantern', L2], ['Notice', O1]], predict: ['The score is exactly 20. Have you won?', ['Yes', 'Not yet'], 1, '20 is not more than 20. One more firefly will do it.'], run: 'Press the flag and light the field!', done: m => m.vars.Score >= 10 || m.vars.Score <= -10 || m.count['msg win'] || m.count['msg lose'], idea: ['Compare', 'Computers compare numbers with three signs: less than, equal to, and more than.'] },
      { name: 'Read the rules first', goal: 'Show the rules, wait for the space key, then start the game.', show: ['Score'], parts: [['Lantern', L3], ['Notice', O2]], predict: ['What starts the fireflies now?', ['The green flag', 'The start message, sent after you press space', 'The mouse'], 1, 'The flag shows the notice. Space makes the notice send start. The fireflies were always waiting for that message.'], run: 'Press the flag. Read, then press space.', done: m => m.count['msg start'] >= 1 && m.count.clones >= 1, idea: ['One message, many starts', 'We changed who sends the message. No other script had to change. That is why messages are handy.'] },
      { name: 'Beat the clock', goal: 'Show how many seconds you have played.', needs: ['Time'], show: ['Score', 'Time'], parts: [['Lantern', L4]], predict: ['Why do we reset the timer after space, not at the flag?', ['To be fair to people who read slowly', 'To make the game longer', 'It makes no difference'], 0, 'Reading the rules should not count. The clock starts with the game.'], run: 'Play a whole game. How fast can you win?', done: m => m.vars.Time >= 6, idea: ['The timer', 'The timer always counts up in seconds. Reset it when you want to start measuring.'] }
    ],
    bugs: [
      { say: 'Moths are meant to dim the light, but touching them helps you win.', sprite: 'Moth', code: `
when I receive [start]
hide
forever
  point in direction (pick random (-179) to (180))
  repeat (25)
    move (10) steps
    if on edge, bounce
  create clone of [myself]

when I start as a clone
show
repeat (300)
  point towards [Lantern]
  move (1.5) steps
  if <touching [Lantern] ?> then
    change [Score] by (3)
    start sound [gong]
    delete this clone
delete this clone
`, at: 14, o: ['Change 3 to -3', 'Change 3 to 0', 'Change by into set'], a: 0, fix: [['by (3)', 'by (-3)']], w: 'Changing by 3 adds. To take away, change by minus 3.' },
      { say: 'All the fireflies appear in one place, on top of each other.', sprite: 'Firefly', code: `
when I receive [start]
hide
forever
  wait (0.8) seconds
  point in direction (pick random (-179) to (180))
  repeat (0)
    move (10) steps
    if on edge, bounce
  create clone of [myself]

when I start as a clone
show
wait (5) seconds
delete this clone
`, at: 5, o: ['Repeat 25 times, not 0', 'Take out the wait', 'Move 100 steps, not 10'], a: 0, fix: [['repeat (0)', 'repeat (25)']], w: 'Repeat 0 skips everything inside it. The first firefly never flies, so every copy starts in the same spot.' },
      { say: 'The happy notice appears as soon as the game begins.', sprite: 'Lantern', code: `
when flag clicked
set [Score] to (0)
forever
  go to [mouse-pointer]

when I receive [start]
forever
  if <(Score) > (-20)> then
    broadcast [win]
`, at: 6, o: ['Change -20 to 20', 'Change > to <', 'Set the Score to 5'], a: 0, fix: [['> (-20)', '> (20)']], w: 'The score starts at 0, and 0 is more than minus 20. So the answer is yes at once.' },
      { say: 'Hundreds of old fireflies pile up on the lantern, and the game gets slow.', sprite: 'Firefly', code: `
when I receive [start]
hide
forever
  repeat (10)
    move (10) steps
    if on edge, bounce
  turn right (100) degrees
  create clone of [myself]

when I start as a clone
show
repeat (300)
  point towards [Lantern]
  move (3) steps
clear graphic effects
`, at: 13, o: ['Swap it for delete this clone', 'Swap it for hide', 'Move it to the top'], a: 0, fix: [['clear graphic effects', 'delete this clone']], w: 'The script ends, but the clone is still there. Only delete this clone really removes it.' }
    ],
    easy: [
      { k: 'pick', q: 'Which starter do only clones listen to?', o: ['::when flag clicked', '::when I start as a clone', '::when this sprite clicked'], a: 1, w: 'A new clone begins there. The first sprite never does.' },
      R => { const a = R.int(4, 9), b = R.int(1, 3); return { k: 'num', q: `You catch ${a} fireflies and touch ${b} ${b > 1 ? 'moths' : 'moth'}. A firefly is +1. A moth is -3. What is the score?`, a: a - 3 * b, w: `${a} points. Then ${b} × 3 = ${3 * b} taken away. ${a} − ${3 * b} = ${a - 3 * b}.` }; },
      { k: 'pick', q: 'Which number is less than -20?', o: ['-10', '0', '-25'], a: 2, w: 'Below zero, a number with a bigger part after the minus is further down. -25 is lower than -20.' },
      R => { const n = R.int(3, 6), m = R.int(2, 4); return { k: 'num', q: 'How many clones are made?', code: `when flag clicked\nrepeat (${n * m})\n  create clone of [myself]`, see: `count:clones:1`, a: n * m, w: 'One clone for each trip round the loop.' }; },
      { k: 'order', q: 'Write the life of a clone: it appears, waits, then goes.', code: ['when I start as a clone', 'show', 'wait (2) seconds', 'delete this clone'], w: 'Delete must come last. After that, the clone cannot do anything else.' },
      { k: 'pick', q: 'What is the smallest whole score that wins?', code: 'if <(Score) > (20)> then\n  say [You win!]', o: ['19', '20', '21'], a: 2, w: '20 is not more than itself. The first number that is more is 21.' },
      { k: 'ear', q: 'Two loops, one inside the other. Which script is playing?', o: ['when flag clicked\nrepeat (2)\n  show\n  repeat (3)\n    move (10) steps', 'when flag clicked\nshow\nmove (10) steps\nhide', 'when flag clicked\nrepeat (3)\n  show'], a: 0, w: 'The notes climb twice, because one loop sits inside the other.' }
    ],
    medium: [
      R => { const a = R.int(2, 4), b = R.int(2, 5); return { k: 'num', q: 'How many clones are made?', code: `when flag clicked\nrepeat (${a})\n  repeat (${b})\n    create clone of [myself]\n  wait (0.1) seconds`, see: 'count:clones:1', a: a * b, w: `The small loop makes ${b}. The big loop does that ${a} times. ${a} × ${b} = ${a * b}.` }; },
      { k: 'fill', q: 'Clones should vanish when they reach the edge. Which block is missing?', code: 'when I start as a clone\nshow\nrepeat until <touching [edge] ?>\n  move (5) steps\n???', o: ['delete this clone', 'hide', 'next costume'], a: 0, w: 'Hide only makes it invisible. It would still be there, taking up room.' },
      R => { const t = R.int(2, 5), l = t * R.int(2, 4); return { k: 'num', q: `A new moth appears every ${t} seconds. Each one stays for ${l} seconds. After a long time, about how many moths are there at once?`, a: l / t, w: `In the ${l} seconds that one moth lives, ${l} ÷ ${t} = ${l / t} moths arrive. After that, one leaves as each one comes.` }; },
      { k: 'pick', q: 'Put these in order, lowest first: 3, -8, 0, -2', o: ['0, -2, 3, -8', '-8, -2, 0, 3', '-2, -8, 0, 3'], a: 1, w: 'Think of a ladder that goes under the ground. -8 is the deepest step.' },
      { k: 'pick', q: 'When does Pluck say Just right?', code: 'if <(Score) > (10)> then\n  if <(Score) < (15)> then\n    say [Just right]', o: ['When the score is 10 to 15', 'When the score is 11 to 14', 'When the score is over 15'], a: 1, w: 'Both answers must be yes. More than 10 and less than 15 leaves 11, 12, 13 and 14.' },
      R => { const a = R.int(3, 6), b = R.int(2, 4); return { k: 'num', q: 'What is Score at the end?', code: `when flag clicked\nset [Score] to (${a})\nrepeat (${b})\n  change [Score] by (-3)`, vars: { Score: 0 }, see: 'var:Score', a: a - 3 * b, w: `${b} lots of -3 is -${3 * b}. ${a} − ${3 * b} = ${a - 3 * b}.` }; },
      { k: 'pick', q: 'The timer says 12 when the game starts, because reading the rules took 12 seconds. Which block mends that?', o: ['::wait (12) seconds', '::reset timer', '::stop [all]'], a: 1, w: 'Reset timer puts it back to 0 at the moment you choose.' }
    ],
    hard: [
      R => { const n = R.int(3, 5); return { k: 'num', q: `One firefly makes a copy of itself. Then both copy themselves, and so on: every second, every firefly makes one copy. You begin with 1. How many are there after ${n} seconds?`, a: 2 ** n, w: `Each second doubles them: 1, ${Array.from({ length: n }, (_, i) => 2 ** (i + 1)).join(', ')}.` }; },
      { k: 'bug', q: 'Clones should appear one after another, half a second apart. They all come at once. Which block is in the wrong place?', code: 'when flag clicked\nrepeat (6)\n  create clone of [myself]\nwait (0.5) seconds', at: 3, fix: 'when flag clicked\nrepeat (6)\n  create clone of [myself]\n  wait (0.5) seconds', w: 'After the loop it waits only once. Inside the loop there is a rest after every clone.' },
      { k: 'pick', q: 'To win you need more than 20. A firefly is +1 and a moth is -3. You have touched 4 moths. How many fireflies do you need?', o: ['21', '32', '33'], a: 2, w: '4 moths cost 12. You need 21, so 21 + 12 = 33. With 32 you would have exactly 20, and that does not win.' },
      { k: 'pick', q: 'A lantern glows only when the score is more than 5. The lantern is not glowing. What must be true?', o: ['The score is less than 5', 'The score is 5 or less', 'The score is 0'], a: 1, w: 'The opposite of more than 5 is not less than 5. It is 5 or less. Do not forget the 5!' },
      R => { const a = R.int(2, 4) * 5, s = R.int(2, 4); return { k: 'num', q: 'What is Score when this script ends?', code: `when flag clicked\nset [Score] to (0)\nrepeat until <(Score) > (${a})>\n  change [Score] by (${s})`, vars: { Score: 0 }, see: 'var:Score', a: Math.floor(a / s) * s + s, w: `Count in ${s}s until you pass ${a}. The first number that is more than ${a} is ${Math.floor(a / s) * s + s}.` }; },
      { k: 'pick', q: 'Three fireflies, Ada, Bix and Coco. Ada is brighter than Bix. Coco is not the dimmest. Bix is not the middle one. Who is the dimmest?', o: ['Ada', 'Bix', 'Coco'], a: 1, w: 'Not Coco. Not Ada, because she is brighter than Bix. So it is Bix.' },
      { k: 'fill', q: 'Pluck should count down from 5 to 1 and then stop. Which block is missing?', code: 'when flag clicked\nset [Time] to (5)\nrepeat until <(Time) = (0)>\n  say (Time)\n  wait (0.3) seconds\n  ???', vars: { Time: 0 }, o: ['change [Time] by (1)', 'change [Time] by (-1)', 'set [Time] to (1)'], a: 1, w: 'Down means take away 1 each time. With plus 1 it would never reach 0, and the loop would never end.' }
    ],
    knobs: [['Moth speed', 'Moth', 'move (1.5)', 'STEPS', 0.5, 5, 0.5], ['Moth points', 'Moth', 'change [Score]', 'VALUE', -10, 5, 1], ['Firefly points', 'Firefly', 'change [Score]', 'VALUE', 1, 5, 1], ['Lantern size', 'Lantern', null, 'size', 40, 160, 10]],
    remix: ['Can small fireflies be worth more than big ones?', 'Make each clone a surprise colour.', 'End the game after 30 seconds and show the score.', 'Send the moths slowly at first, and faster as Time goes up.'],
    words: [['clone', 'A copy of a sprite, made while the game runs.'], ['delete', 'To take something away for good.'], ['timer', 'A clock inside the game that counts seconds.'], ['less', 'Smaller. The sign points at the smaller number.'], ['more', 'Bigger. The open side of the sign faces the bigger number.'], ['minus', 'The sign for take away, and for numbers below zero.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
