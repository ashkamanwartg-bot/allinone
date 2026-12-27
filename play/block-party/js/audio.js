/* Block Party sound. Everything is played live with Tone.js. The street has a band: each shop brings its own instrument and the groove grows from shop to shop.
   Tone.js is in the vendor folder and loads on the first tap. If it cannot start, the whole app still works, silently. */
(function (root) {
  'use strict';
  const BP = root.BP, KEY = 'blockparty-audio', SRC = 'vendor/tone.js';
  const S = BP.load(KEY, { music: true, sfx: true, voice: true, mute: false, vol: .7, slow: false });
  const I = {}, subs = []; let T = null, ready = false, starting = null, loops = [], bar = 0, low = false, inst = 'marimba', shop = 0, held = false;
  const BED = 8;   // loudness of the background groove. It drops by 6 while a child thinks and by 14 under a voice.
  const db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = m => 440 * 2 ** ((m - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9], midi = i => 60 + 12 * Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5];
  const keep = () => { BP.save(KEY, S); subs.forEach(f => f(S)); };
  const fm = (harmonicity, modulationIndex, decay, ring, type = 'sine') => ({ harmonicity, modulationIndex, oscillator: { type: 'sine' }, modulation: { type }, envelope: { attack: .001, decay, sustain: 0, release: decay * .8 }, modulationEnvelope: { attack: .001, decay: ring, sustain: 0, release: .1 } });
  const LEAD = {
    marimba: { o: fm(4, 2.200, .6, .07), v: -7 }, kalimba: { o: fm(5, 3.200, 1.200, .12), v: -9 }, pan: { o: fm(2.010, 2.800, 1, .28, 'triangle'), v: -12 }, vibes: { o: fm(4, 1.100, 2.200, .5), v: -9 },
    musicbox: { o: fm(7, 1.700, 1.600, .18), v: -13, up: 12 }, rhodes: { o: fm(1, 1.800, 1.800, .5), v: -10 }, xylo: { o: fm(3, 4.200, .35, .05), v: -9, up: 12 }, bells: { o: fm(3.500, 2.400, 2, .6), v: -15, up: 12 }
  };
  const SHOP = ['marimba', 'marimba', 'kalimba', 'musicbox', 'xylo', 'pan', 'marimba', 'kalimba', 'rhodes', 'xylo', 'vibes', 'musicbox', 'bells', 'pan', 'rhodes'];
  const CH = [[48, 55, 60, 64, 71], [45, 52, 60, 64, 67], [41, 48, 57, 60, 64], [43, 50, 59, 62, 69]], ARP = [0, null, 2, null, 3, null, 2, 4, null, 3, null, 2, 0, null, 3, null], MEL = [null, null, 4, null, null, 7, null, null, 5, null, null, null, null, 4, null, null];
  const load = () => root.Tone ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = SRC; s.onload = ok; s.onerror = no; document.head.append(s); });
  const lead = (k = inst) => { const L = LEAD[k]; if (!I['l_' + k]) { const p = I['l_' + k] = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 24, options: L.o }).connect(I.room); p.volume.value = L.v; } return I['l_' + k]; };
  function build() {
    I.out = new T.Volume(db(S.vol)).connect(new T.Limiter(-3).toDestination()); I.out.mute = S.mute;
    I.room = new T.Freeverb({ roomSize: .6, dampening: 3200, wet: .16 }).connect(I.out); lead();
    I.wood = new T.MembraneSynth({ pitchDecay: .018, octaves: 2.400, envelope: { attack: .001, decay: .13, sustain: 0, release: .05 } }).connect(I.out); I.wood.volume.value = -9;
    I.blip = new T.PolySynth(T.Synth, { oscillator: { type: 'sine' }, envelope: { attack: .002, decay: .09, sustain: 0, release: .03 } }).connect(I.out); I.blip.volume.value = -11;
    I.air = new T.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .05, decay: .22, sustain: 0, release: .05 } }).connect(I.sweep = new T.Filter(900, 'bandpass').connect(I.out)); I.air.volume.value = -15;
    I.clap = new T.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: .001, decay: .12, sustain: 0, release: .03 } }).connect(new T.Filter(1500, 'bandpass').connect(I.out)); I.clap.volume.value = -12;
    I.drum = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .28, sustain: 0, release: .1 } }).connect(I.out); I.drum.volume.value = -8;
    I.bed = new T.Volume(BED).connect(I.out);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'fatsawtooth', count: 3, spread: 22 }, envelope: { attack: .6, decay: .8, sustain: .4, release: 1.800 } }).connect(I.lp = new T.Filter(620, 'lowpass').connect(I.bed)); I.pad.volume.value = -33;
    I.arp = new T.PolySynth({ voice: T.FMSynth, maxPolyphony: 12, options: LEAD.kalimba.o }).connect(new T.Filter(2200, 'lowpass').connect(I.bed)); I.arp.volume.value = -24;
    I.bass = new T.MonoSynth({ oscillator: { type: 'triangle' }, filter: { type: 'lowpass', Q: 1 }, envelope: { attack: .01, decay: .3, sustain: .3, release: .2 }, filterEnvelope: { attack: .01, decay: .2, sustain: .3, release: .2, baseFrequency: 120, octaves: 2 } }).connect(I.bed); I.bass.volume.value = -19;
    I.kick = new T.MembraneSynth({ pitchDecay: .045, octaves: 5, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.bed); I.kick.volume.value = -18;
    I.hat = new T.NoiseSynth({ envelope: { attack: .002, decay: .045, sustain: 0 } }).connect(new T.Filter(7000, 'highpass').connect(I.bed)); I.hat.volume.value = -32;
    T.Transport.bpm.value = 84; const ch = () => CH[(bar + 3) % 4];
    loops = [new T.Loop(t => { bar++; I.pad.triggerAttackRelease(ch().slice(1).map(hz), '1m', t); }, '1m'),
      new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(hz(ch()[k] + 12), '8n', t, .6); }, ARP, '8n'),
      new T.Sequence((t, v) => { if (v && shop > 1) I.kick.triggerAttackRelease('C1', '8n', t, v); }, [1, 0, 0, 0, .8, 0, 0, .3], '8n'),
      new T.Sequence((t, v) => { if (v && shop > 3) I.hat.triggerAttackRelease('32n', t, v); }, [0, .3, .8, .3, 0, .3, .8, .5], '8n'),
      new T.Sequence((t, v) => { if (v && shop > 5) I.bass.triggerAttackRelease(hz(ch()[0] - 12), '8n', t, v); }, [.8, 0, 0, .6, 0, 0, .7, 0], '8n'),
      new T.Sequence((t, k) => { if (k !== null && shop > 9 && bar % 2) I.arp.triggerAttackRelease(hz(midi(k + 5)), '8n', t, .5); }, MEL, '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music && !S.mute && !held && !document.hidden) { loops.forEach(l => { if (l.state !== 'started') l.start(0); }); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else if (!held) T.Transport.pause(); };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = load().then(async () => { T = root.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Sound is unavailable, so the app runs silently.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && !S.mute && S.sfx && !BP.fast) try { f(T.now() + .005); } catch (e) { /* one lost note is fine */ } };
  const play = (m, v = .7, at = 0, k) => hit(t => lead(k).triggerAttackRelease(hz(m + (LEAD[k || inst].up || 0)), .12, t + at, v));

  /* ---------- the voice: slow, warm and clear ---------- */
  const synth = root.speechSynthesis; let voice = null, turn = 0;
  const pick = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : [], us = v.filter(x => /en[-_]US/i.test(x.lang)); voice = us.find(x => /natural|online/i.test(x.name) && /ana|jenny|aria|ava|emma|michelle/i.test(x.name)) || us.find(x => /natural|google|samantha|ava|allison/i.test(x.name)) || us.find(x => /zira|jenny|aria/i.test(x.name)) || us[0] || v[0] || null; };
  if (synth) { pick(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pick); }
  const aloud = t => String(t).replace(/([+−=]) \?/g, '$1 what').replace(/^\?$/, 'what').replace(/\? (?=[+−=])/g, 'what ').replace(/(\d+):00/g, "$1 o'clock").replace(/(\d+):30/g, '$1 30').replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/>/g, ' is greater than ').replace(/</g, ' is less than ').replace(/ +/g, ' ').trim();
  function speak(text, o = {}) {
    const me = ++turn, fin = () => { if (me !== turn) return; if (ready) I.bed.volume.rampTo(low ? BED - 6 : BED, .6); if (o.done) o.done(); };
    if (!synth || S.mute || BP.fast || (!S.voice && !o.force)) { if (o.done) setTimeout(() => me === turn && o.done(), BP.fast ? 0 : 300 + String(text).length * 45); return; }
    synth.cancel(); const at = []; let say = ''; if (o.word) { for (const w of String(text).split(/\s+/)) { at.push(say.length); say += aloud(w) + ' '; } say = say.trim(); } else say = aloud(text); const u = new SpeechSynthesisUtterance(say); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US'; u.rate = S.slow ? .68 : .86; u.pitch = 1.120; u.volume = Math.min(1, S.vol + .3);
    if (ready) I.bed.volume.rampTo(BED - 14, .2); if (o.word) u.onboundary = e => { if (me !== turn || (e.name && e.name !== 'word')) return; let i = 0; while (i + 1 < at.length && at[i + 1] <= e.charIndex) i++; o.word(i); };
    let over = false; const end = () => { if (over) return; over = true; clearTimeout(late); fin(); }, late = setTimeout(end, 2500 + say.length * 130); u.onend = u.onerror = end; synth.speak(u);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && synth) synth.cancel(); groove(); });

  /* ---------- the jam: a loop the child builds ---------- */
  let jam = null; const JN = [0, 1, 2, 3, 4].map(i => midi(4 - i + 2));
  const jamHit = (row, t) => { if (row < 5) lead(jam.inst || 'rhodes').triggerAttackRelease(hz(JN[row] + (LEAD[jam.inst || 'rhodes'].up || 0)), .2, t, .7); else if (row === 5) I.clap.triggerAttackRelease(.1, t, .8); else I.drum.triggerAttackRelease('C2', .15, t, .9); };

  BP.audio = {
    S, speak, aloud, isReady: () => ready, start, hush: () => { turn++; if (synth) synth.cancel(); if (ready) I.bed.volume.rampTo(low ? BED - 6 : BED, .4); }, onChange: f => { subs.push(f); f(S); },
    use(n) { shop = n; inst = SHOP[n] || 'marimba'; }, hold(on) { held = on; if (on && ready) T.Transport.pause(); groove(); },
    set(k, v) {
      S[k] = v; if (k === 'vol') { S.mute = false; if (ready) { I.out.mute = false; I.out.volume.value = db(v); } }
      if (k === 'mute' && ready) I.out.mute = v; if (((k === 'voice' && !v) || (k === 'mute' && v)) && synth) synth.cancel(); keep(); groove();
    },
    think(on) { low = on; if (ready) I.bed.volume.rampTo(on ? BED - 6 : BED, .8); },   // the groove steps back while a child is thinking
    note: (i, v, at) => play(midi(i), v, at),   // one step up the scale for each count, so counting is a tune
    drop: (i, v = .65) => { play(midi(i), v); hit(t => I.wood.triggerAttackRelease(250 + i * 14, .03, t, .35)); },
    hop: i => { play(midi(i % 12), .7); hit(t => I.blip.triggerAttackRelease(300 + i * 22, .05, t, .4)); },
    jump: i => { play(midi(i), .7); play(midi(i) + 12, .5, .07); hit(t => I.drum.triggerAttackRelease('E2', .08, t, .35)); },   // a jump of ten sounds an octave wide
    chord: () => [0, 2, 4].forEach((j, k) => play(midi(j + 3), .6, k * .02)),
    tick: () => hit(t => I.blip.triggerAttackRelease(620, .04, t, .35)), pop: (k = 0) => hit(t => I.blip.triggerAttackRelease(420 + k * 60, .05, t, .6)), knock: () => hit(t => I.wood.triggerAttackRelease(190, .05, t, .7)),
    snap: (i = 0) => { hit(t => { I.wood.triggerAttackRelease(300, .04, t, .7); I.blip.triggerAttackRelease(980, .03, t + .035, .3); }); play(midi(i), .55, .04); },
    snip: () => hit(t => { I.clap.triggerAttackRelease(.03, t, .5); I.clap.triggerAttackRelease(.05, t + .09, .7); }), crack: () => { hit(t => { I.wood.triggerAttackRelease(210, .04, t, .8); }); for (let i = 0; i < 10; i++) play(midi(i), .35, .04 + i * .035); },
    slide: i => { play(midi(12 - i), .65); hit(t => I.air.triggerAttackRelease(.08, t, .3)); }, tock: (hi, i = 0) => hit(t => { I.wood.triggerAttackRelease(hi ? 420 : 300, .04, t, .8); I.blip.triggerAttackRelease(hz(midi(i % 12)), .06, t, .3); }), chime: n => { for (let i = 0; i < n; i++) play(76, .8, i * .5, 'bells'); },
    whoosh: (up = true) => hit(t => { I.sweep.frequency.setValueAtTime(up ? 450 : 2400, t); I.sweep.frequency.exponentialRampToValueAtTime(up ? 2600 : 420, t + .28); I.air.triggerAttackRelease(.24, t); }),
    soft: () => hit(t => { I.wood.triggerAttackRelease(150, .1, t, .6); I.wood.triggerAttackRelease(108, .14, t + .14, .55); }),   // "not yet": two gentle wooden knocks
    win(streak = 0) { const b = Math.min(streak, 6); [0, 2, 4, 5, 7].forEach((j, k) => play(midi(b + j), .75, k * .085)); },          // starts higher each time the streak grows
    fanfare() { [0, 2, 4, 5, 4, 5, 7, 9, 10].forEach((j, k) => play(midi(j), .8, k * .12)); [0, .36, .72, .96].forEach(a => hit(t => I.drum.triggerAttackRelease('G1', .2, t + a, .7))); },
    jam: { start(grid, onStep, name) { jam = { grid, inst: name }; if (!ready) return; loops.forEach(l => l.state === 'started' && l.stop(0)); T.Transport.stop(); held = true; let i = 0; jam.loop = new T.Loop(t => { const c = i++ % 8; if (!S.mute) jam.grid.forEach((r, k) => { if (r[c]) jamHit(k, t); }); T.Draw.schedule(() => onStep(c), t); }, '8n').start(0); T.Transport.bpm.value = 104; T.Transport.start('+0.05'); }, tap(row) { if (ready && !S.mute && jam) jamHit(row, T.now() + .005); }, voice(n) { if (jam) jam.inst = n; }, stop() { if (jam && jam.loop) { jam.loop.dispose(); T.Transport.stop(); T.Transport.bpm.value = 84; bar = 0; } jam = null; held = false; groove(); } }
  };
})(window);
