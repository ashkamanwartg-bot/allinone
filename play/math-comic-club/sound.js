// Sound, made with Tone.js. It loads on the first tap, so the page opens fast. Everything still works when it is off.
// Pitch follows the numbers: a toy hands over frequencies, and `cents` bends them out of tune until the answer is right.
(() => {
  const KEY = "math-comic-club.sound", S = MC.sound = { on: { music: false, fx: true, voice: false, mute: false } };
  try { Object.assign(S.on, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
  const heard = new Set(); S.onchange = f => heard.add(f);
  const TONE = "/play/games/lib/tone.js", PENTA = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880]; S.PENTA = PENTA;
  let T, ready, I, lanes, touched = false, last = 0;
  const build = () => {
    T = window.Tone; const out = new T.Volume(-8).toDestination(), room = new T.Reverb({ decay: 1.8, wet: .18 }).connect(out), poly = (kind, o, v) => { const p = new T.PolySynth(kind, o).connect(room); p.volume.value = v; p.maxPolyphony = 48; return p; };
    I = {
      kalimba: poly(T.FMSynth, { harmonicity: 5, modulationIndex: 2.4, envelope: { attack: .002, decay: .9, sustain: 0, release: .6 }, modulationEnvelope: { attack: .001, decay: .16, sustain: 0, release: .1 } }, -6),
      marimba: poly(T.Synth, { oscillator: { type: "custom", partials: [1, 0, 0, .22] }, envelope: { attack: .002, decay: .38, sustain: 0, release: .25 } }, -4),
      xylo: poly(T.Synth, { oscillator: { type: "custom", partials: [1, 0, .3, 0, 0, .1] }, envelope: { attack: .001, decay: .2, sustain: 0, release: .1 } }, -7),
      wood: new T.MembraneSynth({ pitchDecay: .008, octaves: 1.6, envelope: { attack: .001, decay: .06, sustain: 0, release: .02 } }).connect(out),
      drum: new T.MembraneSynth({ pitchDecay: .04, octaves: 3, envelope: { attack: .004, decay: .32, sustain: 0, release: .1 } }).connect(out),
    }; I.wood.volume.value = -14; I.drum.volume.value = -12;
    // the quiet beat underneath
    const bed = new T.Volume(-22).toDestination(), air = new T.PolySynth(T.AMSynth, { envelope: { attack: 1.6, decay: .6, sustain: .5, release: 2.4 } }).connect(bed), low = new T.MembraneSynth({ pitchDecay: .03, octaves: 2, envelope: { attack: .01, decay: .4, sustain: 0 } }).connect(bed), tick = new T.NoiseSynth({ noise: { type: "pink" }, envelope: { attack: .004, decay: .04, sustain: 0 } }).connect(bed); tick.volume.value = -8;
    lanes = { fx: out, music: bed };
    const chords = [["A3", "E4", "B4"], ["F3", "C4", "A4"], ["C3", "G3", "E4"], ["G3", "D4", "B4"]]; let bar = 0; T.Transport.bpm.value = 68;
    T.Transport.scheduleRepeat(t => air.triggerAttackRelease(chords[bar++ % 4], "1n", t), "1m"); T.Transport.scheduleRepeat(t => low.triggerAttackRelease("A1", "8n", t), "2n"); T.Transport.scheduleRepeat(t => tick.triggerAttackRelease("32n", t), "4n", "8n");
  };
  const load = () => ready ??= new Promise(done => { const s = document.createElement("script"); s.src = TONE; s.onload = async () => { try { await window.Tone.start(); build(); done(true); } catch { done(false); } }; s.onerror = () => done(false); document.head.append(s); });
  const beat = () => { if (!T) return; const go = S.on.music && !S.on.mute; if (go && T.Transport.state !== "started") T.Transport.start("+.1"); if (!go && T.Transport.state === "started") T.Transport.stop();
    // a switch works at once: nothing rings on after it
    if (lanes) { T.getDestination().mute = S.on.mute; lanes.fx.mute = !S.on.fx; lanes.music.mute = !S.on.music; } };
  const wake = () => { touched = true; if (!S.on.mute && (S.on.fx || S.on.music)) load().then(beat); };
  if (typeof addEventListener === "function") for (const e of ["pointerdown", "keydown"]) addEventListener(e, wake, { capture: true, passive: true });
  const fx = f => { if (!I || !S.on.fx || S.on.mute) return; try { f(T.now() + .01); } catch {} };

  S.set = (k, v) => { S.on[k] = v; if (v && k !== "mute") S.on.mute = false; try { localStorage.setItem(KEY, JSON.stringify(S.on)); } catch {} if (touched) wake(); beat(); if (S.on.mute || !S.on.voice) window.speechSynthesis?.cancel(); heard.forEach(f => f()); };
  // notes: [[frequency, when in seconds], …]
  S.play = (notes, { inst = "kalimba", cents = 0 } = {}) => { const now = performance.now(); notes = notes?.filter(x => Number.isFinite(x[0])); if (!notes?.length || now - last < 60 + 25 * Math.min(12, notes.length)) return; last = now; if (!Number.isFinite(cents)) cents = 60; fx(t => notes.slice(0, 12).forEach(([f, at = 0]) => { const hz = Math.min(2400, Math.max(65, f)) * 2 ** (cents / 1200); I[inst].triggerAttackRelease(hz, .3, t + at, .7); })); };
  S.snap = () => fx(t => I.wood.triggerAttackRelease("G4", .05, t));
  S.touch = (i = 3) => fx(t => I.xylo.triggerAttackRelease(PENTA[i % 10], .1, t, .5));
  S.miss = () => fx(t => I.drum.triggerAttackRelease("A1", .2, t, .6));
  S.streak = n => fx(t => { const top = Math.min(9, n + 2); [top - 2, top - 1, top].forEach((i, k) => I.marimba.triggerAttackRelease(PENTA[Math.max(0, i)], .2, t + k * .09)); });
  S.right = () => fx(t => [523.25, 784].forEach((f, i) => I.kalimba.triggerAttackRelease(f, .4, t + i * .07)));
  S.win = () => fx(t => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => I.marimba.triggerAttackRelease(f, .35, t + i * .1)));
  S.pad = i => fx(t => I.kalimba.triggerAttackRelease(PENTA[i], .5, t));

  // the reading voice: off until asked for. The replay button passes force, because tapping it is asking.
  const voice = () => { const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); return vs.find(v => /natural/i.test(v.name) && /aria|jenny|ava|sonia/i.test(v.name)) || vs.find(v => /aria|jenny|samantha|google us english|zira/i.test(v.name)) || vs[0]; };
  S.canTalk = typeof window !== "undefined" && "speechSynthesis" in window;
  S.say = (html, force = false) => { if (!S.canTalk || S.on.mute || (!S.on.voice && !force)) return false; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(MC.aloud(html)), v = voice(); if (v) u.voice = v; u.lang = "en-US"; u.rate = .93; u.pitch = 1.06; speechSynthesis.speak(u); return true; } catch { return false; } };
  S.hush = () => window.speechSynthesis?.cancel();
})();
