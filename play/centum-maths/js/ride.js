/* Centum ride, part 2: one page that goes touch, guess, rule, solve, next. Stops are written in ride0.js, ride1.js and ride2.js. */
(() => {
'use strict';
const { $, $$, esc, T, au, burst, meter, log, addMarks, grade, clamp, shuffle, pick, icon, calm, today, CHAPTERS } = C, V = window.VIEWS, G = STAGE.G, now = () => performance.now(), secs = t => Math.min(3600, Math.round((now() - t) / 1000));
const ALL = RIDE.flatMap(s => s.stops), AT = Object.fromEntries(ALL.map((s, i) => [s.id, i])), RS = () => C.S.ride, name = n => n ? `Chapter ${n}` : 'Basics', secOf = s => RIDE.find(x => x.n === s.ch);
const nextStop = () => ALL.find(s => !RS().done[s.id]) || null;
const YES = ['YES!', 'ZAP!', 'NICE!', 'BOOM!', 'PLINK!'];

/* ---------- the board of a stop ---------- */
const viewOf = (b, g, p) => { if (Array.isArray(b.v)) g.view(b.v[0], b.v[1], b.v[2], b.v[3], b.v[4] || {}); else b.v(g, p); };
const paint = (b, g, p) => { g.clear(); viewOf(b, g, p); b.d(g, p); };
const start = b => Object.fromEntries(b.s.map(s => [s[0], s[5]]));
/* plays the board by itself: from the start through every solved position and round again */
const loop = (cv, b) => { const g = new G(cv), stops = [start(b), ...b.g.map(x => ({ ...start(b), ...x[2] }))], leg = 1.7, hold = 1; let raf, t0 = 0; const n = stops.length, at = t => { const c = (t / (leg + hold)) % n, i = Math.floor(c), u = STAGE.ease(clamp((c - i) * (leg + hold) / leg, 0, 1)), a = stops[i], z = stops[(i + 1) % n], p = {}; for (const k in a) p[k] = a[k] + ((z[k] ?? a[k]) - a[k]) * u; b.s.forEach(s => { if (s[4] >= 1 || s[6]) p[s[0]] = Math.round(p[s[0]] / s[4]) * s[4]; }); return p; };
  const still = () => paint(b, g, { ...stops[n - 1] }), tick = ts => { t0 = t0 || ts; paint(b, g, at((ts - t0) / 1000)); raf = requestAnimationFrame(tick); }; const ro = new ResizeObserver(() => { g.fit(); if (calm.matches) still(); }); ro.observe(cv.parentElement); if (!calm.matches) raf = requestAnimationFrame(tick); return () => { cancelAnimationFrame(raf); ro.disconnect(); }; };
const table = (b, p) => b.r ? b.r(p).map(([a, v]) => `<div><dt>${esc(a)}</dt><dd>${esc(v)}</dd></div>`).join('') : '';

/* o.goals: which missions to ask; o.memory: asked again later, so no help text */
const board = (box, b, o, done) => {
  const goals = o.goals || b.g, p = start(b); let gi = 0, helped = false, any = false, won = false, moved = false, held = false, tm, raf, showing = false, t0 = now(), h = null, lx = 0;
  box.innerHTML = `<div class="rb"><div class="board"><canvas id="cv" role="img" aria-label="${esc(C.plain(b.q))}"></canvas></div><aside class="rp"><div class="who"><div class="face"></div><p class="bubble" id="ms" aria-live="polite"></p></div>${goals.length > 1 ? `<ol class="mdots" aria-label="Missions">${goals.map(() => '<li></li>').join('')}</ol>` : ''}<dl id="rd"></dl><div class="ctls">${b.s.map(k => `<label class="sl"><b>${esc(k[1])}</b><output data-o="${k[0]}"></output><input type="range" data-k="${k[0]}" min="${k[2]}" max="${k[3]}" step="${k[4]}" aria-label="${esc(k[1])}"></label>`).join('')}</div><div class="row"><button class="btn soft" id="shw">Show me</button><button class="btn go" id="nq" hidden>Next ➜</button></div></aside></div>`;
  const cv = $('#cv', box), g = new G(cv), face = m => { $('.face', box).innerHTML = meter(m, o.memory ? 'RECALL' : `${gi + (won ? 1 : 0)}/${goals.length}`); };
  const snap = () => { for (const k of b.s) p[k[0]] = +clamp(Math.round((p[k[0]] - k[2]) / k[4]) * k[4] + k[2], k[2], k[3]).toFixed(4); };
  const upd = (quiet, raw) => { if (!raw) snap(); paint(b, g, p); $('#rd', box).innerHTML = table(b, p); b.s.forEach(k => { const i = $(`[data-k="${k[0]}"]`, box); if (document.activeElement !== i || held || showing) i.value = p[k[0]]; $(`[data-o="${k[0]}"]`, box).textContent = k[6] ? k[6](p[k[0]]) : RK.D.n(p[k[0]]); }); if (!quiet) { const k = b.s[0]; au.glide(b.pi ? b.pi(p) : (p[k[0]] - k[2]) / (k[3] - k[2])); if (moved) { clearTimeout(tm); tm = setTimeout(test, 260); } } };
  const mission = () => { won = false; helped = false; t0 = now(); face(o.memory ? 'think' : 'talk'); $('#ms', box).innerHTML = `${gi === 0 && !o.memory && b.q ? `<span class="how">${T(b.q)}</span>` : ''}<b>${T(goals[gi][0])}</b>`; $('#nq', box).hidden = true; $('#shw', box).hidden = false; $$('.mdots li', box).forEach((l, i) => l.className = i < gi ? 'ok' : i === gi ? 'on' : ''); };
  const test = () => { if (won || showing || !goals[gi][1](p)) return; won = true; const r = cv.getBoundingClientRect(); au.right(gi + 1); burst(YES[gi % 5], r.left + r.width / 2, r.top + r.height * 0.35); if (helped) any = true; else addMarks(1); o.log && o.log(!helped, secs(t0), goals[gi][0], gi); $$('.mdots li', box).forEach((l, i) => { if (i === gi) l.className = 'ok'; }); face('cheer'); $('#ms', box).innerHTML = T(goals[gi][3] || 'Yes. That is it.'); $('#shw', box).hidden = true; const n = $('#nq', box); n.hidden = false; n.textContent = gi < goals.length - 1 ? 'Next mission ➜' : 'Next ➜'; n.focus({ preventScroll: true }); };
  $('#nq', box).onclick = () => { if (gi < goals.length - 1) { gi++; moved = false; mission(); } else done(!any); };
  const glideTo = (to, ms, then) => { const a = { ...p }, s = now(); if (calm.matches) { Object.assign(p, to); upd(true, 1); raf = setTimeout(then, 400); return; } const f = () => { const u = STAGE.ease(clamp((now() - s) / ms, 0, 1)); for (const k in to) p[k] = a[k] + (to[k] - a[k]) * u; upd(true, 1); if (u < 1) raf = requestAnimationFrame(f); else then(); }; f(); };
  $('#shw', box).onclick = () => { if (showing || won) return; showing = helped = true; face('hint'); $('#shw', box).disabled = true; $('#ms', box).innerHTML = 'Watch what I move.'; const back = { ...p }; glideTo(goals[gi][2], 1200, () => { raf = setTimeout(() => { Object.assign(p, back, start(b)); showing = false; moved = false; $('#shw', box).disabled = false; $('#ms', box).innerHTML = `Your turn. <b>${T(goals[gi][0])}</b>`; upd(true); }, 1500); }); };
  box.oninput = e => { const k = e.target.dataset.k; if (!k || showing) return; moved = true; p[k] = +e.target.value; upd(); };
  const at = e => { const r = cv.getBoundingClientRect(); return [g.wx(e.clientX - r.left), g.wy(e.clientY - r.top), e.clientX]; };
  if (b.m || b.fr) { cv.classList.add('grab'); cv.onpointerdown = e => { if (showing) return; held = moved = true; cv.setPointerCapture(e.pointerId); const [x, y, X] = at(e); lx = X; h = b.gr ? b.gr(p, x, y) : null; if (b.m) b.m(p, x, y, h, g); upd(); }; cv.onpointermove = e => { if (!held) return; const [x, y, X] = at(e); if (b.m) b.m(p, x, y, h, g); else b.fr(p, X - lx); lx = X; upd(); }; cv.onpointerup = cv.onpointercancel = () => { held = false; }; }
  const ro = new ResizeObserver(() => { g.fit(); upd(true, showing); }); ro.observe(cv.parentElement); document.fonts && document.fonts.ready.then(() => cv.isConnected && upd(true)); mission(); upd(true);
  board.live = { set(q) { Object.assign(p, q); moved = true; upd(); }, get goal() { return goals[gi]; }, get won() { return won; }, p };
  return () => { ro.disconnect(); clearTimeout(tm); cancelAnimationFrame(raf); clearTimeout(raf); box.oninput = null; };
};

/* ---------- cards with tiles ---------- */
const card = (box, q, inner) => { box.innerHTML = `<article class="mcq gen"><h2 class="q">${T(q, { big: 1 })}</h2>${inner}<div class="why" aria-live="polite"></div></article>`; };
const over = (box, w, next) => { $('.why', box).innerHTML = `${w ? `<p>${T(w)}</p>` : ''}<button class="btn go" id="nq">Next ➜</button>`; const n = $('#nq', box); n.onclick = next; n.focus({ preventScroll: true }); $('.why', box).scrollIntoView({ block: 'nearest' }); };
const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); au.wrong(); };
const TILE = {
  /* blanks are written @1, @2 inside maths; tiles go in from the first blank to the last */
  f(box, c, end) { let k = 0, slip = 0; const show = () => { let s = c.t; c.right.forEach((r, i) => { s = s.replaceAll('@' + (i + 1), i < k ? `\\textcolor{#2418B8}{${r}}` : i === k ? '\\textcolor{#D3145E}{\\boxed{\\,?\\,}}' : '\\boxed{\\phantom{0}}'); }); return T(s, { big: 1 }); }, L = shuffle([...c.right, ...c.wrong]);
    card(box, 'Tap the tile that belongs in the pink box.', `<div class="fill">${show()}</div><div class="tiles">${L.map((t, i) => `<button class="tl" data-i="${i}">${T('$' + t + '$', { big: 1 })}</button>`).join('')}</div>`);
    $('.tiles', box).onclick = e => { const b = e.target.closest('.tl'); if (!b || b.disabled) return; if (L[+b.dataset.i] === c.right[k]) { b.disabled = true; k++; au.coin(k); $('.fill', box).innerHTML = show(); if (k === c.right.length) { $$('.tl', box).forEach(x => x.disabled = true); over(box, c.w, () => end(!slip, slip)); } } else { slip++; shake(b); } }; },
  m(box, c, end) { let sel = null, left = c.p.length, slip = 0; const R = shuffle(c.p.map((_, i) => i)); card(box, c.q, `<div class="pairs"><div>${c.p.map((p, i) => `<button class="tl l" data-l="${i}" aria-pressed="false">${T(p[0])}</button>`).join('')}</div><div>${R.map(i => `<button class="tl r" data-r="${i}">${T(c.p[i][1])}</button>`).join('')}</div></div>`);
    $('.pairs', box).onclick = e => { const b = e.target.closest('.tl'); if (!b || b.disabled) return; if (b.dataset.l !== undefined) { $$('.l', box).forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; return; } if (!sel) { C.toast('First tap one on the left.'); return; } const i = +sel.dataset.l; if (c.p[+b.dataset.r][1] === c.p[i][1]) { [sel, b].forEach(x => { x.disabled = true; x.classList.add('j' + i % 5); }); sel.setAttribute('aria-pressed', false); sel = null; left--; au.coin(c.p.length - left); if (!left) over(box, c.w, () => end(!slip, slip)); } else { slip++; shake(b); } }; },
  s(box, c, end) { const L = shuffle(c.items.map((_, i) => i)); let k = 0, slip = 0; card(box, c.q, `<div class="belt"><div class="tl big" id="it" tabindex="-1"></div></div><div class="bins">${c.bins.map((n, i) => `<button class="bin b${i}" data-b="${i}"><b>${T(n)}</b><span></span></button>`).join('')}</div>`); const it = $('#it', box);
    const show = () => { it.innerHTML = T(c.items[L[k]][0], { big: 1 }); it.style.transform = ''; }; show();
    const put = b => { const x = c.items[L[k]]; if (+b.dataset.b === x[1]) { $('span', b).insertAdjacentHTML('beforeend', `<i>${T(x[0])}</i>`); au.coin(k); k++; if (k === L.length) { $('.belt', box).remove(); $$('.bin', box).forEach(z => z.disabled = true); over(box, c.w, () => end(!slip, slip)); } else show(); } else { slip++; it.style.transform = ''; shake(it); } };
    $('.bins', box).onclick = e => { const b = e.target.closest('.bin'); if (b && !b.disabled) put(b); }; let x0 = 0, y0 = 0, on = false; it.onpointerdown = e => { on = true; x0 = e.clientX; y0 = e.clientY; it.setPointerCapture(e.pointerId); }; it.onpointermove = e => { if (on) it.style.transform = `translate(${e.clientX - x0}px,${e.clientY - y0}px) rotate(-2deg)`; }; it.onpointercancel = () => { on = false; it.style.transform = ''; }; it.onpointerup = e => { if (!on) return; on = false; const b = $$('.bin', box).find(z => { const r = z.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; }); if (b) put(b); else it.style.transform = ''; }; },
  o(box, c, end) { let k = 0, slip = 0; const L = shuffle(c.l.map((_, i) => i)); card(box, c.q, `<ol class="done"></ol><div class="tiles col1">${L.map(i => `<button class="tl" data-i="${i}">${T(c.l[i])}</button>`).join('')}</div>`); $('.tiles', box).onclick = e => { const b = e.target.closest('.tl'); if (!b) return; if (c.l[+b.dataset.i] === c.l[k]) { $('.done', box).insertAdjacentHTML('beforeend', `<li>${T(c.l[k])}</li>`); b.remove(); au.coin(k); k++; if (k === c.l.length) over(box, c.w, () => end(!slip, slip)); } else { slip++; shake(b); } }; },
  x(box, c, end) { const want = new Set(c.right); let slip = 0; card(box, c.q, `<div class="cells" style="grid-template-columns:repeat(${c.rows[0].length},auto)">${(c.hd || []).map(h => `<b>${T(h)}</b>`).join('')}${c.rows.map((r, i) => r.map((v, j) => `<button class="tl" data-c="${i},${j}">${T(String(v))}</button>`).join('')).join('')}</div>`); $('.cells', box).onclick = e => { const b = e.target.closest('.tl'); if (!b || b.disabled) return; if (want.has(b.dataset.c)) { want.delete(b.dataset.c); b.disabled = true; b.classList.add('j1'); au.coin(c.right.length - want.size); if (!want.size) { $$('.tl', box).forEach(x => x.disabled = true); over(box, c.w, () => end(!slip, slip)); } } else { slip++; shake(b); } }; }
};

