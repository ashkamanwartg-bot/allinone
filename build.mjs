/* Builds the whole site into dist/. Vercel runs this on every push.
   On your computer:  npm start   (builds, then opens http://localhost:5188) */
import vm from "node:vm";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { COURSE, LESSONS } from "./codequest/search.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(ROOT, "dist");
globalThis.window = {};
for (const f of ["site.js", "apps.js", "videos.js", "courses.js", "guides.js", "game-pages.js", "src/cards.js", "src/skills.js", "play/sky-islands/curriculum.js", "play/sky-islands/questions.js", "play/sky-islands/q-number.js", "play/sky-islands/q-world.js"]) (0, eval)(fs.readFileSync(path.join(ROOT, f), "utf8"));
const { SITE, APPS, COURSES, GUIDES, GUIDES_UPDATED, SKILLS, SKY, SKYQ, LF, VIDEOS, GAME_PAGES } = window, { SUBJECTS, esc, slug, plural, gradeText, cards, groups, topicsOf, learned } = LF;

const lessons = JSON.parse(fs.readFileSync(path.join(ROOT, "codequest/lessons.json"), "utf8")).map(l => {
  if (!LESSONS[l.id]) throw new Error(`codequest/search.js: lesson ${l.id} needs an address, a question and an answer`);
  const [s, q, a] = LESSONS[l.id];
  return { ...l, q, a, path: `${COURSE.path}${s}/` };
});
if (new Set(lessons.map(l => l.path)).size !== lessons.length) throw new Error("codequest/search.js: two lessons have the same address");

const host = process.env.SITE_URL || SITE.address;
const BASE = (host.startsWith("http") ? host : "https://" + host).replace(/\/$/, "");

// ---------- check the catalogue before publishing it ----------
const ids = new Set();
for (const a of APPS) {
  const bad = !/^[a-z0-9]+$/.test(a.id || "") ? "needs a simple id" : ids.has(a.id) ? "uses an id twice" : !SUBJECTS[a.subject] ? "has an unknown subject"
    : !(a.grades?.[0] >= 1 && a.grades[1] <= 12 && a.grades[0] <= a.grades[1]) ? "has wrong grades" : !/^(https:\/\/|\/play\/)/.test(a.url || "") ? "needs an https link or a /play/ folder"
    : a.url.startsWith("/play/") && !fs.existsSync(path.join(ROOT, a.url.split("#")[0], "index.html")) ? "points to a folder that is missing from play/. Run sync-apps.mjs"
    : !a.title || !a.topic || !a.about ? "is missing a title, topic or about line" : "";
  if (bad) throw new Error(`apps.js: "${a.title || a.id}" ${bad}`);
  ids.add(a.id);
}

const tier = n => n >= 40 ? 2 : n >= 20 ? 1 : 0;
for (const c of COURSES) {
  const p = SITE.prices[c.level], lost = c.apps.filter(id => !ids.has(id));
  if (!p) throw new Error(`courses.js: "${c.name}" has an unknown level`);
  if (lost.length) throw new Error(`courses.js: "${c.name}" lists apps that do not exist: ${lost}`);
  Object.assign(c, { path: `/classes/${c.slug}/`, group1: p.group[tier(c.classes)], one1: p.one[tier(c.classes)], span: Math.round(c.classes / c.perWeek) });
}
for (const id of SKILLS.all) for (const app of SKILLS.info(id).apps) if (!ids.has(app)) throw new Error(`src/skills.js: "${id}" lists an app that does not exist: ${app}`);
const rupees = n => "₹" + n.toLocaleString("en-IN");
const money = n => `<span class="money" data-inr="${n}">${rupees(n)}</span>`;

// ---------- which pages exist ----------
const inGrade = g => APPS.filter(a => a.grades[0] <= g && g <= a.grades[1]);
const span = apps => gradeText([Math.min(...apps.map(a => a.grades[0])), Math.max(...apps.map(a => a.grades[1]))]);
const span12 = apps => span(apps).replace("All grades", "Grades 1–12");
const ranked = ids => APPS.filter(a => ids.includes(a.id));   // the same order as every other page: best first
const and = list => list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " and " + list.at(-1);

// A page title in capitals, with the grades it suits: "Fraction Games: Free for Grades 3 to 6"
const freeTitle = (h1, apps) => `${h1.replace(/\b[a-z][a-z]*/g, (w, i) => i && /^(and|for|in|of|the|to)$/.test(w) ? w : w[0].toUpperCase() + w.slice(1))}: Free for ${span12(apps).replace("–", " to ")}`;
const TOPICS = {
  "Warm-ups and mixed practice": ["maths-warm-ups", "Maths warm-up games", "Start a class or a study session with five to fifteen minutes of mixed maths. Choose a grade, beat the timer and find out which skills need more practice."],
  "Number sense": ["number-sense", "Number sense games", "See how numbers are built before working with them: flash dots, friends of ten, place value blocks, and counters that make negative numbers easy to picture."],
  "Abacus": ["abacus", "Online abacus practice", "Move the beads on screen, read the number, then make your own. These apps take a beginner from counting to first additions on a soroban."],
  "Adding, subtracting and measuring": ["addition-subtraction", "Addition and subtraction games", "Hop along a ruler, add money and repair a wall with subtraction. Each game ties the sum to something a child can see and move."],
  "Multiplying and dividing": ["multiplication-division", "Multiplication and division games", "Learn the 1 to 20 times tables, build equal groups, share things out, and work through long division one step at a time.", "Multiplication Tables 1 to 20, with Free Games"],
  "Factors and primes": ["factors-primes", "Factors, primes, HCF and LCM games", "Group dots to find factors, sweep out multiples to leave the primes, and sort prime factors to find the HCF and LCM."],
  "Fractions": ["fractions", "Fraction games", "Slice, hop, match and hang fractions on a line. Children see what the numbers mean before they learn to find equivalent fractions, simplify and add."],
  "Decimals": ["decimals", "Decimal games", "See what a decimal is really made of. Break wholes into tenths and hundredths, slide digits along a place value chart, and turn fractions into decimals.", "Decimal Games: Free Online Practice for Grades 4 to 8"],
  "Percentages and ratio": ["percentages-ratio", "Percentage and ratio games", "Fill grids and tanks, mix potions and build bar models. These games show what a percentage or a ratio means before asking for an answer.", "Percentage and Ratio Games: Free for Grades 5 to 8"],
  "Patterns": ["patterns", "Number pattern games", "Build a pattern, hear it play, then predict bead 100 without counting. Made for Grade 5 and 6, and useful practice for Math Kangaroo."],
  "Algebra": ["algebra", "Algebra games and practice", "Balance a scale and solve equations step by step, from the first unknown to inequalities and functions."],
  "Geometry": ["geometry", "Geometry games and labs", "Build with cubes, drag angles and test circle theorems by moving the points. Covers shapes, angles, congruence, transformations and first trigonometry."],
  "Coordinates": ["coordinates", "Coordinate grid games", "Drive a taxi, find a missing corner and reflect a shape using (x, y) coordinates. Good practice before straight-line graphs."],
  "Data and statistics": ["statistics", "Data and statistics apps", "Make charts, read scatter plots and see what one outlier does to a trend."],
  "First steps in coding": ["learn-coding", "Coding for beginners", "No experience needed. Give a computer its first instructions, find out what code is, and build a first project."],
  "Scratch": ["learn-scratch", "Learn Scratch by making games", "Start with 76 short activities, from a letter that spins to a virtual pet. Then build fifteen bigger games, step by step. Free Scratch courses for ages 8 to 13.", "Learn Scratch Free: 76 Activities and 15 Games for Kids"],
  "Roblox Studio": ["learn-roblox-studio", "Learn Roblox Studio by making games", "Stop only playing and start making. 45 short, free lessons go from a first block to a full obstacle course, with Luau code explained in plain words.", "Learn Roblox Studio Free: 45 Lessons for Kids"],
  "Python": ["python", "Python for kids and teens", "Type real Python in the browser: print, variables, strings, loops and functions, with practice from first class to interview level."],
  "Web development": ["html-css-javascript", "HTML, CSS and JavaScript for kids", `Learn to build websites, free. ${lessons.length} lessons go from a first heading to games, a to-do app and a portfolio. Read a lesson here, then write the code in an editor that checks it.`,
    `HTML, CSS & JavaScript for Kids: ${lessons.length} Free Lessons`],
  "Computer science and algorithms": ["computer-science", "Computer science and algorithms", "Watch algorithms run step by step: trace tables, flowcharts, sliding windows and Big-O, for GCSE and for first interviews."]
};
Object.assign(TOPICS, {
  "Data and statistics": ["statistics", "Statistics and probability games", "Balance a beam to find the mean, hunt for the number that does not belong, spin crooked wheels and draw marbles from a jar.", "Statistics and Probability Games: Free for Grades 5 to 10"],
  "Physics": ["physics", "Physics games and simulations", "Launch, drive and wire things up. Change one thing at a time and see what happens to speed, force and electric current.", "Physics Games and Simulations: Free for Grades 6 to 11"],
  "Chemistry": ["chemistry", "Chemistry games and labs", "Build atoms in 3D, explore the periodic table and test yourself on protons, neutrons and electrons.", "Chemistry Games and Atom Labs: Free for Grades 6 to 10"]
});
// What the Math Quest apps for Grades 5, 7 and 8 cover, shown on those grade pages
const QUESTS = {"5":["16 Grade 5 maths topics in Math Quest 5",["Place value and powers of ten","Adding and subtracting decimals","Multiplying whole numbers","Multiplying decimals","Dividing whole numbers","Dividing decimals","Adding and subtracting fractions","Multiplying fractions","Dividing with unit fractions","Converting measurements","Volume","Brackets and expressions","Number patterns","Plotting points","Fraction line plots","Sorting 2D shapes"]],
  "7":["16 Grade 7 maths topics in Math Quest 7",["Slope as a rate","Proportions","Percent change","Positive and negative numbers","Evaluating expressions","Equivalent expressions","Linear equations","Inequalities","Rearranging formulas","Linear graphs and tables","Function notation","Comparing two plans","Scale drawings","Circles","Samples and estimates","Compound probability"]],
  "8":["22 Algebra 1 topics in Math Quest 8",["Equations with x on both sides","Linear inequalities","Functions and domain","Arithmetic sequences","Slope and intercept","Systems of equations","Systems of inequalities","Exponent laws","Exponential growth and decay","Multiplying polynomials","Factoring trinomials","Zero product property","Completing the square","Quadratic formula","Vertex form","Graphing from zeros","Scatter plots","Mean and median","Conditional probability","Simplifying radicals","Pythagorean theorem","Volume formulas"]]};
const quest = g => `<section class="topic help"><h2>${QUESTS[g][0]}</h2><p>Every topic is a small world with something to move. Children predict, watch an example, practise 12 questions and make a puzzle for a friend.</p><ul class="ticks cols">${QUESTS[g][1].map(t => `<li>${t}</li>`).join("")}</ul><p class="note">Most of the topics follow public course outlines from Montgomery Township, New Jersey for Grade ${g}, and suit other schools too. LearnFun made this app on its own. The school district is not connected with it and has not endorsed it.</p><p class="actions"><a class="btn big ink" href="/play/math-quest-${g}/" data-app="mathquest${g}">Play Math Quest ${g}</a></p></section>`;

