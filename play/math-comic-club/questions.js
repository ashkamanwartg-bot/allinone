// One question on the screen, whatever its kind. Unlimited tries, three hints (a nudge, a picture, the worked steps),
// and feedback that says what is right, shows where it slipped, and gives the next thing to try.
//   MC.run(q, { stage, ctrl, grade, next, tell(html, { mood, cls }), done(result) })
(() => {
  const { n, el, plain, pick } = MC, YES = ["Yes, that's it.", "Exactly.", "You got it.", "Spot on.", "That fits."], HINT = ["Hint", "Show a picture", "Show the steps"];
  MC.note = (good, why, next) => `${good ? `<p class="ok">${good}</p>` : ""}${why ? `<p>${why}</p>` : ""}${next ? `<p class="try">${next}</p>` : ""}`;
  const name = (f, i, many) => plain(f.pre || f.post || "").replace(/[=(),√$÷:]/g, "").trim() || (many ? `box ${i + 1}` : "answer"), digits = v => String(Math.abs(v)).replace(/[.]/g, "").replace(/^0+|0+$/g, "");
  // the number a choice stands for, so that its picture can be drawn
  const worth = o => { if (o.v !== undefined) return [].concat(o.v); const t = plain(o.t), p = /^\((−?[\d.]+), (−?[\d.]+)\)$/.exec(t); if (p) return [MC.num(p[1]), MC.num(p[2])]; const m = /^\$?(−?[\d,.]+(?:\/\d+)?)/.exec(t); return m ? [MC.num(m[1])] : []; };

  const KINDS = {
    // ---------- numbers in boxes, with a big keypad ----------
    fields(q, box, c) {
      const many = q.fields.length > 1, touch = matchMedia("(pointer: coarse)").matches, f = el(`<div class="fields ${q.fields.length > 2 ? "many" : ""}">${q.fields.map((x, i) => `<label>${x.pre ? `<span>${x.pre}</span>` : ""}<input ${touch ? 'inputmode="none"' : 'inputmode="decimal"'} autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="12" aria-label="${MC.esc(many || x.pre || x.post ? name(x, i, many) : "Your answer")}">${x.post ? `<span>${x.post}</span>` : ""}</label>`).join("")}</div>`), ins = [...f.querySelectorAll("input")]; let cur = ins[0]; box.append(f);
      ins.forEach((e, i) => { e.onfocus = () => cur = e; e.oninput = () => e.classList.remove("miss"); e.onkeydown = ev => { if (ev.key !== "Enter") return; ev.preventDefault(); ev.stopPropagation(); if (ins[i + 1] && !ins[i + 1].value.trim()) ins[i + 1].focus(); else c.check(); }; });
      const big = c.grade > 5, keys = big ? ["7", "8", "9", "⌫", "4", "5", "6", "−", "1", "2", "3", "/", "0", ".", ...(many ? ["→"] : [])] : ["7", "8", "9", "4", "5", "6", "1", "2", "3", ".", "0", "⌫", ...(many ? ["→"] : [])], say = { "⌫": "Delete", "−": "Minus", "/": "Fraction bar", ".": "Point", "→": "Next box" };
      const pad = el(`<div class="keys ${big ? "wide" : ""}" role="group" aria-label="Number keys">${keys.map(k => `<button type="button" class="btn" data-k="${k}" ${say[k] ? `aria-label="${say[k]}"` : ""}>${k === "→" ? "Next box" : k}</button>`).join("")}</div>`); if (big) pad.querySelector('[data-k="0"]').style.gridColumn = `span ${many ? 2 : 3}`; if (big && many) pad.lastChild.style.fontSize = "17px"; if (!big && many) pad.lastChild.style.gridColumn = "span 3"; c.pad(pad);
      pad.addEventListener("pointerdown", e => e.preventDefault()); pad.onclick = e => { const k = e.target.closest("button")?.dataset.k; if (!k || cur.disabled) return; if (k === "→") { cur = ins[(ins.indexOf(cur) + 1) % ins.length]; return cur.focus({ preventScroll: true }); } MC.sound.touch(+k || 0); cur.classList.remove("miss"); cur.value = k === "⌫" ? cur.value.slice(0, -1) : cur.value.length < 12 ? cur.value + k : cur.value; cur.focus({ preventScroll: true }); };
      if (!touch) setTimeout(() => cur.isConnected && cur.focus({ preventScroll: true }), 40);
      return {
        check() {
          const vs = ins.map(e => MC.num(e.value)), gap = vs.findIndex(Number.isNaN); if (gap >= 0) { ins[gap].focus({ preventScroll: true }); return c.ask(!ins[gap].value.trim() ? many ? "Fill in every box first. I'll check them all." : "Type an answer first. A guess is fine!" : big ? "Use numbers only, like 12, −3 or 2/3." : "Use numbers only, like 12 or 0.5."); }
          const cut = vs.findIndex((v, i) => { const a = q.fields[i].a; return !MC.same(v, a) && Math.abs(v - a) < .04 && !MC.same(Math.round(a * 1000) / 1000, a); }); if (cut >= 0) { ins[cut].select(); return c.ask("So close! This decimal never ends, so type it as a fraction, like 3/4."); }
          const fit = vs.map((v, i) => MC.same(v, q.fields[i].a)), given = ins.map(e => e.value.trim()).join(", "); ins.forEach((e, i) => { e.classList.toggle("fits", fit[i]); e.classList.toggle("miss", !fit[i]); }); if (fit.every(Boolean)) return c.right(given, vs);
          const a = q.fields[0].a, v = vs[0], own = q.check?.(vs) || (!many && Object.entries(q.wrong || {}).find(([k]) => MC.same(+k, v))?.[1]) || ""; let good = "", why = own;
          if (many) good = fit.some(Boolean) ? `${q.fields.map((x, i) => fit[i] ? name(x, i, many) : "").filter(Boolean).map((s, i) => i ? s : s[0].toUpperCase() + s.slice(1)).join(" and ")} ${fit.filter(Boolean).length > 1 ? "are" : "is"} right.` : ""; else if (!own) { if (a && MC.same(v, -a)) good = "The number is right. Now check its sign."; else if (v && a && digits(v) === digits(a)) good = "You have the right digits. Check the size of the number."; else why = v > a ? "That is too big." : "That is too small."; }
          if (many && !own) why = fit.some(Boolean) ? "Have another look at the box with the dashed line." : "Not yet. Look at the picture."; (ins[fit.indexOf(false)]).select(); c.wrong({ given, good, why, vs });
        },
        end() { ins.forEach(e => { e.disabled = true; e.classList.remove("miss"); }); pad.remove(); },
      };
    },
    // ---------- choices ----------
    pick(q, box, c) {
      const o = el(`<div class="opts ${q.text ? "text" : ""}">${q.opts.map((x, i) => `<button type="button" class="btn" data-i="${i}">${/<(svg|div|table)/.test(x.t) ? x.t : `<span>${x.t}</span>`}</button>`).join("")}</div>`); box.append(o);
      o.onclick = e => { const b = e.target.closest("button"); if (!b || b.disabled) return; const x = q.opts[b.dataset.i]; if (x.ok) { b.classList.add("fits"); return c.right(plain(x.t)); } b.classList.add("tried"); b.disabled = true; c.wrong({ given: plain(x.t), good: "You can cross that one out.", why: x.why, vs: q.text ? [] : worth(x), next: q.opts.length - o.querySelectorAll(".tried").length > 1 ? "Look at the ones that are left." : "Only one is left. Can you say why it is right?" }); };
      return { end() { o.querySelectorAll("button").forEach((b, i) => { b.disabled = true; b.classList.toggle("fits", !!q.opts[i].ok); }); } };
    },
    // ---------- find the mistake ----------
    goof(q, box, c) {
      const o = el(`<div class="lines">${q.lines.map((l, i) => `<button type="button" class="btn" data-i="${i}">${l[0]}</button>`).join("")}</div>`), bs = [...o.children]; box.append(o);
      o.onclick = e => { const b = e.target.closest("button"); if (!b || b.disabled) return; const i = +b.dataset.i; if (i === q.bad) { b.classList.add("bad"); return c.right(`Line ${i + 1}`); } b.classList.add("tried"); b.classList.remove("maybe"); b.disabled = true; c.wrong({ given: `Line ${i + 1}`, good: "That line is fine.", why: q.lines[i][1], next: "Keep looking for the first line that goes wrong.", pic: false }); };
      return { clue() { const other = MC.shuffle(bs.map((_, i) => i).filter(i => i !== q.bad && !bs[i].disabled))[0]; bs[q.bad].classList.add("maybe"); if (other !== undefined) bs[other].classList.add("maybe"); return "It is one of the yellow lines."; }, end() { bs.forEach((b, i) => { b.disabled = true; b.classList.remove("maybe"); b.classList.toggle("bad", i === q.bad); }); } };
    },
    // ---------- cards to sort, match or put in order: drag, or tap a card and then a place ----------
    places(q, box, c) {
      const one = q.kind !== "sort", w = el(`<div class="places ${q.kind === "order" ? "steps-n" : ""}"><div class="bins" style="--n:${one ? 1 : q.bins.length}">${q.bins.map((b, i) => `<div class="bin ${q.kind === "match" ? "pairs" : ""}" role="group" tabindex="0" data-b="${i}" aria-label="${MC.esc(q.kind === "order" ? `Place ${b}` : plain(b))}"><span>${b}</span><span class="drop"></span></div>`).join("")}</div><div class="deck" role="group" aria-label="Cards to place"></div></div>`), deck = w.querySelector(".deck"), bins = [...w.querySelectorAll(".bin")]; let held = null, over = false;
      const cards = q.cards.map(x => { const e = el(`<div class="card" role="button" tabindex="0" aria-pressed="false"></div>`); e.innerHTML = `<span>${x.t}</span>`; return Object.assign(e, { x, fixed: false }); }); deck.append(...cards); box.append(w);
      const at = e => { const b = e.closest(".bin"); return b ? +b.dataset.b : -1; }, hold = e => { held?.setAttribute("aria-pressed", false); held?.classList.remove("held"); held = e; e?.classList.add("held"); e?.setAttribute("aria-pressed", true); bins.forEach(b => b.classList.toggle("over", !!e && !(one && b.querySelector(".card")?.fixed))); };
      const put = (e, b) => { if (e.fixed || over) return; if (b) { const there = one && b.querySelector(".card"); if (there === e) return hold(null); if (there) { if (there.fixed) return; deck.append(there); } b.querySelector(".drop").append(e); } else deck.append(e); hold(null); MC.sound.snap(); };
      cards.forEach((e, i) => {
        let from = null, fly = null; const under = ev => document.elementsFromPoint(ev.clientX, ev.clientY).find(t => t.classList?.contains("bin") && w.contains(t));
        const drop = ev => { if (!from) return; const moved = !!fly, b = moved && under(ev); from = null; fly?.remove(); fly = null; e.style.opacity = ""; bins.forEach(t => t.classList.remove("glow")); if (moved) { if (b) put(e, b); else if (at(e) >= 0) put(e, null); } else if (held && held !== e && at(e) >= 0) put(held, e.closest(".bin")); else hold(held === e ? null : e); };
        e.addEventListener("pointerdown", ev => { if (e.fixed || over || ev.button > 0) return; ev.stopPropagation(); from = [ev.clientX, ev.clientY]; try { e.setPointerCapture(ev.pointerId); } catch {} MC.sound.touch(i); });
        e.addEventListener("pointermove", ev => { if (!from) return; if (!fly && Math.hypot(ev.clientX - from[0], ev.clientY - from[1]) > 7) { const r = e.getBoundingClientRect(); hold(null); fly = e.cloneNode(true); fly.classList.add("fly"); fly.style.width = r.width + "px"; fly.gap = [from[0] - r.left, from[1] - r.top]; document.body.append(fly); e.style.opacity = .35; } if (fly) { fly.style.left = ev.clientX - fly.gap[0] + "px"; fly.style.top = ev.clientY - fly.gap[1] + "px"; const b = under(ev); bins.forEach(t => t.classList.toggle("glow", t === b)); } });
        e.addEventListener("pointerup", drop); e.addEventListener("pointercancel", ev => { fly?.remove(); fly = null; from = null; e.style.opacity = ""; void ev; }); e.addEventListener("click", ev => ev.stopPropagation());
        e.addEventListener("keydown", ev => { if (ev.key !== "Enter" && ev.key !== " " || e.fixed || over) return; ev.preventDefault(); ev.stopPropagation(); if (held && held !== e && at(e) >= 0) put(held, e.closest(".bin")); else hold(held === e ? null : e); });
      });
      bins.forEach(b => { b.onclick = () => held && put(held, b); b.onkeydown = ev => { if (ev.target === b && (ev.key === "Enter" || ev.key === " ") && held) { ev.preventDefault(); ev.stopPropagation(); put(held, b); } }; }); deck.onclick = () => held && at(held) >= 0 && put(held, null);
      const fix = e => { e.fixed = true; e.classList.add("fits"); e.setAttribute("tabindex", -1); }, all = () => cards.map(e => `${plain(e.x.t)} → ${plain(String(q.bins[at(e)]))}`).join("; ");
      return {
        check() {
          const left = cards.filter(e => at(e) < 0).length; if (left) return c.ask(left === cards.length ? "Drag the cards into place, or tap a card and then tap a place." : left === 1 ? "One card is still waiting. Put it somewhere." : `${left} cards are still waiting. Put every card somewhere first.`);
          const bad = cards.filter(e => at(e) !== e.x.to), ok = cards.length - bad.length, given = all(); hold(null); cards.filter(e => !bad.includes(e)).forEach(fix); if (!bad.length) return c.right(given);
          const b = bad[0], was = at(b), why = q.kind === "order" ? `${b.x.why} Look at “${plain(b.x.t)}” again: it does not go in place ${was + 1}.` : `<b>${b.x.t}</b> does not go with ${q.kind === "sort" ? `“${q.bins[was]}”` : `<b>${q.bins[was]}</b>`}. ${b.x.why}`; bad.forEach(e => { deck.append(e); e.classList.add("back-in"); setTimeout(() => e.classList.remove("back-in"), 1400); });
          c.wrong({ given, good: ok ? `${ok} of ${cards.length} ${ok > 1 ? "are" : "is"} in the right place, so ${ok > 1 ? "they stay" : "it stays"}.` : "", why, next: bad.length > 1 ? `Try the other ${bad.length} again.` : "Try that one again.", pic: false, vs: [] });
        },
        clue() { const e = cards.find(x => !x.fixed && at(x) !== x.x.to) || cards.find(x => !x.fixed); if (!e) return ""; const b = bins[e.x.to], there = one && b.querySelector(".card"); if (there && there !== e) deck.append(there); b.querySelector(".drop").append(e); fix(e); b.classList.add("glow"); setTimeout(() => b.classList.remove("glow"), 2200); return "I put one card in the right place for you."; },
        end() { over = true; hold(null); cards.forEach(fix); },
      };
    },
  };
  KINDS.sort = KINDS.match = KINDS.order = KINDS.places;

  MC.run = (q, ui) => {
    const steps = q.kind === "steps", build = q.kind === "build", t0 = performance.now(), given = [], notes = []; let miss = 0, hints = 0, at = 0, lv = 0, over = false, h, toy, demo = false;
    const now = () => steps ? q.parts[at] : q, box = el(`<div class="q"><p class="problem ${q.long || plain(q.ask).length > 46 ? "long" : ""}">${q.ask}</p>${q.vis ? `<div class="vis">${q.vis}</div>` : ""}<ul class="done-steps" hidden></ul><div class="here"></div><div class="seen" hidden></div></div>`), here = box.querySelector(".here"), seen = box.querySelector(".seen"), done = box.querySelector(".done-steps");
    const slot = el(`<div class="padslot"></div>`), acts = el(`<div class="row"><button type="button" class="btn quiet hint"></button><button type="button" class="btn go check">Check</button></div>`), more = el(`<div class="rule-card" hidden><h3>The worked steps</h3><ol class="work">${(q.work || []).map(x => `<li><span>${x}</span></li>`).join("")}</ol></div>`), hb = acts.querySelector(".hint"), cb = acts.querySelector(".check");
    const view = (...vs) => { if (!q.see) return false; let s = ""; try { s = q.see(...vs); } catch {} if (!s || /NaN|undefined/.test(s)) return false; seen.innerHTML = s; seen.hidden = false; const top = seen.offsetTop + seen.offsetHeight - box.clientHeight; if (box.scrollHeight > box.clientHeight + 4) box.scrollTo({ top, behavior: MC.calm() ? "auto" : "smooth" }); return true; }, label = () => { hb.textContent = HINT[lv] || ""; hb.hidden = lv > 2; };
    const c = {
      grade: ui.grade, pad: e => slot.replaceChildren(e), check: () => over || h.check?.(), ask: t => ui.tell(MC.note("", t), { mood: "talk" }),
      right(g, vs) {
        if (over) return; given.push(g); if (steps && at < q.parts.length - 1) { h.end(); done.hidden = false; const p = now(); done.append(el(`<li>${p.ask} <b>${MC.answer(p)}</b></li>`)); at++; lv = 0; MC.sound.right(); seen.hidden = true; ui.tell(MC.note(pick(YES), "", `Now step ${at + 1} of ${q.parts.length}.`), { mood: "happy", cls: "good" }); return show(); }
        over = true; h.end(); slot.replaceChildren(); const first = !miss && !hints; if (!seen.hidden && vs && !steps) view(...vs); else seen.hidden = true; if (toy) { toy.cfg.blind = toy.cfg.hide = false; toy.aim(q.goal, false); toy.lock(true); }
        const line = q.kind === "goof" ? q.why : q.end || q.work?.at(-1) || ""; ui.tell(MC.note(first ? "First try!" : pick(YES), line), { mood: first ? "cheer" : "happy", cls: "good" }); const r = { kind: q.kind, ask: plain(q.ask + (q.vis ? " " + q.vis : "")).slice(0, 400), tries: miss + 1, hints, secs: Math.min(600, Math.round((performance.now() - t0) / 1000)), given: given.slice(-8).map(x => String(x).slice(0, 240)), notes, right: plain(MC.answer(q)).slice(0, 400), work: (q.work || []).map(plain) };
        ui.right?.(r, first); const b = el(`<button type="button" class="btn go">${typeof ui.next === "function" ? ui.next() : ui.next || "Next"}</button>`); acts.replaceChildren(b); more.hidden = true; b.onclick = () => { b.disabled = true; ui.done(r, first); }; b.focus({ preventScroll: true }); if (innerWidth <= 860) b.scrollIntoView({ block: "nearest" });
      },
      wrong(w) {
        if (over) return; miss++; given.push(w.given); const why = w.why || ""; if (notes.length < 6) notes.push(plain(`${why} ${build ? w.next || "" : ""}`).slice(0, 260)); MC.sound.miss(); const p = now(), nudge = p.hint || q.hint, stuck = miss > 2 && lv < 3 ? `Stuck? “${HINT[lv]}” can help.` : "", next = stuck || w.next || (nudge && miss < 3 ? `Try this: ${nudge[0].toLowerCase() === nudge[0] ? nudge : nudge}` : "Try again. You have as many tries as you like.");
        ui.tell(MC.note(w.good, why, next), { mood: "oops", cls: "oops" }); if (w.pic !== false && !build) view(...(steps && at !== (q.seeAt ?? q.parts.length - 1) ? [] : w.vs || []));
      },
    };
    const hint = async () => {
      if (over || lv > 2 || demo) return; hints++; lv++; const p = now(); MC.sound.touch(lv + 3);
      if (lv === 1) ui.tell(MC.note("", p.hint || q.hint || toy?.tip().next || "Start with the part you are sure about."), { mood: "think" });
      if (lv === 2) { let extra = h.clue?.() || ""; const pic = view(); if (toy) { toy.cfg.blind = toy.cfg.hide = false; toy.cfg.ghost = true; toy.aim(q.goal, false); const t = toy.tip(); toy.mark({ miss: t.miss }); extra = [t.good, t.next].filter(Boolean).join(" "); } ui.tell(MC.note("", extra || "Look at the picture. What does it tell you?", extra && pic ? "The picture below can help too." : toy ? "The picture now shows a bit more." : ""), { mood: "think" }); }
      if (lv === 3) { more.hidden = !q.work?.length; ui.tell(MC.note("", toy ? "Watch how it is done. Then it is your turn." : "Here is every step. Read it, and then put the answer in yourself."), { mood: "talk" }); if (toy) { demo = true; label(); const was = toy.get(); toy.lock(true); await toy.to(toy.solution(), 1300); await MC.wait(1700); toy.stop(); toy.lock(false); toy.put(was, { from: "show" }); toy.put(was, { from: "show" }); demo = false; ui.tell(MC.note("", "Now you do it."), { mood: "happy" }); } else if (innerWidth <= 860) more.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      label();
    };
    const show = () => { const p = now(); label(); here.replaceChildren(); slot.replaceChildren(); if (steps) here.append(el(`<p class="problem long">${p.ask}</p>`)); h = KINDS[p.kind](p, here, c); cb.hidden = !h.check; if (steps && box.scrollHeight > box.clientHeight + 4) box.scrollTo({ top: box.scrollHeight }); };
    if (build) {
      toy = MC.toy(q.toy, { cfg: q.cfg, state: q.state, goal: q.goal, blind: q.blind, say: (t, mood) => ui.tell(MC.note("", t), { mood }) }); ui.stage.append(toy.board); ui.ctrl.append(toy.panel); label(); const what = () => plain(toy.panel.querySelector(".read").innerHTML) || Object.entries(toy.get()).map(([k, v]) => `${k} = ${n(+(+v).toFixed(2))}`).join(", ");
      h = { check() { if (demo) return; if (Math.abs(toy.off(q.goal)) < 1e-9) return c.right(what()); const t = toy.tip(); toy.mark({ miss: t.miss || [] }); c.wrong({ given: what(), good: t.good, why: "", next: t.next }); }, end() {} };
    } else { ui.stage.append(box); show(); }
    hb.onclick = hint; cb.onclick = () => c.check(); ui.ctrl.append(slot, acts, more); if (build && !q.work?.length) more.hidden = true;
    return MC.cur = { q, toy, part: now, over: () => over, stop: () => { over = true; toy?.stop(); } };
  };
})();
