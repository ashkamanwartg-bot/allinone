/* Secret Post: the desk, the keys, the dice grid and the code wheel. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = K.INK, A = K.audio, el = K.el, ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', VOW = 'AEIOU';
  /* 14 secret symbols, 48 by 48. Each has its own shape and its own colour */
  const SY = ['<circle cx="24" cy="24" r="17" fill="#FFC94D"/><circle cx="24" cy="24" r="5" fill="#231B3B"/>', '<path d="M31 6C14 8 8 28 20 38c7 6 16 4 21-3-13 1-21-17-10-29Z" fill="#8E7BEF"/>', '<path d="M28 4 9 27h12l-3 17 20-25H26Z" fill="#F2664B"/>', '<path d="M5 18q9.5-13 19 0t19 0M5 33q9.5-13 19 0t19 0" fill="none" stroke-width="6"/>', '<path d="M18 5h12v13h13v12H30v13H18V30H5V18h13Z" fill="#3DBE8B"/>', '<path d="M24 6 43 40H5Z" fill="#4AA8F0"/>', '<rect x="8" y="8" width="32" height="32" fill="#FF9DB5"/><path d="m8 8 32 32"/>',
    '<path d="M24 26c-3-4 4-8 7-3 5 8-6 15-13 9-9-8-2-22 9-21 15 1 19 17 11 27" fill="none" stroke-width="5"/>', '<path d="M24 4c10 14 14 19 14 26a14 14 0 0 1-28 0c0-7 4-12 14-26Z" fill="#35BFD0"/>', '<path d="M4 24Q24 3 44 24 24 45 4 24Z" fill="#fff"/><circle cx="24" cy="24" r="7" fill="#3DBE8B"/>', '<path d="M17 6v36M31 6v36M6 17h36M6 31h36" fill="none" stroke-width="5"/>', '<path d="M24 42C-6 22 12 0 24 14 36 0 54 22 24 42Z" fill="#E8456B"/>', '<path d="M24 4 40 24 24 44 8 24Z" fill="#C9D94A"/><path d="M8 24h32"/>', '<path d="M8 8v16a16 16 0 0 0 32 0V8H28v16a4 4 0 0 1-8 0V8Z" fill="#F29A3A"/>'];
  K.symPath = i => `<g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${SY[i]}</g>`;
  K.sym = i => `<svg viewBox="0 0 48 48" class="sy" aria-hidden="true">${K.symPath(i)}</svg>`;
  const NAMES = ['sun dot', 'moon', 'bolt', 'waves', 'plus', 'triangle', 'square', 'swirl', 'drop', 'eye', 'fence', 'heart', 'diamond', 'magnet'];
  const cls = c => VOW.includes(c) ? 'vow' : 'con';

  /* ---------- the code wheel ---------- */
  function wheel(host, o = {}) {
    const S = 360 / 26, at = (i, r) => { const a = (i * S - 90) * Math.PI / 180; return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r]; };
    const ring = (r, size, c) => [...ABC].map((l, i) => { const [x, y] = at(i, r); return `<text data-l="${l}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" class="${c}" ${c === 'inn' ? `transform="rotate(0)"` : ''}>${l}</text>`; }).join('');
    const box = el(`<div class="wheelbox"><button class="btn round wm" aria-label="Turn back one step">${K.icon.minus}</button><svg class="wheel" viewBox="0 0 400 400" role="img" aria-label="Code wheel"><circle cx="200" cy="200" r="196" fill="#F2A33A" stroke="${INK}" stroke-width="6"/>${Array.from({ length: 26 }, (_, i) => { const a = (i + .5) * S, p = (r) => { const t = (a - 90) * Math.PI / 180; return `${(200 + Math.cos(t) * r).toFixed(1)} ${(200 + Math.sin(t) * r).toFixed(1)}`; }; return `<path d="M${p(158)}L${p(196)}" stroke="${INK}" stroke-width="2.5" opacity=".5"/>`; }).join('')}${ring(177, 29, 'out')}
      <g class="disc2"><circle cx="200" cy="200" r="157" fill="#FFFBF1" stroke="${INK}" stroke-width="6"/><circle cx="200" cy="200" r="112" fill="#FFE9BF" stroke="${INK}" stroke-width="3"/><g class="spokes"></g></g><g class="inner"></g><circle cx="200" cy="200" r="52" fill="#F2664B" stroke="${INK}" stroke-width="6"/><text x="200" y="203" class="num" font-size="60">0</text></svg><button class="btn round wp" aria-label="Turn on one step">${K.icon.plus}</button></div>`);
    host.append(box); const svg = box.querySelector('svg'), inner = box.querySelector('.inner'), disc = box.querySelector('.spokes'), num = box.querySelector('.num'); let k = 0, ang = 0;
    inner.innerHTML = ring(134, 27, 'inn'); disc.innerHTML = Array.from({ length: 13 }, (_, i) => `<path d="M200 200L${at(i * 2, 108).map(v => v.toFixed(1)).join(' ')}" stroke="${INK}" stroke-width="3" opacity=".18"/>`).join('');
    const put = a => { ang = a; inner.querySelectorAll('text').forEach((t, i) => { const q = (i * S + a - 90) * Math.PI / 180; t.setAttribute('x', (200 + Math.cos(q) * 134).toFixed(1)); t.setAttribute('y', (200 + Math.sin(q) * 134).toFixed(1)); }); disc.setAttribute('transform', `rotate(${a} 200 200)`); };
    const show = () => { num.textContent = k; if (o.onTurn) o.onTurn(k); };
    let running = 0; async function turn(d, quiet) { const nk = (k + d + 26) % 26, my = ++running, a0 = ang, a1 = Math.round(ang / S) * S + d * S; k = nk; if (!quiet) { A.note(k % 10, .6); A.tick(); } show(); await K.tween(200, t => { if (my === running) put(a0 + (a1 - a0) * t); }, 'back'); if (my === running) put(k * S); }
    box.querySelector('.wm').onclick = () => { if (o.can()) turn(-1); }; box.querySelector('.wp').onclick = () => { if (o.can()) turn(1); };
    const angle = e => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
    svg.addEventListener('pointerdown', e => { if (!o.can()) return; e.preventDefault(); let last = angle(e), sum = ang; running++; const mv = ev => { let d = angle(ev) - last; if (d > 180) d -= 360; if (d < -180) d += 360; last += d; sum += d; put(sum); const nk = ((Math.round(sum / S) % 26) + 26) % 26; if (nk !== k) { k = nk; A.note(k % 10, .5); show(); } }; const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); put(k * S); if (o.done) o.done(); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
    return { box, get k() { return k; }, turn, plus: box.querySelector('.wp'), minus: box.querySelector('.wm'), set(n) { k = n; put(n * S); show(); }, lit(code, plain) { box.querySelectorAll('text.lit').forEach(t => t.classList.remove('lit')); if (code) box.querySelector(`.out[data-l="${code}"]`).classList.add('lit'); if (plain) box.querySelector(`.inn[data-l="${plain}"]`).classList.add('lit'); } };
  }

  /* what stands for a letter, drawn on a card */
  function face(p, i) {
    const c = p.word[i]; if (p.kind === 'grid') return `<span class="two">${K.die(p.dice[i][0], '#F2584B', '#fff')}${K.die(p.dice[i][1], '#2F7DE1', '#fff')}</span>`;
    if (p.kind === 'wheel') return `<b class="big">${p.code[i]}</b>`; if (p.kind === 'write') return `<b class="big">${c}</b>`; return K.sym(p.key[c]);
  }

  function mount(p, c) {
    const st = c.stage, W = [...p.word], n = W.length, fill = Array(n).fill(null), write = p.kind === 'write', goal = write && p.how === 'wheel' ? [...p.code] : W, wheely = p.kind === 'wheel' || (write && p.how === 'wheel'); let cur = 0, wh = null;
    st.innerHTML = `<div class="desk k-${p.kind} ${wheely ? 'k-wheel' : ''}"><div class="msg" style="--n:${n}">${W.map((_, i) => `<button class="mcard" data-i="${i}"><span class="face ${wheely && !write ? 'orange' : write ? 'white' : ''}">${face(p, i)}</span><span class="hole ${write && wheely ? 'orange' : ''}"></span></button>`).join('')}</div><div class="ref"></div></div>`;
    const ref = st.querySelector('.ref'), cards = [...st.querySelectorAll('.mcard')], holes = cards.map(x => x.querySelector('.hole'));
    if (p.kind === 'pick') return pick(p, c, cards, holes, ref);
    const can = () => !c.busy && !c.over, keyed = p.key && p.kind !== 'crack';
    if (keyed) { const ks = Object.keys(p.key); const order = K.rng('k' + p.word).shuffle(ks); ref.innerHTML = `<div class="keyset" style="--k:${Math.ceil(order.length / 2)}">${order.map(x => `<button class="ccard" data-l="${x}" aria-label="${NAMES[p.key[x]]} is ${x}"><i>${K.sym(p.key[x])}</i><b class="${cls(x)}">${x}</b></button>`).join('')}</div>`; }
    if (p.kind === 'crack') ref.innerHTML = `<div class="known">${p.known.map(w => `<div class="kw">${[...w].map(x => `<span class="ccard" data-l="${x}"><i>${K.sym(p.key[x])}</i><b class="${cls(x)}">${x}</b></span>`).join('')}${K.pic(w)}</div>`).join('')}</div>`;
    if (p.kind === 'grid') { const g = p.grid.length; ref.innerHTML = `<div class="dgrid" style="--g:${g}"><span></span>${Array.from({ length: g }, (_, x) => `<span class="hd" data-x="${x + 1}">${K.die(x + 1, '#2F7DE1', '#fff')}</span>`).join('')}${p.grid.map((row, y) => `<span class="hd" data-y="${y + 1}">${K.die(y + 1, '#F2584B', '#fff')}</span>${row.map((x, j) => `<button class="gc" data-l="${x}" data-y="${y + 1}" data-x="${j + 1}">${x}</button>`).join('')}`).join('')}</div>`; }
    if (wheely) wh = wheel(ref, { can, onTurn: () => { if (wh) { glow(); c.changed(); } } });
    ref.querySelectorAll('button[data-l]').forEach(b => { b.onclick = () => { if (can()) put(b.dataset.l); }; });
    /* the tiles to answer with: letters, or symbols when writing with a picture key */
    const T = write && !wheely ? K.rng('t' + p.word).shuffle(Object.keys(p.key)) : p.tiles || K.rng('t' + p.word).shuffle(p.kind === 'grid' ? [...new Set(W)].concat(p.grid.flat().filter(x => !W.includes(x)).slice(0, 5)) : Object.keys(p.key));
    c.panel.innerHTML = `<div class="keys" style="--c:${T.length > 9 ? 5 : T.length > 4 ? 4 : 3}">${T.map(x => `<button class="tile ${write && !wheely ? 'symb' : cls(x)}" data-l="${x}" aria-label="${write && !wheely ? NAMES[p.key[x]] : x}">${write && !wheely ? K.sym(p.key[x]) : x}</button>`).join('')}</div><button class="btn undo">${K.icon.undo} Undo</button>`;
    const tile = l => c.panel.querySelector(`.tile[data-l="${l}"]`), undo = c.panel.querySelector('.undo');
    c.panel.querySelectorAll('.tile').forEach(b => K.drag(b, { can, tap: () => put(b.dataset.l), drop: (x, y) => { const i = cards.findIndex(q => K.over(x, y, q, 8)); if (i >= 0) { cur = i; put(b.dataset.l); } } }));
    undo.onclick = () => { if (!can()) return; let i = -1; fill.forEach((v, k) => { if (v && !holes[k].classList.contains('good')) i = k; }); if (i >= 0) { fill[i] = null; cur = i; A.pop(0); draw(); } };
    cards.forEach((b, i) => { b.onclick = () => { if (!can() || holes[i].classList.contains('good')) return; if (fill[i]) { fill[i] = null; A.pop(0); } cur = i; draw(); }; });
    const shown = l => write && !wheely ? K.sym(p.key[l]) : `<b class="${cls(l)}">${l}</b>`;
    function glow() { ref.querySelectorAll('.lit').forEach(x => x.classList.remove('lit')); if (wh) { const help = (p.i < 2 && p.m === 3) || c.glowing; wh.lit(help && !write ? p.code[cur] : null, help && write ? W[cur] : null); } }
    function draw(silent) { cards.forEach((b, i) => { b.classList.toggle('cur', i === cur && !c.over); holes[i].innerHTML = fill[i] ? shown(fill[i]) : ''; b.setAttribute('aria-label', `Letter ${i + 1}${fill[i] ? ': ' + (write && !wheely ? NAMES[p.key[fill[i]]] : fill[i]) : ', empty'}`); }); c.ready(fill.every(Boolean)); glow(); if (!silent) c.changed(); }
    function put(l) { if (fill[cur] && fill.some(v => !v)) cur = fill.indexOf(null); if (holes[cur].classList.contains('good')) return; fill[cur] = l; A.note(1 + cur * 1); A.snap(); K.pop(holes[cur], 'plop', 300); if (!write || wheely) A.speak(l, false); const nx = fill.findIndex((v, i) => !v && i > cur), any = fill.indexOf(null); cur = nx >= 0 ? nx : any >= 0 ? any : cur; draw(); }
    function reward() { const pic = el(`<div class="reveal"><div>${write ? `<svg viewBox="0 6 64 52">${K.envelope('#fff')}</svg>` : K.pic(p.word)}</div><b>${write ? 'TOP SECRET' : p.word}</b></div>`); st.append(pic); A.whoosh(); }
    async function go() {
      c.lock(true); let good = 0; for (let i = 0; i < n; i++) { const ok = fill[i] === goal[i]; await K.wait(130); if (!c.alive) return; if (ok) { good++; holes[i].classList.add('good'); A.note(2 + i, .7); } else { holes[i].classList.add('bad'); A.tick(); } }
      if (good === n) { await K.wait(250); if (!c.alive) return; cur = -1; draw(true); reward(); c.win(); return; }
      const typed = fill.join(''), swap = p.kind === 'grid' && fill.some((l, i) => l !== goal[i] && (p.grid[p.dice[i][1] - 1] || [])[p.dice[i][0] - 1] === l), copied = wheely && typed === (write ? p.word : p.code), back = wheely && fill.some((l, i) => l !== goal[i] && K.apps.app2.shiftBy(write ? W[i] : p.code[i], write ? -p.shift : p.shift) === l);
      await K.wait(450); if (!c.alive) return; fill.forEach((l, i) => { holes[i].classList.remove('bad'); if (l !== goal[i]) fill[i] = null; }); cur = fill.indexOf(null); draw(true);
      c.miss({ msg: swap ? 'Red goes down. Blue goes across.' : copied ? 'That is still the code. Use the wheel.' : back ? (write ? 'Start inside. Read outside.' : 'Start outside. Read inside.') : good ? `${good} ${good === 1 ? 'is' : 'are'} right! Look at the rest.` : wheely ? 'Check the number in the middle.' : 'Look at the first one again.', tag: swap ? 'Swapped row and column' : copied ? 'Copied the code letters' : back ? 'Read the wheel the wrong way' : 'Matched the wrong symbol or letter', ans: typed });
    }
    const wrongAt = () => { const i = fill.findIndex((l, k) => l !== goal[k]); return i; };
    function showRef(i) { if (keyed || p.kind === 'crack') ref.querySelectorAll(`[data-l="${W[i]}"]`).forEach(x => x.classList.add('lit')); if (p.kind === 'grid') { ref.querySelectorAll(`[data-y="${p.dice[i][0]}"],.hd[data-x="${p.dice[i][1]}"]`).forEach(x => x.classList.add('lit')); } if (wh) wh.lit(write ? goal[i] : p.code[i], W[i]); }
    draw(true); if (wh) wh.set(0);
    async function spin(to) { while (wh.k !== to && c.alive) { const d = (to - wh.k + 26) % 26; await wh.turn(d <= 13 ? 1 : -1); await K.wait(110); } }
    return {
      goLabel: 'Check', go, reset() { fill.fill(null); holes.forEach(h => h.classList.remove('good', 'bad')); cur = 0; c.glowing = false; if (wh) wh.set(0); draw(true); },
      point() { const i = wrongAt(); if (wh && wh.k !== p.shift) return wh.plus; return i < 0 ? 'go' : fill[i] ? undo : tile(goal[i]); },
      hint(lv) {
        let i = wrongAt(); if (i < 0) return 'Tap Check!'; if (fill[i]) { fill[i] = null; } cur = i; c.glowing = true; draw(true);
        if (wh && lv === 1) { if (p.lost) return `Turn until ${W[0]} is under ${p.code[0]}.`; return `Turn until the middle says ${p.shift}.`; }
        if (lv === 1) { if (p.kind === 'grid') { ref.querySelectorAll(`.gc[data-y="${p.dice[i][0]}"],.hd[data-y="${p.dice[i][0]}"]`).forEach(x => x.classList.add('lit')); return 'It is in this row. Now use the blue die.'; } holes[i].classList.add('ask'); setTimeout(() => holes[i].classList.remove('ask'), 1800); return p.kind === 'crack' ? 'Find this same symbol in a word you know.' : write ? 'Find this letter in the key.' : 'Find this symbol in the key.'; }
        showRef(i); return write ? 'Here it is. Use the glowing one.' : p.kind === 'grid' ? 'The two lines meet at the letter.' : 'Here it is. Read the letter.';
      },
      async solve() { this.reset(); if (wh) { await spin(p.shift); await K.wait(300); } for (let i = 0; i < n && c.alive; i++) { cur = i; draw(true); showRef(i); await K.wait(620); if (!c.alive) return; put2(i); await K.wait(320); } },
      key(e) { const l = e.key.toUpperCase(); if (write && !wheely) return; if (l.length === 1 && tile(l)) { put(l); K.pop(tile(l), 'down', 140); } else if (e.key === 'Backspace') undo.click(); },
      async auto() { this.reset(); if (wh) wh.set(p.shift); for (const l of goal) tile(l).click(); K.$('#go').click(); },
      wrong() { this.reset(); const other = T.find(x => x !== goal[0]); [...goal].forEach((l, i) => tile(i ? l : other).click()); K.$('#go').click(); return true; }
    };
    function put2(i) { fill[i] = goal[i]; A.note(1 + i); holes[i].innerHTML = shown(goal[i]); K.pop(holes[i], 'plop', 300); }
  }

  /* no key at all: match the shape of the word */
  function pick(p, c, cards, holes, ref) {
    const code = [...p.word].map(x => p.key[x]), HUES = ['#FFC94D', '#8AD6F2', '#FFA9C6'];
    ref.innerHTML = `<div class="shapes">${p.options.map(w => `<button class="opt" data-w="${w}"><span class="blocks">${[...w].map(x => `<b>${x}</b>`).join('')}</span></button>`).join('')}</div>`; c.panel.innerHTML = `<div class="tip">${K.sym(code[0])}<p>The same symbol is always the same letter.</p></div>`; const opts = [...ref.querySelectorAll('.opt')], find = w => opts.find(o => o.dataset.w === w);
    const paint = (nodes, w) => { const seen = {}; let h = 0; [...w].forEach((x, i) => { const all = [...w].filter(y => y === x).length; if (all > 1) { if (seen[x] === undefined) seen[x] = h++; nodes[i].style.background = HUES[seen[x]]; } }); };
    async function guess(w) {
      if (c.busy || c.over) return; c.lock(true); A.snap(); const b = find(w).querySelectorAll('b'); holes.forEach((h, i) => { h.innerHTML = `<b>${w[i]}</b>`; }); await K.wait(300); if (!c.alive) return; paint(cards.map(x => x.querySelector('.face')), p.word); paint(b, w); await K.wait(700); if (!c.alive) return;
      if (w === p.word) { holes.forEach(h => h.classList.add('good')); const r = el(`<div class="reveal"><div>${K.pic(w)}</div><b>${w}</b></div>`); c.stage.append(r); c.win(); return; }
      holes.forEach(h => { h.innerHTML = ''; }); c.miss({ msg: 'The twins are in different places. Look again.', tag: 'Did not match the repeated symbols', ans: w });
    }
    opts.forEach(o => { o.onclick = () => guess(o.dataset.w); });
    return { goLabel: null, noReset: true, reset() { opts.forEach(o => o.querySelectorAll('b').forEach(b => { b.style.background = ''; })); cards.forEach(x => { x.querySelector('.face').style.background = ''; }); holes.forEach(h => { h.innerHTML = ''; }); }, point: () => find(p.word), hint(n) { paint(cards.map(x => x.querySelector('.face')), p.word); if (n === 2) opts.forEach(o => paint(o.querySelectorAll('b'), o.dataset.w)); return n === 1 ? 'These symbols are twins. Find twin letters.' : 'Now the twin letters glow too.'; }, async solve() { this.hint(2); await K.wait(900); if (!c.alive) return; find(p.word).classList.add('lit'); holes.forEach((h, i) => { h.innerHTML = `<b>${p.word[i]}</b>`; }); await K.wait(1300); find(p.word).classList.remove('lit'); }, async auto() { find(p.word).click(); }, wrong() { opts.find(o => o.dataset.w !== p.word).click(); return true; } };
  }

  /* write a real secret message for a friend */
  function sandbox(host, c) {
    let text = 'HI', mode = 'sym', seed = 1, shift = 3, hide = false; host.innerHTML = `<div class="mk2"><div class="paper"><div class="line"></div><p class="mksay">Write a message. Copy it on paper. Give the key to a friend!</p></div><div class="mk2side"><div class="row tabs"><button class="btn" data-m="sym">Pictures</button><button class="btn" data-m="wheel">Wheel</button><button class="btn" data-n aria-label="New key">${K.icon.again}</button><button class="btn" data-h>Hide answer</button></div><div class="kb">${[...ABC].map(l => `<button class="tile ${cls(l)}" data-l="${l}">${l}</button>`).join('')}<button class="tile wide" data-l=" " aria-label="Space">␣</button><button class="tile wide" data-b aria-label="Delete">${K.icon.undo}</button></div></div></div>`;
    const line = host.querySelector('.line'), say = host.querySelector('.mksay'); const FULL = [...ABC];
    /* 26 letters from 13 symbols: the second half of the alphabet wears a hat */
    const code = l => { const o = K.rng('mine' + seed).shuffle(FULL), i = o.indexOf(l); return `<span class="hatted ${i >= 13 ? 'hat' : ''}">${K.sym(i % 13)}</span>`; };
    function draw() { host.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('warm', b.dataset.m === mode)); host.querySelector('[data-h]').textContent = hide ? 'Show answer' : 'Hide answer'; line.innerHTML = [...text].map(l => l === ' ' ? '<span class="gap"></span>' : `<span class="ccard"><i>${mode === 'sym' ? code(l) : `<b class="big">${K.apps.app2.shiftBy(l, shift)}</b>`}</i>${hide ? '<b>?</b>' : `<b class="${cls(l)}">${l}</b>`}</span>`).join('') || '<p>Tap some letters.</p>'; line.style.setProperty('--n', Math.max(4, text.length > 10 ? Math.ceil(text.length / 2) : text.length)); say.textContent = mode === 'wheel' ? `Wheel number: ${shift}. Tell only your friend!` : 'Copy it on paper. Give the key to a friend!'; }
    const type = l => { if (text.length < 16) { text += l; A.note(ABC.indexOf(l) % 10); A.snap(); if (l !== ' ') A.speak(l, false); draw(); } }, del = () => { text = text.slice(0, -1); A.pop(0); draw(); };
    host.querySelectorAll('[data-l]').forEach(b => { b.onclick = () => type(b.dataset.l); }); host.querySelector('[data-b]').onclick = del; host.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => { mode = b.dataset.m; A.tick(); draw(); }; }); host.querySelector('[data-n]').onclick = () => { seed++; shift = shift % 9 + 1; A.whoosh(); draw(); }; host.querySelector('[data-h]').onclick = () => { hide = !hide; A.tick(); draw(); };
    draw(); return { key(e) { const l = e.key.toUpperCase(); if (/^[A-Z]$/.test(l)) type(l); else if (e.key === ' ') { e.preventDefault(); type(' '); } else if (e.key === 'Backspace') del(); } };
  }

  function cover() {
    const s = (i, x, y, w, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${w / 48})">${K.symPath(i)}</g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><radialGradient id="lampg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#FFE9A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient><pattern id="tone2" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4" fill="#0B3B3A"/></pattern></defs>
      <rect y="-1200" width="1600" height="2100" fill="#14605C"/><path d="M0 0h1600v220L0 470Z" fill="url(#tone2)" opacity=".7"/><path d="M1330 90 760 900h1060Z" fill="url(#lampg)"/>
      <g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M1330-1200v1280" stroke-width="12"/><path d="M1200 170c0-70 60-104 130-104s130 34 130 104Z" fill="#FFC94D"/><path d="M-20 730h1660v200H-20Z" fill="#B5653A"/><path d="M-20 730h1660v34H-20Z" fill="#D98A54"/>
      <g transform="translate(880 590) rotate(-7)"><path d="M0 0h330v190H0Z" fill="#FFF8E4"/></g><g transform="translate(1450 640) rotate(6)"><path d="M0 0h220v150H0Z" fill="#FFF8E4"/></g></g>
      ${s(2, 912, 624, 80, -7)}${s(5, 1010, 612, 80, -7)}${s(9, 1108, 600, 80, -7)}${s(11, 1480, 672, 70, 6)}${s(0, 830, 330, 92, 14)}${s(7, 1000, 200, 80, -12)}${s(12, 1500, 330, 84, 16)}
      ${K.coo({ hat: 'detective', mood: 'think', at: 'x="1140" y="300" width="360" height="432"' })}
      <g transform="translate(1095 540) rotate(-18)" stroke="${INK}" stroke-width="9"><path d="M60 118v110" stroke-width="30" stroke-linecap="round"/><path d="M60 118v110" stroke="#8A5A33" stroke-width="14" stroke-linecap="round"/><circle cx="60" cy="58" r="60" fill="#CFF3F7" fill-opacity=".72"/><path d="M28 44q10-22 30-24" fill="none" stroke="#fff" stroke-linecap="round"/></g></svg>`;
  }
  K.scenes.app2 = { mount, sandbox, cover, slow: false, wheel };
})(window);
