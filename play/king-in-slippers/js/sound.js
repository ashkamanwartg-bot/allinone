/* All sound. Every square of the board has a note: files climb the scale, ranks climb the octaves, so a move is a small tune.
   Facing kings ring a chord, win / draw / loss have their own chords, and a slow night beat plays underneath. */
import { save, store } from './store.js';
const T = () => window.Tone; let ready = false, box = null, starting = null;
const SCALE = ['C', 'D', 'E', 'G', 'A'];
export const noteOf = sq => { const f = 'abcdefgh'.indexOf(sq[0]), r = +sq[1] - 1, n = f + r; return SCALE[n % 5] + (3 + Math.floor(n / 5)); };
const CHORD = { win: ['C4', 'E4', 'G4', 'B4'], draw: ['D4', 'G4', 'A4'], loss: ['A2', 'C3', 'E3'] };
const ladder = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5', 'C6'];
export async function wake() {
  if (ready || !store.set.sound || !T()) return ready; if (starting) return starting;
  return starting = (async () => { try { await T().start(); } catch { starting = null; return false; }
    const vol = new (T().Volume)(db(store.set.volume)).toDestination(), room = new (T().Reverb)({ decay: 2.6, wet: .22 }).connect(vol), dry = new (T().Volume)(0).connect(vol);
    const mallet = new (T().PolySynth)(T().Synth, { oscillator: { type: 'sine' }, envelope: { attack: .002, decay: .45, sustain: 0, release: .5 }, volume: -7 }).connect(room);
    const wood = new (T().MembraneSynth)({ pitchDecay: .008, octaves: 2.4, envelope: { attack: .001, decay: .11, sustain: 0, release: .05 }, volume: -9 }).connect(dry);
    const keys = new (T().PolySynth)(T().FMSynth, { harmonicity: 2, modulationIndex: 1.4, envelope: { attack: .01, decay: .9, sustain: .12, release: 1.1 }, volume: -15 }).connect(room);
    const hush = new (T().NoiseSynth)({ noise: { type: 'pink' }, envelope: { attack: .004, decay: .09, sustain: 0 }, volume: -22 }).connect(dry);
    const beat = new (T().Volume)(-15).connect(vol), pad = new (T().PolySynth)(T().Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .5, decay: .4, sustain: .5, release: 1.6 }, volume: -13 }).connect(new (T().Filter)(900, 'lowpass').connect(beat));
    const bass = new (T().Synth)({ oscillator: { type: 'sine' }, envelope: { attack: .02, decay: .3, sustain: .3, release: .3 }, volume: -4 }).connect(beat), kick = new (T().MembraneSynth)({ octaves: 4, pitchDecay: .03, envelope: { attack: .001, decay: .24, sustain: 0 }, volume: -5 }).connect(beat);
    const tick = new (T().NoiseSynth)({ noise: { type: 'white' }, envelope: { attack: .001, decay: .03, sustain: 0 }, volume: -20 }).connect(beat), pluck = new (T().PolySynth)(T().Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .003, decay: .25, sustain: 0, release: .2 }, volume: -16 }).connect(beat);
    const bars = [['C3', ['E4', 'G4', 'B4']], ['A2', ['E4', 'G4', 'C5']], ['F2', ['A3', 'E4', 'G4']], ['G2', ['D4', 'G4', 'A4']]]; let step = 0; T().Transport.bpm.value = 84;
    const loop = new (T().Loop)(t => { const s = step % 16, b = bars[Math.floor(step / 16) % 4]; if (s === 0) { pad.triggerAttackRelease(b[1], '1m', t, .5); bass.triggerAttackRelease(b[0], '4n', t); } if (s === 10) bass.triggerAttackRelease(b[0], '8n', t, .6); if (s % 8 === 0) kick.triggerAttackRelease('C1', '8n', t, .8); if (s % 4 === 2) tick.triggerAttackRelease('32n', t); if (s === 6 || s === 13) pluck.triggerAttackRelease(b[1][(step >> 4) % 3], '8n', t, .5); step++; }, '16n');
    loop.start(0); box = { vol, mallet, wood, keys, hush, beat, loop }; ready = true; if (store.set.music) T().Transport.start(); return true; })(); }
const db = v => v <= 0 ? -60 : -30 + 30 * Math.pow(v, .6);
let last = 0; const at = (d = 0) => { const n = Math.max(T().now() + .01, last + .004); last = n; return n + d; };
const on = f => { if (ready && store.set.sound) try { f(); } catch { /* a missed note is only a missed note */ } };
export const sfx = {
  tap: () => on(() => { box.wood.triggerAttackRelease('A3', '32n', at(), .5); }),
  lift: s => on(() => box.mallet.triggerAttackRelease(noteOf(s), '16n', at(), .35)),
  drop: (s, take) => on(() => { const t = at(); box.wood.triggerAttackRelease(take ? 'D2' : 'G2', '16n', t, .9); box.mallet.triggerAttackRelease(noteOf(s), '8n', t + .02, .8); if (take) box.hush.triggerAttackRelease('16n', t); }),
  check: () => on(() => { const t = at(); box.mallet.triggerAttackRelease(['B4', 'F5'], '16n', t, .6); }),
  verdict: r => on(() => box.keys.triggerAttackRelease(CHORD[r], '4n', at(), .8)),
  stare: n => on(() => { const t = at(); box.keys.triggerAttackRelease(['C4', 'G4'], '2n', t, .8); box.mallet.triggerAttackRelease(['E5', 'D5', 'C5'][Math.min(2, n >> 1)], '4n', t + .05, .5); }),
  good: k => on(() => { const t = at(), n = Math.min(ladder.length - 3, k); [0, 1, 2].forEach(i => box.mallet.triggerAttackRelease(ladder[n + i], '8n', t + i * .09, .8)); }),
  soft: () => on(() => { const t = at(); box.wood.triggerAttackRelease('C2', '8n', t, .5); box.wood.triggerAttackRelease('A1', '8n', t + .13, .4); }),
  big: () => on(() => { const t = at(); ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((n, i) => box.mallet.triggerAttackRelease(n, '8n', t + i * .08, .9)); box.keys.triggerAttackRelease(['C4', 'E4', 'G4', 'B4', 'D5'], '1n', t + .5, .9); }),
  star: i => on(() => box.mallet.triggerAttackRelease(['E5', 'G5', 'C6'][i], '8n', at(), .9)),
  pad: s => on(() => box.keys.triggerAttackRelease(noteOf(s), '8n', at(), .8)),
  step: n => on(() => box.mallet.triggerAttackRelease(ladder[Math.max(0, Math.min(10, n))], '16n', at(), .55))
};
export function setSound(v) { store.set.sound = v; save(); if (v) wake().then(() => box && (box.vol.mute = false)); else if (box) box.vol.mute = true; }
export function setMusic(v) { store.set.music = v; save(); if (!ready) { if (v) wake(); return; } v ? T().Transport.start() : T().Transport.pause(); }
export function setVolume(v) { store.set.volume = v; save(); if (box) box.vol.volume.rampTo(db(v), .05); }
export const duck = d => { if (box) box.beat.volume.rampTo(d ? -26 : -15, .3); };
document.addEventListener('visibilitychange', () => { if (!ready) return; if (document.hidden) T().Transport.pause(); else if (store.set.music && store.set.sound) T().Transport.start(); });
