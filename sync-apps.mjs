/* Copies finished apps from your own folders into play/, so they live on this site.
   Run it after you improve one of them:   node sync-apps.mjs
   To copy only some:                      node sync-apps.mjs number-nights logic-quest
   It only reads the original folders. Nothing there is changed. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url)), HOME = os.homedir();
globalThis.window = {};
(0, eval)(fs.readFileSync(path.join(ROOT, "site.js"), "utf8"));
const ADDRESS = window.SITE.address;
const LOGIC = path.join(HOME, "Desktop/appsLogic"), LAGOON = path.join(HOME, "Documents/ChatGPT/logicalGamesForKids");
const PICNIC = path.join(HOME, "Documents/Codex/2026-12-21/new-chat/outputs");   // made in a Codex chat: move it somewhere lasting and change this line
const DOWN = path.join(HOME, "Downloads");   // Spellbeat, Radical Lab and Event Horizon: move them somewhere lasting and change this line
const SCRATCH = path.join(HOME, "Desktop/scratchBook"), NUMO = path.join(HOME, "andriod/dist");   // Numo: run "npm run build" in andriod first if you changed it
const WARM = path.join(HOME, "Desktop/mathWarmUp"), RENDER = path.join(HOME, "Desktop/htmlGameRenderer"), SYSTEMS = path.join(HOME, "Desktop/sajeev/systems-quest/dist");

// Math Warm-Up was written for the top of a website, so its links need the folder name in front
const intoFolder = base => (text, file) => text.replace(/\b(href|src|content)="\/(?!\/)/g, `$1="${base}`).replace(/https:\/\/learnfun\.in\/(?=["'&<]|assets|math-warm-up)/g, ADDRESS + base)
  .replaceAll("https%3A%2F%2Flearnfun.in%2F", encodeURIComponent(ADDRESS + base))
  .replace(/\bfrom '\/(?=js\/)/g, `from '${base}`).replace("shareUrl = () => `${SITE.url}/`", `shareUrl = () => '${ADDRESS}${base}'`) // Share buttons send friends to this copy
  .replace(/^(\s*(?:\{ )?"(?:start_url|src)": ")\//gm, file.endsWith(".webmanifest") ? `$1${base}` : "$&");
// A page that is one file: give it a description for Google
const onePage = (about, edit = t => t) => text => edit(text).replace(/<\/title>/, /name="description"/.test(text) ? "</title>" : `</title>\n<meta name="description" content="${about}">`);

// Repairs for the public copy. Each text must be found, so a changed original cannot slip through unrepaired.
const repair = (...pairs) => text => pairs.reduce((t, [a, b]) => { if (!t.includes(a)) throw new Error("Not found, so check the repair in sync-apps.mjs: " + a.slice(0, 70)); return t.replaceAll(a, () => b); }, text);
const TONE = repair(["https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js", "/play/games/lib/tone.js"]);
const LEARNER = repair(["Start with what she can do", "Start with what your child can do"], ["Ask her to spell each aloud, then write it. Ask her to copy", "Ask your child to spell each aloud, then write it. Then ask them to copy"]);
// Two of the telescope pictures cannot be shown from another site, so those two scenes are left out. Their facts stay on the Information page.
const SPACE = t => repair(["Use the catalogue or keys 1–7", "Use the catalogue or keys 1–5"], ["Keys 1–7 switch object", "Keys 1–5 switch object"], ["if(e.key==='5')setMode('orion',true);if(e.key==='6')setMode('tadpole',true);if(e.key==='7')", "if(e.key==='5')"],
  ["Nebulae and galaxies", "Nebulae"], [" The 3D view uses a Hubble image as its photographic base with subtle foreground depth particles.", ""], ["NASA/Hubble/APOD image textures are linked from their credited source pages.", "The Tarantula Nebula picture is loaded from NASA."],
  ["</head>", "<style>.hint{display:none}</style></head>"], ["Photo scenes use real telescope imagery with animated depth particles.", "Glow, jets and lensing are an artist's view, not a photograph. The nebula scene uses a real telescope picture."])(
  t.replace(/\s*<option value="(?:orion|tadpole)">.*?<\/option>/g, "").replace(/\n\s*(?:orion|tadpole):'https:[^\n]*/g, ""));
