/* Eight Strings — the build screen: Pluck explains, the learner snaps a block, the stage shows what it does.
   guided missions walk through every step; solo missions give the goal and the blocks. */
(function () {
  'use strict';
  const BC = window.BC, h = BC.h, ST = BC.store, snd = BC.snd;
  const catOf = b => BC.DEFS[b.op].cat, tag = b => `{{${catOf(b)}:${BC.words(b)}}}`, val = v => v === '' || v === null || v === undefined ? 'empty hole' : v;
  const picName = (ch, n) => ch.project.sprites.find(s => s.name === n).costumes[0];

  /* the frame shared by building, bug hunts, remixing and the studio */
  BC.labFrame = (o = {}) => {
    const F = { zu: BC.pluckEl(), big: h('p', { class: 'big' }), act: h('p', { class: 'act' }), count: h('p', { class: 'count' }), help: h('div', { class: 'help' }), drawer: h('div', { class: 'drawer' }), work: h('div', { class: 'work', 'aria-label': 'Script' }), cast: h('div', { class: 'cast', role: 'group', 'aria-label': 'Sprites' }), tools: h('div', { class: 'tools' }) };
    F.stage = new BC.Stage(o.stage || {}); F.again = h('button', { type: 'button', class: 'zu-b', 'aria-label': 'Say it again', title: 'Say it again', on: { click: () => { snd.start(); F.read(true); } } }, F.zu, h('span', { class: 'spk', html: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9Z" fill="#3B2A26"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="#3B2A26" stroke-width="2.4" stroke-linecap="round"/></svg>' }));
    F.tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'Show' }, ...[['code', 'Blocks'], ['play', 'Stage']].map(([k, t]) => h('button', { type: 'button', 'data-k': k, on: { click: () => F.view(k) } }, t)));
    F.el = h('section', { class: 'lab ' + (o.cls || '') }, h('div', { class: 'coach' }, F.again, h('div', { class: 'say', 'aria-live': 'polite' }, F.count, F.big, F.act), F.help), F.tabs, F.drawer, h('div', { class: 'bench' }, F.work, F.tools), h('div', { class: 'side' }, F.stage.box, F.stage.ctl, F.cast));
    F.view = k => { F.el.dataset.view = k; F.tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); }; F.view('code');
    /* a short aside; F.back() puts the task on show again without reading it out a second time */
    F.aside = t => { if (!F.kept) F.kept = F.said; F.tell(t, '', 'talk'); F.kept2 = F.said; }; F.back = () => { if (!F.kept) return; const [a, b] = F.kept, still = F.said === F.kept2; F.kept = null; if (!still) return; F.said = [a, b]; F.big.innerHTML = BC.rich(a); F.act.innerHTML = BC.rich(b); F.act.hidden = !b; };
    F.tell = (big, act = '', mood = 'talk', cat = '') => { F.said = [big, act]; F.big.innerHTML = BC.rich(big); F.act.innerHTML = BC.rich(act); F.act.hidden = !act; F.zu.set(mood, cat); F.el.querySelector('.say').classList.remove('in'); void F.big.offsetWidth; F.el.querySelector('.say').classList.add('in'); F.read(); };
    F.read = force => snd.speak(F.said.filter(Boolean).map(BC.plain).join(' '), { force });
    F.castFor = (sprites, now, pick) => F.cast.replaceChildren(...sprites.map(s => h('button', { type: 'button', class: 'tile' + (s.name === now ? ' on' : ''), 'aria-pressed': s.name === now, 'data-n': s.name, html: BC.pic(s.costumes[0]) + `<span>${BC.esc(s.name)}</span>`, on: { click: () => pick(s.name) } })));
    F.light = ed => { if (F.stage.M.running) { const ids = new Set(); F.stage.M.threads.forEach(t => { if (t.T.name === ed.sprite) { ids.add(t.cur); if (t.hat) ids.add(t.hat); } }); ed.lit(ids); } else ed.lit(new Set()); };
    /* short scripts are drawn large, long ones stay readable */
    F.zoom = lists => { if (innerWidth < 900) return innerWidth < 420 ? .82 : .95; let w = 0, hh = 0; (lists || []).forEach(s => { let y = 0; s.forEach(l => { const v = BC.script(l, 1); w = Math.max(w, v.W); y += v.H + 22; }); hh = Math.max(hh, y); }); const W = F.work.clientWidth - 48, H = F.work.clientHeight - 40; if (!w || W < 100) return innerHeight > 820 ? 1.18 : 1.05; return Math.max(innerWidth < 1200 ? .88 : 1, Math.min(1.45, W / w, H / hh)); }; return F;
  };
  /* a script is also a tune: one harp note for every block, and loops come round again */
  const hearBtn = BC.hearBtn = (F, ed) => { let stop = null; const b = h('button', { type: 'button', class: 'btn small hearb', 'aria-pressed': 'false', on: { click: () => { snd.start(); if (stop) return end(); const s = ed.scripts.slice().sort((p, q) => BC.flat([q]).length - BC.flat([p]).length)[0]; if (!s) return; b.setAttribute('aria-pressed', 'true'); b.lastChild.textContent = 'Stop'; stop = BC.hear(s, x => ed.lit(new Set(x ? [x.id] : [])), () => end(), 260); } } }, h('span', { html: NOTE }), h('span', {}, 'Hear it')); const end = () => { if (stop) { const f = stop; stop = null; f(); } b.setAttribute('aria-pressed', 'false'); b.lastChild.textContent = 'Hear it'; }; F.stopHearing = end; return b; };
  const NOTE = BC.NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l10-2v13" fill="none" stroke="#3B2A26" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="6.4" cy="18" rx="3.6" ry="2.8" fill="#3B2A26"/><ellipse cx="16.4" cy="16" rx="3.6" ry="2.8" fill="#3B2A26"/></svg>';
  /* tray blocks, sorted by colour, each kind once */
  BC.trayFrom = list => { const seen = new Set(), order = Object.keys(BC.CATS).sort((a, b) => ['events', 'control', 'motion', 'looks', 'sound', 'sensing', 'operators', 'pen', 'variables', 'lists', 'music', 'my'].indexOf(a) - ['events', 'control', 'motion', 'looks', 'sound', 'sensing', 'operators', 'pen', 'variables', 'lists', 'music', 'my'].indexOf(b)); return list.filter(b => { const k = BC.key(b); return seen.has(k) ? false : seen.add(k); }).map(blocks => ({ blocks, key: BC.key(blocks) })).sort((a, b) => order.indexOf(catOf(a.blocks[0])) - order.indexOf(catOf(b.blocks[0]))); };

  BC.sceneMission = (root, ch, i, next) => {
    const X = BC.mission(ch, i), m = X.m, solo = m.solo || ST.D.help === 'master', easyHelp = ST.D.help !== 'hint' && !solo, F = BC.labFrame({ stage: { tick: onTick, flag: onFlag } }), t0 = Date.now(); let k = 0, phase = 'steps', sprite = X.parts[0].sprite, wrongs = 0, hints = 0, idle, guess = null, flagged = 0, won = false, cur = {}, soloHint = 0, celebrated = false;
    root.replaceChildren(F.el); const scriptsAt = n => { const s = { ...X.before }; X.parts.forEach(p => s[p.sprite] = BC.snapshot(p.scripts, n)); return s; }, final = () => scriptsAt(1e9);
    const ed = new BC.Editor({ tray: F.drawer, work: F.work, project: { ...ch.project, sprites: ch.project.sprites.map(s => ({ ...s, costumes: s.costumes.map(BC.costume) })) }, zoom: F.zoom(X.parts.map(p => BC.snapshot(p.scripts, 1e9))), dropped, tapArg, removed, miss: () => step(), hint: F.aside, change: soloChange, runOne: id => { const b = ed.find(id); if (b) { const T = F.stage.M.find(sprite); F.stage.M.start(T, b.arg ? [] : b.list.slice(b.i), null); } } });
    ed.sprite = sprite; const cast = () => F.castFor(ch.project.sprites, sprite, n => pickSprite(n));
    const project = () => BC.build(ch, cur, { show: BC.showAt(ch, i) });
    cur = scriptsAt(0); F.stage.load(project(), { keys: ch.keys, grid: m.grid, strobe: m.strobe }); const sync = () => ch.project.sprites.forEach(s => F.stage.M.setScripts(s.name, cur[s.name]));

    /* ---------- guided ---------- */
    const adds = X.steps.filter(s => /add|arg/.test(s.t)); const items = BC.trayFrom([...adds.map(s => s.t === 'arg' ? BC.trayBlock(s.val) : BC.trayBlock(s.b, s.chunk)), ...(adds.length < 3 ? [BC.parse('move (10) steps')[0], BC.parse('hide')[0]] : [])]);
    const keyOf = s => BC.key(s.t === 'arg' ? BC.trayBlock(s.val) : BC.trayBlock(s.b, s.chunk));
    function place(s) { const f = ed.find(s.b.id), c = f && f.b; if (!f) return ''; if (BC.isC(s.b.op) && !s.chunk && [...(c.body || []), ...(c.else || [])].length) return ` around ${tag((c.body && c.body[0]) || c.else[0])}`; if (f.i > 0) return ` under ${tag(f.list[f.i - 1])}`; if (f.owner) return ` inside ${tag(f.owner)}`; return f.list.length > 1 ? ' on top' : ' to start a new script'; }
    function words(s) {
      switch (s.t) {
        case 'add': return [s.note || (s.chunk ? 'Here is a ready-made piece.' : 'What comes next?'), s.chunk ? `Drag the ready-made piece${place(s)}.` : `Drag ${tag(BC.trayBlock(s.b)[0])}${place(s)}.`];
        case 'arg': return [s.note || 'This hole needs a block.', `Drop ${tag(BC.trayBlock(s.val)[0])} into the glowing hole.`];
        case 'set': return [s.note || 'Now change the value.', /^[nds]$/.test(s.type) ? `Tap **${val(s.from)}** and type **${s.val}**.` : `Tap **${colour(val(s.from))}** and choose **${colour(s.val)}**.`];
        case 'del': return [s.note || 'We do not need this one now.', `Drag ${tag(s.b)} back to the blocks, or tap it.`];
        case 'sprite': return [`Now it is ${s.sprite}’s turn. Every sprite has its own scripts.`, `Tap **${s.sprite}** under the stage.`];
        case 'var': return ['We need a place to remember a number. That is called a variable.', `Press **Make a variable** and name it **${s.name}**.`];
        case 'proc': return [s.note || 'Let us make a new block.', `Press **Make a block** and name it **${s.b.proc}**.`];
      }
    }
    const colour = c => ({ '#4fe3f0': 'sky blue', '#ff3b8d': 'pink' })[c] || c;
    function step() {
      clearTimeout(idle); if (k >= X.steps.length) return built(); const s = X.steps[k]; cur = scriptsAt(k); ed.mode = 'guide'; ed.step = s; ed.sprite = sprite; const p = X.parts.find(q => q.sprite === sprite); ed.scripts = p ? BC.snapshot(p.scripts, k, true) : cur[sprite]; ed.render(); sync(); cast();
      F.work.classList.toggle('faint', !easyHelp && s.t !== 'set'); F.count.textContent = `Step ${k + 1} of ${X.steps.length}`; const [a, b] = words(s), cat = s.t === 'arg' ? catOf(s.val) : s.b ? catOf(s.b) : s.t === 'var' ? 'variables' : ''; F.tell(a, b, 'talk', cat);
      const mk = F.drawer.querySelector('.make'); if (mk) mk.remove(); if (s.t === 'var' || s.t === 'proc') { const b = h('button', { type: 'button', class: 'btn make go', on: { click: naming } }, s.t === 'var' ? 'Make a variable' : 'Make a block'); F.drawer.prepend(b); F.drawer.scrollTop = 0; F.drawer.scrollLeft = 0; }
      const at = /add|arg/.test(s.t) ? items.findIndex(q => q.key === keyOf(s)) : -1; ed.glow(easyHelp ? at : -1); if (s.t === 'sprite') F.cast.querySelector(`[data-n="${s.sprite}"]`)?.classList.add('glow'); if (!easyHelp) idle = setTimeout(() => ed.glow(at), 14000);
    }
    function advance(node) { ST.D.streak++; k++; wrongs = 0; snd.game('pop', Math.min(120, (k % 12) * 10)); step(); if (node) { const e = ed.node(node); if (e) { e.classList.add('snap'); setTimeout(() => e.classList.remove('snap'), 400); } } }
    function dropped(blocks, near, inWork, n) {
      const s = X.steps[k]; if (!s || !/add|arg/.test(s.t)) { if (s) { snd.soft(); const [a, b] = words(s); F.tell('Good idea, but one thing first.', b, 'think'); } return; }
      if (!inWork) { return; } if (items[n] && items[n].key === keyOf(s)) { if (near) { const id = (s.t === 'arg' ? s.val : s.b).id; snd.block(catOf(s.t === 'arg' ? s.val : s.b), k); advance(id); } else { snd.tap(1); F.tell('Right block! Now drop it on the glowing shape.', words(s)[1], 'think'); } return; }
      wrongs++; hints += wrongs === 2 ? 1 : 0; snd.soft(); const want = s.t === 'arg' ? s.val : s.b, got = blocks[0]; const why = catOf(got) !== catOf(want) ? `That one is ${tag(got)}. We need a **${BC.CATS[catOf(want)].n}** block.` : `Close! That says ${tag(got)}. Read it once more.`; F.tell(why, words(s)[1], 'think', catOf(want)); if (wrongs > 1 || easyHelp) ed.glow(items.findIndex(q => q.key === keyOf(s)));
    }
    function tapArg(id, name, type, a) {
      const s = X.steps[k]; if (s && s.t === 'set' && s.b.id === id && s.name === name) { ed.edit(a, type, s.from, v => { if (BC.same1(v, s.val)) advance(id); else { wrongs++; snd.soft(); F.tell(`You chose ${colour(val(v))}. This time we want ${colour(s.val)}.`, words(s)[1], 'think'); } }, `Make it ${colour(s.val)}`); return; }
      if (s && s.t === 'arg' && s.b.id === id && s.name === name) { F.tell('This hole is waiting for a block.', words(s)[1], 'think', catOf(s.val)); return; } const b = ed.find(id); if (b) ed.tapBlock(id, ed.node(id));
    }
    function removed(id) { const s = X.steps[k]; if (s && s.t === 'del') { snd.game('crunch'); advance(); } else step(); }
    function naming() { const s = X.steps[k], name = s.t === 'var' ? s.name : s.b.proc, d = BC.dialog(s.t === 'var' ? 'Name your variable' : 'Name your block', h('div', {}, h('p', { class: 'lead' }, 'Type ', h('b', {}, name), '. You can use your keyboard or tap the letters.'), BC.speller(name, { help: 'guide', done: () => { setTimeout(() => { d.close(); advance(s.b && s.b.id); }, 900); } }))); }
    async function showMe() {
      const s = X.steps[k]; if (!s || phase !== 'steps' || ed.lock) return; hints++; snd.tap(4); if (s.t === 'var' || s.t === 'proc') return naming(); if (s.t === 'sprite') return pickSprite(s.sprite); if (s.t === 'set' || s.t === 'del') { await fly(F.work.querySelector('.hot .slot, .hot, .out .sh'), F.work.querySelector('.hot .slot, .hot, .out .sh')); return advance(s.b.id); }
      const n = items.findIndex(q => q.key === keyOf(s)); ed.glow(n); await fly(F.drawer.querySelector(`[data-n="${n}"] svg`), F.work.querySelector('.ghost .sh, .hot .slot')); dropped(items[n].blocks, true, true, n);
    }
    /* a hand that shows how: it picks the block up and carries it over */
    function fly(a, b) { return new Promise(ok => { if (!a || !b || BC.calm || !window.gsap) return ok(); const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), g = h('div', { class: 'hand' }); if (a !== b) g.append(a.cloneNode(true)); g.insertAdjacentHTML('beforeend', '<svg class="hand-i" viewBox="0 0 40 46"><path d="M13 40C6 34 2 28 5 25c3-2 6 2 8 4V7c0-5 7-5 7 0v11c1-3 7-3 7 1 2-2 6-1 6 2 3-1 5 1 5 4 0 9-3 12-5 16Z" fill="#fff" stroke="#3B2A26" stroke-width="3" stroke-linejoin="round"/></svg>'); document.body.append(g); ed.lock = true; gsap.fromTo(g, { x: p.left, y: p.top }, { x: q.left, y: q.top, duration: a === b ? .5 : .85, ease: 'power2.inOut', onComplete: () => { g.remove(); ed.lock = false; ok(); } }); }); }
    function pickSprite(n) {
      const s = X.steps[k]; snd.tap(n.length); if (phase === 'steps' && !solo) { if (s && s.t === 'sprite' && s.sprite === n) { sprite = n; advance(); return; } if (n === sprite) return; if (s && s.t === 'sprite') { snd.soft(); F.tell(`That is ${n}. We need ${s.sprite}.`, words(s)[1], 'think'); return; } F.tell(`You are building for ${sprite} now. ${n} can wait.`, words(s)[1], 'think'); return; }
      ed.letGo(); if (ed.mode === 'free') cur[sprite] = ed.scripts; sprite = n; ed.sprite = n; ed.scripts = cur[n]; ed.past = []; ed.render(); cast(); if (solo && phase === 'steps') soloTray();
    }

    /* ---------- solo ---------- */
    function soloTray() { const mine = X.steps.filter(s => s.sprite === sprite && /add|arg|proc/.test(s.t)), list = m.pieces ? m.pieces.map(c => BC.parse(c, ch.project.procs)[0]) : mine.flatMap(s => [s.t === 'arg' ? BC.trayBlock(s.val) : BC.trayBlock(s.b, m.solo ? s.chunk : null)]); if (!m.solo) X.steps.filter(s => s.sprite === sprite && s.chunk).forEach(s => list.push(BC.trayBlock(s.b, s.chunk))); (m.extra || (m.solo ? [] : ['wait (1) seconds', 'show'])).forEach(c => list.push(BC.parse(c, ch.project.procs)[0])); ed.fillTray(BC.trayFrom(list)); }
    function soloChange(s) { cur[sprite] = s; sync(); F.back(); if (phase !== 'steps') return; const d = soloDiff(); if (!d) { snd.good(3); BC.burst('Click!', F.work); built(); } }
    function soloDiff() { for (const p of X.parts) { const d = BC.diffScripts(final()[p.sprite], cur[p.sprite] || []); if (d) return Object.assign(d, { sprite: p.sprite }); } return null; }
    function soloHelp(doIt) {
      const d = soloDiff(); if (!d) return built(); hints++; if (d.sprite !== sprite) { F.tell(`${sprite} looks good. Now look at ${d.sprite}.`, `Tap **${d.sprite}** under the stage.`, 'talk'); F.cast.querySelector(`[data-n="${d.sprite}"]`)?.classList.add('glow'); return; }
      const c = d.want && catOf(d.want), spot = !d.after && d.want && BC.DEFS[d.want.op].shape === 'hat' ? 'as the start of a new script' : d.after ? (d.inside ? `inside ${tag(d.after)}` : `after ${tag(d.after)}`) : 'at the start of a script';
      if (doIt) { ed.keep(); mend(d); ed.render(); snd.game('pop'); soloChange(ed.scripts); if (phase === 'steps') F.tell('I did one step for you. Your turn again.', m.goal, 'talk', c || ''); return; }
      soloHint++; const deep = soloHint % 2 === 0; if (d.kind === 'value') F.tell(deep && !BC.isBlock(d.val) ? `Look at ${tag(d.got)}. Try **${val(d.val)}** there.` : `Look closely at ${tag(d.got)}. One value needs to change.`, '', 'think', catOf(d.got)); else if (d.kind === 'extra') F.tell(`Do you need ${tag(d.got)}? Read the goal again.`, m.goal, 'think'); else if (!d.after && !deep) F.tell(`You need a new script. It begins with a **${BC.CATS[c].n}** block.`, '', 'think', c); else F.tell(deep ? `Try ${tag(BC.trayBlock(d.want)[0])}, ${spot}.` : `Look ${spot}. What is missing there? It is a **${BC.CATS[c].n}** block.`, '', 'think', c);
      ed.lit(new Set()); const g = d.got || d.after; if (g) { const e = ed.node(g.id); if (e) { e.classList.add('look'); setTimeout(() => e.classList.remove('look'), 2600); } }
    }
    function mend(d) { const head = b => { const c = BC.clone(b, true); if (c.body) c.body = []; if (c.else) c.else = []; return c; }; if (d.kind === 'value') { const f = ed.find(d.got.id); f.b.args[d.name] = BC.isBlock(d.val) ? BC.clone(d.val, true) : d.val; return; } if (d.kind === 'extra' || d.kind === 'wrong') { const f = ed.find(d.got.id); f.list.splice(f.i, 1); ed.scripts = ed.scripts.filter(s => s.length); if (d.kind === 'extra') return; } const w = head(d.want); if (!d.after) { ed.scripts.push([w]); return; } const f = ed.find(d.after.id); if (d.inside) { const part = f.b.else && f.b.body.length && BC.flat([[d.want]]).length && !(X.parts.some(p => BC.flat(BC.snapshot(p.scripts, 1e9)).some(q => q.op === f.b.op && q.body && q.body[0] && BC.sameHead(q.body[0], d.want)))) ? 'else' : 'body'; f.b[part].unshift(w); } else f.list.splice(f.i + 1, 0, w); }

    /* ---------- it is built: predict, run, name the idea ---------- */
    function built() {
      if (phase !== 'steps') return; clearTimeout(idle); phase = 'predict'; const f = final(); if (!solo) { cur = f; } sync(); ed.mode = 'free'; ed.letGo(); ed.scripts = cur[sprite]; ed.past = []; ed.render(); F.work.classList.remove('faint'); F.count.textContent = 'Built!'; F.help.hidden = true; F.el.classList.add('built');
      if (!m.predict) return ready(); const [q, os, a, why] = m.predict; F.tell('Before you press the flag, guess!', q, 'talk');
      F.drawer.replaceChildren(h('div', { class: 'ask' }, h('h2', {}, 'What will happen?'), h('p', { class: 'ask-q', html: BC.rich(q) }), ...os.map((t, n) => h('button', { type: 'button', class: 'opt', on: { click: e => { guess = n; snd.tap(n + 2); ST.log({ k: 'guess', ch: ch.id, id: `${ch.id}.${i + 1}`, ok: n === a }); F.drawer.querySelectorAll('.opt').forEach(b => { b.disabled = true; }); e.currentTarget.classList.add('mine'); ready(); } } }, t)))); F.view('code');
    }
    function ready() { phase = 'run'; flagged = 0; F.tell(guess === null ? 'It is ready. Try it out!' : 'Good guess. Let us find out!', m.run, 'cheer'); F.stage.bFlag.classList.add('glow'); if (innerWidth < 900) setTimeout(() => F.view('play'), 700); if (guess === null) F.drawer.replaceChildren(h('div', { class: 'ask' }, h('h2', {}, 'Try it'), h('p', { class: 'ask-q', html: BC.rich(m.run) }))); }
    function onFlag() { F.stage.bFlag.classList.remove('glow'); flagged = Date.now(); if (phase === 'steps' && innerWidth < 900) F.view('play'); }
    function onTick(M) { F.light(ed); if (phase !== 'run' || won || !flagged) return; const ms = Date.now() - flagged; let ok = false; try { ok = !!m.done(M); } catch (e) { ok = false; } if ((ok && ms > 1600) || ms > 45000) { won = true; setTimeout(works, ok ? 700 : 0); } }
    function works() {
      if (phase !== 'run') return; phase = 'idea'; const c = ST.ch(ch.id), id = 'm' + i; if (!c.done[id]) ST.star(hints ? 1 : 2); c.done[id] = 1; ST.log({ k: 'build', ch: ch.id, id: `${ch.id}.${i + 1}`, ok: true, hints, solo, sec: Math.round((Date.now() - t0) / 1000) }); if (!celebrated) { celebrated = true; BC.burst('It works!', F.stage.box); BC.confetti(undefined, undefined, 46); snd.win(); }
      const [T, tx] = m.idea, right = m.predict && guess !== null ? guess === m.predict[2] : null; F.tell(right === true ? 'You called it!' : right === false ? 'Surprise! That is how makers learn.' : 'It works!', right === null ? '' : m.predict[3], 'cheer');
      F.drawer.replaceChildren(h('div', { class: 'ask idea' }, h('h2', {}, T), h('p', { class: 'ask-q', html: BC.rich(tx) }), h('button', { type: 'button', class: 'btn go wide', on: { click: () => { F.stage.kill(); next(); } } }, 'Next'), h('p', { class: 'tinker' }, 'Or stay and play: tap any number, change it, and press the flag.'), h('button', { type: 'button', class: 'btn small', on: { click: () => { snd.game('whoosh'); cur = final(); sync(); ed.scripts = cur[sprite]; ed.past = []; ed.render(); } } }, 'Put it back'))); if (innerWidth < 900) setTimeout(() => F.view('code'), 1500);
    }

    /* ---------- begin ---------- */
    if (solo) {
      ed.mode = 'free'; ed.scripts = cur[sprite]; ed.render(); cast(); soloTray(); F.count.textContent = m.solo ? 'Your turn: build it yourself' : 'Build it yourself'; F.tell(m.goal, m.tip || (X.parts.length > 1 ? 'You will need more than one sprite.' : ''), 'happy');
      F.help.append(h('button', { type: 'button', class: 'btn small', on: { click: () => soloHelp(false) } }, 'Hint'), h('button', { type: 'button', class: 'btn small', on: { click: () => soloHelp(true) } }, 'Do one step'));
    } else {
      ed.mode = 'guide'; ed.fillTray(items); F.help.append(h('button', { type: 'button', class: 'btn small', on: { click: showMe } }, 'Show me')); const intro = () => { step(); };
      if (m.first || m.fresh) { F.count.textContent = m.name; ed.scripts = cur[sprite]; ed.render(); cast(); F.tell(m.first || m.fresh, m.goal, 'talk'); F.help.prepend(h('button', { type: 'button', class: 'btn go', on: { click: e => { e.currentTarget.remove(); intro(); } } }, 'Start building')); } else intro();
    }
    F.tools.append(hearBtn(F, ed), h('button', { type: 'button', class: 'btn small undo', on: { click: () => { if (ed.mode === 'free' && ed.undo()) snd.tap(0); } } }, 'Undo'));
    return { kill: () => { clearTimeout(idle); F.stopHearing && F.stopHearing(); F.stage.kill(); BC.closePop(); }, test: { ed, X, F, get k() { return k; }, get phase() { return phase; }, showMe, soloHelp, step, get cur() { return cur; }, next } };
  };
})();
