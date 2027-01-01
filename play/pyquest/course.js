// Practice projects made for PyQuest. Each example is also a runnable
// program. A starter differs at the part the learner is asked to investigate.
function lesson(title, goal, diagram, hint, solution, edit, check) {
  const seed = solution.replace(edit[0], edit[1]);
  if (seed === solution) throw new Error('Missing challenge in ' + title);
  const step = task(title, goal, hint, seed, solution,
    typeof check === 'function' ? check : r => r.out === check);
  step.diagram = diagram.split('~');
  return step;
}

const fix = 'stars = 4\nprint(stars)';
project('bugs', 'Bug Lab', 'Basics', 0, 8, 'Read error clues and repair a program.', [
  lesson('Close the gate','Run this broken line first. The message needs a closing quote before the last parenthesis.',
    '“Hi~pair the quotes~Hi','A syntax error means Python could not read the line. Match every opening quote with a closing quote.',
    'print("Hi")',['Hi"','Hi'],'Hi'),
  lesson('Find the typo','Run the program. A name error means Python cannot find a name. Make the spelling match on both lines.',
    'stars = 4~Stars ≠ stars~4','Names remember capital letters. Look at the first letter inside print.',
    fix,['print(stars)','print(Stars)'],'4'),
  lesson('Fix the steps','Run the loop. Indent its print line so Python knows what to repeat.',
    'range(3)~↳ print("*")~★ ★ ★','Click before print and press Indent. Four spaces put the command inside the loop.',
    'for i in range(3):\n    print("*")',['    print','print'],'*\n*\n*'),
  lesson('Spot a sneaky bug','There are three bags with four stars each. The code runs, but gives the wrong total. Fix the math.',
    '3 bags~4 + 4 + 4~12 stars','A logic bug gives the wrong result without an error. Use |*| for equal groups.',
    'bags = 3\nstars = 4\nprint(bags * stars)',[' * ',' + '],'12')
]);

const dials = `def clues(secret, guess):
    marks = []
    for i in range(3):
        if guess[i] == secret[i]:
            marks.append("open")
        elif guess[i] < secret[i]:
            marks.append("up")
        else:
            marks.append("down")
    return marks`;
project('lock','Number Lock','Games',1,16,'Crack a three-wheel lock with clues.',[
  lesson('Turn the wheel','A wheel shows 0 to 9 and then starts again at 0. It is on 8 and turns 5 clicks. Make it land on 3.',
    'on 8~5 clicks~3','Ten numbers fit on the wheel. |%| gives what is left after taking away whole turns of 10.',
    'wheel = 8\nclicks = 5\nprint((wheel + clicks) % 10)',['% 10','% 9'],'3'),
  lesson('Give a clue','The secret is 7 and the guess is 3. Print |up| because the wheel must turn to a bigger number.',
    'guess 3~3 < 7~up','The open end of |<| faces the bigger number. Ask if guess is smaller than secret.',
    'secret = 7\nguess = 3\nif guess < secret:\n    print("up")\nelse:\n    print("down")',['guess < secret','guess > secret'],'up'),
  lesson('Check three wheels','Compare every wheel with its own secret number. The list should say open, up, down.',
    '4 5 9~secret 4 7 2~open up down','|i| is 0, then 1, then 2. Use the same position in both lists.',
    dials+'\nprint(clues([4, 7, 2], [4, 5, 9]))',['guess[i] < secret[i]','guess[0] < secret[0]'],"['open', 'up', 'down']"),
  lesson('Open the lock','The lock opens only when all three wheels say open. Count them. Then crack a lock of your own.',
    'open open up~count 2~still shut','|marks.count("open")| counts how many times the word is in the list. Three wheels need three.',
    dials+'\n\ndef is_open(marks):\n    return marks.count("open") == 3\n\nprint(is_open(["open", "up", "open"]))\nprint(is_open(["open", "open", "open"]))',['== 3','>= 2'],'False\nTrue')
]);

