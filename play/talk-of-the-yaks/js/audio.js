/* All the sound. Tone.js loads after the first tap; if it cannot load, the app plays on in silence.
   The mountain horn "speaks" a sentence: one note for each syllable, and real silence in the gaps.
   Everything goes quiet while the microphone is open (see hush), or the app would hear itself. */
(function (root) {
  const Y = root.Y, KEY = 'talk-of-the-yaks-audio', S = { mute: false, music: true, vol: .7, voice: null, read: false };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* defaults are fine */ }
  const SCALE = [0, 2, 4, 7, 9], hz = m => 440 * Math.pow(2, (m - 69) / 12), midi = i => 62 + 12 * Math.floor(i / 5) + SCALE[((i % 5) + 5) % 5], db = v => v <= 0 ? -80 : 20 * Math.log10(v);
  let T = null, I = {}, ready = false, starting = null, loops = [], shy = false;
  const load = () => new Promise((ok, no) => { if (root.Tone) return ok(); const s = document.createElement('script'); s.src = '/play/games/lib/tone.js'; s.onload = ok; s.onerror = () => no(Error('Tone.js did not load')); document.head.append(s); });
  function build() {
    I.lim = new T.Limiter(-2).toDestination(); I.out = new T.Volume(db(S.vol) + 9).connect(I.lim); I.out.mute = S.mute; I.room = new T.Reverb({ decay: 1.6, wet: .16 }).connect(I.out);
    I.horn = new T.MonoSynth({ oscillator: { type: 'fatsawtooth', count: 2, spread: 9 }, portamento: .045, filter: { type: 'lowpass', Q: 2.4, rolloff: -24 }, envelope: { attack: .025, decay: .12, sustain: .75, release: .07 }, filterEnvelope: { attack: .05, decay: .13, sustain: .35, release: .09, baseFrequency: 210, octaves: 2.5 } }); I.horn.volume.value = -11; I.horn.connect(I.room);
    I.drone = new T.MonoSynth({ oscillator: { type: 'fatsquare', count: 3, spread: 22 }, filter: { type: 'lowpass', Q: 3 }, envelope: { attack: .06, decay: .1, sustain: .9, release: .12 }, filterEnvelope: { attack: .1, decay: .2, sustain: .5, release: .1, baseFrequency: 320, octaves: 1.2 } }); I.drone.volume.value = -19; I.drone.connect(I.out);
    I.pluck = new T.PolySynth(T.FMSynth, { harmonicity: 4, modulationIndex: 1.6, envelope: { attack: .002, decay: .45, sustain: 0, release: .3 }, modulationEnvelope: { attack: .002, decay: .1, sustain: 0, release: .1 } }); I.pluck.maxPolyphony = 14; I.pluck.volume.value = -11; I.pluck.connect(I.room);
    I.wood = new T.MembraneSynth({ pitchDecay: .008, octaves: 2, envelope: { attack: .001, decay: .09, sustain: 0, release: .04 } }); I.wood.volume.value = -15; I.wood.connect(I.out); I.pop = new T.Synth({ oscillator: { type: 'sine' }, envelope: { attack: .001, decay: .07, sustain: 0, release: .04 } }); I.pop.volume.value = -15; I.pop.connect(I.out);
    I.band = new T.Filter(900, 'bandpass').connect(I.out); I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .12, decay: .5, sustain: 0, release: .3 } }); I.air.volume.value = -17; I.air.connect(I.band);
    /* a slow walking groove: hand drum, low string, soft bells */
    I.bed = new T.Volume(-8).connect(I.out); I.soft = new T.Filter(1100, 'lowpass').connect(I.bed); I.bell = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .004, decay: .9, sustain: 0, release: .5 } }); I.bell.volume.value = -22; I.bell.connect(I.soft); I.low = new T.Synth({ oscillator: { type: 'triangle' }, envelope: { attack: .02, decay: .5, sustain: .1, release: .4 } }); I.low.volume.value = -17; I.low.connect(I.soft); I.drum = new T.MembraneSynth({ pitchDecay: .03, octaves: 3, envelope: { attack: .001, decay: .2, sustain: 0, release: .1 } }); I.drum.volume.value = -20; I.drum.connect(I.bed); I.rim = new T.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: .001, decay: .03, sustain: 0, release: .02 } }); I.rim.volume.value = -37; I.rim.connect(I.bed);
    T.Transport.bpm.value = 84; T.Transport.swing = .2; const R = [38, 38, 35, 33], B = [[0, 4, 2, null, 3, null, 2, null], [0, null, 4, 3, null, 2, null, 1], [-1, 3, 2, null, 4, null, 2, null], [-2, null, 2, 3, null, 1, null, null]]; let bar = 0, st = 0;
    loops = [new T.Loop(t => { const b = Math.floor(st / 8) % 4, k = st % 8, v = B[b][k]; if (k === 0) { bar = b; I.low.triggerAttackRelease(hz(R[bar]), '4n', t, .8); } if (k === 5) I.low.triggerAttackRelease(hz(R[bar] + 7), '8n', t, .4); if (v != null) I.bell.triggerAttackRelease(hz(midi(v + 5)), '8n', t, .5); st++; }, '8n'), new T.Sequence((t, v) => { if (v) I.drum.triggerAttackRelease('A1', '8n', t, v); }, [.9, 0, 0, .5, .8, 0, .35, 0], '8n'), new T.Sequence((t, v) => { if (v) I.rim.triggerAttackRelease('32n', t, v); }, [0, .4, .6, .3, 0, .4, .7, .3], '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music && !S.mute && !shy && !document.hidden) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && !shy && !Y.fast) try { f(T.now() + .005); } catch { /* one lost note is fine */ } };
  const duck = on => { if (ready) I.bed.volume.rampTo(on ? -22 : -8, .25); };

  /* ---------- a reading voice: only voices that live on this device ---------- */
  const syn = root.speechSynthesis; let voice = null;
  const pick = () => { const v = syn ? syn.getVoices().filter(x => /^en/i.test(x.lang) && x.localService) : []; voice = v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /samantha|zira|female|aria|karen/i.test(x.name)) || v[0] || null; if (A.onVoice) A.onVoice(!!voice); };
  const useVoice = () => !!voice && S.voice !== false && !S.mute;

  /* where the horn goes: starts mid, climbs a little on long words, falls at the end */
  const tune = (words, i, k, n) => 50 + [0, 2, 0, 3, 5, 3, 2, 0][(i * 3 + k) % 8] + (n > 1 && k === 0 ? 2 : 0) - (i === words.length - 1 && k === n - 1 ? 5 : 0);

  const A = Y.audio = {
    S, start, isReady: () => ready, groove, duck, hasVoice: () => !!voice, useVoice,
    set(k, v) { S[k] = v; if (k === 'vol') { S.mute = v <= 0; if (ready) { I.out.mute = S.mute || shy; I.out.volume.value = db(v) + 9; } } if (k === 'mute' && ready) I.out.mute = v || shy; if (k === 'mute' && v && syn) syn.cancel(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* not saved */ } groove(); if (A.onChange) A.onChange(S); },
    /* total silence for the microphone */
    hush(on) { shy = on; if (syn && on) syn.cancel(); if (ready) { if (on) { try { I.horn.triggerRelease(); I.drone.triggerRelease(); } catch { /* not sounding */ } } I.out.mute = S.mute || on; } groove(); }, get hushed() { return shy; },
    horn(words, i, k = 0, len = .16) { const n = Y.syl(words[i]); hit(t => I.horn.triggerAttackRelease(hz(tune(words, i, k, n)), len, t, .8)); }, hornOff() { if (ready) try { I.horn.triggerRelease(); } catch { /* not sounding */ } },
    hum: s => hit(t => I.drone.triggerAttackRelease(hz(46), s, t, .9)),
    note: (i, v = .7, at = 0) => hit(t => I.pluck.triggerAttackRelease(hz(midi(Y.clamp(Math.round(i), -5, 14))), .15, t + at, v)),
    tick: () => hit(t => I.pop.triggerAttackRelease(620, .04, t, .35)), pop: (k = 0) => hit(t => I.pop.triggerAttackRelease(430 + k * 50, .05, t, .6)), snap: () => hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.pop.triggerAttackRelease(960, .03, t + .035, .28); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .5); }), gasp: () => hit(t => { I.band.frequency.setValueAtTime(500, t); I.band.frequency.exponentialRampToValueAtTime(1900, t + .3); I.air.triggerAttackRelease(.3, t); }),
    win(k = 0) { const b = Math.min(k, 6); [0, 2, 4, 5].forEach((j, n) => A.note(b + j, .75, n * .085)); }, fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, n) => A.note(j, .8, n * .11)); },
    read(t, done) { if (!syn || !voice || S.mute || shy || Y.fast) return done && done(); syn.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/‖/g, ', ')); u.voice = voice; u.lang = voice.lang; u.rate = .97; u.volume = Math.min(1, S.vol + .25); duck(true); u.onend = u.onerror = () => { duck(false); if (done) done(); }; syn.speak(u); }, quiet() { if (syn) syn.cancel(); A.hornOff(); },

    /* Say a sentence with its silences. on: { word(i), gap(slot, seconds), left(slot, seconds so far), end(finished) }. Returns stop(). */
    perform(words, gaps, on = {}, opt = {}) {
      let dead = false; const speed = opt.rush ? .135 : .19, speak = useVoice() && !Y.fast && !shy, ums = opt.ums || {}; duck(true); if (syn) syn.cancel();
      const nap = ms => new Promise(r => setTimeout(r, Y.fast ? 0 : ms));
      const chunk = async (from, to) => {
        const say = words.slice(from, to + 1), len = w => Y.syl(w) * speed + .05;
        if (speak) { let i = from, over = false; const u = new SpeechSynthesisUtterance(say.join(' ')); u.voice = voice; u.lang = voice.lang; u.rate = opt.rush ? 1.45 : 1; u.volume = Math.min(1, S.vol + .25); let bounds = false; const begins = []; let p = 0; say.forEach(w => { begins.push(p); p += w.length + 1; }); u.onboundary = e => { if (e.name && e.name !== 'word') return; bounds = true; let k = begins.findIndex((b, j) => e.charIndex >= b && (j === say.length - 1 || e.charIndex < begins[j + 1])); if (k >= 0 && !dead && !over) on.word && on.word(from + k); };
          const ended = new Promise(r => { u.onend = u.onerror = r; setTimeout(r, say.reduce((a, w) => a + len(w), 0) * 1000 * 2.6 + 2500); }); u.onstart = async () => { on.word && on.word(from); for (; i <= to; i++) { if (dead || over || bounds) return; on.word && on.word(i); await nap(len(words[i]) * 1000 * (opt.rush ? 1.1 : 1.35)); } }; syn.speak(u); await ended; over = true; }
        else for (let i = from; i <= to; i++) { if (dead) return; on.word && on.word(i); const n = Y.syl(words[i]); for (let k = 0; k < n; k++) { if (dead) return; const last = i === to && k === n - 1; A.horn(words, i, k, speed * (last ? 1.15 : .82)); await nap(speed * 1000 * (last ? 1.3 : 1)); } if (i < to) await nap(45); }
      };
      (async () => {
        await nap(speak ? 30 : 60); let from = 0; const cuts = Object.keys(gaps).map(Number).sort((a, b) => a - b);
        for (const k of [...cuts, words.length - 1]) { if (dead) return; await chunk(from, k); if (dead) return; if (k === words.length - 1) break; const s = Math.max(.02, gaps[k]); on.word && on.word(-1); on.gap && on.gap(k, s); if (ums[k]) A.hum(s * .9); const t0 = performance.now(); while (!dead && !Y.fast && performance.now() - t0 < s * 1000) { on.left && on.left(k, (performance.now() - t0) / 1000); await nap(50); } from = k + 1; on.go && on.go(k, s); }
        if (dead) return; duck(false); on.word && on.word(-1); on.end && on.end();
      })();
      return () => { if (dead) return; dead = true; duck(false); A.quiet(); };
    }
  };
  if (syn) { pick(); if (syn.addEventListener) syn.addEventListener('voiceschanged', pick); }
  document.addEventListener('visibilitychange', () => { if (document.hidden && syn) syn.cancel(); groove(); });
})(window);
