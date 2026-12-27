/* Centum: a small drawing board. World units in, comic ink out. */
(() => {
'use strict';
const { clamp, COL } = C, INK = COL.ink;
class G {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d'); this.fit(); }
  fit() { const r = this.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); this.w = Math.max(40, r.width); this.h = Math.max(40, r.height); this.cv.width = Math.round(this.w * d); this.cv.height = Math.round(this.h * d); this.c.setTransform(d, 0, 0, d, 0, 0); this.f = clamp(Math.min(this.w / 26, this.h / 17), 14, 27); this.k = clamp(this.f / 20, 0.75, 1.3); }
  clear() { this.c.clearRect(0, 0, this.w, this.h); this.view(0, 1, 0, 1); }
  /* region of world to show; eq keeps circles round; box picks part of the canvas as fractions [left, top, right, bottom] */
  view(x0, x1, y0, y1, o = {}) {
    const p = this.f * 1.1, b = o.box || [0, 0, 1, 1], L = b[0] * this.w + p, R = b[2] * this.w - p, U = b[1] * this.h + p, D = b[3] * this.h - p;
    let sx = (R - L) / (x1 - x0), sy = (D - U) / (y1 - y0); if (o.eq) sx = sy = Math.min(sx, sy);
    this.sx = sx; this.sy = sy; this.ox = (L + R) / 2 - sx * (x0 + x1) / 2; this.oy = (U + D) / 2 + sy * (y0 + y1) / 2; this.R = [x0, x1, y0, y1]; this.B = [L, U, R, D]; return this;
  }
  X(x) { return this.ox + x * this.sx; } Y(y) { return this.oy - y * this.sy; }
  wx(p) { return (p - this.ox) / this.sx; } wy(p) { return (this.oy - p) / this.sy; }
  pen(c = INK, w = 3, dash) { const k = this.c; k.strokeStyle = c; k.lineWidth = w * this.k; k.lineCap = 'round'; k.lineJoin = 'round'; k.setLineDash(dash ? [8 * this.k, 8 * this.k] : []); }
  path(pts, close) { const k = this.c; k.beginPath(); pts.forEach((p, i) => p ? (i && pts[i - 1] ? k.lineTo(this.X(p[0]), this.Y(p[1])) : k.moveTo(this.X(p[0]), this.Y(p[1]))) : 0); if (close) k.closePath(); }
  poly(pts, o = {}) { if (pts.length < 2) return; this.path(pts, o.close !== false); const k = this.c; if (o.fill) { k.globalAlpha = o.a ?? 1; k.fillStyle = o.fill; k.fill(); k.globalAlpha = 1; } if (o.c !== null) { this.pen(o.c, o.w, o.dash); k.stroke(); } }
  line(x1, y1, x2, y2, c, w, dash) { this.path([[x1, y1], [x2, y2]]); this.pen(c, w, dash); this.c.stroke(); }
  arrow(x1, y1, x2, y2, c = INK, w = 5) {
    const a = [this.X(x1), this.Y(y1)], b = [this.X(x2), this.Y(y2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 3) return; const t = Math.atan2(b[1] - a[1], b[0] - a[0]), s = Math.min(16 * this.k, L * 0.6), k = this.c;
    for (const [col, ww] of [[INK, w + 4], [c, w]]) { this.pen(col, ww); k.beginPath(); k.moveTo(...a); k.lineTo(b[0] - Math.cos(t) * s * 0.7, b[1] - Math.sin(t) * s * 0.7); k.stroke(); }
    k.beginPath(); k.moveTo(...b); k.lineTo(b[0] - Math.cos(t - 0.45) * s, b[1] - Math.sin(t - 0.45) * s); k.lineTo(b[0] - Math.cos(t + 0.45) * s, b[1] - Math.sin(t + 0.45) * s); k.closePath(); k.fillStyle = c; this.pen(INK, 2.5); k.fill(); k.stroke();
  }
  plot(f, a, b, c = COL.indigo, o = {}) {
    const n = o.n || 220, pts = [], [, , y0, y1] = this.R, h = (y1 - y0) * 0.6; let prev = null;
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!Number.isFinite(y) || y > y1 + h || y < y0 - h || (prev !== null && Math.abs(y - prev) > (y1 - y0) * 1.2)) { pts.push(null); prev = null; continue; } pts.push([x, y]); prev = y; }
    if (!o.dash && o.ink !== 0) { this.path(pts); this.pen(INK, (o.w || 5) + 4); this.c.stroke(); } this.path(pts); this.pen(c, o.w || 5, o.dash); this.c.stroke();
  }
  area(f, g, a, b, c = COL.yellow, al = 0.7) { if (b <= a) return; const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push([x, f(x)]); } for (let i = 80; i >= 0; i--) { const x = a + (b - a) * i / 80; p.push([x, g(x)]); } this.poly(p, { fill: c, a: al, c: null }); }
  dot(x, y, c = COL.yellow, r = 8) { const k = this.c; k.beginPath(); k.arc(this.X(x), this.Y(y), r * this.k, 0, 7); k.fillStyle = c; this.pen(INK, 3); k.fill(); k.stroke(); }
  circ(x, y, r, o = {}) { const k = this.c; k.beginPath(); k.ellipse(this.X(x), this.Y(y), Math.abs(r * this.sx), Math.abs((o.ry ?? r) * this.sy), 0, o.t0 !== undefined ? -o.t1 : 0, o.t0 !== undefined ? -o.t0 : 7); if (o.fill) { k.globalAlpha = o.a ?? 1; k.fillStyle = o.fill; k.fill(); k.globalAlpha = 1; } if (o.c !== null) { this.pen(o.c, o.w, o.dash); k.stroke(); } }
  /* text at a world point; dx, dy in letter heights */
  text(s, x, y, o = {}) { this.put(s, this.X(x) + (o.dx || 0) * this.f, this.Y(y) - (o.dy || 0) * this.f, o); }
  put(s, px, py, o = {}) {
    const k = this.c, z = this.f * (o.z || 1); k.font = `${o.pop ? '800' : '700'} ${z}px ${o.pop ? 'Bangers,' : ''}'Baloo 2',sans-serif`; k.textAlign = o.al || 'center'; k.textBaseline = 'middle'; k.setLineDash([]); const lines = String(s).split('\n'), lh = z * 1.18;
    if (o.keep !== 0) { const m = Math.max(...lines.map(l => k.measureText(l).width)), pad = 5; const l = k.textAlign === 'left' ? 0 : k.textAlign === 'right' ? m : m / 2; px = clamp(px, pad + l, Math.max(pad + l, this.w - pad - (m - l))); py = clamp(py, z * 0.7, this.h - z * 0.7 - lh * (lines.length - 1)); }
    lines.forEach((l, i) => { k.lineJoin = 'round'; k.lineWidth = z * 0.32; k.strokeStyle = o.halo || '#fff'; k.strokeText(l, px, py + i * lh); k.fillStyle = o.c || INK; k.fillText(l, px, py + i * lh); });
  }
  tag(s, px, py, o = {}) { const k = this.c, z = this.f * (o.z || 1); k.font = `700 ${z}px 'Baloo 2',sans-serif`; const w = k.measureText(s).width + z * 1.1, h = z * 1.6; px = clamp(px, w / 2 + 6, this.w - w / 2 - 6); py = clamp(py, h / 2 + 5, this.h - h / 2 - 7); k.beginPath(); k.roundRect(px - w / 2 + 4, py - h / 2 + 4, w, h, 9); k.fillStyle = INK; k.fill(); k.beginPath(); k.roundRect(px - w / 2, py - h / 2, w, h, 9); k.fillStyle = o.bg || '#fff'; this.pen(INK, 3); k.fill(); k.stroke(); k.fillStyle = o.c || INK; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(s, px, py + z * 0.06); }
  axes(o = {}) {
    const [x0, x1, y0, y1] = this.R, k = this.c, ax = clamp(0, y0, y1), ay = clamp(0, x0, x1);
    if (o.grid) { this.pen('#14163A1c', 1.5); k.beginPath(); for (let x = Math.ceil(x0 / o.grid) * o.grid; x <= x1 + 1e-9; x += o.grid) { k.moveTo(this.X(x), this.Y(y0)); k.lineTo(this.X(x), this.Y(y1)); } const gy = o.gridy || o.grid; for (let y = Math.ceil(y0 / gy) * gy; y <= y1 + 1e-9; y += gy) { k.moveTo(this.X(x0), this.Y(y)); k.lineTo(this.X(x1), this.Y(y)); } k.stroke(); }
    if (o.x !== 0) { this.line(x0, ax, x1, ax, INK, 2.5); if (o.xl) this.text(o.xl, x1, ax, { dy: 0.8, z: 0.85 }); }
    if (o.y !== 0) { this.line(ay, y0, ay, y1, INK, 2.5); if (o.yl) this.text(o.yl, ay, y1, { dx: 0.9, z: 0.85 }); }
    (o.xt || []).forEach(t => { const [v, s] = Array.isArray(t) ? t : [t, String(t).replace('-', '−')]; this.line(v, ax - 4 / this.sy, v, ax + 4 / this.sy, INK, 2.5); this.text(s, v, ax, { dy: -0.95, z: 0.8 }); });
    (o.yt || []).forEach(t => { const [v, s] = Array.isArray(t) ? t : [t, String(t).replace('-', '−')]; this.line(ay - 4 / this.sx, v, ay + 4 / this.sx, v, INK, 2.5); this.text(s, ay, v, { dx: -0.5, z: 0.8, al: 'right' }); });
  }
}
/* 3D point to flat point: turn about the upright axis, then tilt */
G.iso = (x, y, z, turn = 0.6, tilt = 0.45) => { const a = x * Math.cos(turn) - y * Math.sin(turn), b = x * Math.sin(turn) + y * Math.cos(turn); return [a, z * Math.cos(tilt) + b * Math.sin(tilt)]; };
const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u), seg = (u, a, b) => ease((u - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const F2 = (v, d = 2) => { const s = (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d); return s.replace('-', '−'); };
window.STAGE = { G, ease, seg, lerp, F2 };
})();
