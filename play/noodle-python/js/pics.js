/* The pictures for the platform game. Momo is made of pixels, so children can redraw every frame. */
'use strict';
(() => {
  const BODY = ['......kk........', '.....kwwk.......', '....kkwwkkk.....', '...kwwkwwkwk....', '..kwwwkwkwwwk...', '.kwwwwwwwwwwwk..', '.krrrrrrrrrrrk..', 'kwwwwwwwwwwwwwk.', 'kwwwwwwwkwwkwwk.', 'kwwwwwwwkwwkwwk.', 'kwwwwwwpwwwwpwk.', 'kswwwwwwwkkwwwk.', '.ksswwwwwwwwwk..', '..kkkkkkkkkkk...'];
  const LEGS = [['....kk...kk.....', '....kkk..kkk....'], ['...kk.....kk....', '..kkk......kkk..'], ['.....kk.kk......', '......kkkkk.....']];
  const PAL = { k: '#10302b', w: '#fff4dc', s: '#eccf97', p: '#ff9ca8', r: '#f2452b', y: '#ffc42e', g: '#2fae78', b: '#4aa8e0', o: '#ff8a3d', v: '#8a6bd1' };
  const flip = rows => rows.map(r => [...r].reverse().join('')), base = {};
  LEGS.forEach((l, i) => { base[`momo-right-${i + 1}.png`] = [...BODY, ...l]; base[`momo-left-${i + 1}.png`] = flip([...BODY, ...l]); });
  const box = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); }, INK = '#10302b';
  const stick = c => { const w = c.canvas.width; box(c, 0, 0, w, 10, INK); box(c, 1, 2, w - 2, 6, '#c8552f'); box(c, 1, 2, w - 2, 2, '#ef8a5b'); [4, 10, 16].forEach(x => x < w - 6 && box(c, x, 2, 3, 6, '#ffc42e')); };
  const door = open => c => { box(c, 0, 0, 40, 50, INK); box(c, 3, 3, 34, 47, '#ffc42e'); box(c, 7, 7, 26, 43, open ? '#fff4dc' : '#f2452b'); if (open) { box(c, 7, 7, 7, 43, '#b93420'); } else { box(c, 10, 11, 20, 12, '#fff4dc'); box(c, 19, 11, 2, 12, INK); box(c, 26, 31, 4, 5, '#ffc42e'); } };
  const DRAW = {
    'wall.png': [100, 100, c => { box(c, 0, 0, 100, 100, '#16413a'); for (let r = 0; r < 5; r++) for (let k = -1; k < 3; k++) box(c, k * 50 + (r % 2 ? 26 : 1), r * 20 + 1, 48, 18, (r * 3 + k) % 4 ? '#1c4d45' : '#21574e'); }],
    'stick-long.png': [100, 10, stick], 'stick-mid.png': [66, 10, stick], 'stick-short.png': [32, 10, stick], 'door-shut.png': [40, 50, door(false)], 'door-open.png': [40, 50, door(true)],
    'bowl.png': [48, 48, c => { c.lineWidth = 3; c.strokeStyle = INK; c.fillStyle = '#ffc42e'; c.beginPath(); c.ellipse(24, 20, 20, 7, 0, 0, 7); c.fill(); c.fillStyle = '#f2452b'; c.beginPath(); c.moveTo(4, 20); c.quadraticCurveTo(24, 32, 44, 20); c.quadraticCurveTo(42, 44, 24, 44); c.quadraticCurveTo(6, 44, 4, 20); c.fill(); c.stroke(); c.beginPath(); c.ellipse(24, 20, 20, 7, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(30, 18); c.lineTo(42, 3); c.moveTo(35, 19); c.lineTo(46, 6); c.stroke(); }],
    'pepper.png': [32, 32, c => { c.lineWidth = 3; c.strokeStyle = INK; c.fillStyle = '#f2452b'; c.beginPath(); c.moveTo(7, 9); c.quadraticCurveTo(20, 4, 24, 14); c.quadraticCurveTo(27, 24, 27, 29); c.quadraticCurveTo(12, 28, 7, 9); c.fill(); c.stroke(); c.strokeStyle = '#2fae78'; c.lineWidth = 4; c.beginPath(); c.moveTo(11, 8); c.lineTo(8, 2); c.stroke(); }]
  };
  const cache = {}, mine = () => NB.db.me.pics;
  const rows = n => mine()[n] || base[n];
  function get(name) {
    if (cache[name]) return cache[name];
    const c = document.createElement('canvas'), r = rows(name);
    if (r) { c.width = c.height = 32; const x = c.getContext('2d'); r.forEach((row, j) => [...row].forEach((k, i) => { if (PAL[k]) { x.fillStyle = PAL[k]; x.fillRect(i * 2, j * 2, 2, 2); } })); }
    else if (DRAW[name]) { [c.width, c.height] = DRAW[name]; DRAW[name][2](c.getContext('2d')); } else return null;
    return cache[name] = c;
  }
  NB.pics = {
    PAL, base, flip, rows, get, names: [...Object.keys(base), ...Object.keys(DRAW)],
    set(name, r) { mine()[name] = r; const twin = name.includes('right') ? name.replace('right', 'left') : name.replace('left', 'right'); mine()[twin] = flip(r); delete cache[name]; delete cache[twin]; NB.db.save(); },
    reset() { NB.db.me.pics = {}; Object.keys(cache).forEach(k => delete cache[k]); NB.db.save(); }, fresh() { Object.keys(cache).forEach(k => delete cache[k]); },
    sizes: () => Object.fromEntries([...Object.keys(base).map(n => [n, [32, 32]]), ...Object.entries(DRAW).map(([n, d]) => [n, [d[0], d[1]]])]),
    url: n => { const c = get(n); return c ? c.toDataURL() : ''; }
  };
})();