// The word lists on the English pages come from the apps themselves
const within = (file, from, re, n) => { const t = fs.readFileSync(path.join(ROOT, "play", file), "utf8"), i = from ? t.indexOf(from) : 0, all = [...t.slice(i, i + 60000).matchAll(re)].slice(0, n); if (i < 0 || all.length !== n) throw new Error(`play/${file}: expected ${n} entries, found ${all.length}. Update build.mjs.`); return all.map(m => m.slice(1)); };
const SPELL = within("spellbeat/index.html", "[[`Short A Sound Lab`", /\[`([^`]*)`,`([^`]*)`,`([^`]*)`,`([^`]*)`\]/g, 60);
const SPELL_UNITS = within("spellbeat/index.html", "[`Short vowels`,", /`([^`]*)`/g, 12).map(u => u[0]);
// The reading trails of Camp Five, read from the app so that this list stays right
const CAMP = [...["reading", "language"].map(f => fs.readFileSync(path.join(ROOT, `play/camp-five/${f}.js`), "utf8")).join("\n").matchAll(/\nT\("(\w+)","([^"]+)"|\nL\("([^"]+)"/g)].reduce((a, [, id, name, t]) => { if (id) a.push([name, [], id]); else a.at(-1)[1].push([a.at(-1)[2] + "-" + (a.at(-1)[1].length + 1), t]); return a; }, []);
if (CAMP.length !== 8 || CAMP.flatMap(c => c[1]).length !== 29) throw new Error("play/camp-five: expected 29 reading lessons on 8 trails");
const INK = ["spell", "works", "play", "wide"].flatMap(f => fs.readFileSync(path.join(ROOT, `play/ink-world/js/words-${f}.js`), "utf8").split(/\bI\.add\(\{/).slice(1).map(t => ({ topic: /topic: '((?:[^'\\]|\\.)*)'/.exec(t)[1], words: [...t.matchAll(/^([^|\n`{}]+)\|[a-z]+\|([^|\n]+)\|/gm)].map(m => [m[1].trim(), m[2].trim()]) })));
if (INK.length !== 21 || INK.some(p => p.words.length !== 24)) throw new Error("play/ink-world: expected 21 places of 24 words, found " + INK.map(p => p.words.length));
Object.assign(TOPICS, {
  "Spelling and phonics": ["spelling", "Spelling and phonics games", "Say the sounds, build the word, then write it. Sixty short sessions go from cat to because, and every word can be played aloud.", "Spelling and Phonics Games, with 60 Free Word Lists"],
  "Reading and writing": ["reading", "Reading and writing lessons", "Find clues in a story, prove an answer with a quotation, compare two articles, then plan and check your own writing. Made for Grade 5.", "Grade 5 Reading and Writing: 29 Free Lessons"],
  "Grammar": ["grammar", "Grammar games for kids and teens", "Build sentences from word tiles and see what each part does. Older students can see tenses on a timeline, then choose the right one.", "English Grammar Games: Sentences and Tenses, Free"],
  "Vocabulary": ["vocabulary", "Vocabulary games for ages 9 to 16", "Learn 504 words by using them: sort them, build them, spot the odd one out and put them in your own writing.", "Vocabulary Games for Ages 9 to 16: 504 Words, Free"],
  "Public speaking": ["public-speaking", "Public speaking games for kids", "Read aloud, then speak for 15 to 60 seconds at a time. Younger children tell stories with a fox. Ages 10 to 15 learn when to pause, and older students pitch an idea and answer a tough question.", "Public Speaking Games for Kids: Free, for Ages 7 to 15"]
});
const crumbVideos = t => ({ "Warm-ups and mixed practice": "Maths videos", "Class 12 exam practice": "Class 12 maths videos" })[t] || t + " videos";
// A short lesson under the games on some topic pages: a table, a worked example and a common mistake
const facts = ([head, ...rows]) => `<div class="scroll"><table class="facts-table"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const lesson = parts => parts.map(([h, body]) => `<section class="topic help"><h2>${h}</h2>${body.map(b => Array.isArray(b) ? facts(b) : `<p>${b}</p>`).join("")}</section>`).join("");
const HELP = {
  "Multiplying and dividing": lesson([
    ["Multiplication tables from 1 to 20", ["Read along a row: the 7 row gives 7, 14, 21 and so on, up to 7 × 10. To learn them one at a time, open <a href=\"/play/numo/\" data-app=\"numo\">Numo</a>.", [["Table", ...Array.from({ length: 10 }, (_, i) => "×&nbsp;" + (i + 1))], ...Array.from({ length: 20 }, (_, r) => [String(r + 1), ...Array.from({ length: 10 }, (_, i) => String((r + 1) * (i + 1)))])]]],
    ["Which table should my child learn first?", ["Start with 2, 5 and 10, then 4 and 3, then 9, 6, 8 and 7. Each new table has fewer new facts, because 3 × 7 and 7 × 3 are the same. <a href=\"/parents/learn-times-tables/\">See the pattern in each table</a>."]],
    ["How do I work out tables from 11 to 20?", ["Split the number into 10 and the rest. For 14 × 6, do 10 × 6 = 60 and 4 × 6 = 24, then add them: 60 + 24 = <b>84</b>."]],
    ["How does multiplying help with dividing?", ["Every fact gives two divisions. If 6 × 8 = 48, then 48 ÷ 6 = 8 and 48 ÷ 8 = 6. When a child is stuck on 48 ÷ 6, ask: six times what makes 48?"]]]),
  "Percentages and ratio": lesson([
    ["Percentages worth knowing by heart", ["Percent means out of 100. These six cover most everyday sums.", [["Fraction", "Decimal", "Percentage"], ["1/2", "0.5", "50%"], ["1/4", "0.25", "25%"], ["3/4", "0.75", "75%"], ["1/5", "0.2", "20%"], ["1/10", "0.1", "10%"], ["1/100", "0.01", "1%"]]]],
    ["How do I find a percentage of a number?", ["Start with 10%, which is the number divided by 10, and build from there. To find 15% of 80: 10% is 8, and 5% is half of that, 4. So 15% is 8 + 4 = <b>12</b>."]],
    ["How do I share an amount in a ratio?", ["Add the parts, find one part, then multiply. To share 40 in the ratio 3 : 5, there are 3 + 5 = 8 parts. One part is 40 ÷ 8 = 5, so the shares are 3 × 5 = <b>15</b> and 5 × 5 = <b>25</b>. Check that 15 + 25 = 40."]],
    ["A mistake to watch for", ["20% off and then another 10% off is not 30% off. A price of 100 drops to 80, and 10% of 80 is 8, so it ends at 72. That is 28% off."]]]),
  "Decimals": lesson([
    ["What does each digit mean?", ["In 3.47, each place is ten times smaller than the one to its left.", [["Digit", "Place", "Worth"], ["3", "ones", "3"], ["4", "tenths", "0.4"], ["7", "hundredths", "0.07"]]]],
    ["Which is bigger, 0.5 or 0.45?", ["Give both the same number of digits: 0.50 and 0.45. Now it is 50 hundredths against 45 hundredths, so <b>0.5</b> is bigger. A longer decimal is not always a larger one."]],
    ["How do I divide by 10, 100 or 1,000?", ["Every digit moves right, once for each zero. 64 ÷ 10 = 6.4, 64 ÷ 100 = 0.64 and 64 ÷ 1,000 = 0.064. To multiply, the digits move left."]],
    ["How do I turn a fraction into a decimal?", ["Make the bottom number 100 if you can. 3/20 = 15/100 = <b>0.15</b>. If that does not work, divide the top by the bottom."]]]),
  "Data and statistics": lesson([
    ["Mean, median, mode and range", ["All four for the numbers 2, 3, 3, 5 and 12.", [["Name", "How to find it", "Answer"], ["Mean", "Add them all, then divide by how many: 25 ÷ 5", "5"], ["Median", "The middle number when they are in order", "3"], ["Mode", "The number that appears most", "3"], ["Range", "The largest take away the smallest: 12 − 2", "10"]]]],
    ["Which average should I use?", ["One very large or very small number pulls the mean towards it but hardly moves the median. In the list above, 12 lifts the mean to 5, though most of the numbers are smaller. For house prices or pay, the median often gives a fairer picture."]],
    ["How do I work out a probability?", ["Divide the number of ways you can win by the number of things that could happen, if all are equally likely. A jar has 3 red marbles out of 12, so the chance of red is 3/12, or <b>1/4</b>. The chance of not red is 9/12, or 3/4."]],
    ["A mistake to watch for", ["A fair coin has no memory. After three heads in a row, the chance of heads next time is still 1/2."]]]),
  "Physics": lesson([
    ["Formulas behind these games", [[["To find", "Use", "Example"], ["Speed", "distance ÷ time", "100 m in 20 s is 5 m/s"], ["Turning force (torque)", "force × distance from the pivot", "100 N at 2 m is 200 Nm"], ["Current", "voltage ÷ resistance", "12 V across 6 Ω is 2 A"], ["Weight", "mass × gravity", "10 kg on Earth is about 98 N"]]]],
    ["Why does a low gear pull harder?", ["A gear can trade speed for turning force. If a gear makes the wheel turn four times slower, it can turn with four times the force, apart from what is lost to friction."]],
    ["Do heavy things fly less far?", ["Not if air resistance is ignored. Thrown at the same speed and angle, a light ball and a heavy ball land in the same place. Try it in Projectile Lab."]]]),
  "Chemistry": lesson([
    ["What is inside an atom?", ["The nucleus holds protons and neutrons. Electrons move around it. The number of protons decides which element it is.", [["Element", "Protons", "Neutrons (most common form)", "Electrons"], ["Hydrogen", "1", "0", "1"], ["Carbon", "6", "6", "6"], ["Oxygen", "8", "8", "8"], ["Sodium", "11", "12", "11"]]]],
    ["What is the difference between an isotope and an ion?", ["Isotopes of an element have different numbers of <b>neutrons</b>, like carbon-12 and carbon-14. An ion has gained or lost <b>electrons</b>, so it has a charge. Sodium loses one electron to become Na⁺."]]]),
  "Scratch": lesson([
    ["76 Scratch activities, in order", ["These are the ten chapters of <a href=\"/play/scratch-quest/\" data-app=\"scratchquest\">Scratch Quest</a>. Each activity takes a few minutes and works on a phone, tablet or laptop. Finished projects can be saved and opened in Scratch.", [["Chapter", "Activities", "What children learn"],
      ["Animate Your Name", "7", "Clicking a sprite, turning, loops and position"], ["Make Music", "8", "Doing things in order, beats, pitch and speed"], ["Race to the Finish", "7", "Using keys, and moving to an exact place"], ["Hide and Seek", "7", "Showing, hiding, random places and keeping score"], ["Create a Story", "9", "Speech, changing scenes and sending messages"],
      ["Dress Up Game", "7", "Costumes and colour effects"], ["Pong Game", "8", "Direction, bouncing and scoring with if"], ["Let's Dance", "8", "Repeating a set of moves"], ["Catch Game", "7", "Sensing a touch while two things move"], ["Virtual Pet", "8", "Variables, messages and conditions"]],
      "The chapter themes follow the Scratch Team's Coding Cards. The activities and pictures are our own, and LearnFun is not connected with Scratch."]],
    ["Seven bigger games to build", ["<a href=\"/play/block-comics/\" data-app=\"blockcomics\">Block Comics</a> has seven chapters, each one a game: they include a maze, moon basketball, a brick breaker and a platform game. Children use sequences, loops, events, conditions, variables and clones along the way. It needs a laptop."]],
    ["What age is Scratch for?", ["Ages 8 to 13 suit these courses. Children join blocks instead of typing, so they can think about the game and not about spelling. When typing feels easy, <a href=\"/python/\">Python</a> is a good next step."]],
    ["Want a teacher?", ["Our live <a href=\"/classes/scratch-coding/\">Scratch classes</a> are for ages 7 to 11, one to one or in a small group. <a href=\"/parents/scratch-or-python/\">Scratch or Python: which first?</a>"]]]),
  "Roblox Studio": lesson([
    ["45 Roblox Studio lessons, in order", ["These are the nine units of <a href=\"/play/blocksmith/\" data-app=\"blocksmith\">Blocksmith</a>. Each unit has five lessons of 8 to 18 minutes. A lesson has one idea, three steps to try in Roblox Studio and one question.", [["Unit", "What children make or learn"],
      ["Studio basics", "Set up Roblox Studio, move the camera, place a block, test it and save"], ["Build a world", "A bridge, a tree, a glass wall, a grassy hill and a ramp"], ["Code with Luau", "Print, variables, if, loops and functions"], ["Game mechanics", "Touch pads, scores for each player and coins to collect"], ["Screens and controls", "A live score, a hint button and a screen that fits a phone"],
      ["Multiplayer and data", "What the server does, messages, high scores and testing with two players"], ["Effects and animation", "Light, sparkles, a glowing sign, sound and a waving character"], ["Sky Steps project", "A full obstacle course with a checkpoint, a reset floor and a finish"], ["Test and share safely", "Finding bugs, fair testing, backups and private publishing"]],
      "The lessons, code and pictures are our own. LearnFun is not connected with Roblox."]],
    ["What do we need?", ["A Windows PC or a Mac with Roblox Studio, which is free from Roblox, and a Roblox account. Please set these up together. Studio does not run on a phone or tablet, but the seven Luau challenges in the Code lab run in any browser."]],
    ["What age is Roblox Studio for?", ["These lessons suit ages 10 to 14. Children type real code, so it helps if they have tried <a href=\"/learn-scratch/\">Scratch</a> first."]],
    ["Is it safe?", ["The course keeps every game private. No spending, chat or public sharing is needed. The videos are on YouTube and load only when someone presses play, so check them with your child."]],
    ["Want a teacher?", ["Our live <a href=\"/classes/game-development/\">game making classes</a> are for ages 9 and up, one to one or in a small group."]]])
};
Object.assign(HELP, {
  "Spelling and phonics": lesson([
    ["Four spelling rules worth teaching first", [[["Rule", "Example"], ["Silent e makes the vowel say its name", "cap → cape, kit → kite"], ["Short vowel then one consonant: double it before -ing", "run → running, stop → stopping"], ["Ends in silent e: drop it before -ing", "make → making, ride → riding"], ["Consonant then y: change y to i before -es", "baby → babies, city → cities"]], "English breaks its own rules now and then, so treat these as a good first guess and check the word."]],
    ["How do I practise spelling at home?", ["Say the word. Ask your child to tap each sound, then write a letter or letter team for each tap. Cover it and write it again from memory. Ten words a few times a week is plenty.", "If a word goes wrong, find the one sound that slipped. In <i>trane</i> for <i>train</i> only the long a is wrong, and the rest deserves praise."]],
    ["When should I ask for help?", ["If reading or writing stays very hard after steady practice, talk to your child's school. They can check what support would help."]]])
    + `<section class="topic help"><h2>60 spelling word lists, by sound</h2><p>These are the lists used in <a href="/play/spellbeat/" data-app="spellbeat">Spellbeat</a>, in teaching order. Use them for dictation too.</p>${SPELL_UNITS.map((u, i) => `<h3>${i + 1}. ${esc(u)}</h3>` + facts([["Session", "Words", "Sentence to write"], ...SPELL.slice(i * 5, i * 5 + 5).map(([n, , w, s]) => [esc(n), esc(w.includes("|") ? w.split("|").join(", ") : w.split(" ").join(", ")), esc(s.split("|")[0])])])).join("")}</section>`,
  "Reading and writing": lesson([
    ["How do I answer a “prove it” question?", ["Make a claim, then copy the exact words that show it and put them in quotation marks. Last, say how the words prove your claim.", "<b>Claim:</b> Dad may be scared too. <b>Proof:</b> “His hand trembled as he poured the tea.” <b>Because:</b> people often shake when they are nervous."]],
    ["What is the difference between a topic and a theme?", ["A topic is a word or two, like <i>friendship</i>. A theme is a full idea about it that you could use in your own life, like <i>sharing can bring joy to both people</i>."]],
    ["What goes in a summary?", ["The main problem, what people did about it and how it ended, in your own words. Leave out small details and your opinion."]],
    ["How do I check my own writing?", [[["Read it for", "Ask yourself"], ["Ideas", "Will my reader understand? What is missing?"], ["Order", "Does each part lead to the next?"], ["Sentences", "Can I join two short ones or cut a long one?"], ["Spelling and commas", "Which words am I unsure about?"]], "Check ideas first and spelling last."]]])
    + `<section class="topic help"><h2>What Camp Five Reading teaches</h2><p>There are 29 lessons on 8 trails. Tap one to open it.</p>${facts([["Trail", "Lessons"], ...CAMP.map(([n, l]) => [n, l.map(([id, t]) => `<a href="/play/camp-five/#learn/${id}">${esc(t)}</a>`).join(", ")])])}</section>`,
  "Grammar": lesson([
    ["What are the parts of a sentence?", [[["Part", "What it does", "Example"], ["Noun", "Names a person, place or thing", "the <b>dragon</b>"], ["Adjective", "Describes a noun", "the <b>tiny</b> dragon"], ["Verb", "Says what happens", "the dragon <b>spun</b>"], ["Adverb", "Can say how it happens", "the dragon spun <b>slowly</b>"]], "The <b>subject</b> is who or what the sentence is about. The <b>predicate</b> is the rest. In <i>The tiny dragon spun slowly</i>, the subject is <i>The tiny dragon</i>."]],
    ["Five tenses, with examples", [[["Tense", "Form", "Example", "When to use it"], ["Past simple", "verb + -ed, or irregular", "She lost her keys on Tuesday.", "It finished at a known time"], ["Present perfect", "have or has + past participle", "She has lost her keys.", "It matters now"], ["Past continuous", "was or were + -ing", "I was reading when the lights went out.", "It was in progress"], ["Past perfect", "had + past participle", "The train had left when we arrived.", "It came before another past event"], ["Future perfect", "will have + past participle", "I will have finished by Friday.", "It will be done before a future time"]]]],
    ["A mistake to watch for", ["Do not use the present perfect with a finished time. Say <i>I saw her yesterday</i>, not <i>I have seen her yesterday</i>. Use it with <i>since</i> instead: <i>I have lived here since 2018</i>."]]]),
  "Vocabulary": lesson([
    ["How do I learn a new word so it stays?", ["Meet it, use it, then meet it again later. Say what it means in your own words, put it in a sentence about your own day, and test yourself after a day and again after a week."]],
    ["What is the difference between a synonym and an antonym?", ["Synonyms mean nearly the same thing, like <i>big</i> and <i>large</i>. Antonyms are opposites, like <i>big</i> and <i>small</i>."]]])
    + `<section class="topic help"><h2>What Ink World teaches</h2><p>There are 21 places in <a href="/play/ink-world/" data-app="inkworld">Ink World</a>, each with 24 words at three levels. Here is an easy, a medium and a hard word from each.</p>${facts([["Topic", "Easy", "Medium", "Hard"], ...INK.map(p => [esc(p.topic), ...[0, 8, 16].map(i => `<b>${esc(p.words[i][0])}</b>: ${esc(p.words[i][1])}`)])])}</section>`
});
Object.assign(TOPICS, {
  "Calculus": ["calculus", "Calculus labs you can move", "Drag a point along a curve, watch the slope change and find where it is zero. Made for Class 12 and first-year students.", "Calculus Games: Derivatives, Maxima and Minima, Free"],
  "Class 12 exam practice": ["tamil-nadu-class-12-maths", "Tamil Nadu Class 12 maths practice", "All 12 chapters of the state board maths book, in English. Start from zero with short interactive stops, follow each written answer with a moving picture, then practise past questions by chapter and topic.", "Tamil Nadu Class 12 Maths: Free Exam Practice, All 12 Chapters"],
  "AI and machine learning": ["ai-for-kids", "AI and machine learning for students", "See how a computer learns from examples. Move a line, shrink the error and find out what one artificial neuron can and cannot do.", "AI and Machine Learning Games for Students, Free"]
});
Object.assign(HELP, {
  "Calculus": lesson([
    ["What does a derivative tell you?", ["It is the slope of a curve at one point, or how fast something is changing at that moment. These are the ones to know first.", [["Function", "Derivative", "At x = 2"], ["x²", "2x", "4"], ["x³", "3x²", "12"], ["5x", "5", "5"], ["7", "0", "0"]]]],
    ["How do I find a maximum or a minimum?", ["Find where the derivative is 0, then check the second derivative. For x² − 6x + 10, the derivative is 2x − 6, which is 0 at x = 3. The second derivative is 2. It is positive, so x = 3 gives a <b>minimum</b>, and the value there is 1."]],
    ["The open box problem", ["Cut a square of side x from each corner of an 18 cm by 18 cm sheet and fold up the sides. The volume is x(18 − 2x)². It is largest at x = <b>3 cm</b>, where the box holds 432 cm³. You can test it in DerivLab."]],
    ["A mistake to watch for", ["A derivative of 0 does not always mean a peak or a valley. The curve x³ is flat at 0, yet it keeps rising on both sides."]]]),
  "Class 12 exam practice": lesson([
    ["How is the Tamil Nadu Class 12 maths paper set?", ["The public exam papers from 2023 to 2026 have 90 marks. Students get 3 hours to write, after 15 minutes to read the paper.", [["Part", "Questions", "Marks"], ["I", "20 one-mark questions, answer all", "20"], ["II", "10 two-mark questions, answer 7. The last one is compulsory", "14"], ["III", "10 three-mark questions, answer 7. The last one is compulsory", "21"], ["IV", "7 five-mark questions, each with a choice of two", "35"]]]],
    ["Which chapters are in each volume?", [[["Volume 1", "Volume 2"], ["1. Applications of Matrices and Determinants", "7. Applications of Differential Calculus"], ["2. Complex Numbers", "8. Differentials and Partial Derivatives"], ["3. Theory of Equations", "9. Applications of Integration"], ["4. Inverse Trigonometric Functions", "10. Ordinary Differential Equations"], ["5. Two Dimensional Analytical Geometry-II", "11. Probability Distributions"], ["6. Applications of Vector Algebra", "12. Discrete Mathematics"]]]],
    ["How should I practise a 5-mark answer?", ["Write it on paper with the book closed. Then compare it line by line with a full answer, and tick only the lines you really wrote. Try the same question again after a day, and again after a week."]],
    ["Is this the official marking key?", ["No. The step marks in Centum are LearnFun's suggestion, made to help you practise. LearnFun is not connected with the Tamil Nadu government. For exam dates and official notices, see <a href=\"https://dge.tn.gov.in\" rel=\"noopener\">dge.tn.gov.in</a>."]]]),
  "AI and machine learning": lesson([
    ["Words you will meet", [[["Word", "What it means"], ["Model", "A rule with numbers in it that the computer can change"], ["Weight", "How much one input matters"], ["Loss", "One number for how wrong the model is"], ["Learning rate", "How big a step it takes when it corrects itself"]]]],
    ["How does a computer learn?", ["It makes a guess, measures how wrong the guess is, changes its numbers a little and tries again. If the steps are too big, it jumps past the best answer. If they are too small, it takes a very long time."]],
    ["Why can one neuron not do XOR?", ["One neuron draws one straight line. XOR is true for (0, 1) and (1, 0) but false for (0, 0) and (1, 1), and no single line puts the first pair on one side and the second pair on the other. Two or more layers of neurons can do it."]],
    ["Want a teacher?", ["We teach AI in <a href=\"/classes/coding-for-kids/\">live coding classes</a>, for ages 11 and up."]]]),
  hindi: lesson([
    ["The Hindi vowels (स्वर)", ["Each vowel has a letter, used at the start of a word, and a sign called a matra, used after a consonant.", [["Letter", "Sound", "Matra on क", "Example"], ["अ", "a, as in about", "क", "अनार (anaar), pomegranate"], ["आ", "aa, as in father", "का", "आम (aam), mango"], ["इ", "i, as in sit", "कि", "इमली (imli), tamarind"], ["ई", "ee, as in see", "की", "ईख (eekh), sugarcane"], ["उ", "u, as in put", "कु", "उल्लू (ulloo), owl"], ["ऊ", "oo, as in moon", "कू", "ऊन (oon), wool"], ["ऋ", "ri", "कृ", "ऋषि (rishi), sage"], ["ए", "ay, as in day", "के", "एक (ek), one"], ["ऐ", "ai, close to the a in cat", "कै", "ऐनक (ainak), glasses"], ["ओ", "o, as in go", "को", "ओस (os), dew"], ["औ", "au, close to the aw in saw", "कौ", "औरत (aurat), woman"]]]],
    ["Where should a beginner start?", ["Start with short and long pairs, because they sound alike: अ and आ, इ and ई, उ and ऊ. Say both, stretch the long one, then choose a picture for each. SwarQuest teaches these six."]],
    ["A mistake to watch for", ["The sign for इ is written before its consonant but spoken after it. कि is said <i>ki</i>, not <i>ik</i>."]]])
});
const SUBJECT_INFO = {
  maths: ["Maths games and apps", "From first counting to algebra and trigonometry. Every app gives the student something to move, build or test, then asks questions about it."],
  coding: ["Coding apps for kids and teens", "Start with what a computer does, write real Python in the browser, build websites with HTML, CSS and JavaScript, then watch algorithms run line by line."],
  logic: ["Logic puzzles for kids", "Clue grids, odd one out, number paths and picture sudoku. Short puzzles that train careful thinking."],
  science: ["Science apps", "Read a measuring cylinder, move electrons and explore the periodic table."],
  english: ["English games for kids", "Learn to spell by ear, then grow a bigger vocabulary. Children hear, build and use every word, and nothing needs a sign-up."],
  hindi: ["Hindi games for kids", "Hear a sound, find its letter and build a word. Made for children who are starting to read Hindi, with help in English."],
  chess: ["Chess endgame practice", "Learn the checkmates every player needs, on a board that answers back."],
  typing: ["Typing games for kids", "Learn where each finger goes, one key at a time, then pop bubbles at speed."]
};

// How each topic reads inside a sentence
const IN_WORDS = { "Adding, subtracting and measuring": "addition", "Multiplying and dividing": "multiplication", "Factors and primes": "factors", "Data and statistics": "statistics", "Olympiad and contests": "Olympiad problems" };

const pages = [], NJ5 = "/montgomery-nj-grade-5-math/";
// Year 1 maths: what parents in the UK and Australia search for. Maths Cove's own list of games says what each one practises.
const COVE = [...fs.readFileSync(path.join(ROOT, "play/maths-cove/games.js"), "utf8").matchAll(/\[(['"])(.+?)\1,(['"])(.+?)\3,['"][0-9a-f]{6}['"]\]/g)].map(m => [m[2], m[4]]);
if (COVE.length !== 20) throw new Error(`play/maths-cove/games.js: expected 20 games, found ${COVE.length}. Update build.mjs.`);
for (let g = 1; g <= 12; g++) {
  const apps = inGrade(g), topics = topicsOf(apps.filter(a => a.subject === "maths" && a.topic !== "Warm-ups and mixed practice")).map(t => IN_WORDS[t] || t.toLowerCase()).slice(0, 5);
  const others = Object.keys(SUBJECTS).filter(s => s !== "maths" && apps.some(a => a.subject === s)).map(s => s === "english" || s === "hindi" ? SUBJECTS[s] : SUBJECTS[s].toLowerCase());
  pages.push({
    path: `/grade-${g}/`, crumb: `Grade ${g}`, grade: g, apps, tone: g < 3 ? "green" : g < 6 ? "yellow" : g < 9 ? "blue" : "purple",
    h1: `Grade ${g} learning apps`, title: `Grade ${g} Maths & Coding Games: ${apps.length} Free Apps | LearnFun`,
    intro: `${plural(apps.length)} for Grade ${g}, free to play in the browser. ${topics.length ? `Maths covers ${and(topics)}. ` : ""}You will also find ${and(others)}.`,
    body: (g === 1 ? `<aside class="nudge"><p><b>Start here:</b> Sky Islands has ${SKY.SKILLS.length} Year 1 maths skills at Easy, Medium and Hard, with puzzles and a teacher's view.</p><a class="btn ink" href="/year-1-maths/">See the skills</a></aside>` : g === 5 ? `<aside class="nudge"><p><b>In Montgomery, New Jersey?</b> See free math games for each Grade 5 unit, in the order your school teaches them.</p><a class="btn ink" href="${NJ5}">See the units</a></aside>` : "") + groups(apps, { mixed: true, pages: Object.fromEntries(Object.entries(TOPICS).map(([t, [s]]) => [t, `/${s}/`])) }) + (g === 6 ? `<section class="topic help"><h2>Nine Grade 6 maths topics in Math Quest</h2><p>Each world starts with a story and something to move. Then children predict, watch an example, practise 12 questions and make a puzzle for a friend. The topics suit Grade 6 and IB MYP Year 1.</p>${facts([["World", "Topic", "What your child does"], ["Pizza Panic", "Equivalent fractions", "Cuts a pizza in new ways and keeps the same share"], ["Lift Off", "Positive and negative numbers", "Rides a lift above and below zero"], ["Juice Jam", "Equivalent ratios", "Makes more juice with the same taste"], ["Power Paws", "Percentages", "Charges batteries of different sizes"], ["Tile Trouble", "Area", "Stretches a rectangle by whole columns"], ["Heavy Metal", "Equations", "Balances a scale to find the hidden weight"], ["Mirror Mix", "Reflection", "Moves a point across a mirror line"], ["Stack Attack", "Mean", "Levels stacks to see the average"], ["Spin City", "Probability", "Changes a wheel, then spins it"]])}<p class="note">Math Quest is made by LearnFun. It is not connected with or endorsed by the IB, and schools teach these topics in different orders.</p><p class="actions"><a class="btn big ink" href="/play/math-quest/" data-app="mathquest">Play Math Quest</a></p></section>` : "") + (g in QUESTS ? quest(g) : "")
  });
}
// Year 1 maths: the skills inside Sky Islands. Each topic and each skill has its own page further down.
const SKY_PATH = "/year-1-maths/";
const skyLink = s => `${SKY_PATH}${s.slug}/`;
const skyCurriculum = t => t.codes.length ? `Australian Curriculum v9.0: ${t.codes.join(", ")}.` : "Extension: these go beyond the Year 1 curriculum.";
const SKY_CREDIT = `<p class="note">Curriculum content descriptions © Australian Curriculum, Assessment and Reporting Authority (ACARA), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. ACARA does not endorse this site. Some states, including New South Wales, publish their own syllabus.</p>`;
{
  const apps = ["skyislands", "cove", "safari", "pip"].map(id => APPS.find(a => a.id === id));
  pages.push({
    path: SKY_PATH, crumb: "Year 1 maths", parent: ["Maths", "/maths/"], subject: "maths", apps, tone: "blue",
    links: [["Grade 1 apps", "/grade-1/"], ["Year 1 maths games", "/year-1-maths-games/"], ["Grade 1 maths check", "/maths-check/?grade=1"], ["Class 1 and 2 classes", "/classes/class-1-2-maths/"]],
    h1: "Year 1 maths: skills, games and puzzles", title: "Year 1 Maths (Australian Curriculum): Free Skills & Games | LearnFun",
    intro: `Free Year 1 (Grade 1) maths that follows the Australian Curriculum: ${SKY.SKILLS.length} hands-on skills at Easy, Medium and Hard, ${SKY.PUZZLES.length} kinds of logic puzzle, printable worksheets and a teacher's dashboard.`,
    body: `<p class="actions"><a class="btn big ink" href="/play/sky-islands/" data-app="skyislands">Play Sky Islands</a><a class="btn big" href="/play/sky-islands/#/teacher">For teachers</a></p>
${SKY.ISLANDS.map(t => `<section class="topic"><h2>${t.letter}. <a href="${skyLink(t)}">${esc(t.name)}</a></h2><p class="note">${esc(skyCurriculum(t))}</p><ul class="ticks">${SKY.SKILLS.filter(s => s.island === t.id).map(s => `<li>${s.code} <a href="${skyLink(s)}">${esc(s.name)}</a>: ${esc(s.goal)}</li>`).join("")}</ul></section>`).join("\n")}
<section class="topic"><h2>Logic and olympiad puzzles</h2><ul class="ticks">${SKY.PUZZLES.map(p => `<li><b>${esc(p.name)}.</b> ${esc(p.about)}</li>`).join("")}<li><b>Big challenge.</b> Twelve original contest-style questions for 3, 4 and 5 points.</li></ul></section>
<section class="topic"><h2>Every kind of learner</h2><ul class="ticks"><li>Easy uses pictures to help. Medium asks your child to work it out and type the answer. Hard asks for reasoning and often more than one step.</li><li>A medal is won with 8 right first time out of the last 10. A score never drops back to nothing.</li><li>A first mistake gets a clue, a second shows why. No timers, lives or ranking.</li><li>Questions can be read aloud, and calm mode stops the movement.</li></ul></section>
<section class="topic"><h2>Books that go well with it</h2><ul class="ticks">${SKY.BOOKS.map(([t, by, why]) => `<li><b>${esc(t)}</b> (${esc(by)}). ${esc(why)}</li>`).join("")}</ul></section>
${SKY_CREDIT}`
  });
}
// Montgomery Township, New Jersey: the Grade 5 units from the district's public calendar (kept in Math Comic Club), each with the apps that fit
{
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, "play/math-comic-club/calendar.js"), "utf8"));
  const five = MC.CLASSES[5], day = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  // for each unit: its Camp Five lessons, then its games
  const FIT = {
    "Understanding Place Value": ["place-1 place-2 place-3 place-4 place-5", "hopchop powersten shrinklab endlesszoom"],
    "Adding and Subtracting Decimals": ["decimal-1 decimal-2", "decimalarcade"],
    "Multiplying Multi-Digit Whole Numbers": ["whole-1 whole-2", "orchard"],
    "Multiplying Decimals": ["decimal-3", "powersten hopchop"],
    "Dividing Whole Numbers": ["whole-3 whole-4", "hopchop sliceshift cargocaper forge comicclub blueprint boxdiv"],
    "Dividing Decimals": ["decimal-4", "sliceshift cargocaper forge decimallab shrinklab"],
    "Adding and Subtracting Fractions and Mixed Numbers": ["fraction-1 fraction-2 fraction-3 fraction-4 fraction-5", "forge bakery"],
    "Multiplying Fractions and Mixed Numbers": ["fraction-7 fraction-8", ""],
    "Dividing Fractions and Mixed Numbers": ["fraction-6 fraction-9", ""],
    "Measurement": ["measure-1 measure-2", ""],
    "Understanding Volume": ["measure-3 measure-4 measure-5", "cubekingdom"],
    "Classifying 2-Dimensional Figures": ["geometry-3", ""],
    "Coordinate Plane, Patterns and Relationships": ["geometry-1 geometry-2", "synthcoords constellation corner taxi"],
    "Represent and Interpret Data": ["data-2 data-3", ""],
    "Algebra: Patterns and Relationships": ["rules-1 rules-2 rules-3", "growing repeat"]
  };
  const LESSON = { "place-1": "Find the place", "place-2": "Read and build decimals", "place-3": "Powers of ten", "place-4": "Compare and order", "place-5": "Round with a number line", "whole-1": "Multiply in parts", "whole-2": "Long multiplication", "whole-3": "Divide by two digits", "whole-4": "What about leftovers?", "fraction-1": "Equivalent fractions", "fraction-2": "Mixed numbers", "fraction-3": "Add unlike fractions", "fraction-4": "Subtract and regroup", "fraction-5": "Estimate with benchmarks", "fraction-6": "Share equally", "fraction-7": "Multiply fractions", "fraction-8": "Scale and resize", "fraction-9": "Divide with unit fractions", "decimal-1": "Add decimals", "decimal-2": "Subtract decimals", "decimal-3": "Multiply decimals", "decimal-4": "Divide decimals", "rules-1": "Grouping symbols", "rules-2": "Write an expression", "rules-3": "Paired patterns", "measure-1": "Metric measures", "measure-2": "Customary units and time", "measure-3": "Count cubic units", "measure-4": "Volume of a box", "measure-5": "Combine solid shapes", "data-2": "Build a line plot", "data-3": "Compare groups", "geometry-1": "Plot a point", "geometry-2": "Read a coordinate map", "geometry-3": "Classify shapes" };
  const campMath = fs.readFileSync(path.join(ROOT, "play/camp-five/math.js"), "utf8") + fs.readFileSync(path.join(ROOT, "play/camp-five/explore.js"), "utf8");
  for (const n of Object.values(LESSON)) if (!campMath.includes('L("' + n + '"')) throw new Error("play/camp-five: no lesson called " + n);
  const get = id => APPS.find(a => a.id === id) || (() => { throw new Error("Montgomery page: no app " + id); })(), split = t => t.split(" ").filter(Boolean);
  const link = a => `<li><a href="${a.page}" data-app="${a.id}">${esc(a.title)}</a>: ${esc(a.about)}</li>`;
  const start = ["mathquest5", "campfive", "hopchop", "sliceshift", "forge", "cargocaper"], apps = [...new Set([...start, ...five.units.flatMap(u => split(FIT[u[0]][1]))])].map(get);
  pages.push({
    path: NJ5, crumb: "Montgomery NJ Grade 5 math", parent: ["Grade 5", "/grade-5/"], subject: "maths", grade: 5, apps, tone: "yellow",
    links: [["All Grade 5 apps", "/grade-5/"], ["Grade 5 maths check", "/maths-check/?grade=5"], ["Grade 5 reading and writing", "/reading/"], ["Live classes: fees in US dollars", "/classes/families-abroad/"]],
    h1: "Grade 5 math for Montgomery, NJ", title: "Montgomery NJ Grade 5 Math: Free Games for Each Unit | LearnFun",
    intro: `Free math games and lessons for each of the ${five.units.length} Grade 5 units taught in Montgomery Township, New Jersey, in school order. They work in the browser, with no sign-up.`,
    body: `<section class="topic"><h2>Apps that cover the whole year</h2><ul class="ticks">${start.slice(0, 2).map(get).map(link).join("")}</ul></section>
<section class="topic"><h2>The division set: warm up, learn, then beat the boss</h2><p>Play these in order while your class works on dividing whole numbers and decimals.</p><ul class="ticks">${start.slice(2).map(get).map(link).join("")}</ul></section>
${five.units.map(([name, from, to], i) => `<section class="topic"><h2>${i + 1}. ${esc(name)}</h2><p class="note">${day(from)} to ${day(to)}</p><ul class="ticks"><li>Camp Five lessons: ${split(FIT[name][0]).map(id => `<a href="/play/camp-five/#learn/${id}">${esc(LESSON[id])}</a>`).join(", ")}</li>${split(FIT[name][1]).map(get).map(link).join("")}</ul></section>`).join("\n")}
<section class="topic help"><h2>Where do the units come from?</h2><p>The unit names and dates come from the <a href="${five.source}" rel="noopener">Math 5 calendar</a> that the school district publishes. We copied them on December 23, 2026. Dates can change, so check with your teacher.</p><p class="note">LearnFun made these apps on its own. Montgomery Township School District is not connected with this site and has not endorsed it.</p></section>`
  });
}
{
  // One page to send before a class: short warm-ups and puzzles, maths first, then coding
  const SETS = [
    ["Math warm-ups for Grades 1 and 2", "Five to ten minutes of counting, adding and taking away.", "toyshop mathexplorers cove skyislands tenpop quicklook"],
    ["Math warm-ups for Grades 3 to 5", "Mental maths, times tables and dividing. Starlight Kitchen fills about 15 minutes.", "starkitchen mathorchard ninja numo hopchop mathwarmup galaxy"],
    ["Math warm-ups for Grades 6 to 9", "Integers, equations, slope and systems.", "cosmic mathquest turbo slopeformula groovecity ahaline"],
    ["Math and logic puzzles for Grades 1 to 4", "Clues, patterns and pictures. Ask your child to explain each move.", "wackylogic glim braingym peak minisudoku powerloop"],
    ["Math and logic puzzles for Grade 4 and up", "Longer puzzles that need a plan.", "pixelpop puzzlequest gizmo skypost logiclab towerriver"],
    ["Coding warm-ups", "No typing. Predict what the code will do, then watch it run.", "robochef gatekeeper copypaste pylogic"],
    ["Coding puzzles", "Put the steps in order, use a loop, then find the bug.", "coocrew codeislands starquest algobot"],
    ["Ready to type real code?", "These run real Python in the browser. A laptop is best.", "pyquest pythonarcade pyhaven noodle picnic"]
  ], get = id => APPS.find(a => a.id === id) || (() => { throw new Error("Warm-ups page: no app " + id); })(), apps = [...new Set(SETS.flatMap(s => s[2].split(" ")))].map(get);
  pages.push({
    path: "/warm-ups-and-puzzles/", crumb: "Warm-ups and puzzles", parent: ["Maths", "/maths/"], subject: "maths", apps, tone: "yellow",
    links: [["Maths warm-up games", "/maths-warm-ups/"], ["Coding apps", "/coding/"], ["Grade 1 apps", "/grade-1/"], ["Free maths check", "/maths-check/"], ["Live classes", "/classes/"]],
    h1: "Math and coding warm-ups and puzzles", title: "Math and Coding Warm-Ups and Puzzles for Kids, Free | LearnFun",
    intro: "Short warm-ups and puzzles for the start of a lesson, for Grade 1 up to Grade 9. Pick a grade, open one and play. They are free, with no sign-up.",
    body: SETS.map(([name, text, ids]) => `<section class="topic"><h2>${esc(name)}</h2><p>${esc(text)}</p>${cards(ranked(ids.split(" ")))}</section>`).join("\n") +
      `\n<section class="topic help"><h2>How to run a ten-minute warm-up</h2><ul class="ticks"><li>Pick something your child can nearly always get right. A warm-up should build confidence.</li><li>Play for five minutes, then stop at the end of a round.</li><li>Ask "How did you work that out?" once or twice.</li><li>Finish with one puzzle. It is fine to leave it half done and come back tomorrow.</li></ul></section>`
  });
}
{
  const first = ["blockparty", "cove", "skyislands", "safari", "pip", "gumnut"], apps = [...first, ...inGrade(1).filter(a => a.subject === "maths" && !first.includes(a.id)).map(a => a.id)].map(id => APPS.find(a => a.id === id));
  pages.push({
    path: "/year-1-maths-games/", crumb: "Year 1 maths games", parent: ["Maths", "/maths/"], subject: "maths", apps, tone: "green",
    links: [["Grade 1 apps", "/grade-1/"], ["Grade 1 maths check", "/maths-check/?grade=1"], ["Number sense", "/number-sense/"], ["Addition and subtraction", "/addition-subtraction/"], ["Class 1 and 2 classes", "/classes/class-1-2-maths/"]],
    h1: "Year 1 maths games", title: "Year 1 Maths Games: Free Online Games for Ages 5 to 7 | LearnFun",
    intro: "Free maths games for Year 1 and Grade 1, ages 5 to 7. Count, add to 20, build tens and ones, share, shop, tell the time and measure. They work in the browser, with no sign-up.",
    body: `<section class="topic"><h2>20 games in Maths Cove</h2><p class="note">Each game has Easy, Medium and Hard, and eight puzzles a round. Captain Pip explains every answer.</p>
<div class="scroll"><table class="facts-table"><thead><tr><th scope="col">Game</th><th scope="col">What it practises</th></tr></thead><tbody>${COVE.map(([g, t]) => `<tr><th scope="row">${esc(g)}</th><td>${esc(t)}</td></tr>`).join("")}</tbody></table></div>
<p class="actions"><a class="btn big ink" href="/play/maths-cove/" data-app="cove">Play Maths Cove</a></p></section>
<section class="topic"><h2>How to use them at home</h2><ul class="ticks"><li>Start on Medium. If your child gets 7 or 8 out of 8 without help, try Hard.</li><li>Ask "How did you work it out?" Saying it aloud matters as much as the answer.</li><li>Ten minutes most days works better than an hour once a week.</li><li>Not sure where your child is? The free <a href="/maths-check/?grade=1">Grade 1 maths check</a> takes about five minutes.</li></ul></section>
<section class="topic"><h2>More Year 1 maths games</h2>${cards(apps.slice(1))}</section>`
  });
}
{
  const TYPES = [
    ["String", "A string is text inside quotes. Use it for a name, a label or a message.", 'label = "Pip\'s lunch"\nprint(label)'],
    ["List", "A list keeps items in order. Its positions start at 0. You can replace, add or remove items.", 'snacks = ["apple", "sandwich", "sock", "cookie"]\nsnacks[2] = "grapes"\nsnacks.append("banana")\nprint(snacks)'],
    ["Tuple", "A tuple keeps values together in a fixed order. To change a value, make a new tuple.", "meet = (10, 30)\nprint(meet[1])\nmeet = (11, 30)"],
    ["Dictionary", "A dictionary pairs a key with a value. Use the key to look up or change its value.", 'counts = {"apple": 3, "cookie": 2}\nprint(counts["apple"])\ncounts["cookie"] = 4']
  ], apps = ["picnic", "noodle", "pyquest", "pythonarcade", "pyhaven", "loopquest"].map(id => APPS.find(a => a.id === id)), py = COURSES.find(c => c.id === "python");
  pages.push({
    path: "/python-lists-tuples-dictionaries/", crumb: "Python lists, tuples and dictionaries", parent: ["Python", "/python/"], subject: "coding", apps, tone: "purple",
    links: [["Python apps", "/python/"], ["Python classes", py.path], ["Scratch or Python?", "/parents/scratch-or-python/"], ["HTML, CSS and JavaScript", COURSE.path]],
    h1: "Python strings, lists, tuples and dictionaries for kids", title: "Python Lists, Tuples and Dictionaries for Kids: Free Lessons | LearnFun",
    intro: "Learn the four ways Python keeps data by packing a picnic with Pip the robot. Three lessons, eight puzzles and a project, with real Python running in the browser. Free, with no sign-up.",
    get body() { return `<section class="topic"><h2>The four types, in one picnic</h2><div class="pair">${TYPES.map(([t, d, c]) => `<div><h3>${t}</h3><p>${esc(d)}</p>${code(c, "Python")}</div>`).join("")}</div></section>
<section class="topic"><h2>What is in Pip's Picnic</h2><ul class="ticks"><li>Three lessons: labels and strings, lists and tuples, then dictionaries and a project. Each fits a 40-minute class.</li><li>Predict first, then run the code and see the lunchbox change.</li><li>Eight practice puzzles, and new questions when a hint is needed.</li><li>A picnic plan that uses all four types, which you can download as a .py file.</li><li>A teacher view with each learner's first runs, edits and hints. Work is saved in the learner's own browser.</li></ul>
<p class="actions"><a class="btn big ink" href="/play/pips-picnic/" data-app="picnic">Open Pip's Picnic</a></p><p class="note">Best on a laptop or desktop. The first run takes a few seconds while Python starts.</p></section>
<aside class="nudge"><p><b>Want a teacher beside you?</b> ${esc(py.name)} classes are live, ${esc(py.ages.toLowerCase())}, from ${money(py.group1)} a class.</p><a class="btn ink" href="${py.path}">See the weekly plan</a></aside>
<section class="topic"><h2>More Python to try</h2>${cards(apps.slice(1))}</section>`; }
  });
}
for (const [key, [h1, intro]] of Object.entries(SUBJECT_INFO)) {
  const apps = APPS.filter(a => a.subject === key);
  pages.push({
    path: `/${key}/`, crumb: SUBJECTS[key], subject: key, apps, tone: { maths: "blue", coding: "purple", logic: "pink", science: "green", english: "pink", hindi: "orange", chess: "yellow", typing: "orange" }[key],
    h1, title: freeTitle(h1, apps) + " | LearnFun", intro,
    body: groups(apps, { pages: Object.fromEntries(Object.entries(TOPICS).map(([t, [s]]) => [t, `/${s}/`])) }) + (HELP[key] || "")
  });
}
// Videos from YouTube. Each one is a plain link that also works without the site's script; with it, the video plays in a panel on this page.
{
  const sets = Object.keys(VIDEOS.SETS), lines = Object.values(VIDEOS.SETS).flatMap(s => s.split("\n")), wrong = lines.filter(l => !/^[\w-]{11}\|(learn|solve|wow|warm)\|\d+-\d+\|[^|]+\|[^|]+$/.test(l));
  if (wrong.length) throw new Error("videos.js: these lines are not written correctly:\n" + wrong.join("\n"));
  for (const [id, names] of Object.entries(VIDEOS.FOR_APP)) {
    if (!APPS.some(a => a.id === id)) throw new Error("videos.js: there is no app called " + id);
    const lost = names.split(" ").filter(n => !sets.includes(n));
    if (lost.length) throw new Error(`videos.js: ${id} asks for a set that does not exist: ${lost}`);
  }
  for (const [id, [at, list]] of Object.entries(VIDEOS.STEPS)) {
    const app = APPS.find(a => a.id === id), lessons = VIDEOS.steps(id).flatMap(v => v.lessons), bad = list.split("\n").filter(l => !/^[\w-]{11}\|[^|]+\|[^|]+\|[^|]+\|\d+$/.test(l));
    if (!app?.url.startsWith("/play/") || !at.startsWith("#")) throw new Error(`videos.js: lesson videos need an app in /play/ whose lessons have an address: ${id}`);
    if (bad.length) throw new Error("videos.js: these lesson videos are not written correctly:\n" + bad.join("\n"));
    if (new Set(lessons).size < lessons.length) throw new Error(`videos.js: ${id} has a lesson with two videos`);
  }
  const without = APPS.filter(a => VIDEOS.forApp(a).filter(x => x.kind !== "warm").length < 2);
  if (without.length) throw new Error("videos.js: these apps need at least two videos of their own: " + without.map(a => a.id));
}
const KIND = { learn: "Learn it", solve: "How to solve it", wow: "Wow!", warm: "Warm up" };
const videoList = (title, list) => `<ul class="vids" data-videos="${esc(title)}">${list.map(x => `<li><a class="vid ${x.kind}" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener" data-video="${x.id}"><span class="vid-kind">${KIND[x.kind]}</span><b>${esc(x.title)}</b><small>${esc(x.channel)}</small></a></li>`).join("")}</ul>`;
const videoPart = (h, title, list, more = "") => list.length ? `<section class="topic videos-on"><h2>${esc(h)}</h2>${videoList(title, list)}<p class="note">The videos belong to the channels named on them and play from YouTube, which may show adverts.${more}</p></section>` : "";
const lessonList = list => `<ol class="lessons">${list.map(l => `<li value="${l.id}"><a href="${l.path}">${esc(l.q)}</a></li>`).join("")}</ol>`;
for (const [topic, [s, h1, intro, title]] of Object.entries(TOPICS)) {
  const apps = APPS.filter(a => a.topic === topic);
  if (!apps.length) continue;
  const subject = apps[0].subject;
  pages.push({
    path: `/${s}/`, crumb: topic, parent: [SUBJECTS[subject], `/${subject}/`], topic, subject, apps, tone: pages.find(p => p.path === `/${subject}/`).tone,
    h1, title: `${title || freeTitle(h1, apps)} | LearnFun`, intro,
    body: cards(apps) + videoPart("Videos to watch", crumbVideos(topic), VIDEOS.forPage(apps), ` <a href="/videos/">See all videos</a>.`) + (HELP[topic] || "") + (`/${s}/` === COURSE.path ? Object.entries(COURSE.worlds).map(([w, name]) => `<section class="topic"><h2>${esc(name)}</h2>${lessonList(lessons.filter(l => l.world === w))}</section>`).join("") : "")
  });
}

