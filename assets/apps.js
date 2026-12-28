/* ============================================================
   THE APP CATALOGUE. This is the only file you edit to add an app.

   Copy one line, change the details, save. Nothing else needed.

     id       short, unique, never change it later (shared links use it)
     title    what students see
     subject  maths | coding | logic | science | english | hindi | chess | typing
     topic    the heading the app sits under
     grades   [from, to], for example [5, 6], or [7, 7] for one grade
     about    one short line: what the student does
     url      the live link, or /play/... for an app copied into this site
     laptop   true if it needs a keyboard, or is too small to read on a phone

   Picture: save a 480x300 image as thumbs/<id>.webp.
   With no picture, the hub draws a coloured tile with the title.
   ============================================================ */

const IXL = "https://ixl-lite.vercel.app/chapters/";
const FLIX = "https://mathflix-xi.vercel.app/games/";
const CUE = "https://cue-math.vercel.app/games/";
const QUEST = "https://grade-1-math-arjun.vercel.app/";
const PATTERN = "https://alldevilpattern.vercel.app/";
const STUDIO = "https://aisfrontend.vercel.app/";

// Apps that live on this site. sync-apps.mjs copies them into play/
const QUESTS = "/play/logic-quest/";
const NIGHTS = "/play/number-nights/";
const PIP = "/play/year1-outback-arcade/";
const LAGOON = "/play/logic-lagoon/#";

