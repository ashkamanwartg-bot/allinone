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
  "rows": "xx.....xx xxx...xxx xxxx.xxxx .xxxxxxx. ..xxxxx.. .xxxxxxx. .xx.x.xx. .x..x..x."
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
 }
];
