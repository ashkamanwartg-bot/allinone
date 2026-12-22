/* Block Comics — joins chapters to the block language: what the workspace holds before, during and after each mission. */
(function (root) {
  'use strict';
  const BC = root.BC, INF = 1e9, memo = {};
  const read = (ch, code) => BC.parse(code, ch.project.procs);
  /* everything needed to run mission i of a chapter (i counts from 0) */
  BC.mission = (ch, i) => {
    const id = ch.id + ':' + i; if (memo[id]) return memo[id]; const m = ch.missions[i], parts = m.parts.map(([sprite, code]) => ({ sprite, scripts: read(ch, code) }));
    /* defining a block or making a variable is a step of its own */
    const extra = (m.needs || []).map(name => ({ t: 'var', name, sprite: parts[0].sprite })); const list = parts.slice(); list.start = parts[0].sprite;
    const steps = BC.steps(list, extra); steps.forEach(s => { if (s.t === 'add' && s.b.op === 'procedures_definition') s.t = 'proc'; });
    return memo[id] = { m, parts, steps, before: BC.after(ch, i - 1) };
  };
  /* {sprite: scripts} once missions 0..i are finished */
  BC.after = (ch, i) => { const out = {}; ch.project.sprites.forEach(s => out[s.name] = []); for (let k = 0; k <= i; k++) for (const [sprite, code] of ch.missions[k].parts) out[sprite] = BC.snapshot(read(ch, code), INF); return out; };
  /* the engine's project for a set of scripts */
  BC.build = (ch, scripts, o = {}) => ({
    backdrops: ch.project.backdrops.map(BC.costume), vars: Object.assign({}, ch.project.vars), show: o.show || [], msgs: ch.project.msgs || [], procs: ch.project.procs || [],
    sprites: ch.project.sprites.map(s => ({ ...s, costumes: s.costumes.map(BC.costume), scripts: scripts[s.name] || [] }))
  });
  BC.showAt = (ch, i) => { for (let k = Math.min(i, ch.missions.length - 1); k >= 0; k--) if (ch.missions[k].show) return ch.missions[k].show; return []; };

  /* ---------- questions ---------- */
  BC.rng = seed => { let s = (seed * 48271 + 11) % 2147483647 || 7; const n = () => (s = (s * 48271) % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) n(); return { n, int: (a, b) => a + Math.floor(n() * (b - a + 1)), pick: l => l[Math.floor(n() * l.length)], mix: l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(n() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; } }; };
  /* question j of a level, for a practice round (round 1 is the first). The same round always gives the same question. */
  BC.question = (ch, level, j, round = 1) => { const src = ch[level][j], q = typeof src === 'function' ? src(BC.rng(ch.id * 1000 + 'emh'.indexOf(level[0]) * 100 + j * 10 + round)) : src; return Object.assign({ id: `${ch.id}-${level}-${j + 1}`, level, ch: ch.id, varies: typeof src === 'function' }, q); };
  BC.repaired = b => b.fix.reduce((c, [x, y]) => { if (!c.includes(x)) throw new Error('Fix does not match: ' + x); return c.replace(x, y); }, b.code);
  BC.LEVELS_Q = ['easy', 'medium', 'hard'];
  BC.flat = scripts => { const out = []; const go = l => l.forEach(b => { out.push(b); if (b.body) go(b.body); if (b.else) go(b.else); }); scripts.forEach(go); return out; };
  /* a small practice stage: one Zuzu, a grid, and the script from the question */
  BC.lab = q => { const code = Array.isArray(q.code) ? q.code.join('\n') : q.code || ''; return { backdrops: [BC.costume('bg-paper')], vars: Object.assign({}, q.vars), show: Object.keys(q.vars || {}), procs: q.procs || [], msgs: [], sprites: [{ name: 'Zuzu', costumes: ['z1', 'z2'].map(BC.costume), x: 0, y: 0, size: 45, rot: 'left-right', scripts: BC.parse(code, q.procs) }] }; };
  /* what the engine says the answer is */
  BC.truth = (q, M) => { const z = M.find('Zuzu'); switch ((q.see || '').split(':')[0]) { case 'x': return +z.x.toFixed(3); case 'y': return +z.y.toFixed(3); case 'size': return z.size; case 'pen': return z.pen.size; case 'var': return M.vars[q.see.slice(4)]; case 'count': { const [, k, d] = q.see.split(':'); return (M.count[k] || 0) / d; } case 'say': return z.say && z.say.t; case 'home': return Math.hypot(z.x, z.y) < 1; } return undefined; };
})(typeof window !== 'undefined' ? window : globalThis);
