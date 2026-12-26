/* Sky Islands: the child's screens. Addresses:
     #/map  #/island/add  #/skills  #/play/make10  #/play/make10/3 (Hard)  #/daily  #/puzzles  #/puzzle/sudoku
     #/challenge  #/homework  #/stars  #/who  #/teacher... (teacher.js)
     #do=make10,add20   a teacher's homework link
     #report=...        a child's progress, sent to the teacher          */
(() => {
  "use strict";
  const { SKY, SKYQ, SKYW: W, SKYS: S } = window;
  const esc = W.esc, app = document.getElementById("app");
  const calm = () => S.db.set.calm || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = hash => { if (location.hash === hash) route(); else location.hash = hash; };
  const pick = list => list[Math.floor(Math.random() * list.length)];

  // ---------- sound, voice, celebration ----------
  let audio;
  function tone(notes, gain = 0.12) {
    if (!S.db.set.sound) return;
    try {
      audio ||= new AudioContext();
      notes.forEach(([freq, at, len]) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
        o.type = "triangle"; o.frequency.value = freq;
        g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
      });
    } catch { /* no sound on this device */ }
  }
  const SOUND = { tap: () => tone([[520, 0, 0.07]], 0.06), good: () => tone([[523, 0, 0.14], [659, 0.1, 0.14], [784, 0.2, 0.28]]), soft: () => tone([[330, 0, 0.18], [294, 0.14, 0.22]], 0.08), win: () => tone([[523, 0, 0.15], [659, 0.12, 0.15], [784, 0.24, 0.15], [1047, 0.36, 0.45]]) };

  const spoken = text => String(text).replace(/\p{Extended_Pictographic}|️/gu, "").replace(/__|\?(?= [+−=])/g, " what ").replace(/= \?/g, "equals what").replace(/\+/g, " plus ").replace(/−/g, " take away ").replace(/=/g, " equals ").replace(/(\d+)c\b/g, "$1 cents");
  function say(text, force) {
    if (!force && !S.db.set.voice) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); u.lang = "en-AU"; u.rate = 0.9; u.pitch = 1.05; speechSynthesis.speak(u); } catch { /* no voice on this device */ }
  }
  function confetti(n = 40) {
    if (calm()) return;
    const box = document.createElement("div");
    box.className = "confetti";
    box.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;--x:${Math.random() * 160 - 80}px;--r:${Math.random() * 720}deg;--d:${1.2 + Math.random()}s;--c:hsl(${Math.random() * 360} 90% 60%);animation-delay:${Math.random() * 0.3}s"></i>`).join("");
    document.body.append(box);
    setTimeout(() => box.remove(), 2800);
  }
  let toastTimer;
  function toast(text) {
    const t = document.getElementById("toast");
    t.textContent = text; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }
  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); toast(done); } catch { window.prompt("Copy this:", text); }
  }

  // ---------- the frame round every screen ----------
  function screen(body, { title = "Sky Islands", back = "", nav = "", cls = "" } = {}) {
    const k = S.kid();
    document.body.className = cls + (S.db.set.calm ? " calm" : "");
    app.innerHTML = `<header class="top">
${back ? `<a class="iconbtn" href="${back}" aria-label="Back">←</a>` : `<a class="iconbtn" href="/grade-1/" aria-label="All LearnFun Grade 1 apps">🏠</a>`}
<p class="title">${esc(title)}</p>
${k ? `<a class="stars" href="#/stars" aria-label="${S.totalStars(k)} stars">⭐ ${S.totalStars(k)}</a><a class="iconbtn" href="#/who" aria-label="Playing as ${esc(k.name)}. Change player">${k.face}</a>` : ""}
<a class="iconbtn adults" href="#/teacher" aria-label="Teacher and parents">🍎</a>
</header>
<main id="main">${body}</main>
${nav ? `<nav class="dock" aria-label="Where to go">${[["map", "🗺️", "Islands"], ["skills", "📋", "All skills"], ["daily", "🌞", "Today's 5"], ["puzzles", "🧩", "Puzzles"], ["stars", "⭐", "My stars"]].map(([to, i, t]) => `<a href="#/${to}"${nav === to ? ' aria-current="page"' : ""}><span>${i}</span>${t}</a>`).join("")}</nav>` : ""}`;
    scrollTo(0, 0);
    return document.getElementById("main");
  }
  const bubble = (text, mood) => `<div class="guide">${W.tiko(mood)}<p class="bubble">${text}</p></div>`;
  // Easy, Medium and Hard medals. A harder medal lights the easier ones too.
  const medals = n => `<span class="medals" role="img" aria-label="${n ? SKY.LEVELS[n - 1][0] + " medal won" : "No medal yet"}">${SKY.LEVELS.map(([name, i], x) => `<i class="${x < n ? "on" : ""}">${i}</i>`).join("")}</span>`;

  // ---------- who is playing ----------
  function who() {
    const main = screen(`<section class="who">${bubble("Hello! I am Tiko. Who is playing?")}
<div class="kids">${S.db.kids.map(k => `<button type="button" class="kidbtn" data-id="${k.id}"><span>${k.face}</span>${esc(k.name)}</button>`).join("")}</div>
<form class="card newkid"><h2>New player</h2><label>First name or nickname<input name="name" maxlength="20" autocomplete="off" required></label>
<fieldset><legend>Pick a friend</legend>${S.FACES.map((f, i) => `<label class="face"><input type="radio" name="face" value="${f}" ${i === 0 ? "checked" : ""}><span>${f}</span></label>`).join("")}</fieldset>
<button class="btn go" type="submit">Start ▶</button></form>
${S.db.kids.length ? "" : `<p><button type="button" class="btn" id="guest">Just play</button></p>`}
${S.saved ? "" : `<p class="note">This browser is not saving progress (private window?).</p>`}</section>`, { title: "Sky Islands" });
    main.querySelectorAll(".kidbtn").forEach(b => b.addEventListener("click", () => { S.use(b.dataset.id); SOUND.tap(); go("#/map"); }));
    main.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(e.target);
      if (!String(data.get("name")).trim()) return;
      S.addKid(data.get("name"), data.get("face"));
      SOUND.good(); go("#/map");
    });
    main.querySelector("#guest")?.addEventListener("click", () => { S.addKid("Friend", "🦉"); go("#/map"); });
  }

  // ---------- the map ----------
  const islandArt = i => `<svg class="isle" viewBox="0 0 220 150" aria-hidden="true">
<path d="M18 56q10 60 92 88 82-28 92-88z" fill="${i.side}"/><path d="M110 144q-28-40-20-88h-72q10 60 92 88z" fill="#000" opacity=".16"/>
<ellipse cx="110" cy="62" rx="96" ry="34" fill="#000" opacity=".18"/><ellipse cx="110" cy="54" rx="96" ry="34" fill="${i.top}"/>
<ellipse cx="96" cy="46" rx="58" ry="16" fill="#fff" opacity=".22"/></svg>`;
  const skillsOf = id => SKY.SKILLS.filter(s => s.island === id);
  const homework = () => (sessionStorage.getItem("sky-homework") || "").split(",").filter(id => SKY.byId[id]);

  function map() {
    const k = S.kid(), next = S.next(k, SKY.SKILLS), hw = homework();
    screen(`<div class="sky" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="map">${bubble(`Hi ${esc(k.name)}! ${k.days[S.today()]?.n ? "Good to see you again." : "Let's fly to an island."}`)}
<div class="quick">
${hw.length ? `<a class="chunk hw" href="#/homework"><span>🎒</span>Teacher's list<small>${hw.length} skills</small></a>` : ""}
<a class="chunk go" href="#/play/${next.id}"><span>${next.icon}</span>Play next<small>${esc(next.name)}</small></a>
<a class="chunk" href="#/daily"><span>🌞</span>Today's 5<small>A quick mix</small></a>
<a class="chunk" href="#/challenge"><span>🦘</span>Big challenge<small>Contest puzzles</small></a>
</div>
<ol class="islands">${SKY.ISLANDS.map((i, n) => {
      const list = skillsOf(i.id), got = list.reduce((a, s) => a + (k.stars[s.id] || 0), 0);
      return `<li style="--n:${n}"><a href="#/island/${i.id}">${islandArt(i)}<span class="decor">${i.icon}</span>${next.island === i.id ? `<span class="here">${W.tiko()}</span>` : ""}
<span class="label"><b>${esc(i.name)}</b><small>${list.length} skills · ⭐ ${got}</small></span></a></li>`;
    }).join("")}</ol></section>`, { nav: "map" });
  }

  const skillRow = (k, s) => `<a href="#/play/${s.id}"><span class="stone">${s.icon}</span><span><b><em>${s.code}</em> ${esc(s.name)}</b><small>${esc(s.goal)}</small></span>${medals(k.stars[s.id] || 0)}</a>`;

  // Tiko's short film for a topic, films/<topic>.mp4. It plays once before a child's first go at the topic, and from the island any time.
  function film(id, title, back, after, button) {
    const i = SKY.topic[id], main = screen(`<section class="film"><h1>${i.icon} ${esc(i.name)}</h1>
<video src="films/${id}.mp4" poster="films/${id}.webp" controls playsinline preload="auto"></video>
<div class="actions"><button type="button" class="btn go" id="after">${button}</button></div></section>`, { title, back, cls: "playing" });
    const v = main.querySelector("video"), next = main.querySelector("#after");
    let left = false;
    const leave = () => { if (left) return; left = true; v.pause(); S.sawFilm(S.kid(), id); after(); };
    next.addEventListener("click", leave);
    v.addEventListener("ended", () => { S.sawFilm(S.kid(), id); next.textContent = "Let's play ▶"; next.focus({ preventScroll: true }); });
    v.addEventListener("error", () => { if (v.isConnected) leave(); }); // no internet: go straight on
    v.play().catch(() => { /* the child presses play */ });
  }

  function island(id) {
    const i = SKY.topic[id];
    if (!i) return map();
    const k = S.kid();
    screen(`<section class="island" style="--top:${i.top};--side:${i.side}"><div class="island-head">${islandArt(i)}<span class="decor">${i.icon}</span></div><h1>${esc(i.name)}</h1>
<p class="actions"><button type="button" class="btn go" id="watch">🎬 Watch Tiko</button></p>
<ol class="stones">${skillsOf(id).map((s, n) => `<li style="--n:${n}">${skillRow(k, s)}</li>`).join("")}</ol></section>`, { title: i.name, back: "#/map", nav: "map" });
    document.getElementById("watch").addEventListener("click", () => film(id, i.name, "#/map", () => island(id), "Back to the island"));
  }

  // every skill on one page, to find any of them fast
  function skills() {
    const k = S.kid();
    const main = screen(`<section class="all">${bubble(`${SKY.SKILLS.length} skills. Pick any one!`)}
<p class="find"><input type="search" id="find" placeholder="🔍 Find a skill: shapes, money, 5s…" aria-label="Find a skill" autocomplete="off"></p>
<p id="none" class="cap" hidden>Nothing matches. Try a shorter word.</p>
<div class="topics">${SKY.ISLANDS.map(i => `<section class="card topic" style="--top:${i.top};--side:${i.side}"><h2><span>${i.icon}</span> ${i.letter}. ${esc(i.name)}</h2><ul>${skillsOf(i.id).map(s => `<li data-words="${esc(`${s.code} ${s.name} ${s.goal} ${i.name}`.toLowerCase())}"><a href="#/play/${s.id}"><em>${s.code}</em><span>${s.icon} ${esc(s.name)}</span>${medals(k.stars[s.id] || 0)}</a></li>`).join("")}</ul></section>`).join("")}</div></section>`, { title: "All skills", back: "#/map", nav: "skills" });
    main.querySelector("#find").addEventListener("input", e => {
      const want = e.target.value.trim().toLowerCase();
      let shown = 0;
      main.querySelectorAll(".topic").forEach(topic => {
        let any = false;
        topic.querySelectorAll("li").forEach(li => { li.hidden = !li.dataset.words.includes(want); any ||= !li.hidden; shown += !li.hidden; });
        topic.hidden = !any;
      });
      main.querySelector("#none").hidden = shown > 0;
    });
  }

  // ---------- a round of questions ----------
  let sessionStart = Date.now(), answeredSinceBreak = 0;
  const PRAISE = ["You worked it out!", "Great thinking!", "Yes! You checked carefully.", "You did it!", "Nice, you took your time."];

  // the answer in words, for the teacher's list of wrong answers
  function describe(q, value) {
    if (q.k === "choice") { const o = q.options.find(o => o.v === value); return o?.say || o?.t || value; }
    if (q.k === "pick") return String(value).split(",").map(i => q.items[i].say).join("; ");
    if (q.k === "move") { const [r, c] = String(value).split(",").map(Number); return `stopped at row ${r + 1}, column ${c + 1}`; }
    if (q.k === "share") return `plates of ${String(value).replaceAll(",", ", ")}`;
    if (q.k === "graph") return q.cats.map(([, name], i) => `${name} ${String(value).split(",")[i]}`).join(", ");
    if (q.k === "line") return value * (q.step || 1);
    if (q.k === "sudoku") return "an unfinished idea";
    return value;
  }

  /* plan: { title, back, items: [{ skill, level, puzzle }], explore: skillId, contest: bool, done(results) }
     or { title, back, endless: { skill, level }, medal() } for practice with no last question */
  function round(plan) {
    const k = S.kid(), seen = new Set(), results = [], practice = plan.endless;
    let at = 0;

    const make = item => {
      const level = item.level || (item.puzzle ? (k.puzzles[item.skill]?.lvl || (k.pace === "quick" ? 2 : 1)) : S.skill(k, item.skill).lvl);
      let q, key;
      if (seen.size > 60) seen.clear();
      for (let i = 0; i < 20; i++) { q = SKYQ.make(item.skill, level, Math.random, { choices: plan.contest }); key = q.text + JSON.stringify(q.scene || q.items || "") + q.answer; if (!seen.has(key)) break; }
      seen.add(key);
      // contest questions offer five answers, like the real thing
      if (plan.contest && q.options && q.options.every(o => typeof o.v === "number")) {
        for (let v = Math.max(...q.options.map(o => o.v)) + 1; q.options.length < 5; v++) q.options.push({ v, t: String(v) });
      }
      return q;
    };

    const dots = () => `<ol class="progress" aria-label="Question ${at + 1} of ${plan.items.length}">${plan.items.map((_, i) => `<li class="${i < at ? (plan.contest ? "done" : results[i]?.first ? "done" : "tried") : i === at ? "now" : ""}"></li>`).join("")}</ol>`;
    // practice shows the last ten answers at this level, and how close the medal is
    const meter = () => {
      const last = S.track(k, practice.skill, practice.level), right = [...last].filter(x => x === "1").length, won = (k.stars[practice.skill] || 0) >= practice.level, [name, icon] = SKY.LEVELS[practice.level - 1];
      return `<div class="meter"><ol class="progress" aria-hidden="true">${Array.from({ length: S.LAST }, (_, i) => `<li class="${last[i] === "1" ? "done" : last[i] === "0" ? "tried" : ""}"></li>`).join("")}</ol><p>${icon} ${name}: ${won ? "<b>medal won 🏅</b>" : `<b>${right}</b> of ${S.NEED} right first time for the medal`}</p></div>`;
    };

    function stageFor(q, box) {
      box.innerHTML = W.scene(q.scene);
      let counted = 0;
      box.addEventListener("click", e => {
        const t = e.target.closest(".thing:not(.gone)");
        if (!t || t.dataset.n) return;
        t.dataset.n = ++counted; SOUND.tap(); say(String(counted));
      });
    }

    function ask() {
      if (!practice && at >= plan.items.length) return plan.done(results);
      if (practice && tooLong()) return rest();
      const item = practice || plan.items[at], q = make(item), started = Date.now();
      let tries = 0, over = false;
      const lesson = SKY.byId[q.skill];
      const main = screen(`<section class="q">${practice ? meter() : dots()}
<div class="guide">${W.tiko()}<p class="bubble">${esc(q.prompt)}</p><button type="button" class="iconbtn hear" aria-label="Read the question aloud">🔊</button></div>
<div class="board"><div class="stage"></div><div class="answerbox"></div></div>
<div class="feedback" aria-live="polite"></div>
<div class="actions">${plan.contest ? `<span class="points">${item.points} points</span>` : ""}<button type="button" class="btn go check" disabled>${plan.contest ? "Lock it in" : "✓ Check"}</button></div></section>`, { title: plan.title, back: plan.back, cls: "playing" });
      const check = main.querySelector(".check"), fb = main.querySelector(".feedback"), tikoBox = main.querySelector(".guide .tiko");
      stageFor(q, main.querySelector(".stage"));
      const input = W.input(main.querySelector(".answerbox"), q, (value, caption) => {
        SOUND.tap();
        if (over) return;
        check.disabled = input.get() === null;
        if (q.k !== "choice" && caption) fb.innerHTML = `<p class="caption">${esc(caption)}</p>`;
      });
      main.querySelector(".hear").addEventListener("click", () => say(q.prompt, true));
      say(q.prompt);

      const nextButton = () => {
        over = true;
        check.textContent = practice || at + 1 < plan.items.length ? "Next ▶" : "Finish ▶";
        check.disabled = false; check.classList.add("next");
        check.focus({ preventScroll: true });
      };
      check.addEventListener("click", () => {
        if (over) { at++; return ask(); }
        const value = input.get();
        if (value === null) return;
        const right = value === q.answer;
        tries++;
        if (tries === 1) {
          const shown = describe(q, value);
          results[at] = { q, first: right, given: shown, points: item.points || 0 };
          S.record(k, q.skill, right, !right && !plan.contest, item.puzzle, right ? null : [q.text, shown], practice?.level);
          if (practice) main.querySelector(".meter").outerHTML = meter();
          S.addTime(k, Math.min(180, (Date.now() - started) / 1000));
          answeredSinceBreak++;
        }
        if (plan.contest) { at++; return ask(); }
        if (right) {
          input.reveal?.();
          tikoBox.outerHTML = W.tiko("cheer");
          fb.innerHTML = `<p class="good">${tries === 1 ? pick(PRAISE) : "You kept going and got it!"}<small>${esc(q.why)}</small></p>`;
          SOUND.good(); confetti(tries === 1 ? 36 : 18); say(tries === 1 ? "Well done!" : "You got it!");
          nextButton();
          if (practice && (k.stars[q.skill] || 0) < practice.level && [...S.track(k, q.skill, practice.level)].filter(x => x === "1").length >= S.NEED) {
            S.addStars(k, q.skill, practice.level);
            check.textContent = "🏅 Get my medal";
            check.addEventListener("click", e => { e.stopImmediatePropagation(); plan.medal(); }, { once: true, capture: true });
          }
        } else {
          tikoBox.outerHTML = W.tiko("think");
          SOUND.soft();
          main.querySelector(".board").classList.remove("shake"); void main.offsetWidth; main.querySelector(".board").classList.add("shake");
          if (tries === 1) {
            fb.innerHTML = `<p class="hint"><b>Good try. Here is a clue:</b> ${esc(q.hint)}</p>`;
            say("Good try. " + q.hint);
            input.reset?.(); // ordering starts again from empty
            check.disabled = true;
          } else {
            input.reveal?.();
            fb.innerHTML = `<p class="hint"><b>Let's look together.</b> ${esc(q.why)}</p>${lesson && tries === 2 ? `<p class="small">${esc(lesson.idea)}</p>` : ""}`;
            say("Let us look together. " + q.why);
            nextButton();
          }
        }
      });
    }

    // the idea first: something to play with, or one question worked together
    function explore(id) {
      const s = SKY.byId[id], model = SKYQ.explore(id);
      const q = model || SKYQ.make(id, 1, Math.random);
      const main = screen(`<section class="q explore"><p class="ribbon">${model ? "Try it" : "Let's do one together"}</p>
<div class="guide">${W.tiko()}<p class="bubble">${esc(s.idea)}</p><button type="button" class="iconbtn hear" aria-label="Read aloud">🔊</button></div>
<div class="board">${model ? "" : `<p class="together">${esc(q.prompt)}</p>`}<div class="stage"></div><div class="answerbox"></div></div>
<div class="feedback" aria-live="polite">${model ? "" : `<p class="hint">${esc(q.hint)}</p>`}</div>
<div class="actions"><button type="button" class="btn go ready">${model ? "I'm ready ▶" : "Skip ▶"}</button></div></section>`, { title: s.name, back: plan.back, cls: "playing" });
      const fb = main.querySelector(".feedback"), ready = main.querySelector(".ready");
      if (!model) stageFor(q, main.querySelector(".stage"));
      const input = W.input(main.querySelector(".answerbox"), q, (value, caption) => {
        SOUND.tap();
        if (model) { fb.innerHTML = caption ? `<p class="caption">${esc(caption)}</p>` : ""; return; }
        const v = input.get();
        if (v === null) return;
        if (v === q.answer) { input.reveal?.(); SOUND.good(); confetti(16); fb.innerHTML = `<p class="good">Yes! <small>${esc(q.why)}</small></p>`; ready.textContent = "Now you try ▶"; say(q.why); }
        else if (q.k === "choice" || q.k === "order") { SOUND.soft(); fb.innerHTML = `<p class="hint">Not yet. ${esc(q.hint)}</p>`; }
      });
      main.querySelector(".hear").addEventListener("click", () => say(model ? s.idea : `${s.idea} ${q.prompt}`, true));
      ready.addEventListener("click", ask);
      say(model ? s.idea : `${s.idea} ${q.prompt}`);
    }

    function rest() {
      const main = screen(`<section class="finish">${breakCard()}</section>`, { title: plan.title, back: plan.back, cls: "playing" });
      main.querySelector("#rested").addEventListener("click", () => { answeredSinceBreak = 0; sessionStart = Date.now(); SOUND.good(); ask(); });
    }

    plan.explore ? explore(plan.explore) : ask();
  }

  const tooLong = () => answeredSinceBreak >= 18 || (answeredSinceBreak >= 8 && Date.now() - sessionStart > 15 * 60000);
  function breakCard() {
    return `<aside class="card break"><p class="big">🧘</p><h2>Brain break</h2><p>Stand up. Flap your wings like Tiko 10 times, look far out of a window, and drink some water.</p><button type="button" class="btn" id="rested">I did it!</button></aside>`;
  }

  function finish(title, results, stars, buttons, extra = "") {
    const first = results.filter(r => r?.first).length, rest = tooLong();
    const main = screen(`<section class="finish">${bubble(first === results.length ? "Every one on the first try. You were careful!" : first >= results.length / 2 ? "You thought hard and it shows." : "You did not give up. That is how brains grow.", "cheer")}
<h1>${esc(title)}</h1>${stars ? `<p class="bigmedal">🏅</p><p class="score">${SKY.LEVELS[stars - 1][0]} medal</p>` : ""}
<p class="score">${first} of ${results.length} on the first try</p>${extra}
${rest ? breakCard() : ""}
<div class="actions">${buttons}</div></section>`, { title, back: "#/map", cls: "playing" });
    SOUND.win(); confetti(70);
    main.querySelector("#rested")?.addEventListener("click", e => { answeredSinceBreak = 0; sessionStart = Date.now(); e.target.closest(".break").remove(); SOUND.good(); });
  }
  const WHAT = ["Pictures to help", "Think it out yourself", "For brave brains"];
  const levelCards = (k, id, base, note) => `<div class="levels">${SKY.LEVELS.map(([name, icon], i) => {
    const won = (k.stars[id] || 0) > i;
    return `<a class="level l${i + 1}" href="${base}/${i + 1}"><span>${icon}</span><b>${name}</b><small>${WHAT[i]}</small><small class="got">${won ? "🏅 Medal won" : note(i + 1)}</small></a>`;
  }).join("")}</div>`;

  function play(id, level, show) {
    const s = SKY.byId[id];
    if (!s) return map();
    const k = S.kid(), pickLevel = `#/play/${id}`, lv = Number(level);
    if (![1, 2, 3].includes(lv)) {
      const main = screen(`<section class="pickskill">${bubble(esc(s.goal))}<h1><span>${s.icon}</span> ${esc(s.name)}</h1>
${levelCards(k, id, pickLevel, l => { const n = [...S.track(k, id, l)].filter(x => x === "1").length; return n ? `${n} of ${S.NEED}` : "Not started"; })}
<div class="actions"><button type="button" class="btn" id="show">👀 Show me first</button></div></section>`, { title: s.name, back: `#/island/${s.island}`, nav: "map" });
      main.querySelector("#show").addEventListener("click", () => play(id, 1, true));
      return;
    }
    if (!S.filmSeen(k, s.island)) return film(s.island, s.name, pickLevel, () => play(id, level, show), "Skip ▶");
    // the very first Easy go starts with something to play with
    round({
      title: s.name, back: pickLevel, endless: { skill: id, level: lv }, explore: show || (lv === 1 && !k.skills[id]) ? id : "",
      medal: () => medalWon(s, lv)
    });
  }

  function medalWon(s, level) {
    const list = SKY.SKILLS, following = list[(list.indexOf(s) + 1) % list.length], [name, icon] = SKY.LEVELS[level - 1], harder = SKY.LEVELS[level];
    const main = screen(`<section class="finish">${bubble(`You did it! ${S.NEED} right first time.`, "cheer")}
<p class="bigmedal">🏅</p><h1>${icon} ${name} medal</h1><p class="score">${s.icon} ${esc(s.name)}</p>
<div class="actions">${harder ? `<a class="btn go" href="#/play/${s.id}/${level + 1}">${harder[1]} Try ${harder[0]}</a>` : ""}<a class="btn${harder ? "" : " go"}" href="#/play/${following.id}">${following.icon} Next skill</a><button type="button" class="btn" id="stay">Keep practising</button><a class="btn" href="#/map">🗺️ Islands</a></div></section>`, { title: s.name, back: `#/play/${s.id}`, cls: "playing" });
    SOUND.win(); confetti(90);
    main.querySelector("#stay").addEventListener("click", () => play(s.id, level));
  }

  function daily() {
    const ids = S.daily(S.kid(), SKY.SKILLS);
    round({ title: "Today's 5", back: "#/map", items: ids.map(skill => ({ skill })), done: r => finish("Today's 5 done", r, 0, `<a class="btn go" href="#/map">🗺️ Islands</a><a class="btn" href="#/puzzles">🧩 A puzzle</a>`) });
  }
  function homeworkRound() {
    const ids = homework();
    if (!ids.length) return map();
    const items = ids.flatMap(skill => Array.from({ length: ids.length > 4 ? 3 : 4 }, () => ({ skill })));
    round({ title: "Teacher's list", back: "#/map", items, done(r) {
      sessionStorage.removeItem("sky-homework");
      finish("Homework done!", r, 0, `<button type="button" class="btn go" id="send">📨 Send to my teacher</button><a class="btn" href="#/map">🗺️ Islands</a>`);
      document.getElementById("send").addEventListener("click", sendProgress);
    } });
  }

  function puzzles() {
    const k = S.kid();
    screen(`<section class="puzzles">${bubble("Puzzles are for thinking slowly. Draw, count, try again!")}
<ul class="grid">${SKY.PUZZLES.map((p, n) => `<li style="--n:${n}"><a class="card" href="#/puzzle/${p.id}"><span class="big">${p.icon}</span><b>${esc(p.name)}</b><small>${esc(p.about)}</small>${medals(k.stars[p.id] || 0)}</a></li>`).join("")}
<li style="--n:${SKY.PUZZLES.length}"><a class="card gold" href="#/challenge"><span class="big">🦘</span><b>Big challenge</b><small>12 contest-style questions for 3, 4 and 5 points.</small></a></li></ul></section>`, { title: "Puzzle Peak", nav: "puzzles" });
  }
  function puzzle(id, level) {
    const p = SKY.PUZZLES.find(x => x.id === id);
    if (!p) return puzzles();
    const k = S.kid(), lv = Number(level), base = `#/puzzle/${id}`;
    if (![1, 2, 3].includes(lv)) {
      screen(`<section class="pickskill">${bubble(esc(p.about))}<h1><span>${p.icon}</span> ${esc(p.name)}</h1>${levelCards(k, id, base, () => "Not won yet")}</section>`, { title: p.name, back: "#/puzzles", nav: "puzzles" });
      return;
    }
    const count = id === "sudoku" ? 2 : 5;
    round({ title: p.name, back: base, items: Array.from({ length: count }, () => ({ skill: id, level: lv, puzzle: true })),
      done: r => {
        const first = r.filter(x => x?.first).length, won = first >= Math.ceil(count * 0.8);
        if (won) S.addStars(k, id, lv);
        finish(p.name, r, won ? lv : 0, `<button type="button" class="btn go" id="more">More like this</button>${lv < 3 ? `<a class="btn" href="${base}/${lv + 1}">${SKY.LEVELS[lv][1]} Try ${SKY.LEVELS[lv][0]}</a>` : ""}<a class="btn" href="#/puzzles">🧩 Puzzles</a>`);
        document.getElementById("more").addEventListener("click", () => puzzle(id, lv));
      } });
  }

  function challenge() {
    const main = screen(`<section class="finish">${bubble("Twelve puzzles. No clock. Think, draw, then lock in your answer. You will see how you did at the end.")}
<p class="big">🦘</p><h1>Big challenge</h1><p>4 questions for 3 points, 4 for 4 points and 4 for 5 points. It is meant to be hard. Trying counts!</p>
<div class="actions"><button type="button" class="btn go">Start ▶</button></div></section>`, { title: "Big challenge", back: "#/puzzles" });
    main.querySelector(".go").addEventListener("click", () => {
      const pool = ["fruit", "pyramid", "magic", "riddle", "cubes", "queue", "clues", "odd", "figures", "ordinal", "nth", "chains", "twostep", "comparestory", "digits", "calendar", "weight", "partition"];
      const mixed = [...pool].sort(() => Math.random() - 0.5);
      const items = mixed.slice(0, 12).map((skill, i) => ({ skill, level: Math.floor(i / 4) + 1, points: Math.floor(i / 4) + 3, puzzle: SKY.PUZZLES.some(p => p.id === skill) }));
      round({ title: "Big challenge", back: "#/puzzles", items, contest: true, done(r) {
        const score = r.reduce((a, x) => a + (x.first ? x.points : 0), 0);
        finish("Big challenge done", r, 0, `<a class="btn go" href="#/map">🗺️ Islands</a>`, `<p class="total">${score} <small>of 48 points</small></p>
<h2>Let's look at them</h2><ol class="review">${r.map(x => `<li class="${x.first ? "yes" : "no"}"><p>${esc(x.q.text)}</p><p><b>${x.first ? "✓ You got it" : `You said ${esc(x.given)}. Answer: ${esc(SKYQ.answerText(x.q))}`}</b> ${esc(x.q.why)}</p></li>`).join("")}</ol>`);
      } });
    });
  }

  async function sendProgress() {
    const link = `${location.origin}${location.pathname}#report=${await S.report(S.kid())}`;
    copy(link, "Link copied. Send it to your teacher.");
  }
  function stars() {
    const k = S.kid(), set = S.db.set;
    const badges = SKY.ISLANDS.map(i => { const list = skillsOf(i.id), done = list.filter(s => k.stars[s.id]).length; return [i, done, list.length]; });
    const count = l => SKY.SKILLS.filter(s => (k.stars[s.id] || 0) >= l).length;
    const main = screen(`<section class="mystars">${bubble(`${esc(k.name)}, you have ${S.totalStars(k)} stars.`)}
<ul class="tally-medals">${SKY.LEVELS.map(([name, icon], i) => `<li><span>${icon}</span><b>${count(i + 1)}</b><small>${name} medals</small></li>`).join("")}</ul>
<h2>Island badges</h2><ul class="badges">${badges.map(([i, done, all]) => `<li class="${done === all ? "won" : ""}"><span style="background:${i.top}">${i.icon}</span><b>${esc(i.name)}</b><small>${done} of ${all} skills</small></li>`).join("")}</ul>
<div class="actions"><button type="button" class="btn go" id="send">📨 Send to my teacher</button></div>
<h2>Settings</h2><div class="card settings">
${[["sound", "🔔 Sounds"], ["voice", "🗣️ Read questions aloud"], ["calm", "🌿 Calm mode (less movement)"]].map(([key, t]) => `<label><input type="checkbox" data-set="${key}" ${set[key] ? "checked" : ""}> ${t}</label>`).join("")}</div></section>`, { title: "My stars", nav: "stars" });
    main.querySelector("#send").addEventListener("click", sendProgress);
    main.querySelectorAll("[data-set]").forEach(el => el.addEventListener("change", () => {
      set[el.dataset.set] = el.checked;
      S.save();
      if (el.dataset.set === "calm") stars();
    }));
  }

  // ---------- which screen ----------
  function route() {
    try { speechSynthesis.cancel(); } catch { /* no voice */ }
    const hash = location.hash;
    if (hash.startsWith("#do=")) {
      const ids = hash.slice(4).split(",").filter(id => SKY.byId[id]).slice(0, 12);
      if (ids.length) sessionStorage.setItem("sky-homework", ids.join(","));
      return go(S.kid() ? "#/homework" : "#/who");
    }
    if (hash.startsWith("#report=")) return window.SKYT.receive(hash.slice(8));
    const [, page = "map", arg = "", more = ""] = hash.split("/");
    if (page === "teacher") return window.SKYT.render(arg, more);
    if (page === "who" || !S.kid()) return who();
    ({ map, skills, island: () => island(arg), play: () => play(arg, more), daily, puzzles, puzzle: () => puzzle(arg, more), challenge, homework: homeworkRound, stars }[page] || map)();
  }

  window.SKYA = { screen, bubble, go, toast, copy, say, route, confetti };
  addEventListener("hashchange", route);
  addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.target.closest("button, a, input, select, textarea")) document.querySelector(".check:not(:disabled)")?.click();
  });
  addEventListener("DOMContentLoaded", route);
  if ("serviceWorker" in navigator && !/^(localhost|127\.)/.test(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
