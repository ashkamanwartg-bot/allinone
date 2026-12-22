/* Block Comics — draws blocks as SVG. Sizes are worked out here, so any script can be drawn anywhere. */
(function () {
  'use strict';
  const BC = window.BC, NS = 'http://www.w3.org/2000/svg', INK = BC.INK, FONT = '600 16px Lexend, system-ui, sans-serif';
  const mx = document.createElement('canvas').getContext('2d'); const seen = new Map();
  const wide = s => { if (seen.has(s)) return seen.get(s); mx.font = FONT; const w = mx.measureText(s).width; seen.set(s, w); return w; };
  if (document.fonts) document.fonts.ready.then(() => seen.clear());
  const el = (n, a, ...k) => { const e = document.createElementNS(NS, n); for (const q in a) if (a[q] !== null && a[q] !== undefined) e.setAttribute(q, a[q]); k.forEach(c => c && e.append(c)); return e; };
  const text = (s, x, y, c = INK) => { const t = el('text', { x, y: y + 5.6, fill: c, class: 'bt' }); t.textContent = s; return t; };

  /* outlines */
  const N = 8;
  const stackTop = w => `M0 7 q0 -7 7 -7 h9 l5 ${N} h16 l5 -${N} H${w - 7} q7 0 7 7`;
  const hatTop = w => `M0 20 C18 -4 66 -4 84 12 H${w - 7} q7 0 7 7`;
  const bottom = (h, x0 = 0, bump = true) => bump ? `V${h - 7} q0 7 -7 7 H${x0 + 42} l-5 ${N} h-16 l-5 -${N} H${x0 + 7} q-7 0 -7 -7` : `V${h - 7} q0 7 -7 7 H${x0 + 7} q-7 0 -7 -7`;
  const AX = 16;
  const mouth = (y, m) => `V${y - 7} q0 7 -7 7 H${AX + 42} l-5 ${N} h-16 l-5 -${N} H${AX + 7} q-7 0 -7 7 V${y + m - 7} q0 7 7 7`;

  function slot(type, v, cat, hot) {
    if (type === 'b') { const w = 44, h = 28; return { w, h, g: el('g', {}, el('path', { d: `M13 0 H${w - 13} L${w} ${h / 2} L${w - 13} ${h} H13 L0 ${h / 2}Z`, fill: cat.d, stroke: INK, 'stroke-width': 1.6, class: 'slot' })) }; }
    if (type === 'c') { return { w: 40, h: 28, g: el('g', {}, el('rect', { width: 40, height: 28, rx: 14, fill: v, stroke: INK, 'stroke-width': 2, class: 'slot' })) }; }
    const menu = !/^[nsd]$/.test(type), s = v === '' || v === null || v === undefined ? '' : String(v), w = Math.max(menu ? 40 : 34, wide(s) + (menu ? 36 : 20)), h = 28;
    const g = el('g', {}, el('rect', { width: w, height: h, rx: menu ? 8 : 14, fill: menu ? 'rgba(255,255,255,.5)' : '#fff', stroke: INK, 'stroke-width': 1.6, class: 'slot' }), text(s, menu ? 10 : (w - wide(s)) / 2, h / 2));
    if (menu) g.append(el('path', { d: `M${w - 20} 11 h10 l-5 7Z`, fill: INK })); return { w, h, g };
  }
  const flagIcon = () => ({ w: 22, h: 24, g: el('g', {}, el('path', { d: 'M4 23 V3 C9 -1 13 6 20 2 V13 C13 17 9 10 4 14', fill: '#2FBF4A', stroke: INK, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })) });
  const turnIcon = r => ({ w: 24, h: 24, g: el('g', r ? {} : { transform: 'translate(24 0) scale(-1 1)' }, el('path', { d: 'M4 17 A8.5 8.5 0 1 1 18 17', fill: 'none', stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round' }), el('path', { d: 'M12.5 15.5 L22.5 13 L20.5 23Z', fill: INK })) });

  function draw(b, o = {}) {
    const D = BC.DEFS[b.op], cat = BC.CATS[D.cat], round = D.shape === 'num', hex = D.shape === 'bool', hat = D.shape === 'hat', items = [];
    const g = el('g', { class: `bk s-${D.shape}${b.ghost ? ' ghost' : ''}${b.out ? ' out' : ''}${b.bad ? ' bad' : ''}`, 'data-id': b.id, 'data-cat': D.cat });
    const word = s => items.push({ w: wide(s), h: 20, t: s });
    if (b.op === 'data_variable') word(b.args.VARIABLE); else if (b.op === 'procedures_call') word(b.proc); else if (b.op === 'procedures_definition') { word('define'); items.push({ w: wide(b.proc) + 22, h: 30, own: b.proc }); }
    else for (const p of D.parts) {
      if (p.t === 'text') { if (b.op === 'event_whenflagclicked') { word('when'); items.push(flagIcon()); word('clicked'); } else if (/^turn (right|left)$/.test(p.s)) { word('turn'); items.push(turnIcon(p.s === 'turn right')); } else word(p.s); continue; }
      const v = b.args[p.name], r = BC.isBlock(v) ? draw(v, o) : slot(p.type, v, cat); r.g.classList.add('arg'); r.g.setAttribute('data-arg', p.name); r.g.setAttribute('data-of', b.id); r.g.setAttribute('data-type', p.type);
      if (!BC.isBlock(v)) { r.g.classList.add('leaf'); if (o.live) { r.g.setAttribute('tabindex', 0); r.g.setAttribute('role', 'button'); r.g.setAttribute('aria-label', 'Change ' + (v === null || v === '' ? 'this empty hole' : v)); } } if (b.hot === p.name) r.g.classList.add('hot'); items.push(r);
    }
    const ch = Math.max(...items.map(i => i.h)), padX = round ? 13 : hex ? 18 : 14, gap = 7; let x = padX;
    const lead = items[0], tail = items.at(-1); if (round && lead.g) x = 7; if (hex && lead.g) x = 14;
    const rowH = round || hex ? Math.max(32, ch + 8) : Math.max(44, ch + 14), topY = hat ? 14 : 0, cy = topY + rowH / 2;
    const row = el('g', {}); for (const it of items) {
      if (it.t !== undefined) row.append(text(it.t, x, cy)); else if (it.own) row.append(el('rect', { x, y: cy - 15, width: it.w, height: 30, rx: 7, fill: cat.d, stroke: INK, 'stroke-width': 1.6 }), text(it.own, x + 11, cy, '#fff')); else { it.g.setAttribute('transform', `translate(${x} ${cy - it.h / 2})`); row.append(it.g); }
      x += it.w + gap;
    }
    x -= gap; let w = x + (round ? (tail.g ? 7 : 13) : hex ? (tail.g ? 14 : 18) : 14); if (!round && !hex) w = Math.max(w, hat ? 130 : 74); let h = topY + rowH, d, kids = [], far = w;
    if (round) d = `M${h / 2} 0 H${w - h / 2} a${h / 2} ${h / 2} 0 0 1 0 ${h} H${h / 2} a${h / 2} ${h / 2} 0 0 1 0 -${h}Z`;
    else if (hex) d = `M${h / 2 - 1} 0 H${w - h / 2 + 1} L${w} ${h / 2} L${w - h / 2 + 1} ${h} H${h / 2 - 1} L0 ${h / 2}Z`;
    else if (hat) d = `${hatTop(w)} ${bottom(h)}Z`;
    else if (BC.isC(b.op)) {
      w = Math.max(w, 150); let y = rowH; d = stackTop(w); const parts = D.shape === 'ce' ? ['body', 'else'] : ['body'];
      parts.forEach((k, i) => {
        const L = list(b[k], o), m = Math.max(34, L.h); far = Math.max(far, AX + L.far); d += mouth(y, m); L.g.setAttribute('transform', `translate(${AX} ${y})`); L.g.setAttribute('class', 'ls'); kids.push(el('rect', { class: 'mouth', 'data-of': b.id, 'data-part': k, x: AX, y, width: w - AX, height: m, fill: 'transparent' }), L.g); y += m;
        if (k === 'body' && parts.length > 1) { d += ` H${w - 7} q7 0 7 7`; kids.push(text('else', 14, y + 18)); y += 36; } else d += ` H${w - 7} q7 0 7 7`;
      });
      y += 26; h = y; d += bottom(h, 0, D.shape !== 'ccap') + 'Z';
    } else d = `${stackTop(w)} ${bottom(h, 0, D.shape !== 'cap')}Z`;
    if (!round && !hex) g.append(el('path', { d, fill: INK, transform: 'translate(0 4)', class: 'ext' }));
    g.append(el('path', { d, fill: cat.c, stroke: INK, 'stroke-width': round || hex ? 2 : 2.6, 'stroke-linejoin': 'round', class: 'sh' }), row, ...kids);
    return { g, w, h, far: Math.max(w, far) };
  }
  function list(bs, o) { const g = el('g', {}); let y = 0, w = 0, far = 0; for (const b of bs || []) { const r = draw(b, o); r.g.setAttribute('transform', `translate(0 ${y})`); g.append(r.g); y += r.h; w = Math.max(w, r.w); far = Math.max(far, r.far); } /* wide children stick out of their parent */ return { g, w, h: y, far }; }

  /* a whole script as its own <svg>, at a chosen scale */
  function script(bs, k = 1, o = {}) {
    const r = list(bs, o), w = r.far + 6, h = r.h + 16, s = el('svg', { class: 'script' + (o.cls ? ' ' + o.cls : ''), width: w * k, height: h * k, viewBox: `-3 -3 ${w} ${h}`, 'data-k': k });
    if (!o.live) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', o.label || bs.map(BC.words).join('. ')); } s.append(r.g); s.W = w; s.H = h; return s;
  }
  Object.assign(BC, { draw, script, svgEl: el, FONT, textWide: wide });
})();