/* ---------- one card, wherever it is shown ---------- */
/* st: its stop; done(ok) moves on; o.memory hides the reminder beside the question */
const runCard = (box, st, c, idx, done, o = {}) => {
  const t0 = now(), bd = st.cards.find(x => x.k === 'b'); let off = () => {}, stopLoop = () => {};
  const put = (ok, q, extra = {}) => { log({ k: 'ride', id: st.id, ch: st.ch, c: idx, t: c.k, ok, sec: extra.sec ?? secs(t0), q, ...(extra.h ? { hints: extra.h } : {}), ...(extra.right !== undefined ? { right: String(extra.right) } : {}), ...(extra.ans !== undefined ? { ans: String(extra.ans).slice(0, 160) } : {}) }); };
  if (c.k === 'b') off = board(box, c, { ...o, log: (ok, sec, q) => put(ok, q, { sec, h: ok ? 0 : 1 }) }, done);
  else if (c.k === 'rule') { box.innerHTML = `<div class="rb rule1"><div class="board"><canvas id="cv" role="img" aria-label="${esc(st.t)}, moving by itself"></canvas></div><aside class="rp"><h2 class="pow">Name the rule</h2><div class="rtext">${T(st.rule, { big: 1 })}</div><p class="hook"><b>Remember</b>${T(st.hook)}</p><div class="row"><button class="btn round" id="sp" aria-label="Read it aloud">${icon('voice')}</button><button class="btn go" id="nq">Got it, let me solve ➜</button></div></aside></div>`; if (bd) stopLoop = loop($('#cv', box), bd); $('#sp', box).onclick = () => C.say(st.rule + '. ' + st.hook); if (C.S.set.voice) C.say(st.rule); $('#nq', box).onclick = () => done(true, 1); $('#nq', box).focus({ preventScroll: true }); }
  else if (c.k === 'w') { box.innerHTML = '<div class="rw"></div>'; const p = BANK.PB[st.ch + '-' + c.id], n = C.S.log.some(l => l.id === p.id && (l.k === 'step' || l.k === 'write')); off = SOLVE($('.rw', box), p, n ? 'write' : 'choose', { next: () => done(true, 1) }); }
  else {
    box.innerHTML = `<div class="rq ${o.memory || !bd ? 'solo' : ''}">${o.memory || !bd ? '' : `<aside class="anchor"><div class="board"><canvas id="cv" role="img" aria-label="${esc(st.t)}, moving by itself"></canvas></div><p class="hook">${T(st.hook)}</p></aside>`}<div id="one"></div></div>`; const w = $('#one', box); if (!o.memory && bd && matchMedia('(min-width:821px)').matches) stopLoop = loop($('#cv', box), bd);
    const mark = (ok, q, x) => { put(ok, q, x); if (ok) addMarks(1); };
    if (TILE[c.k]) TILE[c.k](w, c, (ok, slip) => { mark(ok, c.q || c.t, { ans: slip ? slip + ' slips' : 'all right' }); if (ok) au.right(idx); done(ok); });
    else if (c.k === 'p') { const q = BANK.MQ[c.id]; let good = true; LEARN.ask1(w, q, { tag: '<span class="tag">Exam question</span>', next: () => done(good), first: (ok, i, sec) => { good = ok; if (ok) { addMarks(1); au.right(idx); } grade(q.id, ok); (C.S.ones = C.S.ones || {})[q.id] = ok ? 1 : 0; log({ k: 'mcq', id: q.id, ch: q.ch, ok, sec, pick: i }); } }); }
    else { let r = c, good = true; if (c.k === 'z') { const mk = GENS[c.ch].find(x => x.name === c.name); r = null; for (let i = 0; i < 40 && !r; i++) r = window.fromGen(c.ch, c.name); r = r || { q: 'Tap OK.', n: 1, s: [] }; void mk; } else { if (c.k === 'y') r = c.make(); if (r.a !== undefined) { r = { ...r, o: shuffle([r.a, ...r.x]) }; r.k = r.o.indexOf(r.a); } }
      runCard.now = r; LEARN.genCard(w, r, { first: (ok, ans, h) => { good = ok && !h; mark(good, r.q, { h, ans, right: r.n ?? r.a }); if (good) au.right(idx); }, next: () => done(good) }); }
  }
  return () => { off(); stopLoop(); };
};
/* bring an old stop back: its rule, its board from memory, or one of its questions */
const recall = (box, st, how, done) => {
  const bd = st.cards.find(x => x.k === 'b'), qs = st.cards.filter(x => 'qyz'.includes(x.k)); if (how === 'board' && !bd || how === 'solve' && !qs.length) how = 'rule';
  if (how === 'board') return runCard(box, st, bd, -1, done, { memory: 1, goals: [bd.g[bd.g.length - 1]] });
  if (how === 'solve') return runCard(box, st, pick(qs), -1, done, { memory: 1 });
  const others = shuffle(ALL.filter(x => x !== st && x.ch === st.ch)).slice(0, 2); return runCard(box, st, { k: 'q', q: `Think back to “${st.t}”. Which line belongs to it?`, a: st.hook, x: others.map(x => x.hook), w: st.rule }, -1, done, { memory: 1 });
};
const HOW = ['solve', 'rule', 'board'];
/* question and full answer of a card, for the teacher page */
const asks = c => c.k === 'b' ? c.q : c.k === 'f' ? c.t : c.q || '', b1 = (s, w) => `<b>${s}</b>${w ? `<small>${T(w)}</small>` : ''}`;
const answer = (st, c) => {
  if (!c) return ''; if (c.k === 'b') return `<ul class="gl">${c.g.map(g => `<li>${T(g[0])} <b>${T(g[3] || '')}</b></li>`).join('')}</ul>`;
  if (c.k === 'q' && c.n === undefined) return b1(T(c.a), c.w); if (c.k === 'q') return b1(T(String(c.n)), (c.s || []).map(s => s.join(': ')).join(' ')); if (c.k === 'f') return b1(T(c.right.map(r => '$' + r + '$').join(', ')), c.w);
  if (c.k === 'm') return b1(c.p.map(p => T(p[0]) + ' → ' + T(p[1])).join('<br>'), c.w); if (c.k === 's') return b1(c.bins.map((n, i) => T(n) + ': ' + c.items.filter(x => x[1] === i).map(x => T(x[0])).join(', ')).join('<br>'), c.w);
  if (c.k === 'o') return b1(c.l.map((x, i) => `${i + 1}. ${T(x)}`).join('<br>'), c.w); if (c.k === 'x') return b1(c.right.map(r => { const [i, j] = r.split(',').map(Number); return `row ${i + 1}, column ${j + 1}`; }).join('; '), c.w); return '';
};
window.RIDEKIT = { ALL, AT, asks, answer, recall, runCard, nextStop, name, find: id => ALL[AT[id]], how: id => HOW[(C.S.srs['r:' + id]?.b || 0) % 3], live: () => board.live, now: () => runCard.now };

