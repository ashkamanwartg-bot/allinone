/* 6 · Rooftop Supper: your own blocks, a gravity you build yourself, and one loop that runs every level. Follows the idea of the book's Dog's Dinner. */
(function (root) {
  'use strict';
  const BC = root.BC, { next, S } = BC.kit;
  const G1 = `
! when flag clicked
! set [Level Over] to (0)
! broadcast [setup] and wait
! broadcast [start]
`;
  const B1 = `
+ when I receive [setup] | First message: get ready.
+ go to x: (-220) y: (-100) | Start at the first roof. | Far left. | Just above the tiles.

+ when I receive [start] | Second message: play!
+ repeat until <(Level Over) = (1)> | Keep going until the level is over. | Which sign means the same as? | The Level Over box. | 1 will mean yes, finished.
+   walk | This will be your own block. We teach it next.

+ define walk | Everything under this hat is what walk means.
+ if <key [right arrow] pressed?> then | First, the right arrow. | Ask about a key. | The right arrow.
+   change x by (5) | 5 steps to the right.
+ if <key [left arrow] pressed?> then | Then the left arrow. | Ask about a key. | The left arrow.
+   change x by (-5) | Left is minus.
`, B2 = next(B1, ['after', 'go to x', `+ set [Fall Speed] to (0)`], ['after', 'walk', `+   fall | A second job gets a second block.`], ['end', `
+ define fall | Teach it to fall.
+ change y by (Fall Speed) | Move by the speed it has now. | Drop Fall Speed in.
+ change [Fall Speed] by (-1) | Then let the speed grow. This is gravity. | Minus 1.
`]), B3 = next(B2, ['swap', 'change [Fall Speed] by (-1)', `- change [Fall Speed] by (-1) | It should fall only when nothing is under it. Take this out for a moment.
+ if <touching [Roofs] ?> then | Two cases: on a roof, or in the air. This block has two paths. | A touching question. | The Roofs.
+   repeat until <not <touching [Roofs] ?>> | It has sunk in a little. Lift it until it is free. | Until it is not touching. | A touching question. | The Roofs.
+     change y by (1) | One tiny lift.
+   set [Fall Speed] to (0) | Now it stands, so it is not falling.
  else
+   change [Fall Speed] by (-1) | In the air: gravity again. | Minus 1.`]),
    B4 = next(B3, ['after', 'fall', `+   jump | A third block of your own.`], ['end', `
+ define jump | When may it jump?
+ if <key [up arrow] pressed?> then | Only when the player asks. | A key question. | The up arrow.
+   change y by (-1) | Feel for the ground: one step down. | Minus 1.
+   if <touching [Roofs] ?> then | Is there a roof under its feet? | A touching question. | The Roofs.
+     set [Fall Speed] to (12) | Yes: push off! | 12, and up is plus.
+   change y by (1) | Put it back where it was. | Plus 1.
`]), B5 = next(B4, ['after', 'change x by (5)', `
+   if <touching [Roofs] ?> then | Try, check, undo. You know this from the pantry. | A touching question. | The Roofs.
+     change x by (-5) | Undo the step.
`], ['after', 'change x by (-5)', `
+   if <touching [Roofs] ?> then | The same for the other side. | A touching question. | The Roofs.
+     change x by (5) | Undo the step.
`], ['after', 'change y by (Fall Speed)', `
+ if <(Fall Speed) > (0)> then | Which way was it moving? | We need more than. | Fall Speed. | More than 0 means it was going up.
+   set [Step Back~Fall Speed] to (-1) | Going up: step back down. | Choose Step Back. | Minus 1.
  else
+   set [Step Back~Fall Speed] to (1) | Coming down: step back up. | Choose Step Back. | Plus 1.
`], ['swap', 'change y by (1)', `-     change y by (1) | Always up? That would pull its head through the board above.
+     change y by (Step Back) | Go back the way it came. | Drop Step Back in.`]),
    B6 = next(B5, ['after', 'go to x', `+ set [ghost] effect to (100) | The block does the work, but nobody needs to see it. | Choose ghost. | 100 is quite invisible.`]),
    B7 = next(B6, ['swap', 'go to x', `- go to x: (-220) y: (-100) | We will need this place more than once. Take it out, and make it a block.
+ go home | Your new block.`], ['swap', 'set [Fall Speed] to (0)', `- set [Fall Speed] to (0) | This belongs in go home too.`], ['after', 'jump', `
+   if <(y position) < (-160)> then | Three things can go wrong. First: it fell between the roofs. | Which sign means less than? | How high is it? | Lower than -160.
+     go home
+   if <<touching [Pots] ?> or <touching [Crow] ?>> then | Second and third: the pots or the crow. | One or the other. | A touching question. | The Pots. | Another touching question. | The Crow.
+     start sound [oh]
+     go home
`], ['end', `
+ define go home | Back to the start, standing still.
+ go to x: (-220) y: (-100) | The first roof. | Far left. | Just above the tiles.
+ set [Fall Speed] to (0)
`]);
  const D1 = `
+ when flag clicked
+ forever
+   go to [Block] | Biscuit goes wherever the block goes. | Choose Block.
+   if <key [right arrow] pressed?> then | Which way should he look? | Ask about a key. | The right arrow.
+     point in direction (90)
+   if <key [left arrow] pressed?> then | And the other way. | Ask about a key. | The left arrow.
+     point in direction (-90) | Minus 90 is left.
+   if <(Fall Speed) > (0)> then | Going up? | We need more than. | Fall Speed. | More than 0.
+     switch costume to [jump~run1] | Then wear the jumping picture. | Choose jump.
    else
+     switch costume to (((round ((x position) / (15))) mod (2)) + (1)) | His legs should move only when he does. This sum gives 1, 2, 1, 2 as he goes along. | Start with the plus. | Mod gives what is left over after sharing. | Round makes a whole number. | Share by 15: one stride. | How far along is he? | 15 steps. | Sharing by 2 leaves 0 or 1. | Add 1 to get 1 or 2.
`;
  const F1 = `
+ when I receive [setup]
+ hide

+ when I receive [start]
+ show
+ repeat (3) | Three bones for each level. | Type 3.
+   drop bone | Your own block again: find a good place.
+   wait until <touching [Block] ?> | Then lie there until Biscuit arrives. | A touching question. | The Block does the touching.
+   start sound [squeak] | Yum! | Choose squeak.
+   change [Bones~Level Over] by (1) | One more bone. | Choose Bones.
+ hide

+ define drop bone | How do you find a place on a roof, when you do not know where the roofs are?
+ set y to (170) | First lift it off the last roof. | High in the sky.
+ repeat until <touching [Roofs] ?> | Try again and again until it has landed. | Until what? | The Roofs.
+   go to x: (pick random (-210) to (170)) y: (170) | Pick a place in the sky. | Roll a dice for left and right. | Far left. | Not quite the far right. The gate needs that. | High up.
+   repeat until <<touching [Roofs] ?> or <(y position) < (-150)>> then
`;
  const F = F1.replace(/\+   repeat until <<touching.*\n$/, `+   repeat until <<touching [Roofs] ?> or <(y position) < (-150)>> | Now let it drop until it lands, or falls into a gap. | One or the other. | A touching question. | The Roofs. | Compare its height. | The y position. | Lower than -150 is a gap.
+     change y by (-4) | Down, a little at a time. | Minus 4.
`), FB = next(F, ['swap', 'repeat until <touching [Roofs]', `  repeat until <<touching [Roofs] ?> and <not <touching [Pots] ?>>~touching [Roofs] ?> | A bone among the thorns is no fun. Two things must be true now. | First: a touching question. | It is on the Roofs. | Second: something must not be true. | A touching question. | The Pots.`]);
  const T1 = `
+ when I receive [setup] | The gate gets ready too.
+ hide

+ when I receive [start]
+ wait until <(Bones) = (3)> | The gate waits for a number. | Which sign means the same as? | The Bones box. | All three.
+ show
+ start sound [chime] | Listen, it is open! | Choose chime.
+ wait until <touching [Block] ?> | Now wait for Biscuit. | A touching question. | The Block.
+ set [Level Over] to (1) | Tell the block that this level is over. | 1 means yes.
`, GA = next(G1, ['end', T1]), GB = next(GA, ['after', 'when flag clicked', `+ set [Level~Level Over] to (1) | Begin with the first level. | Choose Level. | Number 1.
+ repeat until <(Level) = (4)> | Put one big loop around everything. There are three levels, so when do we stop? | The same as. | The Level box. | 4 means that level 3 is done.
+   set [Bones~Level Over] to (0) | Every level starts with an empty bowl. | Choose Bones.`], ['swap', 'set [Level Over] to (0)', '    set [Level Over] to (0)'], ['swap', 'broadcast [setup]', '    broadcast [setup] and wait'], ['swap', 'broadcast [start]', `    broadcast [start]
+   wait until <(Level Over) = (1)> | Wait here while the player plays. | The same as. | Level Over. | 1 means finished.
+   change [Level~Level Over] by (1) | Then on to the next one. | Choose Level.
+ broadcast [win~setup] | Below the loop: all levels are done. | Choose win.`], ['after', 'hide', `+ go to x: (200) y: (((Level) * (30)) + (20)) | The gate stands 30 steps higher on each level. | On the right. | A sum can find the height. Start with the plus. | Then a times sum. | The Level, | times 30, | and 20 more.`]);

  BC.CH.push({
    id: 6, title: 'Rooftop Supper', idea: 'Blocks of your own', world: '#EFA987', book: 'Dog’s Dinner', pages: '130 to 163', powers: ['sequence', 'connect', 'loop'], toy: 'gravity',
    skills: ['Teach the computer a new word', 'Break a big job into small ones', 'Build gravity from two blocks', 'Feel for the ground before a jump', 'Keep trying until it works', 'One big loop for every level'],
    project: { backdrops: ['bg-roofs1', 'bg-roofs2', 'bg-roofs3'], vars: { 'Level Over': 0, 'Fall Speed': 0, 'Step Back': 1, Bones: 0, Level: 1 }, msgs: ['setup', 'start', 'win'], procs: ['walk', 'fall', 'jump', 'go home', 'drop bone'], warp: ['walk', 'fall', 'jump', 'drop bone'], sprites: [S('Roofs', ['roof1', 'roof2', 'roof3'], 0, 0), S('Pots', ['pots1', 'pots2', 'pots3'], 0, 0), S('Gate', ['gate'], 200, 50, { size: 100 }), S('Bone', ['bone'], -20, -8, { size: 70 }), S('Block', ['block'], -220, -100), S('Biscuit', ['dog1', 'dog2', 'dog3'], -220, -112, { rot: 'left-right' }), S('Crow', ['crow1', 'crow2'], -100, 163, { size: 75, rot: 'left-right' }), S('Notice', ['b-l1', 'b-l2', 'b-l3', 'b-fed'], 0, 0, { hidden: true })] },
    keys: ['left arrow', 'right arrow', 'up arrow'], mouse: false,
    hook: { say: 'The wind has carried Biscuit’s supper up to the roofs. He can run and he can jump. Will that do?', ask: 'Press the flag. Run with left and right, jump with up. Find three bones, then go to the gate.', wonder: 'Scratch has no jump block and no gravity block. So who made these?' },
    plan: [['Gate', 'Runs the levels and lets Biscuit out'], ['Block', 'Does the walking, falling and jumping'], ['Biscuit', 'Is a picture that sits on the Block'], ['Roofs', 'Something to stand on: one picture per level'], ['Bone', 'Finds itself a place on a roof'], ['Crow', 'Flies to and fro to make trouble']],
    missions: [
      { name: 'A word of your own', first: 'A real dog has a bumpy outline and catches on things. So we let a plain block do the moving. Biscuit will ride on it later.', goal: 'Make a new block called walk, and use it.', parts: [['Gate', G1], ['Block', B1]], predict: ['You use walk, but you forget to write “define walk”. What happens?', ['It walks anyway', 'Nothing. The computer does not know the word', 'It asks you what it means'], 1, 'A new word needs a meaning. The define hat holds it.'], run: 'Press the flag. Walk left and right.', done: m => m.count.procedures_call > 20 && m.count.motion_changexby > 8, idea: ['My blocks', 'Give a job a name once. After that, one word stands for all the blocks inside it.'] },
      { name: 'The pull of the ground', goal: 'The block should fall faster and faster.', needs: ['Fall Speed'], show: ['Fall Speed'], parts: [['Block', B2]], predict: ['Will the roof stop it?', ['Yes, roofs are solid', 'No, it will fall right through'], 1, 'The roof is only a picture. Nobody has told the block to stop.'], run: 'Press the flag. Look at the Fall Speed.', done: m => m.vars['Fall Speed'] < -8, idea: ['Two blocks of gravity', 'Move by the speed, then change the speed. The orchard used the same two blocks.'] },
      { name: 'Stand on the roof', goal: 'If it touches a roof, lift it out and stop the fall.', show: ['Fall Speed'], parts: [['Block', B3]], predict: ['Why lift by 1 and not by 20?', ['So that it stops exactly on top', 'Because 1 is quicker'], 0, 'With 20 it would hop into the air and fall again, for ever.'], run: 'Press the flag. Walk off the edge.', done: m => m.count.control_repeat_until >= 1 && m.count.data_setvariableto > 3, idea: ['Small steps find the edge', 'When you do not know how far, take tiny steps and check after each one.'] },
      { name: 'Jump', goal: 'Up should jump, but only when there is a roof under its feet.', show: ['Fall Speed'], parts: [['Block', B4]], predict: ['What if we did not check for a roof?', ['It could jump again in mid-air and fly away', 'It could not jump at all', 'It would jump lower'], 0, 'While up is held, Fall Speed would be set to 12 again and again.'], run: 'Press the flag. Jump to the next roof.', done: m => m.vars['Fall Speed'] !== undefined && m.count.motion_changeyby > 30 && m.find('Block').x > -150, idea: ['Feel, then decide', 'One step down, look, one step up again. It is so quick that nobody sees it.'] },
      { name: 'Walls and ceilings', goal: 'Bump into roofs from the side and from below without getting stuck.', needs: ['Step Back'], show: ['Fall Speed'], parts: [['Block', B5]], predict: ['The block bumps its head on a board. Fall Speed is 6. Which way should it step back?', ['Up', 'Down'], 1, '6 is more than 0, so it was moving up. Back is down.'], run: 'Press the flag. Bump your head on a board.', done: m => m.count.motion_changeyby > 60 && m.count.motion_changexby > 15, idea: ['Go back the way you came', 'If a move ends inside something, undo it in the opposite direction.'] },
      { name: 'Biscuit steps in', goal: 'Hide the block, and let the dog ride on it.', parts: [['Block', B6], ['Biscuit', D1]], predict: ['Why do we not use hide for the block?', ['A hidden sprite cannot touch anything', 'Hide is too slow', 'There is no difference'], 0, 'Touching only works for sprites that are shown. See-through still counts as shown.'], run: 'Press the flag. Run and jump with Biscuit.', done: m => m.count.looks_switchcostumeto > 30 && m.find('Biscuit').x > -190, idea: ['One moves, one looks nice', 'The plain block does the hard work. The dog is only its picture. Game makers do this all the time.'] },
      { name: 'Supper from the sky', goal: 'Drop each bone from the sky until it lands on a roof.', needs: ['Bones'], show: ['Bones'], parts: [['Bone', F]], predict: ['The bone falls into a gap. What happens then?', ['The game stops', 'It goes up and tries another place', 'It stays there'], 1, 'The outside loop is not finished until the bone touches a roof. So it tries again.'], run: 'Press the flag. Find all three.', done: m => m.vars.Bones >= 1, idea: ['Try, and try again', 'If you cannot work out a good place, guess one and check it. Repeat until a guess is good.'] },
      { name: 'Open the gate', goal: 'With three bones, show the gate. When Biscuit reaches it, the level is over.', show: ['Bones'], parts: [['Gate', GA]], predict: ['What makes the block stop walking at the end?', ['Stop all', 'Its loop asks about Level Over, and the answer turns to yes', 'The gate deletes it'], 1, 'The gate only changes one box. The block looks at that box on every trip.'], run: 'Press the flag. Eat, then go to the gate.', done: m => m.vars.Bones >= 2, idea: ['A flag for yes and no', 'A variable that is only ever 0 or 1 works like a flag on a pole: down or up.'] },
      { name: 'One big loop', goal: 'Three levels, and the same scripts for all of them.', needs: ['Level'], show: ['Level', 'Bones'], parts: [['Gate', GB], ['Roofs', `
+ when I receive [setup]
+ switch costume to (Level~level1) | Picture 1 for level 1, picture 2 for level 2. Which box knows the number? | Drop Level in.
+ switch backdrop to (Level~roofs1) | And the sky as well. | Drop Level in.
`], ['Pots', `
+ when I receive [setup]
+ switch costume to (Level~level1) | The same trick. | Drop Level in.
`]], predict: ['We want a fourth level. What do we need to add?', ['A new copy of every script', 'Two pictures, and stop at 5'], 1, 'The loop does not care how many levels there are. That is the beauty of it.'], run: 'Press the flag. Can you reach level 2?', done: m => m.vars.Level >= 2 || m.vars.Bones >= 3, idea: ['Same code, new level', 'When levels differ only by a number, one set of scripts can play them all.'] },
      { name: 'Trouble on the roofs', goal: 'Falling, thorny pots and the crow should send Biscuit back to the start.', show: ['Level', 'Bones'], parts: [['Block', B7], ['Bone', FB], ['Crow', `
! when flag clicked
! go to x: (-100) y: (163)
! point in direction (90)
! forever
!   repeat (66)
!     move (3) steps
!     next costume
!   turn right (180) degrees
`]], predict: ['We use go home three times. How often do we have to write what it means?', ['Three times', 'Once'], 1, 'Write it once and use it anywhere. If the starting place changes, you mend it in one spot.'], run: 'Press the flag. Mind the pots!', done: m => m.vars.Bones >= 1 && m.count.procedures_call > 200, idea: ['Why we name things', 'Each block does one small job. Small jobs are easy to test, and easy to use again.'] },
      { name: 'Signs and supper', solo: true, goal: 'On setup: switch costume to the Level, go to the front layer, show, wait 2 seconds, hide. When it receives win: switch costume to fed, show, start sound cheer, stop all.', show: ['Level', 'Bones'], parts: [['Notice', `
! when I receive [setup]
! switch costume to (Level)
! go to [front] layer
! show
! wait (2) seconds
! hide

! when I receive [win]
! switch costume to [fed]
! show
! start sound [cheer]
! stop [all]
`]], extra: ['broadcast [start]', 'switch costume to [ready1]'], tip: 'The gate says “setup and wait”. So the game does not start until this sign has gone.', run: 'Play all three levels!', done: m => m.count['msg setup'] >= 1 && m.clock > 200, idea: ['And wait', '“Broadcast and wait” holds the script until every listener has finished. That keeps things in order.'] }
    ],
    bugs: [
      { say: 'Biscuit jumps in mid-air, again and again, and flies off the top.', sprite: 'Block', code: `
when I receive [setup]
go to x: (-220) y: (-100)
set [Fall Speed] to (0)

when I receive [start]
forever
  fall
  jump

define fall
change y by (Fall Speed)
if <touching [Roofs] ?> then
  repeat until <not <touching [Roofs] ?>>
    change y by (1)
  set [Fall Speed] to (0)
else
  change [Fall Speed] by (-1)

define jump
if <key [up arrow] pressed?> then
  set [Fall Speed] to (12)
`, at: 16, o: ['First check for a roof one step below', 'Change 12 to 6', 'Use the down arrow'], a: 0, fix: [['  set [Fall Speed] to (12)', '  change y by (-1)\n  if <touching [Roofs] ?> then\n    set [Fall Speed] to (12)\n  change y by (1)']], w: 'Nothing asks if there is a roof under his feet. So holding up pushes him off again on every trip.' },
      { say: 'The block lands, then sinks slowly through the roof.', sprite: 'Block', code: `
when I receive [setup]
go to x: (-220) y: (-100)
set [Fall Speed] to (0)

when I receive [start]
forever
  fall

define fall
change y by (Fall Speed)
if <touching [Roofs] ?> then
  set [Fall Speed] to (-1)
else
  change [Fall Speed] by (-1)
`, at: 9, o: ['Lift it out, then set the speed to 0', 'Set the speed to -2', 'Take out the else'], a: 0, fix: [['  set [Fall Speed] to (-1)', '  repeat until <not <touching [Roofs] ?>>\n    change y by (1)\n  set [Fall Speed] to (0)']], w: 'A speed of -1 still goes down. Standing means a speed of 0, on top of the roof.' },
      { say: 'The second bone appears in the same place as the first.', sprite: 'Bone', code: `
when I receive [start]
show
repeat (3)
  drop bone
  wait (1) seconds

define drop bone
repeat until <touching [Roofs] ?>
  go to x: (pick random (-210) to (170)) y: (170)
  repeat until <<touching [Roofs] ?> or <(y position) < (-150)>>
    change y by (-4)
`, at: 6, o: ['Lift the bone into the sky before this loop', 'Change touching to not touching', 'Repeat it 3 times'], a: 0, fix: [['define drop bone\n', 'define drop bone\nset y to (170)\n']], w: 'The bone is still lying on a roof, so the answer is already yes and the loop is skipped. Lift it off first.' },
      { say: 'After level 1 the game goes on for ever. The win sign never comes.', sprite: 'Gate', code: `
when flag clicked
set [Level] to (1)
repeat until <(Level) = (4)>
  set [Bones] to (0)
  set [Level Over] to (0)
  broadcast [setup] and wait
  broadcast [start]
  wait (3) seconds
  set [Level] to (1)
broadcast [win]
`, at: 8, o: ['Change set to 1 into change by 1', 'Stop at 1', 'Move it above the loop'], a: 0, fix: [['  set [Level] to (1)\nbroadcast', '  change [Level] by (1)\nbroadcast']], w: 'Set puts it back to 1 each time, so it never reaches 4. Change by 1 counts up.' }
    ],
    easy: [
      { k: 'num', q: 'How far does Pluck move?', code: 'when flag clicked\nhop\nhop\n\ndefine hop\nmove (30) steps', procs: ['hop'], see: 'x', a: 60, w: 'Each hop means move 30. Two hops make 60.' },
      { k: 'pick', q: 'What does “define dance” do?', o: ['It makes the sprite dance now', 'It says what the word dance means', 'It deletes the dance block'], a: 1, w: 'Define only teaches the word. The dance begins when somebody uses it.' },
      R => { const s = R.int(6, 12); return { k: 'num', q: `Biscuit jumps with a speed of ${s}. Gravity takes away 1 each turn. After how many turns is the speed 0?`, a: s, w: `${s} − 1 − 1 … until 0 takes ${s} turns. That is the top of the jump.` }; },
      { k: 'pick', q: 'Which question is right for “all three bones are eaten”?', o: ['::<(Bones) = (3)>'.replace('::<', '::').replace(/>$/, ''), '::(Bones) < (3)', '::(Bones) > (3)'], a: 0, w: 'We want exactly 3.' },
      { k: 'order', q: 'Land on the roof: move down, then lift until free, then stop falling.', code: ['when this sprite clicked', 'change y by (-10)', 'repeat until <not <touching [edge] ?>>\n  change y by (1)', 'set [Fall Speed] to (0)'], vars: { 'Fall Speed': 0 }, w: 'First the move, then the repair, then the new speed.' },
      R => { const l = R.int(1, 5); return { k: 'num', q: `The gate’s height is Level × 30 + 20. How high is it on level ${l}?`, a: l * 30 + 20, w: `${l} × 30 = ${l * 30}, and 20 more is ${l * 30 + 20}.` }; },
      { k: 'ear', q: 'Which script do you hear?', o: ['when flag clicked\nrepeat (2)\n  repeat (2)\n    show\n  hide', 'when flag clicked\nrepeat (4)\n  show\nhide', 'when flag clicked\nshow\nhide\nshow\nhide'], a: 0, w: 'Two the same, then a different one, and all of that twice.' }
    ],
    medium: [
      R => { const a = R.int(2, 4), b = R.int(2, 4); return { k: 'num', q: 'What is Pluck’s x at the end?', code: `when flag clicked\nrepeat (${a})\n  stride\n\ndefine stride\nrepeat (${b})\n  move (10) steps`, procs: ['stride'], see: 'x', a: a * b * 10, w: `One stride is ${b} × 10 = ${b * 10}. There are ${a} strides: ${a * b * 10}.` }; },
      R => { const u = R.int(3, 6); let h = 0; for (let i = u; i > 0; i--) h += i; return { k: 'num', q: 'How high does Pluck get?', code: `when flag clicked\nset [Fall Speed] to (${u})\nrepeat until <(Fall Speed) = (0)>\n  change y by (Fall Speed)\n  change [Fall Speed] by (-1)`, vars: { 'Fall Speed': 0 }, see: 'y', a: h, w: `Add ${Array.from({ length: u }, (_, i) => u - i).join(' + ')} = ${h}.` }; },
      { k: 'fill', q: 'Pluck should jump only from the ground at y 0. Which question is missing?', code: 'when flag clicked\nforever\n  if <???> then\n    change y by (60)\n  if <(y position) > (0)> then\n    change y by (-3)', o: ['(y position) = (0)', '(y position) > (0)', '(x position) = (0)'], a: 0, w: 'On the ground, y is 0. In the air it is more than 0.' },
      R => { const x = R.int(3, 9); return { k: 'num', q: `“Mod 2” is what is left over when you share by 2. What is ${x} mod 2?`, a: x % 2, w: `${x} ÷ 2 is ${Math.floor(x / 2)} with ${x % 2} left over.` }; },
      { k: 'pick', q: 'Which plan breaks “make lunch” into the best small jobs?', o: ['Make lunch. Make lunch again.', 'Wash hands. Cut bread. Add cheese. Close it.', 'Eat. Cut bread. Wash hands.'], a: 1, w: 'Each small job is clear, and they come in an order that works.' },
      { k: 'pick', q: 'A guess-and-check script picks a number from 1 to 6 until it is more than 4. Which numbers can it stop on?', o: ['4, 5 or 6', '5 or 6', 'Only 6'], a: 1, w: '4 is not more than 4. So only 5 and 6 are good guesses.' },
      { k: 'pick', q: 'Level Over is 0 while you play and 1 at the end. What will the loop “repeat until Level Over = 1” do in the middle of a level?', o: ['Stop', 'Keep going', 'Run once'], a: 1, w: '0 is not 1. The answer is no, so it goes round again.' }
    ],
    hard: [
      R => { const a = R.int(1, 3) * 10, n = R.int(2, 3); return { k: 'num', q: 'What is Pluck’s x at the end?', code: `when flag clicked\nset [Step] to (${a})\nrepeat (${n})\n  leap\n\ndefine leap\nmove (Step) steps\nset [Step] to ((Step) * (2))`, vars: { Step: 0 }, procs: ['leap'], see: 'x', a: a * (2 ** n - 1), w: `Each leap is twice the last: ${Array.from({ length: n }, (_, i) => a * 2 ** i).join(' + ')} = ${a * (2 ** n - 1)}.` }; },
      { k: 'bug', q: 'Pluck should walk a square with four equal sides. Which block is wrong?', code: 'when flag clicked\nrepeat (4)\n  side\n\ndefine side\nmove (60) steps\nturn right (60) degrees', procs: ['side'], at: 5, fix: 'when flag clicked\nrepeat (4)\n  side\n\ndefine side\nmove (60) steps\nturn right (90) degrees', w: 'Four corners share 360 degrees: 360 ÷ 4 = 90. With 60 it would be part of a six-sided shape.' },
      { k: 'pick', q: 'Biscuit can jump 78 steps high. A roof is 80 steps up. A box on the ground is 20 high. Can he get there?', o: ['Yes, from the box', 'No, never', 'Yes, from the ground'], a: 0, w: 'From the box, the roof is only 60 steps higher. 60 is less than 78.' },
      R => { const u = R.pick([8, 10, 12]); return { k: 'num', q: `Biscuit takes off with speed ${u} and loses 1 each turn. When he falls back to the same height, how many turns has he been in the air? Count ${u} turns up to the top and the same back down.`, a: 2 * u, w: `${u} up and ${u} down: ${2 * u}. A jump is the same shape on both sides.` }; },
      { k: 'pick', q: 'In which order do these run?', code: 'when flag clicked\nset [A] to (1)\nadd one\nset [A] to ((A) * (10))\n\ndefine add one\nchange [A] by (1)', procs: ['add one'], vars: { A: 0 }, o: ['1, then × 10, then + 1: A is 11', '1, then + 1, then × 10: A is 20', 'A is 10'], a: 1, w: 'The script stops at “add one”, does everything inside it, and only then goes on.' },
      { k: 'pick', q: 'The bone may lie on a roof and not among the pots. A guess lands on a roof, among the pots. What happens?', o: ['It stays, because one is true', 'It tries again, because both must be true', 'The loop stops'], a: 1, w: 'On a roof: yes. Not among pots: no. And needs both, so the loop goes round again.' },
      { k: 'fill', q: 'x goes 0, 15, 30, 45 … Biscuit’s legs should go 1, 2, 1, 2. Which sum works?', code: 'when flag clicked\nset [Legs] to (???)', vars: { Legs: 0 }, o: ['(((x position) / (15)) mod (2)) + (1)', '((x position) mod (2)) + (1)', '(x position) / (15)'], a: 0, w: 'x ÷ 15 gives 0, 1, 2, 3. Mod 2 turns that into 0, 1, 0, 1. Then add 1.' }
    ],
    knobs: [['Take-off speed', 'Block', 'set [Fall Speed] to (12)', 'VALUE', 8, 18, 1], ['Bones for supper', 'Bone', 'repeat (3)', 'TIMES', 3, 6, 1], ['Crow speed', 'Crow', 'move (3)', 'STEPS', 2, 9, 1], ['Bone size', 'Bone', null, 'size', 50, 110, 10]],
    remix: ['Give Biscuit three lives. When they are gone, the game ends.', 'What happens with less gravity, as on the moon?', 'Can he run faster while the space key is held?', 'Show the seconds, and try to beat your best time.'],
    words: [['define', 'To say what a new word means.'], ['level', 'One part of a game. The next is often harder.'], ['setup', 'Getting everything ready before the start.'], ['mod', 'What is left over after sharing equally.'], ['solid', 'Something you cannot pass through.'], ['test', 'To try something out and see if it works.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
