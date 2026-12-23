/* Use Your Noodle: small helpers, the learner's saved progress, and the Python colour code. */
'use strict';
window.NB = {
  chapters: {}, index: [], chapter(c) { this.chapters[c.n] = c; },
  $: (s, el = document) => el.querySelector(s), $$: (s, el = document) => [...el.querySelectorAll(s)],
  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  /* h('button.btn', {onclick}, 'text' or nodes) */
  h(tag, props = {}, ...kids) {
    const [t, ...cls] = tag.split('.'), el = document.createElement(t || 'div'); if (cls.length) el.className = cls.join(' ');
    for (const [k, v] of Object.entries(props)) if (v == null || v === false) continue; else if (k === 'html') el.innerHTML = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k in el && typeof v !== 'string') el[k] = v; else el.setAttribute(k, v === true ? '' : v);
    el.append(...kids.flat().filter(k => k != null && k !== false)); return el;
  },
  calm: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  wait: ms => new Promise(r => setTimeout(r, ms)),
  clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
  shuffle(a, seed = Math.random() * 1e9) { a = [...a]; let s = seed | 0; const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  /* text with `code` and **bold** */
  md(s) { return NB.esc(s).replace(/`([^`]+)`/g, (m, c) => `<code>${NB.hl(c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'))}</code>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); },
  plain: s => String(s).replace(/[`*]/g, ''),
  /* follow a finger, a pen or a mouse */
  drag(el, { start, move, end }) {
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', e => {
      if (e.button) return; if (start && start(e) === false) return; e.preventDefault();
      const id = e.pointerId, mv = x => { if (x.pointerId === id) move && move(x); }, up = x => { if (x.pointerId !== id) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); end && end(x); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  },
  load(src) { return NB.load[src] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete NB.load[src]; no(new Error('Could not load ' + src)); }; document.head.append(s); }); },
  async get(n) { if (!NB.chapters[n]) await NB.load(`js/data/ch${String(n).padStart(2, '0')}.js`); return NB.chapters[n]; }
};

/* ---------- the colour code: every kind of code has one colour and one sound ---------- */
NB.KINDS = { str: ['strings', 'Words inside quotes'], num: ['numbers', 'Values you can do sums with'], kw: ['keywords', 'Words Python keeps for itself'], fn: ['functions', 'Jobs that Python can do'], var: ['names', 'Labels you choose'], com: ['comments', 'Notes that Python skips'] };
(() => {
  const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  const RE = /(#[^\n]*)|([fFrRbB]{0,2})('''[\s\S]*?(?:'''|$)|"""[\s\S]*?(?:"""|$)|'(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?)|(\d[\d_]*\.?\d*)|([A-Za-z_]\w*)|(\s+)|([\s\S])/g;
  NB.tokens = src => {
    const out = []; let m, prev = ''; RE.lastIndex = 0;
    while ((m = RE.exec(src))) {
      const [s, com, pre, str, num, name, sp] = m;
      if (com) out.push(['com', s]);
      else if (str !== undefined) {
        if (/f/i.test(pre)) { let last = 0; const body = s, r = /\{[^{}]*\}/g; let b; while ((b = r.exec(body))) { if (b.index > last) out.push(['str', body.slice(last, b.index)]); out.push(['op', '{'], ...sub(b[0].slice(1, -1)), ['op', '}']); last = b.index + b[0].length; } if (last < body.length) out.push(['str', body.slice(last)]); }
        else out.push(['str', s]);
      } else if (num) out.push(['num', s]);
      else if (name) out.push([KW.has(s) ? 'kw' : prev === 'def' || prev === 'class' || /^\s*\(/.test(src.slice(RE.lastIndex, RE.lastIndex + 3)) ? 'fn' : 'var', s]);
      else out.push([sp ? 'sp' : 'op', s]);
      if (!sp) prev = s;
    }
    return out;
  };
  const sub = s => { const keep = RE.lastIndex, t = NB.tokens(s); RE.lastIndex = keep; return t; };
  NB.hl = src => NB.tokens(src).map(([k, s]) => k === 'sp' || k === 'op' ? NB.esc(s) : `<i class="${k}">${NB.esc(s)}</i>`).join('');
  NB.hlLines = src => { const rows = ['']; for (const [k, s] of NB.tokens(src)) s.split('\n').forEach((p, i) => { if (i) rows.push(''); if (p) rows[rows.length - 1] += k === 'sp' || k === 'op' ? NB.esc(p) : `<i class="${k}">${NB.esc(p)}</i>`; }); return rows; };

  /* how far in each line is, and where the shape is broken */
  NB.shape = src => {
    const rows = src.split('\n'), info = []; let open = 0, triple = '', stack = [0], want = false, wantLine = 0;
    rows.forEach((row, i) => {
      const inside = open > 0 || triple, text = row.trim(), ind = row.length - row.trimStart().length, r = { ind, blank: !text || text[0] === '#', cont: !!inside, kink: '' };
      let code = row;
      if (triple) { const e = code.indexOf(triple); if (e < 0) { info.push(r); return; } code = code.slice(e + 3); triple = ''; }
      code = code.replace(/'''[\s\S]*?'''|"""[\s\S]*?"""/g, '""').replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, '""');
      const t3 = code.match(/'''|"""/); if (t3) { triple = t3[0]; code = code.slice(0, t3.index); }
      code = code.replace(/#.*/, '');
      if (!inside && !r.blank) {
        if (want) { if (ind <= stack[stack.length - 1]) r.kink = `Line ${wantLine + 1} opened a block. Push this line in.`; else stack.push(ind); }
        else if (ind > stack[stack.length - 1]) { r.kink = 'Nothing above opened a block. Pull this line back.'; }
        else { while (stack.length > 1 && ind < stack[stack.length - 1]) stack.pop(); if (ind !== stack[stack.length - 1]) r.kink = 'This does not line up with any line above.'; }
      }
      for (const c of code) if ('([{'.includes(c)) open++; else if (')]}'.includes(c)) open = Math.max(0, open - 1);
      if (!r.blank || inside) { want = open === 0 && !triple && /:\s*$/.test(code); if (want) wantLine = i; }
      info.push(r);
    });
    /* blank lines follow the line below, so the snake stays smooth */
    for (let i = info.length - 1, next = 0; i >= 0; i--) if (info[i].blank && !rows[i].trim()) info[i].ind = Math.max(info[i].ind, next); else next = info[i].ind;
    return info;
  };
})();

/* ---------- saved progress, in this browser only ---------- */
(() => {
  const KEY = 'noodle-python', fresh = name => ({ name, made: Date.now(), ch: {}, q: {}, code: {}, pics: {}, saves: [], words: {}, streak: 0, best: 0, stars: 0, secs: 0 });
  let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* storage blocked */ }
  if (!S || !S.people) S = { v: 1, who: 'p1', people: { p1: fresh('Player 1') } };
  let t = 0; const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } };
  NB.db = {
    KEY, get all() { return S; }, get me() { return S.people[S.who]; }, save() { clearTimeout(t); t = setTimeout(write, 150); }, flush: write,
    ch(n) { return this.me.ch[n] ||= { at: 0, seen: 0, learn: false, practice: {}, make: 0, done: false, secs: 0 }; },
    add(name) { const id = 'p' + Date.now().toString(36); S.people[id] = fresh(name); S.who = id; write(); return id; }, use(id) { S.who = id; write(); },
    remove(id) { delete S.people[id]; if (!S.people[S.who]) S.who = Object.keys(S.people)[0] || this.add('Player 1'); write(); }, clear(id) { S.people[id] = fresh(S.people[id].name); write(); },
    /* one finished question */
    log(id, r) { const q = this.me.q[id] ||= { n: 0, first: 0, tries: 0, hints: 0, ms: 0, log: [] }; q.n++; q.first += r.first ? 1 : 0; q.tries += r.tries; q.hints += r.hints; q.ms += r.ms; q.ok = r.first; q.at = Date.now(); q.log = [...q.log, { round: r.round, a: r.answers.slice(-4), h: r.hints, first: r.first }].slice(-5); this.save(); },
    star(k) { this.me.stars += k; this.save(); NB.onstar && NB.onstar(); }
  };
  addEventListener('pagehide', write);
})();
