/* Fair Go! The things a child can move. Each scene draws one kind of question and answers these calls:
     resize()  hint() a small visual nudge  solve() the whole demonstration  prove(values, ok) test an answer for real
     reset()   point() what the helping hand shows  auto() and wrong() for the tests                                    */
(function (root) {
  'use strict';
  const F = root.Fair, K = F.INK, A = F.audio, S = F.scenes = {}, sum = a => a.reduce((x, y) => x + y, 0), names = it => F.itemNames[it] || ['thing', 'things'];
  const INK = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, FONT = 'font-family="Bagel Fat One,Andika,sans-serif"';
  const bubble = (x, y, t, fill = '#FFD92E', s = 26) => { const w = String(t).length * s * .56 + s; return `<g class="tagb"><rect x="${x - w / 2}" y="${y - s * .78}" width="${w}" height="${s * 1.56}" rx="${s * .7}" fill="${fill}" ${INK}/><text x="${x}" y="${y + s * .36}" text-anchor="middle" ${FONT} font-size="${s}" fill="${K}">${t}</text></g>`; };
  const at = (svg, e) => { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }, inside = (p, r, d = 0) => r && p.x >= r.x - d && p.x <= r.x + r.w + d && p.y >= r.y - d && p.y <= r.y + r.h + d;

  /* =====================================================================================
     The sharing board: a pile, holders (plates, bags, boxes, boats, trucks) and Remi
     ===================================================================================== */
  S.board = (q, c) => {
    const svg = F.svg(`<svg class="scene" role="group" aria-label="Sharing board"><g class="gB"></g><g class="gI"></g><g class="gF" pointer-events="none"></g><g class="gO" pointer-events="none"></g></svg>`), [gB, gI, gF, gO] = ['.gB', '.gI', '.gF', '.gO'].map(s => F.$(s, svg)); c.stage.append(svg);
    const group = ['bag', 'box', 'boat'].includes(q.type) || !!q.hide, cap = group ? q.k : Infinity, crew = i => F.CREW[(i + q.i * 3 + q.s) % F.CREW.length], word = names(q.item);
    let items = [], shown = 0, locked = false, G = null, badges = false, poured = !q.bags, cutDone = false, done = false, hot = null, id = 0, warned = false, tool = {};
    const of = con => items.filter(t => t.con === con), val = con => sum(of(con).map(t => t.v)), cons = () => Array.from({ length: shown }, (_, i) => i), crates = con => of(con).filter(t => t.kind === 'crate');
    const add = (kind, v, con) => { const t = { id: id++, kind, v, con, rot: ((id * 37) % 21) - 10 }; t.el = F.svg(`<g class="it">${F.use(kind === 'friend' ? 'h-' + crew(t.id) : 'i-' + kind, 64)}</g>`); gI.append(t.el); items.push(t); return t; };

    function fill() {
      items.forEach(t => t.el.remove()); items = []; id = 0; badges = false; cutDone = false; done = false; warned = false; poured = !q.bags || poured; shown = group ? 1 : q.cons;
      if (q.tens) { for (let i = 0; i < Math.floor(q.n / 10); i++) add('crate', 10, 'pile'); for (let i = 0; i < q.n % 10; i++) add(q.item, 1, 'pile'); }
      else if (q.fix) q.counts.forEach((n, i) => { for (let j = 0; j < n; j++) add(q.item, 1, i); });
      else if (q.mode === 'back') { for (let i = 0; i < q.k; i++) for (let j = 0; j < q.q; j++) add(q.item, 1, i); for (let j = 0; j < q.r; j++) add(q.item, 1, 'remi'); }
      else for (let i = 0; i < q.n; i++) add(q.item, 1, 'pile');
      locked = q.mode === 'predict' || q.mode === 'back'; layout();
    }

    function layout() {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return; const land = W > H * 1.05, N = Math.max(shown, group ? q.cons : 1), m = land ? 14 : 8, nPile = of('pile').length, big = Math.max(nPile, Math.min(q.n, items.length));
      let P, R = null, C; const needPile = !(q.fix && !nPile && !group);
      if (land) { const pw = F.clamp(W * (N <= 2 ? .36 : .31), 104, 460); P = { x: m, y: m, w: pw, h: q.remi ? H * .6 - m : H - 2 * m }; if (q.remi) R = { x: m, y: H * .6 + 8, w: pw, h: H * .4 - m - 8 }; C = { x: pw + 2 * m, y: m, w: W - pw - 3 * m, h: H - 2 * m }; }
      else { const ph = H * (q.bags && !poured ? .4 : N > 4 ? .29 : .33); P = { x: m, y: m, w: q.remi ? W * .62 : W - 2 * m, h: ph }; if (q.remi) R = { x: W * .62 + 2 * m, y: m, w: W * .38 - 3 * m, h: ph }; C = { x: m, y: ph + 2 * m, w: W - 2 * m, h: H - ph - 3 * m }; }
      if (q.fix) { if (land) { P.w = Math.min(P.w, W * .2); C = { x: P.w + 2 * m, y: m, w: W - P.w - 3 * m, h: H - 2 * m }; } else { P.h = H * .2; C = { x: m, y: P.h + 2 * m, w: W - 2 * m, h: H - P.h - 3 * m }; } }
      const ratio = { plate: 1.15, bag: 1.15, box: 1.4, boat: 1.35, truck: 1.75 }[q.type], g = F.grid(N, C.w, C.h, ratio), per = Math.max(q.per || 1, ...cons().map(i => of(i).length)), cells = [];
      for (let i = 0; i < N; i++) {
        const row = Math.floor(i / g.cols), inRow = Math.min(g.cols, N - row * g.cols), x0 = C.x + (C.w - inRow * g.cw) / 2, cell = { x: x0 + (i % g.cols) * g.cw + 5, y: C.y + row * g.ch + 4, w: g.cw - 10, h: g.ch - 8 };
        const mw = Math.min(cell.w, cell.h * 1.95, 420), mh = Math.min(cell.h, cell.w * 1.25, 400); cell.x += (cell.w - mw) / 2; cell.y += (cell.h - mh) / 2; cell.w = mw; cell.h = mh;
        const head = q.type === 'plate' ? F.clamp(Math.min(cell.h * (cell.h < 110 ? .33 : .38), cell.w * .44), 24, 108) : 0; let h, b;
        if (q.type === 'plate') { h = { x: cell.x, y: cell.y + head * .74, w: cell.w, h: cell.h - head * .74 }; const i = Math.min(24, h.h * .3); b = { x: h.x + 11, y: h.y + i * .38, w: h.w - 22, h: h.h - i }; }
        else if (q.type === 'boat') { h = { x: cell.x, y: cell.y + cell.h * .38, w: cell.w, h: cell.h * .62 }; b = { x: cell.x + cell.w * .06, y: cell.y + 2, w: cell.w * .88, h: cell.h * .66 }; }
        else if (q.type === 'truck') { h = cell; b = { x: cell.x + 7, y: cell.y + 7, w: cell.w - Math.min(cell.w * .2, 46) - 18, h: cell.h - 32 }; }
        else { const top = q.type === 'bag' ? cell.h * .13 : 0; h = { x: cell.x, y: cell.y + top, w: cell.w, h: cell.h - top }; const i = Math.min(28, h.h * .3); b = { x: h.x + 11, y: h.y + i * .43, w: h.w - 22, h: h.h - i }; }
        cells.push({ ...cell, head, hold: h, box: b, pk: F.pack(per, b.w, b.h, 92) });
      }
      const pin = { x: P.x + 12, y: P.y + 12, w: P.w - 24, h: P.h - 24 }, pp = F.pack(big, pin.w, pin.h, 92), cs = cells[0].pk.s, top = Math.min(pp.s, cs) * 1.4, size = { pile: Math.min(pp.s, top), con: Math.min(cs, top) };
      const Rin = R && { x: R.x + R.w * .44, y: R.y + R.h * .1, w: R.w * .53, h: R.h * .8 }, rn = Math.max(of('remi').length, Math.min(q.r || 1, 6), 2), rp = R && F.pack(rn, Rin.w, Rin.h, size.pile);
      G = { P, R, cells, land, m };
      /* backs */
      let b = needPile ? `<g class="con" data-con="pile" tabindex="0" role="button" aria-label="Pile, ${nPile} left. Press to give one"><rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="20" fill="#fff" fill-opacity=".55" stroke="${K}" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/></g>` : '';
      if (q.fix) b = `<g class="con" data-con="pile" tabindex="0" role="button" aria-label="Tray, ${nPile} waiting"><rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="20" fill="#fff" fill-opacity=".55" stroke="${K}" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/></g>`;
      let bagBox = null; if (q.bags && !poured) { const [a, k] = q.bags, bg = F.grid(a, pin.w, pin.h, 1.1); bagBox = Array.from({ length: a }, (_, i) => { const row = Math.floor(i / bg.cols), inRow = Math.min(bg.cols, a - row * bg.cols), x = pin.x + (pin.w - inRow * bg.cw) / 2 + (i % bg.cols) * bg.cw + 4, y = pin.y + row * bg.ch + bg.ch * .12, w = bg.cw - 8, h = bg.ch * .86, ins = Math.min(24, h * .34), pk = F.pack(k, w - 14, h - ins, 92); b += `<g transform="translate(${x} ${y})" pointer-events="none">${F.holder('bag', w, h)}</g>`; return { x: x + 7, y: y + ins * .42, w: w - 14, h: h - ins, pk }; }); }
      if (R) b += `<g class="con" data-con="remi" tabindex="0" role="button" aria-label="Remi the ibis has ${of('remi').length}"><rect x="${R.x}" y="${R.y}" width="${R.w}" height="${R.h}" rx="20" fill="#FF9CC0" fill-opacity=".6" ${INK}/><svg x="${R.x + 2}" y="${R.y + 4}" width="${R.w * .46}" height="${R.h - 6}" viewBox="0 0 200 224">${F.remi(of('remi').length ? 'happy' : 'idle')}</svg></g>`;
      cells.forEach((k, i) => { if (i >= shown) return; const n = of(i).length, full = group && n >= cap;
        const who = q.type === 'plate' ? F.crewName[crew(i)] + '’s plate' : q.type === 'truck' ? 'Truck ' + (i + 1) : q.type[0].toUpperCase() + q.type.slice(1) + ' ' + (i + 1);
        const face = k.head ? F.use('h-' + crew(i), k.head, k.x + k.w / 2, k.y + k.head * .5) : '', slots = group && isFinite(cap) ? spots(k.box, F.pack(cap, k.box.w, k.box.h, size.con), cap).map(p => `<circle cx="${p.x - k.hold.x}" cy="${p.y - k.hold.y}" r="${size.con * .4}" fill="none" stroke="${K}" stroke-width="2.500" stroke-dasharray="4 5" opacity=".35"/>`).join('') : '';
        b += `<g class="con ${full ? 'full' : ''}" data-con="${i}" tabindex="0" role="button" aria-label="${who} has ${n}">${face}<g transform="translate(${k.hold.x} ${k.hold.y})">${q.type === 'boat' ? `<rect width="${k.hold.w}" height="${k.hold.h}" fill="transparent"/>${slots}` : F.holder(q.type, k.hold.w, k.hold.h) + slots}</g></g>`; });
      gB.innerHTML = b; gF.innerHTML = q.type === 'boat' ? cells.map((k, i) => i < shown ? `<g transform="translate(${k.hold.x} ${k.hold.y})">${F.holder('boat', k.hold.w, k.hold.h)}</g>` : '').join('') : '';
      /* things */
      const put = (list, box, pk, s, wob) => spots(box, pk, list.length).forEach((p, i) => { const t = list[i], ts = t.kind === 'friend' ? s * 1.12 : s; t.s = s; t.x = p.x; t.y = p.y; t.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${(ts * .94 / 64).toFixed(3)}) rotate(${wob ? t.rot : 0}deg)`; });
      if (bagBox) bagBox.forEach((x, i) => put(items.slice(i * q.bags[1], (i + 1) * q.bags[1]), x, x.pk, x.pk.s)); else { const l = of('pile'); put(l, pin, F.pack(Math.max(l.length, Math.min(big, 4)), pin.w, pin.h, size.pile), size.pile, true); }
      cells.forEach((k, i) => { if (i < shown) { const n = Math.max(of(i).length, group ? cap : 1); put(of(i), k.box, F.pack(n, k.box.w, k.box.h, size.con), size.con); } }); if (R) put(of('remi'), Rin, rp, rp.s);
      gO.innerHTML = badges ? cells.map((k, i) => i < shown && of(i).length + (group ? 0 : 1) ? bubble(k.x + k.w - 20, k.hold.y + (k.head ? -2 : 8), q.mode === 'cut' && cutDone ? '=' : val(i), '#FFD92E', 24) : '').join('') + (R ? bubble(R.x + R.w - 26, R.y + 6, val('remi'), '#FF9CC0', 24) : '') : '';
      if (hot !== null) { const n = F.$(`[data-con="${hot}"]`, gB); if (n) n.classList.add('hot'); }
    }
    /* centred rows */
    function spots(b, pk, n) { const rows = Math.ceil(n / pk.cols), y0 = b.y + (b.h - rows * pk.s) / 2, o = []; for (let i = 0; i < n; i++) { const r = Math.floor(i / pk.cols), inRow = Math.min(pk.cols, n - r * pk.cols); o.push({ x: b.x + (b.w - inRow * pk.s) / 2 + (i % pk.cols + .5) * pk.s, y: y0 + (r + .5) * pk.s }); } return o; }

    const room = con => con === 'pile' || (con === 'remi' ? !!q.remi : of(con).length < cap);
    function move(t, con, quiet) {
      if (!room(con) || t.con === con) return false; t.con = con; items = items.filter(x => x !== t).concat(t); gI.append(t.el);
      if (!quiet) { if (con === 'remi') A.honk(); else if (con === 'pile') A.pop(1); else { A.deal(group ? of(con).length - 1 : con); if (group && of(con).length === cap) { A.snap(); } } }
      if (group && typeof con === 'number') { const p = of('pile').length, last = of(shown - 1).length; if (last === cap && shown < q.cons + 1 && (q.how === 'up' ? p > 0 : p >= cap)) shown++; }
      layout(); return true;
    }
    const equal = () => { const v = cons().map(val); return v.every(x => x === v[0]); };
    /* who gets the next one? */
    function nextCon(t) { if (group) { for (const i of cons()) if (of(i).length < cap) return i; return null; } const cnt = i => q.tens && t && t.kind === 'crate' ? crates(i).length : cutDone ? of(i).filter(x => x.kind[0] === 's' && x.kind !== 'snag').length : val(i); return cons().reduce((b, i) => cnt(i) < cnt(b) ? i : b, 0); }
    const stuck = () => { const p = of('pile'); if (cutDone) return false; if (group) return of(shown - 1).length === cap || (p.length < cap && !of(shown - 1).length && q.how !== 'up'); const cr = crates('pile').length; if (cr) { const v = cons().map(i => crates(i).length); return v.every(x => x === v[0]) && cr < q.k ? 'crate' : false; } return equal() && p.length < q.k ? 'left' : false; };
    function deal() {
      const p = of('pile'); if (!p.length) return; const s = stuck();
      if (s === 'crate') { A.soft(); c.nudge('Not enough crates to go around. Open one!'); c.heat('open'); return; }
      if (s && q.mode === 'cut') { A.soft(); c.nudge('Not enough for everyone. Cut them up!'); c.heat('cut'); return; }
      if (s && q.remi) { A.soft(); glow('remi'); c.nudge(group ? 'Not enough to fill a bag. Tap Remi!' : 'Not enough for everyone. Tap Remi!'); return; }
      if (s) return; const t = crates('pile')[0] || p[p.length - 1], to = nextCon(t); if (to !== null) { move(t, to); after(); }
    }
    function glow(con) { hot = con; layout(); setTimeout(() => { if (hot === con) { hot = null; if (c.alive()) layout(); } }, 2200); }
    function tap(con) {
      if (locked || done || c.busy()) return; c.touch();
      if (con === 'pile') return deal(); const p = of('pile');
      if (p.length) { const t = crates('pile')[0] || p[p.length - 1]; if (con === 'remi' && !stuck()) { A.soft(); c.nudge('Wait! There is enough to go around again.'); return; } if (move(t, con)) after(); else if (typeof con === 'number') { A.soft(); c.nudge(`That one is full. It holds ${cap}.`); } }
      else if (of(con).length) { const l = of(con); move(l[l.length - 1], 'pile'); after(); }
    }
    /* what does the board show now? */
    function after() {
      if (done) return; const p = of('pile').length; tools(); warnBig();
      if (q.mode === 'cut') { if (!cutDone) { if (p && p < q.k && equal()) { c.heat('cut'); c.nudge(`${p} left over. Cut ${p === 1 ? 'it' : 'them'} so everyone gets some!`, null, true); } else if (!p) uneven(); return; } if (!p) { if (sliceEven()) ready(); else uneven(); } return; }
      if (group) { const need = q.how === 'up' ? !p : q.how === 'down' ? p < cap && cons().every(i => of(i).length === cap || !of(i).length) : q.remi ? !p && of('remi').length === q.r : !p && cons().every(i => of(i).length === cap || !of(i).length); if (need) ready(); return; }
      if (p) { if (q.remi && !warned && !crates('pile').length && p < q.k && equal()) { warned = true; glow('remi'); c.nudge(`${p} left. Not enough for everyone. Give ${p === 1 ? 'it' : 'them'} to Remi!`, null, true); } return; }
      if (equal() && (!q.remi || of('remi').length === q.r)) ready(); else uneven();
    }
    const sliceEven = () => { const v = cons().map(i => of(i).length); return v.every(x => x === v[0]); };
    function warnBig() { if (q.remi && !group && of('remi').length >= q.k) c.nudge(`Remi has ${of('remi').length}. That is enough for one more each!`, 'Gave Remi too many'); }
    function uneven() { badges = !cutDone; layout(); A.soft(); c.nudge('Is that a fair go? Make the plates match.', 'Plates did not match yet'); }
    function ready() { done = true; locked = true; badges = false; layout(); A.win(0); F.$$('.con', gB).forEach(n => n.classList.add('glad')); tools(); if (q.mode === 'cut') c.choices(q.ask); else c.gate(); }

    function cutNow() { if (cutDone || c.busy()) return; const p = of('pile'); if (!(p.length && p.length < q.k)) { A.soft(); c.nudge('Share the whole ones first.'); return; } cutDone = true; A.whoosh(); p.forEach(t => { const at0 = t.el.style.transform; t.el.remove(); items = items.filter(x => x !== t); for (let i = 0; i < q.k; i++) add('slice' + q.k, 0, 'pile').el.style.transform = at0; }); void svg.getBoundingClientRect(); layout(); tools(); c.nudge(`Now there are ${of('pile').length} pieces. Share them.`, null, true); }
    function openCrate() { if (c.busy() || done) return; const t = crates('pile')[0]; if (!t) return; const at0 = t.el.style.transform; t.el.remove(); items = items.filter(x => x !== t); A.snap(); A.whoosh(); for (let i = 0; i < 10; i++) add(q.item, 1, 'pile').el.style.transform = at0; void svg.getBoundingClientRect(); layout(); tools(); }
    async function round(ms = 90) { const size = group ? cap - of(nextCon() ?? 0).length : q.k; for (let i = 0; i < size; i++) { if (!of('pile').length || stuck()) break; const t = crates('pile')[0] || of('pile').slice(-1)[0], to = nextCon(t); if (to === null || !move(t, to)) break; await F.wait(ms); if (!c.alive()) return; } }
    function tools() {
      const l = []; if (!locked && !done && !q.fix) { if (q.n > 9 && of('pile').length > 1) l.push({ id: 'round', html: group ? `Fill one ${q.type === 'plate' ? 'plate' : q.type}` : 'One each', fn: async () => { if (stuck()) return deal(); c.touch(); c.lock(true); await round(); if (!c.alive()) return; c.lock(false); after(); } });
        if (q.tens && crates('pile').length) l.push({ id: 'open', html: `${F.pic('crate')} Open a crate`, fn: () => { c.touch(); openCrate(); } }); if (q.mode === 'cut' && !cutDone) l.push({ id: 'cut', html: `${F.pic('pancake')} Cut`, fn: () => { c.touch(); cutNow(); } }); }
      tool = c.tools(l); if (stuck() === 'crate' && !done && !locked) c.heat('open');
    }

    /* ---------- dragging and tapping ---------- */
    const conAt = p => { if (inside(p, G.R)) return 'remi'; for (let i = 0; i < shown; i++) if (inside(p, G.cells[i], 4)) return i; return inside(p, G.P) ? 'pile' : null; };
    svg.addEventListener('pointerdown', e => {
      if (e.button || locked || done || c.busy() || !G) return; const p0 = at(svg, e), con = conAt(p0); if (con === null) return; e.preventDefault();
      const list = of(con); let t = null, d = 1e9; list.forEach(x => { const k = Math.hypot(x.x - p0.x, x.y - p0.y); if (k < d) { d = k; t = x; } }); if (t && d > Math.max(t.s * 1.1, 40)) t = null; let on = false;
      const mv = ev => { if (ev.pointerId !== e.pointerId || !t) return; const p = at(svg, ev); if (!on && Math.hypot(p.x - p0.x, p.y - p0.y) > 8) { on = true; t.el.classList.add('drag'); gF.append(t.el); A.tick(); } if (on) { t.el.style.transform = `translate(${p.x}px,${p.y}px) scale(${t.s * 1.15 / 64})`; const o = conAt(p); F.$$('.con', gB).forEach(n => n.classList.toggle('over', String(o) === n.dataset.con && o !== t.con)); } };
      const up = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!c.alive()) return;
        if (on) { t.el.classList.remove('drag'); gI.append(t.el); const o = ev.type === 'pointercancel' ? null : conAt(at(svg, ev)); c.touch(); if (o === 'remi' && t.con === 'pile' && !stuck()) { c.nudge('Wait! There is enough to go around again.'); layout(); } else if (o !== null && o !== t.con && move(t, o)) after(); else { layout(); if (typeof o === 'number' && !room(o)) c.nudge(`That one is full. It holds ${cap}.`); } }
        else tap(con); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    svg.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.con) { e.preventDefault(); const k = e.target.dataset.con; tap(/^\d+$/.test(k) ? +k : k); const n = F.$(`[data-con="${k}"]`, gB); if (n) n.focus(); } });

    const speed = () => F.clamp(2600 / Math.max(6, items.length), 45, 170);
    async function toEnd() {     // the full solution, step by step
      const ms = speed(); if (q.fix) { for (let i = 0; i < 40 && !equal(); i++) { const v = cons().map(val), hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v)); move(of(hi).slice(-1)[0], lo); await F.wait(420); if (!c.alive()) return; } return; }
      for (let i = 0; i < 90 && of('pile').length; i++) { const s = stuck(); if (s === 'crate') { await F.wait(400); openCrate(); await F.wait(500); } else if (s && q.mode === 'cut' && !cutDone) { await F.wait(400); cutNow(); await F.wait(500); } else if (s && q.remi) { for (const t of of('pile')) { move(t, 'remi'); await F.wait(260); } } else if (s) break; else await round(ms); if (!c.alive()) return; await F.wait(ms * 1.6); }
    }
    const G2 = {
      gate: q.mode === 'predict' || q.mode === 'back', resize: layout,
      reset() { fill(); tools(); }, point: () => locked || done ? null : stuck() === 'crate' ? tool.open : stuck() && q.mode === 'cut' && !cutDone ? tool.cut : stuck() && q.remi ? F.$('[data-con=remi]', gB) : q.fix ? F.$(`[data-con="${of('pile').length ? cons().map(val).indexOf(Math.min(...cons().map(val))) : cons().map(val).indexOf(Math.max(...cons().map(val)))}"]`, gB) : F.$('[data-con=pile]', gB),
      async hint() { if (q.bags && !poured) return; if (q.mode === 'back') { badges = true; layout(); return; } if (locked && !done) { locked = false; tools(); layout(); c.lock(true); await round(120); if (!c.alive()) return; c.lock(false); return; } if (done) { badges = true; layout(); return; } if (q.fix) { badges = true; layout(); return; } if (!stuck()) { c.lock(true); await round(160); if (!c.alive()) return; c.lock(false); after(); } else deal(); },
      async solve() { if (q.bags) poured = true; fill(); locked = true; done = true; await F.wait(400); if (q.mode === 'back') return back(); await toEnd(); if (!c.alive()) return; badges = true; layout(); },
      async prove(v, ok, step) {
        if (q.bags && step === 0) { if (ok) { poured = true; A.whoosh(); layout(); await F.wait(600); } return; }
        if (q.mode === 'back') { if (ok) return back(); badges = true; layout(); return; }
        if (q.mode !== 'predict' || done && !ok) { badges = true; layout(); return; }
        fill(); locked = true; done = true; await F.wait(250); if (!c.alive()) return; if (ok) { await toEnd(); badges = true; layout(); return; }
        if (!q.tens) { const ms = speed() * .8, each = v[0]; if (group) { for (let b = 0; b < each && of('pile').length; b++) { if (stuck()) { if (shown < q.cons + 1 && of(shown - 1).length === cap) { shown++; layout(); } } for (let i = 0; i < cap && of('pile').length; i++) { move(of('pile').slice(-1)[0], shown - 1 < b ? shown - 1 : b < shown ? b : shown - 1); await F.wait(ms); if (!c.alive()) return; } } }
          else for (let r = 0; r < each && of('pile').length; r++) for (const i of cons()) { if (!of('pile').length) break; move(of('pile').slice(-1)[0], i); await F.wait(ms); if (!c.alive()) return; }
          badges = true; layout(); await F.wait(900); }
        if (!c.alive()) return; fill(); locked = false; tools();
      },
      win() { locked = done = true; badges = true; layout(); F.$$('.con', gB).forEach(n => n.classList.add('glad')); if (q.remi && of('remi').length) A.honk(.5); tools(); },
      async auto() { if (q.mode === 'predict' || q.mode === 'back') return; for (let i = 0; i < 400 && !done; i++) { if (q.fix) { const v = cons().map(val); tap(v.indexOf(Math.max(...v))); tap(cons().map(val).indexOf(Math.min(...cons().map(val)))); } else if (stuck() === 'crate') tool.open.click(); else if (stuck() && q.mode === 'cut' && !cutDone) tool.cut.click(); else if (stuck() && q.remi) tap('remi'); else tap('pile'); } }
    };
    async function back() { badges = false; for (const i of [...cons(), 'remi']) for (const t of of(i)) { move(t, 'pile', true); A.pop(of('pile').length % 9); gO.innerHTML = bubble(G.P.x + G.P.w / 2, G.P.y + G.P.h - 22, of('pile').length, '#FFD92E', 30); await F.wait(F.clamp(2400 / q.n, 50, 160)); if (!c.alive()) return; } }
    fill(); tools(); return G2;
  };

  /* =====================================================================================
     The number line: hop back home to zero
     ===================================================================================== */
  S.hop = (q, c) => {
    const svg = F.svg('<svg class="scene" role="group" aria-label="Number line"><g class="gB"></g><g class="gA"></g><g class="gQ"></g><g class="gO" pointer-events="none"></g></svg>'), [gB, gA, gQ, gO] = ['.gB', '.gA', '.gQ', '.gO'].map(s => F.$(s, svg)); c.stage.append(svg); gQ.innerHTML = `<g class="hopper"><svg class="hq" viewBox="0 0 200 224">${F.quo('happy')}</svg></g>`;
    let pos = q.n, hops = [], locked = q.mode !== 'do', G, size = 1, done = false, tool = {}; const me = F.$('.hopper', gQ), inner = F.$('.hq', gQ);
    const X = v => G.x0 + v * G.u, base = () => G.y;
    function stand(v, y = 0) { me.setAttribute('transform', `translate(${X(v)} ${base() - y})`); }
    function layout() {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return; const home = F.clamp(W * .12, 58, 130), qs = F.clamp(Math.min(H * .4, W * .22), 74, 230); G = { W, H, x0: home, u: (W - home - qs * .42) / q.n, y: H * .72, qs }; const u = G.u, lab = [1, 2, 5, 10].find(s => s * u > 27) || 10, fs = F.clamp(u * lab * .5, 17, 34);
      let b = `<circle cx="${W * .8}" cy="${H * .2}" r="${Math.min(H * .12, 62)}" fill="#FFD92E" ${INK}/>${[[.3, .16, 1], [.56, .3, .7]].map(([x, y, s]) => `<path transform="translate(${W * x} ${H * y}) scale(${s * Math.min(1.3, W / 620)})" d="M-62 22a22 22 0 0 1 4-43 34 34 0 0 1 62-10 27 27 0 0 1 44 20 18 18 0 0 1 4 33Z" fill="#fff" ${INK}/>`).join('')}<path d="M0 ${G.y - H * .13}q${W / 16}-14 ${W / 8} 0t${W / 8} 0 ${W / 8} 0 ${W / 8} 0 ${W / 8} 0 ${W / 8} 0 ${W / 8} 0 ${W / 8} 0V${G.y + 16}H0Z" fill="#7FD8FF" ${INK}/><path d="M0 ${G.y + 16}H${W}V${H}H0Z" fill="#FFE08A"/><path d="M0 ${G.y + 16}H${W}" ${INK}/><rect x="${home - 12}" y="${G.y - 6}" width="${W - home - 2}" height="24" rx="12" fill="#fff" ${INK}/>`;
      for (let v = 0; v <= q.n; v++) b += `<path d="M${X(v)} ${G.y - (v % 5 ? 2 : 6)}V${G.y + (v % 5 ? 12 : 16)}" stroke="${K}" stroke-width="${v % 5 ? 2.5 : 4}"/>` + (v % lab === 0 && (q.n - v >= lab * .7 || v === q.n) || v === q.n ? `<text x="${X(v)}" y="${G.y + 24 + fs}" text-anchor="middle" ${FONT} font-size="${fs}" fill="${K}">${v}</text>` : '');
      const h = home * .92; b += `<g transform="translate(${home / 2 - 2} ${G.y - 4})"><path d="M${-h * .42} 0V${-h * .55}H${h * .3}V0Z" fill="#FF5A8A" ${INK}/><path d="M${-h * .54} ${-h * .5}L${-h * .06} ${-h}L${h * .42} ${-h * .5}Z" fill="#19C6C0" ${INK}/><path d="M${-h * .2} 0V${-h * .34}a${h * .13} ${h * .13} 0 0 1 ${h * .26} 0V0Z" fill="#FFD92E" ${INK}/></g>`; gB.innerHTML = b;
      Object.entries({ x: -qs * .45, y: -qs * .98, width: qs * .9, height: qs }).forEach(([k, v]) => inner.setAttribute(k, v)); stand(Math.max(pos, 0)); arcs();
    }
    const arc = (a, b, k) => { const x1 = X(a), x2 = X(b), h = F.clamp(Math.abs(x1 - x2) * .55, 26, G.H * .34), y = G.y - 12; return `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - h * 2} ${x2} ${y}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - h * 2} ${x2} ${y}" fill="none" stroke="${k % 2 ? '#19C6C0' : '#FF5A8A'}" stroke-width="4.500" stroke-linecap="round"/>${G.u * Math.abs(a - b) > 40 ? bubble((x1 + x2) / 2, y - h - 6, '−' + Math.abs(a - b), '#fff', 20) : ''}`; };
    function arcs() { gA.innerHTML = hops.map((h, i) => arc(h[0], h[1], i)).join(''); }
    async function hopTo(v, quiet) { const from = pos, h = F.clamp((from - v) * G.u * .6, 40, G.H * .4); if (!quiet) A.whoosh(true); await F.tween(F.calm ? 120 : 420, t => { const x = from + (v - from) * t; stand(x, Math.sin(Math.PI * t) * h); }, 'line'); if (!c.alive()) return; hops.push([from, v]); pos = v; stand(v); arcs(); A.deal(Math.max(0, 9 - hops.length)); }
    async function hopOne() { if (locked || done || c.busy()) return; c.touch(); c.lock(true); await hopTo(pos - q.k); if (!c.alive()) return; c.lock(false); home(); }
    function home() { if (pos === 0 && !done) { done = true; locked = true; A.win(0); gO.innerHTML = bubble(F.clamp(X(0) + 30, 60, 999), G.H * .16, 'HOME!', '#FFD92E', 30); tools(); c.gate(); } else if (pos > 0) tools(); }
    async function run(s, max) { hops = []; pos = q.n; gO.innerHTML = ''; layout(); for (let i = 0; i < max && pos > 0; i++) { if (pos - s < 0) { const from = pos; A.whoosh(false); await F.tween(380, t => stand(from * (1 - t), Math.sin(Math.PI * t) * 60), 'line'); if (!c.alive()) return; A.thud(); gO.innerHTML = bubble(X(0) + 60, G.H * .16, 'SPLASH!', '#8FE4FF', 28); return s - from; } await hopTo(pos - s); if (!c.alive()) return; await F.wait(130); } return pos === 0 ? 0 : -pos; }
    function tools() {
      if (q.mode === 'size') { tool = c.tools(done ? [] : [{ id: 'less', html: '−', label: 'Smaller hop', fn: () => step(-1) }, { id: 'num', html: `<b>${size}</b>`, label: 'Hop size', off: true, cls: 'num' }, { id: 'more', html: '+', label: 'Bigger hop', fn: () => step(1) }, { id: 'go', html: 'Go!', cls: 'go', fn: go }]); return; }
      tool = c.tools(locked || done || q.mode === 'land' ? [] : [{ id: 'hop', html: `Hop back ${q.k}`, cls: 'go', fn: hopOne }]);
    }
    const step = d => { size = F.clamp(size + d, 1, Math.max(10, q.q + 2)); A.note(size - 1); c.touch(); tools(); ghost(); };
    function ghost() { if (pos === q.n && !hops.length && G) gA.innerHTML = `<g opacity=".55">${arc(q.n, Math.max(0, q.n - size), 1)}</g>`; }
    async function go() { c.touch(); c.lock(true); const s = size, e = await run(s, q.k); if (!c.alive()) return; c.lock(false); if (e === 0 && hops.length === q.k) { done = true; tools(); c.fill([s]); return c.win(); } const short = e < 0 || hops.length === q.k; await F.wait(500); if (!c.alive()) return; c.miss({ tag: short ? 'Hop size too small' : 'Hop size too big', msg: short && e < 0 ? `${q.k} hops of ${s} stop at ${-e}. Try longer hops.` : `Hops of ${s} get there too soon. Try shorter hops.`, ans: `hops of ${s}` }); hops = []; pos = q.n; gO.innerHTML = ''; layout(); ghost(); }
    svg.addEventListener('pointerdown', e => {
      if (e.button || locked || done || c.busy() || q.mode !== 'do') return; const p = at(svg, e); if (Math.abs(p.x - X(pos)) > Math.max(G.qs * .6, 44) && p.y < G.y - 20) return; e.preventDefault(); let v = pos;
      const mv = ev => { if (ev.pointerId !== e.pointerId) return; const n = F.clamp(Math.round((at(svg, ev).x - G.x0) / G.u), 0, pos); if (n !== v) { v = n; A.note(Math.round(v / q.n * 9)); } stand(v, 26); gO.innerHTML = pos > v ? bubble(F.clamp(X(v), 60, G.W - 60), G.y - G.qs - 44, '−' + (pos - v), pos - v === q.k ? '#6BE07F' : '#fff', 30) : ''; };
      const up = async ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!c.alive()) return; gO.innerHTML = ''; const d = pos - v; if (d === q.k) { c.touch(); hops.push([pos, v]); pos = v; stand(v); arcs(); A.deal(Math.max(0, 9 - hops.length)); home(); } else { const from = v; await F.tween(200, t => stand(from + (pos - from) * t, 26 * (1 - t))); if (d) c.nudge(`That hop is ${d}. We need ${q.k}.`, 'Hop was the wrong length'); } };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    const reset = () => { pos = q.n; hops = []; done = false; locked = q.mode !== 'do'; gO.innerHTML = ''; layout(); tools(); if (q.mode === 'size') ghost(); };
    const G2 = {
      gate: q.mode === 'predict', resize: () => { layout(); if (q.mode === 'size') ghost(); }, reset, point: () => tool.hop || (q.mode === 'size' ? tool.more : null), left: () => step(-1), right: () => step(1),
      async hint() { if (q.mode === 'size') { size = q.q > 3 ? q.q - 1 : 1; tools(); ghost(); return; } if (hops.length) return; if (q.mode === 'land') return; const l = locked; c.lock(true); await hopTo(q.n - q.k); if (!c.alive()) return; c.lock(false); if (l) { locked = false; q.mode === 'predict' && tools(); } else home(); },
      async solve() { locked = true; tools(); if (q.mode === 'size') { size = q.q; tools(); await run(q.q, q.k); } else await run(q.k, 99); },
      async prove(v, ok) { if (q.mode === 'land') { await run(q.opts[v].k, 99); if (!ok && c.alive()) { await F.wait(700); if (c.alive()) reset(); } return; } if (q.mode === 'do') return; const e = await run(q.k, v[0]); if (ok || !c.alive()) return; if (e < 0) gO.innerHTML = bubble(X(pos), G.y - G.qs - 40, `${pos} to go`, '#fff', 26); await F.wait(1000); if (!c.alive()) return; reset(); locked = false; tools(); },
      win() { done = locked = true; gO.innerHTML = bubble(F.clamp(X(0) + 30, 60, 999), G.H * .16, 'HOME!', '#FFD92E', 30); tools(); },
      async auto() { if (q.mode === 'do') { while (!done) await hopOne(); } else if (q.mode === 'size') { size = q.q; tools(); await go(); } }, wrong: q.mode === 'size' ? async () => { size = q.q === 1 ? 2 : q.q - 1; tools(); await go(); } : null
    };
    layout(); tools(); if (q.mode === 'size') ghost(); return G2;
  };

  /* =====================================================================================
     The garden: rows and columns
     ===================================================================================== */
  S.rows = (q, c) => {
    const svg = F.svg('<svg class="scene" role="group" aria-label="Garden rows"><g class="gB"></g><g class="gI"></g><g class="gO"></g></svg>'), [gB, gI, gO] = ['.gB', '.gI', '.gO'].map(s => F.$(s, svg)); c.stage.append(svg);
    const turnQ = q.mode === 'turn', cover = q.mode === 'cover'; let cols = q.mode === 'do' ? 1 : turnQ ? q.k : q.q, turned = false, done = false, see = 1, G, tool = {}, els = [];
    const R = turnQ ? q.q : q.k, maxC = q.mode === 'do' ? Math.max(q.q + 2, 6) : cols;       // turning swaps rows and columns
    function layout() {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return; const side = q.mode === 'do' ? 76 : 24, foot = q.mode === 'do' ? 66 : 20, s = turnQ ? Math.min((W - 40) / Math.max(R, cols), (H - 40) / Math.max(R, cols), 104) : Math.min((W - side - 30) / maxC, (H - foot - 20) / R, 116);
      const r = turned ? cols : R, k = turned ? R : cols, w = s * (q.mode === 'do' ? maxC : k), x = (W - w - (q.mode === 'do' ? 56 : 0)) / 2, y = (H - foot - r * s) / 2 + 6; G = { W, H, s, x, y, r, k };
      gB.innerHTML = (q.mode === 'do' ? Array.from({ length: r }, (_, i) => `<rect x="${x - 10}" y="${y + i * s + s * .06}" width="${maxC * s + 20}" height="${s * .88}" rx="${s * .24}" fill="#E9CFA8" stroke="${K}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>${Array.from({ length: maxC }, (_, j) => `<ellipse cx="${x + (j + .5) * s}" cy="${y + (i + .62) * s}" rx="${s * .17}" ry="${s * .08}" fill="#B98B57"/>`).join('')}`).join('') : '') + Array.from({ length: r }, (_, i) => `<rect x="${x - 10}" y="${y + i * s + s * .06}" width="${k * s + 20}" height="${s * .88}" rx="${s * .24}" fill="${i % 2 ? '#B9783F' : '#C98A4B'}" ${INK}/>`).join('');
      const n = R * cols; while (els.length < n) { const e = F.svg(`<g class="it">${F.use('i-' + q.item, 64)}</g>`); gI.append(e); els.push(e); } while (els.length > n) els.pop().remove();
      els.forEach((e, i) => { const col = Math.floor(i / R), row = i % R, a = turned ? R - 1 - row : col, b = turned ? col : row; e.style.transform = `translate(${x + (a + .5) * s}px,${y + (b + .5) * s}px) scale(${s * .84 / 64})`; });
      let o = ''; if (q.mode === 'do') { const hx = x + cols * s + 12; o += `<g class="grab" tabindex="0" role="slider" aria-label="Columns" aria-valuemin="1" aria-valuemax="${maxC}" aria-valuenow="${cols}"><path d="M${hx + 4} ${y}v${r * s}" stroke="${K}" stroke-width="8" stroke-linecap="round"/><circle cx="${hx + 26}" cy="${y + r * s / 2}" r="27" fill="#FFD92E" ${INK}/><path d="m${hx + 15} ${y + r * s / 2}h21m-8-8 8 8-8 8" fill="none" ${INK}/></g>` + bubble(W / 2, H - 32, `${n} of ${q.n} planted`, n === q.n ? '#6BE07F' : n > q.n ? '#FF9CC0' : '#fff', 26); }
      if (cover && see < cols) o += `<g class="sheet"><rect x="${x + see * s}" y="${y - 8}" width="${(cols - see) * s + 16}" height="${r * s + 20}" rx="14" fill="${K}"/><rect x="${x + see * s}" y="${y - 12}" width="${(cols - see) * s + 16}" height="${r * s + 18}" rx="14" fill="#7C5CFF" ${INK}/><rect x="${x + see * s}" y="${y - 12}" width="${(cols - see) * s + 16}" height="${r * s + 18}" rx="14" fill="url(#dots)"/><text x="${x + (cols + see) * s / 2 + 8}" y="${y + r * s / 2 + s * .4}" text-anchor="middle" ${FONT} font-size="${Math.min(s * 1.3, 120)}" fill="#FFD92E" stroke="${K}" stroke-width="6" paint-order="stroke">?</text></g>`; gO.innerHTML = o;
    }
    const set = v => { v = F.clamp(v, 1, maxC); if (v === cols) return; cols = v; A.deal(v - 1); layout(); };
    function settle() { if (done) return; const n = R * cols; if (n === q.n) { done = true; A.win(0); els.forEach((e, i) => setTimeout(() => F.pop(e, 'glad'), F.fast ? 0 : i * 18)); tools(); c.gate(); } else if (n > q.n) c.nudge(`That is ${n} plants. We have only ${q.n}.`, 'Planted too many'); }
    svg.addEventListener('pointerdown', e => { if (e.button || done || c.busy() || q.mode !== 'do') return; e.preventDefault(); c.touch(); const off = F.clamp(at(svg, e).x - (G.x + cols * G.s), -10, 70), mv = ev => { if (ev.pointerId === e.pointerId) set(Math.round((at(svg, ev).x - off - G.x) / G.s)); }, up = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (c.alive()) settle(); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
    const step = d => { if (done || c.busy() || q.mode !== 'do') return; c.touch(); set(cols + d); settle(); };
    const turn = async () => { if (turned) { turned = false; layout(); A.whoosh(false); return; } turned = true; A.whoosh(); layout(); [0, 1, 2, 3].forEach(i => A.note(i * 2, .6, i * .08)); await F.wait(500); if (c.alive() && !done) c.gate(); };
    function tools() { tool = c.tools(done && !turnQ ? [] : q.mode === 'do' ? [{ id: 'less', html: '−', label: 'One column less', fn: () => step(-1) }, { id: 'more', html: '+ 1 in each row', cls: 'go', fn: () => step(1) }] : turnQ ? [{ id: 'turn', html: `${F.icon.again} Turn`, cls: done ? '' : 'go', fn: () => { c.touch(); turn(); } }] : []); }
    layout(); tools();
    return { gate: q.mode !== 'do' && !(turnQ && q.lv === 'easy'), resize: layout, point: () => tool.more || tool.turn, left: () => step(-1), right: () => step(1),
      reset() { cols = q.mode === 'do' ? 1 : turnQ ? q.k : q.q; turned = false; done = false; see = 1; layout(); tools(); },
      async hint() { if (cover) { see = Math.min(cols - 1, see + 1); A.whoosh(); layout(); } else if (turnQ) { if (!turned) await turn(); } else if (!done) step(1); },
      async solve() { if (cover) { while (see < cols) { see++; A.deal(see - 1); layout(); await F.wait(380); if (!c.alive()) return; } } else if (turnQ) { if (!turned) await turn(); } else { while (R * cols < q.n) { set(cols + 1); await F.wait(450); if (!c.alive()) return; } } },
      async prove(v, ok) { if (cover && ok) { while (see < cols) { see++; A.deal(see - 1); layout(); await F.wait(110); if (!c.alive()) return; } } else if (turnQ && !turned) await turn(); },
      win() { done = true; see = cols; layout(); els.forEach((e, i) => setTimeout(() => F.pop(e, 'glad'), F.fast ? 0 : i * 14)); tools(); },
      async auto() { if (q.mode === 'do') while (!done) step(1); else if (turnQ && !turned) await turn(); } };
  };

  /* =====================================================================================
     The half shop: cut a block down the middle, again and again
     ===================================================================================== */
  S.halve = (q, c) => {
    const svg = F.svg('<svg class="scene" role="group" aria-label="Block to cut"><g class="gI"></g><g class="gO"></g></svg>'), [gI, gO] = ['.gI', '.gO'].map(s => F.$(s, svg)); c.stage.append(svg);
    let done = false, stage = 0, cut = 0, G, tool = {}, dim = null, els = [];
    const gapOf = W => Math.min(30, W * .026); function best(W, H) { let b = null; for (let m = 1; m <= q.q; m++) { if (q.q % m) continue; const cols = m * q.k, rows = q.q / m, s = Math.min((W - gapOf(W) * (q.k - 1) - 34) / cols, (H - 154) / rows, 92); if (!b || s > b.s) b = { m, cols, rows, s }; } return b; }
    function layout() {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return; dim = best(W, H); const { cols, rows, s } = dim, pieces = 2 ** stage, w = cols / pieces, gap = gapOf(W), tot = cols * s + (pieces - 1) * gap, x0 = (W - tot) / 2, y0 = (H - rows * s) / 2 - 2; G = { W, H, x0, y0, w, gap, s, rows, pieces };
      const n = cols * rows; while (els.length < n) { const e = F.svg(`<g class="it"><rect x="-31" y="-31" width="62" height="62" rx="9" fill="#8B4A2B" stroke="${K}" stroke-width="5"/><rect x="-19" y="-19" width="38" height="38" rx="7" fill="#A85C38"/><path d="M-19 13V-12a7 7 0 0 1 7-7H13" fill="none" stroke="#D08B5F" stroke-width="5" stroke-linecap="round"/></g>`); gI.append(e); els.push(e); } while (els.length > n) els.pop().remove();
      els.forEach((e, i) => { const col = Math.floor(i / rows), r = i % rows, p = Math.floor(col / w); e.style.transform = `translate(${x0 + (col + .5) * s + p * gap}px,${y0 + (r + .5) * s}px) scale(${s * .97 / 64})`; }); knife();
    }
    function knife() {
      if (!G) return; const { x0, y0, w, gap, s, rows, pieces } = G; if (stage >= q.cuts) { gO.innerHTML = ''; return; } let o = '';
      for (let p = 0; p < pieces; p++) { const x = x0 + p * (w * s + gap) + cut * s, y1 = y0 - 14, y2 = y0 + rows * s + 14, main = p === 0; o += `<path d="M${x} ${y1}V${y2}" stroke="${K}" stroke-width="${main ? 10 : 7}" stroke-linecap="round" opacity="${main ? 1 : .55}"/><path d="M${x} ${y1}V${y2}" stroke="#FFD92E" stroke-width="${main ? 4 : 2.5}" stroke-linecap="round" stroke-dasharray="1 11"/>`;
        if (main) { o += `<g class="grab" tabindex="0" role="slider" aria-label="Cutter" aria-valuemin="0" aria-valuemax="${w}" aria-valuenow="${cut}"><circle cx="${x}" cy="${y2 + 22}" r="27" fill="#FFD92E" ${INK}/><path d="m${x - 7} ${y2 + 13}-9 9 9 9M${x + 7} ${y2 + 13}l9 9-9 9" fill="none" ${INK}/></g>`; const l = cut * rows, r = (w - cut) * rows, eq = l === r; if (cut > 0) o += bubble(x - Math.max(34, cut * s / 2), y1 - 18, l, eq ? '#6BE07F' : '#fff', 28); if (cut < w) o += bubble(x + Math.max(34, (w - cut) * s / 2), y1 - 18, r, eq ? '#6BE07F' : '#fff', 28); } } gO.innerHTML = o;
    }
    const slide = v => { v = F.clamp(v, 0, G.w); if (v === cut) return; cut = v; A.note(Math.round(v / G.w * 9)); knife(); };
    async function chop() { if (done || c.busy() || stage >= q.cuts) return; c.touch(); const l = cut * G.rows, r = (G.w - cut) * G.rows; if (l !== r) { A.soft(); F.pop(svg, 'nudge', 500); c.nudge(l && r ? `${l} and ${r} do not match. Move the cutter.` : 'Slide the cutter to the middle first.', 'Cut was not in the middle'); return; }
      stage++; cut = 0; A.thud(); A.snap(); A.whoosh(); layout(); if (stage >= q.cuts) { done = true; A.win(0); tools(); await F.wait(450); if (c.alive()) c.gate(); } else c.nudge(`Half! Now cut ${stage === 1 ? 'both halves' : 'all the pieces'} in half.`, null, true); }
    function tools() { tool = c.tools(done ? [] : [{ id: 'less', html: '◀', label: 'Cutter left', fn: () => { c.touch(); slide(cut - 1); } }, { id: 'more', html: '▶', label: 'Cutter right', fn: () => { c.touch(); slide(cut + 1); } }, { id: 'cut', html: 'Cut!', cls: 'go', fn: chop }]); }
    svg.addEventListener('pointerdown', e => { if (e.button || done || c.busy()) return; e.preventDefault(); c.touch(); const mv = ev => { if (ev.pointerId === e.pointerId) slide(Math.round((at(svg, ev).x - G.x0) / G.s)); }, up = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; mv(e); addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
    layout(); tools();
    return { resize: layout, left: () => slide(cut - 1), right: () => slide(cut + 1), point: () => cut * 2 === (G && G.w) ? tool.cut : tool.more, reset() { stage = 0; cut = 0; done = false; layout(); tools(); },
      async hint() { if (!done) { cut = G.w / 2; knife(); A.note(5); } }, async solve() { while (stage < q.cuts) { cut = G.w / 2; knife(); A.note(5); await F.wait(800); if (!c.alive()) return; stage++; cut = 0; A.thud(); A.snap(); layout(); await F.wait(800); if (!c.alive()) return; } },
      async prove() {}, win() { done = true; els.forEach((e, i) => setTimeout(() => F.pop(e, 'glad'), F.fast ? 0 : i * 10)); gO.innerHTML = Array.from({ length: G.pieces }, (_, p) => bubble(G.x0 + p * (G.w * G.s + G.gap) + G.w * G.s / 2, G.y0 - 30, q.q, '#6BE07F', G.w * G.s > 60 ? 28 : 20)).join(''); },
      async auto() { while (!done) { slide(G.w / 2); await chop(); } } };
  };

  /* =====================================================================================
     The times machine, run backwards
     ===================================================================================== */
  S.machine = (q, c) => {
    const box = F.el('<div class="fit"></div>'); c.stage.append(box); let a = 1, out = null, done = false, hard = q.mode === 'predict', tool = {}, spin = false;
    function draw() {
      const land = c.stage.clientWidth > c.stage.clientHeight * 1.05, W = land ? 960 : 520, H = land ? 560 : 600, k = q.k, n = out === null ? 0 : a, dots = F.pack(Math.max(a, 1) * k, 1, 1), wx = land ? 330 : 120, wy = land ? 210 : 215, ww = land ? 300 : 280, wh = land ? 220 : 190, s = Math.min(ww / k, wh / Math.max(a, 1), 34);
      const plate = (x, y, t, fill, big) => `<g transform="translate(${x} ${y})"><rect x="-68" y="-46" width="136" height="100" rx="24" fill="${K}"/><rect x="-68" y="-54" width="136" height="100" rx="24" fill="${fill}" ${INK}/><text y="${big ? 18 : 16}" text-anchor="middle" ${FONT} font-size="66" fill="${K}">${t}</text></g>`;
      box.innerHTML = `<svg class="scene mach ${spin ? 'spin' : ''}" viewBox="0 0 ${W} ${H}" role="group" aria-label="Times ${k} machine">
        ${land ? `<path d="M150 330h110M700 330h120" stroke="${K}" stroke-width="62" stroke-linecap="round"/><path d="M150 330h110M700 330h120" stroke="#8FE4FF" stroke-width="50" stroke-linecap="round"/>` : `<path d="M100 70v80M420 420v70" stroke="${K}" stroke-width="62" stroke-linecap="round"/><path d="M100 70v80M420 420v70" stroke="#8FE4FF" stroke-width="50" stroke-linecap="round"/>`}
        <g transform="translate(${land ? 0 : -200} ${land ? 0 : 10})"><rect x="250" y="94" width="460" height="${land ? 376 : 350}" rx="44" fill="${K}"/><rect x="250" y="80" width="460" height="${land ? 376 : 350}" rx="44" fill="#7C5CFF" ${INK}/><rect x="250" y="80" width="460" height="${land ? 376 : 350}" rx="44" fill="url(#dots)"/>
        <g class="gear" style="transform-origin:300px 132px">${gear(300, 132, 34, '#FFD92E')}</g><g class="gear rev" style="transform-origin:660px 132px">${gear(660, 132, 34, '#FF5A8A')}</g></g>
        <g transform="translate(${land ? 480 : 280} ${land ? 140 : 150})"><rect x="-104" y="-44" width="208" height="84" rx="30" fill="#FFD92E" ${INK}/><text y="19" text-anchor="middle" ${FONT} font-size="58" fill="${K}">× ${k}</text></g>
        <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="22" fill="#fff" ${INK}/>${out === null ? `<text x="${wx + ww / 2}" y="${wy + wh / 2 + 26}" text-anchor="middle" ${FONT} font-size="76" fill="${K}" opacity=".18">?</text>` : Array.from({ length: n * k }, (_, i) => `<circle class="dotp" style="animation-delay:${Math.floor(i / k) * 70}ms" cx="${wx + ww / 2 + (i % k - (k - 1) / 2) * s}" cy="${wy + wh / 2 + (Math.floor(i / k) - (n - 1) / 2) * s}" r="${s * .38}" fill="${Math.floor(i / k) % 2 ? '#FF5A8A' : '#19C6C0'}" stroke="${K}" stroke-width="2.500"/>`).join('')}
        ${plate(land ? 116 : 100, land ? 330 : 80, hard && !done && out === null ? '?' : a, '#fff')}<text x="${land ? 116 : 236}" y="${land ? 250 : 74}" text-anchor="middle" ${FONT} font-size="30" fill="${K}">in</text>
        ${plate(land ? 836 : 420, land ? 330 : 510, out === null ? (hard ? q.n : '?') : out, out === q.n || (hard && out === null) ? '#6BE07F' : '#FF9CC0', true)}<text x="${land ? 836 : 300}" y="${land ? 250 : 512}" text-anchor="middle" ${FONT} font-size="30" fill="${K}">${hard ? 'came out' : 'we want ' + q.n}</text></svg>`;
    }
    const gear = (x, y, r, f) => `<path d="${Array.from({ length: 16 }, (_, i) => { const t = i * Math.PI / 8, u = i % 2 ? r * .76 : r * 1.1; return `${i ? 'L' : 'M'}${x + Math.cos(t - .12) * u} ${y + Math.sin(t - .12) * u}L${x + Math.cos(t + .12) * u} ${y + Math.sin(t + .12) * u}`; }).join('')}Z" fill="${f}" ${INK}/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#fff" ${INK}/>`;
    async function run(v) { a = v; out = null; spin = true; draw(); A.thud(); for (let i = 0; i < Math.min(v, 6); i++) A.note(i, .5, i * .07); await F.wait(520); if (!c.alive()) return; spin = false; out = a * q.k; draw(); A.snap(); await F.wait(F.fast ? 0 : 480); }
    const step = d => { if (done || hard || c.busy()) return; c.touch(); a = F.clamp(a + d, 1, 12); out = null; A.note(a - 1); draw(); tools(); };
    async function pull() { if (done || c.busy()) return; c.touch(); c.lock(true); await run(a); if (!c.alive()) return; c.lock(false); if (out === q.n) { done = true; tools(); c.fill([a]); c.win(); } else c.nudge(`${a} × ${q.k} is ${out}. We want ${q.n}. Go ${out < q.n ? 'bigger' : 'smaller'}!`, out < q.n ? 'Guess was too small' : 'Guess was too big'); }
    function tools() { tool = c.tools(done || hard ? [] : [{ id: 'less', html: '−', label: 'Smaller number', fn: () => step(-1) }, { id: 'num', html: `<b>${a}</b>`, off: true, cls: 'num', label: 'Number going in' }, { id: 'more', html: '+', label: 'Bigger number', fn: () => step(1) }, { id: 'pull', html: 'Pull!', label: 'Pull the lever', cls: 'go', fn: pull }]); }
    box.addEventListener('click', () => { if (!hard) pull(); }); draw(); tools();
    return { gate: hard, resize: draw, left: () => step(-1), right: () => step(1), point: () => q.i || a > 1 ? tool.pull : tool.more, reset() { a = 1; out = null; done = false; draw(); tools(); },
      async hint() { const v = q.q > 5 ? 5 : Math.max(1, q.q - 1); if (hard) { await run(v); if (!c.alive()) return; } else { a = v; out = null; draw(); tools(); } }, async solve() { hard = false; for (let v = Math.max(1, q.q - 2); v <= q.q; v++) { await run(v); await F.wait(600); if (!c.alive()) return; } hard = q.mode === 'predict'; },
      async prove(v, ok) { await run(F.clamp(v[0], 0, 12)); if (!ok && c.alive()) { await F.wait(700); if (c.alive()) { out = null; draw(); } } }, win() { done = true; a = q.q; out = q.n; draw(); tools(); },
      async auto() { if (!hard) { a = q.q; await pull(); } }, wrong: null };
  };

  /* =====================================================================================
     Fact family: three numbers, four facts
     ===================================================================================== */
  S.family = (q, c) => {
    const box = F.el('<div class="fam"></div>'); c.stage.append(box); let at0 = 0, done = false; const nums = F.rng('t' + q.sig).shuffle([q.k, q.q, q.n]);
    function draw() {
      box.innerHTML = `<div class="famPic">${F.factPic(q.n, q.k, 'rows', 'berry', 520)}<div class="famNums">${nums.map(n => `<span>${n}</span>`).join('')}</div></div><div class="facts">${q.facts.map((f, i) => `<div class="fact ${i < at0 ? 'ok' : i === at0 ? 'now' : ''}">${f.slice(0, 4).map(t => `<span>${t}</span>`).join('')}<span class="slot">${i < at0 ? f[5] : i === at0 ? '?' : ''}</span></div>`).join('')}</div>`;
      c.tools(done ? [] : nums.map((n, i) => ({ id: 't' + i, html: String(n), label: 'Number ' + n, cls: 'tile', drag: true, fn: () => pick(n) })));
    }
    function pick(n) { if (done || c.busy()) return; c.touch(); const f = q.facts[at0]; if (n === f[5]) { at0++; A.deal(at0 + 1); if (at0 === 4) done = true; draw(); F.pop(F.$$('.fact', box)[at0 - 1], 'glad'); if (done) c.win(); } else { c.miss({ tag: f[1] === '×' ? 'Fact family slip with times' : 'Fact family slip with divide', msg: f[1] === '×' ? `${f[0]} groups of ${f[2]} makes the big number.` : `${f[0]} shared by ${f[2]}. What times ${f[2]} makes ${f[0]}?`, ans: `${f[0]} ${f[1]} ${f[2]} = ${n}` }); F.pop(F.$('.fact.now', box), 'nudge', 500); } }
    draw(); return { resize() {}, reset() { at0 = 0; done = false; draw(); }, hint() { F.pop(F.$('.famPic', box), 'glad'); }, async solve() { at0 = 0; for (let i = 0; i < 4; i++) { await F.wait(700); if (!c.alive()) return; at0++; A.deal(i + 1); draw(); } }, win() { done = true; }, point: () => null, async auto() { while (!done) pick(q.facts[at0][5]); }, wrong: async () => pick(nums.find(n => n !== q.facts[at0][5])) };
  };

  /* =====================================================================================
     Which one? Two or three big cards
     ===================================================================================== */
  S.pick = (q, c) => {
    const box = F.el('<div class="cards"></div>'); c.stage.append(box); let open = null; box.style.setProperty('--n', q.opts.length);
    const heap = o => { const g = o.by === 'group' ? o.k : o.n, p = F.pack(g, 1.5, 1), s = 30; return `<svg viewBox="0 0 ${p.cols * s + 8} ${Math.ceil(g / p.cols) * s + 8}" aria-hidden="true">${o.by === 'group' ? `<rect x="2" y="2" width="${p.cols * s + 4}" height="${Math.ceil(g / p.cols) * s + 4}" rx="10" fill="#FFE1A8" stroke="${K}" stroke-width="3"/>` : ''}${Array.from({ length: g }, (_, i) => F.use('i-' + q.item, s * .92, 4 + (i % p.cols + .5) * s, 4 + (Math.floor(i / p.cols) + .5) * s)).join('')}</svg>`; };
    function draw() { box.innerHTML = q.opts.map((o, i) => `<button class="pcard ${open !== null && i === q.ans && open === q.ans ? 'ok' : ''}" data-i="${i}"><b>${o.t}</b><span class="pp">${open !== null && (open === i || open === q.ans) ? F.factPic(o.n, o.k, o.by, q.item, 900) : heap(o)}</span>${open !== null && (open === i || open === q.ans) ? `<em>${o.by === 'group' ? `${Math.floor(o.n / o.k)} bags` : `${Math.floor(o.n / o.k)} each${o.n % o.k ? `, ${o.n % o.k} left` : ''}`}</em>` : ''}</button>`).join(''); F.$$('.pcard', box).forEach(b => { b.onclick = () => c.choose(+b.dataset.i); }); }
    draw(); return { resize() {}, reset() { open = null; draw(); }, hint() { F.pop(box, 'glad'); }, async solve() { open = q.ans; draw(); A.win(0); await F.wait(1400); }, async prove(i, ok) { open = i; draw(); A.snap(); await F.wait(ok ? 350 : 1500); if (!ok && c.alive()) { open = null; draw(); } }, win() { open = q.ans; draw(); }, point: () => null, async auto() {} };
  };

  /* =====================================================================================
     The leftover wheel: slide the number, watch the remainder go round and round
     ===================================================================================== */
  S.wheel = (q, c) => {
    const svg = F.svg('<svg class="scene" role="group" aria-label="Leftover explorer"></svg>'); c.stage.append(svg); const lo = q.k, hi = q.n, k = q.k, seen = new Set([lo]); let v = lo, G;
    function draw() {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return; const n = hi - lo + 1, u = (W - 40) / n, y = H - 54, bh = Math.min(H * .3, 150), top = y - bh - 26, each = Math.floor(v / k), l = v % k, remi = Math.min(W * .3, top * 1.1, 300), cw = (W - remi - 24) / k, two = cw < 62, cols = two ? Math.ceil(k / 2) : k, gw = (W - remi - 24) / cols, gh = (top - 12) / (two ? 2 : 1), head = Math.min(gw * .8, gh * .4, 78); G = { u, x: 20 };
      let o = ''; for (let i = 0; i < k; i++) { const x = 8 + (i % cols) * gw, y0 = 8 + Math.floor(i / cols) * gh, ph = gh - head * .8 - 8, pk = F.pack(Math.max(each, 4), gw - 22, ph - 18, 54); o += F.use('h-' + F.CREW[(i + q.set) % 10], head, x + gw / 2, y0 + head / 2) + `<g transform="translate(${x + 3} ${y0 + head * .76})">${F.holder('plate', gw - 6, ph)}</g>` + Array.from({ length: each }, (_, j) => { const r = Math.floor(j / pk.cols), inRow = Math.min(pk.cols, each - r * pk.cols), rows = Math.ceil(each / pk.cols); return F.use('i-' + q.item, pk.s * .92, x + gw / 2 + (j % pk.cols - (inRow - 1) / 2) * pk.s, y0 + head * .76 + (ph - 8) / 2 + (r - (rows - 1) / 2) * pk.s); }).join(''); }
      const rx = W - remi - 8, rp = F.pack(Math.max(l, 2), remi * .5, top * .72, 60); o += `<rect x="${rx}" y="8" width="${remi}" height="${top - 12}" rx="20" fill="#FF9CC0" fill-opacity=".7" ${INK}/><svg x="${rx + 2}" y="12" width="${remi * .46}" height="${top - 20}" viewBox="0 0 200 224">${F.remi(l ? 'happy' : 'idle')}</svg>` + Array.from({ length: l }, (_, j) => F.use('i-' + q.item, rp.s * .92, rx + remi * .47 + (j % rp.cols + .5) * rp.s, 8 + top * .12 + (Math.floor(j / rp.cols) + .5) * rp.s)).join('');
      for (let t = lo; t <= hi; t++) { const x = 20 + (t - lo) * u, h = (t % k) / Math.max(1, k - 1) * bh; if (seen.has(t)) o += t % k ? `<rect x="${x + u * .12}" y="${y - h}" width="${u * .76}" height="${h}" rx="${Math.min(7, u * .2)}" fill="${t === v ? '#FF3D6E' : '#FF9CC0'}" stroke="${K}" stroke-width="3"/>` + (u > 20 ? `<text x="${x + u / 2}" y="${y - h - 7}" text-anchor="middle" ${FONT} font-size="${Math.min(22, u * .7)}" fill="${K}">${t % k}</text>` : '') : `<circle cx="${x + u / 2}" cy="${y - 9}" r="${Math.min(7, u * .25)}" fill="#6BE07F" stroke="${K}" stroke-width="3"/>`; }
      o += `<path d="M16 ${y}H${W - 16}" ${INK}/><g class="grab" tabindex="0" role="slider" aria-label="How many to share" aria-valuemin="${lo}" aria-valuemax="${hi}" aria-valuenow="${v}">${bubble(F.clamp(20 + (v - lo + .5) * u, 44, W - 44), y + 28, v, '#FFD92E', 30)}</g>`; svg.innerHTML = o;
    }
    const set = t => { t = F.clamp(t, lo, hi); if (t === v) return; v = t; seen.add(t); if (t % k) A.note(t % k, .7); else { A.snap(); } draw(); c.touch(); };
    svg.addEventListener('pointerdown', e => { if (e.button || c.busy()) return; e.preventDefault(); const mv = ev => { if (ev.pointerId === e.pointerId) set(lo + Math.floor((at(svg, ev).x - G.x) / G.u)); }, up = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; mv(e); addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
    const sweep = async (to, ms) => { while (v < to) { set(v + 1); await F.wait(ms); if (!c.alive()) return; } }; draw(); c.tools([{ id: 'less', html: '−', label: 'One less', fn: () => set(v - 1) }, { id: 'more', html: '+ 1 more', cls: 'go', fn: () => set(v + 1) }]);
    return { gate: true, resize: draw, left: () => set(v - 1), right: () => set(v + 1), reset() { v = lo; seen.clear(); seen.add(lo); draw(); }, hint: () => sweep(Math.min(hi, 2 * k + 1), 260), solve: () => sweep(hi, 260), async prove(x, ok) { if (ok) { await sweep(hi, 90); set(2 * k - 1); } }, win() {}, point: () => null, async auto() {} };
  };

  /* =====================================================================================
     Clues: cross out what cannot be
     ===================================================================================== */
  S.clue = (q, c) => {
    const box = F.el('<div class="clue"></div>'); c.stage.append(box); const N = Array.from({ length: q.hi - q.lo + 1 }, (_, i) => q.lo + i); let out = new Set(), done = false;
    function draw() { box.innerHTML = `<div class="clues">${q.clues.map((k, i) => `<p><em>${i + 1}</em><span>${k.t}</span></p>`).join('')}</div><div class="nums" style="--n:${N.length > 15 ? 6 : 5}">${N.map(n => `<button data-n="${n}" class="${out.has(n) ? 'x' : ''} ${done && n === q.n ? 'ok' : ''}" aria-pressed="${out.has(n)}" aria-label="${n}${out.has(n) ? ', crossed out' : ''}">${n}</button>`).join('')}</div>`; F.$$('.nums button', box).forEach(b => { b.onclick = () => tap(+b.dataset.n); }); }
    function tap(n) { if (done || c.busy()) return; c.touch(); if (out.has(n)) { out.delete(n); A.pop(3); } else { if (N.length - out.size === 1) return; out.add(n); A.deal(n % 10); } draw(); const b = F.$(`[data-n="${n}"]`, box); if (b) b.focus({ preventScroll: true }); if (N.length - out.size === 1) last(); }
    function last() { const n = N.find(v => !out.has(v)); if (n === q.n) { done = true; draw(); return c.win(); } const k = q.clues.find(x => n % x.k !== x.r), j = q.clues.indexOf(k); c.miss({ tag: 'Crossed out the number that fits', msg: `${n} shared by ${k.k} friends leaves ${n % k.k}. That does not fit clue ${j + 1}. Tap a number to bring it back.`, ans: String(n) }); }
    draw(); return { resize() {}, reset() { out = new Set(); done = false; draw(); }, hint() { N.forEach(v => { if (v % q.clues[0].k !== q.clues[0].r) out.add(v); }); out.delete(q.n); draw(); }, async solve() { for (const k of q.clues) for (const v of N) if (!out.has(v) && v % k.k !== k.r) { out.add(v); A.deal(v % 10); draw(); await F.wait(230); if (!c.alive()) return; } }, win() { done = true; draw(); }, point: () => null, async auto() { out = new Set(); N.filter(v => v !== q.n).forEach(v => tap(v)); }, wrong: async () => { const keep = N.find(v => v !== q.n); N.filter(v => v !== keep).forEach(v => { if (!out.has(v)) tap(v); }); } };
  };

  /* =====================================================================================
     Balance: the same each on both sides
     ===================================================================================== */
  S.balance = (q, c) => {
    const box = F.el('<div class="bal"></div>'); c.stage.append(box); let x = q.x === 1 ? 2 : 1, done = false, tool = {};
    function draw() {
      const e = Math.floor(q.m / x), l = q.m % x, tilt = F.clamp((e - q.q) * 7, -18, 18) || (l ? 6 : 0), side = (n, k, cls) => `<div class="tab ${cls}"><b>${n} ÷ ${cls === 'R' ? `<i>${k}</i>` : k}</b><div class="heads">${Array.from({ length: k }, (_, i) => F.pic(F.CREW[(i + (cls === 'R' ? 4 : 0)) % 10])).join('')}</div><div class="one" style="--z:${Math.min(1, Math.sqrt(9 / Math.max(1, Math.floor(n / k)))).toFixed(2)}">${Array.from({ length: Math.floor(n / k) }, () => F.pic(q.item)).join('')}</div><em>${Math.floor(n / k)} each${n % k ? `, ${n % k} left` : ''}</em></div>`;
      box.innerHTML = `<div class="beam" style="--t:${tilt}px;--a:${(tilt / 14).toFixed(2)}deg">${side(q.n, q.k, 'L')}${side(q.m, x, 'R')}<span class="bar"></span></div><span class="foot"></span>`;
    }
    const step = d => { if (done || c.busy()) return; c.touch(); x = F.clamp(x + d, 1, 8); A.note(x); draw(); tools(); };
    function check() { if (done || c.busy()) return; c.touch(); if (x === q.x) { done = true; tools(); c.fill([x]); c.win(); } else { const e = Math.floor(q.m / x), l = q.m % x; c.miss({ tag: e > q.q ? 'Too few friends' : 'Too many friends', msg: `Left gets ${q.q} each. Right gets ${e}${l ? ' with ' + l + ' left' : ''}. ${e > q.q || (e === q.q && l) ? 'Add friends.' : 'Take some away.'}`, ans: `${q.m} ÷ ${x}` }); } }
    function tools() { tool = c.tools(done ? [] : [{ id: 'less', html: '−', label: 'One friend less', fn: () => step(-1) }, { id: 'num', html: `<b>${x}</b>`, off: true, cls: 'num', label: 'Friends on the right' }, { id: 'more', html: '+', label: 'One more friend', fn: () => step(1) }, { id: 'ok', html: 'Check', cls: 'go', fn: check }]); }
    draw(); tools(); return { resize() {}, left: () => step(-1), right: () => step(1), reset() { x = q.x === 1 ? 2 : 1; done = false; draw(); tools(); }, hint() { F.pop(F.$('.tab.L em', box), 'glad'); }, async solve() { x = 1; while (x < q.x) { x++; A.note(x); draw(); await F.wait(600); if (!c.alive()) return; } }, win() { done = true; draw(); }, point: () => tool.more, async auto() { x = q.x; draw(); check(); }, wrong: async () => { x = q.x + 1; draw(); check(); } };
  };
})(window);
