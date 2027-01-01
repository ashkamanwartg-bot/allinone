// Each step has a runnable starter or a small gap to fix. A solved program
// carries over when the next step starts with "+" (append) or an edit function.
const projects = [];
function project(id, name, group, level, minutes, summary, steps) {
  let previous = '';
  for (const step of steps) {
    step.example = step.starter(previous);
    previous = step.solution;
  }
  projects.push({id, name, group, level, minutes, summary, steps, art: projects.length});
}
function task(title, goal, hint, seed, solution, check) {
  const starter = typeof seed === 'function' ? seed : code =>
    seed.startsWith('+') ? code.trimEnd() + '\n' + seed.slice(1) : seed;
  return {title, goal, hint, starter, solution, check};
}
const add = (code, more) => code + '\n' + more;
const dice = 'import random\nroll = random.randint(1, 6)\nprint(roll)';
const square = 'from turtle import *\nfor side in range(4):\n    forward(90)\n    right(90)';
const treasure = 'door = input("Red or blue? ").lower()\nif door == "red":\n    print("Gold!")';
const rocket = 'for number in range(5, 0, -1):\n    print(number)';
const kitty = 'pet = "Mochi"\nprint("Hello", pet)';
const ball = 'import random\nanswers = ["Yes", "No", "Maybe"]';
const banana = 'score = 0\nanswer = input("Which fruit is yellow? ")\nif answer.lower() == "banana":\n    score += 1';
const alien = 'def zap(power):\n    return power * 2';
const rainbow = 'from turtle import *\ncolors = ["red", "orange", "gold", "green", "blue", "purple"]';
const castle = 'rooms = {"hall": "a torch", "tower": "a key", "cave": "a dragon"}';