// Every video on one page, by topic, and each video once
{
  const used = new Set(), fresh = list => list.filter(x => !used.has(x.id) && used.add(x.id)), total = VIDEOS.all().length;
  const topicPage = Object.fromEntries(Object.entries(TOPICS).map(([t, [s]]) => [t, `/${s}/`]));
  const parts = Object.entries(SUBJECTS).map(([s, name]) => [s, name, topicsOf(APPS.filter(a => a.subject === s && a.topic !== "Warm-ups and mixed practice")).map(t => [t, fresh(APPS.filter(a => a.topic === t).flatMap(a => (VIDEOS.FOR_APP[a.id] || "").split(" ").flatMap(VIDEOS.read)))]).filter(([, l]) => l.length)]);
  const rest = fresh(VIDEOS.all()), warm = rest.filter(x => x.kind === "warm"), other = rest.filter(x => x.kind !== "warm");
  pages.push({
    path: "/videos/", crumb: "Videos", apps: [], tone: "pink",
    links: [...parts.map(([s, name]) => [name, "#" + s]), ["Warm-ups", "#warm-ups"]],
    h1: "Learning videos for kids", title: `${total} Free Learning Videos for Kids, by Topic | LearnFun`,
    intro: `${total} free videos on maths, coding, logic, science and English, sorted by topic. Watch one, then open the game that goes with it. Every app on LearnFun also has a Videos button.`,
    body: parts.map(([s, name, topics]) => `<section class="topic every" id="${s}"><h2><a href="/${s}/">${name}</a></h2>${topics.map(([t, l]) => `<h3 class="vid-topic">${topicPage[t] ? `<a href="${topicPage[t]}">${esc(t)}</a>` : esc(t)}</h3>${videoList(crumbVideos(t), l)}`).join("")}</section>`).join("")
      + (other.length ? `<section class="topic every"><h2>More to watch</h2>${videoList("More to watch", other)}</section>` : "")
      + `<section class="topic every" id="warm-ups"><h2>Warm-ups</h2>${videoList("Warm-ups", warm)}</section><p class="note">The videos belong to the channels named on them and play from YouTube, which may show adverts. We choose them by topic and channel. Please watch along with younger children, and <a href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi LearnFun! One of the videos on your site needs a look: ")}" target="_blank" rel="noopener">tell us</a> if one should not be here.</p>`
  });
}

// Every game on one page. Its address is the folder the games live in, so a shortened game link lands here.
{
  const first = APPS.slice(0, 8), topics = Object.fromEntries(Object.entries(TOPICS).map(([t, [s]]) => [t, `/${s}/`]));
  pages.push({
    path: "/play/", crumb: "All games", apps: APPS, tone: "yellow",
    links: Object.entries(SUBJECTS).map(([s, name]) => [`${name} (${APPS.filter(a => a.subject === s).length})`, `#${s}`]),
    h1: "All games", title: `All ${APPS.length} Free Learning Games for Grades 1 to 12 | LearnFun`,
    intro: `Every free game and app on LearnFun, all ${APPS.length} of them, by subject and topic. Pick a grade above, or choose a game below and it opens straight away. No sign-up.`,
    body: `<section class="topic"><h2>Our best apps</h2>${cards(first)}</section>` + Object.entries(SUBJECTS).map(([s, name]) => { const list = APPS.filter(a => a.subject === s); return `<section class="topic every" id="${s}"><h2><a href="/${s}/">${name}</a></h2><div class="every-topics">${topicsOf(list).map(t => `<div><h3>${topics[t] ? `<a href="${topics[t]}">${esc(t)}</a>` : esc(t)}</h3><ul>${list.filter(a => a.topic === t).map(a => `<li><a href="${esc(a.page)}" data-app="${a.id}">${esc(a.title)}</a> <small>${gradeText(a.grades)}</small></li>`).join("")}</ul></div>`).join("")}</div></section>`; }).join("")
  });
}

