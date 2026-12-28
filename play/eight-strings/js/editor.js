/* Eight Strings — the workspace: tray, dragging, snapping, tapping, and changing values.
   Two ways of working:
     guide  the workspace is worked out from the plan, and one glowing place waits for the next block
     free   the learner builds anything; undo, copy and delete are always there */
(function () {
  'use strict';
  const BC = window.BC, h = (tag, a = {}, ...k) => { const e = document.createElement(tag); for (const q in a) { if (q === 'html') e.innerHTML = a[q]; else if (/^aria-/.test(q)) { if (a[q] !== null && a[q] !== undefined) e.setAttribute(q, String(a[q])); } else if (q === 'on') for (const n in a.on) e.addEventListener(n, a.on[n]); else if (a[q] !== null && a[q] !== undefined && a[q] !== false) e.setAttribute(q, a[q] === true ? '' : a[q]); } k.flat().forEach(c => c !== null && c !== undefined && c !== false && e.append(c)); return e; };
  BC.h = h;
  const KEYS = ['space', 'up arrow', 'down arrow', 'left arrow', 'right arrow', 'any', ...'abcdefghijklmnopqrstuvwxyz', ...'0123456789'];

  /* ---------- pop-up for changing a value ---------- */
  let pop = null; const closePop = () => { if (pop) { pop.remove(); pop = null; document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', popKeys, true); } };
  /* `back` finds the block that opened a panel, so keyboard focus can return to it */
  let back = ''; const sel = e => !e || !e.dataset ? '' : e.dataset.arg ? `.leaf[data-of="${e.dataset.of}"][data-arg="${e.dataset.arg}"]` : e.dataset.id ? `.bk[data-id="${e.dataset.id}"]` : '';
  const outside = e => { if (pop && !pop.contains(e.target)) { back = ''; closePop(); } }; let popDo = null;
  function popKeys(e) { if (!pop) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePop(); const b = back && document.querySelector('.work ' + back); back = ''; if (b) b.focus({ preventScroll: true }); } else if (popDo) popDo(e); }
  function openPop(anchor, body, cls = '') {
    closePop(); back = sel(anchor.closest('.leaf[data-arg]') || anchor.closest('.bk')); pop = h('div', { class: 'pop ' + cls, role: 'dialog', 'aria-label': 'Change this value' }, body); document.body.append(pop); const r = anchor.getBoundingClientRect(), w = pop.offsetWidth, H = pop.offsetHeight, below = r.bottom + 12 + H < innerHeight;
    /* below if it fits, otherwise beside, so the instructions stay readable */
    const beside = !below && r.right + 18 + w < innerWidth; pop.style.left = (beside ? r.right + 18 : Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))) + 'px'; pop.style.top = (below ? r.bottom + 12 : beside ? Math.max(8, Math.min(innerHeight - H - 8, r.top - 40)) : Math.max(8, r.top - H - 12)) + 'px'; popDo = null; setTimeout(() => { document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', popKeys, true); }); return pop;
  }
  function numberPad(anchor, start, type, done, tip) {
    let s = '', fresh = true; const out = h('output', { class: 'np-out' }, String(start === '' ? '0' : start)), show = () => out.textContent = s === '' ? '0' : s;
    const put = c => { BC.snd.tap(+c || 0); if (fresh) { s = ''; fresh = false; } if (c === '-') s = s.startsWith('-') ? s.slice(1) : '-' + s; else if (c === '.') { if (!s.includes('.')) s += s ? '.' : '0.'; } else if (c === '<') s = s.slice(0, -1); else if (s.replace(/\D/g, '').length < 6) s = (s === '0' ? '' : s === '-0' ? '-' : s) + c; show(); };
    const ok = () => { closePop(); done(fresh ? start : s === '' || s === '-' ? 0 : Number(s)); };
    const key = (c, l, cl = '') => h('button', { type: 'button', class: 'key ' + cl, 'aria-label': l || c, on: { click: () => put(c) } }, c === '<' ? '⌫' : c === '-' ? '−' : c);
    const pad = h('div', { class: 'np' }, tip ? h('p', { class: 'np-tip' }, tip) : null, out, type === 'd' ? dial(() => Number(fresh ? start : s) || 0, v => { s = String(v); fresh = false; show(); }) : null, h('div', { class: 'np-keys' }, ...'123456789'.split('').map(c => key(c)), key('-', 'minus', 'alt'), key('0'), key('.', 'point', 'alt')), h('div', { class: 'np-row' }, key('<', 'rub out', 'alt'), h('button', { type: 'button', class: 'btn go', on: { click: ok } }, 'Done')));
    openPop(anchor, pad, 'pad'); popDo = e => { if (/^[0-9.\-]$/.test(e.key)) { e.preventDefault(); put(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); put('<'); } else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); ok(); } }; pop.tabIndex = -1; pop.focus();
  }
  function dial(get, set) {
    const s = BC.svgEl('svg', { viewBox: '-62 -62 124 124', class: 'dial', role: 'img', 'aria-label': 'Direction dial: 0 is up, 90 is right' }), hand = BC.svgEl('path', { d: 'M0 6 V-36 M-9 -28 L0 -40 L9 -28', fill: 'none', stroke: '#FF3B8D', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); s.append(BC.svgEl('circle', { r: 46, fill: '#EAF1FF', stroke: BC.INK, 'stroke-width': 3 }));
    [[0, 0, -52], [90, 53, 0], [180, 0, 56], [-90, -52, 0]].forEach(([d, x, y]) => { const t = BC.svgEl('text', { x, y: y + 4, 'text-anchor': 'middle', class: 'dt' }); t.textContent = d; s.append(t); }); s.append(hand); const turn = () => hand.setAttribute('transform', `rotate(${get()})`); turn();
    const mv = e => { const r = s.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; set(Math.round(a / 15) * 15 || 0); turn(); }; s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); mv(e); s.onpointermove = mv; }); s.addEventListener('pointerup', () => s.onpointermove = null); return s;
  }
  function textBox(anchor, start, done, tip) {
    const i = h('input', { type: 'text', value: start ?? '', maxlength: 40, 'aria-label': 'Type the words' }), ok = () => { closePop(); const v = i.value; done(v.trim() !== '' && !isNaN(v) ? Number(v) : v); }; openPop(anchor, h('form', { class: 'tx', on: { submit: e => { e.preventDefault(); ok(); } } }, tip ? h('p', { class: 'np-tip' }, tip) : null, i, h('button', { class: 'btn go' }, 'Done'))); i.focus(); i.select();
  }
  function menu(anchor, opts, cur, done, tip) { openPop(anchor, h('div', { class: 'mn' }, tip ? h('p', { class: 'np-tip' }, tip) : null, h('div', { class: 'mn-list' }, ...opts.map(o => h('button', { type: 'button', class: 'mi' + (String(o) === String(cur) ? ' cur' : ''), on: { click: () => { BC.snd.tap(2); closePop(); done(o); } } }, /^#/.test(o) ? h('i', { class: 'sw', style: 'background:' + o }) : null, /^#/.test(o) ? (COLN[o] || o) : o)))), 'menu'); pop.querySelector('.cur, .mi').focus(); }
  const COLN = { '#ff3b8d': 'pink', '#ffd035': 'yellow', '#4fe3f0': 'sky blue', '#7cffb2': 'mint', '#b594ff': 'purple', '#ff7a2f': 'orange', '#ffffff': 'white' };

  /* ---------- the editor ---------- */
  class Editor {
    constructor(o) {
      this.o = o; this.tray = o.tray; this.work = o.work; this.project = o.project; this.zoom = o.zoom || 1; this.mode = 'free'; this.scripts = []; this.past = []; this.held = null;
      this.work.addEventListener('pointerdown', e => this.down(e, 'work')); this.tray.addEventListener('pointerdown', e => this.down(e, 'tray'));
      this.work.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const a = e.target.closest('.leaf[data-arg], .drop-here, .tray-item'); if (a && a.matches('.leaf')) { e.preventDefault(); this.tapArg(a); } else if (!a && this.mode === 'free' && e.target.matches('.bk')) { e.preventDefault(); this.tapBlock(e.target.dataset.id, e.target); } } });
    }
    options(type) {
      const p = this.project, others = p.sprites.map(s => s.name).filter(n => n !== this.sprite), me = p.sprites.find(s => s.name === this.sprite) || p.sprites[0];
      return { key: KEYS, stop: ['all', 'this script', 'other scripts in sprite'], clone: ['myself', ...others], goto: ['random position', 'mouse-pointer', ...others], towards: ['mouse-pointer', ...others], touching: ['mouse-pointer', 'edge', ...others], costume: me.costumes.map(c => c.name), effect: ['color', 'ghost', 'brightness'], sfx: ['pitch'], sound: BC.SOUNDS, rot: ['left-right', "don't rotate", 'all around'], front: ['front', 'back'], penparam: ['color', 'saturation', 'brightness'], costnum: ['number', 'name'], v: [...Object.keys(p.vars || {}), ...Object.keys(me.locals || {})], msg: p.msgs && p.msgs.length ? p.msgs : ['message1'], c: Object.keys(COLN), backdrop: (p.backdrops || []).map(b => b.name), prop: ['x position', 'y position', 'direction', 'costume #', 'size'], of: others, l: Object.keys(p.lists || {}), inst: BC.INSTRUMENTS.filter(i => i !== 'harp') }[type] || [];
    }
    edit(anchor, type, cur, done, tip) {
      if (type === 'n' || type === 'd') return numberPad(anchor, cur, type, done, tip); if (type === 's') return typeof cur === 'number' || cur === '' ? numberPad(anchor, cur, 'n', done, tip) : textBox(anchor, cur, done, tip);
      menu(anchor, this.options(type), cur, done, tip);
    }

    /* ---------- drawing ---------- */
    render() {
      closePop(); const keep = this.work.scrollTop, at = document.activeElement, was = this.work.contains(at) && sel(at) || back; back = ''; this.work.classList.toggle('free', this.mode === 'free'); this.work.replaceChildren(...this.scripts.map((s, i) => { const v = BC.script(s, this.zoom, { live: true }); v.dataset.i = i; return v; }));
      if (this.mode === 'free' && !this.scripts.length) this.work.append(h('p', { class: 'empty' }, 'Drag a block here to begin.')); if (this.mode === 'free') this.scripts.forEach(s => BC.flat([s]).forEach(b => { const e = this.node(b.id); if (e) { e.setAttribute('tabindex', 0); e.setAttribute('role', 'group'); e.setAttribute('aria-label', BC.words(b) + '. Press Enter for more.'); } })); if (was) { const e = this.work.querySelector(was); if (e) e.focus({ preventScroll: true }); } this.work.scrollTop = keep;
      const g = this.work.querySelector('.ghost, .hot, .out'); if (g) requestAnimationFrame(() => { const r = g.getBoundingClientRect(), w = this.work.getBoundingClientRect(); if (r.top < w.top + 8 || r.bottom > w.bottom - 20) this.work.scrollBy({ top: r.top - w.top - w.height * .35, behavior: BC.calm ? 'auto' : 'smooth' }); if (r.left + 40 > w.right) this.work.scrollBy({ left: r.left - w.left - 30 }); else if (r.left < w.left) this.work.scrollBy({ left: r.left - w.left - 30 }); });
    }
    /* items: [{blocks, cat, glow}] ; shown under category names */
    fillTray(items, o = {}) {
      this.items = items; this.tray.replaceChildren(); let last = null; const row = matchMedia('(max-width: 899px)').matches, lab = this.tray.closest('.lab');
      /* long blocks ask for a wider palette, so their words stay readable */
      if (lab && !row) { const most = Math.max(0, ...items.map(it => BC.script(it.blocks, 1).W)); lab.style.setProperty('--need', Math.ceil(most * Math.min(this.zoom, .84) + 34) + 'px'); }
      const W = this.tray.clientWidth - 30;
      items.forEach((it, i) => {
        const cat = BC.DEFS[it.blocks[0].op].cat; if (cat !== last && !row) { this.tray.append(h('h3', { class: 'cat', style: `--c:${BC.CATS[cat].c}`, 'data-cat': cat }, BC.CATS[cat].n)); last = cat; }
        let k = this.zoom; const v = BC.script(it.blocks, k); if (!row && v.W * k > W) { k = Math.max(.68, W / v.W); v.setAttribute('width', v.W * k); v.setAttribute('height', v.H * k); v.dataset.k = k; }
        const b = h('div', { class: 'tray-item', 'data-n': i, tabindex: 0, role: 'button', 'aria-label': 'Block: ' + it.blocks.map(BC.words).join(', ') }, v); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.tapTray(i, b); } }); this.tray.append(b);
      });
      if (o.extra) this.tray.append(...o.extra);
    }
    glow(i) { this.tray.querySelectorAll('.tray-item').forEach((e, k) => e.classList.toggle('glow', k === i)); if (i >= 0) { const e = this.tray.querySelector('.glow'); if (e) { const r = e.getBoundingClientRect(), t = this.tray.getBoundingClientRect(); if (r.top < t.top || r.bottom > t.bottom || r.left < t.left || r.right > t.right) this.tray.scrollBy({ top: r.top - t.top - 40, left: r.left - t.left - 20, behavior: BC.calm ? 'auto' : 'smooth' }); } } }
    lit(ids) { this.work.querySelectorAll('.bk.run').forEach(e => { if (!ids.has(e.dataset.id)) e.classList.remove('run'); }); ids.forEach(id => { const e = this.work.querySelector(`.bk[data-id="${id}"]`); if (e) e.classList.add('run'); }); }
    node(id) { return this.work.querySelector(`.bk[data-id="${id}"]`); }

    /* ---------- finding things in the scripts ---------- */
    find(id, ls = this.scripts) {
      const go = (list, owner, part) => { for (let i = 0; i < list.length; i++) { const b = list[i]; if (b.id === id) return { list, i, b, owner, part }; for (const n in b.args) if (BC.isBlock(b.args[n])) { if (b.args[n].id === id) return { arg: n, in: b, b: b.args[n] }; const r = go([b.args[n]], b, n); if (r) { if (r.list) return { arg: n, in: b, b: r.b }; return r; } } for (const k of ['body', 'else']) if (b[k]) { const r = go(b[k], b, k); if (r) return r; } } return null; };
      for (const s of ls) { const r = go(s, null, null); if (r) return r; } return null;
    }
    keep() { this.past.push(JSON.stringify(this.scripts)); if (this.past.length > 60) this.past.shift(); }
    undo() { if (!this.past.length) return false; this.scripts = JSON.parse(this.past.pop()); this.render(); this.changed(); return true; }
    changed() { this.scripts = this.scripts.filter(s => s.length); this.o.change && this.o.change(this.scripts); }
    take(id, one) { const f = this.find(id); if (!f) return []; if (f.arg) { const d = BC.DEFS[f.in.op].args.find(a => a.name === f.arg); f.in.args[f.arg] = d ? d.def : ''; return [f.b]; } return f.list.splice(f.i, one ? 1 : f.list.length); }
    put(t, blocks) {
      if (t.kind === 'new') { const at = t.at ?? this.scripts.length; this.scripts.splice(at, 0, blocks); return; }
      if (t.kind === 'arg') { const f = this.find(t.of), old = f.b.args[t.name]; f.b.args[t.name] = blocks[0]; if (BC.isBlock(old)) this.scripts.push([old]); return; }
      const L = t.list, rest = L.slice(t.i), first = blocks[0], last = blocks.at(-1), cap = b => /cap$/.test(BC.DEFS[b.op].shape);
      if (blocks.length === 1 && BC.isC(first.op) && !first.body.length && rest.length) { L.splice(t.i, rest.length, first); first.body.push(...rest); }
      else if (cap(last) && rest.length) { L.splice(t.i, rest.length, ...blocks); if (BC.isC(last.op) && !last.body.length) last.body.push(...rest); else this.scripts.push(rest); }
      else L.splice(t.i, 0, ...blocks);
    }

    /* ---------- pointer work ---------- */
    down(e, where) {
      if (e.button > 0 || this.lock) return; const t = e.target; let blocks, src, k, node; const leaf = t.closest('.leaf[data-arg]');
      if (where === 'tray') { const it = t.closest('.tray-item'); if (!it) return; node = it.querySelector('svg.script'); k = +node.dataset.k; blocks = this.items[+it.dataset.n].blocks; src = { tray: +it.dataset.n, el: it }; }
      else { node = t.closest('.bk'); if (!node || node.classList.contains('ghost')) return; k = this.zoom; src = { id: node.dataset.id }; }
      const x0 = e.clientX, y0 = e.clientY, r = (where === 'tray' ? node : node.querySelector('.sh')).getBoundingClientRect(), dx = x0 - r.left, dy = y0 - r.top; let live = false; const pid = e.pointerId;
      const canDrag = where === 'tray' || this.mode === 'free' || (this.step && this.step.t === 'del' && this.inside(src.id, this.step.b.id));
      if (where === 'work' && canDrag) e.preventDefault();
      const move = ev => {
        if (ev.pointerId !== pid) return; const far = Math.hypot(ev.clientX - x0, ev.clientY - y0);
        if (!live) { if (far < 7 || !canDrag) return; live = true; closePop(); if (this.mode === 'guide' && src.id) src.id = this.step.b.id; this.begin(blocks, src, where === 'tray' ? this.zoom : k); }
        ev.preventDefault(); this.hover(ev.clientX - (where === 'tray' ? Math.min(dx, 60) : dx), ev.clientY - dy, ev.clientX, ev.clientY);
      };
      const up = ev => { if (ev.pointerId !== pid) return; stop(); if (live) this.end(ev.clientX, ev.clientY); else if (ev.type === 'pointerup') { if (where === 'tray') this.tapTray(src.tray, src.el); else if (leaf && !leaf.closest('.ghost')) this.tapArg(leaf); else this.tapBlock(src.id, node); } else if (live) this.cancel(); };
      const stop = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); }; const cancel = ev => { if (ev.pointerId !== pid) return; stop(); if (live) this.cancel(); };
      window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel);
    }
    inside(id, want) { if (id === want) return true; const f = this.find(want); let ok = false; if (f) BC.each([f.b], b => { if (b.id === id) ok = true; }); return ok; }
    begin(blocks, src, k) {
      this.drag = { src }; if (src.id) { if (this.mode === 'free') { this.keep(); this.drag.blocks = this.take(src.id); this.scripts = this.scripts.filter(s => s.length); this.render(); } else { const f = this.find(src.id); this.drag.blocks = [f.b]; this.node(src.id).classList.add('lift'); } } else this.drag.blocks = blocks.map(b => BC.clone(b, true));
      this.fly = BC.script(this.drag.blocks, k); this.fly.classList.add('fly'); document.body.append(this.fly); document.body.classList.add('dragging'); this.kind = BC.DEFS[this.drag.blocks[0].op].shape; this.targets = this.mode === 'free' ? this.places() : null; BC.snd.block(BC.DEFS[this.drag.blocks[0].op].cat, 0, .35);
    }
    /* every place the block in hand could go */
    places() {
      const out = [], k = this.kind, W = this.work;
      if (k === 'num' || k === 'bool') { W.querySelectorAll('.arg').forEach(a => { const t = a.dataset.type, ok = k === 'bool' ? t === 'b' : /^[nsd]$/.test(t); if (ok) { const r = (a.querySelector('.slot') || a.querySelector('.sh') || a).getBoundingClientRect(); out.push({ kind: 'arg', of: a.dataset.of, name: a.dataset.arg, x: r.left, y: r.top, r, el: a }); } }); return out; }
      const lists = []; const go = (l, top) => { lists.push([l, top]); l.forEach(b => { if (b.body) go(b.body, false, b); if (b.else) go(b.else, false, b); }); }; this.scripts.forEach(s => { if (!/num|bool/.test(BC.DEFS[s[0].op].shape)) go(s, true); });
      const box = b => this.node(b.id).querySelector('.sh').getBoundingClientRect();
      lists.forEach(([l, top]) => { l.forEach((b, i) => { const s = BC.DEFS[b.op].shape, r = box(b); if (k === 'hat') { if (top && !i && s !== 'hat') out.push({ kind: 'gap', list: l, i, x: r.left, y: r.top, w: r.width }); return; } if (s !== 'hat') out.push({ kind: 'gap', list: l, i, x: r.left, y: r.top, w: r.width }); if (i === l.length - 1 && !/cap$/.test(s)) out.push({ kind: 'gap', list: l, i: i + 1, x: r.left, y: r.bottom - 5 * this.zoom, w: r.width }); }); });
      if (k !== 'hat') W.querySelectorAll('.mouth').forEach(m => { const f = this.find(m.dataset.of); if (f && !f.b[m.dataset.part].length) { const r = m.getBoundingClientRect(); out.push({ kind: 'gap', list: f.b[m.dataset.part], i: 0, x: r.left, y: r.top, w: 120, empty: true }); } });
      return out;
    }
    hover(x, y, px, py) {
      this.fly.style.transform = `translate(${x}px,${y}px) rotate(-1.5deg)`; const inWork = this.over(this.work, px, py) || this.mode === 'free' && this.over(this.work, px, py - 46), t = this.tray.getBoundingClientRect(), inTray = px > t.left && px < t.right && py > t.top && py < t.bottom; this.tray.classList.toggle('bin', !!this.drag.src.id && inTray); this.drag.bin = inTray; this.drag.work = inWork;
      if (this.mode === 'guide') { const g = this.work.querySelector('.ghost .sh, .hot .slot, .hot .sh'); let near = false; if (g) { const r = g.getBoundingClientRect(), f = this.fly.getBoundingClientRect(); near = f.left < r.right + 50 && f.right > r.left - 50 && f.top < r.bottom + 45 && f.top + Math.min(50, f.height) > r.top - 45; } this.drag.near = near; this.work.classList.toggle('near', near); return; }
      let best = null, bd = 1e9; if (inWork) { const hx = this.kind === 'num' || this.kind === 'bool' ? x : x, hy = y; for (const q of this.targets) { const d = q.kind === 'arg' ? Math.hypot(Math.max(q.r.left - px, 0, px - q.r.right), Math.max(q.r.top - py, 0, py - q.r.bottom)) * 1.4 + Math.hypot(q.x - hx, q.y - hy) * .2 : Math.hypot((q.x - hx) * .7, q.y - hy); if (d < bd) { bd = d; best = q; } } } if (bd > 62) best = null;
      const was = this.drag.to, same = was && best && was.list === best.list && was.i === best.i && was.el === best.el; this.drag.to = best; if (!same || best.y !== was.y) this.mark(best); if (best && !same) BC.snd.tap(best.i || 1);
      this.drag.at = [x, y, px, py]; this.glide(py);
    }
    /* holding a block near the top or bottom edge scrolls the script */
    glide(py) {
      const w = this.work.getBoundingClientRect(), d = this.drag; d.v = !d.work ? 0 : py > w.bottom - 44 ? 7 : py < w.top + 34 ? -7 : 0; if (!d.v || d.raf) return;
      const go = () => { if (this.drag !== d) return; d.raf = 0; if (!d.v) return; const s = this.work.scrollTop; this.work.scrollTop += d.v; if (this.work.scrollTop === s) return; this.targets = this.places(); d.raf = requestAnimationFrame(go); this.hover(...d.at); }; d.raf = requestAnimationFrame(go);
    }
    over(e, x, y) { const r = e.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; }
    mark(t) { this.work.querySelectorAll('.arg.aim').forEach(e => e.classList.remove('aim')); if (this.bar) { this.bar.remove(); this.bar = null; } if (!t) return; if (t.kind === 'arg') { t.el.classList.add('aim'); return; } this.bar = h('div', { class: 'snapbar', style: `left:${t.x}px;top:${t.y - 4}px;width:${Math.max(90, t.w)}px` }); document.body.append(this.bar); }
    clear() { if (this.fly) this.fly.remove(); this.fly = null; this.mark(null); document.body.classList.remove('dragging'); this.tray.classList.remove('bin'); this.work.classList.remove('near'); const d = this.drag; this.drag = null; return d; }
    cancel() { const d = this.clear(); if (d && this.mode === 'free' && d.src.id) this.undo(); else this.render(); }
    end() {
      const d = this.clear(); if (!d) return;
      if (this.mode === 'guide') { if (d.src.id) { if (d.bin || !d.work) this.o.removed && this.o.removed(d.src.id); else { this.render(); this.o.miss && this.o.miss('bin'); } return; } this.o.dropped && this.o.dropped(d.blocks, d.near, d.work, d.src.tray); return; }
      if (d.src.id && (d.bin || !d.work)) { BC.snd.game('crunch'); this.render(); this.changed(); return; } if (!d.src.id && !d.work) return;
      if (!d.src.id) this.keep(); this.put(d.to || { kind: 'new' }, d.blocks); this.landed(d.blocks, d.to);
    }
    /* keep the new block on show, with room under it for the next one */
    reveal(e) { const r = e.getBoundingClientRect(), w = this.work.getBoundingClientRect(), room = Math.min(130, w.height * .4), low = r.top + Math.min(r.height, w.height * .5) - (w.bottom - room), high = w.top + 14 - r.top; if (low > 0) this.work.scrollTop += low; else if (high > 0) this.work.scrollTop -= high; }
    landed(blocks, to) { this.render(); const b = blocks[0], n = to && to.i || 0; BC.snd.block(BC.DEFS[b.op].cat, n); BC.snd.game('pop', n * 10); const e = this.node(b.id); if (e) { this.reveal(e); if (this.mode === 'free') e.focus({ preventScroll: true }); e.classList.add('snap'); setTimeout(() => e.classList.remove('snap'), 400); } this.changed(); }

    /* ---------- tapping instead of dragging: pick a block, then pick a glowing place ---------- */
    tapTray(i, el) {
      const blocks = this.items[i].blocks; BC.snd.block(BC.DEFS[blocks[0].op].cat, i % 6); if (this.mode === 'guide') { this.o.dropped && this.o.dropped(blocks.map(b => BC.clone(b, true)), true, true, i, true); return; }
      this.letGo(); if (this.held === i) { this.held = null; return; } this.held = i; el.classList.add('held'); this.kind = BC.DEFS[blocks[0].op].shape; const t = this.places(), w = this.work.getBoundingClientRect(), layer = h('div', { class: 'spots' });
      const go = q => { const b = blocks.map(x => BC.clone(x, true)); this.letGo(); this.keep(); this.put(q, b); this.landed(b, q); };
      const spot = (q, x, y, W, H, l) => { const b = h('button', { type: 'button', class: 'drop-here ' + q.kind, style: `left:${x - w.left + this.work.scrollLeft}px;top:${y - w.top + this.work.scrollTop}px;width:${W}px;height:${H}px`, 'aria-label': l, on: { pointerdown: e => e.stopPropagation(), click: e => { e.stopPropagation(); go(q); } } }); layer.append(b); };
      t.forEach((q, n) => q.kind === 'arg' ? spot(q, q.r.left, q.r.top, q.r.width, q.r.height, 'Put it in hole ' + (n + 1)) : spot(q, q.x, q.y - 9, Math.max(110, q.w), 18, 'Put it at place ' + (n + 1)));
      layer.append(h('button', { type: 'button', class: 'btn new-here', on: { pointerdown: e => e.stopPropagation(), click: () => go({ kind: 'new' }) } }, 'Start a new script')); this.work.append(layer); this.o.hint && this.o.hint('Now tap a glowing place.');
    }
    letGo() { this.work.querySelector('.spots')?.remove(); this.tray.querySelector('.held')?.classList.remove('held'); this.held = null; }
    tapArg(a) {
      const id = a.dataset.of, name = a.dataset.arg, type = a.dataset.type; if (this.mode === 'guide') { this.o.tapArg && this.o.tapArg(id, name, type, a); return; }
      if (type === 'b') { this.o.hint && this.o.hint('This hole needs a pointy block, such as a question block.'); return; } const f = this.find(id); if (!f) return; this.edit(a, type, f.b.args[name], v => { this.keep(); f.b.args[name] = v; this.render(); this.changed(); BC.snd.block(BC.DEFS[f.b.op].cat, 4); });
    }
    tapBlock(id, el) {
      const f = this.find(id); if (!f) return; const D = BC.DEFS[f.b.op]; if (this.mode === 'guide' && this.step && this.step.t === 'del' && this.inside(id, this.step.b.id)) { this.o.removed && this.o.removed(this.step.b.id); return; }
      const say = h('p', {}, D.help), acts = this.mode === 'free' ? h('div', { class: 'acts' }, h('button', { type: 'button', class: 'btn', on: { click: () => { closePop(); this.o.runOne && this.o.runOne(id); } } }, 'Run it'), h('button', { type: 'button', class: 'btn', on: { click: () => { closePop(); this.keep(); const c = f.arg ? [BC.clone(f.b, true)] : f.list.slice(f.i, BC.isC(f.b.op) ? f.i + 1 : undefined).map(b => BC.clone(b, true)), s = this.scripts.findIndex(q => this.find(id, [q])); this.put({ kind: 'new', at: s + 1 }, c); this.landed(c); } } }, 'Copy'), h('button', { type: 'button', class: 'btn', on: { click: () => { closePop(); this.keep(); const g = this.find(id); if (g.arg) this.take(id); else g.list.splice(g.i, 1, ...(g.b.body || []), ...(g.b.else || [])); BC.snd.game('crunch'); this.render(); this.changed(); } } }, 'Delete')) : null;
      openPop(el.querySelector('.sh'), h('div', { class: 'info', style: `--c:${BC.cat(f.b).c}` }, h('b', {}, BC.words(f.b)), say, acts), 'inf'); BC.snd.block(D.cat, 2); BC.snd.speak(BC.words(f.b) + '. ' + D.help);
    }
  }
  Object.assign(BC, { Editor, closePop, openPop });
})();