project('modules','Module Mix','Basics',1,10,'Borrow tools from math and random.',[
  lesson('Open a toolbox','A module is a collection of tools. Add the name |math| after import to find the square root of 36.',
    'math~√36~6 × 6','Six times six is 36. |math.sqrt| finds the positive side length of a square.',
    'import math\nprint(math.sqrt(36))',['import math','import missing'],r=>Number(r.out)===6 && r.flat.includes('math.sqrt(')),
  lesson('Round up','A train holds 4 riders. How many trains can carry 9? Choose |ceil| instead of |floor| so everyone fits.',
    '9 ÷ 4~2.25 trains~3 trains','|math.ceil| rounds up to the next whole number. Two trains would leave one child behind.',
    'import math\nprint(math.ceil(9 / 4))',['ceil','floor'],'3'),
  lesson('Borrow one tool','Import only |ceil| from math. Call it without putting |math.| in front of it.',
    'from math~import ceil~ceil(4.2) → 5','When the tool itself is imported, Python knows its short name.',
    'from math import ceil\nprint(ceil(4.2))',['print(ceil','print(math.ceil'],'5'),
  lesson('Make surprise teams','Use |random| for the number of riders and |math| to round up. Put at most 4 riders on each train.',
    '5–20 riders~divide by 4~round up','Divide riders by 4 inside |math.ceil()|. Try again with another crowd.',
    'import math\nimport random\nriders = random.randint(5, 20)\nprint(riders)\nprint(math.ceil(riders / 4))',[' / 4',' * 4'],r=>r.lines.length===2 && Number(r.lines[1])===Math.ceil(Number(r.lines[0])/4) && r.flat.includes('ceil('))
]);

const clueRule = `def clue(steps):
    if steps == 0:
        return "Found!"
    if steps <= 2:
        return "Warm"
    return "Cold"`;
project('cat','Night Cat','Games',2,18,'Find a cat hiding behind dark windows.',[
  lesson('Measure a gap','The cat is at window 2. You tapped window 7. Print how many windows apart they are, as a positive number.',
    '2 and 7~2 − 7 = −5~5 apart','|abs| drops the minus sign, so it does not matter which number is bigger.',
    'cat = 2\ntap = 7\nprint(abs(cat - tap))',['abs(cat - tap)','cat - tap'],'5'),
  lesson('Walk across and down','The cat can walk across and up or down, but not slantwise. Add both gaps to count its steps.',
    '3 across~2 down~5 steps','Work out each gap on its own line, then join them with |+|.',
    'across = abs(1 - 4)\ndown = abs(3 - 1)\nprint(across + down)',['across + down','across - down'],'5'),
  lesson('Warm or cold','Say Warm when the cat is 1 or 2 steps away. Further away is Cold.',
    '0, 2, 5~compare~Found! Warm Cold','|<=| means less than or equal to, so 2 itself counts.',
    clueRule+'\nfor steps in [0, 2, 5]:\n    print(clue(steps))',['<= 2','< 2'],'Found!\nWarm\nCold'),
  lesson('Find the cat','A place is a pair: column first, then row. Compare rows with rows. Then hunt for the cat.',
    'cat [1, 3]~tap [4, 1]~3 + 2 = 5','Position 1 in each list is the row. Both halves of the second line need |[1]|.',
    `def steps_away(cat, tap):
    across = abs(cat[0] - tap[0])
    down = abs(cat[1] - tap[1])
    return across + down

`+clueRule+'\n\nprint(steps_away([1, 3], [4, 1]))\nprint(clue(steps_away([2, 2], [2, 2])))',['cat[1] - tap[1]','cat[0] - tap[1]'],'5\nFound!')
]);

const pen = `from turtle import *
hideturtle()
pensize(5)
color("teal")
`;
const readOrders = `for order in orders:
    if order == "F":
        forward(40)
    if order == "R":
        right(90)
    if order == "L":
        left(90)`;
