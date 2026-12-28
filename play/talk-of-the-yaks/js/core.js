/* Small helpers, the sentence format, and what is saved in this browser. */
(function (root) {
  const Y = root.Y = root.Y || {};
  Y.fast = false;                                                             // the tests set this to skip the waiting
  Y.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Y.wait = ms => new Promise(r => setTimeout(r, Y.fast ? Math.min(ms, 4) : ms));
  Y.esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  Y.rng = seed => { let a = (seed * 2654435761) >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  Y.shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  Y.sec = s => s === .5 ? 'half a second' : s === 1 ? 'one second' : s === 3 ? 'three seconds' : (Math.round(s * 10) / 10) + ' seconds';

  /* ---------- sentences ----------
     "I opened my lunchbox / and inside it was | a frog"
       |  the place that needs a silence        !  the one place in a longer speech that must have one
       /  a natural breath: harmless, not the best place
     Slot 3 is the space after word 3 (words count from 0). */
  Y.parse = line => {
    const words = [], good = [], fair = []; let key = null;
    for (const t of line.trim().split(/\s+/)) { const at = words.length - 1; if (t === '|') good.push(at); else if (t === '/') fair.push(at); else if (t === '!') { good.push(at); key = at; } else words.push(t); }
    return { words, good, fair, key, text: words.join(' '), last: words.length - 2 };
  };
  const ODD = { every: 2, everyone: 3, everything: 3, everywhere: 3, evening: 2, something: 2, someone: 2, sometimes: 2, somebody: 3, grandmother: 3, "grandmother's": 3, favourite: 3, chocolate: 3, library: 3, people: 2, being: 2, quiet: 2, idea: 3, reason: 2, minutes: 2, hours: 2, hour: 2, area: 3, breakfast: 2, basketball: 3, homework: 2, lunchbox: 2, lifetime: 2, neighbour: 2, camera: 3, animal: 3, "i'm": 1, table: 2, little: 2, bicycle: 3, temple: 2, battle: 2, puzzle: 2, turtle: 2, nobody: 3, scissors: 2, alive: 2, before: 2, inside: 2, meera: 2, zara: 2, maya: 2, ravi: 2, superpower: 4 };
  Y.syl = w => { w = w.toLowerCase().replace(/[^a-z']/g, ''); if (ODD[w]) return ODD[w]; let n = (w.replace(/'s$/, '').match(/[aeiouy]+/g) || []).length; if (/[^aeiouy]e$/.test(w) && !/[^aeiouy]le$/.test(w)) n--; if (/[^aeioutd]ed$/.test(w)) n--; if (/(?:[^aeiouscxzh]|[^cs]h)es$/.test(w) && n > 1) n--; return Math.max(1, n); };
  const LIGHT = /^(a|an|the|i|it|its|is|was|were|are|of|my|our|your|his|her|and|to|in|on|at|for|but|so|or|as|we|he|she|they|you|that|this|there|had|has|have|be|with|from|did|do)$/i;
  /* how much of the talking time each word usually takes (the last word is stretched) */
  Y.weights = words => words.map((w, i) => (LIGHT.test(w) ? .62 : Y.syl(w) * .95 + .45) * (i === words.length - 1 ? 1.5 : 1));
  /* the words split into chunks at the chosen slots */
  Y.chunks = (words, slots) => { const out = []; let from = 0; [...slots].sort((a, b) => a - b).forEach(s => { out.push(words.slice(from, s + 1)); from = s + 1; }); out.push(words.slice(from)); return out; };
  Y.marked = (words, slots) => Y.chunks(words, slots).map(c => c.join(' ')).join(' ‖ ');
  Y.same = (a, b) => a.length === b.length && [...a].sort((x, y) => x - y).join() === [...b].sort((x, y) => x - y).join();

  /* ---------- saving ---------- */
  const KEY = 'talk-of-the-yaks-v1', blank = () => ({ goals: 0, guess: null, rule: false, rounds: 0, best: 0, log: [], takes: [], lamps: [0, 0, 0, 0], seen: {}, step: 'try' });
  Y.KEY = KEY; Y.blank = blank; Y.P = blank();
  try { Object.assign(Y.P, JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch { /* first visit, or saving is blocked */ }
  Y.save = () => { try { Y.P.log = Y.P.log.slice(-400); Y.P.takes = Y.P.takes.slice(-120); root.localStorage.setItem(KEY, JSON.stringify(Y.P)); } catch { /* the app works without saving */ } };
  Y.wipe = () => { Object.keys(Y.P).forEach(k => delete Y.P[k]); Object.assign(Y.P, blank()); Y.save(); };

  /* recordings the learner chose to keep: only in this browser */
  const db = () => new Promise((ok, no) => { const r = root.indexedDB.open('talk-of-the-yaks', 1); r.onupgradeneeded = () => r.result.createObjectStore('takes', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const act = async (mode, f) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('takes', mode), q = f(t.objectStore('takes')); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }); } finally { d.close(); } };
  Y.tapes = { put: x => act('readwrite', s => s.put(x)), all: () => act('readonly', s => s.getAll()), del: id => act('readwrite', s => s.delete(id)), clear: () => act('readwrite', s => s.clear()) };

  Y.icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', on: '<path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>', off: '<path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor"/><path d="M16.5 9.5l5 5m0-5l-5 5"/>',
    mic: '<rect x="8.5" y="3" width="7" height="11.5" rx="3.5" fill="currentColor"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V21.5"/>', horn: '<path d="M3 11.5h7c4 0 6-2.5 10-6v13c-4-3.5-6-6-10-6H3z" fill="currentColor"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>', focus: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    say: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8.5 10.5h7"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', bin: '<path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/>', bulb: '<path d="M9 17h6M10 20.5h4M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z"/>', lamp: '<path d="M8 8h8l1.5 9h-11zM12 8V4M9 20h6"/>'
  }[n] || ''}</svg>`;
  if (typeof module !== 'undefined') module.exports = Y;
})(typeof window !== 'undefined' ? window : globalThis);
