/* Loop Fair: puzzles about repeating. A rope of flags is a tune, and a loop is the short way to write it.
   Flags are numbers 0 to 4: 0 red pennant, 1 yellow sun, 2 blue square, 3 green fishtail, 4 pink heart. */
(function (root) {
  'use strict';
  const K = root.Coo, INK = '#231B3B', NAME = ['red', 'yellow', 'blue', 'green', 'pink'];
  const rep = (u, n) => Array.from({ length: n }, () => u).flat(), same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  /* the shortest piece that repeats to make the whole rope */
  const unit = rope => { for (let u = 1; u <= rope.length; u++) if (rope.length % u === 0 && same(rep(rope.slice(0, u), rope.length / u), rope)) return u; };
  /* a wheel: flags before, a loop, flags after. inner = {at, k} repeats one flag inside the loop */
  const spin = w => { const body = w.inner ? w.body.flatMap((f, i) => i === w.inner.at ? Array(w.inner.k).fill(f) : [f]) : w.body; return [...(w.pre || []), ...rep(body, w.n), ...(w.post || [])]; };
  function piece(r, len, kinds, noTwin) { for (let g = 0; g < 200; g++) { const set = r.shuffle([0, 1, 2, 3, 4]).slice(0, kinds), u = Array.from({ length: len }, () => r.pick(set)); if (new Set(u).size !== kinds || unit(u) !== len) continue; if (noTwin && u.some((f, i) => f === u[(i + 1) % len])) continue; return u; } return null; }

  const make = function (m, i, set) {
    const s = `loop-${m}-${i}-${set}`, L = (...a) => a[i]; let p;
    p = K.search(s, r => {
      if (m === 1) { const u = piece(r, L(2, 2, 3, 3, 4, 4, 5, 6), L(2, 2, 3, 2, 3, 2, 3, 3)), n = L(3, 4, 3, 4, 3, 4, 3, 3); return u && { kind: 'cut', rope: rep(u, n), body: u, n, say: i < 3 ? 'Which part repeats? Stretch the frame.' : 'Find the smallest part that repeats.' }; }
      if (m === 2) { const u = piece(r, L(1, 2, 2, 3, 3, 4, 5, 4), L(1, 2, 2, 3, 2, 3, 3, 4)), n = L(3, 3, 5, 4, 5, 3, 3, 4); return u && { kind: 'count', rope: rep(u, n), body: u, n, blank: i > 2, say: i > 2 ? `Fill all ${n * u.length} hooks. How many turns?` : 'How many turns of the wheel?' }; }
      if (m === 3) { const u = piece(r, L(2, 2, 3, 3, 4, 4, 5, 5), L(2, 2, 3, 2, 3, 3, 4, 3)), n = L(3, 4, 3, 5, 3, 4, 3, 3); return u && { kind: 'build', rope: rep(u, n), body: u, n, slots: u.length, say: i < 3 ? 'Build the loop. Match the flags!' : `Only ${u.length} cards! Build the loop.` }; }
      if (m === 4) { const u = piece(r, L(2, 2, 2, 3, 3, 3, 4, 4), L(2, 2, 2, 2, 3, 3, 3, 3), i < 3), n = L(3, 3, 4, 3, 3, 4, 3, 3), pre = L(1, 0, 1, 1, 0, 1, 1, 2), post = L(0, 1, 1, 0, 2, 1, 2, 1); if (!u) return null; const pick = k => Array.from({ length: k }, () => r.int(0, 4)), a = pick(pre), b = pick(post); if ((pre && a[pre - 1] === u[u.length - 1]) || (post && b[0] === u[0])) return null; const rope = [...a, ...rep(u, n), ...b]; return { kind: 'build', rope, pre: a, body: u, n, post: b, slots: u.length, preN: pre, postN: post, say: pre && post ? 'It has a start and an end too.' : pre ? 'It starts with something extra.' : 'It ends with something extra.' }; }
      if (m === 5) { const k = L(2, 3, 2, 3, 2, 4, 3, 4), n = L(3, 3, 4, 3, 4, 3, 4, 3), extra = L(1, 1, 1, 1, 2, 1, 2, 2), fs = r.shuffle([0, 1, 2, 3, 4]).slice(0, extra + 1), at = i < 2 ? 1 : r.int(0, extra); const w = { body: fs, inner: { at, k }, n }; return { kind: 'nest', rope: spin(w), ...w, open: i > 2, say: i < 3 ? 'A loop in a loop! Set both numbers.' : 'Build the loop in the loop.' }; }
      if (m === 6) {
        if (i === 0 || i === 4) { const u = piece(r, i ? 5 : 4, 3), n = 4, at = r.int(i ? 13 : 10, i ? 19 : 15); return u && { kind: 'far', body: u, n, rope: rep(u, n), show: u.length * 2, at, say: `The wind took some flags. What is flag ${at + 1}?` }; }
        if (i === 1) { const u = piece(r, 6, 3); return u && { kind: 'cut', rope: rep(u, 3), body: u, n: 3, say: 'Find the smallest part that repeats.' }; }
        if (i === 2 || i === 6) { const u = piece(r, i === 2 ? 4 : 5, 3), pre = [r.int(0, 4)], post = [r.int(0, 4), r.int(0, 4)]; if (!u || pre[0] === u[u.length - 1] || post[0] === u[0]) return null; return { kind: 'build', rope: [...pre, ...rep(u, 3), ...post], pre, body: u, n: 3, post, slots: u.length, preN: 1, postN: 2, say: 'A start, a loop, and an end.' }; }
        if (i === 3) { const u = piece(r, 5, 4), n = 4; return u && { kind: 'count', rope: rep(u, n), body: u, n, blank: true, say: `Fill all ${n * u.length} hooks. How many turns?` }; }
        const fs = r.shuffle([0, 1, 2, 3, 4]).slice(0, 3), w = { body: fs, inner: { at: r.int(0, 2), k: i === 5 ? 3 : 4 }, n: i === 5 ? 4 : 3 }; return { kind: 'nest', rope: spin(w), ...w, open: true, say: 'Build the loop in the loop.' };
      }
    });
    const t = p.rope.length; p.why = { cut: `${p.body.length} flags, again and again!`, count: `${p.n} turns of ${p.body.length} make ${t}!`, build: `${t} flags from ${(p.preN || 0) + p.body.length + (p.postN || 0)} cards!`, nest: `${t} flags! Small loop inside, big loop outside.`, far: `Flag ${p.at + 1} is ${NAME[p.rope[p.at]]}. The loop tells you!` }[p.kind];
    p.hints = ['Say the colours out loud. Where does it start again?', 'Look at the glowing part.']; return p;
  };

  const flagArt = i => ['<path d="M4 4h56L32 62Z" fill="#F2584B"/>', '<path d="M4 4h56v26a28 28 0 0 1-56 0Z" fill="#FFC629"/><circle cx="32" cy="30" r="10" fill="#fff"/>', '<path d="M4 4h56v52H4Z" fill="#2F7DE1"/><path d="M4 30h56" stroke="#fff" stroke-width="9"/>', '<path d="M4 4h56v58L32 40 4 62Z" fill="#17A673"/><circle cx="32" cy="22" r="8" fill="#FFE58A"/>', '<path d="M4 4h56v22C60 46 44 56 32 62 20 56 4 46 4 26Z" fill="#FF7FB0"/><path d="M32 40C18 30 26 18 32 25c6-7 14 5 0 15Z" fill="#fff"/>'][i];
  K.flag = (i, at = '') => `<svg viewBox="0 0 64 66" class="flag" ${at} aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round">${flagArt(i)}</g></svg>`;
  K.flagArt = flagArt;
  const row = l => `<span class="frow">${l.map(f => K.flag(f)).join('')}</span>`, panel = inner => `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round">${inner}</g></svg>`;
  const tent = (x, y, w, h, a, b) => `<path d="M${x} ${y}h${w}v${h}H${x}Z" fill="${b}"/><path d="M${x + w * .2} ${y}h${w * .2}v${h}h-${w * .2}ZM${x + w * .6} ${y}h${w * .2}v${h}h-${w * .2}Z" fill="${a}" stroke="none"/><path d="M${x} ${y}h${w}v${h}H${x}Z" fill="none"/><path d="M${x - 26} ${y}Q${x + w * .4} ${y - 40} ${x + w / 2} ${y - h * .7}Q${x + w * .6} ${y - 40} ${x + w + 26} ${y}Z" fill="${a}"/>`;
  K.tent = tent;
  const line = (n, x0, x1, y, sag, u) => { let s = `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}" fill="none"/>`; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, yy = y + sag * 4 * t * (1 - t); s += `<svg x="${x - 34}" y="${yy - 3}" width="68" height="70" viewBox="0 0 64 66" stroke-width="5">${flagArt(u[i % u.length])}</svg>`; } return s; };
  K.apps.app3 = {
    id: 'app3', dir: 'app3-loop-fair', name: 'Loop Fair', hat: 'band', badge: 'Loop Star!', idea: 'Loops: repeat a part', nextApp: { dir: 'app4-tube-post', name: 'Tube Post' }, make, spin, unit, NAME,
    comic: [
      { bg: '#BFE6FF', text: 'The fair is tonight! It needs flags.', art: K => panel(`<path d="M-200 440h1300v120H-200Z" fill="#7CCB6B"/>${tent(600, 250, 230, 200, '#C2307A', '#FFF3DC')}${K.coo({ hat: 'band', mood: 'happy', at: 'x="250" y="150" width="250" height="300"' })}`) },
      { bg: '#D9C9FF', text: 'So many flags! One by one is slow.', art: K => panel(`<path d="M-200 440h1300v120H-200Z" fill="#7CCB6B"/>${line(12, -20, 920, 150, 40, [0, 1, 2])}${K.coo({ hat: 'band', mood: 'oops', at: 'x="330" y="200" width="220" height="264"' })}`) },
      { bg: '#FFE0A6', text: 'A loop can do it again and again!', art: K => panel(`<path d="M-200 440h1300v120H-200Z" fill="#7CCB6B"/><g transform="translate(640 280)"><circle r="150" fill="#fff"/><path d="M-96 0a96 96 0 1 1 30 70" fill="none" stroke="#C2307A" stroke-width="26"/><path d="m-104 44 26 58 40-46Z" fill="#C2307A"/></g>${K.coo({ hat: 'band', mood: 'dance', at: 'x="180" y="140" width="250" height="300"' })}`) }],
    missions: [
      { name: 'Spot the Repeat', skill: 'Find the smallest part that repeats', cheer: 'Pattern spotter!', pic: () => row([0, 1]), rule: { title: 'That is the repeating part!', text: 'Find the small part. The rest is just more of it.', pic: () => `<span class="ring3">${row([0, 2])}</span>${row([0, 2, 0, 2])}` } },
      { name: 'Turn the Wheel', skill: 'Work out how many times to repeat', cheer: 'Wheels of fun!', pic: () => `<b class="times">×3</b>`, rule: { title: 'Count the turns!', text: 'One turn hangs every flag on the wheel, one time.', pic: () => `<span class="ring3">${row([1, 4])}</span><b class="big">× 3</b><b class="big">= 6 flags</b>` } },
      { name: 'Build a Loop', skill: 'Write a loop to match a pattern', cheer: 'Loop builder!', pic: K => K.icon.again, rule: { title: 'That is a loop!', text: 'A loop says: do this part again, this many times.', pic: () => `<b class="big">Repeat 4</b><span class="ring3">${row([3, 1])}</span>` } },
      { name: 'Start and End', skill: 'Add steps before and after a loop', cheer: 'What a finish!', pic: () => row([4]), rule: { title: 'Not all of it loops!', text: 'Some steps come before the loop. Some come after.', pic: () => `${row([4])}<span class="ring3">${row([0, 2])}</span><b class="big">× 3</b>${row([1])}` } },
      { name: 'Loop in a Loop', skill: 'Use one loop inside another', cheer: 'Loop-de-loop!', pic: () => `<svg viewBox="0 0 64 64"><g fill="none" stroke="${INK}" stroke-width="5"><circle cx="32" cy="32" r="28" fill="#FFC629"/><circle cx="32" cy="38" r="15" fill="#FF7FB0"/></g></svg>`, rule: { title: 'A loop can hold a loop!', text: 'The small loop goes all the way round, every time.', pic: () => `<b class="big">Repeat 3</b>${row([0])}<span class="ring3">${row([1])}<b>×2</b></span>` } },
      { name: 'The Grand Fair', boss: true, skill: 'Mixed challenge with long ropes', pic: K => K.pic('DRUM') }],
    describe(p) {
      const n = l => l.map(f => NAME[f]).join(', ');
      if (p.kind === 'cut') return { q: `Rope: ${n(p.rope)}. What is the smallest repeating part?`, a: `${n(p.body)} (${p.body.length} flags, ${p.n} times).`, why: 'Put the part next to itself again and again. It must match the whole rope, and no shorter part does.' };
      if (p.kind === 'count') return { q: `The wheel has ${n(p.body)}. There are ${p.rope.length} hooks. How many turns?`, a: `${p.n} turns.`, why: `Each turn hangs ${p.body.length}, and ${p.n} × ${p.body.length} = ${p.rope.length}.` };
      if (p.kind === 'far') return { q: `The part ${n(p.body)} keeps repeating. What is flag ${p.at + 1}?`, a: NAME[p.rope[p.at]], why: `${p.body.length} flags in each turn. ${p.at + 1} is ${Math.floor(p.at / p.body.length)} full turns and ${p.at % p.body.length + 1} more, so it is flag ${p.at % p.body.length + 1} of the part.` };
      if (p.kind === 'nest') return { q: `Rope: ${n(p.rope)}. Write it as a loop inside a loop.`, a: `Repeat ${p.n}: ${p.body.map((f, i) => i === p.inner.at ? `[repeat ${p.inner.k}: ${NAME[f]}]` : NAME[f]).join(', ')}.`, why: `One big turn hangs ${p.rope.length / p.n} flags, and there are ${p.n} big turns.` };
      return { q: `Rope: ${n(p.rope)}. Build it with ${p.slots} loop card${p.slots > 1 ? 's' : ''}${p.preN ? `, ${p.preN} at the start` : ''}${p.postN ? `, ${p.postN} at the end` : ''}.`, a: `${p.preN ? `First ${n(p.pre)}. ` : ''}Repeat ${p.n}: ${n(p.body)}.${p.postN ? ` Then ${n(p.post)}.` : ''}`, why: `${p.preN || 0} + ${p.n} × ${p.body.length} + ${p.postN || 0} = ${p.rope.length} flags. Any loop that makes the same rope is accepted.` };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
