/* The ways to answer. mount(q, board, ctl, change) draws the question and returns { get, lock, show, reset }.
   Everything can be dragged or tapped, and every tap makes a note. */
(function (root) {
  'use strict';
  const HO = root.HO, P = HO.P, au = () => HO.audio, sum = HO.sum, range = HO.range;
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
  const art = s => String(s).startsWith('<svg'), face = s => art(s) ? s : P.THING[s] ? P.thing(s) : HO.esc(s), things = l => l.every(s => art(s) || P.THING[s]), flat = s => art(s) ? s : HO.esc(s), /* words turn into pictures only when the whole row can, so the solid called cone stays a word */ label = s => P.THING[s] ? P.one(s) : String(s);
  const btn = (c, h, f, lab) => { const b = el('button', c, h); b.type = 'button'; if (lab) b.setAttribute('aria-label', lab); b.onclick = f; return b; };
  Object.assign(HO, { el, btn, face });

  /* drag a tile, or just tap it */
  function draggable(b, onTap, onDrop, live) {
    b.style.touchAction = 'none';
    b.onpointerdown = e => {
      if (!live()) return; const x0 = e.clientX, y0 = e.clientY; let ghost = null; b.setPointerCapture(e.pointerId);
      b.onpointermove = m => {
        if (!ghost && Math.hypot(m.clientX - x0, m.clientY - y0) > 9) { const r = b.getBoundingClientRect(); ghost = b.cloneNode(true); ghost.classList.add('ghost'); ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px'; document.body.append(ghost); b.classList.add('lift'); au().pop(1); }
        if (ghost) { ghost.style.left = m.clientX + 'px'; ghost.style.top = m.clientY + 'px'; }
      };
      b.onpointerup = b.onpointercancel = u => { b.onpointermove = b.onpointerup = b.onpointercancel = null; b.classList.remove('lift'); if (ghost) { ghost.remove(); b.dataset.dragged = 1; setTimeout(() => delete b.dataset.dragged, 60); if (u.type === 'pointerup') onDrop(document.elementFromPoint(u.clientX, u.clientY)); } };
    };
    b.onclick = () => { if (!b.dataset.dragged && live()) onTap(); };
  }
  HO.draggable = draggable; HO.countable = p => countable(p);
  /* tapping things in a picture counts them, with a rising note for each */
  function countable(pic) { let n = 0; pic.querySelectorAll('.tk').forEach(t => { t.addEventListener('click', () => { const on = t.classList.toggle('on'); n += on ? 1 : -1; on ? (t.classList.contains('ten') ? au().jump(n) : au().note(n - 1)) : au().tick(); }); }); }
  const svgPoint = (wrap, e) => { const s = wrap.querySelector('svg'); return { p: new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()), w: s.viewBox.baseVal.width, h: s.viewBox.baseVal.height }; };
  const stepper = (name, minus, plus, cls = '') => { const row = el('div', 'bl ' + cls); row.append(btn('nudge', '−', minus, 'Less: ' + name), el('span', 'bname', name), btn('nudge plus', '+', plus, 'More: ' + name)); return row; };

  const MODES = {
    num({ q, ctl, set, K, live }) {
      let s = ''; const out = el('div', 'out', '<span>?</span>'), pad = el('div', 'pad'); out.setAttribute('aria-live', 'polite');
      const paint = () => { out.firstChild.textContent = s || '?'; out.classList.toggle('has', !!s); set(s === '' ? null : +s); };
      const key = k => { if (!live()) return; if (k === 'del') { s = s.slice(0, -1); au().tick(); } else if (s.length < 3) { s = (s === '0' ? '' : s) + k; au().note(+k); } paint(); };
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 'del'].forEach(k => { const b = btn('key' + (k === 'del' ? ' del' : ''), k === 'del' ? HO.icon('del') : k, () => key(String(k)), k === 'del' ? 'Rub out' : String(k)); b.dataset.k = k; pad.append(b); }); ctl.append(out, pad);
      K.keys = e => { if (/^\d$/.test(e.key)) { key(e.key); return true; } if (e.key === 'Backspace') { key('del'); return true; } };
      K.show = () => { s = String(q.ans); paint(); }; K.reset = () => { s = ''; paint(); };
    },
    pick({ q, board, ctl, set, K, live, pic, side }) {
      const all = things(q.opts), pics = q.opts.some(art) || all && !pic && !side, draw = all ? face : flat, box = el('div', 'opts' + (pics ? ' pics n' + q.opts.length : '') + (q.sign ? ' signs' : !pics && q.opts.every(o => String(o).length < 15) ? ' short' : '')); box.setAttribute('role', 'radiogroup');
      const bs = q.opts.map((o, i) => { const b = btn('opt' + (art(o) || pics && all ? ' art' : ''), draw(o), () => { if (!live() || b.disabled) return; bs.forEach(x => x.setAttribute('aria-checked', x === b)); au().note(i * 2); set(i); }, art(o) ? 'Picture ' + (i + 1) : { '<': 'less than', '>': 'greater than', '=': 'equal' }[o] || label(o)); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); return b; });
      box.append(...bs); if (pics) { board.append(box); board.classList.add('haspics'); if (!pic) board.classList.add('nopic'); } else (pic || side || /[.?!]["”]?\s/.test(q.ask) ? ctl : board).append(box); /* a story fills the board, so its answers go beside it */
      K.keys = e => { const n = +e.key - 1; if (n >= 0 && n < bs.length) { bs[n].click(); return true; } };
      K.miss = () => { if (K.get() !== null && bs.filter(b => !b.disabled).length > 2) bs[K.get()].disabled = true; K.reset(); };
      K.reset = () => { bs.forEach(x => x.setAttribute('aria-checked', 'false')); set(null); }; K.show = () => { bs.forEach((x, i) => { x.disabled = i !== q.ans; x.setAttribute('aria-checked', i === q.ans); }); set(q.ans); };
    },
    tap({ q, board, set, K, live }) {
      const n = q.items.length, cols = q.cols === 10 && !q.wall && n <= 40 && innerWidth < 600 ? 5 : q.cols || (n <= 3 ? n : n <= 4 ? 2 : n <= 8 && n % 4 === 0 ? 4 : 3), on = new Set(), rows = Math.ceil(n / cols), fix = q.fix || [], box = el('div', 'taps' + (q.grid ? ' grid' : '') + (q.wall ? ' mirror' : '') + (!q.grid && !art(q.items[0]) && !P.THING[q.items[0]] ? ' text' : ''));
      box.style.setProperty('--c', cols); box.style.setProperty('--r', rows); if (q.wall) box.style.setProperty('--wall', q.wall / cols * 100 + '%');
      const one = q.ans.length === 1 && !q.many, paint = () => { bs.forEach((b, i) => b.setAttribute('aria-pressed', on.has(i))); set(on.size ? [...on] : null); };
      const bs = q.items.map((it, i) => btn('tapb' + (art(it) || P.THING[it] ? ' art' : '') + (fix.includes(i) ? ' fix' : ''), face(it), () => { if (!live() || fix.includes(i)) return; if (one && !on.has(i)) on.clear(); on.has(i) ? on.delete(i) : on.add(i); paint(); on.has(i) ? au().note(on.size) : au().tick(); }, q.grid && !it ? `Row ${Math.floor(i / cols) + 1}, box ${i % cols + 1}` : art(it) ? (q.names ? q.names[i] : 'Picture ' + (i + 1)) : label(it)));
      box.append(...bs); const wrap = el('div', 'tapwrap'); wrap.append(box); board.append(wrap); K.show = () => { on.clear(); q.ans.forEach(i => on.add(i)); paint(); }; K.reset = () => { on.clear(); paint(); };
    },
    fill({ q, board, ctl, set, K, live }) {
      const box = el('div', 'fill' + (q.join ? ' join' : '')), slots = [], val = [], longest = Math.max(...q.tiles.map(x => P.THING[x] ? 1 : x.length)); let sel = null;
      const wide = Math.max(...q.cells.map(r => r.reduce((a, t) => a + (/^[+−×÷=<>,]$/.test(t) ? .55 : t === '_' ? Math.max(1, longest * .34) : P.THING[t] ? 1 : Math.max(1, t.length * .34)), 0))); box.style.setProperty('--w', wide); box.style.setProperty('--h', q.cells.length);
      q.cells.forEach(r => { const row = el('div', 'frow'); r.forEach(t => { if (t !== '_') return row.append(el('span', /^[+−×÷=<>,]$/.test(t) ? 'op' : 'cell' + (P.THING[t] ? ' art' : ''), face(t))); const i = slots.length, b = btn('slot', '', () => { if (!live()) return; if (val[i] !== null) { tiles[val[i]].hide(false); val[i] = null; au().tick(); } else { sel = i; au().pop(); } paint(); }, 'Empty box ' + (i + 1)); slots.push(b); val.push(null); row.append(b); }); box.append(row); }); board.append(box);
      const tray = el('div', 'tray'), drop = (k, i) => { if (val[i] !== null) tiles[val[i]].hide(false); val[i] = k; tiles[k].hide(true); sel = null; au().snap(i + 2); paint(); };
      const tiles = q.tiles.map((t, k) => { const b = btn('tile' + (t.length > 3 && !P.THING[t] ? ' long' : ''), face(t), null, label(t)); b.dataset.v = t; b.hide = h => b.classList.toggle('used', h); draggable(b, () => { if (b.classList.contains('used')) return; const i = sel !== null && val[sel] === null ? sel : val.indexOf(null); if (i >= 0) drop(k, i); }, t2 => { const s = t2 && t2.closest('.slot'); if (s && !b.classList.contains('used')) drop(k, slots.indexOf(s)); }, () => live() && !b.classList.contains('used')); return b; });
      tray.append(...tiles); ctl.append(tray);
      const paint = () => { slots.forEach((s, i) => { s.innerHTML = val[i] === null ? '' : face(q.tiles[val[i]]); s.classList.toggle('on', val[i] !== null); s.classList.toggle('sel', sel === i); }); set(val.every(x => x !== null) ? val.map(k => q.tiles[k]) : null); };
      K.reset = () => { val.fill(null); tiles.forEach(t => t.hide(false)); paint(); };
      K.miss = () => { if (q.test) return K.reset(); val.forEach((k, i) => { if (k !== null && q.tiles[k] !== q.ans[i]) { tiles[k].hide(false); val[i] = null; } }); paint(); };   // the right ones stay
      K.show = () => { K.reset(); q.ans.forEach((a, i) => { const k = q.tiles.findIndex((t, j) => t === a && !val.includes(j)); val[i] = k; tiles[k].hide(true); }); paint(); };
    },
    line({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic line'), st = q.step || 1; board.append(wrap); wrap.tabIndex = 0; wrap.setAttribute('role', 'slider'); wrap.setAttribute('aria-label', 'Number line'); let path = [];
      const draw = () => { const m = [], v = K.get(); if (q.start !== null && q.start !== undefined) m.push([q.start, '', P.C.gold]); if (v !== null) m.push([v, '', P.C.pink]); wrap.innerHTML = P.line(q.lo, q.hi, { step: st, marks: m, labels: q.labels, hide: q.hide, jumps: path }); wrap.setAttribute('aria-valuemin', q.lo); wrap.setAttribute('aria-valuemax', q.hi); wrap.setAttribute('aria-valuenow', v === null ? q.start ?? q.lo : v); };
      const put = (x, hop) => { x = Math.max(q.lo, Math.min(q.hi, x)); const was = K.get() ?? q.start ?? q.lo; if (x === K.get()) return; path = hop && x !== was ? [...path, [was, x]].slice(-12) : []; au().hop((x - q.lo) / st); set(x); draw(); };
      const from = e => { const { p, w } = svgPoint(wrap, e); put(q.lo + Math.round((p.x - 30) / (w - 60) * (q.hi - q.lo) / st) * st); };
      wrap.onpointerdown = e => { if (!live()) return; wrap.setPointerCapture(e.pointerId); from(e); wrap.onpointermove = from; wrap.onpointerup = wrap.onpointercancel = () => { wrap.onpointermove = null; }; };
      const go = k => () => live() && put((K.get() ?? q.start ?? q.lo) + k, true), hop = q.hop || st; ctl.append(btn('nudge', '← ' + hop, go(-hop), 'Hop back ' + hop), btn('nudge plus', hop + ' →', go(hop), 'Hop on ' + hop));
      K.keys = e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { go(e.key === 'ArrowLeft' ? -hop : hop)(); return true; } }; draw(); K.show = () => { path = []; set(q.ans); draw(); }; K.reset = () => { path = []; set(null); draw(); };
    },
    /* bundles and loose sticks. tie: ten loose ones become a bundle. open: a bundle becomes ten loose ones */
    blocks({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic'), s0 = q.start || { t: 0, o: 0 }, c = { ...s0 }; board.append(wrap); let touched = false;
      const draw = () => { const n = c.t * 10 + c.o; wrap.innerHTML = n ? P.sticks(c.t, c.o) : '<p class="ghosttxt">Add some sticks</p>'; if (tie) tie.disabled = c.o < 10; if (open) open.disabled = c.t < 1 || c.o > 9; set(touched ? { n, o: c.o } : null); };
      const go = (k, d) => () => { if (!live()) return; const x = c[k] + d; if (x < 0 || x > (k === 'o' ? 20 : 9)) { au().soft(); return; } c[k] = x; touched = true; d > 0 ? (k === 't' ? au().jump(x) : au().drop(x)) : au().slide(x); draw(); };
      if (q.only === 'minus') { ctl.append(btn('opt take t', 'Take 1 bundle', go('t', -1)), btn('opt take o', 'Take 1 stick', go('o', -1))); } else ctl.append(stepper('bundles', go('t', -1), go('t', 1), 's-t'), stepper('sticks', go('o', -1), go('o', 1), 's-o'));
      const tie = q.tidy ? btn('opt tie', 'Tie 10 sticks', () => { if (live() && c.o >= 10) { c.o -= 10; c.t++; touched = true; au().snap(6); au().jump(5); draw(); } }) : null, open = q.open ? btn('opt open', 'Open 1 bundle', () => { if (live() && c.t > 0) { c.t--; c.o += 10; touched = true; au().crack(); draw(); } }) : null; if (tie) ctl.append(tie); if (open) ctl.append(open); draw();
      K.tip = v => v && v.n === q.ans && q.tidy && v.o > 9 ? 'The number is right. Now tie 10 loose sticks into a bundle.' : '';
      K.show = () => { c.t = Math.floor(q.ans / 10); c.o = q.ans % 10; touched = true; draw(); }; K.reset = () => { Object.assign(c, s0); touched = false; draw(); }; K.miss = () => {};
    },
    sort({ q, board, ctl, set, K, live }) {
      const val = q.items.map(() => null), zs = el('div', 'zones z-' + q.zones.length), tray = el('div', 'tray stray'); let sel = null;
      const zone = q.zones.map((z, i) => { const d = el('div', 'zone z' + i, `<b>${HO.esc(z)}</b><div class="zin"></div>`); d.onclick = e => { if (live() && sel !== null && !e.target.closest('.tile')) put(sel, i); }; return d; }); zs.append(...zone); board.append(zs); ctl.append(tray);
      const put = (k, z) => { val[k] = z; sel = null; au().snap(z * 2 + 1); paint(); };
      const tiles = q.items.map((t, k) => { const b = btn('tile' + (art(t) || P.THING[t] ? ' art' : t.length > 3 ? ' long' : ''), face(t), null, q.names ? q.names[k] : label(t)); b.dataset.i = k; draggable(b, () => { if (val[k] !== null) { val[k] = null; au().tick(); } else { sel = sel === k ? null : k; au().pop(k); } paint(); }, t2 => { const z = t2 && t2.closest('.zone'); if (z) put(k, zone.indexOf(z)); else if (val[k] !== null) { val[k] = null; paint(); } }, live); return b; });
      const paint = () => { tiles.forEach((b, k) => { (val[k] === null ? tray : zone[val[k]].querySelector('.zin')).append(b); b.classList.toggle('sel', sel === k); }); zs.classList.toggle('aim', sel !== null); tray.classList.toggle('empty', val.every(x => x !== null)); set(val.every(x => x !== null) ? val.slice() : null); }; paint();
      K.reset = () => { val.fill(null); paint(); }; K.miss = () => { val.forEach((z, k) => { if (z !== q.ans[k]) val[k] = null; }); paint(); }; K.show = () => { q.ans.forEach((z, k) => { val[k] = z; }); paint(); };
    },
    clock({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic clockp'); let h = 12, m = 0, touched = false; board.append(wrap);
      const draw = () => { wrap.innerHTML = P.clock(h, m); bs.forEach((b, i) => b.setAttribute('aria-pressed', m === i * 30)); set(touched ? [h, m] : null); }, turn = f => () => { if (live()) { f(); touched = true; draw(); } };
      const bs = [btn('opt', 'Long hand on 12', turn(() => { m = 0; au().tock(1); })), btn('opt', 'Long hand on 6', turn(() => { m = 30; au().tock(0); }))], hr = d => turn(() => { h = (h + d + 11) % 12 + 1; au().tock(d > 0, h); });
      const from = e => { const r = wrap.querySelector('svg').getBoundingClientRect(), a = (Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 6 / Math.PI + 12) % 12, n = (m ? Math.floor(a) : Math.round(a)) % 12 || 12; if (n !== h || !touched) { h = n; touched = true; au().tock(1, n); draw(); } };
      wrap.onpointerdown = e => { if (!live()) return; wrap.setPointerCapture(e.pointerId); from(e); wrap.onpointermove = from; wrap.onpointerup = wrap.onpointercancel = () => { wrap.onpointermove = null; }; };
      ctl.append(stepper('short hand', hr(-1), hr(1)), ...bs); draw(); K.show = () => { [h, m] = q.ans; touched = true; draw(); }; K.reset = () => { h = 12; m = 0; touched = false; draw(); }; K.miss = () => {};
    },
    /* put notes and coins on the counter */
    pay({ q, board, ctl, set, K, live }) {
      const v = [], on = el('div', 'counter'), total = el('div', 'total'), kinds = q.purse || [50, 20, 10, 5, 2, 1], left = {}; if (q.have) q.have.forEach(x => { left[x] = (left[x] || 0) + 1; }); board.append(on, total);
      const draw = () => { on.innerHTML = v.length ? '' : '<p class="ghosttxt">Tap the money to put it here</p>'; v.forEach((x, i) => on.append(btn('cash', P.cash(x), () => { if (live()) { v.splice(i, 1); au().tick(); draw(); } }, `Take back ${x} rupees`))); on.classList.toggle('many', v.length > 8); total.textContent = q.blind ? M(v.length) : '₹' + sum(v); bs.forEach((b, i) => { const k = kinds2[i]; if (q.have) b.disabled = v.filter(x => x === k).length >= left[k]; }); set(v.length ? v.slice() : null); }, M = n => n + (n === 1 ? ' piece' : ' pieces');
      const kinds2 = q.have ? [...new Set(q.have)].sort((a, b) => b - a) : kinds, purse = el('div', 'purse'), bs = kinds2.map(k => btn('cash', P.cash(k) + (q.have ? `<i>×${left[k]}</i>` : ''), () => { if (!live() || v.length >= 14) return; v.push(k); v.sort((a, b) => b - a); au().coin(k); draw(); }, `Add ${k} rupees`)); bs.forEach((b, i) => { b.dataset.v = kinds2[i]; }); purse.append(...bs); ctl.append(purse); draw();
      K.tip = x => x && q.coins && sum(x) === q.target && x.length !== q.coins ? `That makes ₹${q.target}. Now use ${q.coins} pieces.` : x && sum(x) > q.target ? 'That is too much. Take something back.' : x && sum(x) < q.target ? `You need ₹${q.target - sum(x)} more.` : '';
      if (q.blind) K.tip = x => x && sum(x) > q.target ? 'That is too much. Count again.' : 'That is not enough yet. Count again.';
      K.reset = () => { v.length = 0; draw(); }; K.miss = () => {}; K.show = () => { v.splice(0, v.length, ...q.ans); draw(); };
    },
    /* share things out, one at a time */
    share({ q, board, ctl, set, K, live }) {
      const v = Array(q.plates).fill(0), pile = el('div', 'pile'), ps = el('div', 'plates p' + q.plates); board.append(pile, ps); const left = () => q.total - sum(v);
      const put = (i, d) => { if (!live() || (d > 0 && !left()) || (d < 0 && !v[i])) return au().soft(); v[i] += d; d > 0 ? au().drop(v[i] + i) : au().tick(); draw(); }, draw = () => { pile.innerHTML = left() ? range(1, left()).map(() => P.thing(q.kind)).join('') : '<span>All shared out</span>'; bs.forEach((b, i) => { b.querySelector('.on').innerHTML = range(1, v[i]).map(() => P.thing(q.kind)).join(''); b.querySelector('b').textContent = v[i]; }); set(left() ? null : v.slice()); };
      const bs = v.map((_, i) => btn('plate', '<span class="on"></span><b>0</b>', () => put(i, 1), `Plate ${i + 1}: put one here`)); ps.append(...bs);
      ctl.append(btn('opt deal', 'One for each plate', () => { if (!live()) return; if (left() < q.plates) return au().soft(); v.forEach((_, i) => { v[i]++; au().note(i, .6, i * .07); }); draw(); }), btn('opt', 'Start again', () => live() && K.reset())); draw();
      K.tip = () => 'The plates are not fair yet. Each one needs the same.'; K.reset = () => { v.fill(0); au().tick(); draw(); }; K.miss = () => {}; K.show = () => { v.fill(q.ans); draw(); };
    },
    array({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic'), c = [1, 1]; board.append(wrap); let touched = false; const draw = () => { wrap.innerHTML = P.array(c[0], c[1], q.kind); set(touched ? c.slice() : null); }, go = (i, d) => () => { if (!live()) return; const x = c[i] + d; if (x < 1 || x > (i ? 10 : 6)) return au().soft(); c[i] = x; touched = true; range(0, Math.min(5, c[1]) - 1).forEach(k => au().note(k + c[0], .45, k * .05)); draw(); };
      ctl.append(stepper('rows', go(0, -1), go(0, 1)), stepper('in each row', go(1, -1), go(1, 1))); draw(); K.show = () => { c[0] = q.ans[0]; c[1] = q.ans[1]; touched = true; draw(); }; K.reset = () => { c[0] = c[1] = 1; touched = false; draw(); }; K.miss = () => {};
    },
    /* build a graph: one tap, one picture */
    bars({ q, board, ctl, set, K, live }) {
      const v = q.cats.map(() => 0), box = el('div', 'gbuild'); board.append(box); let touched = false; const max = q.max || 8, draw = () => { rows.forEach((r, i) => { r.querySelector('.gcells').innerHTML = range(1, max).map(k => `<i class="${k <= v[i] ? 'on' : ''}">${k <= v[i] ? P.thing(q.cats[i][0]) : ''}</i>`).join(''); }); set(touched ? v.slice() : null); };
      const go = (i, d) => () => { if (!live()) return; const x = v[i] + d; if (x < 0 || x > max) return au().soft(); v[i] = x; touched = true; d > 0 ? au().drop(x + i) : au().tick(); draw(); };
      const rows = q.cats.map(([k, t], i) => { const r = el('div', 'grow'); r.append(el('b', '', HO.esc(t)), el('span', 'gcells')); r.querySelector('.gcells').onclick = e => { const k2 = [...r.querySelectorAll('i')].indexOf(e.target.closest('i')); if (live() && k2 >= 0) { v[i] = k2 + 1 === v[i] ? k2 : k2 + 1; touched = true; au().drop(v[i] + i); draw(); } }; return r; }); box.append(...rows);
      q.cats.forEach(([, t], i) => ctl.append(stepper(t, go(i, -1), go(i, 1)))); ctl.classList.add('many' + q.cats.length); draw(); K.show = () => { q.ans.forEach((x, i) => { v[i] = x; }); touched = true; draw(); }; K.reset = () => { v.fill(0); touched = false; draw(); }; K.miss = () => {};
      K.tip = x => { const i = x ? x.findIndex((a, k) => a !== q.ans[k]) : -1; return i >= 0 ? `Look at ${q.cats[i][1]} again. Count that one once more.` : ''; };
    },
    /* draw straight lines from dot to dot */
    dots({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic dotp'), u = 60; let v = [], a = null, b = null; board.append(wrap); const X = k => 30 + k * u, W = q.w * u + 60, H = q.h * u + 60;
      const ln = ([x, y, x2, y2], f, w = 10) => `<path d="M${X(x)} ${X(y)}L${X(x2)} ${X(y2)}" stroke="${P.INK}" stroke-width="${w + 6}" stroke-linecap="round"/><path d="M${X(x)} ${X(y)}L${X(x2)} ${X(y2)}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
      const draw = () => { let s = ''; v.forEach((p, i) => { s += ln(p, [P.C.pink, P.C.gold, P.C.leaf, P.C.blue][i % 4]); }); if (a && b) s += ln([...a, ...b], P.C.sky); for (let y = 0; y <= q.h; y++) for (let x = 0; x <= q.w; x++) s += `<circle cx="${X(x)}" cy="${X(y)}" r="${a && a[0] === x && a[1] === y ? 13 : 8}" fill="${a && a[0] === x && a[1] === y ? P.C.pink : P.INK}"/>`; wrap.innerHTML = P.svg(W, H, s); set(v.length ? v.slice() : null); };
      const near = e => { const { p } = svgPoint(wrap, e), x = Math.round((p.x - 30) / u), y = Math.round((p.y - 30) / u); return x >= 0 && y >= 0 && x <= q.w && y <= q.h ? [x, y] : null; }, join = (p, r) => { const s = [...p, ...r], k = v.findIndex(z => [...HO.units([z])].join() === [...HO.units([s])].join()); if (k >= 0) v.splice(k, 1); else v.push(s); au().strum(HO.kind(s)); };
      HO.joinDots = (p, r) => { if (live()) { join(p, r); draw(); } };
      wrap.onpointerdown = e => { if (!live()) return; const p = near(e); if (!p) return; wrap.setPointerCapture(e.pointerId); if (a && (a[0] !== p[0] || a[1] !== p[1])) { join(a, p); a = b = null; draw(); return; } a = p; b = null; au().pop(2); draw(); let moved = false; wrap.onpointermove = m => { const r = near(m); if (r && (r[0] !== a[0] || r[1] !== a[1])) { moved = true; b = r; draw(); } else if (moved) { b = null; draw(); } }; wrap.onpointerup = wrap.onpointercancel = () => { wrap.onpointermove = null; if (b) { join(a, b); a = b = null; draw(); } else if (moved) { a = null; draw(); } }; };
      ctl.append(btn('opt', 'Undo', () => { if (live()) { a = b = null; v.pop(); au().tick(); draw(); } }), btn('opt', 'Clear all', () => live() && K.reset())); draw(); K.reset = () => { v = []; a = b = null; au().tick(); draw(); }; K.miss = () => {}; K.show = () => { v = q.ans.map(s => s.slice()); a = b = null; draw(); };
      K.tip = x => { if (q.shape) return 'A triangle needs 3 lines. Each line must meet the next one at a corner.'; if (!x || !q.need) return 'Compare with the picture. Is a line missing, or is there one too many?'; const n = {}; HO.merge(x).forEach(s => { const k = HO.kind(s); n[k] = (n[k] || 0) + 1; }); const k = ['standing', 'sleeping', 'slanting'].find(t => (n[t] || 0) !== (q.need[t] || 0)); return k ? `You have ${n[k] || 0} ${k}. You need ${q.need[k] || 0}.` : q.closed ? 'The right lines! Now make them meet at the corners, with equal sides for a square.' : ''; };
    },
    /* lay units end to end, add weights until it balances, or pour cups until it is full */
    fit({ q, board, ctl, set, K, live }) {
      const wrap = el('div', 'pic'); let n = 0; board.append(wrap); const A = q.real || q.ans, max = Math.max(A + 3, 8);
      const pic = () => q.kind === 'weigh' ? P.pan(P.thing(q.thing), n ? P.items(n, 'bead', { cols: n > 8 ? 5 : 4 }) : P.svg(60, 20, ''), n === A ? 0 : n < A ? -1 : 1) : q.kind === 'pour' ? P.row([P.jug(Math.min(1, n / A), { t: q.t }), P.cups(Math.max(n, 1), { full: n, cols: 4 })], 40) : P.measure(A, q.unit, { laid: n, t: q.t, kind: q.ans });
      const draw = () => { wrap.innerHTML = pic(); set(n || null); }, go = d => () => { if (!live()) return; const x = n + d; if (x < 0 || x > max) return au().soft(); n = x; d > 0 ? (q.kind === 'pour' ? au().slide(8 - x) : au().drop(x)) : au().tick(); if (x === A) au().chord(); draw(); };
      ctl.append(stepper({ weigh: 'marbles', pour: 'cups' }[q.kind] || { block: 'blocks', clip: 'clips', hand: 'hands', pencil: 'pencils' }[q.unit], go(-1), go(1))); draw(); K.show = () => { n = q.ans; draw(); }; K.reset = () => { n = 0; draw(); }; K.miss = () => {};
      K.tip = x => q.kind === 'weigh' ? (x < A ? 'The left side is still heavier. Add more.' : 'Now the marbles are heavier. Take some off.') : q.kind === 'pour' ? (x < A ? 'It is not full yet.' : 'It spilled! Take a cup back.') : x < A ? 'There is still space at the end.' : 'It goes past the end. Take one off.';
      if (q.real) K.tip = null;
    },
    /* join each card on the left to one on the right */
    match({ q, board, set, K, live }) {
      const n = q.left.length, v = Array(n).fill(null), box = el('div', 'match'); let sel = null; box.style.setProperty('--r', n); board.append(box); const COL = ['gold', 'pink', 'leaf', 'blue', 'sky'];
      const two = [things(q.left), things(q.right)], mk = (t, i, side) => btn('mcard' + (art(t) || two[side] ? ' art' : ''), two[side] ? face(t) : flat(t), () => tap(side, i), (side ? 'Right ' : 'Left ') + (art(t) ? (!side && q.names ? q.names[i] : i + 1) : label(t))), Lf = q.left.map((t, i) => mk(t, i, 0)), R = q.right.map((t, i) => mk(t, i, 1));
      range(0, n - 1).forEach(i => box.append(Lf[i], R[i]));
      const tap = (side, i) => { if (!live()) return; if (sel && sel[0] !== side) { const l = side ? sel[1] : i, r = side ? i : sel[1]; v.forEach((x, k) => { if (x === r) v[k] = null; }); v[l] = r; sel = null; au().snap(l * 2); } else { if (!side) v[i] = null; else v.forEach((x, k) => { if (x === i) v[k] = null; }); sel = sel && sel[1] === i ? null : [side, i]; au().pop(i); } draw(); };
      const draw = () => { Lf.forEach((b, i) => { b.dataset.c = v[i] === null ? '' : COL[i]; b.classList.toggle('sel', !!sel && !sel[0] && sel[1] === i); }); R.forEach((b, i) => { const k = v.indexOf(i); b.dataset.c = k < 0 ? '' : COL[k]; b.classList.toggle('sel', !!sel && !!sel[0] && sel[1] === i); }); lines(); set(v.every(x => x !== null) ? v.slice() : null); };
      const sv = el('div', 'mlines'); box.append(sv); const lines = () => { const r = box.getBoundingClientRect(); sv.innerHTML = P.svg(r.width || 1, r.height || 1, v.map((x, i) => { if (x === null) return ''; const a = Lf[i].getBoundingClientRect(), b = R[x].getBoundingClientRect(), d = `M${a.right - r.left} ${(a.top + a.bottom) / 2 - r.top}L${b.left - r.left} ${(b.top + b.bottom) / 2 - r.top}`; return `<path d="${d}" stroke="${P.INK}" stroke-width="13" stroke-linecap="round"/><path d="${d}" stroke="${P.C[COL[i]]}" stroke-width="7" stroke-linecap="round"/>`; }).join('')); };
      draw(); K.reset = () => { v.fill(null); sel = null; draw(); }; K.miss = () => { v.forEach((x, i) => { if (x !== q.ans[i]) v[i] = null; }); draw(); }; K.show = () => { q.ans.forEach((x, i) => { v[i] = x; }); draw(); };
    }
  };

  HO.mount = (q, board, ctl, change, side) => {
    board.innerHTML = ''; ctl.innerHTML = ''; board.className = 'board m-' + q.mode; ctl.className = 'ctl c-' + q.mode; let live = true, v = null;
    const K = { get: () => v, live: () => live, lock() { live = false; board.classList.add('locked'); ctl.classList.add('locked'); }, keys: () => false };
    const pic = q.pic ? el('div', 'pic', q.pic) : null; if (pic) { board.append(pic); board.classList.add('withpic'); countable(pic); }
    MODES[q.mode]({ q, board, ctl, set: x => { v = x; change(v); }, K, live: () => live, pic, side }); return K;
  };
})(window);