// ---------- one page for families outside India ----------
// Fees are worked out from site.js. Class times and school tests come from the country pages on learnfun.in, which each row links to.
const ABROAD = {
  path: "/classes/families-abroad/",
  fee: (k, inr) => { const [, sign, format, rate] = SITE.countries[k]; return sign + Math.max(1, Math.round(inr * rate)).toLocaleString(format); },
  short(c, start = "") { const f = k => `${this.fee(k, c.group1)} in a group or ${this.fee(k, c.one1)} one to one in ${SITE.countries[k][0]}`; return `${start || "Outside India, a class is "}${["AE", "US", "GB"].map(f).join(", ")}. Choose your country above to see other prices.`; },
  // [country, learnfun.in page, school systems, a time families often choose there, the same time in India]
  rows: [
    ["AE", "uae", "CBSE and ICSE in Indian schools; British, American and IB in others", "Weekdays, 5 pm to 8 pm", "6:30 pm to 9:30 pm"],
    ["SA", "saudi-arabia", "Mostly CBSE in Indian international schools", "Weekdays, 5 pm to 8 pm", "7:30 pm to 10:30 pm"],
    ["SG", "singapore", "Ministry of Education syllabus, with the PSLE at the end of Primary 6", "Weekdays, 5 pm to 8 pm", "2:30 pm to 5:30 pm"],
    ["GB", "uk", "National Curriculum, with SATs in Year 6 and GCSEs at 16", "Weekends, 9 am to 12 noon (summer)", "1:30 pm to 4:30 pm"],
    ["US", "usa", "By grade, often Common Core or a state version", "Weekends, 8 am to 11 am on the East Coast (summer)", "5:30 pm to 8:30 pm"],
    ["CA", "canada", "Set by each province, such as Ontario", "Weekends, 8 am to 11 am in Toronto (summer)", "5:30 pm to 8:30 pm"],
    ["AU", "australia", "Australian Curriculum, with NAPLAN in Years 3, 5, 7 and 9", "Weekdays, 4 pm to 7 pm in Sydney (summer)", "10:30 am to 1:30 pm"]
  ]
};

// ---------- one page for each country most families abroad write from ----------
// years: [the year there, what to be sure of, free practice, course id]. times: [when, there, in India]
const PLACES = {
  GB: {
    path: "/classes/online-maths-tutor-uk/", crumb: "Online maths tutor, UK", title: "Online Maths Tutor for UK Children: Years 2 to 11, Fees", h1: "Online maths tutor for children in the UK",
    intro: "Live maths lessons that follow the National Curriculum, from Year 2 to GCSE. The teacher is in India, so lessons are at weekends, in the morning.",
    heading: "What to be sure of in each school year", head: ["Year", "What to be sure of", "Practise free", "Class plan"],
    years: [["Year 2", "Tens and ones, adding and subtracting within 100, and the 2, 5 and 10 times tables", ["Number sense", "/number-sense/"], "c1"], ["Year 4", "Every times table up to 12 × 12, ready for the multiplication tables check in June", ["Times tables", "/multiplication-division/"], "c3"], ["Year 5", "Equivalent fractions, decimals and first percentages", ["Fractions", "/fractions/"], "c4"],
      ["Year 6", "The four operations with fractions, ratio and first algebra, ready for the SATs in May", ["Percentages and ratio", "/percentages-ratio/"], "c5"], ["Year 8", "Negative numbers, equations, angles and proportion", ["Algebra", "/algebra/"], "c7"], ["Years 10 and 11", "Quadratics, trigonometry, probability and statistics for GCSE", ["Geometry", "/geometry/"], "c9"]],
    times: [["Winter (GMT)", "Weekends, 9 am to 12 noon", "2:30 pm to 5:30 pm"], ["Summer (BST)", "Weekends, 9 am to 12 noon", "1:30 pm to 4:30 pm"]],
    help: ["How can I help with the Year 4 multiplication check?", "The check has 25 questions, with six seconds for each one. Speed comes after understanding, so begin with a table your child half knows and use one fact to find the next: if 6 × 7 is 42, then 7 × 7 is 7 more, which is <b>49</b>. Five minutes a day works better than an hour on Sunday. <a href=\"/parents/learn-times-tables/\">See the pattern in each table</a>."],
    faqs: [["Do you follow the National Curriculum?", "Yes. Tell us the school year and what the class is learning now, and the teacher follows that. For GCSE, tell us the exam board too: AQA, Edexcel or OCR."], ["Can lessons be on a weekday evening?", "Usually not. 6 pm in the UK is close to midnight in India. Weekend mornings work best, and weekday mornings can work in school holidays or if you teach your child at home."]]
  },
  US: {
    path: "/classes/online-math-tutor-usa/", crumb: "Online math tutor, USA", title: "Online Math Tutor from India for US Kids: Grades 1 to 10", h1: "Online math tutor for kids in the US",
    intro: "Live math lessons that follow your child's grade and state standards, with a teacher in India. Lessons are on weekend mornings, one to one or in a small group of up to 6.",
    heading: "What to be sure of in each grade", head: ["Grade", "What to be sure of", "Practice free", "Class plan"],
    years: [["Grade 3", "Multiplying and dividing within 100, and what a fraction means", ["Multiplication", "/multiplication-division/"], "c3"], ["Grade 4", "Multi-digit multiplication and equivalent fractions", ["Fractions", "/fractions/"], "c4"], ["Grade 5", "Adding and multiplying fractions, decimals to thousandths, and volume", ["Decimals", "/decimals/"], "c5"],
      ["Grade 6", "Ratios, negative numbers and first expressions", ["Percentages and ratio", "/percentages-ratio/"], "c6"], ["Grade 7", "Proportions, percent change and probability", ["Statistics", "/statistics/"], "c7"], ["Grade 8 and Algebra 1", "Linear equations, functions and the Pythagorean theorem", ["Algebra", "/algebra/"], "c8"]],
    times: [["East Coast, winter", "Weekends, 8 am to 11 am", "6:30 pm to 9:30 pm"], ["East Coast, summer", "Weekends, 8 am to 11 am", "5:30 pm to 8:30 pm"], ["West Coast, winter", "Weekends, 7 am to 9 am", "8:30 pm to 10:30 pm"], ["West Coast, summer", "Weekends, 7 am to 9 am", "7:30 pm to 9:30 pm"]],
    help: ["My child multiplies fractions well but adds them wrongly. Why?", "Multiplying works straight across, so children try the same thing with adding and write 1/2 + 1/3 = 2/5. That is less than 1/2, so it cannot be right. Cut both into sixths: 3/6 + 2/6 = <b>5/6</b>. Ask \"Should the answer be more than a half?\" before any adding begins."],
    faqs: [["Do you follow Common Core?", "Yes, or your state's own standards. Send us the unit your child is on, and the teacher follows the same order and the same methods."], ["Can you help with math contests?", "Yes. We have a <a href=\"/classes/math-kangaroo/\">Math Kangaroo course</a> and <a href=\"/classes/maths-olympiad/\">olympiad practice</a> for children who want harder problems."]]
  },
  AE: {
    path: "/classes/online-maths-tuition-uae/", crumb: "Online maths tuition, UAE", title: "Online CBSE Maths Tuition in the UAE: Fees and Times", h1: "Online maths tuition for children in the UAE",
    intro: "Live maths tuition on weekday evenings for children in Dubai, Abu Dhabi, Sharjah and across the UAE. We follow CBSE, ICSE or the British curriculum.",
    heading: "What to be sure of in each class", head: ["Class", "What to be sure of", "Practise free", "Class plan"],
    years: [["Class 3", "Times tables, sharing equally and first fractions", ["Times tables", "/multiplication-division/"], "c3"], ["Class 5", "Fractions, decimals, factors and multiples", ["Factors and primes", "/factors-primes/"], "c5"], ["Class 6", "Negative numbers, ratio and first algebra", ["Percentages and ratio", "/percentages-ratio/"], "c6"],
      ["Class 8", "Linear equations, squares and cubes, and percentages", ["Algebra", "/algebra/"], "c8"], ["Class 9", "Polynomials, coordinate geometry and triangles", ["Coordinates", "/coordinates/"], "c9"], ["Class 10", "Quadratics, trigonometry and statistics for the board exam", ["Geometry", "/geometry/"], "c10"]],
    times: [["All year", "Weekdays, 5 pm to 8 pm", "6:30 pm to 9:30 pm"], ["All year", "Weekends, 10 am to 1 pm", "11:30 am to 2:30 pm"]],
    help: ["Why does algebra feel sudden in Class 6?", "Letters appear before children see why they are useful. Start with a number trick: think of a number, add 5, double it, take away 10. The answer is always twice the first number. Writing the number as n shows why: 2(n + 5) − 10 = <b>2n</b>. Now the letter has a job."],
    faqs: [["Do you teach CBSE from the NCERT book?", "Yes. Tell us the class and the chapter your child's school is on, and the teacher follows that order. For ICSE or a British school, we follow that syllabus."], ["Does the class time change during the year?", "No. The UAE and India do not change their clocks, so the time stays the same all year. The UAE is an hour and a half behind India. We can move lessons in Ramadan if school hours change."]]
  },
  CA: {
    path: "/classes/online-math-tutor-canada/", crumb: "Online math tutor, Canada", title: "Online Math Tutor for Kids in Canada: Grades 3 to 9", h1: "Online math tutor for kids in Canada",
    intro: "Live math lessons that follow your child's grade and province, with a teacher in India. Lessons are on weekend mornings, one to one or in a small group of up to 6.",
    heading: "What to be sure of in each grade", head: ["Grade in Ontario", "What to be sure of", "Practise free", "Class plan"],
    years: [["Grade 3", "The 2, 5 and 10 times tables, sharing equally and first fractions, before the EQAO test in spring", ["Times tables", "/multiplication-division/"], "c3"], ["Grade 4", "Every times table up to 10 × 10, and the division facts that match", ["Fractions", "/fractions/"], "c4"], ["Grade 5", "Times tables up to 12 × 12, and how fractions, decimals and percents match", ["Decimals", "/decimals/"], "c5"],
      ["Grade 6", "Negative numbers, ratios and percents of a number, before the EQAO test in spring", ["Percentages and ratio", "/percentages-ratio/"], "c6"], ["Grade 7", "Multiplying and dividing fractions, and adding negative numbers", ["Fractions", "/fractions/"], "c7"], ["Grades 8 and 9", "Equations, graphs of straight lines and the Pythagorean theorem", ["Algebra", "/algebra/"], "c8"]],
    times: [["Toronto, winter", "Weekends, 8 am to 11 am", "6:30 pm to 9:30 pm"], ["Toronto, summer", "Weekends, 8 am to 11 am", "5:30 pm to 8:30 pm"], ["Vancouver, all year", "Weekends, 7 am to 9 am", "7:30 pm to 9:30 pm"]],
    help: ["Why does my child say −8 is bigger than −3?", "Eight is bigger than three, so the same rule feels right below zero. Use the weather. A day at −8 °C is colder than a day at −3 °C, so −8 is the <b>smaller</b> number. Draw a thermometer, mark both days and ask which one is lower. Then ask how many degrees it must warm up to go from −8 to −3. That is <b>5</b>."],
    faqs: [["Do you follow the Ontario curriculum?", "Yes. If you live in another province, tell us which one and what the class is learning now, and the teacher follows that. Grades do not match exactly from one province to the next."], ["Can you help my child get ready for EQAO?", "Yes. Ontario tests math in Grades 3, 6 and 9. The teacher works on the topics behind the test, then uses sample questions so the computer format feels familiar. We do not promise a result."]]
  },
  AU: {
    path: "/classes/online-maths-tutor-australia/", crumb: "Online maths tutor, Australia", title: "Online Maths Tutor in Australia: Years 3 to 10", h1: "Online maths tutor for children in Australia",
    intro: "Live maths lessons after school, for Years 3 to 10. The teacher follows the Australian Curriculum and is in India, where it is still daytime when your child gets home.",
    heading: "What to be sure of in each year", head: ["Year", "What to be sure of", "Practise free", "Class plan"],
    years: [["Year 3", "The 2, 3, 4, 5 and 10 times tables, and fractions such as one third", ["Times tables", "/multiplication-division/"], "c3"], ["Year 4", "Quick times tables, equivalent fractions, tenths and hundredths", ["Fractions", "/fractions/"], "c4"], ["Year 5", "Factors, multiples, decimals and common percentages", ["Factors and primes", "/factors-primes/"], "c5"],
      ["Year 6", "Negative numbers, prime numbers, and a fraction or percentage of an amount", ["Percentages and ratio", "/percentages-ratio/"], "c6"], ["Years 7 and 8", "Adding negative numbers, ratios, linear equations and Pythagoras' theorem", ["Algebra", "/algebra/"], "c7"], ["Years 9 and 10", "Quadratics, trigonometry and simultaneous equations", ["Geometry", "/geometry/"], "c9"]],
    times: [["Sydney and Melbourne, daylight saving", "Weekdays, 4 pm to 7 pm", "10:30 am to 1:30 pm"], ["Sydney and Melbourne, winter", "Weekdays, 4 pm to 7 pm", "11:30 am to 2:30 pm"], ["Brisbane, all year", "Weekdays, 4 pm to 7 pm", "11:30 am to 2:30 pm"], ["Perth, all year", "Weekdays, 4 pm to 7 pm", "1:30 pm to 4:30 pm"]],
    help: ["Why does my child think 0.35 is bigger than 0.4?", "They see 35 and 4, and 35 is more. Write both numbers to the same length: 0.35 and 0.<b>40</b>. Now it is 35 hundredths against 40 hundredths, so <b>0.4 is bigger</b>. Money helps too: $0.40 buys more than $0.35. <a href=\"/decimals/\">Practise comparing decimals</a>."],
    faqs: [["Can you help with NAPLAN numeracy?", "Yes. Children sit NAPLAN in Years 3, 5, 7 and 9, and in 2027 it runs from 10 to 22 March. <a href=\"/parents/naplan-numeracy-practice/\">See what the numeracy test covers and how to practise</a>."], ["Can lessons be on a school day?", "Yes. India is behind Australia, so late afternoon for your child is the middle of the day for the teacher. Weekday lessons after school are easy to arrange."]]
  },
  SG: {
    path: "/classes/online-maths-tuition-singapore/", crumb: "Online maths tuition, Singapore", title: "Online Maths Tuition in Singapore: P3 to Sec 2, PSLE", h1: "Online maths tuition for children in Singapore",
    intro: "Live maths tuition on weekday evenings, from Primary 3 to Secondary 2. The teacher follows the Ministry of Education syllabus, one to one or in a small group of up to 6.",
    heading: "What to be sure of in each level", head: ["Level", "What to be sure of", "Practise free", "Class plan"],
    years: [["Primary 3", "The 6, 7, 8 and 9 times tables, and equivalent fractions", ["Times tables", "/multiplication-division/"], "c3"], ["Primary 4", "Factors and multiples, mixed numbers, and decimals to three places", ["Factors and primes", "/factors-primes/"], "c4"], ["Primary 5", "Multiplying fractions, percentage, rate, and the area of a triangle", ["Fractions", "/fractions/"], "c5"],
      ["Primary 6", "Ratio, average, first algebra, circles, and percentage increase and decrease, ready for the PSLE", ["Percentages and ratio", "/percentages-ratio/"], "c6"], ["Secondary 1", "Negative numbers, algebra and linear equations", ["Algebra", "/algebra/"], "c7"], ["Secondary 2", "Expanding and factorising, graphs and Pythagoras' theorem", ["Coordinates", "/coordinates/"], "c8"]],
    times: [["All year", "Weekdays, 5 pm to 8 pm", "2:30 pm to 5:30 pm"], ["All year", "Weekends, 10 am to 1 pm", "7:30 am to 10:30 am"]],
    help: ["My child mixes up ratios and fractions. What can I do?", "Ali and Ben share $60 in the ratio 2 : 3. Many children say Ali gets 2/3. Draw the bar model: 2 boxes for Ali and 3 for Ben. There are 5 boxes in all, so each box is $12 and Ali gets 2/5, which is <b>$24</b>. Ask \"How many boxes altogether?\" before anything else."],
    faqs: [["Do you teach the new PSLE maths syllabus?", "Yes. In the syllabus used for the PSLE since 2026, ratio and average are taught in Primary 6, and speed is no longer a primary topic. If you practise with older papers, skip the speed questions."], ["Do you teach bar models?", "Yes. We draw the model first and write the sums after it. In Primary 6 we show how the same model turns into an equation, which helps in Secondary 1."]]
  },
  SA: {
    path: "/classes/online-maths-tuition-saudi-arabia/", crumb: "Online maths tuition, Saudi Arabia", title: "Online CBSE Maths Tuition in Saudi Arabia: Fees and Times", h1: "Online maths tuition for children in Saudi Arabia",
    intro: "Live CBSE maths tuition after school for children in Riyadh, Jeddah, Dammam and across Saudi Arabia. We follow your child's textbook, one to one or in a small group of up to 6.",
    heading: "What to be sure of in each class", head: ["Class", "What to be sure of", "Practise free", "Class plan"],
    years: [["Class 4", "Long multiplication, division with remainders and equivalent fractions", ["Fractions", "/fractions/"], "c4"], ["Class 5", "Decimals, factors and multiples", ["Decimals", "/decimals/"], "c5"], ["Class 7", "Negative numbers, simple equations, and lines and angles", ["Angles and shapes", "/geometry/"], "c7"],
      ["Class 8", "Linear equations, squares and cubes, and percentages", ["Algebra", "/algebra/"], "c8"], ["Class 9", "Polynomials, coordinate geometry and triangles", ["Coordinates", "/coordinates/"], "c9"], ["Class 10", "Quadratics, trigonometry and statistics for the board exam", ["Statistics", "/statistics/"], "c10"]],
    times: [["All year", "Sunday to Thursday, 5 pm to 8 pm", "7:30 pm to 10:30 pm"], ["All year", "Saturday, 10 am to 1 pm", "12:30 pm to 3:30 pm"]],
    help: ["My child knows the formula but cannot start a word problem. Why?", "The hard part is turning words into maths, so practise only that. A rectangle is 4 cm longer than it is wide, and its perimeter is 28 cm. Name the width w, so the length is w + 4. Going all the way round gives 2(w + w + 4) = 28, so the width is <b>5 cm</b> and the length is <b>9 cm</b>. Ask your child to stop after writing the equation, and do five of those before solving any."],
    faqs: [["Do you teach CBSE from the NCERT book?", "Yes. Tell us the class and the chapter your child's school is on, and the teacher follows that order. For a British, American or other school, we follow that syllabus."], ["Does the class time change during the year?", "No. Saudi Arabia and India do not change their clocks, so the time stays the same all year. Saudi Arabia is two and a half hours behind India. We can move lessons in Ramadan if school hours change."]]
  }
};

// ---------- one page for all maths classes, and one for all coding classes ----------
const CLASS_PAGES = {
  maths: {
    path: "/classes/online-maths-classes/", crumb: "Online maths classes", h1: "Online maths classes for school students", title: "Online Maths Classes for Class 1 to 10 and 12: Fees",
    intro: "Live maths classes that follow your child's board and textbook, one to one or in a small group of up to 6. Choose a class to see its chapters, week by week.",
    heading: "What each class covers", head: ["Class", "First chapters in the plan"],
    rows: () => COURSES.filter(c => c.group === "maths").map(c => [c, c.weeks.slice(0, 3).map(w => w[1]).join("; ")]),
    faqs: [["Which boards do you teach?", "CBSE, ICSE and state boards. Tell us your board and textbook, and the teacher follows that order."],
      ["How do I know where my child should start?", "Take the free maths check. It asks eight questions for your child's grade and shows what is going well and what to practise. The teacher looks again in the demo class."]],
    next: ["Not sure where to start?", "Eight questions show what is going well and what to practise.", "/maths-check/", "Take the free maths check"], apps: ["mathwarmup", "percentcity", "eqquest"]
  },
  coding: {
    path: "/classes/coding-for-kids/", crumb: "Coding classes for kids", h1: "Online coding classes for kids", title: "Online Coding Classes for Kids: Courses, Ages & Fees",
    intro: "Live classes in Scratch, Python, web development, game development and AI, one to one or in a small group of up to 6. Each course has a weekly plan and a clear price.",
    heading: "Which course should my child start with?", head: ["Course", "A good choice if your child"],
    rows: () => Object.entries({ scratch: "is 7 to 11 and new to coding. They join blocks to make games, so there is no typing to slow them down.", games: "is 9 or older and wants to make games.", python: "is 10 or older and ready to type real code.",
      ai: "is 11 or older and curious about how AI works.", web: "is 12 or older and wants to build websites with HTML, CSS and JavaScript." }).map(([id, t]) => [COURSES.find(c => c.id === id), t]),
    faqs: [["Does my child need any experience?", "No. Each course starts from the beginning, and the teacher moves faster if your child already knows some of it."],
      ["What do we need at home?", "A computer with a browser and an internet connection. A laptop is best for typing code."]],
    next: ["Scratch or Python?", "A short answer by age, with something free to try in each.", "/parents/scratch-or-python/", "Help me choose"], apps: ["codekids", "pyquest", "loopquest"]
  }
};

// ---------- pieces used on every page ----------
const wa = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const DEMO = wa("Hi LearnFun! I would like to book a free demo class.");
const v = f => "?v=" + createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
const css = `/assets/style.css${v("src/style.css")}`;
const scripts = [["site.js", "site.js"], ["apps.js", "apps.js"], ["src/cards.js", "cards.js"], ["src/app.js", "app.js"]].map(([f, n]) => `<script defer src="/assets/${n}${v(f)}"></script>`).join("\n");
const script = (from, to) => `<script defer src="/assets/${to}${v(from)}"></script>`;
const ORG = {
  "@type": "EducationalOrganization", "@id": "https://learnfun.in/#org", name: "LearnFun", url: SITE.website + "/", logo: BASE + "/assets/icon-512.png",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: "+" + SITE.whatsapp, availableLanguage: ["English", "Hindi"] },
  sameAs: [SITE.instagram, SITE.facebook, SITE.linkedin],
  founder: { "@type": "Person", "@id": BASE + "/about/#ashkam", name: "Ashkam Anwar", jobTitle: "Founder and teacher", url: BASE + "/about/", sameAs: [SITE.linkedin, SITE.instagram] }
};
const options = (list, chosen) => list.map(([value, text]) => `<option value="${esc(value)}"${value === chosen ? " selected" : ""}>${esc(text)}</option>`).join("");

