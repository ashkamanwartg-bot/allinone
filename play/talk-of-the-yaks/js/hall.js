/* The hall: mountains outside, yaks inside, Tuft on the stage and the Drone. Everything is drawn here, no image files.
   A yak's mood is one class name (doze, meh, up, hold, fid, joy); css/style.css moves the face. */
(function (root) {
  const Y = root.Y, NS = 'http://www.w3.org/2000/svg';
  const WOOL = [['#8A5230', '#643718', '#F1D3A8'], ['#5B6B8C', '#3C4966', '#D9DEEA'], ['#B5642F', '#86431A', '#F7D9AE'], ['#EBD6AE', '#C3A46E', '#FFF6E2'], ['#6E4A5E', '#4C2F40', '#EBCDD6'], ['#4F6F63', '#334C43', '#D5E6D6']];
  const EXTRA = [
    '', '<path d="M22 97q28 15 56 0l3 12q-31 15-62 0z" fill="#E23D3D" stroke="#1E1420" stroke-width="3"/><path d="M66 104l3 18 12-3-5-18z" fill="#E23D3D" stroke="#1E1420" stroke-width="3" stroke-linejoin="round"/>',
    '<g class="xt"><circle cx="35" cy="55" r="13.5" fill="none" stroke="#1E1420" stroke-width="3.4"/><circle cx="65" cy="55" r="13.5" fill="none" stroke="#1E1420" stroke-width="3.4"/><path d="M48.5 54q1.5-2 3 0" fill="none" stroke="#1E1420" stroke-width="3.4"/></g>',
    '<path d="M30 24q20-30 40 0z" fill="#FFC83D" stroke="#1E1420" stroke-width="3" stroke-linejoin="round"/><path d="M24 25q26-9 52 0" fill="none" stroke="#1E1420" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="6" r="5" fill="#fff" stroke="#1E1420" stroke-width="3"/>',
    '', '<g transform="translate(77 28)"><circle r="4.5" fill="#FFC83D"/><g fill="#FF8FB1" stroke="#1E1420" stroke-width="2"><circle cx="0" cy="-7.5" r="4.6"/><circle cx="7" cy="-2.4" r="4.6"/><circle cx="4.5" cy="6" r="4.6"/><circle cx="-4.5" cy="6" r="4.6"/><circle cx="-7" cy="-2.4" r="4.6"/></g><circle r="4" fill="#FFC83D" stroke="#1E1420" stroke-width="2"/></g>', '',
    '<path d="M24 98l26 9-26 9zM76 98l-26 9 26 9z" fill="#17B8A6" stroke="#1E1420" stroke-width="3" stroke-linejoin="round"/>'];
  /* one yak in a 100 x 120 box */
  const yak = i => { const [c, d, m] = WOOL[(i * 5 + (i >> 2)) % WOOL.length], x = EXTRA[(i * 3 + 1) % EXTRA.length], ink = 'stroke="#1E1420" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
    const eye = ex => `<g class="eye"><circle cx="${ex}" cy="55" r="9.6" fill="#fff" ${ink}/><circle class="pu" cx="${ex}" cy="55" r="4.7" fill="#1E1420"/><circle class="pu" cx="${ex + 1.8}" cy="53" r="1.5" fill="#fff"/><path class="lid" d="M${ex - 11} 55a11 11 0 0 1 22 0q-11 5-22 0z" fill="${c}" ${ink}/></g><path class="smile" d="M${ex - 8} 57q8-10 16 0" fill="none" ${ink}/>`;
    return `<g class="bob"><path d="M10 122q-4-34 16-44h48q20 10 16 44z" fill="${d}" ${ink}/>
      <path d="M31 32C12 33 3 18 11 3c4 12 13 15 25 15z" fill="#FFF3DC" ${ink}/><path d="M69 32c19 1 28-14 20-29-4 12-13 15-25 15z" fill="#FFF3DC" ${ink}/>
      <g class="ear l"><path d="M20 47Q2 40 1 52q3 12 19 7z" fill="${d}" ${ink}/></g><g class="ear r"><path d="M80 47q18-7 19 5-3 12-19 7z" fill="${d}" ${ink}/></g>
      <path d="M50 14c-23 0-34 18-33 40 0 9-4 14-3 25l9-4-1 13 10-6 4 11 7-8h14l7 8 4-11 10 6-1-13 9 4c1-11-3-16-3-25 1-22-10-40-33-40z" fill="${c}" ${ink}/>
      ${eye(35)}${eye(65)}
      <path class="fr" d="M27 37q2-22 23-24 21 2 23 24-6-1-9-7-2 8-7 9-5-4-6-9-3 7-8 9-4-3-6-9-4 6-10 7z" fill="${d}" ${ink}/>
      <path d="M50 66c-17 0-24 8-23 17 1 10 11 14 23 14s22-4 23-14c1-9-6-17-23-17z" fill="${m}" ${ink}/><ellipse cx="42" cy="75" rx="3" ry="2.2" fill="#1E1420"/><ellipse cx="58" cy="75" rx="3" ry="2.2" fill="#1E1420"/>
      <path class="mo m-line" d="M42 86q8 3 16 0" fill="none" ${ink}/><ellipse class="mo m-oh" cx="50" cy="87" rx="4.6" ry="5.4" fill="#7A1F2B" ${ink}/><path class="mo m-wave" d="M40 87q4-4 7 0t7 0 6-1" fill="none" ${ink}/><path class="mo m-joy" d="M37 82q13 5 26 0-2 13-13 13T37 82z" fill="#7A1F2B" ${ink}/><ellipse class="mo m-yawn" cx="50" cy="86" rx="8" ry="9" fill="#7A1F2B" ${ink}/>
      ${x}</g><g class="zz" fill="#FFF3DC" stroke="#1E1420" stroke-width="1.6" paint-order="stroke" font-family="Chango" font-size="17"><text x="80" y="22">z</text><text x="92" y="8" font-size="12">z</text></g>`; };

  /* Tuft, 200 x 260, standing */
  const TUFT = `<g class="tuft" data-mood="shy"><ellipse cx="100" cy="250" rx="62" ry="8" fill="#1E1420" opacity=".35"/><g class="tb" stroke="#1E1420" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <g class="legs"><path d="M66 206v36h26v-34z" fill="#C98B4A"/><path d="M108 208v34h26v-36z" fill="#C98B4A"/><path d="M64 236h30v12H64zM106 236h30v12h-30z" fill="#4A2C1A"/></g>
    <g class="arm al"><path d="M48 158q-26 14-22 40 12 6 20-4 0-16 16-22z" fill="#E3A65C"/><path d="M26 196q8 8 20-2l-2 12q-10 7-18 0z" fill="#4A2C1A"/></g><g class="arm ar"><path d="M152 158q26 14 22 40-12 6-20-4 0-16-16-22z" fill="#E3A65C"/><path d="M174 196q-8 8-20-2l2 12q10 7 18 0z" fill="#4A2C1A"/></g>
    <path d="M100 112c-42 0-60 34-58 70l-6 20 16-5 4 18 16-9 12 13 16-10 16 10 12-13 16 9 4-18 16 5-6-20c2-36-16-70-58-70z" fill="#E3A65C"/>
    <g class="th"><path d="M58 52C40 52 34 38 40 26c5 9 13 12 24 13zM142 52c18 0 24-14 18-26-5 9-13 12-24 13z" fill="#FFF3DC"/><g class="ear l"><path d="M46 78q-28-6-30 10 6 16 32 6z" fill="#C98B4A"/></g><g class="ear r"><path d="M154 78q28-6 30 10-6 16-32 6z" fill="#C98B4A"/></g>
      <path d="M100 24c-38 0-56 26-55 56 0 14 4 26 12 34h86c8-8 12-20 12-34 1-30-17-56-55-56z" fill="#EDB46A"/>
      <g class="te"><circle cx="78" cy="82" r="13" fill="#fff"/><circle cx="122" cy="82" r="13" fill="#fff"/><circle class="pu" cx="79" cy="83" r="6.5" fill="#1E1420" stroke="none"/><circle class="pu" cx="121" cy="83" r="6.5" fill="#1E1420" stroke="none"/><circle cx="82" cy="80" r="2.2" fill="#fff" stroke="none"/><circle cx="124" cy="80" r="2.2" fill="#fff" stroke="none"/></g>
      <path d="M100 94c-24 0-35 11-34 24 1 14 16 20 34 20s33-6 34-20c1-13-10-24-34-24z" fill="#FFE9C9"/><ellipse cx="89" cy="107" rx="4" ry="3" fill="#1E1420" stroke="none"/><ellipse cx="111" cy="107" rx="4" ry="3" fill="#1E1420" stroke="none"/>
      <path class="tm t-line" d="M88 122q12 6 24 0" fill="none"/><path class="tm t-shy" d="M88 124q4-5 8 0t8 0 8 0" fill="none"/><ellipse class="tm t-talk" cx="100" cy="123" rx="11" ry="8" fill="#7A1F2B"/><path class="tm t-joy" d="M80 117q20 8 40 0-3 20-20 20t-20-20z" fill="#7A1F2B"/>
      <g class="fringe"><path d="M44 74q4-54 56-54t56 54q-8 16-12 24-6-6-10-18-4 14-12 20-7-6-10-18-4 14-12 20-8-6-12-20-3 12-10 18-7-6-10-18-4 12-12 16-8-8-12-24z" fill="#B8763A"/></g></g>
    <path d="M58 140q42 22 84 0l4 16q-46 24-92 0z" fill="#E23D3D"/><path d="M120 154l6 34 18-5-8-34z" fill="#E23D3D"/></g></g>`;
  /* the Drone: a bagpipe that hates silence */
  Y.droneArt = `<g class="drone" stroke="#1E1420" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M34 34L20 2h13l13 30zM52 30L48-6h13l3 36zM70 34L78 0h13L83 38z" fill="#4A2C1A"/><path d="M18-1h17M46-9h17M76-3h17" stroke="#FFC83D" stroke-width="7"/><path d="M12 62c-2-22 18-34 42-34s50 10 50 32-22 36-48 36S14 86 12 62z" fill="#3E8E5A"/><path d="M34 33q-8 28 6 59M62 28q-8 34 2 68M88 36q-8 28-2 50M13 58q46-12 90 0M18 78q40-10 80 0" fill="none" stroke="#C8E04A" stroke-width="3"/><circle cx="42" cy="58" r="8.5" fill="#fff"/><circle cx="72" cy="58" r="8.5" fill="#fff"/><circle cx="43" cy="60" r="3.6" fill="#1E1420" stroke="none"/><circle cx="71" cy="60" r="3.6" fill="#1E1420" stroke="none"/><path d="M31 46l19 6M83 46l-19 6" stroke-width="5.5"/><path d="M46 78q11-7 22 0" fill="none"/></g>`;

  let uid = 0; const back = (W, H, floor, u) => { const win = (x, w) => { const h = floor * .5, y = floor * .1, r = w / 2; return `<g><path d="M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0v${h - r}z" fill="url(#ySky${u})" stroke="#1E1420" stroke-width="5"/><clipPath id="yc${u}_${Math.round(x)}"><path d="M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0v${h - r}z"/></clipPath><g clip-path="url(#yc${u}_${Math.round(x)})"><circle cx="${x + w * .72}" cy="${y + h * .26}" r="${w * .11}" fill="#FFF3DC"/><path d="M${x - 10} ${y + h}L${x + w * .3} ${y + h * .42}l${w * .16} ${h * .2} ${w * .2} ${-h * .24}L${x + w + 14} ${y + h}z" fill="#33508F" stroke="#1E1420" stroke-width="3"/><path d="M${x + w * .3} ${y + h * .42}l${-w * .1} ${h * .18} ${w * .1} ${-h * .04} ${w * .07} ${h * .06} ${w * .04} ${-h * .06}zM${x + w * .66} ${y + h * .38}l${-w * .1} ${h * .16} ${w * .09} ${-h * .03} ${w * .1} ${h * .06}z" fill="#fff"/></g><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h * .55}h${w}" stroke="#1E1420" stroke-width="4"/></g>`; };
    const lamp = x => `<g class="lamp"><path d="M${x} 0v${floor * .1}" stroke="#1E1420" stroke-width="4"/><circle cx="${x}" cy="${floor * .16}" r="${floor * .17}" fill="#FFC83D" opacity=".17"/><path d="M${x - floor * .045} ${floor * .1}h${floor * .09}l${floor * .02} ${floor * .1}h${-floor * .13}z" fill="#FFC83D" stroke="#1E1420" stroke-width="3.5" stroke-linejoin="round"/></g>`;
    const n = W > 620 ? 3 : 2, w = Math.min(W * .18, floor * .42); let o = ''; for (let i = 0; i < n; i++) o += win(W * (i + .5) / n - w / 2, w); for (let i = 0; i <= n; i++) o += lamp(W * i / n + (i === 0 ? 26 : i === n ? -26 : 0));
    const beams = Array.from({ length: Math.ceil(W / 90) + 1 }, (_, i) => `<path d="M${i * 90} 0V${floor}" stroke="#7E2A22" stroke-width="3" opacity=".55"/>`).join('');
    return `<defs><linearGradient id="ySky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14255A"/><stop offset="1" stop-color="#4E86C6"/></linearGradient><linearGradient id="yWall${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E2F25"/><stop offset="1" stop-color="#C2512F"/></linearGradient><linearGradient id="yFloor${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2418"/><stop offset="1" stop-color="#2E1218"/></linearGradient><pattern id="yDot${u}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4" cy="4" r="2.4" fill="#1E1420" opacity=".13"/></pattern></defs>
      <rect width="${W}" height="${floor}" fill="url(#yWall${u})"/>${beams}<rect width="${W}" height="${floor}" fill="url(#yDot${u})"/>${o}<path d="M0 ${floor}h${W}" stroke="#1E1420" stroke-width="5"/><rect y="${floor}" width="${W}" height="${H - floor}" fill="url(#yFloor${u})"/>`; };

  /* where the yaks sit: far rows small, near rows big */
  const seats = (n, W, H, left) => {
    if (!n) return []; const unit = Math.min(H * .5, W * .3, 200);
    if (n === 1) return [{ x: (W + left) / 2, y: H * .985, s: Math.min(unit * 1.45, H * .84) }];
    if (n <= 5) { const s = Math.min(unit * 1.15, (W - left) / n / .84); return Array.from({ length: n }, (_, i) => ({ x: left + (W - left) * (i + .5) / n, y: H * (.97 + (i % 2) * .02), s: s * (i % 2 ? 1 : .94) })); }
    const out = [], R = W > 560 ? 4 : 4; for (let r = 0; r < R; r++) { const t = r / (R - 1), s = unit * (.44 + .5 * t), y = H * (.55 + .47 * t), step = s * (.98 - .08 * t), x0 = r === R - 1 ? left : r === R - 2 ? left * .75 : 0, c = Math.max(2, Math.floor((W - x0) / step) + (r % 2 ? 0 : 1)), wide = (W - x0) / c; for (let i = 0; i < c; i++) out.push({ x: x0 + wide * (i + .5) + (r % 2 ? wide * .1 : -wide * .08), y, s }); }
    return n >= 50 ? out : out.filter((_, i) => i % 2 === 0 || i > out.length * .6);
  };

  Y.hall = (host, o = {}) => { const u = ++uid;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'hall'); svg.setAttribute('aria-hidden', 'true'); host.prepend(svg);
    let n = 50, W = 0, H = 0, yaks = [], mood = 'meh', tuft = 'shy', el = null, timers = [];
    const later = (f, ms) => { if (Y.fast) return f(); const id = setTimeout(f, ms); timers.push(id); };
    const set = (k, m) => { const y = yaks[k]; if (y && y.m !== m) { y.g.classList.remove(y.m); y.g.classList.add(m); y.m = m; } };
    const api = {
      get count() { return yaks.length; }, get W() { return W; }, get H() { return H; },
      size(k) { if (k !== n || !yaks.length) { n = k; build(); } },
      all(m, spread = 0) { timers.forEach(clearTimeout); timers = []; mood = m; yaks.forEach((_, k) => spread ? later(() => set(k, m), (k * 37 % 11) / 11 * spread) : set(k, m)); },
      /* part of the hall looks up; the rest keep their mood */
      some(share, m, rest = 'meh') { timers.forEach(clearTimeout); timers = []; const c = Math.round(yaks.length * share); const order = yaks.map((_, k) => k).sort((a, b) => (a * 7919 % 101) - (b * 7919 % 101)); order.forEach((k, j) => set(k, j < c ? m : rest)); return c; },
      looking: () => yaks.filter(y => y.m === 'hold' || y.m === 'up' || y.m === 'joy').length,
      one(k, m) { set(((k % yaks.length) + yaks.length) % yaks.length, m); }, tuft(m) { tuft = m; if (el) el.dataset.mood = m; },
      burst(word, x = .5, y = .4) { if (!W || Y.fast) return; const s = Math.min(W * .15, 92), g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'burst'); g.setAttribute('transform', `translate(${W * x} ${H * y})`); g.innerHTML = `<g><path d="${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, r = i % 2 ? 1.05 : 1.55; return `${i ? 'L' : 'M'}${(Math.cos(a) * r * s * 1.35).toFixed(1)} ${(Math.sin(a) * r * s * .7).toFixed(1)}`; }).join('')}z" fill="#FFC83D" stroke="#1E1420" stroke-width="6" stroke-linejoin="round"/><text text-anchor="middle" y="${s * .2}" font-family="Chango" font-size="${s * (word.length > 6 ? .46 : .6)}" fill="#E23D3D" stroke="#1E1420" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${Y.esc(word)}</text></g>`; svg.append(g); setTimeout(() => g.remove(), 1500); }
    };
    function build() {
      W = Math.round(host.clientWidth); H = Math.round(host.clientHeight - (parseFloat(getComputedStyle(host).getPropertyValue('--rib')) || 0)); if (W < 40 || H < 40) return; timers.forEach(clearTimeout); timers = [];
      const floor = H * .62, th = o.poster ? Math.min(H * .66, W * .5) : Math.min(H * .74, W * .36, 330), tw = th * 200 / 260, left = o.poster ? 0 : tw * .86, tx = o.poster ? W * .97 - tw : W * .008; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
      const S = seats(n, W, H, left), order = S.map((_, k) => k); svg.innerHTML = back(W, H, floor, u) + `<g class="crowd">${order.map(k => `<g transform="translate(${(S[k].x - S[k].s / 2).toFixed(1)} ${(S[k].y - S[k].s * 1.08).toFixed(1)}) scale(${(S[k].s / 100).toFixed(3)})"><g class="yak ${mood}" style="--k:${(k * 37 % 11) / 11}">${yak(k)}</g></g>`).join('')}</g><g transform="translate(${tx} ${H - th * .985}) scale(${(th / 260).toFixed(3)})">${TUFT}</g>`;
      host.style.setProperty('--tx', Math.round(tw * .9 + W * .008) + 'px'); yaks = [...svg.querySelectorAll('.yak')].map(g => ({ g, m: mood })); el = svg.querySelector('.tuft'); el.dataset.mood = tuft;
    }
    new ResizeObserver(() => { const w = Math.round(host.clientWidth), h = Math.round(host.clientHeight - (parseFloat(getComputedStyle(host).getPropertyValue('--rib')) || 0)); if (w !== W || h !== H) build(); }).observe(host);
    api.fit = build; build(); return api;
  };
  Y.tuftArt = TUFT; Y.yakArt = yak;
})(window);
