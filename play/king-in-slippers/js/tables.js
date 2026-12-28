/* Exact answers for every position with three pieces: king and queen, king and rook, or king and pawn against a lone king.
   Built in a moment on the learner's own device by working backwards from the finished positions. */
const F = s => s & 7, R = s => s >> 3, near = (a, b) => Math.abs(F(a) - F(b)) < 2 && Math.abs(R(a) - R(b)) < 2;
const KM = [...Array(64).keys()].map(s => [...Array(64).keys()].filter(t => t !== s && near(s, t)));
const ROOK = [[1, 0], [-1, 0], [0, 1], [0, -1]], QUEEN = [...ROOK, [1, 1], [1, -1], [-1, 1], [-1, -1]];
const ray = (s, dirs, stop, fn) => { for (const [dx, dy] of dirs) for (let x = F(s) + dx, y = R(s) + dy; x >= 0 && x < 8 && y >= 0 && y < 8; x += dx, y += dy) { const t = y * 8 + x; if (stop(t)) break; if (fn(t) === false) return; } };
const at = (stm, wk, x, bk) => ((stm * 64 + wk) * 64 + x) * 64 + bk;      // stm 0 = strong side to move
const cache = {};

/* piece = 'q' or 'r'. dist[i] = half-moves to mate, or -1 when it is a draw */
function heavy(piece) {
  if (cache[piece]) return cache[piece];
  const D = piece === 'q' ? QUEEN : ROOK, dist = new Int8Array(2 * 64 * 64 * 64).fill(-1), left = new Uint8Array(64 * 64 * 64), hits = new Uint8Array(64);
  let edge = [];
  for (let wk = 0; wk < 64; wk++) for (let x = 0; x < 64; x++) if (x !== wk) {
    hits.fill(0); ray(x, D, t => t === wk, t => { hits[t] = 1; });
    for (let bk = 0; bk < 64; bk++) if (bk !== x && bk !== wk && !near(wk, bk)) {
      const chk = !!hits[bk]; let n = 0, eats = false, beam = null;
      if (chk) { beam = new Uint8Array(64); ray(x, D, t => t === wk, t => { beam[t] = 1; }); /* the king does not hide the squares behind it */ }
      for (const t of KM[bk]) { if (near(t, wk)) continue; if (t === x) { eats = true; continue; } if (!(beam || hits)[t]) n++; }
      const i = at(0, wk, x, bk); left[i] = eats ? 255 : n;
      if (!n && !eats && chk) { dist[at(1, wk, x, bk)] = 0; edge.push([wk, x, bk]); }
      if (chk) dist[i] = -2;                                                                     // strong side to move while giving check: cannot happen
    }
  }
  for (let d = 0; edge.length; d += 2) {
    const won = [];
    for (const [wk, x, bk] of edge) {
      const add = (k, y) => { const i = at(0, k, y, bk); if (dist[i] === -1) { dist[i] = d + 1; won.push([k, y, bk]); } };
      for (const k of KM[wk]) if (k !== x && !near(k, bk) && k !== bk) add(k, x);
      ray(x, D, t => t === wk || t === bk, t => { add(wk, t); });
    }
    edge = [];
    for (const [wk, x, bk] of won) for (const b of KM[bk]) if (b !== x && b !== wk && !near(b, wk)) {
      const c = at(0, wk, x, b); if (left[c] === 255 || !left[c]) continue;
      if (--left[c] === 0) { dist[at(1, wk, x, b)] = d + 2; edge.push([wk, x, b]); }
    }
  }
  return cache[piece] = dist;
}

/* king and pawn. dist = half-moves until the pawn becomes a queen (or rook) that is safe, or -1 when it is a draw */
function pawn() {
  if (cache.p) return cache.p;
  const q = heavy('q'), r = heavy('r'), dist = new Int8Array(2 * 64 * 64 * 64).fill(-1);
  for (let rank = 6; rank >= 1; rank--) for (let f = 0; f < 8; f++) {
    const p = rank * 8 + f, hit = t => R(t) === rank + 1 && Math.abs(F(t) - f) === 1;
    for (let more = true, round = 0; more && round < 120; round++) {
      more = false;
      for (let wk = 0; wk < 64; wk++) if (wk !== p) for (let bk = 0; bk < 64; bk++) if (bk !== p && bk !== wk && !near(wk, bk)) {
        const w = at(0, wk, p, bk), b = at(1, wk, p, bk);
        if (dist[w] < 0 && !hit(bk)) {
          let best = 99; const up = p + 8;
          if (up !== wk && up !== bk) {
            if (rank === 6) { if (q[at(1, wk, up, bk)] >= 0 || r[at(1, wk, up, bk)] >= 0) best = 1; }
            else { const v = dist[at(1, wk, up, bk)]; if (v >= 0) best = v + 1; if (rank === 1 && up + 8 !== wk && up + 8 !== bk) { const v2 = dist[at(1, wk, up + 8, bk)]; if (v2 >= 0) best = Math.min(best, v2 + 1); } }
          }
          for (const k of KM[wk]) if (k !== p && !near(k, bk)) { const v = dist[at(1, k, p, bk)]; if (v >= 0) best = Math.min(best, v + 1); }
          if (best < 99) { dist[w] = best; more = true; }
        }
        if (dist[b] < 0) {
          let n = 0, worst = 0;
          for (const k of KM[bk]) { if (near(k, wk) || hit(k)) continue; if (k === p) { worst = 99; n++; break; } n++; const v = dist[at(0, wk, p, k)]; if (v < 0) { worst = 99; break; } worst = Math.max(worst, v); }
          if (n && worst < 99) { dist[b] = worst + 1; more = true; }
        }
      }
    }
  }
  return cache.p = dist;
}

const table = p => p === 'p' ? pawn() : heavy(p);
/* fen -> { res: 'win' | 'draw' | 'loss' for the side to move, dist } or null when it is not a three-piece position */
export function probe3(fen) {
  const [b, stm] = fen.split(' '), ps = []; let r = 7, f = 0;
  for (const c of b) { if (c === '/') { r--; f = 0; } else if (c > '0' && c < '9') f += +c; else { ps.push([c, r * 8 + f]); f++; } }
  if (ps.length === 2) return { res: 'draw', dist: 0 };
  if (ps.length !== 3) return null;
  const x = ps.find(p => !/k/i.test(p[0])), low = x[0].toLowerCase(), black = x[0] === low, flip = s => black ? s ^ 56 : s;
  if (low === 'b' || low === 'n') return { res: 'draw', dist: 0 };
  const sk = flip(ps.find(p => p[0] === (black ? 'k' : 'K'))[1]), wk = flip(ps.find(p => p[0] === (black ? 'K' : 'k'))[1]), strong = (stm === 'b') === black;
  const d = table(low)[at(strong ? 0 : 1, sk, flip(x[1]), wk)];
  return d < 0 ? { res: 'draw', dist: 0 } : { res: strong ? 'win' : 'loss', dist: d };
}
export const warm = () => { heavy('q'); heavy('r'); pawn(); };