const booking = p => `<section class="book" id="book" aria-labelledby="book-title">
<div class="wrap">
<h2 id="book-title">${p.grade ? `Want a teacher for Grade ${p.grade}?` : p.course ? "Try a class free" : "Book a free demo class"}</h2>
<form id="bookForm" class="madlib" action="https://wa.me/${SITE.whatsapp}" target="_blank">
<p>My child is in <label><span class="sr">Grade</span><select id="bGrade">${options([["KG", "KG"], ...Array.from({ length: 12 }, (_, i) => [`Grade ${i + 1}`, `Grade ${i + 1}`])], `Grade ${p.grade || Number(/^c(\d+)$/.exec(p.course?.id)?.[1]) || 5}`)}</select></label>
and wants to learn <label><span class="sr">Subject</span><select id="bSubject">${options([...(p.course ? [[p.course.name, p.course.name]] : []), ...SITE.subjects.map(n => [n, n]), ["something else", "something else"]], p.course ? p.course.name : p.subject === "coding" ? "Coding" : "Maths")}</select></label>.
They need <label><span class="sr">What your child needs</span><select id="bNeed">${options(SITE.needs.map(n => [n, n]))}</select></label>.
We live in <label><span class="sr">Country</span><select id="bCountry">${options(Object.values(SITE.countries).map(([n]) => [n, n]), p.country ? SITE.countries[p.country][0] : "India")}</select></label>.</p>
<div class="actions"><button class="btn big ink" type="submit">Send on WhatsApp</button><a class="btn big" href="tel:${SITE.phone}">Call ${SITE.phoneText}</a></div>
<p class="note">This opens WhatsApp with your message ready to send. We reply with a time, the format and the fee before anything is booked.</p>
</form>
</div></section>`;

const footer = `<footer class="foot"><div class="wrap">
<div class="foot-top"><p class="foot-name">LearnFun</p>
<address><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp ${SITE.whatsappText}</a><a href="tel:${SITE.phone}">Call ${SITE.phoneText}</a><a href="${SITE.website}">learnfun.in</a><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a></address></div>
<nav aria-label="All pages"><h2>Free apps</h2><ul>${pages.map(p => `<li><a href="${p.path}">${esc(p.crumb)}</a></li>`).join("")}</ul>
<h2>Help for parents</h2><ul><li><a href="/about/">About the teacher</a></li><li><a href="/maths-check/">Free maths check</a></li>${GUIDES.map(g => `<li><a href="/parents/${g.slug}/">${esc(g.crumb)}</a></li>`).join("")}</ul>
<h2>Live classes</h2><ul><li><a href="/classes/">All classes and fees</a></li><li><a href="${ABROAD.path}">Classes for families abroad</a></li>${Object.values(PLACES).map(p => `<li><a href="${p.path}">${esc(p.crumb)}</a></li>`).join("")}${Object.values(CLASS_PAGES).map(g => `<li><a href="${g.path}">${esc(g.crumb)}</a></li>`).join("")}${COURSES.map(c => `<li><a href="${c.path}">${esc(c.name)}</a></li>`).join("")}</ul></nav>
</div></footer>`;

// ---------- live classes: what does your child need? ----------
// [id, button, what the parent tells us, the need chosen in the booking sentence, heading, what we do, an app they might use, page with the plans, price level, price words]
const NEEDS = [
  ["hard", "Maths feels hard", "My child finds maths hard.", "help with a hard topic", "We find the step where it goes wrong",
    ["Your child moves blocks, bars and number lines before they learn the rule.", "The teacher asks what they think, then works on one gap at a time.", "Practice starts easy and gets harder when they are ready."], "mathquest5", CLASS_PAGES.maths.path, "Foundation", "Maths up to Class 8"],
  ["ahead", "Needs a bigger challenge", "My child needs a bigger challenge.", "a bigger challenge", "Harder puzzles, and time to think",
    ["Math Kangaroo and Olympiad puzzles that do not look like homework.", "Your child explains the idea, then tries a harder twist.", "A log of mistakes shows what to try again."], "shapeshift", "/classes/maths-olympiad/", "Skills", "Contest maths"],
  ["exam", "Has an exam coming", "My child has an exam coming.", "exam practice", "A plan that leads up to the exam",
    ["We follow your board and your textbook.", "Exam-style questions, with every step of the working.", "A log of mistakes, so revision goes where it is needed."], "centum", CLASS_PAGES.maths.path, "Skills", "Class 9 and 10"],
  ["code", "Wants to code", "My child wants to learn coding.", "a good start", "They make things that run",
    ["Scratch from age 7, Python from 10 and websites from 12.", "Your child runs the program, breaks it and fixes it.", "They finish with a game or a project to show you."], "eightstrings", CLASS_PAGES.coding.path, "Foundation", "Scratch"],
  ["bored", "Gets bored in class", "My child gets bored in ordinary classes.", "more fun in learning", "Their hands and brain stay busy",
    ["They drag, build, type and test in every class.", "The teacher keeps asking questions, so nobody only watches.", "Ages 5 to 7 have shorter classes, 30 to 45 minutes."], "comicclub", "/classes/", "Foundation", "Classes up to Class 8"],
  ["other", "Something else", "I would like to talk about what my child needs.", "a good start", "Tell us, and we plan from there",
    ["Rubik's Cube, chess, abacus, or one topic before a test.", "The free demo class shows the teacher where your child is.", "You get the plan, the time and the fee before you pay anything."], "slippers", "/classes/", "Foundation", "Cube, chess and abacus"]
];
const needs = () => `<h3 class="need-ask" id="need-ask">What does your child need?</h3>
<div class="needs" role="group" aria-labelledby="need-ask">${NEEDS.map(([id, button], i) => `<button type="button" data-need="${id}" aria-controls="need-cards" aria-pressed="${!i}">${button}</button>`).join("")}</div>
<div id="need-cards">${NEEDS.map(([id, , says, want, title, lines, appId, to, level, words], i) => {
  const a = APPS.find(x => x.id === appId), p = SITE.prices[level];
  if (!a) throw new Error("build.mjs: NEEDS names an app that does not exist: " + appId);
  if (!SITE.needs.includes(want)) throw new Error("build.mjs: NEEDS uses a need that is not in site.js: " + want);
  return `<article class="need" id="need-${id}" data-want="${esc(want)}"${id === "code" ? ' data-learn="Coding"' : id === "ahead" ? ' data-learn="Olympiad maths"' : id === "other" ? "" : ' data-learn="Maths"'}${i ? " hidden" : ""}>
<a class="need-pic" href="${esc(a.page)}" data-app="${a.id}"><img src="/assets/thumbs/${a.id}.webp" alt="" width="480" height="300" loading="lazy" decoding="async"><span>Try one we made: <b>${esc(a.title)}</b></span></a>
<div><h4>${esc(title)}</h4><ul class="ticks">${lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
<p class="need-fee">${esc(words)}: from ${money(p.group[0])} a class in a small group, or ${money(p.one[0])} one to one.</p>
<div class="actions"><a class="btn big ink" href="${wa(`Hi LearnFun! ${says} I would like to book a free demo class.`)}" target="_blank" rel="noopener">Book a free demo</a><a class="btn big" href="${to}">See the weekly plans</a></div></div></article>`; }).join("\n")}</div>`;

// ---------- parents tell a friend what their child learned ----------
const shareText = a => `My child has been learning ${learned(a)} with ${a.title}, a free app from LearnFun. Your child can try it here: ${SITE.address}${a.page !== a.url ? a.page : "/"}#app=${a.id}`;
const tell = () => { const a = APPS.find(x => x.id === "soundcheck"), what = [...new Set(topicsOf(APPS).map(t => learned({ topic: t })))]; return `<section class="tell" id="share" aria-labelledby="tell-title"><div class="wrap">
<div><h2 id="tell-title">Learned something? Tell a friend</h2>
<p class="fill">My child has been learning <label><span class="sr">What your child has been learning</span><select id="tWhat">${options(what.map(w => [w, w]), learned(a))}</select></label> with <label><span class="sr">The app they used</span><select id="tApp">${options(APPS.filter(x => learned(x) === learned(a)).map(x => [x.id, x.title]), a.id)}</select></label>.</p></div>
<div><div class="bubble"><p id="tText">${esc(shareText(a))}</p></div>
<div class="actions"><a id="tWa" class="btn big ink" href="https://wa.me/?text=${encodeURIComponent(shareText(a))}" target="_blank" rel="noopener">Share on WhatsApp</a><button id="tCopy" class="btn big" type="button">Copy the message</button></div>
<p class="note">You can change the words before you send it. We would love to hear too: <a id="tUs" href="${wa(`Hi LearnFun! My child has been learning ${learned(a)} with ${a.title}. `)}" target="_blank" rel="noopener">tell LearnFun what your child learned</a>.</p></div>
</div></section>`; };

// ---------- live classes: picker, fees and reasons ----------
const country = `<label class="country">Prices for <select data-country>${options(Object.entries(SITE.countries).map(([k, [n]]) => [k, n]), "IN")}</select></label>`;
const path_ = c => `<ol class="path">${c.weeks.map(([when, topic, text], i) => `<li style="--i:${i}"><span class="when">${esc(when)}</span><h3>${esc(topic)}</h3><p>${esc(text)}</p></li>`).join("")}</ol>`;
const priceCard = (c, full) => `<div class="pay"><p><b>${money(c.group1)}</b> a class in a small group of up to 6</p><p><b>${money(c.one1)}</b> a class one to one</p>
<p class="len">${c.classes} live classes, ${c.perWeek} a week for ${c.span} weeks. The whole course is ${money(c.group1 * c.classes)} in a group or ${money(c.one1 * c.classes)} one to one.</p>
<div class="actions"><a class="btn ink" href="${wa(`Hi LearnFun! I would like a free demo class for ${c.name}.`)}" target="_blank" rel="noopener">Book a free demo</a>${full ? `<a class="btn" href="${c.path}">See the full plan</a>` : ""}</div></div>`;
const GROUPS = { maths: "School maths", coding: "Coding", contests: "Contests", skills: "Skills" };
const pickCourse = now => Object.entries(GROUPS).map(([g, title]) => `<div class="pickrow ${g}"><p>${title}</p><div>${COURSES.filter(c => c.group === g).map(c => `<a href="${c.path}" data-course="${c.id}"${c.id === now ? ' aria-current="true"' : ""}>${g === "maths" ? '<span class="sr">Class </span>' : ""}${esc(c.tile)}</a>`).join("")}</div></div>`).join("");
const courses = () => `<section class="courses" id="courses" aria-labelledby="courses-title"><div class="wrap">
<div class="side"><h2 id="courses-title">Pick a class. See every week.</h2>${country}</div>
<div class="picker">${pickCourse("c5")}</div>
<div id="plans">${COURSES.map(c => `<article class="plan" id="plan-${c.id}"${c.id === "c5" ? "" : " hidden"}><div class="plan-info"><h3>${esc(c.name)}</h3><p class="ages">${esc(c.ages)}</p><p>${esc(c.intro)}</p>${priceCard(c, true)}</div>${path_(c)}</article>`).join("\n")}</div>
</div></section>`;

const LEVELS = Object.entries(SITE.prices);
const fees = `<section class="fees" id="fees" aria-labelledby="fees-title"><div class="wrap">
<div class="side"><h2 id="fees-title">What it costs</h2>${country}</div>
<div class="calc" id="calc"><div>
<div class="seg" role="group" aria-label="Course type">${LEVELS.map(([k, p], i) => `<button type="button" data-level="${k}" aria-pressed="${!i}">${esc(p.label)}</button>`).join("")}</div>
<div class="seg" role="group" aria-label="Class size"><button type="button" data-size="group" aria-pressed="true">Small group, up to 6</button><button type="button" data-size="one" aria-pressed="false">One to one</button></div>
<label class="slide"><span>Drag the number of classes</span><input id="howMany" type="range" min="4" max="60" value="24"></label></div>
<p class="total" aria-live="polite"><span id="feeWhat">24 classes</span><b id="feeTotal" class="money" data-inr="${275 * 24}">${rupees(275 * 24)}</b><span id="feeEach">${rupees(275)} a class</span></p></div>
<div class="scroll"><table><caption>Price of one live class, for each learner</caption><thead><tr><th scope="col">Course</th><th scope="col">Class size</th><th scope="col">Under 20 classes</th><th scope="col">20 to 39</th><th scope="col">40 or more</th></tr></thead>
<tbody>${LEVELS.map(([, p]) => [["group", "Small group"], ["one", "One to one"]].map(([k, n], i) => `<tr>${i ? "" : `<th scope="rowgroup" rowspan="2">${esc(p.label)}</th>`}<td>${n}</td>${p[k].map(x => `<td>${money(x)}</td>`).join("")}</tr>`).join("")).join("")}</tbody></table></div>
<div class="incl"><div><h3>Included</h3><ul><li>Live classes with a real teacher</li><li>Class notes and practice questions</li><li>A WhatsApp message after each class</li><li>A progress update for parents every month</li><li>All ${APPS.length} apps on this site</li></ul></div>
<div><h3>Not included</h3><ul class="no"><li>Textbooks, or a Rubik's Cube</li><li>A computer or tablet, and internet</li><li>Exam and contest fees</li></ul></div>
<p>We confirm the fee, payment options, and refund and rescheduling terms in writing before you pay anything.</p></div>
</div></section>`;

const why = `<section class="why" id="why" aria-labelledby="why-title"><div class="wrap"><h2 id="why-title">Why learn with LearnFun</h2>
<ul class="comic">
<li class="a"><h3>Try it all before you pay</h3><p>Play ${APPS.length} apps today, free. Then join a free demo class with a real teacher. No payment details needed.</p></li>
<li class="b"><h3>Your child does the work</h3><p>They drag, build, type and test in every class, and say why it works.</p></li>
<li class="c"><h3>You know what happened</h3><div class="bubble"><p>Today: equivalent fractions</p><p>Homework: 6 questions, sent as a link</p><p>Next: adding unlike fractions</p></div><p class="eg">An example of the message you get after class</p></li>
<li class="d"><h3>We start where your child is</h3><p>Tell us the board, the textbook and the topic that feels hard. The teacher starts there.</p></li>
<li class="e"><h3>Prices in the open</h3><p>Every price is on this page. Longer courses cost up to 12% less a class.</p></li>
<li class="f"><h3>Honest with you</h3><p>We do not promise marks or ranks. We show you what your child has learned and what still needs work.</p></li>
</ul></div></section>`;

const header = home => `<header class="bar"><div class="wrap">
<a class="brand" href="/" aria-label="LearnFun home"><span class="brand-mark" aria-hidden="true"></span>LearnFun</a>
<label class="search"><span class="sr">Search all apps</span><input id="q" type="search" placeholder="Search ${APPS.length} apps" autocomplete="off"></label>
${home ? `<nav class="bar-nav" aria-label="Main"><a href="#classes">Live classes</a><a href="#best">Free apps</a><a href="/videos/">Videos</a><a href="/maths-check/">Maths check</a><a href="#fees">Fees</a></nav>` : ""}
<button id="pick" class="btn" type="button" aria-pressed="false">Make a list</button>
<a class="btn ink cta" href="${DEMO}" target="_blank" rel="noopener">Book a free demo</a>
</div></header>`;

const shell = `<section id="tray" class="tray" aria-label="Your list" hidden>
<strong id="count" aria-live="polite"></strong>
<label class="tray-name"><span class="sr">List name</span><input id="listName" type="text" maxlength="60" placeholder="List name, like Friday homework"></label>
<div class="tray-actions"><button id="listCopy" class="btn ink" type="button">Copy link</button><button id="listWa" class="btn" type="button">WhatsApp</button><button id="listOpen" class="btn" type="button">Preview</button><button id="listClear" class="btn plain" type="button">Clear</button></div>
</section>
<section id="cheer" class="cheer" aria-label="Share this app or book a class" hidden>
<p><b id="cheerTitle"></b> <span id="cheerText"></span></p>
<div class="actions"><a id="cheerWa" class="btn ink" target="_blank" rel="noopener">Share on WhatsApp</a><a id="cheerDemo" class="btn" target="_blank" rel="noopener">Book a free demo</a></div><button id="cheerClose" type="button" aria-label="Close">✕</button></section>
<a id="float" class="btn ink float" href="${DEMO}" target="_blank" rel="noopener">Book a free demo</a>`;

const panel = `data-panel="/assets/videos-panel.js${v("src/videos-panel.js")}" data-list="${v("videos.js").slice(1)}"`;
const player = `<section id="player" class="player" aria-label="App" hidden>
<div class="player-bar"><button id="back" class="btn" type="button" aria-label="Close this app">← <span id="backText">Back</span></button><p id="playerTitle"></p>
<div class="player-actions"><button id="prev" class="btn" type="button" aria-label="Previous app">‹</button><button id="next" class="btn" type="button" aria-label="Next app">›</button><button id="playerVideos" class="btn" type="button" ${panel}><span aria-hidden="true">▶\uFE0E</span> Videos</button><button id="playerShare" class="btn wide" type="button">Copy link</button><a id="full" class="btn" target="_blank" rel="noopener" aria-label="Full page"><span class="wide">Full page</span><span class="narrow" aria-hidden="true">⤢</span></a></div></div>
<div id="stage" class="stage"></div></section>
<div id="toast" class="toast" role="status"></div>`;

// Google shows about 160 characters, so a description ends at the last whole sentence that fits
const brief = t => { const all = t.split(/(?<=[.!?]) (?=[A-Z0-9&<|])/); let s = ""; for (const x of all) { if (s && (s + " " + x).length > 165) break; s = s ? s + " " + x : x; } if (s.length < 80) s = t; return s.length <= 200 ? s : s.slice(0, 160).replace(/[ ,;:]+\S*$/, "") + "…"; };

function html(p, main) {
  const url = BASE + p.path, graph = { "@context": "https://schema.org", "@graph": p.schema };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(brief(p.description))}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#FFD23F">
<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(brief(p.description))}">
${p.image ? `<meta property="og:image" content="${BASE + p.image}"><meta property="og:image:width" content="480"><meta property="og:image:height" content="300"><meta property="og:image:alt" content="${esc(p.crumb)}">` : `<meta property="og:image" content="${BASE}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="LearnFun: maths you can play, code you can run">`}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/icon-180.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/bangers.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/baloo-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${css}">
${scripts}${p.scripts || ""}
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
</head>
<body class="${p.kind}"${p.place ? ` data-place="${p.place}"` : ""}${p.grade ? ` data-grade="${p.grade}"` : ""}${p.subject ? ` data-subject="${p.subject}"` : ""}${p.topic ? ` data-topic="${esc(p.topic)}"` : ""} data-name="${esc(p.crumb || "LearnFun")}">
<a class="skip" href="#main">Skip to the main content</a>
<div id="library">
${header(p.kind === "home")}
<main id="main" tabindex="-1">
<section id="found" class="found wrap" hidden><div class="head"><h1 id="heading" aria-live="polite"></h1><button id="shareFound" class="btn" type="button">Copy this page's link</button></div><div id="foundApps"></div></section>
<div id="page">
${main}
</div>
</main>
${footer}
${shell}
</div>
${player}
</body>
</html>
`;
}

// ---------- class pages ----------
const gradeClass = p => {
  const c = p.grade && COURSES.find(x => x.id === (p.grade < 3 ? "c1" : "c" + p.grade));
  return c ? `<aside class="band"><div class="wrap"><p><b>${esc(c.name)}, live online.</b> Planned around what your child needs. ${c.classes} classes over ${c.span} weeks, from ${money(c.group1)} a class.</p><p class="band-links">${p.grade <= 10 ? `<a class="btn" href="/maths-check/?grade=${p.grade}">Take the maths check</a>` : ""}<a class="btn" href="${c.path}">See the weekly plan</a></p></div></aside>`
    : `<aside class="band"><div class="wrap"><p><b>Like these apps? Learn live with a teacher.</b> Classes are planned around what your child needs, one to one or in a small group of up to 6.</p><p class="band-links"><a class="btn" href="${p.subject === "coding" ? CLASS_PAGES.coding.path : p.subject === "maths" ? CLASS_PAGES.maths.path : "/classes/"}">See the classes</a><a class="btn" href="#book">Book a free demo</a></p></div></aside>`;
};
const crumbs = trail => ({ "@type": "BreadcrumbList", itemListElement: trail.map(([name, to], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + to })) });
const lead = (trail, h1, intro, tone, extra = "") => `<div class="lead ${tone}"><div class="wrap"><p class="trail">${trail.map(([n, to]) => `<a href="${to}">${esc(n)}</a>`).join(" / ")}</p><h1>${esc(h1)}</h1><p class="intro">${esc(intro)}</p>${extra}</div></div>`;
const TONE = { maths: "blue", coding: "purple", contests: "yellow", skills: "green" };

function coursePage(c) {
  const isMaths = c.group === "maths", topics = c.weeks.map(w => w[1]);
  const title = c.title ? c.title + " | LearnFun" : `${isMaths ? `${c.name.replace(" maths", "")} Online Maths Classes: Syllabus & Fees` : `Online ${c.h1.replace(/ online$/, "").replace(/ online classes$/, " classes").replace(/\b[a-z]/g, (m, i, s) => /^(for|and)\b/.test(s.slice(i)) || s[i - 1] === "'" ? m : m.toUpperCase())}: Plan & Fees`} | LearnFun`;
  const faqs = [
    [`How much do ${c.name} online classes cost?`, `In India, a small group class is ${rupees(c.group1)} and one to one is ${rupees(c.one1)}. The full course of ${c.classes} classes is ${rupees(c.group1 * c.classes)} in a group or ${rupees(c.one1 * c.classes)} one to one. ${ABROAD.short(c)}`],
    ["Is the demo class free?", "Yes. It is a normal class with a real teacher, and you do not need to give any payment details."],
    isMaths ? ["Which boards do you teach?", "CBSE, ICSE and state boards. Tell us your board and textbook, and the teacher follows that order."] : ["Does my child need any experience?", c.id === "ai" ? "No. Reading and typing comfortably is enough to begin." : c.group === "contests" ? "No. The teacher checks school topics first, then adds harder problems." : "No. The course starts from the beginning, and the teacher moves faster if your child already knows some of it."],
    ["What if my child needs more time?", "The teacher can slow down on a topic, and we can add classes. The plan changes to suit the learner every few classes."]
  ];
  const more = COURSES.filter(x => x !== c && x.group === c.group);
  return html({
    kind: "listing", path: c.path, crumb: c.name, title, course: c,
    description: `${c.h1}: ${c.classes} live classes over ${c.span} weeks, covering ${and(topics.slice(0, 4).map(t => t.toLowerCase()))}. From ${rupees(c.group1)} a class. Book a free demo.`,
    schema: [ORG, {
      "@type": "Course", name: c.h1, description: c.intro, url: BASE + c.path, provider: { "@id": ORG["@id"] }, inLanguage: "en", about: topics, typicalAgeRange: c.ages.replace(/[^\d]*(\d+) to (\d+).*/, "$1-$2").replace(/[^\d]*(\d+) and up.*/, "$1-"),
      offers: [["Small group", c.group1], ["One to one", c.one1]].map(([name, n]) => ({ "@type": "Offer", name, category: "Paid", price: n * c.classes, priceCurrency: "INR", url: BASE + c.path })),
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseSchedule: { "@type": "Schedule", repeatFrequency: "Weekly", repeatCount: c.span, duration: "PT1H" } }
    }, crumbs([["Home", "/"], ["Classes and fees", "/classes/"], [c.name, c.path]])]
  }, `${lead([["Home", "/"], ["Classes and fees", "/classes/"]], c.h1, c.intro, TONE[c.group], `<p class="facts"><span>${esc(c.ages)}</span><span>${c.classes} live classes</span><span>${c.span} weeks</span><span>From ${money(c.group1)} a class</span></p>`)}