window.APPS = [
  // ---------- MATHS: warm-ups and mixed practice ----------
  { id: "galaxy", title: "Warm-Up Galaxy", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 12], about: "Pick your grade, choose a planet and play a 15-minute warm-up.", url: "https://warriors-warmups.vercel.app" },
  { id: "mathwarmup", title: "Math Warm-Up", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 10], about: "Endless questions that get harder or gentler as you play.", url: "/play/warm-up/" },
  { id: "comicclub", title: "Math Comic Club", subject: "maths", topic: "Warm-ups and mixed practice", grades: [5, 8], about: "19 hands-on comic worlds on long division, slope, exponents and radicals, with boss battles. For grades 5, 7 and 8.", url: "/play/math-comic-club/" },
  { id: "blockparty", title: "Block Party", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "All of Grade 1 maths in 96 hands-on lessons, with lesson plans, answers and worksheets for teachers.", url: "/play/block-party/" },
  { id: "skyislands", title: "Sky Islands", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "Australian Year 1 maths: over 100 skills at Easy, Medium and Hard, logic puzzles and a teacher's dashboard.", url: "/play/sky-islands/" },
  { id: "pip", title: "Pip's Outback Maths Arcade", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "Ten-frames, make 10, patterns, skip counting and Australian coins.", url: PIP },
  { id: "starlab", title: "STARLAB Year 1", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "Harder Year 1 maths for quick learners: 16 chapters, 160 levels and 30 mixed units.", url: "/play/starlab-year-1/" },
  { id: "cove", title: "Maths Cove", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "Twenty games with Captain Pip: numbers, sharing, money, time, measuring and graphs.", url: "/play/maths-cove/" },
  { id: "safari", title: "Maths Safari", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "Fifteen short activities on numbers, patterns, measuring and shapes.", url: "/play/maths-safari/" },
  { id: "mathexplorers", title: "Math Explorers", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "50 picture questions in five worlds: counting, adding, taking away, shapes and word problems.", url: "/play/games/math-explorers/" },
  { id: "toyshop", title: "Mochi's Toyshop Parade", subject: "maths", topic: "Warm-ups and mixed practice", grades: [1, 1], about: "44 hands-on jobs with a bear cub: pack acorns, bake, measure, tell the time and share pizza.", url: "/play/games/toyshop-parade/" },
  { id: "g3mix", title: "Grade 3 Maths Playground", subject: "maths", topic: "Warm-ups and mixed practice", grades: [3, 3], about: "Place value, arrays, fractions, time, shapes and graphs in one place.", url: IXL + "grade3/grade3Mega.html" },
  { id: "starkitchen", title: "Starlight Kitchen", subject: "maths", topic: "Warm-ups and mixed practice", grades: [3, 4], about: "A 15-minute warm-up in five stages: balance, patterns, mirrors, a boss and a quick round.", url: "/play/games/starlight-kitchen/" },
  { id: "ahaline", title: "The Aha Line", subject: "maths", topic: "Warm-ups and mixed practice", grades: [6, 10], about: "Ride a night train through 36 great ideas of maths, from zero and pi to codes. Play with each one, then name the rule.", url: "/play/aha-line/" },
  { id: "ninja", title: "Math Ninja Dojo", subject: "maths", topic: "Warm-ups and mixed practice", grades: [3, 8], about: "Fast mental maths with combos and three difficulty levels.", url: FLIX + "mathNinjaDojo.html" },
  { id: "mathquest", title: "Math Quest", subject: "maths", topic: "Warm-ups and mixed practice", grades: [6, 6], about: "Nine worlds with Pip the cat: fractions, ratios, area, equations, probability and more.", url: "/play/math-quest/" },
  { id: "campfive", title: "Camp Five", subject: "maths", topic: "Warm-ups and mixed practice", grades: [5, 5], about: "38 Grade 5 math lessons with Scout the fox: fractions, decimals, volume, graphs and coordinates.", url: "/play/camp-five/" },
  { id: "forge", title: "Forge & Infer Studio", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "28 build-it challenges on long division, decimals and fractions. Say why, then answer.", url: "/play/forge-and-infer/" },
  { id: "mathquest5", title: "Math Quest 5", subject: "maths", topic: "Warm-ups and mixed practice", grades: [5, 5], about: "16 worlds with Pip the cat: decimals, fractions, volume, coordinates and shapes.", url: "/play/math-quest-5/" },
  { id: "mathquest7", title: "Math Quest 7", subject: "maths", topic: "Warm-ups and mixed practice", grades: [7, 7], about: "16 worlds on slope, percent change, equations, functions, circles and probability.", url: "/play/math-quest-7/" },
  { id: "mathquest8", title: "Math Quest 8: Algebra 1", subject: "maths", topic: "Warm-ups and mixed practice", grades: [8, 8], about: "22 algebra worlds: lines, systems, exponents, factoring and parabolas.", url: "/play/math-quest-8/" },
  { id: "cosmic", title: "Cosmic Crunch", subject: "maths", topic: "Warm-ups and mixed practice", grades: [7, 7], about: "Four labs on integers, equations, percentages and angles.", url: "/play/cosmic-crunch/" },
  { id: "mathflix", title: "MathFlix", subject: "maths", topic: "Warm-ups and mixed practice", grades: [3, 12], about: "The full game shelf, including circle theorems and calculus.", url: "https://mathflix-xi.vercel.app" },

  // ---------- MATHS: number sense ----------
  { id: "quicklook", title: "Quick Look", subject: "maths", topic: "Number sense", grades: [1, 1], about: "Dots flash for two seconds. See the groups and say how many.", url: QUEST + "quick-look/" },
  { id: "tenpop", title: "Ten Pop", subject: "maths", topic: "Number sense", grades: [1, 1], about: "Pop pairs of bubbles that make 10, then 20.", url: QUEST + "ten-pop/" },
  { id: "gumnut", title: "The Great Gumnut Spill", subject: "maths", topic: "Number sense", grades: [1, 1], about: "Pack gumnuts in tens and build numbers up to 120.", url: PIP + "app1-gumnut-spill/" },
  { id: "mystery", title: "Mystery Box", subject: "maths", topic: "Number sense", grades: [1, 2], about: "Find the missing number with a balance scale.", url: QUEST + "mystery-box/" },
  { id: "chart100", title: "Hundred Chart", subject: "maths", topic: "Number sense", grades: [2, 2], about: "Find, add and subtract on a 1 to 100 chart.", url: IXL + "grade2/numberChart.html" },
  { id: "dots", title: "Everything Is a Dot", subject: "maths", topic: "Number sense", grades: [2, 5], about: "See numbers, operations, fractions and decimals as dots.", url: IXL + "dotTheory/dotTheory.html" },
  { id: "placevalue", title: "Place Value Builder", subject: "maths", topic: "Number sense", grades: [3, 3], about: "Drag ones, tens, hundreds and thousands to build a number.", url: IXL + "grade3/place_value.html" },
  { id: "lakhs", title: "Place Value to Lakhs", subject: "maths", topic: "Number sense", grades: [4, 7], about: "Build big numbers with blocks worth up to 1,00,000.", url: IXL + "grade7Basics/grade7PlaceValueBasics.html" },
  { id: "integers", title: "Integer Counter Lab", subject: "maths", topic: "Number sense", grades: [6, 7], about: "Add and subtract integers with counters and zero pairs.", url: IXL + "grade7/integers.html" },
  { id: "carnival", title: "Integer Carnival", subject: "maths", topic: "Number sense", grades: [6, 7], about: "Zap zero pairs and beat the timer.", url: STUDIO + "games/subtract-integers-b6" },
  { id: "negpowers", title: "Negative Integers and Powers", subject: "maths", topic: "Number sense", grades: [7, 7], about: "Practice sets with instant checking and worked solutions.", url: IXL + "yuvan/Numbers/negativeIntegersAndPowers.html" },
  { id: "numbernights", title: "Number Nights", subject: "maths", topic: "Number sense", grades: [4, 11], about: "All twelve nights in one place: huge numbers, zero, primes, patterns and proof.", url: NIGHTS },
  { id: "rootcellar", title: "Root Cellar", subject: "maths", topic: "Number sense", grades: [5, 8], about: "Dig down with Midge the mole to square numbers and square roots.", url: NIGHTS + "night04-root-cellar/" },
  { id: "endlesszoom", title: "The Endless Zoom", subject: "maths", topic: "Number sense", grades: [4, 7], about: "Zoom out past a million and in past a millionth.", url: NIGHTS + "night01-endless-zoom/" },
  { id: "nothingshop", title: "The Nothing Shop", subject: "maths", topic: "Number sense", grades: [4, 7], about: "A ghost shopkeeper explains zero, negatives, powers and Roman numerals.", url: NIGHTS + "night02-nothing-shop/" },
  { id: "hotelforever", title: "Hotel Forever", subject: "maths", topic: "Number sense", grades: [5, 9], about: "Find room in a full hotel that never ends, and add up endless sums.", url: NIGHTS + "night09-hotel-forever/" },
  { id: "foundry", title: "Lumi's Base-10 Foundry", subject: "maths", topic: "Number sense", grades: [2, 3], about: "Fuse crystals into tens and hundreds, then build the number in each recipe.", url: "/play/games/base-10-foundry/" },
  { id: "floatdive", title: "Float and Dive", subject: "maths", topic: "Number sense", grades: [6, 7], about: "Move Bloop above and below sea level to learn negative numbers.", url: "/play/games/float-and-dive/" },
  { id: "bloop", title: "Bloop's Comic Lab", subject: "maths", topic: "Number sense", grades: [2, 3], about: "Build two-digit numbers from tens and ones in three small apps.", url: "/play/games/bloops-comic-lab/" },
  { id: "tensfactory", title: "Tens and Ones Factory", subject: "maths", topic: "Number sense", grades: [1, 2], about: "Stack ten-rods, bundle loose cubes and launch a number rocket.", url: "/play/games/tens-and-ones-factory/" },

  // ---------- MATHS: abacus ----------
  { id: "soroban", title: "Soroban Kids", subject: "maths", topic: "Abacus", grades: [1, 4], about: "Move the beads on a full Japanese abacus.", url: IXL + "abacus/Soroban.html" },
  { id: "abacuslab", title: "Abacus Practice Lab", subject: "maths", topic: "Abacus", grades: [1, 3], about: "Free play, make a number, and first additions.", url: IXL + "abacus/abacusLab.html" },
  { id: "beads", title: "Abacus Bead Fun", subject: "maths", topic: "Abacus", grades: [1, 3], about: "Read the beads, then build the number yourself.", url: IXL + "abacus/beadsRecognition.html" },

  // ---------- MATHS: adding, measuring and money ----------
  { id: "candybar", title: "Candy Bar Blocks", subject: "maths", topic: "Adding, subtracting and measuring", grades: [1, 3], about: "Measure a pencil that does not start at zero.", url: CUE + "candyBlock.html" },
  { id: "frogjump", title: "Frog Jump Championship", subject: "maths", topic: "Adding, subtracting and measuring", grades: [1, 3], about: "Count the hops along a ruler to find a length.", url: CUE + "frogjump.html" },
  { id: "zero", title: "The Invisible Zero", subject: "maths", topic: "Adding, subtracting and measuring", grades: [2, 3], about: "Slide the pencil and see why the difference stays the same.", url: CUE + "invisbleZero.html" },
  { id: "addition", title: "Addition Practice", subject: "maths", topic: "Adding, subtracting and measuring", grades: [2, 3], about: "Two-digit addition with hints and a mastery score.", url: IXL + "grade3/addition.html" },
  { id: "money", title: "Money Lab", subject: "maths", topic: "Adding, subtracting and measuring", grades: [3, 3], about: "Add and subtract rupees and paise, plus word problems.", url: IXL + "grade3/Money.html" },
  { id: "subwall", title: "Repair the Wall", subject: "maths", topic: "Adding, subtracting and measuring", grades: [3, 6], about: "Drop each subtraction block into the right answer hole.", url: FLIX + "subtractionTetris.html", laptop: true },
  { id: "takeaway", title: "Take-Away Garden", subject: "maths", topic: "Adding, subtracting and measuring", grades: [1, 2], about: "Pick, pop and hop to see what taking away means.", url: "/play/games/take-away-garden/" },

  // ---------- MATHS: multiplying and dividing ----------
  { id: "numo", title: "Numo", subject: "maths", topic: "Multiplying and dividing", grades: [2, 6], about: "Learn the 1 to 20 times tables planet by planet, then try Olympiad puzzles.", url: "/play/numo/" },
  { id: "fairgo", title: "Fair Go!", subject: "maths", topic: "Multiplying and dividing", grades: [1, 3], about: "Share, group and halve a feast for Aussie animals, from first division to remainders.", url: "/play/fair-go/" },
  { id: "pizzashare", title: "Pizza Party Division", subject: "maths", topic: "Multiplying and dividing", grades: [2, 4], about: "Share pizza slices equally between friends.", url: CUE + "pizzaDivision.html" },
  { id: "equalgroups", title: "Equal Groups", subject: "maths", topic: "Multiplying and dividing", grades: [3, 3], about: "Build groups and link each × fact to its ÷ fact.", url: IXL + "grade3/EqualGroups.html" },
  { id: "multoons", title: "Multiplication with Cartoons", subject: "maths", topic: "Multiplying and dividing", grades: [3, 3], about: "Picture stories that turn into times-table facts.", url: IXL + "grade3/multiplication.html" },
  { id: "tables", title: "Math Toons: Times Tables", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Practise facts up to 12 with a picture for each one.", url: IXL + "grade3/table.html" },
  { id: "tablesheet", title: "Times Table Worksheet", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Fill in the blanks on a multiplication grid.", url: IXL + "grade3/tableWorksheet.html" },
  { id: "distributive", title: "Split the Array", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Break a rectangle of dots to see the distributive property.", url: IXL + "grade3/distributive_property.html" },
  { id: "divsort", title: "Division Fact Sorter", subject: "maths", topic: "Multiplying and dividing", grades: [3, 3], about: "Drag each division fact into the correct bin.", url: IXL + "grade3/divisionFactSorter.html" },
  { id: "divskill", title: "Division Skill Builder", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Share cookies into groups, with facts up to 12.", url: IXL + "grade3/multiplicationSkillBuilder.html" },
  { id: "bus", title: "Bus Packer Arcade", subject: "maths", topic: "Multiplying and dividing", grades: [3, 5], about: "Fill buses with 25 seats and meet the remainder.", url: CUE + "theBus.html" },
  { id: "longdiv", title: "Division Dojo", subject: "maths", topic: "Multiplying and dividing", grades: [5, 5], about: "Divide 4, 5 and 6-digit numbers by 2-digit numbers.", url: IXL + "grade5/longDivision.html" },
  { id: "boxdiv", title: "Box Method Division", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Break the dividend into easy chunks, box by box.", url: IXL + "grade6/boxdivision.html" },
  { id: "divlab", title: "Division Fun Lab", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Long division and the box method, one step at a time.", url: IXL + "grade6/longDivisionBoxMethod.html" },
  { id: "calc7", title: "Calculations and Estimation", subject: "maths", topic: "Multiplying and dividing", grades: [7, 7], about: "Real-life problems with hidden solutions to check.", url: IXL + "yuvan/Numbers/Calculation.html" },
  { id: "timesquest", title: "Times Quest", subject: "maths", topic: "Multiplying and dividing", grades: [2, 5], about: "Build arrays, find missing factors and fix a robot's mistakes.", url: "/play/games/times-quest/" },
  { id: "orchard", title: "Lumi's Starlight Orchard", subject: "maths", topic: "Multiplying and dividing", grades: [4, 6], about: "Count big groups fast by circling, slicing and doubling, not one by one.", url: "/play/games/starlight-orchard/" },
  { id: "hopchop", title: "Hop & Chop Arcade", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Four warm-up games: powers of 10, friendly numbers, remainders and decimal sense.", url: "/play/games/hop-and-chop-arcade/" },
  { id: "sliceshift", title: "Slice & Shift Lab", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Learn division with an area model, partial quotients, base-ten blocks and a zoom ray.", url: "/play/games/slice-and-shift-lab/" },
  { id: "cargocaper", title: "Galactic Cargo Caper", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "40 division, decimal and fraction questions in four worlds, then a boss and a certificate.", url: "/play/games/galactic-cargo-caper/" },
  { id: "blueprint", title: "Blueprint Slicer", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Slice a floor plan into friendly rooms to do long division.", url: "/play/games/blueprint-slicer/" },
  { id: "mathorchard", title: "Math Orchard", subject: "maths", topic: "Multiplying and dividing", grades: [2, 4], about: "Pick fruit with Pip the fox: 16 lessons and eight games on the tables from 2 to 12, sharing and remainders.", url: "/play/math-orchard/" },
  { id: "manipulator", title: "Equal Groups Studio", subject: "maths", topic: "Multiplying and dividing", grades: [2, 4], about: "Build equal groups, then write them as adding and as multiplying.", url: "/play/games/equal-groups-studio/" },
  { id: "robohop", title: "Robo-Hop Grid", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Program a robot to skip-count across the grid.", url: "/play/games/robo-hop-grid/" },
  { id: "divisionquest", title: "Division Quest", subject: "maths", topic: "Multiplying and dividing", grades: [3, 4], about: "Share items fairly and find the size of each group.", url: "/play/games/division-quest/" },

  // ---------- MATHS: factors and primes ----------
  { id: "primes", title: "Prime Sieve Playground", subject: "maths", topic: "Factors and primes", grades: [4, 6], about: "Sweep away multiples until only the primes are left.", url: IXL + "grade4/primeNumbers.html" },
  { id: "dotdisco", title: "Dot Disco", subject: "maths", topic: "Factors and primes", grades: [4, 8], about: "Make numbers dance to find factors, primes and Goldbach pairs.", url: NIGHTS + "night03-dot-disco/" },
  { id: "chemx", title: "Chemical X Factor Missions", subject: "maths", topic: "Factors and primes", grades: [4, 6], about: "Find every rectangle with a given area to find all the factors.", url: FLIX + "powerPuffFactorMIssion.html" },
  { id: "perfectfit", title: "The Perfect Fit", subject: "maths", topic: "Factors and primes", grades: [4, 6], about: "Arrange cells in rows to discover factor pairs.", url: FLIX + "thePerfectFitFactorGame.html" },
  { id: "divisible", title: "Divisibility Playground", subject: "maths", topic: "Factors and primes", grades: [6, 7], about: "Test divisibility rules and see why they work.", url: IXL + "yuvan/Numbers/DivisionAndDivisibility.html" },
  { id: "sync", title: "The Sync-inator 3000", subject: "maths", topic: "Factors and primes", grades: [6, 8], about: "Sort prime factors to find the HCF and LCM.", url: FLIX + "theSync-Inator3000.html" },

  // ---------- MATHS: fractions ----------
  { id: "fracparts", title: "Fraction Lab: Part of a Whole", subject: "maths", topic: "Fractions", grades: [3, 3], about: "Name the fraction of a group that is coloured.", url: IXL + "grade3/fractionAsAPartOfWhole.html" },
  { id: "fractionfun", title: "Fraction Fun", subject: "maths", topic: "Fractions", grades: [3, 4], about: "Look at the pizza and pick the fraction that is shaded.", url: IXL + "grade3/fraction.html" },
  { id: "fairshare", title: "Pizza Factory", subject: "maths", topic: "Fractions", grades: [3, 4], about: "Are the pieces equal? Pass or reject each pizza.", url: FLIX + "fairShareValidator.html" },
  { id: "unitcell", title: "The Unit Collector", subject: "maths", topic: "Fractions", grades: [3, 4], about: "Collect unit fractions to fill the target fraction.", url: FLIX + "theUnitCollector.html" },
  { id: "salami", title: "Salami Sniper", subject: "maths", topic: "Fractions", grades: [3, 5], about: "Slice into equal parts and see what a denominator means.", url: FLIX + "SalamiSniperDeniminatorTrainer.html" },
  { id: "hopper", title: "Number Line Hopper", subject: "maths", topic: "Fractions", grades: [3, 5], about: "Split the number line, then hop to the fraction.", url: FLIX + "NummberLineHopper-CoordinateQuest.html" },
  { id: "ghost", title: "Ghost Fraction Match", subject: "maths", topic: "Fractions", grades: [3, 5], about: "Type the fraction you see to catch the ghost.", url: FLIX + "ghostFractionMatch.html" },
  { id: "fracadd", title: "Fraction Addition Master", subject: "maths", topic: "Fractions", grades: [3, 4], about: "Add fractions with the same denominator using bars.", url: IXL + "grade3/fractions_like_denom.html" },
  { id: "fraccircle", title: "Fraction Circle Lab", subject: "maths", topic: "Fractions", grades: [4, 4], about: "Build two circles and match equivalent fractions.", url: IXL + "grade4/equivalentFractionCircle.html" },
  { id: "fracline", title: "Fractions on Number Lines", subject: "maths", topic: "Fractions", grades: [4, 4], about: "Line up two number lines to find equal fractions.", url: IXL + "grade4/numberLineEquivalentFraction.html" },
  { id: "gumslicer", title: "The Infinite Gum Slicer", subject: "maths", topic: "Fractions", grades: [4, 6], about: "Keep cutting a strip in half. Will it ever reach zero?", url: "/play/games/infinite-gum-slicer/" },
  { id: "bakery", title: "Beat-Slice Bakery", subject: "maths", topic: "Fractions", grades: [3, 5], about: "Slice waffles and pies into equal amounts to make equivalent fractions.", url: "/play/games/beat-slice-bakery/" },
  { id: "decimallab", title: "Decimal Lab", subject: "maths", topic: "Decimals", grades: [5, 6], about: "Break wholes into tenths and hundredths to divide a decimal fairly.", url: "/play/games/decimal-lab/" },
  { id: "captaincent", title: "Captain Cent", subject: "maths", topic: "Decimals", grades: [6, 7], about: "Twelve comic missions that link percentages, fractions and decimals.", url: "/play/games/captain-cent/" },
  { id: "powersten", title: "Powers of 10 Machine", subject: "maths", topic: "Decimals", grades: [5, 7], about: "Multiply and divide by 10, 100 and 1,000, and watch the digits shift.", url: "/play/games/powers-of-10/" },
  { id: "decrypter", title: "Decimal Decrypter", subject: "maths", topic: "Decimals", grades: [5, 7], about: "Turn 20 fractions into decimals in three steps.", url: "/play/games/decimal-decrypter/" },
  { id: "decimalarcade", title: "Decimal Arcade", subject: "maths", topic: "Decimals", grades: [4, 6], about: "Make the target number with ones, tenths and hundredths.", url: "/play/games/decimal-arcade/" },
  { id: "overlord", title: "Decimal Overlord", subject: "maths", topic: "Decimals", grades: [6, 8], about: "Fifteen quick challenges on rounding, comparing and calculating.", url: "/play/games/decimal-overlord/" },
  { id: "shrinklab", title: "Shrink Lab", subject: "maths", topic: "Decimals", grades: [5, 6], about: "Slide digits along a place value chart to divide by 10, 100 and 1,000.", url: "/play/games/shrink-lab/" },
  { id: "maestro", title: "Maestro Ratio", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Mix, scale and share musical orbs to learn ratios and unit rates.", url: "/play/games/maestro-ratio/" },
  { id: "ratiomaster", title: "Ratio Master", subject: "maths", topic: "Percentages and ratio", grades: [6, 7], about: "From counting beads to word problems, with bar models and number lines.", url: "/play/games/ratio-master/" },
  { id: "percentdojo", title: "Percent Dojo", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Paint grids and fill tanks, then solve tax and discount problems.", url: "/play/games/percent-dojo/" },
  { id: "percentcity", title: "Percent City", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Thirteen kinds of question, from coloured grids to sale prices.", url: "/play/games/percent-city/" },
  { id: "powerup", title: "Percentage Power-Up", subject: "maths", topic: "Percentages and ratio", grades: [5, 7], about: "Fill a 100-square to see a percentage as a fraction and a decimal, then go shopping.", url: "/play/games/percentage-power-up/" },
  { id: "alchemist", title: "The Alchemist's Ratio", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Scale potion recipes up and down, including fractions and decimals.", url: "/play/games/alchemists-ratio/" },
  { id: "barbuilder", title: "Ratio Bar Builder", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Draw the bar model with blocks, then use it to share an amount in a ratio.", url: "/play/games/ratio-bar-builder/" },

  // ---------- MATHS: patterns ----------
  { id: "repeat", title: "The Repeat Machine", subject: "maths", topic: "Patterns", grades: [5, 6], about: "Build a repeating pattern, then find bead 100 without counting.", url: PATTERN + "app1-repeat/" },
  { id: "growing", title: "Growing Patterns", subject: "maths", topic: "Patterns", grades: [5, 6], about: "Matchsticks, triangle and square numbers, and Fibonacci.", url: PATTERN + "app2-grow/" },
  { id: "grids", title: "Number Grids", subject: "maths", topic: "Patterns", grades: [5, 6], about: "Remainders, calendars, multiples and primes on a grid.", url: PATTERN + "app3-grids/" },
  { id: "stackattack", title: "Stack Attack", subject: "maths", topic: "Patterns", grades: [4, 8], about: "Build staircases and squares from blocks, and add 1 to 100 in seconds.", url: NIGHTS + "night05-stack-attack/" },
  { id: "spiralseason", title: "Spiral Season", subject: "maths", topic: "Patterns", grades: [4, 8], about: "Grow vines, shells and sunflowers with Fibonacci numbers.", url: NIGHTS + "night06-spiral-season/" },
  { id: "pinballpyramid", title: "Pinball Pyramid", subject: "maths", topic: "Patterns", grades: [4, 8], about: "Drop balls through Pascal's triangle and hunt for hidden patterns.", url: NIGHTS + "night07-pinball-pyramid/" },

  // ---------- MATHS: algebra ----------
  { id: "satisfy", title: "Does x Satisfy the Equation?", subject: "maths", topic: "Algebra", grades: [6, 6], about: "Substitute a value and check if both sides match.", url: STUDIO + "math/one-variable%20equation" },
  { id: "equatia", title: "Welcome to Equatia", subject: "maths", topic: "Algebra", grades: [6, 8], about: "A comic story about moving terms across the equals sign.", url: "https://flip-master-math.vercel.app" },
  { id: "balance", title: "Algebra Balance", subject: "maths", topic: "Algebra", grades: [7, 7], about: "Solve two-step equations on a balance scale.", url: IXL + "grade7/algebraBalance.html" },
  { id: "fraceq", title: "Fraction and Decimal Equations", subject: "maths", topic: "Algebra", grades: [7, 7], about: "One-step and two-step equations at three difficulty levels.", url: IXL + "grade7/oneStepSolution.html" },
  { id: "eqquest", title: "Equation Quest", subject: "maths", topic: "Algebra", grades: [7, 8], about: "Multi-step equations with step-by-step solutions.", url: IXL + "grade7/multiStepEquation.html" },
  { id: "areafactor", title: "Area Model Factoring", subject: "maths", topic: "Algebra", grades: [7, 8], about: "Find the common factor using an area model.", url: IXL + "grade7/areaModelFactor.html" },
  { id: "inequality", title: "Inequality Island", subject: "maths", topic: "Algebra", grades: [7, 9], about: "Twelve mini skills on inequalities, with adaptive practice.", url: "https://chapterinequalities.vercel.app" },
  { id: "functions", title: "Function Heroes", subject: "maths", topic: "Algebra", grades: [8, 9], about: "Function notation in a comic, with a lab and a boss exam.", url: "https://mcdaougalllittlehighschoolalgebracl.vercel.app" },
  { id: "funcfactory", title: "Function Factory", subject: "maths", topic: "Algebra", grades: [8, 9], about: "Fill the table, plot the points and find the slope.", url: "/play/function-factory/" },
  { id: "skater", title: "Boardwalk Slope Skater", subject: "maths", topic: "Algebra", grades: [7, 8], about: "Build a ramp to see what rise over run means.", url: "/play/slope-skater/" },
  { id: "turbo", title: "Algebra 1 Turbo Warm-Up", subject: "maths", topic: "Algebra", grades: [8, 9], about: "Four stations: equations, systems, exponents and area models.", url: "/play/algebra-turbo/" },
  { id: "grandgala", title: "The Grand Gala", subject: "maths", topic: "Algebra", grades: [7, 11], about: "See why minus times minus is plus, and meet i as a quarter turn.", url: NIGHTS + "night12-grand-gala/" },
  { id: "systems", title: "Systems Quest", subject: "maths", topic: "Algebra", grades: [8, 9], about: "Find where two lines meet, by graphing, substitution and elimination.", url: "/play/systems-quest/", laptop: true },
  { id: "shieldlab", title: "Inequality Shield Lab", subject: "maths", topic: "Algebra", grades: [8, 10], about: "See why the sign flips, then draw solutions on a number line.", url: "/play/games/inequality-shield-lab/" },
  { id: "expdimension", title: "Exponent Dimension", subject: "maths", topic: "Algebra", grades: [7, 9], about: "Stack and slice 3D blocks to see the rules for powers, down to negative ones.", url: "/play/games/exponent-dimension/" },
  { id: "xray", title: "Systems X-Ray", subject: "maths", topic: "Algebra", grades: [8, 10], about: "One answer, none or endless? Slide two lines and find out.", url: "/play/games/systems-x-ray/" },
  { id: "radicallab", title: "Radical Lab", subject: "maths", topic: "Algebra", grades: [8, 10], about: "Build a square from tiles to see why √18 is 3√2, then simplify more roots.", url: "/play/radical-lab/" },
  { id: "slopeformula", title: "Slope Formula Studio", subject: "maths", topic: "Algebra", grades: [7, 8], about: "Three apps: a warm-up arcade, a slope lab with similar triangles, and a boss battle.", url: "https://learnfun.in/apps/slope-formula" },
  { id: "slopecity", title: "Slope City", subject: "maths", topic: "Algebra", grades: [7, 8], about: "Find rise, run and slope across a city of ramps.", url: "/play/games/slope-city/" },
  { id: "funcnotation", title: "Function Notation", subject: "maths", topic: "Algebra", grades: [8, 10], about: "Learn what f(x) means, then use it with tables and graphs.", url: "/play/games/function-notation/" },
  { id: "groovecity", title: "Groove City Systems", subject: "maths", topic: "Algebra", grades: [8, 9], about: "Warm up for systems of equations at a comic-book disco.", url: "/play/games/groove-city-systems/" },

  // ---------- MATHS: geometry ----------
  { id: "shapehero", title: "Shape Hero", subject: "maths", topic: "Geometry", grades: [3, 4], about: "Name triangles and quadrilaterals by their sides and angles.", url: IXL + "grade3/shape3.html" },
  { id: "circleparts", title: "Parts of a Circle", subject: "maths", topic: "Geometry", grades: [5, 7], about: "Tap radius, chord, tangent and more to see each one.", url: IXL + "geometry/PartsOfACircle.html" },
  { id: "boxbot", title: "Box Bot's Delivery Lab", subject: "maths", topic: "Geometry", grades: [6, 6], about: "Unfold a box, build its net and find the surface area.", url: IXL + "grade6/RectangularPrism.html" },
  { id: "angledet", title: "Angle Detective Lab", subject: "maths", topic: "Geometry", grades: [7, 7], about: "Solve complement and supplement word problems.", url: IXL + "grade7/angleLab.html" },
  { id: "anglejive", title: "Geometry Jive: Angles", subject: "maths", topic: "Geometry", grades: [7, 9], about: "Learn and practise angle pairs, measures and bisectors.", url: IXL + "geometry/Angle/angle.html" },
  { id: "anglelab", title: "Geometry Lab: Angles", subject: "maths", topic: "Geometry", grades: [9, 9], about: "Vocabulary, solving for x, constructions and proofs.", url: IXL + "geometry/Angles/index.html" },
  { id: "parallel", title: "Parallel Lines", subject: "maths", topic: "Geometry", grades: [8, 9], about: "Drag a line across two parallels, then chase the angles.", url: STUDIO + "math/geometry/parallel-lines" },
  { id: "transform", title: "Rigid Motion Rescue", subject: "maths", topic: "Geometry", grades: [8, 9], about: "Rotate, translate and dilate shapes to match the outline.", url: STUDIO + "math/geometry/cartoon-transformations" },
  { id: "congruent", title: "Triangle Quest", subject: "maths", topic: "Geometry", grades: [8, 9], about: "Study the congruence rules, then test yourself.", url: "https://congruent-triangles.vercel.app" },
  { id: "bisector", title: "Bridge Stabilizer", subject: "maths", topic: "Geometry", grades: [8, 10], about: "See a perpendicular from the centre bisect a chord.", url: FLIX + "phineasBridgeStabilizer.html" },
  { id: "bridge", title: "Bridge Engineering Challenge", subject: "maths", topic: "Geometry", grades: [8, 10], about: "Find chord distances with Pythagoras.", url: FLIX + "phineasBridgeChallange.html" },
  { id: "trig", title: "Tri-Fun-ometry Journey", subject: "maths", topic: "Geometry", grades: [9, 10], about: "A hands-on first look at right-angle trigonometry.", url: "https://tri-fun-ometry-journey.vercel.app" },
  { id: "frostforge", title: "Frost Forge", subject: "maths", topic: "Geometry", grades: [5, 9], about: "Snowflakes with endless edges, solid shapes and the golden ratio.", url: NIGHTS + "night10-frost-forge/" },
  { id: "rayzap", title: "Ray-Zap", subject: "maths", topic: "Geometry", grades: [6, 8], about: "Bounce a laser with mirrors, then find missing angles on lines and in triangles.", url: "/play/games/ray-zap/" },
  { id: "shapesafari", title: "Shape Safari", subject: "maths", topic: "Geometry", grades: [4, 6], about: "Mirror a pattern, split a multiplication and watch powers grow in 72 puzzles.", url: "/play/puzzle-quest/#book/safari" },
  { id: "cubekingdom", title: "Cube Kingdom", subject: "maths", topic: "Geometry", grades: [5, 8], about: "Take 3D buildings apart, jump across zero and balance equations.", url: "/play/puzzle-quest/#book/sky" },
  { id: "unbound", title: "Unbound: How Big Is Infinity?", subject: "maths", topic: "Sets and infinity", grades: [11, 12], about: "An animated lesson on subsets, power sets and why some infinities are bigger than others.", url: "/play/how-big-is-infinity/" },
  { id: "derivlab", title: "DerivLab", subject: "maths", topic: "Calculus", grades: [12, 12], about: "See rates of change, tangents, maxima and minima on moving graphs.", url: "/play/games/derivlab/" },
  { id: "centum", title: "Centum", subject: "maths", topic: "Class 12 exam practice", grades: [12, 12], about: "Tamil Nadu Class 12 maths from zero: 97 interactive stops, moving pictures, past questions by topic and a video for every topic.", url: "/play/centum-maths/" },

  // ---------- MATHS: coordinates ----------
  { id: "constellation", title: "Constellation Connect", subject: "maths", topic: "Coordinates", grades: [5, 7], about: "Plot points in order to draw a constellation.", url: FLIX + "connectTheDots.html" },
  { id: "taxi", title: "City Taxi", subject: "maths", topic: "Coordinates", grades: [5, 7], about: "Drive to each coordinate and drop passengers off.", url: FLIX + "taxiDriverChallenge.html" },
  { id: "battleship", title: "Coordinate Battleship", subject: "maths", topic: "Coordinates", grades: [5, 7], about: "Place your fleet and fire using (x, y) coordinates.", url: FLIX + "battleshipGrid.html", laptop: true },
  { id: "corner", title: "Missing Corner Mystery", subject: "maths", topic: "Coordinates", grades: [5, 7], about: "Three corners are given. Find the coordinates of the fourth.", url: FLIX + "missingCornerMystery.html" },
  { id: "mirror", title: "Mirror Mirror", subject: "maths", topic: "Coordinates", grades: [6, 8], about: "Reflect a shape across the axis, point by point.", url: FLIX + "treasureIslandHunt.html" },
  { id: "zombie", title: "Zombie Radar", subject: "maths", topic: "Coordinates", grades: [7, 9], about: "Spot the linear pattern and predict the next points.", url: FLIX + "zombieRadar.html" },
  { id: "synthcoords", title: "Synth-Wave Coordinate Lab", subject: "maths", topic: "Coordinates", grades: [5, 6], about: "Slide across, then lift up, and hear every point you plot.", url: "/play/games/synth-wave-coordinates/" },

  // ---------- MATHS: data ----------
  { id: "scatter", title: "Scatter Plot and Best-Fit Line", subject: "maths", topic: "Data and statistics", grades: [8, 9], about: "Read a trend, draw the line and predict a value.", url: IXL + "statistics/interpretScatterPlot.html" },
  { id: "scattercity", title: "Scatter City", subject: "maths", topic: "Data and statistics", grades: [8, 9], about: "Play with outliers and correlation.", url: IXL + "statistics/scatterplotInterpretOutlier.html" },
  { id: "statlab", title: "StatLab", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Balance a beam to find the mean, then explore median, mode, range and outliers.", url: "/play/games/statlab/" },
  { id: "chance", title: "Probability Academy", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Flip coins, roll dice, spin a wheel and draw marbles to see how chance works.", url: "/play/games/probability-academy/" },
  { id: "marblejar", title: "The Marble Jar", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Count the marbles and write each probability as a fraction.", url: "/play/games/marble-jar/" },
  { id: "fairground", title: "Fortune Fairground", subject: "maths", topic: "Data and statistics", grades: [6, 8], about: "Spin a crooked wheel, record what happens and find the relative frequency.", url: "/play/games/fortune-fairground/" },
  { id: "probuniverse", title: "Probability Universe", subject: "maths", topic: "Data and statistics", grades: [6, 8], about: "A visual lesson on outcomes, events and chance, with spinners to test.", url: "/play/games/probability-universe/" },
  { id: "outlier", title: "The Outlier Hunter", subject: "maths", topic: "Data and statistics", grades: [7, 9], about: "Remove the number that does not belong and watch the mean and median.", url: "/play/games/outlier-hunter/" },
  { id: "datadetective", title: "Data Detective", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Decide how data was collected, sort it by type and choose the right chart.", url: "/play/games/data-detective/" },
  { id: "monty", title: "Monty's Door Lab", subject: "maths", topic: "Data and statistics", grades: [7, 10], about: "Stick or switch? Play the famous three-door puzzle hundreds of times.", url: "/play/games/montys-door-lab/" },
  { id: "probpatrol", title: "Probability Patrol", subject: "maths", topic: "Data and statistics", grades: [7, 11], about: "Fifteen chapters on counting and chance, from dice to Pascal's triangle.", url: "/play/puzzle-quest/#book/orbit" },

  // ---------- MATHS: olympiad ----------
  { id: "shapeshift", title: "Shape Shift", subject: "maths", topic: "Olympiad and contests", grades: [5, 6], about: "Turn, flip, fold and stack shapes in 24 mini-games that end at Math Kangaroo level.", url: "/play/shape-shift/" },
  { id: "jmckit", title: "JMC Survival Kit", subject: "maths", topic: "Olympiad and contests", grades: [7, 8], about: "A grid-paths calculator and ten quick drills for the Junior Maths Challenge.", url: STUDIO + "jmc2024/index.html" },
  { id: "polygon", title: "The Polygon Problem", subject: "maths", topic: "Olympiad and contests", grades: [7, 9], about: "Work through a Junior Olympiad question on unit squares.", url: STUDIO + "jmc/polygon-sides" },
  { id: "backstage", title: "Backstage Shuffle", subject: "maths", topic: "Olympiad and contests", grades: [5, 9], about: "Count line-ups, handshakes and choices with a cast of puppets.", url: NIGHTS + "night08-backstage-shuffle/" },

  // ---------- LOGIC ----------
  { id: "braingym", title: "Brain Gym", subject: "logic", topic: "Logic puzzles", grades: [1, 2], about: "Odd one out, pattern trains, analogies and detective grids.", url: QUEST + "brain-gym/" },
  { id: "peak", title: "Puzzle Peak", subject: "logic", topic: "Logic puzzles", grades: [1, 2], about: "Number paths, sum pyramids, picture sudoku and magic lines.", url: QUEST + "puzzle-peak/" },
  { id: "wackylogic", title: "The Wacky Logic Quest", subject: "logic", topic: "Logic puzzles", grades: [2, 4], about: "Six island puzzles: patterns, hats, fibbing frogs, monster sorting, gears and a secret code.", url: "/play/games/wacky-logic-quest/" },
  { id: "towerriver", title: "Tower of Hanoi and River Crossing", subject: "logic", topic: "Logic puzzles", grades: [2, 10], about: "Move the tower in the fewest moves, then get the fox, goose and beans across.", url: "/play/tower-and-river/" },
  { id: "glim", title: "Glim and the Great Mix-Up", subject: "logic", topic: "Clues and deduction", grades: [1, 3], about: "Read the clues and work out who has which parcel.", url: QUESTS + "app1-mix-up/" },
  { id: "filmreel", title: "Glim's Film Reel", subject: "logic", topic: "Logic puzzles", grades: [1, 2], about: "Put the story pictures in order, then watch them play.", url: QUESTS + "junior1-film-reel/" },
  { id: "pon", title: "Pon and the Wobbly Islands", subject: "logic", topic: "Paths, loops and bridges", grades: [3, 6], about: "Learn six thinking moves and join every island.", url: QUESTS + "app3-bridges/" },
  { id: "lanterns", title: "Kage and the Thousand Lanterns", subject: "logic", topic: "Clues and deduction", grades: [5, 8], about: "Light a ninja town with Akari lantern puzzles.", url: QUESTS + "ninja1-lanterns/" },
  { id: "proofcourt", title: "The Proof Court", subject: "logic", topic: "Clues and deduction", grades: [5, 10], about: "Break false claims, catch patterns that lie and build a real proof.", url: NIGHTS + "night11-proof-court/" },
  { id: "railrush", title: "Rail Rush", subject: "logic", topic: "Paths, loops and bridges", grades: [3, 6], about: "Lay the track so every row and column total is right.", url: LAGOON + "play/tracks/0" },
  { id: "islands", title: "Island Bridges", subject: "logic", topic: "Paths, loops and bridges", grades: [2, 6], about: "Connect the numbered islands with planks.", url: LAGOON + "play/bridge/0" },
  { id: "meadow", title: "Meadow Loop", subject: "logic", topic: "Paths, loops and bridges", grades: [3, 7], about: "Draw one unbroken loop through every stone.", url: LAGOON + "play/loop/0" },
  { id: "powerloop", title: "Power Loop", subject: "logic", topic: "Paths, loops and bridges", grades: [1, 5], about: "Turn the pipes until the power runs all the way round.", url: LAGOON + "play/pipes/0" },
  { id: "minisudoku", title: "Mini Sudoku", subject: "logic", topic: "Number puzzles", grades: [1, 5], about: "Fill the grid with no repeats, from 4 by 4 to 6 by 6.", url: LAGOON + "play/sudoku/0" },
  { id: "gator", title: "Gator Grid", subject: "logic", topic: "Number puzzles", grades: [2, 6], about: "The gator's mouth always opens to the bigger number.", url: LAGOON + "play/gator/0" },
  { id: "cargo", title: "Cargo Sums", subject: "logic", topic: "Number puzzles", grades: [2, 5], about: "Swap the crates until every bridge total matches.", url: LAGOON + "play/cargo/0" },
  { id: "vault", title: "Secret Vault", subject: "logic", topic: "Clues and deduction", grades: [3, 7], about: "Combine the clues to crack a code of shapes.", url: LAGOON + "play/vault/0" },
  { id: "treasure", title: "Treasure Hunt", subject: "logic", topic: "Clues and deduction", grades: [3, 7], about: "Place one gem in every region, row and column.", url: LAGOON + "play/treasure/0" },
  { id: "sunmoon", title: "Sun and Moon", subject: "logic", topic: "Clues and deduction", grades: [2, 6], about: "Fill the sky without four in a line.", url: LAGOON + "play/eclipse/0" },
  { id: "logicdetectives", title: "Logic Detectives", subject: "logic", topic: "Clues and deduction", grades: [4, 6], about: "Count disguises, share evidence and put the suspects in order.", url: "/play/puzzle-quest/#book/detectives" },
  { id: "logictower", title: "The Logic Tower", subject: "logic", topic: "Clues and deduction", grades: [6, 10], about: "Mark what must be true, what cannot be and what nobody knows yet.", url: "/play/puzzle-quest/#book/tower" },
  { id: "monstersnack", title: "Monster Snack Mystery", subject: "logic", topic: "Clues and deduction", grades: [3, 4], about: "Use clue grids to solve twelve silly cases.", url: "/play/games/monster-snack-mystery/" },
  { id: "pixel", title: "Pixel Pictures", subject: "logic", topic: "Picture and planning puzzles", grades: [2, 6], about: "Use the number clues to paint a hidden picture.", url: LAGOON + "play/pixel/0" },
  { id: "pixelpop", title: "Pixel Pop Detective", subject: "logic", topic: "Picture and planning puzzles", grades: [2, 7], about: "32 nonogram pictures from 3 by 3 to 8 by 8, with hints that explain each move.", url: "/play/games/pixel-pop-detective/" },
  { id: "lights", title: "Light Switch", subject: "logic", topic: "Picture and planning puzzles", grades: [2, 7], about: "Each tap flips its neighbours. Turn on every light.", url: LAGOON + "play/lights/0" },
  { id: "target11", title: "Target 11 Clock", subject: "logic", topic: "Logic puzzles", grades: [3, 6], about: "Find every time whose digits add up to 11.", url: "https://eleven-dusky-five.vercel.app" },
  { id: "gizmo", title: "Gizmo Vault", subject: "logic", topic: "Logic puzzles", grades: [4, 7], about: "Open twelve locks with scales, rule machines and switches.", url: "/play/games/gizmo-vault/" },
  { id: "skypost", title: "Mochi's Sky-Post Express", subject: "logic", topic: "Logic puzzles", grades: [3, 6], about: "Sort parcels with AND, OR and NOT, then balance the clouds.", url: "/play/games/sky-post/" },
  { id: "puzzlequest", title: "Puzzle Quest", subject: "logic", topic: "Logic puzzles", grades: [4, 11], about: "Six puzzle books on one map: shapes, cubes, chance, detectives and logic.", url: "/play/puzzle-quest/" },
  { id: "puzzlecarnival", title: "Puzzle Carnival", subject: "logic", topic: "Logic puzzles", grades: [6, 11], about: "River crossings, water jugs, queens, magic squares and mazes: 360 classic puzzles.", url: "/play/puzzle-quest/#book/carnival" },
  { id: "logiclab", title: "Logic Lab", subject: "logic", topic: "Logic puzzles", grades: [5, 6], about: "Balance scales, follow rules and crack patterns in six acts.", url: "/play/games/logic-lab/" },
  { id: "f2l", title: "F2L Cube Guide", subject: "logic", topic: "Rubik's Cube", grades: [3, 12], about: "Answer simple questions to solve the first two layers.", url: "https://f2l-six.vercel.app" },

  // ---------- CODING: first steps ----------
  { id: "coocrew", title: "The Coo Crew", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Five first coding games run by a secret service of pigeons, for ages 5 to 8.", url: "/play/coo-crew/" },
  { id: "rooftoprun", title: "Rooftop Run", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Put arrow cards in order to hop a pigeon safely across the roofs.", url: "/play/coo-crew/app1-rooftop-run/" },
  { id: "secretpost", title: "Secret Post", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Crack picture, dice and wheel codes, then write a secret message.", url: "/play/coo-crew/app2-secret-post/" },
  { id: "loopfair", title: "Loop Fair", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Find the part that repeats and build loops that hang the flags.", url: "/play/coo-crew/app3-loop-fair/" },
  { id: "tubepost", title: "Tube Post", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Set if and else gates so every parcel rolls to the right house.", url: "/play/coo-crew/app4-tube-post/" },
  { id: "bugbakery", title: "Bug Bakery", subject: "coding", topic: "First steps in coding", grades: [1, 3], about: "Step through a cake recipe, find the bug and fix it.", url: "/play/coo-crew/app5-bug-bakery/" },
  { id: "codeislands", title: "CodeQuest Islands", subject: "coding", topic: "First steps in coding", grades: [1, 5], about: "144 puzzles on 24 islands: loops, codes, logic, stacks, variables and functions.", url: "/play/codequest-islands/" },
  { id: "algobot", title: "AlgoBot", subject: "coding", topic: "First steps in coding", grades: [5, 9], about: "Ten puzzles that mix code and maths: steer a robot with loops and ifs to make the target number.", url: "/play/games/algobot/" },
  { id: "codequest", title: "CodeQuest", subject: "coding", topic: "First steps in coding", grades: [2, 5], about: "Ten short levels on giving a computer instructions.", url: "https://code-quest-olive.vercel.app" },
  { id: "cinematic", title: "Cinematic Lessons", subject: "coding", topic: "First steps in coding", grades: [4, 8], about: "What is coding? Then build a web page piece by piece.", url: "https://demodemodemo-alpha.vercel.app" },
  { id: "adventure", title: "My Coding Adventure", subject: "coding", topic: "First steps in coding", grades: [4, 8], about: "Choose Python or web development for a first project.", url: "https://project-codingal.vercel.app" },
  { id: "comiccode", title: "Comic Coding Class", subject: "coding", topic: "First steps in coding", grades: [4, 8], about: "A comic slide lesson that starts the coding journey.", url: "https://demo-python58.vercel.app", laptop: true },
  { id: "starquest", title: "Pip's Starlight Steps", subject: "coding", topic: "First steps in coding", grades: [2, 6], about: "Plan a path with command tiles, then reuse steps in a spell.", url: "/play/games/starlight-steps/" },
  { id: "codeartist", title: "Code Artist Studio", subject: "coding", topic: "First steps in coding", grades: [4, 7], about: "Turn the artist through the right angle to draw with code.", url: "/play/games/code-artist-studio/" },
  { id: "scratchquest", title: "Scratch Quest", subject: "coding", topic: "Scratch", grades: [3, 7], about: "76 short Scratch activities: make music, race cars, build Pong and care for a pet.", url: "/play/scratch-quest/" },
  { id: "blockcomics", title: "Block Comics", subject: "coding", topic: "Scratch", grades: [3, 8], about: "Learn Scratch by building seven games with real blocks.", url: "/play/block-comics/", laptop: true },
  { id: "codekids", title: "CodeQuest Kids", subject: "coding", topic: "Web development", grades: [4, 12], about: "44 lessons on HTML, CSS and JavaScript, with an editor that checks your code.", url: "/play/codequest-kids/", laptop: true },
  { id: "cssposition", title: "CSS Position Lab", subject: "coding", topic: "Web development", grades: [7, 12], about: "Switch a box between static, relative, absolute, fixed and sticky.", url: "/play/games/css-position-lab/" },
  { id: "badgeforge", title: "Hero Badge Forge", subject: "coding", topic: "Web development", grades: [5, 9], about: "Style a superhero badge with colours, corners and shadows in CSS.", url: "/play/games/hero-badge-forge/" },

  // ---------- CODING: Python ----------
  { id: "sparky", title: "Sparky's Variable Playground", subject: "coding", topic: "Python", grades: [3, 6], about: "Store names and numbers in magic boxes.", url: IXL + "python/index.html" },
  { id: "funfair", title: "Python Funfair", subject: "coding", topic: "Python", grades: [3, 5], about: "Nine small games on print, variables, input and if.", url: "https://pythongrade3.vercel.app" },
  { id: "pyclass1", title: "Python Lab: Class 1", subject: "coding", topic: "Python", grades: [4, 8], about: "Print, variables and input, one step at a time.", url: IXL + "python/printVariableSimpleInput.html" },
  { id: "pyfirst", title: "Python First Class", subject: "coding", topic: "Python", grades: [4, 8], about: "Predict the output of short programs, from easy to hard.", url: IXL + "python/basicPython.html" },
  { id: "magicpy", title: "Magic Python Playground", subject: "coding", topic: "Python", grades: [4, 8], about: "Predict what each short program prints, from easy to hard.", url: IXL + "python/python-kids.html" },
  { id: "strings", title: "String Sorcerer", subject: "coding", topic: "Python", grades: [4, 8], about: "Ten spells that teach Python strings.", url: IXL + "python/String.html" },
  { id: "pyarcade", title: "Python Game Lab", subject: "coding", topic: "Python", grades: [4, 8], about: "Quick questions on variables, input, print and operators.", url: IXL + "python/pythonLabArcade.html" },
  { id: "pydrill", title: "Python Drill Questions", subject: "coding", topic: "Python", grades: [4, 8], about: "Guess the output, then check the console.", url: IXL + "python/drillLabBasics.html" },
  { id: "pythink", title: "Python Warm-Ups: THINK Mode", subject: "coding", topic: "Python", grades: [5, 9], about: "Predict first, then run the code in a real editor.", url: IXL + "python/variableInputPrint.html", laptop: true },
  { id: "pytyping", title: "Python Typing Practice", subject: "coding", topic: "Python", grades: [4, 12], about: "Type real programs line by line, build speed and accuracy, then run them.", url: "https://learnaiteachai.com/practice" },
  { id: "turtleloops", title: "Turtle Loops", subject: "coding", topic: "Python", grades: [3, 6], about: "Draw squares, stars and spirals with one Python loop. Slide the numbers or edit the code.", url: "/play/turtle-loops/" },
  { id: "loopquest", title: "Loop Quest", subject: "coding", topic: "Python", grades: [4, 8], about: "Build, trace and debug while loops with Loopy the robot.", url: "https://whileloop-iota.vercel.app" },
  { id: "jungle", title: "Python Jungle", subject: "coding", topic: "Python", grades: [4, 8], about: "Write real Python, run it and get it checked, from print to functions.", url: "https://python-jungle.vercel.app" },
  { id: "picnic", title: "Pip's Picnic", subject: "coding", topic: "Python", grades: [4, 8], about: "Pack a picnic with real Python: strings, lists, tuples and dictionaries.", url: "/play/pips-picnic/", laptop: true },
  { id: "noodle", title: "Use Your Noodle", subject: "coding", topic: "Python", grades: [5, 8], about: "Learn real Python in 16 chapters, from print to two games you build yourself.", url: "/play/noodle-python/", laptop: true },
  { id: "pyquest", title: "PyQuest", subject: "coding", topic: "Python", grades: [4, 9], about: "Build 12 real Python projects in small steps: dice, turtle art, a quiz, an alien blaster and more.", url: "/play/pyquest/", laptop: true },
  { id: "robochef", title: "Robo-Chef's Kitchen Arcade", subject: "coding", topic: "Python", grades: [4, 7], about: "A Python warm-up with no typing: print and input, if and else, range, then a full pizza shift.", url: "/play/games/robo-chef-kitchen/" },
  { id: "gatekeeper", title: "Gatekeeper Arcade", subject: "coding", topic: "Python", grades: [5, 8], about: "A while loop warm-up with no typing: 24 rounds on when a loop runs, stops or never ends.", url: "/play/games/gatekeeper-arcade/" },
  { id: "pybegin", title: "Python for Beginners", subject: "coding", topic: "Python", grades: [5, 9], about: "Short chapters, a playground, quizzes and projects.", url: "https://ashkampython.vercel.app" },
  { id: "pyinterview", title: "Python Interview Drills", subject: "coding", topic: "Python", grades: [10, 12], about: "Read the question, imagine the code, then reveal it.", url: IXL + "python/leetCodePlacement.html" },
  { id: "pyinterview2", title: "Python Drill Lab: Interview Edition", subject: "coding", topic: "Python", grades: [10, 12], about: "Choose a topic and difficulty, from lists to nested functions.", url: IXL + "python/pythonDrillLeetcode.html" },
  { id: "robopet", title: "Chomp's Robo-Pet Lab", subject: "coding", topic: "Python", grades: [5, 8], about: "Feed a hungry robot to see when a while loop stops.", url: "/play/games/robo-pet-lab/" },
  { id: "ifelif", title: "If, Elif, Boom!", subject: "coding", topic: "Python", grades: [5, 9], about: "Predict which branch of the code runs in ten silly movie scenes.", url: "/play/games/if-elif-boom/" },
  { id: "pylogic", title: "Py-Logic Arcade", subject: "coding", topic: "Python", grades: [6, 9], about: "Fix, order and indent Python decisions, up to FizzBuzz.", url: "/play/games/py-logic-arcade/" },
  { id: "looprunner", title: "Loop Runner", subject: "coding", topic: "Python", grades: [8, 11], about: "Break, continue, pass or return? Choose the right word in time.", url: "/play/games/loop-runner/" },
  { id: "copypaste", title: "The Copy-Paste Catastrophe", subject: "coding", topic: "Python", grades: [5, 8], about: "Swap copied lines for a for loop in four quick missions.", url: "/play/games/copy-paste-catastrophe/" },

  // ---------- CODING: computer science ----------
  { id: "ictlayout", title: "IGCSE ICT Layout Lab", subject: "coding", topic: "Computer science and algorithms", grades: [9, 10], about: "Three apps for Cambridge IGCSE ICT 0417, section 13: wrap text, build tables and set headers and footers.", url: "https://learnfun.in/apps/ict-layout" },
  { id: "algorithms", title: "Fundamentals of Algorithms", subject: "coding", topic: "Computer science and algorithms", grades: [9, 10], about: "AQA GCSE 3.1: flowcharts, pseudocode and trace tables.", url: "https://aqa-lac.vercel.app" },
  { id: "dsa", title: "DSA Wonderland", subject: "coding", topic: "Computer science and algorithms", grades: [9, 12], about: "Arrays, stacks, queues and Big-O explained simply.", url: "https://dsaintro.vercel.app" },
  { id: "second", title: "Second Largest Visualizer", subject: "coding", topic: "Computer science and algorithms", grades: [9, 12], about: "Step through the code and watch the pointers move.", url: "https://dsa-fun-second-largest.vercel.app" },
  { id: "incarray", title: "Increasing Array", subject: "coding", topic: "Computer science and algorithms", grades: [9, 12], about: "Step through a greedy algorithm and count its moves.", url: "/play/games/increasing-array/" },
  { id: "linkedlist", title: "Linked List Foundations", subject: "coding", topic: "Computer science and algorithms", grades: [10, 12], about: "Add, remove and follow nodes to see how a linked list works.", url: "/play/games/linked-list-foundations/", laptop: true },
  { id: "teachmachine", title: "Teach a Machine", subject: "coding", topic: "AI and machine learning", grades: [3, 8], about: "Label fruit, find a rule and test it. See what machine learning is, with no coding.", url: "https://learnaiteachai.com/learn/teach-a-machine" },
  { id: "hunch", title: "Hunch at Hotel Blip", subject: "coding", topic: "AI and machine learning", grades: [3, 7], about: "Teach a robot porter to guess who sleeps where. Eight hands-on rooms on how AI learns to decide.", url: "/play/hunch/" },
  { id: "tokenchopper", title: "Token Chopper", subject: "coding", topic: "AI and machine learning", grades: [4, 12], about: "Type a sentence and watch it split into the tokens a chatbot reads.", url: "https://learnaiteachai.com/learn/token-chopper" },
  { id: "computersee", title: "How Computers See", subject: "coding", topic: "AI and machine learning", grades: [4, 12], about: "Paint pixels and slide a filter over them to find the edges in a picture.", url: "https://learnaiteachai.com/learn/how-computers-see" },
  { id: "nextword", title: "Next Word Machine", subject: "coding", topic: "AI and machine learning", grades: [5, 12], about: "Count word pairs and build a tiny language model that writes sentences.", url: "https://learnaiteachai.com/learn/next-word-machine" },
  { id: "buildneuron", title: "Build a Neuron", subject: "coding", topic: "AI and machine learning", grades: [5, 12], about: "Move the weight and bias sliders, then watch a perceptron learn.", url: "https://learnaiteachai.com/learn/build-a-neuron" },
  { id: "wordmap", title: "Word Map", subject: "coding", topic: "AI and machine learning", grades: [6, 12], about: "Place words on a meaning map and find out why king − man + woman gives queen.", url: "https://learnaiteachai.com/learn/word-map" },
  { id: "lossvalley", title: "Loss Valley", subject: "coding", topic: "AI and machine learning", grades: [6, 12], about: "Roll a ball down a loss curve and tune the learning rate.", url: "https://learnaiteachai.com/learn/loss-valley" },
  { id: "aicourse", title: "AI Lab Curriculum", subject: "coding", topic: "AI and machine learning", grades: [7, 12], about: "61 lessons from first Python to machine learning, with quizzes and coding exercises.", url: "https://learnaiteachai.com/curriculum" },
  { id: "gradientquest", title: "Gradient Quest", subject: "coding", topic: "AI and machine learning", grades: [11, 12], about: "21 lessons on the maths behind AI, from vectors to attention. Drag, bend and test every idea.", url: "/play/gradient-quest/" },
  { id: "mlwarmup", title: "Machine Learning Warm-Up", subject: "coding", topic: "AI and machine learning", grades: [8, 12], about: "Separate signals, shrink the error and watch a computer learn.", url: "/play/games/machine-learning-warm-up/" },
  { id: "neuron", title: "Inside a Neuron", subject: "coding", topic: "AI and machine learning", grades: [10, 12], about: "Tilt a line to build AND and OR, then find out why XOR will not fit.", url: "/play/games/binary-neuron/" },

  // ---------- SCIENCE ----------
  { id: "density", title: "Matter and Density Test", subject: "science", topic: "Chemistry", grades: [6, 8], about: "A 70-mark unit test with hints and worked solutions.", url: "https://sajeevtestchemistrygrade8.vercel.app" },
  { id: "periodic", title: "Periodic Playground", subject: "science", topic: "Chemistry", grades: [11, 11], about: "NCERT Unit 3: blocks, periodic trends, flashcards and a quiz.", url: "https://class11science1.vercel.app" },
  { id: "atomexplorer", title: "Atom Explorer", subject: "science", topic: "Chemistry", grades: [6, 10], about: "Build a 3D atom of each element and count its protons, neutrons and electrons.", url: "/play/games/atom-explorer/", laptop: true },
  { id: "tellatom", title: "Tell Me Why: The Atom", subject: "science", topic: "Chemistry", grades: [8, 10], about: "What atoms are made of, then a quiz on isotopes and ions.", url: "/play/games/tell-me-why-the-atom/" },
  { id: "physics", title: "What Is Physics?", subject: "science", topic: "Physics", grades: [6, 9], about: "Swipe through gravity and motion demos.", url: "https://physics-blush.vercel.app" },
  { id: "static", title: "Static Shock", subject: "science", topic: "Physics", grades: [6, 9], about: "Rub materials, move electrons and work out the net charge.", url: FLIX + "static-shock.html" },
  { id: "current", title: "Inside an Electric Current", subject: "science", topic: "Physics", grades: [7, 10], about: "Change voltage and resistance, and see electrons drift through a wire.", url: "/play/games/electric-current/" },
  { id: "tractor", title: "Tractor Torque Lab", subject: "science", topic: "Physics", grades: [8, 11], about: "Find out how gears swap speed for turning force, then drive a tractor through mud.", url: "/play/games/tractor-torque-lab/" },
  { id: "projectile", title: "Projectile Lab", subject: "science", topic: "Physics", grades: [9, 11], about: "Hit the target by changing speed, angle, mass and gravity.", url: "/play/games/projectile-lab/" },
  { id: "eventhorizon", title: "Event Horizon", subject: "science", topic: "Physics", grades: [6, 12], about: "Orbit a black hole in 3D and compare three real giants.", url: "/play/event-horizon/", laptop: true },

  // ---------- ENGLISH ----------
  { id: "spellbeat", title: "Spellbeat", subject: "english", topic: "Spelling and phonics", grades: [1, 5], about: "Hear, build and write words in 60 spelling sessions with a DJ cat.", url: "/play/spellbeat/" },
  { id: "sentencedirector", title: "Sentence Director", subject: "english", topic: "Grammar", grades: [2, 5], about: "Build a sentence, then watch it act itself out in the past, present or future.", url: "/play/sentence-director/" },
  { id: "tensetimeline", title: "Tense Timeline", subject: "english", topic: "Grammar", grades: [6, 12], about: "See five English tenses on a timeline, then pick the right one in six cases.", url: "/play/tense-timeline/" },
  { id: "campreading", title: "Camp Five Reading", subject: "english", topic: "Reading and writing", grades: [5, 5], about: "29 lessons on stories, nonfiction, poems, grammar, writing and research, with hints.", url: "/play/camp-five/#trail/fiction" },
  { id: "inkworld", title: "Ink World", subject: "english", topic: "Vocabulary", grades: [4, 10], about: "Learn 504 words to paint a comic-book city back to life.", url: "/play/ink-world/" },
  { id: "storyisland", title: "Story Island", subject: "english", topic: "Public speaking", grades: [2, 2], about: "Read a short story aloud, learn a new word, then tell your own tale with Pip the fox.", url: "/play/story-island/" },
  { id: "yaks", title: "Talk of the Yaks", subject: "english", topic: "Public speaking", grades: [5, 10], about: "Place a silence in a line, wake a hall of yaks, then say it aloud. Learn the power of a pause.", url: "/play/talk-of-the-yaks/" },
  { id: "pitchcity", title: "Pitch City", subject: "english", topic: "Public speaking", grades: [8, 8], about: "Pitch an idea out loud, answer a tough question and explain a trade-off.", url: "/play/pitch-city/" },
  { id: "swarquest", title: "SwarQuest", subject: "hindi", topic: "Hindi", grades: [1, 4], about: "Hear, see and build the Hindi vowels, one sound a day.", url: "/play/games/swarquest/" },

  // ---------- CHESS ----------
  { id: "endgame", title: "Chess Endgame Trainer", subject: "chess", topic: "Chess", grades: [3, 12], about: "Queen, rook and other basic checkmates on a live board.", url: IXL + "chess/endgameTrainer.html" },
  { id: "bishops", title: "Two Bishops Mate", subject: "chess", topic: "Chess", grades: [5, 12], about: "Push the king to the corner and finish the game.", url: IXL + "chess/bishopEndgame.html" },
  { id: "chessbuddies", title: "Chess Buddies", subject: "chess", topic: "Chess", grades: [1, 4], about: "Meet each piece and learn its moves in 180 small activities.", url: LAGOON + "play/chess/0" },
  { id: "chessbeats", title: "Chess Beats", subject: "chess", topic: "Chess", grades: [4, 12], about: "36 musical puzzles on knight forks, rook pins and checkmate, then a boss battle.", url: "/play/chess-beats/" },
  { id: "chessmatch", title: "Chess Against the Computer", subject: "chess", topic: "Chess", grades: [1, 8], about: "Play a full game. Choose a gentle buddy or a challenge.", url: LAGOON + "match" },
  { id: "royalgiggle", title: "Royal Giggle Kingdom", subject: "chess", topic: "Chess", grades: [1, 4], about: "Fifteen tiny chess puzzles, from rook dashes to checkmate.", url: "/play/games/royal-giggle-kingdom/" },

  // ---------- TYPING ----------
  { id: "typingfun", title: "Kids Typing Fun", subject: "typing", topic: "Typing", grades: [1, 4], about: "Short typing lessons that start with a single key.", url: "https://typingapp-pied.vercel.app", laptop: true },
  { id: "bubbles", title: "Bubble Typing", subject: "typing", topic: "Typing", grades: [2, 6], about: "Type each letter to pop its bubble.", url: "https://bubbletyping.vercel.app", laptop: true },
];
