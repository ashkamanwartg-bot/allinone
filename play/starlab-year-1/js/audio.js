/* Gentle study audio with the Web Audio API (no libraries).
   - Kalimba / marimba feedback tones in a pentatonic scale (never harsh buzzers)
   - Optional quiet generative background music: soft pad chords + sparse kalimba notes */

const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [146.83, 220.0, 261.63, 349.23], // Dm7
  [196.0, 246.94, 293.66, 392.0] // G
];

class StudyAudio {
  constructor() {
    this.ctx = null;
    this.sfxOn = true;
    this.musicOn = true;
    this.volume = 0.55;
    this.musicTimers = [];
    this.musicPlaying = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stopMusic();
      else if (this.musicOn && this.ctx) this.startMusic();
    });
  }

  ensure() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try {
        this.ctx = new C();
      } catch (_) {
        return null;
      }
      const ctx = this.ctx;
      this.master = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 3;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      // soft room: feedback delay for warmth
      const delay = ctx.createDelay(1);
      delay.delayTime.value = 0.27;
      const fb = ctx.createGain();
      fb.gain.value = 0.22;
      const wet = ctx.createGain();
      wet.gain.value = 0.16;
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(wet);
      wet.connect(this.master);
      this.room = delay;

      this.sfx = ctx.createGain();
      this.sfx.connect(this.master);
      this.sfx.connect(delay);

      this.musicBus = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1400;
      this.musicBus.connect(lp);
      lp.connect(this.master);
      lp.connect(delay);
      this.apply();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  apply() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.volume * 0.9, t, 0.05);
    this.sfx.gain.setTargetAtTime(this.sfxOn ? 1 : 0, t, 0.05);
    this.musicBus.gain.setTargetAtTime(this.musicOn ? 0.55 : 0, t, 0.4);
  }

  configure({ sfx, music, volume }) {
    if (sfx !== undefined) this.sfxOn = sfx;
    if (volume !== undefined) this.volume = Math.max(0, Math.min(1, volume / 100));
    if (music !== undefined) {
      this.musicOn = music;
      if (music && this.ctx) this.startMusic();
      if (!music) this.stopMusic();
    }
    this.apply();
  }

  /** Call from a user gesture to unlock audio (browser autoplay rules). */
  unlock() {
    if (!this.ensure()) return;
    if (this.musicOn) this.startMusic();
  }

  voice(freq, when, gain, dest, { type = 'sine', decay = 1.3, overtone = 5.4, overGain = 0.22 } = {}) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    g.connect(dest);
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.connect(g);
    o.start(t);
    o.stop(t + decay + 0.05);
    if (overtone) {
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.exponentialRampToValueAtTime(gain * overGain, t + 0.004);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.22);
      g2.connect(dest);
      const o2 = ctx.createOscillator();
      o2.frequency.setValueAtTime(freq * overtone, t);
      o2.connect(g2);
      o2.start(t);
      o2.stop(t + decay * 0.25 + 0.05);
    }
  }

  kalimba(freq, when = 0, gain = 0.16) {
    if (!this.sfxOn || !this.ensure()) return;
    this.voice(freq, when, gain, this.sfx);
  }

  marimba(freq, when = 0, gain = 0.16) {
    if (!this.sfxOn || !this.ensure()) return;
    this.voice(freq, when, gain, this.sfx, { decay: 0.55, overtone: 4, overGain: 0.3 });
  }

  /* ---------- feedback sounds ---------- */
  tap() {
    if (!this.sfxOn || !this.ensure()) return;
    this.voice(880, 0, 0.05, this.sfx, { decay: 0.08, overtone: 0 });
  }

  pluck(step = 0) {
    this.kalimba(PENTA[Math.abs(Math.round(step)) % PENTA.length], 0, 0.11);
  }

  correct() {
    this.kalimba(659.25, 0, 0.15);
    this.kalimba(987.77, 0.09, 0.13);
    this.kalimba(1318.51, 0.18, 0.08);
  }

  wrong() {
    this.marimba(246.94, 0, 0.12);
    this.marimba(196.0, 0.14, 0.11);
  }

  hint() {
    this.kalimba(783.99, 0, 0.08);
    this.kalimba(1046.5, 0.08, 0.06);
  }

  complete(stars = 3) {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.slice(0, 2 + stars).forEach((f, i) => this.kalimba(f, i * 0.11, 0.13));
    if (stars >= 3) [261.63, 329.63, 392.0].forEach((f) => this.marimba(f, 0.55, 0.06));
  }

  /* ---------- background music ---------- */
  startMusic() {
    if (this.musicPlaying || !this.musicOn || document.hidden) return;
    const ctx = this.ensure();
    if (!ctx) return;
    this.musicPlaying = true;
    let chordIdx = 0;
    const playChord = () => {
      if (!this.musicPlaying) return;
      const t = ctx.currentTime;
      CHORDS[chordIdx % CHORDS.length].forEach((f, i) => {
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.022, t + 2.2);
        g.gain.setValueAtTime(0.022, t + 5.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 8.6);
        g.connect(this.musicBus);
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f;
        o.detune.value = i % 2 ? 4 : -4;
        o.connect(g);
        o.start(t);
        o.stop(t + 8.8);
      });
      chordIdx += 1;
      this.musicTimers.push(setTimeout(playChord, 7600));
    };
    const sparkle = () => {
      if (!this.musicPlaying) return;
      const f = PENTA[5 + Math.floor(Math.random() * 7)];
      this.voice(f, 0, 0.035, this.musicBus, { decay: 1.8, overGain: 0.15 });
      this.musicTimers.push(setTimeout(sparkle, 2200 + Math.random() * 3400));
    };
    playChord();
    this.musicTimers.push(setTimeout(sparkle, 1500));
  }

  stopMusic() {
    this.musicPlaying = false;
    this.musicTimers.forEach((t) => clearTimeout(t));
    this.musicTimers = [];
  }
}

export const audio = new StudyAudio();
