/* Block Comics — chapters 6 and 7. See ch1-3.js for how a chapter is written. */
(function (root) {
  'use strict';
  const BC = root.BC, S = (name, costumes, x, y, o) => Object.assign({ name, costumes, x, y }, o);

  const HEAD = `  when flag clicked
  go to x: (0) y: (0)
  set [speed x] to (0)
  set [speed y] to (0)
  forever
    point towards [mouse-pointer]
    if <key [right arrow] pressed?> then
      change [speed x] by (0.4)
    if <key [left arrow] pressed?> then
      change [speed x] by (-0.4)`, UPDOWN = `    if <key [up arrow] pressed?> then
      change [speed y] by (0.4)
    if <key [down arrow] pressed?> then
      change [speed y] by (-0.4)`, WRAP = `    if <(x position) > (235)> then
      set x to (-235)
    if <(x position) < (-235)> then
      set x to (235)
    if <(y position) > (175)> then
      set y to (-175)
    if <(y position) < (-175)> then
      set y to (175)`;
  const SHIP = `${HEAD}
${UPDOWN}
    change x by (speed x)
    change y by (speed y)
${WRAP}`;
  const SPAWN = `  when flag clicked
  hide
  set [score] to (0)
  forever
    set size to (100) %
    go to x: (-230) y: (pick random (-170) to (170))
    create clone of [myself]
    wait (2) seconds

  when I start as a clone
  point in direction (pick random (1) to (360))
  show
  forever
    move (3) steps
    if on edge, bounce`;
  BC.CH.push({
    id: 6, title: 'Rock Storm', idea: 'Drifting, lasers and splitting', world: '#9FD8F5', book: 'Chapter 6: Asteroid Breaker in Space',
    skills: ['Two speeds make a drift', 'Wrap round the edges', 'Clones that act as lasers', 'Clones that make clones', 'Lives and game over'],
    project: { backdrops: ['bg-deep'], vars: { 'speed x': 0, 'speed y': 0, score: 0, lives: 3 }, msgs: ['game over'], sprites: [S('Laser', ['laser'], 0, 0), S('Rock', ['rock'], 0, 0), S('Ship', ['ship'], 0, 0, { size: 70 }), S('Banner', ['t1'], 0, 0, { hidden: true })] },
    keys: ['up arrow', 'down arrow', 'left arrow', 'right arrow'], mouse: true,
    hook: { say: 'Space rocks! Point at one and press to fire. Big rocks split into small ones.', ask: 'Press the flag. Steer with the arrow keys and aim with the mouse.', wonder: 'Let go of the keys and the ship keeps drifting. Who is moving it?' },
    plan: [['Ship', 'Drifts, aims, and has three lives'], ['Laser', 'Shoots copies of itself'], ['Rock', 'Drifts, then splits in two'], ['Banner', 'Shows game over']],
    missions: [
      { name: 'Aim the ship', goal: 'The ship should always point at the mouse.', parts: [['Ship', `
+ when flag clicked
+ go to x: (0) y: (0) | Begin in the middle.
+ forever
+   point towards [mouse-pointer] | Turn to face the mouse on every loop.
`]], predict: ['Will the ship fly towards the mouse?', ['Yes, it follows the mouse', 'No, it only turns'], 1, 'Pointing is not moving. A move needs its own block.'], run: 'Press the flag. Move the mouse in a circle.', done: m => m.count.motion_pointtowards > 40, idea: ['Facing and moving', 'Direction and position are separate. You can change one without the other.'] },
      { name: 'Learn to drift', goal: 'The arrow keys should push the ship, and it should keep going.', show: ['speed x'], needs: ['speed x', 'speed y'], parts: [['Ship', `
  when flag clicked
  go to x: (0) y: (0)
+ set [speed x] to (0) | Speed from side to side. Start still.
+ set [speed y] to (0) | Speed up and down. Start still.
  forever
    point towards [mouse-pointer]
!   if <key [right arrow] pressed?> then | Hold the right arrow to push.
+     change [speed x] by (0.4) | Push the speed, not the position. | A gentle push.
*   if <key [left arrow~right arrow] pressed?> then | A copy for the left. Two things to change. | Which key pushes left?
*     change [speed x] by (-0.4~0.4) | A push to the left is a minus number.
+   change x by (speed x) | Now move by the speed, on every loop. | Drop in speed x.
`]], predict: ['You press right, then let go. What does the ship do?', ['Stops at once', 'Keeps drifting to the right', 'Goes back to the start'], 1, 'The key changed the speed. Letting go does not change it back.'], run: 'Press the flag. Tap an arrow key, then let go.', done: m => Math.abs(m.vars['speed x']) > 1, idea: ['Drift', 'In space nothing slows you down. To stop, you must push the other way.'] },
      { name: 'Up and down too', solo: true, goal: 'Do the same for up and down with speed y. Then change y by speed y.', show: ['speed x', 'speed y'], parts: [['Ship', `${HEAD}
!   if <key [up arrow] pressed?> then
!     change [speed y] by (0.4)
!   if <key [down arrow] pressed?> then
!     change [speed y] by (-0.4)
    change x by (speed x)
!   change y by (speed y)
`]], extra: ['change x by (4)'], run: 'Press the flag. Can you fly in a curve?', done: m => Math.abs(m.vars['speed y']) > 1, idea: ['Two speeds make any direction', 'Speed x and speed y work together. Equal speeds give a diagonal.'] },
      { name: 'Wrap round', goal: 'Fly off the right side and come back on the left.', parts: [['Ship', `${HEAD}
${UPDOWN}
    change x by (speed x)
    change y by (speed y)
+   if <(x position) > (235)> then | Has it gone past the right edge? | A question about size goes here. | The ship’s x. | The right edge is near 240.
+     set x to (-235) | Then pop up on the left side. | The same number with a minus.
*   if <(x position) < (-235)> then | Now the left edge. Here is a copy with one mistake in it.
*     set x to (235~-235) | It left on the left. Where should it come back?
*   if <(y position) > (175)> then | And the same idea for the top and the bottom.
*     set y to (-175)
*   if <(y position) < (-175)> then
*     set y to (175)
`]], predict: ['Fly up off the top. Where will you come back?', ['At the bottom', 'At the top', 'In the middle'], 0, 'Past the top, y is set to the bottom. The stage is joined up like a tube.'], run: 'Fly off one side of the stage.', done: m => m.count.motion_setx >= 1 || m.count.motion_sety >= 1, idea: ['Wrap round', 'The world has no edge now. Clocks do this too: after 12 comes 1.'] },
      { name: 'Fire the laser', goal: 'Pressing the mouse should fire a laser from the ship.', parts: [['Laser', `
+ when flag clicked
+ hide | Hide the real laser. The copies do the work.
+ forever
+   wait until <mouse down?> | Wait for the trigger. | Is the mouse button pressed?
+   create clone of [myself]
+   start sound [laser] | Pew! | Choose laser.
+   wait (0.2) seconds | A short rest between shots. | 5 shots a second is plenty.

+ when I start as a clone
+ go to [Ship] | Each shot begins at the ship. | Choose Ship.
+ point towards [mouse-pointer]
+ show
+ repeat until <touching [edge] ?> | Fly until the end of the stage. | Which question stops it? | Choose edge.
+   move (12) steps | Lasers are fast.
+ delete this clone | Tidy up, or the stage fills with old lasers.
`]], predict: ['What if clones were never deleted?', ['Nothing changes', 'The clones pile up until no more can be made', 'The ship explodes'], 1, 'Scratch allows 300 clones at once. After that, the laser would stop working.'], run: 'Press the flag. Press on the stage to fire.', done: m => m.count['msg fire'] || m.count.clones >= 3, idea: ['Make, use, delete', 'Good clones clean up after themselves.'] },
      { name: 'Here come the rocks', goal: 'A new rock should drift in every 2 seconds.', show: ['score'], needs: ['score'], parts: [['Rock', `
+ when flag clicked
+ hide
+ set [score] to (0)
+ forever
+   set size to (100) % | Every new rock begins big.
+   go to x: (-230) y: (pick random (-170) to (170)) | Come in from the left side. | The left edge. | At a surprise height. | From the bottom. | To the top.
+   create clone of [myself]
+   wait (2) seconds | Then wait for the next one. | 2 seconds.

! when I start as a clone
! point in direction (pick random (1) to (360))
! show
! forever
!   move (3) steps | A slow drift.
!   if on edge, bounce
`]], predict: ['How many rocks come in 10 seconds?', ['2', 'About 5', '10'], 1, 'One every 2 seconds: 10 ÷ 2 = 5.'], run: 'Press the flag. Wait for the storm.', done: m => m.count.clones >= 3, idea: ['A spawner', 'A loop with a wait makes new things again and again. A shorter wait makes the game harder.'] },
      { name: 'Smash and split', goal: 'A hit rock should split into two smaller rocks.', show: ['score'], parts: [['Rock', `${SPAWN}

+ when I start as a clone | A second script for each rock. It waits for a hit.
+ wait (0.3) seconds | New rocks are safe for a moment. | Less than half a second.
+ wait until <touching [Laser] ?> | What is it waiting for? | Drop in the question. | Ask about the laser.
+ change [score] by (1)
+ start sound [boom] | Boom! | Choose boom.
+ if <(size) > (40)> then | Is it big enough to split? | Compare its size with a number. | How big is it? | 40 per cent.
+   set size to ((size) / (2)) % | Half the size. | A divide block goes in the hole. | Its size now. | Divide by 2.
+   create clone of [myself] | The first half.
+   create clone of [myself] | The second half.
+ delete this clone | The old rock is gone.
`]], predict: ['A rock is 100. It splits to 50, and those split to 25. Can a 25 split?', ['Yes', 'No'], 1, '25 is not more than 40, so the answer is no. It just disappears.'], run: 'Hit a big rock, then hit the pieces.', done: m => m.vars.score >= 3, idea: ['A clone can make clones', 'One rock becomes 2, then 4. The question about size stops it going on for ever.'] },
      { name: 'Three lives', goal: 'A hit should cost one life and make the ship blink. No lives left means game over.', show: ['score', 'lives'], needs: ['lives'], parts: [['Ship', `${SHIP}

+ when flag clicked | A second script that only looks after the lives.
+ set [lives] to (3) | Three lives. | Type 3.
+ repeat until <(lives) = (0)> | Carry on until there are none. | Are they the same? | The lives. | Zero.
+   wait until <touching [Rock] ?> | Wait for a crash. | Drop in the question. | Ask about the rock.
+   change [lives] by (-1) | One life less. | Minus 1.
+   start sound [thud] | Ouch. | Choose thud.
*   repeat (5) | Blink 5 times. While it is hidden, nothing can hit it.
*     hide
*     wait (0.1) seconds
*     show
*     wait (0.1) seconds
+ broadcast [game over] | The loop has ended, so there are no lives left.
`], ['Banner', `
! when flag clicked
! hide

! when I receive [game over]
! show
! stop [all]
`]], predict: ['Why does the ship blink after a hit?', ['Only to look pretty', 'It gives the player a moment to escape'], 1, 'Without it, one rock would take all three lives in a blink.'], run: 'Play a real game. How many rocks can you smash?', done: m => m.vars.lives < 3 || m.vars.score >= 5, idea: ['Fair games', 'A short safe time after a hit is called mercy time. Good games are hard but fair.'] }
    ],
    bugs: [
      { say: 'The ship stops dead as soon as you let go of the key. It should drift.', sprite: 'Ship', code: `
when flag clicked
go to x: (0) y: (0)
forever
  set [speed x] to (0)
  if <key [right arrow] pressed?> then
    change [speed x] by (4)
  change x by (speed x)
`, at: 3, o: ['Move it above the loop', 'Change 0 to 4', 'Move it to the end'], a: 0, fix: [["  set [speed x] to (0)\n", ""], ["forever", "set [speed x] to (0)\nforever"], ["by (4)", "by (0.4)"]], w: 'Inside the loop, it empties the speed every time. Drifting needs the ship to remember its speed.' },
      { say: 'Hit one rock and all of its pieces vanish at once.', sprite: 'Rock', code: `
when flag clicked
hide
forever
  set size to (100) %
  go to x: (-120) y: (pick random (-120) to (120))
  create clone of [myself]
  wait (2) seconds

when I start as a clone
show
wait until <touching [Laser] ?>
if <(size) > (40)> then
  set size to ((size) / (2)) %
  create clone of [myself]
  create clone of [myself]
delete this clone
`, at: 9, o: ['Add “wait 0.3 seconds” above it', 'Change it to hide', 'Delete it'], a: 0, fix: [["show\nwait until", "show\nwait (0.3) seconds\nwait until"]], w: 'The new pieces are born touching the same laser. A short wait keeps them safe until it has passed.' }
    ],
    easy: [
      { k: 'pick', q: 'Which block turns the ship but does not move it?', o: ['::point towards [mouse-pointer]', '::go to [mouse-pointer]', '::move (10) steps'], a: 0, w: 'Pointing changes the direction only.' },
      { k: 'pick', q: 'The ship is past x: 235. Where should it come back?', o: ['::set x to (-235)', '::set x to (235)', '::set y to (-175)'], a: 0, w: 'Off the right side, and back on the left.' },
      R => { const w = R.pick([2, 3, 5]), n = R.int(3, 6); return { k: 'num', q: `A new rock comes every ${w} seconds. How many new rocks come in ${w * n} seconds?`, code: `forever\n  create clone of [myself]\n  wait (${w}) seconds`, a: n, w: `${w * n} ÷ ${w} = ${n}.` }; },
      { k: 'fill', q: 'The laser should disappear at the end of the stage.', code: 'when I start as a clone\nshow\nrepeat until <touching [edge] ?>\n  move (12) steps\n???', o: ['delete this clone', 'hide', 'stop [all]'], a: 0, w: 'Hide would leave it there, invisible. Delete really removes it.' },
      { k: 'pick', q: 'A rock is size 80. The script says “set size to size / 2”. How big is it now?', o: ['40', '82', '160'], a: 0, w: '80 divided by 2 is 40.' }
    ],
    medium: [
      R => { const a = R.int(3, 7), b = R.int(1, 2); return { k: 'num', q: `You push right ${a} times and left ${b} time${b > 1 ? 's' : ''}. Each push is 2. What is speed x?`, code: `when flag clicked\nset [speed x] to (0)\nrepeat (${a})\n  change [speed x] by (2)\nrepeat (${b})\n  change [speed x] by (-2)`, vars: { 'speed x': 0 }, see: 'var:speed x', a: (a - b) * 2, w: `${a} × 2 = ${a * 2}, take away ${b * 2}, leaves ${(a - b) * 2}.` }; },
      { k: 'num', q: 'One big rock splits into 2, and each of those splits into 2. They do not split again. How many hits to clear them all?', a: 7, w: '1 big + 2 middle + 4 small = 7 hits.' },
      { k: 'pick', q: 'speed x is 3 and speed y is 3. Which way does the ship drift?', o: ['Up and right', 'Straight up', 'Down and left'], a: 0, w: 'x grows and y grows, both by the same amount. That is a diagonal, up and right.' },
      { k: 'order', q: 'Write the script for a laser clone.', code: ['when I start as a clone', 'go to [Ship]', 'show', 'repeat until <touching [edge] ?>\n  move (12) steps', 'delete this clone'], w: 'Get in place before showing. Delete only after the flight.' },
      { k: 'pick', q: 'Which question means “between -100 and 100”?', o: ['::<(x position) > (-100)> and <(x position) < (100)>', '::<(x position) > (-100)> or <(x position) < (100)>', '::<(x position) > (100)> and <(x position) < (-100)>'], a: 0, w: 'Both must be true, so use “and”. With “or”, every number would say yes.' }
    ],
    hard: [
      { k: 'num', q: 'What is x at the end?', code: 'when flag clicked\nset [speed x] to (0)\nrepeat (4)\n  change [speed x] by (1)\n  change x by (speed x)', vars: { 'speed x': 0 }, see: 'x', a: 10, w: 'It moves 1, then 2, then 3, then 4. 1 + 2 + 3 + 4 = 10.' },
      { k: 'pick', q: 'You want the ship to slow down gently on its own. What goes at the end of the loop?', o: ['::set [speed x] to ((speed x) * (0.9))', '::set [speed x] to (0)', '::change [speed x] by (-1)'], a: 0, w: 'It keeps nine tenths of the speed each time: 10, 9, 8.1… That works in both directions.' },
      { k: 'num', q: 'How big is it at the end, in per cent?', code: 'when flag clicked\nset size to (160) %\nrepeat until <(size) < (30)>\n  set size to ((size) / (2)) %', see: 'size', a: 20, w: '160, 80, 40, 20. 20 is the first one below 30.' },
      { k: 'bug', q: 'The ship should blink and be safe after a hit. But it loses all its lives at once. Find the block that is in the wrong place.', code: 'when flag clicked\nset [lives] to (3)\nrepeat until <(lives) = (0)>\n  wait until <touching [Rock] ?>\n  change [lives] by (-1)\nwait (1) seconds', vars: { lives: 0 }, at: 5, fix: 'when flag clicked\nset [lives] to (3)\nrepeat until <(lives) = (0)>\n  wait until <touching [Rock] ?>\n  change [lives] by (-1)\n  wait (1) seconds', w: 'The rest must come inside the loop, after each hit. Below the loop, it is too late.' },
      { k: 'pick', q: 'Rocks split into 3 pieces, not 2, and split twice. How many small rocks come from one big rock?', o: ['6', '9', '12'], a: 1, w: '1 becomes 3, and each of those becomes 3. 3 × 3 = 9.' }
    ],
    knobs: [['Push', 'Ship', 'change [speed x] by (0.4)', 'VALUE', 0.1, 2, 0.1], ['Laser speed', 'Laser', 'move', 'STEPS', 4, 30, 1], ['Seconds between rocks', 'Rock', 'wait (2)', 'DURATION', 0.3, 4, 0.1]],
    remix: ['Make the ship slow down by itself. Try speed × 0.98.', 'Give an extra life at 20 points.', 'Fire three lasers at once, like a fan.'],
    words: [['drift', 'To keep moving with nothing pushing you.'], ['laser', 'A straight, fast beam of light.'], ['position', 'Where something is.'], ['split', 'To break into parts.'], ['lives', 'How many chances you have left.'], ['trigger', 'The thing that makes something start.']]
  });

  const FALL = `  define fall
  change [speed] by (-1)
  change y by (speed)
  if <touching [Ground] ?> then
    if <(speed) > (0)> then
      repeat until <not <touching [Ground] ?>>
        change y by (-1)
    else
      repeat until <not <touching [Ground] ?>>
        change y by (1)
    set [speed] to (0)`, WALK = `  define walk
  if <key [right arrow] pressed?> then
    point in direction (90)
    change x by (5)
    next costume
    if <touching [Ground] ?> then
      change x by (-5)
  if <key [left arrow] pressed?> then
    point in direction (-90)
    change x by (-5)
    next costume
    if <touching [Ground] ?> then
      change x by (5)`, JUMP = `  define jump
  if <key [up arrow] pressed?> then
    change y by (-2)
    if <touching [Ground] ?> then
      set [speed] to (15)
    change y by (2)`, MAIN = `  when flag clicked
  go to x: (-200) y: (100)
  set [speed] to (0)
  forever
    walk
    jump
    fall
    if <(y position) < (-170)> then
      go to x: (-200) y: (100)`;
  BC.CH.push({
    id: 7, title: 'Canopy Quest', idea: 'Your own blocks and a real platform game', world: '#A7E9B8', book: 'Chapter 7: Making an Advanced Platformer',
    skills: ['Make your own blocks', 'Landing on platforms', 'A jump that needs the ground', 'Items and enemies', 'Levels'],
    project: { backdrops: ['bg-canopy'], vars: { speed: 0, score: 0 }, msgs: ['next level'], procs: ['fall', 'walk', 'jump'], sprites: [S('Ground', ['land1', 'land2', 'land3'], 0, 0), S('Mango', ['mango'], 60, 60, { size: 70 }), S('Beetle', ['bug1', 'bug2'], -30, -118, { size: 60, rot: 'left-right' }), S('Zuzu', ['z1', 'z2'], -200, 100, { size: 45, rot: 'left-right' }), S('Banner', ['t0'], 0, 0, { hidden: true })] },
    keys: ['up arrow', 'left arrow', 'right arrow'], mouse: false,
    hook: { say: 'This is the big one. I run, I jump, I land, I eat mangoes. You will build all of it.', ask: 'Press the flag. Walk with left and right, and jump with up. Five mangoes open the next level.', wonder: 'How does a sprite know that it is standing on something?' },
    plan: [['Ground', 'Shows the platforms and changes level'], ['Zuzu', 'Walks, jumps and falls'], ['Mango', 'Drops from the sky and waits to be eaten'], ['Beetle', 'Walks up and down and guards the ground']],
    missions: [
      { name: 'Make a fall block', goal: 'Invent your own block called fall, and make Zuzu land on the ground.', needs: ['speed'], parts: [['Zuzu', `
+ define fall | Scratch has no gravity block. So let us make one!
! change [speed] by (-1) | You know this one. Gravity changes the speed.
! change y by (speed) | And the speed moves her.
+ if <touching [Ground] ?> then | Did she sink into the ground? | Drop in the question. | Ask about the ground.
!   repeat until <not <touching [Ground] ?>> | Then lift her out, one step at a time, until she is free.
+     change y by (1) | Up by one. | Just 1.
!   set [speed] to (0) | She has landed, so the falling stops.

+ when flag clicked | Now use your new block.
! go to x: (-200) y: (100)
! set [speed] to (0)
+ forever
+   fall | There it is, with your other blocks.
`]], predict: ['What stops her from falling through?', ['The ground is solid', 'She sinks in a little, and the loop lifts her out', 'The speed is always 0'], 1, 'It happens so fast that you never see her sink.'], run: 'Press the flag. She should land softly.', done: m => m.count.procedures_call > 30, idea: ['My Blocks', 'You can teach the computer a new word. Now one block, fall, does the work of seven.'] },
      { name: 'Make a walk block', goal: 'Left and right should walk, and walls should stop her.', parts: [['Zuzu', `${FALL.replace(`    if <(speed) > (0)> then
      repeat until <not <touching [Ground] ?>>
        change y by (-1)
    else
      repeat until <not <touching [Ground] ?>>
        change y by (1)
`, `    repeat until <not <touching [Ground] ?>>
      change y by (1)
`)}

+ define walk | A second new block, all about walking.
! if <key [right arrow] pressed?> then
!   point in direction (90) | Face the way she walks.
+   change x by (5) | A brisk walk.
!   next costume
!   if <touching [Ground] ?> then | Remember the maze? If she hits a wall, undo.
+     change x by (-5) | The opposite of the move.
* if <key [left arrow~right arrow] pressed?> then | Here is a copy for the left. Four things to change. | Which key?
*   point in direction (-90~90) | Left is the opposite of 90.
*   change x by (-5~5) | Moving left.
*   next costume
*   if <touching [Ground] ?> then
*     change x by (5~-5) | And its undo.

  when flag clicked
  go to x: (-200) y: (100)
  set [speed] to (0)
  forever
+   walk | Use the new block on every loop.
    fall
`]], predict: ['Now read the main loop. What does it say?', ['walk, fall, walk, fall…', 'walk once, then fall for ever', 'fall, then stop'], 0, 'It reads almost like a sentence. That is why your own blocks are so useful.'], run: 'Press the flag. Walk both ways, and into the gap!', done: m => m.count.looks_nextcostume > 20, idea: ['Big jobs, small names', 'Breaking a big problem into named parts is what real programmers do all day.'] },
      { name: 'Make a jump block', goal: 'Up should jump, but only when she is standing on something. If she falls off, bring her back.', parts: [['Zuzu', `${FALL.replace(`    if <(speed) > (0)> then
      repeat until <not <touching [Ground] ?>>
        change y by (-1)
    else
      repeat until <not <touching [Ground] ?>>
        change y by (1)
`, `    repeat until <not <touching [Ground] ?>>
      change y by (1)
`)}

${WALK}

+ define jump
! if <key [up arrow] pressed?> then
+   change y by (-2) | Peek down a little. Is there something under her feet? | Two steps down.
+   if <touching [Ground] ?> then | If she touches the ground, she can jump. | Drop in the question. | Ask about the ground.
+     set [speed] to (15) | Lift off! | 15 is a good jump.
+   change y by (2) | And put her back where she was. | The opposite of the peek.

  when flag clicked
  go to x: (-200) y: (100)
  set [speed] to (0)
  forever
    walk
+   jump
    fall
+   if <(y position) < (-170)> then | Did she fall off the bottom? | Compare two things. | Her height. | Very low.
!     go to x: (-200) y: (100) | Then back to the start.
`]], predict: ['What if jump did not check for the ground?', ['She could fly by holding up', 'She could not jump', 'She would jump lower'], 0, 'The speed would be set to 15 on every loop, even in the air.'], run: 'Press the flag. Climb to the highest platform.', done: m => m.find('Zuzu').y > 20 && m.clock > 60, idea: ['Look before you leap', 'Peek down, check, then decide. The question protects the action.'] },
      { name: 'Bump your head', goal: 'She pops up through platforms. Make her bump and fall instead.', first: 'Before you build: play it, and jump up under a platform. She pops out of the top!', parts: [['Zuzu', `
  define fall
  change [speed] by (-1)
  change y by (speed)
  if <touching [Ground] ?> then
+   if <(speed) > (0)> then | Which way was she going? Snap this around the loop, so the loop lands in the else part. | Compare two things. | Her speed now. | More than 0 means she was going up.
!     repeat until <not <touching [Ground] ?>>
+       change y by (-1) | Going up? Then push her back down. | One step down.
    else
      repeat until <not <touching [Ground] ?>>
        change y by (1)
    set [speed] to (0)

${WALK}

${JUMP}

${MAIN}
`]], predict: ['She bumps her head. The speed is set to 0. What next?', ['She sticks to the platform', 'Gravity pulls her down', 'She jumps again'], 1, 'On the next loop, the speed becomes -1, then -2. She falls.'], run: 'Jump up under a platform.', done: m => m.clock > 90 && m.count.data_setvariableto > 10, idea: ['Test the strange cases', 'It worked for landing, but not for jumping up. Good makers try to break their own games.'] },
      { name: 'Mangoes from the sky', goal: 'A mango should drop onto the ground and wait to be eaten.', show: ['score'], needs: ['score'], parts: [['Mango', `
+ when flag clicked
+ set [score] to (0)
+ forever
!   go to x: (pick random (-220) to (220)) y: (170) | Start above the stage at a surprise x.
!   repeat until <<touching [Ground] ?> or <(y position) < (-160)>> | Fall until it lands, or drops through a gap.
+     change y by (-4) | Down it comes. | Minus 4.
+   if <touching [Ground] ?> then | Did it land safely? | Drop in the question. | Ask about the ground.
+     wait until <touching [Zuzu] ?> | Then wait to be eaten. | Another question. | Ask about Zuzu.
+     change [score] by (1)
+     start sound [crunch] | Yum. | Choose crunch.
`]], predict: ['A mango falls into a gap. What happens?', ['The game gets stuck', 'The question says no, and a new mango drops', 'You lose'], 1, 'It is not touching the ground, so the if is skipped. The forever loop starts again.'], run: 'Eat 2 mangoes.', done: m => m.vars.score >= 2, idea: ['Plan for the odd case', 'The mango might miss the ground. One question keeps the game from getting stuck.'] },
      { name: 'Beetle on guard', solo: true, goal: 'For ever: repeat 26 times (move 3 steps, next costume), then turn right 180 degrees. If the beetle touches Zuzu, she goes back to the start.', show: ['score'], parts: [['Beetle', `
! when flag clicked
! go to x: (-30) y: (-118)
! point in direction (90)
! forever
!   repeat (26)
!     move (3) steps
!     next costume
!   turn right (180) degrees
`], ['Zuzu', `${FALL}

${WALK}

${JUMP}

  when flag clicked
  go to x: (-200) y: (100)
  set [speed] to (0)
  forever
    walk
    jump
    fall
    if <(y position) < (-170)> then
      go to x: (-200) y: (100)
!   if <touching [Beetle] ?> then
!     start sound [thud]
!     go to x: (-200) y: (100)
`]], extra: ['if on edge, bounce', 'hide'], tip: 'Build the beetle first. Then tap Zuzu and add the last question to her loop.', run: 'Can you jump over the beetle?', done: m => m.count.motion_turnright >= 1, idea: ['A pattern is a patrol', '26 steps, turn round, 26 steps, turn round. A simple loop makes a guard.'] },
      { name: 'New levels', goal: 'Every fifth mango should open the next level. Fifteen mangoes win the game.', show: ['score'], parts: [['Ground', `
! when flag clicked
! switch costume to [level1]

! when I receive [next level]
! next costume
`], ['Mango', `
  when flag clicked
  set [score] to (0)
  forever
    go to x: (pick random (-220) to (220)) y: (170)
    repeat until <<touching [Ground] ?> or <(y position) < (-160)>>
      change y by (-4)
    if <touching [Ground] ?> then
      wait until <touching [Zuzu] ?>
      change [score] by (1)
      start sound [crunch]
+     if <((score) mod (5)) = (0)> then | Is the score 5, 10 or 15? | Are two things the same? | “Mod” finds what is left over after sharing. | Share the score… | …into groups of 5. | Nothing left over means 0.
+       broadcast [next level]
`], ['Zuzu', `${FALL}

${WALK}

${JUMP}

${MAIN}
    if <touching [Beetle] ?> then
      start sound [thud]
      go to x: (-200) y: (100)

! when I receive [next level] | A new level needs a new start.
! go to x: (-200) y: (100)
! set [speed] to (0)
`], ['Banner', `
! when flag clicked
! hide
+ wait until <(score) = (15)> | Fifteen mangoes is a win. | Are they the same? | The score. | Type 15.
! show
! start sound [cheer]
! stop [all]
`]], predict: ['Which scores say yes to “score mod 5 = 0”?', ['Only 5', '5, 10 and 15', '1, 2, 3, 4'], 1, 'They all share into fives with nothing left over.'], run: 'Eat 5 mangoes and see level 2.', done: m => m.count['msg next level'] >= 1, idea: ['You made a platform game', 'Gravity, walls, jumps, enemies, items and levels. Big games use these same ideas.'] }
    ],
    bugs: [
      { say: 'Hold the up arrow and Zuzu flies off like a rocket.', sprite: 'Zuzu', code: `${FALL.replace(/^ {2}/gm, '')}

define jump
if <key [up arrow] pressed?> then
  set [speed] to (15)

when flag clicked
go to x: (-200) y: (100)
set [speed] to (0)
forever
  jump
  fall
`, at: 12, o: ['Only do it when she is touching the ground', 'Change 15 to 5', 'Change up to down'], a: 0, fix: [["  set [speed] to (15)", "  change y by (-2)\n  if <touching [Ground] ?> then\n    set [speed] to (15)\n  change y by (2)"]], w: 'She may only jump from the ground. In the air, the answer must be no.' },
      { say: 'Zuzu lands, but then she sinks and jerks. She falls faster each time.', sprite: 'Zuzu', code: `
define fall
change [speed] by (-1)
change y by (speed)
if <touching [Ground] ?> then
  repeat until <not <touching [Ground] ?>>
    change y by (1)
  change [speed] by (0)

when flag clicked
go to x: (-200) y: (100)
set [speed] to (0)
forever
  fall
`, at: 6, o: ['Use “set speed to 0”', 'Use “change speed by 1”', 'Delete it'], a: 0, fix: [["change [speed] by (0)", "set [speed] to (0)"]], w: 'Changing by 0 does nothing. Landing must put the speed back to 0.' }
    ],
    easy: [
      { k: 'pick', q: 'Why make your own block?', o: ['To give a name to a job and use it again', 'To make the game louder', 'Because Scratch needs one'], a: 0, w: 'One clear name can hide a lot of blocks.' },
      { k: 'pick', q: 'Which block tells the computer what your new block does?', o: ['::define fall', '::when flag clicked', '::broadcast [fall]'], a: 0, w: 'Everything under define runs when you use your block.', procs: ['fall'] },
      { k: 'fill', q: 'She should jump only from the ground.', code: 'define jump\nif <key [up arrow] pressed?> then\n  change y by (-2)\n  ???\n    set [speed] to (15)\n  change y by (2)', o: ['if <touching [Ground] ?> then', 'if <touching [Mango] ?> then', 'forever'], a: 0, w: 'Peek down, and ask whether there is ground there.' },
      R => { const s = R.pick([10, 15, 20, 25]) + R.pick([0, 1, 2, 3, 4]); return { k: 'num', q: `What is ${s} mod 5? (Share into fives. What is left over?)`, a: s % 5, w: `${s} = ${Math.floor(s / 5)} × 5${s % 5 ? ' + ' + s % 5 : ''}, so ${s % 5} is left over.` }; },
      { k: 'pick', q: 'Her speed is -6. What is happening?', o: ['She is falling', 'She is going up', 'She is standing still'], a: 0, w: 'A minus speed moves her down.' }
    ],
    medium: [
      { k: 'pick', q: 'What does Zuzu do here?', code: 'define hop\nchange y by (30)\nchange y by (-30)\n\nwhen flag clicked\nrepeat (4)\n  hop', procs: ['hop'], o: ['Hops once', 'Hops 4 times', 'Goes up 120'], a: 1, w: 'The main script uses the word hop four times. Each hop goes up and comes down.' },
      R => { const a = R.int(2, 3), b = R.int(2, 3) * 10; return { k: 'num', q: 'She starts at x: 0. What is her x at the end?', code: `define dash\nmove (${b}) steps\n\nwhen flag clicked\nrepeat (${a})\n  dash\n  dash`, procs: ['dash'], see: 'x', a: 2 * a * b, w: `Each trip has two dashes: ${2 * b}. ${a} trips: ${a} × ${2 * b} = ${2 * a * b}.` }; },
      { k: 'pick', q: 'Which question is true for 5, 10, 15 and 20, but not for 7?', o: ['::((score) mod (5)) = (0)', '::(score) > (5)', '::(score) = (5)'], a: 0, w: 'Numbers in the 5 times table leave nothing over.' },
      { k: 'order', q: 'Write “fall” so that she lands well.', code: ['define fall', 'change [speed] by (-1)', 'change y by (speed)', 'if <touching [Ground] ?> then\n  repeat until <not <touching [Ground] ?>>\n    change y by (1)\n  set [speed] to (0)'], procs: ['fall'], vars: { speed: 0 }, w: 'Speed first, then move, then check where she ended up.' },
      { k: 'num', q: 'She leaves the ground with speed 5. Gravity takes 1 before each move. How high does she get?', code: 'when flag clicked\nset [speed] to (5)\nrepeat (5)\n  change [speed] by (-1)\n  change y by (speed)', vars: { speed: 0 }, see: 'y', a: 10, w: '4 + 3 + 2 + 1 + 0 = 10.' }
    ],
    hard: [
      { k: 'pick', q: 'You change the jump speed from 10 to 20. How much higher does she jump?', o: ['Twice as high', 'About four times as high', 'The same height'], a: 1, w: 'Speed 10 climbs 9 + 8 + … = 45. Speed 20 climbs 19 + 18 + … = 190. She is faster and she rises for longer.' },
      { k: 'num', q: 'How many mangoes in total until level 4 opens, if every 5 mangoes open a level and you begin on level 1?', a: 15, w: 'Level 2 at 5, level 3 at 10, level 4 at 15.' },
      { k: 'bug', q: 'Walking left into a wall drags her through it. Find the bug.', code: 'define walk\nif <key [left arrow] pressed?> then\n  point in direction (-90)\n  change x by (-5)\n  if <touching [Ground] ?> then\n    change x by (-5)', procs: ['walk'], at: 5, fix: 'define walk\nif <key [left arrow] pressed?> then\n  point in direction (-90)\n  change x by (-5)\n  if <touching [Ground] ?> then\n    change x by (5)', w: 'The undo must be the opposite of the move: 5, not -5.' },
      { k: 'pick', q: 'You want a double jump: one extra jump in the air. What must the game remember?', o: ['How many jumps she has used', 'Her costume', 'The timer'], a: 0, w: 'A variable called jumps can count up in the air, and go back to 0 on the ground.' },
      { k: 'num', q: 'What does score show at the end?', code: 'define double\nset [score] to ((score) * (2))\n\nwhen flag clicked\nset [score] to (3)\nrepeat (3)\n  double\nchange [score] by (1)', procs: ['double'], vars: { score: 0 }, see: 'var:score', a: 25, w: '3, 6, 12, 24. Then one more makes 25.' }
    ],
    knobs: [['Gravity', 'Zuzu', 'change [speed]', 'VALUE', -3, -0.3, 0.1], ['Jump speed', 'Zuzu', 'set [speed] to (15)', 'VALUE', 5, 30, 1], ['Beetle speed', 'Beetle', 'move', 'STEPS', 1, 3, 0.5]],
    remix: ['Add a double jump. Make a variable called jumps.', 'Drop two mangoes at once, using a clone.', 'Make a floating platform that moves.'],
    words: [['define', 'To say exactly what a word means.'], ['platform', 'A flat place to stand on.'], ['level', 'One stage of a game.'], ['enemy', 'Something in a game that tries to stop you.'], ['patrol', 'To walk up and down, keeping watch.'], ['landing', 'Coming down onto something.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
