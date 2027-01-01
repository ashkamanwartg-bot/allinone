// The last step of these projects runs behind the interactive panels in activities.js.
const streakRule = `def streak(days):
    count = 0
    for day in reversed(days):
        if day == 0:
            break
        count += 1
    return count`;
project('streak','Streak Keeper','Apps',1,15,'Track a habit and count days in a row.',[
  lesson('Count the done days','Each 1 is a day you practised and each 0 is a day off. Add them up to count the done days.',
    '1 1 0 1~add them~3 days','|sum| adds the numbers in a list. |len| would count the days off too.',
    'days = [1, 1, 0, 1]\nprint(sum(days))',['sum','len'],'3'),
  lesson('Look at today','Today is the last item in the list. Print it to see if today is done.',
    '0 1 1~last item~1, done!','Python can count from the end. Position −1 is the last item.',
    'days = [0, 1, 1]\nprint(days[-1])',['[-1]','[0]'],'1'),
  lesson('Count back from today','A streak ends at the first day off. Walk backwards from today and stop there.',
    '1 0 1 1~← from today~2 in a row','|break| leaves the loop at once. |pass| does nothing, so the count would go on.',
    streakRule+'\nprint(streak([1, 0, 1, 1]))',['break','pass'],'2'),
  lesson('Remember the best run','Start the run again at zero after a day off, and keep the longest one. Then fill in your own two weeks.',
    '1 1 1 0 1~run: 1 2 3 0 1~best: 3','In the else branch, set |run| back to 0.',
    streakRule+`

def best(days):
    run = 0
    top = 0
    for day in days:
        if day == 1:
            run += 1
        else:
            run = 0
        top = max(top, run)
    return top

print(streak([1, 1, 1, 0, 1]))
print(best([1, 0, 1, 1]))`,['else:\n            run = 0','else:\n            run = 1'],'1\n2')
]);

const wordBook = 'words = {"hello": "hola", "friend": "amigo", "sun": "sol", "moon": "luna",\n         "cat": "gato", "water": "agua", "house": "casa"}';
project('owl','Word Owl','Apps',1,17,'Build a tiny English and Spanish translator.',[
  lesson('Look up a word','A dictionary pairs words. Look up |friend| to get the Spanish word.',
    'friend~look it up~amigo','Put the English word in quotes inside the square brackets.',
    'words = {"hello": "hola", "friend": "amigo"}\nprint(words["friend"])',['["friend"]','["hello"]'],'amigo'),
  lesson('Cut a sentence','The owl reads one word at a time. Split the sentence into a list of words.',
    'hello sun~cut at the space~2 words','|.split()| cuts text at the spaces and returns a list.',
    'text = "hello sun"\nprint(text.split())',['.split()','.upper()'],"['hello', 'sun']"),
  lesson('Keep unknown words','Translate every word you know. Leave a word as it is when it is not in the dictionary.',
    'hello big sun~big is missing~hola big sol','The second value in |.get| is the spare answer. Use the word itself.',
    wordBook+`

def translate(text):
    result = []
    for word in text.lower().split():
        result.append(words.get(word, word))
    return " ".join(result)

print(translate("Hello big sun"))`,['get(word, word)','get(word, "?")'],'hola big sol'),
  lesson('Translate back','Build a second dictionary with each pair turned around. Then try your translator both ways.',
    'sun → sol~turn it around~sol → sun','|back[spanish] = english| makes the Spanish word the key.',
    wordBook+`
back = {}
for english, spanish in words.items():
    back[spanish] = english

def translate(text, way):
    book = words
    if way == "english":
        book = back
    result = []
    for word in text.lower().split():
        result.append(book.get(word, word))
    return " ".join(result)

print(translate("hello friend", "spanish"))
print(translate("hola amigo", "english"))`,['back[spanish] = english','back[english] = spanish'],'hola amigo\nhello friend')
]);

const stampRule = `import math

def stamps(grams):
    return math.ceil(grams / 20)`;
const sideRule = `def side(address):
    number = int(address.split()[0])
    if number % 2 == 0:
        return "left"
    return "right"`;
project('mail','Mail Room','Apps',1,16,'Address, stamp and sort the post.',[
  lesson('Write the label','Drop the name into the label. An f-string swaps anything inside curly brackets for its value.',
    'name = Otter~To: {name}~To: Otter','Put curly brackets around name, inside the quotes. Keep the f in front.',
    'name = "Otter"\nprint(f"To: {name}")',['{name}','name'],'To: Otter'),
  lesson('Count the stamps','One stamp carries 20 grams. A 45 gram letter needs a stamp for every started 20 grams.',
    '45 g~45 ÷ 20 = 2.25~3 stamps','|math.ceil| rounds up. Two stamps would not be enough.',
    stampRule+'\n\nprint(stamps(45))',['math.ceil','math.floor'],'3'),
  lesson('Pick a side of the street','Even house numbers are on the left and odd ones on the right. House 12 should say left.',
    '12 Fern Lane~12 is even~left','An even number leaves 0 when divided by 2.',
    sideRule+'\n\nprint(side("12 Fern Lane"))\nprint(side("7 Mill Road"))',['== 0','== 1'],'left\nright'),
  lesson('Run the mail room','Put the parts together: the label first, then the stamps, then the side. Open the mail room and post a letter.',
    'name, address, grams~three functions~a finished envelope','The list should hold the label, |stamps(grams)| and |side(address)| in that order.',
    stampRule+'\n\n'+sideRule+`

def post(name, address, grams):
    return [f"To: {name}", stamps(grams), side(address)]

print(post("Otter", "12 Fern Lane", 45))`,['stamps(grams), side(address)]','side(address), stamps(grams)]'],"['To: Otter', 3, 'left']")
]);

