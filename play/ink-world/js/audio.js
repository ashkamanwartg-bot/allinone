/* Ink World — sound. Every place has its own instrument, scale, chords and beat.
   Tone.js loads on the first tap; without it the app plays silently. The spoken coach uses the browser's own voice. */
(function () {
  'use strict';
  const KEY = 'ink-world-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js';
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked */ }
  const S = Object.assign({ music: true, sfx: true, voice: true, mute: false, vol: .7 }, saved), subs = new Set(), I = {};
  const BASE = { bpm: 88, root: 60, scale: [0, 2, 4, 7, 9], lead: 'pluck', chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], beat: 'soft' };
  let C = { ...BASE }, T = null, ready = false, starting = null, loops = [], tune = '';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } subs.forEach(f => f(S)); };
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = m => 440 * 2 ** ((m - 69) / 12);
  const scale = i => { const L = C.scale.length; return hz(C.root + 12 * Math.floor(i / L) + C.scale[((i % L) + L) % L]); };
  const load = () => window.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  /* [harmonicity, modulation, wave, attack, decay, sustain, release, volume] */
  const LEADS = { pluck: [2, 5, 'triangle', .002, .8, 0, .5, -8], bell: [3.01, 9, 'sine', .002, .9, 0, .9, -12], marimba: [1, 1.2, 'sine', .001, .3, 0, .2, -6], organ: [2, 1.6, 'sine', .02, .2, .6, .25, -15], arcade: [1, 3, 'square', .001, .16, .12, .1, -21], brass: [1, 4, 'sawtooth', .03, .2, .4, .2, -21], glass: [4, 2.4, 'sine', .01, 1.4, 0, 1.4, -11] };
  const voiceOf = q => ({ harmonicity: q[0], modulationIndex: q[1], oscillator: { type: q[2] }, envelope: { attack: q[3], decay: q[4], sustain: q[5], release: q[6] }, modulationEnvelope: { attack: .001, decay: .16, sustain: .1, release: .1 } });
  const fm = q => { const s = new T.PolySynth(T.FMSynth, voiceOf(q)); s.volume.value = q[7]; return s; };
  function build() {
    I.out = new T.Volume(db(S.vol)).toDestination(); I.out.mute = S.mute; const room = new T.Freeverb({ roomSize: .6, dampening: 3000, wet: .18 }).connect(I.out);
    I.lead = fm(LEADS.pluck).connect(room); I.low = fm(LEADS.marimba).connect(I.out); I.low.volume.value = -10;
    I.slide = new T.Synth({ oscillator: { type: 'triangle' }, envelope: { attack: .02, decay: .2, sustain: .5, release: .3 } }).connect(room); I.slide.volume.value = -16;
    I.thud = new T.MembraneSynth({ pitchDecay: .03, octaves: 2, envelope: { attack: .001, decay: .2, sustain: 0, release: .05 } }).connect(I.out); I.thud.volume.value = -13;
    I.splat = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .002, decay: .16, sustain: 0 } }).connect(new T.Filter(900, 'lowpass').connect(I.out)); I.splat.volume.value = -14;
    I.beat = new T.Volume(0).connect(I.out); I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .2, decay: .6, sustain: .35, release: 1.2 } }).connect(new T.Filter(1500, 'lowpass').connect(I.beat)); I.pad.volume.value = -30;
    I.arp = fm(LEADS.pluck).connect(new T.Filter(1900, 'lowpass').connect(I.beat)); I.bass = new T.Synth({ oscillator: { type: 'triangle' }, envelope: { attack: .01, decay: .4, sustain: .1, release: .2 } }).connect(new T.Filter(500, 'lowpass').connect(I.beat)); I.bass.volume.value = -20;
    I.kick = new T.MembraneSynth({ pitchDecay: .04, octaves: 5, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.beat); I.kick.volume.value = -26; I.hat = new T.NoiseSynth({ envelope: { attack: .001, decay: .05, sustain: 0 } }).connect(new T.Filter(7500, 'highpass').connect(I.beat)); I.hat.volume.value = -37;
    arrange();
  }
  const BEATS = { soft: [[1, 0, 0, 0, 0, 0, .5, 0], [0, 0, .6, 0, 0, 0, .6, .3]], four: [[1, 0, 1, 0, 1, 0, 1, 0], [0, .7, 0, .7, 0, .7, 0, .7]], brush: [[.5, 0, 0, 0, .5, 0, 0, 0], [.5, 0, .8, .4, .5, 0, .8, .4]], waltz: [[1, 0, 0, 0, 0, 0], [0, 0, .7, 0, .7, 0]], none: [[0], [0]] };
  function arrange() {                                            // set the instruments and the groove for this place
    const q = LEADS[C.lead] || LEADS.pluck; for (const [s, v] of [[I.lead, q[7] + 4], [I.arp, q[7] - 19]]) { s.releaseAll(); s.set(voiceOf(q)); s.volume.value = v; }
    loops.forEach(x => { x.stop(); x.dispose(); }); T.Transport.stop(); T.Transport.cancel(); const waltz = C.beat === 'waltz', P = BEATS[C.beat] || BEATS.none; T.Transport.timeSignature = waltz ? 3 : 4; T.Transport.bpm.value = C.bpm;
    let bar = 0; const ch = () => C.chords[(bar + C.chords.length - 1) % C.chords.length], n = m => hz(C.root - 12 + m);
    loops = [new T.Loop(t => { bar++; I.pad.triggerAttackRelease(ch().map(n), waltz ? '2n.' : '2n', t); I.bass.triggerAttackRelease(hz(C.root - 24 + ch()[0]), '4n', t + .01); }, '1m'),
      new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(n(ch()[k] + 12), '8n', t); }, waltz ? [null, null, 1, null, 2, null] : [0, null, 2, 1, null, 3, 2, null], '8n'),
      new T.Sequence((t, v) => { if (v) I.kick.triggerAttackRelease('C1', '8n', t, v); }, P[0], '8n'), new T.Sequence((t, v) => { if (v) I.hat.triggerAttackRelease('32n', t, v); }, P[1], '8n')];
    groove();
  }
  const groove = () => { if (!ready && !I.beat) return; if (S.music) { loops.forEach(x => { if (x.state !== 'started') x.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = window.Tone; await T.start(); build(); ready = true; return true; }).catch(e => { console.info('Sound is unavailable, so the app will run silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && S.sfx) try { f(T.now()); } catch (e) { /* a busy voice is fine to skip */ } };
  const lead = (f, v = .7, at = 0, d = .35) => hit(t => I.lead.triggerAttackRelease(f, d, t + at, v));

  const synth = window.speechSynthesis; let voice = null;
  const pickVoice = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /en[-_]IN/i.test(x.lang) && /natural|google/i.test(x.name)) || v.find(x => /natural|google|samantha/i.test(x.name)) || v[0] || null; };
  if (synth) { pickVoice(); synth.addEventListener && synth.addEventListener('voiceschanged', pickVoice); }
  const spoken = t => String(t).replace(/\*+/g, '').replace(/_{2,}/g, ' blank ').replace(/[“”]/g, '').replace(/…/g, ', ').replace(/[·|]/g, ', ').replace(/→/g, ' becomes ').replace(/≈/g, ' is close to ').replace(/ \+ /g, ' plus ').replace(/=/g, ' means ').replace(/₹/g, ' rupees ').replace(/(^|\s)-([a-z]+)/g, '$1$2').replace(/\b([a-z]{1,5})-(?=\W|$)/g, '$1');
  function speak(text, force, end, how = {}) {
    if (!synth || S.mute || (!S.voice && !force)) { end && end(); return; }
    synth.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB'; u.rate = how.rate || .96; u.pitch = how.pitch || 1.08; u.volume = Math.min(1, S.vol + .2);
    if (ready) I.beat.volume.rampTo(-9, .2); u.onend = u.onerror = () => { if (ready) I.beat.volume.rampTo(0, .5); end && end(); }; synth.speak(u);
  }
  window.InkAudio = {
    S, start, speak, hush: () => synth && synth.cancel(), onChange: f => { subs.add(f); f(S); }, canSpeak: () => !!synth,
    scene(cfg) { const key = JSON.stringify(cfg || {}); if (key === tune) return; tune = key; C = Object.assign({}, BASE, cfg); if (ready) arrange(); },
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } } if (k === 'mute' && ready) I.out.mute = v; if ((k === 'voice' && !v || k === 'mute' && v) && synth) synth.cancel(); save(); if (k === 'music' && ready) groove(); },
    tap: i => hit(t => I.low.triggerAttackRelease(scale((i || 0) % 8), .12, t, .6)), note: (i, v, at) => lead(scale(i), v, at),
    chord: a => a.forEach((k, i) => lead(scale(k), .5, i * .012, .6)), slide: (a, b, s = .4) => hit(t => { I.slide.triggerAttack(scale(a), t, .5); I.slide.frequency.exponentialRampToValueAtTime(scale(b), t + s); I.slide.triggerRelease(t + s + .04); }),
    knock: (v = .6, at = 0) => hit(t => I.thud.triggerAttackRelease(80, .1, t + at, v)), splat: () => hit(t => { I.splat.triggerAttackRelease(.16, t); I.thud.triggerAttackRelease(110, .1, t + .01, .5); }),
    good(k) { const b = Math.min(k || 0, 7); [0, 2, 4, 5].forEach((j, i) => lead(scale(5 + b + j), .75, i * .075)); }, soft() { hit(t => { I.thud.triggerAttackRelease(86, .12, t, .7); I.thud.triggerAttackRelease(66, .14, t + .13, .6); }); },
    win() { [0, 2, 4, 5, 7, 9, 10].forEach((j, i) => lead(scale(5 + j), .8, i * .09)); },
    beat(n) { if (ready) I.kick.triggerAttackRelease('C1', '8n', T.now(), .9); hit(t => { I.low.triggerAttackRelease(scale(n), .16, t, .9); }); }
  };
})();
