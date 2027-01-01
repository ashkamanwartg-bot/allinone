// Copies the games listed in games.js out of the Gemini collection.
//   node sync-games.mjs            into review/games/, which is never published, with a gallery to look through (review/index.html)
//   node sync-games.mjs --publish  into play/games/, which is part of the site
// The collection is only read. Set COLLECTION to its index.html if you move it.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { GAMES } from "./games.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url)), publish = process.argv.includes("--publish");
const FROM = process.env.COLLECTION || path.join(os.homedir(), "Documents/Codex/2026-12-21/i-h/outputs/Playroom/index.html"), OUT = path.join(ROOT, publish ? "play/games" : "review/games");
if (!fs.existsSync(FROM)) { console.error(`The collection is not at ${FROM}. Set COLLECTION to its index.html.`); process.exit(1); }
const page = fs.readFileSync(FROM, "utf8");
const part = tag => { const a = page.indexOf(tag); if (a < 0) throw new Error("Not in the collection: " + tag); return page.slice(a + tag.length, page.indexOf("</script>", a)); };
const LIBS = JSON.parse(part('id="libraries">')), used = new Set();
const same = (list, key) => { const seen = new Set(); for (const g of list) { if (seen.has(g[key])) throw new Error(`games.js: two games share the ${key} "${g[key]}"`); seen.add(g[key]); } };
for (const key of ["from", "id", "slug", "title"]) same(GAMES, key);

