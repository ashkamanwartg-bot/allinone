/* 8 · Frog Choir: lists, a pointer that walks along them, and checking a player step by step. Follows the idea of the book's Tropical Tunes. */
(function (root) {
  'use strict';
  const BC = root.BC, { next, S } = BC.kit;
  const F1 = `
+ when flag clicked
+ set [number] to (1) | Every frog gets a number of its own. | This one is number 1.
+ set [note] to (60) | And a note. | 60 is middle C on a piano.
+ set instrument to [choir~music box] | What kind of voice? | Choose choir.

+ when this sprite clicked | Tap the frog to test it.
+ sing

+ define sing | What does a frog do when it sings?
+ set size to (100) % | It puffs itself up.
+ switch costume to [sing~quiet] | It opens its mouth. | Choose sing.
+ play note (note) for (0.4) beats | It sings its own note. | Drop note in. | Less than half a second.
+ switch costume to [quiet~sing] | It closes its mouth. | Choose quiet.
+ set size to (80) % | And it is small again. | 80.
`, frog = (n, k) => `
* when flag clicked | Frog ${n} begins as a copy of Frog 1. Only the first script needs new values.
* set [number] to (${n}~1) | Frog ${n} is number ${n}.
* set [note] to (${k}~60) | Its note is ${k}. | 
* set instrument to [choir]

* when this sprite clicked
* sing

* define sing
* set size to (100) %
* switch costume to [sing]
* play note (note) for (0.4) beats
* switch costume to [quiet]
* set size to (80) %
`.replace(/ \| \n/, '\n');
  const remote = (t, copy) => next(t, ['end', copy ? `
* when I receive [sing now] | The same script fits every frog. Nothing to change!
* if <(Frog To Sing) = (number)> then
*   sing
` : `
+ when I receive [sing now] | Every frog hears this message. But which one should sing?
+ if <(Frog To Sing) = (number)> then | Is it my turn? | The same as. | The number that the heron chose. | My own number.
+   sing
`]);
  const tapped = (t, copy) => next(t, ['after', 'when this sprite clicked', copy ? `* set [Clicked] to (number) | The same two blocks for this frog.
* broadcast [clicked]` : `+ set [Clicked~number] to (number~0) | Tell the heron who was tapped. | Choose Clicked. | It is my own number.
+ broadcast [clicked~sing now] | And tell everybody that somebody was tapped. | Choose clicked.`]);
  const f = [frog(2, 62), frog(3, 64), frog(4, 65)], r1 = remote(F1), r = f.map(t => remote(t, 1));
  const H1 = `
+ when this sprite clicked | Tap the heron, and one frog should sing.
+ set [Frog To Sing] to (pick random (1) to (4)) | First choose a frog. | Roll a dice. | | There are four frogs.
+ broadcast [sing now] and wait | Then give the sign, and wait for the song to end.
`.replace('| Roll a dice. | | There', '| Roll a dice. | There'), H2 = next(H1, ['end', `
+ when flag clicked
+ delete all of [Song] | A new game starts with an empty list. | Choose Song.
+ forever
+   wait (1) seconds
+   add (pick random (1) to (4)) to [Song] | Put a surprise number at the end of the list. | Roll a dice. | There are four frogs. | Choose Song.
`]), H3 = next(H2, ['after', 'add (pick random', `+   play song | Your own block. We teach it now.`], ['end', `
+ define play song
+ set [Count~Frog To Sing] to (0) | Count is a finger that points into the list. It starts before the first one. | Choose Count.
+ repeat (length of [Song]) | How many frogs must sing? As many as there are in the list. | Not a fixed number. A block that measures the list. | Choose Song.
+   change [Count~Frog To Sing] by (1) | Move the finger to the next place. | Choose Count.
+   set [Frog To Sing] to (item (Count) of [Song]) | Read the number under the finger. | A block that reads one place in a list. | Which place? Where Count points. | Which list? Song.
+   broadcast [sing now] and wait
+   next costume
`]), H4 = next(H3, ['after', 'play song', `+   wait for player | Then it is the player’s turn.
+   change [Score~Frog To Sing] by (1) | They did it! | Choose Score.`], ['after', 'delete all of', `+ set [Score~Frog To Sing] to (0) | A new game, no points. | Choose Score.
+ set [Your Turn~Frog To Sing] to (0) | Not the player’s turn yet. | Choose Your Turn.`], ['end', `
+ define wait for player
+ set [Correct~Frog To Sing] to (0) | How many has the player got right? None yet. | Choose Correct.
+ set [Your Turn~Frog To Sing] to (1) | Now taps count. | Choose Your Turn. | 1 means yes.
+ wait until <(Correct) = (length of [Song])> | Wait for what? | The same as. | The number that are right. | As many as the whole song. | Choose Song.
+ set [Your Turn~Frog To Sing] to (0) | Thank you. Now listen again. | Choose Your Turn.

+ when I receive [clicked~sing now] | A frog was tapped. | Choose clicked.
+ if <(Your Turn) = (1)> then | Does it count? | The same as. | The Your Turn box. | 1 means yes.
+   if <(Clicked) = (item ((Correct) + (1)) of [Song])> then | Was it the right frog? | The same as. | Who was tapped? | Who should it be? Read it from the list. | Which place? The next one after those that are right. | Correct, | plus 1. | From the Song.
+     change [Correct~Frog To Sing] by (1) | Yes! One more is right. | Choose Correct.
    else
+     broadcast [wrong~sing now] | No. Tell the others. | Choose wrong.
`]);

  BC.CH.push({
    id: 8, title: 'Frog Choir', idea: 'Lists that remember', world: '#B9D6A3', book: 'Tropical Tunes', pages: '190 to 203', powers: ['track', 'loop', 'connect'], toy: 'list',
    skills: ['A box for each frog, with the same name', 'One message, one frog answers', 'A list keeps things in order', 'A counter points into the list', 'Check a player one step at a time', 'Tell whose turn it is'],
    project: { backdrops: ['bg-pond'], vars: { 'Frog To Sing': 0, Clicked: 0, Count: 0, Correct: 0, 'Your Turn': 0, Score: 0 }, lists: { Song: [] }, msgs: ['sing now', 'clicked', 'wrong', 'win'], procs: ['sing', 'play song', 'wait for player'], warp: [],
      sprites: [S('Heron', ['heron1', 'heron2'], -170, 70, { size: 85, rot: "don't rotate" }), S('Hush', ['hush'], 90, 110, { size: 130, rot: "don't rotate" }), ...[-105, -10, 85, 180].map((x, i) => S('Frog ' + (i + 1), [`frog${i + 1}q`, `frog${i + 1}s`], x, [-70, -105, -70, -105][i], { size: 80, rot: "don't rotate", locals: { number: 0, note: 0 } })), S('Notice', ['b-over', 'b-win'], 0, 0, { hidden: true })] },
    keys: [], mouse: true,
    hook: { say: 'This is the last pond, and the Hush is sitting on it. Only a song will move it.', ask: 'Press the flag. Listen to the frogs. Then tap them in the same order. Each time, the song gets one note longer.', wonder: 'The song can be 20 notes long. Must the program have 20 boxes to remember it?' },
    plan: [['Heron', 'Makes up the song and checks each tap'], ['Frog 1', 'Sings when its number is called'], ['Frog 2', 'Is a copy, with its own number and note'], ['Hush', 'Fades as your score grows'], ['Notice', 'Tells you how the game ended']],
    missions: [
      { name: 'One frog sings', goal: 'Give the first frog a number, a note and a voice. Tap it to hear it.', needs: ['number', 'note'], parts: [['Frog 1', F1]], predict: ['You tap the frog before you press the flag. What will you hear?', ['Middle C', 'A strange, very low note or nothing', 'A croak'], 1, 'The note box is still 0 until the flag script fills it.'], run: 'Press the flag. Then tap the red frog.', done: m => m.count.music_playNoteForBeats >= 1, idea: ['Notes are numbers', 'Each key of the piano has a number. One more means the next key to the right.'] },
      { name: 'Four voices', goal: 'Three copies, each with its own number and note.', parts: [['Frog 2', f[0]], ['Frog 3', f[1]], ['Frog 4', f[2]]], predict: ['Four frogs all have a box called note. Tap Frog 3. Which note do you hear?', ['Always the last one set, 65', 'Frog 3’s own note, 64', 'All four'], 1, 'The boxes are for this sprite only. Each frog opens its own.'], run: 'Press the flag. Tap all four, and play a tune!', done: m => m.count.music_playNoteForBeats >= 4, idea: ['Same script, own numbers', 'You wrote “sing” once. The private boxes make each frog sound different.'] },
      { name: 'The heron points', goal: 'The heron chooses a number. Only the frog with that number sings.', needs: ['Frog To Sing'], show: ['Frog To Sing'], parts: [['Heron', H1], ['Frog 1', r1], ['Frog 2', r[0]], ['Frog 3', r[1]], ['Frog 4', r[2]]], predict: ['Frog To Sing is 2. How many frogs hear “sing now”?', ['One', 'Two', 'All four'], 2, 'Everybody hears it, and everybody asks “is it me?”. Only one gets a yes.'], run: 'Press the flag, then tap the heron a few times.', done: m => m.count['msg sing now'] >= 3, idea: ['A message with a number', 'First put the number in a box. Then send the message. Each listener looks in the box and decides.'] },
      { name: 'A song in a list', goal: 'Every second, add one more surprise number to a list called Song.', needs: ['Song'], show: ['Song'], parts: [['Heron', H2]], predict: ['Why not use one variable for the song?', ['A variable holds only one thing at a time', 'Variables cannot hold numbers', 'It would be too slow'], 0, 'Each new number would push the old one out. A list keeps them all, in order.'], run: 'Press the flag. Watch the list grow.', done: m => m.lists.Song.length >= 4, idea: ['List', 'A list is a row of boxes under one name. You can add to the end, count it, and read any place.'] },
      { name: 'Play the list', goal: 'Point at each place in the list, one after another, and let that frog sing.', needs: ['Count'], show: ['Song', 'Count'], parts: [['Heron', H3]], predict: ['Song is 3, 1, 4. When Count is 2, which frog sings?', ['Frog 1', 'Frog 2', 'Frog 4'], 0, 'Count says which place to look in. In place 2 is the number 1, so Frog 1 sings.'], run: 'Press the flag. Listen while Count moves.', done: m => m.lists.Song.length >= 3 && m.count['msg sing now'] >= 3, idea: ['The place and the thing', 'Place 2 is not the same as the number 2. Count holds the place. The list holds the thing.'] },
      { name: 'Who was tapped?', goal: 'Each frog should tell the heron when it is tapped.', needs: ['Clicked'], show: ['Song', 'Clicked'], parts: [['Frog 1', tapped(r1)], ['Frog 2', tapped(r[0], 1)], ['Frog 3', tapped(r[1], 1)], ['Frog 4', tapped(r[2], 1)]], predict: ['Which must come first?', ['Put the number in the box, then send the message', 'Send the message, then put the number in the box'], 0, 'If the message goes first, the heron looks in the box and finds the frog from last time.'], run: 'Press the flag. Tap the frogs and watch Clicked.', done: m => m.count['msg clicked'] >= 3, idea: ['Fill the box, then ring the bell', 'Get the facts ready before you tell anyone to use them.'] },
      { name: 'Right so far', goal: 'After the song, check each tap against the next place in the list.', needs: ['Score', 'Correct', 'Your Turn'], show: ['Score', 'Song'], parts: [['Heron', H4]], predict: ['Correct is 2. Which place in the list should the next tap match?', ['Place 2', 'Place 3', 'The last place'], 1, 'Two are done, so look at the next one: 2 + 1 = 3.'], run: 'Press the flag. Repeat the song three times.', done: m => m.vars.Score >= 2 || m.count['msg wrong'] >= 1, idea: ['Check one step at a time', 'Do not wait for the whole answer. Check each small step, and you know exactly where it went wrong.'] },
      { name: 'A wrong note', solo: true, goal: 'Flag: hide. When it receives wrong: switch costume to game over, go to the front layer, show, start sound gong, stop all.', show: ['Score'], parts: [['Notice', `
! when flag clicked
! hide

! when I receive [wrong]
! switch costume to [game over]
! go to [front] layer
! show
! start sound [gong]
! stop [all]
`]], extra: ['switch costume to [win]', 'wait (1) seconds'], tip: 'You have built this notice before, in the field and in the woods.', run: 'Press the flag. Then make a mistake on purpose.', done: m => m.count['msg wrong'] >= 1, idea: ['Your own toolbox', 'You did not have to think hard about that one. That is what practice is for.'] },
      { name: 'The Hush lets go', goal: 'With every point, the fog should fade. At 5 points it is gone, and the last string is free.', show: ['Score'], parts: [['Hush', `
+ when flag clicked
+ show
+ forever
+   set [ghost] effect to ((Score) * (20)) | How see-through should it be? | Choose ghost. | A sum: more points, less fog. | The Score, | times 20.
+   if <(Score) = (5)> then | When has it gone? | The same as. | The Score. | 5 × 20 is 100: quite invisible.
+     broadcast [win~sing now] | Tell everybody! | Choose win.
`], ['Notice', `
  when flag clicked
  hide

  when I receive [wrong]
  switch costume to [game over]
  go to [front] layer
  show
  start sound [gong]
  stop [all]

! when I receive [win]
! switch costume to [win]
! go to [front] layer
! show
! start sound [cheer]
! stop [all]
`]], predict: ['How see-through is the Hush at 3 points?', ['3 out of 100', '60 out of 100', '80 out of 100'], 1, '3 × 20 = 60. More than half of it has gone.'], run: 'Sing the Hush away. You need five songs!', done: m => m.vars.Score >= 2 || m.count['msg wrong'] >= 1, idea: ['It was never wicked', 'The Hush only wanted to hear a song to the end. You wrote one for it, one step at a time.'] }
    ],
    bugs: [
      { say: 'The heron plays the first note of the song again and again.', sprite: 'Heron', code: `
when flag clicked
delete all of [Song]
repeat (4)
  add (pick random (1) to (4)) to [Song]
play song

define play song
set [Count] to (1)
repeat (length of [Song])
  set [Frog To Sing] to (item (Count) of [Song])
  broadcast [sing now] and wait
`, at: 8, o: ['Move Count on by 1 in each turn', 'Set Count to 0', 'Read item 4'], a: 0, fix: [['  broadcast [sing now] and wait', '  broadcast [sing now] and wait\n  change [Count] by (1)']], w: 'The finger never moves. It has to go one place further on every trip round the loop.' },
      { say: 'All four frogs sing at the same time.', sprite: 'Frog 2', code: `
when flag clicked
set [number] to (2)
set [note] to (62)

when I receive [sing now]
if <(number) = (number)> then
  sing

define sing
play note (note) for (0.4) beats
`, at: 4, o: ['Compare Frog To Sing with number', 'Compare note with number', 'Take out the if'], a: 0, fix: [['(number) = (number)', '(Frog To Sing) = (number)']], w: 'My number is always the same as my number. The question must compare it with the frog that was chosen.' },
      { say: 'The song is always one note long.', sprite: 'Heron', code: `
when flag clicked
forever
  delete all of [Song]
  add (pick random (1) to (4)) to [Song]
  play song
  wait (1) seconds

define play song
set [Count] to (0)
repeat (length of [Song])
  change [Count] by (1)
  set [Frog To Sing] to (item (Count) of [Song])
  broadcast [sing now] and wait
`, at: 2, o: ['Move it above the loop', 'Move it to the end of the loop', 'Add two numbers'], a: 0, fix: [['forever\n  delete all of [Song]\n', 'delete all of [Song]\nforever\n']], w: 'Inside the loop, the list is emptied on every trip. Empty it once, before the loop.' },
      { say: 'The first tap is right, but the second is always wrong.', sprite: 'Heron', code: `
when flag clicked
delete all of [Song]
add (1) to [Song]
add (3) to [Song]
set [Correct] to (0)

when I receive [clicked]
if <(Clicked) = (item (1) of [Song])> then
  change [Correct] by (1)
else
  broadcast [wrong]
`, at: 6, o: ['Read item Correct + 1', 'Read item 2', 'Read the length of Song'], a: 0, fix: [['(item (1) of [Song])', '(item ((Correct) + (1)) of [Song])']], w: 'It compares every tap with place 1. The place has to move on as the player gets more right.' }
    ],
    easy: [
      { k: 'pick', q: 'Which one can remember ten numbers in order?', o: ['A variable', 'A list', 'A costume'], a: 1, w: 'A variable holds one thing. A list holds a whole row.' },
      R => { const l = R.mix([1, 2, 3, 4]), i = R.int(1, 4); return { k: 'num', q: `The list Song is ${l.join(', ')}. What is item ${i}?`, a: l[i - 1], w: `Count along: place ${i} holds ${l[i - 1]}.` }; },
      R => { const n = R.int(3, 7); return { k: 'num', q: 'How long is the list at the end?', code: `when flag clicked\ndelete all of [Song]\nrepeat (${n})\n  add (1) to [Song]`, lists: { Song: [] }, see: 'len:Song', a: n, w: `One thing is added on each of the ${n} trips.` }; },
      { k: 'pick', q: 'A bigger note number means…', o: ['a louder note', 'a higher note', 'a longer note'], a: 1, w: 'The numbers go up as you walk to the right along the piano.' },
      { k: 'order', q: 'Make a new song: empty the list, add a 3, then add a 1.', code: ['when flag clicked', 'delete all of [Song]', 'add (3) to [Song]', 'add (1) to [Song]'], lists: { Song: [] }, w: 'Empty it first. If not, the old song is still in front.' },
      { k: 'ear', q: 'Which script do you hear?', o: ['when flag clicked\nrepeat (2)\n  show\n  hide\n  next costume', 'when flag clicked\nrepeat (3)\n  show\n  hide', 'when flag clicked\nrepeat (6)\n  show'], a: 0, w: 'Three notes, and the same three again.' },
      { k: 'pick', q: 'You tap Frog 2, then Frog 4. What is in the box Clicked now?', o: ['2', '4', '2 and 4'], a: 1, w: 'A variable keeps only the newest value. 4 pushed 2 out.' }
    ],
    medium: [
      R => { const l = [R.int(1, 4), R.int(1, 4), R.int(1, 4)]; return { k: 'num', q: 'What is Total at the end?', code: `when flag clicked\nset [Total] to (0)\nset [Count] to (0)\nrepeat (length of [Song])\n  change [Count] by (1)\n  change [Total] by (item (Count) of [Song])`, vars: { Total: 0, Count: 0 }, lists: { Song: l }, see: 'var:Total', a: l[0] + l[1] + l[2], w: `The finger visits each place and adds what it finds: ${l.join(' + ')} = ${l[0] + l[1] + l[2]}.` }; },
      R => { const n = R.int(3, 6); return { k: 'num', q: `The song gets one note longer each round: 1 note, then 2, then 3. How many notes have you tapped after ${n} rounds?`, a: n * (n + 1) / 2, w: `${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}.` }; },
      { k: 'fill', q: 'Read the list from the first place to the last. Which block is missing?', code: 'when flag clicked\nset [Count] to (0)\nrepeat (length of [Song])\n  ???\n  say (item (Count) of [Song]) for (0.3) seconds', vars: { Count: 0 }, lists: { Song: [4, 2, 3] }, o: ['change [Count] by (1)', 'set [Count] to (1)', 'add (1) to [Song]'], a: 0, w: 'The finger has to move to the next place each time.' },
      { k: 'pick', q: 'Song is 2, 4, 1. The player taps 2, then 4, then 3. When does the heron know it is wrong?', o: ['At the first tap', 'At the third tap', 'Only after the song has ended'], a: 1, w: 'It checks each tap at once. The first two match. The third should have been 1.' },
      { k: 'pick', q: 'What number comes next in this list? 1, 2, 4, 8, 16', o: ['20', '24', '32'], a: 2, w: 'Each one is double the one before.' },
      { k: 'pick', q: 'Four frogs each sing one note, in any order, once each. Frog 1 must go first. How many different songs are there?', o: ['3', '6', '24'], a: 1, w: 'After Frog 1 there are 3 choices, then 2, then 1. 3 × 2 × 1 = 6.' },
      R => { const p = R.int(3, 8); return { k: 'num', q: `Correct is ${p}. The song has ${p + 2} notes. How many more taps does the player need?`, a: 2, w: `${p + 2} − ${p} = 2.` }; }
    ],
    hard: [
      R => { const l = R.mix([3, 7, 5, 9, 2]).slice(0, 4), m = Math.max(...l); return { k: 'num', q: 'What is Best at the end?', code: `when flag clicked\nset [Best] to (0)\nset [Count] to (0)\nrepeat (length of [Numbers])\n  change [Count] by (1)\n  if <(item (Count) of [Numbers]) > (Best)> then\n    set [Best] to (item (Count) of [Numbers])`, vars: { Best: 0, Count: 0 }, lists: { Numbers: l }, see: 'var:Best', a: m, w: `The finger visits ${l.join(', ')}. Best changes only when a bigger one comes. It ends as ${m}.` }; },
      { k: 'bug', q: 'The list should become 1, 2, 3, 4. Now it is 1, 1, 1, 1. Which block is in the wrong place?', code: 'when flag clicked\ndelete all of [Song]\nset [Count] to (1)\nrepeat (4)\n  add (Count) to [Song]\nchange [Count] by (1)', vars: { Count: 0 }, lists: { Song: [] }, at: 5, fix: 'when flag clicked\ndelete all of [Song]\nset [Count] to (1)\nrepeat (4)\n  add (Count) to [Song]\n  change [Count] by (1)', w: 'Below the loop, Count moves only once, when it is too late. It belongs inside.' },
      { k: 'pick', q: 'You want to read a list backwards. What should Count do?', o: ['Start at 0 and add 1', 'Start at the length and take away 1 after each', 'Start at 1 and stay there'], a: 1, w: 'Begin at the last place. After reading, step one place towards the front.' },
      R => { const n = R.int(4, 7); return { k: 'num', q: 'What is the last number in the list?', code: `when flag clicked\ndelete all of [Song]\nadd (1) to [Song]\nadd (1) to [Song]\nrepeat (${n - 2})\n  add ((item (length of [Song]) of [Song]) + (item ((length of [Song]) - (1)) of [Song])) to [Song]`, lists: { Song: [] }, a: (() => { let a = 1, b = 1; for (let i = 0; i < n - 2; i++) [a, b] = [b, a + b]; return b; })(), w: `Each new number is the sum of the last two: ${(() => { const l = [1, 1]; while (l.length < n) l.push(l.at(-1) + l.at(-2)); return l.join(', '); })()}.` }; },
      { k: 'pick', q: 'Frog A always tells the truth. Frog B always lies. One frog says: “I am Frog B.” Who said it?', o: ['Frog A', 'Frog B', 'Neither of them could say that'], a: 2, w: 'Frog A would be lying, and Frog A never lies. Frog B would be telling the truth, and Frog B never does. So neither can say it.' },
      { k: 'fill', q: 'Count how many 4s there are in the list. Which question is missing?', code: 'when flag clicked\nset [Fours] to (0)\nset [Count] to (0)\nrepeat (length of [Song])\n  change [Count] by (1)\n  if <???> then\n    change [Fours] by (1)', vars: { Fours: 0, Count: 0 }, lists: { Song: [4, 1, 4, 2] }, o: ['(item (Count) of [Song]) = (4)', '(Count) = (4)', '(length of [Song]) = (4)'], a: 0, w: 'We care about the thing in the place, not the place itself.' },
      { k: 'pick', q: 'The names in a list are in ABC order. There are 16. You look at the middle and throw away the wrong half each time. How many looks do you need at most to find a name?', o: ['About 5', '8', '16'], a: 0, w: '16, 8, 4, 2, 1. Halving is very fast. With 1000 names it takes only about 10 looks.' }
    ],
    knobs: [['Rest between notes', 'Heron', 'wait (1)', 'DURATION', 0.2, 2, 0.2], ['Points for a song', 'Heron', 'change [Score]', 'VALUE', 1, 5, 1], ['Note length of Frog 1', 'Frog 1', 'play note', 'BEATS', 0.2, 1, 0.1], ['Heron size', 'Heron', null, 'size', 50, 120, 5]],
    remix: ['Give the choir a fifth frog. What must you change?', 'Make the song play faster as the score grows.', 'Let the keys 1, 2, 3 and 4 tap the frogs.', 'Show a frog’s number when it sings.'],
    words: [['list', 'A row of boxes with one name.'], ['item', 'One thing in a list.'], ['length', 'How many things are in a list.'], ['pointer', 'A number that says which place to look at.'], ['order', 'Which comes first, next and last.'], ['remember', 'To keep something so that you can use it later.']]
  });
})(typeof window !== 'undefined' ? window : globalThis);
