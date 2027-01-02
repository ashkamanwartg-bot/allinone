/* Paper Replay: shared helpers, saved progress, maths text, voice, sound, mascot */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* saved progress */
const KEY = 'paper-replay-v1', BASE = { at: '', step: {}, seen: {}, pick: {}, tw: {}, log: [], view: 'sec', set: { music: true, sfx: true, voice: false, vol: 0.5 } };
let S = structuredClone(BASE);
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, set: { ...BASE.set, ...(o.set || {}) } }; } catch (e) { /* damaged or blocked storage: start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked: the app still works for this visit */ } };
/* The link ending in ?me=1 is the student's own: it also shows the ticks from the test paper. Everyone else sees the plain edition. */
if (new URLSearchParams(location.search).has('me')) { S.mine = 1; save(); }
const log = e => { S.log.push({ t: Date.now(), ...e }); if (S.log.length > 4000) S.log.splice(0, S.log.length - 4000); save(); };

/* maths text: $...$ is a formula, **...** is strong */
const cache = new Map();
const tex = (m, d) => { const k = (d ? 'D' : 'i') + m; let h = cache.get(k); if (h === undefined) { try { h = katex.renderToString(m, { throwOnError: false, strict: false, output: 'html', displayMode: !!d }); } catch (e) { h = esc(m); } if (cache.size > 5000) cache.clear(); cache.set(k, h); } return h; };
const T = (s, o = {}) => { const a = String(s).split('$'); return a.map((x, i) => { if (i % 2) { const p = (/^[,.;:?!)]+/.exec(a[i + 1] || '') || [''])[0], h = `<span class="mx" role="img" aria-label="${esc(speak(x))}">${tex(o.big ? x.replace(/\\frac/g, '\\dfrac') : x)}</span>`; return p ? `<span class="nb">${h}${p}</span>` : h; } return esc(i ? x.replace(/^[,.;:?!)]+/, '') : x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }).join(''); };
function speak(m) {
  let s = m, k = 0;
  s = s.replace(/\\begin\{[a-z]*(matrix|array|cases)\}(\{[^}]*\})?/g, ' table ').replace(/\\end\{[a-z]+\}/g, ' end table ').replace(/\\\\/g, ' next row ').replace(/&/g, ', ').replace(/\^\{-1\}/g, ' inverse ').replace(/\\(left|right|big|Big|quad|qquad|displaystyle|limits)\b|\\[,;! ]/g, ' ');
  while (/\\[dt]?frac/.test(s) && k++ < 30) { const n = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 over $2 ').replace(/\\[dt]?frac(\d)(\d)/g, ' $1 over $2 '); if (n === s) s = s.replace(/\{([^{}]*)\}/g, ' $1 '); else s = n; }
  const W = { int: ' integral ', sum: ' sum ', sqrt: ' root of ', to: ' to ', infty: ' infinity ', pm: ' plus or minus ', times: ' times ', cdot: ' dot ', le: ' is at most ', ge: ' is at least ', ne: ' is not equal to ', vec: ' vector ', hat: ' ', bar: ' bar ', Rightarrow: ' so ', therefore: ' therefore ', neg: ' not ', wedge: ' and ', lor: ' or ', veebar: ' exclusive or ', cdots: ' and so on ', dots: ' and so on ', text: ' ', approx: ' is about ', mathbb: ' ' };
  s = s.replace(/\\([a-zA-Z]+)/g, (_, w) => W[w] !== undefined ? W[w] : ' ' + w + ' ');
  return s.replace(/\^2(?!\d)/g, ' squared').replace(/\^3(?!\d)/g, ' cubed').replace(/\^/g, ' to the power ').replace(/_/g, ' ').replace(/'/g, ' dash').replace(/[{}\\]/g, ' ').replace(/=/g, ' equals ').replace(/</g, ' is less than ').replace(/>/g, ' is more than ').replace(/-/g, ' minus ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim();
}
const plain = s => String(s).replace(/\*\*/g, '').split('$').map((x, i) => i % 2 ? speak(x) : x).join(' ');

/* voice */
const canSpeak = 'speechSynthesis' in window, hush = () => { if (canSpeak) speechSynthesis.cancel(); };
const say = s => { if (!canSpeak) return; hush(); const u = new SpeechSynthesisUtterance(plain(s)), v = speechSynthesis.getVoices(); u.voice = v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; u.lang = u.voice ? u.voice.lang : 'en-IN'; u.rate = 0.95; speechSynthesis.speak(u); };

/* sound: steps climb a pentatonic scale, sliders sing their value, a slow quiet groove underneath */
const SC = ['D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5', 'D6']; let A = null, lastG = 0;
const au = {
  async on() {
    if (A || !window.Tone) return; A = { wait: 1 }; const N = window.Tone;
    try { await N.start(); } catch (e) { A = null; return; }
    const out = new N.Limiter(-3).toDestination(), room = new N.Reverb({ decay: 2.6, wet: 0.25 }).connect(out);
    const kal = new N.PolySynth(N.FMSynth, { harmonicity: 4, modulationIndex: 1.6, oscillator: { type: 'sine' }, envelope: { attack: 0.002, decay: 0.7, sustain: 0, release: 0.6 }, modulationEnvelope: { attack: 0.001, decay: 0.09, sustain: 0, release: 0.1 }, volume: -12 }).connect(room);
    const wood = new N.MembraneSynth({ pitchDecay: 0.01, octaves: 2, envelope: { attack: 0.001, decay: 0.1, sustain: 0 }, volume: -15 }).connect(out);
    const nib = new N.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: 0.02, decay: 0.16, sustain: 0 }, volume: -32 }).connect(new N.Filter(3200, 'bandpass').connect(out));
    const bed = new N.Volume(-28).connect(room);
    const rho = new N.PolySynth(N.FMSynth, { harmonicity: 1, modulationIndex: 1.1, envelope: { attack: 0.04, decay: 1.6, sustain: 0.25, release: 2 } }).connect(bed);
    const kick = new N.MembraneSynth({ octaves: 4, envelope: { attack: 0.002, decay: 0.3, sustain: 0 }, volume: 3 }).connect(bed);
    const hat = new N.NoiseSynth({ envelope: { attack: 0.001, decay: 0.03, sustain: 0 }, volume: -10 }).connect(new N.Filter(8000, 'highpass').connect(bed));
    const ch = [['G3', 'B3', 'D4', 'F#4'], ['E3', 'G3', 'B3', 'D4'], ['C3', 'G3', 'B3', 'E4'], ['D3', 'A3', 'C4', 'F#4']]; let n = 0;
    new N.Loop(t => { const s = n++ % 64, c = ch[s >> 4]; if (s % 16 === 0 || s % 16 === 10) rho.triggerAttackRelease(c, '2n', t, s % 16 ? 0.25 : 0.5); if (s % 8 === 0) kick.triggerAttackRelease('G1', '8n', t, 0.55); if (s % 4 === 2) hat.triggerAttackRelease('32n', t, 0.3); }, '16n').start(0);
    N.Transport.bpm.value = 76; A = { N, kal, wood, nib }; au.apply();
  },
  apply() { if (!A || A.wait) return; const s = S.set, N = A.N; N.Destination.volume.rampTo(s.vol <= 0.01 ? -100 : 20 * Math.log10(s.vol) + 6, 0.1); if (s.music && !document.hidden) { if (N.Transport.state !== 'started') N.Transport.start('+0.05'); } else if (N.Transport.state === 'started') N.Transport.pause(); },
  play(n, v = 0.6, d = 0) { if (!A || A.wait || !S.set.sfx) return; try { A.kal.triggerAttackRelease(n, '8n', A.N.now() + d, v); } catch (e) { /* a missed note is harmless */ } },
  step(i) { au.play(SC[clamp(i, 0, 10)], 0.55); au.play(SC[clamp(i + 2, 0, 10)], 0.35, 0.07); },
  tap() { au.play('D4', 0.35); },
  right(r = 0) { [0, 2, 4].forEach((k, i) => au.play(SC[Math.min(r + k, 10)], 0.65, i * 0.08)); },
  wrong() { if (!A || A.wait || !S.set.sfx) return; try { A.wood.triggerAttackRelease('G2', '16n', A.N.now(), 0.6); A.wood.triggerAttackRelease('D2', '16n', A.N.now() + 0.12, 0.45); } catch (e) { /* two slips at once: one sound is enough */ } },
  pen() { if (!A || A.wait || !S.set.sfx) return; try { A.nib.triggerAttackRelease('8n'); } catch (e) { /* skip */ } },
  cheer() { ['D4', 'G4', 'B4', 'D5', 'G5', 'B5'].forEach((n, i) => au.play(n, 0.6, i * 0.09)); },
  glide(u) { const now = performance.now(); if (now - lastG < 80) return; lastG = now; au.play(SC[Math.round(clamp(u, 0, 1) * 10)], 0.3); }
};
document.addEventListener('visibilitychange', () => au.apply());
['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => au.on(), { passive: true }));

function burst(word, x = innerWidth / 2, y = innerHeight / 2) {
  const w = document.createElement('div'); w.className = 'pop'; w.textContent = word; w.style.left = clamp(x, 120, innerWidth - 120) + 'px'; w.style.top = clamp(y, 90, innerHeight - 80) + 'px'; document.body.append(w); setTimeout(() => w.remove(), 1000);
  if (calm.matches) return;
  for (let i = 0; i < 16; i++) { const p = document.createElement('i'); p.className = 'bit'; const a = Math.PI * 2 * i / 16, r = 70 + Math.random() * 110; p.style.cssText = `left:${x}px;top:${y}px;background:${['#FFB800', '#E5322D', '#2347D9', '#fff'][i % 4]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px;--r:${i * 47 - 300}deg`; document.body.append(p); setTimeout(() => p.remove(), 900); }
}

/* Nib, the red marking pen */
const FACE = {
  happy: '<path d="M44 92q16 14 32 0"/>', think: '<path d="M50 96h20"/>', cheer: '<path d="M42 89h36q-3 21-18 21t-18-21z" fill="#5B0D12"/>', oops: '<ellipse cx="60" cy="97" rx="7" ry="8" fill="#5B0D12"/>'
};
const nib = (m = 'happy') => `<svg viewBox="0 0 120 200" class="nib n-${m}" aria-hidden="true"><g stroke="#16213A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><g class="n-body"><path class="n-arm" d="M28 112Q6 110 8 ${m === 'cheer' ? 74 : 132}"/><path class="n-arm" d="M92 112q22-2 20 ${m === "cheer" || m === "think" ? -38 : 20}"/><path d="M45 148h30l-9 30-6 16-6-16z" fill="#FFB800"/><path d="M60 162v30"/><rect x="28" y="22" width="64" height="128" rx="22" fill="#E5322D"/><path d="M28 124h64" /><path d="M30 126h60v4q0 20-20 20H50q-20 0-20-20z" fill="#16213A"/><path d="M42 8h36v16H42z" fill="#FFB800"/><path d="M40 36v52" stroke="#FF9A8F" stroke-width="7"/><g class="n-eyes"><ellipse cx="48" cy="66" rx="11" ry="14" fill="#fff" stroke-width="4"/><ellipse cx="74" cy="66" rx="11" ry="14" fill="#fff" stroke-width="4"/><g fill="#16213A" stroke="none"><circle cx="${m === 'think' ? 52 : 50}" cy="${m === 'think' ? 60 : 68}" r="6"/><circle cx="${m === 'think' ? 78 : 76}" cy="${m === 'think' ? 60 : 68}" r="6"/></g></g>${FACE[m]}</g></g></svg>`;

const CH = { 1: 'Matrices and Determinants', 2: 'Complex Numbers', 3: 'Theory of Equations', 4: 'Inverse Trigonometry', 5: 'Analytical Geometry', 6: 'Vector Algebra', 7: 'Differential Calculus', 8: 'Differentials', 9: 'Integration', 10: 'Differential Equations', 11: 'Probability Distributions', 12: 'Discrete Mathematics' };
window.C = { $, $$, esc, clamp, shuffle, calm, get S() { return S; }, save, log, tex, T, plain, say, hush, canSpeak, au, burst, nib, CH, reset() { const mine = S.mine; S = structuredClone(BASE); if (mine) S.mine = 1; save(); } };
window.QS = []; window.Q = (id, o) => { o.id = id; QS.push(o); };
})();