/* ---------- the page ---------- */
const expand = st => st.cards.flatMap((c, i) => (c.n && 'zy'.includes(c.k) ? Array(c.n).fill(c) : [c]).map(x => ({ c: x, i, st })));
V.ride = (el, arg, card0) => {
  if (arg === 'all') return map(el);
  let at = AT[arg] ?? AT[RS().at] ?? 0, Q = [], k = 0, off = () => {}, clean = [], run = 0; if (arg === undefined && RS().done[ALL[at].id] && nextStop()) at = AT[nextStop().id];
  el.innerHTML = '<section class="stage ride"><div id="rb"></div></section>'; const box = $('#rb', el), st = () => ALL[at];
  UI.where = () => `<a class="chn" href="#/ride/all" aria-label="${name(st().ch)}. Open the list of all stops">${st().ch || '★'}</a><b class="rt">${esc(st().t)}</b>${WATCH.btn('s', st().id, { cls: 'small vbar' })}<div class="segs" role="progressbar" aria-label="Cards in this stop" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${k}">${Q.map((x, i) => `<i class="${i < k ? 'ok' : i === k ? 'on' : ''} ${x.rec ? 'rec' : ''}"></i>`).join('')}</div>${k ? '<button class="ic" id="bk" aria-label="Go back one card">←</button>' : ''}<a class="all" href="#/ride/all">All stops</a>`;
  const olds = (n, skip) => { const t = today(), L = ALL.filter(s => RS().done[s.id] && s !== skip && !(olds.seen || (olds.seen = new Set())).has(s.id)); return L.sort((a, b) => { const x = C.S.srs['r:' + a.id] || { d: 0, b: 0 }, y = C.S.srs['r:' + b.id] || { d: 0, b: 0 }; return (x.d <= t ? 0 : 1) - (y.d <= t ? 0 : 1) || x.b - y.b || x.d - y.d; }).slice(0, n).map(s => { olds.seen.add(s.id); return { rec: 1, st: s, how: pick(HOW), c: {} }; }); };
  const load = i => { at = i; RS().at = st().id; C.save(); k = 0; clean = []; Q = expand(st()); const dn = Object.keys(RS().done).length; if (dn >= 2) Q.push(...olds(dn % 3 === 0 ? 2 : 1, st())); };
  const show = () => {
    off(); off = () => {}; C.hush(); if (k >= Q.length) { end(); return; } UI.top(); box.scrollTop = 0; const x = Q[k];
    const next = (ok, free) => { if (x.rec) { grade('r:' + x.st.id, ok); } else if (!free) clean.push(ok); if (!free) { run = ok ? run + 1 : 0; if (run && run % 6 === 0) burst(run + ' IN A ROW!'); } k++; show(); };
    if (x.rec) { off = recall(box, x.st, x.how, next); box.firstElementChild.insertAdjacentHTML('afterbegin', `<p class="flashb"><b>Flash back</b> ${name(x.st.ch)}: ${esc(x.st.t)}</p>`); } else off = runCard(box, x.st, x.c, x.i, next);
  };
  const end = () => {
    const s = st(), first = !RS().done[s.id], good = clean.filter(Boolean).length; RS().done[s.id] = RS().done[s.id] || today(); if (first) { grade('r:' + s.id, true); log({ k: 'stop', id: s.id, ch: s.ch, ok: true }); } C.flush(); UI.top(); const S0 = secOf(s), last = S0.stops[S0.stops.length - 1] === s, n = ALL[at + 1], full = S0.stops.every(z => RS().done[z.id]); if (first) au.cheer();
    const inS = S0.stops.filter(z => RS().done[z.id]).length;
    box.innerHTML = last && full ? `<div class="win">${meter('cheer', `${S0.stops.length}/${S0.stops.length}`)}<h1 class="pow">${name(S0.n)} is yours!</h1><p>Horn break. Tap the pads or press keys 1 to 8.</p><div class="pads">${LEARN.PAD.map((q, i) => `<button class="pad p${i % 4}" data-n="${q}" aria-label="Note ${i + 1}">${i + 1}</button>`).join('')}</div><div class="row">${S0.n ? `<a class="btn" href="#/past/${S0.n}">Past questions of chapter ${S0.n}</a>` : ''}${n ? `<button class="btn go big" id="go">Next: ${n.ch !== s.ch ? name(n.ch) + ', ' : ''}${esc(n.t)} ➜</button>` : '<a class="btn go big" href="#/papers">Sit a paper ➜</a>'}</div></div>` : `<div class="win stopwin"><div class="half">${meter(good >= clean.length * 0.7 ? 'cheer' : 'happy', `${inS}/${S0.stops.length}`)}</div><div><p class="lab1">${esc(s.t)}</p><p class="hook big1">${T(s.hook)}</p><p>${good} of ${clean.length} right at the first try. ${good < clean.length * 0.7 ? 'It will come back soon, so you can fix it.' : 'It will come back tomorrow, to check that you still have it.'}</p><div class="row">${n ? `<button class="btn go big" id="go">Next: ${esc(n.t)} ➜</button>` : ''}${WATCH.btn('s', s.id, { cls: 'vm', t: 'Watch a video on this' })}<button class="btn" id="ag">Play this stop again</button></div></div></div>`;
    if (last && full) burst('CHAPTER DONE!'); const p = $('.pads', box); if (p) p.onpointerdown = e => { const b = e.target.closest('.pad'); if (b) au.play(b.dataset.n, '4n', 0.8); };
    const go = $('#go', box); if (go) { go.onclick = () => { load(at + 1); show(); }; go.focus({ preventScroll: true }); } const ag = $('#ag', box); if (ag) ag.onclick = () => { load(at); show(); };
  };
  $('#where').onclick = e => { if (e.target.closest('#bk')) { k = Math.max(0, k - 1); show(); } };
  load(at); if (card0) k = clamp(+card0 || 0, 0, Q.length - 1); const warm = arg === undefined && RS().day !== today() ? olds(3) : []; RS().day = today(); if (warm.length) { Q = [...warm, ...Q]; } show();
  return { key(e) { const p = $$('.pad', box); if (p.length && +e.key >= 1 && +e.key <= 8) { au.play(LEARN.PAD[e.key - 1], '4n', 0.8); return; } LEARN.keyPick(box, e); }, end() { off(); UI.where = null; $('#where').onclick = null; }, test: { get Q() { return Q; }, get k() { return k; }, get stop() { return st(); } } };
};
/* every stop on one page, free to jump */
const map = el => {
  UI.where = null; const nx = nextStop(), dn = ALL.filter(s => RS().done[s.id]).length;
  el.innerHTML = `<section class="page"><h1 class="pow">All stops</h1><p class="lead"><b>${dn} of ${ALL.length}</b> done. Go in order, or open any stop.</p>${nx ? `<a class="btn go big" href="#/ride/${nx.id}">${dn ? 'Continue' : 'Start'}: ${esc(nx.t)} ➜</a>` : ''}${RIDE.map(s => `<section class="rs ${s.n ? CHAPTERS[s.n][2] : 'gold'}"><h2><b class="num2">${s.n || '★'}</b>${esc(s.n ? CHAPTERS[s.n][0] : s.t)}<small>${s.stops.filter(z => RS().done[z.id]).length}/${s.stops.length}</small></h2><div class="rst">${s.stops.map(z => `<a href="#/ride/${z.id}" class="${RS().done[z.id] ? 'ok' : ''} ${z === nx ? 'here' : ''}">${RS().done[z.id] ? '✓ ' : ''}${esc(z.t)}</a>`).join('')}</div></section>`).join('')}</section>`;
};
})();
