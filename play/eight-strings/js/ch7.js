/* 7 · Snow Pass: a game loop that keeps everybody in step, chance, and questions inside questions. Follows the idea of the book's Glacier Race. */
(function (root) {
  'use strict';
  const BC = root.BC, { next, S } = BC.kit;
  const D1 = `
+ when flag clicked | The puffin bangs a drum. Every sprite will move only when it hears a beat.
+ broadcast [setup] and wait | First: everybody, get ready. Wait until they are.
+ repeat until <(Countdown) < (1)> | How long shall the drum go on? | Which sign means less than? | The Countdown. | Less than 1 means the time is up.
+   broadcast [calculate~setup] and wait | The first beat: do your sums. | Choose calculate.
+   broadcast [move~setup] and wait | The second beat: now move. | Choose move.

+ when I receive [setup]
+ set [Countdown] to (20) | How many seconds shall we have? | 20.
+ reset timer

+ when I receive [calculate~setup] | On each first beat, look at the clock. | Choose calculate.
+ if <(timer) > (1)> then | Has a whole second gone by? | We need more than. | The timer. | More than 1.
+   change [Countdown] by (-1) | One second less. | Minus 1.
+   reset timer | Start measuring the next one.
`, D2 = next(D1, ['end', `
+ when I receive [move~setup] | On each second beat, roll a dice. | Choose move.
+ if <(pick random (1) to (80)) = (1)> then | A snowball should be rare. | Compare a dice with one number. | Which dice? A big one. | 80 sides. | It must land on 1.
+   create clone of [Snowball~myself] | Then make one. | Choose Snowball.
`]), D3 = next(D2, ['after', 'create clone of [Snowball]', `
! if <(pick random (1) to (45)) = (1)> then
!   create clone of [Gem]
`]), D4 = next(D3, ['before', 'set [Countdown] to (20)', `+ show
+ ask [Red rider: steer with W, A, S and D. What is your name?] and wait | Nobody should start before both riders are ready. Ask, and wait. | The question for the red rider.
+ set [Red Name~Countdown] to (answer) | Keep the answer. The next one will replace it! | Choose Red Name. | Drop answer in.
+ ask [Blue rider: steer with the arrow keys. What is your name?] and wait | Now the other rider. | The question for the blue rider.
+ set [Blue Name~Countdown] to (answer) | Keep this one in its own box. | Choose Blue Name. | Drop answer in.
+ say [Go!] for (1) seconds | And off! | Say Go! | 1 second is enough.
+ hide`]), D5 = next(D4, ['end', `
+ when I receive [finish~setup] | The drum has stopped. | Choose finish.
+ show
+ start sound [gong] | The race is over. | Choose gong.
+ if <(Red Gems) = (Blue Gems)> then | First question: is it a tie? | The same as. | The Red Gems. | The Blue Gems.
+   say [It is a tie!] | Then nobody has more. | It is a tie!
  else
+   if <(Red Gems) > (Blue Gems)> then | Not a tie, so ask again: does red have more? | More than. | The Red Gems. | The Blue Gems.
+     say (join (Red Name) [ wins!]) | Red it is. | Stick two pieces together. | The name | and the word wins, with a space in front.
    else
+     say (join (Blue Name) [ wins!]) | Not a tie, and not red. Only one is left! | Stick two pieces together. | The name | and wins.
`], ['after', 'broadcast [move] and wait', `+ broadcast [finish~setup] | Below the loop: the time is up. | Choose finish.`]);
  const W1 = `
+ when I receive [setup]
+ set [Road Y] to (0) | The road starts in the middle.
+ set [Road Speed~Road Y] to (-5) | How fast does it come towards us? | Choose Road Speed. | Down is minus: -5.
+ go to x: (0) y: (0)
+ go to [back~front] layer | Behind all the riders. | Choose back.

+ when I receive [calculate~setup] | First beat: only sums. | Choose calculate.
+ change [Road Y] by (Road Speed) | A little further down. | Drop Road Speed in.
+ if <(Road Y) < (-360)> then | Has it slid right off the stage? | Less than. | Road Y. | One whole stage down is -360.
+   change [Road Y] by (720) | Lift it up by two whole stages. | 720.

+ when I receive [move~setup] | Second beat: go there. | Choose move.
+ go to x: (0) y: (Road Y) | x stays 0. | Drop Road Y in.
`, W2 = `
+ when I receive [setup]
+ go to x: (0) y: (360) | The second road waits above the first. | One whole stage up.
+ go to [back~front] layer | Behind the riders. | Choose back.

+ when I receive [move~setup] | Choose the right beat. | Choose move.
+ if <(Road Y) < (0)> then | Where is Road 1? | Less than. | Road Y. | 0 is the middle.
+   go to x: (0) y: ((Road Y) + (360)) | Road 1 is low, so fill the gap above it. | A sum. | Road Y, | and one stage more.
  else
+   go to x: (0) y: ((Road Y) - (360)) | Road 1 is high, so fill the gap below it. | A sum. | Road Y, | take away one stage.
`;
  const R1 = `
+ when I receive [setup]
+ go to x: (-40) y: (-60) | A place on the left half of the ice. | A little left. | Near the bottom.
+ point in direction (0) | Up the road. | 0 is up.

+ when I receive [move~setup] | On which beat may it move? | Choose move.
+ steer | Your own block. We teach it now.

+ define steer
+ point in direction (0) | Straight on, if no key is pressed. | 0 is up.
+ if <key [d] pressed?> then | To the right. | Ask about a key. | The D key.
+   point in direction (30) | Lean into it. | 30 degrees.
+   change x by (Sled Speed) | How far? | Drop Sled Speed in.
! if <key [a] pressed?> then
!   point in direction (-30)
!   change x by ((0) - (Sled Speed))
! if <key [w] pressed?> then
!   change y by (Sled Speed)
! if <key [s] pressed?> then
!   change y by (Road Speed)
`, R2 = next(R1, ['after', 'go to x', `+ set [spinning~Road Y] to (0) | Each sledge has its own box called spinning. | Choose spinning.`], ['before', 'steer', `+ if <(spinning) = (0)> then | Is it sliding out of control? | The same as. | The spinning box. | 0 means all is well.`], ['swap', 'steer', `    steer
+   check bumps | Look for trouble, but only when it is not already in trouble.
  else
+   spin | If not, it is out of control.
`], ['end', `
+ define check bumps
+ if <<touching [Road 1] ?> or <touching [Road 2] ?>> then | The snow at the sides belongs to the road pictures. | One or the other. | A touching question. | Road 1. | A touching question. | Road 2.
+   set [spinning~Road Y] to (30) | Out of control for 30 beats. | Choose spinning. | 30.

+ define spin
+ turn right (30) degrees | Round and round. | 30 degrees.
+ change y by (Road Speed) | It has stopped, so it drifts down with the road. | Drop Road Speed in.
+ change [spinning~Road Y] by (-1) | One beat less to go. | Choose spinning. | Minus 1.
+ if <(spinning) = (0)> then | Is the spin over? | The same as. | spinning. | 0.
+   go to x: (-40) y: (-120) | Back on the ice. | A little left. | Near the bottom.
+   point in direction (0) | Facing up the road. | 0.
`]), R3 = next(R2, ['swap', 'if <<touching [Road 1]', `  if <<<touching [Road 1] ?> or <touching [Road 2] ?>> or <touching [Snowball] ?>~<touching [Road 1] ?> or <touching [Road 2] ?>> then | Now there are three kinds of trouble. An or fits inside an or. | In the first hole goes another or. | A touching question. | Road 1. | A touching question. | Road 2. | The last hole. | The Snowball.`]);
  const bounce = other => [['after', 'set [spinning] to (30)', `+ if <touching [${other}] ?> then | The other sledge! | A touching question. | Choose ${other}.
+   broadcast [bounce~setup] | Both of them should hear this. | Choose bounce.`], ['end', `
+ when I receive [bounce~setup] | What does a sledge do when it is bumped? | Choose bounce.
+ point towards [${other}] | Look at the other one, | the ${other} sledge.
+ turn right (180) degrees | turn your back, | half a turn,
+ move (20) steps | and go. | 20 steps.
+ point in direction (0) | Then look up the road again. | 0.
`]];
  const R4 = next(R3, ...bounce('Blue'));
  const B4 = `
* when I receive [setup] | A blue sledge is a red one with other keys and another place. Here is a copy.
* go to x: (40~-40) y: (-60) | On the right half: 40, not -40.
* set [spinning] to (0)
* point in direction (0)

* when I receive [move]
* if <(spinning) = (0)> then
*   steer
*   check bumps
* else
*   spin

* define steer
* point in direction (0)
* if <key [right arrow~d] pressed?> then | D becomes the right arrow.
*   point in direction (30)
*   change x by (Sled Speed)
* if <key [left arrow~a] pressed?> then | A becomes the left arrow.
*   point in direction (-30)
*   change x by ((0) - (Sled Speed))
* if <key [up arrow~w] pressed?> then | W becomes the up arrow.
*   change y by (Sled Speed)
* if <key [down arrow~s] pressed?> then | And S becomes the down arrow.
*   change y by (Road Speed)

* define check bumps
* if <<<touching [Road 1] ?> or <touching [Road 2] ?>> or <touching [Snowball] ?>> then
*   set [spinning] to (30)
* if <touching [Red~Blue] ?> then | A copy still looks out for Blue, and that is itself! Choose Red.
*   broadcast [bounce]

* define spin
* turn right (30) degrees
* change y by (Road Speed)
* change [spinning] by (-1)
* if <(spinning) = (0)> then
*   go to x: (40~-40) y: (-120) | 40 here too.
*   point in direction (0)

* when I receive [bounce]
* point towards [Red~Blue] | Red again.
* turn right (180) degrees
* move (20) steps
* point in direction (0)
`;

  BC.CH.push({
    id: 7, title: 'Snow Pass', idea: 'A drumbeat for the whole game', world: '#BFDDEA', book: 'Glacier Race', pages: '166 to 187', powers: ['sequence', 'connect', 'decide'], toy: 'tree',
    skills: ['One loop keeps every sprite in step', 'Two pictures make an endless road', 'A box for this sprite only', 'Make something rare with a big dice', 'Ask, wait and remember an answer', 'A question inside a question'],
    project: { backdrops: ['bg-ice'], vars: { Countdown: 20, 'Road Y': 0, 'Road Speed': -5, 'Sled Speed': 5, 'Red Gems': 0, 'Blue Gems': 0, 'Red Name': 'Red', 'Blue Name': 'Blue' }, msgs: ['setup', 'calculate', 'move', 'finish', 'bounce'], procs: ['steer', 'check bumps', 'spin'], warp: ['steer', 'check bumps', 'spin'],
      sprites: [S('Road 1', ['pass'], 0, 0), S('Road 2', ['pass'], 0, 346), S('Snowball', ['snowball'], 60, 90, { size: 60 }), S('Gem', ['gem'], -70, 110, { size: 80 }), S('Red', ['sledR'], -40, -60, { dir: 0, size: 85, locals: { spinning: 0 } }), S('Blue', ['sledB'], 40, -60, { dir: 0, size: 85, locals: { spinning: 0 } }), S('Puffin', ['puffin1', 'puffin2'], -178, 0)] },
    keys: ['w', 'a', 's', 'd', 'up arrow', 'down arrow', 'left arrow', 'right arrow'], mouse: false,
    hook: { say: 'Two foxes, two sledges and one narrow pass. The puffin keeps the time.', ask: 'Type two names. Red steers with W A S D, and blue with the arrow keys. Collect gems and keep off the snow. Play it with a friend!', wonder: 'The sledges seem to race up a long road. But look again. What is really moving?' },
    plan: [['Puffin', 'Bangs the drum, keeps the time, finds the winner'], ['Road 1', 'Works out where the road is'], ['Road 2', 'Fills the gap that Road 1 leaves'], ['Red', 'Is steered with W, A, S and D'], ['Blue', 'Is steered with the arrow keys'], ['Gem', 'Adds a gem and one more second']],
    missions: [
      { name: 'Bang the drum', first: 'This game has many sprites that must stay in step. So one script keeps the beat for them all.', goal: 'Get ready, then beat calculate, move, calculate, move, until the time is up.', needs: ['Countdown'], show: ['Countdown'], parts: [['Puffin', D1]], predict: ['Why do we use “broadcast and wait”?', ['So the sums are finished before anybody moves', 'So the game is slower', 'It makes a louder sound'], 0, 'If the sledges moved before the road was worked out, they would use old numbers.'], run: 'Press the flag. Watch the seconds.', done: m => m.vars.Countdown <= 17, idea: ['The game loop', 'One loop, one beat. All the big games in the world have a loop like this at their heart.'] },
      { name: 'The road that moves', goal: 'Work out a new Road Y on the first beat. Go there on the second.', needs: ['Road Y', 'Road Speed'], show: ['Countdown', 'Road Y'], parts: [['Road 1', W1]], predict: ['When Road 1 has moved down, what will be at the top?', ['More road', 'A gap with no snow'], 1, 'One picture is just as tall as the stage. When it slides down, it leaves a gap.'], run: 'Press the flag. Look at the top.', done: m => m.vars['Road Y'] > 100 || m.clock > 200, idea: ['Who is moving?', 'The sledge stays, and the road slides past. Your eyes say that the sledge is racing.'] },
      { name: 'No more gaps', goal: 'Road 2 should always fill the gap: above when Road 1 is low, below when it is high.', show: ['Countdown', 'Road Y'], parts: [['Road 2', W2]], predict: ['Road Y is -100. Where should Road 2 be?', ['At 260', 'At -460', 'At 100'], 0, '-100 is less than 0, so add 360. -100 + 360 = 260.'], run: 'Press the flag. Is the road endless?', done: m => m.clock > 150, idea: ['Two make for ever', 'Two pictures take turns, like stepping on two stones and moving the back one to the front.'] },
      { name: 'Take the reins', goal: 'W, A, S and D should steer the red sledge.', needs: ['Sled Speed'], show: ['Countdown'], parts: [['Red', R1]], predict: ['S moves the sledge by Road Speed, which is -5. What does that look like?', ['The sledge has stopped on the ice', 'The sledge races away', 'The sledge turns round'], 0, 'It goes down as fast as the road does. So it stays at the same spot on the road, like something standing still.'], run: 'Press the flag. Steer with W, A, S and D.', done: m => m.count.motion_changexby > 8, idea: ['Moving is about what you compare with', 'On a train you sit still, and you also race along. It depends on whether you look at the seat or the trees.'] },
      { name: 'Spin out', goal: 'Touching the snow should spin the sledge for 30 beats.', needs: ['spinning'], show: ['Countdown'], parts: [['Red', R2]], predict: ['Why check for bumps only when it is not spinning?', ['It would start to spin again and never stop', 'It is quicker to build', 'Snow melts'], 0, 'It is still touching the snow. A new check would set spinning back to 30 on every beat.'], run: 'Press the flag. Steer into the snow.', done: m => m.count.motion_turnright >= 25, idea: ['A box that counts down', 'spinning is a yes or no and also a clock. 0 means fine. Any other number tells how long is left.'] },
      { name: 'Snowballs', goal: 'Now and then a snowball should come down the road.', show: ['Countdown'], parts: [['Puffin', D2], ['Snowball', `
+ when I receive [setup]
+ hide

+ when I start as a clone
+ go to x: (pick random (-140) to (140)) y: (180) | Somewhere along the top. | A dice. | The left side of the ice. | The right side of the ice. | The top edge.
+ show

+ when I receive [move~setup] | A snowball lies still on the road. So what must it do on each beat? | Choose move.
+ change y by (Road Speed) | Slide down with the road. | Drop Road Speed in.
+ if <(y position) < (-175)> then | Has it gone? | Less than. | Its y position. | The bottom edge.
+   delete this clone
`], ['Red', R3]], predict: ['The dice has 80 sides, and it is rolled about 30 times a second. How often does a snowball come?', ['About every 3 seconds', 'Every 80 seconds', '30 times a second'], 0, 'On average 80 rolls for one hit. 80 ÷ 30 is a little less than 3 seconds.'], run: 'Press the flag. Dodge!', done: m => m.count.clones >= 3, idea: ['How rare is rare?', 'More sides on the dice makes a thing rarer. Game makers turn this number up and down until it feels right.'] },
      { name: 'The blue fox', goal: 'Copy the red sledge for blue. Then find every value that must change.', show: ['Countdown'], parts: [['Red', R4], ['Blue', B4]], predict: ['Red is spinning. Is blue spinning as well?', ['Yes, they share the box', 'No, each has its own'], 1, 'spinning belongs to this sprite only. Red’s box and blue’s box have the same name but different numbers.'], run: 'Press the flag. Steer both. Make them bump!', done: m => m.count.motion_changexby > 8 && m.clock > 90, idea: ['For this sprite only', 'A local variable is a private box. Every copy of the sprite gets its own.'] },
      { name: 'Gems', solo: true, goal: 'Setup: set Red Gems and Blue Gems to 0, hide. Clone: go to a random x from -140 to 140 at y 180, show. Move: change y by Road Speed. If touching Red: sparkle, Red Gems +1, Countdown +1, delete. The same for Blue. If y is less than -175, delete.', needs: ['Red Gems', 'Blue Gems'], show: ['Countdown', 'Red Gems', 'Blue Gems'], parts: [['Puffin', D3], ['Gem', `
! when I receive [setup]
! set [Red Gems] to (0)
! set [Blue Gems] to (0)
! hide

! when I start as a clone
! go to x: (pick random (-140) to (140)) y: (180)
! show

! when I receive [move]
! change y by (Road Speed)
! if <touching [Red] ?> then
!   start sound [sparkle]
!   change [Red Gems] by (1)
!   change [Countdown] by (1)
!   delete this clone
! if <touching [Blue] ?> then
!   start sound [sparkle]
!   change [Blue Gems] by (1)
!   change [Countdown] by (1)
!   delete this clone
! if <(y position) < (-175)> then
!   delete this clone
`]], extra: ['change [Countdown] by (-1)', 'set [spinning] to (30)'], tip: 'A gem is a snowball that somebody wants. Which parts are the same?', run: 'Press the flag. Collect some gems.', done: m => m.vars['Red Gems'] + m.vars['Blue Gems'] >= 2, idea: ['Balance', 'Gems pull you up the road. Snowballs hold you back. A good game is a choice between two wishes.'] },
      { name: 'Names, please', goal: 'The puffin asks for both names, then shouts Go!', needs: ['Red Name', 'Blue Name'], show: ['Countdown', 'Red Gems', 'Blue Gems'], parts: [['Puffin', D4]], predict: ['What if we saved both answers only at the end, after the second question?', ['Both boxes would hold the second name', 'It would work just as well', 'The first name would be lost in the snow'], 0, 'There is only one answer box. The second answer pushes the first one out. So save each one at once.'], run: 'Press the flag. Type two names.', done: m => m.count.sensing_askandwait >= 2 && m.count.looks_sayforsecs >= 1, idea: ['Ask and answer', 'Ask holds the script until somebody types. The text waits in answer until the next question.'] },
      { name: 'Who won?', goal: 'Compare the gems and name the winner, or say that it is a tie.', show: ['Countdown', 'Red Gems', 'Blue Gems'], parts: [['Puffin', D5]], predict: ['How many different endings are there?', ['2', '3', '4'], 1, 'Tie, red wins, blue wins. Two questions, one inside the other, sort out three endings.'], run: 'Race to the end! Let the time run out.', done: m => m.count['msg finish'] >= 1 || m.clock > 700, idea: ['A question inside a question', 'Ask the first question. In one of its paths, ask the next. It works like a path that forks twice.'] }
    ],
    bugs: [
      { say: 'The sledge touches the snow and then spins for ever.', sprite: 'Red', code: `
when I receive [setup]
go to x: (-40) y: (-60)
set [spinning] to (0)

when I receive [move]
check bumps
if <(spinning) = (0)> then
  steer
else
  spin

define steer
point in direction (0)
if <key [a] pressed?> then
  change x by (-5)
if <key [d] pressed?> then
  change x by (5)

define check bumps
if <<touching [Road 1] ?> or <touching [Road 2] ?>> then
  set [spinning] to (30)

define spin
turn right (30) degrees
change [spinning] by (-1)
`, at: 4, o: ['Check only when it is not spinning', 'Check twice', 'Spin for 300 beats'], a: 0, fix: [['check bumps\nif <(spinning)', 'if <(spinning)'], ['  steer\nelse', '  steer\n  check bumps\nelse']], w: 'It still touches the snow while it spins, so each beat starts the 30 again. The check belongs under “spinning = 0”.' },
      { say: 'There is a gap in the road half of the time.', sprite: 'Road 2', code: `
when I receive [setup]
go to x: (0) y: (360)

when I receive [move]
if <(Road Y) < (0)> then
  go to x: (0) y: ((Road Y) + (360))
else
  go to x: (0) y: ((Road Y) + (360))
`, at: 5, o: ['Change + to − here', 'Change 360 to 180 here', 'Swap the two paths'], a: 0, fix: [['else\n  go to x: (0) y: ((Road Y) + (360))', 'else\n  go to x: (0) y: ((Road Y) - (360))']], w: 'When Road 1 is high, the gap is below it. So one stage must be taken away.' },
      { say: 'Both riders have the same name.', sprite: 'Puffin', code: `
when flag clicked
ask [Red rider, your name?] and wait
ask [Blue rider, your name?] and wait
set [Red Name] to (answer)
set [Blue Name] to (answer)
say (join (Red Name) (Blue Name))
`, at: 3, o: ['Move it up, right after the first question', 'Move it to the end', 'Ask only one question'], a: 0, fix: [['set [Red Name] to (answer)\nset', 'set'], ['your name?] and wait\nask', 'your name?] and wait\nset [Red Name] to (answer)\nask']], w: 'The second answer has already replaced the first. Save the red name before you ask again.' },
      { say: 'There are so many snowballs that nobody can get through.', sprite: 'Puffin', code: `
when flag clicked
broadcast [setup] and wait
forever
  broadcast [move] and wait

when I receive [move]
if <(pick random (1) to (3)) = (1)> then
  create clone of [Snowball]
`, at: 5, o: ['Roll a dice with 80 sides', 'Ask if it equals 2', 'Roll it twice'], a: 0, fix: [['(1) to (3)', '(1) to (80)']], w: 'One roll in three is a hit, 30 times a second. That is 10 snowballs a second! A bigger dice makes them rarer.' }
    ],
    easy: [
      { k: 'pick', q: 'Which block waits until every listener has finished?', o: ['::broadcast [move]', '::broadcast [move] and wait', '::wait (1) seconds'], a: 1, w: 'And wait holds the script until all the answers are done.', msgs: ['move'] },
      R => { const r = R.int(4, 9), b = R.int(1, r - 1); return { k: 'pick', q: `Red has ${r} gems and blue has ${b}. What does the puffin say?`, code: 'if <(Red) = (Blue)> then\n  say [Tie!]\nelse\n  if <(Red) > (Blue)> then\n    say [Red wins!]\n  else\n    say [Blue wins!]', vars: { Red: 0, Blue: 0 }, o: ['Tie!', 'Red wins!', 'Blue wins!'], a: 1, w: `Not the same, so take the else path. ${r} is more than ${b}: red wins.` }; },
      R => { const y = -R.int(1, 7) * 40; return { k: 'num', q: `Road Y is ${y}. Road 2 goes to Road Y + 360. Where is that?`, a: y + 360, w: `${y} + 360 = ${y + 360}.` }; },
      { k: 'pick', q: 'Which dice makes the rarest thing?', o: ['1 in 10', '1 in 20', '1 in 200'], a: 2, w: 'The more sides there are, the less often one of them comes up.' },
      { k: 'order', q: 'Start a race: get ready, ask the name, save it, shout Go!', code: ['when flag clicked', 'show', 'ask [Your name?] and wait', 'set [Name] to (answer)', 'say [Go!] for (1) seconds'], vars: { Name: '' }, w: 'Save the answer straight after the question.' },
      R => { const c = R.int(8, 15), s = R.int(3, 6), g = R.int(1, 4); return { k: 'num', q: `Countdown is ${c}. ${s} seconds go by, and you collect ${g} ${g > 1 ? 'gems' : 'gem'}. Each gem adds 1 second. What is Countdown now?`, a: c - s + g, w: `${c} − ${s} = ${c - s}. Then + ${g} = ${c - s + g}.` }; },
      { k: 'ear', q: 'Two beats, again and again. Which script is playing?', o: ['when flag clicked\nrepeat (3)\n  show\n  next costume', 'when flag clicked\nrepeat (6)\n  show', 'when flag clicked\nshow\nrepeat (3)\n  next costume'], a: 0, w: 'Two notes that take turns: two blocks inside one loop. That is a drumbeat.' }
    ],
    medium: [
      R => { const s = R.pick([4, 5, 6, 8]), b = R.int(3, 6) * 10; return { k: 'num', q: `The road moves ${s} steps on each beat. There are 30 beats a second. How far does it move in ${b / 10} seconds?`, a: s * 30 * b / 10, w: `${s} × 30 = ${s * 30} in one second. Times ${b / 10} is ${s * 3 * b}.` }; },
      { k: 'pick', q: 'What does Pluck say when Score is 7?', code: 'if <(Score) > (10)> then\n  say [High]\nelse\n  if <(Score) > (5)> then\n    say [Middle]\n  else\n    say [Low]', vars: { Score: 0 }, o: ['High', 'Middle', 'Low'], a: 1, w: '7 is not more than 10, so take the else path. 7 is more than 5: Middle.' },
      { k: 'fill', q: 'A minute has 60 seconds. When Seconds reaches 60, it should go back to 0. Which block is missing?', code: 'when flag clicked\nset [Seconds] to (0)\nforever\n  change [Seconds] by (1)\n  wait (0.1) seconds\n  ???', vars: { Seconds: 0 }, o: ['if <(Seconds) = (60)> then\n  set [Seconds] to (0)', 'if <(Seconds) = (60)> then\n  change [Seconds] by (1)', 'set [Seconds] to (0)'], a: 0, w: 'Only at 60 should it jump back. The last answer would put it back every time.' },
      R => { const a = R.int(2, 5) * 10, n = R.int(3, 5); return { k: 'num', q: 'What is Road Y at the end?', code: `when flag clicked\nset [Road Y] to (0)\nrepeat (${n})\n  change [Road Y] by (-${a})\n  if <(Road Y) < (-${a * 2})> then\n    change [Road Y] by (${a * 3})`, vars: { 'Road Y': 0 }, see: 'var:Road Y', a: (() => { let y = 0; for (let i = 0; i < n; i++) { y -= a; if (y < -2 * a) y += 3 * a; } return y; })(), w: `It goes down in ${a}s. As soon as it passes -${a * 2}, it jumps up by ${a * 3}. Then it goes round again.` }; },
      { k: 'pick', q: 'Red’s box “spinning” holds 12. Blue’s box “spinning” holds 0. Who can steer?', o: ['Red', 'Blue', 'Both'], a: 1, w: 'Each looks into its own box. Only blue’s is 0.' },
      { k: 'pick', q: 'Red, Blue and Green race. Red is not last. Blue finishes right after Green. Who wins?', o: ['Red', 'Blue', 'Green'], a: 0, w: 'Blue comes right after Green, so Blue is not first. If Green won, Blue would be second and Red last, and that is not allowed. So Red wins.' },
      R => { const a = R.int(4, 9) * 10; return { k: 'num', q: `A sledge leans 30 degrees to the right, then back 30, then 30 to the left. It started at 0. Which direction is it facing?`, a: -30, w: '0 + 30 − 30 − 30 = -30. That is a little to the left of straight up.' }; }
    ],
    hard: [
      { k: 'pick', q: 'Four riders. You may ask only yes or no questions. How many questions are enough to find the winner, if you ask cleverly?', o: ['1', '2', '4'], a: 1, w: 'First: “Is it one of these two?” That leaves two. Then: “Is it this one?” Each question halves what is left.' },
      { k: 'bug', q: 'It should say Tie! when both are the same. It never does. Which block is wrong?', code: 'when flag clicked\nset [Red] to (4)\nset [Blue] to (4)\nif <(Red) > (Blue)> then\n  say [Red]\nelse\n  if <(Red) < (Blue)> then\n    say [Tie!]\n  else\n    say [Blue]', vars: { Red: 0, Blue: 0 }, at: 5, fix: 'when flag clicked\nset [Red] to (4)\nset [Blue] to (4)\nif <(Red) > (Blue)> then\n  say [Red]\nelse\n  if <(Red) = (Blue)> then\n    say [Tie!]\n  else\n    say [Blue]', w: 'The second question should ask “the same?”. With less than, it says Tie! when blue is ahead, and Blue when they are equal.' },
      R => { const s = R.pick([20, 40, 60, 90]); return { k: 'num', q: `A dice with ${s} sides is rolled 30 times a second. On average, how many times does it land on 1 in ${s / 10} seconds?`, a: 3, w: `${s / 10} seconds is ${s * 3} rolls. ${s * 3} ÷ ${s} = 3.` }; },
      { k: 'pick', q: 'The puffin sends move before calculate. What goes wrong?', o: ['Nothing moves at all', 'Everybody moves with the numbers from the beat before', 'The race runs backwards'], a: 1, w: 'The road is always one beat behind. It is small, but it can make gaps and unfair bumps.' },
      R => { const r = R.int(2, 6), b = R.int(2, 6); return { k: 'num', q: 'What is Points at the end?', code: `when flag clicked\nset [Points] to (${r})\nif <(Points) > (3)> then\n  change [Points] by (${b})\n  if <(Points) > (8)> then\n    set [Points] to (8)\nelse\n  change [Points] by (1)`, vars: { Points: 0 }, see: 'var:Points', a: r > 3 ? Math.min(8, r + b) : r + 1, w: r > 3 ? `${r} is more than 3, so add ${b}: ${r + b}. ${r + b > 8 ? 'That is more than 8, so it becomes 8.' : 'That is not more than 8, so it stays.'}` : `${r} is not more than 3. Take the else path: ${r} + 1 = ${r + 1}.` }; },
      { k: 'fill', q: 'Road Speed is -5 at the start. For every 30 gems, it should go 1 faster. Which sum fits?', code: 'when flag clicked\nset [Road Speed] to (???)', vars: { 'Road Speed': 0, Gems: 0 }, o: ['(-5) - ((Gems) / (30))', '(-5) + ((Gems) / (30))', '(-5) * (Gems)'], a: 0, w: 'Faster down means more minus. With 30 gems: -5 − 1 = -6.' },
      { k: 'pick', q: 'If the sun shines, the ice melts. If the ice melts, the race is off. The race is on. What do you know?', o: ['The sun is shining', 'The sun is not shining', 'Nothing about the sun'], a: 1, w: 'The race is on, so the ice did not melt. The ice did not melt, so the sun is not shining. Follow the chain backwards.' }
    ],
    knobs: [['Seconds', 'Puffin', 'set [Countdown]', 'VALUE', 10, 60, 5], ['Road speed', 'Road 1', 'set [Road Speed]', 'VALUE', -12, -2, 1], ['Spin time', 'Red', 'set [spinning] to (30)', 'VALUE', 5, 60, 5], ['Gem size', 'Gem', null, 'size', 50, 150, 10]],
    remix: ['Make the road faster as the riders collect gems.', 'Let the computer steer blue: move towards the nearest gem.', 'Add a rare golden gem that is worth 5.', 'Can a snowball also roll slowly from side to side?'],
    words: [['beat', 'One turn of the game loop.'], ['local', 'Belonging to one sprite only.'], ['scroll', 'To slide the whole view past the player.'], ['nested', 'One thing sitting inside another of the same kind.'], ['answer', 'What somebody typed. Each new one replaces the last.'], ['chance', 'How likely it is that something will happen.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
