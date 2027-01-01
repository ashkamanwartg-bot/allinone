/* Centum Play, part 2: the map of lessons, the "next, next, next" player, unit checks and review.
   Every chapter has its own units and lessons; a lesson number counts inside its chapter.
   Address: #/play  #/play/11 (chapter)  #/play/L3  #/play/L3/5 (one screen)  #/play/L3/more  #/play/c1 #/play/c11.2 (unit check)  #/play/review */
(() => {
'use strict';
const { $, $$, esc, T, au, clamp, shuffle, pick, meter, burst, toast, log, addMarks, grade } = C, V = window.VIEWS, DAY = [1, 3, 7, 14, 30];
const CHS = [...new Set(PLAYS.map(u => u.ch))], US = ch => PLAYS.filter(u => u.ch === ch), LC = ch => US(ch).flatMap(u => u.les), OC = ch => US(ch).flatMap(u => [...u.les.map(l => l.id), u.id]);
const LES = PLAYS.flatMap(u => u.les), BY = Object.fromEntries(LES.map(l => [l.id, l])), UN = Object.fromEntries(PLAYS.map(u => [u.id, u])), no = l => LC(l.u.ch).indexOf(l) + 1, chOf = id => (BY[id] ? BY[id].u : UN[id]).ch;
const ORDER = CHS.flatMap(OC), home = ch => '#/play/' + ch;
/* what the top of each chapter's map says */
const ABOUT = { 2: ['Complex numbers', 'Move the picture. Build the rule. Then answer the exam question.', 'i'], 11: ['Probability', 'Toss, roll and measure. Build the rule. Then answer the exam question.', [['x'], ['b', -3, -3, 6, 6, '#fff', 14], ['o', -1.5, 1.5, 0.7, 'k'], ['o', 0, 0, 0.7, 'k'], ['o', 1.5, -1.5, 0.7, 'k']]],
  12: ['Discrete maths', 'Run machines, switch lamps, spot true and false. Then answer the exam question.', [['x'], ['b', -4.4, -2.1, 4.2, 4.2, '#9FE3DA', 10], ['b', 0.2, -2.1, 4.2, 4.2, '#FFB3D1', 10], ['t', 'T', -2.3, -0.1, 34, 'k'], ['t', 'F', 2.3, -0.1, 34, 'k']]] };
const P = () => { const S = C.S; if (!S.play) S.play = {}; const p = S.play; for (const k of ['at', 'done', 'rv', 'chk']) if (!p[k]) p[k] = {}; return p; };
const TEST = ['tap', 'mark', 'pick', 'num', 'build', 'steps', 'order'], counts = sc => TEST.includes(sc.k) && !sc.pre;

/* ---------- from a lesson to a list of screens ---------- */
const one = (l, i, j) => { const r = l.sc[i]; return { les: l, key: `${l.id}/${i}/${j || 0}`, i, j: j || 0, sc: r.k === 'run' ? r.mk(j || 0, r.n) : r, last: r.k === 'run' && j === r.n - 1 }; };
/* a practice round never gives the same question twice, if there is another one */
const same = s => [s.q, s.m, s.gv, s.f, Array.isArray(s.a) ? s.a.join() : '', s.o ? s.o[0] : '', s.l ? s.l.map(x => x.a || x).join() : ''].join('|');
const round = (l, i, r) => { const seen = new Set(); return Array.from({ length: r.n }, (_, j) => { let x = one(l, i, j); for (let t = 0; t < 14 && seen.has(same(x.sc)); t++) x = one(l, i, j); seen.add(same(x.sc)); return x; }); };
const list = l => l.sc.flatMap((r, i) => r.k === 'run' ? round(l, i, r) : [one(l, i)]);
const runs = l => l.sc.map((r, i) => r.k === 'run' ? i : -1).filter(i => i >= 0);
const byKey = k => { const [id, i, j] = k.split('/'), l = BY[id]; return l && l.sc[i] ? one(l, +i, +j) : null; };
const fresh = x => one(x.les, x.i, x.j);
const known = q => ({ les: null, key: q, sc: BANK.MQ[q] ? { k: 'one', id: q } : { k: 'write', id: q } });
const checkList = u => { const A = shuffle(u.les.flatMap(l => runs(l).map(i => one(l, i, l.sc[i].n - 1)))).slice(0, 7), old = US(u.ch).filter(x => x.n < u.n).flatMap(x => x.les).flatMap(l => runs(l).map(i => [l, i])), B = shuffle(old).slice(0, 3).map(([l, i]) => one(l, i, l.sc[i].n - 1)); return [...shuffle([...A, ...B]), ...u.ex.map(known)]; };
const dueKeys = () => { const p = P(), d = C.today(); return Object.keys(p.rv).filter(k => p.rv[k].d <= d && BY[k.split('/')[0]] && byKey(k)); };
const nextUp = ch => OC(ch).find(id => BY[id] ? !P().done[id] : !P().chk[id]) || null;
const nameOf = id => UN[id] ? `Unit ${UN[id].n} check` : BY[id].t;

/* ---------- the player ---------- */
const player = (el, cfg) => {
  let L = cfg.items, i = clamp(cfg.at || 0, 0, L.length - 1), cur = null, wrong = [], right = 0, seen = 0, second = false, streak = 0, got = {}; const tried = new Set();
  el.innerHTML = '<section class="stage play"><div id="pr"></div></section>'; const box = $('#pr', el);
  UI.where = () => `<button id="pbk" aria-label="${i ? 'One screen back' : 'All lessons'}">‹</button><a class="chn" href="${cfg.home || '#/play'}" aria-label="All lessons">${cfg.chip}</a><b class="rt">${esc(cfg.t)}</b><span class="segs pseg" role="progressbar" aria-label="Screens done" aria-valuemin="0" aria-valuemax="${L.length}" aria-valuenow="${i}">${L.map((_, k) => `<i class="${k < i ? 'ok' : k === i ? 'on' : ''}"></i>`).join('')}</span>`;
  const head = () => { UI.top(); const b = $('#pbk'); if (b) b.onclick = () => i ? go(i - 1) : (location.hash = cfg.home || '#/play'); };
  const go = k => { cur && cur.end(); cur = null; C.hush(); i = k; if (i >= L.length) { const again = second ? [] : wrong.slice(0, 4); if (again.length && cfg.second !== false) { second = true; L = [...L, ...again.map(x => ({ ...fresh(x), back: 1 }))]; } else { box.innerHTML = ''; end(); return; } }
    cfg.save && cfg.save(i); head(); const x = L[i], l = x.les; box.scrollTop = 0;
    cur = PK.run(box, x.sc, { exact: !!l && l.u.ch !== 2, tag: x.back ? 'One more look' : cfg.tag && l ? cfg.tag(x) : '', next: () => go(i + 1), nextName: i === L.length - 1 && (second || !wrong.length) ? 'Finish' : 'Next', first: (ok, f) => { if (tried.has(x)) return; tried.add(x);
      if (f.bank) { got[x.key] = ok; seen++; if (ok) { right++; au.right(++streak); addMarks(1); } else streak = 0; grade(f.id, ok); (C.S.ones = C.S.ones || {})[f.id] = ok ? 1 : 0; log({ k: 'mcq', id: f.id, ch: (BANK.MQ[f.id] || {}).ch || 2, ok, sec: f.sec, pick: f.i }); return; }
      const t = counts(x.sc); if (x.sc.k === 'rule' || x.sc.k === 'see') return; log({ k: 'play', id: l.id, ch: l.u.ch, c: x.key, kind: x.sc.k, ok, q: f.q, ans: f.ans, right: f.right, sec: f.sec, ...(f.pre ? { pre: 1 } : {}) });
      if (ok && (t || x.sc.k === 'lab')) addMarks(1); if (!t) return; if (!x.back) { seen++; ok ? right++ : wrong.push(x); } streak = ok ? streak + 1 : 0; if (streak && streak % 5 === 0) burst(streak + ' IN A ROW!');
      const r = P().rv, d = C.today(); if (!ok) r[x.key] = { b: 0, d: d + 1 }; else if (cfg.review || x.back) { const b = cfg.review ? (r[x.key]?.b || 0) + 1 : 0; r[x.key] = { b, d: d + DAY[Math.min(b, 4)] }; } else if (x.last && !r[x.key]) r[x.key] = { b: 1, d: d + 3 }; C.save();
    } });
    const w = box.querySelector('.rw'); if (w) got[x.key] = true;
  };
  const end = () => { i = L.length; head(); cfg.end({ right, seen, wrong }, box); };
  go(i);
  return { key: e => cur && cur.key(e), end: () => cur && cur.end(), test: { get cur() { return cur; }, get i() { return i; }, get L() { return L; }, go } };
};

const PAD = LEARN.PAD, pads = '<div class="pads">' + PAD.map((n, i) => `<button class="pad p${i % 4}" data-n="${n}" aria-label="Note ${i + 1}">${i + 1}</button>`).join('') + '</div>';
const win = (box, o) => { box.innerHTML = `<div class="win stopwin pwin">${o.jam ? `<div>${meter('cheer', o.val || '')}</div>` : meter('cheer', o.val || '')}<div><h1 class="pow">${o.h}</h1>${o.p ? `<p>${o.p}</p>` : ''}${o.rules && o.rules.length ? `<div class="got">${o.rules.map(r => `<p>${T(r)}</p>`).join('')}</div>` : ''}${o.jam ? `<p>Play a tune. Tap the pads.</p>${pads}` : ''}<div class="row">${o.b.map(([h, t, c]) => `<a class="btn ${c || ''}" href="${h}">${t}</a>`).join('')}</div></div></div>`; const q = $('.pads', box); if (q) q.onpointerdown = e => { const b = e.target.closest('.pad'); if (b) au.play(b.dataset.n, '4n', 0.8); }; const g = $('.btn.go', box); g && g.focus({ preventScroll: true }); };
const score = (r, n) => !n ? '' : r * 3 < n ? 'You got every one in the end. The hard ones come back tomorrow.' : `${r} of ${n} right first time.`;
const after = id => { const O = OC(chOf(id)), n = O[O.indexOf(id) + 1]; return n ? [`#/play/${n}`, `Next: ${esc(nameOf(n))} ➜`, 'go'] : [home(chOf(id)), 'All lessons ➜', 'go']; };

const lesson = (el, l, b) => {
  const p = P(), k = b !== undefined && b !== '' ? +b : p.done[l.id] ? 0 : p.at[l.id] || 0;
  return player(el, { home: home(l.u.ch), items: list(l), at: k, chip: no(l), t: l.t, save: i => { p.at[l.id] = i; p.last = l.id; p.ch = l.u.ch; C.save(); }, end: (r, box) => {
    const was = p.done[l.id]; p.done[l.id] = was || Date.now(); p.at[l.id] = 0; C.save(); if (!was) log({ k: 'play', id: l.id, ch: l.u.ch, fin: 1 }); au.cheer(); burst(was ? 'AGAIN!' : 'LESSON DONE!'); C.flush();
    win(box, { val: no(l) + '/' + LC(l.u.ch).length, h: esc(l.t), p: score(r.right, r.seen), rules: l.sc.filter(s => s.k === 'rule').flatMap(s => s.r).slice(0, 4), b: [after(l.id), [`#/play/${l.id}/more`, 'More practice'], [home(l.u.ch), 'All lessons']] }); } });
};
const more = (el, l) => { const R = runs(l), items = []; for (let j = 0; items.length < 8 && j < 12; j++) R.forEach(i => { if (items.length < 8) items.push(one(l, i, Math.min(j, l.sc[i].n - 1))); }); return player(el, { home: home(l.u.ch), items, chip: no(l), t: 'More: ' + l.t, second: false, end: (r, box) => { au.cheer(); win(box, { val: `${r.right}/${r.seen}`, h: `${r.right} of ${r.seen} right`, p: r.wrong.length ? 'The ones you missed come back tomorrow.' : 'All clean. New numbers every time.', b: [after(l.id), ['#/play/' + l.id + '/more/' + Date.now() % 1000, 'Another round'], [home(l.u.ch), 'All lessons']] }); } }); };
const check = (el, u) => player(el, { home: home(u.ch), items: checkList(u), chip: '✓' + u.n, t: `Unit ${u.n} check`, tag: x => esc(x.les.t), end: (r, box) => {
  const p = P(), id = u.id, old = p.chk[id]; p.chk[id] = { t: Date.now(), n: (old?.n || 0) + 1, r: r.right, of: r.seen, best: Math.max(old?.best || 0, r.seen ? r.right / r.seen : 0) }; C.save(); log({ k: 'play', id, ch: u.ch, fin: 1 }); au.cheer(); burst(`UNIT ${u.n} DONE!`); C.flush();
  win(box, { jam: 1, val: `${r.right}/${r.seen}`, h: `${r.right} of ${r.seen} right`, p: r.wrong.length ? `Look again at: ${[...new Set(r.wrong.map(x => x.les.t))].map(t => `<b>${esc(t)}</b>`).join(', ')}.` : 'Everything in this unit is right.', b: [after(id), ['#/play/' + u.id + '/' + Date.now() % 1000, 'Try the check again'], [home(u.ch), 'All lessons']] }); } });
const review = el => {
  const due = shuffle(dueKeys()).slice(0, 10).map(byKey), done = LES.filter(l => P().done[l.id]); const items = due.length ? due : shuffle(done.flatMap(l => runs(l).map(i => one(l, i, l.sc[i].n - 1)))).slice(0, 8);
  if (!items.length) { el.innerHTML = `<section class="stage mid"><div class="win">${meter('think', '?')}<h1 class="pow">Nothing to review yet</h1><p>Finish one lesson. Its questions come back here on later days.</p><div class="row"><a class="btn go" href="#/play/L1">Start lesson 1 ➜</a></div></div></section>`; return null; }
  return player(el, { items, chip: '↻', t: 'Review', review: 1, tag: x => esc(x.les.t), second: false, end: (r, box) => { au.cheer(); const n = dueKeys().length, nx = nextUp(chOf(P().last || 'L1')); win(box, { val: `${r.right}/${r.seen}`, h: `${r.right} of ${r.seen} remembered`, p: 'Right ones come back later and later. Missed ones come back tomorrow.', b: [n ? ['#/play/review/' + Date.now() % 1000, `${n} more to review ➜`, 'go'] : ['#/play' + (nx ? '/' + nx : ''), nx ? `Next: ${esc(nameOf(nx))} ➜` : 'All lessons ➜', 'go'], ['#/play', 'All lessons']] }); } });
};

/* ---------- small pictures for the map: units of 10 around the middle of a 100 box, y up ---------- */
const HUE = { p: '#F0307A', t: '#00A08F', i: '#4B3BFF', o: '#FF7A1A', y: '#FFC91F', k: '#14163A', g: '#8F95B8' };
const glyph = A => { const axes = A[0][0] !== 'x'; const X = x => 50 + x * 10, Y = y => 50 - y * 10, S = (c, w, d) => `fill="none" stroke="${HUE[c] || c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${d ? 'stroke-dasharray="5 7"' : ''}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${axes ? `<path d="M8 50H92M50 8V92" ${S('#14163A44', 3)}/>` : ''}${A.map(([k, ...a]) => { if (k === 'a') { const [x, y, c, ox = 0, oy = 0] = a, t = Math.atan2(-(y - oy), x - ox), h = 13, tip = [X(x), Y(y)], q = s => `${(tip[0] - h * Math.cos(t + s)).toFixed(1)} ${(tip[1] - h * Math.sin(t + s)).toFixed(1)}`, l = `M${X(ox)} ${Y(oy)}L${(tip[0] - 7 * Math.cos(t)).toFixed(1)} ${(tip[1] - 7 * Math.sin(t)).toFixed(1)}`; return `<path d="${l}" ${S('k', 10)}/><path d="${l}" ${S(c, 6)}/><path d="M${tip[0]} ${tip[1]}L${q(0.5)}L${q(-0.5)}Z" fill="${HUE[c]}" stroke="#14163A" stroke-width="2.5" stroke-linejoin="round"/>`; } if (k === 'c') { const [x, y, r, c, f] = a; return `<circle cx="${X(x)}" cy="${Y(y)}" r="${r * 10}" fill="${f ? HUE[f] + '55' : 'none'}" stroke="${HUE[c]}" stroke-width="4"/>`; } if (k === 'l') { const [x1, y1, x2, y2, c, d] = a; return `<path d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}" ${S(c, 4, d)}/>`; } if (k === 'd') { const [x, y, c] = a; return `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${HUE[c]}" stroke="#14163A" stroke-width="3"/>`; } if (k === 'b') { const [x, y, w, h, c, r = 2] = a; return `<rect x="${X(x)}" y="${Y(y + h)}" width="${w * 10}" height="${h * 10}" rx="${r}" fill="${HUE[c] || c}" stroke="#14163A" stroke-width="3"/>`; } if (k === 'p') { const [Q, c, f] = a; return `<path d="M${Q.map(q => `${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join('L')}${f ? 'Z' : ''}" fill="${f ? HUE[c] || c : 'none'}" stroke="${f ? '#14163A' : HUE[c] || c}" stroke-width="${f ? 3 : 5}" stroke-linejoin="round" stroke-linecap="round"/>`; } if (k === 'o') { const [x, y, r, c] = a; return `<circle cx="${X(x)}" cy="${Y(y)}" r="${r * 10}" fill="${HUE[c] || c}" stroke="#14163A" stroke-width="3"/>`; } if (k === 'r') { const [r, a0, a1, c] = a, p = t => `${(50 + r * 10 * Math.cos(t * Math.PI / 180)).toFixed(1)} ${(50 - r * 10 * Math.sin(t * Math.PI / 180)).toFixed(1)}`; return `<path d="M${p(a0)}A${r * 10} ${r * 10} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${p(a1)}" ${S(c, 5)}/>`; } if (k === 't') { const [s, x, y, z, c] = a; return `<text x="${X(x)}" y="${Y(y)}" font-size="${z}" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="${HUE[c]}" stroke="#fff" stroke-width="5" paint-order="stroke">${s}</text>`; } return ''; }).join('')}</svg>`; };

const map = (el, ch) => {
  const p = P(), L1 = LC(ch), nx = nextUp(ch), n = L1.filter(l => p.done[l.id]).length, due = dueKeys().length, start = nx && !n && !p.at[L1[0].id], any = LES.some(l => p.done[l.id]); p.ch = ch; C.save();
  const pickCh = CHS.length < 2 ? '' : `<nav class="chs" aria-label="Chapter">${CHS.map(c => { const d = LC(c).filter(l => p.done[l.id]).length, q = LC(c).length; return `<a class="cht ${c === ch ? 'on' : ''}" href="${home(c)}" ${c === ch ? 'aria-current="page"' : ''}><i>${Array.isArray(ABOUT[c][2]) ? glyph(ABOUT[c][2]) : `<em>${ABOUT[c][2]}</em>`}</i><span><b>${ABOUT[c][0]}</b><small>Chapter ${c} · ${d} of ${q} done</small></span></a>`; }).join('')}</nav>`;
  el.innerHTML = `<section class="page pmap">${pickCh}<header class="phead"><div class="face">${meter(n ? 'cheer' : 'happy', `${n}/${L1.length}`)}</div><div><p class="kick">Play · Chapter ${ch}</p><h1 class="pow">${ABOUT[ch][0]}</h1><p class="lead">${ABOUT[ch][1]}</p><div class="row"><a class="btn go big" href="#/play/${nx || 'review'}">${start ? 'Start' : nx ? 'Go on' : 'Review'}: ${nx ? esc(nameOf(nx)) : 'all lessons'}&nbsp;➜</a>${any ? `<a class="btn" href="#/play/review">Review${due ? ` <b class="cnt">${due}</b>` : ''}</a>` : ''}</div></div></header>${US(ch).map(u => { const c = p.chk[u.id]; return `<section class="un ${u.col}" aria-label="Unit ${u.n}: ${esc(C.plain(u.t))}"><h2><b class="num2">${u.n}</b>${T(u.t)}<small>${T(u.sub)}</small></h2><ol class="path">${u.les.map(l => `<li><a class="node ${p.done[l.id] ? 'ok' : ''} ${nx === l.id ? 'here' : ''}" href="#/play/${l.id}" ${nx === l.id ? 'aria-current="step"' : ''}><span class="disc">${glyph(l.ic)}<i>${p.done[l.id] ? '✓' : no(l)}</i></span><b>${esc(l.t)}</b><small>${p.done[l.id] ? 'Done' : p.at[l.id] ? 'Started' : T(l.line)}</small></a></li>`).join('')}<li><a class="node chk ${c ? 'ok' : ''} ${nx === u.id ? 'here' : ''}" href="#/play/${u.id}"><span class="disc"><em>${c ? Math.round(c.best * 100) + '%' : '★'}</em></span><b>Unit check</b><small>${c ? 'Best score' : 'Mixed questions'}</small></a></li></ol></section>`; }).join('')}</section>`;
  const h = $('.node.here', el); if (n && h && !P().seenMap) requestAnimationFrame(() => h.scrollIntoView({ block: 'center' })); return null;
};

V.play = (el, a, b) => {
  if (!a) return map(el, CHS.includes(P().ch) ? P().ch : CHS[0]); if (a === 'review') return review(el); if (CHS.includes(+a)) return map(el, +a);
  if (UN[a]) return check(el, UN[a]);
  const l = BY[a]; if (!l) { location.replace('#/play'); return null; } return b === 'more' ? more(el, l) : lesson(el, l, b);
};
/* ---------- for the teacher page ---------- */
const ask = q => T(String(q || '').split('$').map((x, i) => x.replace(/@\d/g, i % 2 ? '\\square ' : ' $\\square$ ')).join('$'), { nofig: 1 }), say = w => typeof w === 'string' && w ? `<small>${T(w)}</small>` : '';
const keyRow = sc => { const q = `${sc.gv && !String(sc.q).includes(sc.gv) ? T(sc.gv) + ' ' : ''}${sc.q ? ask(sc.q) : ''}${sc.m ? ' ' + T(sc.m) : ''}${sc.k === 'num' || sc.k === 'build' ? ' ' + ask(sc.f) : ''}`;
  if (sc.k === 'rule') return `<li><div>The rule: ${T(sc.h1)}</div><b>${sc.r.map(r => T(r)).join(' &nbsp; ')}</b>${say(sc.t)}</li>`; if (sc.k === 'see') return '';
  if (sc.k === 'one') { const m = BANK.MQ[sc.id]; return `<li><div>One-mark from the book: ${T(m.q)}</div><b>${T(m.o[m.a])}</b>${say(m.w)}</li>`; } if (sc.k === 'write') { const p = BANK.PB[sc.id]; return `<li><div>Written question, ${p.m} marks: ${T(p.q)}</div><small>The full answer is in the list of written questions below.</small></li>`; }
  if (sc.k === 'steps') return `<li><div>${q}</div><ol>${sc.l.map(x => `<li>${x.q ? ask(x.q) + ' ' : ''}<b>${T(x.a)}</b> ${say(x.w)}</li>`).join('')}</ol></li>`;
  if (sc.k === 'lab') return `<li>${sc.g.map((g, i) => { const h = typeof g.sol === 'object' && g.sol.h && g.sol.h[0] ? `One answer: ${g.sol.h.map((z, j) => z && (sc.h[j].on ? `${PK.D.n(Math.round(PK.Z.abs(z) * 100) / 100)} long at ${PK.D.n(Math.round(PK.Z.deg(z)))}°` : T('$' + PK.zx(z) + '$'))).filter(Boolean).join(' and ')}` : g.sol && g.sol.v ? 'One answer: ' + Object.entries(g.sol.v).map(([k, v]) => T(`$${k === 't' ? '\\theta' : k}=${PK.nx(v)}$`)).join(', ') : ''; return `<${i ? 'p' : 'div'}>${T(g.q)}</${i ? 'p' : 'div'}><b>${h}</b>${say(g.w)}`; }).join('')}</li>`;
  return `<li><div>${q}</div><b>${ask(PK.answer(sc))}</b>${say(sc.w)}</li>`; };
const key = l => `<ol class="keyl pkey">${l.sc.map(r => r.k === 'run' ? `<li class="kr"><div>Practice. The numbers change every time. Examples:</div><ol>${Array.from({ length: r.n }, (_, j) => keyRow(r.mk(j, r.n))).join('')}</ol></li>` : keyRow(r)).join('')}</ol>`;
const answers = ch => !CHS.includes(ch) ? '' : `<h3>Play lessons</h3>${LC(ch).map(l => `<details class="mkq"><summary><b class="no">${no(l)}</b><span class="qt">${esc(l.t)}</span><b class="g">${list(l).length}</b></summary>${key(l)}</details>`).join('')}`;
const report = L => CHS.map(ch => reportCh(L, ch)).join('');
const reportCh = (L, ch) => { const R = L.filter(l => l.k === 'play' && l.c && !l.pre && BY[l.id] && BY[l.id].u.ch === ch), p = P(); if (!R.length) return ''; const pc = a => a.length ? Math.round(a.filter(l => l.ok).length / a.length * 100) : null, by = LC(ch).map(l => [l, pc(R.filter(r => r.id === l.id))]);
  const low = by.filter(([, v]) => v !== null && v < 80).sort((a, b) => a[1] - b[1]).slice(0, 4);
  return `<h2>Play lessons, chapter ${ch}</h2>${low.length ? `<p class="bubble wide">Go over again: ${low.map(([l, v]) => `<b>${no(l)}. ${esc(l.t)}</b> (${v}% right)`).join(', ')}.</p>` : ''}<div class="tablewrap"><table class="tbl"><thead><tr><th>Unit</th><th>Lessons done</th><th>Right first time</th><th>Unit check, best</th><th>Waiting for review</th></tr></thead><tbody>${US(ch).map(u => { const v = pc(R.filter(r => u.les.some(l => l.id === r.id))), c = p.chk[u.id]; return `<tr><th scope="row">${u.n}. ${T(u.t)}</th><td>${u.les.filter(l => p.done[l.id]).length}/${u.les.length}</td><td>${v === null ? '–' : v + '%'}</td><td>${c ? Math.round(c.best * 100) + '%' : '–'}</td><td>${dueKeys().filter(k => u.les.some(l => l.id === k.split('/')[0])).length || '–'}</td></tr>`; }).join('')}</tbody></table></div>`; };
const label = l => l.fin ? `Finished play lesson: ${nameOf(l.id)}` : `Play: ${nameOf(l.id)}`;
window.PLAYKIT = { CHS, LC, OC, UN, answers, report, label, ask, LES, BY, ORDER, list, checkList, nameOf, no, runs, one, P, dueKeys, answer: PK.answer, rode: () => LES.filter(l => P().done[l.id]).length };
})();
