/* Sky Islands: the teacher's and parents' area. */
window.SKYT = (() => {
  "use strict";
  const { SKY, SKYQ, SKYW: W, SKYS: S } = window;
  const esc = W.esc;
  const A = () => window.SKYA;
  const LABEL = { new: "Not tried", help: "Needs help", growing: "Growing", strong: "Strong" };
  const open = () => sessionStorage.getItem("sky-grown-up") === "1";
  const pct = s => s?.n ? Math.round((100 * s.ok) / s.n) + "%" : "–";
  const siteBase = () => location.origin + location.pathname;
  const topicOf = s => SKY.topic[s.island];
  const levelName = l => SKY.LEVELS[l - 1][0];
  const levelButtons = () => SKY.LEVELS.map(([name, icon], i) => `<button type="button" class="btn" data-l="${i + 1}" aria-pressed="${i === 0}">${icon} ${name}</button>`).join("");

  // A small sum keeps young children out. It is a speed bump, not a lock.
  function gate(then) {
    const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    const main = A().screen(`<section class="gate card"><h1>For grown-ups</h1><form><label>What is ${a} × ${b}?<input name="x" inputmode="numeric" autocomplete="off" required></label><button class="btn go">Open</button></form></section>`, { title: "Teacher and parents", back: "#/map", cls: "adult" });
    main.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      if (+new FormData(e.target).get("x") === a * b) { sessionStorage.setItem("sky-grown-up", "1"); then(); }
      else A().toast("Not quite. Try again.");
    });
  }

  const page = (body, title, back = "#/teacher") => A().screen(`<div class="adultpage">${body}</div>`, { title, back, cls: "adult" });
  const tabs = now => `<nav class="tabs" aria-label="Teacher sections">${[["", "My class"], ["plans", "Lesson plans"], ["homework", "Set homework"], ["books", "Books and method"]].map(([to, t]) => `<a href="#/teacher${to && "/" + to}"${now === to ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;

  const islandState = (k, island) => {
    const states = SKY.SKILLS.filter(s => s.island === island).map(s => S.status(k, s.id));
    return states.includes("help") ? "help" : states.every(x => x === "strong") ? "strong" : states.some(x => x !== "new") ? "growing" : "new";
  };

  // ---------- the class ----------
  function home() {
    const kids = S.db.kids;
    const groups = kind => SKY.SKILLS.map(s => [s, kids.filter(k => S.status(k, s.id) === kind)]).filter(([, l]) => l.length);
    const help = groups("help"), strong = groups("strong").slice(0, 6);
    const names = list => list.map(k => `<a href="#/teacher/child/${k.id}">${k.face} ${esc(k.name)}</a>`).join(" ");
    const main = page(`${tabs("")}
<section class="panel"><h2>Who needs what today</h2>
${help.length ? `<ul class="groups-list">${help.map(([s, l]) => `<li><p><b>${s.icon} ${esc(s.name)}</b> <span class="tag help">Sit with</span> ${names(l)}</p><p class="small">Try: ${esc(topicOf(s).help)} <a href="#/teacher/plan/${s.id}">Plan</a></p></li>`).join("")}</ul>` : `<p>No one is stuck right now. Groups appear after a child has answered a few questions.</p>`}
${strong.length ? `<h3>Ready for a stretch</h3><ul class="groups-list">${strong.map(([s, l]) => `<li><p><b>${s.icon} ${esc(s.name)}</b> <span class="tag strong">Stretch</span> ${names(l)}</p><p class="small">${esc(topicOf(s).stretch)}</p></li>`).join("")}</ul>` : ""}</section>
<section class="panel"><h2>My class</h2>
${kids.length ? `<div class="scroll"><table class="class"><thead><tr><th>Child</th><th>Today</th>${SKY.ISLANDS.map(i => `<th title="${esc(i.name)}"><span aria-label="${esc(i.name)}">${i.icon}</span></th>`).join("")}<th>⭐</th></tr></thead><tbody>
${kids.map(k => { const d = k.days[S.today()]; return `<tr><th><a href="#/teacher/child/${k.id}">${k.face} ${esc(k.name)}</a></th><td>${d ? `${d.n} q, ${Math.max(1, Math.round(d.secs / 60))} min` : "–"}</td>${SKY.ISLANDS.map(i => { const st = islandState(k, i.id); return `<td><span class="dot ${st}" title="${esc(i.name)}: ${LABEL[st]}"><span class="sr">${LABEL[st]}</span>${st === "help" ? "!" : st === "strong" ? "✓" : ""}</span></td>`; }).join("")}<td>${S.totalStars(k)}</td></tr>`; }).join("")}</tbody></table></div>
<p class="legend"><span class="dot new"></span> Not tried <span class="dot growing"></span> Growing <span class="dot help">!</span> Needs help <span class="dot strong">✓</span> Strong</p>` : `<p>Add your first child below.</p>`}
<form class="addkid"><label>Name or nickname<input name="name" maxlength="20" required></label><label>Start as<select name="pace">${Object.entries(S.PACES).map(([v, t]) => `<option value="${v}" ${v === "steady" ? "selected" : ""}>${t}</option>`).join("")}</select></label><button class="btn go">Add child</button></form></section>
<section class="panel"><h2>Keep a copy</h2><p class="small">Progress is stored only in this browser. No accounts, and nothing is sent to a server. Save a copy now and then, or to move to another device. A child who practises at home can press <b>Send to my teacher</b> and share the link with you.</p>
<p class="actions"><button type="button" class="btn" id="backup">⬇ Save a copy</button><label class="btn">⬆ Open a copy<input type="file" accept="application/json,.json" id="restore" hidden></label></p></section>`, "My class", "#/map");
    main.querySelector(".addkid").addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(e.target), name = String(d.get("name")).trim();
      if (!name) return;
      const current = S.db.cur;
      S.addKid(name, S.FACES[S.db.kids.length % S.FACES.length], d.get("pace"));
      if (current) S.use(current); // adding a child does not change who is playing
      home();
    });
    main.querySelector("#backup").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([S.backup()], { type: "application/json" }));
      a.download = `sky-islands-class-${S.today()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    main.querySelector("#restore").addEventListener("change", async e => {
      const n = S.restore(await e.target.files[0].text());
      A().toast(n ? `Opened ${n} ${n === 1 ? "child" : "children"}.` : "That file is not a Sky Islands copy.");
      home();
    });
  }

  // ---------- one child ----------
  function parentNote(k) {
    const tried = SKY.SKILLS.filter(s => k.skills[s.id]?.n);
    const of = kind => tried.filter(s => S.status(k, s.id) === kind).map(s => s.name.toLowerCase());
    const strong = of("strong"), growing = of("growing"), help = tried.filter(s => S.status(k, s.id) === "help");
    const mins = Math.round(Object.values(k.days).reduce((a, d) => a + d.secs, 0) / 60);
    const won = [1, 2, 3].map(l => SKY.SKILLS.filter(s => (k.stars[s.id] || 0) >= l).length);
    return [`Maths update for ${k.name}`, `${tried.length} skills practised, about ${mins} minutes.`, won[0] ? `Medals: ${won[0]} Easy, ${won[1]} Medium, ${won[2]} Hard.` : "",
      strong.length ? `Going strong: ${strong.join(", ")}.` : "", growing.length ? `Growing: ${growing.slice(0, 8).join(", ")}.` : "",
      help.length ? `To practise together:\n${help.slice(0, 3).map(s => `• ${s.name}: ${topicOf(s).hands}`).join("\n")}` : "Keep up the short, happy practice: 10 minutes most days.",
      `Play free: ${siteBase()}`].filter(Boolean).join("\n");
  }
  function child(id) {
    const k = S.db.kids.find(x => x.id === id);
    if (!k) return home();
    const tried = SKY.SKILLS.filter(s => k.skills[s.id]?.n), stuck = tried.filter(s => S.status(k, s.id) === "help"), note = parentNote(k);
    const puzzles = Object.values(k.puzzles).reduce((a, p) => ({ n: a.n + p.n, ok: a.ok + p.ok }), { n: 0, ok: 0 });
    const days = Object.entries(k.days).sort().slice(-7);
    const main = page(`<section class="panel"><h1>${k.face} ${esc(k.name)}</h1>