const hopRule = `def hop(spot, size):
    return min(20, max(0, spot + size))`;
project('hop','Rabbit Hop','Games',0,14,'Land on a carrot with hops of 5 and 3.',[
  lesson('Take a hop','The rabbit is on stone 4. A big hop moves it 5 stones forward. Add 5 to its spot.',
    'stone 4~+ 5~stone 9','|+=| adds to a variable. |-=| takes away.',
    'spot = 4\nspot += 5\nprint(spot)',['+=','-='],'9'),
  lesson('Stop at the start','A small hop goes 3 stones back. From stone 2 the rabbit should stop at 0, not fall off the path.',
    '2 − 3 = −1~choose the bigger~0','|max| picks the bigger of two numbers. Any number below 0 loses to 0.',
    'spot = 2\nprint(max(0, spot - 3))',['max','min'],'0'),
  lesson('Stop at the end','The last stone is 20. Fix the function so a hop from 18 lands on 20.',
    '18 + 5 = 23~choose the smaller~20','|min(20, …)| never gives more than 20.',
    hopRule+'\n\nprint(hop(18, 5))\nprint(hop(1, -3))',['min(20','min(25'],'20\n0'),
  lesson('Follow a plan','Two big hops and one small hop end on stone 7. Save each new spot before the next hop. Then race to the carrots.',
    '5, 5, −3~save every spot~stone 7','|hop| hands back the new spot. Store it with |spot = hop(spot, size)|.',
    hopRule+'\n\nspot = 0\nfor size in [5, 5, -3]:\n    spot = hop(spot, size)\nprint(spot)',['    spot = hop','    hop'],'7')
]);

const branch = `def inside(spot):
    return 0 <= spot[0] < 6 and 0 <= spot[1] < 5`;
project('leaves','Leaf Muncher','Games',2,22,'Plan a path and eat leaves for energy.',[
  lesson('Name the ways','Each way is a pair: columns, then rows. Row 0 is at the top, so going up takes 1 away from the row.',
    'spot [2, 3]~up [0, −1]~[2, 2]','Change the pair for |"up"|. The second number should be −1.',
    'ways = {"up": [0, -1], "right": [1, 0]}\nspot = [2, 3]\nway = ways["up"]\nprint([spot[0] + way[0], spot[1] + way[1]])',['"up": [0, -1]','"up": [0, 1]'],'[2, 2]'),
  lesson('Stay on the tree','The tree has 6 columns, numbered 0 to 5, and 5 rows. Column 6 is off the tree.',
    'column 6~6 < 6 ?~False','Use |< 6| for the columns. |<= 6| would let the caterpillar fall off.',
    branch+'\n\nprint(inside([5, 0]))\nprint(inside([6, 0]))',['< 6','<= 6'],'True\nFalse'),
  lesson('Munch a leaf','When the caterpillar reaches a leaf, take that leaf out of the list. One should be left.',
    '2 leaves~eat one~1 left','A list can |remove| an item. |append| would add another.',
    'leaves = [[1, 0], [4, 2]]\nspot = [4, 2]\nif spot in leaves:\n    leaves.remove(spot)\nprint(len(leaves))',['remove','append'],'1'),
  lesson('Spend energy','Each crawl costs 1 energy and each leaf gives 3. Finish the rule, then try to eat all five leaves.',
    'energy 4~leaf + 3, crawl − 1~energy 6','Take 1 from |energy| in the last line of the function.',
    branch+`

ways = {"up": [0, -1], "down": [0, 1], "left": [-1, 0], "right": [1, 0]}

def crawl(spot, name, leaves, energy):
    way = ways[name]
    new = [spot[0] + way[0], spot[1] + way[1]]
    if not inside(new):
        return [spot, leaves, energy]
    if new in leaves:
        leaves.remove(new)
        energy += 3
    return [new, leaves, energy - 1]

print(crawl([1, 1], "right", [[2, 1]], 4))
print(crawl([0, 0], "up", [], 4))`,['energy - 1]','energy]'],'[[2, 1], [], 6]\n[[0, 0], [], 4]')
]);

const callRule = `def judge(card, new, call):
    if call == "higher":
        return new > card
    return new < card`;
