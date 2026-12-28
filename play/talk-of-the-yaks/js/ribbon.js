/* The voice ribbon. Words sit on it, a silence is a real break in it.
   Y.ribbon(host, { words, gaps: {slot: seconds}, mode, max, ... })  the ribbon you can touch
     mode  place: put and drag silences     close: tap a silence to close or open it
           tap: tap a gap to choose it      view: look only
   Y.trace(canvas)  the ribbon that grows while somebody is speaking */
(function (root) {
  const Y = root.Y, NS = 'http://www.w3.org/2000/svg', FONT = '700 100px Signika, "Trebuchet MS", sans-serif';
  const pen = document.createElement('canvas').getContext('2d'), memo = new Map();
  const wide = w => { if (!memo.has(w)) { pen.font = FONT; memo.set(w, pen.measureText(w).width / 100); } return memo.get(w); };
  if (document.fonts && document.fonts.load) document.fonts.load('700 40px Signika').then(() => { memo.clear(); Y.ribbons.forEach(r => r.fit(true)); }).catch(() => {});
  Y.ribbons = new Set();

  Y.ribbon = (host, opt) => {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ribbon mode-' + (opt.mode || 'view')); host.append(svg);
    const words = opt.words, n = words.length, o = { mode: 'view', max: 1, sec: 1, ...opt }, gaps = { ...(opt.gaps || {}) }, ums = { ...(opt.ums || {}) }, shut = {}, cw = Array(n).fill(0), on = o => o.mode !== 'view';
    let W = 0, H = 0, f = 30, rows = [], ww = [], hot = -1, live = -1, liveT = 0, shake = -1, raf = 0, hold = null, dead = false, off = false, cur = -1, carry = false, geo = [], glow = null, tag = null;

    const gp = s => s == null ? 0 : f * (1.62 + .72 * Math.min(4, s));
    const split = (lim) => { const out = [[]]; let x = 0; for (let i = 0; i < n; i++) { const w = ww[i] + (gaps[i] != null ? gp(gaps[i]) : 0); if (x + w > lim && out[out.length - 1].length) { out.push([]); x = 0; } out[out.length - 1].push(i); x += w; } return out; };
    /* the biggest letters that fit, in the fewest rows */
    const plan = () => {
      const pad = Math.max(12, W * .02), room = W - pad * 2; let best = null;
      for (f = Math.min(o.big || 50, H * .5); f >= 13; f -= 1) {
        ww = words.map(w => wide(w) * f + f * .5); const spare = o.mode === 'place' || o.mode === 'close' ? f * 2.36 * (o.max > 1 && !Object.keys(gaps).length ? 1.25 : 1) : 0, line = f * 2.02;
        for (let r = 1; r * line <= H - 2; r++) { const lim = room - spare, s = split(lim); if (s.length <= r) { const total = ww.reduce((a, b) => a + b, 0); let lo = total / s.length * .8, hi = lim; for (let k = 0; k < 12; k++) { const m = (lo + hi) / 2; split(m).length <= s.length ? hi = m : lo = m; } best = split(hi); break; } }
        if (best) break;
      }
      rows = best || split(W); 
    };
    const wave = (x, j) => Math.sin(x / (f * 3.1) + j * 2.1) * f * .1;
    const place = (skip) => { /* x of every word for the current gap widths */
      const line = Math.min(f * 2.3, H / rows.length), y0 = H / 2 - line * (rows.length - 1) / 2; geo = Array(n);
      rows.forEach((r, j) => { let sum = r.reduce((a, i) => a + ww[i], 0), gs = r.reduce((a, i) => a + (i === skip ? 0 : cw[i]), 0); const lim = W - 14, k = gs && sum + gs > lim ? Math.max(.35, (lim - sum) / gs) : 1; let x = (W - sum - gs * k) / 2; r.forEach((i, c) => { const g = i === skip ? 0 : cw[i] * k; const sx = x + ww[i] + g / 2, y = y0 + j * line; geo[i] = { x, w: ww[i], g, y, j, sx, sy: y + wave(sx, j), first: c === 0, last: c === r.length - 1 }; x += ww[i] + g; }); });
    };
    const strip = (x0, x1, g, l, r) => { if (l) x0 -= f * .22; if (r) x1 += f * .22; const h = f * .73, st = Math.max(7, f * .3), P = [], Q = [], c = f * .3; for (let x = x0; x < x1; x += st) { P.push([x, g.y + wave(x, g.j) - h]); Q.push([x, g.y + wave(x, g.j) + h]); } P.push([x1, g.y + wave(x1, g.j) - h]); Q.push([x1, g.y + wave(x1, g.j) + h]); const m = (x) => g.y + wave(x, g.j), t = p => p.map(v => v.toFixed(1)).join(' '); return `M${P.map(t).join('L')}${r ? `L${(x1 - c).toFixed(1)} ${m(x1).toFixed(1)}` : ''}L${Q.reverse().map(t).join('L')}${l ? `L${(x0 + c).toFixed(1)} ${m(x0).toFixed(1)}` : ''}z`; };

    const draw = () => {
      if (dead || !W) return; place(); let shade = '', body = '', text = '', dots = '', pills = '';
      rows.forEach((r, j) => { let from = 0; for (let c = 0; c < r.length; c++) { const i = r[c], end = c === r.length - 1; if (!end && cw[i] < 1) continue; const a = geo[r[from]], b = geo[i], d = strip(a.x, b.x + b.w, a, (from > 0 && cw[r[from - 1]] >= 1) || (from === 0 && j > 0 && cw[rows[j - 1][rows[j - 1].length - 1]] >= 1), cw[i] >= 1); shade += `<path d="${d}"/>`; body += `<path d="${d}"/>`; from = c + 1; } });
      words.forEach((w, i) => { const g = geo[i], cx = g.x + g.w / 2, y = g.y + wave(cx, g.j) + f * .33; if (i === hot) body += `<path class="hot" d="${strip(g.x + 2, g.x + g.w - 2, g, false, false)}"/>`; text += `<text x="${cx.toFixed(1)}" y="${y.toFixed(1)}"${i === hot ? ' class="hot"' : ''}>${Y.esc(w)}</text>`;
        if (i > n - 2) return; const { sx, sy } = g;
        if (gaps[i] != null || cw[i] > 6) { const s = gaps[i], q = Math.min(f * .62, Math.max(9, g.g * .44)), hum = ums[i]; pills += `<g class="pill${live === i ? ' live' : ''}${shake === i ? ' shake' : ''}${hum && !o.secret ? ' um' : ''}${hold && hold.k === i ? ' held' : ''}${glow && glow.includes(i) ? ' glow' : ''}" transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><g>${hum && !o.secret ? `<path d="M${-q * 1.25} ${q * .5}q${-q * .6} ${-q * .7} ${q * .35} ${-q}q${q * .3} ${-q * .8} ${q * 1.1} ${-q * .35}q${q * .9} ${-q * .3} ${q * .95} ${q * .55}q${q * .5} ${q * .7} ${-q * .35} ${q * .95}q${-q} ${q * .55} ${-q * 2.05} ${-q * .15}z" fill="#8BC34A"/><text class="umt" y="${q * .3}" font-size="${q * .72}">ummm</text>` : `<circle r="${q}" /><path d="M${-q * .3} ${-q * .42}v${q * .84}M${q * .3} ${-q * .42}v${q * .84}" stroke-width="${q * .24}"/>`}</g>${o.label !== false && s != null && !hum && (o.showSec || live === i) ? `<text class="sec" y="${sy + f * 1.2 > H ? f * -.78 : f * 1.12}" font-size="${Math.max(13, f * .42)}">${live === i && liveT ? liveT.toFixed(1) : Math.round(s * 10) / 10} s</text>` : ''}</g>`; }
        else if (o.mode === 'place' || (o.mode === 'close' && shut[i])) dots += `<g class="dot${cur === i ? ' cur' : ''}${glow && glow.includes(i) ? ' glow' : ''}" transform="translate(${(g.last ? g.x + g.w : sx).toFixed(1)} ${(g.y + wave(sx, g.j) + f * .73).toFixed(1)})"><circle r="${o.mode === 'close' ? 9 : Math.max(4, f * .13)}"/></g>`;
        if (cur === i && document.activeElement === svg) dots += `<circle class="ring" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${f * .86}"/>`; });
      svg.innerHTML = `<g class="shade" transform="translate(4 6)">${shade}</g><g class="body">${body}</g><g class="words" font-size="${f}">${text}</g>${dots}${pills}${tag != null && geo[tag] ? `<g class="hand" transform="translate(${geo[tag].sx} ${geo[tag].sy + f * .5})"><path d="M0 0c-3-14 7-16 9-4l2 10 16 3c6 2 6 6 5 11l-4 16H6L-7 20c-4-6 4-10 7-5z"/></g>` : ''}`;
    };
    const step = () => { raf = 0; let go = false; for (let i = 0; i < n; i++) { const t = gp(gaps[i]), d = t - cw[i]; if (Math.abs(d) > .6 && !Y.fast) { cw[i] += d * .3; go = true; } else cw[i] = t; } draw(); if (go) raf = requestAnimationFrame(step); };
    const move = () => { if (!raf) raf = requestAnimationFrame(step); };

    /* ---------- hands ---------- */
    const xy = e => { const b = svg.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const near = (x, y, list, skip) => { place(skip); let k = -1, best = 1e9; const rowY = geo.map(g => g.y); for (let i = 0; i < n - 1; i++) { if (list && !list(i)) continue; const g = geo[i], sx = g.x + g.w + (i === skip ? 0 : g.g / 2), d = Math.abs(x - sx) + Math.abs(y - rowY[i]) * 2.2; if (d < best) { best = d; k = i; } } place(); return [k, best]; };
    const tell = (why) => { if (o.onChange) o.onChange({ ...gaps }, why); };
    const setGap = (k, s) => { gaps[k] = s; if (o.onMove) o.onMove(k); move(); };
    const isGap = i => gaps[i] != null;
    svg.addEventListener('pointerdown', e => {
      if (off || !on(o)) return; const [x, y] = xy(e), [p, d] = near(x, y, isGap), other = near(x, y, i => !isGap(i))[1];
      /* on the silence itself, or close to it and not closer to another space */
      const hit = p >= 0 && (d < geo[p].g * .46 + 2 || (d < Math.max(28, geo[p].g / 2 + 8) && (o.mode !== 'place' || d <= other))); e.preventDefault(); svg.focus({ preventScroll: true }); cur = -1;
      if (o.mode === 'tap') { if (hit) o.onTap(p); return; }
      if (o.mode === 'close') { if (hit) { if (o.onTap && o.onTap(p) === false) return; delete gaps[p]; shut[p] = true; move(); if (o.onMove) o.onMove(p); tell('close'); } else { const [q, r] = near(x, y, i => shut[i]); if (q >= 0 && r < 34) { delete shut[q]; setGap(q, .7); tell('open'); } } return; }
      if (hit) hold = { k: p, was: true, moved: false, sec: gaps[p] };
      else { const [k] = near(x, y, i => !isGap(i)); if (k < 0) return; const used = Object.keys(gaps).length; if (used >= o.max) { if (o.max > 1) { if (o.onFull) o.onFull(); return; } const old = +Object.keys(gaps)[0], s = gaps[old]; delete gaps[old]; setGap(k, s); hold = { k, moved: true, sec: s }; } else { setGap(k, o.sec); hold = { k, moved: true, sec: o.sec }; } }
      try { svg.setPointerCapture(e.pointerId); } catch { /* made-up pointers in tests */ } tag = null; svg.classList.add('holding'); if (o.onHold) o.onHold(); move();
    });
    svg.addEventListener('pointermove', e => { if (!hold) return; const [x, y] = xy(e), [k] = near(x, y, i => i === hold.k || !isGap(i), hold.k); if (k < 0 || k === hold.k) return; const s = hold.sec; delete gaps[hold.k]; hold.k = k; hold.moved = true; setGap(k, s); });
    const drop = () => { if (!hold) return; const h = hold; hold = null; svg.classList.remove('holding'); if (h.was && !h.moved && o.max > 1 && !o.fixed) { delete gaps[h.k]; move(); tell('remove'); } else { move(); tell(h.moved ? 'move' : 'same'); } };
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    if (on(o)) {
      svg.setAttribute('tabindex', '0'); svg.setAttribute('role', 'application'); let wait = 0; const say = t => o.announce && o.announce(t), here = k => `after "${words[k]}", before "${words[k + 1]}"`;
      svg.setAttribute('aria-label', `Ribbon: ${words.join(' ')}. Use the left and right arrow keys to move between words, and Enter to ${o.mode === 'tap' ? 'choose a gap' : 'place, pick up or close a silence'}.`);
      svg.addEventListener('keydown', e => {
        if (off) return; const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, single = o.mode === 'place' && o.max === 1, open = Object.keys(gaps).map(Number);
        if (dir) { e.preventDefault();
          if (single || carry) { const from = single ? (open.length ? open[0] : dir > 0 ? -1 : n - 1) : cur; let k = from + dir; while (k >= 0 && k < n - 1 && isGap(k)) k += dir; if (k < 0 || k > n - 2) return; const s = gaps[from] ?? o.sec; delete gaps[from]; cur = k; setGap(k, s); say('Silence ' + here(k)); clearTimeout(wait); if (single) wait = setTimeout(() => tell('move'), Y.fast ? 0 : 650); }
          else { const ok = i => o.mode === 'place' || isGap(i) || shut[i]; let k = cur + dir; if (cur < 0 && dir < 0) k = n - 2; while (k >= 0 && k < n - 1 && !ok(k)) k += dir; if (k < 0 || k > n - 2) return; cur = k; say((isGap(k) ? 'Silence ' : 'No silence ') + here(k)); draw(); } }
        else if ((e.key === 'Enter' || e.key === ' ') && cur >= 0 && !single) { e.preventDefault();
          if (o.mode === 'tap') { if (isGap(cur)) o.onTap(cur); }
          else if (o.mode === 'close') { if (isGap(cur)) { if (o.onTap && o.onTap(cur) === false) return; delete gaps[cur]; shut[cur] = true; say('Closed'); } else { delete shut[cur]; gaps[cur] = .7; say('Open'); } move(); tell('close'); }
          else if (carry) { carry = false; say('Dropped ' + here(cur)); tell('move'); } else if (isGap(cur)) { if (o.fixed) { carry = true; say('Picked up. Move with the arrow keys, then press Enter.'); } else { delete gaps[cur]; say('Removed'); move(); tell('remove'); } } else if (open.length < o.max) { setGap(cur, o.sec); say('Silence ' + here(cur)); tell('move'); } else if (o.onFull) o.onFull(); }
      });
      svg.addEventListener('focus', draw); svg.addEventListener('blur', draw);
    }

    const fit = force => { const w = Math.round(host.clientWidth), h = Math.round(host.clientHeight); if (w < 30 || h < 20 || (!force && w === W && h === H)) return; W = w; H = h; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H); plan(); for (let i = 0; i < n; i++) cw[i] = gp(gaps[i]); draw(); };
    const ro = new ResizeObserver(() => fit()); ro.observe(host);
    const api = { svg, words, get gaps() { return { ...gaps }; }, get font() { return f; }, get rows() { return rows.length; }, get geo() { return geo; }, fit, 
      set(g, u) { Object.keys(gaps).forEach(k => delete gaps[k]); Object.assign(gaps, g); if (u) { Object.keys(ums).forEach(k => delete ums[k]); Object.assign(ums, u); } move(); },
      um(k, v) { if (v) ums[k] = true; else delete ums[k]; move(); }, get ums() { return { ...ums }; }, secret(v) { o.secret = v; draw(); }, showSec(v) { o.showSec = v; draw(); },
      word(i) { if (i !== hot) { hot = i; draw(); } }, gap(k, t = 0, sh) { live = k; liveT = t; shake = sh ? k : -1; draw(); }, calm() { hot = live = shake = -1; draw(); },
      glow(l) { glow = l; draw(); }, hand(k) { tag = k; draw(); }, lock(v) { off = v; svg.classList.toggle('locked', v); }, mode(m) { svg.classList.replace('mode-' + o.mode, 'mode-' + m); o.mode = m; draw(); },
      destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); Y.ribbons.delete(api); svg.remove(); } };
    Y.ribbons.add(api); fit(true); return api;
  };

  /* ---------- the live ribbon ----------  frames: { t, v: 0..1 loudness, on: talking or not, p: pitch in semitones from the middle or null } */
  Y.trace = canvas => {
    const c = canvas.getContext('2d'); let W = 0, H = 0, d = 1, F = [];
    const size = () => { const r = canvas.getBoundingClientRect(); d = Math.min(2, root.devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); draw(); };
    const draw = (now) => {
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); if (!W) return; const end = now ?? (F.length ? F[F.length - 1].t : 0), span = Math.max(5.5, end * 1.12), px = W / span, mid = H * .5, max = H * .3;
      c.strokeStyle = 'rgba(255,243,220,.28)'; c.lineWidth = 2; c.setLineDash([3, 9]); c.beginPath(); c.moveTo(0, mid); c.lineTo(W, mid); c.stroke(); c.setLineDash([]);
      let run = [], lastOn = null; const smooth = (k, key, w) => { let s = 0, m = 0; for (let i = Math.max(0, k - w); i <= Math.min(F.length - 1, k + w); i++) if (F[i].on && F[i][key] != null) { s += F[i][key]; m++; } return m ? s / m : 0; };
      const flush = () => { if (run.length > 2) { const P = run.map(k => { const y = mid - Y.clamp(smooth(k, 'p', 7), -9, 9) / 9 * H * .16, h = 7 + smooth(k, 'v', 4) * max; return [F[k].t * px, y, h]; }); for (const [dx, dy, fill, line] of [[4, 6, 'rgba(30,20,32,.45)', 0], [0, 0, '#FFD23F', 1]]) { c.beginPath(); P.forEach(([x, y, h], i) => c[i ? 'lineTo' : 'moveTo'](x + dx, y - h + dy)); for (let i = P.length - 1; i >= 0; i--) c.lineTo(P[i][0] + dx, P[i][1] + P[i][2] + dy); c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = '#1E1420'; c.lineWidth = 3.5; c.lineJoin = 'round'; c.stroke(); } } } run = []; };
      const block = (a, b, open) => { if (b - a < .28) return; const x = a * px, w = (b - a) * px; c.fillStyle = open ? 'rgba(23,184,166,.95)' : 'rgba(23,184,166,.7)'; c.strokeStyle = '#1E1420'; c.lineWidth = 3; const h = Math.min(40, H * .34); c.beginPath(); if (c.roundRect) c.roundRect(x + 3, mid - h / 2, Math.max(6, w - 6), h, 10); else c.rect(x + 3, mid - h / 2, Math.max(6, w - 6), h); c.fill(); c.stroke(); if (w > 34) { c.fillStyle = '#1E1420'; c.font = `700 ${Math.min(20, h * .55)}px Signika, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText((b - a).toFixed(1) + ' s', x + w / 2, mid + 1); } };
      F.forEach((g, k) => { if (g.on) { if (lastOn != null && !run.length) block(lastOn, g.t, false); run.push(k); lastOn = g.t; } else flush(); }); const talking = run.length > 0; flush(); if (!talking && lastOn != null && now != null) block(lastOn, end, true);
    };
    new ResizeObserver(size).observe(canvas); size();
    return { set(f, now) { F = f; draw(now); }, clear() { F = []; draw(); } };
  };
})(window);
