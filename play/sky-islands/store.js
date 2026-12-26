/* Sky Islands: who is playing and how they are doing. Everything stays in this browser.
   Nothing is sent anywhere. A child's progress moves to the teacher only by a link someone copies. */
window.SKYS = (() => {
  "use strict";
  const KEY = "sky-islands-v1", FACES = ["🦊", "🐼", "🐯", "🐸", "🐙", "🦄", "🐧", "🐨", "🦁", "🐰", "🐳", "🦉"];
  const PACES = { gentle: "More support", steady: "On track", quick: "Ready for challenge" };
  const fresh = () => ({ kids: [], cur: "", set: { sound: true, voice: true, calm: false } });
  let db = fresh(), saved = true;
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw?.kids) db = { ...fresh(), ...raw, set: { ...fresh().set, ...raw.set } }; } catch { /* start fresh */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); saved = true; } catch { saved = false; } };

  const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const blank = (name, face, pace) => ({ id: uid(), name, face, pace, skills: {}, puzzles: {}, stars: {}, days: {} });

  function addKid(name, face, pace = "steady") {
    const kid = blank(String(name).trim().slice(0, 20) || "Player", FACES.includes(face) ? face : FACES[0], PACES[pace] ? pace : "steady");
    db.kids.push(kid); db.cur = kid.id; save();
    return kid;
  }
  const kid = () => db.kids.find(k => k.id === db.cur);
  const use = id => { db.cur = id; save(); };
  const remove = id => { db.kids = db.kids.filter(k => k.id !== id); if (db.cur === id) db.cur = ""; save(); };

  const startLevel = k => k.pace === "quick" ? 2 : 1;
  const skill = (k, id) => k.skills[id] || { lvl: startLevel(k), n: 0, ok: 0, hints: 0, streak: 0, miss: 0, recent: [], m: ["", "", ""], last: "" };

  // A medal is won with NEED right first time among the last LAST answers at one level. The count never resets to nothing.
  const NEED = 8, LAST = 10;
  const track = (k, id, level) => k.skills[id]?.m?.[level - 1] || "";

  /* One answered question. first = right on the very first try.
     level is given when the child chose Easy, Medium or Hard. In mixed rounds (Today's 5, homework)
     the level follows the child: three right goes up a level, two misses in a row comes down. */
  function record(k, id, first, hinted, puzzle, wrong, level) {
    const day = k.days[today()] || (k.days[today()] = { n: 0, ok: 0, secs: 0 });
    day.n++; day.ok += first ? 1 : 0;
    const where = puzzle ? k.puzzles : k.skills;
    const s = where[id] || skill(k, id);
    s.n++; s.ok += first ? 1 : 0; s.hints += hinted ? 1 : 0; s.last = today();
    if (wrong) s.wrong = [...(s.wrong || []), [wrong[0].slice(0, 160), String(wrong[1]).slice(0, 40)]].slice(-3); // the teacher sees what was answered
    s.recent = [...s.recent, first ? 1 : 0].slice(-8);
    if (level) {
      s.m = [0, 1, 2].map(i => s.m?.[i] || "");
      s.m[level - 1] = (s.m[level - 1] + (first ? "1" : "0")).slice(-LAST);
      s.lvl = level; s.streak = 0; s.miss = 0;
    } else if (first) { s.streak++; s.miss = 0; if (s.streak >= 3 && s.lvl < 3) { s.lvl++; s.streak = 0; } }
    else { s.streak = 0; s.miss++; if (s.miss >= 2 && s.lvl > 1) { s.lvl--; s.miss = 0; } }
    where[id] = s;
    save();
  }
  const addTime = (k, secs) => { const day = k.days[today()] || (k.days[today()] = { n: 0, ok: 0, secs: 0 }); day.secs += Math.min(600, Math.round(secs)); save(); };
  const filmSeen = (k, topic) => !!k.films?.[topic], sawFilm = (k, topic) => { (k.films ||= {})[topic] = 1; save(); };
  const addStars = (k, id, n) => { k.stars[id] = Math.max(k.stars[id] || 0, n); save(); };

  const rate = s => s.recent.length ? s.recent.reduce((a, b) => a + b, 0) / s.recent.length : 0;
  // new, help, growing, strong. Missing Hard questions is stretch, not a reason to worry: only Easy-level trouble asks for help.
  function status(k, id) {
    const s = k.skills[id], medal = k.stars[id] || 0;
    if (!s?.n) return medal >= 2 ? "strong" : "new";
    const easy = s.m?.[0] || "", low = easy.length >= 4 && [...easy].filter(x => x === "1").length / easy.length < 0.5;
    if (!medal && (low || (s.lvl === 1 && s.recent.length >= 4 && rate(s) < 0.5))) return "help";
    if (medal >= 2 || (s.recent.length >= 6 && rate(s) >= 0.8 && s.lvl >= 2)) return "strong";
    return "growing";
  }
  const totalStars = k => Object.values(k.stars).reduce((a, b) => a + b, 0);

  // The next skill to suggest: something started and shaky, or the first one without a medal
  const next = (k, skills) => skills.find(s => status(k, s.id) === "help") || skills.find(s => !k.stars[s.id]) || skills.find(s => status(k, s.id) !== "strong") || skills[0];

  // Five questions for today: shaky skills first, then the ones not seen for longest
  function daily(k, skills) {
    const seen = skills.filter(s => k.skills[s.id]?.n);
    const order = [...seen].sort((a, b) => rate(k.skills[a.id]) - rate(k.skills[b.id]) || k.skills[a.id].last.localeCompare(k.skills[b.id].last));
    const pick = order.slice(0, 3).map(s => s.id);
    const oldest = [...seen].filter(s => !pick.includes(s.id)).sort((a, b) => k.skills[a.id].last.localeCompare(k.skills[b.id].last));
    for (const s of oldest) if (pick.length < 5) pick.push(s.id);
    // a new player gets one easy starter from each of five different topics, a different mix each day
    const starters = skills.filter((s, i) => s.island !== "extend" && (i === 0 || skills[i - 1].island !== s.island));
    const shift = Number(today().slice(-2));
    for (let i = 0; i < starters.length && pick.length < 5; i++) { const s = starters[(shift + i * 3) % starters.length]; if (!pick.includes(s.id)) pick.push(s.id); }
    for (const s of skills) if (pick.length < 5 && !pick.includes(s.id)) pick.push(s.id);
    return pick;
  }

  // ---------- moving progress to the teacher ----------
  // the link is squeezed first, so it is short enough to send in a chat
  const pipe = async (bytes, through) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(through)).arrayBuffer());
  const toCode = async text => btoa(String.fromCharCode(...await pipe(new TextEncoder().encode(text), new CompressionStream("deflate-raw")))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const fromCode = async code => new TextDecoder().decode(await pipe(Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)), new DecompressionStream("deflate-raw")));
  const report = k => toCode(JSON.stringify({ id: k.id, name: k.name, face: k.face, pace: k.pace, skills: k.skills, puzzles: k.puzzles, stars: k.stars, days: Object.fromEntries(Object.entries(k.days).slice(-14)) }));

  // Anything from a link or a file is rebuilt field by field, so it can only ever be numbers, dates and a short name
  const num = (v, max = 1e6) => Math.min(max, Math.max(0, Math.round(Number(v) || 0)));
  const date = v => /^\d{4}-\d\d-\d\d$/.test(v) ? v : "";
  const rows = (o, f) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([id]) => /^[a-z0-9]{1,20}$/.test(id) || date(id)).slice(0, 300).map(([id, v]) => [id, f(v || {})]));
  const oneSkill = s => ({ lvl: num(s.lvl, 3) || 1, n: num(s.n), ok: num(s.ok), hints: num(s.hints), streak: num(s.streak, 3), miss: num(s.miss, 3), recent: (Array.isArray(s.recent) ? s.recent : []).slice(-8).map(x => x ? 1 : 0), m: [0, 1, 2].map(i => String(s.m?.[i] ?? "").replace(/[^01]/g, "").slice(-LAST)), last: date(s.last),
    wrong: (Array.isArray(s.wrong) ? s.wrong : []).slice(-3).map(w => [String(w?.[0] ?? "").slice(0, 160), String(w?.[1] ?? "").slice(0, 40)]) });
  function clean(r) {
    if (!r || typeof r !== "object" || !/^[a-z0-9]{3,12}$/.test(r.id) || typeof r.name !== "string") return null;
    return { id: r.id, name: r.name.trim().slice(0, 20) || "Player", face: FACES.includes(r.face) ? r.face : FACES[0], pace: PACES[r.pace] ? r.pace : "steady",
      skills: rows(r.skills, oneSkill), puzzles: rows(r.puzzles, oneSkill), stars: Object.fromEntries(Object.entries(rows(r.stars, v => v)).map(([k, v]) => [k, num(v, 3)])),
      days: rows(r.days, d => ({ n: num(d.n), ok: num(d.ok), secs: num(d.secs, 86400) })) };
  }
  const readReport = async code => { try { return code.length < 60000 ? clean(JSON.parse(await fromCode(code))) : null; } catch { return null; } };
  // The same child sent again replaces the older copy
  function merge(k) { const at = db.kids.findIndex(x => x.id === k.id); if (at < 0) db.kids.push(k); else db.kids[at] = k; save(); }
  const backup = () => JSON.stringify({ app: "sky-islands", kids: db.kids });
  function restore(text) {
    try { const data = JSON.parse(text); if (data.app !== "sky-islands") return 0; const list = data.kids.map(clean).filter(Boolean); list.forEach(merge); return list.length; } catch { return 0; }
  }

  return { get db() { return db; }, get saved() { return saved; }, save, FACES, PACES, NEED, LAST, track, today, addKid, kid, use, remove, skill, record, addTime, addStars, filmSeen, sawFilm, status, rate, totalStars, next, daily, report, readReport, merge, backup, restore };
})();
