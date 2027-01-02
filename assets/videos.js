/* Videos for every app. They play in YouTube's own player and are never copied or downloaded.
   Only link a video from the channel of the people who made it: strangers re-upload popular lessons, and those are not legal to use.
   One video a line:  YouTube id | kind | grades | our short title | channel, exactly as YouTube writes it
   Kinds: learn (explains the idea), solve (how to do this puzzle), wow (a surprise or a story), warm (songs, moves and riddles).
   After a change run:  node check-videos.mjs   It asks YouTube whether each one still plays and still has the same owner. */
window.VIDEOS = (() => {
  "use strict";
  const SETS = {
    // ---------- maths: numbers ----------
    counting: `ZNNUo-uQYwQ|learn|1-1|Numberblocks: Ten|Numberblocks
puFYp0UCj6A|learn|1-2|Numberblocks: Ten, ten, ten again|Numberblocks
UixU1oRW64Q|wow|2-6|How high can you count on your fingers?|TED-Ed`,
    tens: `QS32l5WhSuY|learn|1-3|Place value: ones, tens, hundreds|Homeschool Pop
2Gl9-HG2SpQ|learn|1-2|Numberblocks: Ten again|Numberblocks
T5Qf0qSSJFI|learn|2-6|Place value|mathantics
cZH0YnFpjwU|wow|4-12|A short history of number systems|TED-Ed`,
    bonds: `ch7KzI3n2Zk|learn|1-2|Number pairs that make 10|Jack Hartmann Kids Music Channel`,
    big: `UBkpwbH7-i0|learn|4-7|Lakhs and crores|Khan Academy India - English
fd-E18EqSVk|learn|3-7|Rounding|mathantics
0fKBhvDjuy0|wow|5-12|Powers of Ten: from a picnic to the galaxies|Eames Office
Dd81F6-Ar_0|wow|5-12|One to one million|Numberphile`,
    add: `pxUY29LpMZE|learn|1-3|Addition for kids|Homeschool Pop
IwW0GJWKH98|learn|3-6|What is arithmetic?|mathantics`,
    subtract: `7YJBcWkE6AA|learn|1-3|Subtract on a number line|Learn with Teesas Kids`,
    compare: `xGvrG6049wE|learn|1-3|Mr. Alligator can chomp: greater and less|Jack Hartmann Kids Music Channel
ka9zbPcqXBI|learn|1-3|The greater than, less than song|Silly School Songs`,
    order: `dAgfnK528RA|learn|5-8|Order of operations|mathantics`,
    zero: `9Y7gAzTMdMA|learn|5-12|What is zero?|The Royal Institution
8t1TC-5OLdM|wow|4-12|Is zero even?|Numberphile
BRRolKTlF6Q|wow|6-12|Problems with zero|Numberphile`,
    roman: `twh4ydx7TQc|learn|2-6|Roman numerals|Smile and Learn - English`,
    integers: `Hlal9ME2Aig|learn|5-8|Negative numbers|Khan Academy
_BgblvF90UE|learn|5-9|Adding and subtracting integers|mathantics`,
    infinity: `Uj3_KqkI9Zo|wow|5-12|The Infinite Hotel|TED-Ed
UPA3bwVVzGI|wow|6-12|How big is infinity?|TED-Ed
elvOZm0d4H0|learn|8-12|Infinity is bigger than you think|Numberphile`,
    zeno: `EfqVnj-sgcc|wow|4-12|Zeno's paradox: can you ever arrive?|TED-Ed`,
    fast: `e4PTvXtz4GM|wow|4-12|Faster than a calculator|TEDx Talks`,
    gauss: `hG6vjFYQRFU|solve|4-9|Add 1 to 100 in seconds, like Gauss|Matematickcom Official`,
    // ---------- maths: multiplying, factors, powers ----------
    times: `TKAhQ-9BQnw|learn|2-4|Multiplication for kids|Homeschool Pop
dkWvwUheqfY|solve|2-5|Tricks for the 0, 1, 2, 5, 9 and 10 times tables|MathHero`,
    bigtimes: `FJ5qLWP3Fqo|learn|4-7|Multi-digit multiplication|mathantics`,
    divide: `rGMecZ_aERo|learn|2-4|Division for kids|Homeschool Pop
KGMf314LUc0|learn|3-6|Basic division|mathantics`,
    longdiv: `LGqBQrUYua4|learn|4-8|Long division|mathantics
omFelSZvaJc|solve|4-7|Division with partial quotients|Khan Academy
HdU_rf7eMTI|learn|5-8|Dividing by two-digit numbers|mathantics`,
    factors: `XWq8bplP-_E|learn|5-9|Prime factorization|Khan Academy
Df9h5t64NlQ|solve|4-8|Tests for dividing by 2, 3, 4, 5, 6, 9 and 10|Khan Academy
c18GjbnZXMw|wow|4-12|The locker riddle|TED-Ed`,
    hcf: `oK-EFDLeEqc|solve|6-9|HCF and LCM from prime factors|corbettmaths`,
    primes: `P__PsS2J_y8|solve|4-8|Find primes with the Sieve of Eratosthenes|Math Mammoth
klcIklsWzrY|learn|6-12|The Sieve of Eratosthenes, step by step|Khan Academy Labs
iFuR97YcSLM|wow|6-12|Prime spirals|Numberphile
MxiTG96QOxw|wow|6-12|Goldbach's conjecture|Numberphile`,
    powers: `-zUmvpkhvW8|learn|5-9|Intro to exponents|mathantics
LkhPRz7Hocg|learn|7-10|Laws of exponents|mathantics
AmFMJC45f1Q|wow|4-12|Fold paper to reach the Moon|TED-Ed`,
    roots: `uggD8mwglyc|solve|8-10|Simplifying square roots|Khan Academy
S3IEeCyUWWA|learn|7-10|Exponents in algebra|mathantics
5sKah3pJnHI|wow|7-12|The story of root 2|Numberphile`,
    squares: `-zUmvpkhvW8|learn|5-9|Intro to exponents|mathantics
qkOb46oW_T4|learn|6-9|Square roots, with examples|Eat Pi
5sKah3pJnHI|wow|7-12|The story of root 2|Numberphile`,
    // ---------- maths: fractions, decimals, percent ----------
    fractions: `p33BYf1NDAE|learn|1-4|Fractions for kids|Homeschool Pop
I1u3pM9g9o8|learn|3-7|What are fractions?|mathantics
CA9XLJpQp3c|learn|3-5|Fractions are parts|mathantics`,
    fracline: `pWJzqTYS8no|learn|3-6|Fractions on the number line|mathantics`,
    equiv: `5aJzcqTXQGc|learn|3-5|Equivalent fractions|MightyOwl
U2ovEuEUxXQ|solve|3-6|Find equivalent fractions|Khan Academy`,
    fracadd: `5juto2ze8Lg|learn|4-8|Adding and subtracting fractions|mathantics
2s4vTkBD4tQ|solve|5-7|Adding fractions with different denominators|Khan Academy India - English`,
    fracops: `qmfXyR7Z6Lk|learn|5-8|Multiplying fractions|mathantics
4lkq3DgvmJo|learn|5-8|Dividing fractions|mathantics`,
    fracdec: `do_IbHId2Os|learn|5-8|Turn any fraction into a decimal|mathantics`,
    decimals: `KG6ILNOiMgM|learn|4-7|Decimal place value|mathantics
kwh4SD1ToFc|learn|5-8|Decimal arithmetic|mathantics`,
    ptens: `v2qLlJ7KwHk|solve|5-7|Multiply decimals by powers of ten|Math with Mr. J
E8b5pDvt2AE|solve|5-7|Divide by powers of ten|Math with Mr. J
0fKBhvDjuy0|wow|5-12|Powers of Ten: from a picnic to the galaxies|Eames Office`,
    percent: `JeVSmq1Nrpw|learn|5-9|What are percentages?|mathantics
rR95Cbcjzus|solve|6-9|Find a percent of a number|mathantics`,
    ratio: `RQ2nYUBVvqI|learn|5-9|Ratios and rates|mathantics
USmit5zUGas|learn|6-9|Proportions|mathantics`,
    // ---------- maths: algebra ----------
    algebra: `NybHckSEQBI|learn|5-9|What is algebra?|mathantics
YX_OxBfsvbk|wow|6-12|Why is x the unknown?|TED`,
    equations: `l3XzepN03KQ|learn|6-9|Solving basic equations, part 1|mathantics
Qyd_v3DGzTM|learn|6-9|Solving basic equations, part 2|mathantics
LDIiYKYvvdA|solve|7-10|Solving two-step equations|mathantics`,
    inequalities: `RyesLifeUBw|learn|6-10|Inequalities in algebra|mathantics`,
    functions: `52tpYl2tTqk|learn|7-10|What are functions?|mathantics
HERb3x0aw6c|solve|8-11|How to read f(x)|Khan Academy
MXV65i9g1Xg|learn|7-10|Graphing linear functions|mathantics`,
    slope: `MXV65i9g1Xg|learn|7-10|Graphing linear functions|mathantics
R948Tsyq4vA|solve|7-10|Find the slope from a graph|Khan Academy`,
    systems: `57Or2hBYdYY|solve|8-11|Solve systems by graphing|Khan Academy India - English
MXV65i9g1Xg|learn|7-10|Graphing linear functions|mathantics`,
    expand: `v-6MShC82ow|learn|6-9|The distributive property|mathantics`,
    quadratics: `U6FndtdgpcA|solve|8-11|How to factor polynomials|The Organic Chemistry Tutor`,
    imaginary: `T647CGsuOVU|wow|9-12|Imaginary numbers are real|Welch Labs`,
    minus: `SZG60R_SSdM|learn|6-12|Why minus times minus is plus|Math Animated`,
    calculus: `WUvTyaaNkzM|learn|11-12|The essence of calculus|3Blue1Brown
9vKqVkMQHKk|learn|11-12|The paradox of the derivative|3Blue1Brown
rfG8ce4nNh0|learn|11-12|Integration and the fundamental theorem|3Blue1Brown`,
    matrices: `fNk_zzaMoSs|learn|11-12|What even are vectors?|3Blue1Brown
kYB8IZa5AuE|learn|11-12|Matrices as movements|3Blue1Brown
Ip3X9LOh2dk|learn|11-12|The determinant|3Blue1Brown
eu6i7WJeinw|learn|12-12|Cross products|3Blue1Brown`,
    // ---------- maths: shapes, measuring, coordinates ----------
    shapes: `gk_u1xr7jQg|learn|1-4|2D and 3D shapes|Twinkl Teaching Resources - United States
yiREqzDsMP8|learn|3-7|Quadrilaterals|mathantics
k5etrWdIY6o|learn|4-7|Points, lines and planes|mathantics`,
    area: `AAY1bsazcgM|learn|3-7|Perimeter|mathantics
xCdxURXMdFY|learn|3-7|Area|mathantics`,
    volume: `qJwecTgce6c|learn|5-8|Volume|mathantics`,
    nets: `1Pa2GUdKGB0|solve|4-7|Nets: fold flat shapes into solids|Khan Academy India - English`,
    solids: `gVzu1_12FUc|wow|5-12|The Platonic solids|Numberphile`,
    angles: `DGKwdHMiqCg|learn|4-9|Angle basics|mathantics
_n3KZR1DSEo|learn|4-9|Angles and degrees|mathantics`,
    triangles: `mLeNaZcy-hE|learn|5-9|Triangles|mathantics`,
    circles: `cC0fZ_lkFpQ|learn|6-10|What is pi?|mathantics`,
    parallel: `5bYI7XS13uE|solve|7-10|Three parallel lines and a transversal|Khan Academy India - English
kR3oOKUNJjM|learn|7-10|Angle pairs on parallel lines|MooMooMath and Science`,
    moves: `VJTxv-tRKj0|learn|4-9|Slides, flips and turns|Turtlediary
3ioBM9PMBI0|learn|7-10|The four transformations|Minity Maths`,
    congruent: `jWHOF6cFbpw|solve|8-10|SSS, SAS, ASA and AAS|The Organic Chemistry Tutor`,
    chords: `khkaKtiHpLs|solve|8-10|A line from the centre bisects the chord|Dr. Benard Chigonga`,
    pythagoras: `WqhlG3Vakw8|learn|7-10|The Pythagorean theorem|mathantics
YompsDlEdtc|wow|7-12|How many ways are there to prove it?|TED-Ed`,
    trig: `F21S9Wpi0y8|learn|9-12|Basic trigonometry|Khan Academy
g8VCHoSk5_o|solve|9-12|Trigonometry, with problems|The Organic Chemistry Tutor`,
    fractals: `kbKtFN71Lfs|wow|5-12|The Chaos Game: a pattern from dice|Numberphile`,
    coords: `9Uc62CuQjc4|learn|5-9|The coordinate plane|mathantics
v4vXkDHYDyk|solve|5-6|How to plot points|Math with Mr. J`,
    quadrants: `NCo1x2fOREY|solve|6-8|Plot points in all four quarters|Math with Mr. J`,
    measure: `9DXXkfFT_fQ|learn|1-4|How to use a ruler|Twinkl Teaching Resources - United States
NqFamf2Ep9Y|learn|1-3|Measuring length in inches|Hi Friends!`,
    time: `bZY8WNMRcQ8|learn|1-3|Clocks for kids|Homeschool Pop`,
    rupees: `WnM1sFjtsAU|learn|1-3|Indian notes and coins|Eeze Junior
0laxqjidAmg|solve|1-3|Can you count Indian money?|Learn. with me (:`,
    abacus: `P8nxQAj8i4E|learn|1-6|How to read numbers on the soroban|Learn Abacus At Home
SkUdjlQy3rk|learn|3-6|The abacus: first lesson and history|The HEV Project`,
    // ---------- maths: patterns, data, chance ----------
    patterns: `jMsTvH6gTGk|learn|1-2|Patterns for kids|BuzzWithBee`,
    pattern2: `SjSHVDfXHQ4|learn|5-12|The magic of Fibonacci numbers|TED
Nu-lW-Ifyec|wow|7-12|A Fibonacci mystery|Numberphile`,
    golden: `sj8Sg8qnjOg|wow|6-12|The golden ratio in flowers|Numberphile`,
    pascal: `XMriWTvPXHI|learn|5-12|Secrets of Pascal's triangle|TED-Ed
0iMtlus-afo|wow|6-12|Pascal's triangle|Numberphile`,
    average: `B1HEzNTGeZ4|learn|5-9|Mean, median and mode|mathantics
4PXkzcK-b4Y|solve|6-9|Spot clusters, gaps and outliers|Khan Academy`,
    scatter: `sHbX58y5D4U|solve|7-10|Make a scatter plot|Khan Academy
nk2CQITm_eo|learn|9-12|Linear regression, clearly explained|StatQuest with Josh Starmer`,
    charts: `P2HIgjqIGiU|learn|3-8|What is a pie chart?|Daphne Draws Data
sxYrzzy3cq8|wow|6-12|How statistics can mislead you|TED-Ed`,
    chance: `KzfWUEJjG18|learn|5-9|Basic probability|mathantics
KtT_cgMzHx8|wow|7-12|The birthday problem|TED-Ed
Kgudt4PXs28|wow|5-12|The last banana: a dice game|TED-Ed`,
    combos: `i9uBIvpR15M|solve|7-12|How many handshakes?|Khan Academy India - English
uNS1QvDzCVw|wow|5-12|How many ways can you arrange a deck of cards?|TED-Ed`,
    monty: `4Lb-6rxZxx0|solve|6-12|The Monty Hall problem|Numberphile
cpwSGsb-rTs|wow|7-12|The frog riddle|TED-Ed`,
    proof: `MxiTG96QOxw|wow|6-12|Goldbach's conjecture|Numberphile
vNTSugyS038|wow|5-12|How many nuggets can you never order?|Numberphile`,
    // ---------- logic ----------
    logic: `ADR7dUoVh_c|solve|4-12|The river crossing riddle|TED-Ed
tE2dZLDJSjA|solve|6-12|The counterfeit coin riddle|TED-Ed`,
    river: `ADR7dUoVh_c|solve|4-12|The river crossing riddle|TED-Ed
7yDmGnA8Hw0|solve|5-12|The bridge riddle|TED-Ed`,
    hanoi: `clh5vXF5ecI|solve|2-10|How to solve the Tower of Hanoi|How to... Solve Puzzles
rf6uf3jNjbo|learn|8-12|Tower of Hanoi, the clever way|Reducible`,
    jugs: `KfNRArPXCjw|solve|6-12|The water jug puzzle|MindYourDecisions`,
    queens: `jPcBU0Z2Hj8|solve|5-12|The 8 queens problem|Numberphile`,
    magic: `aQxCnmhqZko|wow|4-12|A magic square trick|Numberphile`,
    hats: `N5vJSNXPEwA|solve|6-12|The prisoner hat riddle|TED-Ed
98TQv5IAtY8|wow|8-12|The green-eyed logic puzzle|TED-Ed`,
    codes: `XX5TlB6xT3M|solve|4-9|How to win at Mastermind|Buffington
sMOZf4GN3oc|learn|5-12|The Caesar cipher|Khan Academy`,
    grid: `c4zTuus5nN0|solve|3-9|How to solve a logic grid|Reckon Math
X-GU09lBMEk|solve|3-9|Logic puzzles, step by step|Puzzles HQ
1rDVz_Fb6HQ|solve|5-12|Einstein's riddle|TED-Ed`,
    sudoku: `S-6SbABxqLQ|solve|1-4|Mini sudoku for kids|The Young Scholar Academy with Kimberly Baust
B2G1kR_bZg4|solve|4-12|How to solve sudoku|Elo Puzzles
yKf9aUIxdb4|wow|6-12|The Miracle Sudoku|Cracking The Cryptic`,
    nonogram: `GEoXerHCQS0|solve|2-9|How to solve picture puzzles (nonograms)|Steven Scott
tOrTtqb3208|learn|2-9|Picture puzzles: the rules in one minute|Sutaj Services`,
    bridges: `9kk80dTovDE|solve|2-9|How to solve island bridges (Hashi)|Clarity Media
xNP4suhAja4|learn|2-9|Island bridges: the rules|Kailok Studios`,
    loops: `V42PVBwpty8|solve|3-9|How to solve loop puzzles (Slitherlink)|Conceptis Puzzles
5_RwsGlDcw0|solve|4-9|Loop puzzles, step by step|FLEB`,
    tracks: `ygxFrbzb8AM|solve|3-9|How to solve train track puzzles|Clarity Media
mpwMd4GSGX8|solve|4-9|All about train track puzzles|krazydad`,
    stars: `TB-RRMe82V4|solve|3-9|How to solve one-in-every-row puzzles (Star Battle)|FLEB`,
    binary: `vApWR-eY-48|solve|2-9|How to fill a grid of two symbols (Binairo)|Steven Scott`,
    akari: `aaqQWMlahVY|solve|4-10|How to solve Light Up (Akari)|Steven Scott
RD67Yk3zuGY|solve|4-10|Light Up: the rules|PuzzleTeam`,
    lights: `WR56TNb-l5Q|solve|2-9|How to beat Lights Out|Game Addict`,
    oddone: `GGREip4WhMg|solve|1-2|Odd one out|IP Study Kids`,
    andor: `s9Xd4Lpxe0I|learn|3-7|True or false: Booleans for kids|CodeMonkey - Coding Games for Kids
IYRumkRb3Bw|learn|6-12|AND, OR and NOT|CodeLucky`,
    cat: `YeMVoJKn1Tg|solve|5-12|The giant cat army riddle|TED-Ed`,
    rubik: `7Ron6MN45LY|learn|3-12|Solve the cube: beginner method|J Perm
Ar_Zit1VLG0|solve|5-12|How to solve F2L|J Perm`,
    // ---------- chess ----------
    pieces: `q3hMwx0F0dw|learn|1-6|Meet the chess pieces|ChessKid
OCSbzArwB10|learn|4-12|How to play chess|GothamChess
YeB-1F-UKO0|wow|4-12|A brief history of chess|TED-Ed`,
    tactics: `mgAbXPBeVEI|learn|2-9|What is a fork?|ChessKid
sjpKC9SMvKs|learn|2-9|What is a pin?|ChessKid
2KlDixnZMhM|learn|2-9|What is a skewer?|ChessKid`,
    mates: `WUEgprkpj10|solve|1-10|Checkmate with a king and queen|ChessKid
DoGVxiU2VFI|learn|2-12|What is stalemate?|Chess.com`,
    // ---------- coding ----------
    coding: `THOEQ5soVpY|learn|1-5|What is computer coding?|DK Books
v_Pc3UnePZY|learn|1-3|What is a sequence?|Kodable
6hfOvs8pY1k|learn|4-12|What is an algorithm?|TED-Ed`,
    inside: `AkFi90lZmXA|wow|4-12|Inside your computer|TED-Ed`,
    memory: `p3q5zWCw8J4|wow|5-12|How computer memory works|TED-Ed`,
    codeloops: `r3Ti5Xp9W8A|learn|1-4|What are loops?|Kodable
G4W14UEEqOU|learn|2-7|Loops|CodeMonkey - Coding Games for Kids
mgooqyWMTxk|learn|4-9|What is a loop?|CodeAI`,
    codeif: `VK_vpDZjurU|learn|2-7|If: how code decides|CodeMonkey - Coding Games for Kids`,
    until: `2mv5g8CIeec|learn|3-8|Until loops|CodeMonkey - Coding Games for Kids`,
    forloops: `zNFhQ9GjzRY|learn|3-8|For loops|CodeMonkey - Coding Games for Kids`,
    bugs: `zWlm6_EexKs|learn|1-6|What is a computer bug?|FunSteps Academy`,
    secret: `sMOZf4GN3oc|learn|3-12|Secret codes: the Caesar cipher|Khan Academy`,
    scratch: `ssoRNCtmhVM|learn|2-8|Getting started with Scratch|Scratch Team
9jhEb6ys4ZY|solve|2-7|Animate your name in Scratch|Coder Prodigy
D16hTnDGweo|solve|5-10|Code a platformer game|griffpatch`,
    python: `dapRfLaiGxo|learn|3-7|What is coding? Python for kids|CodeWizardsHQ
x7X9w_GIm1s|wow|6-12|Python in 100 seconds|Fireship
kqtD5dpn9C8|learn|8-12|Python for beginners in one hour|Programming with Mosh`,
    pyinput: `iWZ0HkLxLJM|learn|3-8|Using input in Python|Hugo Currie
WnCBW_Im2UU|learn|6-12|Print, input and variables|Pretty Printed`,
    pyif: `DZwmZ8Usvnk|learn|6-12|Python if, elif and else|Corey Schafer`,
    pyloops: `6iF8Xb7Z3wQ|learn|6-12|Python for and while loops|Corey Schafer`,
    pylists: `k9TUPpGqYTo|learn|6-12|Python strings|Corey Schafer
W8KRzm-HUcc|learn|6-12|Python lists and tuples|Corey Schafer
daefaLgNkw0|learn|7-12|Python dictionaries|Corey Schafer`,
    pyfunc: `9Os0o3wzS_I|learn|7-12|Python functions|Corey Schafer`,
    turtle: `pxKu2pQ7ILo|solve|4-10|Draw with Python turtle|Keith Galli`,
    html: `ok-plXXHlWw|wow|5-12|HTML in 100 seconds|Fireship
qz0aGYrrlhU|learn|6-12|HTML for beginners|Programming with Mosh`,
    css: `OEV8gMkCHXQ|wow|5-12|CSS in 100 seconds|Fireship
fYq5PXgSsbE|learn|7-12|Learn Flexbox|Web Dev Simplified`,
    position: `jx5jmI0UlXU|learn|7-12|CSS position|Web Dev Simplified`,
    js: `DHjqpvDnNGE|wow|6-12|JavaScript in 100 seconds|Fireship
W6NZfCO5SIk|learn|7-12|JavaScript for beginners|Programming with Mosh`,
    algorithms: `rL8X2mlNHPM|learn|8-12|Intro to algorithms|CrashCourse
6hfOvs8pY1k|learn|4-12|What is an algorithm?|TED-Ed`,
    bigo: `D6xkbGLQesk|learn|10-12|Big O notation|CS Dojo`,
    structures: `PsTvZ_htHT8|learn|9-12|Linked lists, shown in pictures|ByteQuest
DuDz6B4cqVc|learn|9-12|Data structures|CrashCourse`,
    trace: `UbANyxE7pGE|solve|9-10|How to fill in a trace table|Computer Science Tutorials
Yq1OPs5hCt0|learn|9-10|Flowcharts and pseudocode|Stuff Made Easy`,
    // ---------- AI ----------
    ai: `R9OHn5ZF4Uo|learn|5-12|How machines learn|CGP Grey
Ok-xpKjKp2g|learn|4-12|How AI works|CodeAI
3wLqsRLvV-c|wow|6-12|The Turing test: can a computer pass for a human?|TED-Ed`,
    aikids: `Ok-xpKjKp2g|learn|3-12|How AI works|CodeAI
x2mRoFNm22g|learn|3-12|Training data and bias|CodeAI`,
    neural: `aircAruvnKk|learn|8-12|But what is a neural network?|3Blue1Brown`,
    descent: `IHZwWFHWa-w|learn|9-12|How neural networks learn|3Blue1Brown`,
    backprop: `Ilg3gGewQ5U|learn|11-12|Backpropagation, step by step|3Blue1Brown`,
    llm: `LPZh9BOjkQs|learn|6-12|How chatbots work, briefly|3Blue1Brown
wjZofJX0v4M|learn|10-12|What is a GPT?|3Blue1Brown`,
    words: `viZrOnJclY0|learn|8-12|Word embedding, clearly explained|StatQuest with Josh Starmer`,
    tokens: `APnKbi448O4|learn|9-12|How text becomes tokens|Vizuara`,
    vision: `PRg5RNU_JLk|wow|5-12|How self-driving cars see|TED-Ed
KuXjwB4LzSA|learn|10-12|What is a convolution?|3Blue1Brown`,
    variance: `EuBBz3bI-aA|learn|9-12|Bias and variance|StatQuest with Josh Starmer`,
    // ---------- science ----------
    atoms: `yQP4UJhNn0I|wow|5-12|Just how small is an atom?|TED-Ed
xazQRcSCRaY|learn|6-12|The search for the atom|TED-Ed
IFKnq9QM6_A|learn|7-12|Elements and atoms|Khan Academy
FSyAehMdpyI|learn|9-12|The nucleus|CrashCourse`,
    bonding: `NgD9yHSJ29I|learn|8-12|How atoms bond|TED-Ed`,
    table: `hePb00CqvP0|learn|9-12|Trends in the periodic table|Professor Dave Explains
fPnwBITSmgU|wow|6-12|The genius of Mendeleev's table|TED-Ed
0RRVV4Diomg|learn|9-12|The periodic table|CrashCourse`,
    density: `nMlXU97E-uQ|learn|3-8|What makes something float or sink?|Kids Want to Know
IFKnq9QM6_A|learn|7-12|Elements and atoms|Khan Academy
yQP4UJhNn0I|wow|5-12|Just how small is an atom?|TED-Ed`,
    blackholes: `e-P5IFTqB98|learn|6-12|Black holes explained|Kurzgesagt \u2013 In a Nutshell
qZWPBKULkdQ|learn|8-12|Black holes: Crash Course Astronomy|CrashCourse`,
    staticel: `yc2-363MIQs|learn|5-12|The science of static electricity|TED-Ed
TFlVWf8JX4A|learn|9-12|Electric charge|CrashCourse`,
    current: `9OVtk6G2TnQ|learn|5-12|How batteries work|TED-Ed
GJrfiC2X4wU|solve|8-12|Ohm's law, explained|Step by Step Science
HXOok3mfMLM|learn|10-12|Electric current|CrashCourse`,
    gears: `8KuMIHCwsag|learn|4-12|Gears: faster or stronger|Mechanismica
YlYEi0PgG1g|wow|5-12|The mighty power of the lever|TED-Ed
b-HZ1SZPaQw|learn|10-12|Torque|CrashCourse`,
    projectile: `jmSWImPs6fQ|solve|9-12|A ball launched sideways|Khan Academy Physics
w3BhzYI6zXU|learn|9-12|Motion in two directions|CrashCourse
_mCC-68LyZM|wow|6-12|Which falls first?|Veritasium
JGO_zDWmkvk|learn|7-12|Newton's three laws, with a bicycle|TED-Ed`,
    // ---------- English, Hindi, typing ----------
    phonics: `bORaqCmIT7o|learn|1-2|Alphablocks: magic E|Alphablocks
xOE4C0dztxE|learn|1-2|Alphablocks: Magic, a full episode|Alphablocks
gKpcdigp5SU|learn|2-5|Beginnings and endings of words|Miacademy & MiaPrep Learning Channel`,
    vocab: `YLyakGWuwhU|learn|3-6|Context clues: work out new words|Learn Bright
gKpcdigp5SU|learn|2-5|Beginnings and endings of words|Miacademy & MiaPrep Learning Channel
YEaSxhcns7Y|wow|6-12|Where did English come from?|TED-Ed`,
    mainidea: `vjIprpVupu0|learn|2-6|Find the main idea|Learn Bright`,
    writing: `cYqmNO6gr2Y|learn|2-5|Write a story: beginning, middle, end|The Evelyn Winters Adventure
1rMnzNZkIX0|learn|5-12|How Pixar tells stories|Khan Academy Labs`,
    suspense: `xjKruwAfZWk|learn|5-12|Make your writing suspenseful|TED-Ed`,
    retell: `bS4bQ0gG8Oo|learn|1-3|Retell a story in order|GRASPhopper`,
    tenses: `X_B9wwxl9No|learn|2-6|Verb tenses|Twinkl Teaching Resources - United States
t21AITyaMZM|learn|2-6|Past, present and future|Turtlediary`,
    commas: `GHnl1O3NGJk|learn|5-12|Comma story|TED-Ed
Wn_eBrIDUuc|wow|6-12|Does grammar matter?|TED-Ed`,
    speaking: `JaTU4DMVTu4|learn|3-9|Three public speaking tips|MasterTalk
-FOCpMAww28|learn|7-12|The secret to a great talk|TED
eIho2S0ZahI|learn|8-12|How to speak so people want to listen|TED`,
    hindi: `HUoj5s5AnZg|learn|1-4|Hindi vowels song|Teddy & Timmy Edutainment - Education & Kids Songs
c4Ha9CwYh-Q|learn|1-4|Learn the Hindi swar|Happy kids Hours`,
    typing: `8Ke7mc1SZsA|learn|2-6|Home row with E and I|KidzType
9LHGWcwVq2U|learn|4-12|Touch typing: the home row|Type Without Looking`,
    // ---------- warm-ups: every app gets some of these, matched to its grades ----------
    warmmaths: `lD9tjBUiXs0|warm|1-2|Number bonds to 10 song|Jack Hartmann Kids Music Channel
wMfAtlz-WJE|warm|1-3|Dancing 2s: count and move|Jack Hartmann Kids Music Channel
7stosHbZZZg|warm|1-2|Count by 10s to 100|Jack Hartmann Kids Music Channel
RIqq88BXPko|warm|3-6|Maths brain teasers|Little Telly Kids`,
    warmall: `_pMd616OnuA|warm|1-4|Animal freeze dance|P.E. with Mr. G
bCbwCF_Lq1o|warm|1-4|Move and freeze: animals|P.E. with Mr. G
b7SNtdyfv_s|warm|4-8|33 trivia questions|THE TIEBREAKER
shi27SPlQZo|warm|6-10|28 harder trivia questions|THE TIEBREAKER
6sBB-gRhfjE|warm|6-12|Riddle: the penniless pilgrim|TED-Ed
Mc6VA7Q1vXQ|warm|7-12|Riddle: the pirates' coins|TED-Ed
vIdStMTgNl0|warm|7-12|Riddle: the prisoner boxes|TED-Ed
LKvjIsyYng8|warm|9-12|Riddle: three gods|TED-Ed
YeMVoJKn1Tg|warm|5-12|Riddle: the giant cat army|TED-Ed
c18GjbnZXMw|warm|4-12|Riddle: the lockers|TED-Ed
7yDmGnA8Hw0|warm|5-12|Riddle: the bridge|TED-Ed`
  };

  // Which sets go with an app, the closest first. The page builder stops if an app is missing here.
  const FOR_APP = {
    // warm-ups and mixed maths
    comicclub: "longdiv slope powers roots", blockparty: "tens add subtract shapes measure", toughnuts: "counting add subtract patterns shapes", hornok: "tens add subtract times shapes", mathquest5: "decimals fracadd volume coords longdiv", ahaline: "zero primes infinity golden codes",
    skyislands: "tens add subtract patterns measure time", mathquest: "area ratio fracops equations chance", mathquest7: "slope percent equations functions circles chance", mathquest8: "systems slope powers quadratics functions",
    campfive: "fracadd decimals volume coords longdiv", galaxy: "add times fractions algebra pythagoras fast", mathwarmup: "add times fractions decimals algebra fast", pip: "bonds counting tens patterns", starlab: "tens add subtract counting patterns",
    cove: "counting add time measure divide", safari: "shapes counting patterns measure", mathexplorers: "counting add subtract shapes", toyshop: "counting add time measure fractions", starkitchen: "patterns moves equiv algebra fast add",
    ninja: "times order fast", cosmic: "integers equations percent angles",
    // number sense
    numbernights: "big zero primes golden infinity", quicklook: "counting bonds", tenpop: "bonds counting", gumnut: "tens counting", mystery: "add bonds subtract", rootcellar: "squares", endlesszoom: "big ptens", nothingshop: "zero roman integers",
    hotelforever: "infinity zeno", dots: "counting tens times fractions decimals", lakhs: "big tens", carnival: "integers", foundry: "tens", floatdive: "integers", bloop: "tens", tensfactory: "tens counting",
    // algebra
    goosepost: "algebra integers equations expand", inequality: "inequalities equations", grandgala: "minus imaginary", systems: "systems", radicallab: "roots", slopeformula: "slope", balance: "equations algebra", eqquest: "equations algebra",
    areafactor: "expand quadratics", funcfactory: "functions slope", skater: "slope", turbo: "equations systems powers", shieldlab: "inequalities minus equations", expdimension: "powers", powerfactory: "powers", fusionreactor: "powers", quotientslicer: "powers", rulereactor: "powers", expolab: "powers functions", xray: "systems", slopecity: "slope", funcnotation: "functions", groovecity: "systems",
    // fractions
    soundcheck: "fracadd fractions", fracparts: "fractions fracline", salami: "fractions", hopper: "fracline fractions", ghost: "fractions equiv", fraccircle: "equiv fractions", fracline: "equiv fracline", gumslicer: "zeno fractions fracline", bakery: "equiv fractions",
    // contests, multiplying and dividing
    shapeshift: "nets moves shapes solids", backstage: "combos pascal", fairgo: "divide times", numo: "times fast bigtimes", mathorchard: "times divide", forge: "longdiv decimals fracops", pizzashare: "divide fractions", bus: "divide longdiv",
    boxdiv: "longdiv divide", timesquest: "times fast", orchard: "times bigtimes fast", hopchop: "ptens longdiv", sliceshift: "longdiv ptens", cargocaper: "longdiv decimals fracops", blueprint: "longdiv divide", manipulator: "times divide", robohop: "times codeloops", divisionquest: "divide times",
    centum: "matrices imaginary calculus", paperreplay: "matrices imaginary calculus", derivlab: "calculus",
    // factors and patterns
    dotdisco: "primes factors", primes: "primes factors", divisible: "factors", sync: "hcf factors primes", repeat: "codeloops pattern2 factors", growing: "pattern2 gauss", grids: "factors primes magic", stackattack: "gauss squares powers", spiralseason: "pattern2 golden", pinballpyramid: "pascal chance",
    // geometry
    frostforge: "fractals solids golden shapes angles", shapesafari: "moves shapes bigtimes powers", cubekingdom: "volume integers equations", parallel: "parallel angles", transform: "moves", congruent: "congruent triangles", bisector: "chords pythagoras circles", bridge: "pythagoras chords", trig: "trig pythagoras", rayzap: "angles triangles",
    unbound: "infinity", // data and chance
    probpatrol: "chance pascal combos", scattercity: "scatter average", statlab: "average charts", chance: "chance", marblejar: "chance", fairground: "chance", probuniverse: "chance combos", outlier: "average", datadetective: "charts average", monty: "monty chance",
    // abacus, measuring, decimals, percent
    soroban: "abacus", beads: "abacus tens", candybar: "measure", frogjump: "measure subtract", zero: "measure subtract", money: "rupees add decimals", subwall: "add order", takeaway: "subtract add",
    decimallab: "decimals fracdec ptens", captaincent: "percent fracdec decimals", powersten: "ptens decimals", decrypter: "fracdec decimals", decimalarcade: "decimals", overlord: "decimals big", shrinklab: "ptens decimals",
    maestro: "ratio golden", ratiomaster: "ratio", percentdojo: "percent", percentcity: "percent", powerup: "percent fracdec", alchemist: "ratio", barbuilder: "ratio",
    constellation: "coords", taxi: "coords", corner: "coords quadrants", mirror: "moves quadrants coords", zombie: "slope coords", synthcoords: "coords",
    // logic
    logicgrove: "nonogram bridges sudoku loops grid", puzzlequest: "grid nets monty logic", braingym: "oddone patterns grid", peak: "sudoku add", towerriver: "hanoi river", filmreel: "retell writing", puzzlecarnival: "river jugs queens magic", wackylogic: "patterns gears codes hats logic coding",
    gizmo: "algebra codes logic", skypost: "andor equations algebra", logiclab: "equations algebra logic cat", midnightline: "grid logic hats", glim: "grid sudoku", lanterns: "akari", proofcourt: "proof hats infinity", vault: "codes", treasure: "stars queens", sunmoon: "binary sudoku",
    logicdetectives: "grid logic", logictower: "hats grid logic", monstersnack: "grid", pon: "bridges", railrush: "tracks", islands: "bridges", meadow: "loops", powerloop: "coding current", minisudoku: "sudoku", gator: "compare sudoku", cargo: "add order magic",
    pixel: "nonogram", lights: "lights binary", pixelpop: "nonogram", f2l: "rubik",
    slippers: "mates pieces tactics", chessbeats: "tactics mates", chessbuddies: "pieces", chessmatch: "pieces mates tactics", royalgiggle: "pieces mates",
    // coding
    eightstrings: "scratch", blockcomics: "scratch", scratchquest: "scratch", pyquest: "python pyinput turtle pylists", pythonarcade: "python pyinput pyif forloops pylists", pyhaven: "pyinput pyloops pylists pyfunc", noodle: "python pyinput pyif pyloops", picnic: "pylists python", pytyping: "typing python", turtleloops: "turtle forloops", loopquest: "until pyloops bugs", funfair: "pyinput codeif python",
    pyarcade: "pyinput python inside", robochef: "pyinput codeif pyif forloops", gatekeeper: "until pyloops", pyinterview: "pylists pyfunc bigo", robopet: "until pyloops", ifelif: "pyif codeif", pylogic: "pyif andor", looprunner: "pyloops pyfunc", copypaste: "forloops pyloops",
    blocksmith: "codeif codeloops coding inside",
    coocrew: "coding codeloops", codeislands: "coding codeloops codeif", rooftoprun: "coding", secretpost: "secret coding", loopfair: "codeloops patterns", tubepost: "codeif andor coding", bugbakery: "bugs coding", algobot: "codeloops codeif coding inside", starquest: "coding codeloops", codeartist: "angles turtle coding",
    codekids: "html css js", cssposition: "position css", badgeforge: "css html", hunch: "aikids ai", gradientquest: "neural descent backprop matrices llm", teachmachine: "aikids ai", tokenchopper: "tokens llm aikids", computersee: "vision aikids", nextword: "llm ai", buildneuron: "neural ai", wordmap: "words llm ai",
    lossvalley: "descent ai", aicourse: "ai neural python", mlwarmup: "ai scatter variance", neuron: "neural andor ai", ictlayout: "html css", algorithms: "trace algorithms", second: "algorithms bigo trace", incarray: "algorithms bigo", linkedlist: "structures memory",
    // science
    density: "density", periodic: "table bonding", atomexplorer: "atoms table", tellatom: "atoms bonding", eventhorizon: "blackholes", static: "staticel", current: "current", tractor: "gears", projectile: "projectile",
    // English and more
    inkworld: "vocab", wordwind: "vocab mainidea writing", spellbeat: "phonics", yaks: "speaking", storyisland: "retell writing speaking", pitchcity: "speaking", sentencedirector: "tenses", tensetimeline: "tenses commas", campreading: "mainidea writing suspense vocab", swarquest: "hindi", bubbles: "typing"
  };
  /* "Watch first": the video a child is offered when they open a lesson. It belongs to one lesson, not to the whole app.
     App id: [what its lesson addresses begin with, the list]. One video a line:  YouTube id | lessons | our short title | channel | length in minutes
     Leave a lesson out when no video teaches exactly what it does: the lesson then opens as usual. */
  const STEPS = {
    blockparty: ["#play/", `y_jbS_0AYjA|1.1|What is addition?|MATH-N-ROLL|2
GOzNm3k8uG8|1.2|More cats come: add them|MATH-N-ROLL|3
b7GaHPuB92g|1.3|Put two groups together|Boddle Learning|2
fJ6k7vkV99o|1.4|Numberblocks: The Whole of Me|Numberblocks|5
hbz0HJgArbQ|1.5|Take away with pictures|Boddle Learning|2
pKndauI1cjA|1.6 1.7|How many more? How many fewer?|MATH-N-ROLL|3
If1ev7DoqnU|1.8|Find the missing pumpkins|Read Aloud Corner|4
QNOg7mYXNBU|1.9|Number bonds: parts and a whole|WSKG Public Media|2
UGXp5GjqifQ|2.1|Adding zero|Homeschool Pop|4
dWFd04dVvFg|2.2|Take away zero, or take away all|GuidedTeacher|3
VPUSrsudOzo|2.3|One more, one less song|BrainJangles|3
NDqbCfplYrg|2.4|Adding doubles song|Jack Hartmann Kids Music Channel|2
YD1VqzDTq6c|2.5 4.2|Doubles plus 1, doubles minus 1|MATH-N-ROLL|3
EBHLHwBn-lo|2.6|Turn the numbers around|Rodney & Roo! Educational Videos For Kids|3
D-l6lRdYhoU|2.7|Add by counting on|MATH-N-ROLL|6
2KnuOXdWAis|2.8|Count back to take away|MATH-N-ROLL|2
XQvouYpa3Oo|2.9|Adding and taking away go together|MATH-N-ROLL|4
-uyegO5Rg0M|3.1 3.2 3.3|Find the missing number in a story|Aaron Daffern|5
tlHMLEq6kXs|3.6 5.5|What the equal sign means|Boddle Learning|4
ch7KzI3n2Zk|3.7|Number pairs that make 10|Jack Hartmann Kids Music Channel|4
aK3FKEZJKec|3.8|Fact families|EasyTeaching|4
bJrm_VW1LBc|4.1|Doubles facts|MATH-N-ROLL|2
NE6hHaIeZdE|4.3|Add on a number line|MATH-N-ROLL|2
uQiUTFO78Jk|4.4|Add three numbers|Boddle Learning|4
81NfQ350vw8|4.5|Three numbers: find the 10|Math & Learning Videos 4 Kids|3
CVP3iDrd42s|4.6|The plus 9 trick|Steven Wright|4
Ceqo2Y3K3wA|4.7|Make a 10 to add|MATH-N-ROLL|3
zJyT6MIlkAw|4.8 5.7|Stories that add and take away|Boddle Learning|3
iJzAI3Vufyw|5.1|Count back on a number line|THE MATH PLANET|2
0R0NPbs4tPQ|5.2|Count up to take away|THE MATH PLANET|4
__JnyeG92Tg|5.3|Make 10 to take away|THE MATH PLANET|3
k7mWQgVIqFE|5.4|Break a number apart to take away|MATH-N-ROLL|3
8Ss9GezqBCc|5.6|Find the unknown number|MATH-N-ROLL|4
hbfYqz3huyU|6.1|Count by ones to 120|MATH-N-ROLL|4
E9qGZiZLol8|6.2|Count by tens to 120|MATH-N-ROLL|2
Er1RrnMe_6I|6.3|Ten and some ones|MATH-N-ROLL|3
kXxSy06iz4s|6.4|Groups of ten|MATH-N-ROLL|2
0gzSsbsQpeM|6.5|Tens and ones to 100|MATH-N-ROLL|3
r9cp_g4v9nQ|6.6|Draw quick tens and quick ones|WSKG Public Media|2
1F3AycEDksY|6.7|Place value: tens and ones|Math & Learning Videos 4 Kids|4
EAdV4qzonlA|6.9|Count to 120 song|Jack Hartmann Kids Music Channel|5
DVq2KUQqk0s|7.1|Which number is greater?|MATH-N-ROLL|3
Fui9VPoiIWc|7.2|Race car numbers: which is greater?|Kids Academy|4
i9j8Q2VQyEM|7.3|Compare two-digit numbers|Boddle Learning|4
WOIw9kKdATs|7.4|Remember the signs > and <|MATH-N-ROLL|2
APtNJZVBOPc|7.5|Compare on a number line|Virtual Urban|8
5Vn_qYZiJA4|7.6|1 more, 1 less, 10 more, 10 less|VistaMeister|6
zau4jtSA_kY|8.1 8.2|10 more, 10 less song|Jack Hartmann Kids Music Channel|3
pAfmQD0BTC4|8.3|Add tens|MATH-N-ROLL|2
wVP-FmTZBjM|8.4|Jump by tens on a number line|Math For Kids|2
vs7UxCjioRY|8.5|Take away tens|MATH-N-ROLL|2
fUbfahGLCwk|8.6|Count back by tens|Ready Set Educate|7
RbKgIPJm3lc|8.8|Add tens with blocks|MATH-N-ROLL|2
DplFr7glHTM|9.1|Add tens and ones|MATH-N-ROLL|3
HX9_YRWLZeQ|9.2|Jump by tens, then ones|Math Pond|3
fFQrEHr4lPw|9.3|Make a new ten|MATH-N-ROLL|3
KM3BEfbNo58|9.4|Add two-digit numbers|Standards in Elementary|5
Jm3OVzwcnBI|9.5|Another way: add on a hundred chart|MATH-N-ROLL|3
7_pVUP5VeF0|10.1|Put things in order by length|Standards in Elementary|6
q8o7n-A0SC0|10.3|Measure with paper clips|Teaching Without Frills|2
VIQg8e0erEE|10.4|Compare and measure lengths|Boddle Learning|3
yXiWOpxF0Nw|11.1|Tally marks: stomp and count|Shelly & Me|2
Xenoc6Ob8-4|11.2|Picture graphs|Puddle Garden|7
nDaKJBjZszQ|11.3|Bar graphs|Tutoring Hour|4
BO5hobhkaXI|11.4|Show it in a graph|MATH-N-ROLL|7
lc4r2jOwT7E|11.5|Read a graph and answer questions|Puddle Garden|5
-tZ-l7hhtto|12.1|O'clock and half past|MATH-N-ROLL|3
WGtIF5ncQ-Y|12.2|Hour and half hour on a clock|Twinkl Teaching Resources - United States|3
QWMMVC5AyeU|12.3|Tell time: hour or half hour|Learning Time Fun|2
sAYiUZSRmk0|12.4|Two kinds of clocks|Boddle Learning|5
WKeyhZ1d3Yg|13.1|What makes a triangle?|Astral Homeschool|3
tRC_4IMOTSQ|13.2|Sides and corners|Tutoring Hour|3
pr1SnlhrkEQ|13.3 13.4|Make big shapes from small ones|Jessica Willwood|5
KbDXgDeFoG4|13.5|Join shapes and take them apart|Underwater Math|2
RiKPL7imzw0|13.6|Flat and solid shapes|FirstStepReading|6
cF33Y7VtF5Y|13.7|Faces, edges and corners|Learning with Mr. González|5
aJo22qO07-Y|13.8 13.9|Solids made from solids|TenMarks Amazon|2
MVzlbOK_vhU|14.1|Equal parts and fair shares|Homeschool Pop|7
NFJLxia1kGE|14.2|Halves and fourths|Boddle Learning|3
YSnGI5uLbtQ|14.3|One half, one fourth|Miacademy & MiaPrep Learning Channel|5`],
    campfive: ["#learn/", `u0mREOY0xso|place-1|Decimal place value|MATH-N-ROLL|5
yFnj0ZnZVW0|place-2|Write decimals in words|MATH-N-ROLL|4
X0Z3QMKI5Gg|place-3|Powers of 10 song|Numberock|4
RHUl4kZDD6c|place-4|Which decimal is greater?|Numberock|4
sdq2ckDsSbA|place-5|Rounding decimals song|Numberock|3
WYJsQo7ZTC4|whole-1|Multiply in parts: the area model|Numberock|3
9dYXfZZsbzc|whole-2|Long multiplication song|Numberock|3
OYilodqVddA|whole-3|Divide by a two-digit number|MATH-N-ROLL|5
0dPQEKjTFjg|whole-4|What to do with the remainder|LaFountaine of Knowledge|7
vKXqzpz-G0s|fraction-1|Equivalent fractions song|Numberock|2
KEmCZGbd4R8|fraction-2|Mixed numbers and improper fractions|EasyTeaching|4
T5OAS4_hn7c|fraction-3|Add unlike fractions with strips|MATH-N-ROLL|4
4FKpy8zcIF0|fraction-4|Subtract mixed numbers|MATH-N-ROLL|6
yfEJZfkhrxE|fraction-5|Estimate with 0, 1/2 and 1|MATH-N-ROLL|4
hfuIUuELmBk|fraction-6|Fractions are sharing|MATH-N-ROLL|2
QBirp7HMHG4|fraction-7|Multiply fractions with a picture|MATH-N-ROLL|2
jyA2xYo30r4|fraction-8|Will it get bigger or smaller?|TenMarks Amazon|4
65Dvc5njCRg|fraction-9|Divide with unit fractions|MATH-N-ROLL|3
nMZJKGyu-Kk|fraction-10|Keep, change, flip song|Numberock|3
n-OcbG1FlBQ|decimal-1|Add and subtract decimals song|Numberock|3
4vTxinMvRH8|decimal-2|Subtract decimals and trade|MATH-N-ROLL|6
rJa5SNijEAU|decimal-3|Multiply decimals on a grid|MATH-N-ROLL|5
BaUYMYx6u8I|decimal-4|Divide by a decimal|MATH-N-ROLL|4
HMpMNvT4kQ4|rules-1|Parentheses, brackets and braces|Astral Homeschool|5
FCSD8AQS27g|rules-2|Writing expressions song|Numberock|3
Ti-BZCnh2v8|rules-3|Two patterns, side by side|Freckle by Renaissance|1
djTNUp4XIRo|measure-1|Metric units song|Numberock|2
J7y7MUTLFNI|measure-2|Change inches, feet and yards|MATH-N-ROLL|3
1CqGXVi9TlU|measure-3|Count unit cubes|MATH-N-ROLL|4
vPRBO6DhEYA|measure-4|Volume of a box|MATH-N-ROLL|2
YgE550j0syI|measure-5|Volume of joined boxes|MATH-N-ROLL|6
S8ZX1uROWzo|data-2|Line plots song|Numberock|2
p5cCyxKBMsI|data-3|Double bar charts|Twinkl Educational Publishing|5
UvqDQX78cnw|data-4|Which graph should you use?|STEM Spark Zone|4
d6vhjpnfd3c|geometry-1|Ordered pairs song|Numberock|2
zsi3tKMZ1mc|geometry-2|What does a point tell you?|TenMarks Amazon|3
zvMK7DaUHqU|geometry-3|Sort the four-sided shapes|Llama Learning|6`]
  };
  const KINDS = { step: "For this lesson", learn: "Learn the idea", solve: "How to solve it", wow: "Wow!", warm: "Warm up" }, ORDER = ["learn", "solve", "wow", "warm"], SOLVE_FIRST = ["solve", "learn", "wow", "warm"], MOST = { learn: 4, solve: 3, wow: 2, warm: 2 };

  const read = name => (SETS[name] || "").split("\n").filter(Boolean).map(line => {
    const [id, kind, grades, title, channel] = line.split("|"), [from, to] = grades.split("-").map(Number);
    return { id, kind, from, to, title, channel };
  });
  const fits = (v, [a, b]) => v.from <= b && v.to >= a;
  // How well the grades line up: a video for Grades 5 to 12 is a poor match for a game for Grades 2 to 5
  const shared = (v, [a, b]) => (Math.min(v.to, b) - Math.max(v.from, a) + 1) / (b - a + 1);
  const seen = () => { const ids = new Set(); return v => !ids.has(v.id) && ids.add(v.id); };
  const turn = (list, by) => list.map((_, i) => list[(i + by) % list.length]);
  const number = text => [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);

  function forApp(a) {
    const close = (FOR_APP[a.id] || "").split(" ").filter(Boolean).flatMap(read).filter(v => fits(v, a.grades));
    const good = v => shared(v, a.grades) >= .5;
    const warm = [...(a.subject === "maths" ? turn(read("warmmaths").filter(v => fits(v, a.grades) && good(v)), number(a.id)).slice(0, 1) : []), ...turn(read("warmall").filter(v => fits(v, a.grades) && good(v)), number(a.id))];
    const once = seen(), all = [...close, ...warm].filter(once);
    return (a.subject === "logic" ? SOLVE_FIRST : ORDER).flatMap(k => all.filter(v => v.kind === k).slice(0, MOST[k]));
  }
  // A page of apps shows the videos its apps share most, some of each kind
  function forPage(apps, most = { learn: 5, solve: 2, wow: 2 }) {
    const count = new Map(), first = new Map();
    for (const a of apps) for (const v of forApp(a)) { count.set(v.id, (count.get(v.id) || 0) + 1); if (!first.has(v.id)) first.set(v.id, v); }
    const list = [...first.values()].sort((x, y) => count.get(y.id) - count.get(x.id));
    return ORDER.flatMap(k => list.filter(v => v.kind === k).slice(0, most[k] || 0));
  }
  const warmUps = g => ["warmmaths", "warmall"].flatMap(read).filter(v => fits(v, [g, g])).filter(seen());
  const steps = (app = "") => (STEPS[app]?.[1] || "").split("\n").filter(Boolean).map(line => { const [id, lessons, title, channel, minutes] = line.split("|"); return { id, kind: "step", lessons: lessons.split(" "), title, channel, minutes: Number(minutes) }; });
  // The video for the lesson an app is showing. An app says which one it is in its address: #play/1.1/learn
  function step(app, hash) {
    const at = STEPS[app]?.[0], lesson = at && String(hash).startsWith(at) ? hash.slice(at.length).split("/")[0] : "", v = lesson && steps(app).find(v => v.lessons.includes(lesson));
    return v ? { ...v, lesson } : null;
  }
  const here = (a, hash) => { const now = step(a.id, hash); return now ? [now, ...forApp(a).filter(v => v.id !== now.id)] : forApp(a); };
  const all = () => Object.keys(SETS).flatMap(read).filter(seen());
  return { SETS, FOR_APP, STEPS, KINDS, read, forApp, forPage, warmUps, all, steps, step, here };
})();
