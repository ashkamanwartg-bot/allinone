/* Eight Strings — questions and bug hunts.
   Guess first, then run the script and see. Wrong tries are free: each one gives a clue, the second one shows the working. */
(function () {
  'use strict';
  const BC = window.BC, h = BC.h, ST = BC.store, snd = BC.snd;
  const tag = b => `{{${BC.DEFS[b.op].cat}:${BC.words(b)}}}`, zoom = () => innerWidth < 600 ? .86 : innerWidth < 1200 ? 1 : 1.2;
  const runs = q => q.code && !Array.isArray(q.code) && (q.see || q.run || q.k === 'spot') && !(q.k === 'fill' && !q.see);
  /* a script in words, with what sits inside a loop said as such */
  const spoken = list => list.map(b => BC.words(b) + (b.body ? ` (inside: ${b.body.length ? spoken(b.body) : 'nothing'})` : '') + (b.else ? ` else (inside: ${b.else.length ? spoken(b.else) : 'nothing'})` : '')).join(', '); BC.spoken = scripts => scripts.map(spoken).join('. ');
  const pics = (scripts, k, o) => h('div', { class: 'code' }, ...scripts.map(s => BC.script(s, k, o)));
  /* which block of the flat list stands on the ??? line */
  const gapAt = code => { const L = code.split('\n').filter(l => l.trim() && l.trim() !== 'else'); return L.findIndex(l => l.includes('???')); };
  const seeing = q => ({ x: 'Pluck’s x', y: 'Pluck’s y', size: 'Pluck’s size', pen: 'Pen size', dir: 'Pluck’s direction' })[(q.see || '').split(':')[0]];

  /* o: {title, qs, cat, next, nextText, again(), level, onEnd(right, total)} */
  BC.quiz = (root, o) => {
    const zu = BC.pluckEl(), big = h('h2', { class: 'big' }), act = h('p', { class: 'act' }), count = h('p', { class: 'count' }), body = h('div', { class: 'q-body' }), dots = h('div', { class: 'dots', 'aria-hidden': 'true' }), foot = h('div', { class: 'q-foot' }); let said = ['', ''], hush = null, i = 0, right = 0, stage = null, stop = null; const list = o.qs.slice(), first = list.length, missed = [];
    const say = (a, b, mood = 'talk', cat) => { if (a !== null) big.innerHTML = BC.rich(a); act.innerHTML = BC.rich(b || ''); act.hidden = !b; zu.set(mood, cat); said = a === null ? [b] : [a, b]; snd.speak(said.filter(Boolean).map(BC.plain).join(' ')); };
    const el = h('section', { class: 'quiz' }, h('div', { class: 'coach' }, h('button', { type: 'button', class: 'zu-b', 'aria-label': 'Say it again', on: { click: () => { snd.start(); snd.speak(BC.plain([big.textContent, act.textContent].join(' ')), { force: true }); } } }, zu, h('span', { class: 'spk', html: BC.SPK })), h('div', { class: 'say', 'aria-live': 'polite' }, count, big, act), dots), body, foot); root.replaceChildren(el);
    const paint = () => dots.replaceChildren(...list.map((q, k) => h('i', { class: k < i ? 'in' : k === i ? 'now' : '' })));
    let watch = null;
    function show() {
      if (stage) { stage.kill(); stage = null; } if (stop) { stop(); stop = null; } if (hush) hush(); if (i >= list.length) return end(); document.querySelectorAll('.burst').forEach(e => e.remove()); const q = list[i], t0 = Date.now(); let tries = 0, solved = false, given; paint(); foot.replaceChildren(); count.textContent = (q.again ? 'One more go' : `${o.title} · ${Math.min(i + 1, first)} of ${first}`) + (q.level && !o.level ? ' · ' + q.level : ''); body.className = 'q-body k-' + q.k; body.replaceChildren(); say(q.q, '', 'talk', o.cat);
      const R = BC.rng(Date.now() % 9973 + i * 31), L = h('div', { class: 'q-left' }), A = h('div', { class: 'q-right' }); let codeBox = null;
      const code = (src, mark, big = 1) => { const s = BC.parse(src, q.procs), f = BC.flat(s); if (mark) mark(f); const n = pics(s, zoom() * (innerWidth < 900 ? 1 : big)); if (codeBox) codeBox.replaceWith(n); else L.append(n); codeBox = n; n._s = s; if (n.isConnected) fit(); return f; };
      /* on a big screen a tall script shrinks a little, so that nothing hides below its box */
      const fit = () => {
        if (innerWidth < 900) return;
        for (const [box, sel] of [[L, '.code svg'], [A, '.opt svg']]) {
          const S = [...box.querySelectorAll(sel)], M = q.k === 'spot' ? null : box.querySelector('.mini'), over = () => box.scrollHeight > box.clientHeight + 2; if (!box.isConnected || q.k === 'spot' || !S.length && !M) continue;
          S.forEach(v => { v.style.width = ''; }); if (M) M.style.flexBasis = ''; if (over()) {
            const W = S.map(v => v.getBoundingClientRect().width), low = S.map((v, n) => .74 * v.viewBox.baseVal.width / W[n]), mw = M && M.offsetWidth, room = box.clientHeight - 38;
            for (let k = .95; k > .4 && over(); k -= .05) { if (!M || S.some(v => v.closest('.code').offsetHeight > room)) S.forEach((v, n) => { v.style.width = W[n] * Math.max(k, Math.min(1, low[n])) + 'px'; v.style.height = 'auto'; }); if (M && M.offsetHeight > room) M.style.flexBasis = Math.max(200, mw * k) + 'px'; }
          } box.classList.toggle('more', over());
        }
      };
      if (watch) watch.disconnect(); watch = new ResizeObserver(fit); watch.observe(L); watch.observe(A);
      /* any script can be heard: one note a block, lit as it sounds */
      const tune = (list, light, ms) => { if (hush) hush(); snd.start(); const f = BC.hear(list, light, () => { hush = null; }, ms); hush = () => { hush = null; f(); }; };
      const hearIt = () => { const M = innerWidth >= 900 && L.querySelector('.mini'); if (codeBox) (M || L).append(h('button', { type: 'button', class: 'btn small hearb', on: { click: () => tune(codeBox._s.flat(), b => { codeBox.querySelectorAll('.run').forEach(e => e.classList.remove('run')); if (b) codeBox.querySelector(`.bk[data-id="${b.id}"]`)?.classList.add('run'); }) } }, h('span', { html: BC.NOTE }), 'Hear the script')); };

      /* a live stage beside the script: it opens after the first guess */
      let lab = null; if (runs(q)) {
        const read = h('p', { class: 'readout', 'aria-live': 'polite' }, 'Guess first. Then you can run it.'), S = stage = new BC.Stage({ noSlow: false, flag: () => read.textContent = 'Running…', tick: M => { if (M.running && M.clock > 2 && !M.threads.length) { M.running = false; S.box.classList.remove('on'); S.bFlag.classList.remove('on'); const n = seeing(q); let t = 'Finished.'; if (n) t = `${n} is ${BC.truth(q, M)}.`; else if (/^var/.test(q.see)) t = `${q.see.slice(4)} is ${BC.truth(q, M)}.`; else if (/^count/.test(q.see)) t = `That happened ${BC.truth(q, M)} times.`; else if (q.k === 'spot') { const z = M.find('Pluck'); t = `Pluck stops at x: ${Math.round(z.x)}, y: ${Math.round(z.y)}.`; } else if (q.see === 'home') t = BC.truth(q, M) ? 'Pluck is back at the start.' : 'Pluck did not get back to the start.'; read.textContent = t; } } });
        S.load(BC.lab(q.k === 'fill' ? { ...q, code: BC.fillIn(q.code, q.o[q.a]) } : q), { grid: true, keys: [] }); S.bFlag.disabled = S.bStop.disabled = S.bSlow.disabled = true; S.box.classList.add('locked'); L.append(h('div', { class: 'mini' }, S.box, h('div', { class: 'mini-row' }, S.ctl, read)));
        lab = { S, open(go, src) { S.box.classList.remove('locked'); S.bFlag.disabled = S.bStop.disabled = S.bSlow.disabled = false; if (src) S.load(BC.lab({ ...q, code: src }), { grid: true }).then(() => go && S.flag()); else if (go) S.flag(); else { S.bFlag.classList.add('glow'); read.textContent = 'Press the flag to test your idea.'; } } };
      }
      const yes = (msg = '') => {
        if (solved) return; solved = true; const ok = !tries && !q.again; if (ok) { right++; ST.star(1); ST.D.streak++; ST.D.best = Math.max(ST.D.best, ST.D.streak); } if (tries && !q.again) { missed.push(q); ST.D.streak = 0; } snd.good(ST.D.streak % 9); ST.log({ k: 'q', id: q.id, ch: q.ch, level: q.level, round: q.round || 1, ok: !tries, tries: tries + 1, first: given, sec: Math.round((Date.now() - t0) / 1000) });
        BC.burst(['Yes!', 'Plink!', 'Lovely!', 'Twang!', 'In tune!'][ST.D.streak % 5], A.isConnected ? A : body); say(null, `${msg ? msg + ' ' : ''}${q.w}`, 'cheer'); body.classList.add('solved'); if (lab) lab.open(false, q.k === 'fill' ? BC.fillIn(q.code, q.o[q.a]) : null); const n = h('button', { type: 'button', class: 'btn go wide', on: { click: () => { snd.tap(3); i++; if (i === first && missed.length) list.push(...missed.map(x => ({ ...(o.fresh ? o.fresh(x) : x), again: true }))); show(); } } }, 'Next'); foot.replaceChildren(n); if (innerWidth >= 900) n.focus({ preventScroll: true }); else n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      const no = (clue, ans) => { if (solved) return; tries++; if (given === undefined) given = ans; snd.soft(); if (tries >= 2) { say(null, `Let us look at it together. ${q.w}`, 'think'); reveal(); } else say(null, clue, 'think'); if (lab && q.k !== 'fill') lab.open(false); };
      let reveal = () => {};

      /* ---------- the ways to answer ---------- */
      if (q.k === 'ear') {
        /* a tune with no script on show. The dots draw its shape, so it can be solved with the sound off too. */
        const parts = q.o.map(o => BC.parse(o, q.procs)), strip = h('div', { class: 'strip', 'aria-hidden': 'true' }), play = (k, box = strip) => { const T = BC.tune(parts[k].flat()), lo = Math.min(...T.map(e => e.i)), hi = Math.max(...T.map(e => e.i), lo + 1); box.replaceChildren(...T.map(e => h('i', { style: `--h:${(e.i - lo) / (hi - lo)}` }))); let n = 0; tune(parts[k].flat(), b => { box.children[n - 1]?.classList.remove('now'); if (b) box.children[n++]?.classList.add('now', 'in'); }, 420); };
        const again = h('button', { type: 'button', class: 'btn go huge', on: { click: () => play(q.a) } }, h('span', { html: BC.NOTE }), 'Listen'); L.classList.add('earbox'); L.append(again, strip, h('p', { class: 'readout' }, 'Each note is one block. Deeper blocks sound higher.')); setTimeout(() => { if (list[i] === q && !solved && snd.ready) play(q.a); }, 1900);
        const order = R.mix(q.o.map((_, k) => k)), btns = order.map(k => { const b = h('button', { type: 'button', class: 'opt blk', 'aria-label': BC.spoken(parts[k]), on: { click: () => { if (solved) return; if (k === q.a) { b.classList.add('yes'); yes(); play(k); } else { b.classList.add('no'); b.disabled = true; no('That script sounds like this. Now press Listen and compare.', `script ${k + 1}`); setTimeout(() => !solved && play(k), 300); } } } }); b.append(pics(parts[k], zoom())); return b; });
        A.append(h('div', { class: 'opts ears' }, ...btns)); reveal = () => btns[order.indexOf(q.a)].classList.add('glow');
      } else if (q.k === 'pick' || q.k === 'fill') {
        const at = q.k === 'fill' ? gapAt(q.code) : -1; if (q.k === 'fill') code(BC.fillIn(q.code, q.o[q.a]), f => { f[at].ghost = true; f[at].blank = true; }); else if (q.code) { code(q.code); hearIt(); }
        const order = R.mix(q.o.map((_, k) => k)), btns = order.map(k => { const blocks = /^::/.test(q.o[k]) || q.k === 'fill', b = h('button', { type: 'button', class: 'opt' + (blocks ? ' blk' : ''), 'aria-label': blocks ? BC.spoken(BC.parse(q.o[k].replace(/^::/, ''), q.procs)) : null, on: { click: () => {
          if (solved) return; if (q.k === 'fill') code(BC.fillIn(q.code, q.o[k]), f => { if (k !== q.a) f[at].bad = true; }); if (k === q.a) { b.classList.add('yes'); yes(); return; } b.classList.add('no'); b.disabled = true;
          if (q.k === 'fill') { const nb = BC.parse(q.o[k], q.procs)[0][0]; no(`${tag(nb)}: ${BC.DEFS[nb.op].help} Is that what we want?`, q.o[k]); if (q.see) lab.open(true, BC.fillIn(q.code, q.o[k])); } else no(lab ? 'Interesting! Press the flag and watch what really happens.' : q.code ? 'Not quite. Read the script from the top, one block at a time.' : 'Not that one. What does each choice really do?', q.o[k]); } } }); b.append(blocks ? pics(BC.parse(q.o[k].replace(/^::/, ''), q.procs), zoom() * (q.code || innerWidth < 900 ? 1 : 1.5)) : h('span', {}, q.o[k])); return b; });
        A.append(h('div', { class: 'opts' }, ...btns)); reveal = () => btns[order.indexOf(q.a)].classList.add('glow');
      } else if (q.k === 'num') {
        if (q.code) { code(q.code); hearIt(); } let s = ''; const out = h('output', { class: 'np-out big-out' }, '?'), put = c => { if (solved) return; snd.tap(+c || 0); if (c === '-') s = s[0] === '-' ? s.slice(1) : '-' + s; else if (c === '<') s = s.slice(0, -1); else if (c === '.') s += s.includes('.') ? '' : '.'; else if (s.length < 7) s += c; out.textContent = s || '?'; };
        const check = () => { if (solved || !/\d/.test(s)) return; const v = Number(s); if (Math.abs(v - q.a) < .001) { out.classList.add('yes'); yes(); } else { no(`${v} is too ${v > q.a ? 'big' : 'small'}. ${lab ? 'Press the flag and watch, or f' : 'F'}ollow the script one block at a time.`, v); s = ''; setTimeout(() => { if (!solved) out.textContent = '?'; }, 700); } };
        const key = (c, l) => h('button', { type: 'button', class: 'key', 'aria-label': l || c, on: { click: () => put(c) } }, { '-': '−', '<': '⌫' }[c] || c); A.append(h('div', { class: 'np inline' }, out, h('div', { class: 'np-keys' }, ...'123456789'.split('').map(c => key(c)), key('-', 'minus'), key('0'), key('<', 'rub out')), h('button', { type: 'button', class: 'btn go wide', on: { click: check } }, 'Check')));
        const kd = e => { if (solved || e.target.closest('dialog, input')) return; if (/^[0-9.\-]$/.test(e.key)) put(e.key); else if (e.key === 'Backspace') put('<'); else if (e.key === 'Enter' && !e.target.closest('button')) check(); }; document.addEventListener('keydown', kd); stop = () => document.removeEventListener('keydown', kd); reveal = () => A.prepend(h('p', { class: 'answer' }, 'The answer is ', h('b', {}, String(q.a)), '. Type it in.'));
      } else if (q.k === 'spot') {
        code(q.code); const box = lab.S.box, bs = q.s.map(([x, y], k) => { const b = h('button', { type: 'button', class: 'mark', style: `left:${(x + 240) / 4.8}%;top:${(180 - y) / 3.6}%`, 'aria-label': `Spot ${'ABCD'[k]}`, on: { click: () => { if (solved) return; if (k === q.a) { b.classList.add('yes'); lab.open(true); yes(); } else { b.classList.add('no'); b.disabled = true; no('Look at x first: is it left or right? Then look at y: is it up or down?', 'ABCD'[k]); } } } }, 'ABCD'[k]); return b; }); box.append(...bs); box.classList.add('spots-on'); say(null, 'Tap a letter on the stage.'); reveal = () => bs[q.a].classList.add('glow');
      } else if (q.k === 'bug') {
        const f = code(q.code, null, 1.25), chosen = b => { if (solved) return; const k = f.findIndex(x => x.id === b.dataset.id); if (k < 0) return; if (k === q.at) { code(q.fix, null, 1.25); yes('You found it! Here is the script after the fix.'); L.classList.add('fixed'); } else { b.classList.add('ok'); no(`${tag(f[k])}: ${BC.DEFS[f[k].op].help} Is that a problem here?`, BC.words(f[k])); } };
        tapBlocks(L, chosen); say(null, 'Tap the block that causes the trouble.'); reveal = () => { const n = L.querySelector(`.bk[data-id="${f[q.at].id}"]`); n && n.classList.add('look', 'stay'); };
      } else if (q.k === 'order') {
        const want = BC.parse(q.code.join('\n'), q.procs), items = R.mix([...q.code, ...(q.extra || [])]).map(c => ({ blocks: BC.parse(c, q.procs)[0] })), tray = h('div', { class: 'drawer' }), work = h('div', { class: 'work' }); body.append(h('div', { class: 'q-build' }, tray, work)); const wants = [want.flat()];
        const ed = new BC.Editor({ tray, work, project: { vars: q.vars || {}, msgs: [], sprites: [{ name: 'Pluck', costumes: [BC.costume('pluck1')] }] }, zoom: zoom(), hint: t => { act.hidden = false; act.textContent = t; } }); ed.sprite = 'Pluck'; ed.fillTray(items); ed.render();
        const check = () => { const d = BC.diffScripts(wants, ed.scripts); if (!d) return yes(); const why = d.kind === 'missing' ? (d.after ? `Look after ${tag(d.after)}. What must happen next?` : 'Which block starts the script?') : d.kind === 'value' ? `Look at ${tag(d.got)}. Something in it changed.` : `Look at ${tag(d.got)}. Is it in the right place?`; no(why, ed.scripts.map(s => BC.listing(s)).join('\n\n')); if (d.got || d.after) { const n = ed.node((d.got || d.after).id); if (n) { n.classList.add('look'); setTimeout(() => n.classList.remove('look'), 2600); } } };
        foot.append(h('button', { type: 'button', class: 'btn', on: { click: () => ed.undo() } }, 'Undo'), h('button', { type: 'button', class: 'btn go wide', on: { click: check } }, 'Check')); reveal = () => { if (!body.querySelector('.model')) body.append(h('div', { class: 'model' }, h('p', {}, 'Build this one:'), pics(wants, zoom() * .85))); }; body._ed = ed; body._want = wants;
      }
      if (L.childNodes.length) body.append(L); else body.classList.add('no-code'); if (A.childNodes.length) body.append(A); else body.classList.add('one'); if (!codeBox && q.k !== 'order') body.classList.add('no-code'); body._q = q;
    }
    function end() {
      if (o.onEnd) o.onEnd(right, first); ST.save(); paint(); foot.replaceChildren(); count.textContent = o.title; body.className = 'q-body fin'; const all = right === first; if (all) { BC.confetti(); snd.win(); } say(all ? 'Every one, first try!' : 'You worked them all out!', all ? 'You really understand this.' : `${right} of ${first} on the first try, and you solved the rest. That is how makers learn.`, 'cheer');
      body.replaceChildren(h('div', { class: 'stars-row', 'aria-hidden': 'true' }, ...Array.from({ length: first }, (_, k) => h('span', { class: k < right ? 'st on' : 'st', style: `--i:${k}`, html: BC.STAR }))), h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn go wide', on: { click: o.next } }, o.nextText || 'Next'), o.again ? h('button', { type: 'button', class: 'btn', on: { click: o.again } }, 'New round') : null, all && BC.jam ? h('button', { type: 'button', class: 'btn', on: { click: () => BC.jam() } }, 'Jam break') : null)); body.querySelector('.go').focus({ preventScroll: true });
    }
    show(); return { kill() { watch && watch.disconnect(); hush && hush(); stage && stage.kill(); stop && stop(); BC.closePop(); }, test: { body, get q() { return list[i]; }, get left() { return list.length - i; } } };
  };
  function tapBlocks(box, f) { box.classList.add('tappable'); const arm = () => box.querySelectorAll('.bk').forEach(b => { b.setAttribute('tabindex', 0); b.setAttribute('role', 'button'); }); arm(); const go = e => { const b = e.target.closest('.bk'); if (b) f(b); }; box.addEventListener('click', go); box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } }); return arm; }
  BC.STAR = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l6.4 13.4 14.6 2-10.7 10.2 2.7 14.6L24 36l-13 7.2 2.7-14.6L3 18.4l14.6-2Z" fill="#FFD035" stroke="#3B2A26" stroke-width="3" stroke-linejoin="round"/><path d="M17 20l6-10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  BC.SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="#3B2A26"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="#3B2A26" stroke-width="2.4" stroke-linecap="round"/></svg>';

  /* ---------- which questions to ask ---------- */
  const roundOf = k => ST.D.round[k] || 1, get = (id, round) => { const [c, lv, n] = id.split('-'), ch = BC.CH[c - 1]; return Object.assign(BC.question(ch, lv, n - 1, round), { round }); };
  const fresh = q => Object.assign(get(q.id, (q.round || 1) + 7), { round: (q.round || 1) + 7 });
  BC.sceneQuiz = (root, ch, level, next) => { const key = ch.id + level, round = roundOf(key), qs = ch[level].map((_, j) => get(`${ch.id}-${level}-${j + 1}`, round)); return BC.quiz(root, { title: { easy: 'Warm up', medium: 'Think harder', hard: 'The summit' }[level] + (round > 1 ? ` · round ${round}` : ''), level, qs, fresh, next, again: () => BC.sceneQuiz(root, ch, level, next), onEnd: () => { ST.ch(ch.id).done[level] = 1; ST.D.round[key] = round + 1; } }); };
  /* old questions come back: the missed ones first, then a mix from chapters already seen */
  BC.reviewIds = (chs, n) => { const last = {}; ST.D.log.filter(e => e.k === 'q' && chs.includes(e.ch)).forEach(e => last[e.id] = e.ok); const miss = Object.keys(last).filter(k => !last[k]), R = BC.rng(Math.floor(Date.now() / 1000) % 99991), pool = R.mix(chs.flatMap(c => BC.LEVELS_Q.slice(0, 2).flatMap(l => BC.CH[c - 1][l].map((_, j) => `${c}-${l}-${j + 1}`)))); return [...new Set([...R.mix(miss), ...pool])].slice(0, n); };
  BC.sceneReview = (root, chs, n, title, next, nextText) => { const R = BC.rng(Date.now() % 9973); return BC.quiz(root, { title, qs: BC.reviewIds(chs, n).map(id => get(id, R.int(2, 40))), fresh, next, nextText }); };

  /* ---------- bug hunts: watch it go wrong, find the block, choose the repair, watch it work ---------- */
  BC.sceneBugs = (root, ch, next) => {
    let n = 0, F; const last = BC.after(ch, ch.missions.length - 1);
    function hunt() {
      if (F) F.stage.kill(); if (n >= ch.bugs.length) { ST.ch(ch.id).done.bugs = 1; ST.save(); return next(); } const b = ch.bugs[n], t0 = Date.now(); let miss = 0, phase = 'find', first; const scripts = BC.parse(b.code, ch.project.procs), flat = BC.flat(scripts);
      F = BC.labFrame({ cls: 'bughunt', stage: { flag: () => { F.stage.bFlag.classList.remove('glow'); if (innerWidth < 900) F.view('play'); } } }); root.replaceChildren(F.el); F.count.textContent = `Knot ${n + 1} of ${ch.bugs.length}`; F.castFor(ch.project.sprites, b.sprite, s => { snd.soft(); if (s !== b.sprite) F.tell(`The knot is in ${b.sprite}’s script.`, '', 'think'); });
      const load = s => F.stage.load(BC.build(ch, { ...last, [b.sprite]: s }, { show: BC.showAt(ch, 99) }), { keys: ch.keys }), draw = s => { F.work.replaceChildren(...s.map(x => BC.script(x, F.zoom([s])))); arm(); }; const arm = tapBlocks(F.work, el => pick(el)); draw(scripts); load(scripts); F.stage.bFlag.classList.add('glow');
      F.tell(b.say, 'Run it if you like. Then tap the block that causes it.', 'think'); F.tools.remove();
      const card = (...k) => F.drawer.replaceChildren(h('div', { class: 'ask' }, ...k)); card(h('h2', {}, 'Find the knot'), h('div', { class: 'bugpic', html: BC.pic('knot') }), h('p', { class: 'ask-q' }, 'The Hush drifted through and one block went wrong. Which one?')); F.help.append(h('button', { type: 'button', class: 'btn small', on: { click: () => { miss += 2; clue(); } } }, 'Hint'));
      const clue = () => { const e = F.work.querySelector(`.bk[data-id="${flat[b.at].id}"]`); if (!e) return; if (miss > 2) { e.classList.add('look', 'stay'); F.tell('Look closely at this one.', '', 'think'); } else F.tell('Here is a clue.', `It is a **${BC.CATS[BC.DEFS[flat[b.at].op].cat].n}** block.`, 'think', BC.DEFS[flat[b.at].op].cat); };
      function pick(el) {
        if (phase !== 'find') return; const k = flat.findIndex(x => x.id === el.dataset.id); if (k < 0) return; if (k !== b.at) { miss++; if (first === undefined) first = BC.words(flat[k]); snd.soft(); el.classList.add('ok'); F.tell(`${tag(flat[k])} does its job.`, miss > 1 ? '' : 'Keep looking. Which block breaks the story?', 'think'); if (miss > 2) setTimeout(clue, 900); return; }
        phase = 'fix'; F.work.querySelectorAll('.look').forEach(e => e.classList.remove('look', 'stay')); el.classList.add('bad'); snd.good(2); F.help.hidden = true; F.tell('Found it!', 'Now, how should we repair it?', 'happy', BC.DEFS[flat[k].op].cat); const R = BC.rng(t0 % 9973);
        card(h('h2', {}, 'Choose the repair'), ...R.mix(b.o.map((_, i) => i)).map(i => h('button', { type: 'button', class: 'opt', on: { click: e => { if (phase !== 'fix') return; if (i !== b.a) { miss++; if (first === undefined) first = b.o[i]; snd.soft(); e.currentTarget.classList.add('no'); e.currentTarget.disabled = true; F.tell('That would not cure it.', 'Think about what should happen instead.', 'think'); return; } fixed(); } } }, b.o[i])));
        if (innerWidth < 900) F.view('code');
      }
      function fixed() {
        phase = 'done'; const s = BC.parse(BC.repaired(b), ch.project.procs); draw(s); load(s).then(() => { F.stage.bFlag.classList.add('glow'); }); BC.burst('Untied!', F.work); snd.win(); if (!miss) ST.star(2); else ST.star(1); ST.log({ k: 'bug', ch: ch.id, id: `${ch.id}-bug-${n + 1}`, ok: !miss, tries: miss + 1, first, sec: Math.round((Date.now() - t0) / 1000) }); F.tell('Repaired!', b.w, 'cheer'); card(h('h2', {}, 'Knot untied'), h('p', { class: 'ask-q' }, 'Run it again and check your repair.'), h('button', { type: 'button', class: 'btn go wide', on: { click: () => { n++; hunt(); } } }, 'Next')); if (innerWidth < 900) F.view('code');
      }
      F.test = { b, flat, pick, get phase() { return phase; } };
    }
    hunt(); return { kill: () => F.stage.kill(), get test() { return F.test; }, get F() { return F; } };
  };
})();