<p><label>Pace <select id="pace">${Object.entries(S.PACES).map(([v, t]) => `<option value="${v}" ${v === k.pace ? "selected" : ""}>${t}</option>`).join("")}</select></label>
<span class="small">Sets where new topics begin. After that the questions adjust on their own: three right goes up a step, two misses comes down.</span></p>
<p>${days.length ? "Last practice days: " + days.map(([d, v]) => `<span class="tag">${d.slice(5)} · ${v.n} q · ${v.ok} first try</span>`).join(" ") : "No practice yet."}</p>
${puzzles.n ? `<p>Puzzles: ${puzzles.ok} of ${puzzles.n} solved on the first try.</p>` : ""}</section>
${stuck.length ? `<section class="panel"><h2>Work on these together</h2>${stuck.map(s => { const n = topicOf(s); return `<article class="advice"><h3>${s.icon} ${esc(s.name)}</h3><p><b>Say:</b> ${esc(s.idea)}</p><p><b>Do:</b> ${esc(n.hands)}</p><p><b>Ask:</b> ${esc(n.ask)}</p><p><b>Watch for:</b> ${esc(n.watch)}</p><p><b>If still stuck:</b> ${esc(n.help)}</p></article>`; }).join("")}</section>` : ""}
<section class="panel"><h2>Skills</h2>${tried.length ? `<div class="scroll"><table><thead><tr><th>Skill</th><th>State</th><th>Level now</th><th>Medal</th><th>Right first time</th><th>Answered</th><th>Recent wrong answers</th></tr></thead><tbody>${tried.map(s => { const v = k.skills[s.id], st = S.status(k, s.id); return `<tr><th><a href="#/teacher/plan/${s.id}">${s.icon} ${esc(s.name)}</a></th><td><span class="tag ${st}">${LABEL[st]}</span></td><td>${levelName(v.lvl)}</td><td>${k.stars[s.id] ? levelName(k.stars[s.id]) : "–"}</td><td>${pct(v)}</td><td>${v.n}</td><td class="small">${(v.wrong || []).map(([q, a]) => `${esc(q)} <b>→ ${esc(a)}</b>`).join("<br>")}</td></tr>`; }).join("")}</tbody></table></div>` : "<p>Nothing tried yet.</p>"}</section>
<section class="panel"><h2>Message for parents</h2><textarea rows="9" id="note">${esc(note)}</textarea><p class="actions"><button type="button" class="btn go" id="copynote">Copy</button><a class="btn" id="wa" href="#" target="_blank" rel="noopener">Open in WhatsApp</a><button type="button" class="btn" onclick="print()">Print this page</button></p></section>
<section class="panel"><button type="button" class="btn danger" id="remove">Remove ${esc(k.name)}</button></section>`, k.name);
    main.querySelector("#pace").addEventListener("change", e => { k.pace = e.target.value; S.save(); A().toast("Saved. New topics will start there."); });
    main.querySelector("#copynote").addEventListener("click", () => A().copy(main.querySelector("#note").value, "Message copied."));
    main.querySelector("#wa").addEventListener("click", e => { e.currentTarget.href = "https://wa.me/?text=" + encodeURIComponent(main.querySelector("#note").value); });
    main.querySelector("#remove").addEventListener("click", e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = "1"; e.target.textContent = `Press again to delete ${k.name}'s progress for good`; return; }
      S.remove(k.id); A().go("#/teacher");
    });
  }

  // ---------- teaching ----------
  function plans() {
    page(`${tabs("plans")}<p class="small">Each lesson goes: touch a real thing, play with the model, practise, then explain it in words. Codes such as AC9M1N01 are Australian Curriculum content descriptions.</p>
${SKY.ISLANDS.map(i => `<section class="panel"><h2>${i.icon} ${i.letter}. ${esc(i.name)}</h2><p class="small">${i.codes.length ? i.codes.join(", ") : "Extension: beyond Year 1"}</p><ul class="planlist">${SKY.SKILLS.filter(s => s.island === i.id).map(s => `<li><a href="#/teacher/plan/${s.id}"><b>${s.icon} ${s.code} ${esc(s.name)}</b><span>${esc(s.goal)}</span></a></li>`).join("")}</ul></section>`).join("")}`, "Lesson plans");
  }
  function plan(id) {
    const s = SKY.byId[id];
    if (!s) return plans();
    const n = topicOf(s);
    const main = page(`<section class="panel"><h1>${s.icon} ${esc(s.name)}</h1><p>${esc(s.goal)}</p>
<p class="actions"><a class="btn go" href="#/teacher/board/${s.id}">📽 Show on the board</a><a class="btn" href="#/teacher/sheet/${s.id}">🖨 Worksheet</a><a class="btn" href="#/play/${s.id}">▶ Child view</a><button type="button" class="btn" id="hw">🔗 Copy homework link</button></p></section>
<section class="panel"><h2>A 25-minute lesson</h2><ol class="steps">
<li><b>Hook, 3 minutes.</b> ${esc(n.ask)}</li>
<li><b>Hands, 7 minutes.</b> ${esc(n.hands)}</li>
<li><b>Picture, 5 minutes.</b> Show it on the board and let children explain. Say: “${esc(s.idea)}”</li>
<li><b>Practice, 7 minutes.</b> Children play the skill in pairs: one answers, one says why.</li>
<li><b>Tell back, 3 minutes.</b> “What did you notice? Show a friend.”</li></ol></section>
<section class="panel"><h2>Every learner</h2><p><b>Common mistake:</b> ${esc(n.watch)}</p><p><b>Needs more time:</b> ${esc(n.help)} Stay on Easy.</p><p><b>Flying ahead:</b> ${esc(n.stretch)} Move to Hard.</p></section>
<section class="panel"><h2>Curriculum</h2>${n.codes.length ? n.codes.map(c => `<p><b>${c}</b> ${esc(SKY.CODES[c])}</p>`).join("") : "<p>This is an extension beyond the Year 1 content descriptions.</p>"}<p class="small">Content descriptions © ACARA, CC BY 4.0. ACARA does not endorse this app.</p></section>`, s.name, "#/teacher/plans");
    main.querySelector("#hw").addEventListener("click", () => A().copy(`${siteBase()}#do=${s.id}`, "Homework link copied."));
  }

  // the same hands-on piece the children use, big, for the class to work together
  function board(id) {
    const s = SKY.byId[id];
    if (!s) return plans();
    let level = 1, q, input;
    const main = page(`<section class="boardmode"><div class="actions">${levelButtons()}<button type="button" class="btn" id="full">⛶ Full screen</button></div>
<h1 id="bq"></h1><div class="board"><div id="bscene"></div><div id="binput"></div></div><p id="bans" class="boardanswer" hidden></p>
<div class="actions"><button type="button" class="btn" id="reveal">Show the answer</button><button type="button" class="btn go" id="newq">Next question ▶</button></div></section>`, s.name + " on the board", `#/teacher/plan/${id}`);
    const $ = sel => main.querySelector(sel);
    function next() {
      q = SKYQ.make(id, level);
      $("#bq").textContent = q.prompt;
      $("#bscene").innerHTML = W.scene(q.scene);
      $("#binput").innerHTML = "";
      input = W.input($("#binput"), q);
      const said = SKYQ.answerText(q);
      $("#bans").textContent = said === q.why ? q.why : `${said}. ${q.why}`;
      $("#bans").hidden = true;
    }
    main.querySelectorAll("[data-l]").forEach(b => b.addEventListener("click", () => { level = +b.dataset.l; main.querySelectorAll("[data-l]").forEach(x => x.setAttribute("aria-pressed", x === b)); next(); }));
    $("#reveal").addEventListener("click", () => { input.reveal?.(); $("#bans").hidden = false; });
    $("#newq").addEventListener("click", next);
    $("#full").addEventListener("click", () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.());
    next();
  }

  // The line printed above the drawing. Where the drawing shows everything, use the words on screen:
  // q.text spells the pictures out in words, which would give the answer away on paper.
  function wording(q) {
    if (["scale", "coins", "paint", "build", "clock", "frame", "line"].includes(q.k) || ["signs", "truefalse"].includes(q.skill)) return q.text;
    if (q.k === "move") return `${q.prompt} ${q.goal ? "Draw your path." : "Draw where it ends up."}`;
    if (q.k === "order") return q.prompt.replace(/^Tap/, "Write");
    return q.prompt.replace(/^Tap/, "Circle").replace(/^(Find|Choose)(?= (the two|2) )/, "Circle").replace(/^Lay blocks under the (.*)\. How long is it\?$/, "How many blocks long is the $1?");
  }
  function answerKey(q) {
    if (["scale", "coins"].includes(q.k)) return q.why;
    const said = SKYQ.answerText(q);
    return q.k === "pick" && q.items[0]?.shape ? `${said} (shapes ${q.answer.split(",").map(i => +i + 1).join(", ")}, counting left to right)` : said;
  }
  // What a child writes on paper for each kind of question
  function paper(q) {
    const blank = `<p class="writein">Answer: ________</p>`;
    const face = o => o.pic ? W.scene(o.pic) + (o.t ? ` ${esc(o.t)}` : "") : o.shape ? W.shape(o.shape, o.rot) : o.solid ? W.solid(o.solid) : esc(o.t);
    const circle = list => `<div class="circleone">${list.map(x => `<span>${x}</span>`).join("")}</div>`;
    const field = cells => W.scene({ t: "field", size: q.size, cells });
    switch (q.k) {
      case "choice": return W.scene(q.scene) + circle(q.options.map(face));
      case "keypad": return W.scene(q.scene) + blank;
      case "paint": return "";
      case "pick": return q.mirror
        ? W.scene({ t: "mirror", cols: q.cols, rows: q.items.length / q.cols, on: q.items.flatMap((it, i) => it.cls?.startsWith("on") ? [i] : []) })
        : circle(q.items.map(it => it.shape ? W.shape(it.shape, it.rot) : it.html));
      case "order": return `<p class="writein">${q.tiles.map(v => esc(q.labels?.[v] ?? v)).join(" &nbsp; ")}</p><p class="writein">${q.tiles.map(() => "______").join(" &nbsp; ")}</p>`;
      case "frame": return W.scene({ t: "frame", n: 0, size: q.cells });
      case "line": return W.scene({ t: "line", max: q.max, from: q.plain ? undefined : q.start, show: q.show, step: q.step }) + (q.plain ? "" : blank);
      case "build": return `<table class="writebox"><tr><th>Tens</th><th>Ones</th></tr><tr><td></td><td></td></tr></table>`;
      case "clock": return `<svg class="clock" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#000" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return `<text x="${60 + 43 * Math.sin(a)}" y="${64 - 43 * Math.cos(a)}" text-anchor="middle" font-size="12">${i + 1}</text>`; }).join("")}<circle cx="60" cy="60" r="3"/></svg>`;
      case "share": return W.scene({ t: "plates", e: q.e, counts: Array(q.plates).fill(0), pile: q.total });
      case "measure": return W.scene({ t: "units", e: q.e, len: q.len, mode: "good" }) + blank;
      case "tally": return W.scene(q.scene) + blank;
      case "graph": return W.scene(q.scene) + `<table class="writebox graphbox"><tr>${q.cats.map(([e]) => "<td></td>").join("")}</tr><tr>${q.cats.map(([e]) => `<th>${e}</th>`).join("")}</tr></table>`;
      case "move": { const cells = { [q.start]: "🦘" }; if (q.goal) cells[q.goal] = "⭐"; for (const r of q.rocks || []) cells[r] = "🪨"; return field(cells); }
      case "sudoku": return `<div class="sudoku">${q.grid.map(v => `<button type="button" disabled>${v < 0 ? "" : q.marks[v]}</button>`).join("")}</div>`;
      default: return blank;
    }
  }
  function sheet(id) {
    const s = SKY.byId[id];
    if (!s) return plans();
    let level = 1, seed = Math.floor(Math.random() * 1e6);
    const main = page(`<div class="actions noprint">${levelButtons()}<button type="button" class="btn" id="fresh">New questions</button><button type="button" class="btn go" onclick="print()">🖨 Print</button></div><div id="paper"></div>`, "Worksheet", `#/teacher/plan/${id}`);
    function draw() {
      const rnd = SKYQ.seeded(seed), list = [], seen = new Set();
      for (let i = 0; i < 80 && list.length < 8; i++) { const q = SKYQ.make(id, level, rnd), key = q.text + JSON.stringify(q.scene || q.items || "") + q.answer; if (!seen.has(key)) { seen.add(key); list.push(q); } }
      main.querySelector("#paper").innerHTML = `<article class="sheet"><h1>${esc(s.name)} <small>${levelName(level)}</small></h1><p>Name: ______________________ &nbsp; Date: __________</p><ol>${list.map(q => `<li><p>${esc(wording(q))}</p>${paper(q)}</li>`).join("")}</ol><p class="small">LearnFun · Sky Islands</p></article>
<article class="sheet answers"><h2>Answers: ${esc(s.name)}, ${levelName(level)}</h2><ol>${list.map(q => `<li>${esc(answerKey(q))}</li>`).join("")}</ol></article>`;
    }
    main.querySelectorAll("[data-l]").forEach(b => b.addEventListener("click", () => { level = +b.dataset.l; main.querySelectorAll("[data-l]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); }));
    main.querySelector("#fresh").addEventListener("click", () => { seed++; draw(); });
    draw();
  }

  function homework() {
    const main = page(`${tabs("homework")}<section class="panel"><p>Tick up to 6 skills, copy the link and send it to a child or the class group. They play just those, then can send their progress back.</p>
<form id="hwform">${SKY.ISLANDS.map(i => `<details><summary>${i.icon} ${i.letter}. ${esc(i.name)}</summary><fieldset aria-label="${esc(i.name)}">${SKY.SKILLS.filter(s => s.island === i.id).map(s => `<label><input type="checkbox" value="${s.id}"> ${s.code} ${esc(s.name)}</label>`).join("")}</fieldset></details>`).join("")}
<p class="actions sticky"><button class="btn go">Copy homework link</button></p></form></section>`, "Set homework");
    main.querySelector("#hwform").addEventListener("submit", e => {
      e.preventDefault();
      const ids = [...e.target.querySelectorAll("input:checked")].map(x => x.value);
      if (!ids.length || ids.length > 6) return A().toast("Tick between 1 and 6 skills.");
      A().copy(`${siteBase()}#do=${ids.join(",")}`, "Homework link copied.");
    });
  }

  function books() {
    page(`${tabs("books")}<section class="panel"><h2>Books worth having beside this</h2><ul class="booklist">${SKY.BOOKS.map(([t, by, why]) => `<li><b>${esc(t)}</b><span>${esc(by)}</span><p>${esc(why)}</p></li>`).join("")}</ul></section>
<section class="panel"><h2>How the app teaches</h2><ul class="steps">
<li><b>Three levels.</b> Easy is curriculum work with pictures. Medium takes support away and asks the child to type the answer. Hard asks for reasoning, often in two steps, and reaches into Year 2.</li>
<li><b>Medals, not scores.</b> 8 right first time out of the last 10 wins a level's medal. Nothing is taken away for a mistake.</li>
<li><b>Try before being told.</b> A first miss gives a clue, a second shows the reason. No red crosses, lives, timers or ranking.</li>
<li><b>Praise effort.</b> The messages notice thinking and persistence, not being clever.</li>
<li><b>Come back to it.</b> “Today's 5” brings back shaky and older skills.</li>
<li><b>Short sessions.</b> After a stretch of work Tiko asks for a brain break.</li></ul>
<h2>Different children</h2><ul class="steps">
<li><b>Slower to settle:</b> set the pace to More support, switch on read aloud, sit beside them with real objects, and stop while it is still going well.</li>
<li><b>Quick:</b> set Ready for challenge, start on Medium or Hard, and use the puzzles and the Big challenge. Ask them to explain, not just answer.</li>
<li><b>Easily distracted or sensitive to noise:</b> turn on Calm mode and turn sounds off under My stars.</li></ul></section>`, "Books and method");
  }

  // a child's progress arriving by link
  async function receive(code) {
    if (!open()) return gate(() => receive(code));
    const k = await S.readReport(code);
    if (!k) { A().toast("That progress link is not complete. Ask for it again."); return A().go("#/teacher"); }
    const old = S.db.kids.find(x => x.id === k.id);
    const main = page(`<section class="panel"><h1>${k.face} ${esc(k.name)}</h1><p>${Object.keys(k.skills).length} skills practised.</p>
<p>${old ? "This replaces the copy of this child already on this device." : "Add this child to your class?"}</p>
<p class="actions"><button type="button" class="btn go" id="yes">${old ? "Update" : "Add to my class"}</button><a class="btn" href="#/teacher">No</a></p></section>`, "Progress received");
    main.querySelector("#yes").addEventListener("click", () => { S.merge(k); A().go("#/teacher/child/" + k.id); });
  }

  function render(section, id) {
    if (!open()) return gate(() => render(section, id));
    ({ "": home, child: () => child(id), plans, plan: () => plan(id), board: () => board(id), sheet: () => sheet(id), homework, books }[section] || home)();
  }
  return { render, receive };
})();
