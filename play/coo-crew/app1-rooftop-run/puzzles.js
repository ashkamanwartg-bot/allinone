/* Rooftop Run: puzzles about steps in order. No screen code here except the little pictures. */
(function (root) {
  'use strict';
  const K = root.Coo, F2 = '#F2584B';
  const cards = list => list.map(c => `<span class="pcard" style="--c:${K.cardHue[c]}">${K.arrow(c)}</span>`).join('');
  const scene = (bg, inner) => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice"><g stroke="${K.INK}" stroke-width="6" stroke-linejoin="round">${inner}</g></svg>`;

  /* ---------- making puzzles ---------- */
  const bends = p => p.reduce((n, c, i) => n + (i && c !== p[i - 1] ? 1 : 0), 0);
  function board(r, w, h, nGaps, nCats) {
    const cells = r.shuffle(Array.from({ length: w * h }, (_, k) => [k % w, Math.floor(k / w)])); const k = c => c.join(',');
    const start = cells.pop(), goal = cells.pop(); return { w, h, start, goal, gaps: cells.splice(0, nGaps).map(k), cats: cells.splice(0, nCats).map(k), letters: [], rest: cells };
  }
  /* o = {w,h,gaps,cats,len:[lo,hi],bend,detour,letters,rel,budget} */
  function go(seed, o) {
    return K.search(seed, r => {
      const b = board(r, o.w, o.h, r.int(...o.gaps), r.int(...o.cats)); if (o.letters) b.letters = b.rest.splice(0, o.letters).map(c => c.join(',')); delete b.rest;
      if (o.rel) { b.rel = true; b.face = r.pick(['U', 'R', 'D', 'L']); }
      const sol = K.route(b); if (!sol || sol.length < o.len[0] || sol.length > o.len[1]) return null;
      if (!o.rel && bends(sol) < (o.bend || 0)) return null;
      const far = Math.abs(b.start[0] - b.goal[0]) + Math.abs(b.start[1] - b.goal[1]); if (o.detour && !(sol.length > far)) return null;
      if (o.rel && !sol.some(c => c !== 'F')) return null;
      if (o.letters) { const plain = K.route({ ...b, letters: [] }); if (plain.length === sol.length && o.letters > 1) return null; }
      return { kind: 'go', ...b, sol, max: o.budget ? sol.length : Math.min(14, sol.length + 4), budget: !!o.budget };
    });
  }
  function trace(seed, len, o = {}) {
    return K.search(seed, r => {
      const b = board(r, o.w || 5, o.h || 4, r.int(2, 4), 0); delete b.rest; if (o.rel) { b.rel = true; b.face = r.pick(['U', 'R', 'D', 'L']); }
      const prog = []; const flip = { U: 'D', D: 'U', L: 'R', R: 'L', TL: 'TR', TR: 'TL' };
      for (let g = 0; g < 90 && prog.length < len; g++) { const last = prog[prog.length - 1], c = r.pick(o.rel ? ['F', 'F', 'TL', 'TR'] : ['U', 'D', 'L', 'R']); if (c === flip[last] || (o.rel && c !== 'F' && last && last !== 'F')) continue; if (K.walk(b, prog.concat(c)).bad) continue; prog.push(c); }
      if (prog.length < len) return null; if (o.rel && (prog.filter(c => c !== 'F').length < 2 || prog[len - 1] !== 'F')) return null;
      const w = K.walk(b, prog); if (w.end.join() === b.start.join() || (!o.rel && bends(prog) < Math.min(3, len - 2))) return null;
      b.goal = w.end; return { kind: 'trace', ...b, prog, sol: prog };
    });
  }
  const make = function (m, i, set) {
    const s = `roof-${m}-${i}-${set}`, L = (...a) => a[i]; let p;
    if (m === 1) { p = go(s, { w: i < 3 ? 4 : 5, h: i < 3 ? 3 : 4, gaps: i < 2 ? [0, 0] : [1, 3], cats: [0, 0], len: L([2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [5, 5], [5, 6], [6, 7]), bend: i ? 1 : 0 }); if (i === 0) p.live = true; p.say = i === 0 ? 'Tap the cards. Hop to {home}' : i < 5 ? 'Hop to {home} Then tap Go!' : 'Plan every hop to {home}'; }
    if (m === 2) { p = go(s, { w: i < 3 ? 5 : 6, h: 4, gaps: i < 3 ? [4, 5] : [6, 8], cats: i < 2 ? [0, 0] : [1, 2], len: L([4, 5], [4, 6], [5, 6], [6, 7], [6, 8], [7, 8], [8, 9], [9, 12]), bend: 2, detour: i > 2 }); p.say = i < 2 ? 'Hop around the gaps.' : 'Do not wake the cat!'; }
    if (m === 3) { p = trace(s, L(2, 3, 4, 4, 5, 6, 7, 8), i < 3 ? { w: 4, h: 3 } : i < 6 ? {} : { w: 6 }); p.say = i < 4 ? 'Where will Coo land? Tap the roof.' : 'Read the cards. Where will Coo land?'; }
    if (m === 4) { p = go(s, { w: i < 4 ? 5 : 6, h: 4, gaps: i < 4 ? [2, 4] : [4, 6], cats: i > 3 ? [1, 1] : [0, 0], letters: L(1, 1, 2, 2, 2, 2, 3, 3), len: L([3, 5], [4, 6], [5, 7], [6, 8], [6, 9], [7, 9], [8, 11], [9, 12]), budget: i > 4 }); p.say = i > 4 ? `Get every {mail} Use only ${p.sol.length} cards.` : p.letters.length > 1 ? 'Get every {mail} Then hop to {home}' : 'Get the {mail} Then hop to {home}'; }
    if (m === 5) { p = go(s, { w: i < 4 ? 4 : 5, h: i < 4 ? 3 : 4, gaps: i < 3 ? [0, 1] : [2, 4], cats: i > 5 ? [1, 1] : [0, 0], rel: true, len: L([2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 11]) }); p.say = i < 3 ? 'Turn {TR} then hop {F}' : 'Which way is Coo looking?'; }
    if (m === 6) {
      if (i === 1 || i === 4) { p = trace(s, i === 1 ? 7 : 9, { rel: i === 4 }); p.say = 'Read the cards. Where will Coo land?'; }
      else if (i === 2 || i === 6) { p = go(s, { w: 5, h: 4, gaps: [3, 5], cats: [1, 1], rel: true, letters: i === 6 ? 1 : 0, len: i === 2 ? [7, 10] : [9, 13], budget: i === 6 }); p.say = i === 6 ? `Get the {mail} Use only ${p.sol.length} cards.` : 'Turn and hop to {home}'; }
      else { p = go(s, { w: 6, h: 4, gaps: [5, 7], cats: [1, 3], letters: { 0: 1, 3: 2, 5: 3, 7: 3 }[i], len: { 0: [8, 10], 3: [9, 12], 5: [10, 13], 7: [12, 14] }[i], budget: true }); p.say = `Get every {mail} Use only ${p.sol.length} cards.`; }
    }
    const n = p.sol.length; p.why = p.kind === 'trace' ? `Yes! ${n} cards, one at a time.` : p.live ? 'You made a program!' : p.letters.length ? 'All the mail is home!' : `${n < 5 ? 'Home!' : 'Super plan!'} Your steps were in order.`;
    p.hints = p.kind === 'trace' ? ['Point at the first card. Move your finger one roof.', 'Look. Coo is part of the way.'] : ['Look at the glowing roof.', 'Follow the dots.'];
    return p;
  };

  const homePic = `<g><path d="M150 300h170v130H150Z" fill="#FFF3DC"/><path d="M130 306 235 206l105 100Z" fill="${F2}"/><path d="M205 430v-70a30 30 0 0 1 60 0v70Z" fill="#7A4A2A"/></g>`;
  const roof = (x, y, w, c, d) => `<path d="M${x} ${y}h${w}v600H${x}Z" fill="${d}"/><path d="M${x - 14} ${y - 44}h${w + 28}v52H${x - 14}Z" fill="${c}"/><g fill="#FFE9A8">${[0, 1, 2].map(k => `<rect x="${x + 22 + k * (w - 50) / 2.6}" y="${y + 38}" width="34" height="46" rx="5"/>`).join('')}</g>`;
  K.apps.app1 = {
    id: 'app1', dir: 'app1-rooftop-run', name: 'Rooftop Run', hat: 'goggles', badge: 'Rooftop Agent!', idea: 'Steps in order', nextApp: { dir: 'app2-secret-post', name: 'Secret Post' }, make,
    comic: [
      { bg: '#FFC58F', text: 'This is Coo. Coo is a secret agent!', art: K => scene('', `<circle cx="700" cy="250" r="120" fill="#FFE58A"/>${roof(60, 400, 240, '#3FA7A0', '#2B7C78')}${roof(600, 430, 240, '#9A6FB0', '#744F8A')}${roof(300, 455, 300, '#E07A52', '#B5552F')}${K.coo({ hat: 'goggles', bag: 1, mood: 'happy', at: 'x="330" y="172" width="220" height="264"' })}`) },
      { bg: '#FFB07C', text: 'The bag is too heavy. Coo can not fly!', art: K => scene('', `${roof(40, 380, 330, '#E9B44C', '#BD8526')}${roof(560, 380, 330, '#E07A52', '#B5552F')}${K.coo({ hat: 'goggles', bag: 1, mood: 'oops', at: 'x="112" y="116" width="200" height="240"' })}<path d="M390 420v70M450 440v70M510 420v70" fill="none" stroke-width="9" stroke-linecap="round"/><g transform="translate(640 190) scale(2.3)">${K.envelope('#fff')}</g><g transform="translate(700 130) rotate(12) scale(2)">${K.envelope('#FFE9A8')}</g>`) },
      { bg: '#FFD9A0', text: 'So you make the plan. Coo hops!', art: K => scene('', `${roof(20, 430, 230, '#3FA7A0', '#2B7C78')}${roof(320, 400, 230, '#E07A52', '#B5552F')}${roof(620, 370, 250, '#9A6FB0', '#744F8A')}<g transform="translate(560 -76) scale(.93)">${homePic}</g><path d="M140 300q130-160 280-30" fill="none" stroke-width="9" stroke-dasharray="4 24" stroke-linecap="round"/>${K.coo({ hat: 'goggles', bag: 1, mood: 'cheer', at: 'x="315" y="140" width="190" height="228"' })}`) }],
    missions: [
      { name: 'First Hops', skill: 'Put steps in order', cheer: 'First hops done!', pic: K => K.arrow('R', 'style="background:#0F9D74;border-radius:22%"'), rule: { title: 'That is a program!', text: 'A program is a list of steps, in order.', pic: () => cards(['R', 'R', 'U']) } },
      { name: 'Mind the Gap', skill: 'Plan around obstacles', cheer: 'No splats!', pic: K => K.pic('CAT'), rule: { title: 'Order matters!', text: 'Same cards, new order, new ending.', pic: () => `${cards(['U', 'R', 'R'])}<b class="big">≠</b>${cards(['R', 'R', 'U'])}` } },
      { name: 'Where Will Coo Land?', skill: 'Read a program and predict', cheer: 'You read the code!', pic: K => K.pic('MAP'), rule: { title: 'Be the computer!', text: 'Read one card. Do it. Read the next one.', pic: () => `${cards(['R'])}<b class="big">1</b>${cards(['D'])}<b class="big">2</b>${cards(['R'])}<b class="big">3</b>` } },
      { name: 'Grab the Mail', skill: 'Split a big job into small jobs', cheer: 'All mail in the bag!', pic: () => `<svg viewBox="0 6 64 52">${K.envelope('#fff')}</svg>`, rule: { title: 'Make small jobs!', text: 'First one letter. Then the next. Then home.', pic: () => `<svg viewBox="0 0 400 90"><g transform="translate(20 14)">${K.envelope('#fff')}</g><g transform="translate(150 14)">${K.envelope('#FFE9A8')}</g><path d="M95 46h40M225 46h50" stroke="${K.INK}" stroke-width="6" stroke-dasharray="4 11" stroke-linecap="round"/><g transform="translate(232 -98) scale(.42)" stroke="${K.INK}" stroke-width="8" stroke-linejoin="round">${homePic}</g></svg>` } },
      { name: 'Turn and Hop', skill: 'Turn left and right from where you face', cheer: 'Turning master!', pic: K => K.arrow('TR', 'style="background:#0F9D74;border-radius:22%"'), rule: { title: 'Look where Coo looks!', text: 'Turn cards spin Coo. Hop cards move Coo.', pic: () => cards(['TR', 'F', 'F', 'TL', 'F']) } },
      { name: 'Midnight Mail', boss: true, skill: 'Mixed challenge with a card limit', pic: K => K.pic('MOON') }],
    describe(p) {
      const n = l => l.map(c => K.cardName[c]).join(', ');
      if (p.kind === 'trace') return { q: `${p.rel ? `Coo starts facing ${K.cardName[p.face]}. ` : ''}Cards: ${n(p.prog)}. Where does Coo land?`, a: `Column ${p.goal[0] + 1}, row ${p.goal[1] + 1} (counting from the top left).`, why: 'Do one card at a time and keep a finger on the roof.' };
      return { q: `Take Coo home${p.letters.length ? ` with ${p.letters.length} letter${p.letters.length > 1 ? 's' : ''}` : ''}${p.budget ? `, using only ${p.max} cards` : ''}.${p.rel ? ` Coo starts facing ${K.cardName[p.face]}.` : ''}`, a: `${n(p.sol)} (${p.sol.length} cards).`, why: `This is a shortest way. ${p.budget ? 'With this card limit, only a shortest way fits.' : 'Any safe way home is accepted.'}` };
    },
    /* a second look at an answer, used by the tests */
    check(p, prog) { const w = K.walk(p, prog); return !w.bad && w.end.join() === p.goal.join() && w.got.length === p.letters.length; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
