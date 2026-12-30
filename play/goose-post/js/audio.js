/* All the sound, played live with Tone.js. It loads after the first tap; if it cannot load, the app plays on in silence.
   Each valley has its own instrument. A slow original piece for soft piano, strings and a brushed beat runs quietly underneath. */
(function (root) {
  const GP = root.GP, KEY = 'goose-post-audio', S = { mute: false, music: true, sfx: true, voice: false, vol: .7 };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* defaults are fine */ }
  const SCALE = [0, 2, 4, 7, 9], ROOT = 60, midi = i => ROOT + 12 * Math.floor(i / 5) + SCALE[((i % 5) + 5) % 5], hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let T = null, I = {}, ready = false, starting = null, lead = 1, loops = [], low = false;

  const load = () => new Promise((ok, no) => { if (root.Tone) return ok(); const s = document.createElement('script'); s.src = '/play/games/lib/tone.js'; s.onload = ok; s.onerror = () => no(Error('Tone.js did not load')); document.head.append(s); });
  const db = v => v <= 0 ? -80 : 20 * Math.log10(v);
  function build() {
    I.lim = new T.Limiter(-2).toDestination(); I.up = new T.Volume(10).connect(I.lim); I.out = new T.Volume(db(S.vol)).connect(I.up); I.out.mute = S.mute;
    I.rev = new T.Reverb({ decay: 3.2, wet: .3 }).connect(I.out);
    const poly = (V, o, vol) => { const p = new T.PolySynth(V, o); p.maxPolyphony = 14; p.volume.value = vol; return p.connect(I.rev); };
    const fm = (h, m, d, vol, a = .002) => poly(T.FMSynth, { harmonicity: h, modulationIndex: m, envelope: { attack: a, decay: d, sustain: 0, release: d * .8 }, modulationEnvelope: { attack: .002, decay: d * .3, sustain: 0, release: .1 } }, vol);
    I[1] = fm(8, 1.8, .55, -9);                                                                                                   // hills: kalimba
    I[2] = fm(3.01, 5, 1.2, -12);                                                                                                 // forest: hand bells
    I[3] = poly(T.PluckSynth ? T.Synth : T.Synth, { oscillator: { type: 'fmtriangle', harmonicity: 2, modulationIndex: 1.4 }, envelope: { attack: .002, decay: .5, sustain: 0, release: .4 } }, -11);   // road: plucked strings
    I[4] = fm(1, 2.4, .9, -11, .006);                                                                                             // lake: electric piano
    I[5] = poly(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .03, decay: .3, sustain: .2, release: .3 } }, -13);  // fields: tin whistle
    I[6] = poly(T.AMSynth, { harmonicity: 2, envelope: { attack: .004, decay: .45, sustain: 0, release: .4 }, modulationEnvelope: { attack: .01, decay: .2, sustain: 0, release: .2 } }, -6);           // mill: marimba
    I[7] = fm(5.07, 3, 1.4, -14);                                                                                                 // market: music box
    I.wood = new T.MembraneSynth({ pitchDecay: .008, octaves: 2, envelope: { attack: .001, decay: .09, sustain: 0, release: .04 } }); I.wood.volume.value = -16; I.wood.connect(I.out);
    I.pop = new T.Synth({ oscillator: { type: 'sine' }, envelope: { attack: .001, decay: .07, sustain: 0, release: .04 } }); I.pop.volume.value = -15; I.pop.connect(I.out);
    I.band = new T.Filter(1200, 'bandpass').connect(I.out); I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .18, decay: .5, sustain: 0, release: .3 } }); I.air.volume.value = -17; I.air.connect(I.band);
    /* the music underneath */
    I.bed = new T.Volume(-6).connect(I.out); I.soft = new T.Filter(1100, 'lowpass').connect(I.bed); I.hall = new T.Reverb({ decay: 4, wet: .4 }).connect(I.bed);
    I.str = new T.PolySynth(T.Synth, { oscillator: { type: 'fattriangle', count: 3, spread: 16 }, envelope: { attack: 1.1, decay: .8, sustain: .6, release: 2 } }); I.str.volume.value = -25; I.str.connect(I.soft);
    I.keys = new T.PolySynth(T.FMSynth, { harmonicity: 2, modulationIndex: .9, envelope: { attack: .006, decay: 1.4, sustain: .05, release: 1.2 }, modulationEnvelope: { attack: .004, decay: .3, sustain: 0, release: .3 } }); I.keys.volume.value = -21; I.keys.connect(I.hall);
    I.kick = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .24, sustain: 0, release: .1 } }); I.kick.volume.value = -23; I.kick.connect(I.bed);
    I.hat = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .012, decay: .07, sustain: 0, release: .04 } }); I.hat.volume.value = -38; I.hat.connect(I.bed);
    T.Transport.bpm.value = 76; T.Transport.swing = .1;
    /* eight bars in C: F9  G6  Em7  Am9  Dm9  G  Cmaj7  C6 */
    const CH = [[53, 57, 60, 64, 67], [55, 59, 62, 64, 69], [52, 59, 62, 67, 71], [57, 60, 64, 67, 71], [50, 57, 60, 64, 65], [55, 59, 62, 67, 69], [48, 59, 64, 67, 71], [48, 57, 64, 67, 72]], TUNE = [[76, 0, 79, 0, 77, 76, 0, 72], [74, 0, 0, 71, 0, 74, 0, 0], [71, 0, 74, 0, 79, 0, 78, 0], [76, 0, 0, 0, 72, 0, 71, 0], [69, 0, 72, 0, 76, 0, 77, 0], [79, 0, 0, 77, 0, 74, 0, 0], [76, 0, 0, 0, 79, 0, 83, 0], [84, 0, 0, 0, 0, 0, 0, 0]]; let bar = 0, step = 0;
    loops = [
      new T.Loop(t => { const c = CH[bar % 8]; I.str.triggerAttackRelease(c.slice(1).map(hz), '1m', t, .5); I.keys.triggerAttackRelease(hz(c[0] - 12), '2n', t, .5); bar++; step = 0; }, '1m'),
      new T.Loop(t => { const b = (bar + 7) % 8, c = CH[b], up = [0, 2, 3, 4, 3, 2, 4, 3][step % 8]; I.keys.triggerAttackRelease(hz(c[up]), '8n', t, .2 + .12 * (step % 4 === 0)); const m = TUNE[b][step % 8]; if (m && Math.floor((bar - 1) / 8) % 2 === 1) I.keys.triggerAttackRelease(hz(m), '4n', t + .01, .42); step++; }, '8n'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, [.8, 0, .55, 0], '4n'),
      new T.Sequence((t, v) => { if (v) I.hat.triggerAttackRelease('16n', t, v); }, [0, .3, .8, .3, 0, .3, .8, .5], '8n')
    ];
  }
  const groove = () => { if (!ready) return; if (S.music && !S.mute && !document.hidden) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && S.sfx && !GP.fast) try { f(T.now() + .005); } catch { /* one lost note is fine */ } };
  const play = (m, v = .7, at = 0, len = .16, who = lead) => hit(t => I[who].triggerAttackRelease(hz(m), len, t + at, v));

  /* ---------- reading aloud ---------- */
  const syn = root.speechSynthesis; let voice = null;
  const pick = () => { const v = syn ? syn.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /natural|google uk english female|aria|jenny|sonia/i.test(x.name)) || v.find(x => /google|samantha/i.test(x.name)) || v[0] || null; };
  if (syn) { pick(); if (syn.addEventListener) syn.addEventListener('voiceschanged', pick); }
  const aloud = t => GP.plain(t).replace(/\[\]/g, ' blank ').replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/√/g, ' the square root of ').replace(/\^2\b/g, ' squared').replace(/\^3\b/g, ' cubed').replace(/\^(-?\w+)/g, ' to the power $1').replace(/log_(\w+)/g, 'log base $1 of').replace(/≈/g, ' is about ').replace(/°/g, ' degrees').replace(/%/g, ' percent').replace(/(\d) : (\d)/g, '$1 to $2').replace(/→/g, ' goes to ');

  const A = GP.audio = {
    S, start, isReady: () => ready,
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = v <= 0; if (ready) { I.out.mute = S.mute; I.out.volume.value = db(v); } } if (k === 'mute' && ready) I.out.mute = v; if (syn && ((k === 'mute' && v) || (k === 'voice' && !v))) syn.cancel(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* not saved */ } groove(); if (A.onChange) A.onChange(S); },
    use: c => { lead = c; }, think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? -12 : -6, .8); },
    speak(t, force) { if (!syn || S.mute || GP.fast || (!S.voice && !force)) return; syn.cancel(); const u = new SpeechSynthesisUtterance(aloud(t)); if (voice) { u.voice = voice; u.lang = voice.lang; } u.rate = .95; u.volume = Math.min(1, S.vol + .25); if (ready) I.bed.volume.rampTo(-18, .2); u.onend = u.onerror = () => { if (ready) I.bed.volume.rampTo(low ? -12 : -6, .6); }; syn.speak(u); },
    hush: () => syn && syn.cancel(),
    note: (i, v, at) => play(midi(GP.clamp(Math.round(i), -5, 15)), v, at),
    chime: i => play(midi(i + 5), .7, 0, .5, 2),
    tick: () => hit(t => I.pop.triggerAttackRelease(620, .04, t, .35)),
    pop: (k = 0) => hit(t => I.pop.triggerAttackRelease(430 + k * 50, .05, t, .6)),
    snap: () => hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.pop.triggerAttackRelease(960, .03, t + .035, .28); }),
    clack: (p = 0) => hit(t => I.wood.triggerAttackRelease(190 + p * 18, .05, t, .6)),
    stamp: () => hit(t => { I.wood.triggerAttackRelease(95, .1, t, 1); I.wood.triggerAttackRelease(240, .04, t + .04, .6); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .5); }),     // "not yet": two low wooden knocks
    whoosh: (up = true) => hit(t => { I.band.frequency.setValueAtTime(up ? 400 : 1900, t); I.band.frequency.exponentialRampToValueAtTime(up ? 2000 : 380, t + .7); I.air.triggerAttackRelease(.55, t); }),
    honk: () => hit(t => { I.pop.triggerAttackRelease(330, .09, t, .7); I.pop.triggerAttackRelease(262, .13, t + .11, .8); }),
    win(k = 0) { const b = Math.min(k, 6); [0, 2, 4, 5].forEach((j, i) => play(midi(b + j), .7, i * .09)); },                      // starts higher as the streak grows
    fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, i) => play(midi(j), .75, i * .13, .4)); }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && syn) syn.cancel(); groove(); });
})(window);
