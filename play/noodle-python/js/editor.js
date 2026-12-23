/* The code editor. Noodle's body runs down the left of the code and bends at every indent,
   so children can see the shape that Python sees. A red kink marks a line that is out of place. */
'use strict';
(() => {
  const { h, clamp } = NB, STEP = 4;
  const HEAD = '<svg viewBox="0 0 44 36" aria-hidden="true"><path d="M37 19c5 0 6-2 8 0-2 1-3 3-8 2Z" fill="#f2452b"/><path d="M4 18C4 7 13 3 23 4s17 8 16 15-9 13-19 13S4 29 4 18Z" fill="#ffc42e" stroke="#10302b" stroke-width="3.4"/><path d="M6 11c8-5 22-6 31 1l1 5C28 10 15 11 5 17Z" fill="#f2452b" stroke="#10302b" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="22" cy="19" rx="4.6" ry="5.6" fill="#fff" stroke="#10302b" stroke-width="2"/><ellipse cx="32" cy="20" rx="4.2" ry="5.2" fill="#fff" stroke="#10302b" stroke-width="2"/><circle cx="23.6" cy="20" r="2.3" fill="#10302b"/><circle cx="33.4" cy="21" r="2.2" fill="#10302b"/></svg>';
  let CW = {}; /* width of one character, by font size */
  const charW = el => { const c = getComputedStyle(el), f = `${c.fontWeight || 500} ${c.fontSize || '19px'} ${c.fontFamily || 'monospace'}`; if (!CW[f]) { const s = h('span', { style: 'position:absolute;visibility:hidden;white-space:pre;font-variant-ligatures:none' }, 'M'.repeat(40)); s.style.font = f; document.body.append(s); const w = s.getBoundingClientRect().width / 40; s.remove(); if (document.fonts.status === 'loaded') CW[f] = w; return w; } return CW[f]; };
  if (document.fonts) document.fonts.ready.then(() => { CW = {}; document.dispatchEvent(new Event('nb-fonts')); });

  /* Noodle's body: one x for each row, a kink where the shape is broken */
  NB.HEAD = HEAD;
  NB.spine = (xs, LH, kinks = [], wide = 400, sw = LH * .32) => {
    const n = xs.length; let d = `M${xs[0]} ${LH * .3}`, k = '';
    for (let i = 0; i < n; i++) {
      const x = xs[i], y = (i + 1) * LH; if (i < n - 1) { const x2 = xs[i + 1]; d += Math.abs(x2 - x) < 1 ? `V${y}` : `V${y - LH * .26}C${x} ${y + LH * .1} ${x2} ${y - LH * .1} ${x2} ${y + LH * .26}`; } else d += `V${y - LH * .22}`;
      if (kinks[i]) k += `<path class="kink" d="M${x} ${i * LH + LH * .1}l${sw} ${LH * .2}l${-sw * 2} ${LH * .2}l${sw * 2} ${LH * .2}l${-sw} ${LH * .2}" stroke-width="${sw * .8}"/>`;
    }
    return `<svg data-w="${wide}" width="100%" height="${n * LH + 8}"><path d="${d}" stroke="#10302b" stroke-width="${sw + 6}"/><path d="${d}" stroke="#ffc42e" stroke-width="${sw}"/><path d="${d}" stroke="#e09a12" stroke-width="${sw}" stroke-dasharray="3 ${LH * .36}" stroke-linecap="butt"/>${k}</svg>`;
  };

  /* Big lines of code to move: up and down to reorder, left and right to push in or pull back. */
  NB.Lines = class {
    constructor({ rows, reorder = false, indent = false, max = 4, change = null, size = 60 }) {
      this.rows = rows.map((r, i) => ({ level: 0, ...r, id: i })); this.o = { reorder, indent, max, change }; this.LH = size; this.el = h('div.lines', { role: 'list', style: `--lh:${size}px` }); this.snake = h('div.lines-s', { 'aria-hidden': 'true' }); this.head = h('div.lines-h', { 'aria-hidden': 'true', html: HEAD }); this.el.append(this.snake); this.cards = this.rows.map(r => this.card(r)); this.el.append(...this.cards, this.head); this.at = 0; this.lay();
      this.ro = new ResizeObserver(() => this.lay()); this.ro.observe(this.el);
    }
    card(r) {
      const c = h('div.lcard' + (r.fixed ? '.fixed' : ''), { role: 'listitem', tabindex: r.fixed ? null : '0', 'aria-label': r.text }, r.fixed ? null : h('span.grip', { 'aria-hidden': 'true' }), h('code', { html: NB.hl(r.text.trimStart()) }));
      if (this.o.indent && !r.fixed) c.append(h('span.lbtns', {}, h('button.tool', { type: 'button', 'aria-label': 'Pull back', onclick: () => this.push(r, -1) }, '⇤'), h('button.tool', { type: 'button', 'aria-label': 'Push in', onclick: () => this.push(r, 1) }, '⇥')));
      else if (this.o.reorder && !r.fixed) c.append(h('span.lbtns', {}, h('button.tool', { type: 'button', 'aria-label': 'Move up', onclick: () => this.hop(r, -1) }, '↑'), h('button.tool', { type: 'button', 'aria-label': 'Move down', onclick: () => this.hop(r, 1) }, '↓')));
      if (r.fixed) return c;
      c.addEventListener('keydown', e => { const k = e.key; if (this.off) return; if (this.o.reorder && (k === 'ArrowUp' || k === 'ArrowDown')) { e.preventDefault(); this.hop(r, k === 'ArrowUp' ? -1 : 1); c.focus(); } if (this.o.indent && (k === 'ArrowLeft' || k === 'ArrowRight')) { e.preventDefault(); this.push(r, k === 'ArrowLeft' ? -1 : 1); } });
      let sx, sy, lv, idx;
      NB.drag(c, {
        start: e => { if (this.off || e.target.closest('button')) return false; c.focus({ preventScroll: true }); sx = e.clientX; sy = e.clientY; lv = r.level; idx = this.rows.indexOf(r); c.classList.add('drag'); NB.snd.tap(idx); },
        move: e => {
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (this.o.indent) { const to = clamp(Math.round(lv + dx / this.step), 0, this.o.max); if (to !== r.level) { r.level = to; this.at = this.rows.indexOf(r); NB.snd.indent(to); this.lay(); this.tell(); } }
          if (this.o.reorder) { const to = clamp(Math.round(idx + dy / this.LH), 0, this.rows.length - 1), now = this.rows.indexOf(r); if (to !== now && !this.rows[to].fixed) { this.rows.splice(now, 1); this.rows.splice(to, 0, r); this.at = to; NB.snd.tap(to); this.lay(); this.tell(); } c.style.setProperty('--dy', dy - (this.rows.indexOf(r) - idx) * this.LH + 'px'); }
          else c.style.setProperty('--dx', clamp(dx - (r.level - lv) * this.step, -18, 18) + 'px');
        },
        end: () => { c.classList.remove('drag'); c.style.removeProperty('--dy'); c.style.removeProperty('--dx'); NB.snd.snap(r.level); }
      });
      return c;
    }
    push(r, d) { if (this.off) return; r.level = clamp(r.level + d, 0, this.o.max); this.at = this.rows.indexOf(r); NB.snd.indent(r.level); this.lay(); this.tell(); }
    hop(r, d) { if (this.off) return; const i = this.rows.indexOf(r), j = i + d; if (j < 0 || j >= this.rows.length || this.rows[j].fixed) return; this.rows.splice(i, 1); this.rows.splice(j, 0, r); this.at = j; NB.snd.tap(j); this.lay(); this.tell(); }
    tell() { this.glow([]); this.o.change && this.o.change(this); }
    text() { return this.rows.map(r => '    '.repeat(r.level) + r.text).join('\n'); }
    lay() {
      const W = this.el.clientWidth || 600, LH = this.LH, most = this.o.indent ? this.o.max : Math.max(0, ...this.rows.map(r => r.text.search(/\S/) / 4)); this.step = clamp((W - 330) / (most || 1), 30, 58); this.el.style.height = this.rows.length * LH + 'px'; const phone = innerWidth < 901, room = Math.min(...this.rows.map(r => (W - 58 - (r.level + (this.o.indent ? 0 : r.text.search(/\S/) / 4)) * this.step - (phone || r.fixed ? 34 : 152)) / (r.text.trim().length * .602))); this.el.style.setProperty('--lf', clamp(Math.floor(room * 2) / 2, 16, clamp(LH * .31, 17, 28)) + 'px'); const off = r => r.level + (this.o.indent ? 0 : r.text.search(/\S/) / 4), xs = this.rows.map(r => 26 + off(r) * this.step), info = NB.shape(this.text());
      this.rows.forEach((r, i) => { const c = this.cards[r.id]; c.style.top = i * LH + 'px'; c.style.left = xs[i] + 24 + 'px'; });
      this.snake.innerHTML = NB.spine(xs, LH, info.map(x => this.quiet ? '' : x.kink), W, 15); const s = 46, i = clamp(this.at, 0, xs.length - 1); this.head.style.width = s + 'px'; this.head.style.transform = `translate(${xs[i] - s * .56}px, ${i * LH + (LH - s * .82) / 2}px)`;
    }
    goto(i) { this.at = i; this.lay(); this.cards.forEach(c => c.classList.remove('now')); if (i >= 0 && this.rows[i]) this.cards[this.rows[i].id].classList.add('now'); }
    glow(list, cls = 'hot') { this.cards.forEach(c => c.classList.remove('hot', 'bad')); list.forEach(i => this.rows[i] && this.cards[this.rows[i].id].classList.add(cls)); }
    lock(on = true) { this.off = on; this.el.classList.toggle('locked', on); NB.$$('button', this.el).forEach(b => b.disabled = on); }
  };

  NB.Editor = class {
    constructor({ code = '', read = false, change = null, tools = !read, label = 'Your code' } = {}) {
      this.read = read; this.change = change; this.start = code; this.at = 0; this.hot = new Set();
      this.nums = h('div.ed-nums', { 'aria-hidden': 'true' }); this.bands = h('div.ed-bands'); this.pre = h('pre.ed-pre', read ? {} : { 'aria-hidden': 'true' });
      this.svg = h('div.ed-svg', { 'aria-hidden': 'true' }); this.head = h('div.ed-head', { 'aria-hidden': 'true', html: HEAD }); this.tag = h('div.ed-tag', { role: 'status' });
      this.ta = read ? null : h('textarea.ed-ta', { spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': label, 'aria-describedby': 'ed-help' });
      this.area = h('div.ed-area', {}, this.bands, this.svg, this.pre, this.ta, this.head, this.tag); this.box = h('div.ed-box', read ? { tabindex: '0', role: 'group', 'aria-label': 'Code' } : {}, h('div.ed-in', {}, this.nums, this.area));
      this.el = h('div.ed' + (read ? '.read' : ''), {}, this.box, tools ? this.toolbar() : null);
      if (this.ta) this.wire(); this.set(code);
      this.ro = new ResizeObserver(() => { this.fit(); this.draw(); }); this.ro.observe(this.box); document.addEventListener('nb-fonts', () => this.el.isConnected && this.draw());
    }
    /* short programs are shown large, and long lines shrink a little instead of being cut */
    fit() {
      const W = this.box.clientWidth, L = (this.read ? this.src : this.start).split('\n'), n = L.length, long = Math.max(8, ...L.map(x => x.length)) + (this.read ? 0 : 6); if (!W) return; const phone = innerWidth < 901;
      const most = phone ? 20 : n < 7 ? 29 : n < 11 ? 25 : n < 17 ? 22 : 19, least = phone || this.read ? 16 : 17; this.el.style.setProperty('--code', clamp(Math.floor((W - 72) / (1.75 + .602 * long) * 2) / 2, least, this.read ? most : Math.min(most, 24)) + 'px');
    }
    get() { return (this.ta ? this.ta.value : this.src).replace(/\t/g, '    ').replace(/\s+$/, '') + '\n'; }
    set(code) { this.src = code.replace(/\s+$/, ''); if (this.ta) this.ta.value = this.src + '\n'; this.draw(); }
    /* edits go through the browser, so Ctrl+Z still works */
    put(text, from = this.ta.selectionStart, to = this.ta.selectionEnd) { this.ta.focus({ preventScroll: true }); this.ta.setSelectionRange(from, to); if (!document.execCommand(text ? 'insertText' : 'delete', false, text)) { this.ta.setRangeText(text, from, to, 'end'); this.edited(); } }
    edited() { this.src = this.ta.value; this.error(0); this.draw(); this.change && this.change(this.get()); }
    row() { return this.ta.value.slice(0, this.ta.selectionStart).split('\n').length - 1; }
    shift(dir) {
      const v = this.ta.value, a = v.lastIndexOf('\n', this.ta.selectionStart - 1) + 1, end = this.ta.selectionEnd, one = this.ta.selectionStart === end; let b = v.indexOf('\n', end > a && v[end - 1] === '\n' && !one ? end - 1 : end); if (b < 0) b = v.length;
      const rows = v.slice(a, b).split('\n'), next = rows.map(r => { const n = r.length - r.trimStart().length, to = Math.max(0, dir > 0 ? (Math.floor(n / STEP) + 1) * STEP : (Math.ceil(n / STEP) - 1) * STEP); return r.trim() || one ? ' '.repeat(to) + r.trimStart() : r; }), text = next.join('\n'), caret = end + (text.length - rows.join('\n').length);
      if (text !== v.slice(a, b)) { this.put(text, a, b); if (one) this.ta.setSelectionRange(Math.max(a, caret), Math.max(a, caret)); else this.ta.setSelectionRange(a, a + text.length); this.moved(); }
      NB.snd.indent(Math.floor((next[0].length - next[0].trimStart().length) / STEP));
    }
    wire() {
      const ta = this.ta; ta.addEventListener('input', () => this.edited());
      ['keyup', 'click', 'focus'].forEach(e => ta.addEventListener(e, () => this.moved()));
      ta.addEventListener('keydown', e => {
        if (e.key === 'Tab' && !this.free) { e.preventDefault(); this.shift(e.shiftKey ? -1 : 1); }
        else if (e.key === 'Escape') { this.free = true; setTimeout(() => this.free = false, 3000); }          /* Esc, then Tab, leaves the editor */
        else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.onrun && this.onrun(); }
        else if (e.key === 'Enter') { e.preventDefault(); const line = ta.value.slice(ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, ta.selectionStart), n = line.length - line.trimStart().length, deep = /:\s*(#.*)?$/.test(line) && !/^\s*#/.test(line); this.put('\n' + ' '.repeat(n + (deep ? STEP : 0))); NB.snd.indent(n / STEP + (deep ? 1 : 0)); this.moved(); }
        else if (e.key === 'Backspace' && ta.selectionStart === ta.selectionEnd) { const a = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, before = ta.value.slice(a, ta.selectionStart); if (before && !before.trim()) { e.preventDefault(); const cut = before.length % STEP || STEP; this.put('', ta.selectionStart - cut, ta.selectionStart); this.moved(); } }
      });
    }
    toolbar() {
      const key = (t, label, f, cls = '') => h('button.tool' + cls, { type: 'button', 'aria-label': label, title: label, onpointerdown: e => e.preventDefault(), onclick: f }, t), sym = [':', '(', ')', "'", '=', '_', '[', ']', '.', ',', '+', '*', '#', '"', '{', '}', '<', '>'];
      return h('div.ed-tools', {}, h('div.ed-ind', {}, key('⇤', 'Pull line back', () => this.shift(-1), '.wide'), key('⇥', 'Push line in', () => this.shift(1), '.wide')),
        h('div.ed-sym', { role: 'group', 'aria-label': 'Symbols' }, sym.map(s => key(s, 'Type ' + s, () => { this.put(s); NB.snd.tap(1); }))), h('div.ed-ind', {}, key('↶', 'Undo', () => { this.ta.focus({ preventScroll: true }); document.execCommand('undo'); }), key('⟲', 'Start this code again', () => { const old = this.get(); if (old.trim() === this.start.trim()) return; this.put(this.start.replace(/\s+$/, '') + '\n', 0, this.ta.value.length); NB.toast && NB.toast('Back to the start.', 'Undo', () => this.put(old, 0, this.ta.value.length)); })));
    }
    moved() { const r = this.row(); if (r !== this.at && !this.locked) { this.at = r; this.place(); } }
    /* ----- marks ----- */
    goto(line, hop = true) { this.locked = line > 0; this.at = Math.max(0, line - 1); this.hop = hop; this.place(); this.el.classList.toggle('running', line > 0); }
    error(line, text = '') { this.bad = line; this.badText = text; if (line) this.draw(); }
    glow(lines) { this.hot = new Set(lines); this.draw(); }
    lit(kind) { this.el.dataset.lit = kind || ''; }

    draw() {
      const src = this.ta ? this.ta.value : this.src, rows = NB.hlLines(src), cw = charW(this.pre), LH = parseFloat(getComputedStyle(this.pre).lineHeight) || 32, PAD = Math.max(34, LH * 1.05), info = this.info = NB.shape(src); this.g = { cw, LH, PAD };
      const last = this.ta ? rows.length : rows.length; this.pre.innerHTML = rows.map((r, i) => `<span class="ln${this.hot.has(i + 1) ? ' hot' : ''}${this.bad === i + 1 ? ' bad' : ''}">${r || ' '}</span>`).join('');
      this.nums.innerHTML = rows.map((r, i) => `<span class="${this.bad === i + 1 ? 'bad' : ''}">${i + 1}</span>`).join('');
      const wide = Math.max(...src.split('\n').map(r => r.length)) * cw + PAD + 30; this.area.style.minWidth = wide + 'px'; this.area.style.height = last * LH + 8 + 'px'; this.pre.style.paddingLeft = PAD + 'px'; if (this.ta) { this.ta.style.paddingLeft = PAD + 'px'; }
      /* tinted steps, one for each level */
      let bands = ''; info.forEach((r, i) => { const d = Math.floor(r.ind / STEP); for (let k = 1; k <= d; k++) bands += `<i class="b${(k - 1) % 4 + 1}" style="left:${PAD + (k * STEP) * cw - cw * 1.7}px;top:${i * LH}px;height:${LH + .5}px"></i>`; }); this.bands.innerHTML = bands;
      this.svg.innerHTML = NB.spine(info.map(r => PAD + r.ind * cw - LH * .5), LH, info.map(r => r.kink), wide);
      this.place(); NB.shapeSeen && this.ta && NB.shapeSeen(info);
    }
    place() {
      if (!this.g) return; const { cw, LH, PAD } = this.g, i = clamp(this.at, 0, this.info.length - 1), r = this.info[i], s = LH * 1.28; this.head.style.width = s + 'px'; this.head.style.transform = `translate(${PAD + r.ind * cw - LH * .5 - s * .56}px, ${i * LH + (LH - s * .82) / 2}px)`;
      NB.$$('.ln.now', this.pre).forEach(x => x.classList.remove('now')); if (this.locked && this.pre.children[i]) this.pre.children[i].classList.add('now');
      const k = this.bad ? { i: this.bad - 1, t: '' } : { i: this.info.findIndex(x => x.kink) }, on = k.i >= 0 && k.i < this.info.length && (this.bad || (this.ta && this.info[k.i].kink)); this.tag.hidden = !on || this.bad;
      if (on && !this.bad) { const len = (this.ta.value.split('\n')[k.i] || '').length; this.tag.textContent = this.info[k.i].kink; this.tag.style.transform = `translate(${PAD + Math.max(len, 8) * cw + 14}px, ${k.i * LH + 3}px)`; }
      if (this.locked || this.ta) { const y = i * LH, b = this.box; if (this.locked && (y < b.scrollTop || y + LH * 2 > b.scrollTop + b.clientHeight)) b.scrollTo({ top: Math.max(0, y - b.clientHeight / 3), behavior: NB.calm() ? 'auto' : 'smooth' }); }
    }
  };
  /* code that only needs to be read */
  NB.codeView = (code, opts) => new NB.Editor({ code, read: true, ...opts });
  /* the colour key: tap a colour to light up every piece of that kind and hear its instrument */
  NB.colourKey = getEditors => h('div.ckey', { role: 'group', 'aria-label': 'Colour code' }, Object.entries(NB.KINDS).map(([k, [name, about]]) => h('button.ck.' + k, { type: 'button', 'aria-pressed': 'false', title: about, onclick: e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; NB.$$('.ck', b.parentNode).forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', on); let n = 0; getEditors().forEach(ed => { ed.lit(on ? k : ''); n += NB.$$('i.' + k, ed.pre).length; }); if (on) { NB.snd.kind(k, n); NB.toast(`${name[0].toUpperCase() + name.slice(1)}: ${about.toLowerCase()}. ${n ? n + ' here.' : 'None here.'}`); } } }, h('i'), name)));
})();
