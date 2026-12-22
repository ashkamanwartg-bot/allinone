/* Block Comics — chapters 1 to 3. Each mission holds a sprite's whole script after that mission;
   the marker in column 1 says which lines are new (see blocks.js). Notes after | are Zuzu's words.
   Question kinds: pick, num, spot (where does it stop?), order, bug, fill. `see` is what the engine checks. */
(function (root) {
  'use strict';
  const BC = root.BC; BC.CH = BC.CH || [];
  const S = (name, costumes, x, y, o) => Object.assign({ name, costumes, x, y }, o);

  BC.CH.push({
    id: 1, title: 'Wake Up, Zuzu!', idea: 'Scripts, loops and events', world: '#8BE0D2', book: 'Chapter 1: Getting Started with Scratch',
    skills: ['Scripts run from top to bottom', 'x and y positions', 'Repeat and forever loops', 'Events: flag, keys and clicks', 'Random numbers'],
    project: { backdrops: ['bg-clearing'], sprites: [S('Zuzu', ['z1', 'z2'], -40, -70, { rot: 'left-right' }), S('Firefly', ['fly1', 'fly2'], 120, 70)] },
    keys: ['space'], mouse: true,
    hook: { say: 'Hi! I am Zuzu. Right now I can only do this because somebody told me how.', ask: 'Press the green flag. Then press space, click me, and try to click the firefly.', wonder: 'How does a sprite know what to do?' },
    plan: [['Zuzu', 'Says hello, walks, and jumps'], ['Firefly', 'Flies to surprise places']],
    missions: [
      { name: 'Say hello', goal: 'Zuzu should say hello when the green flag is pressed.', parts: [['Zuzu', `
+ when flag clicked | Every script needs a starter. The flag block is a starter.
+ say [Hello!] for (2) seconds | Now give Zuzu something to do.
`]], run: 'Press the green flag.', done: m => m.count.looks_sayforsecs, idea: ['A script', 'A stack of blocks is called a script. The computer reads it from the top to the bottom, one block at a time.'] },
      { name: 'Go to your spot', goal: 'She should start on the left, then move to the right.', grid: true, parts: [['Zuzu', `
  when flag clicked
+ go to x: (-150) y: (-70) | Send her to a start spot, so every try begins in the same place. | x is left and right. A minus number is on the left. | y is up and down. A minus number is low down.
  say [Hello!] for (2) seconds
+ move (200) steps | After hello, she moves. | Make it a big move.
`]], predict: ['One move block, 200 steps. What will you see?', ['She slides along slowly', 'She jumps there in a blink', 'She walks with her legs moving'], 1, 'One block is one action. A single move happens all at once.'], run: 'Press the flag and watch her move.', done: m => m.count.motion_movesteps, idea: ['x and y', 'Every place on the stage has two numbers. x tells you how far left or right. y tells you how high or low. The middle is 0, 0.'] },
      { name: 'Walk, do not jump', goal: 'Change one giant jump into twenty little steps.', parts: [['Zuzu', `
  when flag clicked
  go to x: (-150) y: (-70)
  say [Hello!] for (2) seconds
- move (200) steps | One giant jump is not a walk. Take this block out.
+ repeat (20) | A loop runs the blocks inside it again and again. | We want 20 little steps.
+   move (10) steps | This one goes inside the loop.
+   next costume | A costume is a picture. Swapping pictures makes her legs move.
`]], predict: ['She repeats 20 times and moves 10 each time. How far is that?', ['10 steps', '30 steps', '200 steps'], 2, '20 lots of 10 is 200. It is the same distance as before, but now you can see the journey.'], run: 'Press the flag. Does it look like walking?', done: m => m.count.looks_nextcostume >= 15, idea: ['A repeat loop', 'You used 3 blocks to do 40 jobs. Loops save work.'] },
      { name: 'Jump with a key', goal: 'Pressing space should make her jump.', parts: [['Zuzu', `
  when flag clicked
  go to x: (-150) y: (-70)
  say [Hello!] for (2) seconds
  repeat (20)
    move (10) steps
    next costume

+ when [space] key pressed | This starter waits for a key. It begins a second script.
+ change y by (60) | y is height, so this lifts her up. | A bigger number is a higher jump.
+ wait (0.3) seconds | Let her hang in the air for a moment. | Less than half a second is enough.
+ change y by (-60) | Now bring her back down. | Use a minus number to go down.
`]], predict: ['What if you forget the last block?', ['She stays up and climbs higher each time', 'She falls down on her own', 'Nothing happens'], 0, 'There is no gravity yet. A sprite only does what its blocks say.'], run: 'Press the flag, then press space.', done: m => m.count.motion_changeyby >= 2, idea: ['Events', 'A starter block waits for something to happen. That something is called an event: a flag, a key, or a click.'] },
      { name: 'Click to change colour', solo: true, goal: 'When this sprite is clicked, start the pop sound, then change the color effect by 25.', parts: [['Zuzu', `
  when flag clicked
  go to x: (-150) y: (-70)
  say [Hello!] for (2) seconds
  repeat (20)
    move (10) steps
    next costume

  when [space] key pressed
  change y by (60)
  wait (0.3) seconds
  change y by (-60)

! when this sprite clicked
! start sound [pop]
! change [color] effect by (25)
`]], extra: ['when [space] key pressed', 'move (10) steps'], run: 'Click Zuzu a few times.', done: m => m.count.looks_changeeffectby >= 2, idea: ['One sprite, many scripts', 'Zuzu now has three scripts. Each one waits for its own event.'] },
      { name: 'A firefly that never stops', goal: 'The firefly should fly to surprise places for ever.', parts: [['Firefly', `
+ when flag clicked | Each sprite has its own scripts. These are for the firefly.
+ forever | This loop has no number, because it never ends.
+   glide (1) secs to x: (pick random (-200) to (200)) y: (pick random (0) to (150)) | Glide moves smoothly instead of jumping. | We want a surprise x. Drop a random block in the first hole. | Lowest x: far left. | Highest x: far right. | And a surprise y in the second hole. | Lowest y: the middle. | Highest y: near the top.
+   next costume | Flap those wings.
`]], predict: ['When will the firefly stop?', ['After 1 second', 'After 10 glides', 'Only when you press the red stop button'], 2, 'Forever means forever. Only the stop button ends it.'], run: 'Press the flag and watch the firefly.', done: m => m.count.motion_glidesecstoxy >= 3, idea: ['Forever and random', 'Forever keeps a game alive. Random makes it different each time.'] },
      { name: 'Catch the firefly', solo: true, goal: 'When the firefly is clicked: start sound ding, hide, wait 1 second, then show.', parts: [['Firefly', `
  when flag clicked
  forever
    glide (1) secs to x: (pick random (-200) to (200)) y: (pick random (0) to (150))
    next costume

! when this sprite clicked
! start sound [ding]
! hide
! wait (1) seconds
! show
`]], extra: ['when flag clicked', 'next costume'], run: 'Press the flag. Can you click the firefly?', done: m => m.count.looks_hide >= 1, idea: ['You made a game', 'There is something to chase, a rule, and a reward. That is a game.'] }
    ],
    bugs: [
      { say: 'Zuzu says hello, but only after she has walked away. She should say hello first.', sprite: 'Zuzu', code: `
when flag clicked
go to x: (-150) y: (-70)
repeat (20)
  move (10) steps
  next costume
say [Hello!] for (2) seconds
`, at: 5, o: ['Move it above the loop', 'Put it inside the loop', 'Delete the loop'], a: 0, fix: [["\nsay [Hello!] for (2) seconds", ""], ["y: (-70)\n", "y: (-70)\nsay [Hello!] for (2) seconds\n"]], w: 'Scripts run from top to bottom, so the order matters. Inside the loop she would say hello 20 times!' },
      { say: 'Press space. Zuzu goes up and never comes down.', sprite: 'Zuzu', code: `
when [space] key pressed
change y by (60)
wait (0.3) seconds
change y by (60)
`, at: 3, o: ['Change 60 to -60', 'Change the wait to 3', 'Change y to x'], a: 0, fix: [["seconds\nchange y by (60)", "seconds\nchange y by (-60)"]], w: 'Going down needs a minus number. 60 up and then -60 brings her back to where she began.' }
    ],
    easy: [
      { k: 'pick', q: 'Which block starts a script when you press the green flag?', o: ['::when flag clicked', '::move (10) steps', '::next costume'], a: 0, w: 'It has a curved top, like a hat. Nothing can go above it.' },
      R => { const a = R.int(3, 9), b = R.pick([5, 10, 20]); return { k: 'num', q: 'Zuzu starts at x: 0. What is her x at the end?', code: `when flag clicked\nrepeat (${a})\n  move (${b}) steps`, see: 'x', a: a * b, w: `${a} lots of ${b} is ${a * b}.` }; },
      { k: 'spot', q: 'Where will Zuzu be?', code: 'when flag clicked\ngo to x: (100) y: (-100)', s: [[100, 100], [-100, -100], [100, -100], [-100, 100]], a: 2, w: 'x is 100, so right. y is -100, so down.' },
      { k: 'pick', q: 'You want the same thing to happen for ever. Which loop?', o: ['::repeat (10)', '::forever', '::wait (1) seconds'], a: 1, w: 'Forever has no number because it never ends.' },
      { k: 'order', q: 'Say hello, then walk, then say bye. Put the blocks in order.', code: ['when flag clicked', 'say [Hello!] for (2) seconds', 'repeat (10)\n  move (10) steps', 'say [Bye!] for (2) seconds'], w: 'The top block runs first.' }
    ],
    medium: [
      R => { const a = R.int(2, 5) * 10, b = R.int(2, 6) * 10; return { k: 'num', q: 'Zuzu starts at y: 0. What is her y at the end?', code: `when flag clicked\nchange y by (${a + b})\nchange y by (-${a})`, see: 'y', a: b, w: `Up ${a + b}, then down ${a}. She ends ${b} above where she began.` }; },
      { k: 'fill', q: 'Zuzu should walk with her legs moving. Which block is missing?', code: 'when flag clicked\nrepeat (20)\n  move (5) steps\n  ???', o: ['next costume', 'show', 'move (5) steps'], a: 0, w: 'Next costume swaps her picture on every trip round the loop.' },
      { k: 'pick', q: 'The code says “pick random 1 to 3”. Which number can never come out?', o: ['1', '3', '4'], a: 2, w: 'Random picks from 1, 2 and 3. Both ends are allowed. 4 is outside.' },
      { k: 'spot', q: 'Where will she stop?', code: 'when flag clicked\ngo to x: (-150) y: (0)\nrepeat (3)\n  change x by (50)\nchange y by (100)', s: [[0, 100], [-100, 100], [150, 0], [0, 0]], a: 0, w: 'From -150, three moves of 50 reach 0. Then she goes up 100, once.' },
      { k: 'pick', q: 'How many scripts are waiting for an event here?', code: 'when flag clicked\nsay [Go!]\n\nwhen [space] key pressed\nmove (10) steps\n\nwhen this sprite clicked\nhide', o: ['1', '3', '6'], a: 1, w: 'Count the starter blocks. Each one begins its own script.' }
    ],
    hard: [
      R => { const a = R.int(2, 4), b = R.int(3, 5); return { k: 'num', q: 'How many times will she hop?', code: `when flag clicked\nrepeat (${a})\n  repeat (${b})\n    change y by (10)\n    change y by (-10)`, see: 'count:motion_changeyby:2', a: a * b, w: `The inside loop hops ${b} times. The outside loop does all of that ${a} times. ${a} × ${b} = ${a * b}.` }; },
      { k: 'bug', q: 'Zuzu should say Yay! once, after walking. Which block is in the wrong place?', code: 'when flag clicked\nrepeat (10)\n  move (10) steps\n  say [Yay!] for (1) seconds', at: 3, fix: 'when flag clicked\nrepeat (10)\n  move (10) steps\nsay [Yay!] for (1) seconds', w: 'Inside the loop she says it ten times. Move it under the loop.' },
      { k: 'pick', q: 'Both scripts begin with the flag. What happens?', code: 'when flag clicked\nrepeat (20)\n  move (5) steps\n\nwhen flag clicked\nsay [Hi!] for (1) seconds', o: ['She moves, then says Hi!', 'She says Hi! while she moves', 'Only the first script runs'], a: 1, w: 'Every script with the same starter begins at the same time.' },
      { k: 'num', q: 'She starts at x: 0, facing right. What is her x at the end?', code: 'when flag clicked\nmove (50) steps\nturn right (180) degrees\nmove (20) steps', see: 'x', a: 30, w: '50 to the right. Half a turn faces her left. Then 20 back. 50 − 20 = 30.' },
      { k: 'fill', q: 'She must finish exactly where she began. Which block is missing?', code: 'when flag clicked\nrepeat (4)\n  move (100) steps\n  ???', o: ['turn right (45) degrees', 'turn right (90) degrees', 'turn right (60) degrees'], a: 1, see: 'home', w: 'Four sides with four square corners make a square. 4 × 90 = 360, a full turn.' }
    ],
    knobs: [['Jump height', 'Zuzu', 'change y by (60)', 'DY', 10, 150, 5], ['Glide time', 'Firefly', 'glide', 'SECS', 0.2, 3, 0.1], ['Steps', 'Zuzu', 'repeat', 'TIMES', 1, 34, 1]],
    remix: ['Make the firefly say “Too slow!” when it comes back.', 'Give Zuzu a new key. Can the up arrow make her grow?', 'Can you make her jump twice with one key press?'],
    words: [['script', 'A stack of blocks that runs from top to bottom.'], ['loop', 'Blocks that run again and again.'], ['event', 'Something that happens, like a key press or a click.'], ['sprite', 'A character or thing on the stage.'], ['random', 'A surprise number, like rolling a dice.'], ['costume', 'One of the pictures a sprite can wear.']]
  });

  const FLY = (n, k) => `
+ when flag clicked
+ point in direction (pick random (1) to (360)) | Begin in a surprise direction. | Drop a random block in the hole. | A full circle is 360 degrees.
+ forever
+   move (${n}) steps | ${k}
+   if on edge, bounce | Keep the star on the stage.
`;
  BC.CH.push({
    id: 2, title: 'Star Ribbons', idea: 'Drawing with fast loops', world: '#CDBBFF', book: 'Chapter 2: Rainbow Lines in Space',
    skills: ['Directions in degrees', 'Drawing with the pen', 'Two sprites working together', 'Changing a little on every loop', 'Reusing a script'],
    project: { backdrops: ['bg-stars'], sprites: [S('Zip', ['zip'], -120, 60), S('Zap', ['zap'], 120, -60), S('Zop', ['zop'], 0, 110), S('Brush', ['brush'], 0, 0)] },
    keys: ['space', 'up arrow', 'down arrow'], mouse: false,
    hook: { say: 'Nobody drew this picture by hand. A brush is running between the stars, thirty times a second.', ask: 'Press the flag and let it run. Press space to wipe the sky clean.', wonder: 'Can straight lines make a curved shape?' },
    plan: [['Zip', 'Flies in straight lines and bounces'], ['Brush', 'Draws a line from star to star']],
    missions: [
      { name: 'Launch Zip', goal: 'Zip should fly in a straight line and bounce off the edges.', parts: [['Zip', FLY(8, 'Move a little on every loop. More steps is faster.')]], predict: ['Zip never turns by itself. What path will it make?', ['Straight lines that bounce', 'A big circle', 'It shakes in one place'], 0, 'With no turn block, the path stays straight until it hits an edge.'], run: 'Press the flag. Try it a few times.', done: m => m.count.bounce >= 1, idea: ['Direction', 'Directions are degrees. 0 is up, 90 is right, 180 is down. Any number up to 360 points somewhere.'] },
      { name: 'Launch Zap', solo: true, goal: 'Zap needs the same script as Zip, but it should move only 6 steps.', parts: [['Zap', FLY(6, '').replace(/^\+/gm, '!')]], extra: ['turn right (15) degrees', 'hide'], run: 'Press the flag. Both stars should fly.', done: m => m.count.bounce >= 2, idea: ['Same script, new number', 'One change in one number gave Zap its own speed.'] },
      { name: 'Put the pen down', goal: 'The brush should follow Zip and draw its path.', parts: [['Brush', `
+ when flag clicked
+ erase all | Begin with a clean sky.
+ set pen size to (3) | Choose how thick the line is. | 3 is easy to see.
+ set pen color to [#4fe3f0] | Choose the first colour. | Pick sky blue.
+ pen down | From now on, every move draws a line.
+ forever
+   go to [Zip] | Jump to the star. The pen draws all the way there. | Choose Zip from the list.
`]], predict: ['What will the brush draw?', ['Zip’s flying path', 'A line between Zip and Zap', 'Dots only'], 0, 'The brush sits on Zip, so the line follows Zip.'], run: 'Press the flag and watch the line grow.', done: m => m.count.motion_goto >= 90, idea: ['The pen', 'With the pen down, moving is drawing.'] },
      { name: 'One block, a new picture', goal: 'Send the brush to Zip, then to Zap, again and again.', parts: [['Brush', `
  when flag clicked
  erase all
  set pen size to (3)
  set pen color to [#4fe3f0]
  pen down
  forever
    go to [Zip]
+   go to [Zap] | Now visit the other star too. | Choose Zap.
`]], predict: ['Only one new block. What will change?', ['Nothing much', 'Lines stretch between the two stars', 'The stars move faster'], 1, 'The brush runs from Zip to Zap and back on every loop, and draws the whole way.'], run: 'Press the flag. Then try slow motion.', done: m => m.count.motion_goto >= 120, idea: ['Loops are fast', 'The loop runs about 30 times each second. That is about 60 lines a second.'] },
      { name: 'Rainbow time', goal: 'Slide the colour a little on every loop. Space should wipe the sky.', parts: [['Brush', `
  when flag clicked
  erase all
  set pen size to (3)
  set pen color to [#4fe3f0]
  pen down
  forever
    go to [Zip]
    go to [Zap]
+   change pen [color] by (1) | Slide round the rainbow, a tiny bit each time. | A small number gives a smooth change.

+ when [space] key pressed | A second script for cleaning up.
+ erase all
`]], predict: ['What if you change the colour by 50 each time?', ['A slow, smooth rainbow', 'It flips between two colours', 'The line gets thicker'], 1, 'The colour wheel has 100 places. A jump of 50 lands on the opposite side, then comes back.'], run: 'Press the flag. Then press space.', done: m => m.count.pen_changePenColorParamBy >= 60, idea: ['Change a little, many times', 'Small changes in a loop make smooth motion, smooth colour and smooth growth.'] },
      { name: 'Add a third star', goal: 'Join in Zop and make triangles.', parts: [['Zop', FLY(7, '').replace(/ \|.*$/gm, '').replace(/^\+/gm, '*').replace('* when flag clicked', '* when flag clicked | Zop needs the same flying script. Here is a ready-made copy.')], ['Brush', `
  when flag clicked
  erase all
  set pen size to (3)
  set pen color to [#4fe3f0]
  pen down
  forever
    go to [Zip]
    go to [Zap]
+   go to [Zop] | One more stop for the brush. | Choose Zop.
    change pen [color] by (1)

  when [space] key pressed
  erase all
`]], predict: ['Zip, Zap, Zop, then back to Zip. What shape is one trip?', ['A line', 'A triangle', 'A square'], 1, 'Three corners make a triangle. You see a new one on every loop.'], run: 'Press the flag. Press space when the sky is full.', done: m => m.count.motion_goto >= 150, idea: ['Reuse', 'A script that works once can work again in another sprite.'] },
      { name: 'Thick and thin', solo: true, goal: 'The up arrow makes the pen 1 thicker. The down arrow makes it 1 thinner.', parts: [['Brush', `
  when flag clicked
  erase all
  set pen size to (3)
  set pen color to [#4fe3f0]
  pen down
  forever
    go to [Zip]
    go to [Zap]
    go to [Zop]
    change pen [color] by (1)

  when [space] key pressed
  erase all

! when [up arrow] key pressed
! change pen size by (1)

! when [down arrow] key pressed
! change pen size by (-1)
`]], extra: ['set pen size to (1)'], run: 'Press the flag, then use the up and down arrows.', done: m => m.count.pen_changePenSizeBy >= 2, idea: ['Set and change', 'Set puts in a new number. Change adds to the number that is already there.'] }
    ],
    bugs: [
      { say: 'The stars fly, but the sky stays empty. The brush is moving, so why is there no line?', sprite: 'Brush', code: `
when flag clicked
erase all
set pen size to (3)
set pen color to [#4fe3f0]
pen up
forever
  go to [Zip]
  go to [Zap]
`, at: 4, o: ['Change it to pen down', 'Make the pen thicker', 'Add another star'], a: 0, fix: [["pen up", "pen down"]], w: 'With the pen up, the brush moves but leaves no line.' },
      { say: 'The lines should fill the sky, but only two lines ever show.', sprite: 'Brush', code: `
when flag clicked
set pen size to (3)
set pen color to [#4fe3f0]
pen down
forever
  erase all
  go to [Zip]
  go to [Zap]
`, at: 5, o: ['Move it above the loop', 'Change it to hide', 'Put it at the bottom of the loop'], a: 0, fix: [["  erase all\n", ""], ["when flag clicked\n", "when flag clicked\nerase all\n"]], w: 'Inside the loop, it wipes the sky 30 times a second. Above the loop, it wipes once.' }
    ],
    easy: [
      { k: 'pick', q: 'Which way is direction 90?', o: ['Up', 'Right', 'Down'], a: 1, w: '0 is up, 90 is right, 180 is down.' },
      { k: 'pick', q: 'The sprite is moving but draws nothing. Which block do you need?', o: ['::pen down', '::erase all', '::show'], a: 0, w: 'Pen down starts the drawing.' },
      { k: 'fill', q: 'The star must never leave the stage. Which block is missing?', code: 'when flag clicked\nforever\n  move (8) steps\n  ???', o: ['if on edge, bounce', 'turn right (15) degrees', 'wait (1) seconds'], a: 0, w: 'It checks for the edge on every loop and turns the star round.' },
      { k: 'pick', q: 'Which star is faster?', o: ['::forever\n  move (3) steps', '::forever\n  move (12) steps', 'They are the same'], a: 1, w: 'Both loops run equally often, so more steps each time is faster.' },
      { k: 'order', q: 'Draw a line as Zuzu walks, starting with a clean page.', code: ['when flag clicked', 'erase all', 'pen down', 'move (150) steps'], w: 'Clean first. Then pen down, and only then move.' }
    ],
    medium: [
      { k: 'pick', q: 'What shape will this draw?', code: 'when flag clicked\npen down\nrepeat (3)\n  move (100) steps\n  turn right (120) degrees', o: ['A triangle', 'A square', 'A circle'], a: 0, see: 'home', run: true, w: 'Three sides, and 3 × 120 = 360. It turns all the way round and closes.' },
      R => { const n = R.pick([4, 5, 6, 8, 10]); return { k: 'num', q: `You want a shape with ${n} equal sides. How many degrees should each turn be?`, code: `when flag clicked\npen down\nrepeat (${n})\n  move (50) steps\n  turn right (?) degrees`, a: 360 / n, w: `One full trip is 360 degrees. Share it between ${n} corners: 360 ÷ ${n} = ${360 / n}.` }; },
      { k: 'fill', q: 'The line should get thicker as it goes. Which block is missing?', code: 'when flag clicked\npen down\nrepeat (20)\n  move (10) steps\n  ???', o: ['change pen size by (1)', 'set pen size to (1)', 'change pen [color] by (1)'], a: 0, w: 'Change adds 1 each time. Set would put it back to 1 every time.' },
      R => { const a = R.int(2, 5), b = R.int(2, 6); return { k: 'num', q: 'The pen size is set to 1, then this runs. How thick is it at the end?', code: `when flag clicked\nset pen size to (1)\nrepeat (${a})\n  change pen size by (${b})`, see: 'pen', a: 1 + a * b, w: `It starts at 1 and adds ${b} on each of ${a} trips. 1 + ${a * b} = ${1 + a * b}.` }; },
      { k: 'spot', q: 'She starts in the middle, facing right. Where will she stop?', code: 'when flag clicked\nmove (100) steps\nturn left (90) degrees\nmove (100) steps', s: [[100, 100], [100, -100], [200, 0], [0, 100]], a: 0, w: 'Right 100. A left turn faces her up. Then up 100.' }
    ],
    hard: [
      { k: 'pick', q: 'This makes something that looks round. Why?', code: 'when flag clicked\npen down\nrepeat (36)\n  move (12) steps\n  turn right (10) degrees', o: ['The pen can draw curves', 'It has 36 tiny straight sides', 'Turn blocks draw circles'], a: 1, see: 'home', run: true, w: 'Every side is straight, but there are 36 of them. 36 × 10 = 360.' },
      { k: 'num', q: 'The colour wheel has 100 places. How many loops bring the colour back to where it began?', code: 'when flag clicked\nforever\n  change pen [color] by (5)', a: 20, w: '20 lots of 5 is 100, which is once round the wheel.' },
      { k: 'bug', q: 'This should draw a square. Which block is wrong?', code: 'when flag clicked\npen down\nrepeat (4)\n  move (80) steps\n  turn right (60) degrees', at: 4, fix: 'when flag clicked\npen down\nrepeat (4)\n  move (80) steps\n  turn right (90) degrees', w: '4 × 60 is only 240, so it never closes. 4 × 90 = 360.' },
      { k: 'pick', q: 'You press the up arrow 3 times. Then the flag script runs again. How thick is the pen?', code: 'when flag clicked\nset pen size to (3)\n\nwhen [up arrow] key pressed\nchange pen size by (1)', o: ['3', '6', '9'], a: 0, w: 'The arrows made it 6, but set puts it straight back to 3.' },
      { k: 'num', q: 'How many lines will be drawn in total?', code: 'when flag clicked\npen down\nrepeat (5)\n  repeat (4)\n    move (40) steps\n    turn right (90) degrees\n  turn right (72) degrees', see: 'count:motion_movesteps:1', a: 20, run: true, w: 'Each square has 4 lines, and there are 5 squares. 5 × 4 = 20.' }
    ],
    knobs: [['Zip’s speed', 'Zip', 'move', 'STEPS', 1, 30, 1], ['Colour change', 'Brush', 'change pen [color]', 'VALUE', 0, 50, 1], ['Pen size', 'Brush', 'set pen size', 'SIZE', 1, 30, 1]],
    remix: ['Hide the stars and the brush, so only the ribbons show.', 'Make the pen size random on every loop.', 'Can you wipe the sky by itself every 10 seconds?'],
    words: [['direction', 'Which way something is facing.'], ['degree', 'A tiny piece of a turn. A full turn has 360.'], ['pen', 'It draws a line when a sprite moves.'], ['bounce', 'To hit something and turn back.'], ['erase', 'To rub out.'], ['reuse', 'To use something again in a new place.']]
  });

  const RIGHT = `    if <key [right arrow] pressed?> then
      change x by (4)
      if <touching [Maze] ?> then
        change x by (-4)`, LEFT = `    if <key [left arrow] pressed?> then
      change x by (-4)
      if <touching [Maze] ?> then
        change x by (4)`, UP = `    if <key [up arrow] pressed?> then
      change y by (4)
      if <touching [Maze] ?> then
        change y by (-4)`, DOWN = `    if <key [down arrow] pressed?> then
      change y by (-4)
      if <touching [Maze] ?> then
        change y by (4)`, TOP = `  when flag clicked
  go to x: (-210) y: (-150)
  forever`;
  BC.CH.push({
    id: 3, title: 'Mango Maze', idea: 'Questions: if this, then that', world: '#FFD9A0', book: 'Chapter 3: Maze Runner',
    skills: ['If blocks ask yes or no questions', 'Reading keys inside a loop', 'Undo a move to make a wall', 'Broadcast messages between sprites', 'If and else'],
    project: { backdrops: ['bg-temple'], msgs: ['next maze', 'win'], sprites: [S('Maze', ['maze1', 'maze2', 'maze3'], 0, 0), S('Mango', ['mango'], 210, 150, { size: 80 }), S('Zuzu', ['z1', 'z2'], -210, -150, { size: 28 }), S('Banner', ['t0'], 0, 0, { hidden: true })] },
    keys: ['up arrow', 'down arrow', 'left arrow', 'right arrow'], mouse: false,
    hook: { say: 'There is a ripe mango at the end of this maze. There are three mazes, so bring your appetite.', ask: 'Press the flag. Use the arrow keys to reach the mango.', wonder: 'A wall is only a picture. So what stops me walking through it?' },
    plan: [['Zuzu', 'Moves when the arrow keys are pressed'], ['Maze', 'Shows the walls and changes level'], ['Banner', 'Waits, then says you win']],
    missions: [
      { name: 'Ask about a key', goal: 'Holding the right arrow should move Zuzu to the right.', parts: [['Zuzu', `
+ when flag clicked
+ go to x: (-210) y: (-150) | Start in the bottom left corner. | Far left. | Near the bottom.
+ forever | A game must keep asking: is a key pressed now? And now? And now?
+   if <key [right arrow] pressed?> then | Only move if the answer is yes. | The pointy hole needs a question. | Ask about the right arrow.
+     change x by (4) | Yes? Then move right a little. | Small steps are easier to steer.
`]], predict: ['Hold the right arrow until you meet a wall. What happens?', ['She stops at the wall', 'She walks straight through it', 'The game ends'], 1, 'Nothing in the script mentions the maze yet. To her, the wall is only a picture.'], run: 'Press the flag. Hold the right arrow key.', done: m => m.find('Zuzu').x > -100, idea: ['If', 'An if block asks a question. When the answer is yes, the blocks inside run. When it is no, they are skipped.'] },
      { name: 'Make the walls solid', goal: 'If she touches the maze, undo the move.', parts: [['Zuzu', `
  when flag clicked
  go to x: (-210) y: (-150)
  forever
    if <key [right arrow] pressed?> then
      change x by (4)
+     if <touching [Maze] ?> then | After the move, ask a second question. | It needs a question block again. | Ask about the maze.
+       change x by (-4) | Undo! Take the same step back. | Moving 4 forward needs 4 back.
`]], predict: ['She steps in and steps back out. Will you see her shake?', ['Yes, she will flicker', 'No, it is too quick to see'], 1, 'Both moves happen before the stage is drawn again. You only see the result.'], run: 'Press the flag. Walk right into a wall.', done: m => m.count.motion_changexby > 60, idea: ['Try, check, undo', 'Move first. Then check. If the move was bad, undo it. Many games make walls this way.'] },
      { name: 'Turn right into left', goal: 'Copy the right arrow blocks, then change three things.', parts: [['Zuzu', `${TOP}
${RIGHT}
*   if <key [left arrow~right arrow] pressed?> then | Here is a copy of the right arrow blocks. Snap it underneath. | It still asks about the wrong key. Which one do we need?
*     change x by (-4~4) | Going left makes x smaller. What number do you need?
*     if <touching [Maze] ?> then
*       change x by (4~-4) | Undoing a left move goes back to the right.
`]], predict: ['What if you forget to change the last number?', ['Walls on the left pull her in', 'The left arrow stops working', 'Nothing changes'], 0, 'A wrong undo moves her 4 more to the left, deeper into the wall.'], run: 'Press the flag. Test left and right.', done: m => m.count.motion_changexby > 40, idea: ['Copy, then change', 'Copying saves time, but every copy must be checked. What should be different this time?'] },
      { name: 'Up and down', solo: true, goal: 'Add up and down. The copies still move sideways. Fix the key and the numbers. These use y.', parts: [['Zuzu', `${TOP}
${RIGHT}
${LEFT}
*   if <key [up arrow] pressed?> then
*     change y by (4)
*     if <touching [Maze] ?> then
*       change y by (-4)
*   if <key [down arrow~up arrow] pressed?> then
*     change y by (-4~4)
*     if <touching [Maze] ?> then
*       change y by (4~-4)
`]], pieces: [`if <key [up arrow] pressed?> then
  change y by (4)
  if <touching [Maze] ?> then
    change y by (-4)`], extra: ['change x by (4)'], tip: 'Use the up piece twice. Then change the second one into down.', run: 'Press the flag. Walk through the maze.', done: m => m.count.motion_changeyby > 40, idea: ['y is up', 'Right and up make the numbers grow. Left and down make them shrink.'] },
      { name: 'Eat the mango', goal: 'Touching the mango should send a message, and the maze should change.', parts: [['Zuzu', `${TOP}
${RIGHT}
${LEFT}
${UP}
${DOWN}
+   if <touching [Mango] ?> then | One more question on every loop. | Which question block do you need? | This time, ask about the mango.
+     start sound [crunch] | Yum! | Choose crunch.
!     go to x: (-210) y: (-150) | Send her back to the start.
+     broadcast [next maze] | A broadcast is a message to every sprite at once.
`], ['Maze', `
+ when flag clicked
+ switch costume to [level1] | Always begin with the first maze.  | Choose level1.

+ when I receive [next maze] | The maze listens for the message.
+ next costume | Each maze is a costume.
`]], predict: ['Who can hear a broadcast?', ['Only the maze', 'Only Zuzu', 'Every sprite'], 2, 'Everyone hears it, but only sprites with a “when I receive” block do something about it.'], run: 'Press the flag. Reach the mango!', done: m => m.count['msg next maze'], idea: ['Broadcast', 'Sprites cannot change each other. They send messages, and each one decides what to do.'] },
      { name: 'The last maze', goal: 'After maze 3, show the win banner instead of a new maze.', parts: [['Maze', `
  when flag clicked
  switch costume to [level1]

  when I receive [next maze]
+ if <(costume [number]) = (3)> then | Are we already on maze 3? Snap this block around next costume, so it lands in the else part. | We need a question that compares two things. | First hole: which costume is on? | Second hole: the last maze is 3.
+   broadcast [win] | Yes: tell everyone we won.
  else
    next costume
`], ['Banner', `
+ when flag clicked
+ hide | Stay out of sight until the end.

+ when I receive [win]
+ show
+ start sound [cheer] | A win needs a cheer. | Choose cheer.
! stop [all]
`]], predict: ['When does the else part run?', ['When the answer is yes', 'When the answer is no', 'Every time'], 1, 'If and else is a fork in the road. Yes goes one way, no goes the other. Never both.'], run: 'Play all three mazes. Or skip ahead and come back later.', done: m => m.count['msg win'], slow: 12, idea: ['If and else', 'One question, two paths. Exactly one of them runs.'] }
    ],
    bugs: [
      { say: 'Zuzu ignores the right arrow. The question is right, but it is asked only once.', sprite: 'Zuzu', code: `
when flag clicked
go to x: (-210) y: (-150)
if <key [right arrow] pressed?> then
  change x by (4)
`, at: 2, o: ['Put it inside a forever loop', 'Use a bigger number', 'Ask about the left arrow'], a: 0, fix: [["if <key [right arrow] pressed?> then\n  change", "forever\n  if <key [right arrow] pressed?> then\n    change"]], w: 'The script asks once, in the first instant, and then it ends. Forever keeps asking.' },
      { say: 'Walk left into a wall and Zuzu gets sucked through it.', sprite: 'Zuzu', code: `
when flag clicked
go to x: (90) y: (-150)
forever
  if <key [left arrow] pressed?> then
    change x by (-4)
    if <touching [Maze] ?> then
      change x by (-4)
`, at: 6, o: ['Change -4 to 4', 'Change x to y', 'Delete the block'], a: 0, fix: [["      change x by (-4)", "      change x by (4)"]], w: 'The undo must be the opposite of the move. She moved -4, so undo it with 4.' }
    ],
    easy: [
      { k: 'pick', q: 'Which block fits in the pointy hole of an if block?', o: ['::key [space] pressed?', '::pick random (1) to (10)', '::x position'], a: 0, w: 'The hole is pointy, so it needs a pointy block. Pointy blocks answer yes or no.' },
      { k: 'pick', q: 'The answer to the question is no. What happens to the blocks inside the if?', o: ['They run once', 'They are skipped', 'The game stops'], a: 1, w: 'No means skip them and carry on below.' },
      { k: 'pick', q: 'She moved with “change y by 4” and hit a wall. Which block undoes it?', o: ['::change y by (-4)', '::change x by (-4)', '::change y by (4)'], a: 0, w: 'The opposite of up 4 is down 4.' },
      { k: 'fill', q: 'Zuzu should move up while the up arrow is held. Fill the gap.', code: 'when flag clicked\nforever\n  if <key [up arrow] pressed?> then\n    ???', o: ['change y by (4)', 'change x by (4)', 'change y by (-4)'], a: 0, w: 'Up is y getting bigger.' },
      { k: 'pick', q: 'Zuzu wants to tell the maze to change. What should she use?', o: ['::broadcast [next maze]', '::say [next maze]', '::next costume'], a: 0, w: 'Say only shows a bubble. “Next costume” would change Zuzu, not the maze.' }
    ],
    medium: [
      R => { const s = R.int(2, 9), k = R.pick([4, 5, 7]); return { k: 'num', q: `She starts at x: 0. The answer is yes on ${s} loops and no on the rest. What is her x?`, code: `forever\n  if <key [right arrow] pressed?> then\n    change x by (${k})`, a: s * k, w: `Only the yes loops count. ${s} × ${k} = ${s * k}.` }; },
      { k: 'pick', q: 'What will Zuzu say?', code: 'when flag clicked\ngo to x: (50) y: (0)\nif <(x position) > (100)> then\n  say [Far!]\nelse\n  say [Near!]', o: ['Far!', 'Near!', 'Far! and then Near!'], a: 1, see: 'say', run: true, w: 'x is 50. Is 50 more than 100? No, so the else part runs.' },
      { k: 'order', q: 'Build a solid wall on the right. Which order works?', code: ['when flag clicked', 'go to x: (-210) y: (0)', 'forever\n  change x by (4)\n  if <touching [Maze] ?> then\n    change x by (-4)'], extra: ['if <touching [Maze] ?> then\n  change x by (-4)'], w: 'The check must be inside the loop, right after the move. A check on its own runs only once.' },
      { k: 'pick', q: 'The maze has 5 costumes. Which question finds the last one?', o: ['::(costume [number]) = (5)', '::(costume [number]) > (5)', '::(costume [number]) = (1)'], a: 0, w: 'There is no costume after 5, so it can never be more than 5.' },
      { k: 'fill', q: 'Zuzu should go back to the start when she touches a beetle. Fill the hole.', code: 'when flag clicked\nforever\n  ???\n    go to x: (-200) y: (0)', o: ['if <touching [Beetle] ?> then', 'if <key [space] pressed?> then', 'repeat (10)'], a: 0, w: 'We only want to go back when the answer to “touching Beetle?” is yes.' }
    ],
    hard: [
      { k: 'pick', q: 'You hold up and right together. What happens?', code: 'when flag clicked\nforever\n  if <key [right arrow] pressed?> then\n    change x by (4)\n  if <key [up arrow] pressed?> then\n    change y by (4)', o: ['Only right works', 'She moves diagonally', 'She stops'], a: 1, w: 'Two separate ifs ask two separate questions. Both can be yes on the same loop.' },
      { k: 'num', q: 'What number will Zuzu’s x reach before she stops moving?', code: 'when flag clicked\ngo to x: (0) y: (0)\nrepeat until <(x position) > (50)>\n  change x by (20)', see: 'x', a: 60, w: '20, 40, 60. At 40 the answer is still no. At 60 it is yes, so it stops.' },
      { k: 'bug', q: 'She should be able to touch only one wall and still go up. But pressing up near a wall moves her sideways. Find the bug.', code: 'when flag clicked\nforever\n  if <key [up arrow] pressed?> then\n    change y by (4)\n    if <touching [Maze] ?> then\n      change x by (-4)', at: 5, fix: 'when flag clicked\nforever\n  if <key [up arrow] pressed?> then\n    change y by (4)\n    if <touching [Maze] ?> then\n      change y by (-4)', w: 'The move used y, so the undo must use y too.' },
      { k: 'pick', q: 'Both sprites have this script. Zuzu broadcasts “win” once. How many cheers do you hear?', code: 'when I receive [win]\nstart sound [cheer]', o: ['None', 'One', 'Two, at the same time'], a: 2, w: 'Every sprite that listens for the message runs its own script.' },
      { k: 'pick', q: 'What is the difference?', code: 'if <key [space] pressed?> then\n  start sound [pop]', o: ['Without a loop, it checks only at one moment', 'There is no difference', 'It plays the sound for ever'], a: 0, w: 'An if on its own asks once. A game needs it inside forever.' }
    ],
    knobs: [['Zuzu’s size', 'Zuzu', null, 'size', 15, 60, 1], ['Speed right', 'Zuzu', 'change x by (4)', 'DX', 1, 12, 1]],
    remix: ['Make Zuzu face the way she is walking. Try “point in direction”.', 'Give her a countdown. Use the timer.', 'Hide the mango until she is halfway there.'],
    words: [['if', 'It runs the blocks inside only when the answer is yes.'], ['else', 'The path for when the answer is no.'], ['touching', 'Asks whether two things overlap.'], ['message', 'What a broadcast sends to every sprite.'], ['receive', 'To get something that was sent.'], ['undo', 'To put something back as it was.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
