/* The listener. It finds talking and silence in a recording, nothing more: no speech-to-text, no accent marks, no network.
   Y.analyse(samples, rate, room)   where the talking and the pauses are
   Y.fitSlots(...)                  which space between words each pause most likely fell in
   Y.review(...)                    one useful sentence about the pause
   Y.mic                            the microphone itself */
(function (root) {
  const Y = root.Y || require('./core.js'), HOP = .01;
  const pct = (a, p) => { if (!a.length) return -90; const s = Float32Array.from(a).sort(); return s[Math.min(s.length - 1, Math.max(0, Math.floor(p * s.length)))]; };

  /* a meter that is fed samples and gives one reading every 10 milliseconds: loudness (dB) and pitch */
  Y.meter = rate => {
    const hop = Math.round(rate * HOP), a = 1 / (1 + 2 * Math.PI * 110 / rate), step = Math.max(1, Math.round(rate / 11000)), low = rate / step, ring = new Float32Array(Math.round(low * .042)); let y1 = 0, x1 = 0, y2 = 0, z1 = 0, sum = 0, n = 0, prev = 0, acc = 0, m = 0, at = 0, k = 0, lp = null;
    const pitch = () => { const N = ring.length, w = new Float32Array(N); let mean = 0; for (let i = 0; i < N; i++) { w[i] = ring[(at + i) % N]; mean += w[i]; } mean /= N; for (let i = 0; i < N; i++) w[i] -= mean; const lo = Math.floor(low / 520), hi = Math.min(N - 40, Math.ceil(low / 75)), L = N - hi; let e0 = 0; for (let i = 0; i < L; i++) e0 += w[i] * w[i]; if (e0 < 1e-9) return null; let best = 0, lag = 0, e = 0; for (let i = lo; i < lo + L; i++) e += w[i] * w[i]; const c = []; for (let t = lo; t <= hi; t++) { let s = 0; for (let i = 0; i < L; i++) s += w[i] * w[i + t]; const r = s / Math.sqrt(e0 * e + 1e-12); c.push(r); if (r > best) { best = r; lag = t; } e += w[t + L] * w[t + L] - w[t] * w[t] || 0; } if (best < .62) return null; for (let i = 1; i < c.length - 1; i++) if (c[i] > best * .92 && c[i] >= c[i - 1] && c[i] >= c[i + 1]) { lag = lo + i; break; } return low / lag; };
    return { feed(x, out) { for (let i = 0; i < x.length; i++) { const v = x[i]; y1 = a * (y1 + v - x1); x1 = v; y2 = a * (y2 + y1 - z1); z1 = y1; sum += y2 * y2; acc += v; if (++m === step) { ring[at] = acc / step; at = (at + 1) % ring.length; acc = 0; m = 0; } if (++n === hop) { const p = sum / hop, db = 10 * Math.log10((p + prev) / 2 + 1e-10); prev = p; if (k++ % 2 === 0) lp = db > -72 ? pitch() : null; out.push({ db, hz: lp }); sum = 0; n = 0; } } } };
  };

  /* room: the loudness of the empty room in dB, if it was measured */
  Y.analyse = (samples, rate, room) => {
    const F = []; Y.meter(rate).feed(samples, F); const db = F.map(f => f.db), low = pct(db, .1), floor = Math.max(-78, room == null ? low : Y.clamp(low, room - 8, room + 8)), loud = pct(db.filter(v => v > floor + 6), .93), snr = loud - floor, base = { floor, loud, snr, parts: [], pauses: [], talk: 0, total: samples.length / rate, frames: F, voiced: 0 };
    if (!(snr > 9)) return base;
    const up = Math.min(floor + Math.max(7, snr * .42), loud - 7), dn = Math.min(floor + Math.max(5, snr * .3), loud - 9); let raw = [], a = -1;
    db.forEach((v, i) => { if (a < 0 && v > up) { a = i; while (a > 0 && db[a - 1] > dn) a--; } else if (a >= 0 && v < dn) { raw.push([a, i]); a = -1; } }); if (a >= 0) raw.push([a, db.length]);
    const tone = (p, q) => { let c = 0; for (let i = p; i < q; i++) if (F[i].hz) c++; return c / Math.max(1, q - p); }, peak = (p, q) => { let m = -99; for (let i = p; i < q; i++) if (db[i] > m) m = db[i]; return m; };
    const whole = raw.reduce((s, [p, q]) => s + tone(p, q) * (q - p), 0) / Math.max(1, raw.reduce((s, [p, q]) => s + q - p, 0)); base.voiced = whole;
    /* a breath is quiet and has no tone (skipped when the whole line is whispered); a click is very short */
    if (whole > .25) { raw = raw.filter(([p, q]) => !(tone(p, q) < .12 && peak(p, q) < loud - 12 && q - p < 90)); raw = raw.map(([p, q]) => { let s = p; while (s < q && !F[s].hz && db[s] < loud - 15) s++; return s - p > 16 && s < q ? [s - 6, q] : [p, q]; }); }
    const seg = []; raw.forEach(([p, q]) => { const l = seg[seg.length - 1]; if (l && (p - l[1]) * HOP < .17) l[1] = q; else seg.push([p, q]); });
    const parts = seg.filter(([p, q]) => (q - p) * HOP >= .07).map(([p, q]) => ({ a: p * HOP, b: q * HOP })); if (!parts.length) return base;
    const pauses = []; for (let i = 1; i < parts.length; i++) { const s = parts[i].a - parts[i - 1].b; if (s >= .25) pauses.push({ a: parts[i - 1].b, b: parts[i].a, s }); }
    /* a false start: a few words, a very long wait, then the whole line again. Keep the whole line. */
    const time = L => L.reduce((s, p) => s + p.b - p.a, 0), again = pauses.filter(p => p.s > 3.5 && time(parts.filter(x => x.a >= p.b)) > time(parts) * .62).pop(); if (again) { parts.splice(0, parts.findIndex(x => x.a >= again.b)); pauses.splice(0, pauses.indexOf(again) + 1); }
    return { ...base, parts, pauses, talk: parts.reduce((s, p) => s + p.b - p.a, 0), up, dn };
  };

  /* Which slot was each pause in? Compares how much of the talking came before it with how long the words usually take. */
  /* How much benefit of the doubt a speaker gets. The place is worked out from timing, so when it is a close call
     between the right place and the word beside it, we believe the speaker. Bigger is kinder. See tools/test-listen.cjs. */
  Y.trust = .045;
  Y.fitSlots = (s, an) => {
    const w = Y.weights(s.words), all = w.reduce((x, y) => x + y, 0), cum = []; w.reduce((x, y, i) => cum[i] = x + y, 0); let ps = an.pauses.slice(); while (ps.length > Math.min(s.last + 1, 8)) ps.splice(ps.indexOf(ps.reduce((m, p) => p.s < m.s ? p : m)), 1);
    /* time spent on words before each pause (short dips inside words count as talking); few people stop right after "a", "the" or "my" */
    const first = an.parts[0].a, end = an.parts[an.parts.length - 1].b, gapsTo = t => an.pauses.reduce((x, p) => x + (p.a < t ? p.s : 0), 0), span = end - first - gapsTo(end), stuck = /^(a|an|the|my|our|your|his|her|and|of|to|in)$/i;
    const cost = (p, k) => { const f = (p.a - first - gapsTo(p.a)) / span; return Math.abs(f - cum[k] / all) - (s.good.includes(k) ? Y.trust : s.fair.includes(k) ? .03 : stuck.test(s.words[k]) ? -.035 : 0); };
    let best = null; const go = (i, from, sum, list) => { if (best && sum >= best.sum) return; if (i === ps.length) { best = { sum, list }; return; } for (let k = from; k <= s.last - (ps.length - 1 - i); k++) go(i + 1, k + 1, sum + cost(ps[i], k) + .05, [...list, k]); }; go(0, 0, 0, []);
    return ps.map((p, i) => ({ ...p, slot: best ? best.list[i] : -1 }));
  };

  /* pauses: [{ slot, s }]. One thing that happened and one thing to try. */
  Y.review = (s, pauses) => {
    const want = s.good[0], next = s.words.slice(want + 1).join(' '), r = x => (Math.round(x * 10) / 10).toFixed(1), top = pauses.reduce((m, p) => !m || p.s > m.s ? p : m, null), hit = pauses.find(p => p.slot === want);
    if (!top || top.s < .32) return { code: 'rush', ok: false, say: 'All in one breath. The yaks missed the best part.', tip: `Stop just before "${next}". Think "one yak", then go on.` };
    if (!hit || (hit.s < .32 && top !== hit)) return { code: 'place', ok: false, say: `A real silence, ${r(top.s)} seconds. It came after "${s.words[top.slot]}".`, tip: `Carry it along to just before "${next}".` };
    if (hit.s < .6) return { code: 'short', ok: false, say: `Right place! It lasted ${r(hit.s)} seconds.`, tip: 'Make it about twice as long. It will feel strange. That is normal.' };
    if (hit.s > 2.8) return { code: 'long', ok: false, say: `Right place, and very brave: ${r(hit.s)} seconds.`, tip: 'The yaks began to wonder. Try about one second.' };
    const rival = pauses.find(p => p !== hit && p.s >= .5 && p.s >= hit.s * .7); if (rival) return { code: 'many', ok: false, say: `Your ${r(hit.s)} second silence was in the right place.`, tip: `But you also stopped after "${s.words[rival.slot]}". Run straight past that one.` };
    return { code: 'ok', ok: true, say: `${r(hit.s)} seconds of silence, right before "${next}". The whole hall held its breath.`, tip: hit.s < .85 ? 'Next time, dare to wait a tiny bit longer.' : 'Now say it as if you had never told anyone before.' };
  };

  /* a small sound file for recordings the learner keeps */
  Y.wav = (x, rate) => { const to = Math.min(16000, rate), k = rate / to, n = Math.floor(x.length / k), v = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, to, true); v.setUint32(28, to * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true); let top = .02; for (let i = 0; i < x.length; i++) top = Math.max(top, Math.abs(x[i])); const g = Math.min(12, .9 / top); for (let i = 0; i < n; i++) { let m = 0, c = 0; for (let j = Math.floor(i * k); j < (i + 1) * k && j < x.length; j++) { m += x[j]; c++; } v.setInt16(44 + i * 2, Y.clamp(m / Math.max(1, c) * g, -1, 1) * 32767, true); } return new Blob([v], { type: 'audio/wav' }); };

  /* Is somebody talking? A voice has a tone and goes up and down. A fan has a tone but stays level. */
  Y.busy = F => F.filter(f => f.hz).length > F.length * .1 && pct(F.map(f => f.db), .9) - pct(F.map(f => f.db), .15) > 9;

  Y.mic = {
    can: () => !!(root.isSecureContext && root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (root.AudioContext || root.webkitAudioContext) && root.AudioWorkletNode),
    why(e) { const n = e && e.name; if (!Y.mic.can()) return root.isSecureContext ? 'This browser cannot open a microphone here.' : 'A microphone only works on a secure page (https) or on the computer that runs the app.'; if (n === 'NotAllowedError' || n === 'SecurityError') return 'The microphone is blocked. Tap the lock or microphone sign next to the web address to allow it.'; if (n === 'NotFoundError') return 'I cannot find a microphone on this device.'; if (n === 'NotReadableError') return 'Another app is using the microphone. Close it and try again.'; return 'The microphone did not start.'; },
    /* Opens the microphone for one go. Call close() when done: the browser's recording light goes off. */
    async open() {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); let ctx;
      try { ctx = new (root.AudioContext || root.webkitAudioContext)(); if (ctx.state !== 'running') await ctx.resume(); await ctx.audioWorklet.addModule('js/mic-worklet.js'); } catch (e) { stream.getTracks().forEach(t => t.stop()); if (ctx) ctx.close(); throw e; }
      const src = ctx.createMediaStreamSource(stream), node = new AudioWorkletNode(ctx, 'yak-tap'), nil = ctx.createGain(); nil.gain.value = 0; src.connect(node); node.connect(nil); nil.connect(ctx.destination);
      Y.mic.held = { ctx, src, node, stream };      // so the browser never tidies the audio away while we listen
      const rate = ctx.sampleRate; let meter = Y.meter(rate), frames = [], blocks = [], pre = [], keep = false, onFrames = null, closed = false, lost = null; node.port.onmessage = e => { if (closed) return; if (keep) blocks.push(e.data); else { pre.push(e.data); while (pre.length > 1 && (pre.length - 1) * e.data.length > rate * .5) pre.shift(); } const from = frames.length; meter.feed(e.data, frames); if (onFrames) onFrames(from); }; stream.getTracks().forEach(t => { t.onended = () => { if (!closed && lost) lost(); }; });
      const close = () => { if (closed) return; closed = true; onFrames = null; Y.mic.held = null; stream.getTracks().forEach(t => t.stop()); try { src.disconnect(); node.disconnect(); } catch { /* already gone */ } ctx.close().catch(() => {}); };
      return { rate, close, label: (stream.getAudioTracks()[0] || {}).label || '',
        /* listen to the room: gives its loudness in dB */
        room: (sec, onLevel, onBusy) => new Promise(ok => { frames = []; let told = false; const mine = onFrames = () => { if (onLevel) onLevel(frames[frames.length - 1].db); if (frames.length * HOP >= sec + .25) { const F = frames.slice(-Math.round((told ? 2 : sec) / HOP)), busy = Y.busy(F), d = (busy ? frames.slice(25) : F).map(f => f.db); if (busy && frames.length * HOP < 9) { if (!told && onBusy) onBusy(); told = true; return; } onFrames = null; ok({ db: pct(d, busy ? .1 : .5), top: pct(d, .9) }); } }; /* a wireless microphone can take a few seconds to wake up: only give up when nothing new arrives for 6 seconds */
          let had = 0, idle = 0; const watch = setInterval(() => { if (onFrames !== mine) return clearInterval(watch); idle = frames.length > had ? 0 : idle + 1; had = frames.length; if (idle >= 12) { clearInterval(watch); onFrames = null; ok({ db: -60, top: -55, silent: true }); } }, 500); }),
        /* record one line. live({ t, on, v, p, quiet, spoke }) is called about 50 times a second */
        take: (room, { live, talkFor = 1.4, max = 25 } = {}) => { let done, finish; const out = [], went = new Promise(r => { done = r; }); frames = []; blocks = pre; pre = []; meter = Y.meter(rate); blocks.forEach(b => meter.feed(b, frames)); keep = true;      /* start half a second early, for quick speakers */
          let top = room + 24, on = false, last = 0, spoke = 0, after = 0, gap = false, tries = 0, mid = null, over = false; const hz = [];
          finish = how => { if (over) return; over = true; onFrames = null; keep = false; const n = blocks.reduce((s, b) => s + b.length, 0), x = new Float32Array(n); let o = 0; blocks.forEach(b => { x.set(b, o); o += b.length; }); blocks = []; done({ samples: x, rate, how, live: out }); }; lost = () => finish('lost');
          onFrames = from => { for (let i = from; i < frames.length; i++) { const f = frames[i], t = i * HOP; top = Math.max(top - .02, f.db); const thr = room + Math.max(8, (top - room) * .4), loud = f.db > (on ? thr - 4 : thr); if (loud) { if (spoke > .3 && t - last > .45) gap = true; last = t; tries++; } else if (t - last > .1) tries = 0; const now = tries > 3 || (on && t - last < .12); if (now && !on && spoke && t - last >= 0) after = 0; on = now; if (on) { spoke += HOP; after += HOP; } if (f.hz) { hz.push(f.hz); if (hz.length % 10 === 1) { const s = hz.slice(-300).sort((a, b) => a - b); mid = s[s.length >> 1]; } } out.push({ t, on, v: Y.clamp((f.db - thr + 6) / Math.max(10, top - thr + 6), 0, 1), p: f.hz && mid ? 12 * Math.log2(f.hz / mid) : null }); const q = spoke ? t - last : 0; if (t > max) return finish('max'); if (spoke > .3 && q > (gap && spoke > talkFor ? 2.4 : 7)) return finish('quiet'); if (!spoke && t > 9) return finish('nothing'); } const l = out[out.length - 1]; if (live && l) live({ ...l, quiet: spoke ? l.t - last : 0, spoke, gap, out }); };
          if (frames.length) onFrames(0); return { end: went, stop: () => finish('done') }; } };
    }
  };
  if (typeof module !== 'undefined') module.exports = Y;
})(typeof window !== 'undefined' ? window : globalThis);
