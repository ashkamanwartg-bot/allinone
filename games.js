// Games chosen from the Gemini collection (2,486 games in one file on this computer). sync-games.mjs copies only these.
// from: the game's number in the collection. fix: [exact text, new text] repairs, each of which must be found exactly once unless it starts with "all:".
// Every question and answer in these was read before it was chosen. Leave out anything that names a child or uses someone else's characters.
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
export const GAMES = [
  // ---------- science ----------
  { from: 400, id: "atomexplorer", slug: "atom-explorer", title: "Atom Explorer", subject: "science", topic: "Chemistry", grades: [6, 10], about: "Build a 3D atom of each element and count its protons, neutrons and electrons.", laptop: true },
  { from: 917, id: "tellatom", slug: "tell-me-why-the-atom", title: "Tell Me Why: The Atom", subject: "science", topic: "Chemistry", grades: [8, 10], about: "What atoms are made of, then a quiz on isotopes and ions.",
    fix: [["children:\"IIT-JEE Foundations\"", "children:\"LearnFun\""], ["Interactive IIT-JEE Foundation", "Interactive chemistry"], [" IIT-JEE Insight", " Think deeper"], ["IIT-JEE Foundation: An ion", "Challenge: An ion"], ["Your IIT-JEE Foundation is rock", "Your foundation is rock"]] },
  { from: 403, id: "current", slug: "electric-current", title: "Inside an Electric Current", subject: "science", topic: "Physics", grades: [7, 10], about: "Change voltage and resistance, and see electrons drift through a wire." },
  { from: 903, id: "tractor", slug: "tractor-torque-lab", title: "Tractor Torque Lab", subject: "science", topic: "Physics", grades: [8, 11], about: "Find out how gears swap speed for turning force, then drive a tractor through mud.",
    fix: [["Welcome to the IIT-JEE Foundation Physics", "Welcome to the LearnFun Physics"], ["Level 4: IIT-JEE Foundation Challeng", "Level 4: Challeng"], [" IIT-JEE here we come!", ""], ["children:\"IIT-JEE Foundation\"", "children:\"LearnFun\""]] },
  { from: 1120, id: "projectile", slug: "projectile-lab", title: "Projectile Lab", subject: "science", topic: "Physics", grades: [9, 11], about: "Hit the target by changing speed, angle, mass and gravity." },

  // ---------- statistics and probability ----------
  { from: 227, id: "statlab", slug: "statlab", title: "StatLab", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Balance a beam to find the mean, then explore median, mode, range and outliers." },
  { from: 2409, id: "chance", slug: "probability-academy", title: "Probability Academy", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Flip coins, roll dice, spin a wheel and draw marbles to see how chance works.", fix: [["all:Toon Probability Academy", "Probability Academy"]] },
  { from: 2684, id: "marblejar", slug: "marble-jar", title: "The Marble Jar", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Count the marbles and write each probability as a fraction.",
    fix: [["userN === correct.n && userD === correct.d", "userD > 0 && userN * correct.d === userD * correct.n"]] },   // 1/3 is as right as 4/12
  { from: 384, id: "fairground", slug: "fortune-fairground", title: "Fortune Fairground", subject: "maths", topic: "Data and statistics", grades: [6, 8], about: "Spin a crooked wheel, record what happens and find the relative frequency." },
  { from: 383, id: "probuniverse", slug: "probability-universe", title: "Probability Universe", subject: "maths", topic: "Data and statistics", grades: [6, 8], about: "A visual lesson on outcomes, events and chance, with spinners to test." },
  { from: 2285, id: "outlier", slug: "outlier-hunter", title: "The Outlier Hunter", subject: "maths", topic: "Data and statistics", grades: [7, 9], about: "Remove the number that does not belong and watch the mean and median.", fix: [["reading absolute zero", "reading 0 degrees"]] },
  { from: 2288, id: "datadetective", slug: "data-detective", title: "Data Detective", subject: "maths", topic: "Data and statistics", grades: [5, 8], about: "Decide how data was collected, sort it by type and choose the right chart." },

  // ---------- decimals ----------
  { from: 36, id: "decimallab", slug: "decimal-lab", title: "Decimal Lab", subject: "maths", topic: "Decimals", grades: [5, 6], about: "Break wholes into tenths and hundredths to divide a decimal fairly.",
    fix: [["enVision Grade 5 • Topic 6-3 Visual", "Grade 5 • Visual"], ["enVision 6-3 concept", "main idea"], ["all:The flagship Topic 6-3 puzzle! ", ""], ["all:Topic 6-5 Preview! ", ""]] },
  { from: 294, id: "captaincent", slug: "captain-cent", title: "Captain Cent", subject: "maths", topic: "Decimals", grades: [6, 7], about: "Twelve comic missions that link percentages, fractions and decimals.", fix: [["all:IB MYP ", ""]] },
  { from: 355, id: "powersten", slug: "powers-of-10", title: "Powers of 10 Machine", subject: "maths", topic: "Decimals", grades: [5, 7], about: "Multiply and divide by 10, 100 and 1,000, and watch the digits shift.",
    fix: [["Big Ideas Math • Grade 5", "Grade 5"], ["($10^1, 10^2, 10^3$)", "(10¹, 10², 10³)"], ["all:$10^1$", "10¹"], ["all:$10^2$", "10²"], ["all:$10^3$", "10³"]] },
  { from: 1212, id: "decrypter", slug: "decimal-decrypter", title: "Decimal Decrypter", subject: "maths", topic: "Decimals", grades: [5, 7], about: "Turn 20 fractions into decimals in three steps." },
  { from: 2774, id: "decimalarcade", slug: "decimal-arcade", title: "Decimal Arcade", subject: "maths", topic: "Decimals", grades: [4, 6], about: "Make the target number with ones, tenths and hundredths." },
  { from: 1169, id: "overlord", slug: "decimal-overlord", title: "Decimal Overlord", subject: "maths", topic: "Decimals", grades: [6, 8], about: "Fifteen quick challenges on rounding, comparing and calculating." },

  // ---------- percentages and ratio ----------
  { from: 292, id: "maestro", slug: "maestro-ratio", title: "Maestro Ratio", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Mix, scale and share musical orbs to learn ratios and unit rates.", fix: [["all:IB MYP • ", ""], ["all:IB MYP ", ""]] },
  { from: 2783, id: "ratiomaster", slug: "ratio-master", title: "Ratio Master", subject: "maths", topic: "Percentages and ratio", grades: [6, 7], about: "From counting beads to word problems, with bar models and number lines.",
    fix: [["N(s)===N(r.answer)", "((a,b)=>{const q=x=>{const m=/^(\\d+)([:/])(\\d+)$/.exec(N(x));return m?m[2]+m[1]/m[3]:null};return N(a)===N(b)||q(a)!==null&&q(a)===q(b)})(s,r.answer)"]] },   // 3:1 is as right as 15:5
  { from: 900, id: "percentdojo", slug: "percent-dojo", title: "Percent Dojo", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Paint grids and fill tanks, then solve tax and discount problems.",
    fix: [["children:\"IIT-JEE Breakdown:\"", "children:\"How it works:\""], ["IIT-JEE CYBER DOJO", "PERCENT DOJO"], ["As your IIT-JEE guide, we", "We"], ["Dannon yogurt", "A pot of yogurt"],
      ["https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js", "../lib/gsap.js"], ["https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.3/howler.min.js", "../lib/howler.js"], ["https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js", "../lib/katex.js"], ["https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css", "data:text/css,"],
      ["https://www.transparenttextures.com/patterns/stardust.png", "data:,"], ["https://www.transparenttextures.com/patterns/cubes.png", "data:,"], ["sounds", SILENCE]], libs: ["gsap", "howler", "katex", "katexstyle"] },
  { from: 2188, id: "percentcity", slug: "percent-city", title: "Percent City", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Thirteen kinds of question, from coloured grids to sale prices.",
    fix: [["const l=[1,1,3,1,2,3,4][t(0,6)],B=[2,4,4,5,5,5,5][t(0,6)],R=l/B*100;", "const z=t(0,6),l=[1,1,3,1,2,3,4][z],B=[2,4,4,5,5,5,5][z],R=Math.round(l/B*100);"], ["R+\"%\",R/10+\"%\",B/l*100+\"%\",R+10+\"%\"", "R+\"%\",R/10+\"%\",R/2+\"%\",R+10+\"%\""],
      ["const l=t(1,99);return{type:\"text\",question:`Convert 0.${l} to a percent.`", "const l=t(11,99);return{type:\"text\",question:`Convert ${l/100} to a percent.`"], ["\"0.\"+l+\"%\"", "l/100+\"%\""],
      [",F=i=>{const t=(a,m)=>Math.floor(Math.random()*(m-a+1))+a", ",F=i=>{const X=F0(i);if(!X||!X.options)return X;const R=v=>typeof v===\"number\"?Math.round(v*1e6)/1e6:String(v).replace(/\\d+\\.\\d{2,}/g,m=>/^\\$/.test(v)?m:String(Math.round(m*10)/10));X.correct=R(X.correct);X.options=[...new Set(X.options.map(R))];for(let k=1;X.type!==\"compare\"&&X.options.length<4;k++){const w=typeof X.correct===\"number\"?R(X.correct+3*k):X.correct.replace(/[\\d.]+/,d=>R(+d+3*k));X.options.includes(w)||X.options.push(w)}return X},F0=i=>{const t=(a,m)=>Math.floor(Math.random()*(m-a+1))+a"],   // no option shown twice, and no 33.33333333333333%
      ["const a=t(5,95);return{type:\"grid\"", "let a=t(5,95);a===50&&(a=52);return{type:\"grid\""]] },
  { from: 2236, id: "powerup", slug: "percentage-power-up", title: "Percentage Power-Up", subject: "maths", topic: "Percentages and ratio", grades: [5, 7], about: "Fill a 100-square to see a percentage as a fraction and a decimal, then go shopping.", fix: [["all:Toon", "Power "]] },
  { from: 1067, id: "alchemist", slug: "alchemists-ratio", title: "The Alchemist's Ratio", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Scale potion recipes up and down, including fractions and decimals.", fix: [["IIT-JEE Foundation: Grade 7", "Grade 7"]] },
  { from: 2253, id: "barbuilder", slug: "ratio-bar-builder", title: "Ratio Bar Builder", subject: "maths", topic: "Percentages and ratio", grades: [6, 8], about: "Draw the bar model with blocks, then use it to share an amount in a ratio." },

  // ---------- the newest and strongest ----------
  { from: 28, id: "foundry", slug: "base-10-foundry", title: "Lumi's Base-10 Foundry", subject: "maths", topic: "Number sense", grades: [2, 3], about: "Fuse crystals into tens and hundreds, then build the number in each recipe." },
  { from: 84, id: "floatdive", slug: "float-and-dive", title: "Float and Dive", subject: "maths", topic: "Number sense", grades: [6, 7], about: "Move Bloop above and below sea level to learn negative numbers." },
  { from: 118, id: "timesquest", slug: "times-quest", title: "Times Quest", subject: "maths", topic: "Multiplying and dividing", grades: [2, 5], about: "Build arrays, find missing factors and fix a robot's mistakes." },
  { from: 10, id: "orchard", slug: "starlight-orchard", title: "Lumi's Starlight Orchard", subject: "maths", topic: "Multiplying and dividing", grades: [4, 6], about: "Count big groups fast by circling, slicing and doubling, not one by one." },
  { from: 54, id: "blueprint", slug: "blueprint-slicer", title: "Blueprint Slicer", subject: "maths", topic: "Multiplying and dividing", grades: [5, 6], about: "Slice a floor plan into friendly rooms to do long division." },
  { from: 8, id: "gumslicer", slug: "infinite-gum-slicer", title: "The Infinite Gum Slicer", subject: "maths", topic: "Fractions", grades: [4, 6], about: "Keep cutting a strip in half. Will it ever reach zero?" },
  { from: 86, id: "bakery", slug: "beat-slice-bakery", title: "Beat-Slice Bakery", subject: "maths", topic: "Fractions", grades: [3, 5], about: "Slice waffles and pies into equal amounts to make equivalent fractions." },
  { from: 4, id: "shrinklab", slug: "shrink-lab", title: "Shrink Lab", subject: "maths", topic: "Decimals", grades: [5, 6], about: "Slide digits along a place value chart to divide by 10, 100 and 1,000." },
  { from: 38, id: "shieldlab", slug: "inequality-shield-lab", title: "Inequality Shield Lab", subject: "maths", topic: "Algebra", grades: [8, 10], about: "See why the sign flips, then draw solutions on a number line." },
  { from: 39, id: "expdimension", slug: "exponent-dimension", title: "Exponent Dimension", subject: "maths", topic: "Algebra", grades: [7, 9], about: "Stack and slice 3D blocks to see the rules for powers, down to negative ones." },
  { from: 53, id: "xray", slug: "systems-x-ray", title: "Systems X-Ray", subject: "maths", topic: "Algebra", grades: [8, 10], about: "One answer, none or endless? Slide two lines and find out." },
  { from: 148, id: "rayzap", slug: "ray-zap", title: "Ray-Zap", subject: "maths", topic: "Geometry", grades: [6, 8], about: "Bounce a laser with mirrors, then find missing angles on lines and in triangles." },
  { from: 14, id: "monty", slug: "montys-door-lab", title: "Monty's Door Lab", subject: "maths", topic: "Data and statistics", grades: [7, 10], about: "Stick or switch? Play the famous three-door puzzle hundreds of times." },
  { from: 87, id: "gizmo", slug: "gizmo-vault", title: "Gizmo Vault", subject: "logic", topic: "Logic puzzles", grades: [4, 7], about: "Open twelve locks with scales, rule machines and switches." },
  { from: 103, id: "skypost", slug: "sky-post", title: "Mochi's Sky-Post Express", subject: "logic", topic: "Logic puzzles", grades: [3, 6], about: "Sort parcels with AND, OR and NOT, then balance the clouds." },
  { from: 107, id: "starquest", slug: "starlight-steps", title: "Pip's Starlight Steps", subject: "coding", topic: "First steps in coding", grades: [2, 6], about: "Plan a path with command tiles, then reuse steps in a spell.", fix: [["all:Pip's Starlight Logic Quest", "Pip's Starlight Steps"]] },
  { from: 18, id: "robopet", slug: "robo-pet-lab", title: "Chomp's Robo-Pet Lab", subject: "coding", topic: "Python", grades: [5, 8], about: "Feed a hungry robot to see when a while loop stops." },
  { from: 279, id: "ifelif", slug: "if-elif-boom", title: "If, Elif, Boom!", subject: "coding", topic: "Python", grades: [5, 9], about: "Predict which branch of the code runs in ten silly movie scenes.", fix: [["all:Linguini", "Noodle"]] },
  { from: 280, id: "pylogic", slug: "py-logic-arcade", title: "Py-Logic Arcade", subject: "coding", topic: "Python", grades: [6, 9], about: "Fix, order and indent Python decisions, up to FizzBuzz." },
  { from: 321, id: "looprunner", slug: "loop-runner", title: "Loop Runner", subject: "coding", topic: "Python", grades: [8, 11], about: "Break, continue, pass or return? Choose the right word in time." }
];