fs.rmSync(OUT, { recursive: true, force: true });
const problems = [], esc = t => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const g of GAMES) {
  let t = gunzipSync(Buffer.from(part(`id="game-${g.from}">`), "base64")).toString("utf8");
  const lib = name => { if (!LIBS[name]) { problems.push(`${g.title}: no library "${name}"`); return ""; } used.add(name); return `<script src="../lib/${name}.js"></script>`; };
  const learner = g.learner && t.match(g.learner)?.[1];
  if (g.learner && !learner) problems.push(`${g.title}: the learner's name is not where it was`);
  for (const [a, b] of g.fix || []) {
    if (a === "sounds") { t = t.replace(/https:\/\/assets\.mixkit\.co\/[^"']+/g, () => b); continue; }
    if (a instanceof RegExp) { const n = [...t.matchAll(new RegExp(a, a.flags + "g"))].length; if (n !== 1) problems.push(`${g.title}: found ${String(a).slice(0, 60)} ${n} times`); t = t.replace(a, () => b); continue; }
    const all = a.startsWith("all:"), find = all ? a.slice(4) : a, n = t.split(find).length - 1;
    if (all ? n < 1 : n !== 1) problems.push(`${g.title}: found "${find.slice(0, 60)}" ${n} times`);
    t = t.replaceAll(find, () => b);
  }
  if (learner) {   // a game made for one child becomes a game for any child, and the teacher's PIN is no longer printed beside its lock
    const n = learner;
    for (const [r, b] of [[new RegExp(`((?:storage_key|getItem|setItem|removeItem)[^\\n]*?)${n}_`, "gi"), "$1learner_"], [new RegExp(`(🧑‍🚀 |Agent: <span[^>]*>)${n}\\b`, "g"), "$1Player"], [new RegExp(`(Report): ${n}\\b|(Live )${n} `, "g"), "$1$2"],
      [new RegExp(`,? ?\\b${n}'s (?=[\\p{L}\\d])`, "giu"), m => /^,? /.test(m) ? " " : ""], [new RegExp(`(?:,| for| —)? ${n}\\b`, "gi"), ""], [new RegExp(`\\b${n}\\b(?: • | )?`, "gi"), ""],
      [/ \((?:PIN:? |Default: )1234\)/g, ""], [/placeholder="PIN \(1234\)"/g, 'placeholder="PIN"'], [/Incorrect PIN(?: — try 1234!|\. Hint: 1234)/g, "That is not the PIN. Try again."], [/<p[^>]*>Tutor Hint: Default PIN is [\s\S]*?<\/p>/g, ""]]) t = t.replace(r, b);
    if (new RegExp(n, "i").test(t)) problems.push(`${g.title}: still names the learner: ${t.match(new RegExp(`.{30}${n}.{20}`, "i"))?.[0]}`);
  }
  if (g.mix) {   // show the choices in a new order each time
    for (const list of g.mix) { if (!t.includes(list + ".forEach(")) problems.push(`${g.title}: no list called ${list}`); t = t.replaceAll(list + ".forEach(", () => `mixed(${list}).forEach(`); }
    t = t.replace("<script", () => "<script>function mixed(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }</script>\n<script");
  }
  // No film studios, textbooks, exams or school districts we have no link with. Whole words change everywhere, so the code still agrees with itself.
  for (const [r, b] of [[/pixar/g, "toon"], [/PIXAR/g, "TOON"], [/Pixar/g, "Toon"], [/Disney/g, "Storybook"], [/disney/g, "storybook"], [/DISNEY/g, "STORYBOOK"], [/mcDougal/g, "reference"],
    [/McDougal Littell(?: Algebra 1,)?(?: Section| Ch\.?)? ?[\d.]*/g, "Algebra 1 "], [/Savvas enVision Mathematics /g, ""], [/enVision(?: \d-\d)? ?/g, ""], [/NJSLS 5\.NBT\.A\.2/g, "Grade 5"], [/NJSL[AS](?:-A)?/g, "exam"],
    [/Montgomery MLMS Curriculum/g, "Curriculum"], [/Montgomery UMS/g, "school"], [/\bUMS\b/g, "school"], [/IB MYP YEAR 1 • /g, ""]]) t = t.replace(r, b);
  // LearnFun's name in place of the old studio name, however the letters are split up or capitalised
  t = t.replace(/ASHKAM(?:\s|<[^>]+>)+INTELLIGENT(?:\s|<[^>]+>)+STUDIOS/gi, "LearnFun").replace(/Ashkam (?:Intelligent |Interactive )?(?:Studios?|Notebook)/gi, "LearnFun");
  t = t.replace(/<script\b[^>]*\bsrc\s*=\s*["']https:\/\/(cdn\.tailwindcss\.com|cdnjs\.cloudflare\.com\/ajax\/libs\/(?:tone|gsap))[^"']*["'][^>]*>\s*<\/script>/gi, (_, u) => lib(/tailwind/.test(u) ? "tailwind" : /gsap/.test(u) ? "gsap" : "tone"));
  t = t.replace(/<script src="arcade:([a-z0-9-]+)"><\/script>/g, (_, name) => lib(name));
  // Only the topic pages should be found by search engines: a game screen has little to read
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(g.title)} | LearnFun</title><meta name="description" content="${esc(g.about)}"><meta name="robots" content="noindex,follow"><link rel="icon" href="data:,">${(g.libs || []).map(lib).join("")}`;
  t = t.replace(/<title>[\s\S]*?<\/title>/i, "").replace(/<meta\b[^>]*(?:charset|name=["'](?:viewport|description|robots)["'])[^>]*>/gi, "").replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "");
  t = /<head\b[^>]*>/i.test(t) ? t.replace(/<head\b[^>]*>/i, m => m + head) : `<!doctype html><html lang="en"><head>${head}</head>${t}`;
  for (const [what, r] of [["a file from another site", /(?:src|href)\s*=\s*["']https?:\/\/(?!wa\.me|learnfun\.in|fonts\.g|(?:www\.)?learnfun)/i], ["the old studio name", /ashkam/i], ["an exam or textbook brand", /IIT-?JEE|enVision|Savvas|Big Ideas Math|McDougal|Montgomery|NJSL|Pixar|Disney/i], ["an unknown phone number", /(?<![\d.])[6-9]\d{9}(?!\d)/]])
    for (const m of t.matchAll(new RegExp(r, r.flags.replace("g", "") + "g"))) if (!/8002416363|8839694312/.test(m[0])) { problems.push(`${g.title}: still has ${what}: ${t.slice(Math.max(0, m.index - 20), m.index + 60).replace(/\s+/g, " ")}`); break; }
  fs.mkdirSync(path.join(OUT, g.slug), { recursive: true });
  fs.writeFileSync(path.join(OUT, g.slug, "index.html"), t);
}
fs.mkdirSync(path.join(OUT, "lib"), { recursive: true });
for (const name of used) fs.writeFileSync(path.join(OUT, "lib", name + ".js"), Buffer.from(LIBS[name], "base64"));
const size = fs.readdirSync(OUT, { recursive: true }).map(f => fs.statSync(path.join(OUT, String(f)))).filter(s => s.isFile()).reduce((n, s) => n + s.size, 0);
console.log(`${GAMES.length} games and ${used.size} shared libraries, ${(size / 1048576).toFixed(1)} MB, in ${path.relative(ROOT, OUT)}`);
if (!publish) {
  const topics = [...new Set(GAMES.map(g => g.topic))], card = g => `<li data-id="${g.id}"><a class="pic" href="games/${g.slug}/" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${fs.existsSync(path.join(ROOT, "review/pics", g.slug + ".jpg")) ? `<img src="pics/${g.slug}.jpg" alt="" width="620" height="388" loading="lazy">` : ""}</a>
<h3>${esc(g.title)}</h3><p class="g">Grades ${g.grades.join(" to ")}${g.laptop ? ", best on a laptop" : ""}</p><p>${esc(g.about)}</p>
<p class="do"><a class="play" href="games/${g.slug}/" target="_blank" rel="noopener">Play</a><label><input type="checkbox"> Leave out</label></p></li>`;
  fs.writeFileSync(path.join(ROOT, "review/index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${GAMES.length} games to look through</title><link rel="icon" href="data:,"><style>
*{box-sizing:border-box}body{margin:0;padding:0 clamp(16px,4vw,48px) 110px;font:18px/1.5 system-ui,sans-serif;color:#1a1a2e;background:#fff8e7}header{padding:36px 0 8px;max-width:44em}h1{margin:0 0 6px;font-size:clamp(30px,5vw,46px);line-height:1.1}h2{margin:44px 0 14px;font-size:27px}
ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:20px;margin:0;padding:0;list-style:none}li{display:flex;flex-direction:column;overflow:hidden;background:#fff;border:3px solid #1a1a2e;border-radius:18px}.pic{display:block;aspect-ratio:8/5;background:#1a1a2e;border-bottom:3px solid #1a1a2e}.pic img{display:block;width:100%;height:100%;object-fit:cover}
h3{margin:14px 16px 0;font-size:21px;line-height:1.25}li p{margin:4px 16px 0;font-size:17px}.g{font-weight:700}.do{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:auto 16px 14px!important;padding-top:12px}.play,button{display:inline-flex;align-items:center;min-height:46px;padding:0 22px;font:700 17px system-ui,sans-serif;color:#fff;text-decoration:none;background:#1a1a2e;border:0;border-radius:12px;cursor:pointer}
label{display:inline-flex;align-items:center;gap:9px;min-height:46px;cursor:pointer}input{width:22px;height:22px;accent-color:#c2185b}li.out{background:#f1ece0}li.out .pic img{opacity:.35}li.out h3{text-decoration:line-through}:focus-visible{outline:4px solid #6c5ce7;outline-offset:2px}
#bar{position:fixed;inset:auto 0 0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;padding:12px clamp(16px,4vw,48px);background:#ffd23f;border-top:3px solid #1a1a2e}#bar p{margin:0;font-weight:700}</style></head><body>
<header><h1>${GAMES.length} games to look through</h1><p>None of these is on your website yet. Play any you like, and tick <b>Leave out</b> on the ones you do not want.</p></header>
${topics.map(t => `<section><h2>${esc(t)}</h2><ul>${GAMES.filter(g => g.topic === t).map(card).join("")}</ul></section>`).join("\n")}
<div id="bar"><p id="say" role="status"></p><button id="copy">Copy my choices</button></div>
<script>const L=[...document.querySelectorAll("li")],K="review-out",say=document.getElementById("say");let out=[];try{out=JSON.parse(localStorage.getItem(K))||[]}catch{}
const show=()=>{for(const l of L){const o=out.includes(l.dataset.id);l.classList.toggle("out",o);l.querySelector("input").checked=o}say.textContent=(L.length-out.length)+" to add, "+out.length+" to leave out"};
document.addEventListener("change",e=>{const id=e.target.closest("li").dataset.id;out=out.filter(x=>x!==id);if(e.target.checked)out.push(id);try{localStorage.setItem(K,JSON.stringify(out))}catch{}show()});
document.getElementById("copy").onclick=async()=>{const names=L.filter(l=>out.includes(l.dataset.id)).map(l=>l.querySelector("h3").textContent),t=names.length?"Add the games, but leave out: "+names.join(", "):"Add all ${GAMES.length} games";try{await navigator.clipboard.writeText(t);say.textContent="Copied. Paste it into the chat."}catch{say.textContent=t}};out=out.filter(x=>L.some(l=>l.dataset.id===x));show()</script></body></html>`);
}
if (problems.length) { console.error("Please check:\n - " + problems.join("\n - ")); process.exit(1); }
