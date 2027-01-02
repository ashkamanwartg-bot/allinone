/* Paper Replay: the moving picture. Canvas is 800 × 600 units. Shapes are SVG, words and formulas sit in a layer above.
   Every part drawn by a step plays in order. k.at('<') plays the next part together with the last one. */
(() => {
'use strict';
const NS = 'http://www.w3.org/2000/svg', { T, clamp, calm, au } = C;
const K = { ink: '#16213A', blue: '#2347D9', red: '#E5322D', green: '#0B8A57', gold: '#F2A200', pink: '#CF2F86', grey: '#7B8496', lb: '#BFD0FF', lr: '#FFC7C2', lg: '#B5EBCF', ly: '#FFE28A', lp: '#FBC6E2', white: '#fff' };
const n1 = v => Math.round(v * 10) / 10;
/* shapes as text */
const D = {
  L: (a, b, c, d, col = K.ink, w = 5, dash = '') => `<path d="M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash === 1 ? '4 13' : dash}"` : ''}/>`,
  P: (d, fill = 'none', col = K.ink, w = 5, dash = '') => `<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash === 1 ? '4 13' : dash}"` : ''}/>`,
  C: (x, y, r, fill = 'none', col = K.ink, w = 5) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, r))}" fill="${fill}" stroke="${col}" stroke-width="${w}"/>`,
  R: (x, y, w, h, fill = 'none', col = K.ink, sw = 5, r = 8) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" fill="${fill}" stroke="${col}" stroke-width="${sw}"/>`,
  G: (pts, fill = 'none', col = K.ink, w = 5) => `<path d="M${pts.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L')}Z" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`,
  A: (a, b, c, d, col = K.ink, w = 6) => { const t = Math.atan2(d - b, c - a), h = 12 + w * 1.6, q = s => `${n1(c - h * Math.cos(t + s))} ${n1(d - h * Math.sin(t + s))}`, l = Math.hypot(c - a, d - b); if (l < 3) return ''; const e = Math.min(h * 0.7, l); return `<path d="M${n1(a)} ${n1(b)}L${n1(c - e * Math.cos(t))} ${n1(d - e * Math.sin(t))}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path class="hd" d="M${n1(c)} ${n1(d)}L${q(0.45)}L${q(-0.45)}Z" fill="${col}" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>`; },
  arc: (x, y, r, a, b) => { const p = [], n = Math.max(2, Math.ceil(Math.abs(b - a) / 0.08)); for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; p.push(`${n1(x + r * Math.cos(t))} ${n1(y - r * Math.sin(t))}`); } return 'M' + p.join('L'); }
};
/* isometric camera for space pictures: z goes up */
const cam = (ox, oy, s, turn = 0.6, tilt = 0.42) => (x, y, z) => { const a = x * Math.cos(turn) - y * Math.sin(turn), b = x * Math.sin(turn) + y * Math.cos(turn); return [ox + a * s, oy + b * s * Math.sin(tilt) - z * s * Math.cos(tilt)]; };

