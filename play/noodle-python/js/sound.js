/* Sound. Each kind of code has its own instrument, each printed line and turtle move plays a note,
   and a quiet groove runs underneath. Tone.js loads on the first tap. Everything works without it. */
'use strict';
(() => {
  const KEY = 'noodle-python-audio', SRC = 'https://cdn.jsdelivr.net/npm/tone@14.8.49/build/Tone.js', PENTA = [0, 2, 4, 7, 9]; let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked */ }
  const S = Object.assign({ music: true, sfx: true, voice: false, mute: false, vol: .7 }, saved), subs = new Set(), I = {}; let T = null, ready = false, starting = null, loops = [], last = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } subs.forEach(f => f(S)); }, db = v => v < .01 ? -80 : 20 * Math.log10(v), hz = i => 220 * 2 ** (Math.floor(i / 5) + PENTA[((i % 5) + 5) % 5] / 12);
  function build() {
    I.out = new T.Volume(db(S.vol)).toDestination(); I.out.mute = S.mute; const room = new T.Freeverb({ roomSize: .6, dampening: 3000, wet: .2 }).connect(I.out);
    const fm = (har, mod, dec, vol) => { const p = new T.PolySynth(T.FMSynth, { harmonicity: har, modulationIndex: mod, envelope: { attack: .002, decay: dec, sustain: 0, release: .3 }, modulationEnvelope: { attack: .001, decay: .12, sustain: 0, release: .1 } }).connect(room); p.volume.value = vol; return p; };
    I.str = fm(3, 2.2, .8, -10); I.num = fm(1, 1.3, .24, -8); I.fn = fm(5.1, 2.6, 1.1, -18); I.var = fm(8, 1.2, .8, -17); I.com = fm(2, .4, .9, -20);
    I.kw = new T.PolySynth(T.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: .01, decay: .6, sustain: .1, release: .7 } }).connect(room); I.kw.volume.value = -15;
    I.low = new T.MembraneSynth({ pitchDecay: .02, octaves: 2, envelope: { attack: .001, decay: .22, sustain: 0, release: .05 } }).connect(I.out); I.low.volume.value = -14;
    I.beat = new T.Volume(0).connect(I.out); const lp = new T.Filter(800, 'lowpass').connect(I.beat);
    I.pad = new T.PolySynth(T.Synth, { oscillator: { type: 'fatsawtooth', count: 3, spread: 20 }, envelope: { attack: .7, decay: .4, sustain: .6, release: 1.8 } }).connect(lp); I.pad.volume.value = -35;
    I.kick = new T.MembraneSynth({ pitchDecay: .04, octaves: 4, envelope: { attack: .001, decay: .3, sustain: 0, release: .1 } }).connect(I.beat); I.kick.volume.value = -25;
    I.hat = new T.NoiseSynth({ envelope: { attack: .001, decay: .035, sustain: 0 } }).connect(new T.Filter(7500, 'highpass').connect(I.beat)); I.hat.volume.value = -42;
    I.arp = fm(3, 1.2, .5, -34); I.arp.disconnect(); I.arp.connect(I.beat); T.Transport.bpm.value = 84;
    const CH = [['A2', 'E3', 'C4', 'G4'], ['F2', 'C3', 'A3', 'E4'], ['C3', 'G3', 'E4', 'B4'], ['G2', 'D3', 'B3', 'E4']]; let bar = 0;
    loops = [new T.Loop(t => { I.pad.triggerAttackRelease(CH[bar % 4], '1m', t); bar++; }, '1m'), new T.Loop(t => I.kick.triggerAttackRelease('A0', '8n', t), '2n'), new T.Loop(t => I.hat.triggerAttackRelease('32n', t + T.Time('8n').toSeconds()), '4n'), new T.Sequence((t, k) => { if (k !== null) I.arp.triggerAttackRelease(hz(k + 5), '16n', t); }, [0, null, null, 2, null, 4, null, 3], '8n')];
  }
  const groove = () => { if (!ready) return; if (S.music && !NB.snd.jam) { I.beat.volume.rampTo(0, .3); loops.forEach(l => l.state !== 'started' && l.start(0)); if (T.Transport.state !== 'started') T.Transport.start('+0.05'); } else { T.Transport.pause(); I.beat.volume.rampTo(-80, .4); } };
  const start = () => ready ? Promise.resolve(true) : starting || (starting = NB.load(SRC).then(async () => { T = window.Tone; await T.start(); build(); ready = true; groove(); return true; }).catch(e => { console.info('Music is unavailable. The app works without it.', e && e.message); starting = null; return false; }));
  const hit = f => { if (ready && S.sfx && !S.mute) try { f(T.now()); } catch (e) { /* a busy voice is fine to skip */ } }, gentle = (ms, f) => { const n = performance.now(); if (n - last < ms) return; last = n; f(); };
  const synth = window.speechSynthesis; let voice = null;
  const choose = () => { const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : []; voice = v.find(x => /en[-_]IN/i.test(x.lang) && /natural|google|neerja/i.test(x.name)) || v.find(x => /natural|google|samantha/i.test(x.name)) || v[0] || null; }; if (synth) { choose(); synth.addEventListener && synth.addEventListener('voiceschanged', choose); }
  const spoken = t => NB.plain(t).replace(/__init__/g, 'init').replace(/_/g, ' ').replace(/==/g, ' equals equals ').replace(/!=/g, ' is not equal to ').replace(/>=/g, ' is more than or equal to ').replace(/<=/g, ' is less than or equal to ').replace(/ > /g, ' is more than ').replace(/ < /g, ' is less than ').replace(/ \* /g, ' times ').replace(/ \/ /g, ' divided by ').replace(/−|-(?=\d)/g, 'minus ').replace(/ = /g, ' equals ').replace(/\(\)/g, '').replace(/tkinter/g, 'T K inter').replace(/elif/g, 'el if');
  NB.snd = {
    S, start, hz, jam: false, onChange(f) { subs.add(f); f(S); }, get ready() { return ready; }, get tone() { return T; }, get kit() { return I; }, groove,
    set(k, v) { S[k] = v; if (k === 'vol') S.mute = false; if (ready) { I.out.volume.value = S.mute ? -Infinity : db(S.vol); } if (synth && (S.mute || (k === 'voice' && !v))) synth.cancel(); save(); if (k === 'music') groove(); },
    speak(text, o = {}) { if (!synth || S.mute) { o.end && o.end(); return; } synth.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); if (voice) u.voice = voice; u.rate = o.rate || .96; u.pitch = 1.08; u.volume = Math.min(1, S.vol + .25); if (ready) I.beat.volume.rampTo(-12, .2); u.onend = u.onerror = () => { if (ready) I.beat.volume.rampTo(0, .5); o.end && o.end(); }; synth.speak(u); }, hush() { synth && synth.cancel(); },
    kind(k, n = 1) { hit(t => { for (let i = 0; i < Math.min(n, 8) || !i; i++) I[k].triggerAttackRelease(hz(5 + i), .4, t + i * .07, .6); }); },
    print: n => hit(t => I.str.triggerAttackRelease(hz(5 + n % 10), .5, t + Math.min(n, 14) * .06, .55)),
    indent: d => hit(t => I.num.triggerAttackRelease(hz(5 + d * 2), .12, t, .7)), step: (d, i) => hit(t => I[d ? 'var' : 'num'].triggerAttackRelease(hz(5 + d * 2 + i % 2), .2, t, .4)),
    draw: len => gentle(45, () => hit(t => I.str.triggerAttackRelease(hz(NB.clamp(14 - Math.round(Math.log2(len + 2) * 1.6), 1, 14)), .4, t, .45))), turn: a => gentle(45, () => hit(t => I.num.triggerAttackRelease(hz(5 + Math.round(Math.abs(a) % 360 / 30)), .1, t, .4))), fill: () => hit(t => [0, 2, 4].forEach((k, i) => I.kw.triggerAttackRelease(hz(5 + k), .5, t + i * .03, .4))),
    tap: (i = 0) => hit(t => I.num.triggerAttackRelease(hz(7 + i % 6), .1, t, .4)), snap: (i = 0) => hit(t => { I.num.triggerAttackRelease(hz(5 + i % 8), .08, t, .6); I.num.triggerAttackRelease(hz(10 + i % 8), .08, t + .05, .4); }), note: (i, v = .5, inst = 'str') => hit(t => I[inst].triggerAttackRelease(hz(i), .3, t, v)),
    good(k = 0) { const b = Math.min(k, 8); hit(t => [0, 2, 4].forEach((j, i) => I.str.triggerAttackRelease(hz(5 + b + j), .5, t + i * .08, .75))); }, soft() { hit(t => { I.low.triggerAttackRelease(96, .12, t, .7); I.low.triggerAttackRelease(74, .14, t + .13, .6); }); },
    win() { hit(t => { [0, 2, 4, 5, 7, 9, 10].forEach((j, i) => I.str.triggerAttackRelease(hz(5 + j), .6, t + i * .08, .8)); I.kw.triggerAttackRelease([hz(0), hz(2), hz(3)], 1.2, t + .55, .5); }); }
  };
})();
