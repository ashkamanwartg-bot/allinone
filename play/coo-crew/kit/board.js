/* The arrow program tray. Used by Rooftop Run. Tap a card to add it, tap it in the tray to take it out, or drag to move it. */
(function (root) {
  'use strict';
  const K = root.Coo, el = K.el, A = K.audio;
  const PITCH = { U: 7, R: 5, L: 4, D: 2, F: 6, TL: 3, TR: 4 };
  /* o = {max, keys:['U',..], budget, onChange(list), before(card) → false to refuse, can()} */
  K.tray = function (host, o) {
    const list = [], rel = o.keys.includes('F'); let fresh = -1;
    const box = el(`<div class="tray" style="--cols:${o.max <= 5 ? 5 : o.max <= 10 ? 5 : o.max <= 12 ? 6 : 7}" aria-label="Your program"></div>`);
    const pad = el(`<div class="dpad ${rel ? 'rel' : ''}">${o.keys.map(c => `<button class="pcard key-${c}" data-c="${c}" style="--c:${K.cardHue[c]}" aria-label="Add card: ${K.cardName[c]}">${K.arrow(c)}</button>`).join('')}<button class="btn round undo" aria-label="Take the last card away">${K.icon.undo}</button></div>`);
    host.append(box, pad);
    const at = (x, y) => { const s = [...box.children]; for (let i = 0; i < s.length; i++) if (K.over(x, y, s[i], 5)) return Math.min(i, list.length); return K.over(x, y, box, 14) ? list.length : -1; };
    function draw() {
      box.innerHTML = Array.from({ length: o.max }, (_, i) => `<div class="slot">${list[i] ? `<button class="pcard ${i === fresh ? 'new' : ''}" data-i="${i}" style="--c:${K.cardHue[list[i]]}" aria-label="Card ${i + 1}: ${K.cardName[list[i]]}. Tap to take it out">${K.arrow(list[i])}</button>` : `<i>${i + 1}</i>`}</div>`).join(''); fresh = -1;
      box.querySelectorAll('.pcard').forEach(b => { const i = +b.dataset.i; K.drag(b, { can: o.can, tap: () => { list.splice(i, 1); A.pop(1); changed(); }, drop: (x, y) => { const to = at(x, y), c = list.splice(i, 1)[0]; if (to >= 0) list.splice(Math.min(to, list.length), 0, c); A.snap(); changed(); } }); });
    }
    const changed = () => { draw(); o.onChange(list); };
    function add(c, to = list.length) {
      if (!o.can()) return; if (list.length >= o.max) { K.pop(box, 'full', 500); A.soft(); return; }
      if (o.before && o.before(c) === false) return; list.splice(to, 0, c); fresh = to; A.note(PITCH[c]); A.snap(); changed();
    }
    pad.querySelectorAll('.pcard').forEach(b => K.drag(b, { can: o.can, tap: () => add(b.dataset.c), drop: (x, y) => { const to = at(x, y); if (to >= 0) add(b.dataset.c, to); } }));
    const undo = pad.querySelector('.undo'); undo.onclick = () => { if (list.length && o.can()) { list.pop(); A.pop(0); changed(); } };
    draw();
    return {
      list, add, box, pad, undo, card: i => box.querySelector(`[data-i="${i}"]`), keyFor: c => pad.querySelector(`[data-c="${c}"]`),
      set(l) { list.length = 0; list.push(...l); changed(); }, setMax(n) { o.max = n; draw(); },
      light(i) { box.querySelectorAll('.pcard').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('did', k < i); b.classList.remove('oops'); }); }, clear() { this.light(-1); box.querySelectorAll('.did').forEach(b => b.classList.remove('did')); },
      key(e) { const c = rel ? { ArrowUp: 'F', ArrowLeft: 'TL', ArrowRight: 'TR' }[e.key] : { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (c) { e.preventDefault(); add(c); } else if (e.key === 'Backspace') { e.preventDefault(); undo.click(); } }
    };
  };
})(window);
