/* Shared helpers for question generators (pure functions, no DOM). */

export const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const chance = (p = 0.5) => Math.random() < p;

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = (arr, n) => shuffle(arr).slice(0, n);

/** Unique numeric multiple-choice options that always include `answer`. */
export function numberOptions(answer, { count = 4, min = 0, max = 1000, offsets = [-10, -2, -1, 1, 2, 10], extra = [] } = {}) {
  const set = new Set([answer]);
  const cands = [...shuffle(extra), ...shuffle(offsets.map((o) => answer + o))];
  for (const v of cands) {
    if (set.size >= count) break;
    if (Number.isInteger(v) && v >= min && v <= max) set.add(v);
  }
  let guard = 0;
  while (set.size < count && guard < 400) {
    guard += 1;
    const spread = 3 + Math.floor(guard / 20);
    const v = answer + rand(-spread, spread);
    if (v >= min && v <= max) set.add(v);
  }
  return shuffle([...set]).map((v) => ({ label: String(v), value: v }));
}

/** Text/HTML options: `answer` + distractors, de-duplicated and shuffled. Values are the labels unless given. */
export function textOptions(answer, distractors, count = 4) {
  const seen = new Set([String(answer)]);
  const out = [String(answer)];
  for (const d of shuffle(distractors)) {
    if (out.length >= count) break;
    if (!seen.has(String(d))) {
      seen.add(String(d));
      out.push(String(d));
    }
  }
  return shuffle(out).map((v) => ({ label: v, value: v }));
}

export function money(cents) {
  if (cents < 100) return `${cents}c`;
  if (cents % 100 === 0) return `$${cents / 100}`;
  return `$${(cents / 100).toFixed(2)}`;
}

export const digital = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

export function timeWords(h, m) {
  if (m === 0) return `${h} o'clock`;
  if (m === 30) return `half past ${h}`;
  if (m === 15) return `quarter past ${h}`;
  if (m === 45) return `quarter to ${(h % 12) + 1}`;
  return `${m} minutes past ${h}`;
}

/** Add minutes to a 12-hour time. Returns {h, m} with h in 1..12. */
export function addMinutes(h, m, add) {
  let total = ((h % 12) * 60 + m + add) % 720;
  if (total < 0) total += 720;
  let nh = Math.floor(total / 60);
  if (nh === 0) nh = 12;
  return { h: nh, m: total % 60 };
}

export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const NAMES = ['Mia', 'Noah', 'Ava', 'Leo', 'Isla', 'Jack', 'Zara', 'Ollie', 'Ruby', 'Aarav', 'Mei', 'Liam', 'Chloe', 'Arlo', 'Priya', 'Kai', 'Amara', 'Finn'];

export const EMOJI = {
  fruit: ['🍎', '🍌', '🍓', '🍐', '🍊', '🍇', '🍒', '🥝'],
  animals: ['🐨', '🦘', '🐶', '🐱', '🐸', '🐢', '🦆', '🐟', '🐝', '🐞'],
  things: ['⭐', '⚽', '🎈', '🍪', '🧁', '🚗', '🌸', '🐚', '🖍️', '🧸'],
  food: ['🍪', '🧁', '🍩', '🥕', '🍕', '🥚']
};

/** Stable key for de-duplicating questions inside a session. */
export function questionKey(q) {
  const i = q.input || {};
  const ans = i.answer ?? i.answers ?? i.target ?? (i.items ? i.items.map((x) => x.value) : '') ?? '';
  return `${q.prompt}|${JSON.stringify(ans)}|${(q.visual || '').length}`;
}
