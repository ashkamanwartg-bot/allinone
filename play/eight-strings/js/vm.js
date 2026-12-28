/* Eight Strings — the engine. Runs the blocks the way Scratch does: 30 steps a second,
   one turn per loop, clones, broadcasts, pen, and picture-perfect touching. */
(function (root) {
  'use strict';
  const BC = root.BC, W = 480, H = 360, RES = 2, rad = Math.PI / 180;
  const num = v => { if (typeof v === 'boolean') return v ? 1 : 0; const n = Number(v); return Number.isFinite(n) ? n : 0; };
  const wrapDir = d => { d = d % 360; if (d > 180) d -= 360; if (d <= -180) d += 360; return d; };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };

  /* ---------- pictures ---------- */
  const cache = new Map();
  /* notices: the words are written here, in the page font, on top of the drawn board */
  const letter = (x, def, k) => { if (!def.text) return; x.save(); x.scale(k, k); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; def.text.forEach(q => { x.font = `500 ${q.s}px "Kiwi Maru", Georgia, serif`; x.fillStyle = q.f; x.fillText(q.t, q.x, q.y, def.w - 24); }); x.restore(); };
  const fonts = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('500 20px "Kiwi Maru"'), new Promise(r => setTimeout(r, 2500))]).catch(() => {}) : Promise.resolve();
  function loadCostume(def) {
    if (cache.has(def.id)) return cache.get(def.id);
    const p = new Promise((ok, no) => {
      const img = new Image(); let tries = 0;
      img.onload = () => {
        const big = canvas(def.w * RES, def.h * RES); const bx = big.getContext('2d'); bx.drawImage(img, 0, 0, big.width, big.height); letter(bx, def, RES);
        const small = canvas(def.w, def.h), sx = small.getContext('2d', { willReadFrequently: true }); sx.drawImage(img, 0, 0, def.w, def.h);
        const d = sx.getImageData(0, 0, def.w, def.h).data, ox = def.cx ?? def.w / 2, oy = def.cy ?? def.h / 2;
        /* outermost points in 32 directions, for fast and exact bounds at any angle */
        const rows = []; for (let y = 0; y < def.h; y++) { let a = -1, b = -1; for (let x = 0; x < def.w; x++) if (d[(y * def.w + x) * 4 + 3] > 40) { if (a < 0) a = x; b = x + 1; } if (a >= 0) rows.push([a - ox, y - oy], [b - ox, y - oy], [a - ox, y + 1 - oy], [b - ox, y + 1 - oy]); }
        const hull = []; for (let k = 0; k < 32; k++) { const cx = Math.cos(k * Math.PI / 16), cy = Math.sin(k * Math.PI / 16); let best = null, bv = -1e9; for (const q of rows) { const v = q[0] * cx + q[1] * cy; if (v > bv) { bv = v; best = q; } } if (best && !hull.includes(best)) hull.push(best); }
        ok({ def, big, small, ox, oy, hull: hull.length ? hull : [[0, 0]], hues: new Map() });
      };
      /* painted backdrops are files; everything else is drawn from its SVG */
      const src = () => def.src || 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(BC.svgOf(def));
      img.onerror = () => { if (def.src && tries++ < 2) setTimeout(() => img.src = def.src + '?again=' + tries, 400); else no(new Error('Picture did not load: ' + def.id)); };
      if (def.text) fonts.then(() => img.src = src()); else img.src = src();
    });
    cache.set(def.id, p); return p;
  }
  /* colour effect: turn every pixel round the colour wheel, and remember the result */
  function tinted(pic, hue) {
    const k = ((Math.round(hue / 8) * 8) % 200 + 200) % 200; if (!k) return pic.big; if (pic.hues.has(k)) return pic.hues.get(k);
    const c = canvas(pic.big.width, pic.big.height), x = c.getContext('2d'); x.drawImage(pic.big, 0, 0); const im = x.getImageData(0, 0, c.width, c.height), d = im.data, sh = k / 200 * 6;
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue; const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), df = mx - mn; let s = mx ? df / mx : 0, v = mx, h = 0;
      if (v < .11) v = .11; if (s < .09) { s = .09; if (!df) h = 0; } if (df) h = mx === r ? ((g - b) / df + 6) % 6 : mx === g ? (b - r) / df + 2 : (r - g) / df + 4;
      h = (h + sh) % 6; const f = h - Math.floor(h), p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f)), o = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][Math.floor(h) % 6];
      d[i] = o[0] * 255; d[i + 1] = o[1] * 255; d[i + 2] = o[2] * 255;
    }
    x.putImageData(im, 0, 0); if (pic.hues.size > 30) pic.hues.clear(); pic.hues.set(k, c); return c;
  }
  const hsv = (h, s, v) => { h = ((h % 100) + 100) % 100 / 100 * 6; s /= 100; v /= 100; const i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f)), o = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6]; return `rgb(${o.map(z => Math.round(z * 255)).join(',')})`; };
  function toHsv(hex) { const n = parseInt(String(hex).slice(1), 16) || 0, r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: h / 6 * 100, s: mx ? d / mx * 100 : 0, v: mx * 100 }; }

  /* ---------- the machine ---------- */
  class Machine {
    constructor(cv, opt = {}) {
      this.cv = cv; this.x = cv.getContext('2d'); this.opt = opt; this.keys = new Set(); this.mouse = { x: 0, y: 0, down: false };
      this.sprites = []; this.threads = []; this.vars = {}; this.shown = {}; this.clock = 0; this.running = false; this.slow = false; this.lists = {}; this.reply = ''; this.asking = null; this.t0 = 0; this.seed = null;
      this.ink = canvas(W * RES, H * RES); this.inkX = this.ink.getContext('2d'); this.inkX.lineCap = 'round'; this.inkX.lineJoin = 'round';
      this.t1 = canvas(W, H).getContext('2d', { willReadFrequently: true }); this.fx = canvas(4, 4); this.events = []; this.backdrop = 0; this.count = {};
      this.max = opt.maxClones || 200;
    }
    /* project: {sprites:[{name, costumes:[def], x,y,size,dir,costume,hidden,rot,locals,scripts}], backdrops:[def], vars:{}, show:[]} */
    async load(p) {
      this.p = p; const all = [...p.backdrops, ...p.sprites.flatMap(s => s.costumes)];
      const pics = await Promise.all(all.map(loadCostume)); this.pic = new Map(all.map((d, i) => [d.id, pics[i]])); this.reset(); this.draw(); return this;
    }
    /* put everybody back where the project says */
    reset() {
      this.stop(); this.vars = Object.assign({}, this.p.vars); this.shown = {}; (this.p.show || []).forEach(v => this.shown[v] = true); this.backdrop = 0; this.erase(); this.count = {}; this.lists = {}; for (const l in this.p.lists || {}) this.lists[l] = this.p.lists[l].slice(); this.reply = ''; this.t0 = 0; if (this.asking) { this.asking = null; this.emit('ask', null); }
      this.sprites = this.p.sprites.map(s => this.fresh(s));
    }
    fresh(s) { return { name: s.name, src: s, isClone: false, x: s.x || 0, y: s.y || 0, dir: s.dir ?? 90, size: s.size ?? 100, costume: s.costume || 0, vis: !s.hidden, rot: s.rot || 'all around', fx: { color: 0, ghost: 0, brightness: 0 }, vars: Object.assign({}, s.locals), pen: { down: false, size: 1, h: 66, s: 100, v: 100 }, pitch: 0, say: null, dead: false }; }
    /* new scripts for a sprite without moving anybody */
    setScripts(name, scripts) { const s = this.p.sprites.find(q => q.name === name); if (s) s.scripts = scripts; }
    find(n) { return this.sprites.find(s => s.name === n && !s.isClone); }
    rnd() { if (this.seed === null) return Math.random(); this.seed = (this.seed * 1664525 + 1013904223) % 4294967296; return this.seed / 4294967296; }
    emit(k, d) { this.opt.on && this.opt.on(k, d); }

    flag() { this.stop(); this.clock = 0; this.t0 = 0; this.count = {}; this.shown = {}; (this.p.show || []).forEach(v => this.shown[v] = true); this.running = true; this.fire('event_whenflagclicked'); this.emit('start'); }
    stop() { this.threads.forEach(t => t.done = true); this.threads = []; if (this.asking) { this.asking = null; this.emit('ask', null); } this.sprites = this.sprites.filter(s => !s.isClone); this.sprites.forEach(s => { s.say = null; s.fx = { color: 0, ghost: 0, brightness: 0 }; s.pitch = 0; }); if (this.running) { this.running = false; this.emit('stop'); } }
    erase() { this.inkX.clearRect(0, 0, this.ink.width, this.ink.height); }
    fire(op, test) { const out = []; for (const s of this.sprites.slice().reverse()) out.push(...this.fireOn(s, op, test)); return out; }
    fireOn(T, op, test) {
      const out = [];
      for (const sc of T.src.scripts || []) { const h = sc[0]; if (!h || h.op !== op || (test && !test(h))) continue; out.push(this.start(T, sc.slice(1), h)); }
      return out;
    }
    start(T, list, hat) {
      const old = hat && this.threads.find(t => t.T === T && t.hat === hat.id && !t.done);
      if (hat) this.count[hat.op] = (this.count[hat.op] || 0) + 1;
      const th = { T, hat: hat ? hat.id : null, cur: hat ? hat.id : null, done: false, warp: 0 }; th.gen = this.list(list, th);
      if (old) { old.done = true; this.threads[this.threads.indexOf(old)] = th; } else this.threads.push(th); this.running = true; return th;
    }
    key(k, down) { if (down) { if (!this.keys.has(k)) { this.keys.add(k); if (this.p) this.fire('event_whenkeypressed', h => h.args.KEY_OPTION === k || h.args.KEY_OPTION === 'any'); } } else this.keys.delete(k); }
    click(x, y) { for (const s of this.sprites.slice().reverse()) if (s.vis && this.hitPoint(s, x, y)) { this.fireOn(s, 'event_whenthisspriteclicked'); this.count['click ' + s.name] = (this.count['click ' + s.name] || 0) + 1; return s; } return null; }

    /* one tick, 1/30 of a second */
    step() {
      this.clock++; let round = 0, busy; const t0 = performance.now();
      do {
        this.redraw = false; busy = false;
        for (let i = 0; i < this.threads.length; i++) { const th = this.threads[i]; if (th.done) continue; let r; try { r = th.gen.next(); } catch (e) { console.warn('Script stopped:', e.message); r = { done: true }; } if (r.done) th.done = true; else { th.last = r.value; if (r.value !== 'w') busy = true; } }
        this.threads = this.threads.filter(t => !t.done); round++;
      } while (busy && !this.redraw && !this.slow && round < 12 && performance.now() - t0 < 6);
      if (!this.threads.length && this.running && !this.hasHats()) { this.running = false; this.emit('stop'); }
    }
    hasHats() { return this.p.sprites.some(s => (s.scripts || []).some(c => c[0] && /key|clicked|receive/.test(c[0].op) && c[0].op !== 'event_whenflagclicked')); }

    /* ---------- running blocks ---------- */
    *list(list, th) {
      const T = th.T;
      for (const b of list) {
        if (th.done || T.dead) return; th.cur = b.id; this.count[b.op] = (this.count[b.op] || 0) + 1;
        if (this.slow) { this.emit('beat', { b, T, th }); for (let i = 0; i < 13; i++) { yield 'w'; if (th.done || T.dead) return; } }
        yield* this.run(b, th);
      }
    }
    *run(b, th) {
      const T = th.T, a = b.args, n = k => num(this.val(a[k], T)), s = k => String(this.val(a[k], T) ?? ''), yes = k => a[k] ? this.val(a[k], T) === true : false;
      switch (b.op) {
        case 'event_broadcast': { const m = s('BROADCAST_INPUT').toLowerCase(); this.count['msg ' + m] = (this.count['msg ' + m] || 0) + 1; this.fire('event_whenbroadcastreceived', h => String(h.args.BROADCAST_OPTION).toLowerCase() === m); break; }
        case 'event_broadcastandwait': { const m = s('BROADCAST_INPUT').toLowerCase(); this.count['msg ' + m] = (this.count['msg ' + m] || 0) + 1; const mine = this.fire('event_whenbroadcastreceived', h => String(h.args.BROADCAST_OPTION).toLowerCase() === m); while (mine.some(t => !t.done)) { yield mine.every(t => t.done || t.last === 'w') ? 'w' : 'l'; if (th.done || T.dead) return; } break; }
        case 'motion_movesteps': { const d = T.dir * rad, k = n('STEPS'); this.move(T, T.x + Math.sin(d) * k, T.y + Math.cos(d) * k); break; }
        case 'motion_turnright': this.turn(T, T.dir + n('DEGREES')); break;
        case 'motion_turnleft': this.turn(T, T.dir - n('DEGREES')); break;
        case 'motion_goto': { const p = this.place(s('TO')); if (p) this.move(T, p.x, p.y); break; }
        case 'motion_gotoxy': this.move(T, n('X'), n('Y')); break;
        case 'motion_glidesecstoxy': { const x0 = T.x, y0 = T.y, x1 = n('X'), y1 = n('Y'), f = Math.max(1, Math.round(n('SECS') * 30)); for (let i = 1; i <= f; i++) { this.move(T, x0 + (x1 - x0) * i / f, y0 + (y1 - y0) * i / f); if (i < f) { yield 'w'; if (th.done || T.dead) return; } } break; }
        case 'motion_pointindirection': this.turn(T, n('DIRECTION')); break;
        case 'motion_pointtowards': { const p = this.place(s('TOWARDS')); if (p && (p.x !== T.x || p.y !== T.y)) this.turn(T, Math.atan2(p.x - T.x, p.y - T.y) / rad); break; }
        case 'motion_changexby': this.move(T, T.x + n('DX'), T.y); break;
        case 'motion_setx': this.move(T, n('X'), T.y); break;
        case 'motion_changeyby': this.move(T, T.x, T.y + n('DY')); break;
        case 'motion_sety': this.move(T, T.x, n('Y')); break;
        case 'motion_ifonedgebounce': this.bounce(T); break;
        case 'motion_setrotationstyle': T.rot = s('STYLE'); this.redraw = true; break;

        case 'looks_sayforsecs': { const mine = {}; T.say = { t: this.show(this.val(a.MESSAGE, T)), mine }; this.redraw = true; yield* this.wait(n('SECS'), th); if (T.say && T.say.mine === mine) T.say = null; break; }
        case 'looks_say': { const t = this.show(this.val(a.MESSAGE, T)); T.say = t === '' ? null : { t }; this.redraw = true; break; }
        case 'looks_think': { const t = this.show(this.val(a.MESSAGE, T)); T.say = t === '' ? null : { t, think: true }; this.redraw = true; break; }
        case 'looks_switchbackdropto': { const v = this.val(a.BACKDROP, T), B = this.p.backdrops; let i = B.findIndex(c => c.name === String(v)); if (i < 0 && num(v)) i = ((Math.round(num(v)) - 1) % B.length + B.length) % B.length; if (i >= 0) this.backdrop = i; this.redraw = true; break; }
        case 'looks_switchcostumeto': { const v = this.val(a.COSTUME, T), cs = T.src.costumes; let i = cs.findIndex(c => c.name === String(v)); if (i < 0 && num(v)) i = ((Math.round(num(v)) - 1) % cs.length + cs.length) % cs.length; if (i >= 0) T.costume = i; this.redraw = true; break; }
        case 'looks_nextcostume': T.costume = (T.costume + 1) % T.src.costumes.length; this.redraw = true; break;
        case 'looks_nextbackdrop': this.backdrop = (this.backdrop + 1) % this.p.backdrops.length; this.redraw = true; break;
        case 'looks_changesizeby': this.resize(T, T.size + n('CHANGE')); break;
        case 'looks_setsizeto': this.resize(T, n('SIZE')); break;
        case 'looks_changeeffectby': T.fx[s('EFFECT')] = this.effect(s('EFFECT'), T.fx[s('EFFECT')] + n('CHANGE')); this.redraw = true; break;
        case 'looks_seteffectto': T.fx[s('EFFECT')] = this.effect(s('EFFECT'), n('VALUE')); this.redraw = true; break;
        case 'looks_cleargraphiceffects': T.fx = { color: 0, ghost: 0, brightness: 0 }; this.redraw = true; break;
        case 'looks_show': T.vis = true; this.redraw = true; break;
        case 'looks_hide': T.vis = false; this.redraw = true; break;
        case 'looks_gotofrontback': this.sprites.splice(this.sprites.indexOf(T), 1); s('FRONT_BACK') === 'front' ? this.sprites.push(T) : this.sprites.unshift(T); this.redraw = true; break;

        case 'sound_play': this.count['sound ' + s('SOUND_MENU')] = (this.count['sound ' + s('SOUND_MENU')] || 0) + 1; this.emit('sound', { n: s('SOUND_MENU'), pitch: T.pitch }); break;
        case 'sound_playuntildone': this.emit('sound', { n: s('SOUND_MENU'), pitch: T.pitch }); yield* this.wait(BC.soundLength ? BC.soundLength(s('SOUND_MENU')) : .4, th); break;
        case 'sound_stopallsounds': this.emit('hush'); break;
        case 'music_playNoteForBeats': this.emit('note', { n: n('NOTE'), beats: n('BEATS'), inst: T.inst || 'music box' }); yield* this.wait(n('BEATS'), th); break;
        case 'music_setInstrument': T.inst = s('INSTRUMENT'); break;
        case 'sensing_resettimer': this.t0 = this.clock; break;
        case 'sensing_askandwait': { while (this.asking) { yield 'w'; if (th.done || T.dead) return; } const q = this.asking = { q: this.show(this.val(a.QUESTION, T)), T, done: false }; if (T.vis) T.say = { t: q.q }; this.redraw = true; this.emit('ask', q); while (!q.done) { yield 'w'; if (th.done || T.dead) return; } if (T.say && T.say.t === q.q) T.say = null; break; }
        case 'data_addtolist': (this.lists[a.LIST] = this.lists[a.LIST] || []).push(this.val(a.ITEM, T)); this.emit('list', a.LIST); break;
        case 'data_deletealloflist': this.lists[a.LIST] = []; this.emit('list', a.LIST); break;
        case 'sound_changeeffectby': T.pitch = Math.max(-360, Math.min(360, T.pitch + n('VALUE'))); break;
        case 'sound_seteffectto': T.pitch = Math.max(-360, Math.min(360, n('VALUE'))); break;

        case 'control_wait': yield* this.wait(n('DURATION'), th); break;
        case 'control_repeat': { const k = Math.round(n('TIMES')); for (let i = 0; i < k; i++) { yield* this.list(b.body, th); if (th.done || T.dead) return; th.cur = b.id; yield* this.turnEnd(th); if (th.done || T.dead) return; } break; }
        case 'control_forever': while (true) { yield* this.list(b.body, th); if (th.done || T.dead) return; th.cur = b.id; yield* this.turnEnd(th); if (th.done || T.dead) return; }
        case 'control_if': if (yes('CONDITION')) yield* this.list(b.body, th); break;
        case 'control_if_else': yield* this.list(yes('CONDITION') ? b.body : b.else, th); break;
        case 'control_wait_until': while (!yes('CONDITION')) { yield 'w'; if (th.done || T.dead) return; } break;
        case 'control_repeat_until': while (!yes('CONDITION')) { yield* this.list(b.body, th); if (th.done || T.dead) return; th.cur = b.id; yield* this.turnEnd(th); if (th.done || T.dead) return; } break;
        case 'control_stop': { const w = s('STOP_OPTION'); if (w === 'all') { this.threads.forEach(t => t.done = true); this.running = false; this.emit('stop'); } else if (w === 'this script') th.done = true; else this.threads.forEach(t => { if (t.T === T && t !== th) t.done = true; }); break; }
        case 'control_create_clone_of': { const w = s('CLONE_OPTION'), o = w === 'myself' ? T : this.find(w); if (!o || this.sprites.length - this.p.sprites.length >= this.max) break;
          const c = Object.assign({}, o, { isClone: true, fx: { ...o.fx }, vars: { ...o.vars }, pen: { ...o.pen }, say: null, dead: false }); this.sprites.splice(this.sprites.indexOf(o), 0, c); this.count.clones = (this.count.clones || 0) + 1; this.redraw = true; this.fireOn(c, 'control_start_as_clone'); break; }
        case 'control_delete_this_clone': if (T.isClone) { T.dead = true; th.done = true; this.threads.forEach(t => { if (t.T === T) t.done = true; }); this.sprites.splice(this.sprites.indexOf(T), 1); this.redraw = true; } break;

        case 'data_setvariableto': this.setVar(T, a.VARIABLE, this.val(a.VALUE, T)); break;
        case 'data_changevariableby': this.setVar(T, a.VARIABLE, +(num(this.getVar(T, a.VARIABLE)) + n('VALUE')).toFixed(6)); break;
        case 'data_showvariable': this.shown[a.VARIABLE] = true; break;
        case 'data_hidevariable': this.shown[a.VARIABLE] = false; break;

        case 'pen_clear': this.erase(); this.redraw = true; break;
        case 'pen_stamp': { const x = this.inkX; x.save(); x.setTransform(RES, 0, 0, RES, 0, 0); this.sprite(x, T, true); x.restore(); this.redraw = true; break; }
        case 'pen_penDown': T.pen.down = true; this.line(T, T.x, T.y, T.x + .01, T.y); break;
        case 'pen_penUp': T.pen.down = false; break;
        case 'pen_setPenColorToColor': Object.assign(T.pen, toHsv(s('COLOR'))); break;
        case 'pen_changePenColorParamBy': { const k = { color: 'h', saturation: 's', brightness: 'v' }[s('COLOR_PARAM')] || 'h', v = T.pen[k] + n('VALUE'); T.pen[k] = k === 'h' ? ((v % 100) + 100) % 100 : Math.max(0, Math.min(100, v)); break; }
        case 'pen_setPenSizeTo': T.pen.size = Math.max(1, n('SIZE')); break;
        case 'pen_changePenSizeBy': T.pen.size = Math.max(1, T.pen.size + n('SIZE')); break;

        case 'procedures_call': { const d = (T.src.scripts || []).find(q => q[0] && q[0].op === 'procedures_definition' && q[0].proc === b.proc); if (d) { const fast = (this.p.warp || []).includes(b.proc); if (fast) { th.warp++; th.warpT = performance.now(); } yield* this.list(d.slice(1), th); if (fast) th.warp--; } break; }
        default: /* a lone reporter does nothing */ if (!BC.DEFS[b.op]) throw new Error('No code for ' + b.op);
      }
    }
    /* the player has typed an answer */
    answer(t) { const q = this.asking; if (!q) return; this.asking = null; q.done = true; this.reply = t; this.emit('ask', null); }
    /* loops hand over after each turn; a custom block marked `warp` runs in one go, like "without screen refresh" */
    *turnEnd(th) { if (th.warp && !this.slow && performance.now() - th.warpT < 400) return; yield 'l'; if (th.warp) th.warpT = performance.now(); }
    *wait(sec, th) { const end = this.clock + Math.max(1, Math.round(sec * 30)); this.redraw = true; while (this.clock < end) { yield 'w'; if (th.done || th.T.dead) return; } }

    getVar(T, v) { return v in T.vars ? T.vars[v] : this.vars[v] ?? 0; }
    setVar(T, v, x) { if (v in T.vars) T.vars[v] = x; else this.vars[v] = x; this.emit('var', v); }
    val(v, T) {
      if (!BC.isBlock(v)) return v; const a = v.args, n = k => num(this.val(a[k], T)), raw = k => this.val(a[k], T);
      const cmp = () => { const p = raw('OPERAND1'), q = raw('OPERAND2'), pn = Number(p), qn = Number(q); if (String(p).trim() !== '' && String(q).trim() !== '' && !isNaN(pn) && !isNaN(qn)) return pn - qn; const ps = String(p).toLowerCase(), qs = String(q).toLowerCase(); return ps < qs ? -1 : ps > qs ? 1 : 0; };
      switch (v.op) {
        case 'motion_xposition': return +T.x.toFixed(6); case 'motion_yposition': return +T.y.toFixed(6); case 'motion_direction': return T.dir;
        case 'looks_costumenumbername': return a.NUMBER_NAME === 'name' ? T.src.costumes[T.costume].name : T.costume + 1; case 'looks_size': return Math.round(T.size);
        case 'sensing_touchingobject': return this.touching(T, String(raw('TOUCHINGOBJECTMENU')));
        case 'sensing_keypressed': { const k = String(raw('KEY_OPTION')); return k === 'any' ? this.keys.size > 0 : this.keys.has(k); }
        case 'sensing_mousedown': return this.mouse.down; case 'sensing_mousex': return Math.round(this.mouse.x); case 'sensing_mousey': return Math.round(this.mouse.y);
        case 'sensing_distanceto': { const p = this.place(String(raw('DISTANCETOMENU'))); return p ? Math.hypot(p.x - T.x, p.y - T.y) : 10000; }
        case 'sensing_timer': return Math.round((this.clock - this.t0) / 30 * 1000) / 1000; case 'sensing_answer': return this.reply;
        case 'sensing_of': { const o = this.find(String(a.OBJECT)); if (!o) return 0; switch (a.PROPERTY) { case 'x position': return +o.x.toFixed(6); case 'y position': return +o.y.toFixed(6); case 'direction': return o.dir; case 'size': return Math.round(o.size); case 'costume #': return o.costume + 1; } return 0; }
        case 'data_itemoflist': { const l = this.lists[a.LIST] || [], i = Math.floor(n('INDEX')); return i >= 1 && i <= l.length ? l[i - 1] : ''; } case 'data_lengthoflist': return (this.lists[a.LIST] || []).length;
        case 'operator_add': return +(n('NUM1') + n('NUM2')).toFixed(9); case 'operator_subtract': return +(n('NUM1') - n('NUM2')).toFixed(9); case 'operator_multiply': return +(n('NUM1') * n('NUM2')).toFixed(9);
        case 'operator_divide': return n('NUM1') / n('NUM2'); case 'operator_mod': { const q = n('NUM2'), r = n('NUM1') % q; return r / q < 0 ? r + q : r; } case 'operator_round': return Math.round(n('NUM'));
        case 'operator_random': { let p = raw('FROM'), q = raw('TO'); const dec = /\./.test(String(p) + String(q)); p = num(p); q = num(q); if (p > q) [p, q] = [q, p]; return dec ? p + this.rnd() * (q - p) : Math.floor(p + this.rnd() * (q - p + 1)); }
        case 'operator_lt': return cmp() < 0; case 'operator_gt': return cmp() > 0; case 'operator_equals': return cmp() === 0;
        case 'operator_and': return !!raw('OPERAND1') && !!raw('OPERAND2'); case 'operator_or': return !!raw('OPERAND1') || !!raw('OPERAND2'); case 'operator_not': return !raw('OPERAND');
        case 'operator_join': return this.show(raw('STRING1')) + this.show(raw('STRING2'));
        case 'data_variable': return this.getVar(T, a.VARIABLE);
      }
      return 0;
    }
    show(v) { return typeof v === 'number' && !Number.isInteger(v) ? String(+v.toFixed(2)) : String(v ?? ''); }
    effect(k, v) { return k === 'ghost' ? Math.max(0, Math.min(100, v)) : k === 'brightness' ? Math.max(-100, Math.min(100, v)) : v; }
    place(w) { if (w === 'mouse-pointer') return this.mouse; if (w === 'random position') return { x: Math.round((this.rnd() - .5) * W), y: Math.round((this.rnd() - .5) * H) }; return this.find(w); }

    /* ---------- moving ---------- */
    picOf(T) { return this.pic.get(T.src.costumes[T.costume].id); }
    ang(T) { return T.rot === 'all around' ? (T.dir - 90) * rad : 0; }
    bounds(T, x = T.x, y = T.y) {
      const p = this.picOf(T), k = T.size / 100, r = this.ang(T), c = Math.cos(r), s = Math.sin(r), f = T.rot === 'left-right' && T.dir < 0 ? -1 : 1; let l = 1e9, rt = -1e9, t = -1e9, b = 1e9;
      for (const [hx, hy] of p.hull) { const px = hx * k * f, py = hy * k, X = px * c - py * s, Y = -(px * s + py * c); if (X < l) l = X; if (X > rt) rt = X; if (Y > t) t = Y; if (Y < b) b = Y; }
      return { l: x + l, r: x + rt, t: y + t, b: y + b };
    }
    /* sprites may lean over the edge but never vanish completely, as in Scratch */
    move(T, x, y) {
      const q = this.bounds(T, x, y), i = Math.min(15, Math.floor(Math.min(q.r - q.l, q.t - q.b) / 2)), ex = W / 2 - i, ey = H / 2 - i;
      if (q.r < -ex) x += Math.ceil(-ex - q.r); else if (q.l > ex) x += Math.floor(ex - q.l); if (q.t < -ey) y += Math.ceil(-ey - q.t); else if (q.b > ey) y += Math.floor(ey - q.b);
      if (T.pen.down) this.line(T, T.x, T.y, x, y); T.x = x; T.y = y; if (T.vis || T.pen.down) this.redraw = true;
    }
    line(T, x0, y0, x1, y1) { const x = this.inkX; x.strokeStyle = hsv(T.pen.h, T.pen.s, T.pen.v); x.lineWidth = T.pen.size * RES; x.beginPath(); x.moveTo((x0 + W / 2) * RES, (H / 2 - y0) * RES); x.lineTo((x1 + W / 2) * RES, (H / 2 - y1) * RES); x.stroke(); this.redraw = true; }
    turn(T, d) { T.dir = wrapDir(d); if (T.vis) this.redraw = true; }
    resize(T, v) { T.size = Math.max(5, Math.min(535, v)); this.redraw = true; }
    bounce(T) {
      const q = this.bounds(T), d = { l: Math.max(0, W / 2 + q.l), t: Math.max(0, H / 2 - q.t), r: Math.max(0, W / 2 - q.r), b: Math.max(0, H / 2 + q.b) }; let e = null, m = 1e9; for (const k of ['l', 't', 'r', 'b']) if (d[k] < m) { m = d[k]; e = k; } if (m > 0) return;
      const a = (90 - T.dir) * rad; let dx = Math.cos(a), dy = -Math.sin(a); if (e === 'l') dx = Math.max(.2, Math.abs(dx)); if (e === 't') dy = Math.max(.2, Math.abs(dy)); if (e === 'r') dx = -Math.max(.2, Math.abs(dx)); if (e === 'b') dy = -Math.max(.2, Math.abs(dy));
      this.turn(T, Math.atan2(dy, dx) / rad + 90); const g = this.bounds(T); let x = T.x, y = T.y; if (g.l < -W / 2) x += -W / 2 - g.l; if (g.r > W / 2) x += W / 2 - g.r; if (g.t > H / 2) y += H / 2 - g.t; if (g.b < -H / 2) y += -H / 2 - g.b; this.move(T, x, y); this.count.bounce = (this.count.bounce || 0) + 1;
    }
    /* ---------- touching ---------- */
    hitPoint(T, x, y) { const p = this.picOf(T), k = T.size / 100, r = -this.ang(T), dx = x - T.x, dy = T.y - y, X = (dx * Math.cos(r) - dy * Math.sin(r)) / k * (T.rot === 'left-right' && T.dir < 0 ? -1 : 1) + p.ox, Y = (dx * Math.sin(r) + dy * Math.cos(r)) / k + p.oy; if (X < 0 || Y < 0 || X >= p.def.w || Y >= p.def.h) return false; return p.small.getContext('2d').getImageData(X | 0, Y | 0, 1, 1).data[3] > 40; }
    touching(T, w) {
      if (w === 'edge') { const q = this.bounds(T); return q.l < -W / 2 || q.r > W / 2 || q.t > H / 2 || q.b < -H / 2; }
      if (!T.vis && w !== 'mouse-pointer') return false; if (w === 'mouse-pointer') return this.hitPoint(T, this.mouse.x, this.mouse.y);
      const A = this.bounds(T); for (const o of this.sprites) if (o !== T && o.name === w && o.vis && !o.dead && this.overlap(T, A, o)) return true; return false;
    }
    overlap(T, A, o) {
      const B = this.bounds(o), l = Math.max(A.l, B.l, -W / 2 - 20), r = Math.min(A.r, B.r, W / 2 + 20), t = Math.min(A.t, B.t, H / 2 + 20), b = Math.max(A.b, B.b, -H / 2 - 20); if (l >= r || b >= t) return false;
      const x0 = Math.floor(l), y0 = Math.floor(-t), w = Math.min(W, Math.ceil(r) - x0), h = Math.min(H, Math.ceil(-b) - y0); if (w < 1 || h < 1) return false; const x = this.t1; x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); x.beginPath(); x.rect(0, 0, w, h); x.clip();
      const put = q => { const p = this.picOf(q), k = q.size / 100, f = q.rot === 'left-right' && q.dir < 0 ? -1 : 1; x.setTransform(1, 0, 0, 1, q.x - x0, -q.y - y0); x.rotate(this.ang(q)); x.scale(k * f, k); x.drawImage(p.small, -p.ox, -p.oy); };
      put(T); x.globalCompositeOperation = 'source-in'; put(o); x.restore(); const d = x.getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) return true; return false;
    }

    /* ---------- drawing ---------- */
    sprite(x, T, stamp) {
      const p = this.picOf(T), k = T.size / 100, f = T.rot === 'left-right' && T.dir < 0 ? -1 : 1; let img = T.fx.color ? tinted(p, T.fx.color) : p.big;
      if (T.fx.brightness) { const c = this.fx; c.width = img.width; c.height = img.height; const y = c.getContext('2d'); y.drawImage(img, 0, 0); y.globalCompositeOperation = 'source-atop'; y.globalAlpha = Math.abs(T.fx.brightness) / 100; y.fillStyle = T.fx.brightness > 0 ? '#fff' : '#000'; y.fillRect(0, 0, c.width, c.height); img = c; }
      x.save(); x.translate(T.x + W / 2, H / 2 - T.y); x.rotate(this.ang(T)); x.scale(k * f, k); x.globalAlpha = 1 - T.fx.ghost / 100; x.drawImage(img, -p.ox, -p.oy, p.def.w, p.def.h); x.restore();
    }
    draw() {
      const x = this.x, S = this.cv.width / W; if (!this.pic) return; x.setTransform(S, 0, 0, S, 0, 0); x.imageSmoothingQuality = 'high'; x.clearRect(0, 0, W, H);
      const bg = this.pic.get(this.p.backdrops[this.backdrop].id); x.drawImage(bg.big, 0, 0, W, H); x.drawImage(this.ink, 0, 0, W, H); for (const s of this.sprites) if (s.vis) this.sprite(x, s);
      if (this.grid) this.axes(x); for (const s of this.sprites) if (s.vis && s.say) this.bubble(x, s); this.monitors(x); this.opt.over && this.opt.over(x, this);
    }
    axes(x) {
      x.save(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); for (let i = -200; i <= 200; i += 50) { x.moveTo(i + 240, 0); x.lineTo(i + 240, 360); } for (let i = -150; i <= 150; i += 50) { x.moveTo(0, 180 - i); x.lineTo(480, 180 - i); } x.stroke();
      x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.moveTo(240, 0); x.lineTo(240, 360); x.moveTo(0, 180); x.lineTo(480, 180); x.stroke(); x.font = '700 13px Zen Maru Gothic, sans-serif'; x.textAlign = 'center'; const lab = (t, X, Y) => { x.lineWidth = 4; x.strokeStyle = '#3B2A26'; x.strokeText(t, X, Y); x.fillStyle = '#fff'; x.fillText(t, X, Y); };
      for (const i of [-200, -100, 100, 200]) lab(i, 240 + i, 196); for (const i of [-150, -100, -50, 50, 100, 150]) lab(i, 222, 184 - i); lab('0', 231, 196); lab('x', 470, 172); lab('y', 252, 14); x.restore();
    }
    bubble(x, s) {
      x.save(); x.font = '600 16px Zen Maru Gothic, sans-serif'; const q = this.bounds(s), lines = []; let cur = ''; for (const w of String(s.say.t).split(' ')) { if (cur && x.measureText(cur + ' ' + w).width > 160) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur);
      const w = Math.max(44, ...lines.map(l => x.measureText(l).width)) + 24, h = lines.length * 20 + 16, right = q.r + 240 + w < 478; let X = right ? q.r + 236 : q.l + 244 - w, Y = 180 - q.t - h - 6; X = Math.max(4, Math.min(476 - w, X)); Y = Math.max(4, Y); const tx = right ? X + 18 : X + w - 18, r = 14;
      x.beginPath(); x.roundRect(X, Y, w, h, r); x.fillStyle = '#fff'; x.strokeStyle = '#3B2A26'; x.lineWidth = 3; x.stroke(); x.fill(); if (s.say.think) { for (const [q, z, v] of [[0, 9, 5], [right ? -7 : 7, 18, 3]]) { x.beginPath(); x.arc(tx + q, Y + h + z, v, 0, 7); x.stroke(); x.fill(); } } else { x.beginPath(); x.moveTo(tx - 7, Y + h - 1); x.lineTo(tx + (right ? -8 : 8), Y + h + 11); x.lineTo(tx + 7, Y + h - 1); x.stroke(); x.fill(); } x.fillStyle = '#3B2A26'; x.textBaseline = 'middle'; lines.forEach((l, i) => x.fillText(l, X + 12, Y + 18 + i * 20)); x.restore();
    }
    /* a list is a row of numbered boxes along the bottom */
    row(x, v) { const l = this.lists[v], n = Math.max(l.length, 1), w = Math.min(38, 440 / n), X = 240 - n * w / 2; x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < n; i++) { x.beginPath(); x.roundRect(X + i * w + 1, 322, w - 3, 32, 7); x.fillStyle = l.length ? '#FBFAF3' : 'rgba(251,250,243,.5)'; x.strokeStyle = '#3B2A26'; x.lineWidth = 2; x.fill(); x.stroke(); if (!l.length) continue; x.fillStyle = '#3B2A26'; x.font = '700 16px Zen Maru Gothic, sans-serif'; x.fillText(this.show(l[i]), X + (i + .5) * w - .5, 341); x.font = '700 9px Zen Maru Gothic, sans-serif'; x.fillText(i + 1, X + (i + .5) * w - .5, 328); } x.restore(); }
    monitors(x) {
      let i = 0; x.save(); x.textBaseline = 'middle'; for (const v in this.shown) { if (!this.shown[v]) continue; if (this.lists[v]) { this.row(x, v); continue; } const own = this.p.sprites.find(s => s.locals && v in s.locals), t = this.show(own ? this.find(own.name).vars[v] : this.vars[v] ?? 0); x.font = '600 14px Zen Maru Gothic, sans-serif'; const a = x.measureText(v).width; x.font = '700 16px Zen Maru Gothic, sans-serif'; const b = Math.max(26, x.measureText(t).width + 14), y = 8 + i * 32; x.beginPath(); x.roundRect(8, y, a + b + 24, 27, 9); x.fillStyle = '#fff'; x.strokeStyle = '#3B2A26'; x.lineWidth = 2.5; x.fill(); x.stroke(); x.beginPath(); x.roundRect(8 + a + 17, y + 3.5, b, 20, 7); x.fillStyle = '#F6C445'; x.fill(); x.fillStyle = '#3B2A26'; x.font = '600 14px Zen Maru Gothic, sans-serif'; x.fillText(v, 18, y + 14.5); x.font = '700 16px Zen Maru Gothic, sans-serif'; x.textAlign = 'center'; x.fillText(t, 8 + a + 17 + b / 2, y + 14.5); x.textAlign = 'left'; i++; }
      x.restore();
    }
  }

  /* keeps a machine ticking at 30 steps a second while its canvas is on the page */
  class Player {
    constructor(m) { this.m = m; this.on = true; this.last = 0; this.acc = 0; this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop); }
    loop(t) { if (!this.on) return; if (!this.m.cv.isConnected && this.last) { this.kill(); return; } this.acc += Math.min(100, t - (this.last || t)); this.last = t; let k = 0; while (this.acc >= 33.3 && k++ < 3) { this.acc -= 33.33; if (!this.paused && this.m.threads.length) this.m.step(); this.tick && this.tick(this.m); } if (k) this.m.draw(); this.raf = requestAnimationFrame(this.loop); }
    kill() { this.on = false; cancelAnimationFrame(this.raf); if (this.m.p) this.m.stop(); }
  }
  Object.assign(BC, { Machine, Player, loadCostume, STAGE: { W, H } });
})(typeof window !== 'undefined' ? window : globalThis);