<div class="wrap course"><div class="plan"><div class="plan-info"><h2>What it costs</h2>${country}${priceCard(c)}</div>
<div><h2>${isMaths ? `${esc(c.name)} chapters, week by week` : "The plan, week by week"}</h2>${path_(c)}<p class="note">The order and pace change to suit your child${isMaths ? "'s board and textbook" : ""}.</p></div></div>
<div class="two"><section><h2>What your child works towards</h2><ul class="ticks">${c.aims.map(a => `<li>${esc(a)}</li>`).join("")}</ul></section>
<section><h2>Where children get stuck, and how we help</h2><dl>${c.stuck.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl></section></div>
${isMaths && c.id !== "c12" ? `<aside class="nudge"><p><b>Not sure this is the right place to start?</b> Eight questions show what is going well and what to practise.</p><a class="btn ink" href="/maths-check/?grade=${/^c(\d+)$/.exec(c.id)[1]}">Take the free maths check</a></aside>` : ""}
<section id="results"><h2>Try these free before you join</h2>${cards(ranked(c.apps))}</section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>
${c.id === "web" ? `<section><h2>Read the lessons first</h2><p class="note">${lessons.length} free lessons cover the same ground, from a first web page to a portfolio.</p>${lessonList([1, 8, 18, 24, 36, 42].map(id => lessons.find(l => l.id === id)))}<p class="actions"><a class="btn" href="${COURSE.path}">See all ${lessons.length} lessons</a></p></section>` : ""}
<nav class="chips" aria-label="Other classes">${CLASS_PAGES[c.group] ? `<a href="${CLASS_PAGES[c.group].path}">${esc(CLASS_PAGES[c.group].crumb)}</a>` : ""}${more.map(x => `<a href="${x.path}">${esc(x.name)}</a>`).join("")}<a href="${ABROAD.path}">Classes for families abroad</a><a href="/classes/">All classes and fees</a></nav></div>
${why}
${booking({ course: c, grade: 0 })}`);
}

const courseTable = g => `<div class="scroll"><table class="all"><thead><tr><th scope="col">Course</th><th scope="col">For</th><th scope="col">Length</th><th scope="col">Small group</th><th scope="col">One to one</th></tr></thead><tbody>${COURSES.filter(c => c.group === g).map(c => `<tr><th scope="row"><a href="${c.path}">${esc(c.name)}</a></th><td>${esc(c.ages)}</td><td>${c.classes} classes, ${c.span} weeks</td><td>${money(c.group1)}</td><td>${money(c.one1)}</td></tr>`).join("")}</tbody></table></div>`;

function classGroupPage(g) {
  const p = CLASS_PAGES[g], list = COURSES.filter(c => c.group === g), low = k => Math.min(...list.map(c => c[k])), high = k => Math.max(...list.map(c => c[k]));
  const faqs = [
    ["How much do the classes cost?", `In India, a small group class costs ${rupees(low("group1"))} to ${rupees(high("group1"))}, and one to one costs ${rupees(low("one1"))} to ${rupees(high("one1"))}. It depends on the course. ${ABROAD.short({ group1: low("group1"), one1: low("one1") }, "Outside India, prices start at ")}`],
    ["Is the demo class free?", "Yes. It is a normal class with a real teacher, and you do not need to give any payment details."], ...p.faqs
  ];
  const [q, text, to, go] = p.next;
  return html({
    kind: "listing", path: p.path, crumb: p.crumb, title: p.title + " | LearnFun", description: `${p.intro} Book a free demo class.`,
    schema: [ORG, { "@type": "ItemList", name: p.h1, itemListElement: list.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: BASE + c.path })) }, crumbs([["Home", "/"], ["Classes and fees", "/classes/"], [p.crumb, p.path]])]
  }, `${lead([["Home", "/"], ["Classes and fees", "/classes/"]], p.h1, p.intro, TONE[g], `<p class="facts"><span>${list.length} courses</span><span>From ${money(low("group1"))} a class</span><span>Free demo class</span></p>`)}
<div class="wrap course both"><section>${country}<h2>Courses and fees</h2>${courseTable(g)}<p class="note">Prices are for one live class.</p></section>
<section><h2>${esc(p.heading)}</h2><div class="scroll"><table class="facts-table"><thead><tr>${p.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${p.rows().map(([c, t]) => `<tr><th scope="row"><a href="${c.path}">${esc(c.name)}</a></th><td>${esc(t)}</td></tr>`).join("")}</tbody></table></div></section>
<aside class="nudge"><p><b>${esc(q)}</b> ${esc(text)}</p><a class="btn ink" href="${to}">${esc(go)}</a></aside>
<section id="results"><h2>Try these free before you join</h2>${cards(ranked(p.apps))}</section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div></div></section></div>
${why}
${booking({ subject: g })}`);
}

// ---------- one page for each HTML, CSS and JavaScript lesson ----------
const words = t => esc(t).split(/(`` .+? ``|`[^`]+`)/).map(x => /^`.+`$/.test(x) ? `<code>${x.replace(/^(``|`)\s?|\s?(``|`)$/g, "")}</code>` : x.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")).join("").replace(/\*\*/g, "");
const prose = t => t.split(/\n+(?=- )|(?<=\n- .*)\n(?!- )|\n{2,}/).map(b => b.trim()).filter(Boolean).reduce((out, b) => {
  if (!b.startsWith("- ")) return [...out, `<p>${words(b).replace(/\n/g, "<br>")}</p>`];
  const li = `<li>${words(b.slice(2))}</li>`;
  return out.at(-1)?.startsWith("<ul") ? [...out.slice(0, -1), out.at(-1).replace("</ul>", li + "</ul>")] : [...out, `<ul class="ticks">${li}</ul>`];
}, []).join("");
const code = (t, name) => `<figure class="code"><figcaption>${name}</figcaption><pre tabindex="0"><code>${esc(t)}</code></pre></figure>`;
const LANG = { html: "HTML", css: "CSS", js: "JavaScript" };
function example(l, e) {
  const has = ["html", "css", "js"].filter(k => e[k]);
  if (e.js) return `${code(e.js, "JavaScript")}${has.length > 1 ? `<details class="rest"><summary>The HTML and CSS for this example</summary>${has.filter(k => k !== "js").map(k => code(e[k], LANG[k])).join("")}</details>` : ""}`;
  const doc = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><style>body{font-family:system-ui,sans-serif}</style>${e.css ? `<style>${e.css}</style>` : ""}${e.html || ""}`;
  return `<div class="pair"><div>${(l.world === "css" ? ["css", "html"] : has).filter(k => e[k]).map(k => code(e[k], LANG[k])).join("")}</div><figure class="code result"><figcaption>What you see</figcaption><iframe title="What this example looks like" loading="lazy" sandbox srcdoc="${esc(doc)}"></iframe></figure></div>`;
}
function lessonPage(l, i) {
  const trail = [["Home", "/"], ["Coding", "/coding/"], [COURSE.name, COURSE.path]], web = COURSES.find(c => c.id === "web"), open = `/play/codequest-kids/#/lesson/${l.id}`;
  const near = [lessons[i - 1], lessons[i + 1]], plain = t => t.replace(/[`*]/g, "");
  return html({
    kind: "listing", path: l.path, crumb: l.title, title: `${l.q} | LearnFun`, description: l.a,
    schema: [ORG, { "@type": "LearningResource", name: l.q, description: l.a, url: BASE + l.path, learningResourceType: "Lesson", educationalLevel: "Beginner", typicalAgeRange: "9-18", teaches: l.goals.map(plain), inLanguage: "en", isAccessibleForFree: true, provider: { "@id": ORG["@id"] }, isPartOf: { "@type": "CreativeWork", name: "HTML, CSS and JavaScript for kids", url: BASE + COURSE.path } }, crumbs([...trail, [l.title, l.path]])]
  }, `${lead(trail, l.q, l.a, "purple", `<p class="facts"><span>Lesson ${l.id} of ${lessons.length}: ${esc(l.title)}</span><span>Ages 9 and up</span><span>Free</span></p><div class="actions"><a class="btn big ink" href="${open}">Try it in the editor</a></div>`)}
<article class="wrap course guide lesson">
<section><h2>What you will learn</h2><ul class="ticks">${l.goals.map(g => `<li>${words(g)}</li>`).join("")}</ul></section>
${l.concepts.map(c => `<section><h2>${esc(c.title)}</h2>${prose(c.body)}${example(l, c.example)}<p><b>Watch out:</b> ${words(c.bug)}</p>${c.goDeeper ? `<p><b>Go deeper:</b> ${words(c.goDeeper).replace(/\n/g, "<br>")}</p>` : ""}</section>`).join("\n")}
<section><h2>Quick reference</h2><div class="scroll"><table class="facts-table ref"><thead><tr><th scope="col">Code</th><th scope="col">What it does</th></tr></thead><tbody>${l.cheatSheet.map(x => `<tr><td><code>${esc(x.code)}</code></td><td>${words(x.label)}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Check yourself</h2>${l.quiz.map(q => `<div class="ask"><p>${words(q.q)}</p>${q.code ? code(q.code, "Code") : ""}<ul>${q.options.map(o => `<li><code>${esc(plain(o))}</code></li>`).join("")}</ul><details><summary>Show the answer</summary><p><code>${esc(plain(q.options[q.answer]))}</code></p><p>${words(q.explain)}</p></details></div>`).join("")}</section>
<section><h2>Build something with it</h2>${l.projects.map((p, n) => `<h3>${esc(p.title)}</h3><p class="kind">${n ? "On your own" : "Step by step"}</p>${prose(p.brief)}`).join("")}<p class="actions"><a class="btn big ink" href="${open}">Open this lesson in the editor</a></p><p class="note">The editor is free, with no email or password. It checks your code and saves your work in your browser.</p></section>
<aside class="nudge"><p><b>Want a teacher beside you?</b> ${esc(web.name)} classes are live, for ages 12 and up, from ${money(web.group1)} a class.</p><a class="btn ink" href="${web.path}">See the weekly plan</a></aside>
<nav class="near" aria-label="Other lessons">${near.map((x, n) => x ? `<a href="${x.path}" rel="${n ? "next" : "prev"}"><small>${n ? "Next" : "Previous"} lesson</small>${esc(x.q)}</a>` : "").join("")}<a href="${COURSE.path}"><small>The whole course</small>All ${lessons.length} lessons</a></nav></article>
${booking({ course: web })}`);
}

function placePage(k) {
  const p = PLACES[k], f = n => ABROAD.fee(k, n), at = id => COURSES.find(c => c.id === id), low = at("c5"), high = at("c10"), where = SITE.countries[k][0], math = k === "US" || k === "CA" ? "math" : "maths", top = { GB: "Year 9", US: "Grade 8", CA: "Grade 8", AU: "Year 8", SG: "Secondary 2" }[k] || "Class 8";
  const faqs = [
    [`How much does an online ${math} tutor cost in ${where}?`, `With LearnFun, a one-hour class up to ${top} is ${f(low.group1)} in a small group or ${f(low.one1)} one to one. For older students it is ${f(high.group1)} or ${f(high.one1)}. Longer courses cost a little less a class and shorter ones a little more.`],
    ...p.faqs, ["Is the first class free?", "Yes. The demo is a normal class with a real teacher, and you do not need to give any payment details."]
  ];
  return html({
    kind: "listing", place: k, path: p.path, crumb: p.crumb, title: p.title + " | LearnFun", description: `Live online ${math} lessons for children in ${where}, from ${f(low.group1)} a class in a small group or ${f(low.one1)} one to one. See topics by year and lesson times. First class free.`,
    schema: [ORG, { "@type": "Service", name: p.h1, description: p.intro, url: BASE + p.path, serviceType: `Online ${math} tutoring`, provider: { "@id": ORG["@id"] }, areaServed: { "@type": "Country", name: where.replace(/^the /, "") } }, crumbs([["Home", "/"], ["Classes and fees", "/classes/"], ["Families abroad", ABROAD.path], [p.crumb, p.path]])]
  }, `${lead([["Home", "/"], ["Classes and fees", "/classes/"], ["Families abroad", ABROAD.path]], p.h1, p.intro, "green", `<p class="facts"><span>From ${f(low.group1)} a class</span><span>One to one from ${f(low.one1)}</span><span>First class free</span></p><div class="actions"><a class="btn big ink" href="#book">Book a free demo class</a></div>`)}
<div class="wrap course both"><section><h2>${p.heading}</h2><div class="scroll"><table class="facts-table"><thead><tr>${p.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${p.years.map(([y, t, [n, to], id]) => `<tr><th scope="row">${y}</th><td>${t}</td><td><a href="${to}">${n}</a></td><td><a href="${at(id).path}">${esc(at(id).name)}</a></td></tr>`).join("")}</tbody></table></div>
<p class="note">Class plans use India's class names${k === "GB" ? ", which are one number lower than the UK school year" : ""}. The teacher changes the order to match your child's school.</p></section>
<section><h2>Lesson times</h2><div class="scroll"><table class="all"><thead><tr><th scope="col">Season</th><th scope="col">In ${where}</th><th scope="col">In India</th></tr></thead><tbody>${p.times.map(([s, a, b]) => `<tr><th scope="row">${s}</th><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table></div><p class="note">These are the times that usually work. Tell us what suits you, and we agree a time before anything is booked.</p></section>
<section class="help"><h2>${p.help[0]}</h2><p>${p.help[1]}</p></section>
<section class="help"><h2>Who teaches?</h2><p>LearnFun was started by Ashkam Anwar, who has taught children maths and coding since 2020. <a href="/about/">Read about the teacher</a>.</p></section>
<aside class="nudge"><p><b>Not sure where to start?</b> Eight questions show what is going well and what to ${k === "US" ? "practice" : "practise"}.</p><a class="btn ink" href="/maths-check/">Take the free ${math} check</a></aside>
<section id="results"><h2>Try these free before you join</h2>${cards(["mathwarmup", "percentcity", "eqquest"].map(id => APPS.find(a => a.id === id)))}</section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${b}</p></details>`).join("")}</div></div></section>
<nav class="chips" aria-label="Other pages">${Object.values(PLACES).filter(x => x !== p).map(x => `<a href="${x.path}">${esc(x.crumb)}</a>`).join("")}<a href="${ABROAD.path}">All countries</a><a href="/classes/coding-for-kids/">Coding classes</a></nav></div>
${why}
${booking({ country: k })}`);
}

function abroadPage() {
  const h1 = "Online maths and coding classes for Indian families abroad", name = k => SITE.countries[k][0].replace(/^the /, ""), at = id => COURSES.find(c => c.id === id), low = at("c5"), high = at("c10"), f = ABROAD.fee;
  const intro = "Live classes with a teacher in India, at a time that suits your country, taught to your child's own school syllabus. One to one, or in a small group of up to 6.";
  const table = (head, rows) => `<div class="scroll"><table class="all"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const faqs = [
    ["Can my child follow CBSE while living abroad?", "Yes. Tell us the class, the board and the textbook, and the teacher follows that order. Children who go to a British, American or other school can follow that syllabus instead."],
    ["We may move back to India. Can you help my child catch up?", "Yes. The teacher finds the topics your child has not met yet and teaches those first. Our free maths check is a good place to begin."],
    ["What happens when the clocks change?", "Your class stays at the same time where you live. India does not change its clocks, so we agree the new time in India with you."],
    ["How much do classes cost outside India?", `For maths up to Class 8, a small group class is ${ABROAD.rows.slice(0, 5).map(([k]) => `${f(k, low.group1)} in ${SITE.countries[k][0]}`).join(", ")}. The table on this page has every country, with one to one prices.`],
    ["Is the demo class free?", "Yes. It is a normal class with a real teacher, and you do not need to give any payment details."]
  ];
  return html({
    kind: "listing", path: ABROAD.path, crumb: "Classes for families abroad", title: "Online Maths Tuition for Indian Kids Abroad: Fees | LearnFun",
    description: `Live online maths and coding tuition for NRI children in the UAE, US, UK, Saudi Arabia, Singapore, Canada and Australia. From ${f("AE", low.group1)} or ${f("US", low.group1)} a class. Free demo.`,
    schema: [ORG, { "@type": "Service", name: h1, description: intro, url: BASE + ABROAD.path, serviceType: "Online tuition", provider: { "@id": ORG["@id"] }, areaServed: ABROAD.rows.map(([k]) => ({ "@type": "Country", name: name(k) })) }, crumbs([["Home", "/"], ["Classes and fees", "/classes/"], ["Families abroad", ABROAD.path]])]
  }, `${lead([["Home", "/"], ["Classes and fees", "/classes/"]], h1, intro, "green", `<p class="facts"><span>7 countries</span><span>Your time zone</span><span>Your currency</span><span>Free demo class</span></p><div class="actions"><a class="btn big ink" href="#book">Book a free demo class</a></div>`)}
<div class="wrap course both"><section><h2>Fees for one class, by country</h2>${table(["Country", "Up to Class 8, small group", "Up to Class 8, one to one", "Class 9, 10 and coding, small group", "Class 9, 10 and coding, one to one"], ABROAD.rows.map(([k]) => [name(k), f(k, low.group1), f(k, low.one1), f(k, high.group1), f(k, high.one1)]))}
<p class="note">These are for courses of 20 to 39 classes, like most of ours. Shorter courses cost a little more a class and longer ones a little less. We agree the price in writing before anything is booked.</p></section>
<section><h2>Class times where you live</h2>${table(["Country", "A time families often choose", "In India", "School systems"], ABROAD.rows.map(([k, page, school, there, india]) => [`<a href="${PLACES[k]?.path || `${SITE.website}/classes-abroad/${page}`}">${name(k)}</a>`, there, india, school]))}
<p class="note">Times in the UK, US, Canada and Australia move by an hour when the clocks change. Open a country for more times and the school tests there.</p></section>
<section><h2>What is my child's class called in India?</h2>${table(["India", "US and Canada", "UK", "Australia", "Singapore"], [1, 3, 5, 6, 8, 10].map(n => { const c = at(n < 3 ? "c1" : "c" + n); return [`<a href="${c.path}">Class ${n}</a>`, "Grade " + n, "Year " + (n + 1), "Year " + n, n < 7 ? "Primary " + n : "Secondary " + (n - 6)]; }))}
<p class="note">This is a close match, not an exact one. Birthdays and school calendars differ, so the teacher checks what your child already knows.</p></section>
<section><h2>What families abroad ask us to teach</h2><ul class="ticks"><li><a href="/classes/online-maths-classes/">School maths</a>, for CBSE, ICSE or the local syllabus</li><li><a href="/classes/abacus-vedic-maths/">Abacus and Vedic maths</a>, for quick mental sums</li><li><a href="/classes/python/">Python</a> and <a href="/classes/scratch-coding/">Scratch</a></li><li><a href="/classes/math-kangaroo/">Math Kangaroo</a> and <a href="/classes/maths-olympiad/">olympiad practice</a></li><li><a href="/classes/rubiks-cube/">Rubik's Cube</a> and <a href="/classes/chess/">chess</a></li></ul></section>
<aside class="nudge"><p><b>Not sure of the right class?</b> Eight questions show what is going well and what to practise.</p><a class="btn ink" href="/maths-check/">Take the free maths check</a></aside>
<section id="results"><h2>Try these free before you join</h2>${cards(["swarquest", "mathwarmup", "percentcity"].map(id => APPS.find(a => a.id === id)))}</section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div></div></section></div>
${why}
${booking({})}`);
}

function classesPage() {
  const h1 = "Online classes and fees", intro = `${COURSES.length} live courses in school maths, coding, contests, cube, chess and abacus. Choose one to see what is taught each week.`;
  return html({
    kind: "listing", path: "/classes/", crumb: "Classes and fees", title: "Online Classes for Kids: Maths & Coding Courses and Fees | LearnFun",
    description: `Live online classes for Class 1 to 12: maths, coding, Python, AI, olympiad, Rubik's Cube and chess. Weekly plans and fees from ${rupees(275)} a class. Free demo.`,
    schema: [ORG, { "@type": "ItemList", name: h1, itemListElement: COURSES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: BASE + c.path })) }, crumbs([["Home", "/"], ["Classes and fees", "/classes/"]])]
  }, `${lead([["Home", "/"]], h1, intro, "yellow")}
<div class="wrap hub">${country}${Object.entries(GROUPS).map(([g, t]) => `<section class="topic"><h2>${CLASS_PAGES[g] ? `<a href="${CLASS_PAGES[g].path}">${t}</a>` : t}</h2>${courseTable(g)}</section>`).join("")}
<aside class="nudge"><p><b>Living outside India?</b> See fees in your currency, class times and what your child's year is called in India.</p><a class="btn ink" href="${ABROAD.path}">Classes for families abroad</a></aside>
<p class="note">Prices are for one live class. LearnFun also teaches school subjects, languages, music and more. <a href="${SITE.website}/online-courses">See every course on learnfun.in</a></p></div>
${fees}
${why}
${booking({})}`);
}