project('orders','Robot Orders','Art',1,14,'Drive a drawing robot with letters.',[
  lesson('Obey one order','The robot knows one letter. Make F mean forward, so the order draws a line.',
    'order F~F is F ✓~────▶','The letter in the test must match the letter in |order|. Text needs quotes.',
    pen+'order = "F"\nif order == "F":\n    forward(60)',['== "F"','== "B"'],r=>r.times('forward')===1&&r.has('forward',60)),
  lesson('Obey a whole message','A loop reads the message one letter at a time. Make R turn a square corner so the path closes.',
    'F R F R F R F~read each letter~□','A square corner is 90 degrees. Change the number inside |right|.',
    pen+'orders = "FRFRFRF"\n'+readOrders,['right(90)','right(45)'],r=>r.times('forward')===4&&r.times('right')===3&&r.has('right',90)),
  lesson('Lift the pen','Teach two new letters. U lifts the pen and D puts it down, so the robot can leave a gap.',
    'F U F D F~pen up in the middle~──  ──','The U branch should call |penup()|. The D branch calls pendown.',
    pen+'orders = "FUFDF"\n'+readOrders+'\n    if order == "U":\n        penup()\n    if order == "D":\n        pendown()',['penup()','pendown()'],r=>r.times('forward')===3&&/penup forward40 pendown forward40/.test(r.path)),
  lesson('Repeat a pattern','One stair is |FRFL|. Multiply the text by 5 to draw a staircase, without typing every letter.',
    'FRFL~× 5~5 stairs','|"ab" * 3| makes |"ababab"|. Change the number after the star.',
    pen+'orders = "FRFL" * 5\n'+readOrders,['* 5','* 1'],r=>r.times('forward')===10&&r.times('right')===5&&r.times('left')===5)
]);

const petal = `from turtle import *
hideturtle()
pensize(3)
color("purple")

def petal(size):
    for half in range(2):
        forward(size)
        right(60)
        forward(size)
        right(120)
`;
const mandala = petal+`
def flower(petals, size):
    for n in range(petals):
        petal(size)
        right(360 / petals)
`;
project('mandala','Petal Mandala','Art',1,16,'Turn one diamond into a mandala.',[
  lesson('Draw one petal','A petal is a diamond. It has two thin corners and two wide ones. Turn 60 and then 120 so it closes.',
    '60° + 120°~do it twice~one diamond','After two sides the robot should have turned 180 degrees. Change the second turn to 120.',
    petal+'petal(50)',['right(120)','right(60)'],r=>r.times('forward')===4&&r.has('right',120)),
  lesson('Place six petals','Turn a little after each petal. Six petals share a full turn of 360 degrees.',
    '360° ÷ 6~60° each~6 petals','360 divided by 6 is 60. Change the last turn, outside the function.',
    petal+'\nfor n in range(6):\n    petal(50)\n    right(60)',['petal(50)\n    right(60)','petal(50)\n    right(20)'],r=>r.times('forward')===24&&r.draw.filter(d=>d[0]==='right'&&d[1]===60).length===18),
  lesson('Any number of petals','Let Python work out the turn, so the flower closes for 5, 8 or 12 petals.',
    '8 petals~360 ÷ 8~45°','Divide 360 by the name |petals| instead of a fixed number.',
    mandala+'\nflower(8, 45)',['360 / petals','360 / 20'],r=>r.times('forward')===32&&r.has('right',45)),
  lesson('Add the rings','Draw a big, a middle and a small flower on top of each other. Use the size from the list.',
    '70, 50, 30~three inks~a mandala','Pass the name |size| to flower. The loop changes it each time.',
    mandala+'\nfor size, ink in [(70, "purple"), (50, "teal"), (30, "orange")]:\n    color(ink)\n    flower(8, size)',['flower(8, size)','flower(8, 70)'],r=>r.times('forward')===96&&r.has('forward',30)&&r.has('forward',50)&&r.colors>=3)
]);

