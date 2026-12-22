/* Block Comics — sound. Three jobs:
   1. the sounds in the games (made from maths here, so they can also be saved into a Scratch file)
   2. one instrument per block colour, so a script can be heard as well as read
   3. a quiet groove, and Zuzu's spoken coach.  Tone.js loads on the first tap; without it the games still have sound. */
(function (root) {
  'use strict';
  const BC = root.BC, RATE = 22050, KEY = 'bc-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js', tau = Math.PI * 2;
  /* ---------- game sounds ---------- */
  let nz = 7; const noise = () => { nz = (nz * 16807) % 2147483647; return nz / 1073741823 - 1; };
  const sweep = (a, b, d) => { let p = 0; return t => { p += tau * (a * (b / a) ** (t / d)) / RATE; return p; }; };
  const MAKE = {
    pop: [.1, () => { const p = sweep(360, 980, .1); return t => Math.sin(p(t)) * Math.exp(-t * 26); }],
    ding: [.7, () => t => (Math.sin(tau * 1318.5 * t) + .45 * Math.sin(tau * 2637 * t) + .2 * Math.sin(tau * 3955 * t)) * .6 * Math.exp(-t * 6.5)],
    boing: [.5, () => { let p = 0; return t => { p += tau * (170 + 90 * Math.sin(tau * 11 * t) * Math.exp(-t * 4) + 130 * t) / RATE; return Math.sin(p) * Math.exp(-t * 5); }; }],
    laser: [.22, () => { const p = sweep(1500, 170, .22); return t => (Math.sin(p(t)) > 0 ? .4 : -.4) * Math.exp(-t * 11); }],
    boom: [.7, () => { let y = 0; const p = sweep(110, 34, .7); return t => { y += (noise() - y) * (.34 * Math.exp(-t * 5) + .03); return (y * 1.7 + .7 * Math.sin(p(t))) * Math.exp(-t * 5); }; }],
    cheer: [.95, () => t => [523.25, 659.25, 783.99, 1046.5].reduce((s, f, i) => { const u = t - i * .1; return u < 0 ? s : s + Math.sin(tau * f * u + .8 * Math.sin(tau * f * 2 * u) * Math.exp(-u * 9)) * .34 * Math.exp(-u * 4.6); }, 0)],
    crunch: [.3, () => { let y = 0; return t => { const u = t % .1, x = noise(); y += (x - y) * .55; return (x - y) * 1.1 * Math.exp(-u * 48); }; }],
    whoosh: [.45, () => { let y = 0, z = 0; return t => { const k = .04 + .3 * Math.sin(Math.PI * t / .45); y += (noise() - y) * k; z += (y - z) * k; return (y - z) * 2.6 * Math.sin(Math.PI * t / .45); }; }],
    thud: [.24, () => { const p = sweep(150, 46, .24); return t => Math.sin(p(t)) * Math.exp(-t * 13); }]
  };
  const pcm = {}, samples = n => { if (pcm[n]) return pcm[n]; const [d, f] = MAKE[n] || MAKE.pop, g = f(), a = new Float32Array(Math.round(d * RATE)); for (let i = 0; i < a.length; i++) a[i] = Math.max(-1, Math.min(1, g(i / RATE) * .8)) * Math.min(1, (a.length - i) / 300); return pcm[n] = a; };
  BC.SOUNDS = Object.keys(MAKE); BC.soundLength = n => (MAKE[n] || MAKE.pop)[0];
  BC.wav = n => { const s = samples(n), b = new DataView(new ArrayBuffer(44 + s.length * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + s.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, s.length * 2, true); s.forEach((v, i) => b.setInt16(44 + i * 2, v * 32767, true)); return { bytes: new Uint8Array(b.buffer), rate: RATE, count: s.length }; };
  if (typeof document === 'undefined') return;

  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked */ }
  const S = Object.assign({ music: true, sfx: true, voice: true, mute: false, vol: .7 }, saved), subs = new Set(), I = {}, bufs = {}; let ctx = null, gain = null, T = null, ready = false, starting = null, loops = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } subs.forEach(f => f(S)); };
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), PENTA = [0, 2, 4, 7, 9], C4 = 261.63, hz = i => C4 * 2 ** (Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5] / 12);
  function open() { if (!ctx) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); gain.gain.value = S.mute ? 0 : S.vol; gain.connect(ctx.destination); } catch (e) { return false; } if (ctx.state === 'suspended') ctx.resume(); return true; }
  function game(n, pitch = 0) { if (S.mute || !S.sfx || !open()) return; if (!bufs[n]) { const a = samples(n), b = ctx.createBuffer(1, a.length, RATE); b.copyToChannel(a, 0); bufs[n] = b; } const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = .5; s.buffer = bufs[n]; s.playbackRate.value = 2 ** (pitch / 120); s.connect(g).connect(gain); s.start(); }

  const load = () => window.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  function build() {
    I.out = new T.Volume(db(S.vol)).toDestination(); I.out.mute = S.mute; const room = new T.Freeverb({ roomSize: .55, dampening: 3400, wet: .18 }).connect(I.out);
    const fm = (h, m, dec, vol) => { const p = new T.PolySynth(T.FMSynth, { harmonicity: h, modulationIndex: m, envelope: { attack: .002, decay: dec, sustain: 0, release: .3 }, modulationEnvelope: { attack: .001, decay: .12, sustain: 0, release: .1 } }).connect(room); p.volume.value = vol; return p; };
    I.kalimba = fm(3, 2.4, .7, -10); I.bell = fm(5.1, 3, 1.1, -18); I.wood = fm(1, 1.2, .22, -9); I.glass = fm(8, 1.4, .8, -17);
    I.keys = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .01, decay: .5, sustain: .12, release: .6 } }).connect(room); I.keys.volume.value = -16;
    I.low = new T.MembraneSynth({ pitchDecay: .02, octaves: 2, envelope: { attack: .001, decay: .22, sustain: 0, release: .05 } }).connect(I.out); I.low.volume.value = -14;
    I.beat = new T.Volume(0).connect(I.out); const lp = new T.Filter(900, 'lowpass').connect(I.beat);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'fatsawtooth', count: 3, spread: 22 }, envelope: { attack: .5, decay: .4, sustain: .6, release: 1.4 } }).connect(lp); I.pad.volume.value = -36;
    I.kick = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.beat); I.kick.volume.value = -24;
    I.hat = new T.NoiseSynth({ envelope: { attack: .001, decay: .04, sustain: 0 } }).connect(new T.Filter(7000, 'highpass').connect(I.beat)); I.hat.volume.value = -40;
    I.arp = fm(3, 1.4, .4, -33); I.arp.disconnect(); I.arp.connect(I.beat);
    T.Transport.bpm.value = 92; const CH = [['C3', 'G3', 'E4'], ['A2', 'E3', 'C4'], ['F2', 'C3', 'A3'], ['G2', 'D3', 'B3']]; let bar = 0;
    loops = [new T.Loop(t => { I.pad.triggerAttackRelease(CH[bar % 4], '1m', t); bar++; }, '1m'), new T.Loop(t => I.kick.triggerAttackRelease('C1', '8n', t), '4n'), new T.Loop(t => I.hat.triggerAttackRelease('32n', t + T.Time('8n').toSeconds()), '4n'),
      new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(hz(k + 5), '16n', t); }, [0, null, 2, null, 4, 3, null, 2], '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music) { loops.forEach(l => l.state !== 'started' && l.start(0)); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => { open(); return ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = window.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Music is unavailable. The app works without it.', e && e.message); starting = null; return false; })); };
  const hit = f => { if (ready && S.sfx) try { f(T.now()); } catch (e) { /* a busy voice is fine to skip */ } };
  const VOICE = { motion: ['wood', 5], looks: ['bell', 5], sound: ['keys', 5], events: ['keys', 0], control: ['wood', 0], sensing: ['glass', 5], operators: ['glass', 0], variables: ['kalimba', 0], pen: ['bell', 0], my: ['kalimba', 5] };

  /* ---------- the spoken coach ---------- */
  const synth = window.speechSynthesis; let voice = null;
  const choose = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /en[-_]IN/i.test(x.lang) && /natural|google|neerja/i.test(x.name)) || v.find(x => /natural|google|samantha/i.test(x.name)) || v[0] || null; };
  if (synth) { choose(); synth.addEventListener && synth.addEventListener('voiceschanged', choose); }
  const spoken = t => String(t).replace(/[*`]/g, '').replace(/-(\d)/g, 'minus $1').replace(/ - /g, ' minus ').replace(/ \* /g, ' times ').replace(/ \/ /g, ' divided by ').replace(/ < /g, ' is less than ').replace(/ > /g, ' is more than ').replace(/ = /g, ' equals ').replace(/→/g, ', then ').replace(/Zuzu/g, 'Zoozoo').replace(/_+/g, ' blank ').replace(/⚑/g, 'flag');
  function speak(text, o = {}) {
    if (!synth || S.mute || (!S.voice && !o.force)) { o.end && o.end(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); if (voice) u.voice = voice; u.rate = o.rate || .95; u.pitch = 1.15; u.volume = Math.min(1, S.vol + .25);
    if (ready) I.beat.volume.rampTo(-10, .2); u.onstart = () => o.start && o.start(); u.onend = u.onerror = () => { if (ready) I.beat.volume.rampTo(0, .5); o.end && o.end(); }; synth.speak(u);
  }
  BC.snd = {
    S, start, speak, game, hz, hush: () => synth && synth.cancel(), onChange: f => { subs.add(f); f(S); },
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } } if (gain) gain.gain.value = S.mute ? 0 : S.vol; if (k === 'mute' && ready) I.out.mute = v; if ((k === 'voice' && !v || k === 'mute' && v) && synth) synth.cancel(); save(); if (k === 'music') groove(); },
    /* the block's colour picks the instrument, its place in the stack picks the note */
    block(cat, i = 0, v = .6) { const [n, o] = VOICE[cat] || VOICE.motion; hit(t => I[n].triggerAttackRelease(hz(o + i % 12), .3, t, v)); },
    chord(cat) { const [n, o] = VOICE[cat] || VOICE.motion; hit(t => [0, 2, 4].forEach((k, i) => I[n].triggerAttackRelease(hz(o + k), .5, t + i * .02, .5))); },
    tap: (i = 0) => hit(t => I.wood.triggerAttackRelease(hz(5 + i % 6), .1, t, .4)),
    good(k = 0) { const b = Math.min(k, 8); hit(t => [0, 2, 4].forEach((j, i) => I.kalimba.triggerAttackRelease(hz(5 + b + j), .5, t + i * .08, .7))); },
    soft() { hit(t => { I.low.triggerAttackRelease(96, .12, t, .7); I.low.triggerAttackRelease(74, .14, t + .13, .6); }); },
    win() { hit(t => { [0, 2, 4, 5, 7, 9, 10].forEach((j, i) => I.kalimba.triggerAttackRelease(hz(5 + j), .6, t + i * .08, .8)); I.keys.triggerAttackRelease([hz(0), hz(2), hz(3)], 1.2, t + .5, .5); }); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
