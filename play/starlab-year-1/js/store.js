/* Persistent store: students (profiles), progress and settings in localStorage. */

const KEY = 'starlab_yr1_v2';
const DEFAULT_SETTINGS = {
  sfx: true,
  music: true,
  volume: 55,
  autoRead: false,
  textSize: 'large', // 'large' | 'xl'
  calm: false,
  unlockAll: false
};

export const PASS_STARS = 2; // stars needed on a level to unlock the next one

function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && Array.isArray(d.profiles)) {
      return { settings: { ...DEFAULT_SETTINGS, ...(d.settings || {}) }, profiles: d.profiles, current: d.current || null };
    }
  } catch (_) { /* ignore corrupt data */ }
  return { settings: { ...DEFAULT_SETTINGS }, profiles: [], current: null };
}

let db = load();
const listeners = new Set();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (_) { /* storage full or blocked: keep working in memory */ }
  listeners.forEach((fn) => fn());
}

export function starsFor(score, total) {
  const r = total ? score / total : 0;
  if (r >= 0.9) return 3;
  if (r >= 0.7) return 2;
  if (r >= 0.45) return 1;
  return 0;
}

const today = () => new Date().toISOString().slice(0, 10);

export const store = {
  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /* ---------- settings ---------- */
  get settings() {
    return db.settings;
  },
  setSetting(k, v) {
    db.settings[k] = v;
    save();
  },

  /* ---------- profiles ---------- */
  profiles() {
    return db.profiles;
  },
  current() {
    return db.profiles.find((p) => p.id === db.current) || null;
  },
  createProfile(name, avatar) {
    const p = { id: `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, name: name.trim().slice(0, 18), avatar, created: Date.now(), topics: {}, units: {}, history: [] };
    db.profiles.push(p);
    db.current = p.id;
    save();
    return p;
  },
  selectProfile(id) {
    db.current = id;
    save();
  },
  deleteProfile(id) {
    db.profiles = db.profiles.filter((p) => p.id !== id);
    if (db.current === id) db.current = db.profiles[0]?.id || null;
    save();
  },
  resetCurrent() {
    const p = this.current();
    if (!p) return;
    p.topics = {};
    p.units = {};
    p.history = [];
    save();
  },

  /* ---------- topic levels ---------- */
  topic(topicId) {
    const p = this.current();
    if (!p) return { levels: {}, answered: 0, firstTry: 0 };
    if (!p.topics[topicId]) p.topics[topicId] = { levels: {}, answered: 0, firstTry: 0 };
    return p.topics[topicId];
  },
  level(topicId, n) {
    return this.topic(topicId).levels[n] || null;
  },
  isLevelUnlocked(topicId, n) {
    if (n <= 1 || db.settings.unlockAll) return true;
    const prev = this.level(topicId, n - 1);
    return Boolean(prev && prev.stars >= PASS_STARS);
  },
  topicStars(topicId) {
    return Object.values(this.topic(topicId).levels).reduce((s, l) => s + (l.stars || 0), 0);
  },
  levelsPassed(topicId) {
    return Object.values(this.topic(topicId).levels).filter((l) => l.stars >= PASS_STARS).length;
  },
  /** First level that is unlocked but not yet passed (or 10 when all passed). */
  nextLevel(topicId) {
    for (let n = 1; n <= 10; n += 1) {
      const rec = this.level(topicId, n);
      if (!rec || rec.stars < PASS_STARS) return n;
    }
    return 10;
  },
  recordLevel(topicId, n, { score, total, firstTry, ms }) {
    const t = this.topic(topicId);
    const stars = starsFor(score, total);
    const prev = t.levels[n] || { stars: 0, best: 0, attempts: 0 };
    const wasLocked = !this.isLevelUnlocked(topicId, n + 1);
    t.levels[n] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, Math.round((score / total) * 100)), attempts: prev.attempts + 1, last: Date.now() };
    t.answered += total;
    t.firstTry += firstTry;
    this.addHistory({ kind: 'topic', id: topicId, level: n, stars, score, total, firstTry, ms });
    const unlockedNext = n < 10 && wasLocked && this.isLevelUnlocked(topicId, n + 1);
    save();
    return { stars, improved: stars > prev.stars, unlockedNext };
  },

  /* ---------- mixed units ---------- */
  unit(u) {
    const p = this.current();
    if (!p) return {};
    if (!p.units[u]) p.units[u] = {};
    return p.units[u];
  },
  isUnitUnlocked(u) {
    if (u <= 1 || db.settings.unlockAll) return true;
    const prev = this.unit(u - 1);
    return Boolean(prev.A && prev.A.stars >= PASS_STARS);
  },
  recordUnit(u, part, { score, total, firstTry, ms }) {
    const rec = this.unit(u);
    const stars = starsFor(score, total);
    const prev = rec[part] || { stars: 0, attempts: 0 };
    rec[part] = { stars: Math.max(prev.stars, stars), attempts: prev.attempts + 1, last: Date.now() };
    this.addHistory({ kind: 'unit', id: `unit-${u}`, level: part, stars, score, total, firstTry, ms });
    save();
    return { stars, improved: stars > prev.stars };
  },

  /* ---------- history & totals ---------- */
  addHistory(entry) {
    const p = this.current();
    if (!p) return;
    p.history.push({ ...entry, at: Date.now(), day: today() });
    if (p.history.length > 400) p.history = p.history.slice(-400);
  },
  totals() {
    const p = this.current();
    if (!p) return { stars: 0, levels: 0, answered: 0, firstTry: 0, todayQs: 0, streak: 0 };
    let stars = 0;
    let levels = 0;
    let answered = 0;
    let firstTry = 0;
    Object.values(p.topics).forEach((t) => {
      Object.values(t.levels).forEach((l) => {
        stars += l.stars || 0;
        if (l.stars >= PASS_STARS) levels += 1;
      });
      answered += t.answered || 0;
      firstTry += t.firstTry || 0;
    });
    Object.values(p.units).forEach((u) => Object.values(u).forEach((part) => { stars += part.stars || 0; }));
    const d = today();
    const todayQs = p.history.filter((h) => h.day === d).reduce((s, h) => s + h.total, 0);
    // streak of consecutive practice days ending today or yesterday
    const days = new Set(p.history.map((h) => h.day));
    let streak = 0;
    const cur = new Date();
    if (!days.has(d)) cur.setDate(cur.getDate() - 1);
    while (days.has(cur.toISOString().slice(0, 10))) {
      streak += 1;
      cur.setDate(cur.getDate() - 1);
    }
    return { stars, levels, answered, firstTry, todayQs, streak };
  },
  lastActivity() {
    const p = this.current();
    return p && p.history.length ? p.history[p.history.length - 1] : null;
  }
};
