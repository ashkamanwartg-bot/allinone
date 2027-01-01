const units = [["Talk and count", "Print messages, ask questions and let Python do the sums."], ["Make choices", "Compare values and let the program pick a path."], ["Repeat it", "Use loops to count, build patterns and search for answers."], ["Words and lists", "Look inside text, collect things and put them in order."], ["Make your own tools", "Write functions and use dictionaries and sets."], ["Grids and little worlds", "Put rows and columns to work in puzzles and simulations."]];
const course = [
 {
  "id": 1,
  "name": "Robot Greeter",
  "unit": 1,
  "pic": 37,
  "category": "Words",
  "level": 1,
  "topic": "Input and text",
  "desc": "A robot asks for a nickname and shouts it back. Use a made-up name.",
  "task": "Turn the name into capital letters before the robot says it.",
  "hint": "Text has its own tools. Write a dot after name, then upper and a pair of brackets.",
  "quiz": [
   "What does \"sun\".upper() give?",
   "SUN",
   "Sun",
   "sun"
  ],
  "bonus": "Make the robot say the name three times.",
  "code": "name = input(\"Nickname: \")\nprint(\"BEEP! Hello,\", name.upper())\nprint(\"Your badge has\", len(name), \"characters.\")",
  "start": "name = input(\"Nickname: \")\nprint(\"BEEP! Hello,\", ___)\nprint(\"Your badge has\", len(name), \"characters.\")",
  "tests": [
   {
    "input": [
     "Bo"
    ],
    "output": "BEEP! Hello, BO\nYour badge has 2 characters."
   },
   {
    "input": [
     "Captain Kit"
    ],
    "output": "BEEP! Hello, CAPTAIN KIT\nYour badge has 11 characters."
   },
   {
    "input": [
     "zed"
    ],
    "output": "BEEP! Hello, ZED\nYour badge has 3 characters."
   }
  ]
 },
 {
  "id": 2,
  "name": "Carrot Share",
  "unit": 1,
  "pic": 9,
  "category": "Math",
  "level": 1,
  "topic": "Whole shares",
  "desc": "Seventeen carrots are in the box. Share them fairly between some rabbits and see what stays in the box.",
  "task": "Work out how many carrots each rabbit gets, then how many are left.",
  "hint": "Two slashes // give the whole share. The percent sign % gives the leftovers.",
  "quiz": [
   "Share 17 carrots between 3 rabbits. How many are left?",
   "2",
   "5",
   "3"
  ],
  "bonus": "Ask for the number of carrots as well.",
  "code": "carrots = 17\nrabbits = int(input(\"How many rabbits? \"))\nprint(\"Each rabbit gets\", carrots // rabbits)\nprint(\"Left in the box:\", carrots % rabbits)",
  "start": "carrots = 17\nrabbits = int(input(\"How many rabbits? \"))\nprint(\"Each rabbit gets\", ___)\nprint(\"Left in the box:\", ___)",
  "tests": [
   {
    "input": [
     "4"
    ],
    "output": "Each rabbit gets 4\nLeft in the box: 1"
   },
   {
    "input": [
     "5"
    ],
    "output": "Each rabbit gets 3\nLeft in the box: 2"
   },
   {
    "input": [
     "17"
    ],
    "output": "Each rabbit gets 1\nLeft in the box: 0"
   }
  ]
 },
 {
  "id": 3,
  "name": "Ticket Window",
  "unit": 1,
  "pic": 55,
  "category": "Tools",
  "level": 1,
  "topic": "Variables and totals",
  "desc": "A puppet show sells two kinds of ticket. Type how many of each and get the total price.",
  "task": "Multiply each number of tickets by its own price, then add the two parts.",
  "hint": "Python multiplies with a star. Use the names adults and children, not fixed numbers.",
  "quiz": [
   "One adult pays 9 and one child pays 5. What do 1 adult and 2 children pay?",
   "19",
   "15",
   "28"
  ],
  "bonus": "Take 3 off the total when a family buys more than four tickets.",
  "code": "adults = int(input(\"Adult tickets: \"))\nchildren = int(input(\"Child tickets: \"))\ntotal = adults * 9 + children * 5\nprint(\"Tickets:\", adults + children)\nprint(\"To pay:\", total)",
  "start": "adults = int(input(\"Adult tickets: \"))\nchildren = int(input(\"Child tickets: \"))\ntotal = ___\nprint(\"Tickets:\", adults + children)\nprint(\"To pay:\", total)",
  "tests": [
   {
    "input": [
     "2",
     "3"
    ],
    "output": "Tickets: 5\nTo pay: 33"
   },
   {
    "input": [
     "1",
     "0"
    ],
    "output": "Tickets: 1\nTo pay: 9"
   },
   {
    "input": [
     "0",
     "4"
    ],
    "output": "Tickets: 4\nTo pay: 20"
   }
  ]
 },
 {
  "id": 4,
  "name": "Film Timer",
  "unit": 1,
  "pic": 14,
  "category": "Tools",
  "level": 1,
  "topic": "Minutes and hours",
  "desc": "A film lasts 95 minutes. How long is that in hours and minutes?",
  "task": "Find the full hours first. Then find the minutes that do not fill an hour.",
  "hint": "An hour is 60 minutes, so both gaps use 60.",
  "quiz": [
   "What is 130 minutes?",
   "2 h 10 min",
   "1 h 30 min",
   "2 h 30 min"
  ],
  "bonus": "Ask what time the film starts and print when it ends.",
  "code": "minutes = int(input(\"Film length in minutes: \"))\nhours = minutes // 60\nrest = minutes % 60\nprint(hours, \"h\", rest, \"min\")",
  "start": "minutes = int(input(\"Film length in minutes: \"))\nhours = ___\nrest = ___\nprint(hours, \"h\", rest, \"min\")",
  "tests": [
   {
    "input": [
     "95"
    ],
    "output": "1 h 35 min"
   },
   {
    "input": [
     "60"
    ],
    "output": "1 h 0 min"
   },
   {
    "input": [
     "142"
    ],
    "output": "2 h 22 min"
   }
  ]
 },
 {
  "id": 5,
  "name": "Battery Bar",
  "unit": 1,
  "pic": 57,
  "category": "Tools",
  "level": 1,
  "topic": "Text times a number",
  "desc": "Draw a battery with ten cells. Every full ten percent lights one cell.",
  "task": "Work out the number of lit cells. The rest of the battery stays empty.",
  "hint": "45 percent lights 4 cells. Whole division throws away the spare 5.",
  "quiz": [
   "How many cells are lit at 79 percent?",
   "7",
   "8",
   "9"
  ],
  "bonus": "Print a warning under the bar when fewer than two cells are lit.",
  "code": "percent = int(input(\"Charge (0-100): \"))\nlit = percent // 10\nprint(\"[\" + \"=\" * lit + \" \" * (10 - lit) + \"]>\")\nprint(percent, \"percent\")",
  "start": "percent = int(input(\"Charge (0-100): \"))\nlit = ___\nprint(\"[\" + \"=\" * lit + \" \" * (10 - lit) + \"]>\")\nprint(percent, \"percent\")",
  "tests": [
   {
    "input": [
     "45"
    ],
    "output": "[====      ]>\n45 percent"
   },
   {
    "input": [
     "100"
    ],
    "output": "[==========]>\n100 percent"
   },
   {
    "input": [
     "8"
    ],
    "output": "[          ]>\n8 percent"
   }
  ]
 },
 {
  "id": 6,
  "name": "Melting Point",
  "unit": 1,
  "pic": 62,
  "category": "Math",
  "level": 1,
  "topic": "Formulas",
  "desc": "Change a temperature from Celsius to Fahrenheit and watch what happens to the ice cube.",
  "task": "Multiply by 9, divide by 5 and then add 32.",
  "hint": "Python follows the usual order of sums, so no extra brackets are needed.",
  "quiz": [
   "What is 10 degrees Celsius in Fahrenheit?",
   "50",
   "42",
   "18"
  ],
  "bonus": "Turn the formula around and change Fahrenheit back to Celsius.",
  "code": "celsius = float(input(\"Degrees Celsius: \"))\nfahrenheit = celsius * 9 / 5 + 32\nprint(round(fahrenheit, 1), \"degrees Fahrenheit\")\nif celsius > 0:\n    print(\"The ice cube melts.\")\nelse:\n    print(\"The ice cube stays solid.\")",
  "start": "celsius = float(input(\"Degrees Celsius: \"))\nfahrenheit = ___\nprint(round(fahrenheit, 1), \"degrees Fahrenheit\")\nif celsius > 0:\n    print(\"The ice cube melts.\")\nelse:\n    print(\"The ice cube stays solid.\")",
  "tests": [
   {
    "input": [
     "0"
    ],
    "output": "32.0 degrees Fahrenheit\nThe ice cube stays solid."
   },
   {
    "input": [
     "-5"
    ],
    "output": "23.0 degrees Fahrenheit\nThe ice cube stays solid."
   },
   {
    "input": [
     "30"
    ],
    "output": "86.0 degrees Fahrenheit\nThe ice cube melts."
   }
  ]
 },
 {
  "id": 7,
  "name": "Paint Planner",
  "unit": 1,
  "pic": 28,
  "category": "Math",
  "level": 1,
  "topic": "Rounding up",
  "desc": "One tin of paint covers 8 square metres. Find out how many tins a wall needs.",
  "task": "Find the area of the wall. Then round the number of tins up, because shops do not sell part of a tin.",
  "hint": "math.ceil always rounds up to the next whole number.",
  "quiz": [
   "A wall needs 2.1 tins. How many do you buy?",
   "3",
   "2",
   "21"
  ],
  "bonus": "Plan two coats of paint.",
  "code": "import math\nwidth = int(input(\"Wall width in metres: \"))\nheight = int(input(\"Wall height in metres: \"))\narea = width * height\ntins = math.ceil(area / 8)\nprint(\"Area:\", area, \"square metres\")\nprint(\"Tins to buy:\", tins)",
  "start": "import math\nwidth = int(input(\"Wall width in metres: \"))\nheight = int(input(\"Wall height in metres: \"))\narea = ___\ntins = ___\nprint(\"Area:\", area, \"square metres\")\nprint(\"Tins to buy:\", tins)",
  "tests": [
   {
    "input": [
     "5",
     "4"
    ],
    "output": "Area: 20 square metres\nTins to buy: 3"
   },
   {
    "input": [
     "3",
     "3"
    ],
    "output": "Area: 9 square metres\nTins to buy: 2"
   },
   {
    "input": [
     "10",
     "6"
    ],
    "output": "Area: 60 square metres\nTins to buy: 8"
   }
  ]
 },
 {
  "id": 8,
  "name": "Megaphone",
  "unit": 1,
  "pic": 74,
  "category": "Words",
  "level": 1,
  "topic": "Joining text",
  "desc": "Type a cheer and choose how loud it should be. Louder cheers get more exclamation marks.",
  "task": "Repeat the exclamation mark as many times as the loudness number.",
  "hint": "Text times a whole number makes copies, just as 3 times 2 makes three twos.",
  "quiz": [
   "What does \"ha\" * 3 give?",
   "hahaha",
   "ha3",
   "ha ha 3"
  ],
  "bonus": "Put the same number of stars in front of the cheer.",
  "code": "cheer = input(\"Your cheer: \")\nloud = int(input(\"How loud, 1 to 5? \"))\nprint(cheer.upper() + \"!\" * loud)",
  "start": "cheer = input(\"Your cheer: \")\nloud = int(input(\"How loud, 1 to 5? \"))\nprint(cheer.upper() + ___)",
  "tests": [
   {
    "input": [
     "go team",
     "3"
    ],
    "output": "GO TEAM!!!"
   },
   {
    "input": [
     "well done",
     "1"
    ],
    "output": "WELL DONE!"
   },
   {
    "input": [
     "boo",
     "5"
    ],
    "output": "BOO!!!!!"
   }
  ]
 },
 {
  "id": 9,
  "name": "Fair Ride",
  "unit": 2,
  "pic": 61,
  "category": "Tools",
  "level": 1,
  "topic": "At least",
  "desc": "A ride at the fair has a height rule. You must be 120 centimetres tall or taller.",
  "task": "Write the test so a visitor of exactly 120 centimetres may ride.",
  "hint": "Use greater than or equal to. In Python that is >= with no space between the signs.",
  "quiz": [
   "Which height may ride?",
   "120",
   "119",
   "90"
  ],
  "bonus": "Add a second rule: visitors over 200 centimetres need the tall seat.",
  "code": "height = int(input(\"Height in cm: \"))\nif height >= 120:\n    print(\"Welcome aboard!\")\nelse:\n    print(\"Not yet. You need\", 120 - height, \"cm more.\")",
  "start": "height = int(input(\"Height in cm: \"))\nif ___:\n    print(\"Welcome aboard!\")\nelse:\n    print(\"Not yet. You need\", 120 - height, \"cm more.\")",
  "tests": [
   {
    "input": [
     "120"
    ],
    "output": "Welcome aboard!"
   },
   {
    "input": [
     "119"
    ],
    "output": "Not yet. You need 1 cm more."
   },
   {
    "input": [
     "151"
    ],
    "output": "Welcome aboard!"
   }
  ]
 },
 {
  "id": 10,
  "name": "Box of Ten",
  "unit": 2,
  "pic": 31,
  "category": "Games",
  "level": 1,
  "topic": "Too low, too high",
  "desc": "A number from 1 to 10 hides in the box. You have three tries, and each wrong try gives a clue.",
  "task": "Write the test that tells the player to go up. Look at the line it prints.",
  "hint": "If the try is smaller than the hidden number, the next try should be bigger.",
  "quiz": [
   "The box hides 6 and you say 9. Which clue do you get?",
   "Go down",
   "Go up",
   "You got it"
  ],
  "bonus": "Let Python hide a new number each time with random.randint(1, 10).",
  "code": "hidden = 6\nfor turn in range(3):\n    guess = int(input(\"Your number: \"))\n    if guess == hidden:\n        print(\"You got it on try\", turn + 1)\n        break\n    if guess < hidden:\n        print(\"Go up\")\n    else:\n        print(\"Go down\")\nelse:\n    print(\"The box opens. It was\", hidden)",
  "start": "hidden = 6\nfor turn in range(3):\n    guess = int(input(\"Your number: \"))\n    if guess == hidden:\n        print(\"You got it on try\", turn + 1)\n        break\n    if ___:\n        print(\"Go up\")\n    else:\n        print(\"Go down\")\nelse:\n    print(\"The box opens. It was\", hidden)",
  "tests": [
   {
    "input": [
     "5",
     "8",
     "6"
    ],
    "output": "Go up\nGo down\nYou got it on try 3"
   },
   {
    "input": [
     "6"
    ],
    "output": "You got it on try 1"
   },
   {
    "input": [
     "1",
     "2",
     "3"
    ],
    "output": "Go up\nGo up\nGo up\nThe box opens. It was 6"
   }
  ]
 },
 {
  "id": 11,
  "name": "Rock, Paper, Scissors",
  "unit": 2,
  "pic": 59,
  "category": "Games",
  "level": 1,
  "topic": "Who wins?",
  "desc": "The other player has shown rock. Pick your hand and let Python judge the round.",
  "task": "Paper wraps rock. Check your hand first for a draw and then for a win.",
  "hint": "Each test needs two equals signs, because one equals sign stores a value.",
  "quiz": [
   "The other player shows rock. Which hand loses?",
   "Scissors",
   "Paper",
   "Rock"
  ],
  "bonus": "Use random.choice to let the computer pick any hand, then add the missing rules.",
  "code": "other = \"rock\"\nyou = input(\"rock, paper or scissors? \").lower()\nif you == other:\n    print(\"Same hand. Play again!\")\nelif you == \"paper\":\n    print(\"Paper wraps rock. You win!\")\nelse:\n    print(\"Rock wins this round.\")",
  "start": "other = \"rock\"\nyou = input(\"rock, paper or scissors? \").lower()\nif ___:\n    print(\"Same hand. Play again!\")\nelif ___:\n    print(\"Paper wraps rock. You win!\")\nelse:\n    print(\"Rock wins this round.\")",
  "tests": [
   {
    "input": [
     "paper"
    ],
    "output": "Paper wraps rock. You win!"
   },
   {
    "input": [
     "rock"
    ],
    "output": "Same hand. Play again!"
   },
   {
    "input": [
     "scissors"
    ],
    "output": "Rock wins this round."
   }
  ]
 },
 {
  "id": 12,
  "name": "Thunder Distance",
  "unit": 2,
  "pic": 25,
  "category": "Tools",
  "level": 1,
  "topic": "Science rules",
  "desc": "Count the seconds between lightning and thunder. Sound needs about three seconds to travel one kilometre.",
  "task": "Turn the seconds into kilometres, then decide if the storm is too close.",
  "hint": "Divide the seconds by 3. A storm closer than 5 kilometres is a reason to go indoors.",
  "quiz": [
   "You count 15 seconds. About how far away is the storm?",
   "5 km",
   "15 km",
   "45 km"
  ],
  "bonus": "Ask for two counts. Say whether the storm is coming closer.",
  "code": "seconds = int(input(\"Seconds between flash and bang: \"))\ndistance = seconds / 3\nprint(\"The storm is about\", round(distance, 1), \"km away.\")\nif distance < 5:\n    print(\"Go indoors now.\")\nelse:\n    print(\"Keep listening.\")",
  "start": "seconds = int(input(\"Seconds between flash and bang: \"))\ndistance = ___\nprint(\"The storm is about\", round(distance, 1), \"km away.\")\nif ___:\n    print(\"Go indoors now.\")\nelse:\n    print(\"Keep listening.\")",
  "tests": [
   {
    "input": [
     "12"
    ],
    "output": "The storm is about 4.0 km away.\nGo indoors now."
   },
   {
    "input": [
     "6"
    ],
    "output": "The storm is about 2.0 km away.\nGo indoors now."
   },
   {
    "input": [
     "30"
    ],
    "output": "The storm is about 10.0 km away.\nKeep listening."
   }
  ]
 },
 {
  "id": 13,
  "name": "Colour Mixer",
  "unit": 2,
  "pic": 50,
  "category": "Art",
  "level": 1,
  "topic": "This or that",
  "desc": "Pour two paints together. The order does not matter, so red and blue must work the same as blue and red.",
  "task": "Put both colours into one set. Compare it with the set for each mix.",
  "hint": "A set has curly brackets and ignores order, so {\"red\", \"blue\"} equals {\"blue\", \"red\"}.",
  "quiz": [
   "What do blue and yellow make?",
   "Green",
   "Purple",
   "Orange"
  ],
  "bonus": "Add light mixes: any colour with white.",
  "code": "first = input(\"First paint: \").lower()\nsecond = input(\"Second paint: \").lower()\nmix = {first, second}\nif mix == {\"red\", \"yellow\"}:\n    print(\"orange\")\nelif mix == {\"red\", \"blue\"}:\n    print(\"purple\")\nelif mix == {\"blue\", \"yellow\"}:\n    print(\"green\")\nelse:\n    print(\"a muddy brown\")",
  "start": "first = input(\"First paint: \").lower()\nsecond = input(\"Second paint: \").lower()\nmix = {first, second}\nif ___:\n    print(\"orange\")\nelif ___:\n    print(\"purple\")\nelif mix == {\"blue\", \"yellow\"}:\n    print(\"green\")\nelse:\n    print(\"a muddy brown\")",
  "tests": [
   {
    "input": [
     "red",
     "yellow"
    ],
    "output": "orange"
   },
   {
    "input": [
     "blue",
     "red"
    ],
    "output": "purple"
   },
   {
    "input": [
     "green",
     "red"
    ],
    "output": "a muddy brown"
   }
  ]
 },
 {
  "id": 14,
  "name": "Medal Maker",
  "unit": 2,
  "pic": 83,
  "category": "Games",
  "level": 1,
  "topic": "Order of tests",
  "desc": "Turn a quiz score into a medal. Gold starts at 90, silver at 70 and bronze at 50.",
  "task": "Python reads the tests from top to bottom and stops at the first true one. Fill in the two missing limits.",
  "hint": "A score that reaches the second test is already below 90, so you only need to check the lower limit.",
  "quiz": [
   "Which medal does a score of 89 win?",
   "Silver",
   "Gold",
   "Bronze"
  ],
  "bonus": "Add a platinum medal for a perfect 100.",
  "code": "score = int(input(\"Score (0-100): \"))\nif score >= 90:\n    print(\"Gold medal\")\nelif score >= 70:\n    print(\"Silver medal\")\nelif score >= 50:\n    print(\"Bronze medal\")\nelse:\n    print(\"Keep practising!\")",
  "start": "score = int(input(\"Score (0-100): \"))\nif score >= 90:\n    print(\"Gold medal\")\nelif ___:\n    print(\"Silver medal\")\nelif ___:\n    print(\"Bronze medal\")\nelse:\n    print(\"Keep practising!\")",
  "tests": [
   {
    "input": [
     "70"
    ],
    "output": "Silver medal"
   },
   {
    "input": [
     "50"
    ],
    "output": "Bronze medal"
   },
   {
    "input": [
     "49"
    ],
    "output": "Keep practising!"
   }
  ]
 },
 {
  "id": 15,
  "name": "Leap Year",
  "unit": 2,
  "pic": 8,
  "category": "Math",
  "level": 2,
  "topic": "And, or, not",
  "desc": "Most years have 365 days. Find out which ones get an extra day in February.",
  "task": "A leap year divides by 4. Years that end in 00 only count when they divide by 400 too.",
  "hint": "Use % and look for a remainder of 0. The brackets keep the two century tests together.",
  "quiz": [
   "Is 2100 a leap year?",
   "No",
   "Yes",
   "Only in some countries"
  ],
  "bonus": "Print the next leap year after the one you type.",
  "code": "year = int(input(\"Year: \"))\nif year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):\n    print(year, \"is a leap year with 366 days.\")\nelse:\n    print(year, \"has 365 days.\")",
  "start": "year = int(input(\"Year: \"))\nif ___ and (year % 100 != 0 or ___):\n    print(year, \"is a leap year with 366 days.\")\nelse:\n    print(year, \"has 365 days.\")",
  "tests": [
   {
    "input": [
     "2028"
    ],
    "output": "2028 is a leap year with 366 days."
   },
   {
    "input": [
     "1900"
    ],
    "output": "1900 has 365 days."
   },
   {
    "input": [
     "2000"
    ],
    "output": "2000 is a leap year with 366 days."
   }
  ]
 },
 {
  "id": 16,
  "name": "Triangle Test",
  "unit": 2,
  "pic": 56,
  "category": "Math",
  "level": 2,
  "topic": "Sorting first",
  "desc": "Take three sticks. Can they join up into a triangle? Try it with real straws too.",
  "task": "Put the sticks in order. The two short ones together must be longer than the longest one.",
  "hint": "After sorting, a and b are the short sticks and c is the longest.",
  "quiz": [
   "Can sticks of 2, 2 and 5 make a triangle?",
   "No",
   "Yes",
   "Only a tiny one"
  ],
  "bonus": "Say if all three sides are the same length.",
  "code": "sticks = []\nfor n in range(3):\n    sticks.append(int(input(\"Stick length: \")))\na, b, c = sorted(sticks)\nif a + b > c:\n    print(\"These sticks make a triangle.\")\nelse:\n    print(\"The short sticks cannot reach.\")",
  "start": "sticks = []\nfor n in range(3):\n    sticks.append(int(input(\"Stick length: \")))\na, b, c = ___\nif ___:\n    print(\"These sticks make a triangle.\")\nelse:\n    print(\"The short sticks cannot reach.\")",
  "tests": [
   {
    "input": [
     "3",
     "4",
     "5"
    ],
    "output": "These sticks make a triangle."
   },
   {
    "input": [
     "1",
     "2",
     "6"
    ],
    "output": "The short sticks cannot reach."
   },
   {
    "input": [
     "7",
     "7",
     "3"
    ],
    "output": "These sticks make a triangle."
   }
  ]
 },
 {
  "id": 17,
  "name": "Two Locks",
  "unit": 2,
  "pic": 84,
  "category": "Games",
  "level": 1,
  "topic": "Both must be true",
  "desc": "The chest has a keyhole and a number lock. It opens only when both are right.",
  "task": "Join the two tests so that one right answer is not enough.",
  "hint": "The word and is true only when the tests on both sides are true.",
  "quiz": [
   "The key is right and the number is wrong. What happens?",
   "It stays shut",
   "It opens",
   "It opens halfway"
  ],
  "bonus": "Add a hint that tells the player which lock is still shut.",
  "code": "key = input(\"Which key? \").lower()\nnumber = int(input(\"Which number? \"))\nif key == \"gold\" and number == 314:\n    print(\"Click! The chest is full of maps.\")\nelse:\n    print(\"The chest stays shut.\")",
  "start": "key = input(\"Which key? \").lower()\nnumber = int(input(\"Which number? \"))\nif ___:\n    print(\"Click! The chest is full of maps.\")\nelse:\n    print(\"The chest stays shut.\")",
  "tests": [
   {
    "input": [
     "gold",
     "314"
    ],
    "output": "Click! The chest is full of maps."
   },
   {
    "input": [
     "gold",
     "100"
    ],
    "output": "The chest stays shut."
   },
   {
    "input": [
     "tin",
     "314"
    ],
    "output": "The chest stays shut."
   }
  ]
 },
 {
  "id": 18,
  "name": "Sand Timer",
  "unit": 3,
  "pic": 36,
  "category": "Tools",
  "level": 1,
  "topic": "Counting down",
  "desc": "Watch the sand run out. The pile gets one grain smaller each time.",
  "task": "Start with all the grains and count down to 1.",
  "hint": "range needs a start, a stop that it never reaches, and a step of -1.",
  "quiz": [
   "What is the last number in range(4, 0, -1)?",
   "1",
   "0",
   "4"
  ],
  "bonus": "Turn the timer over and let the sand pile grow again.",
  "code": "grains = int(input(\"Grains of sand: \"))\nfor left in range(grains, 0, -1):\n    print(\".\" * left)\nprint(\"Time is up!\")",
  "start": "grains = int(input(\"Grains of sand: \"))\nfor left in ___:\n    print(\".\" * left)\nprint(\"Time is up!\")",
  "tests": [
   {
    "input": [
     "4"
    ],
    "output": "....\n...\n..\n.\nTime is up!"
   },
   {
    "input": [
     "1"
    ],
    "output": ".\nTime is up!"
   },
   {
    "input": [
     "7"
    ],
    "output": ".......\n......\n.....\n....\n...\n..\n.\nTime is up!"
   }
  ]
 },
 {
  "id": 19,
  "name": "Times Table Wall",
  "unit": 3,
  "pic": 49,
  "category": "Math",
  "level": 1,
  "topic": "A loop for every line",
  "desc": "Write any times table on the board, from 1 to 10.",
  "task": "Work out the answer on each line with the loop number and the chosen table.",
  "hint": "The loop number n changes on every line. The table number stays the same.",
  "quiz": [
   "Which line comes after 7 x 4 = 28?",
   "7 x 5 = 35",
   "8 x 4 = 32",
   "7 x 4 = 35"
  ],
  "bonus": "Leave out one answer in each table and let a friend fill it in.",
  "code": "table = int(input(\"Which table? \"))\nfor n in range(1, 11):\n    answer = table * n\n    print(table, \"x\", n, \"=\", answer)",
  "start": "table = int(input(\"Which table? \"))\nfor n in range(1, 11):\n    answer = ___\n    print(table, \"x\", n, \"=\", answer)",
  "tests": [
   {
    "input": [
     "7"
    ],
    "output": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
   },
   {
    "input": [
     "12"
    ],
    "output": "12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60\n12 x 6 = 72\n12 x 7 = 84\n12 x 8 = 96\n12 x 9 = 108\n12 x 10 = 120"
   },
   {
    "input": [
     "1"
    ],
    "output": "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10"
   }
  ]
 },
 {
  "id": 20,
  "name": "Number Portal",
  "unit": 3,
  "pic": 45,
  "category": "Math",
  "level": 2,
  "topic": "While loops",
  "desc": "Step into the portal with a number. Even numbers shrink to half. Odd numbers are tripled and grow by one. Nobody has found a number that fails to reach 1.",
  "task": "Fill in both rules. The loop goes on until the number is 1.",
  "hint": "Use whole division for the half. For odd numbers, multiply first and then add.",
  "quiz": [
   "Where does 5 go next?",
   "16",
   "15",
   "10"
  ],
  "bonus": "Find the starting number below 30 that needs the most jumps.",
  "code": "n = int(input(\"Step in with (1-50): \"))\njumps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\n    jumps += 1\n    print(n, end=\" \")\nprint()\nprint(\"Jumps:\", jumps)",
  "start": "n = int(input(\"Step in with (1-50): \"))\njumps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = ___\n    else:\n        n = ___\n    jumps += 1\n    print(n, end=\" \")\nprint()\nprint(\"Jumps:\", jumps)",
  "tests": [
   {
    "input": [
     "6"
    ],
    "output": "3 10 5 16 8 4 2 1 \nJumps: 8"
   },
   {
    "input": [
     "7"
    ],
    "output": "22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1 \nJumps: 16"
   },
   {
    "input": [
     "1"
    ],
    "output": "\nJumps: 0"
   }
  ]
 },
 {
  "id": 21,
  "name": "Shell Numbers",
  "unit": 3,
  "pic": 26,
  "category": "Math",
  "level": 1,
  "topic": "Two values at once",
  "desc": "Many shells and flowers follow this pattern. Each number is the two before it added together.",
  "task": "Move both values along at the same time. The new second value is the sum of the old pair.",
  "hint": "Python works out the whole right side before it changes anything on the left.",
  "quiz": [
   "Which number comes after 5, 8, 13?",
   "21",
   "18",
   "26"
  ],
  "bonus": "Draw squares with these side lengths on paper and turn them into a spiral.",
  "code": "count = int(input(\"How many numbers? \"))\nnow, after = 1, 1\nline = \"\"\nfor n in range(count):\n    line += str(now) + \" \"\n    now, after = after, now + after\nprint(line)",
  "start": "count = int(input(\"How many numbers? \"))\nnow, after = 1, 1\nline = \"\"\nfor n in range(count):\n    line += str(now) + \" \"\n    now, after = ___\nprint(line)",
  "tests": [
   {
    "input": [
     "8"
    ],
    "output": "1 1 2 3 5 8 13 21"
   },
   {
    "input": [
     "1"
    ],
    "output": "1"
   },
   {
    "input": [
     "12"
    ],
    "output": "1 1 2 3 5 8 13 21 34 55 89 144"
   }
  ]
 },
 {
  "id": 22,
  "name": "Magic Bean",
  "unit": 3,
  "pic": 13,
  "category": "Simulations",
  "level": 1,
  "topic": "Repeat until",
  "desc": "A magic bean is 3 centimetres tall and doubles its height every night. When does it reach the top of the wall?",
  "task": "Keep going while the bean is shorter than the wall. Double the height each night.",
  "hint": "Use < for shorter than. height *= 2 is a short way to write height = height * 2.",
  "quiz": [
   "The bean is 12 cm tall today. How tall is it in two nights?",
   "48 cm",
   "24 cm",
   "36 cm"
  ],
  "bonus": "Make a slower bean that grows by 5 centimetres a night. Compare the two.",
  "code": "wall = int(input(\"Wall height in cm: \"))\nheight = 3\nnights = 0\nwhile height < wall:\n    height *= 2\n    nights += 1\nprint(\"Nights:\", nights)\nprint(\"The bean is now\", height, \"cm tall.\")",
  "start": "wall = int(input(\"Wall height in cm: \"))\nheight = 3\nnights = 0\nwhile ___:\n    ___\n    nights += 1\nprint(\"Nights:\", nights)\nprint(\"The bean is now\", height, \"cm tall.\")",
  "tests": [
   {
    "input": [
     "100"
    ],
    "output": "Nights: 6\nThe bean is now 192 cm tall."
   },
   {
    "input": [
     "3"
    ],
    "output": "Nights: 0\nThe bean is now 3 cm tall."
   },
   {
    "input": [
     "1000"
    ],
    "output": "Nights: 9\nThe bean is now 1536 cm tall."
   }
  ]
 },
 {
  "id": 23,
  "name": "Brick Rectangles",
  "unit": 3,
  "pic": 79,
  "category": "Math",
  "level": 1,
  "topic": "Exact division",
  "desc": "Lay all your bricks in a full rectangle. Which numbers of rows work?",
  "task": "Test every number of rows. It works when no bricks are left over.",
  "hint": "The leftovers are bricks % rows. Look for 0.",
  "quiz": [
   "Which number of rows works for 15 bricks?",
   "5",
   "4",
   "6"
  ],
  "bonus": "Find a number under 50 that makes the most rectangles.",
  "code": "bricks = int(input(\"Bricks (1-60): \"))\nways = 0\nfor rows in range(1, bricks + 1):\n    if bricks % rows == 0:\n        print(rows, \"x\", bricks // rows)\n        ways += 1\nprint(\"Ways:\", ways)",
  "start": "bricks = int(input(\"Bricks (1-60): \"))\nways = 0\nfor rows in range(1, bricks + 1):\n    if ___:\n        print(rows, \"x\", bricks // rows)\n        ways += 1\nprint(\"Ways:\", ways)",
  "tests": [
   {
    "input": [
     "12"
    ],
    "output": "1 x 12\n2 x 6\n3 x 4\n4 x 3\n6 x 2\n12 x 1\nWays: 6"
   },
   {
    "input": [
     "7"
    ],
    "output": "1 x 7\n7 x 1\nWays: 2"
   },
   {
    "input": [
     "20"
    ],
    "output": "1 x 20\n2 x 10\n4 x 5\n5 x 4\n10 x 2\n20 x 1\nWays: 6"
   }
  ]
 },
 {
  "id": 24,
  "name": "Prime Gems",
  "unit": 3,
  "pic": 16,
  "category": "Math",
  "level": 2,
  "topic": "Stop early",
  "desc": "A prime number cannot be split into equal groups, apart from groups of 1. Collect every prime up to your limit.",
  "task": "Try each smaller number from 2. Stop looking as soon as one divides exactly.",
  "hint": "An exact division leaves no remainder. break leaves the inner loop only.",
  "quiz": [
   "Which of these is prime?",
   "13",
   "9",
   "15"
  ],
  "bonus": "Look for twin primes, such as 11 and 13, that are only 2 apart.",
  "code": "limit = int(input(\"Look up to (2-80): \"))\ngems = []\nfor n in range(2, limit + 1):\n    for d in range(2, n):\n        if n % d == 0:\n            break\n    else:\n        gems.append(n)\nprint(gems)\nprint(\"Found:\", len(gems))",
  "start": "limit = int(input(\"Look up to (2-80): \"))\ngems = []\nfor n in range(2, limit + 1):\n    for d in range(2, n):\n        if ___:\n            break\n    else:\n        ___\nprint(gems)\nprint(\"Found:\", len(gems))",
  "tests": [
   {
    "input": [
     "20"
    ],
    "output": "[2, 3, 5, 7, 11, 13, 17, 19]\nFound: 8"
   },
   {
    "input": [
     "2"
    ],
    "output": "[2]\nFound: 1"
   },
   {
    "input": [
     "12"
    ],
    "output": "[2, 3, 5, 7, 11]\nFound: 5"
   }
  ]
 },
 {
  "id": 25,
  "name": "Saving Up",
  "unit": 3,
  "pic": 3,
  "category": "Math",
  "level": 1,
  "topic": "Totals in a loop",
  "desc": "You save for a second-hand computer that costs 120. You have 20 already. How many weeks will it take?",
  "task": "Add the weekly amount to the savings until you have enough.",
  "hint": "The loop needs two changes each time: more money, and one more week.",
  "quiz": [
   "You have 20 and save 50 a week. How much is there after two weeks?",
   "120",
   "100",
   "70"
  ],
  "bonus": "Spend 10 every fourth week and see how the plan changes.",
  "code": "price = 120\nsaved = 20\nweekly = int(input(\"Saved each week: \"))\nweeks = 0\nwhile saved < price:\n    saved += weekly\n    weeks += 1\n    print(\"Week\", weeks, \"-\", saved)\nprint(\"Weeks needed:\", weeks)",
  "start": "price = 120\nsaved = 20\nweekly = int(input(\"Saved each week: \"))\nweeks = 0\nwhile saved < price:\n    ___\n    weeks += 1\n    print(\"Week\", weeks, \"-\", saved)\nprint(\"Weeks needed:\", weeks)",
  "tests": [
   {
    "input": [
     "35"
    ],
    "output": "Week 1 - 55\nWeek 2 - 90\nWeek 3 - 125\nWeeks needed: 3"
   },
   {
    "input": [
     "120"
    ],
    "output": "Week 1 - 140\nWeeks needed: 1"
   },
   {
    "input": [
     "20"
    ],
    "output": "Week 1 - 40\nWeek 2 - 60\nWeek 3 - 80\nWeek 4 - 100\nWeek 5 - 120\nWeeks needed: 5"
   }
  ]
 },
 {
  "id": 26,
  "name": "Snail in the Well",
  "unit": 3,
  "pic": 69,
  "category": "Simulations",
  "level": 2,
  "topic": "Leave the loop",
  "desc": "A snail climbs 4 metres each day and slides back 1 metre each night. On which day does it get out?",
  "task": "Check for the top right after the climb. The snail does not slide once it is out.",
  "hint": "Use break to leave the loop before the slide happens.",
  "quiz": [
   "The well is 7 metres deep. On which day does the snail get out?",
   "Day 2",
   "Day 3",
   "Day 7"
  ],
  "bonus": "Let the snail get tired and climb half a metre less each day.",
  "code": "depth = int(input(\"Depth of the well in metres: \"))\nheight = 0\nday = 0\nwhile True:\n    day += 1\n    height += 4\n    print(\"Day\", day, \"height\", min(height, depth))\n    if height >= depth:\n        break\n    height -= 1\nprint(\"Out on day\", day)",
  "start": "depth = int(input(\"Depth of the well in metres: \"))\nheight = 0\nday = 0\nwhile True:\n    day += 1\n    height += 4\n    print(\"Day\", day, \"height\", min(height, depth))\n    if ___:\n        break\n    ___\nprint(\"Out on day\", day)",
  "tests": [
   {
    "input": [
     "10"
    ],
    "output": "Day 1 height 4\nDay 2 height 7\nDay 3 height 10\nOut on day 3"
   },
   {
    "input": [
     "4"
    ],
    "output": "Day 1 height 4\nOut on day 1"
   },
   {
    "input": [
     "3"
    ],
    "output": "Day 1 height 3\nOut on day 1"
   }
  ]
 },
 {
  "id": 27,
  "name": "Echo Cave",
  "unit": 3,
  "pic": 15,
  "category": "Words",
  "level": 1,
  "topic": "Cut from the front",
  "desc": "Shout into the cave. Each echo loses a letter from the front, until nothing is left.",
  "task": "Print the part of the word that starts at position n.",
  "hint": "word[n:] means from position n to the end.",
  "quiz": [
   "What is \"moon\"[1:]?",
   "oon",
   "moo",
   "m"
  ],
  "bonus": "Make a second cave that cuts letters from the end.",
  "code": "word = input(\"Shout: \").upper()\nfor n in range(len(word)):\n    print(\" \" * n + word[n:])\nprint(\"...\")",
  "start": "word = input(\"Shout: \").upper()\nfor n in range(len(word)):\n    print(\" \" * n + ___)\nprint(\"...\")",
  "tests": [
   {
    "input": [
     "hello"
    ],
    "output": "HELLO\n ELLO\n  LLO\n   LO\n    O\n..."
   },
   {
    "input": [
     "owl"
    ],
    "output": "OWL\n WL\n  L\n..."
   },
   {
    "input": [
     "hi"
    ],
    "output": "HI\n I\n..."
   }
  ]
 },
 {
  "id": 28,
  "name": "Bead Pattern",
  "unit": 3,
  "pic": 80,
  "category": "Art",
  "level": 1,
  "topic": "Start again with %",
  "desc": "Choose a short pattern of beads and a length for the bracelet. The pattern starts again when it runs out.",
  "task": "Pick the right letter for every bead, even when the bracelet is longer than the pattern.",
  "hint": "The remainder n % len(pattern) goes 0, 1, 2 and back to 0.",
  "quiz": [
   "The pattern is RGB. Which bead is number 5?",
   "G",
   "R",
   "B"
  ],
  "bonus": "Check if the last bead and the first bead match up in a closed bracelet.",
  "code": "pattern = input(\"Pattern (such as RGB): \")\nbeads = int(input(\"How many beads? \"))\nbracelet = \"\"\nfor n in range(beads):\n    bracelet += pattern[n % len(pattern)] + \"-\"\nprint(bracelet)",
  "start": "pattern = input(\"Pattern (such as RGB): \")\nbeads = int(input(\"How many beads? \"))\nbracelet = \"\"\nfor n in range(beads):\n    bracelet += ___ + \"-\"\nprint(bracelet)",
  "tests": [
   {
    "input": [
     "RGB",
     "7"
    ],
    "output": "R-G-B-R-G-B-R-"
   },
   {
    "input": [
     "XO",
     "5"
    ],
    "output": "X-O-X-O-X-"
   },
   {
    "input": [
     "ABCD",
     "3"
    ],
    "output": "A-B-C-"
   }
  ]
 },
 {
  "id": 29,
  "name": "Word Mirror",
  "unit": 4,
  "pic": 7,
  "category": "Words",
  "level": 2,
  "topic": "Backwards text",
  "desc": "Some words read the same in both directions. Hold a word or a sentence up to the mirror.",
  "task": "Keep only the letters, in lowercase. Then compare the text with itself backwards.",
  "hint": "A slice with two colons and -1 walks through text from the end.",
  "quiz": [
   "Which word reads the same backwards?",
   "noon",
   "moon",
   "soon"
  ],
  "bonus": "Find the longest mirror word you can.",
  "code": "text = input(\"Word or sentence: \")\nletters = \"\"\nfor c in text.lower():\n    if c.isalpha():\n        letters += c\nback = letters[::-1]\nprint(\"Mirror:\", back)\nprint(\"It matches!\" if letters == back else \"Not the same.\")",
  "start": "text = input(\"Word or sentence: \")\nletters = \"\"\nfor c in text.lower():\n    if ___:\n        letters += c\nback = ___\nprint(\"Mirror:\", back)\nprint(\"It matches!\" if letters == back else \"Not the same.\")",
  "tests": [
   {
    "input": [
     "level"
    ],
    "output": "Mirror: level\nIt matches!"
   },
   {
    "input": [
     "Never odd or even"
    ],
    "output": "Mirror: neveroddoreven\nIt matches!"
   },
   {
    "input": [
     "python"
    ],
    "output": "Mirror: nohtyp\nNot the same."
   }
  ]
 },
 {
  "id": 30,
  "name": "Pig Latin",
  "unit": 4,
  "pic": 54,
  "category": "Words",
  "level": 2,
  "topic": "Split a word",
  "desc": "Speak a silly secret language. The letters before the first vowel jump to the end, and then you add ay.",
  "task": "Find the first vowel. Then build the new word from the two pieces. A word that starts with a vowel just gets yay.",
  "hint": "word[spot:] is the piece from the vowel on. word[:spot] is the piece before it.",
  "quiz": [
   "What is \"stop\" in this language?",
   "opstay",
   "topsay",
   "stopay"
  ],
  "bonus": "Translate a whole sentence, one word at a time.",
  "code": "word = input(\"One word: \").lower()\nspot = 0\nwhile spot < len(word) and word[spot] not in \"aeiou\":\n    spot += 1\nif spot == 0:\n    print(word + \"yay\")\nelse:\n    print(word[spot:] + word[:spot] + \"ay\")",
  "start": "word = input(\"One word: \").lower()\nspot = 0\nwhile spot < len(word) and ___:\n    spot += 1\nif spot == 0:\n    print(word + \"yay\")\nelse:\n    print(___ + \"ay\")",
  "tests": [
   {
    "input": [
     "train"
    ],
    "output": "aintray"
   },
   {
    "input": [
     "apple"
    ],
    "output": "appleyay"
   },
   {
    "input": [
     "pig"
    ],
    "output": "igpay"
   }
  ]
 },
 {
  "id": 31,
  "name": "Royal Initials",
  "unit": 4,
  "pic": 63,
  "category": "Words",
  "level": 1,
  "topic": "Split a sentence",
  "desc": "Every royal needs initials for the flag. Type a made-up royal name.",
  "task": "Cut the name into words. Then take the first letter of each word.",
  "hint": "The first letter of any text is at position 0.",
  "quiz": [
   "What are the initials of \"sir tom tiny\"?",
   "S.T.T.",
   "S.I.R.",
   "T.T.S."
  ],
  "bonus": "Skip small words such as \"of\" and \"the\".",
  "code": "name = input(\"Royal name: \")\nflag = \"\"\nfor word in name.split():\n    flag += word[0].upper() + \".\"\nprint(\"Flag:\", flag)",
  "start": "name = input(\"Royal name: \")\nflag = \"\"\nfor word in ___:\n    flag += ___.upper() + \".\"\nprint(\"Flag:\", flag)",
  "tests": [
   {
    "input": [
     "queen of cats"
    ],
    "output": "Flag: Q.O.C."
   },
   {
    "input": [
     "the great otter"
    ],
    "output": "Flag: T.G.O."
   },
   {
    "input": [
     "moss"
    ],
    "output": "Flag: M."
   }
  ]
 },
 {
  "id": 32,
  "name": "Hidden Scroll",
  "unit": 4,
  "pic": 6,
  "category": "Words",
  "level": 2,
  "topic": "Step through text",
  "desc": "A message hides in an old scroll. Only every second letter counts. The others are there to fool you.",
  "task": "Read the letters at positions 0, 2, 4 and so on.",
  "hint": "A slice can have a step. The step goes after the second colon.",
  "quiz": [
   "What does \"CPAWT\"[::2] give?",
   "CAT",
   "PW",
   "CPA"
  ],
  "bonus": "Write the program that hides a message in this way. This is a word game, not a way to keep real secrets.",
  "code": "scroll = input(\"Scroll text: \")\nmessage = scroll[::2]\nfakes = scroll[1::2]\nprint(\"Message:\", message)\nprint(\"Fake letters:\", len(fakes))",
  "start": "scroll = input(\"Scroll text: \")\nmessage = ___\nfakes = ___\nprint(\"Message:\", message)\nprint(\"Fake letters:\", len(fakes))",
  "tests": [
   {
    "input": [
     "HXEYLZLQO"
    ],
    "output": "Message: HELLO\nFake letters: 4"
   },
   {
    "input": [
     "CPAWT"
    ],
    "output": "Message: CAT\nFake letters: 2"
   },
   {
    "input": [
     "SOUN"
    ],
    "output": "Message: SU\nFake letters: 2"
   }
  ]
 },
 {
  "id": 33,
  "name": "Hidden Fruit",
  "unit": 4,
  "pic": 78,
  "category": "Games",
  "level": 1,
  "topic": "Is it in there?",
  "desc": "A fruit hides behind dashes. Type the letters you want to try, all at once.",
  "task": "Show a letter if it was tried. Show a dash if it was not.",
  "hint": "The word in checks if a letter is anywhere in a text.",
  "quiz": [
   "The fruit is BANANA. How many places does the letter A open?",
   "3",
   "1",
   "2"
  ],
  "bonus": "Give the player five turns and keep all the letters tried so far.",
  "code": "fruit = \"BANANA\"\ntried = input(\"Letters to try: \").upper()\nshown = \"\"\nfor letter in fruit:\n    if letter in tried:\n        shown += letter\n    else:\n        shown += \"-\"\nprint(shown)\nprint(\"Solved!\" if shown == fruit else \"Some letters are still hidden.\")",
  "start": "fruit = \"BANANA\"\ntried = input(\"Letters to try: \").upper()\nshown = \"\"\nfor letter in fruit:\n    if ___:\n        shown += letter\n    else:\n        shown += \"-\"\nprint(shown)\nprint(\"Solved!\" if shown == fruit else \"Some letters are still hidden.\")",
  "tests": [
   {
    "input": [
     "AN"
    ],
    "output": "-ANANA\nSome letters are still hidden."
   },
   {
    "input": [
     "BANANA"
    ],
    "output": "BANANA\nSolved!"
   },
   {
    "input": [
     "XYZ"
    ],
    "output": "------\nSome letters are still hidden."
   }
  ]
 },
 {
  "id": 34,
  "name": "Paper Round",
  "unit": 4,
  "pic": 11,
  "category": "Tools",
  "level": 1,
  "topic": "Add and sort",
  "desc": "You deliver papers to four houses. A new customer joins. Put all the houses in walking order.",
  "task": "Add the new house to the list, then sort the list before the walk.",
  "hint": "append adds one item at the end. sort puts the whole list in order.",
  "quiz": [
   "What does [9, 3, 5] look like after sort()?",
   "[3, 5, 9]",
   "[9, 5, 3]",
   "[5, 3, 9]"
  ],
  "bonus": "Visit the even numbers first and come back along the odd ones.",
  "code": "houses = [12, 3, 25, 18]\nnew = int(input(\"New house number: \"))\nhouses.append(new)\nhouses.sort()\nprint(\"Walk:\", houses)\nprint(\"First stop:\", houses[0])",
  "start": "houses = [12, 3, 25, 18]\nnew = int(input(\"New house number: \"))\n___\n___\nprint(\"Walk:\", houses)\nprint(\"First stop:\", houses[0])",
  "tests": [
   {
    "input": [
     "7"
    ],
    "output": "Walk: [3, 7, 12, 18, 25]\nFirst stop: 3"
   },
   {
    "input": [
     "40"
    ],
    "output": "Walk: [3, 12, 18, 25, 40]\nFirst stop: 3"
   },
   {
    "input": [
     "1"
    ],
    "output": "Walk: [1, 3, 12, 18, 25]\nFirst stop: 1"
   }
  ]
 },
 {
  "id": 35,
  "name": "Playlist Jump",
  "unit": 4,
  "pic": 71,
  "category": "Tools",
  "level": 2,
  "topic": "Around and around",
  "desc": "Your playlist has four songs. Jump ahead as far as you like. After the last song, the list starts again.",
  "task": "Move ahead from the song that is playing and wrap around at the end.",
  "hint": "Add the jump to now, then use % with the length of the list.",
  "quiz": [
   "Four songs are numbered 0 to 3. Song 3 plays and you jump 2. Which one plays next?",
   "Song 1",
   "Song 5",
   "Song 0"
  ],
  "bonus": "Jump backwards with a negative number. Does the same rule still work?",
  "code": "songs = [\"Rain Dance\", \"Moon Bus\", \"Kite Day\", \"Slow Train\"]\nnow = 2\nprint(\"Playing:\", songs[now])\njump = int(input(\"Songs to jump: \"))\nnow = (now + jump) % len(songs)\nprint(\"Playing:\", songs[now])",
  "start": "songs = [\"Rain Dance\", \"Moon Bus\", \"Kite Day\", \"Slow Train\"]\nnow = 2\nprint(\"Playing:\", songs[now])\njump = int(input(\"Songs to jump: \"))\nnow = ___\nprint(\"Playing:\", songs[now])",
  "tests": [
   {
    "input": [
     "1"
    ],
    "output": "Playing: Kite Day\nPlaying: Slow Train"
   },
   {
    "input": [
     "4"
    ],
    "output": "Playing: Kite Day\nPlaying: Kite Day"
   },
   {
    "input": [
     "9"
    ],
    "output": "Playing: Kite Day\nPlaying: Slow Train"
   }
  ]
 },
 {
  "id": 36,
  "name": "Race Results",
  "unit": 4,
  "pic": 60,
  "category": "Tools",
  "level": 2,
  "topic": "Compare with a list",
  "desc": "Four runners have finished. Type your own time and find out your place.",
  "task": "Count every runner who was faster than you. Your place is one more than that.",
  "hint": "Faster means a smaller time. Start counting at 0 and add 1 for each faster runner.",
  "quiz": [
   "Three runners were faster than you. What is your place?",
   "4th",
   "3rd",
   "1st"
  ],
  "bonus": "Say \"Shared place\" when your time is the same as another runner's.",
  "code": "times = [12, 15, 13, 19]\nmine = int(input(\"Your time in seconds: \"))\nfaster = 0\nfor time in times:\n    if time < mine:\n        faster += 1\nprint(\"Your place:\", faster + 1)\nprint(\"Winning time:\", min(times + [mine]))",
  "start": "times = [12, 15, 13, 19]\nmine = int(input(\"Your time in seconds: \"))\nfaster = 0\nfor time in times:\n    if ___:\n        faster += 1\nprint(\"Your place:\", ___)\nprint(\"Winning time:\", min(times + [mine]))",
  "tests": [
   {
    "input": [
     "14"
    ],
    "output": "Your place: 3\nWinning time: 12"
   },
   {
    "input": [
     "10"
    ],
    "output": "Your place: 1\nWinning time: 10"
   },
   {
    "input": [
     "25"
    ],
    "output": "Your place: 5\nWinning time: 12"
   }
  ]
 },
 {
  "id": 37,
  "name": "Marble Count",
  "unit": 4,
  "pic": 43,
  "category": "Games",
  "level": 2,
  "topic": "Count without repeats",
  "desc": "Type a bag of marbles, with one letter for each colour. The program sorts them and counts each kind.",
  "task": "Take each colour only once, and count how often it is in the bag.",
  "hint": "set removes the copies. bag.count(colour) counts one colour.",
  "quiz": [
   "How many different colours are in RGBRRB?",
   "3",
   "6",
   "2"
  ],
  "bonus": "Say which colour there is most of.",
  "code": "bag = input(\"Marbles (R, G, B, Y): \").upper()\nfor colour in sorted(set(bag)):\n    print(colour, bag.count(colour))\nprint(\"Marbles in all:\", len(bag))",
  "start": "bag = input(\"Marbles (R, G, B, Y): \").upper()\nfor colour in sorted(___):\n    print(colour, ___)\nprint(\"Marbles in all:\", len(bag))",
  "tests": [
   {
    "input": [
     "RGBRRB"
    ],
    "output": "B 2\nG 1\nR 3\nMarbles in all: 6"
   },
   {
    "input": [
     "YYYY"
    ],
    "output": "Y 4\nMarbles in all: 4"
   },
   {
    "input": [
     "BGR"
    ],
    "output": "B 1\nG 1\nR 1\nMarbles in all: 3"
   }
  ]
 },
 {
  "id": 38,
  "name": "Bar Chart",
  "unit": 4,
  "pic": 46,
  "category": "Tools",
  "level": 2,
  "topic": "Numbers from text",
  "desc": "Type some numbers with spaces between them and turn them into a chart.",
  "task": "Change each piece of text into a whole number, then draw a bar of that length.",
  "hint": "split gives you text, even when it looks like a number. int makes it a number.",
  "quiz": [
   "What is the type of each item in \"3 5 2\".split()?",
   "Text",
   "Whole number",
   "List"
  ],
  "bonus": "Show the average under the chart.",
  "code": "text = input(\"Numbers: \")\nvalues = []\nfor piece in text.split():\n    values.append(int(piece))\nfor value in values:\n    print(str(value).rjust(3), \"#\" * value)\nprint(\"Highest:\", max(values))",
  "start": "text = input(\"Numbers: \")\nvalues = []\nfor piece in text.split():\n    values.append(___)\nfor value in values:\n    print(str(value).rjust(3), ___)\nprint(\"Highest:\", max(values))",
  "tests": [
   {
    "input": [
     "3 5 2"
    ],
    "output": "  3 ###\n  5 #####\n  2 ##\nHighest: 5"
   },
   {
    "input": [
     "1 1 1 8"
    ],
    "output": "  1 #\n  1 #\n  1 #\n  8 ########\nHighest: 8"
   },
   {
    "input": [
     "4"
    ],
    "output": "  4 ####\nHighest: 4"
   }
  ]
 },
 {
  "id": 39,
  "name": "Sticky Keys",
  "unit": 4,
  "pic": 40,
  "category": "Words",
  "level": 2,
  "topic": "Remember the last one",
  "desc": "Your keyboard sticks and types letters again and again. Clean up the text so no letter is repeated twice in a row.",
  "task": "Keep a letter only when it is different from the one before it. Then remember it.",
  "hint": "last holds the letter before. Update it on every turn of the loop.",
  "quiz": [
   "What does \"baaad\" turn into?",
   "bad",
   "baad",
   "bd"
  ],
  "bonus": "Allow two of the same letter, so \"hello\" keeps both of its Ls.",
  "code": "text = input(\"Messy text: \")\nclean = \"\"\nlast = \"\"\nfor letter in text:\n    if letter != last:\n        clean += letter\n    last = letter\nprint(clean)\nprint(\"Removed:\", len(text) - len(clean))",
  "start": "text = input(\"Messy text: \")\nclean = \"\"\nlast = \"\"\nfor letter in text:\n    if ___:\n        clean += letter\n    ___\nprint(clean)\nprint(\"Removed:\", len(text) - len(clean))",
  "tests": [
   {
    "input": [
     "hellllo"
    ],
    "output": "helo\nRemoved: 3"
   },
   {
    "input": [
     "ooowl"
    ],
    "output": "owl\nRemoved: 2"
   },
   {
    "input": [
     "cat"
    ],
    "output": "cat\nRemoved: 0"
   }
  ]
 },
 {
  "id": 40,
  "name": "One Duck, Two Ducks",
  "unit": 4,
  "pic": 22,
  "category": "Words",
  "level": 2,
  "topic": "Word endings",
  "desc": "Teach Python to write the word for more than one. English has a few rules for the ending.",
  "task": "Use es after s, x, ch and sh. Change a final y to ies. Otherwise just add s.",
  "hint": "word[:-1] is the word without its last letter.",
  "quiz": [
   "How do you write more than one \"baby\" with these rules?",
   "babies",
   "babys",
   "babyes"
  ],
  "bonus": "Words like \"toy\" and \"monkey\" keep their y. Add a rule for a vowel before the y.",
  "code": "word = input(\"One: \").lower()\nif word.endswith((\"s\", \"x\", \"ch\", \"sh\")):\n    many = word + \"es\"\nelif word.endswith(\"y\"):\n    many = word[:-1] + \"ies\"\nelse:\n    many = word + \"s\"\nprint(\"Two:\", many)",
  "start": "word = input(\"One: \").lower()\nif word.endswith((\"s\", \"x\", \"ch\", \"sh\")):\n    many = word + \"es\"\nelif word.endswith(\"y\"):\n    many = ___\nelse:\n    many = ___\nprint(\"Two:\", many)",
  "tests": [
   {
    "input": [
     "duck"
    ],
    "output": "Two: ducks"
   },
   {
    "input": [
     "fox"
    ],
    "output": "Two: foxes"
   },
   {
    "input": [
     "pony"
    ],
    "output": "Two: ponies"
   }
  ]
 },
 {
  "id": 41,
  "name": "Bakery Till",
  "unit": 5,
  "pic": 1,
  "category": "Tools",
  "level": 2,
  "topic": "Prices in a dictionary",
  "desc": "A small bakery sells three kinds of bagel. Type an order with spaces and get the total.",
  "task": "Look up the price of each item. An item that is not on the menu costs nothing.",
  "hint": "get takes a spare answer after the comma. Use it for items that are not in the dictionary.",
  "quiz": [
   "What does prices.get(\"pizza\", 0) give when pizza is not on the menu?",
   "0",
   "pizza",
   "An error"
  ],
  "bonus": "Take 1 off the total for every third bagel.",
  "code": "prices = {\"plain\": 2, \"seeded\": 3, \"cinnamon\": 4}\norder = input(\"Order: \").lower().split()\ntotal = 0\nfor item in order:\n    if item not in prices:\n        print(\"No\", item, \"today\")\n    total += prices.get(item, 0)\nprint(\"Total:\", total)",
  "start": "prices = {\"plain\": 2, \"seeded\": 3, \"cinnamon\": 4}\norder = input(\"Order: \").lower().split()\ntotal = 0\nfor item in order:\n    if item not in prices:\n        print(\"No\", item, \"today\")\n    total += ___\nprint(\"Total:\", total)",
  "tests": [
   {
    "input": [
     "plain seeded plain"
    ],
    "output": "Total: 7"
   },
   {
    "input": [
     "cinnamon"
    ],
    "output": "Total: 4"
   },
   {
    "input": [
     "plain toast"
    ],
    "output": "No toast today\nTotal: 2"
   }
  ]
 },
 {
  "id": 42,
  "name": "Two Ponds",
  "unit": 5,
  "pic": 27,
  "category": "Games",
  "level": 2,
  "topic": "Sets",
  "desc": "The first pond has perch, trout and carp. Type the fish of a second pond and compare the two.",
  "task": "Find the fish that live in both ponds, and then every kind of fish from either pond.",
  "hint": "For sets, & keeps what is in both and | keeps everything.",
  "quiz": [
   "What is {1, 2, 3} & {2, 3, 4}?",
   "{2, 3}",
   "{1, 2, 3, 4}",
   "{1, 4}"
  ],
  "bonus": "Find the fish that live only in the first pond, using a minus sign.",
  "code": "first = {\"perch\", \"trout\", \"carp\"}\nsecond = set(input(\"Fish in the second pond: \").split())\nboth = first & second\nevery = first | second\nprint(\"In both ponds:\", sorted(both))\nprint(\"Kinds of fish:\", len(every))",
  "start": "first = {\"perch\", \"trout\", \"carp\"}\nsecond = set(input(\"Fish in the second pond: \").split())\nboth = ___\nevery = ___\nprint(\"In both ponds:\", sorted(both))\nprint(\"Kinds of fish:\", len(every))",
  "tests": [
   {
    "input": [
     "carp trout eel"
    ],
    "output": "In both ponds: ['carp', 'trout']\nKinds of fish: 4"
   },
   {
    "input": [
     "pike"
    ],
    "output": "In both ponds: []\nKinds of fish: 4"
   },
   {
    "input": [
     "trout perch"
    ],
    "output": "In both ponds: ['perch', 'trout']\nKinds of fish: 3"
   }
  ]
 },
 {
  "id": 43,
  "name": "Two Dice",
  "unit": 5,
  "pic": 10,
  "category": "Simulations",
  "level": 2,
  "topic": "Count every pair",
  "desc": "Roll two dice in every possible way. Which totals are easy to get?",
  "task": "Write a function that counts the pairs with a given total.",
  "hint": "Each die has its own loop from 1 to 6. Compare their sum with the total you want.",
  "quiz": [
   "Which total can you make in only one way?",
   "12",
   "7",
   "6"
  ],
  "bonus": "Use three dice. There are 216 ways to roll them.",
  "code": "def ways(total):\n    count = 0\n    for a in range(1, 7):\n        for b in range(1, 7):\n            if a + b == total:\n                count += 1\n    return count\ngoal = int(input(\"Total (2-12): \"))\nprint(ways(goal), \"of 36 rolls make\", goal)\nfor total in range(2, 13):\n    print(str(total).rjust(2), \"*\" * ways(total))",
  "start": "def ways(total):\n    count = 0\n    for a in range(1, 7):\n        for b in range(1, 7):\n            if ___:\n                count += 1\n    ___\ngoal = int(input(\"Total (2-12): \"))\nprint(ways(goal), \"of 36 rolls make\", goal)\nfor total in range(2, 13):\n    print(str(total).rjust(2), \"*\" * ways(total))",
  "tests": [
   {
    "input": [
     "7"
    ],
    "output": "6 of 36 rolls make 7\n 2 *\n 3 **\n 4 ***\n 5 ****\n 6 *****\n 7 ******\n 8 *****\n 9 ****\n10 ***\n11 **\n12 *"
   },
   {
    "input": [
     "2"
    ],
    "output": "1 of 36 rolls make 2\n 2 *\n 3 **\n 4 ***\n 5 ****\n 6 *****\n 7 ******\n 8 *****\n 9 ****\n10 ***\n11 **\n12 *"
   },
   {
    "input": [
     "11"
    ],
    "output": "2 of 36 rolls make 11\n 2 *\n 3 **\n 4 ***\n 5 ****\n 6 *****\n 7 ******\n 8 *****\n 9 ****\n10 ***\n11 **\n12 *"
   }
  ]
 },
 {
  "id": 44,
  "name": "Same Birthday",
  "unit": 5,
  "pic": 2,
  "category": "Math",
  "level": 3,
  "topic": "Chance",
  "desc": "How likely is it that two people in a room share a birthday? The answer surprises most people.",
  "task": "Work out the chance that all birthdays are different. Everything else is a match.",
  "hint": "Person number n + 1 must miss n days that are already taken. All chances together make 1.",
  "quiz": [
   "The chance that all birthdays are different is 0.3. What is the chance of a match?",
   "0.7",
   "0.3",
   "1.3"
  ],
  "bonus": "Find the smallest room where the chance of a match is more than half.",
  "code": "def match_chance(people):\n    different = 1\n    for n in range(people):\n        different *= (365 - n) / 365\n    return 1 - different\npeople = int(input(\"People in the room: \"))\nchance = match_chance(people)\nprint(\"Chance of a shared birthday:\", round(chance * 100), \"percent\")",
  "start": "def match_chance(people):\n    different = 1\n    for n in range(people):\n        different *= ___\n    return ___\npeople = int(input(\"People in the room: \"))\nchance = match_chance(people)\nprint(\"Chance of a shared birthday:\", round(chance * 100), \"percent\")",
  "tests": [
   {
    "input": [
     "23"
    ],
    "output": "Chance of a shared birthday: 51 percent"
   },
   {
    "input": [
     "5"
    ],
    "output": "Chance of a shared birthday: 3 percent"
   },
   {
    "input": [
     "40"
    ],
    "output": "Chance of a shared birthday: 89 percent"
   }
  ]
 },
 {
  "id": 45,
  "name": "Glowing Digits",
  "unit": 5,
  "pic": 64,
  "category": "Art",
  "level": 2,
  "topic": "On and off",
  "desc": "Old clocks build every digit from seven glowing strokes. Draw one in the console.",
  "task": "The function returns the stroke when its light is on. Otherwise it returns a space.",
  "hint": "Each digit has a word that lists its lights. Check if the letter of the light is in it.",
  "quiz": [
   "Which digit uses all seven lights?",
   "8",
   "0",
   "9"
  ],
  "bonus": "Draw a two-digit number with the digits side by side.",
  "code": "lights = {\"0\": \"abcdef\", \"1\": \"bc\", \"2\": \"abged\", \"3\": \"abgcd\",\n          \"4\": \"fgbc\", \"5\": \"afgcd\", \"6\": \"afgedc\", \"7\": \"abc\",\n          \"8\": \"abcdefg\", \"9\": \"abcdfg\"}\non = lights[input(\"Digit: \")]\ndef glow(light, stroke):\n    if light in on:\n        return stroke\n    return \" \"\nprint(\"\", glow(\"a\", \"_\"))\nprint(glow(\"f\", \"|\") + glow(\"g\", \"_\") + glow(\"b\", \"|\"))\nprint(glow(\"e\", \"|\") + glow(\"d\", \"_\") + glow(\"c\", \"|\"))",
  "start": "lights = {\"0\": \"abcdef\", \"1\": \"bc\", \"2\": \"abged\", \"3\": \"abgcd\",\n          \"4\": \"fgbc\", \"5\": \"afgcd\", \"6\": \"afgedc\", \"7\": \"abc\",\n          \"8\": \"abcdefg\", \"9\": \"abcdfg\"}\non = lights[input(\"Digit: \")]\ndef glow(light, stroke):\n    if ___:\n        return stroke\n    return ___\nprint(\"\", glow(\"a\", \"_\"))\nprint(glow(\"f\", \"|\") + glow(\"g\", \"_\") + glow(\"b\", \"|\"))\nprint(glow(\"e\", \"|\") + glow(\"d\", \"_\") + glow(\"c\", \"|\"))",
  "tests": [
   {
    "input": [
     "8"
    ],
    "output": " _\n|_|\n|_|"
   },
   {
    "input": [
     "2"
    ],
    "output": " _\n _|\n|_"
   },
   {
    "input": [
     "7"
    ],
    "output": " _\n  |\n  |"
   }
  ]
 },
 {
  "id": 46,
  "name": "Bits for Chips",
  "unit": 5,
  "pic": 52,
  "category": "Math",
  "level": 2,
  "topic": "Number bases",
  "desc": "Computer chips count with only 0 and 1. Change an ordinary number into that code.",
  "task": "Halve the number again and again. Each remainder is the next bit, from right to left.",
  "hint": "number % 2 is the new bit. Put it in front of the bits you have.",
  "quiz": [
   "How is 6 written with bits?",
   "110",
   "101",
   "111"
  ],
  "bonus": "Write the function that changes bits back into an ordinary number.",
  "code": "def to_bits(number):\n    bits = \"\"\n    while number > 0:\n        bits = str(number % 2) + bits\n        number = number // 2\n    return bits\nn = int(input(\"Number (1-200): \"))\nprint(n, \"is\", to_bits(n))\nprint(\"Bits used:\", len(to_bits(n)))",
  "start": "def to_bits(number):\n    bits = \"\"\n    while number > 0:\n        bits = ___\n        number = ___\n    return bits\nn = int(input(\"Number (1-200): \"))\nprint(n, \"is\", to_bits(n))\nprint(\"Bits used:\", len(to_bits(n)))",
  "tests": [
   {
    "input": [
     "13"
    ],
    "output": "13 is 1101\nBits used: 4"
   },
   {
    "input": [
     "8"
    ],
    "output": "8 is 1000\nBits used: 4"
   },
   {
    "input": [
     "1"
    ],
    "output": "1 is 1\nBits used: 1"
   }
  ]
 },
 {
  "id": 47,
  "name": "Roman Calculator",
  "unit": 5,
  "pic": 24,
  "category": "Math",
  "level": 3,
  "topic": "Biggest first",
  "desc": "The Romans wrote numbers with letters. Build a calculator that speaks their language.",
  "task": "Go through the values from big to small. Use each one as often as it fits.",
  "hint": "After you write the letters, take their value away from the number.",
  "quiz": [
   "What is IX?",
   "9",
   "11",
   "4"
  ],
  "bonus": "Add two Roman numbers by changing them into ordinary numbers first.",
  "code": "values = [(1000, \"M\"), (900, \"CM\"), (500, \"D\"), (400, \"CD\"),\n          (100, \"C\"), (90, \"XC\"), (50, \"L\"), (40, \"XL\"),\n          (10, \"X\"), (9, \"IX\"), (5, \"V\"), (4, \"IV\"), (1, \"I\")]\ndef roman(number):\n    text = \"\"\n    for value, letters in values:\n        while number >= value:\n            text += letters\n            number -= value\n    return text\nprint(roman(int(input(\"Number (1-3000): \"))))",
  "start": "values = [(1000, \"M\"), (900, \"CM\"), (500, \"D\"), (400, \"CD\"),\n          (100, \"C\"), (90, \"XC\"), (50, \"L\"), (40, \"XL\"),\n          (10, \"X\"), (9, \"IX\"), (5, \"V\"), (4, \"IV\"), (1, \"I\")]\ndef roman(number):\n    text = \"\"\n    for value, letters in values:\n        while ___:\n            text += letters\n            ___\n    return text\nprint(roman(int(input(\"Number (1-3000): \"))))",
  "tests": [
   {
    "input": [
     "14"
    ],
    "output": "XIV"
   },
   {
    "input": [
     "49"
    ],
    "output": "XLIX"
   },
   {
    "input": [
     "2027"
    ],
    "output": "MMXXVII"
   }
  ]
 },
 {
  "id": 48,
  "name": "Anagram Detective",
  "unit": 5,
  "pic": 33,
  "category": "Words",
  "level": 2,
  "topic": "Sorted letters",
  "desc": "Two words are a match when they use exactly the same letters. Put the detective on the case.",
  "task": "Sort the letters of both words. Anagrams give the same result.",
  "hint": "sorted turns text into a list of letters from a to z.",
  "quiz": [
   "Which word is an anagram of \"stop\"?",
   "post",
   "step",
   "spots"
  ],
  "bonus": "Search a list of words for every anagram of the first one.",
  "code": "def same_letters(a, b):\n    return sorted(a) == sorted(b)\nfirst = input(\"First word: \").lower()\nsecond = input(\"Second word: \").lower()\nif same_letters(first, second):\n    print(\"Case closed. Same letters!\")\nelse:\n    print(\"No match.\")\n    print(\"Letters in only one word:\", sorted(set(first) ^ set(second)))",
  "start": "def same_letters(a, b):\n    return ___\nfirst = input(\"First word: \").lower()\nsecond = input(\"Second word: \").lower()\nif same_letters(first, second):\n    print(\"Case closed. Same letters!\")\nelse:\n    print(\"No match.\")\n    print(\"Letters in only one word:\", sorted(set(first) ^ set(second)))",
  "tests": [
   {
    "input": [
     "listen",
     "silent"
    ],
    "output": "Case closed. Same letters!"
   },
   {
    "input": [
     "dog",
     "god"
    ],
    "output": "Case closed. Same letters!"
   },
   {
    "input": [
     "tea",
     "team"
    ],
    "output": "No match.\nLetters in only one word: ['m']"
   }
  ]
 },
 {
  "id": 49,
  "name": "River Crossing",
  "unit": 5,
  "pic": 48,
  "category": "Games",
  "level": 3,
  "topic": "Check for danger",
  "desc": "A farmer must take a wolf, a goat and some hay across a river, one at a time. Left alone, the wolf eats the goat and the goat eats the hay. What goes first?",
  "task": "Take one thing out of the list. Then check if a dangerous pair is left behind.",
  "hint": "A pair is dangerous when both of its members are still on the bank.",
  "quiz": [
   "The farmer takes the hay first. What goes wrong?",
   "The wolf eats the goat",
   "The goat eats the hay",
   "Nothing"
  ],
  "bonus": "Plan all seven trips and let the program check each one.",
  "code": "def is_safe(bank):\n    for a, b in [(\"wolf\", \"goat\"), (\"goat\", \"hay\")]:\n        if a in bank and b in bank:\n            return False\n    return True\nbank = [\"wolf\", \"goat\", \"hay\"]\nfirst = input(\"Take first: \").lower()\nif first in bank:\n    bank.remove(first)\nprint(\"Left behind:\", bank)\nprint(\"Safe trip!\" if is_safe(bank) else \"Oh no! Something gets eaten.\")",
  "start": "def is_safe(bank):\n    for a, b in [(\"wolf\", \"goat\"), (\"goat\", \"hay\")]:\n        if ___:\n            return False\n    return True\nbank = [\"wolf\", \"goat\", \"hay\"]\nfirst = input(\"Take first: \").lower()\nif first in bank:\n    ___\nprint(\"Left behind:\", bank)\nprint(\"Safe trip!\" if is_safe(bank) else \"Oh no! Something gets eaten.\")",
  "tests": [
   {
    "input": [
     "goat"
    ],
    "output": "Left behind: ['wolf', 'hay']\nSafe trip!"
   },
   {
    "input": [
     "wolf"
    ],
    "output": "Left behind: ['goat', 'hay']\nOh no! Something gets eaten."
   },
   {
    "input": [
     "hay"
    ],
    "output": "Left behind: ['wolf', 'goat']\nOh no! Something gets eaten."
   }
  ]
 },
 {
  "id": 50,
  "name": "Ring Tower",
  "unit": 5,
  "pic": 77,
  "category": "Games",
  "level": 3,
  "topic": "A function that calls itself",
  "desc": "Move a tower of rings from peg A to peg C. Move one ring at a time and never put a big ring on a small one.",
  "task": "Park the smaller tower on the spare peg, move the big ring, then bring the smaller tower over.",
  "hint": "The second small tower starts on the spare peg and ends on the goal. Count each ring you move.",
  "quiz": [
   "How many moves do 2 rings need?",
   "3",
   "2",
   "4"
  ],
  "bonus": "Find out how the number of moves grows with each extra ring.",
  "code": "def tower(rings, start, goal, spare):\n    if rings == 0:\n        return 0\n    moves = tower(rings - 1, start, spare, goal)\n    print(\"Ring\", rings, \":\", start, \"->\", goal)\n    return moves + 1 + tower(rings - 1, spare, goal, start)\nrings = int(input(\"Rings (1-5): \"))\nprint(\"Moves:\", tower(rings, \"A\", \"C\", \"B\"))",
  "start": "def tower(rings, start, goal, spare):\n    if rings == 0:\n        return 0\n    moves = tower(rings - 1, start, spare, goal)\n    print(\"Ring\", rings, \":\", start, \"->\", goal)\n    return moves + 1 + ___\nrings = int(input(\"Rings (1-5): \"))\nprint(\"Moves:\", tower(rings, \"A\", \"C\", \"B\"))",
  "tests": [
   {
    "input": [
     "3"
    ],
    "output": "Ring 1 : A -> C\nRing 2 : A -> B\nRing 1 : C -> B\nRing 3 : A -> C\nRing 1 : B -> A\nRing 2 : B -> C\nRing 1 : A -> C\nMoves: 7"
   },
   {
    "input": [
     "1"
    ],
    "output": "Ring 1 : A -> C\nMoves: 1"
   },
   {
    "input": [
     "2"
    ],
    "output": "Ring 1 : A -> B\nRing 2 : A -> C\nRing 1 : B -> C\nMoves: 3"
   }
  ]
 },
 {
  "id": 51,
  "name": "Footprint Trail",
  "unit": 6,
  "pic": 38,
  "category": "Games",
  "level": 2,
  "topic": "Steps on a map",
  "desc": "Follow footprints across a field. N, E, S and W stand for one step north, east, south or west.",
  "task": "Change your place for every letter. Then work out the shortest walk back to the start.",
  "hint": "Look up the letter in the dictionary. Distance has no minus sign, so use abs for both parts.",
  "quiz": [
   "You walk N, N and S. How far from the start are you?",
   "1 step",
   "3 steps",
   "2 steps"
  ],
  "bonus": "Add a letter that takes two steps at once.",
  "code": "ways = {\"N\": (0, 1), \"E\": (1, 0), \"S\": (0, -1), \"W\": (-1, 0)}\nx = 0\ny = 0\nfor letter in input(\"Trail: \").upper():\n    across, up = ways[letter]\n    x += across\n    y += up\nprint(\"You are at\", x, y)\nprint(\"Shortest way home:\", abs(x) + abs(y), \"steps\")",
  "start": "ways = {\"N\": (0, 1), \"E\": (1, 0), \"S\": (0, -1), \"W\": (-1, 0)}\nx = 0\ny = 0\nfor letter in input(\"Trail: \").upper():\n    across, up = ___\n    x += across\n    y += up\nprint(\"You are at\", x, y)\nprint(\"Shortest way home:\", ___, \"steps\")",
  "tests": [
   {
    "input": [
     "NNEE"
    ],
    "output": "You are at 2 2\nShortest way home: 4 steps"
   },
   {
    "input": [
     "NESW"
    ],
    "output": "You are at 0 0\nShortest way home: 0 steps"
   },
   {
    "input": [
     "WWWS"
    ],
    "output": "You are at -3 -1\nShortest way home: 4 steps"
   }
  ]
 },
 {
  "id": 52,
  "name": "Hedge Maze",
  "unit": 6,
  "pic": 44,
  "category": "Games",
  "level": 2,
  "topic": "Read a map",
  "desc": "Find the way out of the hedge maze. A # is a hedge and the X is the exit. You start at the top left corner of the path.",
  "task": "Look at the next square before you step. Stay where you are if it is a hedge.",
  "hint": "The map is a list of rows. Use the row first and the column second.",
  "quiz": [
   "Which part of field[2][4] picks the row?",
   "The 2",
   "The 4",
   "Both of them"
  ],
  "bonus": "Draw your own maze. Keep a hedge all the way around.",
  "code": "field = [\"#######\",\n         \"#.#...#\",\n         \"#.#.#.#\",\n         \"#...#X#\",\n         \"#######\"]\nways = {\"U\": (-1, 0), \"D\": (1, 0), \"L\": (0, -1), \"R\": (0, 1)}\nrow, column = 1, 1\nfor letter in input(\"Moves (U D L R): \").upper():\n    down, across = ways[letter]\n    if field[row + down][column + across] != \"#\":\n        row += down\n        column += across\nprint(\"You are in row\", row, \"column\", column)\nprint(\"You are out!\" if field[row][column] == \"X\" else \"Still in the maze.\")",
  "start": "field = [\"#######\",\n         \"#.#...#\",\n         \"#.#.#.#\",\n         \"#...#X#\",\n         \"#######\"]\nways = {\"U\": (-1, 0), \"D\": (1, 0), \"L\": (0, -1), \"R\": (0, 1)}\nrow, column = 1, 1\nfor letter in input(\"Moves (U D L R): \").upper():\n    down, across = ways[letter]\n    if ___:\n        row += down\n        column += across\nprint(\"You are in row\", row, \"column\", column)\nprint(\"You are out!\" if field[row][column] == \"X\" else \"Still in the maze.\")",
  "tests": [
   {
    "input": [
     "DDRRUURRDD"
    ],
    "output": "You are in row 3 column 5\nYou are out!"
   },
   {
    "input": [
     "RRDD"
    ],
    "output": "You are in row 3 column 1\nStill in the maze."
   },
   {
    "input": [
     "DDRR"
    ],
    "output": "You are in row 3 column 3\nStill in the maze."
   }
  ]
 },
 {
  "id": 53,
  "name": "Three in a Row",
  "unit": 6,
  "pic": 76,
  "category": "Games",
  "level": 2,
  "topic": "Winning lines",
  "desc": "It is your turn and you play X. One square wins the game at once. The free squares show their numbers.",
  "task": "Check every winning line. All three squares on it must be X.",
  "hint": "all_x starts as True and turns False when one square on the line is not X.",
  "quiz": [
   "How many lines can win in this game?",
   "8",
   "9",
   "6"
  ],
  "bonus": "Let O answer with the first free square.",
  "code": "board = [\"X\", \"O\", \"3\",\n         \"O\", \"X\", \"6\",\n         \"7\", \"8\", \"9\"]\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6),\n         (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\nfor start in (0, 3, 6):\n    print(\" \".join(board[start:start + 3]))\nmove = int(input(\"Your square: \"))\nboard[move - 1] = \"X\"\nwon = False\nfor line in lines:\n    all_x = True\n    for spot in line:\n        if board[spot] != \"X\":\n            all_x = False\n    if all_x:\n        won = True\nprint(\"Three in a row!\" if won else \"No line yet.\")",
  "start": "board = [\"X\", \"O\", \"3\",\n         \"O\", \"X\", \"6\",\n         \"7\", \"8\", \"9\"]\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6),\n         (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\nfor start in (0, 3, 6):\n    print(\" \".join(board[start:start + 3]))\nmove = int(input(\"Your square: \"))\n___ = \"X\"\nwon = False\nfor line in lines:\n    all_x = True\n    for spot in line:\n        if ___:\n            all_x = False\n    if all_x:\n        won = True\nprint(\"Three in a row!\" if won else \"No line yet.\")",
  "tests": [
   {
    "input": [
     "9"
    ],
    "output": "X O 3\nO X 6\n7 8 9\nThree in a row!"
   },
   {
    "input": [
     "3"
    ],
    "output": "X O 3\nO X 6\n7 8 9\nNo line yet."
   },
   {
    "input": [
     "8"
    ],
    "output": "X O 3\nO X 6\n7 8 9\nNo line yet."
   }
  ]
 },
 {
  "id": 54,
  "name": "Sudoku Helper",
  "unit": 6,
  "pic": 73,
  "category": "Games",
  "level": 3,
  "topic": "What is missing?",
  "desc": "Small sudoku uses the digits 1 to 4. A digit may appear once in each row, each column and each 2 by 2 box. A 0 is an empty square.",
  "task": "Collect the digits that the square can see. The digits that are left are the ones you may write.",
  "hint": "A digit is allowed when it is not in seen.",
  "quiz": [
   "A square sees 1, 2 and 4. Which digit goes there?",
   "3",
   "4",
   "0"
  ],
  "bonus": "Fill in every square that has only one possible digit.",
  "code": "grid = [[1, 0, 0, 4],\n        [3, 0, 1, 0],\n        [0, 1, 0, 0],\n        [0, 0, 2, 1]]\nrow = int(input(\"Row (0-3): \"))\ncolumn = int(input(\"Column (0-3): \"))\nseen = set(grid[row])\nfor r in range(4):\n    for c in range(4):\n        same_box = r // 2 == row // 2 and c // 2 == column // 2\n        if c == column or same_box:\n            seen.add(grid[r][c])\noptions = []\nfor digit in range(1, 5):\n    if digit not in seen:\n        options.append(digit)\nprint(\"You may write:\", options)",
  "start": "grid = [[1, 0, 0, 4],\n        [3, 0, 1, 0],\n        [0, 1, 0, 0],\n        [0, 0, 2, 1]]\nrow = int(input(\"Row (0-3): \"))\ncolumn = int(input(\"Column (0-3): \"))\nseen = set(grid[row])\nfor r in range(4):\n    for c in range(4):\n        same_box = r // 2 == row // 2 and c // 2 == column // 2\n        if ___ or same_box:\n            seen.add(grid[r][c])\noptions = []\nfor digit in range(1, 5):\n    if ___:\n        options.append(digit)\nprint(\"You may write:\", options)",
  "tests": [
   {
    "input": [
     "0",
     "2"
    ],
    "output": "You may write: [3]"
   },
   {
    "input": [
     "1",
     "1"
    ],
    "output": "You may write: [2, 4]"
   },
   {
    "input": [
     "3",
     "0"
    ],
    "output": "You may write: [4]"
   }
  ]
 },
 {
  "id": 55,
  "name": "Card Sorter",
  "unit": 6,
  "pic": 4,
  "category": "Simulations",
  "level": 2,
  "topic": "Swap neighbours",
  "desc": "Put a row of cards in order by only swapping neighbours. Watch the biggest card move to the end.",
  "task": "Compare each card with the next one. Swap them when the left card is bigger.",
  "hint": "Python can swap two items on one line: the right side is read first.",
  "quiz": [
   "After the first round, where is the biggest card?",
   "At the end",
   "At the start",
   "In the middle"
  ],
  "bonus": "Stop as soon as a whole round has no swaps.",
  "code": "cards = [int(n) for n in input(\"Cards: \").split()]\nswaps = 0\nfor last in range(len(cards) - 1, 0, -1):\n    for i in range(last):\n        if cards[i] > cards[i + 1]:\n            cards[i], cards[i + 1] = cards[i + 1], cards[i]\n            swaps += 1\n    print(cards)\nprint(\"Swaps:\", swaps)",
  "start": "cards = [int(n) for n in input(\"Cards: \").split()]\nswaps = 0\nfor last in range(len(cards) - 1, 0, -1):\n    for i in range(last):\n        if ___:\n            cards[i], cards[i + 1] = ___\n            swaps += 1\n    print(cards)\nprint(\"Swaps:\", swaps)",
  "tests": [
   {
    "input": [
     "5 2 4 1"
    ],
    "output": "[2, 4, 1, 5]\n[2, 1, 4, 5]\n[1, 2, 4, 5]\nSwaps: 5"
   },
   {
    "input": [
     "1 2 3"
    ],
    "output": "[1, 2, 3]\n[1, 2, 3]\nSwaps: 0"
   },
   {
    "input": [
     "9 8 7 6 5"
    ],
    "output": "[8, 7, 6, 5, 9]\n[7, 6, 5, 8, 9]\n[6, 5, 7, 8, 9]\n[5, 6, 7, 8, 9]\nSwaps: 10"
   }
  ]
 },
 {
  "id": 56,
  "name": "Two Buckets",
  "unit": 6,
  "pic": 81,
  "category": "Games",
  "level": 3,
  "topic": "Pour and measure",
  "desc": "You have a 7 litre bucket and a 4 litre bucket, and you need exactly 2 litres. Each A fills the small bucket. Each B pours it into the big one, which is emptied when it is full.",
  "task": "Pour only as much as the big bucket still has room for.",
  "hint": "The pour is the smaller of two amounts: the water in the small bucket and the free space in the big one.",
  "quiz": [
   "The big bucket holds 4 of its 7 litres. How much more fits?",
   "3 litres",
   "4 litres",
   "7 litres"
  ],
  "bonus": "Try buckets of 5 and 3 litres and measure 1 litre.",
  "code": "small = 0\nbig = 0\nfor move in input(\"Moves (A and B): \").upper():\n    if move == \"A\":\n        small = 4\n    else:\n        pour = min(small, 7 - big)\n        small -= pour\n        big += pour\n        if big == 7:\n            big = 0\n    print(move, \"small\", small, \"big\", big)\nprint(\"Two litres!\" if 2 in (small, big) else \"Not 2 litres yet.\")",
  "start": "small = 0\nbig = 0\nfor move in input(\"Moves (A and B): \").upper():\n    if move == \"A\":\n        small = 4\n    else:\n        pour = ___\n        small -= pour\n        big += pour\n        if big == 7:\n            big = 0\n    print(move, \"small\", small, \"big\", big)\nprint(\"Two litres!\" if 2 in (small, big) else \"Not 2 litres yet.\")",
  "tests": [
   {
    "input": [
     "ABABBABAB"
    ],
    "output": "A small 4 big 0\nB small 0 big 4\nA small 4 big 4\nB small 1 big 0\nB small 0 big 1\nA small 4 big 1\nB small 0 big 5\nA small 4 big 5\nB small 2 big 0\nTwo litres!"
   },
   {
    "input": [
     "BAB"
    ],
    "output": "B small 0 big 0\nA small 4 big 0\nB small 0 big 4\nNot 2 litres yet."
   },
   {
    "input": [
     "ABAB"
    ],
    "output": "A small 4 big 0\nB small 0 big 4\nA small 4 big 4\nB small 1 big 0\nNot 2 litres yet."
   }
  ]
 },
 {
  "id": 57,
  "name": "Forest Watch",
  "unit": 6,
  "pic": 29,
  "category": "Simulations",
  "level": 2,
  "topic": "Look next door",
  "desc": "T is a tree, * is a tree on fire and a dot is bare ground. A gap in the trees can save the forest.",
  "task": "A tree catches fire when the tree next to it was burning one step before. Build each new row from the old one.",
  "hint": "The slice from i - 1 to i + 2 holds a square and both of its neighbours.",
  "quiz": [
   "Why does the fire stop at a dot?",
   "There is no tree to burn",
   "The wind turns",
   "The loop ends"
  ],
  "bonus": "Plant your own row. Where would you leave a gap?",
  "code": "forest = \"TT*TTT.TTT\"\nprint(forest)\nsteps = int(input(\"Steps: \"))\nfor step in range(steps):\n    after = \"\"\n    for i in range(len(forest)):\n        near = forest[max(0, i - 1):i + 2]\n        if forest[i] == \"*\":\n            after += \".\"\n        elif forest[i] == \"T\" and \"*\" in near:\n            after += \"*\"\n        else:\n            after += forest[i]\n    forest = after\n    print(forest)\nprint(\"Trees left:\", forest.count(\"T\"))",
  "start": "forest = \"TT*TTT.TTT\"\nprint(forest)\nsteps = int(input(\"Steps: \"))\nfor step in range(steps):\n    after = \"\"\n    for i in range(len(forest)):\n        near = forest[max(0, i - 1):i + 2]\n        if forest[i] == \"*\":\n            after += \".\"\n        elif ___:\n            after += \"*\"\n        else:\n            after += forest[i]\n    forest = ___\n    print(forest)\nprint(\"Trees left:\", forest.count(\"T\"))",
  "tests": [
   {
    "input": [
     "2"
    ],
    "output": "TT*TTT.TTT\nT*.*TT.TTT\n*...*T.TTT\nTrees left: 4"
   },
   {
    "input": [
     "1"
    ],
    "output": "TT*TTT.TTT\nT*.*TT.TTT\nTrees left: 6"
   },
   {
    "input": [
     "5"
    ],
    "output": "TT*TTT.TTT\nT*.*TT.TTT\n*...*T.TTT\n.....*.TTT\n.......TTT\n.......TTT\nTrees left: 3"
   }
  ]
 },
 {
  "id": 58,
  "name": "Spilled Paint",
  "unit": 6,
  "pic": 47,
  "category": "Art",
  "level": 3,
  "topic": "Spread to neighbours",
  "desc": "Tip a pot of paint onto the top left square. It spreads to every touching square of the same colour.",
  "task": "Keep a list of squares to visit. Paint a square, then add its four neighbours to the list.",
  "hint": "Only paint a square that still has the old colour. Otherwise the list would never be empty.",
  "quiz": [
   "Which squares can the paint reach?",
   "Touching squares of the same colour",
   "Every square",
   "Only the top row"
  ],
  "bonus": "Let the player choose where the paint lands.",
  "code": "picture = [list(\"rrgg\"), list(\"grrg\"), list(\"ggrb\"), list(\"rgrr\")]\nnew = input(\"Paint (r, g, b or y): \").lower()\nold = picture[0][0]\nvisit = [(0, 0)]\npainted = 0\nwhile visit and new != old:\n    row, column = visit.pop()\n    if 0 <= row < 4 and 0 <= column < 4:\n        if picture[row][column] == old:\n            picture[row][column] = new\n            painted += 1\n            for down, across in [(0, 1), (1, 0), (0, -1), (-1, 0)]:\n                visit.append((row + down, column + across))\nfor line in picture:\n    print(\"\".join(line))\nprint(\"Squares painted:\", painted)",
  "start": "picture = [list(\"rrgg\"), list(\"grrg\"), list(\"ggrb\"), list(\"rgrr\")]\nnew = input(\"Paint (r, g, b or y): \").lower()\nold = picture[0][0]\nvisit = [(0, 0)]\npainted = 0\nwhile visit and new != old:\n    row, column = visit.pop()\n    if 0 <= row < 4 and 0 <= column < 4:\n        if ___:\n            picture[row][column] = new\n            painted += 1\n            for down, across in [(0, 1), (1, 0), (0, -1), (-1, 0)]:\n                ___\nfor line in picture:\n    print(\"\".join(line))\nprint(\"Squares painted:\", painted)",
  "tests": [
   {
    "input": [
     "b"
    ],
    "output": "bbgg\ngbbg\nggbb\nrgbb\nSquares painted: 7"
   },
   {
    "input": [
     "y"
    ],
    "output": "yygg\ngyyg\nggyb\nrgyy\nSquares painted: 7"
   },
   {
    "input": [
     "g"
    ],
    "output": "gggg\ngggg\ngggb\nrggg\nSquares painted: 7"
   }
  ]
 },
 {
  "id": 59,
  "name": "Curious Ant",
  "unit": 6,
  "pic": 39,
  "category": "Simulations",
  "level": 3,
  "topic": "Turn and flip",
  "desc": "This ant follows two rules. On a white square it turns right, and on a black square it turns left. Then it flips the colour and walks one step.",
  "task": "Keep the direction between 0 and 3, and flip the square before the ant moves on.",
  "hint": "Turning right adds 1 to the direction and turning left takes 1 away. % 4 wraps it around.",
  "quiz": [
   "The ant looks north and stands on white. Where does it look next?",
   "East",
   "West",
   "South"
  ],
  "bonus": "Let it walk 11,000 steps on a computer with Python and draw the black squares.",
  "code": "black = set()\nways = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nx = 0\ny = 0\nfacing = 0\nfor step in range(int(input(\"Steps: \"))):\n    if (x, y) in black:\n        facing = (facing - 1) % 4\n        black.remove((x, y))\n    else:\n        facing = (facing + 1) % 4\n        black.add((x, y))\n    x += ways[facing][0]\n    y += ways[facing][1]\nprint(\"The ant is at\", x, y)\nprint(\"Black squares:\", len(black))",
  "start": "black = set()\nways = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nx = 0\ny = 0\nfacing = 0\nfor step in range(int(input(\"Steps: \"))):\n    if (x, y) in black:\n        facing = ___\n        black.remove((x, y))\n    else:\n        facing = ___\n        black.add((x, y))\n    x += ways[facing][0]\n    y += ways[facing][1]\nprint(\"The ant is at\", x, y)\nprint(\"Black squares:\", len(black))",
  "tests": [
   {
    "input": [
     "6"
    ],
    "output": "The ant is at -1 1\nBlack squares: 4"
   },
   {
    "input": [
     "1"
    ],
    "output": "The ant is at 1 0\nBlack squares: 1"
   },
   {
    "input": [
     "20"
    ],
    "output": "The ant is at -2 -2\nBlack squares: 6"
   }
  ]
 },
 {
  "id": 60,
  "name": "Cell Garden",
  "unit": 6,
  "pic": 20,
  "category": "Simulations",
  "level": 3,
  "topic": "Count neighbours",
  "desc": "Each glowing cell looks at the eight squares around it. With two or three neighbours it lives on. An empty square with exactly three neighbours lights up.",
  "task": "Count the neighbours for every square, then use the two rules to build the next garden.",
  "hint": "Three neighbours always give a living cell. Two are enough only if the cell is alive already.",
  "quiz": [
   "A living cell has one neighbour. What happens?",
   "It goes dark",
   "It lives on",
   "It makes a new cell"
  ],
  "bonus": "Start with your own pattern. Can you find one that never changes?",
  "code": "garden = [\"......\",\n          \"..o...\",\n          \"...o..\",\n          \".ooo..\",\n          \"......\",\n          \"......\"]\ndef neighbours(row, column):\n    count = 0\n    for r in range(row - 1, row + 2):\n        for c in range(column - 1, column + 2):\n            inside = 0 <= r < 6 and 0 <= c < 6\n            if inside and (r, c) != (row, column) and garden[r][c] == \"o\":\n                count += 1\n    return count\nfor step in range(int(input(\"Steps (1-4): \"))):\n    new = []\n    for row in range(6):\n        line = \"\"\n        for column in range(6):\n            n = neighbours(row, column)\n            alive = n == 3 or n == 2 and garden[row][column] == \"o\"\n            line += \"o\" if alive else \".\"\n        new.append(line)\n    garden = new\nfor line in garden:\n    print(line)",
  "start": "garden = [\"......\",\n          \"..o...\",\n          \"...o..\",\n          \".ooo..\",\n          \"......\",\n          \"......\"]\ndef neighbours(row, column):\n    count = 0\n    for r in range(row - 1, row + 2):\n        for c in range(column - 1, column + 2):\n            inside = 0 <= r < 6 and 0 <= c < 6\n            if inside and ___ and garden[r][c] == \"o\":\n                count += 1\n    return count\nfor step in range(int(input(\"Steps (1-4): \"))):\n    new = []\n    for row in range(6):\n        line = \"\"\n        for column in range(6):\n            n = neighbours(row, column)\n            alive = ___\n            line += \"o\" if alive else \".\"\n        new.append(line)\n    garden = new\nfor line in garden:\n    print(line)",
  "tests": [
   {
    "input": [
     "1"
    ],
    "output": "......\n......\n.o.o..\n..oo..\n..o...\n......"
   },
   {
    "input": [
     "2"
    ],
    "output": "......\n......\n...o..\n.o.o..\n..oo..\n......"
   },
   {
    "input": [
     "4"
    ],
    "output": "......\n......\n...o..\n....o.\n..ooo.\n......"
   }
  ]
 }
];