// ---------- who teaches ----------
const ABOUT = "/about/";
function aboutPage() {
  const h1 = "Hello, I'm Ashkam", intro = "I started LearnFun. I teach maths, coding and the Rubik's Cube live online, and I build the free apps on this site.";
  const faqs = [
    ["Can I meet the teacher before I pay?", "Yes. The demo class is free, and you do not need to give any payment details. Sit beside your child and ask anything you like."],
    ["Where are you based?", "In Jharkhand, India. Classes are online, and we agree a time that suits your country."],
    ["Which boards do you teach?", "CBSE, ICSE and state boards, and international curricula such as IGCSE and IB. Tell me your textbook and the class follows its order."],
    ["How will I know what my child did?", "You get a WhatsApp message after every class with what was studied, the homework and links to practise."]
  ];
  return html({
    kind: "listing", path: ABOUT, crumb: "About the teacher", title: "Ashkam Anwar: Online Maths and Coding Teacher | LearnFun",
    description: "Meet Ashkam Anwar, founder of LearnFun. Teaching children since 2020: maths, coding and the Rubik's Cube, live online from India. The demo class is free.",
    schema: [ORG, { "@type": "ProfilePage", url: BASE + ABOUT, name: h1, mainEntity: { "@id": ORG.founder["@id"] } }, crumbs([["Home", "/"], ["About the teacher", ABOUT]])]
  }, `${lead([["Home", "/"]], h1, intro, "yellow", `<p class="actions"><a class="btn big ink" href="#book">Book a free demo</a><a class="btn big" href="/classes/">See classes and fees</a></p>`)}
<article class="wrap course guide">
<section><h2>What I have taught</h2><ul class="ticks"><li>School students since 2020, one to one and in small groups.</li><li>Maths, Olympiad preparation, Python and web development.</li><li>Rubik's Cube courses for children from 2021 to 2024, including speed-solving and blindfold methods.</li></ul></section>
<section><h2>What I studied</h2><ul class="ticks"><li>Bachelor of Computer Applications (BCA), IGNOU.</li><li>Full stack web development certificate, Intellipaat, 2024.</li></ul></section>
<section><h2>How a class works</h2><p>Your child does the work: moves a model, solves a puzzle or runs some code. I ask what they think, find the step that goes wrong, and start there. When it is easy, we go harder.</p><p>I made ${APPS.length} free learning apps, so practice at home can match the class. <a href="/play/">Try a few with your child</a> before you decide anything.</p></section>
<section><h2>See for yourself</h2><p>Start with the <a href="/maths-check/">free five-minute maths check</a>. It shows which topics are going well and which need practice. Then send me the result on <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a> and we can plan a free demo class. You can also find me on <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>.</p></section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>
</article>
${booking({})}`);
}

// ---------- the maths check ----------
function checkPage() {
  const grades = Object.keys(SKILLS.GRADES), h1 = "Free maths check for Grades 1 to 10";
  const intro = "Eight questions for your child's grade, about five minutes, no timer. If one is missed, we ask another like it, so a slip does not count as a gap.";
  const faqs = [
    ["Do I need to sign up?", "No. There is no login and no email. The answers stay on your screen unless you choose to send the result on WhatsApp."],
    ["Which grade should we choose?", "Choose the grade your child is in now. If most topics are missed, try the grade before. That often shows where the gap began."],
    ["Should I help my child?", "Read the question aloud if it helps, but let them answer. Not sure yet is a useful answer, because it stops lucky guesses."],
    ["Can my child take it again?", "Yes. The numbers change every time."],
    ["How accurate is it?", "It is a quick look at eight topics, not an exam. A teacher learns much more from watching your child think, which is what the free demo class is for."]
  ];
  return html({
    kind: "listing", path: "/maths-check/", crumb: "Maths check", title: "Free Maths Check for Grades 1 to 10: Find the Gaps | LearnFun",
    description: "A free five-minute maths check for Grades 1 to 10. Eight questions show which topics are going well, which need practice, and the free games that help. No sign-up.",
    scripts: "\n" + [["courses.js", "courses.js"], ["src/skills.js", "skills.js"], ["src/check.js", "check.js"]].map(([f, n]) => script(f, n)).join("\n"),
    schema: [ORG, { "@type": "LearningResource", name: h1, description: intro, url: BASE + "/maths-check/", learningResourceType: "Quiz", educationalLevel: "Grades 1–10", isAccessibleForFree: true, provider: { "@id": ORG["@id"] } }, crumbs([["Home", "/"], ["Maths check", "/maths-check/"]])]
  }, `${lead([["Home", "/"]], h1, intro, "green")}
<div class="wrap"><div id="check" class="check"><h2>Which grade is your child in?</h2><div class="pick-grade">${grades.map(g => `<button type="button" data-grade-pick="${g}"><span class="sr">Grade </span>${g}</button>`).join("")}</div><noscript><p>Please turn on JavaScript to use the check.</p></noscript></div></div>
<div class="wrap course"><section><h2>What each grade covers</h2><div class="scroll"><table class="covers"><thead><tr><th scope="col">Grade</th><th scope="col">Topics in the check</th></tr></thead><tbody>${grades.map(g => `<tr><th scope="row"><a href="/grade-${g}/">Grade ${g}</a></th><td>${SKILLS.GRADES[g].map(s => esc(SKILLS.info(s).name)).join(", ")}</td></tr>`).join("")}</tbody></table></div></section>
<section class="faq"><div><h2>Parents ask</h2><div>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>
<nav class="chips" aria-label="Answers for parents">${GUIDES.slice(0, 5).map(g => `<a href="/parents/${g.slug}/">${esc(g.crumb)}</a>`).join("")}</nav></div>
${booking({})}`);
}

// ---------- answers for parents ----------
const FILL = { group: rupees(SITE.prices.Foundation.group[0]), one: rupees(SITE.prices.Foundation.one[0]), groupLong: rupees(SITE.prices.Foundation.group[1]), oneLong: rupees(SITE.prices.Foundation.one[1]), apps: APPS.length };
const fill = t => t.replace(/\{(\w+)\}/g, (all, k) => FILL[k] ?? all);
const rich = t => esc(fill(t)).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, to) => {
  const app = /^\/#app=(\w+)$/.exec(to);
  if (app && !ids.has(app[1])) throw new Error("guides.js: no app called " + app[1]);
  return app ? `<a href="${esc(APPS.find(a => a.id === app[1]).page)}" data-app="${app[1]}">${text}</a>` : `<a href="${to}">${text}</a>`;
});
const grid = ([head, ...rows]) => `<div class="scroll"><table class="facts-table"><thead><tr>${head.map(h => h ? `<th scope="col">${rich(h)}</th>` : "<td></td>").join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${rich(c)}</td>` : `<th scope="row">${rich(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function guidePage(g) {
  const to = `/parents/${g.slug}/`;
  return html({
    kind: "listing", path: to, crumb: g.crumb, title: `${g.q} | LearnFun`, description: fill(g.short).slice(0, 290).replace(/\s+\S*$/, ""),
    schema: [ORG, { "@type": "Article", headline: g.q, description: fill(g.short), url: BASE + to, dateModified: g.updated || GUIDES_UPDATED, author: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] }, image: BASE + "/assets/og.jpg" }, crumbs([["Home", "/"], ["Help for parents", "/parents/"], [g.crumb, to]])]
  }, `${lead([["Home", "/"], ["Help for parents", "/parents/"]], g.q, fill(g.short), "pink")}
<article class="wrap course guide">${grid(g.table)}
${g.parts.map(([h, body]) => `<section><h2>${esc(h)}</h2>${body.map(b => Array.isArray(b) ? `<ul class="ticks">${b.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : `<p>${rich(b)}</p>`).join("")}</section>`).join("\n")}
<p class="actions">${g.next.map(([t, u], i) => `<a class="btn big${i ? "" : " ink"}" href="${u}">${esc(t)}</a>`).join("")}</p>
<nav class="more" aria-label="More answers"><h2>More answers for parents</h2><ul>${GUIDES.filter(x => x !== g).map(x => `<li><a href="/parents/${x.slug}/">${esc(x.q)}</a></li>`).join("")}</ul></nav></article>
${booking({})}`);
}
function parentsPage() {
  const h1 = "Answers for parents", intro = "Short, honest answers about maths, coding and choosing a class. Each one has a table and something free to try.";
  return html({
    kind: "listing", path: "/parents/", crumb: "Help for parents", title: "Maths and Coding for Kids: Answers for Parents | LearnFun",
    description: "Clear answers for parents: class fees, Scratch or Python, one to one or group, finding maths gaps, times tables, Math Kangaroo and choosing a tutor.",
    schema: [ORG, { "@type": "ItemList", name: h1, itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.q, url: `${BASE}/parents/${g.slug}/` })) }, crumbs([["Home", "/"], ["Help for parents", "/parents/"]])]
  }, `${lead([["Home", "/"]], h1, intro, "pink")}
<div class="wrap course"><ul class="answers-list">${GUIDES.map(g => `<li><h2><a href="/parents/${g.slug}/">${esc(g.q)}</a></h2><p>${esc(fill(g.short).split(/(?<=[.!?]) /).slice(0, 1).join(" "))}</p></li>`).join("")}</ul></div>
${booking({})}`);
}

// ---------- one page for each Year 1 topic, and one for each skill ----------
function skyTopicPage(t) {
  const trail = [["Home", "/"], ["Year 1 maths", SKY_PATH]], path = skyLink(t), h1 = `${t.name}: Year 1`;
  const list = SKY.SKILLS.filter(s => s.island === t.id), intro = t.codes.length ? `${list.length} hands-on skills, with a lesson idea, common mistakes and worksheets.` : `${list.length} skills for children who are ready to go beyond Year 1.`;
  return html({
    kind: "listing", path, crumb: t.name, subject: "maths", title: `${t.name}: Year 1 Maths Lessons & Games | LearnFun`,
    description: `Year 1 ${t.name.toLowerCase()}: ${intro}`,
    schema: [ORG, { "@type": "LearningResource", name: h1, url: BASE + path, teaches: t.codes.map(c => SKY.CODES[c]), educationalLevel: "Year 1", typicalAgeRange: "5-7", learningResourceType: ["Lesson plan", "Interactive app"], isAccessibleForFree: true, inLanguage: "en", provider: { "@id": ORG["@id"] } },
      crumbs([...trail, [t.name, path]])]
  }, `${lead(trail, h1, intro, "blue", `<p class="actions"><a class="btn big ink" href="/play/sky-islands/#/island/${t.id}">Play these skills free</a><a class="btn big" href="/play/sky-islands/#/teacher/plans">Lesson plans and worksheets</a></p>`)}
<div class="wrap course">${t.codes.length ? `<section><h2>What the curriculum asks</h2><dl>${t.codes.map(c => `<dt>${c}</dt><dd>${esc(SKY.CODES[c][0].toUpperCase() + SKY.CODES[c].slice(1))}.</dd>`).join("")}</dl></section>` : ""}
<div class="two"><section><h2>How to teach it</h2><ul class="ticks"><li><b>Start with real things.</b> ${esc(t.hands)}</li><li><b>Ask.</b> ${esc(t.ask)}</li></ul></section>
<section><h2>Every child</h2><dl><dt>Common mistake</dt><dd>${esc(t.watch)}</dd><dt>If your child needs more time</dt><dd>${esc(t.help)}</dd><dt>If your child is flying</dt><dd>${esc(t.stretch)}</dd></dl></section></div>
<section><h2>Skills</h2><ul class="ticks">${list.map(s => `<li>${s.code} <a href="${skyLink(s)}">${esc(s.name)}</a>: ${esc(s.goal)}</li>`).join("")}</ul></section>
${SKY_CREDIT}</div>
${booking({ grade: 1 })}`);
}
function skyPage(s, i) {
  const t = SKY.topic[s.island], trail = [["Home", "/"], ["Year 1 maths", SKY_PATH], [t.name, skyLink(t)]];
  const seed = [...s.id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7), seen = new Set();
  // two questions at each level; the same seed every build, so a page only changes when the skill does
  const levels = SKY.LEVELS.map(([name], l) => {
    const samples = [];
    for (let n = 0; n < 60 && samples.length < 2; n++) { const q = SKYQ.make(s.id, l + 1, SKYQ.seeded(seed + n * 101)); if (!seen.has(q.text)) { seen.add(q.text); samples.push(q); } }
    return [name, samples];
  });
  const choices = q => q.k === "choice" && q.text === q.prompt && q.options.every(o => o.t) ? ` (${q.options.map(o => o.t).join(", ")})` : "";
  const answer = q => { const a = SKYQ.answerText(q); return a === q.why ? esc(a) : `<b>${esc(a)}</b>. ${esc(q.why)}`; };
  const around = [SKY.SKILLS[i - 1], SKY.SKILLS[i + 1]].filter(Boolean), play = `/play/sky-islands/#/play/${s.id}`;
  const h1 = `${s.name}: Year 1`, path = skyLink(s);
  return html({
    kind: "listing", path, crumb: s.name, subject: "maths", title: `${s.name}: Year 1 Maths Game & Questions | LearnFun`,
    description: `${s.goal} Free Year 1 practice at Easy, Medium and Hard, with answers.`,
    schema: [ORG, { "@type": "LearningResource", name: h1, url: BASE + path, description: s.goal, teaches: s.goal, educationalLevel: "Year 1", typicalAgeRange: "5-7", learningResourceType: ["Practice questions", "Interactive app"], isAccessibleForFree: true, inLanguage: "en", provider: { "@id": ORG["@id"] } },
      crumbs([...trail, [s.name, path]])]
  }, `${lead(trail, h1, s.goal, "blue", `<p class="actions"><a class="btn big ink" href="${play}">Play this skill free</a><a class="btn big" href="/play/sky-islands/#/teacher/sheet/${s.id}">Print a worksheet</a></p>`)}
<div class="wrap course"><p>Tip to say to your child: “${esc(s.idea)}” For a lesson idea and common mistakes, see <a href="${skyLink(t)}">${esc(t.name)}</a>. ${esc(skyCurriculum(t))}</p>
${levels.map(([name, samples]) => `<section><h2>${name} questions</h2>${samples.map(q => `<details><summary>${esc(q.text + choices(q))}</summary><p>${answer(q)}</p></details>`).join("")}</section>`).join("")}
<nav class="chips" aria-label="More Year 1 skills">${around.map(x => `<a class="maths" href="${skyLink(x)}">${esc(x.name)}</a>`).join("")}<a class="maths" href="${SKY_PATH}">All ${SKY.SKILLS.length} skills</a></nav></div>
${booking({ grade: 1 })}`);
}

// ---------- listing pages ----------
function listing(p) {
  const trail = [["Home", "/"], ...(p.parent ? [p.parent] : []), [p.crumb, p.path]];
  const strip = Array.from({ length: 12 }, (_, i) => i + 1).map(g => `<a href="/grade-${g}/" aria-label="Grade ${g}"${g === p.grade ? ' aria-current="page"' : ""}>${g}</a>`).join("");
  const counts = Object.keys(SUBJECTS).map(s => [s, p.apps.filter(a => a.subject === s).length]).filter(([, n]) => n);
  const chips = p.links ? `<nav class="chips" aria-label="Related pages">${p.links.map(([t, to]) => `<a class="maths" href="${to}">${esc(t)}</a>`).join("")}</nav>`
    : p.grade
    ? `<nav class="chips" aria-label="Subjects in Grade ${p.grade}"><button type="button" data-filter="" aria-pressed="true">All <small>${p.apps.length}</small></button>${counts.map(([s, n]) => `<button type="button" class="${s}" data-filter="${s}" aria-pressed="false">${SUBJECTS[s]} <small>${n}</small></button>`).join("")}</nav>`
    : `<nav class="chips" aria-label="More topics">${pages.filter(o => !o.grade && o !== p && (p.topic ? o.topic && o.subject === p.subject : !o.topic || o.subject === p.subject)).map(o => `<a class="${o.subject || ""}" href="${o.path}">${esc(o.crumb)}</a>`).join("")}</nav>`;
  return html({
    ...p, kind: "listing", description: `${p.intro} Free to play, with live online classes from LearnFun.`.slice(0, 300),
    schema: [ORG, {
      "@type": "CollectionPage", name: p.h1, url: BASE + p.path, description: p.intro, publisher: { "@id": ORG["@id"] },
      ...(p.apps.length && { mainEntity: { "@type": "ItemList", numberOfItems: p.apps.length, itemListElement: p.apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "LearningResource", name: a.title, description: a.about, url: BASE + a.page, educationalLevel: gradeText(a.grades), learningResourceType: "Interactive app", isAccessibleForFree: true, provider: { "@id": ORG["@id"] } } })) } })
    }, { "@type": "BreadcrumbList", itemListElement: trail.map(([name, to], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + to })) }]
  }, `<nav class="strip" aria-label="Grades"><div class="wrap">${strip}</div></nav>
<div class="lead ${p.tone}"><div class="wrap">
<p class="trail">${trail.slice(0, -1).map(([n, to]) => `<a href="${to}">${esc(n)}</a>`).join(" / ")}</p>
<h1>${esc(p.h1)}</h1><p class="intro">${esc(p.intro)}</p></div></div>
${gradeClass(p)}<div class="wrap"><div class="tools">${chips}<button id="sharePage" class="btn" type="button">Copy this page's link</button></div>
<div id="results">${p.body}</div></div>
${booking(p)}`);
}

// ---------- home ----------
function home() {
  const poster = id => { const a = APPS.find(x => x.id === id); if (!a) throw new Error("site.js: no app called " + id); return `<a href="${esc(a.page)}" data-app="${a.id}"><img src="/assets/thumbs/${a.id}.webp" alt="" width="480" height="300" loading="lazy" decoding="async"><span>${esc(a.title)}</span></a>`; };
  const half = Math.ceil(SITE.posters.length / 2);
  const peek = ["blockparty", "glim", "mathorchard", "eightstrings", "mathquest5", "mathquest", "mathquest7", "mathquest8", "systems", "ahaline", "unbound", "centum"];
  const panel = (img, title, text) => `<li><img src="/assets/thumbs/${img}.webp" alt="" width="480" height="300" loading="lazy" decoding="async"><h4>${title}</h4><p>${text}</p></li>`;
  const main = `<section class="hero"><div class="wrap">
<div class="hero-copy">
<h1><span>Maths you</span> <span>can play.</span> <span>Code you</span> <span>can run.</span></h1>
<p>Play ${APPS.length} free apps for Grades 1 to 12. Then join live online classes planned around what your child needs.</p>
<div class="actions" id="heroActions"><a class="btn big ink" href="#book">Book a free demo class</a><a class="btn big" href="#best">Play a free app</a></div>
</div>
<div class="dots" id="dots">
<p class="sum" id="sum" aria-live="polite">3 × 4 = 12</p>
<div class="field" id="field" aria-hidden="true"></div>
<p class="say" id="say">12 dots make 3 different rectangles.</p>
<div class="shapes" id="shapes"></div>
<label class="slide"><span>Drag the number</span><input id="n" type="range" min="1" max="36" value="12"></label>
</div>
</div></section>

<section class="classes" id="classes" aria-labelledby="classes-title"><div class="wrap">
<div class="classes-head"><h2 id="classes-title">The best class of your child's week</h2>
<p>Live online classes where your child touches, builds, plays and solves from the first minute. A real teacher plans them around what your child needs, one to one or in a group of up to six, in your own time zone.</p></div>
${needs()}
<h3 class="need-ask">What happens in a live class</h3>
<ol class="panels">
${panel("galaxy", "Warm up", "A quick game wakes the brain up. Everyone votes and says why.")}
${panel("growing", "Touch the idea", "Your child moves the model, graph or code while the teacher asks questions.")}
${panel("loopquest", "Practise", "Three levels of questions, with help the moment it is needed.")}
${panel("density", "Show it", "A short quiz, then a project to build or finish at home.")}
</ol>
<p class="after">After every class, parents get a WhatsApp message with what was studied, the homework and links to practise. <a href="/about/">Ashkam, the founder of LearnFun</a>, builds these apps and teaches maths, coding and the Rubik's Cube live.</p>
</div></section>

<section class="best" id="best" aria-labelledby="best-title"><div class="wrap">
<div class="side"><h2 id="best-title">Our best apps. All free.</h2><a class="btn big" href="/play/">See all ${APPS.length} apps</a></div>
${cards(APPS.slice(0, 8))}
</div></section>

<section class="grades" id="grades"><div class="wrap">
<h2>Pick a grade</h2>
<ul class="tiles">${Array.from({ length: 12 }, (_, i) => i + 1).map(g => `<li class="stage${g < 3 ? 1 : g < 6 ? 2 : g < 9 ? 3 : 4}"><a href="/grade-${g}/"><img src="/assets/thumbs/${peek[g - 1]}.webp" alt="" width="480" height="300" loading="lazy" decoding="async"><span class="tile"><span class="sr">Grade </span><b>${g}</b><small>${plural(inGrade(g).length)}</small></span></a></li>`).join("")}</ul>
<nav class="chips" aria-label="Subjects">${pages.filter(p => p.subject && !p.topic).map(p => `<a class="${p.subject}" href="${p.path}">${p.crumb} <small>${p.apps.length}</small></a>`).join("")}<a href="/play/">All games <small>${APPS.length}</small></a></nav>
</div></section>

<section class="gap" aria-labelledby="gap-title"><div class="wrap">
<div><h2 id="gap-title">Find the gap in five minutes</h2><p>Eight maths questions for your child's grade. You see what is going well, what to practise, and which free apps help.</p>
<a class="btn big ink" href="/maths-check/">Start the maths check</a></div>
<ul class="gap-dots" aria-label="An example result"><li class="yes">Times tables</li><li class="yes">Rounding</li><li class="no">Equal fractions</li><li class="yes">Area</li><li class="soon">Decimals</li><li class="yes">Factors</li></ul>
</div></section>

<section class="reel" aria-label="Some of the apps"><div class="row">${SITE.posters.slice(0, half).map(poster).join("")}</div><div class="row back">${SITE.posters.slice(half).map(poster).join("")}</div></section>

${tell()}

${courses()}

${fees}

${why}

${booking({})}

<section class="faq" aria-labelledby="faq-title"><div class="wrap">
<h2 id="faq-title">Parents ask</h2>
<div>
<details><summary>Are the apps really free?</summary><p>Yes. Every app on this site opens in the browser and is free to play. Live classes are separate and paid, and the demo class is free.</p></details>
<details><summary>Can classes follow what my child needs?</summary><p>Yes. Tell us the grade, the textbook and the goal: a topic that feels hard, an exam, a contest or a first coding project. In the free demo class the teacher sees where your child is, and starts there.</p></details>
<details><summary>How much do classes cost?</summary><p>In India, from ${rupees(SITE.prices.Foundation.group[0])} a class in a small group and ${rupees(SITE.prices.Foundation.one[0])} one to one. Courses of 20 or more classes cost 8% less a class, and 40 or more cost 12% less.</p></details>
<details><summary>Which boards do you teach?</summary><p>CBSE, ICSE and state boards, and international curricula such as IGCSE and IB. Tell us your textbook and the teacher follows its order.</p></details>
<details><summary>How long is a live class?</summary><p>Usually 45 to 60 minutes, and 30 to 45 minutes for ages 5 to 7.</p></details>
<details><summary>Can we join from outside India?</summary><p>Yes. Families can join from the UAE, the US, Canada and other countries. We agree a time that suits your time zone and check that your curriculum fits before you book.</p></details>
<details><summary>What do we need at home?</summary><p>A laptop or tablet with a browser and an internet connection. Most apps also work on a phone. The ones that need a bigger screen say so.</p></details>
</div></div></section>`;
  return html({
    kind: "home", path: "/", title: "Free Maths & Coding Apps, and Live Online Classes | LearnFun",
    description: `Play ${APPS.length} free maths, English, coding and science apps for Grades 1 to 12. Book a free demo of live online classes planned around what your child needs.`,
    schema: [ORG, { "@type": "WebSite", "@id": BASE + "/#site", name: "LearnFun Apps", url: BASE + "/", publisher: { "@id": ORG["@id"] } },
      { "@type": "Service", name: "LearnFun live online classes", serviceType: "Online tutoring in maths and coding", description: "Live, interactive online classes planned around what each child needs, one to one or in a group of up to six.", url: BASE + "/classes/", provider: { "@id": ORG["@id"] }, audience: { "@type": "EducationalAudience", educationalRole: "student" } }]
  }, main);
}

