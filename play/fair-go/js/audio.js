/* Fair Go! sound. Everything is played live with Tone.js: a soft groove, one instrument for each stop, and Quo's voice.
   Tone.js loads on the first tap. Without it (no internet, blocked) the whole app still works, silently. */
(function (root) {
  'use strict';
  const F = root.Fair, KEY = 'fairgo-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js';
  const S = F.load(KEY, { music: true, sfx: true, voice: true, mute: false, vol: .7 });
  const I = {}, subs = []; let T = null, ready = false, starting = null, loops = [], bar = 0, low = false, inst = 'marimba';
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = m => 440 * 2 ** ((m - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9], midi = i => 60 + 12 * Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5];
  const keep = () => { F.save(KEY, S); subs.forEach(f => f(S)); };
  const fm = (harmonicity, modulationIndex, decay, ring, type = 'sine') => ({ harmonicity, modulationIndex, oscillator: { type: 'sine' }, modulation: { type }, envelope: { attack: .001, decay, sustain: 0, release: decay * .8 }, modulationEnvelope: { attack: .001, decay: ring, sustain: 0, release: .1 } });
  const LEAD = {
    marimba: { o: fm(4, 2.2, .6, .07), v: -7 }, kalimba: { o: fm(5, 3.2, 1.2, .12), v: -9 }, pan: { o: fm(2.01, 2.8, 1, .28, 'triangle'), v: -12 }, vibes: { o: fm(4, 1.1, 2.2, .5), v: -9 },
    musicbox: { o: fm(7, 1.7, 1.6, .18), v: -13, up: 12 }, rhodes: { o: fm(1, 1.8, 1.8, .5), v: -10 }, xylo: { o: fm(3, 4.2, .35, .05), v: -9, up: 12 }
  };
  const STOP = ['marimba', 'marimba', 'xylo', 'pan', 'kalimba', 'musicbox', 'vibes', 'rhodes', 'pan', 'marimba', 'kalimba', 'xylo'];
  const CH = [[41, 48, 57, 60, 64], [43, 50, 59, 62, 64], [45, 52, 60, 64, 67], [48, 55, 60, 64, 71]], ARP = [0, null, 2, null, 3, null, 2, 4, null, 3, null, 2, 0, null, 3, null];
  const load = () => root.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  function lead() { const L = LEAD[inst]; if (!I['l_' + inst]) { const p = I['l_' + inst] = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 24, options: L.o }).connect(I.room); p.volume.value = L.v; } return I['l_' + inst]; }
  function build() {
    I.out = new T.Volume(db(S.vol)).connect(new T.Limiter(-3).toDestination()); I.out.mute = S.mute;
    I.room = new T.Freeverb({ roomSize: .6, dampening: 3200, wet: .16 }).connect(I.out); lead();
    I.wood = new T.MembraneSynth({ pitchDecay: .018, octaves: 2.4, envelope: { attack: .001, decay: .13, sustain: 0, release: .05 } }).connect(I.out); I.wood.volume.value = -9;
    I.pop = new T.PolySynth(T.Synth, { oscillator: { type: 'sine' }, envelope: { attack: .002, decay: .09, sustain: 0, release: .03 } }).connect(I.out); I.pop.volume.value = -11;
    I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .05, decay: .22, sustain: 0, release: .05 } }).connect(I.sweep = new T.Filter(900, 'bandpass').connect(I.out)); I.air.volume.value = -15;
    I.honk = new T.MonoSynth({ oscillator: { type: 'sawtooth' }, filter: { Q: 3, type: 'lowpass' }, envelope: { attack: .015, decay: .18, sustain: .2, release: .08 }, filterEnvelope: { attack: .02, decay: .15, sustain: .3, release: .1, baseFrequency: 260, octaves: 2 } }).connect(I.out); I.honk.volume.value = -19;
    I.bed = new T.Volume(-3).connect(I.out);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .5, decay: .8, sustain: .4, release: 1.8 } }).connect(new T.Filter(900, 'lowpass').connect(I.bed)); I.pad.volume.value = -27;
    I.arp = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 12, options: LEAD.kalimba.o }).connect(new T.Filter(2200, 'lowpass').connect(I.bed)); I.arp.volume.value = -23;
    I.kick = new T.MembraneSynth({ pitchDecay: .045, octaves: 5, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.bed); I.kick.volume.value = -19;
    I.hat = new T.NoiseSynth({ envelope: { attack: .002, decay: .045, sustain: 0 } }).connect(new T.Filter(7000, 'highpass').connect(I.bed)); I.hat.volume.value = -32;
    I.drum = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .28, sustain: 0, release: .1 } }).connect(I.out); I.drum.volume.value = -9;
    T.Transport.bpm.value = 86; const ch = () => CH[(bar + 3) % 4];
    loops = [new T.Loop(t => { bar++; I.pad.triggerAttackRelease(ch().slice(1).map(hz), '1m', t); }, '1m'),
      new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(hz(ch()[k] + 12), '8n', t, .6); }, ARP, '8n'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, [1, 0, 0, 0, .8, 0, 0, .3], '8n'),
      new T.Sequence((t, v) => { if (v) I.hat.triggerAttackRelease('32n', t, v); }, [0, .3, .8, .3, 0, .3, .8, .5], '8n')];
  }
  let held = false;
  const groove = () => { if (!ready) return; if (S.music && !S.mute && !held && !document.hidden) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && S.sfx && !F.fast) try { f(T.now() + .005); } catch (e) { /* one lost note is fine */ } };
  const play = (m, v = .7, at = 0) => hit(t => lead().triggerAttackRelease(hz(m + (LEAD[inst].up || 0)), .12, t + at, v));

  /* ---------- Quo's voice: an Australian one when the device has it ---------- */
  const synth = root.speechSynthesis; let voice = null;
  const pick = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : [], au = v.filter(x => /en[-_]AU/i.test(x.lang)); voice = au.find(x => /natural|online|google|karen|natasha/i.test(x.name)) || au[0] || v.find(x => /natural|google uk english female|aria|jenny/i.test(x.name)) || v.find(x => /google|samantha|zira/i.test(x.name)) || v[0] || null; };
  if (synth) { pick(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pick); }
  const aloud = t => t.replace(/÷/g, ' divided by ').replace(/×/g, ' times ').replace(/−/g, ' take away ').replace(/=/g, ' equals ').replace(/(\d) r (\d)/g, '$1 remainder $2').replace(/(\d)½/g, '$1 and a half').replace(/(\d)¼/g, '$1 and a quarter').replace(/(\d)⅓/g, '$1 and a third').replace(/(\d)¾/g, '$1 and three quarters').replace(/(\d)⅔/g, '$1 and two thirds').replace(/½/g, 'one half').replace(/¼/g, 'one quarter').replace(/⅓/g, 'one third').replace(/¾/g, 'three quarters').replace(/⅔/g, 'two thirds').replace(/Remi/g, 'Remmy').replace(/Quo\b/g, 'Kwo');
  function speak(text, force, done) {
    const end = () => { if (ready) I.bed.volume.rampTo(low ? -9 : -3, .6); if (done) done(); };
    if (!synth || S.mute || F.fast || (!S.voice && !force)) { if (done) done(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(aloud(text)); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-AU'; u.rate = .9; u.pitch = 1.12; u.volume = Math.min(1, S.vol + .3);
    if (ready) I.bed.volume.rampTo(-15, .2); u.onend = u.onerror = end; synth.speak(u);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && synth) synth.cancel(); groove(); });

  F.audio = {
    S, speak, aloud, isReady: () => ready, start, hush: () => synth && synth.cancel(), onChange: f => { subs.push(f); f(S); },
    use(stop) { inst = STOP[stop] || 'marimba'; }, hold(on) { held = on; groove(); },
    set(k, v) {
      S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } }
      if (k === 'mute' && ready) I.out.mute = v; if (((k === 'voice' && !v) || (k === 'mute' && v)) && synth) synth.cancel(); keep(); groove();
    },
    think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? -9 : -3, .8); },   // the groove steps back while a child is thinking
    note: (i, v, at) => play(midi(i), v, at),
    deal: (i, v = .65) => { play(midi(i % 10), v); hit(t => I.wood.triggerAttackRelease(260 + i * 14, .03, t, .35)); },     // plate 1, 2, 3 ... go up the scale, so a fair round is a tune
    tick: () => hit(t => I.pop.triggerAttackRelease(620, .04, t, .35)),
    snap: () => hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.pop.triggerAttackRelease(980, .03, t + .035, .3); }),
    pop: (k = 0) => hit(t => I.pop.triggerAttackRelease(420 + k * 60, .05, t, .6)),
    thud: () => hit(t => I.drum.triggerAttackRelease('G1', .12, t, .8)),
    honk: (at = 0) => hit(t => { I.honk.triggerAttackRelease('G2', .09, t + at, .7); I.honk.triggerAttackRelease('E2', .13, t + at + .14, .8); }),   // Remi
    whoosh: (up = true) => hit(t => { I.sweep.frequency.setValueAtTime(up ? 450 : 2400, t); I.sweep.frequency.exponentialRampToValueAtTime(up ? 2600 : 420, t + .28); I.air.triggerAttackRelease(.24, t); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .55); }),   // "not yet": two gentle wooden knocks
    win(streak = 0) { const b = Math.min(streak, 6); [0, 2, 4, 5, 7].forEach((j, k) => play(midi(b + j), .75, k * .085)); },        // starts higher each time the streak grows
    fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, k) => play(midi(j), .8, k * .12)); [0, .36, .72, .96].forEach(a => hit(t => I.drum.triggerAttackRelease('G1', .2, t + a, .7))); }
  };
})(window);
