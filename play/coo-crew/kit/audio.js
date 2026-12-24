/* Coo Crew sound. Each app has its own instrument and groove, all made here with Tone.js.
   Tone.js loads on the first tap. Without it (no internet, blocked) every app still works, silently.
   The settings are shared by all five apps. */
(function (root) {
  'use strict';
  const K = root.Coo, KEY = 'coo-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js';
  const S = K.load(KEY, { music: true, sfx: true, voice: true, mute: false, vol: .7 });
  const I = {}, subs = []; let T = null, ready = false, starting = null, loops = [], bar = 0, low = false, cfg = {};
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = m => 440 * 2 ** ((m - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9], midi = i => (cfg.base || 60) + 12 * Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5];
  const keep = () => { K.save(KEY, S); subs.forEach(f => f(S)); };

  /* the five instruments */
  const fm = (harmonicity, modulationIndex, decay, ring, type = 'sine') => ({ harmonicity, modulationIndex, oscillator: { type: 'sine' }, modulation: { type }, envelope: { attack: .001, decay, sustain: 0, release: decay * .8 }, modulationEnvelope: { attack: .001, decay: ring, sustain: 0, release: .1 } });
  const LEAD = {
    kalimba: { o: fm(5, 3.2, 1.2, .12), v: -9 }, vibes: { o: fm(4, 1.1, 2.4, .5), v: -9 }, marimba: { o: fm(4, 2.2, .55, .07), v: -7 },
    pan: { o: fm(2.01, 2.8, 1, .28, 'triangle'), v: -12 }, musicbox: { o: fm(7, 1.7, 1.6, .18), v: -13, up: 12 }
  };
  const GROOVE = {
    app1: { lead: 'kalimba', base: 60, bpm: 92, chords: [[48, 55, 64, 67, 71], [45, 52, 60, 64, 67], [41, 48, 57, 60, 64], [43, 50, 59, 62, 64]], arp: [0, null, 2, null, 3, 2, null, 4], kick: [1, 0, 0, .4, .8, 0, 0, 0], hat: [0, .5, .8, .5, 0, .5, .8, .5] },
    app2: { lead: 'vibes', base: 57, bpm: 78, chords: [[45, 52, 60, 64, 71], [50, 57, 60, 65, 69], [43, 50, 59, 62, 69], [40, 47, 56, 59, 62]], arp: [0, null, null, 3, null, 2, null, null], kick: [1, 0, 0, 0, 0, 0, .7, 0], hat: [.3, 0, .8, .3, .3, 0, .8, .5] },
    app3: { lead: 'marimba', base: 60, bpm: 104, chords: [[48, 55, 60, 64, 67], [41, 48, 57, 60, 65], [43, 50, 59, 62, 67], [45, 52, 60, 64, 69]], arp: [0, 2, 3, 2, 4, 2, 3, 2], kick: [1, 0, 0, 0, 1, 0, 0, .4], hat: [0, 0, .9, 0, 0, 0, .9, .5] },
    app4: { lead: 'pan', base: 62, bpm: 98, chords: [[50, 57, 62, 66, 69], [47, 54, 62, 66, 69], [43, 50, 59, 62, 66], [45, 52, 61, 64, 67]], arp: [0, null, 3, null, null, 2, 4, null], kick: [1, 0, 0, .7, 0, 0, .7, 0], hat: [0, .7, 0, .7, 0, .7, 0, .7] },
    app5: { lead: 'musicbox', base: 60, bpm: 88, chords: [[41, 48, 57, 60, 64], [43, 50, 59, 62, 65], [40, 47, 55, 59, 62], [45, 52, 60, 64, 67]], arp: [0, null, 2, 3, null, 4, null, 3], kick: [1, 0, 0, 0, .8, 0, 0, 0], hat: [0, 0, .6, .3, 0, 0, .6, .3] }
  };
  const load = () => root.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  function build() {
    const L = LEAD[cfg.lead];
    I.out = new T.Volume(db(S.vol)).connect(new T.Limiter(-3).toDestination()); I.out.mute = S.mute;
    const room = new T.Freeverb({ roomSize: .6, dampening: 3200, wet: .16 }).connect(I.out);
    I.lead = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 28, options: L.o }).connect(room); I.lead.volume.value = L.v;
    I.wood = new T.MembraneSynth({ pitchDecay: .018, octaves: 2.4, envelope: { attack: .001, decay: .13, sustain: 0, release: .05 } }).connect(I.out); I.wood.volume.value = -9;
    I.pop = new T.Synth({ oscillator: { type: 'sine' }, envelope: { attack: .002, decay: .09, sustain: 0, release: .03 } }).connect(I.out); I.pop.volume.value = -10;
    I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .05, decay: .22, sustain: 0, release: .05 } }).connect(I.sweep = new T.Filter(900, 'bandpass').connect(I.out)); I.air.volume.value = -15;
    I.bed = new T.Volume(-2).connect(I.out);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .4, decay: .8, sustain: .4, release: 1.6 } }).connect(new T.Filter(950, 'lowpass').connect(I.bed)); I.pad.volume.value = -27;
    I.arp = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 12, options: L.o }).connect(new T.Filter(2400, 'lowpass').connect(I.bed)); I.arp.volume.value = L.v - 13;
    I.kick = new T.MembraneSynth({ pitchDecay: .045, octaves: 5, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.bed); I.kick.volume.value = -19;
    I.hat = new T.NoiseSynth({ envelope: { attack: .002, decay: .045, sustain: 0 } }).connect(new T.Filter(7000, 'highpass').connect(I.bed)); I.hat.volume.value = -31;
    I.drum = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .28, sustain: 0, release: .1 } }).connect(I.out); I.drum.volume.value = -8;
    I.snare = new T.NoiseSynth({ envelope: { attack: .001, decay: .13, sustain: 0 } }).connect(new T.Filter(2600, 'highpass').connect(I.out)); I.snare.volume.value = -17;
    T.Transport.bpm.value = cfg.bpm; const ch = () => cfg.chords[(bar + 3) % 4];
    loops = [new T.Loop(t => { bar++; I.pad.triggerAttackRelease(ch().slice(1, 5).map(hz), '1m', t); }, '1m'),
      new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(hz(ch()[k] + (L.up || 0)), '8n', t, .7); }, cfg.arp, '8n'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, cfg.kick, '8n'),
      new T.Sequence((t, v) => { if (v) I.hat.triggerAttackRelease('32n', t, v); }, cfg.hat, '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && S.sfx && !K.fast) try { f(T.now() + .005); } catch (e) { /* one lost note is fine */ } };
  const lead = (m, v = .7, at = 0) => hit(t => I.lead.triggerAttackRelease(hz(m + (LEAD[cfg.lead].up || 0)), .12, t + at, v));

  /* ---------- Coo's voice ---------- */
  const synth = root.speechSynthesis; let voice = null;
  const pick = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /natural|google uk english female|aria|jenny|neerja/i.test(x.name)) || v.find(x => /google|samantha|zira/i.test(x.name)) || v[0] || null; };
  if (synth) { pick(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pick); }
  function speak(text, force, done) {
    const end = () => { if (ready) I.bed.volume.rampTo(low ? -8 : -2, .6); if (done) done(); };
    if (!synth || S.mute || K.fast || (!S.voice && !force)) { if (done) done(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.rate = .92; u.pitch = 1.15; u.volume = Math.min(1, S.vol + .3);
    if (ready) I.bed.volume.rampTo(-14, .2); u.onend = u.onerror = end; synth.speak(u);
  }

  K.audio = {
    S, midi, speak, isReady: () => ready, hush: () => synth && synth.cancel(), onChange: f => { subs.push(f); f(S); },
    use(id) { cfg = GROOVE[id] || GROOVE.app1; }, start,
    set(k, v) {
      S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } }
      if (k === 'mute' && ready) I.out.mute = v; if (((k === 'voice' && !v) || (k === 'mute' && v)) && synth) synth.cancel(); keep(); if (k === 'music') groove();
    },
    think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? -8 : -2, .8); },     // the groove steps back while a child is thinking
    note: (i, v, at) => lead(midi(i), v, at),
    tick: () => hit(t => I.pop.triggerAttackRelease(620, .04, t, .35)),
    snap: () => hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.pop.triggerAttackRelease(980, .03, t + .035, .3); }),
    pop: (k = 0) => hit(t => { I.pop.frequency.setValueAtTime(300 + k * 40, t); I.pop.triggerAttackRelease(420 + k * 60, .05, t, .6); }),
    thud: () => hit(t => I.wood.triggerAttackRelease(90, .1, t, .9)),
    whoosh: (up = true) => hit(t => { I.sweep.frequency.setValueAtTime(up ? 450 : 2400, t); I.sweep.frequency.exponentialRampToValueAtTime(up ? 2600 : 420, t + .28); I.air.triggerAttackRelease(.24, t); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .55); }),   // "not yet": two gentle wooden knocks
    win(streak = 0) { const b = Math.min(streak, 6); [0, 2, 4, 5, 7].forEach((j, k) => lead(midi(b + j), .75, k * .085)); },          // starts higher each time the streak grows
    fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, k) => lead(midi(j), .8, k * .12)); [0, .36, .72, .96].forEach(a => hit(t => I.drum.triggerAttackRelease('G1', .2, t + a, .7))); },
    drum(k) { hit(t => { if (k === 0) I.drum.triggerAttackRelease('C1', .2, t, 1); else if (k === 1) I.snare.triggerAttackRelease(.12, t, .9); else if (k === 2) I.drum.triggerAttackRelease('A2', .12, t, .7); else I.wood.triggerAttackRelease(700, .05, t, .8); }); }
  };
})(window);
