/* Centum: shared helpers, saved progress, sound, maths text, mascot */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DAY = 864e5, today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / DAY); };

/* ---------- chapters ---------- */
const CHAPTERS = {
  7: ['Applications of Differential Calculus', 'Slopes, highest points, curve shapes', 'pink'],
  8: ['Differentials and Partial Derivatives', 'Small changes and many letters', 'teal'],
  9: ['Applications of Integration', 'Areas and volumes by adding slices', 'indigo'],
  10: ['Ordinary Differential Equations', 'Growth, decay and cooling', 'orange'],
  11: ['Probability Distributions', 'Chances, averages and spread', 'pink'],
  12: ['Discrete Mathematics', 'Operations and logic tables', 'teal'],
  1: ['Applications of Matrices and Determinants', 'Inverse, rank, Cramer, Gauss', 'indigo'],
  2: ['Complex Numbers', 'Numbers that turn', 'orange'],
  3: ['Theory of Equations', 'Roots and their fingerprints', 'pink'],
  4: ['Inverse Trigonometric Functions', 'Undoing sine, cosine, tangent', 'teal'],
  5: ['Two Dimensional Analytical Geometry-II', 'Circles, parabolas, ellipses, hyperbolas', 'indigo'],
  6: ['Applications of Vector Algebra', 'Lines, planes and boxes in space', 'orange']
};
const ORDER = [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6];
/* public exam papers we follow; the 2022 exam was held in May */
const YEARS = [2020, 2022, 2023, 2024, 2025, 2026], paperName = y => (+y === 2022 ? 'May ' : 'March ') + y;
const STAGES = [['film', 'Film', 'Watch the idea move'], ['lab', 'Lab', 'Drag it and test it'], ['cards', 'Rules', 'Remember the formulas'], ['steps', 'Steps', 'Solve 2, 3 and 5 marks'], ['ones', 'One marks', 'All textbook choices'], ['endless', 'Endless', 'New sums for ever']];
const EXAM = new Date(2027, 2, 29, 10, 0);

/* ---------- saved progress ---------- */
const KEY = 'centum-v1';
const BASE = { start: 0, marks: 0, days: {}, done: {}, log: [], srs: {}, papers: [], plan: {}, live: null, ride: { at: '', done: {}, day: 0 }, track: 'new', set: { music: true, sfx: true, vol: 0.5, voice: false } };
let S = structuredClone(BASE);
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, set: { ...BASE.set, ...(o.set || {}) }, ride: { ...BASE.ride, ...(o.ride || {}) } }; } catch (e) { /* damaged or blocked storage: start fresh */ }
let saveT; const flush = () => { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked: the app still works for this visit */ } };
const save = () => { if (!saveT) saveT = setTimeout(flush, 250); };
addEventListener('pagehide', flush);
if (!S.start) { S.start = today(); save(); }
const log = e => { S.log.push({ t: Date.now(), ...e }); if (S.log.length > 8000) S.log.splice(0, S.log.length - 8000); const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); };
const addMarks = n => { if (n > 0) { S.marks += n; save(); document.dispatchEvent(new CustomEvent('marks', { detail: n })); } };
const doneStage = (ch, st) => { const k = ch + '/' + st; if (!S.done[k]) { S.done[k] = today(); save(); return true; } return false; };
const dayStreak = () => { let n = 0, d = today(); if (!S.days[d]) d--; while (S.days[d]) { n++; d--; } return n; };
/* spaced revision: a right answer moves an item to a longer gap, a miss brings it back today */
const GAPS = [0, 1, 3, 7, 14, 30];
const grade = (id, ok) => { const o = S.srs[id] || { b: 0 }; o.b = ok ? Math.min(5, o.b + 1) : 0; o.d = today() + GAPS[o.b]; S.srs[id] = o; save(); };
const due = () => Object.keys(S.srs).filter(k => S.srs[k].d <= today()).sort((a, b) => S.srs[a].b - S.srs[b].b);
const mastery = ch => { const c = window.CH[ch]; const ids = [...c.mcq.map(q => q.id), ...c.prob.map(p => p.id), ...c.cards.map((_, i) => `c${ch}.${i}`)]; let v = 0; for (const i of ids) if (S.srs[i]) v += Math.min(1, S.srs[i].b / 3); return ids.length ? v / ids.length : 0; };

