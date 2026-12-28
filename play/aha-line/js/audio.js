/* All the sound. Tone.js loads after the first tap; if it cannot load, the app plays on in silence.
   Each line has its own instrument, and a slow night-train groove runs quietly underneath. */
(function (root) {
  const AL = root.AL, KEY = 'aha-line-audio', S = { mute: false, music: true, sfx: true, voice: false, vol: .7 };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* defaults are fine */ }
  const SCALE = [0, 2, 4, 7, 9], ROOT = 57, midi = i => ROOT + 12 * Math.floor(i / 5) + SCALE[((i % 5) + 5) % 5], hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let T = null, I = {}, ready = false, starting = null, lead = 'number', loops = [], low = false;

  const load = () => new Promise((ok, no) => { if (root.Tone) return ok(); const s = document.createElement('script'); s.src = '/play/games/lib/tone.js'; s.onload = ok; s.onerror = () => no(Error('Tone.js did not load')); document.head.append(s); });
  const db = v => v <= 0 ? -80 : 20 * Math.log10(v);
  function build() {
    I.lim = new T.Limiter(-2).toDestination(); I.up = new T.Volume(12).connect(I.lim); I.out = new T.Volume(db(S.vol)).connect(I.up); I.out.mute = S.mute;
    I.rev = new T.Reverb({ decay: 2.4, wet: .24 }).connect(I.out); I.dly = new T.FeedbackDelay({ delayTime: '8n.', feedback: .22, wet: .14 }).connect(I.rev);
    const poly = (V, o, vol) => { const p = new T.PolySynth(V, o); p.maxPolyphony = 14; p.volume.value = vol; return p.connect(I.dly); };
    I.number = poly(T.FMSynth, { harmonicity: 8, modulationIndex: 1.8, envelope: { attack: .002, decay: .5, sustain: 0, release: .4 }, modulationEnvelope: { attack: .002, decay: .12, sustain: 0, release: .1 } }, -9);      // kalimba
    I.shape = poly(T.FMSynth, { harmonicity: 3.01, modulationIndex: 5, envelope: { attack: .002, decay: .9, sustain: 0, release: .8 }, modulationEnvelope: { attack: .002, decay: .3, sustain: 0, release: .2 } }, -12);    // glass bells
    I.mystery = poly(T.FMSynth, { harmonicity: 1, modulationIndex: 2.6, envelope: { attack: .006, decay: .8, sustain: .08, release: .7 }, modulationEnvelope: { attack: .004, decay: .4, sustain: .1, release: .4 } }, -11);  // electric piano
    I.motion = poly(T.AMSynth, { harmonicity: 2, envelope: { attack: .004, decay: .45, sustain: 0, release: .4 }, modulationEnvelope: { attack: .01, decay: .2, sustain: 0, release: .2 } }, -6);                            // marimba
    I.luck = poly(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .002, decay: .3, sustain: 0, release: .25 } }, -14);                                                                                       // xylophone
    I.puzzle = poly(T.Synth, { oscillator: { type: 'fatsawtooth', count: 2, spread: 14 }, envelope: { attack: .003, decay: .24, sustain: 0, release: .2 } }, -12);                                                           // plucked synth
    I.wood = new T.MembraneSynth({ pitchDecay: .008, octaves: 2, envelope: { attack: .001, decay: .09, sustain: 0, release: .04 } }); I.wood.volume.value = -16; I.wood.connect(I.out);
    I.pop = new T.Synth({ oscillator: { type: 'sine' }, envelope: { attack: .001, decay: .07, sustain: 0, release: .04 } }); I.pop.volume.value = -15; I.pop.connect(I.out);
    I.band = new T.Filter(1200, 'bandpass').connect(I.out); I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .05, decay: .25, sustain: 0, release: .1 } }); I.air.volume.value = -16; I.air.connect(I.band);
    I.wave = new T.Synth({ oscillator: { type: 'custom', partials: [1] }, envelope: { attack: .02, decay: .1, sustain: .8, release: .3 } }); I.wave.volume.value = -14; I.wave.connect(I.rev);
    /* the groove */
    I.bed = new T.Volume(-5).connect(I.out); I.soft = new T.Filter(900, 'lowpass').connect(I.bed);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'fattriangle', count: 3, spread: 18 }, envelope: { attack: .6, decay: .8, sustain: .5, release: 1.6 } }); I.pad.volume.value = -24; I.pad.connect(I.soft);
    I.kick = new T.MembraneSynth({ pitchDecay: .04, octaves: 5, envelope: { attack: .001, decay: .26, sustain: 0, release: .1 } }); I.kick.volume.value = -19; I.kick.connect(I.bed);
    I.bass = new T.Synth({ oscillator: { type: 'sine' }, envelope: { attack: .02, decay: .3, sustain: .3, release: .3 } }); I.bass.volume.value = -20; I.bass.connect(I.bed);
    I.hat = new T.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: .001, decay: .035, sustain: 0, release: .02 } }); I.hat.volume.value = -36; I.hat.connect(I.bed);
    T.Transport.bpm.value = 92; T.Transport.swing = .12;
    const CH = [[57, 61, 64, 68], [54, 57, 61, 64], [50, 57, 61, 66], [52, 56, 59, 66]]; let bar = 0;
    loops = [
      new T.Loop(t => { const c = CH[bar++ % 4]; I.pad.triggerAttackRelease(c.map(hz), '1m', t, .5); I.bass.triggerAttackRelease(hz(c[0] - 24), '4n', t, .7); I.bass.triggerAttackRelease(hz(c[0] - 24), '8n', t + T.Time('2n').toSeconds() + T.Time('8n').toSeconds(), .5); }, '1m'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, [.9, 0, .7, 0], '4n'),
      new T.Sequence((t, v) => { if (v) I.hat.triggerAttackRelease('32n', t, v); }, [0, .3, .7, .3, 0, .3, .7, .5], '8n')
    ];
  }
  const groove = () => { if (!ready) return; if (S.music && !S.mute && !document.hidden) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && S.sfx && !AL.fast) try { f(T.now() + .005); } catch { /* one lost note is fine */ } };
  const play = (m, v = .7, at = 0, len = .14) => hit(t => I[lead].triggerAttackRelease(hz(m), len, t + at, v));

  /* ---------- reading aloud ---------- */
  const syn = root.speechSynthesis; let voice = null;
  const pick = () => { const v = syn ? syn.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /natural|google uk english female|aria|jenny/i.test(x.name)) || v.find(x => /google|samantha/i.test(x.name)) || v[0] || null; };
  if (syn) { pick(); if (syn.addEventListener) syn.addEventListener('voiceschanged', pick); }
  const aloud = t => AL.plain(t).replace(/−(?=\d)/g, ' minus ').replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/√/g, ' the square root of ').replace(/²/g, ' squared').replace(/³/g, ' cubed').replace(/π/g, ' pi ').replace(/°/g, ' degrees').replace(/≈/g, ' is about ').replace(/\^(-?\w+)/g, ' to the power $1').replace(/%/g, ' percent');

  const A = AL.audio = {
    S, start, isReady: () => ready,
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = v <= 0; if (ready) { I.out.mute = S.mute; I.out.volume.value = db(v); } } if (k === 'mute' && ready) I.out.mute = v; if (syn && ((k === 'mute' && v) || (k === 'voice' && !v))) syn.cancel(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* not saved */ } groove(); if (A.onChange) A.onChange(S); },
    use: line => { lead = line; }, think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? -11 : -5, .8); },
    speak(t, force) { if (!syn || S.mute || AL.fast || (!S.voice && !force)) return; syn.cancel(); const u = new SpeechSynthesisUtterance(aloud(t)); if (voice) { u.voice = voice; u.lang = voice.lang; } u.rate = .96; u.volume = Math.min(1, S.vol + .25); if (ready) I.bed.volume.rampTo(-16, .2); u.onend = u.onerror = () => { if (ready) I.bed.volume.rampTo(low ? -11 : -5, .6); }; syn.speak(u); },
    hush: () => syn && syn.cancel(),
    note: (i, v, at) => play(midi(AL.clamp(Math.round(i), -4, 16)), v, at),
    tick: () => hit(t => I.pop.triggerAttackRelease(620, .04, t, .35)),
    pop: (k = 0) => hit(t => I.pop.triggerAttackRelease(430 + k * 50, .05, t, .6)),
    snap: () => hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.pop.triggerAttackRelease(960, .03, t + .035, .28); }),
    clack: (p = 0) => hit(t => I.wood.triggerAttackRelease(190 + p * 18, .05, t, .6)),
    punch: () => hit(t => { I.wood.triggerAttackRelease(120, .06, t, .9); I.pop.triggerAttackRelease(1500, .03, t + .05, .5); I.wood.triggerAttackRelease(420, .03, t + .06, .6); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .5); }),     // "not yet": two low wooden knocks
    whoosh: (up = true) => hit(t => { I.band.frequency.setValueAtTime(up ? 400 : 2200, t); I.band.frequency.exponentialRampToValueAtTime(up ? 2400 : 380, t + .3); I.air.triggerAttackRelease(.26, t); }),
    train: () => hit(t => { [0, .16, .5, .66, 1, 1.16].forEach((d, i) => I.wood.triggerAttackRelease(i % 2 ? 150 : 190, .05, t + d, .45)); }),
    win(k = 0) { const b = Math.min(k, 6); [0, 2, 4, 5].forEach((j, n) => play(midi(b + j), .75, n * .08)); },                         // starts higher as the streak grows
    fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, n) => play(midi(j), .8, n * .11, .3)); },
    /* the Fourier station: hear the wave you built */
    wave(parts, midiNote = 57) { hit(t => { I.wave.oscillator.partials = parts.map(x => Math.max(0, x)).concat([0]); I.wave.triggerAttackRelease(hz(midiNote), 1.1, t, .8); }); },
    /* a punched ticket is a music strip: 8 beats, 5 notes */
    strip(holes, onBeat) { let i = 0, stop = false; const go = () => { if (stop || i >= 16) { if (onBeat) onBeat(-1); return; } const c = i % 8; for (let r = 0; r < 5; r++) if (holes[r * 8 + c]) play(midi(9 - r), .7, 0, .25); if (onBeat) onBeat(c); i++; setTimeout(go, 230); }; go(); return () => { stop = true; }; }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && syn) syn.cancel(); groove(); });
})(window);