function Scene(host, ctl) {
  host.innerHTML = '<svg viewBox="0 0 800 600" aria-hidden="true"></svg><div class="ov"></div>'; ctl.innerHTML = '';
  const svg = host.firstChild, ov = host.lastChild; let tl = gsap.timeline(), at = null, objs = [];
  const k = {}, pos = () => { const p = at === null ? '>-0.12' : at; at = null; return p; };
  k.at = p => { at = p; return k; };
  k.wait = s => { tl.to({}, { duration: s }); return k; };
  const keep = e => { objs.push(e); return e; };
  /* k.s(shapes, {m}): m is draw (default), pop or fade */
  k.s = (str, o = {}) => {
    const g = document.createElementNS(NS, 'g'); g.innerHTML = str; svg.append(g); keep(g); const p = pos(), d = o.d || 0.55;
    if (o.m === 'pop') { gsap.set(g, { transformOrigin: '50% 50%' }); tl.from(g, { scale: 0.2, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, p); }
    else if (o.m === 'fade') tl.from(g, { opacity: 0, duration: 0.45 }, p);
    else {
      const a = [...g.querySelectorAll('path,circle,rect')].filter(e => !e.classList.contains('hd')); tl.addLabel('d' + objs.length, p); const lb = 'd' + objs.length;
      a.forEach(e => { if (e.getAttribute('stroke-dasharray')) { tl.from(e, { opacity: 0, duration: 0.4 }, lb); return; } e.setAttribute('pathLength', 1); tl.fromTo(e, { strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: d, ease: 'power2.inOut', onComplete: () => { e.style.strokeDasharray = 'none'; } }, lb); });
      g.querySelectorAll('.hd').forEach(e => tl.from(e, { opacity: 0, duration: 0.15 }, lb + '+=' + d * 0.85));
    }
    return g;
  };
  k.line = (a, b, c, d, col, w, dash) => k.s(D.L(a, b, c, d, col, w, dash));
  k.arrow = (a, b, c, d, col, w) => k.s(D.A(a, b, c, d, col, w));
  k.circ = (x, y, r, fill, col, w) => k.s(D.C(x, y, r, fill, col, w), fill && fill !== 'none' ? { m: 'pop' } : {});
  k.rect = (x, y, w, h, fill, col, sw, r) => k.s(D.R(x, y, w, h, fill, col, sw, r), { m: 'pop' });
  k.path = (d, fill, col, w, dash) => k.s(D.P(d, fill, col, w, dash), fill && fill !== 'none' ? { m: 'fade' } : {});
  const place = (e, x, y) => { e.style.left = x / 8 + '%'; e.style.top = y / 6 + '%'; };
  const mk = (str, x, y, o = {}) => { const e = document.createElement('div'); e.className = 'tx' + (o.box ? ' box' : ''); e.style.fontSize = (o.z || 36) / 8 + 'cqw'; if (o.c) e.style.color = o.c; if (o.box && o.box !== 1) e.style.background = o.box; e.innerHTML = T(str, { big: 1 }); place(e, x, y); e.dataset.al = o.al || 'c'; return e; };
  const anchor = e => gsap.set(e, { xPercent: { c: -50, l: 0, r: -100 }[e.dataset.al], yPercent: -50 });
  k.t = (str, x, y, o = {}) => { const e = mk(str, x, y, o); ov.append(e); anchor(e); keep(e); tl.from(e, { opacity: 0, scale: 0.5, duration: 0.38, ease: 'back.out(1.8)' }, pos()); return e; };
  k.tx = (e, str) => { tl.to(e, { opacity: 0, duration: 0.15, onComplete: () => { e.innerHTML = T(str, { big: 1 }); } }, pos()); tl.to(e, { opacity: 1, duration: 0.25 }); return e; };
  k.mv = (e, x, y, d = 0.7) => { tl.to(e, { left: x / 8 + '%', top: y / 6 + '%', duration: d, ease: 'power2.inOut' }, pos()); return e; };
  k.out = (...e) => { tl.to(e.flat().map(x => x.g ? [x.g, x.o] : x).flat(), { autoAlpha: 0, duration: 0.3 }, pos()); return k; };
  k.dim = (...e) => { tl.to(e.flat(), { opacity: 0.25, duration: 0.3 }, pos()); return k; };
  k.glow = (...e) => { tl.to(e.flat(), { scale: 1.18, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.08 }, pos()); return k; };
  k.hi = (e, c) => { tl.to([e].flat(), { backgroundColor: c, duration: 0.3, stagger: 0.07 }, pos()); return k; };
  k.clear = () => { const o = objs; objs = []; if (o.length) { const p = pos(); tl.to(o, { autoAlpha: 0, duration: 0.28 }, p === '>-0.12' ? '>' : p); } return k; };
  /* a picture that depends on one number: draw(v) gives [shapes, [[text, x, y, size, colour, align], …]] */
  k.dyn = (draw, v0) => {
    const g = document.createElementNS(NS, 'g'), o = document.createElement('div'); svg.append(g); ov.append(o); keep(g); keep(o);
    const d = { g, o, v: v0, set(v) { d.v = v; const r = draw(v); g.innerHTML = r[0]; o.replaceChildren(...(r[1] || []).map(a => { const e = mk(a[0], a[1], a[2], { z: a[3], c: a[4], al: a[5], box: a[6] }); anchor(e); return e; })); } };
    d.set(v0); tl.from([g, o], { opacity: 0, duration: 0.45 }, pos()); return d;
  };
  k.val = (d, to, dur = 1.4, from) => { const q = { v: 0 }; let a = 0; tl.to(q, { v: 1, duration: dur, ease: 'power1.inOut', onStart: () => { a = from === undefined ? d.v : from; }, onUpdate: () => d.set(a + (to - a) * q.v), onComplete: () => d.set(to) }, pos()); return k; };
  /* slider under the picture. goal: [value, tolerance, message] */
  k.slider = o => {
    ctl.innerHTML = `<label><span class="sl">${T(o.l)}</span><input type="range" min="${o.a}" max="${o.b}" step="${o.s || 0.01}" value="${o.v}"><output></output></label>${o.g ? `<p class="goal">${T(o.g)}</p>` : ''}`;
    const i = ctl.querySelector('input'), out = ctl.querySelector('output'), f = o.f || (v => String(Math.round(v * 100) / 100)); out.textContent = f(+o.v); let won = false;
    i.setAttribute('aria-valuetext', f(+o.v));
    i.addEventListener('input', () => { tl.progress(1); const v = +i.value; out.textContent = f(v); i.setAttribute('aria-valuetext', f(v)); o.on(v); au.glide((v - o.a) / (o.b - o.a)); if (o.goal && !won && Math.abs(v - o.goal[0]) <= o.goal[1]) { won = true; const p = ctl.querySelector('.goal'); if (p) { p.innerHTML = T(o.goal[2]); p.classList.add('got'); } au.right(3); } });
    requestAnimationFrame(() => window.APPFIT && APPFIT());
  };
  k.grid = (rows, x, y, o = {}) => {
    const cw = o.cw || 90, ch = o.ch || 70, R = rows.length, W = rows[0].length, x0 = x - cw * W / 2, y0 = y - ch * R / 2;
    if (o.br !== 0) { const l = x0 - 8, r = x0 + cw * W + 8, t = y0 - 4, b = y0 + ch * R + 4; k.s(D.P(`M${l + 16} ${t}H${l}V${b}H${l + 16}`) + D.P(`M${r - 16} ${t}H${r}V${b}H${r - 16}`)); }
    const c = rows.map((q, i) => q.map((v, j) => { const e = mk(String(v), x0 + cw * (j + 0.5), y0 + ch * (i + 0.5), { z: o.z || 38, c: o.c }); e.classList.add('cell'); ov.append(e); anchor(e); keep(e); return e; }));
    tl.from(c.flat(), { opacity: 0, scale: 0.4, duration: 0.3, stagger: 0.04, ease: 'back.out(2)' }, pos()); return c;
  };
  k.axes = o => {
    const [l, t, r, b] = o.box || [50, 40, 760, 560], [xa, xb] = o.x, [ya, yb] = o.y, X = v => l + (v - xa) / (xb - xa) * (r - l), Y = v => b - (v - ya) / (yb - ya) * (b - t), P = { X, Y };
    const ox = clamp(0, xa, xb), oy = clamp(0, ya, yb); let s = D.A(l - 14, Y(oy), r + 18, Y(oy), K.ink, 4) + D.A(X(ox), b + 14, X(ox), t - 18, K.ink, 4);
    (o.xt || []).forEach(v => { s += D.L(X(v[0]), Y(oy) - 8, X(v[0]), Y(oy) + 8, K.ink, 4); }); (o.yt || []).forEach(v => { s += D.L(X(ox) - 8, Y(v[0]), X(ox) + 8, Y(v[0]), K.ink, 4); });
    k.s(s, { m: 'fade' }); const q = { z: o.z || 30 };
    (o.xt || []).forEach(v => { at = '<'; k.t(v[1] === undefined ? String(v[0]).replace('-', '−') : v[1], X(v[0]), Y(oy) + (v[2] || 32), q); }); (o.yt || []).forEach(v => { at = '<'; k.t(v[1] === undefined ? String(v[0]).replace('-', '−') : v[1], X(ox) + (v[2] || -16), Y(v[0]), { ...q, al: (v[2] || -1) < 0 ? 'r' : 'l' }); });
    P.pts = (f, p, e, n = 140) => { const a = []; for (let i = 0; i <= n; i++) { const x = p + (e - p) * i / n; a.push([X(x), Y(f(x))]); } return a; };
    P.d = (f, p, e) => 'M' + P.pts(f, p, e).map(a => n1(a[0]) + ' ' + n1(a[1])).join('L');
    P.aD = (f, g, p, e, fill, c = 'none', w = 0) => D.G([...P.pts(f, p, e, 80), ...P.pts(g, p, e, 80).reverse()], fill, c, w);
    P.curve = (f, p, e, c = K.blue, u = {}) => k.s(D.P(P.d(f, p, e), 'none', c, u.w || 7, u.dash), { d: u.d || 0.9 });
    P.area = (f, g, p, e, fill = K.ly) => k.s(P.aD(f, g, p, e, fill), { m: 'fade' });
    P.seg = (a, c, d, e, col = K.ink, w = 5, dash) => k.s(D.L(X(a), Y(c), X(d), Y(e), col, w, dash));
    P.t = (str, x, y, u) => k.t(str, X(x), Y(y), u);
    P.dot = (x, y, c = K.red, lab, dx = 0, dy = -34, z = 32) => { const e = k.s(D.C(X(x), Y(y), 11, c), { m: 'pop' }); if (lab) { at = '<'; k.t(lab, X(x) + dx, Y(y) + dy, { z, c }); } return e; };
    return P;
  };
  let shown = -1;
  const one = (fn, fast) => { tl.progress(1); tl = gsap.timeline(); at = null; ctl.innerHTML = ''; if (fn) fn(k); if (fast || calm.matches) tl.progress(1); window.APPFIT && APPFIT(); };
  return {
    k, get shown() { return shown; },
    go(fns, i) { if (i === shown + 1) { one(fns[i], false); } else { gsap.killTweensOf(objs); tl.kill(); svg.replaceChildren(); ov.replaceChildren(); objs = []; tl = gsap.timeline(); for (let j = 0; j <= i; j++) one(fns[j], j < i); } shown = i; },
    replay(fns) { const i = shown; shown = -9; this.go(fns, i); }, kill() { tl.kill(); }
  };
}
window.Scene = Scene; window.KIT = { K, D, cam, clamp, pi: Math.PI };
})();
