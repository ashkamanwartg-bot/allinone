/* 4 · Windmill Orchard: gravity, a launcher, and joining questions with and / or / not. Follows the idea of the book's Jumpy Monkey. */
(function (root) {
  'use strict';
  const BC = root.BC, { next, S } = BC.kit;
  const A1 = `
+ when flag clicked
+ go to x: (-200) y: (-140) | The spring stands in the corner. | Far left. | Down near the grass.
+ point in direction (45) | Aim halfway between up and right. | Up is 0 and right is 90. Halfway is 45.
+ forever
+   if <key [left arrow] pressed?> then | Let the player aim. | Ask about a key. | The left arrow.
+     turn left (1) degrees | One degree is a tiny, careful turn.
+   if <key [right arrow] pressed?> then | And the other way. | Ask about a key. | The right arrow.
+     turn right (1) degrees | Tiny again.
`, A2 = next(A1, ['after', 'point in direction', `+ set [Launch Speed] to (10) | How hard does the spring push? Give that number a name. | Begin at 10.`], ['after', 'turn right (1)', `
+   if <<key [up arrow] pressed?> and <(Launch Speed) < (20)>> then | More power, but only up to 20. | Two things must both be true. Which block joins them? | First: is a key down? | The up arrow. | Second: is there room to grow? | We look at the Launch Speed. | It must be less than 20.
+     change [Launch Speed] by (0.1) | A little at a time.
+   if <<key [down arrow] pressed?> and <(Launch Speed) > (1)>> then | Less power, but never below 1. | Both must be true again. | First: a key. | The down arrow. | Second: compare. | The Launch Speed again. | It must be more than 1.
+     change [Launch Speed] by (-0.1) | A little less each time.
+   set size to (((Launch Speed) * (4)) + (60)) % | Let the player see the power: a stronger spring is a bigger spring. | Two sums. The outside one adds. | The inside one is a times sum. | The Launch Speed, | times 4. | And 60 more, so it is never tiny.
`]), A3 = next(A2, ['after', 'set [Launch Speed]', `+ set [Launches~Launch Speed] to (0) | Count every try. | Choose Launches.
+ set [Gravity~Launch Speed] to (-0.2) | Give gravity a name too. | Choose Gravity. | Minus 0.2, because it pulls down.`]);
  const H1 = `
+ when flag clicked
+ hide | Hazel waits inside the spring.

+ when [space] key pressed
+ go to [Spring] | Start where the spring is. | Choose Spring.
+ point in direction ([direction] of [Spring]) | Which way? The same way as the spring. | We must look it up. This block reads a fact about another sprite. | Which sprite?
+ show
+ repeat until <touching [edge] ?> | Fly until something is true. | Until what? | Until she reaches the edge.
+   move (10) steps
+ hide | Back inside, ready for the next try.
`, H2 = next(H1, ['after', 'point in direction', `+ set [Fall Speed] to (0) | At the start she is not falling at all.`], ['after', 'move (10)', `
+   change y by (Fall Speed) | Now add the fall. | Not a number this time. Drop the variable in.
+   change [Fall Speed] by (-0.2) | And at each moment, fall a little faster. | Minus, because down is minus.
`]), H3 = next(H2, ['swap', 'move (10)', `-   move (10) steps | Always 10? The player should choose. Take it out.
+   move (Launch Speed) steps | Use the number the player sets. | Drop the variable in.`]),
    H4 = next(H3, ['swap', 'repeat until', `  repeat until <<touching [edge] ?> or <touching [Windmill] ?>~touching [edge] ?> | Now two things can stop her. Which block says one or the other? | First: a touching question. | The edge. | Second: another touching question. | The Windmill.`]),
    H5 = next(H4, ['swap', 'change [Fall Speed]', `-   change [Fall Speed] by (-0.2) | A mystery number is hiding here. Take it out.
+   change [Fall Speed] by (Gravity) | A name tells you what the number means. | Drop Gravity in.`], ['after', 'show', `+ change [Launches~Fall Speed] by (1) | Count this try. | Choose Launches.`]);
  const P1 = `
+ when flag clicked
+ hide | The first one is the pattern for the clones.
+ set [Fruit~Launch Speed] to (0) | A box to count the fruit on the stage. | Choose Fruit.
+ repeat (3) | How many shall we hang up? | Three.
+   create clone of [myself]

+ when I start as a clone
+ go to x: (pick random (0) to (200)) y: (pick random (-120) to (140)) | Each one picks its own place on the right side. | Roll for left and right. | From the middle | to the far right. | Roll for up and down. | From near the grass | to near the top.
+ set size to (pick random (60) to (100)) % | Some big, some small. | Roll a dice. | No smaller than 60. | No bigger than 100.
+ change [Fruit~Launch Speed] by (1) | One more on the stage. | Choose Fruit.
+ show
+ wait until <touching [Hazel] ?> | Then hang there until something happens. | A touching question. | Hazel!
+ change [Fruit~Launch Speed] by (-1) | One fewer now. | Choose Fruit. | Minus 1.
+ start sound [squeak] | A happy sound. | Choose squeak.
+ delete this clone
`, P2 = next(P1, ['after', 'start sound', `+ if <(Fruit) = (0)> then | Was that the last one? | Which sign means the same as? | The Fruit box. | No fruit left is 0.
+   broadcast [all eaten] | Then tell everybody.`]);

  BC.CH.push({
    id: 4, title: 'Windmill Orchard', idea: 'Gravity, and, or, not', world: '#F0C79A', book: 'Jumpy Monkey', pages: '90 to 105', powers: ['decide', 'track'], toy: 'lamps',
    skills: ['Join two questions with and', 'Join two questions with or', 'Gravity is a speed that keeps changing', 'Read a fact from another sprite', 'Name your numbers', 'Count things up and down'],
    project: { backdrops: ['bg-orchard'], vars: { 'Launch Speed': 10, 'Fall Speed': 0, Gravity: -0.2, Fruit: 0, Launches: 0 }, msgs: ['all eaten'], sprites: [S('Windmill', ['mill1', 'mill2'], 10, -70, { size: 85, rot: "don't rotate" }), S('Persimmon', ['persimmon'], 120, 40, { size: 80 }), S('Spring', ['spring'], -200, -140, { dir: 45 }), S('Hazel', ['hazel1', 'hazel2'], -200, -140, { size: 60, rot: 'left-right', hidden: true }), S('Notice', ['b-orchard', 'b-win'], 0, 60, { hidden: true })] },
    keys: ['left arrow', 'right arrow', 'up arrow', 'down arrow', 'space'], mouse: false,
    hook: { say: 'Hazel the squirrel wants the ripe fruit, but the windmill is in the way. She has built a spring.', ask: 'Press the flag. Aim with left and right. Change the power with up and down. Space to fly!', wonder: 'Hazel flies in a curve. But there is no curve block in this game. How can that be?' },
    plan: [['Spring', 'Turns with the arrow keys and holds the power'], ['Hazel', 'Flies from the spring and is pulled down'], ['Windmill', 'Stands in the way'], ['Persimmon', 'Makes three copies and counts what is left'], ['Notice', 'Tells you how many launches you used']],
    missions: [
      { name: 'Aim the spring', goal: 'Left and right should tilt the spring.', parts: [['Spring', A1]], predict: ['You hold the right arrow for one second. How far does the spring turn?', ['1 degree', 'About 30 degrees', '90 degrees'], 1, 'The loop asks about 30 times a second, and each yes turns it by 1.'], run: 'Press the flag. Tilt with the arrow keys.', done: m => m.count.motion_turnleft + m.count.motion_turnright > 8 || m.count.motion_turnleft > 8 || m.count.motion_turnright > 8, idea: ['Small and often', 'A tiny change, repeated many times a second, feels smooth and exact.'] },
      { name: 'Set the power', goal: 'Up adds power, but not past 20. Down takes it away, but not below 1.', needs: ['Launch Speed'], show: ['Launch Speed'], parts: [['Spring', A2]], predict: ['The power is 20 and you hold the up arrow. What happens?', ['It goes to 21', 'Nothing: one of the two answers is no', 'It goes back to 1'], 1, 'The key is down, so yes. But 20 is not less than 20, so no. And needs two yeses.'], run: 'Press the flag. Hold up, then hold down.', done: m => m.count.data_changevariableby > 15, idea: ['And', 'And joins two questions. The answer is yes only when both are yes.'] },
      { name: 'Fly!', goal: 'Space sends Hazel off in the direction of the spring.', show: ['Launch Speed'], parts: [['Hazel', H1]], predict: ['Which way will Hazel fly at the moment?', ['In a straight line', 'In a curve', 'Straight up'], 0, 'She points one way and keeps moving that way. Nothing pulls her down yet.'], run: 'Press the flag. Aim, then press space.', done: m => m.count.event_whenkeypressed >= 1 && m.count.motion_movesteps > 10, idea: ['Repeat until', 'Use repeat until when you do not know how many times. It stops when the answer turns to yes.'] },
      { name: 'The pull of the ground', goal: 'Hazel should curve down as she flies.', needs: ['Fall Speed'], show: ['Launch Speed', 'Fall Speed'], parts: [['Hazel', H2]], predict: ['Fall Speed starts at 0 and changes by -0.2 each time. What is it after 5 turns?', ['-0.2', '-1', '-5'], 1, '5 lots of -0.2 is -1. She falls slowly at first, and then faster and faster.'], run: 'Press the flag, then space. Look at the path.', done: m => m.count.motion_changeyby > 20, idea: ['Where the curve comes from', 'Straight on, plus a fall that keeps growing, makes a curve. A ball you throw does the same.'] },
      { name: 'Use the power', goal: 'The player’s power should decide how fast Hazel flies.', show: ['Launch Speed', 'Fall Speed'], parts: [['Hazel', H3]], predict: ['More power, same aim. What will the curve be like?', ['Longer and higher', 'Shorter', 'Just the same'], 0, 'She travels further each moment, before the fall has time to grow.'], run: 'Try a soft launch and a strong one.', done: m => m.count.event_whenkeypressed >= 2, idea: ['One number, many scripts', 'The Spring changes the box. Hazel reads it. A variable carries a fact from one sprite to another.'] },
      { name: 'Mind the windmill', goal: 'Hazel should stop at the edge or at the windmill.', show: ['Launch Speed', 'Fall Speed'], parts: [['Hazel', H4], ['Windmill', `
! when flag clicked
! forever
!   next costume
!   wait (0.3) seconds
`]], predict: ['Hazel touches the windmill but not the edge. What does or answer?', ['Yes', 'No'], 0, 'One yes is enough for or. And would need both at once.'], run: 'Fly into the windmill, then over it.', done: m => m.count.event_whenkeypressed >= 2 && m.count.looks_nextcostume > 4, idea: ['Or', 'Or joins two questions. The answer is yes when at least one is yes.'] },
      { name: 'Three persimmons', goal: 'Hang three fruits in surprise places. Each vanishes when Hazel touches it.', needs: ['Fruit'], show: ['Launch Speed', 'Fruit'], parts: [['Persimmon', P1]], predict: ['Fruit starts at 0. What does it show when the game has begun?', ['0', '1', '3'], 2, 'Each clone adds 1 as it is born. Three clones, so 3.'], run: 'Press the flag. Can you catch one?', done: m => m.count.clones >= 3 && m.count.event_whenkeypressed >= 2, idea: ['Count yourself in', 'Each clone adds 1 when it arrives and takes 1 away when it goes. So the box is always right.'] },
      { name: 'Name your numbers', goal: 'Give gravity a name, and count the launches.', needs: ['Launches', 'Gravity'], show: ['Fruit', 'Launches'], parts: [['Spring', A3], ['Hazel', H5]], predict: ['What if Gravity were 0?', ['Hazel would fly in a straight line', 'Hazel would fall like a stone', 'Hazel could not take off'], 0, 'Fall Speed would stay at 0 for ever. That is what flying far out in space is like.'], run: 'Launch Hazel three times.', done: m => m.vars.Launches >= 3, idea: ['Good names', 'The number -0.2 tells a reader nothing. The word Gravity tells them everything.'] },
      { name: 'The last fruit', goal: 'When no fruit is left, show how many launches it took.', show: ['Fruit', 'Launches'], parts: [['Persimmon', P2], ['Notice', `
! when flag clicked
! hide

+ when I receive [all eaten]
+ switch costume to [win] | Wear the happy notice. | Choose win.
+ show
+ start sound [cheer] | | Choose cheer.
+ say (join [Launches: ] (Launches)) | Speak the result. | We need words and a number together. Which block sticks them? | The words first: Launches, and a space. | Then the number from the box.
`.replace('| | Choose cheer.', '| A cheer! | Choose cheer.')]], predict: ['Fruit shows 1. Hazel touches it. In what order do things happen?', ['Take away 1, then ask if it is 0', 'Ask if it is 0, then take away 1'], 0, 'Ask first and the box would still say 1. The game would never end. Order matters!'], run: 'Eat all three. How few launches do you need?', done: m => m.count.event_whenkeypressed >= 3 && m.count.clones >= 3, idea: ['Check after the change', 'First change the number, then ask about it. A question asked too early gets an old answer.'] }
    ],
    bugs: [
      { say: 'Hazel falls upwards and floats into the clouds.', sprite: 'Hazel', code: `
when flag clicked
hide

when [space] key pressed
go to [Spring]
point in direction ([direction] of [Spring])
set [Fall Speed] to (0)
show
repeat until <<touching [edge] ?> or <touching [Windmill] ?>>
  move (Launch Speed) steps
  change y by (Fall Speed)
  change [Fall Speed] by (0.2)
hide
`, at: 11, o: ['Change 0.2 to -0.2', 'Change 0.2 to 20', 'Set Fall Speed to 10 first'], a: 0, fix: [['by (0.2)', 'by (-0.2)']], w: 'Down is minus. Adding 0.2 each time makes her rise faster and faster.' },
      { say: 'The second launch is strange. Hazel drops like a stone.', sprite: 'Hazel', code: `
when flag clicked
hide
set [Fall Speed] to (0)

when [space] key pressed
go to [Spring]
point in direction ([direction] of [Spring])
show
repeat until <<touching [edge] ?> or <touching [Windmill] ?>>
  move (Launch Speed) steps
  change y by (Fall Speed)
  change [Fall Speed] by (-0.2)
hide
`, at: 2, o: ['Move it under “when space key pressed”', 'Set it to 10', 'Take it out'], a: 0, fix: [['\nset [Fall Speed] to (0)', ''], ['when [space] key pressed\n', 'when [space] key pressed\nset [Fall Speed] to (0)\n']], w: 'It is reset only once, at the flag. The second flight starts with the old falling speed. Reset it at every launch.' },
      { say: 'Hazel flies straight through the windmill.', sprite: 'Hazel', code: `
when flag clicked
hide

when [space] key pressed
go to [Spring]
point in direction ([direction] of [Spring])
set [Fall Speed] to (0)
show
repeat until <<touching [edge] ?> and <touching [Windmill] ?>>
  move (Launch Speed) steps
  change y by (Fall Speed)
  change [Fall Speed] by (-0.2)
hide
`, at: 8, o: ['Change and to or', 'Take out the edge', 'Change repeat until to forever'], a: 0, fix: [['?> and <', '?> or <']], w: 'And waits for both at the same moment. The windmill is nowhere near the edge, so that never happens.' },
      { say: 'The power only goes up. The down arrow does nothing.', sprite: 'Spring', code: `
when flag clicked
go to x: (-200) y: (-140)
point in direction (45)
set [Launch Speed] to (10)
forever
  if <<key [up arrow] pressed?> and <(Launch Speed) < (20)>> then
    change [Launch Speed] by (0.1)
  if <<key [down arrow] pressed?> and <(Launch Speed) < (1)>> then
    change [Launch Speed] by (-0.1)
`, at: 7, o: ['Change < 1 to > 1', 'Change -0.1 to 0.1', 'Change and to or'], a: 0, fix: [['(Launch Speed) < (1)', '(Launch Speed) > (1)']], w: 'It lets you go down only if the power is already less than 1. It should be more than 1.' }
    ],
    easy: [
      { k: 'pick', q: 'And needs…', o: ['one yes', 'two yeses', 'no yeses'], a: 1, w: 'With and, both answers must be yes.' },
      { k: 'pick', q: 'You may go out if it is dry or you have an umbrella. It is raining. You have an umbrella. May you go out?', o: ['Yes', 'No'], a: 0, w: 'Or needs only one yes. The umbrella gives you that.' },
      { k: 'pick', q: 'A lamp glows when it is dark and somebody is home. It is dark. Nobody is home. Does it glow?', o: ['Yes', 'No'], a: 1, w: 'Dark: yes. Somebody home: no. And needs both.' },
      R => { const a = R.int(1, 3), b = R.int(3, 6); return { k: 'num', q: 'What is Pluck’s y at the end?', code: `when flag clicked\nrepeat (${b})\n  change y by (-${a * 10})`, see: 'y', a: -a * 10 * b, w: `${b} lots of -${a * 10} is -${a * 10 * b}. That is below the middle.` }; },
      { k: 'order', q: 'Launch! Go to the start, appear, fly for 20 turns, and hide again.', code: ['when [space] key pressed', 'go to x: (-200) y: (0)', 'show', 'repeat (20)\n  move (10) steps', 'hide'], w: 'Get in place before you appear. Hide after the loop has finished.' },
      R => { const s = R.int(6, 15), k = R.int(2, 5); return { k: 'num', q: `The power is ${s}. Hold the up arrow for ${k * 10} turns. Each turn adds 0.1. What is the power now?`, a: s + k, w: `10 turns of 0.1 make 1 whole. ${k * 10} turns make ${k}. ${s} + ${k} = ${s + k}.` }; },
      { k: 'ear', q: 'Listen to the tune. Which script is playing?', o: ['when flag clicked\nrepeat (4)\n  move (10) steps\n  next costume', 'when flag clicked\nrepeat (4)\n  move (10) steps', 'when flag clicked\nmove (10) steps\nnext costume'], a: 0, w: 'Two notes take turns, again and again: two blocks inside a loop.' }
    ],
    medium: [
      R => { const p = R.pick([[5, 15], [25, 15], [25, 5], [5, 5]]); const [s, l] = p; const y = s > 10 && l < 10; return { k: 'pick', q: `Score is ${s} and Lives is ${l}. Will Pluck jump?`, code: 'if <<(Score) > (10)> and <(Lives) < (10)>> then\n  change y by (50)', vars: { Score: 0, Lives: 0 }, o: ['Yes', 'No'], a: y ? 0 : 1, w: `Is ${s} more than 10? ${s > 10 ? 'Yes' : 'No'}. Is ${l} less than 10? ${l < 10 ? 'Yes' : 'No'}. ${y ? 'Both are yes.' : 'And needs both.'}` }; },
      R => { const n = R.int(3, 6); let y = 0, f = 0; for (let i = 0; i < n; i++) { f -= 2; y += f; } return { k: 'num', q: 'The fall grows by 2 on each turn. What is Pluck’s y at the end?', code: `when flag clicked\nset [Fall Speed] to (0)\nrepeat (${n})\n  change [Fall Speed] by (-2)\n  change y by (Fall Speed)`, vars: { 'Fall Speed': 0 }, see: 'y', a: y, w: `The falls are ${Array.from({ length: n }, (_, i) => -2 * (i + 1)).join(', ')}. Add them: ${y}.` }; },
      { k: 'fill', q: 'Pluck should slide right until it touches the edge. Which question is missing?', code: 'when flag clicked\nrepeat until <???>\n  move (10) steps', o: ['touching [edge] ?', 'touching [mouse-pointer] ?', 'key [space] pressed?'], a: 0, w: 'Repeat until stops when the answer turns to yes. We want that at the edge.' },
      { k: 'pick', q: 'Which question means “not touching the edge”?', o: ['::not <touching [edge] ?>', '::<touching [edge] ?> or <touching [mouse-pointer] ?>', '::<touching [edge] ?> and <touching [mouse-pointer] ?>'], a: 0, w: 'Not turns a yes into a no, and a no into a yes.' },
      R => { const a = R.int(2, 5), k = R.int(3, 6); return { k: 'num', q: `There are ${a + k} fruits on the trees. Each time one is eaten, Fruit changes by -1. How many must be eaten before Fruit = ${a}?`, a: k, w: `${a + k} − ${k} = ${a}.` }; },
      { k: 'pick', q: 'Two launches use the same power. One aims at 45, halfway up. The other aims at 80, almost flat. The spring is on the ground. Which one flies further?', o: ['45', '80', 'They are the same'], a: 0, w: 'Aim too flat and you hit the ground early. Halfway gives you time in the air and speed along the ground.' },
      { k: 'pick', q: 'Hazel says: “I eat fruit that is ripe and not bruised.” Which one does she eat?', o: ['Ripe and bruised', 'Ripe, no bruises', 'Green, no bruises'], a: 1, w: 'Ripe must be yes. Bruised must be no. Only one fits both.' }
    ],
    hard: [
      { k: 'pick', q: 'A door opens if you have the key, or if you know the word and it is Sunday. It is Monday. You know the word. You have no key. Does it open?', o: ['Yes', 'No'], a: 1, w: 'Key: no. Word and Sunday: yes and no makes no. Then no or no is still no.' },
      R => { const n = R.int(4, 6), u = R.int(3, 5); let y = 0, f = u; for (let i = 0; i < n; i++) { y += f; f -= 1; } return { k: 'num', q: 'Pluck jumps up with speed ' + u + ', and gravity takes away 1 each turn. What is y at the end?', code: `when flag clicked\nset [Fall Speed] to (${u})\nrepeat (${n})\n  change y by (Fall Speed)\n  change [Fall Speed] by (-1)`, vars: { 'Fall Speed': 0 }, see: 'y', a: y, w: `Add the steps: ${Array.from({ length: n }, (_, i) => u - i).join(', ')}. They make ${y}.` }; },
      { k: 'bug', q: 'The wind should push Pluck only while the score is between 5 and 10. Now it never blows. Which block is wrong?', code: 'when flag clicked\nset [Score] to (7)\nforever\n  if <<(Score) < (5)> and <(Score) > (10)>> then\n    change x by (2)', vars: { Score: 0 }, at: 3, fix: 'when flag clicked\nset [Score] to (7)\nforever\n  if <<(Score) > (5)> and <(Score) < (10)>> then\n    change x by (2)', w: 'No number is less than 5 and more than 10 at the same time. The two signs are the wrong way round.' },
      { k: 'pick', q: '“Not (rainy or cold)” means the same as…', o: ['not rainy, or not cold', 'not rainy, and not cold', 'rainy and cold'], a: 1, w: 'If neither one may be true, then both must be no: not rainy and not cold.' },
      { k: 'pick', q: 'Hazel’s first flight went too far. Her second, with 2 less power, was too short. What is the best next try?', o: ['The same as the first', '1 less than the first', '4 less than the first'], a: 1, w: 'The answer is between the two. Try the middle. Halving the gap finds things quickly.' },
      R => { const a = R.int(2, 4), b = R.int(2, 4), c = R.int(1, 3); return { k: 'num', q: 'What is Fruit at the end?', code: `when flag clicked\nset [Fruit] to (0)\nrepeat (${a})\n  change [Fruit] by (${b})\n  if <(Fruit) > (${b * 2 - 1})> then\n    change [Fruit] by (-${c})`, vars: { Fruit: 0 }, see: 'var:Fruit', a: (() => { let f = 0; for (let i = 0; i < a; i++) { f += b; if (f > b * 2 - 1) f -= c; } return f; })(), w: `Take each trip slowly. Add ${b}. Then ask: is it more than ${b * 2 - 1}? Only then take away ${c}.` }; },
      { k: 'pick', q: 'Three switches. A lamp glows when exactly one of A and B is on. A is on. The lamp is dark. What is B?', o: ['On', 'Off', 'You cannot tell'], a: 0, w: 'If B were off, exactly one would be on and the lamp would glow. It is dark, so B is on too.' }
    ],
    knobs: [['Gravity', 'Spring', 'set [Gravity]', 'VALUE', -0.8, 0.2, 0.1], ['First power', 'Spring', 'set [Launch Speed]', 'VALUE', 4, 20, 1], ['How many fruits', 'Persimmon', 'repeat (3)', 'TIMES', 1, 10, 1], ['Windmill size', 'Windmill', null, 'size', 40, 120, 5]],
    remix: ['Give the player only 20 seconds. Show the time.', 'Can a big fruit need two hits?', 'Make the windmill glide up and down.', 'Let the mouse aim the spring: point towards the mouse-pointer.'],
    words: [['gravity', 'The pull that makes things fall faster and faster.'], ['launch', 'To send something flying.'], ['and', 'Joins two questions. Both must be yes.'], ['or', 'Joins two questions. One yes is enough.'], ['not', 'Flips an answer: yes becomes no.'], ['speed', 'How far something goes in a moment.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
