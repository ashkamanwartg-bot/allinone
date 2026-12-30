/* One question on screen: boxes to fill, choices, ordering, points on a graph, sums worked one operation at a time, and building from primes.
   Never punishes: every miss gets a reason, hints open one step at a time, and the full working is always there to ask for. */
(function (root) {
  const GP = root.GP, D = GP.D, K = GP.K, el = (h, c = 'div') => { const e = document.createElement(c); e.innerHTML = h; return e; }, tall = () => matchMedia('(max-aspect-ratio:1/1),(max-width:759px) and (orientation:portrait)').matches || matchMedia('(max-height:520px)').matches;

  /* ---------- boxes and the number pad ---------- */
  GP.boxes = (host, tpl, o = {}) => {
    const count = (tpl.match(/\[\]/g) || []).length, v = Array(count).fill(''), ok = Array(count).fill(false); let cur = 0;
    const f = el('', 'div'); f.className = 'fill'; let html = GP.fmt(tpl), k = 0; html = html.replace(/\[\]/g, () => `<span class="bx" role="button" tabindex="0" data-b="${k++}"></span>`); f.innerHTML = html;
    const pad = el('', 'div'); pad.className = 'pad'; const T = tall(), extra = count > 1 ? ['next'] : o.frac ? ['/'] : [];
    const keys = T ? ['1', '2', '3', '4', '5', '−', 'del', '6', '7', '8', '9', '0', '.', ...(o.frac && count > 1 ? ['/'] : extra)] : ['7', '8', '9', 'del', '4', '5', '6', '−', '1', '2', '3', '.', ...(o.frac ? ['/'] : []), '0', ...(count > 1 ? ['next'] : [])];
    if (T) pad.style.gridTemplateColumns = 'repeat(7,1fr)';
    keys.forEach(x => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x === 'del' ? '⌫' : x === 'next' ? '→' : x; b.setAttribute('aria-label', { del: 'Delete', next: 'Next box', '−': 'Minus', '.': 'Point', '/': 'Fraction bar' }[x] || x); if (!/\d/.test(x)) b.className = 'fn'; if (x === '0' && !T && keys.length === 13) b.style.gridColumn = 'span 4'; else if (x === '0' && !T && keys.length === 14 && count > 1) b.style.gridColumn = 'span 2'; if (x === 'next' && !T && keys.length === 14) b.style.gridColumn = 'span 2'; b.dataset.k = x; b.onclick = () => type(x); pad.append(b); });
    host.append(f, pad);
    const bs = [...f.querySelectorAll('.bx')], draw = () => bs.forEach((b, i) => { b.textContent = v[i] || '\u00a0'; b.classList.toggle('on', i === cur && !A.off); b.classList.toggle('ok', ok[i]); b.setAttribute('aria-label', `Box ${i + 1} of ${count}: ${v[i] || 'empty'}`); });
    const step = d => { for (let n = 0, i = cur; n < count; n++) { i = (i + d + count) % count; if (!ok[i]) { cur = i; break; } } draw(); };
    const type = x => {
      if (A.off) return; if (x === 'next') { GP.audio.tick(); return step(1); } if (ok[cur]) step(1); if (ok[cur]) return;
      if (x === 'del') v[cur] = v[cur].slice(0, -1); else if (x === '−') v[cur] = v[cur].startsWith('−') ? v[cur].slice(1) : '−' + v[cur]; else if (x === '/') { if (!v[cur] || v[cur].includes('/')) return; v[cur] += '/'; } else if (x === '.') { if (!v[cur].includes('.')) v[cur] += v[cur] === '' || v[cur] === '−' ? '0.' : '.'; } else if (v[cur].length < 16) v[cur] += x;
      GP.audio.pop(x === 'del' ? -2 : +x || 0); if (A.onType) A.onType(); draw();
    };
    bs.forEach((b, i) => { b.onclick = () => { if (!ok[i] && !A.off) { cur = i; GP.audio.tick(); draw(); } }; b.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); b.click(); } }; });
    const A = { off: false, el: f, pad, type, key(e) { if (/^\d$/.test(e.key)) type(e.key); else if (e.key === '-') type('−'); else if (e.key === '.' || (e.key === '/' && o.frac)) { e.preventDefault(); type(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); type('del'); } else if (e.key === 'ArrowRight' || (e.key === 'Tab' && !e.shiftKey && count > 1 && cur < count - 1)) { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') step(-1); else return false; return true; },
      vals: () => v.map(GP.read), raw: () => v.slice(), empty: () => v.findIndex(x => !x || x === '−'), go: i => { cur = i; draw(); }, right: i => { ok[i] = true; draw(); }, set: l => { l.forEach((x, i) => { v[i] = GP.n(x); }); draw(); }, lock() { A.off = true; pad.classList.add('off'); draw(); }, clear: () => { v.forEach((x, i) => { if (!ok[i]) v[i] = ''; }); cur = Math.max(0, ok.indexOf(false)); draw(); }, count };
    draw(); return A;
  };

  /* ---------- what stands on the stage for a question ---------- */
  const lastBit = t => { const p = String(t).split(/(?<=[.?!])\s+(?=[A-Z*])/); return p[p.length - 1]; };
  GP.front = q => {                                       // the picture side of a question, also used on the teacher page
    if (q.t === 'dots') return `<svg class="lab" viewBox="0 0 600 430">${D.plane({ g: q.g, u: 195 / (q.g + .55) })}${q.under ? q.under(plot(q.g)) : ''}</svg>`;
    if (q.fig) return `<svg class="lab" viewBox="0 0 600 430" role="img" aria-label="${GP.esc(q.alt || 'Picture for this question')}">${typeof q.fig === 'function' ? q.fig() : q.fig}</svg>`;
    if (q.big) { const l = GP.plain(q.big).length; return `<div class="paper sum${l > 34 ? ' long' : l > 17 ? ' mid' : ''}">${GP.fmt(q.big)}</div>`; }
    return null;
  };
  const plot = GP.plot;

  const NUDGE = ['Interesting. Let\'s look at it again, one step at a time.', 'Not yet, and that is useful. Which step would you check first?', 'Close look time. Try it a different way, or open a hint.', 'A small bug got in. Go back to the first step.'];
  const OPNAME = { '×': 'multiplying', '÷': 'dividing', '+': 'adding', '−': 'taking away', '^': 'the power' };

  /* ui: { board, body, say, note, foot, face }   o: { check: no hints before a miss, done(result) } */
  GP.ask = (q, ui, o = {}) => {
    const t0 = Date.now(), R = { n: 0, h: 0, s: 0, miss: [] }; let over = false, hints = 0, show = false, box = null, fresh = true;
    const steps = q.s || [], tips = (q.h ? [q.h] : []).concat(steps);
    ui.board.innerHTML = ''; ui.body.innerHTML = ''; ui.note(); ui.face('happy');
    const front = q.t === 'chain' ? null : GP.front(q);
    if (front) { ui.board.innerHTML = front; ui.say(q.p); } else if (q.t !== 'chain') { ui.board.innerHTML = `<div class="letter">${GP.folk(o.who || 'moss', 'happy')}<div>${GP.fmt(q.p)}</div></div>`; ui.say(q.ask || lastBit(q.p), q.p); } else ui.say(q.p);

    const finish = async (msg) => {
      if (over) return; over = true; R.ms = Date.now() - t0; if (box) box.lock(); ui.face('cheer'); const good = q.yes || (R.n || R.s ? 'You worked it out.' : ['Yes!', 'Spot on.', 'Exactly.', 'Lovely.', 'That\'s it.'][(q.lv * 3 + q.i) % 5]);
      ui.note('good', `<b>${good}</b> ${msg ? GP.fmt(msg) : steps.length ? GP.fmt(steps[steps.length - 1]) : ''}`); GP.audio.win(o.streak ? o.streak() : 0); ui.burst(); ui.foot([{ t: 'Next', go: 1, f: () => o.done(R), first: true }]);
    };
    const missed = (why, val) => { R.n++; fresh = true; if (R.miss.length < 4) R.miss.push(String(val).slice(0, 60)); GP.audio.soft(); ui.face(R.n > 1 ? 'think' : 'oops'); ui.note('miss', GP.fmt(why || NUDGE[(R.n + q.i) % 4])); foot(); };
    const hintHTML = () => { const l = tips.slice(0, hints); return `<b>${show ? 'All the steps' : hints === 1 ? 'Hint' : 'Steps so far'}</b><ol>${l.map(x => `<li>${GP.fmt(x)}</li>`).join('')}</ol>${show ? 'Now put the answer in yourself.' : hints >= tips.length - 1 && tips.length > 1 ? 'You can finish it from here.' : ''}`; };
    const hint = () => { if (over || !tips.length) return; GP.audio.tick(); const max = Math.max(1, tips.length - 1); if (hints < max) { hints++; R.h++; if (tips.length === 1) { show = true; R.s = 1; } } else { hints = tips.length; show = true; R.s = 1; } ui.face(show ? 'talk' : 'think'); ui.note('hint', hintHTML()); if (q.hs && ui.board.firstChild) q.hs(ui.board); foot(); };
    const foot = () => { if (over) return; const b = []; if (tips.length && !show && (!o.check || R.n)) b.push({ t: hints === 0 ? 'Hint' : hints < Math.max(1, tips.length - 1) ? 'Next hint' : 'Show the last step', cls: R.n && !hints ? 'sun' : 'quiet', f: hint }); if (q.t !== 'pick') b.push({ t: q.t === 'chain' && !box ? 'Tap an operation' : 'Check', go: 1, f: check, off: q.t === 'chain' && !box }); ui.foot(b); };
    let check = () => {}, keys = () => false;

    if (q.t === 'box') {
      box = GP.boxes(ui.body, q.tpl, { frac: q.frac }); keys = e => box.key(e);
      check = () => {
        if (over) return; const e = box.empty(), v = box.vals(); if (e >= 0) { box.go(e); ui.note('hint', box.count > 1 ? 'Fill every box first.' : 'Type your answer first.'); return; } if (v.some(isNaN)) { ui.note('hint', 'One of those is not a finished number yet.'); return; }
        if (q.ok ? q.ok(v) : v.every((x, i) => GP.same(x, q.a[i]))) return finish(q.after);
        const near = q.near && q.near(v); if (near) { GP.audio.tick(); ui.face('think'); return ui.note('hint', GP.fmt(near)); }
        const why = q.w && (q.w[v.join(',')] || (box.count === 1 && q.w[v[0]])); if (!q.ok && box.count > 1) v.forEach((x, i) => GP.same(x, q.a[i]) && box.right(i)); box.el.classList.remove('shake'); void box.el.offsetWidth; box.el.classList.add('shake'); const raw = box.raw().join(' , '); box.clear(); missed(why || (!q.ok && box.count > 1 && v.some((x, i) => GP.same(x, q.a[i])) ? 'The green part is right. Look at the other box again.' : ''), raw);
      };
    } else if (q.t === 'pick') {
      const short = q.o.every(x => GP.plain(x.t).length < 13), g = el(''); g.className = 'opts' + (q.o.length === 3 && q.o.every(x => GP.plain(x.t).length < 5) ? ' three' : short ? ' two' : ''); ui.body.append(g);
      q.o.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.innerHTML = GP.fmt(x.t); b.onclick = () => { if (over || b.disabled) return; if (x.ok) { b.classList.add('yes'); g.querySelectorAll('.opt').forEach(z => { z.disabled = true; }); finish(q.after); } else { b.disabled = true; b.classList.add('no'); missed(x.why, GP.plain(x.t)); } }; g.append(b); });
      keys = e => { const i = '1234'.indexOf(e.key), b = i >= 0 && g.children[i]; if (b) { b.click(); return true; } return false; };
    } else if (q.t === 'many') {
      const g = el(''); g.className = 'opts two'; ui.body.append(g); const on = q.o.map(() => false);
      q.o.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = GP.fmt(x.t); b.onclick = () => { if (over) return; on[i] = !on[i]; b.classList.toggle('sel', on[i]); b.setAttribute('aria-pressed', String(on[i])); GP.audio.pop(i); }; g.append(b); });
      check = () => { if (over) return; if (!on.some(Boolean)) return ui.note('hint', 'Tap every one that fits, then press Check.'); const bad = q.o.findIndex((x, i) => on[i] && !x.ok), left = q.o.filter((x, i) => x.ok && !on[i]).length; if (bad < 0 && !left) { [...g.children].forEach((b, i) => { b.disabled = true; if (on[i]) b.classList.add('yes'); }); return finish(q.after); } missed(bad >= 0 ? q.o[bad].why || `Look again at ${q.o[bad].t}.` : left === 1 ? 'Those are right. One more fits too.' : `Those are right. ${left} more fit too.`, q.o.filter((x, i) => on[i]).map(x => GP.plain(x.t)).join(' ; ')); };
    } else if (q.t === 'order') {
      const g = el(''); g.className = 'opts two'; ui.body.append(g); let seq = [];
      const draw = () => [...g.children].forEach((b, i) => { const k = seq.indexOf(i); b.classList.toggle('sel', k >= 0); b.innerHTML = (k >= 0 ? `<span class="k">${k + 1}</span>` : '') + GP.fmt(q.o[i].t); });
      q.o.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.onclick = () => { if (over) return; const k = seq.indexOf(i); if (k >= 0) seq = seq.slice(0, k); else seq.push(i); GP.audio.note(seq.length * 2 - 2); draw(); }; g.append(b); }); draw();
      check = () => { if (over) return; if (seq.length < q.o.length) return ui.note('hint', 'Tap them in order until each one has a number.'); const bad = seq.findIndex((j, k) => q.o[j].t !== q.a[k]); if (bad < 0) return finish(q.after); const raw = seq.map(j => GP.plain(q.o[j].t)).join(' → '); seq = seq.slice(0, bad); draw(); missed(q.wo || (bad ? `The first ${bad === 1 ? 'one is' : bad + ' are'} right. Look at place ${bad + 1} again.` : 'Look again at which one comes first.'), raw); };
    } else if (q.t === 'dots') {
      const P = plot(q.g), svg = ui.board.querySelector('svg'), want = q.k || q.a.length; let pts = []; const lay = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.append(lay);
      const draw = () => { lay.innerHTML = `<rect x="85" y="0" width="430" height="430" fill="transparent"/>` + (q.link && pts.length > 1 ? D.G(pts.map(p => [P.x(p[0]), P.y(p[1])]), pts.length > 2 ? 'rgba(255,197,58,.4)' : 'none', { w: 3 }) : '') + (q.over ? q.over(pts, P) : '') + pts.map((p, i) => D.pt(P.x(p[0]), P.y(p[1]), q.names ? q.names[i] : '', K.coral)).join(''); };
      svg.style.cursor = 'crosshair'; draw(); svg.addEventListener('pointerdown', e => { if (over) return; const m = svg.getScreenCTM().inverse(), x = Math.round((e.clientX * m.a + m.e - 300) / P.u), y = Math.round((215 - (e.clientY * m.d + m.f)) / P.u); if (Math.abs(x) > q.g || Math.abs(y) > q.g) return; put([x, y]); });
      const put = p => { const i = pts.findIndex(z => z[0] === p[0] && z[1] === p[1]); if (i >= 0) pts.splice(i, 1); else { if (pts.length >= want) pts.shift(); pts.push(p); } GP.audio.note(p[1] + 5); draw(); read(); };
      const info = el(''); info.className = 'fill'; ui.body.append(info); const type = el('<label class="tiny">Or type a point: <input inputmode="text" autocomplete="off" placeholder="3, −2" style="font:700 20px var(--txt);width:7.5em;padding:9px 12px;border:var(--bd);border-radius:12px;background:#fff"></label> <button type="button" class="btn small">Put it on</button>'); ui.body.append(type); const inp = type.querySelector('input'); type.querySelector('button').onclick = () => { const m = inp.value.replace(/−/g, '-').match(/-?\d+/g); if (m && m.length === 2 && Math.abs(+m[0]) <= q.g && Math.abs(+m[1]) <= q.g) { put([+m[0], +m[1]]); inp.value = ''; } else ui.note('hint', `Type two whole numbers from −${q.g} to ${q.g}, like 3, −2.`); };
      const read = () => { info.innerHTML = pts.length ? pts.map(p => `(${GP.n(p[0])}, ${GP.n(p[1])})`).join(' &nbsp; ') : `<span style="font-size:.62em">Tap the graph${want > 1 ? ` in ${want} places` : ''}</span>`; }; read(); GP._dots = put;
      check = () => { if (over) return; if (pts.length < want) return ui.note('hint', want > 1 ? `Put ${want} points on the graph first.` : 'Tap the graph to put your point on it.'); const good = q.ok ? q.ok(pts) : q.a.every(a => pts.some(p => p[0] === a[0] && p[1] === a[1])); if (good) return finish(q.after); const why = q.wd ? q.wd(pts) : want === 1 && pts[0][0] === q.a[0][1] && pts[0][1] === q.a[0][0] ? 'Those two numbers swapped places. Across comes first, then up or down.' : ''; missed(why, pts.map(p => `(${p})`).join(' ')); };
    } else if (q.t === 'chain') {
      let x = q.x.slice(), at = -1; const card = el(''); card.className = 'paper'; ui.board.append(card); const say = el(''); ui.body.append(say);
      const draw = nu => { const long = x.length > 9; card.innerHTML = `<div class="chain${long ? ' long' : ''}${nu ? ' new' : ''}">` + x.map((t, i) => { if (t === '^') return `<button type="button" class="op pw" data-i="${i}" aria-label="Work out the power">${GP.n(x[i + 1])}</button>`; if (x[i - 1] === '^') return ''; if (typeof t === 'number') return `<span class="${at >= 0 && (i === at - 1 || i === at + 1) ? 'hot' : ''}">${t < 0 && i && x[i - 1] !== '(' ? GP.neg(t) : t < 0 && x[i + 1] === '^' ? GP.neg(t) : GP.n(t)}</span>`; return OPNAME[t] ? `<button type="button" class="op" data-i="${i}" aria-label="${OPNAME[t]}">${t}</button>` : `<span>${t}</span>`; }).join('') + '</div>'; card.querySelectorAll('.op').forEach(b => { b.onclick = () => pickOp(+b.dataset.i); }); };
      const ask = () => { say.innerHTML = ''; box = null; if (x.length === 1) return; if (at < 0) { say.innerHTML = '<p class="big" style="font-size:22px;margin:0">Which operation goes next? Tap it on the paper.</p>'; return foot(); } const [a, op, b] = [x[at - 1], x[at], x[at + 1]]; box = GP.boxes(say, (op === '^' ? `${GP.neg(a)}^{${b}}` : `${GP.n(a)} ${op} ${GP.neg(b)}`) + ' = []', {}); foot(); };
      const pickOp = i => { if (over) return; const nx = GP.nextOp(x); if (i === nx) { at = i; GP.audio.snap(); ui.note(); ui.face('happy'); draw(); return ask(); } const RK = { '^': 3, '×': 2, '÷': 2, '+': 1, '−': 1 }, a = x[i], b = x[nx]; card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); missed(x.includes(')') && !(i > x.lastIndexOf('(', x.indexOf(')')) && i < x.indexOf(')')) ? 'Start inside the *brackets*. With brackets in brackets, start with the innermost pair.' : RK[b] > RK[a] ? (b === '^' ? 'There is a *power* waiting. Powers go before that.' : `There is a *${b}* waiting. It goes before *${a}*.`) : `*${a}* and *${b}* have the same rank, so take them in order *from the left*.`, `chose ${OPNAME[a]} in ${GP.plain(GP.showChain(x))}`); };
      keys = e => box ? box.key(e) : false; draw(); ask();
      check = () => { if (over || !box) return; if (box.empty() >= 0) return ui.note('hint', 'Type the answer to this one step.'); const v = box.vals()[0], y = GP.doOp(x, at), a = y[Math.min(at - 1, y.length - 1)]; const [l, op, r] = [x[at - 1], x[at], x[at + 1]], val = { '+': l + r, '−': l - r, '×': l * r, '÷': l / r, '^': l ** r }[op]; if (GP.same(v, +val.toPrecision(12))) { x = y; at = -1; draw(1); if (x.length === 1) { say.innerHTML = ''; box = null; return finish(`The whole thing comes to *${GP.n(x[0])}*.`); } GP.audio.win(0); ui.note('good', '<b>Good step.</b> Now look at what is left.'); return ask(); } const raw = box.raw()[0]; box.clear(); missed(op === '^' && v === l * r ? `A power is not a times sum. ${GP.neg(l)}^{${r}} means ${GP.range(Math.min(r, 5), () => GP.neg(l)).join(' × ')}.` : op === '−' && r < 0 && v === l + r ? 'Taking away a negative goes *up*.' : GP.same(v, -val) ? 'The size is right. Check the *sign*.' : `Work out just this step again: ${op === '^' ? `${GP.neg(l)}^{${r}}` : `${GP.n(l)} ${op} ${GP.neg(r)}`}.`, `${GP.plain(op === '^' ? `${l}^${r}` : `${GP.n(l)} ${op} ${GP.n(r)}`)} = ${raw}`); };
      GP._chain = { op: () => pickOp(GP.nextOp(x)), val: () => { const [l, op, r] = [x[at - 1], x[at], x[at + 1]]; return +({ '+': l + r, '−': l - r, '×': l * r, '÷': l / r, '^': l ** r }[op]).toPrecision(12); }, set: v => box.set([v]) };
    } else if (q.t === 'prime') {
      let got = []; const f = el(''); f.className = 'fill'; const g = el(''); g.className = 'primes'; ui.body.append(f, g); const prod = () => got.reduce((a, b) => a * b, 1);
      const draw = () => { f.innerHTML = `${got.length ? got.join(' × ') : '?'} <span style="font-size:.7em">= ${got.length ? GP.n(prod()) : ''}</span>`; };
      [2, 3, 5, 7, 11, 13].forEach(p => { const b = document.createElement('button'); b.type = 'button'; b.textContent = p; b.onclick = () => { if (over) return; const was = prod(); if (q.v % (was * p)) { missed(q.v % p ? `${GP.n(q.v)} does not divide by ${p}.` : `You have used every ${p} there is. ${GP.n(q.v / was)} is left to split.`, got.concat(p).join(' × ')); return; } got.push(p); got.sort((a, c) => a - c); GP.audio.note(got.length); draw(); if (prod() === q.v) finish(q.after || `${GP.n(q.v)} = ${GP.pf(q.v)}`); else ui.note('hint', `Still to split: <b>${GP.n(q.v / prod())}</b>`); }; g.append(b); }); draw();
      check = () => { if (!over) ui.note('hint', got.length ? `Not finished: ${GP.n(q.v / prod())} is still to split.` : 'Tap a prime that divides the number.'); };
      GP._prime = p => [...g.children].find(b => +b.textContent === p).click();
    }
    foot(); if (o.check && !tips.length) { /* nothing to open */ }
    return { key: e => { if (over) return false; if (e.key === 'Enter' && !(e.target.closest && e.target.closest('button,.bx,input'))) { check(); return true; } return keys(e); }, check: () => check(), hint, box: () => box, q, R, get over() { return over; } };
  };
})(window);