/* ---------- maths text ---------- */
const cache = new Map();
const tex = m => { let h = cache.get(m); if (h === undefined) { try { h = window.katex.renderToString(m, { throwOnError: false, strict: false, output: 'html' }); } catch (e) { h = esc(m); } if (cache.size > 6000) cache.clear(); cache.set(m, h); } return h; };
const big = m => m.replace(/\\frac/g, '\\dfrac');
const T = (s, o = {}) => String(s).split(/(\[\[[^\]]+\]\])/).map(part => {
  if (part.startsWith('[[')) return o.nofig ? '' : (window.FIG ? window.FIG(part.slice(2, -2)) : '');
  return part.split('$').map((x, i) => i % 2 ? `<span class="mx" role="img" aria-label="${esc(speakTex(x))}">${tex(o.big ? big(x) : x)}</span>` : esc(i && /^[,.;:?!)]/.test(x) ? '\u2060' + x : x)).join('');
}).join('');
/* a plain spoken version of a formula, for screen readers and the read-aloud button */
function speakTex(m) {
  let s = m, k = 0;
  s = s.replace(/\\begin\{(b|v|p)?matrix\}|\\begin\{array\}\{[^}]*\}|\\begin\{cases\}/g, ' table ').replace(/\\end\{[a-z]+\}/g, ' end table ').replace(/\\\\/g, ' next row ').replace(/&/g, ', ');
  s = s.replace(/\^\\circ/g, ' degrees').replace(/\^\{-1\}/g, ' inverse ').replace(/\\(left|right|big|Big|,|;|quad|limits|displaystyle)\b|\\[,;!]/g, ' ');
  while (/\\d?frac/.test(s) && k++ < 30) { const n = s.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, ' ($1) over ($2) ').replace(/\\d?frac(\d)(\d)/g, ' $1 over $2 '); if (n === s) s = s.replace(/\{([^{}]*)\}/g, ' $1 '); else s = n; }
  const W = { int: ' integral ', sum: ' sum ', lim: ' limit ', sqrt: ' root of ', to: ' to ', infty: ' infinity ', pi: ' pi ', theta: ' theta ', alpha: ' alpha ', beta: ' beta ', gamma: ' gamma ', lambda: ' lambda ', omega: ' omega ', mu: ' mu ', sigma: ' sigma ', rho: ' rank ', pm: ' plus or minus ', mp: ' minus or plus ', times: ' times ', cdot: ' times ', le: ' is at most ', ge: ' is at least ', ne: ' is not equal to ', in: ' in ', vec: ' vector ', hat: ' ', bar: ' bar ', partial: ' partial ', Rightarrow: ' so ', neg: ' not ', vee: ' or ', wedge: ' and ', equiv: ' is equivalent to ', leftrightarrow: ' if and only if ', cdots: ' and so on ', dots: ' and so on ', text: ' ', mathbb: ' ' };
  s = s.replace(/\\([a-zA-Z]+)/g, (_, w) => W[w] !== undefined ? W[w] : ' ' + w + ' ');
  return s.replace(/\^2(?!\d)/g, ' squared').replace(/\^3(?!\d)/g, ' cubed').replace(/\^/g, ' to the power ').replace(/_/g, ' ').replace(/'/g, ' dash').replace(/[{}\\]/g, ' ').replace(/=/g, ' equals ').replace(/</g, ' is less than ').replace(/>/g, ' is more than ').replace(/(\s|^)-(?=\S)/g, ' minus ').replace(/-/g, ' minus ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim();
}
const plain = s => String(s).replace(/\[\[[^\]]+\]\]/g, '').split('$').map((x, i) => i % 2 ? speakTex(x) : x).join(' ');

/* ---------- voice ---------- */
const canSpeak = 'speechSynthesis' in window;
const hush = () => { if (canSpeak) speechSynthesis.cancel(); };
const say = (s, rate = 0.95) => { if (!canSpeak) return; hush(); const u = new SpeechSynthesisUtterance(plain(s)); const v = speechSynthesis.getVoices(); u.voice = v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; u.lang = u.voice ? u.voice.lang : 'en-IN'; u.rate = rate; speechSynthesis.speak(u); };

