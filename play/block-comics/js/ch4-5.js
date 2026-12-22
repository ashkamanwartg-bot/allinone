/* Block Comics — chapters 4 and 5. See ch1-3.js for how a chapter is written. */
(function (root) {
  'use strict';
  const BC = root.BC, S = (name, costumes, x, y, o) => Object.assign({ name, costumes, x, y }, o);

  const FLIGHT = `    repeat until <(y position) < (-150)>
      change x by (10)
      change y by (speed)
      change [speed] by (-1)`;
  const CHARGE = `    go to x: (-165) y: (-70)
    set [power] to (8)
    wait until <key [space] pressed?>
    repeat until <not <key [space] pressed?>>
      change [power] by (0.5)
      wait (0.05) seconds
    set [speed] to (power)`;
  BC.CH.push({
    id: 4, title: 'Moon Dunk', idea: 'Variables and gravity', world: '#A9B8FF', book: 'Chapter 4: Shooting Hoops with Gravity',
    skills: ['Variables remember a number', 'Gravity is a speed that keeps changing', 'Repeat until', 'Keeping score', 'A countdown timer'],
    project: { backdrops: ['bg-moon'], vars: { speed: 0, power: 0, score: 0, time: 30 }, msgs: ['dunk'], sprites: [S('Hoop', ['hoop'], 150, 20), S('Zuzu', ['z1', 'z2'], -200, -100, { size: 62 }), S('Ball', ['ball'], -165, -70), S('Banner', ['t1'], 0, 0, { hidden: true })] },
    keys: ['space'], mouse: false,
    hook: { say: 'Basketball on the moon! Hold space to charge up, then let go to throw.', ask: 'Press the flag and score a few dunks before the time runs out.', wonder: 'The ball flies in a curve. But no block says “curve”. Where does it come from?' },
    plan: [['Ball', 'Flies up, slows down, and falls'], ['Hoop', 'Slides up and down'], ['Banner', 'Counts the time and ends the game']],
    missions: [
      { name: 'Drop the ball', goal: 'The ball should fall like a real ball.', show: ['speed'], strobe: 'Ball', needs: ['speed'], parts: [['Ball', `
+ when flag clicked
+ go to x: (0) y: (150) | Start high up in the middle. | Near the top of the stage.
+ set [speed] to (0) | A dropped ball begins with no speed.
+ forever
+   change y by (speed) | Move by the speed, whatever it is now. | Drop the speed bubble into the hole.
+   change [speed] by (-1) | Gravity! Each moment, the speed goes down by 1. | Minus 1.
`]], predict: ['Speed changes by -1 on every loop. How will the ball fall?', ['At the same speed all the way', 'Faster and faster', 'Slower and slower'], 1, 'The speed goes 0, -1, -2, -3… so each step down is bigger than the last.'], run: 'Press the flag. Look at the gaps between the ghost balls.', done: m => m.count.motion_changeyby > 14, idea: ['A variable', 'A variable is a box with a name. It remembers one number. You can set it, change it, and use it.'] },
      { name: 'Throw it', goal: 'Start with an upward speed and move sideways too.', fresh: 'I tidied up the ball’s script, so we can build a throw.', show: ['speed'], strobe: 'Ball', parts: [['Ball', `
  when flag clicked
+ go to x: (-165) y: (-70) | Start next to Zuzu. | On the left. | At her height.
+ set [speed] to (18) | This time the ball leaves her hands going up. | 18 is a good throw.
+ repeat until <(y position) < (-150)> | Keep flying until something is true. | We need a question: is one thing smaller than another? | First hole: how high is the ball? | Second hole: -150 is near the ground.
+   change x by (10) | A steady move to the side.
*   change y by (speed) | Here are your two gravity blocks again.
*   change [speed] by (-1)
`]], predict: ['Sideways is steady. Up and down keeps changing. What path will it make?', ['A straight line', 'A curve, like a rainbow', 'A zigzag'], 1, 'It climbs less and less, stops for a moment, and then falls more and more. That is a curve.'], run: 'Press the flag. When is the speed exactly 0?', done: m => m.count.motion_changexby > 20, idea: ['Gravity makes the curve', 'At the very top, the speed is 0. After that it is a minus number, so the ball comes down.'] },
      { name: 'Hold for power', goal: 'Holding space should charge the throw. Then the ball comes back for another try.', show: ['power'], needs: ['power'], parts: [['Ball', `
  when flag clicked
+ forever | Snap this around the whole throw, so you can throw again and again.
    go to x: (-165) y: (-70)
+   set [power] to (8) | Every throw begins with a little power. | Start from 8.
+   wait until <key [space] pressed?> | Hold still until the player is ready. | What question should it wait for?
!   repeat until <not <key [space] pressed?>> | “Not” flips the answer. This means: until space is let go.
+     change [power] by (0.5) | While space is held, the power grows. | Half a point at a time.
+     wait (0.05) seconds | A tiny pause, so it does not charge too fast. | Try 0.05.
~   set [speed] to (power~18) | Now use the power. Drop the power bubble where the 18 is.
${FLIGHT}
`]], predict: ['What does “repeat until not key space pressed” mean?', ['Repeat while space is held', 'Repeat after space is let go', 'Repeat 10 times'], 0, 'It stops when space is NOT pressed. So it runs all the while you are holding it.'], run: 'Press the flag. Hold space, then let go.', done: m => m.count.motion_changexby > 20, idea: ['One number feeds another', 'Your finger fills power. Power becomes speed. Speed moves the ball.'] },
      { name: 'Count the dunks', goal: 'Touching the hoop should add 1 to the score.', show: ['score', 'power'], needs: ['score'], parts: [['Ball', `
  when flag clicked
+ set [score] to (0) | A new game starts with a score of 0.
  forever
${CHARGE}
~   repeat until <<touching [Hoop] ?> or <(y position) < (-150)>~(y position) < (-150)> | Stop flying when it hits the ground or the hoop. Swap the question for this bigger one.
      change x by (10)
      change y by (speed)
      change [speed] by (-1)
+   if <touching [Hoop] ?> then | The flight is over. Was it a dunk? | Which question tells us? | Ask about the hoop.
+     change [score] by (1) | One more point.
+     start sound [cheer] | Celebrate! | Choose cheer.
+     broadcast [dunk] | Tell Zuzu about it.
`]], predict: ['Why is score set to 0 above the loop, not inside it?', ['It would go back to 0 after every throw', 'It makes no difference', 'The score cannot go in a loop'], 0, 'Blocks inside forever run every time. The score would never get past 1.'], run: 'Score one dunk. A power near 18 works well.', done: m => m.vars.score >= 1, idea: ['Set once, change often', 'Set the score at the start. Change it each time something good happens.'] },
      { name: 'Zuzu’s happy dance', solo: true, goal: 'When Zuzu receives dunk, repeat 3 times: up 20, wait 0.1 seconds, down 20, wait 0.1 seconds.', show: ['score', 'power'], parts: [['Zuzu', `
! when I receive [dunk]
! repeat (3)
!   change y by (20)
!   wait (0.1) seconds
!   change y by (-20)
!   wait (0.1) seconds
`]], extra: ['when flag clicked', 'forever'], run: 'Score a dunk and watch Zuzu.', done: m => m.count['msg dunk'] >= 1, idea: ['Messages add life', 'The ball does not know about the dance. It only sends the news.'] },
      { name: 'A moving hoop', solo: true, goal: 'The hoop should glide for ever: 2 seconds to 150, 90. Then 2 seconds to 150, -30.', show: ['score', 'power'], parts: [['Hoop', `
+ when flag clicked
+ forever
+   glide (2) secs to x: (150) y: (90)
+   glide (2) secs to x: (150) y: (-30)
`]], extra: ['repeat (10)'], tip: 'You need two glide blocks. Tap the numbers to change them.', run: 'Now try to score. You have to plan ahead!', done: m => m.count.motion_glidesecstoxy >= 2, idea: ['Harder is more fun', 'One small script made the whole game harder. Game makers call this difficulty.'] },
      { name: 'Beat the clock', goal: 'Count down from 30, then show the banner and stop.', show: ['score', 'power', 'time'], needs: ['time'], parts: [['Banner', `
+ when flag clicked
+ hide | Keep the banner hidden while you play.
+ set [time] to (30) | Thirty seconds on the clock. | Type 30.
+ repeat until <(time) = (0)> | Until the time is all gone. | This question asks: are they the same? | First hole: the time. | Second hole: zero.
+   wait (1) seconds
+   change [time] by (-1) | One second less. | Minus 1.
+ show | Time is up!
! stop [all] | Everybody stops.
`]], predict: ['Which part makes it one second at a time?', ['wait 1 seconds', 'set time to 30', 'show'], 0, 'Without the wait, all 30 loops would be over in about one second.'], run: 'Play a full game. What is your best score?', done: m => m.vars.time < 28, idea: ['A clock is a loop', 'Wait, take away one, ask again. That is all a countdown is.'] }
    ],
    bugs: [
      { say: 'The ball floats down at a steady speed, like a balloon. It should speed up.', sprite: 'Ball', code: `
when flag clicked
go to x: (0) y: (150)
forever
  set [speed] to (0)
  change y by (speed)
  change [speed] by (-1)
  change y by (-2)
`, at: 3, o: ['Move it above the loop', 'Change 0 to 10', 'Move it to the end of the loop'], a: 0, fix: [["  set [speed] to (0)\n", ""], ["forever", "set [speed] to (0)\nforever"]], w: 'Inside the loop, the speed goes back to 0 every time, so it can never build up.' },
      { say: 'Every dunk should add 1. But the score is always 1.', sprite: 'Ball', code: `
when flag clicked
set [score] to (0)
forever
  go to x: (100) y: (120)
  set [speed] to (0)
  repeat until <<touching [Hoop] ?> or <(y position) < (-150)>>
    change x by (2)
    change y by (speed)
    change [speed] by (-1)
  if <touching [Hoop] ?> then
    set [score] to (1)
  wait (0.5) seconds
`, at: 10, o: ['Use “change score by 1”', 'Use “set score to 2”', 'Delete the first set block'], a: 0, fix: [["    set [score] to (1)", "    change [score] by (1)"]], w: 'Set always puts in 1. Change adds 1 to whatever is there.' }
    ],
    easy: [
      { k: 'pick', q: 'What is a variable?', o: ['A named box that remembers a number', 'A kind of loop', 'A picture'], a: 0, w: 'You give it a name, like score, and it remembers one value.' },
      R => { const a = R.int(3, 9), b = R.int(2, 5); return { k: 'num', q: 'What is the score at the end?', code: `when flag clicked\nset [score] to (${a})\nchange [score] by (${b})`, vars: { score: 0 }, see: 'var:score', a: a + b, w: `Set makes it ${a}. Change adds ${b}. ${a} + ${b} = ${a + b}.` }; },
      R => { const a = R.int(3, 9), b = R.int(2, 5); return { k: 'num', q: 'Look carefully. What is the score at the end?', code: `when flag clicked\nchange [score] by (${a})\nset [score] to (${b})`, vars: { score: 0 }, see: 'var:score', a: b, w: `Set does not care what was there before. It puts in ${b}.` }; },
      { k: 'pick', q: 'Which block makes gravity?', o: ['::change [speed] by (-1)', '::set [speed] to (0)', '::change x by (10)'], a: 0, w: 'Inside a loop, it pulls the speed down a little on every trip.' },
      { k: 'pick', q: 'The speed is 5 now. Which way is the ball going?', code: 'change y by (speed)', o: ['Up', 'Down', 'It is still'], a: 0, w: '5 is more than 0, so y grows. The ball goes up.' }
    ],
    medium: [
      R => { const s = R.int(3, 6); return { k: 'num', q: 'Speed starts here and gravity takes 1 each loop. After how many loops is the speed 0?', code: `when flag clicked\nset [speed] to (${s})\nrepeat until <(speed) = (0)>\n  change [speed] by (-1)`, vars: { speed: 0 }, see: 'count:data_changevariableby:1', a: s, w: `It loses 1 on each loop, so ${s} loops empties it.` }; },
      { k: 'num', q: 'The ball starts at y: 0. How high is it at the end?', code: 'when flag clicked\nset [speed] to (3)\nrepeat (3)\n  change y by (speed)\n  change [speed] by (-1)', vars: { speed: 0 }, see: 'y', a: 6, w: 'It goes up 3, then 2, then 1. 3 + 2 + 1 = 6.' },
      { k: 'fill', q: 'Countdown from 10. Which block is missing?', code: 'when flag clicked\nset [time] to (10)\nrepeat until <(time) = (0)>\n  wait (1) seconds\n  ???', vars: { time: 0 }, o: ['change [time] by (-1)', 'set [time] to (-1)', 'change [time] by (1)'], a: 0, w: 'Each second, take away one. Adding one would never reach 0.' },
      { k: 'pick', q: 'When will this loop stop?', code: 'repeat until <<touching [Hoop] ?> or <(y position) < (-150)>>\n  change y by (-5)', o: ['Only when both are true', 'As soon as one of them is true', 'Never'], a: 1, w: '“Or” needs only one yes. “And” needs both.' },
      { k: 'order', q: 'Make a jump: go up fast, slow down, and come back.', code: ['when flag clicked', 'set [speed] to (10)', 'repeat (20)\n  change y by (speed)\n  change [speed] by (-1)'], extra: ['repeat (20)\n  set [speed] to (10)\n  change y by (speed)'], vars: { speed: 0 }, w: 'Set the speed once, before the loop. Then gravity works on it inside the loop.' }
    ],
    hard: [
      { k: 'pick', q: 'On the real moon, things fall more slowly. Which gravity feels like the moon?', o: ['::change [speed] by (-3)', '::change [speed] by (-1)', '::change [speed] by (-0.2)'], a: 2, w: 'The speed drops only a tiny bit each time, so the ball floats for longer.' },
      { k: 'num', q: 'The ball starts at y: 0. Where is it at the end?', code: 'when flag clicked\nset [speed] to (2)\nrepeat (5)\n  change y by (speed)\n  change [speed] by (-1)', vars: { speed: 0 }, see: 'y', a: 0, w: '2 + 1 + 0 − 1 − 2 = 0. It goes up and comes back to the same height.' },
      { k: 'bug', q: 'The ball should leave at speed 15, but it always falls straight down. Find the bug.', code: 'when flag clicked\nset [speed] to (15)\nrepeat (30)\n  set [speed] to (0)\n  change y by (speed)\n  change [speed] by (-1)', vars: { speed: 0 }, at: 3, fix: 'when flag clicked\nset [speed] to (15)\nrepeat (30)\n  change y by (speed)\n  change [speed] by (-1)', w: 'That block empties the speed on every loop. Take it out.' },
      { k: 'num', q: 'What is the score at the end?', code: 'when flag clicked\nset [score] to (1)\nrepeat (4)\n  change [score] by (score)', vars: { score: 0 }, see: 'var:score', a: 16, w: 'It adds itself, so it doubles: 1, 2, 4, 8, 16.' },
      { k: 'pick', q: 'You want the throw to go twice as far, but just as high. What do you change?', o: ['::change x by (20)', '::set [speed] to (36)', '::change [speed] by (-2)'], a: 0, w: 'Height comes from the speed and gravity. Distance comes from the sideways steps.' }
    ],
    knobs: [['Gravity', 'Ball', 'change [speed]', 'VALUE', -3, -0.2, 0.1], ['Sideways speed', 'Ball', 'change x by', 'DX', 2, 20, 1], ['Charge speed', 'Ball', 'change [power]', 'VALUE', 0.1, 2, 0.1]],
    remix: ['Give 3 points when the hoop is high up. Which question do you need?', 'Add wind that pushes the ball sideways.', 'Make the hoop shrink after every dunk.'],
    words: [['variable', 'A named box that remembers a number.'], ['gravity', 'The pull that makes things fall.'], ['speed', 'How far something moves each moment.'], ['score', 'The number of points you have.'], ['until', 'Up to the moment when something becomes true.'], ['power', 'How strong something is.']]
  });

  const WALL = `  when flag clicked
  hide
  set [score] to (0)
  go to x: (-203) y: (120)
  repeat (3)
    repeat (8)
      create clone of [myself]
      change x by (58)
    set x to (-203)
    change y by (-30)
    next costume`;
  const BALL = `  when flag clicked
  go to x: (0) y: (-60)
  point in direction (30)
  forever
    move (7) steps
    if on edge, bounce
    if <touching [Paddle] ?> then
      point in direction ((x position) - (mouse x))
      start sound [pop]`;
  BC.CH.push({
    id: 5, title: 'Brick Bash', idea: 'Clones and nested loops', world: '#FFB3D1', book: 'Chapter 5: A Polished Brick Breaker Game',
    skills: ['Following the mouse', 'Clones make many from one', 'A loop inside a loop', 'Winning and losing', 'Polish: small touches that feel good'],
    project: { backdrops: ['bg-arcade'], vars: { score: 0 }, msgs: ['bounce', 'lose'], sprites: [S('Brick', ['brickA', 'brickB', 'brickC'], 0, 100), S('Paddle', ['paddle'], 0, -140), S('Ball', ['pearl'], 0, -60), S('Banner', ['t0', 't1'], 0, 0, { hidden: true })] },
    keys: [], mouse: true,
    hook: { say: 'Twenty-four bricks. One ball. Do not let it touch the bottom!', ask: 'Press the flag. Move the paddle with your mouse or finger.', wonder: 'There are 24 bricks, but only one brick sprite. How?' },
    plan: [['Paddle', 'Follows the mouse'], ['Ball', 'Flies and bounces'], ['Brick', 'Makes a wall of copies'], ['Banner', 'Shows you win or game over']],
    missions: [
      { name: 'A paddle that follows', goal: 'The paddle should slide left and right with the mouse.', parts: [['Paddle', `
+ when flag clicked
+ forever
+   set x to (mouse x) | Only x changes, so it never moves up or down. | Drop the mouse x bubble in the hole.
`]], predict: ['You move the mouse up. What does the paddle do?', ['Moves up', 'Nothing', 'Disappears'], 1, 'Up is y. This script only listens to x.'], run: 'Press the flag. Move over the stage.', done: m => m.count.motion_setx > 30, idea: ['Live numbers', 'mouse x is a number that is always up to date. Inside forever, the paddle always follows it.'] },
      { name: 'Launch the ball', solo: true, goal: 'Go to 0, -60. Point in direction 30. Then for ever: move 7 steps and bounce on the edge.', parts: [['Ball', `
+ when flag clicked
+ go to x: (0) y: (-60)
+ point in direction (30)
+ forever
+   move (7) steps
+   if on edge, bounce
`]], extra: ['turn right (15) degrees', 'repeat (10)'], tip: 'It is a lot like Zip’s script in Star Ribbons.', run: 'Press the flag. The ball should bounce for ever.', done: m => m.count.bounce >= 1, idea: ['You remembered', 'The same five blocks made a star fly. Good ideas come back again and again.'] },
      { name: 'Hit it back', goal: 'The ball should bounce up off the paddle, and you should be able to aim.', parts: [['Ball', `
  when flag clicked
  go to x: (0) y: (-60)
  point in direction (30)
  forever
    move (7) steps
    if on edge, bounce
+   if <touching [Paddle] ?> then | Did it hit the paddle? | Drop in the question. | Ask about the paddle.
+     point in direction ((x position) - (mouse x)) | Aim! How far is the ball from the middle of the paddle? | A take-away block goes in the hole. | First: where is the ball? | Then: where is the paddle? It is always at mouse x.
+     start sound [pop]
`]], predict: ['The ball hits the right end of the paddle. Where does it go?', ['Straight up', 'Up and to the right', 'Down'], 1, 'Ball x take away paddle x is more than 0, so the direction leans to the right.'], run: 'Press the flag. Aim with the ends of the paddle.', done: m => m.count['sound pop'] >= 1 || m.count.sound_play >= 1, idea: ['Numbers can steer', 'In the middle, the answer is 0: straight up. Near the ends, the answer is bigger: more tilt.'] },
      { name: 'One brick, eight bricks', goal: 'Make a row of 8 bricks from one brick sprite.', parts: [['Brick', `
+ when flag clicked
+ hide | Hide the real brick. Only its copies will show.
+ go to x: (-203) y: (120) | Begin at the left end of the row. | Far left. | High up.
+ repeat (8) | One trip for each brick. | Eight bricks.
+   create clone of [myself] | A clone is a copy made while the game runs.
+   change x by (58) | Step along before making the next one. | A brick is 54 wide, so 58 leaves a small gap.

+ when I start as a clone | Every new copy begins here.
+ show | The copies come out of hiding.
`]], predict: ['What if you forget “change x by 58”?', ['You see 8 bricks in a row', 'You see only 1 brick', 'You see no bricks'], 1, 'All 8 clones would be there, but stacked in the very same spot.'], run: 'Press the flag. Count the bricks.', done: m => m.count.clones >= 8, idea: ['Clones', 'One script can make many copies. Each clone lives its own life after that.'] },
      { name: 'A loop in a loop', goal: 'Turn one row into three rows.', parts: [['Brick', `
  when flag clicked
  hide
  go to x: (-203) y: (120)
+ repeat (3) | Snap this around the whole row. | Three rows.
    repeat (8)
      create clone of [myself]
      change x by (58)
+   set x to (-203) | The row is done. Go back to the left. | The same start number.
+   change y by (-30) | Step down for the next row. | Down is minus.
+   next costume | A new colour for every row.

  when I start as a clone
  show
`]], predict: ['3 rows, with 8 in each row. How many clones?', ['11', '24', '38'], 1, '3 × 8 = 24. The inside loop runs all the way through on each trip of the outside loop.'], run: 'Press the flag. Then try slow motion!', done: m => m.count.clones >= 24, idea: ['Nested loops', 'The inside loop makes one row. The outside loop repeats the row. It is multiplication you can see.'] },
      { name: 'Break the bricks', goal: 'A brick should wait for the ball, tell it to bounce, and vanish.', show: ['score'], needs: ['score'], parts: [['Brick', `
  when flag clicked
  hide
+ set [score] to (0)
  go to x: (-203) y: (120)
  repeat (3)
    repeat (8)
      create clone of [myself]
      change x by (58)
    set x to (-203)
    change y by (-30)
    next costume

  when I start as a clone
  show
+ wait until <touching [Ball] ?> | Each brick waits for its own hit. | Which question is it waiting for? | Ask about the ball.
+ broadcast [bounce] | Tell the ball that it hit something.
+ change [score] by (1)
+ delete this clone | Goodbye, brick.
`], ['Ball', `${BALL}

+ when I receive [bounce] | The ball listens for a hit.
+ point in direction ((180) - (direction)) | Flip up and down. | A take-away block goes in the hole. | First: half a turn, 180. | Take away: the direction it has now.
`]], predict: ['The ball is going up at direction 30. 180 - 30 is 150. Which way is that?', ['Down and to the right', 'Up and to the left', 'Straight down'], 0, '180 is straight down and 90 is right. 150 is in between.'], run: 'Break at least 5 bricks.', done: m => m.vars.score >= 5, idea: ['Each clone thinks for itself', 'There are 24 copies of one script, and each one is waiting for its own hit.'] },
      { name: 'Win or lose', goal: 'Show the right banner when the game ends.', show: ['score'], parts: [['Ball', `${BALL}
+   if <(y position) < (-155)> then | Is the ball below the paddle? | A question about size goes here. | The ball’s height. | Just below the paddle.
+     broadcast [lose]

  when I receive [bounce]
  point in direction ((180) - (direction))
`], ['Banner', `
+ when flag clicked
+ hide
+ set [score] to (0) | The last game may have ended on 24. Clear the score before you check it.
+ wait until <(score) = (24)> | Wait for the last brick. | Which question: are they the same? | The score. | All the bricks.
+ switch costume to [you win] | Wear the happy banner.
+ show
! stop [all]

* when I receive [lose] | The losing script is nearly the same. One thing needs to change.
* switch costume to [game over~you win] | Which banner should it be?
* show
* stop [all]
`]], predict: ['Why 24?', ['That is how many bricks there are', 'It is the time limit', 'It is a lucky number'], 0, 'One point for each brick, and there are 3 × 8 bricks.'], run: 'Finish a game. Win or lose, a banner should show.', done: m => m.find('Banner').vis || m.vars.score >= 24, idea: ['Endings', 'A game needs to know when it is over. Ask about the thing that decides it.'] },
      { name: 'Make it feel great', goal: 'Bricks should shrink and fade. The notes should climb when you hit a few in a row.', show: ['score'], parts: [['Brick', `${WALL}

  when I start as a clone
  show
  wait until <touching [Ball] ?>
  broadcast [bounce]
  change [score] by (1)
+ repeat (6) | Six quick frames of animation. | 6 is about one fifth of a second.
+   change size by (-12) | Shrink. | A minus number.
+   change [ghost] effect by (15) | Fade out. | Ghost makes it see-through. | 6 times 15 is 90, nearly invisible.
  delete this clone
`], ['Ball', `
  when flag clicked
  go to x: (0) y: (-60)
  point in direction (30)
  forever
    move (7) steps
    if on edge, bounce
    if <touching [Paddle] ?> then
      point in direction ((x position) - (mouse x))
+     set [pitch] effect to (0) | Back on the paddle, start the tune again from the bottom.
      start sound [pop]
    if <(y position) < (-155)> then
      broadcast [lose]

  when I receive [bounce]
  point in direction ((180) - (direction))
+ change [pitch] effect by (20) | Each brick in a row sounds higher. | 20 is two piano keys up.
+ start sound [ding] | Ring the bell. | Choose ding.
`]], predict: ['You hit 4 bricks before the paddle. What do you hear?', ['Four notes that climb', 'The same note four times', 'One long note'], 0, 'The pitch goes up by 20 each time. The paddle puts it back to 0.'], run: 'Can you make a tune of 5 notes?', done: m => m.vars.score >= 4, idea: ['Polish', 'The rules did not change, but the game feels better. Little touches matter.'] }
    ],
    bugs: [
      { say: 'The brick sprite makes 24 clones, but no bricks can be seen.', sprite: 'Brick', code: `
when flag clicked
hide
go to x: (-203) y: (120)
repeat (3)
  repeat (8)
    create clone of [myself]
    change x by (58)
  set x to (-203)
  change y by (-30)

when I start as a clone
wait until <touching [Ball] ?>
delete this clone
`, at: 10, o: ['Add “show” above it', 'Change the wait to 1 second', 'Delete it'], a: 0, fix: [["clone\nwait", "clone\nshow\nwait"]], w: 'A clone copies everything, even being hidden. Each clone must show itself first.' },
      { say: 'The rows drift off to the right, like stairs falling off the stage.', sprite: 'Brick', code: `
when flag clicked
hide
go to x: (-203) y: (120)
repeat (3)
  repeat (4)
    create clone of [myself]
    change x by (58)
  change y by (-30)

when I start as a clone
show
`, at: 7, o: ['Add “set x to -203” above it', 'Change y to x', 'Repeat 8 times'], a: 0, fix: [["  change y", "  set x to (-203)\n  change y"]], w: 'After a row, x is still at the right end. It must go back before the next row.' }
    ],
    easy: [
      { k: 'pick', q: 'What is a clone?', o: ['A copy of a sprite, made while the game runs', 'A sound', 'A new costume'], a: 0, w: 'One brick sprite can make a whole wall.' },
      { k: 'pick', q: 'Where does a clone’s own script begin?', o: ['::when flag clicked', '::when I start as a clone', '::create clone of [myself]'], a: 1, w: 'The flag script belongs to the original. Clones wake up at their own starter.' },
      { k: 'fill', q: 'The paddle should follow the mouse from side to side.', code: 'when flag clicked\nforever\n  ???', o: ['set x to (mouse x)', 'set y to (mouse y)', 'go to [mouse-pointer]'], a: 0, w: 'Setting only x keeps it at the same height.' },
      R => { const a = R.int(2, 5), b = R.int(3, 7); return { k: 'num', q: 'How many clones are made?', code: `when flag clicked\nrepeat (${a})\n  repeat (${b})\n    create clone of [myself]`, see: 'count:clones:1', a: a * b, w: `${b} clones on each of ${a} trips. ${a} × ${b} = ${a * b}.` }; },
      { k: 'pick', q: 'The ball flies straight up at direction 0. 180 - 0 is…', o: ['180, straight down', '90, to the right', '0, straight up'], a: 0, w: '180 take away 0 is 180. That is straight down.' }
    ],
    medium: [
      { k: 'spot', q: 'Where will the original sprite be at the end?', code: 'when flag clicked\ngo to x: (-150) y: (100)\nrepeat (2)\n  repeat (3)\n    create clone of [myself]\n    change x by (100)\n  set x to (-150)\n  change y by (-100)', s: [[-150, -100], [150, -100], [-150, 100], [150, 100]], a: 0, w: 'It goes back to x: -150 after each row, and down 100 twice.' },
      { k: 'pick', q: 'The ball is at x: 40 and the paddle is at x: 10. Which direction will it get?', code: 'point in direction ((x position) - (mouse x))', o: ['30, up and a bit right', '-30, up and a bit left', '50, far to the right'], a: 0, w: '40 − 10 = 30. Directions just above 0 lean to the right.' },
      { k: 'fill', q: 'A brick should fade away smoothly.', code: 'when I start as a clone\nshow\nwait until <touching [Ball] ?>\nrepeat (10)\n  ???\ndelete this clone', o: ['change [ghost] effect by (10)', 'set [ghost] effect to (10)', 'hide'], a: 0, w: 'Change adds 10 each time: 10, 20, 30… up to 100. Set would stay at 10.' },
      { k: 'order', q: 'Make a row of 5 mangoes from left to right.', code: ['when flag clicked', 'go to x: (-200) y: (0)', 'repeat (5)\n  create clone of [myself]\n  change x by (80)'], extra: ['repeat (5)\n  go to x: (-200) y: (0)\n  create clone of [myself]'], w: 'Go to the start once. Inside the loop, make a copy and then step along.' },
      { k: 'pick', q: 'A clone runs “delete this clone”. What happens to the others?', o: ['They are deleted too', 'Nothing, they carry on', 'They all hide'], a: 1, w: 'Each clone looks after itself. Only the one that runs the block is removed.' }
    ],
    hard: [
      { k: 'num', q: 'The game is won at score 24, because 3 rows × 8 bricks = 24. You change it to 5 rows with 9 bricks in each. What must the winning score be?', a: 45, w: '5 × 9 = 45. If you change the wall, the ending must change too.' },
      { k: 'num', q: 'Each clone moves by its own number. What is the score at the end?', code: 'when flag clicked\nset [score] to (0)\nrepeat (4)\n  create clone of [myself]\n\nwhen I start as a clone\nrepeat (3)\n  change [score] by (1)', vars: { score: 0 }, see: 'var:score', a: 12, w: '4 clones, and each adds 1 three times. 4 × 3 = 12.' },
      { k: 'bug', q: 'It should make 3 rows of 8. It makes 1 row of 24 that runs off the stage. Which block comes too late or is missing something? Tap the block where x should be reset just before.', code: 'when flag clicked\ngo to x: (-203) y: (120)\nrepeat (3)\n  repeat (8)\n    create clone of [myself]\n    change x by (58)\n  change y by (-30)', at: 6, fix: 'when flag clicked\ngo to x: (-203) y: (120)\nrepeat (3)\n  repeat (8)\n    create clone of [myself]\n    change x by (58)\n  set x to (-203)\n  change y by (-30)', w: 'Before going down to a new row, x must go back to -203.' },
      { k: 'pick', q: 'You want a wall like a triangle: 1 brick, then 2, then 3. What should the inside loop repeat?', code: 'set [row] to (1)\nrepeat (3)\n  repeat (?)\n    create clone of [myself]\n  change [row] by (1)', o: ['3', 'the variable row', '8'], a: 1, w: 'Row is 1, then 2, then 3. So the inside loop grows with it.' },
      { k: 'num', q: 'How many bricks does that triangle wall use if it has 5 rows?', code: 'when flag clicked\nset [row] to (1)\nrepeat (5)\n  repeat (row)\n    create clone of [myself]\n  change [row] by (1)', vars: { row: 0 }, see: 'count:clones:1', a: 15, w: '1 + 2 + 3 + 4 + 5 = 15.' }
    ],
    knobs: [['Ball speed', 'Ball', 'move', 'STEPS', 3, 16, 1], ['Rows', 'Brick', 'repeat (3)', 'TIMES', 1, 5, 1], ['Note jump', 'Ball', 'change [pitch]', 'VALUE', 0, 60, 10]],
    remix: ['If you change the rows, the winning score must change too. Can you work it out?', 'Make the ball a little faster after every brick.', 'Shrink the paddle to make a hard mode.'],
    words: [['clone', 'A copy made while the game runs.'], ['nested', 'One thing inside another of the same kind.'], ['paddle', 'The bat you use to hit the ball.'], ['delete', 'To remove something completely.'], ['effect', 'A change to how something looks or sounds.'], ['polish', 'Small touches that make something feel finished.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
