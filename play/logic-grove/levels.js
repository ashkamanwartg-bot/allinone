const levels = [
 {
  "id": 1,
  "key": "loop-0",
  "kind": "loop",
  "trail": "Clover Hill",
  "n": 5,
  "route": "0ddddruurdrruluulll"
 },
 {
  "id": 2,
  "key": "sudoku-0",
  "kind": "sudoku",
  "trail": "Clover Hill",
  "rows": "1243 3421 4132 2314",
  "given": "1.4..4..41.22..4",
  "box": 2
 },
 {
  "id": 3,
  "key": "story-0",
  "kind": "story",
  "trail": "Clover Hill",
  "name": "The Picnic Basket",
  "task": "Which fruit did each friend pack?",
  "field": "Fruit",
  "people": [
   "Moss",
   "Wren",
   "Fern"
  ],
  "choices": [
   "Pear Plum Fig"
  ],
  "answers": [
   "Fig",
   "Pear",
   "Plum"
  ],
  "clues": [
   "Everyone chose a different fruit.",
   "The plum is in Fern’s basket.",
   "Wren packed a fruit with four letters."
  ],
  "hint": "Cross off the plum first. How many letters are in each fruit that is left?"
 },
 {
  "id": 4,
  "key": "match-0",
  "kind": "match",
  "trail": "Clover Hill",
  "n": 4,
  "route": "12rrru 7ulddl 8urul"
 },
 {
  "id": 5,
  "key": "mines-0",
  "kind": "mines",
  "trail": "Clover Hill",
  "rows": "x.... ...x. ....x ..... ...xx",
  "given": "..1..1.1.200.2.0.13.001.."
 },
 {
  "id": 6,
  "key": "snake-0",
  "kind": "snake",
  "trail": "Clover Hill",
  "rows": "2345 1gf6 cde7 ba98",
  "given": "23..1gf.c..7.a9."
 },
 {
  "id": 7,
  "key": "yin-0",
  "kind": "yin",
  "trail": "Clover Hill",
  "rows": "xxxo xooo xxxo oooo",
  "given": "x..o.oooxxx...o."
 },
 {
  "id": 8,
  "key": "rect-0",
  "kind": "rect",
  "trail": "Clover Hill",
  "rows": "afggb afggb addce addce addce",
  "given": [
   10,
   9,
   18,
   16,
   19,
   1,
   3
  ]
 },
 {
  "id": 9,
  "key": "tower-0",
  "kind": "tower",
  "trail": "Clover Hill",
  "rows": "2143 3421 4312 1234",
  "given": "2.4....1.3......"
 },
 {
  "id": 10,
  "key": "pair-0",
  "kind": "pair",
  "trail": "Clover Hill",
  "rows": "o.ooo xxx.x o.o.. x...o .oxxx",
  "pairs": "23-3 6-21 9-4 24-19 15-10 22-12 5-0 7-2"
 },
 {
  "id": 11,
  "key": "binary-0",
  "kind": "binary",
  "trail": "Clover Hill",
  "rows": "1001 0110 0101 1010",
  "given": "100..11..101...0"
 },
 {
  "id": 12,
  "key": "dots-0",
  "kind": "dots",
  "trail": "Clover Hill",
  "n": 4,
  "route": "0rrrdlldrrdllluuu",
  "fixed": "0r 4u 13l 11d 14l 6l 7l 3d"
 },
 {
  "id": 13,
  "key": "region-0",
  "kind": "region",
  "trail": "Clover Hill",
  "rows": "BCDA ADCB CABD DBAC",
  "given": "B..AA..BC..D.B.C",
  "zones": "bbba baaa cddd cccd"
 },
 {
  "id": 14,
  "key": "light-0",
  "kind": "light",
  "trail": "Clover Hill",
  "rows": ".10.x .x1.. x2.x1 ..x.. .x2.x"
 },
 {
  "id": 15,
  "key": "four-0",
  "kind": "four",
  "trail": "Clover Hill",
  "rows": "XOOXX XXXOX OOOXO XOXOO XOXXO",
  "given": "XO.XXX..OX.OOX.X....XO..O"
 },
 {
  "id": 16,
  "key": "trail-0",
  "kind": "trail",
  "trail": "Clover Hill",
  "n": 5,
  "route": "7rurddldrdllulur",
  "rocks": [
   1,
   5,
   2,
   21
  ]
 },
 {
  "id": 17,
  "key": "pic-0",
  "kind": "pic",
  "trail": "Clover Hill",
  "rows": "..x.. .xxx. ..x.. xxxxx ..x.."
 },
 {
  "id": 18,
  "key": "futo-0",
  "kind": "futo",
  "trail": "Clover Hill",
  "rows": "3142 2314 4231 1423",
  "given": "...2.3....3.1...",
  "signs": "8d 9r 3d 12r 9d 5d 8r 1d 2d 7d 6r 13r 4r 11d 1r 0r"
 },
 {
  "id": 19,
  "key": "split-0",
  "kind": "split",
  "trail": "Clover Hill",
  "rows": "##cc #aac #dab ddbb"
 },
 {
  "id": 20,
  "key": "orbit-0",
  "kind": "orbit",
  "trail": "Clover Hill",
  "rows": "xo... ...xo x.... o..x. ox.o."
 },
 {
  "id": 21,
  "key": "touch-0",
  "kind": "touch",
  "trail": "Clover Hill",
  "rows": "DBCEA EADBC BCEAD ADBCE CEADB",
  "given": ".BC....DB..CE...DB.EC..DB"
 },
 {
  "id": 22,
  "key": "arrow-0",
  "kind": "arrow",
  "trail": "Clover Hill",
  "rows": "9418 fgeb 6dc5 732a",
  "given": ".41.fgeb6..5...a"
 },
 {
  "id": 23,
  "key": "bridge-0",
  "kind": "bridge",
  "trail": "Clover Hill",
  "n": 5,
  "route": "0-10:2 10-14 14-24:2 14-4 0-2:2 10-20:2 20-22:2"
 },
 {
  "id": 24,
  "key": "abc-0",
  "kind": "abc",
  "trail": "Clover Hill",
  "rows": "C.AB .BCA BA.C ACB."
 },
 {
  "id": 25,
  "key": "rays-0",
  "kind": "rays",
  "trail": "Clover Hill",
  "rows": "-22-| ||||| 4--34 ||-2| --|||"
 },
 {
  "id": 26,
  "key": "diagonal-0",
  "kind": "diagonal",
  "trail": "Clover Hill",
  "rows": "56eg 47fd 38cb 219a",
  "given": "5..g.7f..8..219a"
 },
 {
  "id": 27,
  "key": "parity-0",
  "kind": "parity",
  "trail": "Clover Hill",
  "rows": "563412 142653 314526 256134 425361 631245",
  "given": "..341....653.14...25..3.425...6..2.5",
  "box": 3
 },
 {
  "id": 28,
  "key": "count-0",
  "kind": "count",
  "trail": "Clover Hill",
  "n": 5,
  "route": "0ddrurrddruuullll",
  "counts": [
   12,
   15,
   16,
   17,
   22,
   23,
   24
  ]
 },
 {
  "id": 29,
  "key": "fleet-0",
  "kind": "fleet",
  "trail": "Clover Hill",
  "rows": ".xx.x. ...... x..xxx x..... x.xx.. .....x",
  "given": "-.>.....-...^..<.>......v..........o"
 },
 {
  "id": 30,
  "key": "mosaic-0",
  "kind": "mosaic",
  "trail": "Clover Hill",
  "rows": "..x.. .xxx. xx.xx .xxx. ..x..",
  "given": [
   1,
   2,
   3,
   4,
   5,
   7,
   8,
   9,
   10,
   13,
   14,
   15,
   16,
   17,
   18,
   19,
   21,
   22,
   23
  ]
 },
 {
  "id": 31,
  "key": "quad-0",
  "kind": "quad",
  "trail": "Clover Hill",
  "rows": "4321 3214 2143 1432",
  "given": "4....214........",
  "quad": [
   1,
   10,
   0,
   9,
   6
  ]
 },
 {
  "id": 32,
  "key": "rail-0",
  "kind": "rail",
  "trail": "Clover Hill",
  "n": 5,
  "route": "5urrdddlldr",
  "fixed": [
   15,
   17
  ]
 },
 {
  "id": 33,
  "key": "worms-0",
  "kind": "worms",
  "trail": "Clover Hill",
  "rows": "462531 135264 621453 354126 546312 213645",
  "given": ".62..11.526.6.1.5..54.2....31221.6..",
  "box": 3,
  "worms": [
   [
    28,
    22,
    27,
    20,
    19,
    26
   ],
   [
    13,
    18,
    25
   ],
   [
    2,
    7,
    0
   ]
  ]
 },
 {
  "id": 34,
  "key": "pearl-0",
  "kind": "pearl",
  "trail": "Clover Hill",
  "n": 5,
  "route": "0drrrdddruuuullll",
  "white": [
   6,
   7,
   13,
   18,
   19,
   9,
   3,
   1
  ],
  "black": [
   8,
   4
  ]
 },
 {
  "id": 35,
  "key": "domino-0",
  "kind": "domino",
  "trail": "Clover Hill",
  "rows": "15432066 44601140 33656252 12432322 64105536 03601241 50505413",
  "tiles": "eebbccdd aaffkkhh iijnggll mqjnooxx mqvvwwpp uyzrsstt uyzrAABB",
  "given": [
   30,
   28,
   10,
   12,
   46
  ]
 },
 {
  "id": 36,
  "key": "cross-0",
  "kind": "cross",
  "trail": "Clover Hill",
  "n": 5,
  "route": "0ddddruuurdrrddlluruurullll",
  "fixed": [
   2,
   7,
   21,
   3,
   11
  ]
 },
 {
  "id": 37,
  "key": "cage-0",
  "kind": "cage",
  "trail": "Clover Hill",
  "rows": "3214 1432 4321 2143",
  "zones": "kddb hhbb aacb aacj",
  "box": 2
 },
 {
  "id": 38,
  "key": "overlap-0",
  "kind": "overlap",
  "trail": "Clover Hill",
  "rows": "4213## 3124## 143241 234132 ##2413 ##1324",
  "given": "..1.##3124##....4.2.4.32##.413##1324",
  "box": 2,
  "origins": [
   0,
   14
  ],
  "size": 4
 },
 {
  "id": 39,
  "key": "loop-1",
  "kind": "loop",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0ddrrdrrdlldrrruuuuuldluldlul"
 },
 {
  "id": 40,
  "key": "sudoku-1",
  "kind": "sudoku",
  "trail": "Pebble Brook",
  "rows": "324165 516243 431526 652314 263451 145632",
  "given": "3..1..5.62.....52...2..4.6..51145...",
  "box": 3
 },
 {
  "id": 41,
  "key": "story-1",
  "kind": "story",
  "trail": "Pebble Brook",
  "name": "Lantern Parade",
  "task": "Who walked in each place?",
  "field": "Place",
  "people": [
   "Ivy",
   "Birch",
   "Nori",
   "Lark"
  ],
  "choices": [
   "1 2 3 4"
  ],
  "answers": [
   "2",
   "3",
   "1",
   "4"
  ],
  "clues": [
   "Four friends walked in a line. Each had a different place.",
   "Lark walked last.",
   "Birch walked just behind Ivy.",
   "Nori walked ahead of Ivy."
  ],
  "hint": "Ivy and Birch walk as a pair. Who fits in front of both?"
 },
 {
  "id": 42,
  "key": "match-1",
  "kind": "match",
  "trail": "Pebble Brook",
  "n": 5,
  "route": "0rrrrd 8llldd 20rrrruu 13dluld"
 },
 {
  "id": 43,
  "key": "mines-1",
  "kind": "mines",
  "trail": "Pebble Brook",
  "rows": "x..... ..x... xx.... .....x ....x. .x....",
  "given": "..110034..00..2..12...2.11.1.21...11"
 },
 {
  "id": 44,
  "key": "snake-1",
  "kind": "snake",
  "trail": "Pebble Brook",
  "rows": "abef 9cdg 8543 7612",
  "given": ".b..9c.g...3761."
 },
 {
  "id": 45,
  "key": "yin-1",
  "kind": "yin",
  "trail": "Pebble Brook",
  "rows": "xxxxx xoooo xxxxo xoooo xxxxx",
  "given": ".x.x.x..o.x.xx...o.o.x.xx"
 },
 {
  "id": 46,
  "key": "rect-1",
  "kind": "rect",
  "trail": "Pebble Brook",
  "rows": "ffabbb ffadee ffadee ffadee ccghhh ccghhh",
  "given": [
   2,
   3,
   30,
   21,
   23,
   19,
   26,
   29
  ]
 },
 {
  "id": 47,
  "key": "tower-1",
  "kind": "tower",
  "trail": "Pebble Brook",
  "rows": "1324 2431 4213 3142",
  "given": ".324.........1.."
 },
 {
  "id": 48,
  "key": "pair-1",
  "kind": "pair",
  "trail": "Pebble Brook",
  "rows": "xxxo.o o..xx. x..oo. ..o... ..xxox ooo.x.",
  "pairs": "1-31 34-28 29-5 26-32 12-30 27-15 2-20 9-3 0-6 10-16"
 },
 {
  "id": 49,
  "key": "binary-1",
  "kind": "binary",
  "trail": "Pebble Brook",
  "rows": "010101 110010 101001 001101 010110 101010",
  "given": "0.0..1.1..1.101.0.0..10.0...1.1.1.10"
 },
 {
  "id": 50,
  "key": "dots-1",
  "kind": "dots",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0rrrrrdddddlllllurrrruuulddluulddluuu",
  "fixed": "34l 7d 8l 27r 9d 14u 26r 18u 4r 23d 11d 25r 17d 12u 2r 32l"
 },
 {
  "id": 51,
  "key": "region-1",
  "kind": "region",
  "trail": "Pebble Brook",
  "rows": "EBDCA DABEC AECBD CDEAB BCADE",
  "given": "EBD..D.BE.A..B....A..C.D.",
  "zones": "aaaab cabbb ccccb dddde deeee"
 },
 {
  "id": 52,
  "key": "light-1",
  "kind": "light",
  "trail": "Pebble Brook",
  "rows": "1.x11x x....2 ....1x 1x2x2. 1...x. x....."
 },
 {
  "id": 53,
  "key": "four-1",
  "kind": "four",
  "trail": "Pebble Brook",
  "rows": "OXXOOX XXXOOX OXXOXX OOOXXO XXOXOO OOOXXO",
  "given": "OXXO.X..X..X.XX.XXOO.X.O.....O.O.X.."
 },
 {
  "id": 54,
  "key": "trail-1",
  "kind": "trail",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "8ddlddluuuruuld",
  "rocks": [
   34,
   3,
   27,
   5,
   17
  ]
 },
 {
  "id": 55,
  "key": "pic-1",
  "kind": "pic",
  "trail": "Pebble Brook",
  "rows": "...x... ..xx... .xxx.x. xxxx.xx ...x... xxxxxxx .xxxxx."
 },
 {
  "id": 56,
  "key": "futo-1",
  "kind": "futo",
  "trail": "Pebble Brook",
  "rows": "24513 32145 41352 15234 53421",
  "given": ".4....214..........4....1",
  "signs": "20r 19d 22r 13r 15r 13d 10d 5d 7d 0d 4d 5r 21r 17r 12d 8d 16d 6r 3r 17d 16r 2d 8r 3d 7r"
 },
 {
  "id": 57,
  "key": "split-1",
  "kind": "split",
  "trail": "Pebble Brook",
  "rows": "#ddd ##d# ccc# acb# aabb a#b#"
 },
 {
  "id": 58,
  "key": "orbit-1",
  "kind": "orbit",
  "trail": "Pebble Brook",
  "rows": "xo.... ...x.x ...o.o .o.xox .x...o ....xo"
 },
 {
  "id": 59,
  "key": "touch-1",
  "kind": "touch",
  "trail": "Pebble Brook",
  "rows": "ECDAB ABECD CDABE BECDA DABEC",
  "given": "...A.....D.DA.E.E.DA..B.C"
 },
 {
  "id": 60,
  "key": "arrow-1",
  "kind": "arrow",
  "trail": "Pebble Brook",
  "rows": "2431 9e87 gfd5 bca6",
  "given": "...1...7gf..bca6"
 },
 {
  "id": 61,
  "key": "bridge-1",
  "kind": "bridge",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0-24 0-5:2 5-35 24-27:2 35-32:2 27-9:2 32-30:2 9-7:2 7-19:2"
 },
 {
  "id": 62,
  "key": "abc-1",
  "kind": "abc",
  "trail": "Pebble Brook",
  "rows": ".BAC A.CB BC.A CAB."
 },
 {
  "id": 63,
  "key": "rays-1",
  "kind": "rays",
  "trail": "Pebble Brook",
  "rows": "3-|||| ||||-| ||-4-| 5--4-5 ||||-| 113--3"
 },
 {
  "id": 64,
  "key": "diagonal-1",
  "kind": "diagonal",
  "trail": "Pebble Brook",
  "rows": "5432 6bc1 7agd 89fe",
  "given": "..3...c1..gd.9fe"
 },
 {
  "id": 65,
  "key": "parity-1",
  "kind": "parity",
  "trail": "Pebble Brook",
  "rows": "521634 364251 645123 213465 136542 452316",
  "given": "52.6..3...51...1.32....5..6.4.4.23..",
  "box": 3
 },
 {
  "id": 66,
  "key": "count-1",
  "kind": "count",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0rddrdrdruurdddlllulluuuu",
  "counts": [
   2,
   8,
   9,
   10,
   11,
   15,
   19,
   30,
   31
  ]
 },
 {
  "id": 67,
  "key": "fleet-1",
  "kind": "fleet",
  "trail": "Pebble Brook",
  "rows": "..x.xx x..... x..xxx ...... ...... x.xxx.",
  "given": "..o..>....-.v..............-..o..+.."
 },
 {
  "id": 68,
  "key": "mosaic-1",
  "kind": "mosaic",
  "trail": "Pebble Brook",
  "rows": ".x..x. ..xx.. xxxxxx .xxxx. .x..x. x....x",
  "given": [
   0,
   1,
   2,
   3,
   4,
   6,
   7,
   10,
   12,
   13,
   14,
   17,
   18,
   19,
   21,
   22,
   23,
   24,
   25,
   26,
   28,
   29,
   33,
   34,
   35
  ]
 },
 {
  "id": 69,
  "key": "quad-1",
  "kind": "quad",
  "trail": "Pebble Brook",
  "rows": "54321 42513 35142 21435 13254",
  "given": "5.....251...........1..5.",
  "quad": [
   13,
   5,
   3,
   7,
   10,
   12
  ]
 },
 {
  "id": 70,
  "key": "rail-1",
  "kind": "rail",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0drurrdddddrr",
  "fixed": [
   21,
   15,
   9
  ]
 },
 {
  "id": 71,
  "key": "worms-1",
  "kind": "worms",
  "trail": "Pebble Brook",
  "rows": "453261 621543 516324 234156 365412 142635",
  "given": ".53.6..2..4..1.3.423.1..3.541.1.2..5",
  "box": 3,
  "worms": [
   [
    15,
    20,
    26,
    25
   ],
   [
    21,
    16,
    11
   ],
   [
    0,
    1,
    6
   ]
  ]
 },
 {
  "id": 72,
  "key": "pearl-1",
  "kind": "pearl",
  "trail": "Pebble Brook",
  "n": 6,
  "route": "0rddrddrruurdddlllluluuuu",
  "white": [
   7,
   20,
   27,
   22,
   23,
   29,
   34,
   32,
   18,
   6
  ],
  "black": [
   26,
   28,
   35
  ]
 },
 {
  "id": 73,
  "key": "domino-1",
  "kind": "domino",
  "trail": "Pebble Brook",
  "rows": "66664554 52122615 24013402 62642313 01441365 40310050 33012355",
  "tiles": "aabggcdd eebffcll iijnkkhh mmjnwoot qqrrwppt uuzvssBB yyzvAAxx",
  "given": [
   32,
   6,
   2,
   52
  ]
 },
 {
  "id": 74,
  "key": "cross-1",
  "kind": "cross",
  "trail": "Pebble Brook",
  "n": 5,
  "route": "0rddddluurrrrddlluruurulldllu",
  "fixed": [
   24,
   0,
   1,
   19,
   9
  ]
 },
 {
  "id": 75,
  "key": "cage-1",
  "kind": "cage",
  "trail": "Pebble Brook",
  "rows": "2143 4321 3214 1432",
  "zones": "pbaa bbba gfeh ffeh",
  "box": 2
 },
 {
  "id": 76,
  "key": "overlap-1",
  "kind": "overlap",
  "trail": "Pebble Brook",
  "rows": "3241#### 4132#### 241342## 132431## ##321423 ##412314 ####4231 ####3142",
  "given": "...1####4...####.41.42##132.3.####3.....##41231.####4231####3..2",
  "box": 2,
  "origins": [
   0,
   18,
   36
  ],
  "size": 4
 },
 {
  "id": 77,
  "key": "loop-2",
  "kind": "loop",
  "trail": "Maple Wood",
  "n": 7,
  "route": "0rdddrdruuuurdrurddddluuldddldlulluuuuu"
 },
 {
  "id": 78,
  "key": "sudoku-2",
  "kind": "sudoku",
  "trail": "Maple Wood",
  "rows": "412365 563214 135426 624531 346152 251643",
  "given": "4.2.65.6.2..1.5..6...53..46.52....4.",
  "box": 3
 },
 {
  "id": 79,
  "key": "story-2",
  "kind": "story",
  "trail": "Maple Wood",
  "name": "The Cookie Cart",
  "task": "How many cookies did each baker make?",
  "field": "Cookies",
  "people": [
   "Lily",
   "Roo",
   "Hazel",
   "Bee"
  ],
  "choices": [
   "2 4 6 8"
  ],
  "answers": [
   "6",
   "4",
   "2",
   "8"
  ],
  "clues": [
   "Use each batch size once.",
   "Lily baked four more cookies than Hazel.",
   "Bee baked twice as many cookies as Roo.",
   "Hazel baked fewer cookies than Roo."
  ],
  "hint": "Test the pairs that double, then check which two remaining amounts differ by four."
 },
 {
  "id": 80,
  "key": "match-2",
  "kind": "match",
  "trail": "Maple Wood",
  "n": 6,
  "route": "8ulldrd 12dddrrr 34ruuuuul 3drdddl 21uldldr"
 },
 {
  "id": 81,
  "key": "mines-2",
  "kind": "mines",
  "trail": "Maple Wood",
  "rows": "..xxx.. ....... ....x.x .x..... .x..... .....x. ......x",
  "given": ".1...1.01..331.11..2.2....2...201.111.01.2000.12."
 },
 {
  "id": 82,
  "key": "snake-2",
  "kind": "snake",
  "trail": "Maple Wood",
  "rows": "bclmp adkno 9eji1 8fgh2 76543",
  "given": "b...p..kno9..i1...h....4."
 },
 {
  "id": 83,
  "key": "yin-2",
  "kind": "yin",
  "trail": "Maple Wood",
  "rows": "xxxxxx xooooo xxxxxo xooooo xxxxxo xooooo",
  "given": "xx.x..x.ooo.xx...o......xxx...x..o.o"
 },
 {
  "id": 84,
  "key": "rect-2",
  "kind": "rect",
  "trail": "Maple Wood",
  "rows": "eeeeegd ffbbbgd ffbbbgd aahhigd aahhigd aahhigd ccccccd",
  "given": [
   29,
   18,
   47,
   41,
   3,
   7,
   5,
   31,
   32
  ]
 },
 {
  "id": 85,
  "key": "tower-2",
  "kind": "tower",
  "trail": "Maple Wood",
  "rows": "54312 25143 41235 32451 13524",
  "given": ".......1....2...2.5....2."
 },
 {
  "id": 86,
  "key": "pair-2",
  "kind": "pair",
  "trail": "Maple Wood",
  "rows": "oo....x xxoxxox .ooxox. oxo..x. xox..oo o....xo .oxx.ox",
  "pairs": "40-35 22-21 26-23 6-1 7-0 13-34 8-15 17-16 30-33 11-18 45-47 10-9 44-43 48-41 19-12 28-29"
 },
 {
  "id": 87,
  "key": "binary-2",
  "kind": "binary",
  "trail": "Maple Wood",
  "rows": "010101 110010 101100 010011 101010 001101",
  "given": "..01.11.0...101100..0.1......0..11.."
 },
 {
  "id": 88,
  "key": "dots-2",
  "kind": "dots",
  "trail": "Maple Wood",
  "n": 6,
  "route": "0rrrrrdlllldrrrrdlllldrrrrdllllluuuuu",
  "fixed": "35l 15r 2r 20l 6u 19d 0r 29d 31l 5d 30u 22l 9l 7d"
 },
 {
  "id": 89,
  "key": "region-2",
  "kind": "region",
  "trail": "Maple Wood",
  "rows": "ACDBE EABCD CBEDA BDAEC DECAB",
  "given": "A...E..B.D..E..B.A..DE.A.",
  "zones": "aaaab acbbb cccdb ecddd eeeed"
 },
 {
  "id": 90,
  "key": "light-2",
  "kind": "light",
  "trail": "Maple Wood",
  "rows": "...x3x1 x.0.x.. ...0200 .x.1x.. ..x.... 1.2x1.x x1...x."
 },
 {
  "id": 91,
  "key": "four-2",
  "kind": "four",
  "trail": "Maple Wood",
  "rows": "XOOXOXO OOOXOXX XXOOXXX OOXXXOX OXOOXOO XOOXOOX XXXOXXX",
  "given": ".OO.O..O..XOXXXXOO.XX.....O.O...X..XO..O......X.X"
 },
 {
  "id": 92,
  "key": "trail-2",
  "kind": "trail",
  "trail": "Maple Wood",
  "n": 7,
  "route": "20llldluuulddddluuuu",
  "rocks": [
   4,
   40,
   39,
   46,
   37,
   31
  ]
 },
 {
  "id": 93,
  "key": "pic-2",
  "kind": "pic",
  "trail": "Maple Wood",
  "rows": "xx.....xx xxx...xxx xxxx.xxxx .xxxxxxx. ..xxxxx.. .xxxxxxx. .xx.x.xxx .x..x..x."
 },
 {
  "id": 94,
  "key": "futo-2",
  "kind": "futo",
  "trail": "Maple Wood",
  "rows": "13524 25143 54312 32451 41235",
  "given": "13.......3...1.3.........",
  "signs": "17r 0r 7r 1r 9d 3d 6r 21r 18d 15d 14d 16d 13r 6d 10r 15r 3r 8d 11r 19d 17d 7d 2r 22r 11d"
 },
 {
  "id": 95,
  "key": "split-2",
  "kind": "split",
  "trail": "Maple Wood",
  "rows": "#aaa## #ab### cab##d c#bbbd cccddd"
 },
 {
  "id": 96,
  "key": "orbit-2",
  "kind": "orbit",
  "trail": "Maple Wood",
  "rows": "...o... xo.xox. ....o.. xox.x.. o...... o...... x...ox."
 },
 {
  "id": 97,
  "key": "touch-2",
  "kind": "touch",
  "trail": "Maple Wood",
  "rows": "BAECFD CFDBAE AECFDB DBAECF ECFDBA FDBAEC",
  "given": "BA..F.C....EA..F.B.B......FD.A..B..."
 },
 {
  "id": 98,
  "key": "arrow-2",
  "kind": "arrow",
  "trail": "Maple Wood",
  "rows": "79685 cdfe3 bhpa2 glon4 kimj1",
  "given": "7..85cd.e3..p.......k...1"
 },
 {
  "id": 99,
  "key": "bridge-2",
  "kind": "bridge",
  "trail": "Maple Wood",
  "n": 7,
  "route": "0-4 0-28:2 28-32 32-11:2 4-6:2 28-42:2 6-27:2 27-41:2 41-36:2 42-47 11-8"
 },
 {
  "id": 100,
  "key": "abc-2",
  "kind": "abc",
  "trail": "Maple Wood",
  "rows": ".CAB. BA..C A.C.B ..BCA CB.A."
 },
 {
  "id": 101,
  "key": "rays-2",
  "kind": "rays",
  "trail": "Maple Wood",
  "rows": "2--4-40 3--|||2 ||--||| -5-|-|| -|---84 ||||-|| 122-|||"
 },
 {
  "id": 102,
  "key": "diagonal-2",
  "kind": "diagonal",
  "trail": "Maple Wood",
  "rows": "cdepn bfjmo agikl 89h13 76542",
  "given": "..ep.b..moa..kl.9.1......"
 },
 {
  "id": 103,
  "key": "parity-2",
  "kind": "parity",
  "trail": "Maple Wood",
  "rows": "462351 531642 324165 615234 143526 256413",
  "given": "...35..316..3.4...61.23.1..5262.6.13",
  "box": 3
 },
 {
  "id": 104,
  "key": "count-2",
  "kind": "count",
  "trail": "Maple Wood",
  "n": 7,
  "route": "0drdlddrrurrrdllddrruruuuululllll",
  "counts": [
   6,
   9,
   10,
   11,
   16,
   17,
   18,
   19,
   22,
   35,
   36,
   37,
   39,
   44,
   48
  ]
 },
 {
  "id": 105,
  "key": "fleet-2",
  "kind": "fleet",
  "trail": "Maple Wood",
  "rows": ".x..... .x.xxx. ....... x.x.x.x ..x.x.x ..x.x.. x.x....",
  "given": "..-.....v...............-^.^...........v........."
 },
 {
  "id": 106,
  "key": "mosaic-2",
  "kind": "mosaic",
  "trail": "Maple Wood",
  "rows": "...x... .x.x.x. ..xxx.. xxx.xxx ..xxx.. .x.x.x. ...x...",
  "given": [
   0,
   1,
   2,
   6,
   7,
   8,
   9,
   10,
   12,
   14,
   16,
   17,
   18,
   19,
   20,
   22,
   23,
   24,
   27,
   33,
   35,
   38,
   39,
   40,
   41,
   42,
   43,
   45,
   46,
   48
  ]
 },
 {
  "id": 107,
  "key": "quad-2",
  "kind": "quad",
  "trail": "Maple Wood",
  "rows": "25413 54132 13254 32541 41325",
  "given": "2....5...2.............25",
  "quad": [
   12,
   18,
   2,
   0,
   11,
   15
  ]
 },
 {
  "id": 108,
  "key": "rail-2",
  "kind": "rail",
  "trail": "Maple Wood",
  "n": 7,
  "route": "28uuuurrdrdlldrrrrdldluldd",
  "fixed": [
   1,
   24,
   44,
   23,
   9,
   26
  ]
 },
 {
  "id": 109,
  "key": "worms-2",
  "kind": "worms",
  "trail": "Maple Wood",
  "rows": "425316 163542 234165 651423 546231 312654",
  "given": ".2531.1.3..223.16.651.2...62.13..6.4",
  "box": 3,
  "worms": [
   [
    22,
    28,
    21
   ],
   [
    1,
    8,
    14
   ],
   [
    30,
    25,
    24
   ]
  ]
 },
 {
  "id": 110,
  "key": "pearl-2",
  "kind": "pearl",
  "trail": "Maple Wood",
  "n": 7,
  "route": "0rrrrdrrddldluululddrdddluulluuuu",
  "white": [
   1,
   3,
   12,
   20,
   25,
   16,
   31,
   38,
   37,
   29,
   21,
   7
  ],
  "black": [
   0,
   13,
   30,
   28
  ]
 },
 {
  "id": 111,
  "key": "domino-2",
  "kind": "domino",
  "trail": "Maple Wood",
  "rows": "31403166 41524100 51355644 20035264 36134221 21632305 55604026",
  "tiles": "eabbccdd eafjgghh iifjooll mmrnskpp uqrnsktt uqvvAwxx yyzzAwBB",
  "given": [
   6,
   24,
   33
  ]
 },
 {
  "id": 112,
  "key": "cross-2",
  "kind": "cross",
  "trail": "Maple Wood",
  "n": 6,
  "route": "0dddddrrrrrulllluruuldrrdrruluurdllulll",
  "fixed": [
   18,
   13,
   3,
   33,
   30,
   29
  ]
 },
 {
  "id": 113,
  "key": "cage-2",
  "kind": "cage",
  "trail": "Maple Wood",
  "rows": "426315 351462 632154 145623 564231 213546",
  "zones": "Iwwaee bycahe bycahj ldFahj ldggii uuggii",
  "box": 3
 },
 {
  "id": 114,
  "key": "overlap-2",
  "kind": "overlap",
  "trail": "Maple Wood",
  "rows": "452613### 631425### 145236### 263154### 314562143 526341265 ###425316 ###613524 ###154632 ###236451",
  "given": "...6..###..1.2.###14.23.###26315.###3145....3526..126.###4.53.6###6.3.2.###....3.###.36.5.",
  "box": 3,
  "origins": [
   0,
   39
  ],
  "size": 6
 },
 {
  "id": 115,
  "key": "loop-3",
  "kind": "loop",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "0rdrurdddrurdrrdldrdldlulllldluurrrrrullluulddluuuu"
 },
 {
  "id": 116,
  "key": "sudoku-3",
  "kind": "sudoku",
  "trail": "Moonlit Peak",
  "rows": "921876345 345291786 786435921 638954172 594712638 172368594 419627853 267583419 853149267",
  "given": ".218....53.5.91..6.86.3.92...895...2.9.7.263.1723.8.9.41..278..2..583.1..53.4...7",
  "box": 3
 },
 {
  "id": 117,
  "key": "story-3",
  "kind": "story",
  "trail": "Moonlit Peak",
  "name": "Music Under the Oak",
  "task": "Match each musician to an instrument.",
  "field": "Music",
  "people": [
   "Reed",
   "Mica",
   "Olive",
   "Sky",
   "Pip"
  ],
  "choices": [
   "Flute Drum Harp Bell Lute"
  ],
  "answers": [
   "Drum",
   "Lute",
   "Flute",
   "Bell",
   "Harp"
  ],
  "clues": [
   "Each friend plays a different instrument.",
   "Olive plays the only instrument with five letters.",
   "Pip and Mica play the two string instruments, harp and lute.",
   "Reed keeps the beat with two sticks on a drum.",
   "Mica plays an instrument starting with L."
  ],
  "hint": "Use the letter count to find Olive’s instrument. Then separate the two strings."
 },
 {
  "id": 118,
  "key": "match-3",
  "kind": "match",
  "trail": "Moonlit Peak",
  "n": 7,
  "route": "12rulllll 0ddddddr 36uuuurdd 30ddrrrruu 27uldddll 31rulurul"
 },
 {
  "id": 119,
  "key": "mines-3",
  "kind": "mines",
  "trail": "Moonlit Peak",
  "rows": "x....... ......x. ........ .xx..... ......xx xx...... ........ .x..x.x.",
  "given": ".100...111..01.1..2.0..1...101223.31......100..233211.11..11.2.1"
 },
 {
  "id": 120,
  "key": "snake-3",
  "kind": "snake",
  "trail": "Moonlit Peak",
  "rows": "fgh23 eji14 dkpo5 clmn6 ba987",
  "given": "fg......1...po...m.....87"
 },
 {
  "id": 121,
  "key": "yin-3",
  "kind": "yin",
  "trail": "Moonlit Peak",
  "rows": "xxxxxo xooooo xxxxxo xooooo xxxxxo xooooo",
  "given": "x.x..oxo...oxx..x..o.....x..x...o..o"
 },
 {
  "id": 122,
  "key": "rect-3",
  "kind": "rect",
  "trail": "Moonlit Peak",
  "rows": "iihhhhhg iiebbbbg iiebbbbg iiedcccg jjedcccg jjedcccg aaaaaffg aaaaaffg",
  "given": [
   59,
   14,
   28,
   43,
   34,
   61,
   55,
   2,
   16,
   32
  ]
 },
 {
  "id": 123,
  "key": "tower-3",
  "kind": "tower",
  "trail": "Moonlit Peak",
  "rows": "42315 21453 34521 15234 53142",
  "given": ".....2.............45...2"
 },
 {
  "id": 124,
  "key": "pair-3",
  "kind": "pair",
  "trail": "Moonlit Peak",
  "rows": "ooo.xoo. x.oo...o oxxxo.x. xo.x..x. .o.xxx.x x.oxxo.o .oo..xo. ox.o.x.x",
  "pairs": "43-42 24-16 61-59 39-15 4-2 36-20 27-25 44-45 63-47 35-33 37-5 53-50 22-6 40-56 19-11 57-49 17-1 30-54 18-10 8-0"
 },
 {
  "id": 125,
  "key": "binary-3",
  "kind": "binary",
  "trail": "Moonlit Peak",
  "rows": "01101100 10101001 01010011 10100110 01011001 00110101 11001010 10010110",
  "given": "..10.10.1....0.......0.110..0...010..0..0...010..1..1.10..0..1.."
 },
 {
  "id": 126,
  "key": "dots-3",
  "kind": "dots",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "0dddddddrrrrrrruuuuuuulddddddllllluuuuurddddruuuurddddruuuuulllll",
  "fixed": "2l 24d 17u 54l 21u 31u 37u 6d 22d 11r 56r 16d 9r 30d 3l 38d 29u 55u 59r 48d 1l"
 },
 {
  "id": 127,
  "key": "region-3",
  "kind": "region",
  "trail": "Moonlit Peak",
  "rows": "DCBFAE EFADCB BDCEFA CBDAEF AEFBDC FAECBD",
  "given": "...F.EEFAD............EF.E.B...AEC..",
  "zones": "aaaaab abbbbb cccccc dddddd eeeeee ffffff"
 },
 {
  "id": 128,
  "key": "light-3",
  "kind": "light",
  "trail": "Moonlit Peak",
  "rows": ".x...02x ..00..x2 ....x..0 x.1.2x1. 1.x..1.. 1......x x12x.... ..x.0.x."
 },
 {
  "id": 129,
  "key": "four-3",
  "kind": "four",
  "trail": "Moonlit Peak",
  "rows": "OOOXOXOO OXXXOXXX XXOOXXOO OOXOXOXO XXXOXXOO OOOXOXOX OXOXOXOX XOXOXOXO",
  "given": "..O.OX.....X..XX...OXX.OO.....XO.X..X..O.......X.X.....XXO.OX.XO"
 },
 {
  "id": 130,
  "key": "trail-3",
  "kind": "trail",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "41uruuluurrrrrdlldldrdldldldrrrruruulurrd",
  "rocks": [
   55,
   10,
   11,
   52,
   44,
   22,
   16
  ]
 },
 {
  "id": 131,
  "key": "pic-3",
  "kind": "pic",
  "trail": "Moonlit Peak",
  "rows": ".....x.... ....xxx.x. ...xxxxxx. ..xxxxxxx. .xxxxxxxxx ..x....xx. ..x.xx..x. ..x.xx..x. ..x....xx. ..xxxxxxx."
 },
 {
  "id": 132,
  "key": "futo-3",
  "kind": "futo",
  "trail": "Moonlit Peak",
  "rows": "456312 523461 632154 165243 341625 214536",
  "given": "...3.........3.....6..4........1.5..",
  "signs": "14r 8d 3r 27d 8r 32r 7d 15r 27r 21r 6d 10r 29d 9d 20r 4r 19r 12d 28r 6r 25r 18r 22d 10d 0d 22r 12r 21d 34r 28d 5d 16r 3d 26d 18d 2d"
 },
 {
  "id": 133,
  "key": "split-3",
  "kind": "split",
  "trail": "Moonlit Peak",
  "rows": "####dd# c#dddb# ccdbbba #cbbaaa #ccaa##"
 },
 {
  "id": 134,
  "key": "orbit-3",
  "kind": "orbit",
  "trail": "Moonlit Peak",
  "rows": ".......o .x...xox .oo..... ..xox... ........ ......x. x...x.o. o...o.ox"
 },
 {
  "id": 135,
  "key": "touch-3",
  "kind": "touch",
  "trail": "Moonlit Peak",
  "rows": "FECDAB DABFEC BFECDA CDABFE ABFECD ECDABF",
  "given": "F..D...A..E.B....A.D......FE.D..D..."
 },
 {
  "id": 136,
  "key": "arrow-3",
  "kind": "arrow",
  "trail": "Moonlit Peak",
  "rows": "6ab4e 2chfg 71plm 5djnk 89i3o",
  "given": ".a..e.c....1pl.....k..i.."
 },
 {
  "id": 137,
  "key": "bridge-3",
  "kind": "bridge",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "0-6:2 6-54 0-16 54-49:2 49-33 16-32 16-18 18-20 33-37:2 37-21:2 32-56:2 56-63:2 63-47"
 },
 {
  "id": 138,
  "key": "abc-3",
  "kind": "abc",
  "trail": "Moonlit Peak",
  "rows": "..CBA .BAC. A.B.C BC.A. CA..B"
 },
 {
  "id": 139,
  "key": "rays-3",
  "kind": "rays",
  "trail": "Moonlit Peak",
  "rows": "5---4-|| |---5-31 |-|-|||1 3-||---| 4--||||- ||-4-24- |-|1-2|1 --4-||||"
 },
 {
  "id": 140,
  "key": "diagonal-3",
  "kind": "diagonal",
  "trail": "Moonlit Peak",
  "rows": "678kl 59jom 4ainp 3bhgf 21cde",
  "given": ".7.k........inp..h...1.d."
 },
 {
  "id": 141,
  "key": "parity-3",
  "kind": "parity",
  "trail": "Moonlit Peak",
  "rows": "465312 321456 146523 532164 214635 653241",
  "given": ".6..1..2.45.1...2353..6...46.5.53...",
  "box": 3
 },
 {
  "id": 142,
  "key": "count-3",
  "kind": "count",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "0rrrrrdldrrrdldrddluldldlullluuururdruulllu",
  "counts": [
   6,
   14,
   15,
   16,
   28,
   29,
   33,
   34,
   35,
   36,
   37,
   41,
   42,
   43,
   44,
   56,
   57,
   58,
   61,
   62,
   63
  ]
 },
 {
  "id": 143,
  "key": "fleet-3",
  "kind": "fleet",
  "trail": "Moonlit Peak",
  "rows": "x.x.xxx x...... ....... .x.xxxx .x..... .x.x..x ......x",
  "given": ".........-..............<.............o-........v"
 },
 {
  "id": 144,
  "key": "mosaic-3",
  "kind": "mosaic",
  "trail": "Moonlit Peak",
  "rows": "...xx... ..xxxx.. .xxxxxx. xx.xx.xx ...xx... ...xx... .x.xx... .xxx....",
  "given": [
   0,
   2,
   3,
   4,
   6,
   7,
   9,
   11,
   12,
   15,
   18,
   19,
   21,
   27,
   28,
   29,
   30,
   31,
   32,
   33,
   35,
   38,
   39,
   40,
   42,
   46,
   48,
   50,
   52,
   53,
   56,
   58,
   59,
   60,
   61,
   62
  ]
 },
 {
  "id": 145,
  "key": "quad-3",
  "kind": "quad",
  "trail": "Moonlit Peak",
  "rows": "421563 513624 156342 634215 362451 245136",
  "given": "..........2......2..42...6.......1..",
  "quad": [
   6,
   15,
   28,
   14,
   22,
   0,
   7
  ]
 },
 {
  "id": 146,
  "key": "rail-3",
  "kind": "rail",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "40rulurrdruruurrrdddddd",
  "fixed": [
   31,
   27,
   33,
   20,
   34
  ]
 },
 {
  "id": 147,
  "key": "worms-3",
  "kind": "worms",
  "trail": "Moonlit Peak",
  "rows": "246135 351624 634512 125463 413256 562341",
  "given": "2.61...516...3.5121.5..3.13.5..6.34.",
  "box": 3,
  "worms": [
   [
    25,
    19,
    13,
    14,
    15,
    22
   ],
   [
    27,
    33,
    34,
    28,
    29
   ],
   [
    16,
    10,
    4,
    11,
    5
   ]
  ]
 },
 {
  "id": 148,
  "key": "pearl-3",
  "kind": "pearl",
  "trail": "Moonlit Peak",
  "n": 8,
  "route": "0ddrrdddluulddddrurruuuuurddddrruluuuulllll",
  "white": [
   8,
   17,
   26,
   34,
   33,
   32,
   48,
   50,
   43,
   19,
   20,
   36,
   45,
   29,
   13,
   4,
   1
  ],
  "black": [
   0,
   16,
   18,
   51,
   44,
   5
  ]
 },
 {
  "id": 149,
  "key": "domino-3",
  "kind": "domino",
  "trail": "Moonlit Peak",
  "rows": "66456123 45415501 12223625 35164423 26144321 30301460 00350065",
  "tiles": "aabbccdd eijfgglh eijfkklh mmrnospt qqrnospt uyvzAwxx uyvzAwBB",
  "given": [
   45,
   44
  ]
 },
 {
  "id": 150,
  "key": "cross-3",
  "kind": "cross",
  "trail": "Moonlit Peak",
  "n": 7,
  "route": "0rrrrrrdllllldrrrrrdllllldddlurrrurrrddluldlluulluuuu",
  "fixed": [
   45,
   47,
   41,
   21,
   22,
   42,
   48
  ]
 },
 {
  "id": 151,
  "key": "cage-3",
  "kind": "cage",
  "trail": "Moonlit Peak",
  "rows": "341265 625431 534612 162354 253146 416523",
  "zones": "qezaal qeibbl cuibkk cuuffk cnggrk cnnrrD",
  "box": 3
 },
 {
  "id": 152,
  "key": "overlap-3",
  "kind": "overlap",
  "trail": "Moonlit Peak",
  "rows": "245136###### 361524###### 412365###### 653241###### 134652431### 526413625### ###126543### ###534162### ###361254631 ###245316425 ######431562 ######625143 ######543216 ######162354",
  "given": "24.1..######3.1524######41....######65....######1......3.###52.4.3...######....4.######534...######36...46.1###...3.64.5######.315..######6..1.3######..3216######.623.4",
  "box": 3,
  "origins": [
   0,
   51,
   102
  ],
  "size": 6
 },
 {
  "id": 153,
  "key": "loop-practice-0",
  "kind": "loop",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 3,
  "route": "0rrddlluu"
 },
 {
  "id": 154,
  "key": "sudoku-practice-0",
  "kind": "sudoku",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "1234 3412 4123 2341",
  "given": "1.3.3.12.123...1",
  "box": 2
 },
 {
  "id": 155,
  "key": "story-practice-0",
  "kind": "story",
  "trail": "Clover Hill",
  "practice": 0,
  "name": "Pond Pals",
  "task": "Which animal did each friend see?",
  "field": "Animal",
  "people": [
   "Kai",
   "Robin"
  ],
  "choices": [
   "Frog Duck"
  ],
  "answers": [
   "Duck",
   "Frog"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Kai has Duck."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 156,
  "key": "match-practice-0",
  "kind": "match",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 4,
  "route": "4urdr 2rdddl 10lldr"
 },
 {
  "id": 157,
  "key": "mines-practice-0",
  "kind": "mines",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": ".xx.. ..... .x... ....x ..x..",
  "given": "1..102....1..11.22..01.21"
 },
 {
  "id": 158,
  "key": "snake-practice-0",
  "kind": "snake",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "21ab 389c 47gd 56fe",
  "given": "21.b..9c.7g..6f."
 },
 {
  "id": 159,
  "key": "yin-practice-0",
  "kind": "yin",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "xxxx xooo xxxo xooo",
  "given": ".x.xx.oox.xox..."
 },
 {
  "id": 160,
  "key": "rect-practice-0",
  "kind": "rect",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "eebaa eebcc eebcc ffgcc ffgdd",
  "given": [
   3,
   2,
   18,
   23,
   10,
   21,
   17
  ]
 },
 {
  "id": 161,
  "key": "tower-practice-0",
  "kind": "tower",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "3241 2314 1432 4123",
  "given": "...1....1.3....3"
 },
 {
  "id": 162,
  "key": "pair-practice-0",
  "kind": "pair",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "ooox. xxo.x xx.oo oox.x o..x.",
  "pairs": "6-1 9-7 10-15 19-14 11-13 5-0 23-20 17-16 3-2"
 },
 {
  "id": 163,
  "key": "binary-practice-0",
  "kind": "binary",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "1100 1100 0011 0011",
  "given": "1..01.0..01100.."
 },
 {
  "id": 164,
  "key": "dots-practice-0",
  "kind": "dots",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 4,
  "route": "3dddluulddluuurrr",
  "fixed": "14u 11d 13l 15l 8u 1r 4u 10u"
 },
 {
  "id": 165,
  "key": "region-practice-0",
  "kind": "region",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "CBAD DCBA ADCB BADC",
  "given": "CBADDC.A.......C",
  "zones": "aaab acbb ccbd cddd"
 },
 {
  "id": 166,
  "key": "light-practice-0",
  "kind": "light",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": ".0..x .2x.. .x.01 x.0.x ..1x."
 },
 {
  "id": 167,
  "key": "four-practice-0",
  "kind": "four",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "XOOOX XOXXX XXXOX OOXOO XXOOX",
  "given": "X....XO.XXX..O.OOXO..XO.X"
 },
 {
  "id": 168,
  "key": "trail-practice-0",
  "kind": "trail",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "10uurrrrdldddruu",
  "rocks": [
   21,
   12,
   16,
   6
  ]
 },
 {
  "id": 169,
  "key": "pic-practice-0",
  "kind": "pic",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": ".x. xxx .x."
 },
 {
  "id": 170,
  "key": "futo-practice-0",
  "kind": "futo",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "1234 2143 3421 4312",
  "given": "....2..33..1....",
  "signs": "3d 14r 6r 9r 2d 8d 1d 4r 13r 10d 4d 2r 0r 5d 11d 10r"
 },
 {
  "id": 171,
  "key": "split-practice-0",
  "kind": "split",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "cc#d cadd aab# #bb#"
 },
 {
  "id": 172,
  "key": "orbit-practice-0",
  "kind": "orbit",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "x.xo. o.... ..x.. o.o.. xoxox"
 },
 {
  "id": 173,
  "key": "touch-practice-0",
  "kind": "touch",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "CABED EDCAB ABEDC DCABE BEDCA",
  "given": "C.B.DE..AB..E....AB.B.DC."
 },
 {
  "id": 174,
  "key": "arrow-practice-0",
  "kind": "arrow",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "5324 6bde 8cgf 791a",
  "given": ".32.6.d.8.g.791."
 },
 {
  "id": 175,
  "key": "bridge-practice-0",
  "kind": "bridge",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "0-20 20-22:2 22-12 0-2 22-24 12-14:2 14-4:2"
 },
 {
  "id": 176,
  "key": "abc-practice-0",
  "kind": "abc",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": ".ACB AB.C BCA. C.BA"
 },
 {
  "id": 177,
  "key": "rays-practice-0",
  "kind": "rays",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "||||| 13-|| 1||3- |-32- -||||"
 },
 {
  "id": 178,
  "key": "diagonal-practice-0",
  "kind": "diagonal",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "89ab 7fec 6gd1 5432",
  "given": "...b7f.c.gd15.3."
 },
 {
  "id": 179,
  "key": "parity-practice-0",
  "kind": "parity",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "546231 132645 653412 214356 361524 425163",
  "given": "..6.31.32..565.4...1...63.1.2.4..16.",
  "box": 3
 },
 {
  "id": 180,
  "key": "count-practice-0",
  "kind": "count",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "0drrrdldrruuullll",
  "counts": [
   10,
   11,
   16,
   21,
   22,
   23,
   24
  ]
 },
 {
  "id": 181,
  "key": "fleet-practice-0",
  "kind": "fleet",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "x..xxx x..... .....x .x.... .....x .xxx.x",
  "given": "^....>v............o....-.-......>.v"
 },
 {
  "id": 182,
  "key": "mosaic-practice-0",
  "kind": "mosaic",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": ".x. xxx .x.",
  "given": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7
  ]
 },
 {
  "id": 183,
  "key": "quad-practice-0",
  "kind": "quad",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "1423 4132 3214 2341",
  "given": ".4....3.3.....4.",
  "quad": [
   8,
   5,
   2,
   1,
   0
  ]
 },
 {
  "id": 184,
  "key": "rail-practice-0",
  "kind": "rail",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "10rrdlldrrrr",
  "fixed": [
   24,
   11
  ]
 },
 {
  "id": 185,
  "key": "worms-practice-0",
  "kind": "worms",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "135246 462513 654132 321465 243651 516324",
  "given": "13.2.6.6.51..54..2....6....65.51.32.",
  "box": 3,
  "worms": [
   [
    19,
    26,
    21,
    28,
    22
   ],
   [
    1,
    6,
    13,
    7
   ],
   [
    18,
    25,
    30
   ]
  ]
 },
 {
  "id": 186,
  "key": "pearl-practice-0",
  "kind": "pearl",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "0ddddrrruruullull",
  "white": [
   5,
   15,
   21,
   22,
   14,
   8,
   1
  ],
  "black": [
   0,
   20,
   9
  ]
 },
 {
  "id": 187,
  "key": "domino-practice-0",
  "kind": "domino",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "16051130 15443004 23555625 43315010 66546240 63316422 20324216",
  "tiles": "aebbcgdd aeffcghh iijkkoll mmjnnoxp uurrssxp qqvzwAtt yyvzwABB",
  "given": [
   30,
   45,
   21,
   6,
   1
  ]
 },
 {
  "id": 188,
  "key": "cross-practice-0",
  "kind": "cross",
  "trail": "Clover Hill",
  "practice": 0,
  "n": 5,
  "route": "0ddrrulddldrrurdruulurullll",
  "fixed": [
   1,
   6,
   8,
   20,
   23
  ]
 },
 {
  "id": 189,
  "key": "cage-practice-0",
  "kind": "cage",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "4231 1324 3412 2143",
  "zones": "kjcb kjcb nned aaed",
  "box": 2
 },
 {
  "id": 190,
  "key": "overlap-practice-0",
  "kind": "overlap",
  "trail": "Clover Hill",
  "practice": 0,
  "rows": "2134## 3421## 134231 421324 ##3412 ##2143",
  "given": "2...##.42.##134231421..4##34..##2..3",
  "box": 2,
  "origins": [
   0,
   14
  ],
  "size": 4
 },
 {
  "id": 191,
  "key": "loop-practice-1",
  "kind": "loop",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 4,
  "route": "0rrrdddllluuu"
 },
 {
  "id": 192,
  "key": "sudoku-practice-1",
  "kind": "sudoku",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "1423 2314 4231 3142",
  "given": "..232..4.23..1.2",
  "box": 2
 },
 {
  "id": 193,
  "key": "story-practice-1",
  "kind": "story",
  "trail": "Clover Hill",
  "practice": 1,
  "name": "Two Paint Pots",
  "task": "Which color did each artist use?",
  "field": "Color",
  "people": [
   "Mo",
   "Bea"
  ],
  "choices": [
   "Red Blue"
  ],
  "answers": [
   "Red",
   "Blue"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Bea does not have Red."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 194,
  "key": "match-practice-1",
  "kind": "match",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 4,
  "route": "3dddl 10uulld 5ddlu"
 },
 {
  "id": 195,
  "key": "mines-practice-1",
  "kind": "mines",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": ".x... .xx.. ..x.. ..... x....",
  "given": "2.3.....2.1..2012110.1.0."
 },
 {
  "id": 196,
  "key": "snake-practice-1",
  "kind": "snake",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "gf65 de74 c983 ba12",
  "given": "g..5d.7.c9.3b.1."
 },
 {
  "id": 197,
  "key": "yin-practice-1",
  "kind": "yin",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "xxxx xooo xxxo oooo",
  "given": "xx.xxo..xx..oo.."
 },
 {
  "id": 198,
  "key": "rect-practice-1",
  "kind": "rect",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "ddbba ddffa ccgga ccgga eeeea",
  "given": [
   9,
   2,
   15,
   6,
   21,
   8,
   17
  ]
 },
 {
  "id": 199,
  "key": "tower-practice-1",
  "kind": "tower",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "2413 1234 4321 3142",
  "given": ".4...2......31.."
 },
 {
  "id": 200,
  "key": "pair-practice-1",
  "kind": "pair",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "xo.x. .xxxx ooooo .x..o oxox.",
  "pairs": "6-11 16-19 23-22 7-12 3-1 21-20 9-14 0-10 8-13"
 },
 {
  "id": 201,
  "key": "binary-practice-1",
  "kind": "binary",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "1100 0110 0011 1001",
  "given": "1.0..1.0.01..001"
 },
 {
  "id": 202,
  "key": "dots-practice-1",
  "kind": "dots",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 4,
  "route": "15uuullldrrdlldrrr",
  "fixed": "5r 6d 0d 12r 10l 9l 2l 4r"
 },
 {
  "id": 203,
  "key": "region-practice-1",
  "kind": "region",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "ABCD CDAB BCDA DABC",
  "given": "A..DC..BBC..DA..",
  "zones": "ddac ddac bbac bbac"
 },
 {
  "id": 204,
  "key": "light-practice-1",
  "kind": "light",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "x.1x. .x.2x 0.x.. ...x. 0.0.0"
 },
 {
  "id": 205,
  "key": "four-practice-1",
  "kind": "four",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "OXOOX OXXXO OXXXO XOXOO OXOXX",
  "given": "OXO....XX.OX..O.OXOO...XX"
 },
 {
  "id": 206,
  "key": "trail-practice-1",
  "kind": "trail",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "23luruluulddddluu",
  "rocks": [
   4,
   0,
   19,
   3
  ]
 },
 {
  "id": 207,
  "key": "pic-practice-1",
  "kind": "pic",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "xxxx x..x x..x xxxx"
 },
 {
  "id": 208,
  "key": "futo-practice-1",
  "kind": "futo",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "4231 1324 2143 3412",
  "given": ".....3..2...3.1.",
  "signs": "7d 10r 8d 5r 9r 1d 2d 0d 1r 4r 14r 2r 8r 6d 3d 13r"
 },
 {
  "id": 209,
  "key": "split-practice-1",
  "kind": "split",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "bbdd abcd aacc"
 },
 {
  "id": 210,
  "key": "orbit-practice-1",
  "kind": "orbit",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": ".oxox ..o.. ..x.o x...x o.xo."
 },
 {
  "id": 211,
  "key": "touch-practice-1",
  "kind": "touch",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "BCADE ADEBC EBCAD CADEB DEBCA",
  "given": ".CA..A.EBCEBC..CA.E......"
 },
 {
  "id": 212,
  "key": "arrow-practice-1",
  "kind": "arrow",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "4576 398c 2afe 1bgd",
  "given": "....398c.a.e1.gd"
 },
 {
  "id": 213,
  "key": "bridge-practice-1",
  "kind": "bridge",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "0-4:2 4-19:2 0-20 19-16 20-23:2 16-6:2 6-8:2"
 },
 {
  "id": 214,
  "key": "abc-practice-1",
  "kind": "abc",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "AC.B BAC. .BAC C.BA"
 },
 {
  "id": 215,
  "key": "rays-practice-1",
  "kind": "rays",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "||||| |24-4 3|||| |-|-| 4---5"
 },
 {
  "id": 216,
  "key": "diagonal-practice-1",
  "kind": "diagonal",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "129a 38bc 47ed 56fg",
  "given": "1.9.3.bc4...56.g"
 },
 {
  "id": 217,
  "key": "parity-practice-1",
  "kind": "parity",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "352641 461532 145326 236415 624153 513264",
  "given": "352.4.4.1..2....2..3...5.241.35132..",
  "box": 3
 },
 {
  "id": 218,
  "key": "count-practice-1",
  "kind": "count",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "0ddddrururrululll",
  "counts": [
   4,
   6,
   7,
   11,
   18,
   19,
   22,
   23
  ]
 },
 {
  "id": 219,
  "key": "fleet-practice-1",
  "kind": "fleet",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "...xxx xx.... ...x.. x..x.x x..x.. .....x",
  "given": ".....>....-....^.....+.o...v-......o"
 },
 {
  "id": 220,
  "key": "mosaic-practice-1",
  "kind": "mosaic",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "xxxx x..x x..x xxxx",
  "given": [
   0,
   1,
   2,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   13,
   14,
   15
  ]
 },
 {
  "id": 221,
  "key": "quad-practice-1",
  "kind": "quad",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "3142 2431 4213 1324",
  "given": ".1.........3..24",
  "quad": [
   0,
   8,
   4,
   10,
   6
  ]
 },
 {
  "id": 222,
  "key": "rail-practice-1",
  "kind": "rail",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "5rrdrdlluldd",
  "fixed": [
   16,
   10,
   12
  ]
 },
 {
  "id": 223,
  "key": "worms-practice-1",
  "kind": "worms",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "642351 153246 526134 431625 214563 365412",
  "given": ".42..11.3.46.26.34431.2....56.36....",
  "box": 3,
  "worms": [
   [
    6,
    13,
    19,
    26,
    27,
    21
   ],
   [
    15,
    9,
    16,
    10
   ],
   [
    8,
    1,
    7,
    14
   ]
  ]
 },
 {
  "id": 224,
  "key": "pearl-practice-1",
  "kind": "pearl",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "0rrrdlldrrdllluuu",
  "white": [
   1,
   2,
   7,
   12,
   17,
   16,
   10,
   5
  ],
  "black": [
   0,
   15
  ]
 },
 {
  "id": 225,
  "key": "domino-practice-1",
  "kind": "domino",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "25114304 10441415 22240525 62320453 14611666 06636055 02330353",
  "tiles": "iabbccdd iaffgghh eejjskll mmnnskpt qurvwopt qurvwoxx yyzzAABB",
  "given": [
   10,
   37,
   35,
   24,
   20
  ]
 },
 {
  "id": 226,
  "key": "cross-practice-1",
  "kind": "cross",
  "trail": "Clover Hill",
  "practice": 1,
  "n": 5,
  "route": "0rrrrdldddruullulddrdlluuuu",
  "fixed": [
   9,
   20,
   4,
   12,
   24
  ]
 },
 {
  "id": 227,
  "key": "cage-practice-1",
  "kind": "cage",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "3214 4123 1342 2431",
  "zones": "kkbb gkbb ggcl aacl",
  "box": 2
 },
 {
  "id": 228,
  "key": "overlap-practice-1",
  "kind": "overlap",
  "trail": "Clover Hill",
  "practice": 1,
  "rows": "3241## 1423## 431234 213412 ##4123 ##2341",
  "given": "..41##1423##431..4..341.##....##2341",
  "box": 2,
  "origins": [
   0,
   14
  ],
  "size": 4
 },
 {
  "id": 229,
  "key": "loop-practice-2",
  "kind": "loop",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 4,
  "route": "0dddrurdruuulll"
 },
 {
  "id": 230,
  "key": "sudoku-practice-2",
  "kind": "sudoku",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "3214 4123 2431 1342",
  "given": ".2.4.12....113.2",
  "box": 2
 },
 {
  "id": 231,
  "key": "story-practice-2",
  "kind": "story",
  "trail": "Clover Hill",
  "practice": 2,
  "name": "Leaf Hunt",
  "task": "Match each explorer with a leaf.",
  "field": "Leaf",
  "people": [
   "Sky",
   "Mo",
   "June"
  ],
  "choices": [
   "Oak Elm Ash"
  ],
  "answers": [
   "Oak",
   "Ash",
   "Elm"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Mo has Ash.",
   "Sky does not have Elm."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 232,
  "key": "match-practice-2",
  "kind": "match",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 4,
  "route": "15lllu 4urddr 11uuld"
 },
 {
  "id": 233,
  "key": "mines-practice-2",
  "kind": "mines",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "..... ..x.x .x... x.... .x...",
  "given": "0.1..1..2.2..21.3200...00"
 },
 {
  "id": 234,
  "key": "snake-practice-2",
  "kind": "snake",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "789a 6fgb 5edc 4321",
  "given": "789.6fg...dc...1"
 },
 {
  "id": 235,
  "key": "yin-practice-2",
  "kind": "yin",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "oxxx oxox oxox ooox",
  "given": "..x.ox.xox.xo.o."
 },
 {
  "id": 236,
  "key": "rect-practice-2",
  "kind": "rect",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "dffee dggcc dggcc daabb daabb",
  "given": [
   17,
   18,
   14,
   5,
   3,
   1,
   6
  ]
 },
 {
  "id": 237,
  "key": "tower-practice-2",
  "kind": "tower",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "4123 1432 2314 3241",
  "given": "4..3......1..2.."
 },
 {
  "id": 238,
  "key": "pair-practice-2",
  "kind": "pair",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": ".ooxo x.x.. o.xo. x.oxx ox.o.",
  "pairs": "21-1 19-4 3-13 5-10 7-2 12-17 15-20 18-23"
 },
 {
  "id": 239,
  "key": "binary-practice-2",
  "kind": "binary",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "0110 1010 0101 1001",
  "given": "...01.1.0101..01"
 },
 {
  "id": 240,
  "key": "dots-practice-2",
  "kind": "dots",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 6,
  "route": "0dddddruuuurddddruuuurddddruuuuulllll",
  "fixed": "0d 24d 20d 30r 1l 21u 4l 3l 34r 11u 2l 32r 29u 23u 18d 31u"
 },
 {
  "id": 241,
  "key": "region-practice-2",
  "kind": "region",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "BCDA ADBC CBAD DACB",
  "given": "B...ADBCC....A.B",
  "zones": "baaa bdac bdcc bddc"
 },
 {
  "id": 242,
  "key": "light-practice-2",
  "kind": "light",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "01.x. .x12. ...x. x11.x ..x.."
 },
 {
  "id": 243,
  "key": "four-practice-2",
  "kind": "four",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "OOOXX OXOOX XOXXO XOXXO OOOXO",
  "given": "O.OX.OX..X.O.XO.OX...O.XO"
 },
 {
  "id": 244,
  "key": "trail-practice-2",
  "kind": "trail",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "13llddluuuurrrrdd",
  "rocks": [
   17,
   8,
   19,
   22
  ]
 },
 {
  "id": 245,
  "key": "pic-practice-2",
  "kind": "pic",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": ".xx. xxxx .xx. .xx."
 },
 {
  "id": 246,
  "key": "futo-practice-2",
  "kind": "futo",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "3241 1423 4312 2134",
  "given": ".....4.....221..",
  "signs": "13r 8r 7d 14r 9d 8d 4r 2r 12r 1r 6d 3d 10d 6r 1d 5d"
 },
 {
  "id": 247,
  "key": "split-practice-2",
  "kind": "split",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "#bb# #baa #dac ddcc"
 },
 {
  "id": 248,
  "key": "orbit-practice-2",
  "kind": "orbit",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "x.... ooox. .x... ..o.. xoxox"
 },
 {
  "id": 249,
  "key": "touch-practice-2",
  "kind": "touch",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "BCEDA DABCE CEDAB ABCED EDABC",
  "given": ".C..ADA.....D.B.B.ED.DA.C"
 },
 {
  "id": 250,
  "key": "arrow-practice-2",
  "kind": "arrow",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "3247 1e8f 5bd9 6cag",
  "given": "32.71...5bd9...g"
 },
 {
  "id": 251,
  "key": "bridge-practice-2",
  "kind": "bridge",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "0-10 0-2:2 10-14 10-20 2-4:2 14-24:2 20-22:2"
 },
 {
  "id": 252,
  "key": "abc-practice-2",
  "kind": "abc",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "C.AB AB.C BAC. .CBA"
 },
 {
  "id": 253,
  "key": "rays-practice-2",
  "kind": "rays",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "|||-- |-5-| 5-|11 ||||0 |--4-"
 },
 {
  "id": 254,
  "key": "diagonal-practice-2",
  "kind": "diagonal",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "fe98 gda7 1cb6 2345",
  "given": "fe9.g.a.1.b.23.."
 },
 {
  "id": 255,
  "key": "parity-practice-2",
  "kind": "parity",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "364215 512463 625341 143526 231654 456132",
  "given": "...2.5.12...6..34.1.3.2..3.6.4456.3.",
  "box": 3
 },
 {
  "id": 256,
  "key": "count-practice-2",
  "kind": "count",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "0ddrddruururullll",
  "counts": [
   6,
   7,
   14,
   15,
   18,
   19,
   20,
   23
  ]
 },
 {
  "id": 257,
  "key": "fleet-practice-2",
  "kind": "fleet",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "...... .xxx.. .....x .xxx.x ...... x.xx.x",
  "given": ".......<+>.....-.^-..>.v............"
 },
 {
  "id": 258,
  "key": "mosaic-practice-2",
  "kind": "mosaic",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "..x. xxxx xxxx ..x.",
  "given": [
   0,
   1,
   3,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12,
   14,
   15
  ]
 },
 {
  "id": 259,
  "key": "quad-practice-2",
  "kind": "quad",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "4132 1243 2314 3421",
  "given": "4...1...2.1.....",
  "quad": [
   6,
   2,
   5,
   8,
   1
  ]
 },
 {
  "id": 260,
  "key": "rail-practice-2",
  "kind": "rail",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "0rdrurdddld",
  "fixed": [
   18,
   2
  ]
 },
 {
  "id": 261,
  "key": "worms-practice-2",
  "kind": "worms",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "253164 146235 615342 324651 431526 562413",
  "given": "2..164.46.....5.4...4651.31..6.6.413",
  "box": 3,
  "worms": [
   [
    13,
    19,
    25,
    20,
    27,
    21
   ],
   [
    9,
    15,
    16,
    22,
    29
   ],
   [
    17,
    10,
    5,
    11,
    4
   ]
  ]
 },
 {
  "id": 262,
  "key": "pearl-practice-2",
  "kind": "pearl",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "4ldddllldrrrruuuu",
  "white": [
   8,
   13,
   17,
   16,
   21,
   23,
   19,
   9
  ],
  "black": [
   18,
   24
  ]
 },
 {
  "id": 263,
  "key": "domino-practice-2",
  "kind": "domino",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "52265633 23111613 44302143 60414021 04465550 36516452 65000232",
  "tiles": "eeffcghd aabbcghd iijjkoll qmnnkopp qmrvsstt uyrvAAxB uyzzwwxB",
  "given": [
   38,
   10,
   30,
   26,
   47
  ]
 },
 {
  "id": 264,
  "key": "cross-practice-2",
  "kind": "cross",
  "trail": "Clover Hill",
  "practice": 2,
  "n": 5,
  "route": "0ddrruurrdldrddluldlluruuul",
  "fixed": [
   5,
   19,
   22,
   24,
   7
  ]
 },
 {
  "id": 265,
  "key": "cage-practice-2",
  "kind": "cage",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "3124 2431 4312 1243",
  "zones": "bbgj bagj bamj aacc",
  "box": 2
 },
 {
  "id": 266,
  "key": "overlap-practice-2",
  "kind": "overlap",
  "trail": "Clover Hill",
  "practice": 2,
  "rows": "4231## 1324## 341243 214312 ##3124 ##2431",
  "given": ".231##1324##34.24..1....##3..4##243.",
  "box": 2,
  "origins": [
   0,
   14
  ],
  "size": 4
 },
 {
  "id": 267,
  "key": "loop-practice-3",
  "kind": "loop",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "0rdrddrurddlllluuuu"
 },
 {
  "id": 268,
  "key": "sudoku-practice-3",
  "kind": "sudoku",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "1432 3214 2143 4321",
  "given": "143.32....4..3.1",
  "box": 2
 },
 {
  "id": 269,
  "key": "story-practice-3",
  "kind": "story",
  "trail": "Clover Hill",
  "practice": 3,
  "name": "Snack Time",
  "task": "What did each friend bring?",
  "field": "Snack",
  "people": [
   "Bea",
   "Leo",
   "Gus"
  ],
  "choices": [
   "Cake Toast Pear"
  ],
  "answers": [
   "Pear",
   "Toast",
   "Cake"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Gus has either Cake or Pear.",
   "Bea has Pear."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 270,
  "key": "match-practice-3",
  "kind": "match",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 4,
  "route": "6rull 0drdld 13rurd"
 },
 {
  "id": 271,
  "key": "mines-practice-3",
  "kind": "mines",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": ".x... ..x.. x.x.. ..... ...x.",
  "given": "1.210.4....3.2...2210.1.1"
 },
 {
  "id": 272,
  "key": "snake-practice-3",
  "kind": "snake",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "2367 1458 gdc9 feba",
  "given": "...71.5.gdc9f..a"
 },
 {
  "id": 273,
  "key": "yin-practice-3",
  "kind": "yin",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "oxxx oxox oxox oooo",
  "given": ".xxx..o...o.oooo"
 },
 {
  "id": 274,
  "key": "rect-practice-3",
  "kind": "rect",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "ffbbb ffdcc ggdcc eedcc eeaaa",
  "given": [
   22,
   3,
   9,
   17,
   21,
   6,
   11
  ]
 },
 {
  "id": 275,
  "key": "tower-practice-3",
  "kind": "tower",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "1234 2143 3421 4312",
  "given": "1....143........"
 },
 {
  "id": 276,
  "key": "pair-practice-3",
  "kind": "pair",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "o.oox .xxxx x..oo .ox.o xox.o",
  "pairs": "20-21 22-24 7-2 10-0 6-16 8-13 17-19 9-14 4-3"
 },
 {
  "id": 277,
  "key": "binary-practice-3",
  "kind": "binary",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "0101 0110 1001 1010",
  "given": "0.0.0.1..0011..0"
 },
 {
  "id": 278,
  "key": "dots-practice-3",
  "kind": "dots",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 6,
  "route": "0dddddruuuurddddrrruuuuulddddluuuulll",
  "fixed": "21u 28l 25u 32r 13u 35u 6d 4d 17u 12d 24d 16d 10d 19u 34r 15u"
 },
 {
  "id": 279,
  "key": "region-practice-3",
  "kind": "region",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "CADB ACBD DBAC BDCA",
  "given": "..DBA....BA.B.CA",
  "zones": "baaa bacc bddc bddc"
 },
 {
  "id": 280,
  "key": "light-practice-3",
  "kind": "light",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "...x. .x13x .1.x. x.... .000."
 },
 {
  "id": 281,
  "key": "four-practice-3",
  "kind": "four",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "OXXOO XXXOX OXXOO OOOXX OXXXO",
  "given": "O.XOOX....O.XO.O..XX..XXO"
 },
 {
  "id": 282,
  "key": "trail-practice-3",
  "kind": "trail",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "22rrulllluuurdrdl",
  "rocks": [
   2,
   4,
   20,
   3
  ]
 },
 {
  "id": 283,
  "key": "pic-practice-3",
  "kind": "pic",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "..x.. .xxx. xxxxx ..x.. ..x.."
 },
 {
  "id": 284,
  "key": "futo-practice-3",
  "kind": "futo",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "3241 4132 1324 2413",
  "given": "..41.1...3......",
  "signs": "3d 4r 8d 11d 14r 2d 13r 1d 9r 8r 10d 0r 5d 12r 2r 10r"
 },
 {
  "id": 285,
  "key": "split-practice-3",
  "kind": "split",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "aacc ab#c bbdd ###d"
 },
 {
  "id": 286,
  "key": "orbit-practice-3",
  "kind": "orbit",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": ".x.xo oo... x.... oox.x x...o"
 },
 {
  "id": 287,
  "key": "touch-practice-3",
  "kind": "touch",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "ABCDE DEABC BCDEA EABCD CDEAB",
  "given": ".BCD..EA....DEAE.B.D..E.."
 },
 {
  "id": 288,
  "key": "arrow-practice-3",
  "kind": "arrow",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "6785 agb2 edfc 4193",
  "given": "...5ag.2.dfc.1.3"
 },
 {
  "id": 289,
  "key": "bridge-practice-3",
  "kind": "bridge",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "0-10:2 10-20:2 0-4 20-24:2 4-14 14-11:2"
 },
 {
  "id": 290,
  "key": "abc-practice-3",
  "kind": "abc",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "C.AB BC.A .ABC ABC."
 },
 {
  "id": 291,
  "key": "rays-practice-3",
  "kind": "rays",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "-4--| ||1-3 |-3-| 4-||- |--4-"
 },
 {
  "id": 292,
  "key": "diagonal-practice-3",
  "kind": "diagonal",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "fga9 edb8 2c76 1345",
  "given": "fg..e.b8..7.1.45"
 },
 {
  "id": 293,
  "key": "parity-practice-3",
  "kind": "parity",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "563214 124653 235461 641325 452136 316542",
  "given": ".6.2..12.6.3.35.6..4...54.213...6.4.",
  "box": 3
 },
 {
  "id": 294,
  "key": "count-practice-3",
  "kind": "count",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "0rdrrdrddlluulluu",
  "counts": [
   2,
   3,
   4,
   9,
   15,
   16,
   18,
   21
  ]
 },
 {
  "id": 295,
  "key": "fleet-practice-3",
  "kind": "fleet",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "xxx... ....xx ..x... x...x. ....x. xx..x.",
  "given": ".+.-..........o-..o...^........>..v."
 },
 {
  "id": 296,
  "key": "mosaic-practice-3",
  "kind": "mosaic",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "..x.. ..xx. xxxxx ..xx. ..x..",
  "given": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   13,
   15,
   16,
   17,
   18,
   19,
   20,
   21,
   23,
   24
  ]
 },
 {
  "id": 297,
  "key": "quad-practice-3",
  "kind": "quad",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "1432 2143 3214 4321",
  "given": "..3...4..2...3..",
  "quad": [
   2,
   1,
   8,
   5,
   10
  ]
 },
 {
  "id": 298,
  "key": "rail-practice-3",
  "kind": "rail",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "5urddlddrrr",
  "fixed": [
   0,
   6
  ]
 },
 {
  "id": 299,
  "key": "worms-practice-3",
  "kind": "worms",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "264351 153462 632145 541236 316524 425613",
  "given": "2.4.5.1534....2...5412..31.52.425.13",
  "box": 3,
  "worms": [
   [
    20,
    14,
    8,
    9,
    4
   ],
   [
    34,
    28,
    22,
    16,
    17,
    10
   ],
   [
    25,
    31,
    24,
    19,
    18
   ]
  ]
 },
 {
  "id": 300,
  "key": "pearl-practice-3",
  "kind": "pearl",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "0rddrrrddlullluuu",
  "white": [
   6,
   12,
   13,
   19,
   17,
   16,
   10,
   5
  ],
  "black": [
   11,
   14,
   15
  ]
 },
 {
  "id": 301,
  "key": "domino-practice-3",
  "kind": "domino",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "26523504 25054114 34311626 32635430 55662544 32116300 60020141",
  "tiles": "aebcfgdd aebcfghl mijjkkhl minoospp qqnrrstt uuvvwwBB yyzzAAxx",
  "given": [
   18,
   15,
   26,
   46,
   38
  ]
 },
 {
  "id": 302,
  "key": "cross-practice-3",
  "kind": "cross",
  "trail": "Clover Hill",
  "practice": 3,
  "n": 5,
  "route": "0rrrrddllurddrdlluldluurulu",
  "fixed": [
   6,
   12,
   22,
   19,
   0
  ]
 },
 {
  "id": 303,
  "key": "cage-practice-3",
  "kind": "cage",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "2134 3421 1342 4213",
  "zones": "ebbb aaam ddcc offc",
  "box": 2
 },
 {
  "id": 304,
  "key": "overlap-practice-3",
  "kind": "overlap",
  "trail": "Clover Hill",
  "practice": 3,
  "rows": "3124## 4213## 143241 234132 ##2413 ##1324",
  "given": "..2.##4..3##1.324.2..132##2413##13..",
  "box": 2,
  "origins": [
   0,
   14
  ],
  "size": 4
 },
 {
  "id": 305,
  "key": "loop-practice-4",
  "kind": "loop",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "0dddrurddrurddruuuuldluuldlul"
 },
 {
  "id": 306,
  "key": "sudoku-practice-4",
  "kind": "sudoku",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "324615 561243 645132 213456 436521 152364",
  "given": "3.46.556..4..45..22.3...4.6.2..5.364",
  "box": 3
 },
 {
  "id": 307,
  "key": "story-practice-4",
  "kind": "story",
  "trail": "Pebble Brook",
  "practice": 4,
  "name": "Kite Festival",
  "task": "Whose kite had each shape?",
  "field": "Shape",
  "people": [
   "Mo",
   "Aya",
   "Fox"
  ],
  "choices": [
   "Star Moon Fish"
  ],
  "answers": [
   "Moon",
   "Star",
   "Fish"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Aya does not have Fish.",
   "Aya does not have Moon.",
   "Fox does not have Moon."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 308,
  "key": "match-practice-4",
  "kind": "match",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 5,
  "route": "14uulll 0drrrd 12llddru 17drurd"
 },
 {
  "id": 309,
  "key": "mines-practice-4",
  "kind": "mines",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": ".xx... ..x... .x.... ....x. ...... .x..x.",
  "given": "...20024.2..1.22111....111.22...1..1"
 },
 {
  "id": 310,
  "key": "snake-practice-4",
  "kind": "snake",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "32fg 41ed 589c 67ab",
  "given": "..fg.1.d.8..67.b"
 },
 {
  "id": 311,
  "key": "yin-practice-4",
  "kind": "yin",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "xxxxo xoooo xxxxo xoooo xxxxx",
  "given": "..x.ox...o.x..oxo.o.xx..x"
 },
 {
  "id": 312,
  "key": "rect-practice-4",
  "kind": "rect",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "ghhddd ghhddd ghhffc aaeffc aaeffc aaebbb",
  "given": [
   18,
   35,
   23,
   11,
   20,
   15,
   0,
   14
  ]
 },
 {
  "id": 313,
  "key": "tower-practice-4",
  "kind": "tower",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "1423 4312 2134 3241",
  "given": "1...4.......3..1"
 },
 {
  "id": 314,
  "key": "pair-practice-4",
  "kind": "pair",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": ".x.oox x.ox.. oo.x.. o..x.o xxoxx. ooxoox",
  "pairs": "28-4 32-31 24-30 35-34 25-26 5-23 9-8 21-18 1-3 15-13 6-12 27-33"
 },
 {
  "id": 315,
  "key": "binary-practice-4",
  "kind": "binary",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "101100 010011 101100 001011 010101 110010",
  "given": "..11....0.111011.000..1..10.0..10..."
 },
 {
  "id": 316,
  "key": "dots-practice-4",
  "kind": "dots",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "0dddddrrrrruuuuulddddluuuulddddluuuul",
  "fixed": "23u 11u 16d 19u 25u 28l 31r 12d 22d 4d 14d 0d 33r 8d 9u 10d"
 },
 {
  "id": 317,
  "key": "region-practice-4",
  "kind": "region",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "BCEAD DBACE EDCBA AEBDC CADEB",
  "given": "..E..D..C....BAA.BD.C..EB",
  "zones": "aaaab abbbb ccccc dddde deeee"
 },
 {
  "id": 318,
  "key": "light-practice-4",
  "kind": "light",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "001x.. .01.x. ..x... .x...0 .....0 x...00"
 },
 {
  "id": 319,
  "key": "four-practice-4",
  "kind": "four",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "XXXOOX OOXXXO XOXOOX XOOXXO OXOXOO OXOOXO",
  "given": "X.X..X.OX.X.XOXO.XX..X...XO.OO....X."
 },
 {
  "id": 320,
  "key": "trail-practice-4",
  "kind": "trail",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "10rddldlluruuurr",
  "rocks": [
   32,
   6,
   8,
   29,
   7
  ]
 },
 {
  "id": 321,
  "key": "pic-practice-4",
  "kind": "pic",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": ".xxx. x...x x.x.x x...x .xxx."
 },
 {
  "id": 322,
  "key": "futo-practice-4",
  "kind": "futo",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "15342 23415 54123 31254 42531",
  "given": "...4..34.5...2.3.........",
  "signs": "15d 6r 2d 12d 8d 13d 3r 2r 15r 8r 13r 20r 3d 9d 16r 19d 21r 1r 0r 6d 5r 5d 22r 23r 7r"
 },
 {
  "id": 323,
  "key": "split-practice-4",
  "kind": "split",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "dbbb# ddb## daaa# ##ac# ##ccc"
 },
 {
  "id": 324,
  "key": "orbit-practice-4",
  "kind": "orbit",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": ".x.... .oox.o .....x .ox..o .....x oxox.."
 },
 {
  "id": 325,
  "key": "touch-practice-4",
  "kind": "touch",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "BADCE DCEBA EBADC ADCEB CEBAD",
  "given": "BA..ED.E..E.A..A...BC...."
 },
 {
  "id": 326,
  "key": "arrow-practice-4",
  "kind": "arrow",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "6874 bd93 gce1 5fa2",
  "given": "6.74.d.3g..1.f.."
 },
 {
  "id": 327,
  "key": "bridge-practice-4",
  "kind": "bridge",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "0-18 18-20 0-2:2 2-14:2 20-22:2 18-30:2 14-17:2 2-5 30-33:2"
 },
 {
  "id": 328,
  "key": "abc-practice-4",
  "kind": "abc",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "BCA. .ABC CB.A A.CB"
 },
 {
  "id": 329,
  "key": "rays-practice-4",
  "kind": "rays",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "1|||-1 |223-2 -|||-| |-6--4 |||-|| 3-||--"
 },
 {
  "id": 330,
  "key": "diagonal-practice-4",
  "kind": "diagonal",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "21cb 3dfa 4eg9 5678",
  "given": "21c......eg.5.78"
 },
 {
  "id": 331,
  "key": "parity-practice-4",
  "kind": "parity",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "543216 162354 431562 625143 316425 254631",
  "given": "...2.6162.5..3...26..1....64...54.3.",
  "box": 3
 },
 {
  "id": 332,
  "key": "count-practice-4",
  "kind": "count",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "0rrrrdldrdrdldlllluuruulu",
  "counts": [
   5,
   8,
   11,
   12,
   14,
   17,
   20,
   21,
   25,
   26,
   27,
   35
  ]
 },
 {
  "id": 333,
  "key": "fleet-practice-4",
  "kind": "fleet",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "...xxx x..... ..xxx. ...... ...x.x xx...x",
  "given": "...<..o..-....<........-...o.......v"
 },
 {
  "id": 334,
  "key": "mosaic-practice-4",
  "kind": "mosaic",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": ".xxx. x...x x.x.x x...x .xxx.",
  "given": [
   0,
   1,
   2,
   3,
   4,
   5,
   7,
   8,
   9,
   10,
   13,
   14,
   15,
   17,
   19,
   20,
   21,
   22,
   24
  ]
 },
 {
  "id": 335,
  "key": "quad-practice-4",
  "kind": "quad",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "51342 43521 25413 14235 32154",
  "given": "...4.........131......15.",
  "quad": [
   5,
   15,
   17,
   11,
   2,
   10
  ]
 },
 {
  "id": 336,
  "key": "rail-practice-4",
  "kind": "rail",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "6drrurrdldrrdd",
  "fixed": [
   35,
   22,
   9
  ]
 },
 {
  "id": 337,
  "key": "worms-practice-4",
  "kind": "worms",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "652431 143526 315642 264153 536214 421365",
  "given": ".524....3..631..4.2.4..353..14.2..6.",
  "box": 3,
  "worms": [
   [
    8,
    7,
    14,
    19
   ],
   [
    23,
    16,
    9
   ],
   [
    31,
    25,
    30
   ]
  ]
 },
 {
  "id": 338,
  "key": "pearl-practice-4",
  "kind": "pearl",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 6,
  "route": "0rrdrrdldldrrrdllllluuuuu",
  "white": [
   1,
   9,
   27,
   28,
   34,
   31,
   24,
   6
  ],
  "black": [
   0,
   30
  ]
 },
 {
  "id": 339,
  "key": "domino-practice-4",
  "kind": "domino",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "04045256 64104456 30502365 36530032 13642032 52614142 15263111",
  "tiles": "abefckhd abefckhd jjnnggll mmiisopt qqrrsopt uyvvwBBx uyzzwAAx",
  "given": [
   45,
   18,
   0,
   1
  ]
 },
 {
  "id": 340,
  "key": "cross-practice-4",
  "kind": "cross",
  "trail": "Pebble Brook",
  "practice": 4,
  "n": 5,
  "route": "0rrddrrddllllurrruuurdllldluu",
  "fixed": [
   18,
   12,
   2,
   0,
   8
  ]
 },
 {
  "id": 341,
  "key": "cage-practice-4",
  "kind": "cage",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "3142 2413 1234 4321",
  "zones": "bdda bgaa ggga ccee",
  "box": 2
 },
 {
  "id": 342,
  "key": "overlap-practice-4",
  "kind": "overlap",
  "trail": "Pebble Brook",
  "practice": 4,
  "rows": "3412#### 1234#### 412314## 234132## ##124321 ##342143 ####1432 ####3214",
  "given": "341.####1.34####4..31.##2..13.####12.321##34...3####....####32..",
  "box": 2,
  "origins": [
   0,
   18,
   36
  ],
  "size": 4
 },
 {
  "id": 343,
  "key": "loop-practice-5",
  "kind": "loop",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "0rddrurddldrrurddllllluruluuu"
 },
 {
  "id": 344,
  "key": "sudoku-practice-5",
  "kind": "sudoku",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "632145 154623 413256 265431 521364 346512",
  "given": "..21.515.6..41....2654...2..64.46512",
  "box": 3
 },
 {
  "id": 345,
  "key": "story-practice-5",
  "kind": "story",
  "trail": "Pebble Brook",
  "practice": 5,
  "name": "Bunny Burrows",
  "task": "Which bunny lives in each burrow?",
  "field": "Burrow",
  "people": [
   "Robin",
   "Hazel",
   "June",
   "Nia"
  ],
  "choices": [
   "A B C D"
  ],
  "answers": [
   "D",
   "B",
   "C",
   "A"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "June has C.",
   "Nia has either A or C.",
   "Hazel does not have D."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 346,
  "key": "match-practice-5",
  "kind": "match",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 5,
  "route": "0ddddr 16uuurr 4dllddd 23rulur"
 },
 {
  "id": 347,
  "key": "mines-practice-5",
  "kind": "mines",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "...x.. .x.x.x .....x ...... .....x ..x...",
  "given": "11..3.1.3......13.0..0.201111.01.1.1"
 },
 {
  "id": 348,
  "key": "snake-practice-5",
  "kind": "snake",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "6543 7812 a9ef bcdg",
  "given": "6.43..1.a9....dg"
 },
 {
  "id": 349,
  "key": "yin-practice-5",
  "kind": "yin",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "xxxxo xoooo xxxxo xoooo xxxxo",
  "given": ".x...xo....xx..x..oox.xxo"
 },
 {
  "id": 350,
  "key": "rect-practice-5",
  "kind": "rect",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "bcdghh bcdghh bcdghh beefaa beefaa beefaa",
  "given": [
   34,
   30,
   13,
   8,
   19,
   21,
   3,
   4
  ]
 },
 {
  "id": 351,
  "key": "tower-practice-5",
  "kind": "tower",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "1342 4231 2413 3124",
  "given": "...24..1.......4"
 },
 {
  "id": 352,
  "key": "pair-practice-5",
  "kind": "pair",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "xo.o.x oxxxoo .o.oxx ..ox.o .oxoxx xoxoxo",
  "pairs": "8-20 30-6 28-27 32-31 7-13 5-3 26-25 21-23 0-1 34-33 29-35 17-11 16-15 9-10"
 },
 {
  "id": 353,
  "key": "binary-practice-5",
  "kind": "binary",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "010101 011010 100101 101010 011010 100101",
  "given": ".101..01.01.100.0..0.010.1.0....0..."
 },
 {
  "id": 354,
  "key": "dots-practice-5",
  "kind": "dots",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "0rrrrrdddddlllllurrrruuullldrrdllluuu",
  "fixed": "23d 12u 7d 11d 17d 6u 21l 27r 20l 14r 29d 22u 24r 30u 26r 28u"
 },
 {
  "id": 355,
  "key": "region-practice-5",
  "kind": "region",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "DCEAB CEABD BDCEA EABDC ABDCE",
  "given": "......E..D.DC..EAB.CA.DC.",
  "zones": "baaaa bbbba ccccc ddddd eeeee"
 },
 {
  "id": 356,
  "key": "light-practice-5",
  "kind": "light",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "x..1x. .x1.2x ....0. .1.x.0 2x.... x3x..0"
 },
 {
  "id": 357,
  "key": "four-practice-5",
  "kind": "four",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "OXXOOX OOXOXX XOXOOX XXOXOO OOOXXO XOXOOO",
  "given": "OX..OX...O.XXOX.OX..OX.O.O...O....OO"
 },
 {
  "id": 358,
  "key": "trail-practice-5",
  "kind": "trail",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "25dluuurulurrdrdrdlddrr",
  "rocks": [
   23,
   4,
   5,
   14,
   17
  ]
 },
 {
  "id": 359,
  "key": "pic-practice-5",
  "kind": "pic",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "xxxxx x...x xxxx. x...x xxxxx"
 },
 {
  "id": 360,
  "key": "futo-practice-5",
  "kind": "futo",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "14253 25431 32145 51324 43512",
  "given": "1....2..3....4.........12",
  "signs": "10r 2r 22r 3d 13r 2d 10d 0r 0d 12d 11d 17d 8d 20r 12r 4d 9d 6d 1r 3r 7d 23r 5r 8r 5d"
 },
 {
  "id": 361,
  "key": "split-practice-5",
  "kind": "split",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "##c# bcc# bbcd badd aaad"
 },
 {
  "id": 362,
  "key": "orbit-practice-5",
  "kind": "orbit",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "xox.xo ..o... .x..xo .oo... ..x.xo ......"
 },
 {
  "id": 363,
  "key": "touch-practice-5",
  "kind": "touch",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "BEADC DCBEA EADCB CBEAD ADCBE",
  "given": ".EA.C.C.E.E..C.CB...A...."
 },
 {
  "id": 364,
  "key": "arrow-practice-5",
  "kind": "arrow",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "c726 8d15 f9e4 ag3b",
  "given": "...6.d15.9..ag3."
 },
 {
  "id": 365,
  "key": "bridge-practice-5",
  "kind": "bridge",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "0-12:2 12-14 12-24:2 0-3:2 3-5 5-23:2 14-32:2 32-34:2 34-22"
 },
 {
  "id": 366,
  "key": "abc-practice-5",
  "kind": "abc",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": ".CAB CB.A A.BC BAC."
 },
 {
  "id": 367,
  "key": "rays-practice-5",
  "kind": "rays",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "|-|-2- ||||1- --43-- |-20|| -||-3- |-3-2-"
 },
 {
  "id": 368,
  "key": "diagonal-practice-5",
  "kind": "diagonal",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "a921 cb83 ed74 fg65",
  "given": ".921...3e..4fg.."
 },
 {
  "id": 369,
  "key": "parity-practice-5",
  "kind": "parity",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "231645 654213 463152 125436 516324 342561",
  "given": ".31.4.6.42...6..5....436..6..4..25.1",
  "box": 3
 },
 {
  "id": 370,
  "key": "count-practice-5",
  "kind": "count",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "0dddrdldrrruururullldluul",
  "counts": [
   2,
   3,
   4,
   5,
   15,
   20,
   23,
   26,
   28,
   29,
   34
  ]
 },
 {
  "id": 371,
  "key": "fleet-practice-5",
  "kind": "fleet",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "..x... x.x.x. x...x. x...x. ...... xx.x.x",
  "given": "....-.....^...........v.-.....<>.o.."
 },
 {
  "id": 372,
  "key": "mosaic-practice-5",
  "kind": "mosaic",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "xxxxx x.x.x x.x.x x.x.x xx.xx",
  "given": [
   0,
   1,
   2,
   4,
   5,
   6,
   7,
   8,
   10,
   12,
   13,
   14,
   15,
   16,
   18,
   20,
   21,
   23,
   24
  ]
 },
 {
  "id": 373,
  "key": "quad-practice-5",
  "kind": "quad",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "24135 31542 45213 53421 12354",
  "given": ".4.....5..4....53...1....",
  "quad": [
   0,
   17,
   6,
   3,
   11,
   2
  ]
 },
 {
  "id": 374,
  "key": "rail-practice-5",
  "kind": "rail",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "18drdrrruuurddd",
  "fixed": [
   23,
   25,
   17
  ]
 },
 {
  "id": 375,
  "key": "worms-practice-5",
  "kind": "worms",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "364521 521364 156432 432156 613245 245613",
  "given": "3645..5..3641...32..21.66...4..4561.",
  "box": 3,
  "worms": [
   [
    9,
    15,
    22,
    23
   ],
   [
    25,
    20,
    19,
    18
   ],
   [
    26,
    31,
    32,
    33
   ]
  ]
 },
 {
  "id": 376,
  "key": "pearl-practice-5",
  "kind": "pearl",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 6,
  "route": "0drrdlldrrdlldrrruuuuulll",
  "white": [
   7,
   13,
   19,
   25,
   31,
   32,
   27,
   9,
   2,
   1
  ],
  "black": [
   33,
   3
  ]
 },
 {
  "id": 377,
  "key": "domino-practice-5",
  "kind": "domino",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "15634533 42220661 01611602 10011244 50325534 50466320 54425363",
  "tiles": "aebbcggd aeffchhd iijnkkll mqjnootp mqrrwwtp uuvvAsxB yyzzAsxB",
  "given": [
   34,
   18,
   47,
   42
  ]
 },
 {
  "id": 378,
  "key": "cross-practice-5",
  "kind": "cross",
  "trail": "Pebble Brook",
  "practice": 5,
  "n": 5,
  "route": "0rrdldddlurrdrruluuurddlllluu",
  "fixed": [
   1,
   3,
   20,
   12,
   6
  ]
 },
 {
  "id": 379,
  "key": "cage-practice-5",
  "kind": "cage",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "2341 4123 3412 1234",
  "zones": "jddd bbme hcme hcaa",
  "box": 2
 },
 {
  "id": 380,
  "key": "overlap-practice-5",
  "kind": "overlap",
  "trail": "Pebble Brook",
  "practice": 5,
  "rows": "1423#### 3241#### 213412## 431234## ##234132 ##412314 ####1243 ####3421",
  "given": "142.####....####21...2##431...####.341.2##.1231.####.2.3####.421",
  "box": 2,
  "origins": [
   0,
   18,
   36
  ],
  "size": 4
 },
 {
  "id": 381,
  "key": "loop-practice-6",
  "kind": "loop",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "0ddrrdllddrrrurruluruuldlllul"
 },
 {
  "id": 382,
  "key": "sudoku-practice-6",
  "kind": "sudoku",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "143256 562314 621543 435162 214635 356421",
  "given": "..32565.2..46..54.4.5.62.1.6.5...42.",
  "box": 3
 },
 {
  "id": 383,
  "key": "story-practice-6",
  "kind": "story",
  "trail": "Pebble Brook",
  "practice": 6,
  "name": "Hidden Pebbles",
  "task": "Which stone did each friend find?",
  "field": "Stone",
  "people": [
   "Mo",
   "Robin",
   "Ori",
   "Fox"
  ],
  "choices": [
   "Jade Opal Ruby Onyx"
  ],
  "answers": [
   "Jade",
   "Opal",
   "Ruby",
   "Onyx"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Mo has either Jade or Ruby.",
   "Fox has either Onyx or Jade.",
   "Ori does not have Jade.",
   "Ori has either Ruby or Onyx.",
   "Ori does not have Onyx."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 384,
  "key": "match-practice-6",
  "kind": "match",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 5,
  "route": "4lllld 10ddrrr 24uuuldd 17lurul"
 },
 {
  "id": 385,
  "key": "mines-practice-6",
  "kind": "mines",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "...... ....x. ...x.. .x...x .xx... .x....",
  "given": "000111.01.....2.3.2.42..3..1.12.31.0"
 },
 {
  "id": 386,
  "key": "snake-practice-6",
  "kind": "snake",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "abgf 9cde 8543 7612",
  "given": ".bg.9c..8....612"
 },
 {
  "id": 387,
  "key": "yin-practice-6",
  "kind": "yin",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "xxxxx xoxox xoxox xoxox xoooo",
  "given": "xx.....xox.o....oxoxx.o.."
 },
 {
  "id": 388,
  "key": "rect-practice-6",
  "kind": "rect",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "effgga effhha effhha ddcbba ddcbba ddcbba",
  "given": [
   29,
   27,
   20,
   30,
   0,
   8,
   4,
   16
  ]
 },
 {
  "id": 389,
  "key": "tower-practice-6",
  "kind": "tower",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "1423 3241 4312 2134",
  "given": ".42.3........1.."
 },
 {
  "id": 390,
  "key": "pair-practice-6",
  "kind": "pair",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": ".oxo.o x.o.x. o.xxox oxooxx xx..oo xoxoxo",
  "pairs": "24-18 19-1 30-31 22-16 10-8 17-5 6-12 25-28 14-20 23-29 15-21 2-3 32-33 34-35"
 },
 {
  "id": 391,
  "key": "binary-practice-6",
  "kind": "binary",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "011001 010101 100110 011001 100110 101010",
  "given": ".1.0..010..1..0..001.001.0...01.1..0"
 },
 {
  "id": 392,
  "key": "dots-practice-6",
  "kind": "dots",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "0rrrrrdddddluuuullldrrdddluulddluuuuu",
  "fixed": "29d 10l 1r 28u 11d 19d 22u 15d 21d 35l 18u 31l 5d 25d 14r 16u"
 },
 {
  "id": 393,
  "key": "region-practice-6",
  "kind": "region",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "EDABC DABCE BCEDA CEDAB ABCED",
  "given": "E.....ABC...EDAC....A.CE.",
  "zones": "baaaa bbbba ccccc ddddd eeeee"
 },
 {
  "id": 394,
  "key": "light-practice-6",
  "kind": "light",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "0..1x. .....x 0...01 ...x2. 1x.2x. ..x1.x"
 },
 {
  "id": 395,
  "key": "four-practice-6",
  "kind": "four",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "XOXOXX OXXOXX OOXXOX XOOOXO XOXXXO XXOOOX",
  "given": "X...XX...OXX...XOXX.O..OX..XXOX...O."
 },
 {
  "id": 396,
  "key": "trail-practice-6",
  "kind": "trail",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "25dluuuuurrrrddrdlldrrd",
  "rocks": [
   32,
   33,
   5,
   14,
   20
  ]
 },
 {
  "id": 397,
  "key": "pic-practice-6",
  "kind": "pic",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "..xx.. .xxxx. xxxxxx ..xx.. ..xx.. .xxxx."
 },
 {
  "id": 398,
  "key": "futo-practice-6",
  "kind": "futo",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "45213 31542 24135 12354 53421",
  "given": "...1.....2..1..1.3....4..",
  "signs": "18r 10r 14d 22r 15d 1d 16d 10d 8d 11d 20r 11r 9d 13r 23r 16r 17d 17r 8r 5r 2r 4d 0d 6d 7r"
 },
 {
  "id": 399,
  "key": "split-practice-6",
  "kind": "split",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "##bbb cccb# #caaa ddda# #d###"
 },
 {
  "id": 400,
  "key": "orbit-practice-6",
  "kind": "orbit",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": ".....x ..xo.o xoo.x. ..x.o. o...o. x...x."
 },
 {
  "id": 401,
  "key": "touch-practice-6",
  "kind": "touch",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "ECBAD BADEC DECBA CBADE ADECB",
  "given": ".CBA.B..E.DE..........ECB"
 },
 {
  "id": 402,
  "key": "arrow-practice-6",
  "kind": "arrow",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "15e4 bfdc 9ag6 3872",
  "given": "1...bfd.9.g6...2"
 },
 {
  "id": 403,
  "key": "bridge-practice-6",
  "kind": "bridge",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "0-2 2-32:2 32-35 0-12 35-5 12-30 2-4:2 4-28"
 },
 {
  "id": 404,
  "key": "abc-practice-6",
  "kind": "abc",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "B.CA .ABC AC.B CBA."
 },
 {
  "id": 405,
  "key": "rays-practice-6",
  "kind": "rays",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "-6---6 ||-|-| 1|||-| -44--| ||||-4 3--4-1"
 },
 {
  "id": 406,
  "key": "diagonal-practice-6",
  "kind": "diagonal",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "219a 38bc 47fd 56eg",
  "given": ".19.3.b...f.56.g"
 },
 {
  "id": 407,
  "key": "parity-practice-6",
  "kind": "parity",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "542361 136425 253146 614532 321654 465213",
  "given": "5..36.1.6..5..3.46.14...3..6544.52.3",
  "box": 3
 },
 {
  "id": 408,
  "key": "count-practice-6",
  "kind": "count",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "0rrrrdldlldrdrrdllluluuuu",
  "counts": [
   5,
   7,
   8,
   11,
   16,
   17,
   21,
   22,
   23,
   29,
   30,
   35
  ]
 },
 {
  "id": 409,
  "key": "fleet-practice-6",
  "kind": "fleet",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "x...x. x...x. x.x.x. ..x... .....x x.x..x",
  "given": "^.........+......-..v-........o.o..."
 },
 {
  "id": 410,
  "key": "mosaic-practice-6",
  "kind": "mosaic",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "...x.. x..xx. xxxxxx xxxxxx x..xx. ...x..",
  "given": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   11,
   12,
   13,
   14,
   18,
   19,
   20,
   21,
   22,
   26,
   28,
   29,
   30,
   31,
   32,
   33,
   34
  ]
 },
 {
  "id": 411,
  "key": "quad-practice-6",
  "kind": "quad",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "13245 54312 35124 21453 42531",
  "given": ".3.4........12...4..4....",
  "quad": [
   18,
   8,
   17,
   7,
   0,
   2
  ]
 },
 {
  "id": 412,
  "key": "rail-practice-6",
  "kind": "rail",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "12uurdrdldldrd",
  "fixed": [
   7,
   14,
   6
  ]
 },
 {
  "id": 413,
  "key": "worms-practice-6",
  "kind": "worms",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "265314 341256 412635 653421 534162 126543",
  "given": ".6.31..4.2....2.356.3.215..1621.6..3",
  "box": 3,
  "worms": [
   [
    30,
    31,
    25,
    26,
    33,
    28
   ],
   [
    8,
    9,
    16,
    21
   ],
   [
    0,
    6,
    12
   ]
  ]
 },
 {
  "id": 414,
  "key": "pearl-practice-6",
  "kind": "pearl",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 6,
  "route": "0rdrrurddlldrrrdllllluuuu",
  "white": [
   8,
   10,
   15,
   21,
   22,
   28,
   25,
   18,
   6
  ],
  "black": [
   16,
   24
  ]
 },
 {
  "id": 415,
  "key": "domino-practice-6",
  "kind": "domino",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "03314635 22344662 06205114 15045616 23116505 42320053 45016234",
  "tiles": "aafbbggd iifcchhd eejjkppl qqnnkool mmrvssxx uurvAAtt yyzzwwBB",
  "given": [
   5,
   13,
   0,
   24
  ]
 },
 {
  "id": 416,
  "key": "cross-practice-6",
  "kind": "cross",
  "trail": "Pebble Brook",
  "practice": 6,
  "n": 5,
  "route": "0ddddrurrullurrurddddlluuuull",
  "fixed": [
   8,
   9,
   19,
   2,
   23
  ]
 },
 {
  "id": 417,
  "key": "cage-practice-6",
  "kind": "cage",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "3241 1423 2134 4312",
  "zones": "gccp gaee gabb ghhb",
  "box": 2
 },
 {
  "id": 418,
  "key": "overlap-practice-6",
  "kind": "overlap",
  "trail": "Pebble Brook",
  "practice": 6,
  "rows": "4123#### 2341#### 341234## 123412## ##412341 ##234123 ####1234 ####3412",
  "given": ".1.3####2.41####.4123.##1....2####4..341##23.1.3####...4####.41.",
  "box": 2,
  "origins": [
   0,
   18,
   36
  ],
  "size": 4
 },
 {
  "id": 419,
  "key": "loop-practice-7",
  "kind": "loop",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "0rrddrdldrruurdddlllluluurulu"
 },
 {
  "id": 420,
  "key": "sudoku-practice-7",
  "kind": "sudoku",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "453162 612543 241635 365421 526314 134256",
  "given": ".5.1..6.2..3.4..3536...15.6.....425.",
  "box": 3
 },
 {
  "id": 421,
  "key": "story-practice-7",
  "kind": "story",
  "trail": "Pebble Brook",
  "practice": 7,
  "name": "Garden Gang",
  "task": "What did each grower plant?",
  "field": "Plant",
  "people": [
   "Fox",
   "Sam",
   "Gus",
   "Tilly"
  ],
  "choices": [
   "Pea Mint Bean Rose"
  ],
  "answers": [
   "Mint",
   "Pea",
   "Rose",
   "Bean"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Gus has either Rose or Bean.",
   "Sam has either Pea or Rose.",
   "Tilly does not have Pea.",
   "Tilly does not have Rose.",
   "Tilly does not have Mint."
  ],
  "hint": "Make a list of choices for each name. Once one is certain, cross it off the other lists."
 },
 {
  "id": 422,
  "key": "match-practice-7",
  "kind": "match",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 5,
  "route": "24llllu 16rrrul 12lluurd 7urdru"
 },
 {
  "id": 423,
  "key": "mines-practice-7",
  "kind": "mines",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "...... .....x .xx.x. ...... x..x.. ...x..",
  "given": "000.111.....1....223.321..2.20.1..20"
 },
 {
  "id": 424,
  "key": "snake-practice-7",
  "kind": "snake",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "ba76 c985 de14 gf23",
  "given": "..7.c9....14g.23"
 },
 {
  "id": 425,
  "key": "yin-practice-7",
  "kind": "yin",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "xxxxx xoxox xoxox xoxox xooox",
  "given": ".xxxxxo.o........xo.x.o.x"
 },
 {
  "id": 426,
  "key": "rect-practice-7",
  "kind": "rect",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "ffbeea ffbeea ffbeea cghhda cghhda cghhda",
  "given": [
   5,
   8,
   18,
   34,
   3,
   7,
   25,
   27
  ]
 },
 {
  "id": 427,
  "key": "tower-practice-7",
  "kind": "tower",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "3124 4213 2341 1432",
  "given": "...4.......11.3."
 },
 {
  "id": 428,
  "key": "pair-practice-7",
  "kind": "pair",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "oo.oxo x.x.o. o..oxx ....xo ...xox xxoxo.",
  "pairs": "8-32 17-5 6-0 31-1 27-15 4-3 29-28 33-34 30-12 22-23 16-10"
 },
 {
  "id": 429,
  "key": "binary-practice-7",
  "kind": "binary",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "100110 001011 010101 101100 110010 011001",
  "given": ".0.11.....1.....01.01.001.0.100..001"
 },
 {
  "id": 430,
  "key": "dots-practice-7",
  "kind": "dots",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "35lllllurrrrullllurrrrullllurrrrrddddd",
  "fixed": "29d 1r 25r 24r 10l 3r 26r 34l 17d 23d 16u 31l 2r 28u 18u 0r"
 },
 {
  "id": 431,
  "key": "region-practice-7",
  "kind": "region",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "CDBEA EACDB ACDBE DBEAC BEACD",
  "given": ".D.EAE.C.B...B.D.E...E.C.",
  "zones": "aaaab cabbb cccdb ecddd eeeed"
 },
 {
  "id": 432,
  "key": "light-practice-7",
  "kind": "light",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "x..000 .1x..1 ...0.x ..0.x. .x..2. ....x1"
 },
 {
  "id": 433,
  "key": "four-practice-7",
  "kind": "four",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "OXOOOX OOXOOO XXOXXO XXOXOO OXOOXX XOXOXX",
  "given": "OXO...O.X.OOX.OX.OX..X......XX.OX.X."
 },
 {
  "id": 434,
  "key": "trail-practice-7",
  "kind": "trail",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "15uldluuldddrddrurdrurd",
  "rocks": [
   30,
   24,
   2,
   10,
   22
  ]
 },
 {
  "id": 435,
  "key": "pic-practice-7",
  "kind": "pic",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "x....x xx..xx xxxxxx xx..xx .xxxx. ..xx.."
 },
 {
  "id": 436,
  "key": "futo-practice-7",
  "kind": "futo",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "13245 25314 51432 42153 34521",
  "given": "...45.....5......15..4...",
  "signs": "13r 20r 18d 7d 21r 17r 5d 17d 22r 18r 10d 6d 1r 10r 13d 12r 4d 5r 0r 19d 3d 7r 14d 2r 2d"
 },
 {
  "id": 437,
  "key": "split-practice-7",
  "kind": "split",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "d### dd## d#a# caaa ccb# cbbb"
 },
 {
  "id": 438,
  "key": "orbit-practice-7",
  "kind": "orbit",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": ".xoo.x ...x.o xo.... ...ox. ox..o. ....x."
 },
 {
  "id": 439,
  "key": "touch-practice-7",
  "kind": "touch",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "ACDEB EBACD CDEBA BACDE DEBAC",
  "given": "A.DEB.BA...D.B....D.....C"
 },
 {
  "id": 440,
  "key": "arrow-practice-7",
  "kind": "arrow",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "4321 ebf7 9ca6 d8g5",
  "given": "4..1..f79..6d.g."
 },
 {
  "id": 441,
  "key": "bridge-practice-7",
  "kind": "bridge",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "0-3 0-12 3-5:2 5-17 12-14 12-30 30-33:2 17-15 15-27:2"
 },
 {
  "id": 442,
  "key": "abc-practice-7",
  "kind": "abc",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "BAC. A.BC .CAB CB.A"
 },
 {
  "id": 443,
  "key": "rays-practice-7",
  "kind": "rays",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "||||-| 3-3-|1 |-5-20 3-|-3- |-|-|| 2-|---"
 },
 {
  "id": 444,
  "key": "diagonal-practice-7",
  "kind": "diagonal",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "ba98 cdf7 1eg6 2345",
  "given": ".a.8..f.1.g.23.5"
 },
 {
  "id": 445,
  "key": "parity-practice-7",
  "kind": "parity",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "164352 235641 423165 516234 642513 351426",
  "given": ".6...2.3..4.4..16.5.6.....25.3.5..26",
  "box": 3
 },
 {
  "id": 446,
  "key": "count-practice-7",
  "kind": "count",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "0ddddrdrrrrulluluruuldlul",
  "counts": [
   4,
   10,
   13,
   16,
   19,
   22,
   23,
   26,
   30
  ]
 },
 {
  "id": 447,
  "key": "fleet-practice-7",
  "kind": "fleet",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": ".xx..x .....x .....x .xxx.. ...... x.x.xx",
  "given": ".<>.......-.....-v............o....>"
 },
 {
  "id": 448,
  "key": "mosaic-practice-7",
  "kind": "mosaic",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "..xxxx .xxxx. xx.x.. xx.x.. .xxxx. ..xxxx",
  "given": [
   0,
   1,
   3,
   5,
   6,
   7,
   8,
   9,
   10,
   12,
   13,
   14,
   16,
   18,
   20,
   21,
   22,
   23,
   25,
   26,
   28,
   30,
   31,
   33,
   34
  ]
 },
 {
  "id": 449,
  "key": "quad-practice-7",
  "kind": "quad",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "24531 12345 43152 35214 51423",
  "given": "2....1....431....2.......",
  "quad": [
   17,
   6,
   10,
   15,
   5,
   3
  ]
 },
 {
  "id": 450,
  "key": "rail-practice-7",
  "kind": "rail",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "12uurrrrrddlldrdrd",
  "fixed": [
   4,
   11,
   21,
   5
  ]
 },
 {
  "id": 451,
  "key": "worms-practice-7",
  "kind": "worms",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "536241 214563 145326 362154 453612 621435",
  "given": ".3....2.4..31.5.26.6.15.4....2..1.35",
  "box": 3,
  "worms": [
   [
    21,
    20,
    15,
    8
   ],
   [
    24,
    25,
    19
   ],
   [
    12,
    6,
    1
   ]
  ]
 },
 {
  "id": 452,
  "key": "pearl-practice-7",
  "kind": "pearl",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 6,
  "route": "0rrrdldddrurrddllllluuuuu",
  "white": [
   1,
   2,
   14,
   20,
   22,
   29,
   34,
   31,
   24,
   6
  ],
  "black": [
   0,
   23,
   35,
   30
  ]
 },
 {
  "id": 453,
  "key": "domino-practice-7",
  "kind": "domino",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "32650152 54142451 12003354 61624355 04624430 06235631 06630211",
  "tiles": "aebbcgdd aefjcgll iifjkkph qqrnooph umrnsstt umzzAwxB yyvvAwxB",
  "given": [
   1,
   47,
   50,
   27
  ]
 },
 {
  "id": 454,
  "key": "cross-practice-7",
  "kind": "cross",
  "trail": "Pebble Brook",
  "practice": 7,
  "n": 5,
  "route": "0ddrddlurrrrdlluuuurrddlullul",
  "fixed": [
   2,
   19,
   6,
   8,
   14
  ]
 },
 {
  "id": 455,
  "key": "cage-practice-7",
  "kind": "cage",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "2431 1342 4123 3214",
  "zones": "hhaa bhda bddd eeej",
  "box": 2
 },
 {
  "id": 456,
  "key": "overlap-practice-7",
  "kind": "overlap",
  "trail": "Pebble Brook",
  "practice": 7,
  "rows": "1432#### 2341#### 312413## 421324## ##324123 ##413214 ####1342 ####2431",
  "given": "1.32####23..####31.4..##4....4####32.1.3##.132..####134.####.4.1",
  "box": 2,
  "origins": [
   0,
   18,
   36
  ],
  "size": 4
 },
 {
  "id": 457,
  "key": "loop-practice-8",
  "kind": "loop",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "0rdrrurrdldddrrdldllluruululddddluuuuuu"
 },
 {
  "id": 458,
  "key": "sudoku-practice-8",
  "kind": "sudoku",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "152463 634215 321654 546132 413526 265341",
  "given": ".5246...42153....45..1...1.52..65.41",
  "box": 3
 },
 {
  "id": 459,
  "key": "story-practice-8",
  "kind": "story",
  "trail": "Maple Wood",
  "practice": 8,
  "name": "Treehouse Race",
  "task": "Who reached the treehouse in each place?",
  "field": "Place",
  "people": [
   "Nia",
   "Hazel",
   "Leo",
   "Aya"
  ],
  "choices": [
   "1 2 3 4"
  ],
  "answers": [
   "2",
   "4",
   "1",
   "3"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Aya’s number is 1 more than Nia’s.",
   "Hazel’s number is 3 more than Leo’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 460,
  "key": "match-practice-8",
  "kind": "match",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 6,
  "route": "9ullldr 8drruur 11ddllllu 12dddrur 32rurrdl"
 },
 {
  "id": 461,
  "key": "mines-practice-8",
  "kind": "mines",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": ".x..... ..x.... ....... ...xxx. ......x x..x... x......",
  "given": "...10..12.10.001..32..01....112343..21..11...110."
 },
 {
  "id": 462,
  "key": "snake-practice-8",
  "kind": "snake",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "321gf 4jihe 5kpod 6lmnc 789ab",
  "given": "..1g...ihe..p.d.l..c.8..."
 },
 {
  "id": 463,
  "key": "yin-practice-8",
  "kind": "yin",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "xxxxxx oxoxox oxoxox oxoxox oxoxox ooooox",
  "given": "x.xx.xo...o........x.x..oxo...o.ooox"
 },
 {
  "id": 464,
  "key": "rect-practice-8",
  "kind": "rect",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "aaacfff aaacbbb dddcbbb dddceee hhhieee hhhieee hhhiggg",
  "given": [
   1,
   18,
   17,
   14,
   41,
   6,
   47,
   36,
   31
  ]
 },
 {
  "id": 465,
  "key": "tower-practice-8",
  "kind": "tower",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "23451 31245 42513 54132 15324",
  "given": ".3.........2..35.1......."
 },
 {
  "id": 466,
  "key": "pair-practice-8",
  "kind": "pair",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "x.ox.oo ox.xo.. .....ox xo...xo .o...o. .x.oxxx o.xo.x.",
  "pairs": "39-11 21-42 10-38 44-2 20-6 36-29 40-33 0-7 41-27 26-19 47-45 3-5 8-22"
 },
 {
  "id": 467,
  "key": "binary-practice-8",
  "kind": "binary",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "001101 011001 110010 100110 011001 100110",
  "given": "..1..1..10.....0..10..1.011..11001.."
 },
 {
  "id": 468,
  "key": "dots-practice-8",
  "kind": "dots",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 6,
  "route": "5dddddllllluuuuurddddrrrullurrullurrr",
  "fixed": "14r 4r 20u 6u 25r 2r 13d 23d 21l 1d 27r 16u 22l 10l"
 },
 {
  "id": 469,
  "key": "region-practice-8",
  "kind": "region",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "ACDEB EBCDA CEABD DABCE BDEAC",
  "given": "ACD...BCDAC........E.D...",
  "zones": "baaaa bbbba ccccd cdddd eeeee"
 },
 {
  "id": 470,
  "key": "light-practice-8",
  "kind": "light",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "x..1... 2..x... x20.... .x1.... 020..x. .x21x.. x3x..1x"
 },
 {
  "id": 471,
  "key": "four-practice-8",
  "kind": "four",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "OOXXXOO OXXOOXX XXOOXXO OOXXOOO XXOXXXO OOOXOXX OXXOOXO",
  "given": ".O.XXO..X..O.XXX....OO.........XXXO..OX.X...XO.XO"
 },
 {
  "id": 472,
  "key": "trail-practice-8",
  "kind": "trail",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "3rrrddddddlluluuluulur",
  "rocks": [
   40,
   25,
   33,
   15,
   30,
   29
  ]
 },
 {
  "id": 473,
  "key": "pic-practice-8",
  "kind": "pic",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": ".xx.xx. xxxxxxx xxxxxxx .xxxxx. ..xxx.. ...x..."
 },
 {
  "id": 474,
  "key": "futo-practice-8",
  "kind": "futo",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "45312 24153 32541 51234 13425",
  "given": "..31..4....2......3......",
  "signs": "6d 18d 2d 20r 7r 14d 3r 0r 8d 15r 19d 22r 17d 10d 12d 4d 16r 9d 13d 13r 8r 11r 5d 18r 1d"
 },
 {
  "id": 475,
  "key": "split-practice-8",
  "kind": "split",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "#ccc## #c#a## bc#a#d baaa#d bbbddd"
 },
 {
  "id": 476,
  "key": "orbit-practice-8",
  "kind": "orbit",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "ox..... ...x... .o.oox. .x..... ....ox. ox..... ...oxox"
 },
 {
  "id": 477,
  "key": "touch-practice-8",
  "kind": "touch",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "AFBDEC DECAFB FBDECA ECAFBD BDECAF CAFBDE",
  "given": "....EC...AFBF.DE......B...E...C.F.D."
 },
 {
  "id": 478,
  "key": "arrow-practice-8",
  "kind": "arrow",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "65c2j 4pelg 81ofk 7idmh 9ab3n",
  "given": "....j.pe...1of.7.d.h..b.."
 },
 {
  "id": 479,
  "key": "bridge-practice-8",
  "kind": "bridge",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "0-4:2 0-35 4-6 35-39:2 6-48:2 39-25 48-46:2 46-43 25-11:2 25-23:2 23-9"
 },
 {
  "id": 480,
  "key": "abc-practice-8",
  "kind": "abc",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": ".ABC. B..AC AC..B C.AB. .BC.A"
 },
 {
  "id": 481,
  "key": "rays-practice-8",
  "kind": "rays",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "-32-|-2 |||-3-| 3|2-3-- |33-5-| ||||||| 4-|-||- |-4-|-|"
 },
 {
  "id": 482,
  "key": "diagonal-practice-8",
  "kind": "diagonal",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "89akl 7bjmp 6cino 15dhg 234ef",
  "given": "........mp6..n.15dh.2..e."
 },
 {
  "id": 483,
  "key": "parity-practice-8",
  "kind": "parity",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "365124 412653 624531 153246 546312 231465",
  "given": "36...44...53.24.3.1.32..5.6.1..3...5",
  "box": 3
 },
 {
  "id": 484,
  "key": "count-practice-8",
  "kind": "count",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "0ddddddrruulurrddruruuruulllldlul",
  "counts": [
   10,
   11,
   12,
   15,
   16,
   17,
   18,
   25,
   27,
   34,
   36,
   40,
   41,
   45,
   46,
   47
  ]
 },
 {
  "id": 485,
  "key": "fleet-practice-8",
  "kind": "fleet",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": ".xxxx.. ....... ......x xxx.x.. ....x.x ....... xxx.xx.",
  "given": "....>......-........o..>..........o.....-........"
 },
 {
  "id": 486,
  "key": "mosaic-practice-8",
  "kind": "mosaic",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "...xx. ..xxxx .xxxxx xxxxx. .xxxxx ..xxxx ...xx.",
  "given": [
   0,
   2,
   4,
   6,
   8,
   9,
   10,
   11,
   12,
   14,
   17,
   18,
   20,
   22,
   23,
   25,
   26,
   28,
   29,
   31,
   32,
   33,
   34,
   35,
   36,
   37,
   39,
   40,
   41
  ]
 },
 {
  "id": 487,
  "key": "quad-practice-8",
  "kind": "quad",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "25413 53241 31524 42135 14352",
  "given": "...1..3.........2.3..4...",
  "quad": [
   13,
   5,
   0,
   10,
   15,
   12
  ]
 },
 {
  "id": 488,
  "key": "rail-practice-8",
  "kind": "rail",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "0drrdlldrdrurdrrdld",
  "fixed": [
   39,
   30,
   24,
   14
  ]
 },
 {
  "id": 489,
  "key": "worms-practice-8",
  "kind": "worms",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "623415 514326 351264 462153 235641 146532",
  "given": "62....51.3.6.51.64...1.32.5...1..53.",
  "box": 3,
  "worms": [
   [
    34,
    28,
    33
   ],
   [
    24,
    25,
    31,
    26,
    19
   ],
   [
    17,
    22,
    27
   ]
  ]
 },
 {
  "id": 490,
  "key": "pearl-practice-8",
  "kind": "pearl",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 7,
  "route": "0rrddldrddruuururddldddllluuluuuu",
  "white": [
   1,
   9,
   30,
   31,
   24,
   19,
   32,
   39,
   45,
   44,
   36,
   21,
   7
  ],
  "black": [
   0,
   2,
   46,
   43
  ]
 },
 {
  "id": 491,
  "key": "domino-practice-8",
  "kind": "domino",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "26622520 21131546 63450056 04531416 52364256 30051133 32041044",
  "tiles": "eabbgcdd eaffgchh innjkklp immjoolp qqrrssxx uuvvwwtt yyzzAABB",
  "given": [
   34,
   50,
   6
  ]
 },
 {
  "id": 492,
  "key": "cross-practice-8",
  "kind": "cross",
  "trail": "Maple Wood",
  "practice": 8,
  "n": 6,
  "route": "5llllldddddruuuurdrrulddlddrurrdluuruuu",
  "fixed": [
   33,
   27,
   0,
   31,
   2,
   25
  ]
 },
 {
  "id": 493,
  "key": "cage-practice-8",
  "kind": "cage",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "564312 213465 642531 135246 356124 421653",
  "zones": "hiivca hhivca kkbbxd mmlldd jjlJdB gglffB",
  "box": 3
 },
 {
  "id": 494,
  "key": "overlap-practice-8",
  "kind": "overlap",
  "trail": "Maple Wood",
  "practice": 8,
  "rows": "561243### 423651### 142536### 356412### 614325641 235164253 ###436125 ###512364 ###653412 ###241536",
  "given": "...24.###42365.###1.25.6###3...1.###.1.3..64..35.6.2.3###4.612.###5123..###.5.4..###2....6",
  "box": 3,
  "origins": [
   0,
   39
  ],
  "size": 6
 },
 {
  "id": 495,
  "key": "loop-practice-9",
  "kind": "loop",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "0dddruurdddrdrurddruuuluurulldddluuulll"
 },
 {
  "id": 496,
  "key": "sudoku-practice-9",
  "kind": "sudoku",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "231546 465123 543612 126354 352461 614235",
  "given": ".3.54.465....4..12126...3..4.1..4235",
  "box": 3
 },
 {
  "id": 497,
  "key": "story-practice-9",
  "kind": "story",
  "trail": "Maple Wood",
  "practice": 9,
  "name": "Berry Picking",
  "task": "How many berries did each picker bring back?",
  "field": "Berries",
  "people": [
   "Sky",
   "Kai",
   "Aya",
   "Fox"
  ],
  "choices": [
   "2 4 6 8"
  ],
  "answers": [
   "2",
   "8",
   "6",
   "4"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Kai’s number is 2 more than Aya’s.",
   "Kai’s number is 6 more than Sky’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 498,
  "key": "match-practice-9",
  "kind": "match",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 6,
  "route": "24drurdr 27rdruuu 11uldddlu 9uldddl 18urulur"
 },
 {
  "id": 499,
  "key": "mines-practice-9",
  "kind": "mines",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": ".x....x ..xx... ....x.. ....x.. x...... .....xx .......",
  "given": "..3..1.12..2210124.2.1102.2.....2321..01..000..2."
 },
 {
  "id": 500,
  "key": "snake-practice-9",
  "kind": "snake",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "no123 mp654 lk789 ijeda hgfcb",
  "given": "n.1...p6....7..i..da.g.c."
 },
 {
  "id": 501,
  "key": "yin-practice-9",
  "kind": "yin",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "ooooox oxxxxx ooooox oxxxxx ooooox xxxxxx",
  "given": "oo....oxxx....o.o...x...oo..ox.x.xx."
 },
 {
  "id": 502,
  "key": "rect-practice-9",
  "kind": "rect",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "ghhieee ghhieee ghhiddd bbaaddd bbaafff bbaaccc bbaaccc",
  "given": [
   31,
   35,
   39,
   27,
   13,
   33,
   7,
   15,
   3
  ]
 },
 {
  "id": 503,
  "key": "tower-practice-9",
  "kind": "tower",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "53142 15234 21453 42315 34521",
  "given": "......5.3....5......34..."
 },
 {
  "id": 504,
  "key": "pair-practice-9",
  "kind": "pair",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "xo.x..o .xoxxox ox.o.xo x.o..xx ox.x... x.oo.oo xooxoox",
  "pairs": "8-1 11-46 26-40 42-43 10-9 29-28 31-38 3-6 21-23 45-44 35-37 0-14 27-41 15-17 48-47 19-20 13-12"
 },
 {
  "id": 505,
  "key": "binary-practice-9",
  "kind": "binary",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "010101 011010 101100 100101 010011 101010",
  "given": "0...010.1010.....01..1..0..01.10...."
 },
 {
  "id": 506,
  "key": "dots-practice-9",
  "kind": "dots",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 6,
  "route": "0dddddrrrrruuuuulddddllluuurddruuulll",
  "fixed": "29u 1l 31r 33r 6d 19u 30r 15u 8d 2l 34r 23u 5l 11u"
 },
 {
  "id": 507,
  "key": "region-practice-9",
  "kind": "region",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "AEBDC EBCAD CDABE BCDEA DAECB",
  "given": "...D..B...C...E...EADAEC.",
  "zones": "aaaab ccabb cccbb ddddd eeeee"
 },
 {
  "id": 508,
  "key": "light-practice-9",
  "kind": "light",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "0.x1..x 0...x.1 .x1..x1 x20.... ..1x... .x...1x ..x..01"
 },
 {
  "id": 509,
  "key": "four-practice-9",
  "kind": "four",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "XXOXOXO OXOXOOX XXXOXXO XOOOXOO OXXOXXO XOXXOOX OXXOXXO",
  "given": ".X..O..O...OOXXX..X.O.OO...O..XOXX....X.OX.X...X."
 },
 {
  "id": 510,
  "key": "trail-practice-9",
  "kind": "trail",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "15rrrrdruuuldlllluldddddrururdd",
  "rocks": [
   2,
   25,
   3,
   32,
   45,
   48
  ]
 },
 {
  "id": 511,
  "key": "pic-practice-9",
  "kind": "pic",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "...x... ..xxx.. .xxxxx. xxxxxxx x..x..x ...x... ..xx..."
 },
 {
  "id": 512,
  "key": "futo-practice-9",
  "kind": "futo",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "13254 25413 32541 41325 54132",
  "given": "...5..5.1.3...1..........",
  "signs": "4d 22r 20r 10r 15d 14d 16d 2d 11d 7d 8r 18r 16r 2r 1d 10d 17r 1r 12r 3d 5d 12d 3r 21r 15r"
 },
 {
  "id": 513,
  "key": "split-practice-9",
  "kind": "split",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "d#### d#### ddda# bbbac baaac b#ccc"
 },
 {
  "id": 514,
  "key": "orbit-practice-9",
  "kind": "orbit",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "x..ox.x o.xo..o ....x.. ....oox ....... .xo.... ...ox.."
 },
 {
  "id": 515,
  "key": "touch-practice-9",
  "kind": "touch",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "ABDCEF DCEFAB FABDCE CEFABD BDCEFA EFABDC",
  "given": "...C...CEF..F..DC..E.A...D.E.A...B.."
 },
 {
  "id": 516,
  "key": "arrow-practice-9",
  "kind": "arrow",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "mjie2 lohf3 pkng1 dbac4 68795",
  "given": "mj....oh..p...1d.a.4.8..."
 },
 {
  "id": 517,
  "key": "bridge-practice-9",
  "kind": "bridge",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "0-21:2 0-6:2 21-27 27-41:2 41-36:2 6-20 20-18 21-42 18-16 42-46:2 46-48"
 },
 {
  "id": 518,
  "key": "abc-practice-9",
  "kind": "abc",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "BAC.. .B.AC A..CB .CB.A C.AB."
 },
 {
  "id": 519,
  "key": "rays-practice-9",
  "kind": "rays",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "|-4-||| 3-|33-4 ||||||| -3-|-|| -3-|-33 -||-3-| --4-|-2"
 },
 {
  "id": 520,
  "key": "diagonal-practice-9",
  "kind": "diagonal",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "poba9 nmec8 klfd7 jg165 ih234",
  "given": "po.a9nm.....f...g1....2.."
 },
 {
  "id": 521,
  "key": "parity-practice-9",
  "kind": "parity",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "315462 624531 561243 432156 253614 146325",
  "given": ".1...26.4.3.561...4..1.6..3.......25",
  "box": 3
 },
 {
  "id": 522,
  "key": "count-practice-9",
  "kind": "count",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "0rddrurrrrdddldrdllluldlluuruluuu",
  "counts": [
   2,
   3,
   4,
   5,
   6,
   17,
   18,
   19,
   23,
   24,
   25,
   26,
   30,
   31,
   32,
   36,
   39
  ]
 },
 {
  "id": 523,
  "key": "fleet-practice-9",
  "kind": "fleet",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": ".x.x... ......x .xxxx.x ......x ....... x.xxx.x x.....x",
  "given": "...o......-..^........................+...v...-.."
 },
 {
  "id": 524,
  "key": "mosaic-practice-9",
  "kind": "mosaic",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "..xx... ...xx.. x..xxx. xxxxxxx ...xxx. ...xx.. ..xx...",
  "given": [
   1,
   2,
   4,
   5,
   6,
   7,
   8,
   9,
   11,
   12,
   14,
   15,
   16,
   17,
   18,
   19,
   20,
   22,
   23,
   24,
   27,
   28,
   30,
   32,
   34,
   35,
   37,
   40,
   41,
   44,
   45,
   46
  ]
 },
 {
  "id": 525,
  "key": "quad-practice-9",
  "kind": "quad",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "41532 32415 53241 15324 24153",
  "given": ".......4..5..4.1......1..",
  "quad": [
   2,
   5,
   0,
   16,
   1,
   13
  ]
 },
 {
  "id": 526,
  "key": "rail-practice-9",
  "kind": "rail",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "21urrdruulllurrrrdddrrdllldd",
  "fixed": [
   23,
   18,
   21,
   0,
   9,
   1
  ]
 },
 {
  "id": 527,
  "key": "worms-practice-9",
  "kind": "worms",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "614532 235416 156243 342651 521364 463125",
  "given": "...53..35..61562....26.1...36446....",
  "box": 3,
  "worms": [
   [
    12,
    6,
    7,
    2,
    8,
    14
   ],
   [
    26,
    20,
    27
   ],
   [
    18,
    19,
    13
   ]
  ]
 },
 {
  "id": 528,
  "key": "pearl-practice-9",
  "kind": "pearl",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 7,
  "route": "0ddrdldddrrrruuuuldddlluruuurulll",
  "white": [
   7,
   28,
   35,
   43,
   45,
   39,
   25,
   24,
   31,
   37,
   23,
   16,
   2,
   1
  ],
  "black": [
   0,
   42,
   46,
   38
  ]
 },
 {
  "id": 529,
  "key": "domino-practice-9",
  "kind": "domino",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "25150441 64652500 13006416 25333221 11563125 02344435 63426600",
  "tiles": "eabfccdd eabfgglh qijjkklh qinnootp mmrrsstp uuvzwwxB yyvzAAxB",
  "given": [
   48,
   1,
   12
  ]
 },
 {
  "id": 530,
  "key": "cross-practice-9",
  "kind": "cross",
  "trail": "Maple Wood",
  "practice": 9,
  "n": 6,
  "route": "0dddddrrrrrulllluuurrurrdlddrulldluuull",
  "fixed": [
   26,
   20,
   2,
   30,
   29,
   13
  ]
 },
 {
  "id": 531,
  "key": "cage-practice-9",
  "kind": "cage",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "264531 531264 342615 615342 123456 456123",
  "zones": "bbbhhh llbhia gddFia gvddia ggqqqa jcczzJ",
  "box": 3
 },
 {
  "id": 532,
  "key": "overlap-practice-9",
  "kind": "overlap",
  "trail": "Maple Wood",
  "practice": 9,
  "rows": "142635### 536241### 425163### 361524### 253416523 614352164 ###123645 ###564231 ###631452 ###245316",
  "given": "1..63.###5....1###..5.6.###36152.###..3.1652.61...2.6.###1.3645###5...3.###631.5.###..53..",
  "box": 3,
  "origins": [
   0,
   39
  ],
  "size": 6
 },
 {
  "id": 533,
  "key": "loop-practice-10",
  "kind": "loop",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "0rrdrurrdldrrdddllldluulddluuurrrullulu"
 },
 {
  "id": 534,
  "key": "sudoku-practice-10",
  "kind": "sudoku",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "351462 642531 416253 523146 134625 265314",
  "given": ".51.6....53..16...52..46..4..526...4",
  "box": 3
 },
 {
  "id": 535,
  "key": "story-practice-10",
  "kind": "story",
  "trail": "Maple Wood",
  "practice": 10,
  "name": "Lantern Street",
  "task": "Which house number belongs to each friend?",
  "field": "House",
  "people": [
   "Kai",
   "Sam",
   "Sky",
   "Mo",
   "Tilly"
  ],
  "choices": [
   "3 5 7 9 11"
  ],
  "answers": [
   "5",
   "11",
   "9",
   "7",
   "3"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Sam’s number is 4 more than Mo’s.",
   "Mo’s number is larger than Kai’s.",
   "Kai’s number is larger than Tilly’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 536,
  "key": "match-practice-10",
  "kind": "match",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 6,
  "route": "20llddru 26druuul 13luurdru 3drurdd 16drdldr"
 },
 {
  "id": 537,
  "key": "mines-practice-10",
  "kind": "mines",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "....... ....... ....... ..xxx.. .x..... xx..... ..x.xx.",
  "given": "00.00.0.000000.1..21012.....3.43210..3..21.3....."
 },
 {
  "id": 538,
  "key": "snake-practice-10",
  "kind": "snake",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "78pml 69onk 5abij 41chg 32def",
  "given": ".8p.l...n..a.ij.1..g3...."
 },
 {
  "id": 539,
  "key": "yin-practice-10",
  "kind": "yin",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "xooooo xoxoxo xoxoxo xoxoxo xoxoxo xxxxxx",
  "given": "..o...x.xox.xoxox.x..o..x..o....x..x"
 },
 {
  "id": 540,
  "key": "rect-practice-10",
  "kind": "rect",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "bbhhhii bbhhhii ggcddee ggcddee ggcddee ffcddee ffaaaaa",
  "given": [
   45,
   0,
   37,
   32,
   19,
   42,
   22,
   10,
   13
  ]
 },
 {
  "id": 541,
  "key": "tower-practice-10",
  "kind": "tower",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "51342 14523 23451 42135 35214",
  "given": ".1...........5.42.......4"
 },
 {
  "id": 542,
  "key": "pair-practice-10",
  "kind": "pair",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "o.o.x.o .xxoox. xox.x.o ox..oxx ox..oo. oxoxxxo oxx..o.",
  "pairs": "16-37 27-41 18-20 4-6 38-10 14-0 22-21 8-15 39-32 40-33 43-42 44-47 26-25 29-28 9-2 12-11 36-35"
 },
 {
  "id": 543,
  "key": "binary-practice-10",
  "kind": "binary",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "100101 101001 010110 101001 010110 011010",
  "given": ".001.1..10......1...10.1.10.10.1..1."
 },
 {
  "id": 544,
  "key": "dots-practice-10",
  "kind": "dots",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 6,
  "route": "0rrrrrdddddluuuullldrrdlldrrdllluuuuu",
  "fixed": "1r 25r 20l 29d 18u 9l 16u 27d 26r 3r 4r 31l 33l 13r"
 },
 {
  "id": 545,
  "key": "region-practice-10",
  "kind": "region",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "DEABC CBDAE ACBED EACDB BDECA",
  "given": ".E.B..BDA.A.B....C.B.D...",
  "zones": "aaabb aacbb cccdb cdddd eeeee"
 },
 {
  "id": 546,
  "key": "light-practice-10",
  "kind": "light",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "x..0.x. .x..... ...0..x 1.x2x.. x...... 20.x101 x..101x"
 },
 {
  "id": 547,
  "key": "four-practice-10",
  "kind": "four",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "XXOXOOX OXOXOOX XXOXOXO XOXOXOX OXXOXOX OOXXOOO OXOOXXO",
  "given": ".X.XO..OX..OO...O.OX.X.X.XOXO....OX..XX.....O...O"
 },
 {
  "id": 548,
  "key": "trail-practice-10",
  "kind": "trail",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "27lldrrddllluluruurruurdd",
  "rocks": [
   23,
   8,
   16,
   22,
   36,
   21
  ]
 },
 {
  "id": 549,
  "key": "pic-practice-10",
  "kind": "pic",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "x.....x xx...xx xxxxxxx x.x.x.x xxxxxxx .xx.xx. ..xxx.."
 },
 {
  "id": 550,
  "key": "futo-practice-10",
  "kind": "futo",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "43215 15324 24531 31452 52143",
  "given": ".3...153...............4.",
  "signs": "23r 0r 19d 11r 3d 10r 16r 21r 11d 12d 15r 2d 10d 5d 0d 18r 6d 15d 3r 13r 7d 9d 5r 7r 1d"
 },
 {
  "id": 551,
  "key": "split-practice-10",
  "kind": "split",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "##ddd #aaad #a#bd ca#b# cbbb# ccc##"
 },
 {
  "id": 552,
  "key": "orbit-practice-10",
  "kind": "orbit",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "x..x... o..o... ...xo.x o....oo x....x. ..o.... ..x..ox"
 },
 {
  "id": 553,
  "key": "touch-practice-10",
  "kind": "touch",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "CAEFBD EFBDCA BDCAEF AEFBDC DCAEFB FBDCAE",
  "given": "....B..F...ABDCA.F...B...C.....BDC.."
 },
 {
  "id": 554,
  "key": "arrow-practice-10",
  "kind": "arrow",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "71983 bdca5 gmkp4 file2 hnjo6",
  "given": ".1.8..d......p..ile.h.j.6"
 },
 {
  "id": 555,
  "key": "bridge-practice-10",
  "kind": "bridge",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "0-14 0-6:2 14-19 6-27 14-28 28-33:2 27-25 27-48 28-42:2 42-47 25-23:2"
 },
 {
  "id": 556,
  "key": "abc-practice-10",
  "kind": "abc",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "C.AB. ..BCA BC.A. AB..C .AC.B"
 },
 {
  "id": 557,
  "key": "rays-practice-10",
  "kind": "rays",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "6--3-3- |4-3-|| |||||-3 |||--|| ||4--|- 55-|-4- ||-3-2-"
 },
 {
  "id": 558,
  "key": "diagonal-practice-10",
  "kind": "diagonal",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "kla98 jmnb7 ipoc6 ghd51 fe432",
  "given": ".l.98j..b..po.6....1....2"
 },
 {
  "id": 559,
  "key": "parity-practice-10",
  "kind": "parity",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "456123 321654 513462 264315 635241 142536",
  "given": "..612332.6.4...462.6.3....5...1.2.36",
  "box": 3
 },
 {
  "id": 560,
  "key": "count-practice-10",
  "kind": "count",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "0rddrururdrrddlllldldrrdllluuuuuu",
  "counts": [
   2,
   5,
   6,
   17,
   18,
   19,
   22,
   31,
   32,
   33,
   34,
   39,
   46
  ]
 },
 {
  "id": 561,
  "key": "fleet-practice-10",
  "kind": "fleet",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "x.x.... x.x...x ..x...x ......x x...x.x x...... ..x.xxx",
  "given": ".......v..-..^.....-+..........................+."
 },
 {
  "id": 562,
  "key": "mosaic-practice-10",
  "kind": "mosaic",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "..xxxxx .xx.xx. xxxxx.. x.x.x.. xxxxx.. .xx.xx. ..xxxxx",
  "given": [
   2,
   5,
   6,
   10,
   12,
   13,
   14,
   15,
   16,
   17,
   19,
   20,
   21,
   23,
   25,
   26,
   29,
   30,
   31,
   32,
   34,
   36,
   37,
   38,
   39,
   40,
   42,
   43,
   45,
   46,
   47
  ]
 },
 {
  "id": 563,
  "key": "quad-practice-10",
  "kind": "quad",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "45231 51342 34125 12453 23514",
  "given": "......1..2.4........23...",
  "quad": [
   5,
   18,
   17,
   11,
   12,
   7
  ]
 },
 {
  "id": 564,
  "key": "rail-practice-10",
  "kind": "rail",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "0rdldrrddrrrddl",
  "fixed": [
   1,
   32,
   46
  ]
 },
 {
  "id": 565,
  "key": "worms-practice-10",
  "kind": "worms",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "532416 164253 345162 621534 256341 413625",
  "given": ".3.41.1.4.533..162.21.3.2....14..6..",
  "box": 3,
  "worms": [
   [
    29,
    34,
    27,
    28,
    21,
    26
   ],
   [
    1,
    8,
    14
   ],
   [
    20,
    19,
    12,
    13
   ]
  ]
 },
 {
  "id": 566,
  "key": "pearl-practice-10",
  "kind": "pearl",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 7,
  "route": "0rrddddrurruuurddddlddllullluuuuu",
  "white": [
   1,
   9,
   23,
   25,
   19,
   12,
   13,
   27,
   40,
   46,
   37,
   36,
   28,
   7
  ],
  "black": [
   0,
   2,
   26,
   47,
   35
  ]
 },
 {
  "id": 567,
  "key": "domino-practice-10",
  "kind": "domino",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "34002150 33203554 43506414 41610265 03266446 66132125 35125021",
  "tiles": "eebbccdg aajjhkdg miffhkll mirnsott qqrnsopp uuzvAwBx yyzvAwBx",
  "given": [
   16,
   26,
   22
  ]
 },
 {
  "id": 568,
  "key": "cross-practice-10",
  "kind": "cross",
  "trail": "Maple Wood",
  "practice": 10,
  "n": 6,
  "route": "0dddddrrrrrulluuuulddrruurdddllldluuuul",
  "fixed": [
   18,
   12,
   7,
   21,
   6,
   19
  ]
 },
 {
  "id": 569,
  "key": "cage-practice-10",
  "kind": "cage",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "463251 215436 154623 632145 321564 546312",
  "zones": "dhhbbk ddhhkk rdqqjj rsiaEm Gfiaam Gfccyy",
  "box": 3
 },
 {
  "id": 570,
  "key": "overlap-practice-10",
  "kind": "overlap",
  "trail": "Maple Wood",
  "practice": 10,
  "rows": "234651### 516423### 145236### 362514### 653142365 421365142 ###453621 ###621453 ###234516 ###516234",
  "given": "...651###5164..###..523.###3.251.###653..2.6.4.13....2###..36..###...453###.3...6###5.6.34",
  "box": 3,
  "origins": [
   0,
   39
  ],
  "size": 6
 },
 {
  "id": 571,
  "key": "loop-practice-11",
  "kind": "loop",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "0rddrrruurrddldldrrdldlulldluurrullluuu"
 },
 {
  "id": 572,
  "key": "sudoku-practice-11",
  "kind": "sudoku",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "564213 321645 615432 243156 452361 136524",
  "given": ".6.21..216.5.15.322.3..6....6.13..2.",
  "box": 3
 },
 {
  "id": 573,
  "key": "story-practice-11",
  "kind": "story",
  "trail": "Maple Wood",
  "practice": 11,
  "name": "Raft Race",
  "task": "What place did each paddler finish in?",
  "field": "Place",
  "people": [
   "Nia",
   "Robin",
   "Ori",
   "Bea",
   "Sky"
  ],
  "choices": [
   "1 2 3 4 5"
  ],
  "answers": [
   "1",
   "5",
   "4",
   "2",
   "3"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Ori’s number is larger than Sky’s.",
   "Ori’s number is 2 more than Bea’s.",
   "Sky’s number is 2 more than Nia’s.",
   "Robin’s number is larger than Sky’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 574,
  "key": "match-practice-11",
  "kind": "match",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 6,
  "route": "10rullll 0drrrdl 13ldrrrdl 25ldrrrr 35uluurd"
 },
 {
  "id": 575,
  "key": "mines-practice-11",
  "kind": "mines",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "....x.. ..x.... x.x.... ....... ....... ..x..xx ...xx..",
  "given": "01...1.13.311..3.20.0121....01.1..20...3..012..32"
 },
 {
  "id": 576,
  "key": "snake-practice-11",
  "kind": "snake",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "hgf87 ije96 lkda5 mncb4 po123",
  "given": "..f...j...l..a..nc.4p.1.3"
 },
 {
  "id": 577,
  "key": "yin-practice-11",
  "kind": "yin",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "xxxxxx oxoxox oxoxox oxoxox oxoxox oooooo",
  "given": "x.x.x.o...o..xoxo....x.x..o...ooo..o"
 },
 {
  "id": 578,
  "key": "rect-practice-11",
  "kind": "rect",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "ddaahii ffaahii ffaahii cceeebb cceeebb ccgggbb ccgggbb",
  "given": [
   3,
   27,
   29,
   1,
   25,
   7,
   45,
   11,
   19
  ]
 },
 {
  "id": 579,
  "key": "tower-practice-11",
  "kind": "tower",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "14325 52413 45132 23541 31254",
  "given": "........1.4.1...3....1..."
 },
 {
  "id": 580,
  "key": "pair-practice-11",
  "kind": "pair",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "xoox.o. o.xx..o xx....o oxxoxx. x..oooo xo.xx.x o.xooox",
  "pairs": "15-20 44-45 41-34 28-31 23-24 14-7 22-21 26-33 9-2 38-36 0-1 10-13 35-42 48-47 3-5 39-46 25-32"
 },
 {
  "id": 581,
  "key": "binary-practice-11",
  "kind": "binary",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "001101 001011 110100 010101 101010 110010",
  "given": "0...0.00.0.1.....0.1.10....0.011.01."
 },
 {
  "id": 582,
  "key": "dots-practice-11",
  "kind": "dots",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 6,
  "route": "0dddddruuuurddddrrrullurrullurrulllll",
  "fixed": "16l 29l 18d 15u 0d 17l 3l 10r 32r 2l 21r 24d 8d 35u"
 },
 {
  "id": 583,
  "key": "region-practice-11",
  "kind": "region",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "EADBC BCADE CDBEA ABECD DECAB",
  "given": "EA.B......CD.EA.....D..AB",
  "zones": "baaaa bbbba ccccd cdddd eeeee"
 },
 {
  "id": 584,
  "key": "light-practice-11",
  "kind": "light",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "0.x.... 2x..... x3..x1. .x3x22x .2x.2x. .0..x3. .....x1"
 },
 {
  "id": 585,
  "key": "four-practice-11",
  "kind": "four",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "OXXXOOX OXOOXXX OOXXOXX XXOOOXO XOXXXOO XOOOXOX OOXOOOX",
  "given": "O.XXO.XOXO.X.XO..XO....O...O.OX....X...X...O.O.O."
 },
 {
  "id": 586,
  "key": "trail-practice-11",
  "kind": "trail",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "9dddrurdrdrdllllurr",
  "rocks": [
   18,
   36,
   42,
   2,
   19,
   7
  ]
 },
 {
  "id": 587,
  "key": "pic-practice-11",
  "kind": "pic",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "..xxxx.. .xx..xx. xx....xx xx.xx.xx xx.xx.xx xx....xx .xx..xx. ..xxxx.."
 },
 {
  "id": 588,
  "key": "futo-practice-11",
  "kind": "futo",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "25413 41325 13254 32541 54132",
  "given": "2........5........415....",
  "signs": "9d 8d 10r 7r 18r 10d 15d 16r 23r 8r 14d 16d 19d 1r 20r 13r 5r 21r 0d 3r 3d 1d 2d 18d 12r"
 },
 {
  "id": 589,
  "key": "split-practice-11",
  "kind": "split",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "#ccc## #caaab dca##b d#abbb ddd###"
 },
 {
  "id": 590,
  "key": "orbit-practice-11",
  "kind": "orbit",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "..x...o ..o.x.x ....o.. x..xox. o....o. x...... o..ox.."
 },
 {
  "id": 591,
  "key": "touch-practice-11",
  "kind": "touch",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "DBEFAC FACDBE BEFACD CDBEFA EFACDB ACDBEF",
  "given": "...F.C...D....FA.DC.B....F..D.A.DB.."
 },
 {
  "id": 592,
  "key": "arrow-practice-11",
  "kind": "arrow",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "51423 9bdca 8ikof 6jnme 7hlpg",
  "given": ".14.3..dc...k...j.m...lp."
 },
 {
  "id": 593,
  "key": "bridge-practice-11",
  "kind": "bridge",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "0-28:2 28-34 34-6:2 6-3 3-24 24-26 28-42 26-12 42-48:2 3-1:2 1-15"
 },
 {
  "id": 594,
  "key": "abc-practice-11",
  "kind": "abc",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "CB..A .CBA. A.C.B .A.BC B.AC."
 },
 {
  "id": 595,
  "key": "rays-practice-11",
  "kind": "rays",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "-4-|--3 ||-||-| -|||-|- -4-|-3- -11-21- |-2-|2- --3-2||"
 },
 {
  "id": 596,
  "key": "diagonal-practice-11",
  "kind": "diagonal",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "23nml 41pok 5bhij 6acgf 789de",
  "given": ".....41p....h.j6.c...89.e"
 },
 {
  "id": 597,
  "key": "parity-practice-11",
  "kind": "parity",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "465231 123654 234516 651342 512463 346125",
  "given": "..5.31.2..54...5....13.25..4..3.61..",
  "box": 3
 },
 {
  "id": 598,
  "key": "count-practice-11",
  "kind": "count",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "0rrddrruurddddlldluuldddluuuurulu",
  "counts": [
   3,
   6,
   10,
   13,
   20,
   24,
   25,
   27,
   34,
   39,
   40,
   41,
   44,
   45,
   46
  ]
 },
 {
  "id": 599,
  "key": "fleet-practice-11",
  "kind": "fleet",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "..x.xxx x.x.... ....... ..xxxx. x...... x..xx.. x.....x",
  "given": "...............-...-...<.+................v.....o"
 },
 {
  "id": 600,
  "key": "mosaic-practice-11",
  "kind": "mosaic",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "..xxxx.. .xxxxxx. xx....xx x..xx..x x..xx..x xx....xx .xxxxxx. ..xxxx..",
  "given": [
   0,
   5,
   6,
   7,
   8,
   10,
   11,
   13,
   14,
   16,
   19,
   20,
   21,
   22,
   23,
   24,
   25,
   26,
   28,
   29,
   35,
   37,
   40,
   42,
   43,
   45,
   46,
   47,
   48,
   49,
   50,
   53,
   54,
   55,
   57,
   59,
   60,
   61,
   62,
   63
  ]
 },
 {
  "id": 601,
  "key": "quad-practice-11",
  "kind": "quad",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "51243 24351 12435 43512 35124",
  "given": ".1....4.5.1...5..........",
  "quad": [
   17,
   18,
   8,
   15,
   16,
   6
  ]
 },
 {
  "id": 602,
  "key": "rail-practice-11",
  "kind": "rail",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "14urddruuurrrddrdddd",
  "fixed": [
   22,
   34,
   20,
   8
  ]
 },
 {
  "id": 603,
  "key": "worms-practice-11",
  "kind": "worms",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "465132 321546 536214 142653 254361 613425",
  "given": ".651323215..536.1.1.265.25.3616.3.25",
  "box": 3,
  "worms": [
   [
    8,
    7,
    13,
    19,
    25,
    30
   ],
   [
    5,
    4,
    10,
    9
   ],
   [
    23,
    17,
    22,
    28
   ]
  ]
 },
 {
  "id": 604,
  "key": "pearl-practice-11",
  "kind": "pearl",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 7,
  "route": "0drdldddrrurrddrurululllururullll",
  "white": [
   21,
   28,
   36,
   31,
   39,
   25,
   24,
   3,
   1
  ],
  "black": [
   35,
   32
  ]
 },
 {
  "id": 605,
  "key": "domino-practice-11",
  "kind": "domino",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "22035431 61060361 05523530 42645034 43061401 51251361 52426624",
  "tiles": "aabfccdd iebfgghh iejjkkpl qmnnsspl qmrvwott yurvwoBx yuzzAABx",
  "given": [
   34,
   18,
   41
  ]
 },
 {
  "id": 606,
  "key": "cross-practice-11",
  "kind": "cross",
  "trail": "Maple Wood",
  "practice": 11,
  "n": 6,
  "route": "0rrrrrdlllldrdrrrullddrrdlllulldruuluuu",
  "fixed": [
   7,
   27,
   16,
   18,
   12,
   22
  ]
 },
 {
  "id": 607,
  "key": "cage-practice-11",
  "kind": "cage",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "265134 134265 516423 423516 641352 352641",
  "zones": "xcqbba jcdpaa jcdpCe Gkhlle ikhlDe ihhFDe",
  "box": 3
 },
 {
  "id": 608,
  "key": "overlap-practice-11",
  "kind": "overlap",
  "trail": "Maple Wood",
  "practice": 11,
  "rows": "462513### 153642### 524361### 631254### 345126534 216435621 ###361452 ###254163 ###513246 ###642315",
  "given": ".62...###1.3.42###5.4...###63.25.###.45..6...21..35621###36.4.2###..4.63###.1...6###.4..15",
  "box": 3,
  "origins": [
   0,
   39
  ],
  "size": 6
 },
 {
  "id": 609,
  "key": "loop-practice-12",
  "kind": "loop",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "0rrdrurrrrddlddddldlllurruruullddluldddluuuurrululu"
 },
 {
  "id": 610,
  "key": "sudoku-practice-12",
  "kind": "sudoku",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "983761425 254893167 671524398 127945836 495638712 368217549 742359681 539186274 816472953",
  "given": "..3.6.42525..93.6.6715...9.1...458...9563.71..68.1.5.97.2...6.1...1...748.64.2.5.",
  "box": 3
 },
 {
  "id": 611,
  "key": "story-practice-12",
  "kind": "story",
  "trail": "Moonlit Peak",
  "practice": 12,
  "name": "Shell Traders",
  "task": "How many shells did each trader collect?",
  "field": "Shells",
  "people": [
   "Nia",
   "Ash",
   "June",
   "Fox",
   "Bea"
  ],
  "choices": [
   "3 6 9 12 15"
  ],
  "answers": [
   "3",
   "9",
   "15",
   "6",
   "12"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Ash’s number is 3 more than Fox’s.",
   "June’s number is larger than Nia’s.",
   "June’s number is 3 more than Bea’s.",
   "June’s number is 9 more than Fox’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 612,
  "key": "match-practice-12",
  "kind": "match",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 7,
  "route": "4rrdlldr 20ddddluu 26ldddlll 42urrruuuu 3lddddll 21ruluurd"
 },
 {
  "id": 613,
  "key": "mines-practice-12",
  "kind": "mines",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": ".....x.. ....x.x. .....x.. ....x... ........ .xx....x .......x ...x..x.",
  "given": "0.0.2.21.001.4..00....210.01.2..1.2211.11...0.2.1.3.1.3.00..11.2"
 },
 {
  "id": 614,
  "key": "snake-practice-12",
  "kind": "snake",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "dcba1 efg92 jih83 kno74 lmp65",
  "given": ".c.a1.........3.n..4.mp.."
 },
 {
  "id": 615,
  "key": "yin-practice-12",
  "kind": "yin",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "xxxxxx xooooo xxxxxo xooooo xxxxxo oooooo",
  "given": "x..x..xo....xx..x.x..o..xx.xx.....o."
 },
 {
  "id": 616,
  "key": "rect-practice-12",
  "kind": "rect",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "iiiaeeed iiiagggd iiiagggd jjjagggd ccccgggd hhffbbbd hhffbbbd hhffbbbd",
  "given": [
   27,
   46,
   32,
   23,
   6,
   51,
   12,
   57,
   16,
   25
  ]
 },
 {
  "id": 617,
  "key": "tower-practice-12",
  "kind": "tower",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "13245 41523 35412 52134 24351",
  "given": ".............125.1......."
 },
 {
  "id": 618,
  "key": "pair-practice-12",
  "kind": "pair",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "o..x.oxo oooxxx.x xxxo.ooo oxxxox.x xo..oxxo xo..xo.x o.ooo.xo .xoxx.o.",
  "pairs": "57-41 18-10 3-0 12-28 27-51 6-22 26-50 25-24 47-45 60-62 54-55 40-48 32-33 13-5 44-52 17-9 31-23 29-21 38-39 59-58 11-19 16-8 15-7 37-36"
 },
 {
  "id": 619,
  "key": "binary-practice-12",
  "kind": "binary",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "01001101 10101010 10010110 01101001 01010101 10101010 10110100 01010011",
  "given": "0.0..10..01.1.....0...1..1.01.........0.10.01.1.101....0.1.1.0.."
 },
 {
  "id": 620,
  "key": "dots-practice-12",
  "kind": "dots",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "0dddddddruuuuuurddddddrrrrruuuuuuulddddddllluuuuurddddruuuuulllll",
  "fixed": "8d 9r 31u 21u 46d 34d 26d 22d 43u 28d 45u 47u 61r 59r 44r 52l 54l 18d 57u 48d 12d"
 },
 {
  "id": 621,
  "key": "region-practice-12",
  "kind": "region",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "DBAECF FEBADC CAEBFD BFDCAE ADCFEB ECFDBA",
  "given": "DBAE..F..A.....BF....C..A.C.....F.B.",
  "zones": "baaaaa bbbcac bbdccc dddddc eeeeee ffffff"
 },
 {
  "id": 622,
  "key": "light-practice-12",
  "kind": "light",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "0..x.1.x .x1..x.1 x....... 12x2x... .x2.1... x.0.01x. 1..x.0.x 0.x....."
 },
 {
  "id": 623,
  "key": "four-practice-12",
  "kind": "four",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "XXXOXOXX OXOXOOXO XOOXOXOO XXOOOXXX OOXXXOXO XOXOOXOO XXOOOXXX OOXXOXOO",
  "given": "....X......XOO..XO..OX.OX....XXX....X....O..OX..X.O..XXX..XXO..."
 },
 {
  "id": 624,
  "key": "trail-practice-12",
  "kind": "trail",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "41drdruuuluururulldlulddrdldr",
  "rocks": [
   47,
   54,
   62,
   56,
   39,
   29,
   21
  ]
 },
 {
  "id": 625,
  "key": "pic-practice-12",
  "kind": "pic",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "...xx... ...xx... .xxxxxx. xxxxxxxx xx.xx.xx .xxxxxx. ..x..x.. .xx..xx."
 },
 {
  "id": 626,
  "key": "futo-practice-12",
  "kind": "futo",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "236514 523146 641325 415632 364251 152463",
  "given": "2........1.6......4..........1.5....",
  "signs": "18r 32r 24r 0d 21d 4r 5d 33r 25r 16d 28r 9r 3d 10r 22d 18d 24d 19r 1d 7r 19d 6r 7d 25d 30r 17d 14d 27r 16r 11d 2d 26d 15d 22r 34r 12d"
 },
 {
  "id": 627,
  "key": "split-practice-12",
  "kind": "split",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "a#b### aabb## #a#b## #aabbc ###ccc ##cc#d ###ddd ##dd##"
 },
 {
  "id": 628,
  "key": "orbit-practice-12",
  "kind": "orbit",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "......x. .ox...o. ........ xo..x.xo ....o.o. ....x.x. x...o... o....xo."
 },
 {
  "id": 629,
  "key": "touch-practice-12",
  "kind": "touch",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "FEDCAB DCABFE ABFEDC EDCABF CABFED BFEDCA",
  "given": ".....BDCAB..A...D...C......F.D....C."
 },
 {
  "id": 630,
  "key": "arrow-practice-12",
  "kind": "arrow",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "8g2j5 hcide 3m9o4 kalbf 7n1p6",
  "given": "..2.5....e.....k....7.1p6"
 },
 {
  "id": 631,
  "key": "bridge-practice-12",
  "kind": "bridge",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "0-32:2 32-56:2 56-60 0-3 3-7:2 60-44 32-36:2 7-23 44-46:2 36-39:2 44-42 23-18:2 39-55:2"
 },
 {
  "id": 632,
  "key": "abc-practice-12",
  "kind": "abc",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": ".C.BA BA.C. A.C.B C.BA. .BA.C"
 },
 {
  "id": 633,
  "key": "rays-practice-12",
  "kind": "rays",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "||--4-|| 3-|||||| ||||-4-| 3-4||||- |-|6--5- 2-2|-1|| 2-3-|2-3 |-|-2|||"
 },
 {
  "id": 634,
  "key": "diagonal-practice-12",
  "kind": "diagonal",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "87623 9a154 bchop dgimn efjkl",
  "given": "......a15..c.op.......jk."
 },
 {
  "id": 635,
  "key": "parity-practice-12",
  "kind": "parity",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "365421 421365 532146 146532 613254 254613",
  "given": ".654....1.6.53.1.6.46.3.6....4.54613",
  "box": 3
 },
 {
  "id": 636,
  "key": "count-practice-12",
  "kind": "count",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "0rrrrrrdldrdllddldldllururuuldluurrrrullllu",
  "counts": [
   7,
   15,
   23,
   27,
   31,
   35,
   37,
   38,
   39,
   40,
   45,
   52,
   53,
   59,
   60
  ]
 },
 {
  "id": 637,
  "key": "fleet-practice-12",
  "kind": "fleet",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "xx.xxxx ....... x...... ..xx.x. x....x. .....x. .xxx...",
  "given": "<>..........-....-......................v........"
 },
 {
  "id": 638,
  "key": "mosaic-practice-12",
  "kind": "mosaic",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "...xx... x.xxxx.. xxx.xx.. ..xxxxxx ..xxxxxx xxx.xx.. x.xxxx.. ...xx...",
  "given": [
   0,
   2,
   5,
   6,
   7,
   8,
   9,
   12,
   14,
   15,
   16,
   17,
   18,
   21,
   23,
   24,
   25,
   26,
   28,
   29,
   30,
   32,
   33,
   35,
   37,
   39,
   41,
   43,
   45,
   46,
   47,
   48,
   51,
   52,
   54,
   56,
   59,
   62
  ]
 },
 {
  "id": 639,
  "key": "quad-practice-12",
  "kind": "quad",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "546123 352416 125634 631542 264351 413265",
  "given": ".....3.....6.......31..2.6..........",
  "quad": [
   9,
   22,
   14,
   13,
   10,
   24,
   27
  ]
 },
 {
  "id": 640,
  "key": "rail-practice-12",
  "kind": "rail",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "40uurulurrdrdrddrrdrd",
  "fixed": [
   63,
   10,
   16,
   36,
   28
  ]
 },
 {
  "id": 641,
  "key": "worms-practice-12",
  "kind": "worms",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "534261 612453 251346 463125 145632 326514",
  "given": ".3.26..1......134.4..1.5.4..3.326..4",
  "box": 3,
  "worms": [
   [
    14,
    8,
    15,
    16,
    10,
    4
   ],
   [
    31,
    30,
    25,
    26,
    32
   ],
   [
    18,
    13,
    19
   ]
  ]
 },
 {
  "id": 642,
  "key": "pearl-practice-12",
  "kind": "pearl",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 8,
  "route": "0rrrrdrdrurdddlullulluldddrurdrrdllllluuuuu",
  "white": [
   1,
   3,
   23,
   31,
   29,
   19,
   17,
   25,
   36,
   44,
   41,
   32,
   8
  ],
  "black": [
   0,
   40
  ]
 },
 {
  "id": 643,
  "key": "domino-practice-12",
  "kind": "domino",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "60351432 02620232 40260615 12313531 46604503 43652644 10541155",
  "tiles": "eabfcchd eabfkghd iinjkgll mmnjoopp qqrvwstt uurvwsxx yyzzAABB",
  "given": [
   12,
   1
  ]
 },
 {
  "id": 644,
  "key": "cross-practice-12",
  "kind": "cross",
  "trail": "Moonlit Peak",
  "practice": 12,
  "n": 7,
  "route": "0rrrrrrddddddluuuuulllldrrrdlddlldluurrrrddlluuulluuu",
  "fixed": [
   2,
   33,
   45,
   41,
   3,
   19,
   18
  ]
 },
 {
  "id": 645,
  "key": "cage-practice-12",
  "kind": "cage",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "135624 246513 514362 623451 361245 452136",
  "zones": "tddppy kkcppy AccFzz nbfahj nbfahj eellll",
  "box": 3
 },
 {
  "id": 646,
  "key": "overlap-practice-12",
  "kind": "overlap",
  "trail": "Moonlit Peak",
  "practice": 12,
  "rows": "164253###### 325641###### 251436###### 643512###### 432165234### 516324615### ###412356### ###536142### ###251463251 ###643521643 ######352416 ######146532 ######635124 ######214365",
  "given": "16...3######.....1######.514.6######6.3512######...1..2.4###51....61.######4.23.6######....4.######.5.463...###.43521...######3..4..######1....2######6.5.24######..436.",
  "box": 3,
  "origins": [
   0,
   51,
   102
  ],
  "size": 6
 },
 {
  "id": 647,
  "key": "loop-practice-13",
  "kind": "loop",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0ddrdddlddrurdrrrurruuuuululllddddruurdddllluuuulul"
 },
 {
  "id": 648,
  "key": "sudoku-practice-13",
  "kind": "sudoku",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "257896314 314752698 698413257 982641573 573289146 146375982 731528469 469137825 825964731",
  "given": "2..8...143.4.5.6..6..413.57.82..1.7..7..891...4.3.598...1..8469..913.8.5825.64..1",
  "box": 3
 },
 {
  "id": 649,
  "key": "story-practice-13",
  "kind": "story",
  "trail": "Moonlit Peak",
  "practice": 13,
  "name": "Library Day",
  "task": "How many books did each reader borrow?",
  "field": "Books",
  "people": [
   "Ori",
   "Mo",
   "June",
   "Gus",
   "Kai"
  ],
  "choices": [
   "1 2 3 4 5"
  ],
  "answers": [
   "5",
   "4",
   "2",
   "3",
   "1"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Ori’s number is larger than June’s.",
   "Ori’s number is 1 more than Mo’s.",
   "Gus’s number is 2 more than Kai’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 650,
  "key": "match-practice-13",
  "kind": "match",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 7,
  "route": "34uuuuldd 26ddrdllu 32uuuulll 0ddddddrr 45uuuuull 15rdlddru"
 },
 {
  "id": 651,
  "key": "mines-practice-13",
  "kind": "mines",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "........ .x...... ........ .x...... ..x..x.. ...x.... xx...x.x ..x....x",
  "given": "11100.001...000.222.000.1.2.1.1.12..2..023..3..1..322.3.2.....3."
 },
 {
  "id": 652,
  "key": "snake-practice-13",
  "kind": "snake",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "jiha9 klgb8 nmfc7 oped6 12345",
  "given": "......lg..n..c..p...1.34."
 },
 {
  "id": 653,
  "key": "yin-practice-13",
  "kind": "yin",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "ooooox oxxxxx ooooox oxxxxx ooooox oxxxxx",
  "given": "oo......x.xx.ooo.xo.x...o.....o....x"
 },
 {
  "id": 654,
  "key": "rect-practice-13",
  "kind": "rect",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "ggaahiij ggaahiij ggaahiij ggaahfff beeccfff beeccfff beeccddd beeccddd",
  "given": [
   10,
   48,
   51,
   62,
   41,
   38,
   17,
   28,
   6,
   15
  ]
 },
 {
  "id": 655,
  "key": "tower-practice-13",
  "kind": "tower",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "52431 13542 41325 35214 24153",
  "given": ".....1...........21....5."
 },
 {
  "id": 656,
  "key": "pair-practice-13",
  "kind": "pair",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "ox.....o xx.....o x...ooxo oxxxxxox xooooox. o......x xx.o.xox o.x...oo",
  "pairs": "47-40 9-15 16-20 22-21 26-34 58-62 49-51 8-0 53-54 48-56 31-23 32-24 1-7 55-63 28-36 38-37 27-35 29-30 25-33"
 },
 {
  "id": 657,
  "key": "binary-practice-13",
  "kind": "binary",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "00101011 10010110 01101100 10011001 11010010 01100110 10011001 01100101",
  "given": ".0........010..00...1........001...1001.01.0...01..11.0..11...0."
 },
 {
  "id": 658,
  "key": "dots-practice-13",
  "kind": "dots",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0dddddddrrrrrrrulllllluuuuurddddrrrrrulllluuurddruurddruuulllllll",
  "fixed": "11r 53l 36l 35u 47u 30r 26d 14d 3l 62r 44r 29u 33u 25u 6l 4l 2l 42r 55l 21u 9r"
 },
 {
  "id": 659,
  "key": "region-practice-13",
  "kind": "region",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "EFDBAC FDACBE CEFADB ABCFED BCEDFA DABECF",
  "given": "E..B.C..A..E.E.ADBA..F..B..D........",
  "zones": "baaaaa bbbbba cccccd ecdddd eeeeed ffffff"
 },
 {
  "id": 660,
  "key": "light-practice-13",
  "kind": "light",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "0......x .x.0.x.. x..0.... ......x1 0.x...11 ..2x.02x x..1..x. 10..x1.0"
 },
 {
  "id": 661,
  "key": "four-practice-13",
  "kind": "four",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "OOOXXOXO OXXOOOXO XXOXOOOX OXXOXXOO XOXXOOXX OOXOOXXX XOOXXOOX OXXOXXXO",
  "given": ".O......OXXOO..OXX.......X..XX.O.O..O...OOXO.XX.X.OX..O........."
 },
 {
  "id": 662,
  "key": "trail-practice-13",
  "kind": "trail",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "20dlddldlldrrrurrdrrulullurrrd",
  "rocks": [
   21,
   12,
   3,
   25,
   5,
   60,
   1
  ]
 },
 {
  "id": 663,
  "key": "pic-practice-13",
  "kind": "pic",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "...xxx... ..xxxxx.. .xxxxxxx. xxx.x.xxx x...x...x ....x.... ....x.... .x..x.... ..xx....."
 },
 {
  "id": 664,
  "key": "futo-practice-13",
  "kind": "futo",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "326451 143526 651243 215634 462315 534162",
  "given": ".............5..4.2..6.4.........1..",
  "signs": "21r 30r 8d 8r 7r 20d 13d 19d 15d 25r 26d 12d 14r 4d 27d 18r 4r 2d 22r 16r 17d 29d 1r 28r 2r 9d 13r 0r 10d 1d 25d 14d 18d 15r 22d 9r"
 },
 {
  "id": 665,
  "key": "split-practice-13",
  "kind": "split",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "##cc## cccaa# c#bba# bbb#aa b##dda #ddd## #d####"
 },
 {
  "id": 666,
  "key": "orbit-practice-13",
  "kind": "orbit",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "o.x...ox x.o.xo.. ......x. ......o. ..x..... ..oox... ..x..... xoo....."
 },
 {
  "id": 667,
  "key": "touch-practice-13",
  "kind": "touch",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "FCBEDA EDAFCB CBEDAF AFCBED BEDAFC DAFCBE",
  "given": "...E......CBC......F..E....A.C..FCB."
 },
 {
  "id": 668,
  "key": "arrow-practice-13",
  "kind": "arrow",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "67a49 2d1j3 hepgi 5kbo8 lcmfn",
  "given": "..a4...1.3..p....b...c..n"
 },
 {
  "id": 669,
  "key": "bridge-practice-13",
  "kind": "bridge",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0-16:2 0-5 5-21:2 16-40 40-45 45-29:2 29-27:2 21-23 16-20 29-31:2 5-7 45-47 47-63"
 },
 {
  "id": 670,
  "key": "abc-practice-13",
  "kind": "abc",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "B..CA .BA.C .CBA. A.CB. CA..B"
 },
 {
  "id": 671,
  "key": "rays-practice-13",
  "kind": "rays",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "-|-||--4 -4--7--| |-3-||-| |-||||-5 4--45--| 2-|||||| |-3-4-|3 2-2-|-3|"
 },
 {
  "id": 672,
  "key": "diagonal-practice-13",
  "kind": "diagonal",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "98543 ab762 cdkl1 ehjom fgipn",
  "given": "...4.a...2....1e......ipn"
 },
 {
  "id": 673,
  "key": "parity-practice-13",
  "kind": "parity",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "153624 264513 326145 415236 641352 532461",
  "given": "1.3.2.26.51....145..52.66.1.5..3.4.1",
  "box": 3
 },
 {
  "id": 674,
  "key": "count-practice-13",
  "kind": "count",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0drrrrdldrdllldrddrururrdruuluruuldluulllll",
  "counts": [
   6,
   7,
   16,
   17,
   18,
   24,
   25,
   26,
   29,
   32,
   37,
   40,
   43,
   48,
   49,
   53,
   57,
   60,
   61,
   62,
   63
  ]
 },
 {
  "id": 675,
  "key": "fleet-practice-13",
  "kind": "fleet",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "xx.xxxx ....... ....xx. .x..... .x.x.x. .x...x. ...x.x.",
  "given": "....+.>..................-.....................v-"
 },
 {
  "id": 676,
  "key": "mosaic-practice-13",
  "kind": "mosaic",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "....xx... .x...xx.. x....xxx. x.....xxx .xxxxxxxx ......xxx .....xxx. .....xx.. ....xx...",
  "given": [
   8,
   10,
   12,
   13,
   14,
   16,
   17,
   19,
   21,
   23,
   24,
   25,
   26,
   28,
   29,
   30,
   34,
   35,
   36,
   38,
   39,
   40,
   42,
   44,
   45,
   46,
   47,
   50,
   51,
   52,
   53,
   56,
   57,
   58,
   59,
   60,
   61,
   62,
   67,
   71,
   72,
   73,
   74,
   75,
   76,
   79
  ]
 },
 {
  "id": 677,
  "key": "quad-practice-13",
  "kind": "quad",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "364512 152634 415326 236145 523461 641253",
  "given": "...5.2.....4........6.4............3",
  "quad": [
   3,
   26,
   19,
   2,
   0,
   25,
   16
  ]
 },
 {
  "id": 678,
  "key": "rail-practice-13",
  "kind": "rail",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0rrrdlllddddrdldr",
  "fixed": [
   11,
   40,
   0,
   3
  ]
 },
 {
  "id": 679,
  "key": "worms-practice-13",
  "kind": "worms",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "241365 653124 436251 512643 325416 164532",
  "given": "..1365.5.12.4.6..15..6.3.2..161.4.3.",
  "box": 3,
  "worms": [
   [
    15,
    8,
    1,
    7
   ],
   [
    17,
    10,
    3
   ],
   [
    34,
    27,
    33
   ]
  ]
 },
 {
  "id": 680,
  "key": "pearl-practice-13",
  "kind": "pearl",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 8,
  "route": "0rdrdrdrdrrdrddlluulllldrrrdlllluuurrulluuu",
  "white": [
   37,
   55,
   62,
   53,
   44,
   42,
   50,
   51,
   59,
   57,
   48,
   40,
   33,
   25,
   16,
   8
  ],
  "black": [
   63,
   61,
   45,
   56,
   32,
   24
  ]
 },
 {
  "id": 681,
  "key": "domino-practice-13",
  "kind": "domino",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "54550236 31301252 10246105 45206102 21664463 43603605 42334511",
  "tiles": "aabbccdh eeffggdh iijnkklp mqjnsolp mqvzsoBB uyvzAwtt uyrrAwxx",
  "given": [
   35,
   44
  ]
 },
 {
  "id": 682,
  "key": "cross-practice-13",
  "kind": "cross",
  "trail": "Moonlit Peak",
  "practice": 13,
  "n": 7,
  "route": "0rrrrrrdlllllddldrdldrrrrrruulldruuurdlluldddluuulluu",
  "fixed": [
   35,
   7,
   36,
   25,
   39,
   28,
   48
  ]
 },
 {
  "id": 683,
  "key": "cage-practice-13",
  "kind": "cage",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "234615 651243 512364 346521 465132 123456",
  "zones": "qqqjgg aehjgv aehBdd anhhdx fnnbcc ffnbbb",
  "box": 3
 },
 {
  "id": 684,
  "key": "overlap-practice-13",
  "kind": "overlap",
  "trail": "Moonlit Peak",
  "practice": 13,
  "rows": "534612###### 162354###### 641235###### 325461###### 456123645### 213546321### ###354216### ###612453### ###461532146 ###235164523 ######216435 ######453261 ######321654 ######645312",
  "given": "...6.2######...3..######....35######...461######....23.4.###.1354.32.######.5.21.######61....######..15...46###....64..3######..6..5######453.61######..1654######64531.",
  "box": 3,
  "origins": [
   0,
   51,
   102
  ],
  "size": 6
 },
 {
  "id": 685,
  "key": "loop-practice-14",
  "kind": "loop",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0rrrrdrurddldrrdldddlluruullluldddrrdllluuuuurrullu"
 },
 {
  "id": 686,
  "key": "sudoku-practice-14",
  "kind": "sudoku",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "423169758 875342916 691587234 142956873 569738421 387214695 756823149 238491567 914675382",
  "given": "4.3.697.8875...91669.5.7.3414....8735.9.38....872.4..5.5..2..4..384...679.46.538.",
  "box": 3
 },
 {
  "id": 687,
  "key": "story-practice-14",
  "kind": "story",
  "trail": "Moonlit Peak",
  "practice": 14,
  "name": "Firefly Festival",
  "task": "How many lights did each friend count?",
  "field": "Lights",
  "people": [
   "Aya",
   "Fox",
   "Sam",
   "Tilly",
   "Nia",
   "Ori"
  ],
  "choices": [
   "4 6 8 10 12 14"
  ],
  "answers": [
   "14",
   "12",
   "4",
   "6",
   "10",
   "8"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Aya’s number is 10 more than Sam’s.",
   "Fox’s number is 4 more than Ori’s.",
   "Tilly’s number is 2 more than Sam’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 688,
  "key": "match-practice-14",
  "kind": "match",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 7,
  "route": "12rulldlu 2lldrrdr 18rrddddl 46lllluuuu 15drrrrdd 39uldluld"
 },
 {
  "id": 689,
  "key": "mines-practice-14",
  "kind": "mines",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "......x. .xxx.... ......x. ........ ...xx... ......x. ..xx.... .......x",
  "given": "123.........122.123211..001222.1001...1101.432.10...1.2.0.2....."
 },
 {
  "id": 690,
  "key": "snake-practice-14",
  "kind": "snake",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "lmned kpofc jihgb 6789a 54321",
  "given": "l.....p..c.i.....8...43.1"
 },
 {
  "id": 691,
  "key": "yin-practice-14",
  "kind": "yin",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "oooooo xoxoxo xoxoxo xoxoxo xoxoxo xxxxxx",
  "given": "..o..o..x.x.x.xo.oxo.ox..o.......x.."
 },
 {
  "id": 692,
  "key": "rect-practice-14",
  "kind": "rect",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "ccccaaaa ccccijjj fffgijjj fffgijjj fffghhhh eeebhhhh eeebdddd eeebdddd",
  "given": [
   7,
   51,
   9,
   62,
   58,
   24,
   19,
   46,
   20,
   22
  ]
 },
 {
  "id": 693,
  "key": "tower-practice-14",
  "kind": "tower",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "32451 14532 25314 51243 43125",
  "given": "3.............4....3....5"
 },
 {
  "id": 694,
  "key": "pair-practice-14",
  "kind": "pair",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "xooxoxoo x....o.x o....x.x xooxox.. ....xo.. oxxo.x.. x...oo.. x....oxo",
  "pairs": "62-6 21-16 23-63 24-40 8-13 3-2 56-61 41-25 48-52 5-4 0-1 36-37 29-28 27-43 15-7 42-26 45-53"
 },
 {
  "id": 695,
  "key": "binary-practice-14",
  "kind": "binary",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "00110110 01011001 10101001 10100110 01010011 01101100 10010011 11001100",
  "given": "0...01....01..011..01.........100..1.0110...1..0...1.01....0...0"
 },
 {
  "id": 696,
  "key": "dots-practice-14",
  "kind": "dots",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0rrrrrrrdlllllldrrrrrrdddddluuuulddddluuuulddddluuuulddddluuuuuuu",
  "fixed": "56u 10l 41d 7d 63l 3r 6r 36u 26l 59l 48u 44u 30l 5r 32u 22r 33d 11l 1r 25d 4r"
 },
 {
  "id": 697,
  "key": "region-practice-14",
  "kind": "region",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "DFBEAC FBEACD CDFBEA BEACDF EACDFB ACDFBE",
  "given": "...EA...E.C..D...AB....F.A.....C.FBE",
  "zones": "baaaaa bbbbca bccccc dddddd eeeeee ffffff"
 },
 {
  "id": 698,
  "key": "light-practice-14",
  "kind": "light",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "x100..x. 1.0....x ....x... x..110.. 1..x.... .x.2.x.. 11.x...1 x2x2...x"
 },
 {
  "id": 699,
  "key": "four-practice-14",
  "kind": "four",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "XOOXOOXX OOOXXXOX XXXOXXXO XXOOXOOX OOXXOXXO XXOOOXOO OOXOOOXO OXOXXOOX",
  "given": ".OOXO.X.O....X.X...OX.....O..O..O.XX.........X.O.O..O..O.XOX.OO."
 },
 {
  "id": 700,
  "key": "trail-practice-14",
  "kind": "trail",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "55dllllluuurulurullldrddlddrdl",
  "rocks": [
   7,
   37,
   31,
   43,
   1,
   14,
   23
  ]
 },
 {
  "id": 701,
  "key": "pic-practice-14",
  "kind": "pic",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "....x.... ...xxx... ....x.... .xxxxxxx. .x.x.x.x. .xxxxxxx. ....x.... ...xxx... ..xxxxx.."
 },
 {
  "id": 702,
  "key": "futo-practice-14",
  "kind": "futo",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "214563 153246 435612 641325 362451 526134",
  "given": "......1..............3...6....52..3.",
  "signs": "27r 29d 21r 16r 18d 26r 14r 25d 22r 27d 20d 22d 12r 0d 4d 24r 12d 15r 3d 0r 32r 13d 24d 18r 5d 10d 4r 13r 14d 19d 10r 16d 1r 34r 9d 6r"
 },
 {
  "id": 703,
  "key": "split-practice-14",
  "kind": "split",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "####aa c#aaab ccabbb #cbb#d #ccddd ##dd##"
 },
 {
  "id": 704,
  "key": "orbit-practice-14",
  "kind": "orbit",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "..xo.o.. .....x.. xo.....x .o.....o .x..ox.o .......x ........ ...xoxo."
 },
 {
  "id": 705,
  "key": "touch-practice-14",
  "kind": "touch",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "ACDBFE DBFEAC FEACDB CDBFEA BFEACD EACDBF",
  "given": "..D.........F.ACDB.....A....CDE.C..."
 },
 {
  "id": 706,
  "key": "arrow-practice-14",
  "kind": "arrow",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "5ad9k 4heli 21mbo 3gcpj 67f8n",
  "given": ".a..k....i.1..o..cp.....n"
 },
 {
  "id": 707,
  "key": "bridge-practice-14",
  "kind": "bridge",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0-4 4-20 20-16:2 16-56:2 4-6 56-60:2 6-54:2 60-36:2 36-34 60-63:2 63-7 34-50:2"
 },
 {
  "id": 708,
  "key": "abc-practice-14",
  "kind": "abc",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "A..BC .BAC. BC..A C.BA. .AC.B"
 },
 {
  "id": 709,
  "key": "rays-practice-14",
  "kind": "rays",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "|-4-2-|| 4-|-4-41 |||||-|1 |-42|||| --||23-3 |--4-||| --|-4--4 |-||||||"
 },
 {
  "id": 710,
  "key": "diagonal-practice-14",
  "kind": "diagonal",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "lk432 mnj51 opih6 efga7 dcb98",
  "given": "...32..j51op.......7....."
 },
 {
  "id": 711,
  "key": "parity-practice-14",
  "kind": "parity",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "612543 543612 364251 251364 135426 426135",
  "given": "..25.354....3....1...36...542.426.3.",
  "box": 3
 },
 {
  "id": 712,
  "key": "count-practice-14",
  "kind": "count",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0rrrrdddllddrurruruulurrddddddlllllluuuuulu",
  "counts": [
   10,
   11,
   16,
   18,
   19,
   21,
   24,
   32,
   38,
   40,
   44,
   45,
   46,
   48,
   56,
   57,
   58,
   59,
   60,
   61,
   62,
   63
  ]
 },
 {
  "id": 713,
  "key": "fleet-practice-14",
  "kind": "fleet",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": ".xx...x ....x.x x...... x.xxx.. x...... ...xxxx .x.....",
  "given": "..>............-....-....>...............>......."
 },
 {
  "id": 714,
  "key": "mosaic-practice-14",
  "kind": "mosaic",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "......... ...xxx... x..x.x... xx.xxx.x. xxxx.xxxx xx.xxx.x. x..x.x... ...xxx... .........",
  "given": [
   0,
   3,
   5,
   6,
   9,
   12,
   13,
   14,
   16,
   19,
   20,
   22,
   24,
   26,
   28,
   30,
   33,
   35,
   37,
   38,
   40,
   41,
   45,
   47,
   48,
   49,
   51,
   52,
   53,
   57,
   58,
   59,
   60,
   61,
   62,
   63,
   65,
   68,
   69,
   74,
   75,
   76,
   77,
   78,
   80
  ]
 },
 {
  "id": 715,
  "key": "quad-practice-14",
  "kind": "quad",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "421653 256314 164235 632541 513462 345126",
  "given": ".2....2....41.4..............2......",
  "quad": [
   20,
   26,
   0,
   27,
   25,
   28,
   21
  ]
 },
 {
  "id": 716,
  "key": "rail-practice-14",
  "kind": "rail",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0rdddrrdruuluurdrurdrddddlldld",
  "fixed": [
   46,
   4,
   20,
   11,
   1,
   9,
   3
  ]
 },
 {
  "id": 717,
  "key": "worms-practice-14",
  "kind": "worms",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "542361 361542 236154 154236 423615 615423",
  "given": "542.6..6154.2.6.5.1542..4..6...1...3",
  "box": 3,
  "worms": [
   [
    28,
    21,
    26,
    33
   ],
   [
    10,
    9,
    4
   ],
   [
    12,
    6,
    1
   ]
  ]
 },
 {
  "id": 718,
  "key": "pearl-practice-14",
  "kind": "pearl",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 8,
  "route": "0dddrdldrrdlldrrruuurruluurdrddruuuulllllll",
  "white": [
   8,
   16,
   41,
   49,
   57,
   58,
   51,
   43,
   36,
   20,
   30,
   31,
   15,
   6,
   1
  ],
  "black": [
   0,
   59,
   35,
   7
  ]
 },
 {
  "id": 719,
  "key": "domino-practice-14",
  "kind": "domino",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "35156654 55600602 33121115 41622156 22340135 64004320 63443024",
  "tiles": "eabbccdd eafjgghl mmfjkohl iirrkott uunnwssB qqvvwppB yyzzAAxx",
  "given": [
   36,
   32
  ]
 },
 {
  "id": 720,
  "key": "cross-practice-14",
  "kind": "cross",
  "trail": "Moonlit Peak",
  "practice": 14,
  "n": 7,
  "route": "0rrrrrrddddddluuuuuldddddlullldrruuruuulldddlurrulluu",
  "fixed": [
   13,
   12,
   30,
   48,
   9,
   4,
   0
  ]
 },
 {
  "id": 721,
  "key": "cage-practice-14",
  "kind": "cage",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "356241 142653 215436 634512 461325 523164",
  "zones": "fhqqgg fhhhdd bbbBcc buuAAp iaFoop iaazee",
  "box": 3
 },
 {
  "id": 722,
  "key": "overlap-practice-14",
  "kind": "overlap",
  "trail": "Moonlit Peak",
  "practice": 14,
  "rows": "215643###### 346512###### 631425###### 524136###### 162354261### 453261354### ###512643### ###643512### ###425136452 ###136425163 ######513624 ######642531 ######364215 ######251346",
  "given": "21....######3465.2######63..2.######..4136######..2..4...###.5...1.5.######5.26.3######64..1.######..5..645.###136.251.3######....2.######6.2.3.######...215######....4.",
  "box": 3,
  "origins": [
   0,
   51,
   102
  ],
  "size": 6
 },
 {
  "id": 723,
  "key": "loop-practice-15",
  "kind": "loop",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "0rddddruruuurddrrurddddddllurullldrdlluulddluuuuuuu"
 },
 {
  "id": 724,
  "key": "sudoku-practice-15",
  "kind": "sudoku",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "493517862 715682934 286394157 521846793 648973215 379125486 162438579 834759621 957261348",
  "given": ".935.7.62....829.4..63...5752.84...3.4..73215..9.254..1......7.8...5962...726...8",
  "box": 3
 },
 {
  "id": 725,
  "key": "story-practice-15",
  "kind": "story",
  "trail": "Moonlit Peak",
  "practice": 15,
  "name": "Market Day",
  "task": "How many coins did each shopper spend?",
  "field": "Coins",
  "people": [
   "June",
   "Ash",
   "Fox",
   "Sky",
   "Nia",
   "Gus"
  ],
  "choices": [
   "2 4 6 8 10 12"
  ],
  "answers": [
   "12",
   "6",
   "10",
   "4",
   "2",
   "8"
  ],
  "clues": [
   "Everyone has a different answer. Use each choice once.",
   "Sky’s number is larger than Nia’s.",
   "Gus’s number is 4 more than Sky’s.",
   "Gus’s number is 2 more than Ash’s.",
   "Fox’s number is larger than Ash’s.",
   "June’s number is larger than Fox’s."
  ],
  "hint": "Start with the biggest difference. Which two choices could be that far apart? Then check who must have the larger number."
 },
 {
  "id": 726,
  "key": "match-practice-15",
  "kind": "match",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 7,
  "route": "8lurrrrr 6dlllldr 18rrddddl 46lllluuuu 15drrrrdd 39uldllur"
 },
 {
  "id": 727,
  "key": "mines-practice-15",
  "kind": "mines",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": ".......x x.x.x... x....... ....x... .......x .xxx..x. ........ ........",
  "given": "121.1.1....2.111.31...0.1..1.1111233222.....1...1.3.1.1..0000.00"
 },
 {
  "id": 728,
  "key": "snake-practice-15",
  "kind": "snake",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "34fgh 25eji 16dkl 87cpm 9abon",
  "given": "..f.......1...l87.p..a.o."
 },
 {
  "id": 729,
  "key": "yin-practice-15",
  "kind": "yin",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "xxxxxx ooooox oxxxxx ooooox oxxxxx ooooox",
  "given": "x....x.o.o.x.x.x.xo.oo.......xo....x"
 },
 {
  "id": 730,
  "key": "rect-practice-15",
  "kind": "rect",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "fcceeehg fcceeehg fcceeehg fcceeehg fbdaiiij fbdaiiij fbdaiiij fbdaiiij",
  "given": [
   51,
   33,
   9,
   58,
   27,
   32,
   31,
   30,
   53,
   63
  ]
 },
 {
  "id": 731,
  "key": "tower-practice-15",
  "kind": "tower",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "43125 15342 54231 21453 32514",
  "given": "..12.....2....1.........."
 },
 {
  "id": 732,
  "key": "pair-practice-15",
  "kind": "pair",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": ".xo.o.x. x......o xox..ooo ox...oxx xox.oxoo xoox.xox x..oxoxo xox.oxox",
  "pairs": "48-51 8-15 16-17 18-21 6-4 52-36 58-60 1-2 25-29 43-42 45-46 47-39 54-62 61-53 34-33 37-38 40-41 30-22 32-24 31-23 56-57 63-55"
 },
 {
  "id": 733,
  "key": "binary-practice-15",
  "kind": "binary",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "01001011 01101001 10110100 01010011 10101100 10100110 01011001 10010110",
  "given": "..001.1.......011.1....0.......1.010..0..010.1100...10......01.."
 },
 {
  "id": 734,
  "key": "dots-practice-15",
  "kind": "dots",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "0rrrrrrrdddddddluuuuuullllldrrrrdddddllllluuurddrrrullurrulllluuu",
  "fixed": "17r 35r 44l 19r 41d 46u 63l 51r 34r 59l 58l 62u 13l 18r 4r 47d 10l 27l 60l 11l 15d"
 },
 {
  "id": 735,
  "key": "region-practice-15",
  "kind": "region",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "BFCEAD DBACFE EDFABC FAEDCB CEBFDA ACDBEF",
  "given": "B.C.ADD..........C.A.DCBC....A.....F",
  "zones": "aaaaab abbbbb cccccc dddddd eeeeef efffff"
 },
 {
  "id": 736,
  "key": "light-practice-15",
  "kind": "light",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "..x.0.x2 ...x..2x x....... ....x.01 .x.0..2x ..0...x2 .010.x21 ..x.0..x"
 },
 {
  "id": 737,
  "key": "four-practice-15",
  "kind": "four",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "XOXOXOXX OXOOXXOX XOXXOOXO XOOOXXOO XOXXOOXX OXOXXOOO OOXOOOXX OXOOXXOO",
  "given": ".....OX.OX.O.X....XX.O.OX...XXO........XOXOX............OXO.XXO."
 },
 {
  "id": 738,
  "key": "trail-practice-15",
  "kind": "trail",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "21luulllddrrdldddluuulddddrrrrulurrddruuu",
  "rocks": [
   23,
   15,
   35,
   47,
   10,
   13,
   6
  ]
 },
 {
  "id": 739,
  "key": "pic-practice-15",
  "kind": "pic",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "...xxxx... ..xxxxxx.. .xx....xx. xx..xx..xx xx.x..x.xx xx.x..x.xx .xx....xx. ..xxxxxx.. ...x..x... ..xx..xx.."
 },
 {
  "id": 740,
  "key": "futo-practice-15",
  "kind": "futo",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "456132 165423 523614 314256 632541 241365",
  "given": ".5...2...423...................4....",
  "signs": "5d 22r 32r 1r 21r 18r 2d 19r 2r 18d 27d 3r 20r 15d 33r 11d 31r 28r 16r 7r 6r 29d 13d 10r 28d 8d 12d 23d 25d 10d 26d 14r 25r 14d 4r 0d"
 },
 {
  "id": 741,
  "key": "split-practice-15",
  "kind": "split",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "###caa# #cccba# ccbbbaa dbb###a dd##### #d##### #dd####"
 },
 {
  "id": 742,
  "key": "orbit-practice-15",
  "kind": "orbit",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": ".ox..... ........ .x...o.. .o...x.. o.ox.... x....... .....o.x ox.xox.o"
 },
 {
  "id": 743,
  "key": "touch-practice-15",
  "kind": "touch",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "FCADEB DEBFCA CADEBF BFCADE ADEBFC EBFCAD",
  "given": ".CA..BD......A.E..B.....A.EB.....C.."
 },
 {
  "id": 744,
  "key": "arrow-practice-15",
  "kind": "arrow",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "3l7b2 fgjch 6n1k8 eopdi 5m9a4",
  "given": "......g.c.6.1...op.i.m..."
 },
 {
  "id": 745,
  "key": "bridge-practice-15",
  "kind": "bridge",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "0-56:2 0-6 56-61 61-63 6-46:2 63-7 61-21:2 21-18:2 18-34:2 34-50 50-52 34-36"
 },
 {
  "id": 746,
  "key": "abc-practice-15",
  "kind": "abc",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": ".AC.B .C.BA CBA.. B..AC A.BC."
 },
 {
  "id": 747,
  "key": "rays-practice-15",
  "kind": "rays",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "-3-|---3 -||||--3 |-6--||| -||||||- -||||||- -32225-| |-200||| 2-|-2-3-"
 },
 {
  "id": 748,
  "key": "diagonal-practice-15",
  "kind": "diagonal",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "89oml 7anpk 6bhij 15cgf 234de",
  "given": "........p...h..15c..234.."
 },
 {
  "id": 749,
  "key": "parity-practice-15",
  "kind": "parity",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "415623 362154 546312 231465 653241 124536",
  "given": ".1........54..63.223..65.5.24..2.536",
  "box": 3
 },
 {
  "id": 750,
  "key": "count-practice-15",
  "kind": "count",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "0rrrrddldrrdllldrdrurdrrdllllluldluuruuluuu",
  "counts": [
   5,
   9,
   10,
   11,
   13,
   17,
   18,
   21,
   22,
   26,
   30,
   32,
   38,
   46,
   47
  ]
 },
 {
  "id": 751,
  "key": "fleet-practice-15",
  "kind": "fleet",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "x.xxx.x x...... ...xxxx .x..... .x.x... .x..... ....xx.",
  "given": "^............................+.o.....-.....-....."
 },
 {
  "id": 752,
  "key": "mosaic-practice-15",
  "kind": "mosaic",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "....xxx... ...xxxxx.. x.xx...xx. xxx.xx..xx ..x...x.xx ..x...x.xx xxx.xx..xx x.xx...xx. ...xxxxx.. ....xxx...",
  "given": [
   5,
   7,
   8,
   9,
   11,
   12,
   13,
   14,
   16,
   19,
   20,
   22,
   23,
   26,
   27,
   29,
   30,
   31,
   34,
   38,
   40,
   42,
   43,
   45,
   46,
   47,
   50,
   51,
   52,
   53,
   55,
   58,
   59,
   60,
   61,
   62,
   68,
   70,
   72,
   73,
   75,
   76,
   78,
   79,
   83,
   87,
   89,
   90,
   91,
   94,
   95,
   96,
   99
  ]
 },
 {
  "id": 753,
  "key": "quad-practice-15",
  "kind": "quad",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "615324 261435 543612 432156 154263 326541",
  "given": "....2..6.....4..........1...6...6...",
  "quad": [
   0,
   10,
   16,
   8,
   12,
   6,
   26
  ]
 },
 {
  "id": 754,
  "key": "rail-practice-15",
  "kind": "rail",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "16uurddrrurdrrdrdldrdld",
  "fixed": [
   54,
   22,
   20,
   21,
   31
  ]
 },
 {
  "id": 755,
  "key": "worms-practice-15",
  "kind": "worms",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "421653 635412 256341 314265 162534 543126",
  "given": ".....36.54...5..4.31..6..625...4..2.",
  "box": 3,
  "worms": [
   [
    33,
    26,
    32,
    31,
    30,
    25
   ],
   [
    20,
    13,
    14
   ],
   [
    28,
    29,
    23,
    22
   ]
  ]
 },
 {
  "id": 756,
  "key": "pearl-practice-15",
  "kind": "pearl",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 8,
  "route": "0drrrrdldrdlddldrrrruurullurrullurrulllllll",
  "white": [
   9,
   11,
   43,
   59,
   61,
   54,
   38,
   30,
   22,
   14,
   6,
   1
  ],
  "black": [
   62
  ]
 },
 {
  "id": 757,
  "key": "domino-practice-15",
  "kind": "domino",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "43131255 01451351 26004414 22603553 10563663 20260546 14036242",
  "tiles": "aabbckhd ejffckhd ejiiggpp qqnnsoll mmvrsotx uyvrwwtx uyzzAABB",
  "given": [
   50,
   5
  ]
 },
 {
  "id": 758,
  "key": "cross-practice-15",
  "kind": "cross",
  "trail": "Moonlit Peak",
  "practice": 15,
  "n": 7,
  "route": "0ddddddrrrrrrullllluuuurrurddrruulddddrulldlluruluull",
  "fixed": [
   47,
   2,
   27,
   5,
   24,
   37,
   12
  ]
 },
 {
  "id": 759,
  "key": "cage-practice-15",
  "kind": "cage",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "361425 542613 413256 625134 234561 156342",
  "zones": "Bgeedd Bgseuu bbjjFo rrjnFo tccnfa llllfa",
  "box": 3
 },
 {
  "id": 760,
  "key": "overlap-practice-15",
  "kind": "overlap",
  "trail": "Moonlit Peak",
  "practice": 15,
  "rows": "461532###### 352641###### 524163###### 613254###### 135426315### 246315426### ###541632### ###632541### ###253164352 ###164253461 ######531246 ######642135 ######316524 ######425613",
  "given": "4615.2######....4.######52...3######613..4######1........###24.3.5.26######54.6..######6.254.######2.3...35.###..4.53.61######53....######.4...5######3.6...######..56.3",
  "box": 3,
  "origins": [
   0,
   51,
   102
  ],
  "size": 6
 }
];
