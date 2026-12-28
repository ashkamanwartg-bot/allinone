/* What is true about a position. Three pieces or fewer: exact tables. More: Stockfish, running in the background. */
import { Chess } from '../vendor/chess.js'; import { probe3, warm } from './tables.js';
let w = null, queue = Promise.resolve(), ready = null, dead = false;
const boot = () => ready ||= new Promise((res, rej) => { try { w = new Worker(new URL('../vendor/engine/stockfish.js', import.meta.url)); } catch (e) { dead = true; return rej(e); } w.onerror = () => { dead = true; rej(new Error('engine')); }; w.onmessage = e => { const l = String(e.data); if (l.includes('uciok')) { w.postMessage('setoption name Hash value 16'); w.postMessage('isready'); } if (l.includes('readyok')) res(w); }; w.postMessage('uci'); setTimeout(() => rej(new Error('slow engine')), 20000); });
export const wake = () => { boot().catch(() => {}); };
export const men = fen => fen.split(' ')[0].replace(/[^a-z]/gi, '').length;
const run = (fen, ms, lines) => boot().then(() => new Promise(res => { const out = []; w.onmessage = e => { const l = String(e.data), m = l.match(/multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)$/); if (m) out[m[1] - 1] = { cp: m[2] === 'mate' ? (m[3] > 0 ? 10000 - m[3] * 10 : -10000 - m[3] * 10) : +m[3], mate: m[2] === 'mate' ? +m[3] : null, pv: m[4].trim().split(' ') }; if (l.startsWith('bestmove')) res(out.filter(Boolean)); }; w.postMessage('setoption name MultiPV value ' + lines); w.postMessage('position fen ' + fen); w.postMessage('go movetime ' + ms); }));
export const think = (fen, ms = 350, lines = 1) => (queue = queue.catch(() => {}).then(() => run(fen, ms, lines)));
const other = { win: 'loss', loss: 'win', draw: 'draw' };
/* the result for White, with the size of the edge */
export async function verdict(fen, ms = 300) { const g = new Chess(fen), us = fen.split(' ')[1] === 'w', me = r => us ? r : other[r]; if (g.isCheckmate()) return { r: us ? 'loss' : 'win', exact: true, over: 'mate' }; if (g.isStalemate()) return { r: 'draw', exact: true, over: 'stale' }; if (g.isInsufficientMaterial()) return { r: 'draw', exact: true, over: 'bare' };
  if (men(fen) <= 3) return { r: me(probe3(fen).res), exact: true }; const e = await think(fen, ms), cp = (us ? 1 : -1) * e[0].cp; return { r: cp > 280 ? 'win' : cp < -280 ? 'loss' : 'draw', cp, pv: e[0].pv }; }
/* the best move for the side to move, with the longest defence for a lost side */
export async function best(fen, ms = 350) { const g = new Chess(fen), all = g.moves({ verbose: true }); if (!all.length) return null;
  if (men(fen) <= 3) { const v = all.map(m => { const x = new Chess(m.after); if (x.isCheckmate()) return { m, r: 'win', d: 0 }; if (x.isDraw()) return { m, r: 'draw', d: 0 }; const p = probe3(m.after); return { m, r: other[p.res], d: p.dist }; }), rank = { win: 2, draw: 1, loss: 0 }, top = Math.max(...v.map(x => rank[x.r])), ok = v.filter(x => rank[x.r] === top); ok.sort((a, b) => top === 2 ? a.d - b.d : b.d - a.d); return ok[0].m; }
  try { const e = await think(fen, ms); return all.find(m => m.lan === e[0].pv[0]) || all[0]; } catch { return all.find(m => m.captured) || all[0]; } }
export { warm, Chess };
