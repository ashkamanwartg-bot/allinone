/* Asks YouTube about every video in videos.js: does it still play on other sites, and is the channel still the same?
   Run it now and then:  node check-videos.mjs   Take out any video it names. */
import fs from "node:fs";
globalThis.window = globalThis;
(0, eval)(fs.readFileSync(new URL("videos.js", import.meta.url), "utf8"));
const once = new Set(), list = [...VIDEOS.all(), ...Object.keys(VIDEOS.STEPS).flatMap(VIDEOS.steps)].filter(v => !once.has(v.id) && once.add(v.id)), bad = [];
const ask = async v => {
  for (let go = 0; go < 3; go++) {
    try {
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${v.id}`, { signal: AbortSignal.timeout(15000) });
      if (r.ok) { const d = await r.json(); return d.author_name.trim() === v.channel ? "" : `the channel is "${d.author_name}", not "${v.channel}" (${d.title})`; }
      if (r.status < 500 && r.status !== 429) return "YouTube says it cannot be shown here: " + r.status;
    } catch { /* try again */ }
  }
  return "no answer from YouTube";
};
const todo = [...list];
await Promise.all(Array.from({ length: 8 }, async () => { while (todo.length) { const v = todo.shift(), why = await ask(v); if (why) bad.push(`${v.id}  ${v.title}: ${why}`); } }));
console.log(`${list.length} videos checked, ${bad.length} to look at`);
if (bad.length) { console.log(bad.join("\n")); process.exitCode = 1; }