const sky = `from turtle import *
hideturtle()
bgcolor("midnightblue")
color("gold")
pensize(2)
penup()
`;
const kite = 'stars = [(-90, 0), (-20, 50), (60, 0), (-20, -50)]\n';
project('starmap','Star Map','Art',1,15,'Plot stars and join a constellation.',[
  lesson('Pin one star','Every star has an address. Put this one 40 steps right and 30 steps up from the middle.',
    '(40, 30)~right, then up~● on the map','The first number in |goto| goes right. The second goes up.',
    sky+'goto(40, 30)\ndot(14)',['goto(40, 30)','goto(30, 40)'],r=>r.times('dot')===1&&r.has('goto',40,30)),
  lesson('Plot a list of stars','The list holds four addresses. Visit each one and draw a dot.',
    '4 addresses~goto, dot~● ● ● ●','Each address is (x, y). Keep that order inside goto.',
    sky+kite+'for x, y in stars:\n    goto(x, y)\n    dot(14)',['goto(x, y)','goto(y, x)'],r=>r.times('dot')===4&&r.has('goto',-20,50)&&r.has('goto',60,0)),
  lesson('Join the stars','Jump to the first star with the pen up. Then put it down, so the next moves draw lines.',
    'pen up, first star~pen down~●──●──●','|stars[0]| is the first address. The line after that jump should be |pendown()|.',
    sky+kite+'goto(stars[0][0], stars[0][1])\npendown()\nfor x, y in stars:\n    goto(x, y)\n    dot(14)',['pendown()','penup()'],r=>r.times('dot')===4&&/goto-900 pendown goto-900/.test(r.path)),
  lesson('Close the shape','Go back to the first star at the end to finish the kite. Then change the list to invent your own constellation.',
    'star 4~back to star 1~a kite','Add the first address to the end of the trip: |stars + [stars[0]]|.',
    sky+kite+'goto(stars[0][0], stars[0][1])\npendown()\nfor x, y in stars + [stars[0]]:\n    goto(x, y)\n    dot(14)',['stars + [stars[0]]:','stars:'],r=>r.times('dot')===r.times('goto')-1&&r.times('pendown')===1&&r.times('dot')>3&&r.draw.filter(d=>d[0]==='goto').slice(-1)[0].join()===r.draw.find(d=>d[0]==='goto').join())
]);

const sea = `from turtle import *
import math
hideturtle()
penup()
color("teal")
`;
project('wave','Bubble Wave','Art',2,18,'Send bubbles rolling along a wave.',[
  lesson('Line up bubbles','Draw 12 bubbles in a row. Each one sits 20 steps to the right of the last.',
    '0, 20, 40…~12 bubbles~x = 220','The counter |i| goes from 0 to 11. Multiply it by 20 to get x.',
    sea+'for i in range(12):\n    goto(i * 20, 0)\n    dot(16)',['i * 20','i * 2'],r=>r.times('dot')===12&&r.has('goto',220,0)),
  lesson('Make a zigzag','Lift every second bubble by 30 steps. Even counters go up and odd ones stay low.',
    'i % 2~0 1 0 1~up, low, up, low','An even number leaves 0 when you divide by 2.',
    sea+'for i in range(12):\n    y = 0\n    if i % 2 == 0:\n        y = 30\n    goto(i * 20, y)\n    dot(16)',['% 2','% 12'],r=>r.times('dot')===12&&r.draw.filter(d=>d[0]==='goto'&&d[2]===30).length===6),
  lesson('Bend it into a wave','|math.sin| rises and falls smoothly between −1 and 1. Stretch it to 40 steps tall.',
    'sin: −1 … 1~× 40~a smooth wave','Multiply the sine by 40. With 0 the sea is flat.',
    sea+'for i in range(24):\n    y = math.sin(i / 2) * 40\n    goto(i * 12, y)\n    dot(16)',['* 40','* 0'],r=>r.times('dot')===24&&Math.max(...r.draw.filter(d=>d[0]==='goto').map(d=>d[2]))>30),
  lesson('Colour the swell','Give bubbles four inks in turn, and make each one a little bigger than the last.',
    '4 inks~i % 4~growing bubbles','Use |8 + i| inside dot, so the size grows with the counter.',
    sea+'inks = ["teal", "blue", "purple", "deeppink"]\nfor i in range(24):\n    color(inks[i % 4])\n    goto(i * 12, math.sin(i / 2) * 40)\n    dot(8 + i)',['8 + i','8'],r=>r.times('dot')===24&&r.colors>=4&&r.has('dot',31))
]);