// Puzzle Quest shares Logic Lagoon's fonts and badge, and says plainly that it is not the books' own app
const QUEST = (text, file) => {
  const t = text.replace(/\.\.\/assets\//g, "/play/logic-lagoon/assets/");
  return { "index.html": repair(["<title>Puzzle Quest • LearnFun</title>", "<title>Puzzle Quest: 1,032 Maths and Logic Puzzles for Ages 9 to 16 | LearnFun</title>"], ["Explore six interactive math and logic book companions. Play 1,032 illustrated puzzles with moving models, hints and worked solutions for ages 9–16.", "Play 1,032 maths and logic puzzles free: river crossings, mirrors, cubes, mazes, probability and more. Moving models, hints and worked solutions for ages 9 to 16."]),
    "app.js": repair(["<p>${b.title}</p>", "<p>Topics from ${b.title}</p>"], ['<p class="eyebrow">${b.title} ·', '<p class="eyebrow">Topics from ${b.title} ·'], ["These independent LearnFun companions follow each book’s chapter order.", "These are LearnFun’s own puzzles on the topics of each book, in the same order. LearnFun is not connected with the books, their authors or their publishers."]) }[path.basename(file)]?.(t) ?? t;
};

// Unbound holds its 3 MB picture inside the page. The site copy loads it as a separate, smaller file, so the words show first.
const UNBOUND = t => { const small = t.replace(/src="data:image\/png;base64,[^"]+"/, 'src="source/staircase.png" width="1254" height="1254"'); if (small === t) throw new Error("Unbound: the picture was not found");
  return repair(["<title>How big is this infinity? • Unbound</title>", `<title>How Big Is Infinity? Beth Numbers Explained | LearnFun</title>
<meta name="description" content="Watch and explore why some infinities are bigger than others: countable sets, power sets, omega and beth numbers. A free animated maths lesson for Grades 11 and 12.">
<meta property="og:title" content="How big is this infinity?"><meta property="og:description" content="A free animated maths lesson on sets, subsets and sizes of infinity."><meta property="og:type" content="website">
<meta property="og:url" content="${ADDRESS}/play/how-big-is-infinity/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/unbound.webp">`])(small); };

// Math Quest 5, 7 and 8: this site's address, and no "her" for a child we do not know
const MATHQUEST = (n, title, old) => (t, f) => f.endsWith("index.html") ? repair(title, ["https://learnfun.in/" + old + "/", `${ADDRESS}/play/math-quest-${n}/`])(t)
  : f.endsWith("game.js") ? repair(['"https://learnfun.in"', JSON.stringify(ADDRESS + "/")], ['children:"learnfun.in"', 'children:"learnfunlive.com"'], ...(n === 8 ? [] : [["Her teacher", "Your child\u2019s teacher"]]))(t) : t;

// name in play/, folder it comes from, the only files to take (or null for all), a change to make to each file, and a file to rename to index.html
// BookLab: four single pages. Each takes its shared look and sound inside, and the names of other publishers' books come out
const BOOKLAB = path.join(HOME, "lotsofhtml/apps");
const LAB = (name, thumb, title, about, ...pairs) => text => {
  const shared = f => fs.readFileSync(path.join(BOOKLAB, "../shared", f), "utf8");
  const t = repair(['<link rel="stylesheet" href="../shared/theme.css" />', "<style>" + shared("theme.css") + "</style>"], ['<script src="../shared/audio.js"></script>', "<script>" + shared("audio.js") + "</script>"], ...pairs)(text)
    .replace(/\s*<span class="book-credit">.*?<\/span>/, '\n        <span class="book-credit">by <a href="/">LearnFun</a></span>')
    .replace(/<title>.*?<\/title>/, () => `<title>${title} | LearnFun</title>
  <meta name="description" content="${about}">
  <link rel="canonical" href="${ADDRESS}/play/${name}/">
  <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="${title}"><meta property="og:description" content="${about}"><meta property="og:url" content="${ADDRESS}/play/${name}/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/${thumb}.webp">`);
  if (/murphy|usborne|grammar island|bellos|briggs|— BookLab/i.test(t.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, ""))) throw new Error(name + ": a book name is still on the page");
  return t.replace(/<!--[\s\S]*?-->/g, "").replace("/* Grammar Island 4-Level X-Ray */", "");
};

// Forge & Infer: no child's name, exam or textbook brand on the public copy
const FORGE = t => { const out = repair(["<title>Forge &amp; Infer Studio — Grade 5 Math Lab (Montgomery NJSLA Edition)</title>", "<title>Forge & Infer Studio: Grade 5 Division and Fractions, Free | LearnFun</title>".replace("&", "&amp;")],
  [", aligned to enVision Topics 5–7 and NJSLA non-calculator practice.", ". Free, with no sign-up."], ["Grade 5 math, NJSLA practice, enVision Topic 5, enVision Topic 6, enVision Topic 7, ", "Grade 5 math, "], ["28 hands-on NJSLA-style challenges", "28 hands-on challenges"],
  ["Grade 5 Math Lab · Montgomery NJSLA Edition · enVision Topics 5–7", "Grade 5 Math Lab · Dividing and Fractions"], ["topic: 'enVision Topic", "topic: 'Topic"], ["Mixed-Number Regrouping + NJSLA Boss", "Mixed-Number Regrouping + Boss"], ["NJSLA: compare", "Challenge: compare"], ["NJSLA reverse build:", "Reverse build:"], ["NJSLA Boss!", "Boss level!"], ["NJSLA: ", "Challenge: "],
  ["CH.tier === 'Hard' ? 'Hard · NJSLA' : CH.tier", "CH.tier"], ["name: 'NJSLA Challenge'", "name: 'Stretch'"], ["Hard / NJSLA", "Hard"], ["Hi Saindhavi! I’m", "Hi! I’m"], ["https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js", "/play/games/lib/gsap.js"],
  ['<a href="https://learnfun.in" target="_blank" rel="noopener">LearnFun · learnfun.in</a>', '<a href="/">LearnFun</a>'], ['"url":"https://learnfun.in"', '"url":"' + ADDRESS + '"'])(t);
  if (/NJSL|enVision|Montgomery|Saindhavi|learnfun\.in/i.test(out)) throw new Error("Forge & Infer: a name or brand is still on the page"); return out; };

