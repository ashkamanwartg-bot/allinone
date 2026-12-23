/* Shape Shift sound. The harp is worked out here, string by string, then played through Tone.js.
   Tone.js loads on the first tap. Without it the app still works, silently. */
(function () {
  'use strict';
  const KEY = 'shapeshift-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js';
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked */ }
  const S = Object.assign({ music: true, voice: true, mute: false, vol: .75 }, saved), I = {}, subs = [];
  let T = null, ready = false, starting = null, loops = [], bar = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } subs.forEach(f => f(S)); };
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = m => 440 * 2 ** ((m - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9], midi = i => 60 + 12 * Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5];
  const CHORDS = [[48, 55, 60, 64, 67, 71], [45, 52, 57, 60, 64, 67], [41, 48, 53, 57, 60, 64], [43, 50, 55, 59, 62, 64]];

  /* One harp string: overtones that fade at their own speed, plucked near the middle, in two directions
     (one dies fast, one rings on). That is what makes a harp sound warm rather than like a guitar. */
  function pluck(rate, m) {
    const f0 = hz(m), n = Math.floor(rate * (m < 60 ? 2.8 : 2)), out = new Float32Array(n), parts = Math.min(12, Math.floor(rate * .4 / f0));
    for (let p = 1; p <= parts; p++) {
      const amp = Math.abs(Math.sin(p * Math.PI * .43)) / p ** 1.3 * Math.exp(-p * .09), tau = 2.1 * (196 / f0) ** .42 / (1 + .3 * (p - 1)), w = 2 * Math.PI * f0 * p * Math.sqrt(1 + .00011 * p * p) / rate, c = 2 * Math.cos(w);
      let a = 0, b = -Math.sin(w), e1 = amp * .6, e2 = amp * .4; const d1 = Math.exp(-1 / (rate * tau * .22)), d2 = Math.exp(-1 / (rate * tau));
      for (let i = 0; i < n; i++) { const y = c * a - b; b = a; a = y; out[i] += a * (e1 + e2); e1 *= d1; e2 *= d2; }
    }
    const rise = rate * .0025, tail = rate * .12; let lp = 0; for (let i = 0; i < rate * .02; i++) { lp += ((Math.random() * 2 - 1) - lp) * .25; out[i] += lp * .16 * Math.exp(-i / (rate * .004)); }
    for (let i = 0; i < rise; i++) out[i] *= i / rise; for (let i = 0; i < tail; i++) out[n - 1 - i] *= i / tail;
    let top = 0; for (const v of out) top = Math.max(top, Math.abs(v)); for (let i = 0; i < n; i++) out[i] *= .8 / top; return out;
  }
  const load = () => window.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  async function build() {
    I.out = new T.Volume(db(S.vol)).connect(new T.Limiter(-4).toDestination()); I.out.mute = S.mute; const hall = new T.Freeverb({ roomSize: .72, dampening: 3600, wet: .22 }).connect(I.out);
    const raw = T.getContext().rawContext, urls = {}, NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    for (let m = 41; m <= 96; m += 5) { const d = pluck(raw.sampleRate, m), b = raw.createBuffer(1, d.length, raw.sampleRate); b.copyToChannel(d, 0); urls[NAMES[m % 12] + (Math.floor(m / 12) - 1)] = b; await new Promise(r => setTimeout(r)); }
    I.harp = new T.Sampler({ urls, release: 1.4 }).connect(hall); I.harp.volume.value = -12;
    I.bed = new T.Volume(-1).connect(I.out); I.soft = new T.Sampler({ urls, release: 1.6 }).connect(new T.Filter(2200, 'lowpass').connect(I.bed)); I.soft.volume.value = -21;
    I.wood = new T.MembraneSynth({ pitchDecay: .02, octaves: 2.2, envelope: { attack: .001, decay: .16, sustain: 0, release: .05 } }).connect(I.out); I.wood.volume.value = -12;
    I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .06, decay: .2, sustain: 0, release: .05 } }).connect(I.sweep = new T.Filter(900, 'bandpass').connect(I.out)); I.air.volume.value = -22;
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .5, decay: .8, sustain: .4, release: 1.8 } }).connect(new T.Filter(900, 'lowpass').connect(I.bed)); I.pad.volume.value = -30;
    I.kick = new T.MembraneSynth({ pitchDecay: .045, octaves: 5, envelope: { attack: .001, decay: .32, sustain: 0, release: .1 } }).connect(I.bed); I.kick.volume.value = -23;
    I.shake = new T.NoiseSynth({ envelope: { attack: .002, decay: .05, sustain: 0 } }).connect(new T.Filter(7000, 'highpass').connect(I.bed)); I.shake.volume.value = -36;
    T.Transport.bpm.value = 86; const ch = () => CHORDS[(bar + 3) % 4];
    loops = [new T.Loop(t => { bar++; I.pad.triggerAttackRelease(ch().slice(1, 5).map(hz), '1m', t); }, '1m'),
      new T.Sequence((t, k) => { if (k !== null) I.soft.triggerAttack(hz(ch()[k]), t, k ? .55 : .8); }, [0, null, 2, 3, null, 4, 5, 3], '8n'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, [1, 0, 0, 0, .8, 0, 0, .35], '8n'), new T.Sequence((t, v) => { if (v) I.shake.triggerAttackRelease('32n', t, v); }, [0, .4, .8, .4, 0, .4, .8, .6], '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = window.Tone; await T.start(); await build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute) try { f(T.now() + .005); } catch (e) { /* a busy voice is fine to skip */ } };
  const harp = (m, v = .7, at = 0) => hit(t => I.harp.triggerAttack(hz(m), t + at, v));

  const synth = window.speechSynthesis; let voice = null;
  const pick = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /natural|google/i.test(x.name)) || v.find(x => /samantha|daniel/i.test(x.name)) || v[0] || null; };
  if (synth) { pick(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pick); }
  const spoken = t => t.replace(/<[^>]+>/g, ' ').replace(/↻/g, ' clockwise ').replace(/↺/g, ' anti-clockwise ').replace(/★/g, ' the star ').replace(/¼/g, ' a quarter turn ').replace(/×/g, ' times ').replace(/−/g, ' minus ').replace(/=/g, ' equals ').replace(/\s+/g, ' ');
  function speak(text, force, done) {
    if (!synth || S.mute || (!S.voice && !force)) { if (done) done(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); if (voice) u.voice = voice; u.rate = 1; u.pitch = 1.1; u.volume = Math.min(1, S.vol + .2);
    if (ready) I.bed.volume.rampTo(-14, .2); u.onend = u.onerror = () => { if (ready) I.bed.volume.rampTo(low ? -9 : -1, .6); if (done) done(); }; synth.speak(u);
  }
  let low = false;
  window.SSAudio = {
    S, start, speak, midi, chords: CHORDS, harp, hush: () => synth && synth.cancel(), onChange: f => { subs.push(f); f(S); }, now: () => ready ? CHORDS[(bar + 3) % 4] : CHORDS[0], isReady: () => ready,
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } } if (k === 'mute' && ready) I.out.mute = v; if ((k === 'voice' && !v || k === 'mute' && v) && synth) synth.cancel(); save(); if (k === 'music') groove(); },
    think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? -9 : -1, .8); },
    note: (i, v, at) => harp(midi(i), v, at), thud: () => hit(t => I.wood.triggerAttackRelease(98, .1, t, .9)), tick: () => hit(t => I.wood.triggerAttackRelease(320, .04, t, .4)),
    swish: () => hit(t => { I.sweep.frequency.setValueAtTime(500, t); I.sweep.frequency.exponentialRampToValueAtTime(2600, t + .28); I.air.triggerAttackRelease(.24, t); }),
    good(k) { const b = Math.min(k || 0, 6); [0, 2, 3, 5, 7].forEach((j, i) => harp(midi(4 + b + j), .72, i * .07)); }, soft() { hit(t => { I.wood.triggerAttackRelease(150, .1, t, .7); I.wood.triggerAttackRelease(112, .14, t + .13, .6); }); },
    gliss(up = true, n = 15) { for (let i = 0; i < n; i++) harp(midi(up ? i : n - 1 - i), .35 + .4 * i / n, i * .045); }
  };
})();
