/* Sky Islands: the skills, grouped as the Australian Curriculum v9.0 groups Year 1 maths.
   The app reads this, and build.mjs makes search pages from it.

   A topic has the teacher's notes: hands (a real activity first), ask (a question that shows thinking),
   watch (the usual mistake), help (if stuck), stretch (if flying).
   A skill is one line:  id | page address | name | picture | what the child can do | what Tiko says

   The content descriptions below are quoted from ACARA's Mathematics F-6 curriculum content.
   © Australian Curriculum, Assessment and Reporting Authority (ACARA), licensed CC BY 4.0.
   ACARA does not endorse this app. */
window.SKY = (() => {
  const CODES = {
    AC9M1N01: "recognise, represent and order numbers to at least 120 using physical and virtual materials, numerals, number lines and charts",
    AC9M1N02: "partition one- and two-digit numbers in different ways using physical and virtual materials, including partitioning two-digit numbers into tens and ones",
    AC9M1N03: "quantify sets of objects, to at least 120, by partitioning collections into equal groups using number knowledge and skip counting",
    AC9M1N04: "add and subtract numbers within 20, using physical and virtual materials, part-part-whole knowledge to 10 and a variety of calculation strategies",
    AC9M1N05: "use mathematical modelling to solve practical problems involving additive situations, including simple money transactions; represent the situations with diagrams, physical and virtual materials, and use calculation strategies to solve the problem",
    AC9M1N06: "use mathematical modelling to solve practical problems involving equal sharing and grouping; represent the situations with diagrams, physical and virtual materials, and use calculation strategies to solve the problem",
    AC9M1A01: "recognise, continue and create pattern sequences, with numbers, symbols, shapes and objects, formed by skip counting, initially by twos, fives and tens",
    AC9M1A02: "recognise, continue and create repeating patterns with numbers, symbols, shapes and objects, identifying the repeating unit",
    AC9M1M01: "compare directly and indirectly and order objects and events using attributes of length, mass, capacity and duration, communicating reasoning",
    AC9M1M02: "measure the length of shapes and objects using informal units, recognising that units need to be uniform and used end-to-end",
    AC9M1M03: "describe the duration and sequence of events using years, months, weeks, days and hours",
    AC9M1SP01: "make, compare and classify familiar shapes; recognise familiar shapes and objects in the environment, identifying the similarities and differences between them",
    AC9M1SP02: "give and follow directions to move people and objects to different locations within a space",
    AC9M1ST01: "acquire and record data for categorical variables in various ways including using digital tools, objects, images, drawings, lists, tally marks and symbols",
    AC9M1ST02: "represent collected data for a categorical variable using one-to-one displays and digital tools where appropriate; compare the data using frequencies and discuss the findings"
  };

  const T = (id, letter, slug, name, icon, top, side, codes, hands, ask, watch, help, stretch) => ({ id, letter, slug, name, icon, top, side, codes, hands, ask, watch, help, stretch });
  const ISLANDS = [
    T("num", "A", "numbers-to-120", "Numbers to 120", "🔢", "#8EE06F", "#B9824F", ["AC9M1N01"],
      "Peg number cards on a washing line, then take one away and ask which is missing.", "How do you know 61 is not 16?",
      "Hearing sixteen as sixty, or writing 1007 for one hundred and seven.", "Stay below 30 and point along a number strip.", "Count backwards across 100, or place numbers on an empty number line."),
    T("place", "B", "tens-ones-and-partitioning", "Tens, ones and parts", "🧱", "#C9B3FF", "#7D64B8", ["AC9M1N02"],
      "Bundle straws in tens and build the same number in more than one way.", "Can you make 35 another way?",
      "Thinking there is only one way to split a number, or swapping tens and ones.", "Split numbers to 10 with counters in two hands.", "Find every way to make 42 with tens and ones."),
    T("skip", "C", "skip-counting-and-groups", "Skip counting and groups", "🦘", "#FFD85C", "#B8702F", ["AC9M1N03", "AC9M1A01"],
      "Tip out a jar of objects and ask for the fastest way to count them.", "Why is counting in tens quicker than counting in ones?",
      "Slipping back to ones, or counting loose items as whole groups.", "Make the groups physically before counting them.", "Count in fives from 3, or backwards in twos."),
    T("add", "D", "addition-to-20", "Addition to 20", "🍎", "#A5E56B", "#9C6B45", ["AC9M1N04"],
      "Use two ten frames: fill the first before starting the second.", "Which strategy did you use? Is there a quicker one?",
      "Counting all from one every time, or reading = as 'the answer comes next'.", "Stay within 10 with objects and a part-part-whole mat.", "Balance two number sentences, such as 8 + 6 = 9 + ?."),
    T("sub", "E", "subtraction-to-20", "Subtraction to 20", "🐸", "#6FE0C4", "#3F8E86", ["AC9M1N04"],
      "Act take-away stories on a floor number line, then compare two towers for difference.", "Is it quicker to count back or count up?",
      "Counting the starting number as the first jump, or taking the smaller digit from the bigger.", "Remove real objects and hide them.", "Find the missing start: ? − 6 = 9."),
    T("money", "F", "problems-and-money", "Problems and money", "🛒", "#FF9DBE", "#A8506E", ["AC9M1N05"],
      "Run a class shop with whole-dollar price tags and play money.", "What is the story asking? Show it with objects.",
      "Adding every number in the story, or counting coins instead of their value.", "Act the story out before writing anything.", "Two-step shop problems, or paying with the fewest coins and notes."),
    T("share", "G", "sharing-and-grouping", "Sharing and grouping", "🍪", "#FFB380", "#A5603F", ["AC9M1N06"],
      "Deal cards or counters one at a time to players, then check each has the same.", "How can you tell it is fair without counting everything?",
      "Giving unequal shares, or mixing up the number of groups with the number in each.", "Share between two only, one for you and one for me.", "Share with some left over and decide what to do with them."),
    T("pattern", "H", "patterns", "Patterns", "🎨", "#86D9F2", "#5C7FA8", ["AC9M1A01", "AC9M1A02"],
      "Clap, tap and stamp a pattern, then build it with blocks.", "What is the smallest part that repeats?",
      "Copying only the last item instead of the repeating unit.", "Two colours, built with the child's hands.", "Predict the 20th item without building it."),
    T("measure", "I", "length-mass-and-capacity", "Length, mass and capacity", "📏", "#7FD68C", "#6E5A3C", ["AC9M1M01", "AC9M1M02"],
      "Measure the same desk with pop sticks and pencils, and pour water between containers.", "Why did we get two different numbers?",
      "Leaving gaps or overlaps, or believing bigger always means heavier.", "Compare two things directly before using units.", "Compare indirectly with a piece of string, and reason through three objects."),
    T("time", "J", "time-days-and-months", "Time, days and months", "📅", "#FFE08A", "#B98A2F", ["AC9M1M03"],
      "Build a class timeline of one day, then a wheel of the months.", "Would that take an hour, a day or a week?",
      "Mixing up yesterday and tomorrow, or thinking the months stop at December.", "Sing the days of the week and point to today.", "Work out the day 10 days from now."),
    T("shape", "K", "shapes-and-objects", "Shapes and objects", "🔷", "#9FD0FF", "#4F79B8", ["AC9M1SP01"],
      "A feely bag: describe a shape by touch so others can name it.", "What is the same about these? What is different?",
      "Not knowing a shape once it is turned or stretched.", "Sort real shapes into two hoops.", "Name the rule of a mystery group."),
    T("move", "L", "position-and-directions", "Position and directions", "🧭", "#B8E986", "#6A8F3C", ["AC9M1SP02"],
      "One child is the robot and follows another child's instructions.", "Can you say the same journey another way?",
      "Swapping left and right, or moving more steps than asked.", "Put a sticker on the right hand.", "Write the instructions for a path with obstacles."),
    T("data", "M", "data-and-graphs", "Data and graphs", "📊", "#FFC1E3", "#A65C8C", ["AC9M1ST01", "AC9M1ST02"],
      "Survey the class with sticky notes and line them up into a graph.", "What does the graph tell us? What does it not tell us?",
      "Unequal spacing in a picture graph, or naming a category when asked for a number.", "Count one category at a time and write the number beside it.", "Collect, tally and graph a question of their own."),
    T("extend", "N", "extension-beyond-year-1", "Beyond Year 1", "🚀", "#D5C4FF", "#6B55A8", [],
      "Fold paper into halves and quarters, and set paper-plate clocks.", "How do you know the parts are equal?",
      "Calling any two pieces halves.", "Come back to this later in the year.", "Ready for Year 2 work.")
  ];

  const LIST = {
    num: `count|counting-to-120|Count collections|🐠|Count up to 120 objects, using groups of ten for big collections.|Count the full tens first, then the ones.
numwords|number-names|Number names|🔤|Read and match number names and numerals to 120.|Say the number, then write what you hear.
teenty|teen-or-ty-numbers|Teen or ty?|👂|Tell apart numbers that sound alike, such as 16 and 60.|Listen to the end of the word: teen or ty.
neighbours|before-after-between|Before, after and between|🐾|Say the numbers before, after and between, to 120.|After is more. Before is less.
order|ordering-numbers|Order numbers|📶|Put numbers to 120 in order, both ways.|Find the smallest, then the smallest of the rest.
compare|greater-than-less-than|Greater than, less than|🐊|Compare numbers using >, < and =.|The wide end of the sign faces the bigger number.
moreless|more-fewer-and-equal|More, fewer, equal|⚖️|Compare two collections and make them equal.|Match them in pairs and look at what is left over.
numline|number-lines|Number lines|📍|Place numbers on number lines, counting in ones and bigger steps.|Look at the labels and work out what each step is worth.
chart|hundred-chart|The hundred chart|🔲|Find hidden numbers using one more and ten more.|Across is one more. Down is ten more.
ordinal|ordinal-numbers|1st, 2nd, 3rd|🥇|Use ordinal numbers to describe places in a line.|Check which end you start from.`,
    place: `tenframe|teen-numbers-ten-frames|Ten frames|🔟|See teen numbers as one ten and some more.|A full frame is ten.
bonds|number-bonds|Number bonds|🔗|Split numbers into parts and find a missing part.|The parts join to make the whole.
make10|friends-of-ten|Friends of ten|🤝|Know the pairs that make 10, and use them to reach the next ten.|Look for the friend that fills the ten.
place|build-tens-and-ones|Build tens and ones|🏗️|Build two-digit numbers with tens and ones.|Ten ones make one ten.
digits|place-value-digits|What is each digit worth?|🕵️|Say what each digit in a two-digit number is worth.|The first digit counts tens.
partition|partition-numbers|Split numbers many ways|✂️|Partition two-digit numbers in different ways.|The same number can be split in lots of ways.
expanded|tens-plus-ones|Tens plus ones|➕|Join and split numbers as tens plus ones.|Put the tens in the tens place and the ones in the ones place.`,
    skip: `by2|skip-count-by-2|Count by 2s|👟|Skip count in twos, forwards and backwards.|Jump two each time.
by5|skip-count-by-5|Count by 5s|🖐️|Skip count in fives, from zero and from other numbers.|Every jump is five.
by10|skip-count-by-10|Count by 10s|🔟|Skip count in tens from any number.|Only the tens change.
bags|counting-in-groups|Count in groups|🛍️|Count a collection made of equal groups and some loose ones.|Count the groups first, then the loose ones.
howmanygroups|how-many-groups|How many groups?|📦|Work out how many full groups can be made.|Keep taking a whole group until you cannot.
coinskip|counting-australian-coins|Count coins|🪙|Skip count to total Australian coins of the same value.|Count in the value of the coin.
notes|counting-notes|Count notes|💵|Total Australian notes and coins.|Start with the biggest note.`,
    add: `add10|addition-within-10|Add within 10|🍏|Add numbers with a total up to 10, including missing parts.|Put the groups together.
counton|count-on-number-line|Count on|🐸|Add by counting on along a number line.|Start on the first number and jump.
doubles|doubles|Doubles|👯|Recall doubles and use them backwards.|Double means the same again.
neardoubles|near-doubles|Near doubles|🪞|Use a double to add numbers that are next to each other.|Double the smaller one, then add one.
add20|add-to-20-make-ten|Make a ten to add|🔟|Add past 10 by filling a ten first.|Fill the ten, then add what is left.
addthree|adding-three-numbers|Add three numbers|3️⃣|Add three or four numbers by finding tens first.|Hunt for a pair that makes ten.
turnaround|turnaround-facts|Turnaround facts|🔁|Use the fact that numbers can be added in any order.|Swap them round. The total stays.
truefalse|true-or-false-equals|True or false?|🧐|Decide whether both sides of = have the same value.|Work out each side, then compare.
balance|equals-sign-balance|Balance it|🟰|Make both sides of a balance equal.|Both sides must be the same amount.`,
    sub: `sub10|subtraction-within-10|Take away within 10|➖|Subtract from numbers up to 10.|Take some away and count what is left.
countback|count-back-number-line|Count back|⬅️|Subtract by jumping back, and find the distance between numbers.|Jump back once for each one you take.
sub20|subtraction-within-20|Subtract within 20|🧺|Subtract from teen numbers, going back through ten.|Go back to ten first.
difference|find-the-difference|Find the difference|🗼|Find how many more or fewer one number is than another.|Line them up and count the extra.
family|fact-families|Fact families|👨‍👩‍👧|Link addition and subtraction facts.|Three numbers make one family.
signs|plus-or-minus|Plus or minus?|❓|Choose the sign that makes a number sentence true.|Did the number get bigger or smaller?
fromtens|take-from-tens|Take from 10, 20 and tens|🔻|Subtract from 10, 20 and other tens.|Think of the friend that makes the ten.
chains|number-chains|Number chains|⛓️|Work through a chain of adding and taking away.|Do one step at a time, left to right.`,
    money: `joinstory|addition-word-problems|Joining stories|🤗|Solve story problems where amounts join.|Picture the groups coming together.
takestory|subtraction-word-problems|Taking stories|👋|Solve story problems where some go away.|Picture what leaves.
comparestory|comparison-word-problems|Comparing stories|📐|Solve how-many-more and how-many-fewer problems.|Draw both and match them up.
bus|bus-stop-problems|The bus stop|🚌|Keep track as people get on and off.|Change the number at every stop.
twostep|two-step-problems|Two-step stories|👣|Solve problems that need two calculations.|Answer the first part before the second.
pay|paying-with-australian-money|Pay at the shop|🏪|Make an exact whole-dollar price with coins and notes.|Start with the biggest, then add smaller ones.
total|shop-totals|Shop totals|🧸|Add prices, and choose items that match a budget.|Add the prices, biggest first.
change|giving-change|Get your change|💰|Work out change in whole dollars.|Count up from the price to the money you gave.`,
    share: `share|sharing-equally|Share it out|🍽️|Share a collection equally between plates.|One for you, one for you, until they are all gone.
shareeach|how-many-each|How many each?|🧒|Say how many each person gets, and how many are left.|Deal them out in your head.
makegroups|making-equal-groups|Make equal groups|⭕|Find how many groups of a size can be made.|Circle one group at a time.
equalgroups|repeated-groups|Lots of the same|🚗|Find the total of several equal groups.|Count one group, then keep adding the same.
arrays|arrays-rows-and-columns|Rows and columns|🔳|Count objects set out in rows and columns.|Count one row, then count the rows.
fair|fair-shares|Is it fair?|🤝|Recognise equal shares and make unequal ones fair.|Fair means everyone has the same.
halfof|half-of-a-collection|Half of a group|🌓|Find half of a collection.|Make two equal parts.`,
    pattern: `repeat|repeating-patterns|What comes next?|🔴|Continue a repeating pattern.|Find where it starts again.
unit|repeating-unit|Find the repeating part|🔍|Identify the unit that repeats.|Say it aloud and listen for the beat.
paint|create-patterns|Finish the pattern|🖌️|Create the next part of a pattern.|Say the pattern, then paint it.
gap|missing-in-a-pattern|Fill the gap|🕳️|Find what is missing from the middle of a pattern.|Look on both sides of the gap.
code|pattern-letter-codes|Pattern codes|🔠|Describe a pattern with letters such as AAB.|The same thing gets the same letter.
nth|predict-the-next-items|Look far ahead|🔭|Predict an item far along a pattern.|Count in repeating parts.
grow|growing-number-patterns|Growing numbers|📈|Continue number patterns made by skip counting.|Find the size of each jump.
dots|growing-picture-patterns|Growing pictures|⚫|Predict how a picture pattern grows.|How many more each time?`,
    measure: `longer|longer-and-shorter|Longer and shorter|🐍|Compare and order lengths.|Start at the same line.
measure|measure-with-blocks|Measure with blocks|🧊|Measure length with equal units placed end to end.|No gaps and no overlaps.
goodmeasure|measure-correctly|Who measured well?|✅|Recognise correct measuring.|Units touch, and start at the very end.
units|choosing-units|Big units, small units|🖇️|Explain why the size of the unit changes the number.|Bigger units mean fewer of them.
lendiff|how-much-longer|How much longer?|↔️|Find the difference between lengths.|Count only the part that sticks out.
weight|heavier-and-lighter|Heavier or lighter|🪨|Compare masses on a balance.|The heavier side goes down.
massblocks|measuring-mass-with-cubes|Weigh with cubes|⚖️|Measure and compare mass with equal units.|More cubes means heavier.
capacity|capacity-which-holds-more|Which holds more?|🫙|Compare and order capacity.|Think about how much fits inside.
sortsize|order-by-size|Put them in order|🪜|Order objects by length, mass or capacity.|Find the two ends first.`,
    time: `days|days-of-the-week|Days of the week|🗓️|Name the days in order, including yesterday and tomorrow.|The days go round in a circle.
months|months-of-the-year|Months of the year|🎂|Name and order the months.|After December comes January.
seasons|australian-seasons|Australian seasons|🍂|Match months to the seasons in Australia.|In Australia, summer starts in December.
howlong|how-long-does-it-take|How long does it take?|⏳|Choose hours, days, weeks, months or years for an event.|Picture it happening.
sequence|order-events|What happens first?|🔂|Order events by time or by how long they take.|Think about what must come before.
calendar|reading-a-calendar|Read a calendar|📆|Find days and dates on a calendar.|Each column is one day of the week.`,
    shape: `shapes2d|2d-shapes|Name flat shapes|🔺|Name circles, triangles, squares, rectangles and more.|Count the sides and corners.
sides|sides-and-corners|Sides and corners|📐|Count sides and corners of regular and irregular shapes.|Trace round the edge.
pickshape|sorting-shapes|Find them all|🫳|Pick every shape that follows a rule.|A shape keeps its name when it turns.
samediff|classifying-shapes|Which belongs?|👯|Work out what a group of shapes has in common.|Look for what they all share.
solids|3d-objects|Solid objects|🧊|Name cubes, cuboids, spheres, cylinders and cones.|Can it roll? Can it stack?
things|shapes-around-us|Shapes around us|🏠|Recognise shapes in everyday things.|Ignore the colour and look at the outline.
faces|faces-of-3d-objects|Faces and surfaces|🎲|Describe the flat faces of solid objects.|A face is a flat side you could stamp with.`,
    move: `position|position-words|Above, below, left, right|📌|Use position words.|Hold up your hands to find left.
follow|following-directions|Follow directions|🦘|Move an object by following instructions.|One step for each number.
findstar|find-the-path|Find the star|⭐|Plan a path to a goal around obstacles.|Plan the whole path first.
whereend|where-will-it-end|Where will it end?|🎯|Predict where a set of instructions leads.|Trace it with your finger.
writepath|writing-directions|Choose the directions|🧾|Choose instructions that reach a goal.|Test each set step by step.
turns|left-and-right-turns|Turns|↪️|Follow quarter and half turns.|Pretend you are the one turning.`,
    data: `tallyread|reading-tally-marks|Read tally marks|🪧|Read and compare tallies.|Count the bundles in fives.
tallymake|making-tally-charts|Make a tally|✍️|Record a collection with tally marks.|One mark for each one you see.
graphs|reading-picture-graphs|Read a picture graph|📊|Answer questions from a one-to-one picture graph.|One picture means one.
graphmake|making-picture-graphs|Build a graph|🧱|Sort a collection into a picture graph.|Sort one kind at a time.
table|reading-data-lists|Read a list of data|📋|Find how often each answer appears in a list.|Tick each one as you count it.
missingdata|data-totals|Data totals|🧮|Use totals and parts of a data set.|All the groups together make the total.`,
    extend: `clock|telling-time|Tell the time|🕒|Read and set o'clock and half past.|The short hand tells the hour.
halves|halves-and-quarters|Halves and quarters|🍕|Recognise halves and quarters as equal parts.|The parts must be the same size.
addtens|adding-tens-and-ones|Add two-digit numbers|🏔️|Add ones and tens to two-digit numbers.|Tens go with tens.
sub2|subtracting-two-digit-numbers|Subtract two-digit numbers|⛷️|Subtract tens and ones from two-digit numbers.|Take tens from tens and ones from ones.
evenodd|even-and-odd|Even and odd|🧦|Sort numbers into even and odd.|Even numbers can all be paired up.`
  };

  const SKILLS = ISLANDS.flatMap(t => LIST[t.id].split("\n").map((line, i) => {
    const [id, slug, name, icon, goal, idea] = line.split("|");
    return { island: t.id, code: `${t.letter}.${i + 1}`, id, slug, name, icon, goal, idea };
  }));

  const PUZZLES = [
    { id: "sudoku", name: "Picture sudoku", icon: "🧩", about: "Each row, column and box needs all four pictures." },
    { id: "fruit", name: "Secret fruit", icon: "🍓", about: "Each fruit hides a number. Work it out." },
    { id: "pyramid", name: "Number pyramid", icon: "🔺", about: "Each block is the sum of the two below it." },
    { id: "magic", name: "Magic square", icon: "🪄", about: "Every row and column adds to the same number." },
    { id: "riddle", name: "Number riddles", icon: "💭", about: "Find the number that fits every clue." },
    { id: "cubes", name: "Cube towers", icon: "🧊", about: "Count the blocks, even the hidden ones." },
    { id: "mirror", name: "Mirror art", icon: "🪞", about: "Make the other half match like a mirror." },
    { id: "queue", name: "Line-up puzzles", icon: "🐧", about: "Who is where in the line?" },
    { id: "clues", name: "Clue detective", icon: "🕵️", about: "Use the clues to find who." },
    { id: "odd", name: "Odd one out", icon: "🤔", about: "Three belong together. One does not." },
    { id: "figures", name: "Hidden shapes", icon: "👀", about: "Count every shape, big and small." }
  ];

  // Books that can sit beside the app. Its questions are its own: none are copied from any of them.
  const BOOKS = [
    ["Australian Curriculum v9.0: Mathematics, Year 1", "ACARA, free online", "What the app's topics follow. Read the content descriptions and achievement standard here."],
    ["Australian Signpost Maths 1 (4th edition)", "Pearson", "A Year 1 student book and activity book rewritten for version 9.0."],
    ["Targeting Maths, Year 1 (Australian Curriculum edition)", "Pascal Press", "A version 9.0 student book with mastery checklists. There is a separate NSW edition."],
    ["Beast Academy, Level 1", "Art of Problem Solving", "Comic-style challenge for quick learners. It is American, so use it to stretch."],
    ["Math Kangaroo past papers, Levels 1–2", "Kangaroo contests", "Real contest puzzles. Read them aloud and let children draw."],
    ["Assisting Students Struggling with Mathematics", "What Works Clearinghouse, US, 2021", "Free research guide for slower learners: small clear steps, correct maths words, concrete pictures and number lines."]
  ];

  const LEVELS = [["Easy", "🌱"], ["Medium", "🌟"], ["Hard", "🔥"]];
  const byId = Object.fromEntries(SKILLS.map(s => [s.id, s]));
  const topic = Object.fromEntries(ISLANDS.map(t => [t.id, t]));
  return { CODES, ISLANDS, SKILLS, PUZZLES, BOOKS, LEVELS, byId, topic };
})();
