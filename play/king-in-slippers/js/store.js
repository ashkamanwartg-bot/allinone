/* What this browser remembers: settings, stars, every answer (for the teacher page) and what to practise again. */
const KEY = 'king-in-slippers-1';
const blank = () => ({ name: '', start: 0, xp: 0, rooms: {}, boss: {}, log: [], again: {}, days: { last: '', run: 0, best: 0, nights: 1 }, set: { sound: true, music: true, voice: true, volume: .7, focus: false, calm: false } });
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'), b = blank(); return d ? { ...b, ...d, set: { ...b.set, ...d.set }, days: { ...b.days, ...d.days } } : b; } catch { return blank(); } };
export const store = load();
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* private window: play on without saving */ } };
export const wipe = () => { const s = store.set; Object.assign(store, blank(), { set: s }); save(); };
const DAY = 864e5, today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const apart = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / DAY);
/* A day counts once something was solved. One missed day is covered by a spare night-light, earned every five days. */
export function practised() { const d = store.days, t = today(); if (d.last === t) return; const gap = d.last ? apart(d.last, t) : 1; if (gap === 1) d.run++; else if (gap === 2 && d.nights > 0) { d.nights--; d.run++; } else d.run = 1; if (d.run % 5 === 0) d.nights = Math.min(3, d.nights + 1); d.best = Math.max(d.best, d.run); d.last = t; }
/* One finished question. tries 1 and no hints = clean. Missed ones come back after 1, 3, 7 and 21 days. */
export function record(e) { store.log.push({ at: Date.now(), ...e }); if (store.log.length > 4000) store.log.splice(0, store.log.length - 4000); practised();
  const clean = e.right && e.tries === 1 && !e.hints, a = store.again[e.id]; if (!clean) store.again[e.id] = { step: 0, due: Date.now() + DAY / 2 }; else if (a) { const s = a.step + 1; if (s >= 4) delete store.again[e.id]; else store.again[e.id] = { step: s, due: Date.now() + [1, 3, 7, 21][s] * DAY }; }
  if (e.right) store.xp += e.tries === 1 ? (e.hints ? 7 : 10) : 5; save(); document.dispatchEvent(new Event('xp')); return clean; }
export const due = () => Object.entries(store.again).filter(([, a]) => a.due <= Date.now()).map(([id]) => id);
export const waiting = () => Object.keys(store.again).length;
export const room = id => store.rooms[id] ||= { step: 0, stars: 0, done: false };
