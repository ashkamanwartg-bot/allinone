/* Secret Post: puzzles about codes. A message is always a short word a child can spell. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = '#231B3B', ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const W3 = 'CAT DOG SUN BUS HAT BEE EGG CUP KEY PEN BOX BAG JAM MAP BED NET FAN ANT PIG HEN'.split(' ');
  const W4 = 'FISH STAR MOON CAKE BOAT TREE FROG DRUM RING BELL KITE LEAF BALL DOOR BOOK DUCK MILK LAMP SHIP ROOF NOON'.split(' ');
  const W5 = 'TRAIN HOUSE APPLE CLOUD ROBOT SNAIL CROWN GHOST PANDA MOUSE CHAIR SPOON PIZZA PLANE'.split(' ');
  const uniq = s => [...new Set(s)];
  /* the shape of a word: BALL is 0122, MOON is 0112 */
  const shape = w => { const u = uniq(w); return [...w].map(c => u.indexOf(c)).join(''); };
  const shift = (c, k) => ABC[(ABC.indexOf(c) + k + 26) % 26];
  const SYMS = 14;

  /* a key: each letter gets its own symbol */
  function keyFor(r, letters, extra) { const pool = r.shuffle([...'AEIOUBCDFGHKLMNPRST'].filter(c => !letters.includes(c))), all = letters.concat(pool.slice(0, Math.max(0, extra))), s = r.shuffle(Array.from({ length: SYMS }, (_, i) => i)); const key = {}; all.forEach((c, i) => { key[c] = s[i]; }); return key; }
  function gridFor(r, word, n) { const need = uniq(word), pool = r.shuffle([...ABC].filter(c => !need.includes(c) && (n > 4 || !'QXZ'.includes(c)))); const cells = r.shuffle(need.concat(pool.slice(0, n * n - need.length))); return Array.from({ length: n }, (_, y) => cells.slice(y * n, y * n + n)); }
  const find = (g, c) => { for (let y = 0; y < g.length; y++) { const x = g[y].indexOf(c); if (x >= 0) return [y + 1, x + 1]; } };
  const tiles = (r, word, extra) => r.shuffle(uniq(word).concat(r.shuffle([...'AEIOUBCDFGHKLMNPRST'].filter(c => !word.includes(c))).slice(0, extra)));

  const make = function (m, i, set) {
    const n = (set - 1) * 8 + i, r = K.rng(`post-${m}-${i}-${set}`), L = (...a) => a[i];
    const word = (list, salt) => { const o = K.rng('order' + m + salt + Math.floor(n / list.length)).shuffle(list); return o[n % list.length]; };
    let p;
    if (m === 1) { const w = i < 3 ? word(W3, 'a') : i < 6 ? word(W4, 'b') : word(W5, 'c'); p = { kind: 'key', word: w, key: keyFor(r, uniq(w), L(1, 2, 3, 2, 3, 4, 4, 5)), say: i < 3 ? 'Find each symbol. Tap its letter.' : 'What is the secret word?' }; }
    if (m === 2) { const w = i < 3 ? word(W3, 'd') : i < 6 ? word(W4, 'e') : word(W5, 'f'), g = L(3, 3, 3, 4, 4, 4, 5, 5); p = { kind: 'grid', word: w, grid: gridFor(r, w, g), say: i < 3 ? 'Red die down. Blue die across.' : 'Use the dice to find each letter.' }; p.dice = [...w].map(c => find(p.grid, c)); }
    if (m === 3) { const w = i < 3 ? word(W3, 'g') : i < 6 ? word(W4, 'h') : word(W5, 'i'), k = L(1, 2, 3, 2, 4, 5, 3, 6); p = { kind: 'wheel', word: w, shift: k, code: [...w].map(c => shift(c, k)).join(''), tiles: tiles(r, w, L(2, 2, 3, 3, 4, 4, 4, 4)), say: `Turn the wheel ${k} ${k === 1 ? 'step' : 'steps'}. Read the word.` }; }
    if (m === 4) {
      const w = i < 3 ? word(W3, 'j') : i < 6 ? word(W4, 'k') : word(W5, 'l');
      if (i === 5 || i === 7) { const k = L(0, 0, 0, 0, 0, 2, 0, 3); p = { kind: 'write', how: 'wheel', word: w, shift: k, code: [...w].map(c => shift(c, k)).join(''), say: `Write {${w}} in wheel code ${k}.` }; p.tiles = tiles(r, p.code, 4); }
      else p = { kind: 'write', how: 'key', word: w, key: keyFor(r, uniq(w), L(1, 2, 3, 3, 4, 0, 5, 0)), say: `Write {${w}} in secret code.` };
    }
    if (m === 5) p = i < 5 ? crackKey(r, i, n) : crackShape(r, i, n);
    if (m === 6) {
      if (i === 0) { const w = word(W5, 'm'); p = { kind: 'key', word: w, key: keyFor(r, uniq(w), 6), say: 'What is the secret word?' }; }
      if (i === 1) { const w = word(W5, 'n'); p = { kind: 'grid', word: w, grid: gridFor(r, w, 5), say: 'Use the dice to find each letter.' }; p.dice = [...w].map(c => find(p.grid, c)); }
      if (i === 2 || i === 6) { const w = i === 2 ? word(W4, 'o') : word(W5, 'p'), k = r.int(2, 7); p = { kind: 'wheel', word: w, shift: k, lost: true, code: [...w].map(c => shift(c, k)).join(''), tiles: tiles(r, w, 4), say: `The number is lost! The first letter is ${w[0]}.` }; }
      if (i === 3) p = crackShape(r, 7, n + 3); if (i === 4) { const w = word(W5, 'q'); p = { kind: 'write', how: 'wheel', word: w, shift: 4, code: [...w].map(c => shift(c, 4)).join(''), say: `Write {${w}} in wheel code 4.` }; p.tiles = tiles(r, p.code, 5); }
      if (i === 5) p = crackKey(r, 4, n + 5); if (i === 7) p = crackKey(r, 7, n + 9);
    }
    p.why = p.kind === 'write' ? 'Now it is secret!' : p.kind === 'pick' ? `${p.word}! Same shape, same word.` : `The secret word is ${p.word}!`;
    p.hints = ['Do one letter at a time.', 'Look at the glowing one.']; return p;
  };

  /* no key: words we already know give the letters away */
  const ALL = W3.concat(W4, W5);
  function crackKey(r0, i, n) {
    const order = K.rng('crackorder' + i).shuffle(i < 2 ? W3 : i < 7 ? W4 : W5);
    return K.search(`crack-${i}-${n}`, (r, k) => {
      const w = order[(n + Math.floor(k / 2500)) % order.length], known = r.shuffle(ALL.filter(x => x !== w)).slice(0, i < 5 ? 2 : 3), have = uniq(known.join('')), need = uniq(w);
      if (!need.every(c => have.includes(c)) || have.length > (i < 2 ? 7 : 11)) return null;
      if (i >= 2 && known.some(k => need.every(c => k.includes(c)))) return null;      // from the third puzzle on, one word alone is not enough
      return { kind: 'crack', word: w, known, key: keyFor(r, have, 0), tiles: r.shuffle(have).slice(), say: 'No key! Use the words you know.' };
    }, 60000);
  }
  /* no key and no known letters: only one word has the right shape */
  function crackShape(r0, i, n) {
    return K.search(`shape-${i}-${n}`, r => {
      const len = i < 6 ? r.pick([3, 4]) : r.pick([4, 5]), pool = ALL.filter(w => w.length === len), twins = K.rng('twins' + len).shuffle(pool.filter(x => uniq(x).length < len)), w = twins[(n * 2 + i) % twins.length]; const others = r.shuffle(pool.filter(x => shape(x) !== shape(w))).slice(0, i < 6 ? 2 : 3);
      if (others.length < (i < 6 ? 2 : 3) || (len === 4 && !others.some(o => uniq(o).length < 4))) return null;
      return { kind: 'pick', word: w, options: r.shuffle([w, ...others]), key: keyFor(r, uniq(w), 0), say: 'Which word fits? Look for twins.' };
    });
  }

  const sym = k => K.sym ? K.sym(k) : '';
  const demo = (w, ks) => [...w].map((c, i) => `<span class="ccard"><i>${sym(ks[i])}</i><b>${c}</b></span>`).join('');
  const panel = inner => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round">${inner}</g></svg>`;
  const desk = `<path d="M-200 400h1300v200H-200Z" fill="#B5653A"/><path d="M-200 400h1300v24H-200Z" fill="#D98A54"/>`;
  const note = (x, y, rot, marks) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0h300v170H0Z" fill="#FFF8E4"/>${marks.map((k, i) => `<svg x="${18 + i * 90}" y="44" width="82" height="82" viewBox="0 0 48 48" stroke-width="3">${K.symPath(k)}</svg>`).join('')}</g>`;
  K.apps.app2 = {
    id: 'app2', dir: 'app2-secret-post', name: 'Secret Post', hat: 'detective', badge: 'Code Cracker!', idea: 'Codes: one thing stands for another', nextApp: { dir: 'app3-loop-fair', name: 'Loop Fair' }, make, shape, shiftBy: shift, find,
    comic: [
      { bg: '#12514F', text: 'A strange letter! What does it say?', art: K => panel(`${desk}${note(480, 190, 5, [0, 3, 7])}${K.coo({ hat: 'detective', mood: 'think', at: 'x="170" y="130" width="250" height="300"' })}`) },
      { bg: '#0B3D44', text: 'Secret agents hide words in codes.', art: K => panel(`${desk}<circle cx="450" cy="250" r="190" fill="#FFE58A" stroke="none" opacity=".35"/>${note(300, 170, -4, [5, 1, 9])}<g transform="translate(560 60) scale(3.4)">${K.envelope('#fff', '#1FB5A6')}</g>`) },
      { bg: '#12514F', text: 'Crack the code. Read the word!', art: K => panel(`${desk}${K.coo({ hat: 'detective', mood: 'cheer', at: 'x="500" y="110" width="270" height="324"' })}<g transform="translate(150 210) scale(3.2)" stroke-width="3">${`<svg width="70" height="70" viewBox="-3 -3 70 70">${K.pic('KEY')}</svg>`}</g>`) }],
    missions: [
      { name: 'Picture Key', skill: 'Match symbols to letters with a key', cheer: 'You can read secrets!', pic: K => K.pic('KEY'), rule: { title: 'That is a code!', text: 'One thing stands for another. The key tells you what.', pic: () => demo('SUN', [0, 4, 7]) } },
      { name: 'Dice Code', skill: 'Find a letter by row and column', cheer: 'Dice detective!', pic: K => K.die(5, '#F2584B', '#fff'), rule: { title: 'Two clues, one place!', text: 'Down first, then across. Now there is only one letter.', pic: K => `<span style="width:80px">${K.die(2, '#F2584B', '#fff')}</span><span style="width:80px">${K.die(3, '#2F7DE1', '#fff')}</span><b class="big">= 1 letter</b>` } },
      { name: 'Code Wheel', skill: 'Shift every letter by the same number', cheer: 'Wheel wizard!', pic: () => `<svg viewBox="0 0 64 64"><g stroke="${INK}" stroke-width="3"><circle cx="32" cy="32" r="28" fill="#F2A33A"/><circle cx="32" cy="32" r="17" fill="#fff"/><path d="M32 4v11M32 49v11M4 32h11M49 32h11M12 12l8 8M44 44l8 8M52 12l-8 8M20 44l-8 8"/><circle cx="32" cy="32" r="4" fill="#F2584B"/></g></svg>`, rule: { title: 'Every letter moves!', text: 'They all move by the same number. That number is the secret.', pic: () => `<b class="big">A → C</b><b class="big">B → D</b><b class="big">C → E</b>` } },
      { name: 'Write It', skill: 'Turn a word into code', cheer: 'Top secret writer!', pic: K => K.pic('PEN'), rule: { title: 'Codes work both ways!', text: 'Write with the key. Your friend reads with the same key.', pic: K => `${K.pic('CAT')}<b class="big">⇄</b>${demo('CAT', [2, 5, 8])}` } },
      { name: 'No Key!', skill: 'Work out a code from clues', cheer: 'You broke the code!', pic: K => `<svg viewBox="0 0 48 48">${K.symPath ? K.symPath(3) : ''}</svg>`, rule: { title: 'Use what you know!', text: 'The same symbol is always the same letter.', pic: () => demo('EGG', [1, 6, 6]) } },
      { name: 'Top Secret', boss: true, skill: 'Mixed challenge with every kind of code', pic: K => K.pic('BOOK') }],
    describe(p) {
      const list = Object.entries(p.key || {}).map(([c]) => c).join(', ');
      if (p.kind === 'key') return { q: `Read a ${p.word.length}-letter word with a picture key (letters in the key: ${list}).`, a: p.word, why: 'Find each symbol in the key and copy its letter.' };
      if (p.kind === 'grid') return { q: `Read the dice pairs (row, column): ${p.dice.map(d => d.join(',')).join('  ')}. Grid rows: ${p.grid.map(x => x.join('')).join(' / ')}.`, a: p.word, why: 'The red die picks the row and the blue die picks the column.' };
      if (p.kind === 'wheel') return { q: p.lost ? `Code ${p.code}. The wheel number is lost, but the first letter is ${p.word[0]}.` : `Code ${p.code}, wheel turned ${p.shift}.`, a: `${p.word}${p.lost ? ` (the wheel number is ${p.shift})` : ''}`, why: p.lost ? `${p.word[0]} became ${p.code[0]}, which is ${p.shift} steps on. Move every letter back ${p.shift}.` : `Move every letter back ${p.shift} in the alphabet.` };
      if (p.kind === 'write') return { q: `Write ${p.word} ${p.how === 'key' ? 'with the picture key' : `in wheel code ${p.shift}`}.`, a: p.how === 'key' ? `The ${p.word.length} symbols for ${[...p.word].join(', ')}, in order.` : p.code, why: p.how === 'key' ? 'Look up each letter in the key and use its symbol.' : `Move every letter on ${p.shift} in the alphabet.` };
      if (p.kind === 'crack') return { q: `No key. Solved words shown: ${p.known.join(', ')}. Read the new word.`, a: p.word, why: `Each letter of ${p.word} is in a solved word, so its symbol is already known.` };
      return { q: `No key and no solved words. Which fits the symbols: ${p.options.join(', ')}?`, a: p.word, why: `The repeated symbols are in the same places as the repeated letters in ${p.word}. No other choice has that shape.` };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
