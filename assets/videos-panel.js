/* The Videos panel: a list of videos for one app, played in YouTube's own player.
   The site opens it with openVideos(). An app's own page loads this file with data-app="…", and then it adds a small Videos button.
   Nothing is fetched from YouTube until someone opens the panel, and closing it takes the player away, so the sound stops.
   An app whose lessons have a video of their own (STEPS in videos.js) also gets a "Watch first" card, once for each lesson.
   It lives in a shadow root, so an app's styles and the panel's styles never meet. */
(() => {
  "use strict";
  const me = document.currentScript, base = me.src.replace(/[^/]*$/, ""), esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const STYLE = `
:host { all: initial; }
* { box-sizing: border-box; margin: 0; }
[hidden] { display: none !important; }
.panel { --ink: #1B1B2F; position: fixed; inset: 0 0 0 auto; width: min(560px, 100%); max-width: none; height: 100%; max-height: none; padding: 0; color: var(--ink); background: #FFF7E8; border: 0; border-left: 3px solid var(--ink); font: 500 17px/1.35 "Baloo 2", system-ui, sans-serif; text-align: left; overflow: hidden; }
.panel.on { width: min(900px, 100%); }
.panel::backdrop, .first::backdrop { background: rgb(27 27 47 / .55); }
.all { display: flex; flex-direction: column; height: 100%; }
.top { display: flex; align-items: center; gap: 12px; padding: 8px 14px; background: #FFD23F; border-bottom: 3px solid var(--ink); }
h2 { flex: 1; min-width: 0; font-size: 21px; font-weight: 800; line-height: 1.15; overflow-wrap: anywhere; }
button { font: inherit; color: inherit; cursor: pointer; }
.close { flex: none; min-height: 44px; padding: 4px 14px; font-weight: 700; background: #fff; border: 2px solid var(--ink); border-radius: 12px; }
.body { flex: 1; min-height: 0; padding: 14px; overflow-y: auto; overscroll-behavior: contain; }
.screen { aspect-ratio: 16 / 9; width: 100%; max-height: 72vh; min-height: 200px; background: #000; border: 3px solid var(--ink); border-radius: 12px; overflow: hidden; }
.screen iframe { display: block; width: 100%; height: 100%; border: 0; }
.now p { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; padding: 8px 2px 6px; }
.now b { font-size: 19px; font-weight: 800; }
a { color: inherit; font-weight: 600; text-underline-offset: 3px; display: inline-block; padding: 8px 0; }
h3 { margin: 12px 0 8px; font-size: 19px; font-weight: 800; }
h3:first-child { margin-top: 0; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(236px, 100%), 1fr)); gap: 12px; padding: 0; list-style: none; }
.v { display: block; width: 100%; height: 100%; padding: 0; text-align: left; background: #fff; border: 2px solid var(--ink); border-radius: 14px; overflow: hidden; }
.v:hover { background: #FFE996; }
.v[aria-current] { background: #7FE5AE; }
.pic { position: relative; display: block; aspect-ratio: 16 / 9; background: #C9B3FF; border-bottom: 2px solid var(--ink); }
.pic img { display: block; width: 100%; height: 100%; object-fit: cover; }
.pic::after { content: "▶\\FE0E"; position: absolute; inset: 0; margin: auto; display: grid; place-items: center; width: 52px; height: 52px; padding-left: 4px; font: 22px/1 system-ui, sans-serif; background: #FFD23F; border: 2px solid var(--ink); border-radius: 50%; }
.name { display: block; padding: 8px 10px 0; font-weight: 700; line-height: 1.2; }
.who { display: block; padding: 2px 10px 9px; font-size: 15px; color: #4A4A63; }
.note { margin-top: 16px; font-size: 15px; color: #4A4A63; }
:focus-visible { outline: 4px solid #1F5FD6; outline-offset: 2px; }
.first { position: fixed; inset: 0; margin: auto; width: min(430px, calc(100% - 28px)); max-height: calc(100% - 20px); padding: 22px 22px 18px; overflow-y: auto; color: #1B1B2F; background: #FFF7E8; border: 3px solid #1B1B2F; border-radius: 24px; box-shadow: 0 7px 0 #1B1B2F; font: 500 18px/1.35 "Baloo 2", system-ui, sans-serif; text-align: center; }
.first h2 { font-size: 30px; font-weight: 800; line-height: 1.1; }
.first p { margin: 6px 0 16px; }
.first small { display: block; font-size: 15px; color: #4A4A63; }
.first button { display: block; width: 100%; font-weight: 800; border: 3px solid #1B1B2F; border-radius: 18px; }
.first .yes { min-height: 84px; font-size: 27px; background: #FFD23F; box-shadow: 0 5px 0 #1B1B2F; }
.first .yes:hover { background: #FFE996; }
.first .yes:active { transform: translateY(3px); box-shadow: 0 2px 0 #1B1B2F; }
.first .no { min-height: 50px; margin-top: 16px; font-size: 19px; background: #fff; }
.tab { position: fixed; z-index: 2147483000; display: grid; place-items: center; width: 46px; height: 46px; padding: 0 0 0 3px; font: 20px/1 system-ui, sans-serif; color: #1B1B2F; background: #FFD23F; border: 3px solid #1B1B2F; border-radius: 50%; box-shadow: 2px 2px 0 #1B1B2F; }
.tab:hover { background: #FFE996; }
.tab.away { visibility: hidden; }
@media (max-width: 599px) { .panel { border-left: 0; } ul { grid-template-columns: 1fr; } .v { display: grid; grid-template-columns: 128px 1fr; grid-template-rows: auto 1fr; } .pic { grid-row: span 2; border: 0; border-right: 2px solid var(--ink); } .pic::after { width: 40px; height: 40px; font-size: 17px; } }
@media (orientation: landscape) and (max-height: 480px) { .screen { width: auto; height: max(200px, calc(100vh - 90px)); max-width: 100%; margin-inline: auto; } }
@media print { .tab { display: none; } }`;

  const host = document.createElement("div"), root = host.attachShadow({ mode: "open" });
  host.id = "learnfun-videos";
  root.innerHTML = `<style>${STYLE}</style><dialog class="panel" aria-labelledby="t"><div class="all"><div class="top"><h2 id="t"></h2><button class="close" type="button">Close ✕</button></div>
<div class="body"><div class="now" hidden><div class="screen"></div><p><b></b><span></span><a target="_blank" rel="noopener">Open on YouTube</a></p></div><div class="list"></div>
<p class="note">Each video belongs to the channel named under it. It plays from YouTube, which may show adverts. Grown-ups, please watch along with younger children. If a video does not start, your school may have blocked YouTube.</p></div></div></dialog>
<dialog class="first" aria-labelledby="f"><h2 id="f">Watch first</h2><p><b></b><small></small></p><button class="yes" type="button">▶\uFE0E Watch the video</button><button class="no" type="button">Skip to the lesson</button></dialog>`;
  const $ = s => root.querySelector(s), box = $(".panel"), screen = $(".screen");
  for (const type of ["keydown", "keyup", "keypress"]) host.addEventListener(type, e => e.stopPropagation());   // so a game behind the panel does not hear the keys
  document.documentElement.append(host);

  let data;                                                  // the list of videos is fetched once, when it is first needed
  const load = () => data ??= window.VIDEOS ? Promise.resolve(window.VIDEOS) : new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = base + "videos.js" + (/v=(\w+)/.exec(me.dataset.list || "") ? "?" + me.dataset.list : "");
    s.onload = () => ok(window.VIDEOS);
    s.onerror = () => { data = undefined; s.remove(); no(new Error("videos.js did not load")); };
    document.head.append(s);
  });
  function play(v) {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`;
    f.title = v.title;
    f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";    // YouTube asks every site to say who it is
    box.classList.add("on");
    $(".now").hidden = false;
    screen.replaceChildren(f);
    $(".now b").textContent = v.title;
    $(".now span").textContent = v.channel;
    $(".now a").href = "https://www.youtube.com/watch?v=" + v.id;
    root.querySelectorAll(".v").forEach(b => b.toggleAttribute("aria-current", b.dataset.id === v.id));
    $(".body").scrollTop = 0;
  }
  const stop = () => { screen.replaceChildren(); $(".now").hidden = true; box.classList.remove("on"); };
  let after = null;                                          // what to do once the panel is closed
  const ended = () => { stop(); const go = after; after = null; try { go?.(); } catch { /* the app that asked has been closed */ } };
  const shut = () => { if (box.open) box.close(); ended(); };
  box.addEventListener("close", ended);                      // Escape, and the Back button on a phone
  $(".close").addEventListener("click", shut);
  box.addEventListener("click", e => {
    if (e.target === box) return shut();                     // a tap outside the panel
    const b = e.target.closest(".v");
    if (b) play(shown.find(v => v.id === b.dataset.id));
  });
  root.addEventListener("error", e => { if (e.target.matches?.(".pic img")) e.target.remove(); }, true);

  let shown = [];
  /* pick(VIDEOS) gives the videos to list; first is the id of one to play at once; done is called when the panel closes.
     lesson: it is the video before a lesson, so there is no list, and the button leads on to the lesson. */
  window.openVideos = async (title, pick, first, done, lesson) => {
    let V;
    try { V = await load(); } catch { return false; }
    ended();
    after = done || null;
    $(".close").textContent = lesson ? "Start the lesson →" : "Close ✕";
    $(".list").hidden = Boolean(lesson);
    shown = pick(V);
    stop();
    $("h2").textContent = title;
    $(".list").innerHTML = [...new Set(shown.map(v => v.kind))].map(k => [k, shown.filter(v => v.kind === k)]).filter(([, l]) => l.length).map(([k, l]) => `<h3>${V.KINDS[k]}</h3><ul>${l.map(v => `<li><button type="button" class="v" data-id="${v.id}"><span class="pic"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"></span><span class="name">${esc(v.title)}</span><span class="who">${esc(v.channel)}</span></button></li>`).join("")}</ul>`).join("");
    if (!box.open) box.showModal();
    $(".body").scrollTop = 0;
    const v = first && shown.find(x => x.id === first);
    if (v) play(v);
    return true;
  };
  window.closeVideos = shut;
  window.videosOpen = () => box.open;

  if (!me.dataset.app) return;
  const [name, ...apps] = JSON.parse(me.dataset.app);        // the page's name, then [id, grades, subject, part of the address after #]

  // ---------- "Watch first": the card before a lesson that has its own video ----------
  if (me.dataset.steps) {
    const app = me.dataset.steps, first = $(".first"), KEY = "learnfun-watched";
    let known = null, asked = null, seen = [];
    try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch { /* private mode: ask again next time */ }
    // An app's music and reading voice must not play over the video. Its sound is made with an AudioContext, so keep hold of each one.
    const sounds = new Set(), Sound = window.AudioContext;
    if (Sound) window.AudioContext = class extends Sound { constructor(...a) { super(...a); sounds.add(this); } };
    let hushed = [];
    window.hushApp = on => {
      if (on) { window.speechSynthesis?.cancel(); for (const s of sounds) if (s.state === "running") { hushed.push(s); s.suspend(); } }
      else { hushed.forEach(s => s.resume()); hushed = []; }
    };
    const site = () => { try { return window.top !== window && window.top.LearnFunLesson; } catch { return null; } };   // the site's player shows the video in its own panel
    const next = () => known?.step(app, location.hash);
    const ask = v => { asked = v; hushApp(true); $(".first b").textContent = v.title; $(".first small").textContent = `About ${v.minutes} minute${v.minutes === 1 ? "" : "s"}, from ${v.channel}`; if (!first.open) first.showModal(); $(".yes").focus(); };
    const begin = () => {                                    // now the lesson really opens
      const v = asked;
      asked = null;
      if (first.open) first.close();
      hushApp(false);
      if (!v) return;
      if (!seen.includes(app + v.lesson)) seen.push(app + v.lesson);
      try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch { /* private mode */ }
      window.focus();
      if (next()?.lesson === v.lesson) dispatchEvent(new HashChangeEvent("hashchange"));
    };
    const check = e => {
      const v = next();
      if (asked && v?.lesson !== asked.lesson) { asked = null; if (first.open) first.close(); hushApp(false); }   // the Back button was pressed
      if (!v || seen.includes(app + v.lesson)) return;
      e?.stopImmediatePropagation();                         // the app hears about its new address after the video
      if (!asked) ask(v);
    };
    $(".no").addEventListener("click", begin);
    first.addEventListener("cancel", e => { e.preventDefault(); begin(); });
    $(".yes").addEventListener("click", () => {
      const v = asked, title = /^\d/.test(v.lesson) ? `Lesson ${v.lesson}: ${v.title}` : v.title, pick = V => [V.step(app, "" + location.hash) || v];
      first.close();
      (site() || openVideos)(title, pick, v.id, begin, true).then(ok => { if (!ok) begin(); }, begin);
    });
    window.holdLesson = check;                               // called by the line build.mjs puts at the top of the page, before the app's own listener
    load().then(V => { known = V; if (next()) check(); }, () => {});
  }

  // ---------- the button on an app's own page ----------
  if (window.top !== window) return;                         // inside the site's player, the bar at the top has the button
  const here = () => apps.find(a => a[3] && location.hash.startsWith(a[3])) || apps[0];
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "tab away";
  tab.textContent = "▶\uFE0E";
  tab.title = "Videos";
  tab.setAttribute("aria-label", "Videos for this app");
  tab.addEventListener("click", () => { const [id, grades, subject, , title] = here(); openVideos(`Videos for ${title || name}`, V => V.here({ id, grades, subject }, location.hash), "", () => window.hushApp?.(false)); window.hushApp?.(true); });
  root.append(tab);
  /* It must never sit on top of a control. It tries places along the edges, stays where it is while that place is free, and hides when none is. */
  const SIZE = 46, GAP = 8, CONTROL = "a,button,input,select,textarea,label,summary,iframe,video,audio,[role=button],[role=link],[role=slider],[role=checkbox],[role=radio],[role=tab],[role=gridcell],[contenteditable],[draggable=true],[onclick],[tabindex]:not([tabindex='-1'])";
  const PROBE = [-4, 5, 14, 23, 32, 41, 50];                 // close enough together to feel a thin slider
  function cost(x, y) {
    let most = 0;
    for (const dx of PROBE) for (const dy of PROBE) {
      const el = document.elementsFromPoint(Math.min(innerWidth - 1, Math.max(0, x + dx)), Math.min(innerHeight - 1, Math.max(0, y + dy))).find(e => e !== host);
      if (!el || el === document.documentElement || el === document.body) continue;
      const control = el.closest(CONTROL), big = control && control.clientWidth > innerWidth * .8 && control.clientHeight > innerHeight * .6;
      if ((control && !big) || getComputedStyle(el).cursor === "pointer" || getComputedStyle(el).cursor === "grab") return 9;
      if (el.localName === "canvas" || el.closest("svg")) most = Math.max(most, 2);
      else if ([...el.childNodes].some(n => n.nodeType === 3 && n.data.trim())) most = Math.max(most, 3);
    }
    return most;
  }
  let at = null;
  function place() {
    if (box.open || $(".first").open) return;
    if (at && cost(...at.map((n, i) => i ? Math.min(n, innerHeight - SIZE - GAP) : n)) < 4 && at[0] <= innerWidth - SIZE) return;
    const right = document.documentElement.clientWidth - SIZE - GAP, low = innerHeight - SIZE - GAP, down = [.5, .62, .38, .74, .26, .86, .14].map(p => Math.round(low * p));
    const spots = [[right, low], [GAP, low], ...down.map(y => [right, y]), ...down.map(y => [GAP, y]), [right, GAP], [GAP, GAP], [Math.round(right / 2), low], [Math.round(right / 2), GAP]];
    let best = null, least = 4;
    for (const s of spots) { const c = cost(...s); if (c < least) { least = c; best = s; if (!c) break; } }
    at = best;
    tab.classList.toggle("away", !best);
    if (best) { tab.style.left = best[0] + "px"; tab.style.top = best[1] + "px"; }
  }
  let wait;
  const soon = () => { clearTimeout(wait); wait = setTimeout(place, 350); };
  for (const type of ["resize", "scroll", "pointerup", "keyup", "hashchange", "load"]) addEventListener(type, soon, { passive: true, capture: true });
  setInterval(() => { if (!document.hidden) place(); }, 3000);
  soon();
})();
