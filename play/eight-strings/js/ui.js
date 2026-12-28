/* Eight Strings — shared page parts: saving, tappable words, Pluck, confetti, the stage, and typing a name. */
(function () {
  'use strict';
  const BC = window.BC, h = BC.h, KEY = 'eight-strings', INK = BC.INK;
  BC.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- saving (this browser only) ---------- */
  const blank = { help: '', ch: {}, stars: 0, streak: 0, best: 0, log: [], proj: {}, words: {}, studio: null, round: {}, days: [] }; let D; try { D = Object.assign({}, blank, JSON.parse(localStorage.getItem(KEY))); } catch (e) { D = Object.assign({}, blank); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { /* storage blocked: the app still works */ } };
  BC.store = { D, save, ch: id => D.ch[id] = D.ch[id] || { at: 0, done: {} }, wipe() { for (const k in D) delete D[k]; Object.assign(D, JSON.parse(JSON.stringify(blank))); save(); },
    star(n = 1) { D.stars += n; save(); const s = document.getElementById('stars'); if (s) { s.textContent = D.stars; s.parentElement.classList.remove('bump'); void s.offsetWidth; s.parentElement.classList.add('bump'); } },
    log(e) { D.log.push(Object.assign({ t: Date.now() }, e)); if (D.log.length > 1500) D.log.splice(0, D.log.length - 1500); const d = new Date().toISOString().slice(0, 10); if (!D.days.includes(d)) D.days.push(d); save(); } };

  /* ---------- words you can tap ----------  `code` becomes a coloured block chip, **bold** stays bold */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  BC.chip = (text, cat) => `<span class="chip w" style="--c:${(BC.CATS[cat] || BC.CATS.variables).c}">${esc(text)}</span>`;
  BC.chipOf = b => BC.chip(BC.words(b), BC.DEFS[b.op].cat);
  const wrap = s => esc(s).split(/(\s+)/).map(w => /\S/.test(w) ? `<span class="w">${w}</span>` : w).join('');
  BC.rich = s => String(s).split(/(\{\{[^}]*\}\}|\*\*[^*]+\*\*)/).map(p => { let m; if ((m = /^\{\{(\w+):([\s\S]*)\}\}$/.exec(p))) return BC.chip(m[2], m[1]); if ((m = /^\*\*([\s\S]+)\*\*$/.exec(p))) return `<strong>${wrap(m[1])}</strong>`; return wrap(p); }).join('');
  BC.plain = s => String(s).replace(/\{\{\w+:([\s\S]*?)\}\}/g, '$1').replace(/\*\*/g, '');
  document.addEventListener('click', e => { const w = e.target.closest('.w'); if (!w || w.closest('button, a')) return; w.classList.add('said'); BC.snd.start(); BC.snd.tap(w.textContent.length); BC.snd.speak(w.textContent.replace(/[.,!?…“”]/g, ''), { force: true, rate: .8, end: () => w.classList.remove('said') }); setTimeout(() => w.classList.remove('said'), 1400); });

  /* ---------- Pluck, who turns the colour of the block on show ---------- */
  BC.pluckEl = (cls = '') => {
    const el = h('div', { class: 'pluck ' + cls, 'aria-hidden': 'true' }); let mood = 'happy', cat = '';
    const draw = () => { const c = BC.CATS[cat], col = c ? { c: c.c, d: c.d, l: '#FFF6D6', } : {}; el.innerHTML = `<svg viewBox="-6 -8 232 196">${BC.pluck({ mood, pose: mood === 'cheer' ? 'jump' : 'stand', ...col })}</svg>`; }; draw();
    el.set = (m, k) => { if (k !== undefined && k !== cat) { cat = k; el.classList.remove('shift'); void el.offsetWidth; el.classList.add('shift'); } if (m) mood = m; el.dataset.mood = mood; draw(); }; return el;
  };

  /* ---------- small celebrations ---------- */
  BC.confetti = (x = innerWidth / 2, y = innerHeight / 3, n = 70) => {
    if (BC.calm) return; const c = h('canvas', { class: 'fx' }); c.width = innerWidth; c.height = innerHeight; document.body.append(c); const g = c.getContext('2d'), P = Array.from({ length: n }, (_, i) => ({ x, y, vx: (Math.random() - .5) * 15, vy: -Math.random() * 13 - 3, r: Math.random() * 6, s: 6 + Math.random() * 9, c: ['#F6C445', '#E4572E', '#5E9E3A', '#3E7FC1', '#FBFAF3'][i % 5], k: i % 3 })); let t = 0;
    (function f() { g.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy = Math.min(3.2, p.vy + .34); p.vx = p.vx * .965 + Math.sin((t + p.s * 9) / 16) * .22; p.r += .05 + p.vx * .012; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.beginPath(); /* petals and leaves */ if (p.k === 0) g.ellipse(0, 0, p.s * .72, p.s * .4, 0, 0, 7); else { g.moveTo(-p.s * .8, 0); g.quadraticCurveTo(0, -p.s * .8, p.s * .8, 0); g.quadraticCurveTo(0, p.s * .5, -p.s * .8, 0); } g.fill(); g.restore(); }); if (t++ < 190 && c.isConnected) requestAnimationFrame(f); else c.remove(); })();
  };
  BC.burst = (word, at) => { const r = at ? at.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 }, b = h('div', { class: 'burst', 'aria-hidden': 'true', style: `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px` }, h('b', {}, word)); document.body.append(b); setTimeout(() => b.remove(), 1300); };

  /* ---------- the stage: canvas, mouse, keys and on-screen pad ---------- */
  const NAME = { ' ': 'space', ArrowUp: 'up arrow', ArrowDown: 'down arrow', ArrowLeft: 'left arrow', ArrowRight: 'right arrow' }, ICON = { 'up arrow': '▲', 'down arrow': '▼', 'left arrow': '◀', 'right arrow': '▶', space: 'space' }; let live = null;
  const typing = e => e.target.closest && e.target.closest('input, textarea, select, dialog[open], .pop');
  addEventListener('keydown', e => { if (!live || typing(e) || e.ctrlKey || e.metaKey || e.altKey) return; const k = NAME[e.key] || (/^[a-z0-9]$/i.test(e.key) ? e.key.toLowerCase() : null); if (!k) return; if (k === 'space' && e.target.closest && e.target.closest('button, a, [role=button]')) return; if (NAME[e.key] && live.M.running) e.preventDefault(); live.M.key(k, true); });
  addEventListener('keyup', e => { const k = NAME[e.key] || e.key.toLowerCase(); live && live.M.key(k, false); }); addEventListener('blur', () => live && live.M.keys.clear());
  class Stage {
    constructor(o = {}) {
      this.o = o; this.cv = h('canvas', { width: 960, height: 720, tabindex: 0, 'aria-label': 'The stage' }); this.pad = h('div', { class: 'pad-keys' }); this.box = h('div', { class: 'stage' }, this.cv); this.idle = h('button', { type: 'button', class: 'bigflag', 'aria-label': 'Press the green flag', on: { click: () => this.flag() } }, h('span', { html: FLAG })); if (o.big) this.box.append(this.idle);
      this.bFlag = h('button', { type: 'button', class: 'btn flag', 'aria-label': 'Green flag: start', title: 'Start', html: FLAG, on: { click: () => this.flag() } }); this.bStop = h('button', { type: 'button', class: 'btn stop', 'aria-label': 'Stop', title: 'Stop', html: STOP, on: { click: () => this.stop() } });
      this.bSlow = h('button', { type: 'button', class: 'btn slow', 'aria-pressed': 'false', 'aria-label': 'Slow motion', title: 'Slow motion: see and hear each block', on: { click: () => this.setSlow(!this.M.slow) } }, h('span', { html: SNAIL }), h('span', { class: 'lab-t' }, 'Slow motion'));
      this.ctl = h('div', { class: 'ctl' }, this.bFlag, this.bStop, o.noSlow ? null : this.bSlow, this.pad);
      this.M = new BC.Machine(this.cv, { on: (k, d) => this.event(k, d), over: (x, m) => this.over(x, m) }); this.trail = [];
      const pos = this.pos = e => { const r = this.cv.getBoundingClientRect(); this.M.mouse.x = Math.max(-240, Math.min(240, (e.clientX - r.left) / r.width * 480 - 240)); this.M.mouse.y = Math.max(-180, Math.min(180, 180 - (e.clientY - r.top) / r.height * 360)); };
      addEventListener('pointermove', this.mv = e => { if (!this.cv.isConnected) { removeEventListener('pointermove', this.mv); return; } if (e.target === this.cv || this.M.mouse.down) pos(e); });
      this.cv.addEventListener('pointerdown', e => { BC.snd.start(); live = this; pos(e); this.M.mouse.down = true; this.cv.focus({ preventScroll: true }); try { this.cv.setPointerCapture(e.pointerId); } catch (er) { /* synthetic event */ } if (this.M.p) { this.M.click(this.M.mouse.x, this.M.mouse.y); } }); ['pointerup', 'pointercancel'].forEach(n => this.cv.addEventListener(n, () => this.M.mouse.down = false));
    }
    async load(project, o = {}) {
      this.strobe = o.strobe; this.loading = true; await this.M.load(project); this.loading = false; this.M.grid = o.grid; this.M.draw(); this.keysFor(o.keys || []);
      if (!this.P) { this.P = new BC.Player(this.M); this.P.tick = m => { if (m.running && this.strobe && m.clock % 3 === 0) { const s = m.find(this.strobe), l = this.trail.at(-1); if (s && (!l || Math.hypot(l[0] - s.x, l[1] - s.y) > .5)) this.trail.push([s.x, s.y]); } this.o.tick && this.o.tick(m); }; } live = this; if (this.early) { this.early = false; this.flag(); } return this;
    }
    keysFor(keys) {
      this.pad.replaceChildren(); this.box.querySelector('.touch')?.remove(); if (!keys.length) return; keys.forEach(k => this.pad.append(h('kbd', { title: k }, ICON[k] || k)));
      const t = h('div', { class: 'touch' + (keys.includes('a') ? ' two' : '') }); ['a', 'w', 's', 'd', 'left arrow', 'right arrow', 'up arrow', 'down arrow', 'space'].filter(k => keys.includes(k)).forEach(k => { const b = h('button', { type: 'button', class: 'tk ' + k.replace(' ', '-'), 'aria-label': k }, ICON[k] === 'space' ? '●' : ICON[k] || k.toUpperCase()); const dn = e => { e.preventDefault(); BC.snd.start(); live = this; this.M.key(k, true); b.classList.add('on'); }, up = () => { this.M.key(k, false); b.classList.remove('on'); }; b.addEventListener('pointerdown', dn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, up)); b.addEventListener('contextmenu', e => e.preventDefault()); t.append(b); }); this.box.append(t);
    }
    flag() { BC.snd.start(); if (this.loading) { this.early = true; return; } live = this; this.trail = []; this.idle.classList.add('gone'); this.M.reset(); this.M.flag(); this.cv.focus({ preventScroll: true }); this.o.flag && this.o.flag(); }
    stop() { this.M.stop(); this.M.keys.clear(); this.M.draw(); this.o.stopped && this.o.stopped(); }
    setSlow(v) { this.M.slow = v; this.bSlow.setAttribute('aria-pressed', v); BC.snd.tap(3); this.o.slow && this.o.slow(v); }
    event(k, d) { if (k === 'sound') { this.M.count['sound ' + d.n] = (this.M.count['sound ' + d.n] || 0) + 1; BC.snd.game(d.n, d.pitch); } else if (k === 'note') { this.M.count['note ' + d.n] = (this.M.count['note ' + d.n] || 0) + 1; BC.snd.note(d.n, d.beats * .95, d.inst); this.o.note && this.o.note(d); } else if (k === 'ask') this.asking(d); else if (k === 'beat') { const s = (d.T.src.scripts || []).find(q => BC.flat([q]).includes(d.b)); BC.snd.block(BC.DEFS[d.b.op].cat, s ? BC.flat([s]).indexOf(d.b) : 0, .7); } else if (k === 'start' || k === 'stop') { this.box.classList.toggle('on', k === 'start'); this.bFlag.classList.toggle('on', k === 'start'); } }
    /* the ask block: a box to type in, at the bottom of the stage */
    asking(q) { const old = this.box.querySelector('.askbox'); if (old) old.remove(); if (!q) return; const i = h('input', { type: 'text', maxlength: 24, 'aria-label': q.q, autocomplete: 'off', placeholder: 'Type here' }), f = h('form', { class: 'askbox', on: { submit: e => { e.preventDefault(); BC.snd.tap(4); this.M.answer(i.value.trim()); this.cv.focus({ preventScroll: true }); } } }, h('label', {}, q.q), h('span', {}, i, h('button', { class: 'btn go small' }, 'OK'))); this.box.append(f); i.focus({ preventScroll: true }); }
    over(x) { if (!this.trail.length || !this.strobe) return; x.save(); x.lineWidth = 2; this.trail.slice(-60).forEach(([a, b]) => { x.beginPath(); x.arc(a + 240, 180 - b, 16, 0, 7); x.strokeStyle = 'rgba(255,255,255,.75)'; x.setLineDash([4, 4]); x.stroke(); }); x.restore(); }
    kill() { this.P && this.P.kill(); if (live === this) live = null; }
  }
  const FLAG = '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M7 27V4c5-4 9 3 17-1v13c-8 4-12-3-17 1" fill="#2FBF4A" stroke="#3B2A26" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>', STOP = '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M10 3h10l7 7v10l-7 7H10l-7-7V10Z" fill="#FF5C6C" stroke="#3B2A26" stroke-width="3" stroke-linejoin="round"/></svg>', SNAIL = '<svg viewBox="0 0 34 26" aria-hidden="true"><path d="M3 23h23c5 0 6-5 5-9M28 13l1-6M32 13l1-6" fill="none" stroke="#3B2A26" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="13" r="9" fill="#B594FF" stroke="#3B2A26" stroke-width="3"/><path d="M14 13c0-3 4-3 4 0s-6 5-8 1" fill="none" stroke="#3B2A26" stroke-width="2.4" stroke-linecap="round"/></svg>';
  Object.assign(BC, { Stage, FLAG, STOP, SNAIL });

  /* ---------- typing a name, letter by letter: used for variables, new blocks and the word wall ----------
     help: 'guide' shows the word, 'hint' shows the first letter and the gaps, 'master' shows gaps only */
  BC.speller = (word, o = {}) => {
    const letters = [...word.toLowerCase()], box = h('div', { class: 'speller' }), slots = h('div', { class: 'slots', role: 'img', 'aria-label': 'Letters so far' }), msg = h('p', { class: 'sp-msg', 'aria-live': 'polite' }); let i = 0, miss = 0, slips = 0; const help = o.help || 'guide', V = 'aeiou';
    const skip = () => { while (letters[i] === ' ') i++; }; const draw = () => { slots.replaceChildren(...letters.map((c, k) => c === ' ' ? h('i', { class: 'gap' }) : h('b', { class: (k < i ? 'in ' : k === i ? 'now ' : '') + (V.includes(c) && (k < i) ? 'v' : '') }, k < i ? c : (help === 'guide' || (help === 'hint' && !k) || (k === i && miss > 1)) ? h('span', { class: 'faint' }, c) : ''))); keys.querySelectorAll('button').forEach(b => b.classList.toggle('glow', miss > 1 && b.dataset.k === letters[i])); };
    const hit = c => { if (i >= letters.length) return; if (c === letters[i]) { BC.snd.block('variables', i); BC.snd.speak(c, { rate: 1.1 }); i++; miss = 0; skip(); draw(); msg.textContent = ''; if (i >= letters.length) { document.removeEventListener('keydown', kd, true); msg.textContent = 'That spells ' + word + '!'; BC.snd.good(2); setTimeout(() => { BC.snd.speak(word); o.done && o.done(slips); }, 350); } } else { miss++; slips++; BC.snd.soft(); msg.textContent = miss > 1 ? `Look for the letter ${letters[i]}.` : 'Not that one yet. Try again.'; draw(); } };
    const kd = e => { if (!box.isConnected) { document.removeEventListener('keydown', kd, true); return; } if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); hit(e.key.toLowerCase()); } };
    const keys = h('div', { class: 'abc' }, ...['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(r => h('div', {}, ...[...r].map(c => h('button', { type: 'button', 'data-k': c, class: V.includes(c) ? 'v' : '', 'aria-label': c, on: { click: () => hit(c) } }, c))))); document.addEventListener('keydown', kd, true); skip(); box.append(slots, msg, keys); draw(); return box;
  };
  /* a simple dialog */
  BC.dialog = (title, body, o = {}) => { const d = h('dialog', { class: 'dlg ' + (o.cls || ''), 'aria-label': title }, h('div', { class: 'dlg-in' }, h('div', { class: 'dlg-top' }, h('h2', {}, title), o.lock ? null : h('button', { type: 'button', class: 'x', 'aria-label': 'Close', on: { click: () => d.close() } }, '×')), body)); document.body.append(d); d.addEventListener('close', () => { d.remove(); o.closed && o.closed(); }); d.addEventListener('click', e => { if (e.target === d && !o.lock) d.close(); }); if (o.lock) d.addEventListener('cancel', e => e.preventDefault()); d.tabIndex = -1; d.showModal(); d.focus({ preventScroll: true }); return d; };
  BC.esc = esc;
})();
