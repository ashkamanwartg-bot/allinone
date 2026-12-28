/* Eight Strings — sound. The harp is made here from maths (a plucked string that slowly loses its brightness), so there are no recordings.
   1. game sounds, which can also be saved into a Scratch file
   2. the harp: every tap, every block and every finished step is a note in the scale of the place you are in
   3. quiet music that gains a part each time a string comes home, and Pluck's spoken coaching */
(function (root) {
  'use strict';
  const BC = root.BC, RATE = 22050, KEY = 'es-audio', SRC = '/play/games/lib/tone.js', tau = Math.PI * 2;

  /* ---------- game sounds ---------- */
  let nz = 7; const noise = () => { nz = (nz * 16807) % 2147483647; return nz / 1073741823 - 1; };
  const sweep = (a, b, d) => { let p = 0; return t => { p += tau * (a * (b / a) ** (t / d)) / RATE; return p; }; };
  const bells = (fs, gap, dec) => () => t => fs.reduce((s, f, i) => { const u = t - i * gap; return u < 0 ? s : s + (Math.sin(tau * f * u) + .3 * Math.sin(tau * f * 2.01 * u) * Math.exp(-u * 9)) * .42 * Math.exp(-u * dec); }, 0);
  const MAKE = {
    pop: [.1, () => { const p = sweep(360, 980, .1); return t => Math.sin(p(t)) * Math.exp(-t * 26); }],
    chime: [.8, bells([1174.7], 0, 5.5)], sparkle: [.95, bells([880, 1108.7, 1318.5, 1760], .075, 6)], cheer: [1.1, bells([587.3, 740, 880, 1174.7], .11, 4.4)], oh: [.85, bells([523.3, 440, 349.2], .16, 5)],
    bubble: [.34, () => t => [0, .1, .19].reduce((s, d, i) => { const u = t - d; return u < 0 ? s : s + Math.sin(tau * (320 + i * 130 + 2600 * u) * u) * .55 * Math.exp(-u * 30); }, 0)],
    splash: [.55, () => { let y = 0; return t => { y += (noise() - y) * (.55 * Math.exp(-t * 6) + .05); return y * 1.6 * Math.min(1, t * 60) * Math.exp(-t * 6); }; }],
    squeak: [.24, () => { const p = sweep(900, 1500, .24); return t => Math.sin(p(t) + 1.2 * Math.sin(tau * 38 * t)) * .5 * Math.sin(Math.PI * t / .24); }],
    boing: [.5, () => { let p = 0; return t => { p += tau * (170 + 90 * Math.sin(tau * 11 * t) * Math.exp(-t * 4) + 130 * t) / RATE; return Math.sin(p) * Math.exp(-t * 5); }; }],
    twang: [.5, () => { let p = 0; return t => { p += tau * (130 + 60 * Math.sin(tau * 24 * t) * Math.exp(-t * 7)) / RATE; return (Math.sin(p) + .35 * Math.sin(3 * p)) * .8 * Math.exp(-t * 7); }; }],
    whoosh: [.45, () => { let y = 0, z = 0; return t => { const k = .04 + .3 * Math.sin(Math.PI * t / .45); y += (noise() - y) * k; z += (y - z) * k; return (y - z) * 2.6 * Math.sin(Math.PI * t / .45); }; }],
    thud: [.24, () => { const p = sweep(150, 46, .24); return t => Math.sin(p(t)) * Math.exp(-t * 13); }],
    puff: [.4, () => { let y = 0; const p = sweep(210, 70, .4); return t => { y += (noise() - y) * .16; return (y * 1.5 + .4 * Math.sin(p(t))) * Math.exp(-t * 9); }; }],
    gong: [1.4, () => t => [146.8, 220.7, 311, 392.5].reduce((s, f, i) => s + Math.sin(tau * f * t) * [.5, .28, .2, .14][i] * Math.exp(-t * (2.2 + i)), 0)]
  };
  const pcm = {}, samples = n => { if (pcm[n]) return pcm[n]; const [d, f] = MAKE[n] || MAKE.pop, g = f(), a = new Float32Array(Math.round(d * RATE)); for (let i = 0; i < a.length; i++) a[i] = Math.max(-1, Math.min(1, g(i / RATE) * .8)) * Math.min(1, (a.length - i) / 300); return pcm[n] = a; };
  BC.SOUNDS = Object.keys(MAKE); BC.soundLength = n => (MAKE[n] || MAKE.pop)[0];
  BC.wav = n => { const s = samples(n), b = new DataView(new ArrayBuffer(44 + s.length * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + s.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, s.length * 2, true); s.forEach((v, i) => b.setInt16(44 + i * 2, v * 32767, true)); return { bytes: new Uint8Array(b.buffer), rate: RATE, count: s.length }; };

  /* ---------- the scales: 0 is home, 1 to 8 are the places. Five notes each, so nothing can clash. ---------- */
  const MODES = [[50, [0, 2, 4, 7, 9]], [53, [0, 2, 4, 7, 11]], [52, [0, 3, 5, 7, 10]], [48, [0, 2, 5, 7, 9]], [55, [0, 2, 4, 7, 9]], [45, [0, 2, 3, 7, 8]], [50, [0, 2, 4, 7, 9]], [46, [0, 2, 4, 6, 9]], [48, [0, 2, 3, 7, 9]]];
  const midiAt = (m, i) => { const [r, s] = MODES[m] || MODES[0]; return r + 12 * Math.floor(i / 5) + s[((i % 5) + 5) % 5]; };
  BC.midiAt = midiAt;
  /* a script as a tune: one note a block, higher when it sits deeper, loops really repeat (up to three times) */
  BC.tune = list => { const out = []; const go = (l, deep) => l.forEach(b => { out.push({ b, deep }); if (b.body) { const n = b.op === 'control_repeat' && !BC.isBlock(b.args.TIMES) ? Math.min(3, Number(b.args.TIMES) || 1) : /forever|repeat_until/.test(b.op) ? 2 : 1; for (let i = 0; i < n; i++) go(b.body, deep + 1); if (b.else && b.else.length) go(b.else, deep + 1); } }); go(list, 0); const at = new Map(); let k = 0; out.forEach(e => { if (!at.has(e.b)) at.set(e.b, k++); e.i = 5 + (at.get(e.b) % 5) + e.deep * 3; }); return out.slice(0, 40); };
  const INST = { 'music box': 'box', piano: 'piano', marimba: 'marimba', 'steel drum': 'steel', choir: 'choir', harp: 'harp' };
  BC.INSTRUMENTS = Object.keys(INST);
  if (typeof document === 'undefined') return;

  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked */ }
  const S = Object.assign({ music: true, sfx: true, voice: true, mute: false, vol: .7 }, saved), subs = new Set(), I = {}, bufs = {}; let ctx = null, gain = null, T = null, ready = false, starting = null, loops = [], mode = 0, layers = 1;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } subs.forEach(f => f(S)); };
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hzOf = m => 440 * 2 ** ((m - 69) / 12), hz = i => hzOf(midiAt(mode, i));
  function open() { if (!ctx) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); gain.gain.value = S.mute ? 0 : S.vol; gain.connect(ctx.destination); } catch (e) { return false; } if (ctx.state === 'suspended') ctx.resume(); return true; }
  function game(n, pitch = 0) { if (S.mute || !S.sfx || !open()) return; if (!bufs[n]) { const a = samples(n), b = ctx.createBuffer(1, a.length, RATE); b.copyToChannel(a, 0); bufs[n] = b; } const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = .42; s.buffer = bufs[n]; s.playbackRate.value = 2 ** (pitch / 120); s.connect(g).connect(gain); s.start(); }

  /* one plucked string. A loop of samples as long as one wave; each trip round, neighbours are averaged, so it mellows as a real string does. */
  function string(m, rate) {
    const f = hzOf(m), N = rate / f, len = Math.round(rate * (m < 50 ? 3.4 : m < 74 ? 2.6 : 1.6)), y = new Float32Array(len), M = Math.ceil(N) + 2, damp = Math.pow(.001, 1 / (f * (m < 50 ? 5.5 : m < 74 ? 3.6 : 1.9))); let soft = 0;
    for (let i = 0; i < M && i < len; i++) { const p = i / N % 1, tri = p < .27 ? p / .27 : (1 - p) / .73; soft += (noise() - soft) * .4; y[i] = (tri - .5) * 1.3 + soft * .38; }
    const D = N - .5, d = Math.floor(D), fr = D - d; for (let i = M; i < len; i++) { const a = y[i - d] * (1 - fr) + y[i - d - 1] * fr, b = y[i - d - 1] * (1 - fr) + y[i - d - 2] * fr; y[i] = damp * (a * .5 + b * .5); }
    let hp = 0, last = 0, mx = 0; for (let i = 0; i < len; i++) { hp = .995 * (hp + y[i] - last); last = y[i]; y[i] = hp; } for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(y[i])); for (let i = 0; i < len; i++) y[i] = y[i] / mx * .9 * Math.min(1, i / 40) * Math.min(1, (len - i) / 2000); return y;
  }

  const load = () => window.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  function build() {
    const rate = T.context.sampleRate, urls = {}; for (let m = 36; m <= 96; m += 5) { const y = string(m, rate), b = T.context.createBuffer(1, y.length, rate); b.copyToChannel(y, 0); urls[m] = new T.ToneAudioBuffer(b); }
    I.out = new T.Volume(db(S.vol)).toDestination(); I.out.mute = S.mute; const lim = new T.Limiter(-3).connect(I.out), room = new T.Freeverb({ roomSize: .78, dampening: 2600, wet: .26 }).connect(lim);
    I.harp = new T.Sampler({ urls, release: 1.6 }).connect(room); I.harp.volume.value = -5;
    const fm = (h, m, dec, vol, to = room) => { const p = new T.PolySynth(T.FMSynth, { harmonicity: h, modulationIndex: m, envelope: { attack: .002, decay: dec, sustain: 0, release: .3 }, modulationEnvelope: { attack: .001, decay: .12, sustain: 0, release: .1 } }).connect(to); p.volume.value = vol; return p; };
    I.box = fm(5, 1.6, 1, -20); I.wood = fm(1, 1.3, .16, -15); I.marimba = fm(4, .8, .5, -10); I.steel = fm(1.5, 2.4, .7, -14);
    I.piano = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle8' }, envelope: { attack: .005, decay: .8, sustain: .08, release: .7 } }).connect(room); I.piano.volume.value = -10;
    I.choir = new T.PolySynth(T.AMSynth, { harmonicity: 1, oscillator: { type: 'fattriangle', count: 3, spread: 18 }, envelope: { attack: .05, decay: .1, sustain: .8, release: .25 }, modulation: { type: 'sine' } }).connect(new T.Filter(1700, 'lowpass').connect(room)); I.choir.volume.value = -8;
    /* the music, on its own fader so it can step back when Pluck speaks */
    I.bed = new T.Volume(0).connect(lim); const far = new T.Freeverb({ roomSize: .86, dampening: 1800, wet: .42 }).connect(I.bed), lp = new T.Filter(700, 'lowpass').connect(far);
    I.bharp = new T.Sampler({ urls, release: 2 }).connect(far); I.bharp.volume.value = -19;
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'fattriangle', count: 3, spread: 16 }, envelope: { attack: 1.6, decay: .6, sustain: .7, release: 3 } }).connect(lp); I.pad.volume.value = -27;
    I.bell = fm(5, 1, 1.4, -38, far); I.kick = new T.MembraneSynth({ pitchDecay: .03, octaves: 3, envelope: { attack: .002, decay: .32, sustain: 0, release: .1 } }).connect(I.bed); I.kick.volume.value = -29;
    I.shake = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .02, decay: .06, sustain: 0 } }).connect(new T.Filter(5200, 'highpass').connect(I.bed)); I.shake.volume.value = -40;
    T.Transport.bpm.value = 74; T.Transport.swing = .12; let bar = 0, st = 0, walk = 7; const ROOTS = [0, 3, 1, 4], rnd = n => Math.floor(Math.random() * n), n = i => hzOf(midiAt(mode, i));
    loops = [
      new T.Loop(t => { const r = ROOTS[bar % 4]; I.pad.triggerAttackRelease([n(r - 5), n(r + 2), n(r + 4)], '1m', t); I.bharp.triggerAttackRelease(hzOf(midiAt(mode, r - 5)), 3, t, .55); bar++; }, '1m'),
      new T.Loop(t => { const r = ROOTS[(bar + 3) % 4], k = st++ % 8, on = [1, .55, .75, .5, .85, .5, .7, .35][k]; if (Math.random() < on * (layers > 1 ? 1 : .8)) I.bharp.triggerAttackRelease(n(r + [0, 2, 4, 5, 7, 5, 4, 2][k]), 2, t + Math.random() * .012, .3 + Math.random() * .22); }, '8n'),
      new T.Loop(t => { if (layers < 5 || Math.random() < .35) return; walk = Math.max(8, Math.min(16, walk + rnd(5) - 2)); I.bell.triggerAttackRelease(n(walk), 1, t + .01, .5); }, '2n'),
      new T.Loop(t => { if (layers >= 3) I.kick.triggerAttackRelease('D1', '8n', t, .7); }, '2n'), new T.Loop(t => { if (layers >= 4) I.shake.triggerAttackRelease('32n', t, .6); }, '4n')];
  }
  const music = () => { if (!ready) return; if (S.music && !document.hidden) { loops.forEach((l, i) => l.state !== 'started' && l.start(i === 4 ? '8n' : 0)); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  document.addEventListener('visibilitychange', music);
  const start = () => { open(); return ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = window.Tone; await T.start(); build(); ready = true; music(); return true; }).catch(e => { console.info('Music is unavailable. The app works without it.', e && e.message); starting = null; return false; })); };
  const hit = f => { if (ready && S.sfx) try { f(T.now()); } catch (e) { /* a busy voice is fine to skip */ } };
  const harp = (i, v = .7, at = 0, dur = 2.4) => hit(t => I.harp.triggerAttackRelease(hz(i), dur, t + at, v));
  /* where each colour of block sits on the harp, and what plays softly with it */
  const SEAT = { events: [0, 'box'], control: [0, 'wood'], my: [0, 'wood'], motion: [5, null], looks: [7, 'box'], sound: [6, 'box'], sensing: [4, 'wood'], operators: [5, null], variables: [3, null], lists: [3, 'wood'], music: [6, 'marimba'], pen: [6, null] };

  /* ---------- Pluck's voice ---------- */
  const synth = window.speechSynthesis; let voice = null;
  const choose = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /en[-_]IN/i.test(x.lang) && /natural|google|neerja/i.test(x.name)) || v.find(x => /natural|google|samantha/i.test(x.name)) || v[0] || null; };
  if (synth) { choose(); synth.addEventListener && synth.addEventListener('voiceschanged', choose); }
  const spoken = t => String(t).replace(/[*`]/g, '').replace(/(^|[\s(])-(\d)/g, '$1minus $2').replace(/ [−-] /g, ' minus ').replace(/ [×*] /g, ' times ').replace(/ [÷/] /g, ' divided by ').replace(/ < /g, ' is less than ').replace(/ > /g, ' is more than ').replace(/ = /g, ' equals ').replace(/→/g, ', then ').replace(/_+|\?\?\?/g, ' blank ').replace(/⚑/g, 'flag');
  function speak(text, o = {}) {
    if (!synth || S.mute || (!S.voice && !o.force)) { o.end && o.end(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); if (voice) u.voice = voice; u.rate = o.rate || .95; u.pitch = 1.12; u.volume = Math.min(1, S.vol + .25);
    if (ready) I.bed.volume.rampTo(-11, .3); u.onstart = () => o.start && o.start(); u.onend = u.onerror = () => { if (ready) I.bed.volume.rampTo(0, .8); o.end && o.end(); }; synth.speak(u);
  }
  BC.snd = {
    S, start, speak, game, hz, harp, hush: () => synth && synth.cancel(), onChange: f => { subs.add(f); f(S); }, get ready() { return ready; },
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } } if (gain) gain.gain.value = S.mute ? 0 : S.vol; if (k === 'mute' && ready) I.out.mute = v; if ((k === 'voice' && !v || k === 'mute' && v) && synth) synth.cancel(); save(); if (k === 'music') music(); },
    /* which place we are in, and how many strings are home */
    place(m, n) { mode = m; if (n !== undefined) layers = 1 + n; },
    block(cat, i = 0, v = .6) { const [o, w] = SEAT[cat] || SEAT.motion; harp(o + i % 10, v); if (w) hit(t => I[w].triggerAttackRelease(hz(o + 5 + i % 10), .25, t, v * .6)); },
    chord(cat) { const [o] = SEAT[cat] || SEAT.motion; [0, 2, 4].forEach((k, i) => harp(o + k, .5, i * .05)); },
    tap: (i = 0) => harp(6 + i % 7, .42, 0, 1.4), note(m, sec = .4, inst = 'music box', v = .8) { hit(t => { const k = I[INST[inst] || 'box']; k.triggerAttackRelease(hzOf(m), Math.max(.08, sec), t, v); }); },
    good(k = 0) { const b = Math.min(k, 8); [0, 2, 4, 5].forEach((j, i) => harp(5 + b + j, .62, i * .075)); },
    /* two low strings, damped with the palm: a pause for thought, not a punishment */
    soft() { hit(t => { I.harp.triggerAttackRelease(hz(1), .16, t, .5); I.harp.triggerAttackRelease(hz(0), .22, t + .15, .45); }); },
    gliss(a = 0, b = 15, v = .5) { const s = a < b ? 1 : -1; for (let i = a, k = 0; i !== b + s; i += s, k++) harp(i, v + k * .008, k * .042); },
    win() { this.gliss(0, 14, .42); [10, 12, 14, 15].forEach((i, k) => harp(i, .6, .78 + k * .09)); }, now: () => ready ? T.now() : 0
  };
  /* play a script as a tune and light each block. Returns a function that stops it. */
  BC.hear = (list, light, end, ms = 300) => { const L = BC.tune(list); let k = 0, t; const go = () => { if (k >= L.length) { light && light(null); end && end(); return; } const e = L[k++]; harp(e.i, .75); if (BC.isC(e.b.op)) harp(e.i - 5, .4); light && light(e.b); t = setTimeout(go, ms); }; go(); return () => { clearTimeout(t); light && light(null); }; };
})(typeof window !== 'undefined' ? window : globalThis);
