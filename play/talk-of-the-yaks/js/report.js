/* Turns what was saved into something a teacher can use. No page code here, so it also runs in the tests. */
(function (root) {
  const Y = root.Y || require('./tasks.js');
  const LEN = { 'half a second': .5, 'one second': 1, 'three seconds': 3 };
  /* the habits we can recognise in a wrong answer, and what to do about each */
  Y.HABITS = {
    cut: ['Stops in the middle of a phrase', 'Read the word on each side of the gap as a pair, like "my lunchbox". If the pair belongs together, the silence has to move.'],
    early: ['Stops at a natural breath, too early', 'Ask which word would make a friend gasp. Put a finger on it. The silence goes right before the finger.'],
    late: ['Starts the surprise, then stops', 'Cover the last words with a hand. Say what you can still see, stop, then lift the hand.'],
    none: ['Leaves no silence at all', 'Say the line both ways yourself and ask which speaker they would rather listen to.'],
    short: ['Makes the silence too short', 'Stand face to face. Count "one yak" in your head together before the last words.'],
    long: ['Makes the silence too long', 'Compare a shopping list with a big question. Which one needs thinking time?'],
    closed: ['Closes a silence that was helping', 'Before closing a gap, ask what the hall is doing in it. Wondering or feeling something? Then keep it.'],
    meaning: ['Groups the words for the other meaning', 'Say both versions aloud and ask who is doing what in each one.'],
    key: ['Spends silences on small breaths', 'Ask what the whole speech is about in three words. The best silence is next to those words.'],
    hum: ['Did not find the hum', 'Play it again with eyes closed and raise a hand when the Drone hums.'],
    why: ['Not sure what a silence does', 'Ask what the hall is doing while it waits: wondering, feeling something, or answering in their heads?']
  };
  /* what the learner sees is saved as text, so read the silences back out of it */
  Y.readGiven = (words, t) => { let len = null; const m = t.match(/^(.*) \((.+)\)$/); if (m && LEN[m[2]]) { len = LEN[m[2]]; t = m[1]; } if (t.replace(/ ‖ /g, ' ') !== words.join(' ')) return null; const slots = []; let n = -1; const parts = t.split(' ‖ '); parts.forEach((p, i) => { n += p.split(' ').length; if (i < parts.length - 1) slots.push(n); }); return { slots, len }; };
  Y.habit = (e, given) => {
    const q = Y.make(e.id, e.i, e.seed), s = q.s; if (q.kind === 'hum') return 'hum'; if (q.kind === 'long') return LEN[given] == null ? null : LEN[given] > q.len ? 'long' : 'short'; if (q.reasons && q.reasons.includes(given)) return 'why';
    const g = Y.readGiven(s.words, given); if (!g) return null; const no = g.slots.filter(k => !s.good.includes(k) && !s.fair.includes(k)); if (!g.slots.length) return 'none'; if (q.id === 'meaning') return 'meaning'; if (q.kind === 'close') return q.answer.some(k => !g.slots.includes(k)) ? 'closed' : 'cut';
    if (q.id === 'three') return no.length ? 'cut' : g.slots.length < 3 ? null : 'key'; if (q.id === 'repair' || q.kind === 'pick') return 'cut'; const k = g.slots[0]; if (s.fair.includes(k)) return 'early'; if (!s.good.includes(k)) return k > s.good[0] ? 'late' : 'cut'; return q.needLen && g.len !== q.len ? (g.len > q.len ? 'long' : 'short') : null;
  };
  Y.habits = log => { const n = {}; log.forEach(e => (e.given || []).forEach(g => { const h = Y.habit(e, g); if (h) (n[h] ||= { id: h, n: 0, eg: null }, n[h].n++, n[h].eg = { e, g }); })); return Object.values(n).sort((a, b) => b.n - a.n); };
  /* secure: the last two goes were both right first time, without a hint */
  Y.level = goes => { if (!goes.length) return 'new'; const two = goes.slice(-2); if (two.length === 2 && two.every(e => e.first)) return 'secure'; return goes[goes.length - 1].first ? 'once' : goes[goes.length - 1].ok ? 'helped' : 'again'; };
  Y.LEVEL = { secure: 'Secure', once: 'Right once', helped: 'Got there with help', again: 'Try together', new: 'Not tried' };
  Y.byTask = log => Y.ORDER.map(id => { const goes = log.filter(e => e.id === id); return { id, task: Y.task(id), goes, level: Y.level(goes), first: goes.filter(e => e.first).length, hints: goes.reduce((s, e) => s + (e.hints || 0), 0) }; });
  Y.isHorn = t => t.how === 'horn';
  Y.longest = t => (t.pauses || []).reduce((m, p) => !m || p.s > m.s ? p : m, null);
  /* the most useful next thing, from what happened most */
  Y.advice = P => {
    const out = [], hab = Y.habits(P.log || []).filter(h => h.n >= 2), says = (P.takes || []).slice(-6), miss = {}; says.forEach(t => { if (!t.ok) miss[t.code] = (miss[t.code] || 0) + 1; }); const top = Object.entries(miss).sort((a, b) => b[1] - a[1])[0];
    if (hab[0]) out.push([Y.HABITS[hab[0].id][0], Y.HABITS[hab[0].id][1]]);
    const SAID = { rush: ['Speaks the line in one breath', 'Say the line together, and both freeze before the last words. Freezing is easier than waiting.'], place: ['Speaks with the silence in another place', 'Put a pen on the table between two word cards. The pen is the silence. Move it, then say the line.'], short: ['Right place, but a very short silence', 'It feels much longer to the speaker. Play their recording back and let them hear how short it is.'], long: ['Right place, but a very long silence', 'Try it again while you slowly nod once. Speak when the nod ends.'], many: ['Stops in extra places', 'Ask them to run straight from the start to the one place that matters.'] };
    if (top && SAID[top[0]]) out.push(SAID[top[0]]);
    const weak = Y.byTask(P.log || []).filter(b => b.level === 'again' || b.level === 'helped'); if (!hab[0] && weak[0]) out.push([`Do "${weak[0].task.name}" again`, weak[0].task.hint]);
    if (!says.length && (P.log || []).length) out.push(['Nothing said aloud yet', 'Start with the empty hall, or with the horn. Stay in the room, but look away while they speak.']);
    if (!out.length && says.some(t => t.ok)) out.push(['Ready for a real story', 'Ask for a true story of three sentences, with one planned silence. Tell one yourself first.']);
    return out.slice(0, 3);
  };
  if (typeof module !== 'undefined') module.exports = Y;
})(typeof window !== 'undefined' ? window : globalThis);
