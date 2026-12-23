// Who is playing and how it is going. Everything stays in this browser: nothing is sent anywhere.
// A profile: { name, made, worlds: { "7-2": { seen: { hook: 1 }, at, secs, rounds: [{ when, first, of }] } }, log: [answers], again: { "7-2:hard:1": times }, boss: { 7: { wins, best, of, when } }, wins, pads }
(() => {
  const KEY = "math-comic-club.v2", CAP = 400, G = MC.progress = {}, now = () => new Date().toISOString().slice(0, 16), empty = name => ({ name, made: now(), worlds: {}, log: [], again: {}, boss: {}, wins: 0 });
  let D = { v: 2, who: "p1", people: { p1: empty("Player 1") } };
  const fits = d => d && typeof d === "object" && d.people && Object.values(d.people).every(p => p && typeof p.name === "string" && typeof p.worlds === "object" && Array.isArray(p.log)), read = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (fits(d) && d.people[d.who]) D = d; } catch {} };
  read(); G.reload = read;
  G.save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch { return false; } };
  const me = G.me = () => D.people[D.who], world = (id, p = me()) => p.worlds[id] ??= { seen: {}, secs: 0, rounds: [] };
  G.world = id => me().worlds[id] || { seen: {}, secs: 0, rounds: [] };
  G.list = () => Object.entries(D.people).map(([id, p]) => ({ id, name: p.name, on: id === D.who, p }));
  G.add = name => { name = String(name).trim().slice(0, 24); if (!name) return null; let i = 1; while (D.people["p" + i]) i++; D.people["p" + i] = empty(name); D.who = "p" + i; G.save(); return D.who; };
  G.use = id => { if (D.people[id]) { D.who = id; G.save(); } };
  G.rename = (id, name) => { name = String(name).trim().slice(0, 24); if (name && D.people[id]) { D.people[id].name = name; G.save(); } };
  G.reset = id => { if (D.people[id]) { D.people[id] = empty(D.people[id].name); G.save(); } };
  G.remove = id => { if (!D.people[id]) return; delete D.people[id]; const left = Object.keys(D.people); if (!left.length) { D.people.p1 = empty("Player 1"); D.who = "p1"; } else if (D.who === id) D.who = left[0]; G.save(); };

  // ---------- what the student does ----------
  G.scene = (id, name) => { const w = world(id); w.seen[name] = (w.seen[name] || 0) + 1; w.at = name; G.save(); };
  // one answered question: { id, lv, i, kind, ask, tries, hints, secs, given: [...], notes: [...], right, work: [...] }
  G.log = a => {
    const p = me(), clean = a.tries === 1 && !a.hints, key = `${a.id}:${a.lv}:${a.i}`; p.log.push({ ...a, when: now(), clean }); if (p.log.length > CAP) p.log.splice(0, p.log.length - CAP);
    if (clean) { p.wins++; delete p.again[key]; } else if (/^\d-\d$/.test(a.id) && /easy|medium|hard/.test(a.lv) && (a.tries > 2 || a.hints > 1)) p.again[key] = (p.again[key] || 0) + 1;
    G.save(); return clean;
  };
  G.round = (id, first, of) => { world(id).rounds.push({ when: now(), first, of }); G.save(); };
  G.boss = (g, first, of) => { const b = me().boss[g] ??= { wins: 0, best: 0, of }; b.wins++; if (first / of >= b.best / b.of) { b.best = first; b.of = of; } b.when = now(); G.save(); };
  // questions that took more than two tries, or more than a nudge: [{ id, lv, i }], hardest first. All worlds of a grade, or one world.
  G.again = (id, p = me()) => Object.entries(p.again).map(([k, times]) => { const [w, lv, i] = k.split(":"); return { id: w, lv, i: +i, times }; }).filter(x => x.id === id || x.id.startsWith(id + "-")).sort((a, b) => b.times - a.times);

  // ---------- time: counted only while the page is in view and somebody is using it ----------
  let on = null, last = 0, since = 0; G.clock = id => { on = id; last = Date.now(); };
  if (typeof document !== "undefined") {
    for (const e of ["pointerdown", "pointermove", "keydown", "scroll"]) addEventListener(e, () => last = Date.now(), { capture: true, passive: true });
    setInterval(() => { if (!on || document.hidden || Date.now() - last > 60000) return; world(on).secs++; if (++since >= 10) { since = 0; G.save(); } }, 1000); addEventListener("pagehide", () => on && G.save());
    // another tab saved something: take it over, so that the two tabs never overwrite each other
    addEventListener("storage", e => { if (e.key === KEY && e.newValue) { read(); G.onchange?.(); } });
  }

  // ---------- how well is it going? ----------
  // The last 8 answers of a world. Mastered: at least 6 of 8 right on the first try, without hints. Revise: 4 or more answers and fewer than half of them like that.
  G.level = (id, p = me()) => { const a = p.log.filter(x => x.id === id).slice(-8), n = a.length, ok = a.filter(x => x.clean).length; return { n, ok, state: !n ? p.worlds[id] ? "started" : "new" : n >= 8 && ok >= 6 ? "mastered" : n >= 4 && ok * 2 < n ? "revise" : "learning" }; };
  // the wrong ideas that fit the feedback a student got: [{ name, tip, times }]
  G.slips = (id, p = me()) => { const got = new Map(); for (const a of p.log.filter(x => x.id === id)) for (const t of a.notes || []) { const s = MC.WORLD[id].slips.find(([re]) => re.test(t)); if (s) got.set(s, (got.get(s) || 0) + 1); } return [...got].map(([[, name, tip], times]) => ({ name, tip, times })).sort((a, b) => b.times - a.times); };
  G.out = id => ({ app: "math-comic-club", v: 2, saved: now(), player: D.people[id] });
  G.into = d => { const p = d?.player; if (d?.app !== "math-comic-club" || !fits({ people: { x: p } })) return null; let i = 1; while (D.people["p" + i]) i++; D.people["p" + i] = { ...empty(p.name), ...p }; G.save(); return "p" + i; };
})();