/* ---------- sound: every tap is an instrument ---------- */
const SCALE = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5', 'C6'];
let A = null, quiet = false;
const au = {
  async on() {
    if (A || !window.Tone) return; const Tn = window.Tone; A = { wait: 1 };
    try { await Tn.start(); } catch (e) { A = null; return; }
    const out = new Tn.Limiter(-3).toDestination(), room = new Tn.Reverb({ decay: 2.2, wet: 0.22 }).connect(out);
    const pluck = new Tn.PolySynth(Tn.FMSynth, { harmonicity: 3.01, modulationIndex: 2.2, oscillator: { type: 'sine' }, envelope: { attack: 0.002, decay: 0.5, sustain: 0, release: 0.5 }, modulationEnvelope: { attack: 0.002, decay: 0.12, sustain: 0, release: 0.2 }, volume: -13 }).connect(room);
    const wood = new Tn.MembraneSynth({ pitchDecay: 0.012, octaves: 2.2, envelope: { attack: 0.001, decay: 0.12, sustain: 0 }, volume: -15 }).connect(out);
    const slide = new Tn.Synth({ oscillator: { type: 'triangle' }, envelope: { attack: 0.02, decay: 0.1, sustain: 0.35, release: 0.25 }, volume: -23 }).connect(room);
    const bed = new Tn.Volume(-27).connect(room);
    const pad = new Tn.PolySynth(Tn.AMSynth, { harmonicity: 2, oscillator: { type: 'sine' }, envelope: { attack: 1.1, decay: 0.5, sustain: 0.7, release: 2.2 } }).connect(bed);
    const kick = new Tn.MembraneSynth({ octaves: 4, envelope: { attack: 0.002, decay: 0.28, sustain: 0 }, volume: 3 }).connect(bed);
    const tick = new Tn.NoiseSynth({ envelope: { attack: 0.001, decay: 0.04, sustain: 0 }, volume: -9 }).connect(new Tn.Filter(7000, 'highpass').connect(bed));
    const bell = new Tn.PolySynth(Tn.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: 0.004, decay: 0.4, sustain: 0, release: 0.4 }, volume: -5 }).connect(bed);
    const chords = [['F3', 'A3', 'C4', 'E4'], ['G3', 'B3', 'D4', 'E4'], ['E3', 'G3', 'B3', 'D4'], ['A3', 'C4', 'E4', 'G4']]; let step = 0;
    new Tn.Loop(tm => { const s = step++ % 64, c = chords[Math.floor(s / 16)]; if (s % 16 === 0) pad.triggerAttackRelease(c, '1m', tm, 0.5); if (s % 8 === 0) kick.triggerAttackRelease('C1', '8n', tm, 0.6); if (s % 4 === 2) tick.triggerAttackRelease('32n', tm, 0.35); if ([3, 6, 11, 14].includes(s % 16)) bell.triggerAttackRelease(Tn.Frequency(c[(s * 3) % 4]).transpose(12).toNote(), '16n', tm, 0.3); }, '16n').start(0);
    Tn.Transport.bpm.value = 80; A = { Tn, pluck, wood, slide, bed }; au.apply();
  },
  apply() { if (!A || A.wait) return; const s = S.set, T0 = A.Tn; T0.Destination.volume.rampTo(s.vol <= 0.01 || (!s.music && !s.sfx) ? -100 : 20 * Math.log10(s.vol) + 6, 0.1); if (s.music && !quiet && !document.hidden) { if (T0.Transport.state !== 'started') T0.Transport.start('+0.05'); } else if (T0.Transport.state === 'started') T0.Transport.pause(); },
  exam(q) { quiet = q; au.apply(); }, isQuiet: () => quiet,
  play(n, len = '8n', v = 0.7, d = 0) { if (!A || A.wait || !S.set.sfx || quiet) return; try { A.pluck.triggerAttackRelease(n, len, A.Tn.now() + d, v); } catch (e) { /* a missed note is harmless */ } },
  tap(i = 2) { au.play(SCALE[Math.abs(i) % SCALE.length], '16n', 0.45); },
  right(run = 0) { const b = Math.min(run, 6); [0, 2, 4].forEach((k, i) => au.play(SCALE[Math.min(b + k, 10)], '8n', 0.7, i * 0.075)); },
  wrong() { if (!A || A.wait || !S.set.sfx || quiet) return; try { A.wood.triggerAttackRelease('G2', '16n', A.Tn.now(), 0.7); A.wood.triggerAttackRelease('E2', '16n', A.Tn.now() + 0.11, 0.5); } catch (e) { /* two slips at the same instant: one sound is enough */ } },
  coin(i = 0) { au.play(SCALE[Math.min(5 + i, 10)], '16n', 0.6); au.play(SCALE[Math.min(7 + i, 10)], '8n', 0.6, 0.07); },
  cheer() { ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((n, i) => au.play(n, '8n', 0.65, i * 0.085)); },
  /* a value becomes a pitch: u runs from 0 (low) to 1 (high) */
  glide(u) { if (!A || A.wait || !S.set.sfx || quiet) return; const now = performance.now(); if (now - (au.last || 0) < 70) return; au.last = now; const m = [48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81][Math.round(clamp(u, 0, 1) * 14)]; try { A.slide.triggerAttackRelease(A.Tn.Frequency(m, 'midi'), 0.09, A.Tn.now(), 0.5); } catch (e) { /* skip */ } }
};
document.addEventListener('visibilitychange', () => au.apply());
['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => au.on(), { passive: true }));

/* ---------- celebration ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const COL = { yellow: '#FFC91F', pink: '#F0307A', teal: '#00A08F', orange: '#FF7A1A', indigo: '#4B3BFF', ink: '#14163A' };
function burst(word, x = innerWidth / 2, y = innerHeight / 2) {
  if (word) { const w = document.createElement('div'); w.className = 'pop'; w.textContent = word; w.style.left = clamp(x, 110, innerWidth - 110) + 'px'; w.style.top = clamp(y, 90, innerHeight - 60) + 'px'; document.body.append(w); setTimeout(() => w.remove(), 1000); }
  if (calm.matches) return;
  for (let i = 0; i < 16; i++) { const p = document.createElement('i'); p.className = 'bit'; const a = Math.PI * 2 * i / 16, r = 70 + Math.random() * 110; p.style.cssText = `left:${x}px;top:${y}px;background:${[COL.yellow, COL.pink, COL.teal, COL.indigo][i % 4]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px;--r:${rnd(-300, 300)}deg`; document.body.append(p); setTimeout(() => p.remove(), 900); }
}
let toastT; const toast = m => { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };

/* ---------- Meter, the auto-rickshaw whose fare meter counts marks ---------- */
const MOUTH = { happy: '<path d="M82 143q18 17 36 0" fill="none"/>', talk: '<ellipse class="mt-talk" cx="100" cy="149" rx="11" ry="8" fill="#7A1238"/>', cheer: '<path d="M78 140h44q-3 26-22 26t-22-26z" fill="#7A1238"/><path d="M88 159q12-7 24 0-5 7-12 7t-12-7z" fill="#F0307A" stroke="none"/>', think: '<path d="M88 150q10-6 24 1" fill="none"/>', hint: '<path d="M84 146q16 10 32 0" fill="none"/>' };
const meter = (mood = 'happy', val = '') => `<svg viewBox="0 0 200 222" class="meter m-${mood}" aria-hidden="true"><ellipse cx="100" cy="214" rx="60" ry="6" fill="#14163A" opacity=".16"/><g class="mt-body" stroke="#14163A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="87" y="172" width="26" height="40" rx="11" fill="#14163A"/><path class="mt-l" d="M34 104q-22-2-20-24" fill="none"/><ellipse class="mt-l" cx="14" cy="70" rx="9" ry="13" fill="#CFF3FF"/><path class="mt-r" d="M166 104q22-2 20-24" fill="none"/><ellipse class="mt-r" cx="186" cy="70" rx="9" ry="13" fill="#CFF3FF"/><path d="M34 98q-2-66 66-66t66 66z" fill="#14163A"/><path d="M33 96h134l6 54q0 34-73 38-73-4-73-38z" fill="#FFC91F"/><path d="M27 156q73 22 146 0" fill="none" stroke-width="4"/><path d="M48 94q0-46 52-46t52 46z" fill="#CFF3FF"/><g class="mt-eyes" stroke-width="4"><ellipse cx="79" cy="76" rx="13" ry="15" fill="#fff"/><ellipse cx="121" cy="76" rx="13" ry="15" fill="#fff"/><g class="mt-pup" stroke="none"><circle cx="81" cy="78" r="7" fill="#14163A"/><circle cx="123" cy="78" r="7" fill="#14163A"/><circle cx="84" cy="75" r="2.4" fill="#fff"/><circle cx="126" cy="75" r="2.4" fill="#fff"/></g></g><circle cx="100" cy="118" r="11" fill="#FFF3B8"/><g stroke="none" fill="#FF7A1A" opacity=".75"><circle cx="56" cy="134" r="8"/><circle cx="144" cy="134" r="8"/></g>${MOUTH[mood] || MOUTH.happy}</g><g class="mt-box"><rect x="62" y="4" width="76" height="32" rx="8" fill="#14163A" stroke="#14163A" stroke-width="4"/><rect x="67" y="9" width="66" height="22" rx="4" fill="#3A0A20"/><text x="100" y="27" text-anchor="middle" font-family="Bangers,'Baloo 2',sans-serif" font-weight="800" font-size="20" fill="#FF5D97" letter-spacing="2">${esc(val === '' ? 'MARKS' : val)}</text></g></svg>`;

const IC = { on: '<path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor"/><path d="M16.5 9q2 3 0 6M19.5 6.5q4 5.5 0 11"/>', off: '<path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor"/><path d="M17 9.5l5 5m0-5l-5 5"/>', focus: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', voice: '<path d="M4 5h16v11h-8l-5 4v-4H4z"/><path d="M8 9h8M8 12.3h5"/>', play: '<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4.5"/>', again: '<path d="M5 12a7 7 0 1 0 2.4-5.3M4.5 4v4.5H9"/>' };
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
window.C = { YEARS, paperName, icon, $, $$, esc, clamp, rnd, pick, shuffle, today, CHAPTERS, ORDER, STAGES, EXAM, get S() { return S; }, save, flush, log, addMarks, doneStage, dayStreak, grade, due, mastery, tex, T, plain, speakTex, say, hush, canSpeak, au, burst, toast, meter, COL, calm, KEY, reset() { S = structuredClone(BASE); S.start = today(); flush(); } };
})();