// ---------- a page for each game that search engines could not reach on its own ----------
const GAMES = (() => {
  const need = APPS.filter(a => a.page !== a.url), text = new Map();
  for (const line of GAME_PAGES.trim().split("\n")) {
    const parts = line.split(" | ");
    if (parts.length !== 6 || parts.some(x => !x.trim())) throw new Error("game-pages.js: this line needs six parts: " + line.slice(0, 60));
    const [id, find, how, learn, q, a] = parts.map(x => x.trim());
    if (text.has(id)) throw new Error(`game-pages.js: "${id}" is there twice`);
    text.set(id, { find, how, learn: learn.split(/;\s*/), q, a });
  }
  const lost = need.filter(a => !text.has(a.id)).map(a => a.id), extra = [...text.keys()].filter(id => !need.some(a => a.id === id));
  if (lost.length) throw new Error("game-pages.js: these games need a line: " + lost);
  if (extra.length) throw new Error("game-pages.js: these lines belong to no game that needs a page: " + extra);
  if (new Set(need.map(a => a.page)).size !== need.length) throw new Error("apps.js: two games would have the same page. Give one another title");
  return need.map(app => ({ app, ...text.get(app.id) }));
})();
// The live class closest to a game
const classFor = a => {
  const course = id => COURSES.find(c => c.id === id), g = Math.round((a.grades[0] + a.grades[1]) / 2);
  const c = { "Python": "python", "Web development": "web", "AI and machine learning": "ai", "Abacus": "abacus", "Rubik's Cube": "cube", "Chess": "chess", "Calculus": "c12" }[a.topic];
  if (c && course(c)) return [course(c).name, course(c).path];
  if (a.subject === "maths") { const m = course(g < 3 ? "c1" : "c" + g); return m ? [m.name, m.path] : [CLASS_PAGES.maths.crumb, CLASS_PAGES.maths.path]; }
  return a.subject === "coding" ? [CLASS_PAGES.coding.crumb, CLASS_PAGES.coding.path] : ["All classes and fees", "/classes/"];
};
function gamePage({ app: a, find, how, learn, q, a: answer }) {
  const h1 = `${a.title}: ${find}`, grades = gradeText(a.grades).replace("All grades", "Grades 1–12"), topicPage = TOPICS[a.topic]?.[0], img = `/assets/thumbs/${a.id}.webp`;
  const near = x => Math.abs(x.grades[0] + x.grades[1] - a.grades[0] - a.grades[1]), others = APPS.filter(x => x !== a && x.subject === a.subject);
  const more = [...others.filter(x => x.topic === a.topic).sort((x, y) => near(x) - near(y)), ...others.filter(x => x.topic !== a.topic).sort((x, y) => near(x) - near(y))].slice(0, 4);
  const trail = [["Home", "/"], [SUBJECTS[a.subject], `/${a.subject}/`], ...(topicPage ? [[a.topic, `/${topicPage}/`]] : [])], [className, classPath] = classFor(a);
  const gradeLinks = Array.from({ length: a.grades[1] - a.grades[0] + 1 }, (_, i) => a.grades[0] + i), first = how.split(/(?<=[.!?]) /)[0];
  return html({
    kind: "listing", path: a.page, crumb: a.title, subject: a.subject, topic: a.topic, image: img, title: h1.length > 55 ? h1 : `${h1} | LearnFun`, description: `${a.about} ${grades}. Free to play in the browser. ${first}`,
    schema: [ORG, { "@type": "LearningResource", "@id": BASE + a.page + "#game", name: a.title, headline: h1, description: a.about, url: BASE + a.page, image: BASE + img, inLanguage: a.subject === "hindi" ? ["hi", "en"] : "en", learningResourceType: "Interactive activity", interactivityType: "active", isAccessibleForFree: true,
      educationalLevel: grades, teaches: learn, about: a.topic, publisher: { "@id": ORG["@id"] } }, crumbs([...trail, [a.title, a.page]])]
  }, `${lead(trail, h1, a.about, { maths: "blue", coding: "purple", logic: "pink", science: "green", english: "pink", hindi: "orange", chess: "yellow", typing: "orange" }[a.subject], `<p class="facts"><span>${grades}</span><span>Free</span><span>${a.laptop ? "Best on a computer" : "Plays in the browser"}</span></p><div class="actions"><a class="btn big ink" href="${esc(a.url)}" data-app="${a.id}">Play ${esc(a.title)}</a></div>`)}
<div class="wrap game"><div class="game-top"><a class="game-pic" href="${esc(a.url)}" data-app="${a.id}"><img src="${img}" alt="The start of ${esc(a.title)}" width="480" height="300" decoding="async"></a>
<section class="topic help"><h2>How to play</h2><p>${esc(how)}</p></section></div>
<section class="topic help"><h2>What it teaches</h2><ul class="ticks">${learn.map(l => `<li>${esc(l)}</li>`).join("")}</ul></section>
<section class="topic help"><h2>${esc(q)}</h2><p>${esc(answer)}</p></section>
<aside class="nudge"><p><b>Want a teacher to help with this?</b> Classes are live, one to one or in a small group. The first one is free.</p><a class="btn ink" href="${classPath}">${esc(className)}</a></aside>
${videoPart("Videos to watch next", a.title, VIDEOS.forApp(a).filter(v => v.kind !== "warm").slice(0, 3))}
<section class="topic"><h2>More games like this</h2>${cards(more)}</section>
<nav class="chips" aria-label="Find more games">${topicPage ? `<a href="/${topicPage}/">${esc(a.topic)}</a>` : ""}<a href="/${a.subject}/">${esc(SUBJECTS[a.subject])}</a>${gradeLinks.map(g => `<a href="/grade-${g}/">Grade ${g}</a>`).join("")}<a href="/play/">All games</a></nav></div>
${booking({ subject: a.subject })}`);
}

// ---------- write everything ----------
fs.rmSync(OUT, { recursive: true, force: true });
for (const dir of ["assets", "play", "schedule"])   // schedule/ is the class booking page, with its own PHP
  fs.cpSync(path.join(ROOT, dir), path.join(OUT, dir), { recursive: true });
// People also open an app at its own address, so those pages get a small Videos button. Blocksmith shows its own videos in each lesson.
// A page with a strict content policy, because it runs a child's code, is left as it is: its videos open from the site's player.
{
  const byPage = {};
  for (const a of APPS.filter(a => a.url.startsWith("/play/") && a.id !== "blocksmith")) (byPage[a.url.split("#")[0]] ??= []).push(a);
  for (const [folder, apps] of Object.entries(byPage)) {
    const file = path.join(OUT, folder, "index.html"), page = fs.readFileSync(file, "utf8"), end = page.toLowerCase().lastIndexOf("</body>");
    if (/http-equiv=["']?Content-Security-Policy/i.test(page)) continue;
    const about = [apps[0].title, ...apps.map(a => [a.id, a.grades, a.subject, a.url.includes("#") ? a.url.slice(a.url.indexOf("#")) : "", a.title])];
    const steps = apps.find(a => VIDEOS.STEPS[a.id]);
    const tag = `<script defer src="/assets/videos-panel.js${v("src/videos-panel.js")}" data-list="${v("videos.js").slice(1)}" data-app="${esc(JSON.stringify(about))}"${steps ? ` data-steps="${steps.id}"` : ""}></script>\n`;
    let done = end < 0 ? page + "\n" + tag : page.slice(0, end) + tag + page.slice(end);
    if (steps) {                                             // a page tells its listeners about a new address in the order they were added, so this one must be the first
      if (!/<head>/i.test(done)) throw new Error("There is no <head> to put the lesson videos in: " + folder);
      done = done.replace(/<head>/i, m => m + `\n<script>addEventListener("hashchange", e => window.holdLesson?.(e))</script>`);
    }
    fs.writeFileSync(file, done);
  }
}
// Apps with their own address: a clearer title where the app's own one does not say what it teaches, and a link preview where it has none.
{
  const CLEARER = {
    "/play/logic-grove/": ["Logic Grove: 760 Free Logic Puzzles for Kids | LearnFun"],
    "/play/systems-quest/": ["Systems Quest: Systems of Linear Equations, Free | LearnFun", "Learn systems of linear equations by moving things first, then hearing the maths, then writing it. Free to play in the browser."],
    "/play/maths-safari/": ["Maths Safari: Free Year 1 Maths Game | LearnFun", APPS.find(a => a.url === "/play/maths-safari/").about + " Free to play in the browser."],
    "/play/maths-cove/": ["Maths Cove: 20 Free Year 1 Maths Games | LearnFun"],
    "/play/event-horizon/": [null, "Fly through black holes, white holes, galaxies and nebulae in 3D, and find out what each one is. Free to explore in the browser."],
    "/play/gate-log/": ["Midnight Line: Railway Logic Puzzle, Free Online | LearnFun"],
    "/play/soundcheck/": ["Soundcheck: Add Fractions with Unlike Denominators | LearnFun"],
    "/play/pips-picnic/": ["Pip's Picnic: Python Lists and Dictionaries for Kids | LearnFun"],
    "/play/codequest-kids/": ["CodeQuest Kids: 44 Free HTML, CSS & JavaScript Lessons | LearnFun"],
    "/play/function-factory/": ["Function Factory: Tables, Graphs and Slope, Free | LearnFun"],
    "/play/slope-skater/": ["Slope Skater: Rise Over Run Lab for Grade 7 | LearnFun"],
    "/play/cosmic-crunch/": ["Cosmic Crunch: Grade 7 Maths Warm-Up, Free | LearnFun"],
    "/play/algebra-turbo/": ["Algebra 1 Turbo Warm-Up: Four Free Stations | LearnFun"]
  };
  const own = new Map(APPS.filter(a => a.page === a.url).map(a => [a.url, a]));
  for (const folder of Object.keys(CLEARER)) if (!own.has(folder)) throw new Error("build.mjs: CLEARER names an app that is not on the site: " + folder);
  for (const [folder, a] of own) {
    const file = path.join(OUT, folder, "index.html"), page = fs.readFileSync(file, "utf8"), [title, about] = CLEARER[folder] || [], stop = page.search(/<\/head>|<body/i), end = stop < 0 ? Math.min(page.length, 4000) : stop;   // a page may leave </head> out
    let head = page.slice(0, end), extra = "";
    if (title) head = head.replace(/<title[^>]*>[^<]*<\/title>/i, () => `<title>${esc(title)}</title>`);
    if (about) head = head.replace(/<meta\s+name="description"[^>]*>\s*/i, ""), extra += `\n<meta name="description" content="${esc(about)}">`;
    const name = /<title[^>]*>([^<]*)/i.exec(head)?.[1].trim(), words = /name="description"\s+content="([^"]*)/i.exec(head + extra)?.[1];
    if (!name || !words || !/rel="canonical"/i.test(head)) throw new Error("This app needs a title, a description and a canonical address: " + folder);
    if (!/property="og:title"/i.test(head)) extra += `\n<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:url" content="${BASE + folder}"><meta property="og:title" content="${name}"><meta property="og:description" content="${words}"><meta property="og:image" content="${BASE}/assets/thumbs/${a.id}.webp">`;
    fs.writeFileSync(file, head.replace(/<\/title>/i, m => m + extra) + page.slice(end));
  }
}
// The host lets browsers keep scripts and styles for a week, so Sky Islands' links carry each file's own version.
// Its offline worker saves the same addresses, in a cache whose name changes with them.
{
  const dir = path.join(OUT, "play/sky-islands"), read = f => fs.readFileSync(path.join(dir, f), "utf8");
  const files = fs.readdirSync(dir).filter(f => /\.(js|css)$/.test(f) && f !== "sw.js"), stamp = f => f + v("play/sky-islands/" + f);
  let page = read("index.html"), worker = read("sw.js");
  for (const f of files) {
    if (!page.includes(`"${f}"`) || !worker.includes(`"${f}"`)) throw new Error(`play/sky-islands: ${f} must be named in both index.html and sw.js`);
    page = page.replace(`"${f}"`, `"${stamp(f)}"`);
    worker = worker.replace(`"${f}"`, `"${stamp(f)}"`);
  }
  const name = createHash("sha1").update(worker).digest("hex").slice(0, 8);
  fs.writeFileSync(path.join(dir, "index.html"), page);
  fs.writeFileSync(path.join(dir, "sw.js"), worker.replace('const CACHE = "sky-islands";', `const CACHE = "sky-islands-${name}";`));
}
const PLAY = [...new Set([...APPS.filter(a => a.url.startsWith("/play/") && !a.url.startsWith("/play/games/"))   // those pages are noindex: their pages in /games/ are the ones to find
   .map(a => a.url.split("#")[0]),
  // Math Warm-Up has its own page for every grade and topic
  ...fs.readdirSync(path.join(ROOT, "play/warm-up/math-warm-up"), { recursive: true }).map(String).filter(f => f.endsWith("index.html")).map(f => "/play/warm-up/math-warm-up/" + f.replaceAll("\\", "/").replace(/index\.html$/, "")).sort(),
  // PyHaven has its own page for every project
  ...fs.readdirSync(path.join(ROOT, "play/pyhaven/projects")).sort().map(f => "/play/pyhaven/projects/" + f)])];
for (const [from, to] of [["site.js", "site.js"], ["apps.js", "apps.js"], ["src/cards.js", "cards.js"], ["src/app.js", "app.js"], ["videos.js", "videos.js"], ["src/videos-panel.js", "videos-panel.js"], ["src/style.css", "style.css"], ["courses.js", "courses.js"], ["src/skills.js", "skills.js"], ["src/check.js", "check.js"]]) fs.copyFileSync(path.join(ROOT, from), path.join(OUT, "assets", to));
const write = (file, text) => { const f = path.join(OUT, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
write("index.html", home());
for (const p of pages) write(p.path + "index.html", listing(p));
for (const g of GAMES) write(g.app.page + "index.html", gamePage(g));
write("classes/index.html", classesPage());
write(ABROAD.path + "index.html", abroadPage());
for (const k in PLACES) write(PLACES[k].path + "index.html", placePage(k));
write("about/index.html", aboutPage());
write("maths-check/index.html", checkPage());
write("parents/index.html", parentsPage());
for (const g of GUIDES) write(`parents/${g.slug}/index.html`, guidePage(g));
for (const c of COURSES) write(c.path + "index.html", coursePage(c));
for (const g in CLASS_PAGES) write(CLASS_PAGES[g].path + "index.html", classGroupPage(g));
lessons.forEach((l, i) => write(l.path + "index.html", lessonPage(l, i)));
SKY.ISLANDS.forEach(t => write(skyLink(t) + "index.html", skyTopicPage(t)));
SKY.SKILLS.forEach((s, i) => write(skyLink(s) + "index.html", skyPage(s, i)));
for (const f of fs.readdirSync(ROOT).filter(f => /^google[0-9a-f]+\.html$/.test(f))) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f)); // Google Search Console
write("404.html", html({ kind: "listing", noindex: true, path: "/404", title: "Page not found | LearnFun", description: "This page does not exist.", schema: [ORG] },
  `<div class="lead yellow"><div class="wrap"><h1>This page is missing</h1><p class="intro">The address may have changed. Search above, or start again from the grades.</p><div class="actions"><a class="btn big ink" href="/play/">See all games</a><a class="btn big" href="/#grades">Pick a grade</a></div></div></div>`));
// The sitemap says when each page last changed. page-dates.json remembers what every page looked like, so a rebuild alone does not change a date.
const DATES = path.join(ROOT, "page-dates.json"), seen = fs.existsSync(DATES) ? JSON.parse(fs.readFileSync(DATES, "utf8")) : {}, today = new Date().toISOString().slice(0, 10), dates = {};
const changed = u => {
  const text = fs.readFileSync(path.join(OUT, u, u.endsWith(".html") ? "" : "index.html"), "utf8"), main = (/<main[\s\S]*<\/main>/.exec(/^\/play\/./.test(u) ? "" : text) || [text])[0].replace(/\?v=[0-9a-f]{8}/g, "");
  const is = createHash("sha1").update(main).digest("hex").slice(0, 10);
  dates[u] = seen[u]?.[0] === is ? seen[u] : [is, today];
  return dates[u][1];
};
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/about/", "/maths-check/", "/classes/", ABROAD.path, ...Object.values(PLACES).map(p => p.path), "/parents/", ...GUIDES.map(g => `/parents/${g.slug}/`), ...Object.values(CLASS_PAGES).map(g => g.path), ...COURSES.map(c => c.path), ...pages.map(p => p.path), ...lessons.map(l => l.path), ...SKY.ISLANDS.map(skyLink), ...SKY.SKILLS.map(skyLink), ...GAMES.map(g => g.app.page), ...PLAY].map(u => `<url><loc>${BASE + u}</loc><lastmod>${changed(u)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
if (!process.env.SITE_URL) fs.writeFileSync(DATES, JSON.stringify(dates, null, 0).replace(/\],/g, "],\n") + "\n");
// Hostinger and other Apache-style hosts read this; Vercel uses vercel.json instead
write(".htaccess", `ErrorDocument 404 /404.html
ErrorDocument 403 /404.html
Options -Indexes
AddType font/woff2 .woff2
AddType image/webp .webp
AddType application/wasm .wasm
AddType application/manifest+json .webmanifest
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteRule ^play/games/?$ /play/ [L,R=301]
RewriteRule ^games/?$ /play/ [L,R=301]
RewriteRule ^games/matter-and-density-test/?$ /play/matter-and-density-test/ [L,R=301]
</IfModule>
<IfModule mod_headers.c>
Header set X-Content-Type-Options "nosniff"
Header set Referrer-Policy "strict-origin-when-cross-origin"
<FilesMatch "\\.(webp|woff2|svg|png|jpg)$">
Header set Cache-Control "public, max-age=604800"
</FilesMatch>
<FilesMatch "\\.html$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>
`);
// The apps under play/ link their files by plain names, and many load further modules, so browsers keep their
// scripts and styles for five minutes, not a week. (With "no-cache" this host sends the whole file every time.)
write("play/.htaccess", `<IfModule mod_headers.c>
<FilesMatch "\\.(js|mjs|css|json|webmanifest)$">
Header set Cache-Control "public, max-age=300"
</FilesMatch>
</IfModule>
`);
fs.copyFileSync(path.join(ROOT, "assets/favicon.ico"), path.join(OUT, "favicon.ico"));
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);
write("site.webmanifest", JSON.stringify({ name: "LearnFun Apps", short_name: "LearnFun", start_url: "/", display: "standalone", background_color: "#FFD23F", theme_color: "#FFD23F", icons: [{ src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" }] }));
console.log(`Built ${pages.length + COURSES.length + GUIDES.length + lessons.length + SKY.ISLANDS.length + SKY.SKILLS.length + Object.keys(CLASS_PAGES).length + Object.keys(PLACES).length + GAMES.length + 6} pages for ${APPS.length} apps at ${BASE}`);
