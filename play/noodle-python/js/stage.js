/* Where programs show themselves: printed lines, the turtle's paper, and tkinter windows. */
'use strict';
(() => {
  const { h, clamp } = NB, INK = '#10302b';
  NB.Stage = class {
    constructor(opts = {}) {
      this.o = opts; this.screen = h('div.screen', { hidden: true }); this.con = h('div.con', { role: 'log', 'aria-label': 'What the program prints', tabindex: '0' });
      this.el = h('div.stage', {}, this.screen, this.con); this.big = h('button.btn.small.bigb', { type: 'button', 'aria-pressed': 'false', onclick: () => this.grow() }, 'Bigger'); this.clear();
      this.ro = new ResizeObserver(() => this.paint()); this.ro.observe(this.screen);
    }
    clear() {
      cancelAnimationFrame(this.raf); this.raf = 0; this.con.replaceChildren(); this.line = null; this.n = 0; this.err = null; this.keys = new Set(); this.pad = null; this.held && this.held.clear();
      this.t = null; this.tk = null; this.screen.replaceChildren(); this.screen.hidden = true; this.el.classList.remove('has-screen');
    }
    empty(text) { this.con.replaceChildren(...(text ? [h('p.con-hint', {}, text)] : [])); this.line = null; }

    /* ----- printing ----- */
    print(s, quiet) {
      const hint = this.con.querySelector('.con-hint'); if (hint) hint.remove();
      s.split('\n').forEach((part, i) => {
        if (i) this.line = null;
        if (i && i === s.split('\n').length - 1 && !part) return;
        if (!this.line) { this.line = h('div.pl'); this.con.append(this.line); if (!quiet && this.n < 40) NB.snd.print(this.n++); while (this.con.childElementCount > 400) this.con.firstChild.remove(); }
        this.line.append(part);
      });
      this.con.scrollTop = 1e6;
    }
    ask(prompt) {
      this.print(prompt || '', true); const f = h('input.ask', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': prompt || 'Type your answer' }), b = h('button.btn.small', { type: 'submit' }, 'Enter');
      const form = h('form.askf', { onsubmit: e => { e.preventDefault(); const v = f.value; form.replaceWith(h('b.typed', {}, v)); this.line = null; NB.snd.tap(2); NB.py.event({ k: 'input', value: v }); } }, f, b);
      (this.line || this.con).append(form); f.focus({ preventScroll: true }); form.scrollIntoView({ block: 'nearest' }); return form;
    }
    error(e) {
      this.err = h('div.errbox', {}, h('b', {}, e.line ? `There is a kink in line ${e.line}` : 'There is a kink'), h('p', {}, e.what), h('p.tip', {}, e.tip), e.raw ? h('p.raw', {}, h('span', {}, 'Python said: '), e.raw) : null);
      const hint = this.con.querySelector('.con-hint'); if (hint) hint.remove(); this.con.append(this.err); this.con.scrollTop = 1e6;
    }
    say(cls, text) { this.con.append(h('div.note.' + cls, {}, text)); this.con.scrollTop = 1e6; }
    show() { this.screen.hidden = false; this.el.classList.add('has-screen'); if (this.el.closest('.bench')) this.el.append(this.big); }
    grow(on = this.big.getAttribute('aria-pressed') !== 'true') { const b = this.el.closest('.bench'); if (!b) return; b.classList.toggle('bigger', on); this.big.setAttribute('aria-pressed', String(on)); this.big.textContent = on ? 'Show the code' : 'Bigger'; NB.snd.snap(on ? 5 : 2); if (this.win) this.win.focus({ preventScroll: true }); if (on && innerWidth < 901) this.el.scrollIntoView({ block: 'start' }); this.paint(); }

    /* ----- the turtle ----- */
    paper() { if (this.t) return; this.show(); this.cv = h('canvas.paper', { role: 'img', 'aria-label': 'The turtle’s drawing' }); this.screen.replaceChildren(this.cv); this.t = { list: [], pens: {}, q: [], bg: '', ext: 130, move: null, fills: {} }; this.paint(); }
    turtle(ops, now) {
      this.paper(); const t = this.t; let len = 0;
      for (const o of ops) { if (o[0] === 'l') { t.ext = Math.max(t.ext, Math.abs(o[2]), Math.abs(o[3]), Math.abs(o[4]), Math.abs(o[5])); len += Math.hypot(o[4] - o[2], o[5] - o[3]); } }
      t.q.push(...ops); t.pace = Math.max(t.pace || 0, len / 5.5, 260); t.count = t.q.length;
      if (now || NB.calm()) { while (t.q.length) this.op(t.q.shift()); this.paint(); return Promise.resolve(); }
      return new Promise(done => { this.drawn = done; let last = performance.now(); const go = time => { const dt = Math.min(.05, (time - last) / 1000); last = time; this.advance(dt); this.paint(); if (t.q.length || t.move) this.raf = requestAnimationFrame(go); else { this.raf = 0; done(); } }; cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(go); });
    }
    advance(dt) {
      const t = this.t; let left = dt, guard = 0;
      while (left > 0 && (t.move || t.q.length) && guard++ < 3000) {
        if (!t.move) {
          const o = t.q.shift(), p = t.pens[o[1]], fast = p && p.speed === 0;
          if (o[0] === 'l' && p) { const d = Math.hypot(o[4] - o[2], o[5] - o[3]); this.o.line && this.o.line(o[8]); if (d > 14 || t.count < 80) NB.snd.draw(d); if (d < .5) { this.op(o); continue; } t.move = { o, d, at: 0, v: t.pace * (fast ? 4 : 1) }; }
          else if (o[0] === 'r' && p && o[3] && t.count < 400) { this.o.line && this.o.line(o[4]); NB.snd.turn(o[3]); const from = o[2] - o[3]; t.move = { o, d: 1, at: 0, v: fast ? 40 : clamp(t.count / 8, 5, 60), from }; }
          else { this.op(o); continue; }
        }
        const m = t.move, need = (m.d - m.at) / m.v;
        if (need > left) { m.at += left * m.v; left = 0; } else { left -= need; t.move = null; this.op(m.o); }
      }
    }
    op(o) {
      const t = this.t, p = t.pens[o[1]];
      switch (o[0]) {
        case 'new': t.pens[o[1]] = { x: 0, y: 0, h: 0, on: true, c: '#000', f: '#2fae78', speed: 3, z: 1 }; break;
        case 'l': p.x = o[4]; p.y = o[5]; if (o[6]) t.list.push({ k: 'l', id: o[1], a: o }); break;
        case 'r': p.h = o[2]; break;
        case 'b': t.fills[o[1] + ':' + o[2]] = { k: 'f', id: o[1], pts: null }; t.list.push(t.fills[o[1] + ':' + o[2]]); break;
        case 'f': Object.assign(t.fills[o[1] + ':' + o[2]] || {}, { pts: o[3], c: o[4] }); NB.snd.fill(); break;
        case 'd': t.list.push({ k: 'd', id: o[1], a: o }); break;
        case 'w': t.list.push({ k: 'w', id: o[1], a: o }); break;
        case 's': t.list.push({ k: 's', id: o[1], p: { ...p } }); break;
        case 'c': t.list = t.list.filter(x => x.id !== o[1]); break;
        case 'v': p.on = !!o[2]; break; case 'g': t.bg = o[1]; break; case 'p': p.speed = o[2]; break; case 'n': p.c = o[2]; p.f = o[3]; break; case 'z': p.z = o[2]; break;
      }
    }
    paint() {
      if (this.tk) return this.paintTk(); const t = this.t; if (!t || !this.cv) return;
      const W = this.screen.clientWidth, H = this.screen.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!W || !H) return;
      if (this.cv.width !== Math.round(W * dpr) || this.cv.height !== Math.round(H * dpr)) { this.cv.width = W * dpr; this.cv.height = H * dpr; }
      const c = this.cv.getContext('2d'), k = Math.min(W, H) / 2 / (t.ext + 26); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = t.bg || '#fff'; c.fillRect(0, 0, W, H);
      const X = x => W / 2 + x * k, Y = y => H / 2 - y * k;
      if (!t.bg) { c.strokeStyle = '#e3eee8'; c.lineWidth = 1; c.beginPath(); for (let g = -Math.ceil(W / k / 100) * 50; g * k < W; g += 50) { c.moveTo(X(g), 0); c.lineTo(X(g), H); c.moveTo(0, Y(g)); c.lineTo(W, Y(g)); } c.stroke(); c.strokeStyle = '#bcd3c9'; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(0), H); c.moveTo(0, Y(0)); c.lineTo(W, Y(0)); c.stroke(); }
      c.lineCap = c.lineJoin = 'round';
      const line = (x0, y0, x1, y1, col, w) => { c.strokeStyle = col; c.lineWidth = Math.max(1.2, w * k); c.beginPath(); c.moveTo(X(x0), Y(y0)); c.lineTo(X(x1), Y(y1)); c.stroke(); };
      for (const i of t.list) {
        if (i.k === 'l') line(i.a[2], i.a[3], i.a[4], i.a[5], i.a[6], i.a[7]);
        else if (i.k === 'f' && i.pts) { c.fillStyle = i.c; c.beginPath(); i.pts.forEach((q, n) => n ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1]))); c.fill('evenodd'); if (i.pts.length < 40) c.fill(); }
        else if (i.k === 'd') { c.fillStyle = i.a[5]; c.beginPath(); c.arc(X(i.a[2]), Y(i.a[3]), i.a[4] / 2 * k, 0, 7); c.fill(); }
        else if (i.k === 'w') { c.fillStyle = i.a[5]; c.font = `${Math.max(9, i.a[6] * 1.33 * k)}px Arial, sans-serif`; c.textAlign = i.a[7]; c.fillText(i.a[4], X(i.a[2]), Y(i.a[3])); }
        else if (i.k === 's') this.shell(c, X(i.p.x), Y(i.p.y), i.p.h, i.p.f, k * i.p.z);
      }
      for (const id in t.pens) {
        const p = { ...t.pens[id] }, m = t.move;
        if (m && m.o[1] == id) { if (m.o[0] === 'l') { const f = m.at / m.d; p.x = m.o[2] + (m.o[4] - m.o[2]) * f; p.y = m.o[3] + (m.o[5] - m.o[3]) * f; if (m.o[6]) line(m.o[2], m.o[3], p.x, p.y, m.o[6], m.o[7]); } else p.h = m.from + (m.o[3]) * m.at; }
        if (p.on) this.shell(c, X(p.x), Y(p.y), p.h, p.f, p.z);
      }
    }
    shell(c, x, y, a, col, z = 1) {
      c.save(); c.translate(x, y); c.rotate(-a * Math.PI / 180); c.scale(z * 1.15, z * 1.15); c.strokeStyle = INK; c.lineWidth = 2.4; c.fillStyle = '#8fd6a8';
      for (const [px, py] of [[8, 9], [8, -9], [-8, 9], [-8, -9]]) { c.beginPath(); c.ellipse(px, py, 5, 3.6, 0, 0, 7); c.fill(); c.stroke(); }
      c.beginPath(); c.ellipse(17, 0, 7, 6, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(19, -2.6, 1.4, 0, 7); c.arc(19, 2.6, 1.4, 0, 7); c.fill();
      c.fillStyle = col === '#000' || col === 'black' ? '#2fae78' : col; c.beginPath(); c.ellipse(0, 0, 13, 11, 0, 0, 7); c.fill(); c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-5, -5); c.lineTo(5, -5); c.lineTo(8, 0); c.lineTo(5, 5); c.lineTo(-5, 5); c.lineTo(-8, 0); c.closePath(); c.stroke(); c.restore();
    }

    /* ----- tkinter ----- */
    window() {
      if (this.tk) return; this.show(); this.ttl = h('b', {}, 'tk'); this.body = h('div.tk-body'); this.win = h('div.tkwin', { tabindex: '0', role: 'application', 'aria-label': 'The window your program opened. Click it to use the keys.' }, h('div.tk-bar', {}, h('i'), this.ttl), this.body);
      this.pad = h('div.pad', { hidden: true }); this.screen.replaceChildren(this.win, this.pad); this.tk = { cv: {}, wd: {} }; this.held = new Set();
      this.win.addEventListener('keydown', e => { if (!NB.py.busy || e.ctrlKey || e.metaKey || e.key === 'Tab' || e.key === 'Escape') return; const k = NB.keysym(e.key); e.preventDefault(); if (!e.repeat) NB.py.event({ k: 'P', key: k }); this.held.add(k); });
      this.win.addEventListener('keyup', e => { const k = NB.keysym(e.key); this.held.delete(k); NB.py.event({ k: 'R', key: k }); });
      this.win.addEventListener('blur', () => { this.held.forEach(k => NB.py.event({ k: 'R', key: k })); this.held.clear(); });
    }
    tkops(ops) {
      this.window(); const tk = this.tk;
      for (const o of ops) switch (o[0]) {
        case 'title': this.ttl.textContent = o[1]; break; case 'bg': this.body.style.background = o[1]; break;
        case 'cv': { let v = tk.cv[o[1]]; if (!v) { v = tk.cv[o[1]] = tk.cv[o[1]] || { items: new Map() }; v.el = h('canvas.tkcv', { role: 'img', 'aria-label': 'Canvas' }); this.mouse(v); this.body.append(v.el); } if (!v.el) { v.el = h('canvas.tkcv'); this.mouse(v); this.body.append(v.el); } v.w = o[2]; v.h = o[3]; v.bg = o[4]; v.el.style.aspectRatio = `${o[2]} / ${o[3]}`; v.el.style.maxWidth = o[2] * 1.5 + 'px'; break; }
        case 'it': this.cvs(o[1]).items.set(o[2], { type: o[3], xy: o[4], o: o[5] }); break;
        case 'co': { const i = this.cvs(o[1]).items.get(o[2]); if (i) i.xy = o[3]; break; }
        case 'del': this.cvs(o[1]).items.delete(o[2]); break;
        case 'z': { const v = this.cvs(o[1]); v.items = new Map(o[2].map(i => [i, v.items.get(i)]).filter(x => x[1])); break; }
        case 'wd': { let e = tk.wd[o[1]]; if (!e) { e = tk.wd[o[1]] = o[2] === 'button' ? h('button.tkbtn', { type: 'button', onclick: () => { NB.snd.tap(4); NB.py.event({ k: 'C', id: o[1] }); } }) : h('div.tklab'); this.body.append(e); } e.textContent = o[3].text || ''; if (o[3].bg) e.style.background = o[3].bg; if (o[3].fg) e.style.color = o[3].fg; break; }
        case 'wx': tk.wd[o[1]] && tk.wd[o[1]].remove(); break;
        case 'note': this.say('info', [o[1], o[2]].filter(Boolean).join(': ')); break;
        case 'key': this.keypad(o[1]); break;
      }
      if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.paintTk(); });
    }
    cvs(id) { return this.tk.cv[id] ||= { items: new Map() }; }
    keypad(b) {
      const k = b.slice(2); if (b[0] !== 'P' || k === '*' || this.keys.has(k)) return; this.keys.add(k); const face = { Left: '◀', Right: '▶', Up: '▲', Down: '▼', space: 'Space', Return: 'Enter' }[k] || k;
      const btn = h('button.key', { type: 'button', 'aria-label': k + ' key' }, face); const up = () => { if (btn.classList.contains('dn')) { btn.classList.remove('dn'); NB.py.event({ k: 'R', key: k }); } };
      btn.addEventListener('pointerdown', e => { e.preventDefault(); btn.classList.add('dn'); NB.py.event({ k: 'P', key: k }); this.win.focus({ preventScroll: true }); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => btn.addEventListener(n, up)); btn.addEventListener('contextmenu', e => e.preventDefault());
      btn.dataset.k = k; this.pad.append(btn); this.pad.hidden = false; const ORDER = ['Left', 'Up', 'Down', 'space', 'Right']; [...this.pad.children].sort((a, z) => ORDER.indexOf(a.dataset.k) - ORDER.indexOf(z.dataset.k)).forEach(x => this.pad.append(x));
    }
    mouse(v) {
      const at = e => { const r = v.el.getBoundingClientRect(); return { x: Math.round((e.clientX - r.left) / r.width * v.w), y: Math.round((e.clientY - r.top) / r.height * v.h) }; };
      v.el.addEventListener('pointerdown', e => { this.win.focus({ preventScroll: true }); NB.py.event({ k: 'B', ...at(e) }); }); v.el.addEventListener('pointerup', e => NB.py.event({ k: 'U', ...at(e) }));
      let last = 0; v.el.addEventListener('pointermove', e => { if (e.timeStamp - last < 16) return; last = e.timeStamp; NB.py.event({ k: e.buttons ? 'D' : 'M', ...at(e) }); });
    }
    paintTk() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      for (const v of Object.values(this.tk.cv)) {
        if (!v.el) continue; const s = Math.max(1, (v.el.clientWidth || v.w) / v.w) * dpr, W = Math.round(v.w * s), H = Math.round(v.h * s); if (v.el.width !== W || v.el.height !== H) { v.el.width = W; v.el.height = H; }
        const c = v.el.getContext('2d'); c.setTransform(s, 0, 0, s, 0, 0); c.imageSmoothingEnabled = false; c.fillStyle = v.bg || '#fff'; c.fillRect(0, 0, v.w, v.h);
        for (const i of v.items.values()) this.item(c, i);
      }
    }
    item(c, { type, xy, o }) {
      if (o.state === 'hidden') return; const [a, b, x, y] = xy, w = o.width === undefined ? 1 : +o.width, out = o.outline === undefined ? (type === 'polygon' ? '' : 'black') : o.outline; c.lineWidth = w; c.lineCap = 'butt'; c.lineJoin = 'round';
      const done = () => { if (o.fill) { c.fillStyle = o.fill; c.fill(); } if (out && w) { c.strokeStyle = out; c.stroke(); } }; c.beginPath();
      if (type === 'rectangle') { c.rect(Math.min(a, x), Math.min(b, y), Math.abs(x - a), Math.abs(y - b)); done(); }
      else if (type === 'oval') { c.ellipse((a + x) / 2, (b + y) / 2, Math.abs(x - a) / 2, Math.abs(y - b) / 2, 0, 0, 7); done(); }
      else if (type === 'line') { c.strokeStyle = o.fill || 'black'; for (let i = 0; i < xy.length; i += 2) i ? c.lineTo(xy[i], xy[i + 1]) : c.moveTo(xy[0], xy[1]); c.stroke(); }
      else if (type === 'polygon') { for (let i = 0; i < xy.length; i += 2) i ? c.lineTo(xy[i], xy[i + 1]) : c.moveTo(xy[0], xy[1]); c.closePath(); if (o.fill === undefined) { c.fillStyle = 'black'; c.fill(); } done(); }
      else if (type === 'arc') { const r = Math.PI / 180, s = +(o.start || 0), e = +(o.extent === undefined ? 90 : o.extent), cx = (a + x) / 2, cy = (b + y) / 2, style = o.style || 'pieslice'; if (style === 'pieslice') c.moveTo(cx, cy); c.ellipse(cx, cy, Math.abs(x - a) / 2, Math.abs(y - b) / 2, 0, -s * r, -(s + e) * r, e > 0); if (style !== 'arc') c.closePath(); else o = { ...o, fill: '' }; if (o.fill) { c.fillStyle = o.fill; c.fill(); } if (out && w) { c.strokeStyle = out; c.stroke(); } }
      else if (type === 'text') { const f = Array.isArray(o.font) ? o.font : ['Arial', 9], size = Math.abs(+f[1] || 9) * 1.33, rows = String(o.text ?? '').split('\n'), an = o.anchor || 'center'; c.font = `${f.includes('italic') ? 'italic ' : ''}${f.includes('bold') ? 'bold ' : ''}${size}px "${f[0]}", Arial, sans-serif`; c.fillStyle = o.fill === undefined ? 'black' : o.fill; c.textAlign = /w/.test(an) ? 'left' : /e$/.test(an) && an !== 'center' ? 'right' : 'center'; c.textBaseline = 'middle'; const hh = size * 1.2, top = an[0] === 'n' ? b + hh / 2 : an[0] === 's' ? b - hh * (rows.length - .5) : b - hh * (rows.length - 1) / 2; rows.forEach((r, i) => c.fillText(r, a, top + i * hh)); }
      else if (type === 'image') { const p = NB.pics.get(o.image); if (!p) return; const an = o.anchor || 'center', px = /w/.test(an) ? a : an !== 'center' && /e$/.test(an) ? a - p.width : a - p.width / 2, py = an[0] === 'n' ? b : an[0] === 's' ? b - p.height : b - p.height / 2; c.drawImage(p, Math.round(px), Math.round(py)); }
    }
  };
  NB.keysym = k => ({ ArrowLeft: 'Left', ArrowRight: 'Right', ArrowUp: 'Up', ArrowDown: 'Down', ' ': 'space', Enter: 'Return', Backspace: 'BackSpace', Shift: 'Shift_L', Control: 'Control_L' }[k] || k);
})();