project('robot', 'Hello, Robot!', 'Basics', 0, 5, 'Teach a robot to talk with print().', [
  task('Make your robot speak',
    'Python reads your code from top to bottom. Press |Run code| to make your robot say |Hello!|.',
    'The word |print| sends a message to Output. Put the message inside quotes and keep both parentheses.',
    'print("Hello!")', 'print("Hello!")',
    r => r.out === 'Hello!'),
  task('Give it a name',
    'A piece of text in quotes is called a string. Change |Hello!| to |I am Bolt!| inside the quotes and run again.',
    'Keep |print(| at the start and |)| at the end. Spaces, capitals and punctuation inside the quotes count.',
    code => code, 'print("I am Bolt!")',
    r => r.out === 'I am Bolt!'),
  task('Say two things',
    'Keep Bolt’s introduction. Add another |print()| on the next line to say |Beep beep!|.',
    'Type |"Beep beep!"| inside the empty parentheses on line 2. Each print starts a new line of output.',
    '+print()', 'print("I am Bolt!")\nprint("Beep beep!")',
    r => r.out === 'I am Bolt!\nBeep beep!' && r.count(/print\s*\(/g) >= 2)
]);

project('dice', 'Dice Roller', 'Games', 0, 8, 'Roll a die and test your luck.', [
  task('Store a roll', 'A variable keeps a value under a name. Change |roll| to store |6| and print it.',
    'The equals sign puts the value on its right into the name on its left. Print the name without quotes.',
    'roll = 1\nprint(roll)', 'roll = 6\nprint(roll)', r => r.out === '6' && /print\(\s*roll\s*\)/.test(r.code)),
  task('Roll for real', 'The |random| module can pick a whole number. Fix the last number in |randint| so the die can roll from 1 to 6.',
    'Both ends are included. Use |random.randint(1, 6)|. Run it a few times to see the roll change.',
    dice.replace('1, 6','1, 2'), dice, r => /^[1-6]$/.test(r.out) && /randint\(1,6\)/.test(r.flat)),
  task('Double the dice', 'Roll a second die called |other|. Print the sum of both rolls on a new line.',
    'Use |random.randint(1, 6)| again for the second roll. Inside print, add the two names with |+|.',
    '+other = 1\nprint(roll)', add(dice,'other = random.randint(1, 6)\nprint(roll + other)'),
    r => r.count(/randint\(1,6\)/g, true) >= 2 && /print\((roll\+other|other\+roll)\)/.test(r.flat) && r.lines.length === 2)
]);

project('turtle', 'Turtle Art', 'Art', 0, 10, 'Draw shapes with loops and turns.', [
  task('Move the pen', 'Imagine a tiny turtle carrying a pen. Change |forward| to move the turtle 90 steps.',
    'Type the distance inside the parentheses. The arrow shows where the turtle stops.',
    'from turtle import *\nforward(30)', 'from turtle import *\nforward(90)', r => r.has('forward',90)),
  task('Turn a corner', 'A square has four equal sides. Turn |right| by 90 degrees and move forward another 90 steps.',
    'The first move goes to the right. |right(90)| points the turtle down before the next move.',
    '+right(45)\nforward(90)', 'from turtle import *\nforward(90)\nright(90)\nforward(90)',
    r => r.path === 'forward90 right90 forward90'),
  task('Loop the square', 'A |for| loop repeats the indented lines. Change |range(2)| so the turtle draws all four sides of a square.',
    'Use |range(4)|. Keep both forward and right indented by the same number of spaces.',
    square.replace('range(4)','range(2)'), square,
    r => r.count(/for\s/) > 0 && r.path === Array(4).fill('forward90 right90').join(' ')),
  task('Choose a color', 'Use |color()| before the loop to paint the square in any color you like.',
    'Complete the line with a color in quotes, such as |color("purple")| or |color("teal")|.',
    code => code.replace(/\n(?=for )/, '\ncolor("")\n'), square.replace('\nfor', '\ncolor("teal")\nfor'),
    r => r.draw[0]?.[0] === 'color' && CSS.supports('color', r.draw[0][1]) && r.path.endsWith(Array(4).fill('forward90 right90').join(' ')))
]);

project('treasure', 'Treasure Hunt', 'Games', 0, 10, 'Find the gold behind a secret door.', [
  task('Ask a question', 'Use |input()| to ask the player to choose red or blue. Run the code and enter a color in Output.',
    'Replace the empty string after |=| with |input("Red or blue? ")|. The answer gets stored in |door|.',
    'door = ""\nprint(door)', 'door = input("Red or blue? ")\nprint(door)',
    r => ['red','blue'].includes(r.answers[0]?.toLowerCase()) && r.out === r.answers[0]),
  task('Hide the gold', 'An |if| checks a condition. Change the secret door to |"red"|, run the game and choose red to find |Gold!|.',
    'Use |==| to compare two values. The |.lower()| part turns Red or RED into red. Keep the print line indented.',
    treasure.replace('== "red"', '== "blue"'), treasure,
    r => r.answers[0]?.toLowerCase() === 'red' && r.out === 'Gold!' && /ifdoor==["']red["']:/.test(r.flat)),
  task('Make a second ending', 'Add an |else| so other choices print |Try again!|. Test it by choosing blue.',
    'Line up |else:| with |if|. Indent a new print under else. Try red again after you finish!',
    '+else:\n    print("Gold!")', add(treasure, 'else:\n    print("Try again!")'),
    r => r.answers[0]?.toLowerCase() === 'blue' && r.out === 'Try again!' && r.flat.includes('else:') && r.code.includes('Gold!'))
]);

project('rocket', 'Rocket Launch', 'Basics', 0, 8, 'Count down to liftoff with a loop.', [
  task('Count up', 'Print 1, 2, 3, 4 and 5 with a single loop. The last number in |range| is where Python stops, just before printing it.',
    'Start at 1 and stop before 6. The indented print runs once for each number.',
    'for number in range(1, 5):\n    print(number)', 'for number in range(1, 6):\n    print(number)',
    r => r.out === '1\n2\n3\n4\n5' && r.code.includes('range')),
  task('Count backwards', 'The third number in |range| is the step. Make the countdown go from 5 down to 1.',
    'Use a step of |-1| so Python subtracts 1 each time. Stop before 0.',
    rocket.replace('-1','1'), rocket, r => r.out === '5\n4\n3\n2\n1' && r.code.includes('range')),
  task('Launch!', 'Print |Liftoff!| only once, after the countdown. Move the last print outside the loop.',
    'Remove all spaces before the final print so it lines up with |for|.',
    '+    print("Liftoff!")', add(rocket, 'print("Liftoff!")'), r => r.out === '5\n4\n3\n2\n1\nLiftoff!')
]);

project('pet', 'Pocket Pet', 'Basics', 1, 12, 'Give a kitten a name and a snack.', [
  task('Meet a kitten', 'Pick a pet name. Store it in |pet|, then print Hello followed by the name.',
    'Replace the empty quotes with a name in quotes, like |"Mochi"|. The comma adds a space.',
    kitty.replace('Mochi',''), kitty, r => /^Hello \S/.test(r.out) && r.flat.includes(',pet)')),
  task('Feed your pet', 'Give the kitten 2 snacks to start. Each meal uses one. Change the amount eaten so 1 snack remains.',
    'The shortcut |snacks -= 1| subtracts one and saves the result back into snacks.',
    '+snacks = 2\nsnacks -= 2\nprint(snacks)', add(kitty,'snacks = 2\nsnacks -= 1\nprint(snacks)'),
    r => r.lines.at(-1) === '1' && /snacks(-=1|=snacks-1)/.test(r.flat)),
  task('Play or eat', 'Choose |feed| to use a snack, or |play| to print |Purr!|. Fix the game so a round of play leaves 2 snacks. Run and enter play.',
    'Move |snacks -= 1| up to replace |pass|. Keep four spaces in front so the snack is eaten only when you type feed.',
    'snacks = 2\naction = input("Feed or play? ").lower()\nif action == "feed":\n    pass\nelse:\n    print("Purr!")\nsnacks -= 1\nprint(snacks)',
    'snacks = 2\naction = input("Feed or play? ").lower()\nif action == "feed":\n    snacks -= 1\nelse:\n    print("Purr!")\nprint(snacks)',
    r => r.answers[0]?.toLowerCase() === 'play' && r.out === 'Purr!\n2' && /ifaction==["']feed["']:(pass)?snacks-=1else:/.test(r.flat))
]);

project('fortune', 'Magic Fortune', 'Games', 1, 12, 'Pick a surprise from a list.', [
  task('Pack a list', 'A list stores several items between square brackets. Add |"Maybe"| as the third answer.',
    'Separate items with commas. Print the number of items with |len(answers)|.',
    'answers = ["Yes", "No"]\nprint(len(answers))', 'answers = ["Yes", "No", "Maybe"]\nprint(len(answers))',
    r => r.out === '3' && r.code.includes('Maybe') && r.flat.includes('len(answers)')),
  task('Find an answer', 'A list starts counting at position 0. Change the index to print |Maybe|.',
    'Yes is at 0, No is at 1, so the third item lives at |answers[2]|.',
    add(ball,'print(answers[0])'), add(ball,'print(answers[2])'), r => r.out === 'Maybe' && r.flat.includes('answers[2]')),
  task('Ask the crystal ball', 'Use |random.choice(answers)| to print a different possible answer each time. Ask a silly yes or no question.',
    'Replace |answers[2]| in print with |random.choice(answers)|. Try asking “Can a penguin fly a plane?”',
    add(ball,'input("Your question? ")\nprint(answers[2])'), add(ball,'input("Your question? ")\nprint(random.choice(answers))'),
    r => !!r.answers[0] && ['Yes','No','Maybe'].includes(r.out) && r.flat.includes('choice(answers)'))
]);

project('heart', 'Pixel Heart', 'Art', 1, 15, 'Turn a list of dots into a heart.', [
  task('Paint a dot', 'A pixel is a tiny dot of color. Use |dot| to draw a red dot 18 steps wide.',
    'Change the dot size to 18. The color line sets the ink for all later dots.',
    'from turtle import *\ncolor("red")\ndot(6)', 'from turtle import *\ncolor("red")\ndot(18)',
    r => r.has('color','red') && r.has('dot',18)),
  task('Make one row', 'Loop over the five x positions to make a row of 5 dots. Lift the pen first so no lines connect the dots.',
    'Write |penup()| before the loop. |goto(x, 0)| moves sideways. A dot still prints with the pen up.',
    'from turtle import *\ncolor("red")\npendown()\nfor x in [-40, -20, 0, 20, 40]:\n    goto(x, 0)\n    dot(18)',
    'from turtle import *\ncolor("red")\npenup()\nfor x in [-40, -20, 0, 20, 40]:\n    goto(x, 0)\n    dot(18)',
    r => r.has('penup') && r.path.indexOf('penup') < r.path.indexOf('goto') && r.times('dot') === 5),
  task('Finish the heart', 'Each 1 draws a dot. The loop inside the other loop checks one row at a time. Change the last row to put one dot in the middle.',
    'Set the final row to |"00100"|. The first two zeros skip two spots, then 1 makes the tip of the heart.',
    heartCode('00000'), heartCode('00100'), r => r.times('dot') === 16 && r.draw.some(d => d[0] === 'goto' && d[1] === 40 && d[2] === -80))
]);
function heartCode(last) {
  return `from turtle import *
penup()
hideturtle()
color("crimson")
rows = ["01010", "11111", "11111",
        "01110", "${last}"]
for y in range(5):
    for x in range(5):
        if rows[y][x] == "1":
            goto(x * 20, -y * 20)
            dot(18)`;
}

project('quiz', 'Jungle Quiz', 'Games', 1, 15, 'Ask questions and keep score.', [
  task('Check an answer', 'This quiz accepts only lowercase letters. Add |.lower()| to the answer so typing |BANANA| wins a point.',
    'Write |if answer.lower() == "banana":|. Then enter BANANA in the Output panel.',
    add(banana.replace('.lower()', ''),'print(score)'), add(banana,'print(score)'),
    r => r.answers[0]?.toLowerCase() === 'banana' && r.out === '1' && r.flat.includes('.lower()')),
  task('Score twice', 'A second question asks how many legs a monkey has. Check for |"2"| and award another point. Answer both questions correctly.',
    'The input is text, so put quotes around the number. For the first question, enter banana.',
    add(banana,'legs = input("How many legs does a monkey have? ")\nif legs == "4":\n    score += 1\nprint(score)'),
    add(banana,'legs = input("How many legs does a monkey have? ")\nif legs == "2":\n    score += 1\nprint(score)'),
    r => r.answers[0]?.toLowerCase() === 'banana' && r.answers[1] === '2' && r.out === '2'),
  task('Win a medal', 'Add a check after the score. Print |Gold medal!| for a perfect 2 only. Play to win!',
    'Use |if score == 2:| and indent the prize message underneath.',
    '+if score == 3:\n    print("Gold medal!")',
    add(banana,'legs = input("How many legs does a monkey have? ")\nif legs == "2":\n    score += 1\nprint(score)\nif score == 2:\n    print("Gold medal!")'),
    r => r.out === '2\nGold medal!' && r.flat.includes('ifscore==2:') && r.answers.length === 2)
]);

project('alien', 'Alien Blaster', 'Games', 2, 18, 'Power up a laser with functions.', [
  task('Charge the laser', 'A function is a reusable block. Change |zap| to return double its input. A power of 4 should deal 8 damage.',
    'Use |return power * 2| inside the function. The result goes back to the place where zap was called.',
    add(alien.replace('* 2','+ 2'),'print(zap(4))'), add(alien,'print(zap(4))'),
    r => r.out === '8' && r.flat.includes('defzap(power):') && /(power\*2|2\*power|power\+power)/.test(r.flat)),
  task('Hit the shield', 'Subtract the damage from the alien’s shield. Use |zap(3)| in the subtraction to leave 6 shield points.',
    'Use |shield -= zap(3)|. Half of a 12 point shield should be left.',
    add(alien,'shield = 12\nshield -= 3\nprint(shield)'), add(alien,'shield = 12\nshield -= zap(3)\nprint(shield)'),
    r => r.out === '6' && r.flat.includes('zap(3)')),
  task('Fire until clear', 'A |while| loop repeats as long as its test is true. Make it fire while the shield is greater than 0. Stop at 0 and print |Clear!|.',
    'Use |while shield > 0:|. Both the subtraction and the shield display belong in the loop.',
    add(alien,'shield = 12\nwhile shield > 6:\n    shield -= zap(2)\n    print(shield)\nprint("Clear!")'),
    add(alien,'shield = 12\nwhile shield > 0:\n    shield -= zap(2)\n    print(shield)\nprint("Clear!")'),
    r => r.out === '8\n4\n0\nClear!' && r.flat.includes('whileshield>0:'))
]);

project('rainbow', 'Rainbow Spiral', 'Art', 2, 18, 'Spin a pattern out of six colors.', [
  task('Change the ink', 'Loop through the list. Replace the fixed color with the variable |shade| so every side has its own color.',
    'Use |color(shade)| without quotes to get the next value from the list.',
    add(rainbow,'for shade in colors:\n    color("blue")\n    forward(60)\n    right(60)'),
    add(rainbow,'for shade in colors:\n    color(shade)\n    forward(60)\n    right(60)'),
    r => r.colors === 6 && r.times('forward') === 6),
  task('Wrap around', 'The remainder operator |%| wraps a number around. Replace |colors[i]| with |colors[i % 6]| to repeat the colors for 24 turns.',
    'There are six colors with indexes 0 through 5. When i is 6, |6 % 6| gives 0 and the cycle starts again.',
    add(rainbow,'for i in range(24):\n    color(colors[i])\n    forward(65)\n    right(75)'),
    add(rainbow,'for i in range(24):\n    color(colors[i % 6])\n    forward(65)\n    right(75)'),
    r => r.colors === 6 && r.times('forward') === 24 && r.code.includes('%')),
  task('Grow a spiral', 'Make the pen travel a little farther every time. Multiply |i| by 3 for the distance and make 60 turns.',
    'Use |forward(i * 3)| and |range(60)|. After you finish, experiment with the turn angle.',
    add(rainbow,'pensize(4)\nfor i in range(24):\n    color(colors[i % 6])\n    forward(65)\n    right(91)'),
    add(rainbow,'pensize(4)\nfor i in range(60):\n    color(colors[i % 6])\n    forward(i * 3)\n    right(91)'),
    r => r.colors === 6 && r.draw.filter(d => d[0] === 'forward').length === 60 && r.draw.filter(d => d[0] === 'forward').every((d,i) => d[1] === i * 3))
]);

project('castle', 'Castle Escape', 'Games', 2, 20, 'Build a tiny adventure with a map.', [
  task('Find the key', 'A dictionary pairs a name with a value. Look up the room containing |a key| and print what you find.',
    'Use the room name |"tower"| inside the square brackets. That name points to the value |"a key"|.',
    add(castle,'print(rooms["hall"])'), add(castle,'print(rooms["tower"])'),
    r => r.out === 'a key' && /rooms\[["']tower["']\]/.test(r.flat)),
  task('Explore safely', 'Use |rooms.get(place, "Empty")| to handle places off the map. Type |garden| to test an unknown room.',
    'The second value in |get| is used only when a room is missing. Replace the whole lookup inside print.',
    add(castle,'place = input("Room? ")\nprint(rooms[place])'),
    add(castle,'place = input("Room? ")\nprint(rooms.get(place, "Empty"))'),
    r => r.out === 'Empty' && r.answers[0] === 'garden' && r.flat.includes('rooms.get(')),
  task('Unlock the gate', 'You have three turns. Fix the item that unlocks the gate, then explore the hall and tower. Stop as soon as you escape.',
    'Compare item with |"a key"|. The word |break| exits the loop immediately. Play again with your own new rooms!',
    escapeCode('a dragon'), escapeCode('a key'),
    r => r.answers.length <= 3 && r.answers.at(-1)?.toLowerCase() === 'tower' && r.out.endsWith('You escaped!') && r.code.includes('break'))
]);
function escapeCode(item) {
  return add(castle, `for turn in range(3):
    place = input("Hall, tower or cave? ").lower()
    item = rooms.get(place, "Empty")
    print(item)
    if item == "${item}":
        print("You escaped!")
        break
else:
    print("Try again!")`);
}

function resultOf(code, output, answers, draw) {
  const out = output.trim();
  const flat = code.replace(/\s/g, '');
  return {
    code, flat, out, lines: out.split('\n'), answers, draw,
    count: (pattern, compact = false) => ((compact ? flat : code).match(pattern) || []).length,
    has: (cmd, a, b) => draw.some(d => d[0] === cmd && d[1] === a && (b === undefined || d[2] === b)),
    times: cmd => draw.filter(d => d[0] === cmd).length,
    path: draw.map(d => d.join('')).join(' '),
    colors: new Set(draw.filter(d => d[0] === 'color').map(d => d[1])).size
  };
}
