/* Hunch core: seeded random numbers, hotel guests ("Blips"), rules, the learning model, and every drawing.
   No page access here, so the same file runs in the browser and in the Node tests. */
(function (root) {
  const H = root.H = root.H || {};
  const INK = '#1C1B33';

  /* ---------- random numbers that repeat for the same seed ---------- */
  H.rng = seed => {
    let a = seed >>> 0;
    const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = list => list[Math.floor(f() * list.length)];
    f.shuffle = list => { const b = list.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    f.sample = (list, n) => f.shuffle(list).slice(0, n);
    return f;
  };
  H.until = (make, good, tries = 6000) => { for (let i = 0; i < tries; i++) { const v = make(); if (good(v)) return v; } throw Error('no version of this question fits'); };
  H.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  H.plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  H.plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');

  /* ---------- guests ---------- */
  H.COLOURS = { coral: '#FF6B5E', teal: '#2CC4B2', yellow: '#FFCB3D', blue: '#5B9BFF' };
  H.RANGE = { eyes: [1, 4], horns: [0, 5], spots: [0, 6], tail: [0, 1] };
  H.NUMS = ['eyes', 'horns', 'spots', 'tail'];
  H.FEATURES = ['eyes', 'horns', 'spots', 'tail', 'shape', 'colour'];
  H.guest = (R, fix) => Object.assign({ eyes: R.int(1, 4), horns: R.int(0, 5), spots: R.int(0, 6), tail: R.int(0, 1), shape: R.pick(['round', 'blocky']), colour: R.pick(Object.keys(H.COLOURS)) }, fix || {});
  H.guests = (R, n, fix) => Array.from({ length: n }, (_, i) => H.guest(R, typeof fix === 'function' ? fix(i) : fix));
  H.same = (a, b) => H.FEATURES.every(f => a[f] === b[f]);
  H.distinct = list => list.every((g, i) => list.every((h, j) => i >= j || !H.same(g, h)));
  H.tell = g => `${g.colour} ${g.shape} guest, ${H.plural(g.eyes, 'eye')}, ${H.plural(g.horns, 'horn')}, ${H.plural(g.spots, 'spot')}, ${g.tail ? 'a tail' : 'no tail'}`;
  H.vector = g => H.NUMS.map(f => g[f]);
  H.gap = (a, b) => H.NUMS.reduce((s, f) => s + Math.abs(a[f] - b[f]), 0);

  /* ---------- rules: {f, min} for counts, {f, is} for kinds ---------- */
  H.fits = (g, r) => r.min !== undefined ? g[r.f] >= r.min : g[r.f] === r.is;
  H.ruleText = r => r.min !== undefined ? `has ${r.min === H.RANGE[r.f][1] ? r.min : r.min + ' or more'} ${r.min === 1 && H.RANGE[r.f][1] === 1 ? r.f.slice(0, -1) : r.f}` : r.f === 'tail' ? (r.is ? 'has a tail' : 'has no tail') : `is ${r.is}`;
  H.ask = r => r.min !== undefined ? `${r.min}${r.min === H.RANGE[r.f][1] ? '' : ' or more'} ${r.f}?` : r.f === 'tail' ? 'Has a tail?' : `Is it ${r.is}?`;
  H.RULES = [];
  for (const [f, lo, hi] of [['eyes', 2, 4], ['horns', 1, 5], ['spots', 1, 6]]) for (let m = lo; m <= hi; m++) H.RULES.push({ f, min: m });
  H.RULES.push({ f: 'tail', is: 1 }, { f: 'tail', is: 0 }, { f: 'shape', is: 'round' }, { f: 'shape', is: 'blocky' });
  for (const c of Object.keys(H.COLOURS)) H.RULES.push({ f: 'colour', is: c });
  H.splits = (r, yes, no) => yes.every(g => H.fits(g, r)) && no.every(g => !H.fits(g, r));
  /* every simple rule that agrees with the examples, as functions guest -> true (Cave) / false (Tree) */
  H.agreeing = (cave, tree) => H.RULES.flatMap(r => [H.splits(r, cave, tree) ? g => H.fits(g, r) : 0, H.splits(r, tree, cave) ? g => !H.fits(g, r) : 0].filter(Boolean));

  /* a tree of questions: {q: rule, yes: branch, no: branch}; a branch is 'cave', 'tree' or another question */
  H.walk = (t, g, path = []) => typeof t === 'string' ? { bed: t, path } : H.walk(H.fits(g, t.q) ? t.yes : t.no, g, path.concat({ q: t.q, yes: H.fits(g, t.q) }));
  H.BED = { cave: 'Cave', tree: 'Tree' };
  H.other = b => b === 'cave' ? 'tree' : 'cave';

  /* ---------- the learning model: look at the k most similar examples and let them vote ---------- */
  H.dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  H.nearest = (pts, p, k) => pts.map(q => ({ q, d: H.dist(p, q) })).sort((a, b) => a.d - b.d).slice(0, k);
  H.vote = (pts, p, k) => { const n = H.nearest(pts, p, k), cave = n.filter(o => o.q.bed === 'cave').length; return { near: n.map(o => o.q), cave, tree: n.length - cave, bed: cave * 2 > n.length ? 'cave' : 'tree', sure: n.length ? Math.max(cave, n.length - cave) / n.length : 0 }; };
  /* is it clear by eye which k are nearest? */
  H.clear = (pts, p, k, gap = .45) => { const d = pts.map(q => H.dist(p, q)).sort((a, b) => a - b); return d[0] > .7 && (d.length <= k || d[k] - d[k - 1] >= gap); };

  /* ---------- drawing a guest from its own data ---------- */
  H.draw = (g, o = {}) => {
    const c = H.COLOURS[g.colour], round = g.shape === 'round', line = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
    let s = '';
    if (g.tail) s += `<path d="M150 172q46 6 38-40q-4-20-18-12" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M150 172q46 6 38-40q-4-20-18-12" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < g.horns; i++) {
      const t = g.horns === 1 ? 0 : i / (g.horns - 1) * 2 - 1, spread = Math.min(1, .3 + g.horns * .15);
      const a = round ? t * 58 * spread : t * 8, x = round ? 100 + 64 * Math.sin(a * Math.PI / 180) : 100 + t * 52 * spread, y = round ? 134 - 70 * Math.cos(a * Math.PI / 180) : 66;
      s += `<path d="M-11 8Q-7-20 0-34Q7-20 11 8Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})" fill="#FFF6E3" ${line} stroke-width="5"/>`;
    }
    s += `<ellipse cx="74" cy="210" rx="20" ry="11" fill="${c}" ${line}/><ellipse cx="126" cy="210" rx="20" ry="11" fill="${c}" ${line}/>`;
    s += round ? `<ellipse cx="100" cy="134" rx="70" ry="74" fill="${c}" ${line}/><path d="M48 112q8-34 40-42" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="8" stroke-linecap="round"/>`
      : `<rect x="32" y="64" width="136" height="142" rx="24" fill="${c}" ${line}/><path d="M46 108v-14q0-16 16-16h12" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="8" stroke-linecap="round"/>`;
    const E = [[], [[100, 24]], [[76, 18], [124, 18]], [[62, 16], [100, 16], [138, 16]], [[55, 13.5], [85, 13.5], [115, 13.5], [145, 13.5]]][g.eyes], lx = o.look ? o.look[0] : 0, ly = o.look ? o.look[1] : 1;
    s += '<g class="eyes">' + E.map(([x, r]) => `<circle cx="${x}" cy="112" r="${r}" fill="#fff" ${line} stroke-width="5"/><circle cx="${x + lx * r * .3}" cy="${112 + ly * r * .2}" r="${r * .48}" fill="${INK}"/><circle cx="${x + lx * r * .3 + r * .17}" cy="${112 + ly * r * .2 - r * .17}" r="${r * .15}" fill="#fff"/>`).join('') + '</g>';
    s += o.mood === 'oh' ? `<ellipse cx="100" cy="143" rx="7" ry="8" fill="${INK}"/>` : `<path d="M86 140q14 13 28 0" fill="none" ${line} stroke-width="5"/>`;
    const P = [[100, 166], [72, 164], [128, 164], [86, 187], [114, 187], [100, 208]];
    const spots = [[], [[100, 172]], [[82, 172], [118, 172]], [[74, 168], [100, 180], [126, 168]], [[74, 164], [100, 164], [126, 164], [100, 187]], [[74, 163], [100, 163], [126, 163], [86, 186], [114, 186]], [[72, 163], [100, 163], [128, 163], [76, 186], [100, 186], [124, 186]]][g.spots] || P;
    s += spots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#FFF6E3" stroke="${INK}" stroke-width="4"/>`).join('');
    return `<svg class="blip" viewBox="8 14 192 214" role="img" aria-label="${H.tell(g)}">${s}</svg>`;
  };

  /* ---------- Hunch, the night porter with a reception bell for a head ---------- */
  H.porter = (mood = 'happy') => {
    const L = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
    const eye = { happy: ['', 0], talk: ['', 0], think: ['', -7], oops: ['', 5], cheer: ['arc', 0] }[mood] || ['', 0];
    const eyes = eye[0] ? `<path d="M74 88q10-14 20 0M112 88q10-14 20 0" fill="none" ${L}/>` : [84, 122].map(x => `<circle cx="${x}" cy="84" r="14" fill="#fff" ${L} stroke-width="5"/><circle cx="${x + (mood === 'think' ? 5 : 2)}" cy="${85 + eye[1] * .8}" r="6.5" fill="${INK}"/>`).join('');
    const mouth = { happy: `<path d="M88 110q15 13 30 0" fill="none" ${L}/>`, talk: `<path class="yap" d="M88 108h30q-3 18-15 18t-15-18Z" fill="${INK}"/>`, think: `<path d="M94 114h20" fill="none" ${L}/>`, oops: `<ellipse cx="103" cy="114" rx="8" ry="7" fill="${INK}"/>`, cheer: `<path d="M84 104h38q-3 24-19 24t-19-24Z" fill="${INK}"/><path d="M93 120q10-7 20 0" fill="#FF6B5E"/>` }[mood] || '';
    const arms = mood === 'cheer' ? 'M58 172Q26 160 28 126M148 172q32-12 30-46' : mood === 'think' ? 'M58 172q-26 10-24 32M148 172q22-10 -6-40' : 'M58 172q-26 10-24 34M148 172q26 10 24 34';
    return `<svg class="porter ${mood}" viewBox="4 0 200 252" role="img" aria-label="Hunch the robot porter, ${{ happy: 'smiling', talk: 'talking', think: 'thinking', oops: 'surprised', cheer: 'cheering' }[mood]}">
      <path d="${arms}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="${arms}" fill="none" stroke="#FF6B5E" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 240v-66q0-22 24-22h38q24 0 24 22v66Z" fill="#FF6B5E" ${L}/><path d="M103 154v86" ${L} stroke-width="4"/>${[176, 198, 220].map(y => `<circle cx="91" cy="${y}" r="4.5" fill="#FFCB3D" stroke="${INK}" stroke-width="3"/><circle cx="115" cy="${y}" r="4.5" fill="#FFCB3D" stroke="${INK}" stroke-width="3"/>`).join('')}
      <g class="bell"><path d="M97 26h12v-8h-12z" fill="#fff" ${L}/><ellipse cx="103" cy="14" rx="17" ry="8" fill="#FFCB3D" ${L}/><path d="M34 132q0-106 69-106t69 106Z" fill="#FFCB3D" ${L}/><path d="M52 104q5-48 36-60" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="9" stroke-linecap="round"/><rect x="22" y="128" width="162" height="22" rx="11" fill="#fff" ${L}/>${eyes}${mouth}</g></svg>`;
  };

  /* ---------- beds ---------- */
  H.bedIcon = b => b === 'cave' ? `<svg class="bed" viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="9" fill="#4B4378" stroke="${INK}" stroke-width="4"/><path d="M12 40V28q0-14 12-14t12 14v12Z" fill="${INK}"/><path d="M29 20a6 6 0 1 0 4 8a5 5 0 0 1-4-8Z" fill="#FFCB3D"/></svg>`
    : `<svg class="bed" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#C9F29B" stroke="${INK}" stroke-width="4"/><path d="M21 40V29h6v11Z" fill="#8A5A34" stroke="${INK}" stroke-width="3"/><path d="M24 9q12 2 11 12t-11 10t-11-10T24 9Z" fill="#35A853" stroke="${INK}" stroke-width="3"/></svg>`;
  H.bed = b => `<span class="tag ${b}">${H.bedIcon(b)}${H.BED[b]}</span>`;

  /* ---------- pictures used in questions, labs and the teacher page ---------- */
  H.card = (g, o = {}) => `<div class="gc ${o.cls || ''}">${H.draw(g, o)}${o.bed ? H.bed(o.bed) : ''}${o.cap ? `<span class="cap">${o.cap}</span>` : ''}</div>`;
  H.row = (list, o = {}) => `<div class="grow n${list.length}">${list.map((g, i) => H.card(g, { bed: o.beds && o.beds[i], cap: o.caps && o.caps[i] })).join('')}</div>`;
  H.boxes = (cave, tree, extra) => `<div class="boxes"><section class="box cave"><h3>${H.bedIcon('cave')}Cave</h3><div class="grow n${cave.length}">${cave.map(g => H.card(g)).join('')}</div></section><section class="box tree"><h3>${H.bedIcon('tree')}Tree</h3><div class="grow n${tree.length}">${tree.map(g => H.card(g)).join('')}</div></section>${extra ? `<section class="box new"><h3>New guest</h3><div class="grow n1">${H.card(extra)}</div></section>` : ''}</div>`;
  H.vec = (v, o = {}) => `<div class="vec" role="img" aria-label="${H.NUMS.map((f, i) => f + ' ' + (v[i] === null ? 'missing' : v[i])).join(', ')}">${H.NUMS.map((f, i) => `<span class="${o.hot === i ? 'hot' : ''}"><i>${f}</i><b>${v[i] === null ? '?' : v[i]}</b></span>`).join('')}</div>`;
  H.vtext = v => '[' + v.join(', ') + ']';
  H.table = (head, rows) => `<div class="qtab"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  H.treePic = (t, o = {}) => {
    const second = typeof t.yes === 'object' ? 'yes' : typeof t.no === 'object' ? 'no' : null, on = o.path || [], W = 720, esc = r => r ? H.ask(r) : '? ? ?';
    const box = (x, y, r, lit) => `<g><rect x="${x - 142}" y="${y - 34}" width="284" height="68" rx="16" fill="${lit ? '#FFCB3D' : '#fff'}" stroke="${INK}" stroke-width="5"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="27" class="dt">${esc(r)}</text></g>`;
    const leaf = (x, y, b, lit) => `<g><rect x="${x - 66}" y="${y - 30}" width="132" height="60" rx="${b === 'cave' ? 10 : 30}" fill="${b === 'cave' ? '#4B4378' : '#C9F29B'}" stroke="${lit ? '#FF6B5E' : INK}" stroke-width="${lit ? 9 : 5}"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="27" class="dt" fill="${b === 'cave' ? '#fff' : INK}">${H.BED[b]}</text></g>`;
    const arm = (x1, y1, x2, y2, word, lit) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${lit ? '#FF6B5E' : INK}" stroke-width="${lit ? 10 : 5}" stroke-linecap="round"/><g><rect x="${(x1 + x2) / 2 - 38}" y="${(y1 + y2) / 2 - 19}" width="76" height="38" rx="19" fill="#FFF6E3" stroke="${INK}" stroke-width="3"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 8}" text-anchor="middle" font-size="22" class="dt">${word}</text></g>`;
    const x = { yes: 190, no: 530 }, went = on.length ? (on[0].yes ? 'yes' : 'no') : null; let s = '';
    for (const side of ['yes', 'no']) {
      const b = t[side], lit = went === side; s += arm(360, 82, x[side], 176, side, lit);
      if (typeof b === 'object') { const w2 = lit && on[1] ? (on[1].yes ? 'yes' : 'no') : null; for (const d of ['yes', 'no']) { const lx = x[side] + (d === 'yes' ? -98 : 98); s += arm(x[side], 244, lx, 330, d, w2 === d) + leaf(lx, 366, b[d], w2 === d); } s += box(x[side], 210, b.q, lit); } else s += leaf(x[side], 210, b, lit);
    }
    s += box(360, 48, t.q, on.length > 0);
    return `<svg class="treepic" viewBox="0 0 ${W} ${second ? 404 : 250}" role="img" aria-label="Question tree. ${H.treeWords(t)}">${s}</svg>`;
  };
  H.treeWords = t => { const b = v => typeof v === 'string' ? H.BED[v] : `ask ${v.q ? H.ask(v.q) : 'a missing question'} If yes, ${H.BED[v.yes]}. If no, ${H.BED[v.no]}`; return `First ask ${t.q ? H.ask(t.q) : 'a missing question'} If yes, ${b(t.yes)}. If no, ${b(t.no)}.`; };

  /* a chart: horns across, spots up. Squares are Cave, circles are Tree, the star is the new guest */
  H.CH = { w: 660, h: 510, l: 92, r: 28, t: 34, b: 84, mx: 6, my: 6 };
  H.cx = x => H.CH.l + x / H.CH.mx * (H.CH.w - H.CH.l - H.CH.r); H.cy = y => H.CH.h - H.CH.b - y / H.CH.my * (H.CH.h - H.CH.t - H.CH.b);
  H.star = (x, y, r = 24, word = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .5 : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="#FFCB3D" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${word ? `<text x="${x}" y="${y + r + 22}" text-anchor="middle" font-size="24" class="dt halo">${word}</text>` : ''}`; };
  H.dot = (p, o = {}) => { const x = H.cx(p.x), y = H.cy(p.y), r = o.r || 17; return `${o.ring ? `<circle cx="${x}" cy="${y}" r="${r + 11}" fill="none" stroke="#FF6B5E" stroke-width="6"/>` : ''}${p.bed === 'cave' ? `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="6" fill="#4B4378" stroke="${INK}" stroke-width="4"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#A6E36B" stroke="${INK}" stroke-width="4"/>`}<text x="${x}" y="${y + 8}" text-anchor="middle" font-size="22" class="dt" fill="${p.bed === 'cave' ? '#fff' : INK}">${p.bed === 'cave' ? 'C' : 'T'}</text>`; };
  H.axes = (fx = 'horns', fy = 'spots') => { let s = ''; const C = H.CH; for (let i = 0; i <= 6; i++) s += `<path d="M${H.cx(i)} ${C.t}V${C.h - C.b}M${C.l} ${H.cy(i)}H${C.w - C.r}" stroke="${INK}" stroke-opacity=".16" stroke-width="2"/><text x="${H.cx(i)}" y="${C.h - C.b + 44}" text-anchor="middle" font-size="23" class="dt">${i}</text><text x="${C.l - 38}" y="${H.cy(i) + 8}" text-anchor="middle" font-size="23" class="dt">${i}</text>`; return s + `<path d="M${C.l} ${C.t}V${C.h - C.b}H${C.w - C.r}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><text x="${(C.l + C.w - C.r) / 2}" y="${C.h - 10}" text-anchor="middle" font-size="25" class="dt">${fx}</text><text transform="translate(24 ${(C.t + C.h - C.b) / 2}) rotate(-90)" text-anchor="middle" font-size="25" class="dt">${fy}</text>`; };
  H.chart = (pts, o = {}) => `<svg class="chart" viewBox="0 0 ${H.CH.w} ${H.CH.h}" role="img" aria-label="Chart of horns and spots. ${pts.map(p => `${H.BED[p.bed]} at ${p.x} horns, ${p.y} spots`).join('; ')}${o.star ? `; new guest at ${o.star.x} horns, ${o.star.y} spots` : ''}">${H.axes()}${o.lines && o.star ? o.lines.map(q => `<path d="M${H.cx(o.star.x)} ${H.cy(o.star.y)}L${H.cx(q.x)} ${H.cy(q.y)}" stroke="#FF6B5E" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round"/>`).join('') : ''}${pts.map(p => H.dot(p, { ring: o.ring && o.ring.includes(p) })).join('')}${o.star ? H.star(H.cx(o.star.x), H.cy(o.star.y), 24) : ''}${(o.marks || []).map(m => H.star(H.cx(m.x), H.cy(m.y), 22, m.name)).join('')}</svg>`;
  H.key = `<p class="key"><span class="k c">C</span> wanted the Cave <span class="k t">T</span> wanted the Tree <span class="k s">★</span> new guest</p>`;
  if (typeof module !== 'undefined') module.exports = H;
})(typeof window !== 'undefined' ? window : globalThis);