project('cards','Higher or Lower','Games',1,14,'Will the next card be bigger?',[
  lesson('Turn over a card','The cards go from 1 to 10. Let Python pick any of them. Run it a few times.',
    '1 … 10~pick one~a card','|randint| can give both end numbers. Make the second one 10.',
    'import random\ncard = random.randint(1, 10)\nprint(card)',['(1, 10)','(1, 1)'],r=>/^\d+$/.test(r.out)&&Number(r.out)>=1&&Number(r.out)<=10&&r.flat.includes('randint(1,10)')),
  lesson('Compare two cards','The first card is 4 and the new card is 9. Ask if the new card is higher.',
    '4, then 9~9 > 4 ?~True','|>| means greater than. Put |new| on the left.',
    'card = 4\nnew = 9\nprint(new > card)',['new > card','new < card'],'True'),
  lesson('Check the call','The player says lower, and the new card is lower. That should be True. Fix the last line of the function.',
    '8, then 3~call: lower~True','If the call is not higher, it is lower. Then |new| must be smaller than |card|.',
    callRule+'\n\nprint(judge(8, 3, "lower"))\nprint(judge(8, 3, "higher"))',['return new < card','return new > card'],'True\nFalse'),
  lesson('Keep a streak','A right call adds 1 to the streak. A wrong call sends it back to 0. Then play ten cards.',
    'streak 3~wrong call~streak 0','The last return runs only after a wrong call. Send back 0.',
    callRule+`

def streak(run, right):
    if right:
        return run + 1
    return 0

print(streak(3, judge(2, 6, "higher")))
print(streak(3, judge(2, 6, "lower")))`,['return 0','return run'],'4\n0')
]);

const nextDoor = `def near(a, b):
    rows = abs(a // 3 - b // 3)
    columns = abs(a % 3 - b % 3)
    return rows + columns <= 1`;
project('lights','Lights at Bedtime','Games',2,20,'Switch off nine lights that are linked.',[
  lesson('Flip one light','Pressing a light changes it. True means on, and |not| turns True into False.',
    'light on~not~light off','Write |not light| on the right of the equals sign.',
    'light = True\nlight = not light\nprint(light)',['not light','light'],'False'),
  lesson('Find the row and column','Nine lights sit in rows of 3, numbered from 0. Light 7 is in row 2, column 1.',
    'light 7~7 // 3 and 7 % 3~row 2, column 1','|//| counts the full rows before the light. |%| counts what is left.',
    'light = 7\nprint(light // 3, light % 3)',['// 3','/ 3'],'2 1'),
  lesson('Find the lights next door','Light 4 is in the middle. It should be linked to itself and to the four lights beside it.',
    '1, 3, 4, 5, 7~at most 1 step~5 lights','Use |<= 1|. Zero steps is the light itself and one step is a neighbour.',
    nextDoor+'\n\nfor light in range(9):\n    if near(4, light):\n        print(light)',['<= 1','< 1'],'1\n3\n4\n5\n7'),
  lesson('Press a light','Flip the pressed light and its neighbours. Leave the others alone. Then put every light to bed.',
    'press a corner~3 lights flip~goal: all off','In the if branch, add |not lights[i]| to the new list.',
    nextDoor+`

def press(lights, light):
    new = []
    for i in range(9):
        if near(light, i):
            new.append(not lights[i])
        else:
            new.append(lights[i])
    return new

after = press([False] * 9, 0)
print(after.count(True))`,['append(not lights[i])','append(lights[i])'],'3')
]);

project('eggs','Egg Boxes','Apps',0,14,'Pack farm eggs with no gaps.',[
  lesson('Fill the boxes','There are 20 eggs and a box holds 6. Print how many boxes you can fill to the top.',
    '20 eggs~20 // 6~3 full boxes','|//| divides and keeps only the whole part.',
    'eggs = 20\nprint(eggs // 6)',['//','%'],'3'),
  lesson('Count the spare eggs','Three full boxes hold 18 eggs. Print how many of the 20 are left over.',
    '20 − 18~20 % 6~2 spare','|%| gives the remainder after filling whole boxes.',
    'eggs = 20\nprint(eggs % 6)',['%','//'],'2'),
  lesson('Write a packing function','Return two answers in a list: the full boxes first, then the spare eggs.',
    'pack(20, 6)~boxes, spare~[3, 2]','Put |eggs // size| first and |eggs % size| second.',
    'def pack(eggs, size):\n    return [eggs // size, eggs % size]\n\nprint(pack(20, 6))\nprint(pack(25, 12))',['[eggs // size, eggs % size]','[eggs % size, eggs // size]'],'[3, 2]\n[2, 1]'),
  lesson('Use big boxes first','Pack 32 eggs into boxes of 12, then boxes of 6, then singles. After each size, carry on with the spare eggs only.',
    '32 eggs~2 × 12, 1 × 6, 2 singles~[2, 1, 2]','After counting the boxes, |eggs % size| eggs still need a place.',
    `def pack(eggs):
    boxes = []
    for size in [12, 6, 1]:
        boxes.append(eggs // size)
        eggs = eggs % size
    return boxes

print(pack(32))
print(pack(19))`,['eggs = eggs % size','eggs = eggs // size'],'[2, 1, 2]\n[1, 1, 1]')
]);
