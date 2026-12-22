/* Night 7, Pinball Pyramid — glossy arcade table: bumpers, balls and bins. */
(function () {
  'use strict';
  const N = window.NIGHT, { TAU, lerp, clamp, rnd } = window.NStage, { choose: C, range } = window.NK, INK = '#10243A', CAPS = ['#FF5C8F', '#FFC93C', '#8EE34D', '#5CC8FF', '#C79BFF', '#FF7A3D'];
  N.look = { font: 'Bungee', text: 'Rubik', ink: INK, big: '#fff', edge: INK, pop: ['#FF5C8F', '#FFC93C', '#fff', '#8EE34D', '#FF7A3D'] };
  N.sound = { bpm: 118, root: 60, scale: [0, 2, 4, 7, 9], lead: 'bell', beat: 'four', chords: [[0, 4, 7, 12], [5, 9, 12, 17], [7, 11, 14, 19], [0, 4, 7, 11]], pitch: 1.25 };
  N.tick = (A, k, v) => { if (k === 'hop') A.note(12 - v, .35); else if (k === 'land') A.tap(v); };
  N.mascot = `<svg viewBox="0 0 200 190" aria-hidden="true"><g class="bod"><path d="M100 40V20" stroke="${INK}" stroke-width="7"/><circle cx="100" cy="15" r="10" fill="#FF5C8F" stroke="${INK}" stroke-width="6"/><circle cx="100" cy="112" r="68" fill="#C9D6E2" stroke="${INK}" stroke-width="7"/><path d="M52 84a56 56 0 0 1 50-28" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="48" y="86" width="104" height="44" rx="22" fill="${INK}"/><g class="eye"><circle cx="77" cy="108" r="12" fill="#7CF5E6"/><circle cx="123" cy="108" r="12" fill="#7CF5E6"/><circle cx="81" cy="104" r="4" fill="#fff"/><circle cx="127" cy="104" r="4" fill="#fff"/></g><g class="m m-happy"><path d="M80 146Q100 162 120 146" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/></g><g class="m m-talk"><ellipse cx="100" cy="150" rx="13" ry="9" fill="${INK}"/></g><g class="m m-wow"><path d="M78 142H122Q120 170 100 170Q80 170 78 142Z" fill="${INK}"/><path d="M88 162q12-8 24 0" stroke="#FF5C8F" stroke-width="7" fill="none"/></g><g class="m m-think"><path d="M86 152q12-8 26 2" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/></g><path d="M32 112H18M182 112H168" stroke="${INK}" stroke-width="12" stroke-linecap="round"/></g></svg>`;

  N.backdrop = (S, g, W, H) => {
    const G = g.createLinearGradient(0, 0, W, H); G.addColorStop(0, '#23D6C3'); G.addColorStop(1, '#0E9FB5'); g.fillStyle = G; g.fillRect(0, 0, W, H);
    g.globalAlpha = .13; g.fillStyle = '#fff'; const m = S.still ? 0 : (S.t * 12) % 120; for (let x = -H - 120; x < W; x += 120) { g.beginPath(); g.moveTo(x + m, H); g.lineTo(x + m + 50, H); g.lineTo(x + m + 50 + H, 0); g.lineTo(x + m + H, 0); g.fill(); } g.globalAlpha = 1;
    const n = Math.floor((W + H) / 34), b = S.still ? 0 : Math.floor(S.t * 4); for (let i = 0; i < n * 2; i++) { const p = i / (n * 2) * 2 * (W + H), x = p < W ? p : p < W + H ? W - 9 : p < 2 * W + H ? 2 * W + H - p : 9, y = p < W ? 9 : p < W + H ? p - W : p < 2 * W + H ? H - 9 : 2 * (W + H) - p; S.disc(x, y, 4.6, (i + b) % 3 ? '#0B7E90' : '#FFF3B0'); }
  };
  /* where every pin goes */
  function plan(W, H, n, room = 0) { const u = Math.min((W - 30) / (n + 1.1), (H - 34 - room) / ((n + 1) * .87 + .15)), top = (H - room - (n * .87) * u) / 2; return { u, r: u * .43, x: (r, k) => W / 2 + (k - r / 2) * u, y: r => top + r * u * .87 }; }
  function bumper(S, x, y, r, c, t, o = {}) {
    const g = S.g; if (r < 3) { g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); return; }
    S.disc(x + r * .06, y + r * .16, r, 'rgba(8,40,60,.35)'); S.disc(x, y, r, o.dark ? '#0C5F74' : '#fff', INK, Math.max(1.5, r * .1)); S.disc(x, y, r * .8, c); if (r > 9 && !o.dark) { g.globalAlpha = .55; g.strokeStyle = '#fff'; g.lineWidth = r * .13; g.beginPath(); g.arc(x, y, r * .62, Math.PI * 1.08, Math.PI * 1.5); g.stroke(); g.globalAlpha = 1; }
    if (o.ring) { g.strokeStyle = '#fff'; g.lineWidth = r * .17; g.setLineDash([r * .5, r * .3]); g.lineDashOffset = S.still ? 0 : -S.t * r; g.beginPath(); g.arc(x, y, r * 1.18, 0, TAU); g.stroke(); g.setLineDash([]); } if (t !== undefined && r > 7) S.text(t, x, y, r * .86, { fill: o.dark ? '#8FD5E2' : INK, max: r * 1.42 });
  }
  const has = (a, r, k) => (a || []).some(p => p[0] === r && p[1] === k);
  N.scenes = {
    /* the numbered pyramid */
    pyr: {
      say: s => `Pyramid of pins, rows 0 to ${s.n}` + (s.blank ? '' : `. Last row: ${range(0, s.n).map(k => C(s.n, k)).join(', ')}`),
      enter: (S, s, o) => { s.from = o.c === 'pyr' && o.n <= s.n && !!o.odd === !!s.odd && !!o.blank === !!s.blank ? o.n : -1; s.k = 0; return S.anim(Math.min(1400, 260 + (s.n - s.from) * 150), t => { s.k = t; }, t => t); },
      draw(S, g, W, H, s) {
        const P = plan(W, H, s.n, s.bins ? H * .1 : 0), show = lerp(s.from, s.n, s.k) + .999, R = s.sums ? P.u * .2 : 0;
        if (s.path) { g.strokeStyle = '#fff'; g.lineWidth = Math.max(5, P.r * .3); g.beginPath(); let k = 0; g.moveTo(P.x(0, 0), P.y(0)); s.path.forEach((d, i) => { k += d; g.lineTo(P.x(i + 1, k), P.y(i + 1)); }); g.stroke(); }
        for (let r = 0; r <= s.n; r++) { const a = clamp(show - r, 0, 1); if (a <= 0) break; let onPath = 0; for (let k = 0; k <= r; k++) { const v = C(r, k), m = has(s.mark, r, k), d = s.diag !== undefined && k === s.diag, odd = v % 2, dark = s.odd && !odd, c = dark ? '#0A5468' : s.odd ? (S.still || (S.t * 1.3 + r * .1) % 2 < 1.8 ? '#FFE45C' : '#FFF6C2') : (s.mark && !m) || (s.diag !== undefined && !d) ? '#DCEBF2' : CAPS[r % 6]; if (s.path && r) onPath = s.path.slice(0, r).reduce((x, y) => x + y, 0); bumper(S, P.x(r, k) - R * 2, P.y(r), P.r * (a < 1 ? a : 1), s.path && k === (r ? onPath : 0) ? '#FFC93C' : c, s.blank || (s.odd && s.n > 9) ? undefined : has(s.hide, r, k) ? '?' : v, { dark, ring: m || d }); }
          if (s.sums && a >= 1) S.text(2 ** r, P.x(r, r) + P.u * .78 - R * 2, P.y(r), P.u * .42, { fill: '#fff', edge: INK, lw: P.u * .1, align: 'left' }); }
        if (s.bins) for (let k = 0; k <= s.n; k++) { const y = P.y(s.n) + P.r + 6; S.text(k, P.x(s.n, k), y + H * .05, Math.min(P.u * .5, H * .075), { fill: '#fff', edge: INK }); }
      }
    },
    /* balls falling through: each one really bounces left or right at random */
    drop: {
      say: s => `Pinball table with ${s.n} rows. ${s.balls} balls falling into bins`,
      enter(S, s) { s.bins = Array(s.n + 1).fill(0); s.live = []; s.sent = 0; s.next = 0; s.total = s.balls; if (S.still) { for (let i = 0; i < s.balls; i++) { let k = 0; for (let j = 0; j < s.n; j++) k += Math.random() < .5; s.bins[k]++; } s.sent = s.balls; } return S.wait(Math.min(2600, 700 + s.balls * 26)); },
      draw(S, g, W, H, s) {
        const room = H * .32, P = plan(W, H, s.n - 1, room), base = H - 12, top = P.y(s.n - 1) + P.r + 8, max = Math.max(...s.bins, 4), cap = Math.max(12, base - top - 30), gap = s.total > 40 ? .035 : s.total > 10 ? .11 : .34;
        s.next -= S.dt || 0; while (s.sent < s.total && s.next <= 0) { s.live.push({ r: -1, k: 0, t: 0, d: 0, c: CAPS[s.sent % 6] }); s.sent++; s.next += gap; }
        for (let r = 0; r < s.n; r++) for (let k = 0; k <= r; k++) bumper(S, P.x(r, k), P.y(r), P.r * .62, CAPS[r % 6]);
        for (let k = 0; k <= s.n; k++) { const x = P.x(s.n, k), h = cap * s.bins[k] / max; S.rr(x - P.u * .44, base - cap - 6, P.u * .88, cap + 6, 8); S.paint('rgba(6,50,66,.45)'); if (h > 1) { S.rr(x - P.u * .44, base - h, P.u * .88, h, 8); S.paint(CAPS[k % 6], INK, 3); } if (s.bins[k]) S.text(s.bins[k], x, base - h - Math.min(18, P.u * .28), Math.min(30, P.u * .46), { fill: '#fff', edge: INK }); }
        const sp = (S.dt || 0) * (s.total > 40 ? 5.2 : 3.4);
        for (const b of s.live) { b.t += sp; if (b.t >= 1) { b.t = 0; b.r++; b.k += b.d; if (b.r < s.n) { b.d = Math.random() < .5 ? 0 : 1; if (s.total < 40) S.onTick('hop', b.r); } else { b.out = 1; s.bins[b.k]++; if (s.total < 40 || Math.random() < .2) S.onTick('land', b.k); if (s.onLand) s.onLand(s); } }
          if (b.out) continue; const x0 = b.r < 0 ? W / 2 : P.x(b.r, b.k), y0 = b.r < 0 ? -20 : P.y(b.r) - P.r * .95, r1 = b.r + 1, x1 = r1 < s.n ? P.x(r1, b.k + (b.r < 0 ? 0 : b.d)) : P.x(s.n, b.k + b.d), y1 = r1 < s.n ? P.y(r1) - P.r * .95 : base - cap * s.bins[b.k + b.d] / max, x = lerp(x0, x1, b.t), y = lerp(y0, y1, b.t * b.t) - (b.r < 0 ? 0 : Math.sin(b.t * Math.PI) * P.u * .2), z = clamp(P.r * .42, 5, 17); S.disc(x, y, z, '#EEF4F8', INK, 2.5); S.disc(x - z * .3, y - z * .3, z * .3, '#fff'); }
        s.live = s.live.filter(b => !b.out);
      }
    },
    /* build row by row: tap a dark pin, then give its number */
    build: {
      say: s => `Pyramid with ${s.n + 1} rows. Some pins are dark`, enter: (S, s) => S.wait(200),
      draw(S, g, W, H, s) { const P = plan(W, H, s.n); s.P = P; for (let r = 0; r <= s.n; r++) for (let k = 0; k <= r; k++) { const lit = s.lit.has(r + ',' + k), now = s.now && s.now[0] === r && s.now[1] === k, up = s.now && r === s.now[0] - 1 && (k === s.now[1] || k === s.now[1] - 1); bumper(S, P.x(r, k), P.y(r), P.r, lit ? CAPS[r % 6] : '#0A5468', lit ? C(r, k) : now ? '?' : undefined, { dark: !lit, ring: now || up }); } }
    },
    paint: { say: s => `Pyramid of ${s.rows} rows coloured by remainder when divided by ${s.m}`, enter: S => S.wait(100), draw(S, g, W, H, s) { const n = s.rows - 1, P = plan(W, H, n), K = [['#0A5468', '#FFE45C', '#FF5C8F', '#8EE34D', '#5CC8FF', '#C79BFF', '#FF7A3D'], ['#fff', '#FF5C8F', '#FFC93C', '#19C3B2', '#7A5CFF', '#FF7A3D', '#8EE34D'], ['#10243A', '#fff', '#B9F3EC', '#5CE0D0', '#19A394', '#FFC93C', '#FF7A3D']][s.pal]; let row = [1]; for (let r = 0; r <= n; r++) { for (let k = 0; k <= r; k++) { const v = row[k], x = P.x(r, k), y = P.y(r), z = P.r * 1.06; if (s.shape) S.disc(x, y, z, K[v], INK, Math.max(1, z * .1)); else { S.poly(range(0, 5).map(i => [x + Math.cos(Math.PI / 6 + i * TAU / 6) * z * 1.1, y + Math.sin(Math.PI / 6 + i * TAU / 6) * z * 1.1])); S.paint(K[v], INK, Math.max(1, z * .08)); } } row = range(0, r + 1).map(k => ((row[k - 1] || 0) + (row[k] || 0)) % s.m); } } }
  };

  N.labs = {
    build(x, S, next) {
      const todo = [[2, 1], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3], [5, 2]], lit = new Set(); for (let r = 0; r <= 5; r++) { lit.add(r + ',0'); lit.add(r + ',' + r); } let i = 0; const l = x.line(), o = x.el('<div class="opts"></div>'); x.play.append(o); S.run({ c: 'build', n: 5, lit, now: todo[0] });
      const ask = () => { const [r, k] = todo[i], a = C(r - 1, k - 1), b = C(r - 1, k), v = a + b; S.s.now = todo[i]; x.prompt(i ? `What about this one?` : 'Power up the pins! Each dark pin **adds the two above it**.'); l.textContent = `${a} + ${b} = ?`; o.innerHTML = '';
        for (const w of [...new Set([v, a * b === v ? v + 2 : a * b, v + 1, v - 1])].slice(0, 4).sort((p, q) => p - q)) o.append(x.btn(w, '', z => { if (w !== v) { z.classList.add('out'); z.disabled = true; x.oops(); x.tell('try', `Add the two glowing pins: ${a} + ${b}.`); return; } lit.add(r + ',' + k); x.tell(); x.A.good(i); x.mood('wow', 700); i++; if (i < todo.length) return ask(); for (let k = 0; k <= 5; k++) lit.add('5,' + k); S.s.now = null; o.innerHTML = ''; l.textContent = '1 5 10 10 5 1'; x.win(5, 'FULL POWER!'); x.tell('good', 'Every pin is lit, and you only ever added two numbers.'); x.go('Next', next); })); }; ask();
    },
    ways(x, S, next) {
      const l = x.line('No balls yet'), done = new Set(), o = x.el('<div class="opts"></div>'); x.prompt('Each ball bounces left or right by pure luck. Drop **1**, then **10**, then **200**. Where do they pile up?'); S.run({ c: 'drop', n: 6, balls: 0 });
      for (const n of [1, 10, 200]) o.append(x.btn(n === 1 ? '1 ball' : n + ' balls', '', async () => { x.tell(); l.textContent = 'Watch…'; await S.run({ c: 'drop', n: 6, balls: n }); if (!x.alive()) return; const s = S.s; await S.wait(n > 50 ? 5200 : 1800); if (!x.alive() || S.s !== s) return; done.add(n); const m = s.bins.indexOf(Math.max(...s.bins)); l.textContent = n === 1 ? `It landed in bin ${m}` : `Fullest bin: ${m}`; x.A.good(done.size); if (done.has(200) && done.size > 1 && !x.acts.children.length) { x.win(4, 'EVERY TIME!'); x.tell('good', 'The middle fills up fastest and the edges stay nearly empty. Luck has a shape!'); x.go('Next', next); } else if (done.has(200)) x.tell('tip', 'What a hill! Try 10 balls too. Is it as neat?'); })); x.play.append(o);
    },
    rows(x, S, next) {
      const seen = new Set(), l = x.line('Row 2: 1 + 2 + 1 = 4'); x.prompt('Slide through the rows. What happens to the **total**? Visit row 6.'); S.run({ c: 'pyr', n: 2, sums: true });
      const st = x.steppers([{ label: 'Row', key: 'n', min: 0, max: 7, show: v => 'Row ' + v }], s => { s.from = Math.min(s.from, s.n); s.k = 1; l.textContent = `Row ${s.n}: ${range(0, s.n).map(k => C(s.n, k)).join(' + ')} = ${2 ** s.n}`; x.A.note(s.n + 3); seen.add(s.n); if (s.n >= 6 && !x.acts.children.length) { x.win(3, 'DOUBLE!'); x.tell('good', 'Every row is double the one above. 1, 2, 4, 8, 16, 32, 64!'); x.go('Now look sideways', slant); } }); x.play.append(st);
      function slant() { x.clear(); x.prompt('Now light up a **slanted line**. Which one counts 1, 2, 3, 4…? Which has the triangle numbers?'); const l2 = x.line('Tap a line'), o = x.el('<div class="opts"></div>'), saw = new Set(); S.run({ c: 'pyr', n: 7 }); [0, 1, 2, 3].forEach(d => o.append(x.btn('Line ' + (d + 1), '', () => { S.run({ c: 'pyr', n: 7, diag: d }); l2.textContent = range(d, 7).map(r => C(r, d)).join(', '); x.A.note(5 + d * 2); saw.add(d); if (d === 2) x.tell('good', '1, 3, 6, 10, 15: the triangle numbers!'); else if (d === 1) x.tell('good', 'That one simply counts!'); else x.tell(); if (saw.has(1) && saw.has(2) && !x.acts.children.length) x.go('Next', next); }))); x.play.append(o); }
    },
    odd(x, S, next) {
      const l = x.line('4 rows'); x.prompt('Odd pins shine. Even pins go dark. Add more rows and watch the **pattern** grow!'); S.run({ c: 'pyr', n: 3, odd: true });
      x.play.append(x.steppers([{ label: 'Rows', key: 'n', min: 1, max: 31, by: 2, show: v => v + 1 + ' rows' }], s => { s.from = Math.min(s.from, s.n); s.k = 1; x.A.note(s.n % 12 + 2); l.textContent = [1, 3, 7, 15, 31].includes(s.n) ? `Row ${s.n} is all odd!` : `${s.n + 1} rows`; if (s.n >= 15 && !x.acts.children.length) { x.win(4, 'WOW!'); x.tell('good', 'Triangles inside triangles inside triangles! Keep going to 32 rows if you like.'); x.go('Next', next); } }));
    }
  };
  N.make.run = (x, S) => { x.prompt('Colour by **remainders**. Divide by 2, 3, 4… and see what appears!'); S.run({ c: 'paint', rows: 24, m: 3, pal: 0, shape: 1 }); x.play.append(x.steppers([{ label: 'Divide by', key: 'm', min: 2, max: 7, show: v => '÷ ' + v }, { label: 'Rows', key: 'rows', min: 8, max: 48, by: 4, show: v => v + ' rows' }], s => x.A.note(s.m + 3))); const o = x.el('<div class="opts"></div>'); o.append(x.btn('Colours', 'lite', () => { S.s.pal = (S.s.pal + 1) % 3; x.A.tap(3); }), x.btn('Shape', 'lite', () => { S.s.shape = 1 - S.s.shape; x.A.tap(5); })); x.play.append(o); };
})();