const APPS = [
  ["forge-and-infer", path.join(HOME, "Desktop/hyperframes/ai2"), ["forge-infer-studio.html"], onePage("", FORGE), "forge-infer-studio.html"],
  ["logic-quest", path.join(LOGIC, "logic-quest"), ["index.html", "img", "css", "js", "app1-mix-up", "app3-bridges", "junior1-film-reel", "ninja1-lanterns"]],
  ["number-nights", path.join(LOGIC, "number-nights"), ["index.html", "img", "kit", ...["01-endless-zoom", "02-nothing-shop", "03-dot-disco", "04-root-cellar", "05-stack-attack", "06-spiral-season", "07-pinball-pyramid", "08-backstage-shuffle", "09-hotel-forever", "10-frost-forge", "11-proof-court", "12-grand-gala"].map(n => "night" + n)]],
  ["year1-outback-arcade", path.join(LOGIC, "year1-outback-arcade"), ["index.html", "js", "css", "img", "app1-gumnut-spill"]],
  ["logic-lagoon", LAGOON, ["index.html", "js", "assets", ...["style", "boards", "comic", "motion", "chess", "match", "big-chess", "bridges"].map(n => n + ".css")]],
  ["maths-safari", path.join(LAGOON, "maths-safari/dist"), null],
  ["camp-five", path.join(LAGOON, "camp-five"), ["index.html", "art", ...["camp", "small"].map(n => n + ".css"), ...["models", "math", "explore", "reading", "language", "icons", "drills", "camp", "start"].map(n => n + ".js")], (t, f) => f.endsWith("index.html") ? repair(["<title>Camp Five • Grade 5 Math & Reading</title>", `<title>Camp Five: Free Grade 5 Math and Reading, 67 Lessons | LearnFun</title>
<link rel="canonical" href="${ADDRESS}/play/camp-five/">
<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Camp Five: Grade 5 math and reading with Scout the fox"><meta property="og:description" content="67 free lessons: fractions, decimals, volume, stories, nonfiction, grammar and writing."><meta property="og:url" content="${ADDRESS}/play/camp-five/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/campfive.webp">`])(t)
    : f.endsWith("camp.css") ? repair(["url(../assets/fonts/", "url(/play/logic-lagoon/assets/fonts/"])(t)   // the same two fonts, kept once
    : f.endsWith("camp.js") ? repair(["Camp Five <span>•</span> Grade 5 ", 'Camp Five <span>•</span> Grade 5 <span>•</span> <a href="/">LearnFun</a> '])(t) : t],
  // The website has its own editions of these two: the folders without "-public" follow published books and stay private
  ["python-arcade", path.join(LAGOON, "python-arcade-public/dist"), null, (t, f) => f.endsWith("index.html") ? repair(["</title>", `</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Python Arcade: 60 free Python projects for beginners"><meta property="og:description" content="Games, puzzles, art and simulations. Explore a working program, fill in the code and pass three tests."><meta property="og:url" content="${ADDRESS}/play/python-arcade/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/pythonarcade.webp">`])(t) : t],
  // Run "node build.cjs https://learnfunlive.com/play/pyhaven/" there first: it writes the 36 project pages
  ["pyhaven", path.join(LAGOON, "pyhaven/dist"), null],
  ["pyquest", path.join(LAGOON, "pyquest-public"), ["index.html", "app.css", "studio.css", "path.css", ...["app", "icons", "projects", "course", "builds", "path", "visuals", "activities", "runner", "studio"].map(n => n + ".js"), "art", "vendor"], (t, f) => f.endsWith("index.html") ? repair(["<title>PyQuest • Python projects for kids</title>", `<title>PyQuest: 28 Free Python Projects for Kids | LearnFun</title>
  <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="PyQuest: 28 free Python projects for kids"><meta property="og:description" content="Write real Python in small steps and build games, turtle art, puzzles and useful little apps."><meta property="og:url" content="${ADDRESS}/play/pyquest/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/pyquest.webp">`])(t)
    : f.endsWith("app.css") ? repair(["url(../assets/fonts/", "url(/play/logic-lagoon/assets/fonts/"])(t)   // the same two fonts, kept once
    : f.endsWith("app.js") ? repair(["${projects.length} Python projects <button", "${projects.length} Python projects by <a href=\"/\">LearnFun</a> <button"])(t) : t],
  ["maths-cove", path.join(LAGOON, "maths-cove/dist"), null],
  ["warm-up", WARM, ["index.html", "css", "js", "assets", "math-warm-up", "manifest.webmanifest"], intoFolder("/play/warm-up/")],
  ["block-comics", path.join(LOGIC, "block-comics"), ["index.html", "teacher.html", "css", "js", "img"]],
  ["noodle-python", path.join(LOGIC, "noodle-python"), ["index.html", "teacher.html", "css", "js", "img", "py"]],
  ["shape-shift", path.join(LOGIC, "contest-sprint/app1-shape-shift"), ["index.html", "teacher.html", "css", "js"], (t, f) => f.endsWith("index.html") ? repair(["https://learnfun.in/contest-sprint/app1-shape-shift/", `${ADDRESS}/play/shape-shift/`])(t) : t],
  ["fair-go", path.join(LOGIC, "fair-go"), ["index.html", "teacher.html", "css", "js", "img"]],
  // The three below use the site's own copies of the music and motion libraries
  ["aha-line", path.join(LOGIC, "aha-line"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith("audio.js") ? TONE(t) : f.endsWith("index.html") ? repair(["https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js", "/play/games/lib/gsap.js"])(t) : t],
  ["hunch", path.join(LOGIC, "hunch"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith("audio.js") ? TONE(t) : f.endsWith("index.html") ? repair(['<meta property="og:type" content="website">', `<meta property="og:type" content="website"><meta property="og:url" content="${ADDRESS}/play/hunch/"><meta property="og:image" content="${ADDRESS}/play/hunch/img/share.jpg">`])(t) : t],
  ["talk-of-the-yaks", path.join(LOGIC, "talk-of-the-yaks"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith("audio.js") ? TONE(t) : f.endsWith("index.html") ? repair(['<meta name="robots" content="noindex">', ""], ['<meta property="og:type" content="website">', `<meta property="og:type" content="website"><meta property="og:url" content="${ADDRESS}/play/talk-of-the-yaks/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/yaks.webp">`])(t) : t],
  // Leave out server.py, library.py, tools and content: they are for the user's own computer, and the book indexes beside these folders must never be published
  // Only the public edition: the "logic-grove" folder beside it holds a published book's puzzles and must never go online
  ["logic-grove", path.join(LAGOON, "logic-grove-public/site")],
  // The classroom edition only: 80 cases with no violence. "midnight-line" beside it is for older readers and stays off the site
  ["gate-log", path.join(HOME, "Documents/Codex/2026-12-28/new-chat/work/classroom/play/gate-log")],
  ["soundcheck", path.join(HOME, "Documents/Codex/2026-12-28/new-chat/work/classroom/play/soundcheck")],
  // The student app only. Wordwind-Teacher.html holds the answers and stays on the user's own computer
  ["wordwind-valley", path.join(LAGOON, "wordwind-valley/dist"), null, (t, f) => f.endsWith("index.html") ? repair(["<title>Wordwind Valley: 45-minute English sessions for Grades 3 and 4</title>", `<title>Wordwind Valley: Free 45-Minute English Sessions for Grades 3 and 4 | LearnFun</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Wordwind Valley: 45-minute English sessions"><meta property="og:description" content="24 guided sessions: new words, reading, word ladders, grammar and writing, one step after another."><meta property="og:url" content="${ADDRESS}/play/wordwind-valley/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/wordwind.webp">`],
    ['src="https://cdn.jsdelivr.net/npm/tone@15.1.22/build/Tone.js" crossorigin="anonymous" referrerpolicy="no-referrer"', 'src="/play/games/lib/tone.js"'])(t) : t],
  // Blocksmith: the Unit 1 picture looks like the Roblox Studio logo, so the site shows the hard hat. Two class pages in the Roblox docs often fail, so their topic guides are linked
  ["blocksmith", path.join(LAGOON, "blocksmith/dist"), null, (t, f) => f.endsWith("index.html") ? repair(["<title>Blocksmith | Learn Roblox Studio</title>", `<title>Blocksmith: Free Roblox Studio Course for Kids, 45 Lessons | LearnFun</title>
<meta name="description" content="Learn to make Roblox games, free. 45 short lessons on Roblox Studio and Luau coding, from a first block to a full obstacle course. For Grades 5 to 8, no sign-up.">
<link rel="canonical" href="${ADDRESS}/play/blocksmith/">
<meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Blocksmith: learn Roblox Studio, free"><meta property="og:description" content="45 lessons and 7 coding challenges. Build an island, collect coins and finish your own obstacle course."><meta property="og:url" content="${ADDRESS}/play/blocksmith/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/blocksmith.webp">
<style>.pic.hat{background-image:url(art/lessons.webp);background-size:auto 515%;background-position:2.6% .8%}footer a{color:inherit}</style>`],
    ["Blocksmith · An independent Roblox Studio course</span>", 'Blocksmith by <a href="/">LearnFun</a> · Independent course, not connected with Roblox · <a href="/classes/game-development/">Live game making classes</a></span>'])(t)
    : f.endsWith("app.js") ? repair(["const pic=i=>`<span class=\"pic\"", "const pic=i=>`<span class=\"pic${i?'':' hat'}\""])(t)
    : f.endsWith("scripting.js") || f.endsWith("project.js") || f.endsWith("gameplay.js") ? t.replace("'ProximityPrompt',engine+'ProximityPrompt'", "'Proximity prompts','ui/proximity-prompts'").replace("'Player characters',engine+'Player'", "'Users and players','players'") : t],
  ["goose-post", path.join(LOGIC, "goose-post"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith("audio.js") ? repair(["vendor/tone.js", "/play/games/lib/tone.js"])(t) : /[\\/]index\.html$/.test(f) ? repair(["vendor/gsap.js", "/play/games/lib/gsap.js"])(t) : t],
  ["tough-nuts", path.join(LOGIC, "tough-nuts"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith("audio.js") ? repair(["vendor/tone.js", "/play/games/lib/tone.js"])(t) : /[\\/]index\.html$/.test(f) ? repair(["vendor/gsap.js", "/play/games/lib/gsap.js"])(t) : t],
  ["matter-and-density-test", path.join(LOGIC, "unit2-matter-density-test"), ["index.html"], repair(["https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js", "/play/games/lib/tone.js"])],
  ["eight-strings", path.join(LOGIC, "eight-strings"), ["index.html", "parents.html", "teacher.html", "css", "js", "img"], (t, f) => { if (f.endsWith("sound.js")) return repair(["'vendor/tone.js'", "'/play/games/lib/tone.js'"])(t);
    if (!f.endsWith(".html")) return t; t = t.replaceAll("https://learnfun.in/eight-strings/", `${ADDRESS}/play/eight-strings/`); return f.endsWith("index.html") ? repair(['src="vendor/gsap.js"', 'src="/play/games/lib/gsap.js"'])(t) : t; }],
  ["king-in-slippers", path.join(LOGIC, "king-in-slippers"), ["index.html", "parents.html", "teacher.html", "css", "js", "icon.svg", "share.png", "vendor/chess.js", "vendor/chess-LICENSE.txt", "vendor/engine", "vendor/fonts"], (t, f) => f.endsWith("ask.js") ? repair(["status ||= fetch('api/status')", "status ||= !/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname) ? Promise.resolve(null) : fetch('api/status')"])(t)
    : /[\\/]index\.html$/.test(f) ? repair(['src="vendor/gsap.js"', 'src="/play/games/lib/gsap.js"'], ['src="vendor/tone.js"', 'src="/play/games/lib/tone.js"'])(t) : t],
  ["math-orchard", path.join(LAGOON, "math-orchard"), ["index.html", "style.css", "arcade.css", ...["icons", "orchard", "adventure", "arcade", "game"].map(n => n + ".js"), "art"], (t, f) => f.endsWith("index.html") ? repair(["<title>Math Orchard • Multiplication &amp; Division</title>", `<title>Math Orchard: Free Multiplication and Division Games, Ages 7 to 9 | LearnFun</title>
  <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Math Orchard: multiplication and division games"><meta property="og:description" content="Pick fruit with Pip the fox and learn the tables from 2 to 12."><meta property="og:url" content="${ADDRESS}/play/math-orchard/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/mathorchard.webp">`],
    ["An offline maths game for ages 7–9.", "Free maths games for ages 7 to 9, with no sign-up."])(t)
    : f.endsWith("style.css") ? repair(["url(../assets/fonts/", "url(/play/logic-lagoon/assets/fonts/"])(t) : t],
  ["block-party", path.join(LOGIC, "block-party"), ["index.html", "teacher.html", "css", "js", "img", "vendor"]],
  ["horn-ok-maths", path.join(LOGIC, "horn-ok-maths"), ["index.html", "teacher.html", "css", "js", "img", "vendor"]],
  ["paper-replay", path.join(LOGIC, "paper-replay"), ["index.html", "css", "js", "fonts", "img", "vendor"]],
  ["centum-maths", path.join(LOGIC, "centum-maths"), ["index.html", "css", "js", "fonts", "img", "vendor"]],
  // SpeakQuest: one set of files, two games. Each starts on its own grade
  ...[["story-island", "grade2.html", "share-island.jpg"], ["pitch-city", "grade8.html", "share-city.jpg"]].map(([name, page, picture]) => [name, path.join(LOGIC, "speak-quest"), [page, picture, "style.css", "game.js", "lessons.js", "menu.js", "sound.js", "spinner.js", "island.webp", "city.webp", "tiles.webp", "fredoka.woff2", "nunito.woff2", "space-grotesk.woff2", "fredoka-license.txt", "nunito-license.txt", "space-grotesk-license.txt"], null, page]),
  ["how-big-is-infinity", path.join(HOME, "Documents/ChatGPT/video/beth"), ["index.html", "NOTICES.txt", "source/staircase.png"], UNBOUND],
  ["ink-world", path.join(LOGIC, "ink-world"), ["index.html", "teacher.html", "css", "js", "img"], (t, f) => f.endsWith(".html") ? t.replaceAll('href="https://learnfun.in/ink-world/teacher.html"', `href="${ADDRESS}/play/ink-world/teacher.html"`) : t],
  ["puzzle-quest", path.join(LAGOON, "puzzle-quest"), ["index.html", ...["quest", "models"].map(n => n + ".css"), ...["books", "models", "adventures", "carnival", "orbit", "app", "motion", "replay", "play"].map(n => n + ".js"), "sky.webp", "stories.webp"], QUEST],
  ["spellbeat", DOWN, ["Spellbeat.html"], onePage("Learn to spell with 60 free phonics sessions: short vowels, blends, magic e, vowel teams and tricky words. Hear, build, type and write each word. By LearnFun.", t => LEARNER(t).replace("Spellbeat • Spelling studio", "Spellbeat: 60 Free Spelling and Phonics Sessions | LearnFun")), "Spellbeat.html"],
  ["radical-lab", DOWN, ["Radical_Lab.html"], onePage("Simplify square roots by building them from tiles. A free Algebra 1 lesson with 35 steps, hints and homework, by LearnFun.", t => t.replace("Radical Lab • LearnFun", "Radical Lab: Simplify Square Roots with Tiles | LearnFun")), "Radical_Lab.html"],
  ["event-horizon", DOWN, ["event-horizon-observatory.html"], onePage("Orbit a black hole in 3D. Compare TON 618, Phoenix A* and Sagittarius A*, and read the facts behind each one. Free, by LearnFun.", t => SPACE(t).replace("EVENT HORIZON — Deep Space Observatory", "Event Horizon: Explore Black Holes in 3D | LearnFun")), "event-horizon-observatory.html"],
  ["pips-picnic", PICNIC, ["Pips-Picnic.html"], onePage("Learn Python strings, lists, tuples and dictionaries by packing a picnic with Pip. Real Python runs in the browser, with puzzles and a project. Free, by LearnFun."), "Pips-Picnic.html"],
  ["scratch-quest", SCRATCH, ["index.html", "assets"], (t, f) => f.endsWith("index.html") ? onePage("Learn Scratch with 76 free coding cards: animate your name, make music, build Pong, a catch game and a virtual pet. Snap real blocks together, run them and save to Scratch. By LearnFun.", x => x.replace("Scratch Quest · Learn to code", "Scratch Quest: 76 Free Scratch Coding Activities | LearnFun"))(t)
    : f.endsWith("app.js") ? repair(["quest-v1", "scratch-quest-v1"])(t) : t],   // its own name for saved progress, because other apps here use similar ones
  ["math-quest", path.join(SCRATCH, "MathQuest"), ["index.html", "assets"], (t, f) => f.endsWith("index.html") ? repair(["Math Quest | Interactive Grade 6 Maths for IB MYP 1 | LearnFun", "Math Quest: Free Grade 6 Maths Games, IB MYP 1 Topics | LearnFun"])(t)
    : f.endsWith("game.js") ? repair(['"https://learnfun.in"', JSON.stringify(ADDRESS + "/")], ['children:"learnfun.in"', 'children:"learnfunlive.com"'])(t) : t],
  ["math-quest-5", path.join(SCRATCH, "MathQuest5"), ["index.html", "assets"], MATHQUEST(5, ["Math Quest 5 | Montgomery, NJ Grade 5 Math Practice | LearnFun","Math Quest 5: Free Grade 5 Math Games, Montgomery NJ Topics | LearnFun"], "montgomery-math-5")],
  ["math-quest-7", path.join(SCRATCH, "MathQuest7"), ["index.html", "assets"], MATHQUEST(7, ["Math Quest 7 | Montgomery, NJ Math 7 Integrated Practice | LearnFun","Math Quest 7: Free Grade 7 Math Games, Montgomery NJ Topics | LearnFun"], "montgomery-math-7-integrated")],
  ["math-quest-8", path.join(SCRATCH, "MathQuest8"), ["index.html", "assets"], MATHQUEST(8, ["Math Quest 8 | Montgomery, NJ Grade 8 Algebra I Practice | LearnFun","Math Quest 8: Free Algebra 1 Games, Montgomery NJ Topics | LearnFun"], "montgomery-grade-8-algebra-1")],
  ["chess-beats", path.join(HOME, "Documents/Codex/2026-12-24/f/work/chessbeat/dist"), null, (t, f) => f.endsWith("index.html") ? repair(["Chess Beats by LearnFun | Musical Chess Puzzles for Ages 9–18", "Chess Beats: Free Chess Puzzles on Forks, Pins and Mate | LearnFun"], ["/assets/cover.png\"", "/assets/cover.png\""])(t).replace(/https:\/\/learnfun-chess-beats\.[a-z0-9]+\.chatgpt\.site\/assets\/cover\.png/g, ADDRESS + "/assets/thumbs/chessbeats.webp").replace(/https:\/\/learnfun-chess-beats\.[a-z0-9]+\.chatgpt\.site\//g, ADDRESS + "/play/chess-beats/")
    : /(views|screens)\.js$/.test(f) ? repair(["https://learnfun.in", ADDRESS])(t).replaceAll(">learnfun.in<", ">learnfunlive.com<") : t],   // made in a Codex chat: move it somewhere lasting and change this line
  ["coo-crew", path.join(LOGIC, "coo-crew"), ["index.html", "teacher.html", "kit", "img", "app1-rooftop-run", "app2-secret-post", "app3-loop-fair", "app4-tube-post", "app5-bug-bakery"], t => t.replaceAll("https://learnfun.in", ADDRESS).replaceAll(">learnfun.in<", ">learnfunlive.com<")],
  ["codequest-islands", path.join(HOME, "Documents/Codex/2026-12-24/pl/work/codequest/dist"), null, (t, f) => f.endsWith("index.html") ? repair(["<title>CodeQuest · Coding adventures with Byte</title>", `<title>CodeQuest Islands: 144 Free Coding Puzzles for Kids | LearnFun</title>
  <link rel="canonical" href="${ADDRESS}/play/codequest-islands/">
  <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="CodeQuest Islands: 144 Free Coding Puzzles for Kids"><meta property="og:description" content="Loops, codes, logic, debugging and functions on 24 islands. No typing and no sign-up."><meta property="og:url" content="${ADDRESS}/play/codequest-islands/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/codeislands.webp"><meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":["LearningResource","WebApplication"],"name":"CodeQuest Islands","url":"${ADDRESS}/play/codequest-islands/","description":"24 islands of coding puzzles: sequencing, loops, codes, logic, debugging, stacks, variables and functions.","applicationCategory":"EducationalApplication","operatingSystem":"Any","isAccessibleForFree":true,"typicalAgeRange":"6-11","learningResourceType":"Interactive game","inLanguage":"en","provider":{"@type":"EducationalOrganization","name":"LearnFun","url":"${ADDRESS}/"}}</script>`],
    ["Explore 24 coding islands with Byte. Solve 144 puzzles and try endless practice.", "Free coding puzzles for kids on 24 islands. Learn loops, codes, logic, debugging and functions with Byte the robot, with no typing. 144 puzzles plus practice."])(t)
    : f.endsWith("app.js") ? repair(['autofocus>Got it!</button>`', 'autofocus>Got it!</button><p><a href="/coding/">More free coding apps by LearnFun</a></p>`'])(t) : t],   // made in a Codex chat: move it somewhere lasting and change this line
  ["gradient-quest", path.join(HOME, "mlMath/dist"), null, (t, f) => f.endsWith("index.html") ? repair(['="/', '="/play/gradient-quest/'], ["<title>Gradient Quest — play your way to ML mastery</title>", `<title>Gradient Quest: The Maths Behind AI, 21 Free Lessons | LearnFun</title>
    <link rel="canonical" href="${ADDRESS}/play/gradient-quest/">
    <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="Gradient Quest: the maths behind AI"><meta property="og:description" content="21 free lessons you can drag, bend and break, from vectors to attention."><meta property="og:url" content="${ADDRESS}/play/gradient-quest/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/gradientquest.webp">`], ["Gradient Quest — master the math behind machine learning by playing with it.", "Learn the maths behind machine learning by playing with it: vectors, derivatives, probability, gradient descent, neural networks and attention. 21 free interactive lessons."])(t)
    : /index-[^/\\]+\.js$/.test(f) ? repair(["function(e){return`/`+e}", "function(e){return`/play/gradient-quest/`+e}"])(t)
    : f.endsWith(".css") ? t.replaceAll("url(/assets/", "url(/play/gradient-quest/assets/") + "@media (max-width:420px){header nav a{padding-left:.6rem!important;padding-right:.6rem!important}}" : t],   // run "npm run build" in mlMath first if you changed it
  ["starlab-year-1", path.join(HOME, "devilnumber"), ["index.html", "css", "js"], (t, f) => f.endsWith("index.html") ? repair(["<title>STARLAB YR·1 — Advanced Maths Workbook for Year 1</title>", `<title>STARLAB Year 1: Free Advanced Maths, 160 Levels | LearnFun</title>
  <meta property="og:type" content="website"><meta property="og:site_name" content="LearnFun"><meta property="og:title" content="STARLAB Year 1: harder maths for quick learners"><meta property="og:url" content="${ADDRESS}/play/starlab-year-1/"><meta property="og:image" content="${ADDRESS}/assets/thumbs/starlab.webp">`])(t) : f.endsWith("units.js") ? repair(["Just like the workbook: every unit mixes", "Every unit mixes"])(t)
    : f.endsWith("counting.js") ? repair(["${vals[5]} ${rule(p)} = ${vals[6]}, ${vals[6]} ${rule(q)} = ${vals[7]}", "${vals[5]} ${rule(q)} = ${vals[6]}, ${vals[6]} ${rule(p)} = ${vals[7]}"])(t)   // these two explanations had the steps swapped
    : f.endsWith("patterns.js") ? repair(["${seq[5]} + ${up} = <b>${seq[6]}</b>", "${seq[5]} − ${down} = <b>${seq[6]}</b>"])(t)
    : f.endsWith("practice.js") ? repair(["out.push({ ...q, topicId", "out.push({ ...q, explain: one(q.explain), topicId"], ["function buildQuestions(", `// "1 coins" → "1 coin"
const one = (s) => String(s)
  .replace(/(^|[^\\d.,:])(1(?:<\\/b>)?(?: more)?) (rod|cube|coin|cup|paperclip|icon|lot|way|number|ten|one|block|part|triangle|circle|oval|square|rectangle)s\\b/g, '$1$2 $3')
  .replace(/There are (<b>)?1(?!\\d)/g, 'There is $11').replace(/and (<b>)?1(<\\/b>)? are\\b/g, 'and $11$2 is');

function buildQuestions(`])(t)
    : f.endsWith("audio.js") ? repair(["if (!this.sfxOn) return;", "if (!this.sfxOn || !this.ensure()) return;"])(t)   // a sound before the first tap used to stop the question
    : f.endsWith("styles.css") ? t + "\n/* narrow phones: let the top bar fit */\n@media (max-width: 480px) { .topbar { gap: 0.4rem; } .topbar-right { gap: 0.3rem; flex-wrap: wrap; justify-content: flex-end; } .chip { padding: 0.3rem 0.55rem; } .report { font-size: 0.72rem; } .report th, .report td { padding: 0.3rem 0.25rem; } .v-bars, .v-bar-row, .v-bar { --unit: 15px !important; } .v-bar-row { grid-template-columns: 2.4rem minmax(0, 1fr); } .chapter-list { grid-template-columns: minmax(0, 1fr); } .q-head { gap: 0.5rem; } .q-prompt { min-width: 0; overflow-wrap: anywhere; } .chapter-row > *, .q-body > *, .in-choice > *, .choice-label { min-width: 0; } .chapter-row { grid-template-columns: auto minmax(0, 1fr) auto; padding: 0.8rem 0.7rem; gap: 0.6rem; } .in-choice .choice { padding-left: 0.5rem; padding-right: 0.5rem; overflow-wrap: anywhere; } .v-array { font-size: 1.4rem; padding: 0.5rem; } .q-visual { justify-content: safe center; max-width: 100%; overflow-x: auto; } }\n" : t],
  ["sentence-director", BOOKLAB, ["english-ch2-verbs-sentences.html"], LAB("sentence-director", "sentencedirector", "Sentence Director: Free Grammar Game for Grades 2 to 5", "Build a sentence from an adjective, a noun, a verb and an adverb, then watch it act itself out in the past, present or future.",
    ["🎬 English • Chapter 2", "🎬 Sentence Director"], ['aria-label="Grammar Island 4-Level Analysis"', 'aria-label="Sentence X-ray"'], ["🏝️ Grammar Island 4-Level X-Ray", "🔎 Sentence X-Ray"], [": 'right now')", ": 'today')"], ["PRESENT TENSE (Happening Now)", "PRESENT TENSE (Happens Today)"]), "english-ch2-verbs-sentences.html"],
  ["tense-timeline", BOOKLAB, ["english-tense-timeline.html"], LAB("tense-timeline", "tensetimeline", "English Tenses Timeline: See Five Tenses, Free", "See past simple, present perfect, past continuous, past perfect and future perfect on a timeline, then choose the right tense in six short cases.",
    ["⏱️ English • Units 1–20", "⏱️ English tenses"], ["Youngsters &amp; Big People • Grades 6–Adult", "Grades 6 to 12"], ["Spatial Time &amp; Aspect Visualizer", "See the tenses on a timeline"], ["Murphy's Golden Rule: Native-level tense choice isn't about memorizing rules—it's about seeing whether an action touches", "To choose a tense, ask one question first: does the action touch"], ["<strong>NOW</strong>.\n", "<strong>NOW</strong>?\n"],
    ["Murphy Left-Page • Concept", "The idea"], ["Murphy Right-Page • Live Case", "Your turn"], ["`Murphy Left-Page • ${activeAspect.unit}`", "activeAspect.unit"], ["Unit 5 • ", ""], ["Units 7–14 • ", ""], ["Unit 6 • ", ""], ["Unit 15 • ", ""], ["Unit 24 • ", ""],
    ["How does Raymond Murphy frame an ongoing background wave interrupted by a sudden pin?", "Which sentence shows a long action (the wave) cut short by a sudden one (the pin)?"], ["means we got on it just in time!", "means it left just as we got there, or soon after."], ["Which phrasing proves to stakeholders that zero customer data was lost?", "Which sentence shows that the backup finished before the crash?"],
    ["Youngsters (Gr 6–9)", "Grades 6–9"], ["Big People (Gr 10–Adult)", "Grades 10–12"], ["  </style>", "    .timeline-card .mode-tab.active { color: #18181B !important; }\n  </style>"]), "english-tense-timeline.html"],
  ["tower-and-river", BOOKLAB, ["logic-ch2-tower-bridges.html"], LAB("tower-and-river", "towerriver", "Tower of Hanoi and River Crossing Puzzles, Free Online", "Play two classic logic puzzles: move the Tower of Hanoi in the fewest moves, then take the fox, goose and beans safely across the river.",
    ["🎮 Games &amp; Logic • Chapter 2", "🎮 Two classic puzzles"], ["All Grades • Kids → Big People", "Grades 2 to 10"], ["Algorithmic Strategy Games: Hanoi &amp; River Crossing", "Tower of Hanoi and River Crossing"], ["Two legendary mathematical games that teach recursion, state-space planning, and working backwards!", "Plan ahead, work backwards and count your moves."], ["Kids: 3 Disks", "3 Disks"], ["Teens: 4 Disks", "4 Disks"], ["Big People: 5 Disks", "5 Disks"], ["Peg B (Aux)", "Peg B (Spare)"],
    ["  </style>", "    .peg-rod { bottom: 44px; height: 150px; }\n    .peg-zone > strong { position: relative; z-index: 1; min-height: 1.6em; }\n  </style>"]), "logic-ch2-tower-bridges.html"],
  ["turtle-loops", BOOKLAB, ["python-ch1-turtle-loops.html"], LAB("turtle-loops", "turtleloops", "Python Turtle Loops: Draw Stars and Spirals Free", "Slide the numbers or edit the Python code and watch a turtle draw squares, hexagons, stars and spirals with one for loop.",
    ["🐍 Python • Chapter 1", "🐍 Python turtle"], ["Tactile Loop Dials", "Loop Dials"], ['max="36" value="4"', 'max="36" value="3"'], [">4</span>", ">3</span>"], ["# Python Turtle Loop\n", "# In Python, start with: from turtle import *\n"], ["name: 'emerald'", "name: 'green'"], ["Math.abs(res.turnDeg - 60) <= 1", "Math.abs(res.turnDeg - 60) <= 1 && res.growBy === 0"], ["Math.abs(res.turnDeg - 144) <= 1", "Math.abs(res.turnDeg - 144) <= 1 && res.growBy === 0"]), "python-ch1-turtle-loops.html"],
  ["numo", NUMO, null, (t, f) => f.endsWith("index.html") ? repair(["<title>Numo – Times Tables</title>", "<title>Numo: Times Tables Games and Olympiad Maths | LearnFun</title>"], ["Numo — learn, practise and master your times tables, then take on the Olympiad Arena.", "Learn the 1 to 20 times tables planet by planet, with quick practice, four games, a daily Olympiad challenge and puzzles. Free, no sign-up. By LearnFun."])(t)
    : /index-[^/\\]*\.js$/.test(f) ? repair(["Works fully offline", "Free, no sign-up"], ["The app works completely offline and never sends information", "The app saves progress only in this browser and never sends it"])(t) : t],   // "offline" is true of the phone app only
  ["systems-quest", SYSTEMS, ["systems-quest-web.html"], null, "systems-quest-web.html"],
  ["cosmic-crunch", RENDER, ["cosmic_crunch_grade_7_math_warm_up.html"], onePage("A Grade 7 maths warm-up with four hands-on labs: integers, equations, percentages and angles. Free to play, by LearnFun."), "cosmic_crunch_grade_7_math_warm_up.html"],
  ["function-factory", RENDER, ["function_factory_tables_graphs_slopes_lab.html"], onePage("Build functions from a rule: fill the table, plot the points and read the slope. A guided lesson and six quests, by LearnFun."), "function_factory_tables_graphs_slopes_lab.html"],
  ["slope-skater", RENDER, ["jersey_shore_slope_skater_nj_grade_7_math.html"], onePage("Build a ramp and see rise over run. A Grade 7 lab on slope and the constant of proportionality, by LearnFun."), "jersey_shore_slope_skater_nj_grade_7_math.html"],
  // This site is public, so the copy greets every student instead of naming one
  ["algebra-turbo", RENDER, ["sajeev_s_algebra_1_turbo_warm_up.html"], onePage("Four Algebra 1 stations: equations with x on both sides, systems, exponents and area models. A Grade 8 warm-up by LearnFun.",
    t => t.replace(/Sajeev(?:'|’|&#39;|&apos;)s /g, "").replace(/SAJEEV/g, "CHAMPION").replace(/Sajeev(?=, )/g, "Champion").replace(/Sajeev/g, "champion")), "sajeev_s_algebra_1_turbo_warm_up.html"]
];
const SKIP = /(^|[\\/])(\.git|\.studio|node_modules|tools|tests|README\.md|robots\.txt|sitemap\.xml|debug\.log)([\\/]|$)/;

const pick = process.argv.slice(2), unknown = pick.filter(n => !APPS.some(a => a[0] === n));
if (unknown.length) { console.error(`No app called ${unknown.join(", ")}. Choose from: ${APPS.map(a => a[0]).join(", ")}`); process.exit(1); }

for (const [name, from, only, change, main] of APPS) {
  if (pick.length && !pick.includes(name)) continue;
  if (!fs.existsSync(from)) { console.log(`skipped ${name}: ${from} is not on this computer`); continue; }
  const to = path.join(ROOT, "play", name);
  fs.rmSync(to, { recursive: true, force: true });
  for (const item of only || fs.readdirSync(from)) {
    const src = path.join(from, item);
    if (fs.existsSync(src)) fs.cpSync(src, path.join(to, item), { recursive: true, filter: f => /^js[\\/]tools([\\/]|$)/.test(path.relative(from, f)) || !SKIP.test(path.relative(from, f)) });
  }
  if (main) fs.renameSync(path.join(to, main), path.join(to, "index.html"));
  const files = fs.readdirSync(to, { recursive: true }).map(f => path.join(to, String(f))).filter(f => fs.statSync(f).isFile());

  // Very large pictures become WebP when ffmpeg is installed
  const renamed = [];
  for (const f of files.filter(f => /\.png$/i.test(f) && fs.statSync(f).size > 700 * 1024)) {
    const small = f.replace(/\.png$/i, ".webp");
    try { execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", f, "-quality", "84", small]); fs.rmSync(f); renamed.push([path.basename(f), path.basename(small)]); } catch { /* keep the PNG */ }
  }
  for (const f of files.filter(f => /\.(html|css|js|webmanifest)$/.test(f) && fs.existsSync(f))) {
    const before = fs.readFileSync(f, "utf8");
    let text = before.replaceAll(`https://learnfun.in/${name}/`, `${ADDRESS}/play/${name}/`);
    if (change && (/\.(html|js|webmanifest)$/.test(f) || ["puzzle-quest", "gradient-quest", "starlab-year-1", "camp-five", "pyquest", "math-orchard"].includes(name))) text = change(text, f);
    for (const [a, b] of renamed) text = text.replaceAll(a, b);
    if (f === path.join(to, "index.html") && !/rel="canonical"/.test(text)) text = text.replace(/<\/title>/, `</title>\n<link rel="canonical" href="${ADDRESS}/play/${name}/">`);
    if (text !== before) fs.writeFileSync(f, text);
  }
  const all = fs.readdirSync(to, { recursive: true }).map(f => fs.statSync(path.join(to, String(f)))).filter(s => s.isFile());
  console.log(`${name}: ${all.length} files, ${(all.reduce((n, s) => n + s.size, 0) / 1048576).toFixed(1)} MB`);
}
