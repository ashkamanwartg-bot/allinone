/* Ink World — the screens: home, film, level, map, places, practice, bosses, word bank, spelling, journal, report. */
(function () {
  'use strict';
  const I = window.INK, A = window.InkAudio, P = window.InkPlay, Art = window.InkArt, M = window.Blot, LABS = window.InkLabs, { el, esc, fmt, bare } = P;
  const $ = (s, r = document) => r.querySelector(s), app = $('#app'), home = $('#home'), KEY = 'ink-world', calm = matchMedia('(prefers-reduced-motion:reduce)');
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, SPK = ic('<path d="M4 9.5h4l5-4v13l-5-4H4zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>');
  const wait = ms => new Promise(k => setTimeout(k, ms)), any = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- progress, kept on this device ---------- */
  const fresh = () => ({ v: 1, name: '', level: 0, film: false, ink: 0, place: {}, step: null, words: {}, log: [], miss: [], writing: {}, rounds: {}, boss: {}, days: { last: '', count: 0, shield: 1, now: '', n: 0 } });
  let stored = true, S = fresh(); try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { stored = false; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { stored = false; } $('#ink').textContent = S.ink; };
  const day = (d = 0) => { const t = new Date(); t.setDate(t.getDate() + d); return t.toLocaleDateString('en-CA'); };
  /* a day counts once five questions are answered. A shield saves the streak if one day is missed */
  function markDay() { const D = S.days, t = day(); if (D.now !== t) { D.now = t; D.n = 0; } if (++D.n !== 5) return; if (D.last === day(-1)) D.count++; else if (D.last === day(-2) && D.shield > 0) { D.shield--; D.count++; } else if (D.last !== t) D.count = 1; D.last = t; if (D.count % 5 === 0) D.shield = Math.min(2, D.shield + 1); }
  const streak = () => [day(), day(-1)].includes(S.days.last) || (S.days.last === day(-2) && S.days.shield) ? S.days.count : 0;
  const level = () => S.level || 1, LV = k => I.LEVELS.find(l => l.id === k), nth = n => I.PLACES.find(p => p.n === n), distOf = id => I.DISTRICTS.find(d => d.places.includes(id));

  /* ---------- the bar at the top ---------- */
  const bar = (title, k = null) => { $('#where').textContent = title; const p = $('.prog'); if (k === null) p.dataset.off = 1; else { delete p.dataset.off; p.firstElementChild.style.width = Math.round(k * 100) + '%'; p.setAttribute('aria-valuenow', Math.round(k * 100)); } document.title = title === 'Ink World' ? home.dataset.title : `${title} | Ink World`; };
  const go = h => { if (location.hash === h) route(); else location.hash = h; };

  /* ---------- the stage: picture on one side, Blot on the other ---------- */
  function stage(o) {
    const n = nth(o.n || 1), root = el(`<div class="stage ${o.cls || ''}" style="--c:${n.color}"><div class="playarea"><div class="layer"></div></div><div class="side"><div class="say"><div class="bubble"><p class="prompt"></p></div><div class="under"><button class="hear" aria-label="Hear it again">${SPK}</button></div></div><div class="panelb"><div class="goal" hidden></div><div role="status"><div class="fb" hidden></div></div><div class="acts"></div></div></div></div>`);
    const x = { root, layer: $('.layer', root), play: $('.playarea', root), who: o.boss ? M.rubout() : M.blot(), last: '' }, fb = $('.fb', root); $('.under', root).prepend(x.who);
    x.setWorld = (k, ink) => { x.world && x.world.remove(); x.world = Art.world(k, ink); x.play.prepend(x.world); }; x.setWorld(o.n || 1, o.ink === undefined ? 12 : o.ink); app.replaceChildren(root); app.scrollTop = 0;
    x.alive = () => root.isConnected;
    const voice = (t, mood) => { x.who.mood('talk'); A.speak(t, false, () => x.alive() && x.who.mood(mood || 'happy')); };
    x.prompt = (md, line, mood) => { $('.prompt', root).innerHTML = fmt(md); x.last = md + (line ? ' ... ' + line.replace('{}', '_____') : ''); fb.hidden = true; voice(x.last, mood); };
    $('.hear', root).onclick = () => { A.tap(4); x.who.mood('talk'); A.speak(x.last, true, () => x.who.mood('happy')); };
    x.tell = (kind, md, o2 = {}) => { fb.hidden = false; fb.className = 'fb ' + kind; fb.innerHTML = (md ? `<p>${fmt(md)}</p>` : '') + (o2.steps && o2.steps.length ? `<ol>${o2.steps.map(s => `<li>${fmt(s)}</li>`).join('')}</ol>` : ''); fb.style.animation = 'none'; void fb.offsetWidth; fb.style.animation = ''; if (!o2.quiet) voice(o2.say || md, kind === 'good' ? 'happy' : 'think'); if (kind === 'good') x.who.mood('wow', 1300); fb.scrollIntoView({ block: 'nearest' }); };
    x.acts = list => { const box = $('.acts', root); box.innerHTML = ''; return list.filter(Boolean).map(a => { const b = el(`<button class="btn ${a.go ? 'go big' : ''} ${a.lite ? 'lite' : ''}">${a.t}</button>`); b.disabled = !!a.off; b.onclick = () => { A.tap(a.go ? 5 : 2); a.f(b); }; box.append(b); if (a.focus) b.focus({ preventScroll: true }); return b; }); };
    x.boom = t => { const p = el(`<div class="pow" aria-hidden="true">${t}</div>`); x.play.append(p); setTimeout(() => p.remove(), 1200); };
    x.next = (t = 'Next', more = []) => new Promise(k => x.acts([{ t, go: true, focus: true, f: () => k(true) }, ...more.map(m => ({ ...m, f: () => m.f ? m.f() : k(m.v) }))]));
    x.clear = cls => { x.layer.innerHTML = ''; $('.goal', root).hidden = true; fb.hidden = true; root.classList.toggle('lab', cls === 'lab'); };
    return x;
  }
  /* ink drops fly from the answer to the counter */
  function drops(from, n) {
    const to = $('.drops').getBoundingClientRect(), a = from.getBoundingClientRect(); $('.drops').classList.remove('bump'); void $('.drops').offsetWidth; $('.drops').classList.add('bump'); if (calm.matches) return;
    for (let i = 0; i < 6 + n * 4; i++) { const b = el('<i class="bit"></i>'), x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, an = Math.random() * 6.3, d = 70 + Math.random() * 130, fly = i < n; b.style.cssText = `left:0;top:0;background:${['#5B3DF5', '#FFC21A', '#F4486B', '#23B5E8', '#38B86B'][i % 5]}`; document.body.append(b); const mid = `translate(${x0 + Math.cos(an) * d}px,${y0 + Math.sin(an) * d}px) rotate(${an * 90}deg)`;
      b.animate([{ transform: `translate(${x0}px,${y0}px) scale(.3)` }, { transform: mid, offset: .45, easing: 'ease-in' }, fly ? { transform: `translate(${to.left + 8}px,${to.top + 8}px) scale(.8)` } : { transform: `translate(${x0 + Math.cos(an) * d * 1.2}px,${innerHeight + 40}px) rotate(${an * 200}deg)` }], { duration: 850 + Math.random() * 350, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => b.remove(); }
  }
  const iris = () => { if (!calm.matches && app.animate) app.animate({ clipPath: ['circle(0% at 50% 50%)', 'circle(100% at 50% 50%)'] }, { duration: 520, easing: 'cubic-bezier(.3,.8,.4,1)' }); };

  /* ---------- asking one question ---------- */
  const YES = ['Yes!', 'Spot on!', 'You got it!', 'Splat! Right!', 'Exactly!', 'Brilliant thinking!'], POW = ['SPLAT!', 'ZAP!', 'POP!', 'BOOM!', 'INK-REDIBLE!', 'WHAM!'];
  const OW = ['Ow! Who gave you that much ink?', 'No! I had just rubbed that one out!', 'Hey! That tickles!', 'My crumbs! My beautiful crumbs!', 'You are getting on my edges!', 'Stop knowing things!'], HA = ['Rub-a-dub! Not that one.', 'Hee hee! One more for my crumbs.', 'Smudgy! Look again, if you dare.'];
  let run = 0, cur = null;
  const wrongText = (q, v) => q.kind === 'sort' ? q.items.map((it, i) => v[i] !== it.b ? `${it.t} → ${q.bins[v[i]] || '?'}` : '').filter(Boolean).join(', ') : q.kind === 'match' ? q.pairs.filter(([a, b]) => v[a] && v[a] !== b).map(([a]) => `${a} = ${v[a]}`).join('; ') : Array.isArray(v) ? v.join(q.kind === 'build' ? q.sep || '' : ', ') : String(v);
  function ask(x, q, o = {}) {
    return new Promise(done => {
      const t0 = performance.now(), auto = o.phase === 'together' ? 1 : 0, instant = q.kind === 'choice' || (q.kind === 'spot' && q.answer.length === 1), wrong = []; let tries = 0, hints = auto && q.hints.length ? 1 : 0, over = false, value = null, full = false, check = null;
      cur = q; x.clear(); x.prompt(q.prompt, q.line);
      const piece = P.KIND[q.kind](q, x.layer, { change(v, c) { value = v; full = c; if (check) check.disabled = !c; }, answer(v) { if (!over) { value = v; mark(); } } });
      const buttons = () => { const canHint = hints < q.hints.length && (o.phase !== 'own' || tries > 0), b = x.acts([!instant && { t: 'Check', go: true, off: !full, f: mark }, canHint && { t: 'Hint', f: hint }, (hints >= q.hints.length || tries > 1) && !canHint && (tries > 0 || !auto) && { t: 'Show me how', f: show }]); check = instant ? null : b[0]; };
      const hint = () => { const h = q.hints[hints++]; if (q.kind === 'spell' && hints === 2 && piece.vowels) piece.vowels(); x.tell('hint', h); A.note(9, .5); buttons(); };
      function mark() {
        if (over || !full && !instant) return; tries++; if (I.judge(q, value)) { finish(true); return; }
        wrong.push(wrongText(q, value)); const v = value, msg = piece.wrong(v) || (q.why ? q.why(v) : 'Not yet. Look at it once more.'); A.soft(); run = 0; x.tell('tip', o.boss ? `${any(HA)} ${msg}` : msg); if (o.boss) x.who.mood('wow', 1200); buttons();
      }
      const show = () => finish(false);
      function finish(right) {
        over = true; const used = hints - auto * (q.hints.length ? 1 : 0), ok = right && tries === 1 && used <= 0, got = !right ? 1 : ok ? 3 : tries <= 2 && used <= 1 ? 2 : 1; piece.reveal();
        const e = { id: q.id, seed: q.seed, ok, tries, hints: Math.max(0, used), ms: Math.round(performance.now() - t0), wrong, tag: ok ? '' : q.tag, where: o.where || 'place', at: Date.now() }; if (!right) e.shown = true;
        if (o.where !== 'check') { S.log.push(e); if (S.log.length > 3000) S.log.splice(0, S.log.length - 3000); S.ink += got; markDay(); if (q.word) { const w = S.words[q.word] = S.words[q.word] || { ok: 0, no: 0 }; ok ? w.ok++ : w.no++; } S.miss = S.miss.filter(m => m.id !== q.id); if (!ok) S.miss.push({ id: q.id, seed: q.seed }); if (S.miss.length > 60) S.miss.shift(); }
        run = ok ? run + 1 : 0; save(); drops(x.layer.querySelector('.yes') || x.layer, got);
        if (right) { A.good(run); A.splat(); x.boom(run && run % 5 === 0 ? `${run} IN A ROW!` : any(POW)); } else A.chord([2, 4, 6]);
        x.tell(right ? 'good' : 'hint', right ? (o.boss ? any(OW) : any(YES)) : 'Here is how it works.', { steps: q.steps, say: (right ? any(YES) + ' ' : '') + (q.steps[0] || '') }); if (o.boss && right) x.who.mood('worry', 1600);
        const res = { ok, right, got, used }; o.after && o.after(res);
        x.acts([{ t: o.last ? 'Finish' : 'Next', go: true, focus: true, f: () => { A.hush(); done(res); } }, right && run && run % 5 === 0 && { t: 'Jam break', f: jam }]);
      }
      if (auto && q.hints.length) x.tell('hint', q.hints[0], { quiet: true }); buttons();
    });
  }
  /* a whole set of questions; o.from lets a student carry on where they stopped */
  async function runSet(x, set, o) {
    const got = o.got || [];
    for (let i = got.length; i < set.length; i++) { const q = I.get(set[i].id, set[i].seed); if (!q) { got.push({ ok: false, got: 0 }); continue; } o.before && o.before(i, q); const r = await ask(x, q, { ...o.each(i, q), where: o.where, last: i === set.length - 1, after: z => { got.push({ ok: z.ok, got: z.got }); o.after && o.after(i, z, got); } }); if (o.stop && o.stop(i, r)) break; }
    return got;
  }

  /* ---------- a place, from the comic opening to the finish ---------- */
  const STEPS = ['hook', 'lab', 'predict', 'rule', 'words', 'q', 'write', 'end'], UNITS = { hook: 0, lab: 1, predict: 2, rule: 3, words: 4, q: 5, write: 15, end: 16 };
  async function placeFlow(id) {
    const n = I.place(id); if (!n) { go('#/map'); return; } A.scene(n.sound); iris();
    const L = level(), had = S.place[id] || { visits: 0 }, back = S.step && S.step.id === id && S.step.level === L ? S.step : null, visit = back ? back.visit : had.visits + 1; let at = back ? STEPS.indexOf(back.at) : 0; if (at < 0 || STEPS[at] === 'end') at = 0; const got = back && back.got || [];
    const x = stage({ n: n.n, ink: at > 4 ? 2 + got.length : at > 1 ? 1 : 0 }), keep = (s, extra) => { S.step = { id, level: L, visit, at: s, got, ...extra }; save(); bar(n.name, (UNITS[s] + (s === 'q' ? got.length : 0)) / 16); };
    for (; at < STEPS.length; at++) { const s = STEPS[at]; keep(s); x.clear(s === 'lab' ? 'lab' : ''); await FLOW[s](x, n, { L, visit, got, keep }); if (!x.alive()) return; }
  }
  const FLOW = {
    async hook(x, n) { for (let i = 0; i < n.hook.length; i++) { const [t, mood] = n.hook[i]; if (!i) x.layer.innerHTML = `<div class="rulebox"><p class="tagline">${n.name}</p><p class="lab-big small">${n.topic}</p></div>`; else x.layer.innerHTML = ''; x.prompt(t, '', mood); x.who.mood(mood); A.note(4 + i * 2); await x.next(i === n.hook.length - 1 ? 'Try it' : 'Next'); } },
    lab(x, n) {
      return new Promise(k => { const view = el('<div class="view"></div>'), ctl = el('<div class="ctl"></div>'), G = $('.goal', x.root); x.layer.append(view, ctl); x.prompt(n.lab); let won = false; const out = () => { A.hush(); if (n.n === 19) x.setWorld(19, 1); x.world.ink(1); k(); };
        const btn = () => x.acts([won ? { t: 'Next', go: true, f: out } : { t: 'Skip the lab', lite: true, f: out }]); btn();
        LABS[n.n]({ view, ctl, root: x.root, world: x.world, alive: x.alive, boom: x.boom, tell: (kind, t) => x.tell(kind, t), goal(v, of, label = '') { G.hidden = false; G.innerHTML = `<span aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</span><b>${v > of ? v : `${v} of ${of}`} ${label}</b>`; if (v >= of && !won) { won = true; x.world.ink(1); x.boom('GOT IT!'); A.win(); x.who.mood('dance', 2400); drops(view, 0); btn(); } } }); });
    },
    async predict(x, n) {
      const p = n.predict, o = I.Rng(n.id + 'p').shuffle(p.o); x.prompt(p.p, '', 'think');
      await new Promise(k => { const piece = P.KIND.choice({ options: o, answer: p.o[0] }, x.layer, { change() { }, answer(v) { const yes = v === p.o[0]; piece.reveal(); A[yes ? 'good' : 'chord'](yes ? 0 : [2, 4, 6]); if (yes) x.boom('YES!'); x.tell(yes ? 'good' : 'tip', yes ? p.yes : p.no); x.next('Show me the rule').then(k); } }); x.acts([]); });
    },
    async rule(x, n) {
      const R = n.rule, all = [[R.title, null], ...R.steps];
      for (let i = 0; i < all.length; i++) { const [t, ex] = all[i]; x.layer.innerHTML = `<div class="rulebox"><div class="rulebig popin">${ex === null ? fmt(t) : fmt(ex)}</div><div class="dotsrow" aria-hidden="true">${all.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div></div>`; x.prompt(ex === null ? 'You worked it out. Here is the big idea:' : t, ex === null ? t : ex); A.chord([i, i + 2, i + 4]); if (i === all.length - 1 && n.fact) x.tell('hint', `**Did you know?** ${n.fact}`, { quiet: true }); await x.next(i === all.length - 1 ? 'Meet the words' : 'Next', i ? [{ t: 'Back', v: 'back' }] : []).then(v => { if (v === 'back') i -= 2; }); }
    },
    async words(x, n, o) {
      const list = n.byTier(o.L), seen = new Set(); x.prompt('Tap each card to hear it. These words are **smudged**, and you are going to save them.'); const g = el('<div class="cards8"></div>'); x.layer.append(g);
      list.forEach((w, i) => { const b = wordCard(w, i); b.addEventListener('click', () => { seen.add(i); if (seen.size === list.length) { x.boom('ALL HEARD!'); x.who.mood('dance', 1800); A.win(); } }); g.append(b); }); await x.next('Start the questions'); x.world.ink(2);
    },
    async q(x, n, o) {
      const set = I.placeSet(n.id, o.L, o.visit), phase = i => i < 3 ? 'together' : i < 7 ? 'hints' : 'own', names = { together: 'Together', hints: 'With hints', own: 'On your own' }; if (o.got.length >= set.length) return;
      await runSet(x, set, { where: 'place', got: o.got, each: i => ({ phase: phase(i) }), before: i => { o.keep('q'); $('#where').textContent = `${names[phase(i)]} · ${i + 1} of ${set.length}`; }, after: (i, r) => { x.world.ink(Math.min(11, 3 + i)); o.keep('q'); } });
    },
    async write(x, n, o) {
      x.prompt(`**${n.make.title}.** ${n.make.prompt}`); const was = S.writing[n.id], ta = el(`<textarea aria-label="${esc(n.make.title)}" spellcheck="true"></textarea>`), use = n.byTier(o.L).slice(0, 6), row = el('<div class="wchips" aria-label="Words to use"></div>'); ta.value = was ? was.text : n.make.starter; x.layer.append(el('<p class="tagline">Your turn to write</p>'), ta, row); use.forEach(w => { const b = el(`<button class="chip">${esc(w.w)}</button>`); b.onclick = () => { ta.setRangeText(w.w + ' ', ta.selectionStart, ta.selectionEnd, 'end'); A.tap(4); ta.focus(); mark(); }; row.append(b); });
      const mark = () => [...row.children].forEach((b, i) => b.classList.toggle('yes', ta.value.toLowerCase().includes(use[i].w.toLowerCase()))); ta.oninput = mark; mark(); const v = await x.next('Save it', [{ t: 'Skip for now', v: 'skip', lite: true }]); if (v !== 'skip' && ta.value.trim() && ta.value.trim() !== n.make.starter.trim()) { S.writing[n.id] = { text: ta.value.trim(), title: n.make.title, level: o.L, at: Date.now() }; S.ink += 3; save(); drops(ta, 3); }
    },
    async end(x, n, o) {
      const ok = o.got.filter(g => g.ok).length, was = S.place[n.id] || { visits: 0, best: 0 }; S.place[n.id] = { visits: was.visits + 1, best: Math.max(was.best || 0, ok), last: ok, level: o.L, at: Date.now() }; S.step = null; save(); bar(n.name, 1); x.world.ink(12); A.win(); x.boom('RE-INKED!'); drops(x.layer, 6); const to = nextStop(n.id), smudged = o.got.length - ok;
      x.layer.innerHTML = `<div class="rulebox"><div class="rulebig popin"><b>${ok}</b> of ${o.got.length} right first time</div></div>`; x.prompt(`**${n.name}** is back in full colour! ${ok >= 8 ? 'Rubout is furious.' : ok >= 5 ? 'Solid work, word-saver.' : 'You stuck with it, and that is how words stay.'}`); x.who.mood('dance', 6000);
      x.tell('hint', ok >= 9 && o.L < 3 ? `That looked easy for you. Try this place again as a **${LV(o.L + 1).name}**.` : ok <= 4 ? 'A short **practice round** here will make these words stick.' : smudged ? `${smudged} smudged ${smudged === 1 ? 'question is' : 'questions are'} waiting in your **Smudge list**.` : 'Nothing smudged at all. Perfect!', { quiet: true });
      x.acts([{ t: to.t, go: true, focus: true, f: () => go(to.h) }, { t: 'Practise more', f: () => go(`#/practice/${n.id}/${o.L}`) }, ok >= 9 && o.L < 3 && { t: `Play as ${LV(o.L + 1).name}`, f: () => { S.level = o.L + 1; save(); go('#/place/' + n.id); } }, { t: 'Map', lite: true, f: () => go('#/map') }]); await new Promise(() => { });
    }
  };
  /* what comes next: the next place, the boss when a district is finished, then the next district */
  function nextStop(id) { const d = distOf(id), left = d.places.find(p => !S.place[p]); if (left) return { t: `Next: ${I.place(left).name}`, h: '#/place/' + left }; if (!S.boss[d.id]) return { t: 'Face Rubout', h: '#/boss/' + d.id }; return firstOpen(); }
  function firstOpen() { if (S.step) return { t: `Continue: ${I.place(S.step.id).name}`, h: '#/place/' + S.step.id }; for (const d of I.DISTRICTS) { const p = d.places.find(k => !S.place[k]); if (p) return { t: `${Object.keys(S.place).length ? 'Next' : 'Start'}: ${I.place(p).name}`, h: '#/place/' + p }; if (!S.boss[d.id]) return { t: `Face Rubout in ${d.name}`, h: '#/boss/' + d.id }; } return S.boss.city ? { t: 'Mixed practice', h: '#/practice/all/' + level() } : { t: 'The last battle', h: '#/boss/city' }; }
  function wordCard(w, i) { const b = el(`<button class="wc ${S.words[w.id] && S.words[w.id].ok > 1 ? 'seen' : ''}"><strong>${esc(w.w)}</strong><span>${esc(w.mean)}</span></button>`); b.onclick = () => { b.classList.add('seen'); A.note(2 + i % 9, .6); A.speak(`${w.w}. ${w.mean}.`, true); }; return b; }

  /* ---------- practice, smudge list, bosses ---------- */
  async function practiceRun(pid, tier) {
    const all = pid === 'all', n = all ? null : I.place(pid), key = `${pid}|${tier}`, round = (S.rounds[key] || 0) + 1, set = I.practiceSet(all ? null : pid, tier, round), first = I.get(set[0].id, set[0].seed), x = stage({ n: n ? n.n : I.place(first.place).n, ink: 0 }); A.scene(n ? n.sound : nth(15).sound); iris(); const T = ['', 'Easy', 'Medium', 'Hard'][tier]; let now = x.world && (n ? n.n : I.place(first.place).n);
    const got = await runSet(x, set, { where: 'practice', each: () => ({ phase: tier === 3 ? 'own' : 'hints' }), before: (i, q) => { bar(`${T} practice · ${i + 1} of ${set.length}`, i / set.length); const m = I.place(q.place).n; if (all && m !== now) { now = m; x.setWorld(m, i); x.root.style.setProperty('--c', nth(m).color); } }, after: i => x.world.ink(i + 1) });
    S.rounds[key] = round; save(); const ok = got.filter(g => g.ok).length; result(x, ok, got.length, ok >= 10 ? 'Those words are stuck to you like ink!' : ok >= 6 ? 'Strong round. Keep the pen moving.' : 'Good effort. Every try makes the word darker on the page.', [{ t: `Round ${round + 1}`, go: ok < 10 || tier === 3, f: () => practiceRun(pid, tier) }, tier < 3 && { t: `Try ${['', 'Medium', 'Hard'][tier]}`, go: ok >= 10, f: () => go(`#/practice/${pid}/${tier + 1}`) }, { t: 'Choose another', f: () => go('#/practice') }, { t: 'Map', lite: true, f: () => go('#/map') }]);
  }
  function result(x, ok, of, line, acts) { bar('Finished', 1); x.clear(); x.world.ink(12); A.win(); x.boom(ok === of ? 'PERFECT!' : 'DONE!'); drops(x.layer, 4); x.layer.innerHTML = `<div class="rulebox"><div class="rulebig popin"><b>${ok}</b> of ${of} right first time</div></div>`; x.prompt(line); x.who.mood('dance', 5000); x.acts(acts); }
  async function reviewRun() {
    const set = S.miss.slice(-10).reverse().map(m => ({ id: m.id, seed: m.seed + 'r' })); if (!set.length) { go('#/map'); return; } const x = stage({ n: I.place(I.get(set[0].id, 0).place).n, ink: 2 }); A.scene(nth(10).sound); iris();
    const got = await runSet(x, set, { where: 'review', each: () => ({ phase: 'hints' }), before: (i, q) => { bar(`Smudge list · ${i + 1} of ${set.length}`, i / set.length); x.setWorld(I.place(q.place).n, 2 + i); x.root.style.setProperty('--c', I.place(q.place).color); }, after: i => x.world.ink(i + 3) }), ok = got.filter(g => g.ok).length, to = firstOpen();
    result(x, ok, got.length, S.miss.length ? `${S.miss.length} still smudged. They get clearer each time you meet them.` : 'Your smudge list is empty!', [{ t: to.t, go: true, f: () => go(to.h) }, S.miss.length && { t: 'Another round', f: reviewRun }, { t: 'Map', lite: true, f: () => go('#/map') }]);
  }
  async function bossRun(did) {
    const d = I.DISTRICTS.find(q => q.id === did), city = did === 'city'; if (!d && !city) { go('#/map'); return; } const name = city ? 'The Last Battle' : `Rubout in ${d.name}`, L = level(), key = 'boss' + did, round = (S.rounds[key] || 0) + 1, set = I.bossSet(did, L, round), first = I.place(I.get(set[0].id, 0).place).n, x = stage({ n: first, ink: 0, boss: true, cls: 'boss' }); let hp = 1, now = first; A.scene({ ...nth(first).sound, bpm: city ? 124 : 112, beat: 'four', root: 57, scale: [0, 3, 5, 7, 10], chords: [[0, 3, 7, 10], [8, 12, 15, 19], [5, 8, 12, 15], [7, 10, 14, 17]] }); iris(); bar(name, 0);
    x.layer.innerHTML = `<div class="rulebox"><p class="tagline">${name}</p></div>`; x.prompt(city ? 'So you put ALL the colour back? Fine. One last rub, and this whole city goes blank!' : `You again? I have ${set.length} words left to rub out in ${d.name}. Stop me if you can!`); x.who.mood('worry'); await x.next('Bring it on!'); S.rounds[key] = round; save();
    const G = $('.goal', x.root), draw = () => { G.hidden = false; G.innerHTML = `<div class="hp" role="img" aria-label="Rubout has ${Math.round(hp * 100)} percent of his energy left"><i style="width:${Math.max(0, hp) * 100}%"></i></div>`; };
    const got = await runSet(x, set, { where: 'boss', each: () => { setTimeout(draw); return { phase: 'own', boss: true }; }, before: (i, q) => { bar(`${name} · ${i + 1} of ${set.length}`, i / set.length); const m = I.place(q.place).n; if (m !== now) { now = m; x.setWorld(m, Math.round(i / set.length * 11)); x.root.style.setProperty('--c', nth(m).color); } }, after: (i, r) => { hp -= [0, .35, .7, 1.25][r.got] / set.length; draw(); x.world.ink(Math.round((i + 1) / set.length * 11)); } });
    const ok = got.filter(g => g.ok).length, win = hp <= .4; if (win) { S.boss[did] = { at: Date.now(), ok, of: got.length, level: L }; S.ink += 10; save(); } const to = firstOpen(); x.clear();
    result(x, ok, got.length, win ? (city ? 'All right, all right! You win. I’m… going to try being a pencil. **Ink World is yours.**' : `Curses! I’m down to a stub! ${d.name} is yours, word-saver. **For now.**`) : 'Ha! I’m still standing. But you scratched me good. **Again?**', win ? [{ t: to.t, go: true, f: () => go(to.h) }, { t: 'Battle again', f: () => bossRun(did) }, { t: 'Map', lite: true, f: () => go('#/map') }] : [{ t: 'Battle again', go: true, f: () => bossRun(did) }, { t: 'Practise first', f: () => go(`#/practice/${city ? 'all' : d.places.find(p => (S.place[p] || { last: 0 }).last < 8) || d.places[0]}/${L}`) }, { t: 'Map', lite: true, f: () => go('#/map') }]); x.who.mood(win ? 'worry' : 'dance');
  }

  /* ---------- word bank and spelling booth ---------- */
  const spellable = (n, t) => n.byTier(t).filter(w => /^[a-z]+$/i.test(w.w) && w.w.length < 15);
  const TIPS = [[/^kn/, 'The **k** is silent.'], [/^wr/, 'The **w** is silent.'], [/^ps/, 'The **p** is silent.'], [/mb$/, 'The last **b** is silent.'], [/ght/, 'The **gh** is silent.'], [/tion$/, 'The ending **-tion** says “shun”.'], [/sion$/, 'Watch the ending: **-sion**.'], [/cei/, 'After c, it is **ei**.'], [/[^c]ie/, 'Look for the **ie**.'], [/ph/, 'The letters **ph** say “f”.'], [/sc[ei]/, 'The **sc** just says “s”.'], [/que$/, 'The ending **-que** says “k”.'], [/ous$/, 'It ends in **-ous**, not “-us”.'], [/able$/, 'The ending is **-able**.'], [/ible$/, 'The ending is **-ible**.'], [/ism$/, 'It ends in **-ism**.'], [/([b-df-hj-np-tv-z])\1/, m => `There are two letters: **${m[1]}${m[1]}**.`], [/[^aeiou]e$/, 'There is a quiet **e** at the end.']];
  const tipFor = w => { for (const [re, t] of TIPS) { const m = w.toLowerCase().match(re); if (m) return typeof t === 'function' ? t(m) : t; } return `It has ${w.length} letters. Say each one as you type.`; };
  function wordsPage(pid) {
    bar('Word bank'); const n = I.place(pid) || I.place(S.step ? S.step.id : 'w1'); A.scene(n.sound); const pg = page(`<h1>Word bank</h1><div class="wchips strip" role="group" aria-label="Choose a place"></div><div class="dist"><h2>${n.name}</h2><p>${n.topic}</p></div>`); I.PLACES.forEach(p => { const b = el(`<button class="chip" aria-pressed="${p === n}">${p.name}</button>`); b.onclick = () => go('#/words/' + p.id); $('.wchips', pg).append(b); if (p === n) setTimeout(() => { const s = b.parentNode; s.scrollLeft = b.offsetLeft - s.offsetLeft - 20; }); });
    [1, 2, 3].forEach(t => { const box = el(`<section class="sheet"><div class="dist" style="margin:0"><h2>${LV(t).name} words</h2></div><div class="cards8"></div></section>`), row = el('<div class="row"></div>'); n.byTier(t).forEach((w, i) => $('.cards8', box).append(wordCard(w, i))); if (spellable(n, t).length > 3) [['guide', 'Spell with Guide'], ['hint', 'Spell with Hint'], ['master', 'Spell as Master']].forEach(([m, s], i) => { const b = el(`<button class="btn ${i ? '' : 'go'}">${s}</button>`); b.onclick = () => go(`#/spell/${n.id}/${t}/${m}`); row.append(b); }); box.append(row); pg.append(box); });
  }
  async function spellRun(pid, t, mode) {
    const n = I.place(pid), list = n ? spellable(n, t) : []; if (!list.length) { go('#/words'); return; } A.scene(n.sound); iris(); const x = stage({ n: n.n, ink: 0 }), N = { guide: 'Guide', hint: 'Hint', master: 'Master' }[mode] || 'Guide'; let ok = 0;
    for (let i = 0; i < list.length; i++) {
      const w = list[i]; bar(`Spelling · ${N} · ${i + 1} of ${list.length}`, i / list.length); const t0 = performance.now(); let slips = 0; const wrong = []; x.clear(); x.prompt(`Listen, then spell it. It means **${w.mean}**.`); x.last = `${w.w}. ${w.mean}. ${I.fill(w)}`; A.speak(`${w.w}. ${I.fill(w)}`, true); x.layer.append(P.line(w.say));
      await new Promise(k => { let full = false, val = '', btn = null, over = false;
        const end = () => { if (over) return; over = true; piece.reveal(); const first = !slips; if (first) ok++; S.log.push({ id: 'gen/spell/' + w.id, seed: 's', ok: first, tries: slips + 1, hints: mode === 'master' ? 0 : 1, ms: Math.round(performance.now() - t0), wrong, tag: first ? '' : 'Spelling slip', where: 'spelling ' + N, at: Date.now() }); if (mode !== 'guide') { const q = S.words[w.id] = S.words[w.id] || { ok: 0, no: 0 }; first ? q.ok++ : q.no++; } S.ink += first ? 2 : 1; markDay(); save(); A.good(i); x.boom(any(POW)); drops(x.layer, 2); x.world.ink(Math.round((i + 1) / list.length * 11)); x.tell('good', `**${w.w}**. ${tipFor(w.w)}`); x.acts([{ t: i === list.length - 1 ? 'Finish' : 'Next', go: true, focus: true, f: () => k() }, { t: 'Spell it aloud', f: aloud }]); };
        const chk = () => { if (!full) return; if (val.toLowerCase() === w.w.toLowerCase()) { end(); return; } slips++; wrong.push(val); A.soft(); x.tell('tip', `${piece.wrong()} ${tipFor(w.w)}`); };
        const aloud = async () => { const B = [...x.layer.querySelectorAll('.box')]; for (let j = 0; j < B.length; j++) { if (!x.alive() || !B[j].isConnected) return; B.forEach((b, m) => b.classList.toggle('cur', m === j)); A.note(3 + j % 9, .5); await Promise.race([new Promise(z => A.speak(w.w[j], true, z)), wait(1300)]); await wait(90); } B.forEach(b => b.classList.remove('cur')); if (x.alive()) A.speak(w.w, true); };
        const piece = P.speller(w.w, x.layer, { change(v, c) { val = v; full = c; if (btn) btn.disabled = !c; if (c && mode === 'guide') setTimeout(end); }, miss(a, b) { slips++; wrong.push(`${a} for ${b}`); x.tell('tip', `The next letter is **${b.toLowerCase()}**.`, { quiet: true }); } }, { show: mode === 'guide', strict: mode === 'guide' }); if (mode === 'hint') piece.vowels();
        const bs = x.acts([mode !== 'guide' && { t: 'Check', go: true, off: true, f: chk }, { t: 'Hear the word', f: () => A.speak(w.w, true) }, mode === 'guide' && { t: 'Spell it aloud', f: aloud }, mode !== 'guide' && { t: 'Hint', f: () => { slips++; x.tell('hint', tipFor(w.w)); } }]); btn = mode === 'guide' ? null : bs[0]; });
      if (!x.alive()) return;
    }
    const nx = { guide: 'hint', hint: 'master' }[mode]; result(x, ok, list.length, 'Each spelled word is one Rubout can’t reach.', [nx && { t: `Now as ${nx === 'hint' ? 'Hint' : 'Master'}`, go: true, f: () => go(`#/spell/${pid}/${t}/${nx}`) }, { t: 'Again', go: !nx, f: () => spellRun(pid, t, mode) }, { t: 'Word bank', f: () => go('#/words/' + pid) }]);
  }

  /* ---------- pages ---------- */
  const page = html => { const p = el(`<div class="page">${html}</div>`); app.replaceChildren(p); app.scrollTop = 0; return p; };
  function pic(host, n, k) { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.disconnect(); const w = Art.world(n, k > 0 ? k : 12, false); if (!k) w.classList.add('grey'); host.append(w); }), { root: app, rootMargin: '300px' }); io.observe(host); }
  function mapPage() {
    bar('Ink World map'); A.scene(nth(1).sound); const to = firstOpen(), st = streak(), done = Object.keys(S.place).length;
    const pg = page(`<div class="dist"><h1>Ink World</h1><p class="lead">${done} of ${I.PLACES.length} places in colour${st ? ` · ${st}-day streak` : ''}${S.days.shield && st ? ` · ${S.days.shield} streak ${S.days.shield === 1 ? 'shield' : 'shields'}` : ''}</p></div><div class="row"></div>`), row = $('.row', pg);
    [[to.t, to.h, 'go big'], ['Practice', '#/practice'], ['Word bank', '#/words'], S.miss.length && [`Smudge list (${S.miss.length})`, '#/review'], ['Journal', '#/journal'], [`Level: ${LV(level()).name}`, '#/level']].filter(Boolean).forEach(([t, h, c]) => { const b = el(`<a class="btn ${c || ''}" href="${h}">${t}</a>`); row.append(b); });
    I.DISTRICTS.forEach(d => { const box = el(`<section><div class="dist"><h2>${d.name}</h2><p>${d.about}</p></div><div class="panels"></div></section>`), G = $('.panels', box);
      d.places.forEach(id => { const n = I.place(id), s = S.place[id], on = S.step && S.step.id === id, b = el(`<a class="panel ${to.h.endsWith('/' + id) ? 'next' : ''}" href="#/place/${id}"><div class="pic"><b class="no">${n.n}</b>${s ? `<span class="tag">Best ${s.best}/10</span>` : on ? '<span class="tag">Carry on</span>' : ''}</div><div class="tx"><strong>${n.name}</strong><span>${n.topic}</span></div></a>`); pic($('.pic', b), n.n, s ? 12 : on ? 1 + S.step.got.length : 0); G.append(b); });
      G.append(boss(d.id, 'Rubout', `10 questions from ${d.name}`)); pg.append(box); });
    const last = el('<section><div class="dist"><h2>The Last Battle</h2><p>Every kind of word, all in one fight</p></div><div class="panels"></div></section>'); $('.panels', last).append(boss('city', 'Rubout, full size', '15 questions from the whole city')); pg.append(last);
    function boss(id, t, s) { const b = el(`<a class="panel boss ${to.h === '#/boss/' + id ? 'next' : ''}" href="#/boss/${id}"><div class="pic">${S.boss[id] ? '<span class="tag">Beaten</span>' : ''}</div><div class="tx"><strong>${t}</strong><span>${s}</span></div></a>`); $('.pic', b).append(M.rubout()); return b; }
  }
  function practicePage() {
    bar('Practice'); A.scene(nth(15).sound); let pid = 'all', tier = level(); const pg = page(`<h1>Practice</h1><p class="lead">Every round has 12 new questions. Pick how hard, and pick a place or mix them all.</p><div class="tiles" role="group" aria-label="How hard?"></div><div class="wchips strip" role="group" aria-label="Which words?"></div><div class="row stick"></div>`), T = $('.tiles', pg), W = $('.wchips', pg), go1 = el('<button class="btn go big"></button>'); $('.row', pg).append(go1);
    const draw = () => { [...T.children].forEach((b, i) => { b.setAttribute('aria-pressed', i + 1 === tier); b.style.setProperty('--t', i + 1 === tier ? '#FFC21A' : '#fff'); }); [...W.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === pid)); go1.textContent = `Start round ${(S.rounds[`${pid}|${tier}`] || 0) + 1}`; };
    [['Easy', 'Everyday words and one step at a time'], ['Medium', 'Richer words and closer choices'], ['Hard', 'Exam-level words. Hints only after you try']].forEach(([a, b], i) => { const k = el(`<button class="tile"><strong>${a}</strong>${b}</button>`); k.onclick = () => { tier = i + 1; A.note(3 + i * 2); draw(); }; T.append(k); });
    [['all', 'All mixed'], ...I.PLACES.map(p => [p.id, p.name])].forEach(([k, t], i) => { const b = el(`<button class="chip">${t}</button>`); b.dataset.k = k; b.onclick = () => { pid = k; A.tap(i); draw(); }; W.append(b); }); go1.onclick = () => go(`#/practice/${pid}/${tier}`); draw();
  }
  function levelPage() {
    bar('Choose your level'); A.scene(nth(1).sound); const pg = page(`<h1>Who is saving Ink World?</h1><label class="field1">Your first name (you can leave this empty)<input type="text" maxlength="24" autocomplete="off"></label><div class="tiles"></div><div class="row"></div>`), name = $('input', pg); name.value = S.name; name.oninput = () => { S.name = name.value.trim(); save(); };
    I.LEVELS.forEach((l, i) => { const b = el(`<button class="tile" style="--t:${['#C9F5D6', '#FFE08A', '#FFC4D0'][i]}"><strong>${l.name}</strong><em>${l.ages}</em>${l.about}</button>`); b.onclick = () => { S.level = l.id; save(); A.good(i); const to = firstOpen(); go(Object.keys(S.place).length ? '#/map' : to.h); }; $('.tiles', pg).append(b); }); const c = el('<button class="btn">Not sure? Find my level</button>'); c.onclick = checkRun; $('.row', pg).append(c);
  }
  async function checkRun() {
    const seed = Date.now() % 1e6, set = I.checkSet(seed), x = stage({ n: 16, ink: 0 }); let up = 0; x.prompt('Six quick words. There is no score. I just want to find the right place for you to start.'); bar('Find my level', 0); await x.next('Start'); await runSet(x, set, { where: 'check', each: () => ({ phase: 'own' }), before: i => bar(`Find my level · ${i + 1} of 6`, i / 6), after: (i, r) => { if (r.ok) up += set[i].t; x.world.ink(i * 2 + 2); } });
    const L = up >= 9 ? 3 : up >= 4 ? 2 : 1; S.level = L; save(); x.clear(); x.world.ink(12); A.win(); x.layer.innerHTML = `<div class="rulebox"><div class="rulebig popin"><b>${LV(L).name}</b></div><p class="lab-big small">${LV(L).about}</p></div>`; x.prompt(`Start as **${LV(L).name}**. You can change it whenever you like.`); x.who.mood('dance', 4000); const to = firstOpen(); x.acts([{ t: to.t, go: true, focus: true, f: () => go(to.h) }, { t: 'Choose myself', f: levelPage }]);
  }
  function journalPage() {
    bar('Journal'); const pg = page('<h1>Your journal</h1>'), got = I.PLACES.filter(n => S.writing[n.id]); if (!got.length) pg.append(el('<div class="sheet"><p class="lead">Nothing here yet. At the end of each place you get a short writing mission, and it is saved here.</p></div>'));
    got.forEach(n => { const w = S.writing[n.id], b = el(`<section class="sheet"><h2>${esc(w.title)}</h2><p>${n.name}</p><pre></pre><div class="row"><button class="btn">Read it aloud</button></div></section>`); $('pre', b).textContent = w.text; $('button', b).onclick = () => A.speak(w.text, true); pg.append(b); }); const r = el('<div class="row"></div>'); if (got.length) { const p = el('<button class="btn">Print</button>'); p.onclick = () => print(); r.append(p); } r.append(el('<a class="btn go" href="#/map">Back to the map</a>')); pg.append(r);
  }

  /* ---------- the opening film ---------- */
  async function film() {
    bar('The day the words went missing'); A.scene(nth(14).sound); const root = el('<div class="film"></div>'), blot = M.blot(), cap = el('<div class="cap"><div class="bubble" style="flex:1"><p class="prompt"></p><div class="row"></div></div></div>'); cap.prepend(blot); let w = Art.world(14, 12); root.append(w, cap); app.replaceChildren(root); iris(); const row = $('.row', cap);
    const say = (t, mood, b = 'Next') => new Promise(k => { $('.prompt', cap).innerHTML = fmt(t); blot.mood(mood || 'talk'); A.speak(t, false, () => blot.mood(mood || 'happy')); row.innerHTML = ''; if (!b) { k(); return; } const n = el(`<button class="btn go">${b}</button>`), s = el('<button class="btn lite">Skip</button>'); n.onclick = () => { A.tap(5); k(); }; s.onclick = out; row.append(s, n); n.focus({ preventScroll: true }); });
    const out = () => { S.film = true; save(); go(S.level ? '#/map' : '#/level'); };
    await say('This is Ink World. Everything here is drawn with words.', 'happy'); w.remove(); w = Art.world(17, 12); root.prepend(w); A.note(6); await say('Say a good word, and the street lights up. Forget one, and it goes a little pale.', 'think');
    const rub = M.rubout(); rub.mood('worry'); root.append(rub); A.slide(8, 0, .8); for (let i = 0; i < 6; i++) A.knock(.7, .9 + i * .25); await wait(calm.matches ? 100 : 900); if (!root.isConnected) return; const g = Art.world(17, 0); w.replaceWith(g); w = g; await say('Then **Rubout** woke up. He rubs out words, and their colour goes with them!', 'worry'); rub.remove();
    root.classList.add('tapme'); await say('I’m **Blot**, the last drop of ink. Tap the picture and make a splash!', 'wow', ''); let k = 0; const skip = el('<button class="btn">Splash for me</button>'); row.append(skip);
    await new Promise(z => { const hit = () => { if (k >= 6) return; k++; w.ink(k * 2); A.splat(); A.note(4 + k); drops(blot, 0); if (k === 6) z(); }; w.onclick = hit; skip.onclick = hit; }); root.classList.remove('tapme'); A.win(); await say('**That** is what you do here. Every word you learn puts the colour back. Twenty-one places need you!', 'dance', 'Let’s go!'); out();
  }

  /* ---------- home ---------- */
  let heroT = 0;
  function homePage() {
    bar('Ink World'); A.scene(nth(1).sound); app.replaceChildren(home); app.scrollTop = 0; const hero = $('.hero'), act = $('#hero-acts'), to = firstOpen(), started = S.film || S.level, seq = [14, 1, 20, 18, 11, 17]; let i = 0; act.innerHTML = ''; act.append(el(`<a class="btn go big" href="${started ? (S.level ? to.h : '#/level') : '#/film'}">${started && S.level ? to.t : 'Start the adventure'}</a>`)); if (started) act.append(el('<a class="btn big" href="#/map">Map</a>'));
    const blot = $('.hero-blot'); if (!blot.firstChild) { const b = M.blot(); b.style.width = '100%'; b.onclick = () => { b.mood(any(['wow', 'dance', 'talk']), 1500); A.note(Math.random() * 9 | 0); }; blot.append(b); }
    const turn = async () => { const me = ++heroT; while (home.isConnected && me === heroT) { const w = Art.world(seq[i++ % seq.length], calm.matches ? 12 : 0), old = $('.world', hero); hero.prepend(w); if (old) old.remove(); if (calm.matches) return; await wait(700); for (let k = 1; k <= 12; k++) { if (!home.isConnected || me !== heroT) return; w.ink(k); await wait(230); } await wait(4200); } }; turn();
  }

  /* ---------- dialogs ---------- */
  function jam() { const d = $('#jam'), box = $('.jam', d); if (!box.children.length) ['#FF6B4A', '#FFC21A', '#7BD63B', '#38B86B', '#23B5E8', '#4C7DFF', '#B15CFF', '#FF5FA2'].forEach((c, i) => { const b = el(`<button style="--p:${c}" aria-label="Note ${i + 1}">${i + 1}</button>`); b.onpointerdown = () => { A.note(i + 2, .9); A.knock(.3); }; b.onclick = e => { if (!e.detail) A.note(i + 2, .9); }; box.append(b); }); d.showModal(); }
  function report() { const d = $('#report'), t = InkReport.summary(S); $('pre', d).textContent = t.replace(/\*/g, ''); $('#send', d).href = 'https://wa.me/918002416363?text=' + encodeURIComponent(t); d.showModal(); }
  function saveFile() { const u = URL.createObjectURL(new Blob([JSON.stringify({ app: 'ink-world', saved: Date.now(), ...S })], { type: 'application/json' })), a = el(`<a href="${u}" download="ink-world-${(S.name || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${day()}.json"></a>`); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); $('#saved').hidden = false; }
  function menu() {
    const d = $('#menu'); d.querySelectorAll('[data-set]').forEach(i => { const k = i.dataset.set; if (i.type === 'range') { i.value = A.S.vol * 100; i.style.setProperty('--p', i.value + '%'); i.oninput = () => { i.style.setProperty('--p', i.value + '%'); A.set('vol', i.value / 100); }; } else { i.checked = A.S[k]; i.onchange = () => A.set(k, i.checked); } }); $('#nostore').hidden = stored; $('#sure').hidden = true; d.showModal();
  }
  document.querySelectorAll('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); });
  $('#menu').addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b) return; const k = b.dataset.do; if (k === 'reset') { $('#sure').hidden = false; $('#sure').scrollIntoView({ block: 'nearest' }); return; } if (k === 'wipe') { S = fresh(); save(); } $('#menu').close(); if (k === 'report') report(); else if (k === 'jam') jam(); else if (k === 'focus') focus(true); else go(k === 'wipe' ? '#/' : k); });
  $('#save').onclick = saveFile;

  /* ---------- bar buttons, keys, words you can tap ---------- */
  const on = (id, f) => { $(id).onclick = f; }; on('#b-menu', menu); on('#b-mute', () => { A.start(); A.set('mute', !A.S.mute); }); const focus = v => { document.body.classList.toggle('focus', v); $('#b-focus').setAttribute('aria-pressed', v); }; on('#b-focus', () => focus(true)); on('#unfocus', () => focus(false));
  A.onChange(s => { $('#b-mute').classList.toggle('muted', s.mute); $('#b-mute').setAttribute('aria-label', s.mute ? 'Turn sound on' : 'Turn sound off'); document.body.classList.toggle('playing', s.music && !s.mute); });
  const wake = () => { A.start(); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); }; addEventListener('pointerdown', wake); addEventListener('keydown', wake);
  document.addEventListener('click', e => { const w = e.target.closest('.w'); if (!w || w.closest('button,a')) return; document.querySelectorAll('.w.lit').forEach(k => k.classList.remove('lit')); w.classList.add('lit'); A.speak(w.textContent, true, () => w.classList.remove('lit')); setTimeout(() => w.classList.remove('lit'), 1600); });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const jamOpen = $('#jam').open; if (jamOpen && /^[1-8]$/.test(e.key)) { A.note(+e.key + 1, .9); return; } if ($('dialog[open]')) return; if (e.key === 'Escape') { focus(false); return; } const f = document.activeElement; if (/INPUT|TEXTAREA/.test(f.tagName)) return;
    if (/^[1-9]$/.test(e.key)) { const b = document.querySelectorAll('.opts .opt')[e.key - 1]; if (b && !b.disabled) b.click(); return; } if (e.key === 'Enter' && (f === document.body || f === app || f.matches('.key'))) { const g = $('.acts .go:not(:disabled)'); if (g) { e.preventDefault(); g.click(); } }
  });

  /* ---------- routes ---------- */
  function route() {
    A.hush(); heroT++; document.querySelectorAll('dialog[open]').forEach(d => d.close()); const [, a = '', b, c, m] = location.hash.split('/'), t = Math.min(3, Math.max(1, +c || level())); app.focus({ preventScroll: true });
    if (a === 'map') mapPage(); else if (a === 'place') S.level ? placeFlow(b) : levelPage(); else if (a === 'practice') b ? (b === 'all' || I.place(b)) ? practiceRun(b, t) : practicePage() : practicePage(); else if (a === 'boss') bossRun(b); else if (a === 'words') wordsPage(b); else if (a === 'spell') spellRun(b, t, m); else if (a === 'review') reviewRun(); else if (a === 'journal') journalPage(); else if (a === 'level') levelPage(); else if (a === 'film') film(); else homePage();
  }
  addEventListener('hashchange', route); $('#ink').textContent = S.ink; route();
  window.InkApp = { get S() { return S; }, get q() { return cur; }, ask, stage, route };          // used by tools/play.mjs
})();
