/* Ink World — turns saved progress into numbers. Used by the student's report and by the teacher page. */
(function () {
  'use strict';
  const I = window.INK, pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  function stats(S) {
    const log = S.log || [], places = I.PLACES.map(n => ({ n, tries: 0, ok: 0, hints: 0, ms: 0 })), by = Object.fromEntries(places.map(p => [p.n.id, p])), tags = {}, days = {};
    let ok = 0, hints = 0, ms = 0;
    for (const e of log) { const q = I.get(e.id, e.seed); if (!q) continue; const p = by[q.place], t = Math.min(e.ms || 0, 180000); p.tries++; p.hints += e.hints || 0; p.ms += t; ms += t; hints += e.hints || 0; if (e.ok) { p.ok++; ok++; } else { const g = e.tag || q.tag || 'Needs another look'; (tags[g] = tags[g] || { n: 0, places: new Set(), ex: [] }).n++; tags[g].places.add(p.n.name); if (tags[g].ex.length < 4) tags[g].ex.push(e); } const d = new Date(e.at).toLocaleDateString('en-CA'); days[d] = (days[d] || 0) + 1; }
    const words = Object.entries(S.words || {}), mastered = words.filter(([, w]) => w.ok >= 2 && w.ok > w.no).map(([k]) => k), shaky = words.filter(([, w]) => w.no > 0 && w.ok <= w.no).map(([k]) => k);
    return { total: log.length, ok, pct: pct(ok, log.length), hints, ms, places, tags: Object.entries(tags).sort((a, b) => b[1].n - a[1].n), days, mastered, shaky, done: Object.keys(S.place || {}).length, weak: places.filter(p => p.tries >= 5 && p.ok / p.tries < .6).sort((a, b) => a.ok / a.tries - b.ok / b.tries), strong: places.filter(p => p.tries >= 5 && p.ok / p.tries >= .8), pct2: pct };
  }
  const mins = ms => { const m = Math.round(ms / 60000); return m < 1 ? 'under a minute' : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  function summary(S) {
    const s = stats(S), L = I.LEVELS.find(l => l.id === S.level), word = k => k.split(':')[1];
    return [`*Ink World report${S.name ? ': ' + S.name : ''}*`, `Level: ${L ? L.name : 'not chosen yet'}`, `Places finished: ${s.done} of ${I.PLACES.length}`, `Questions: ${s.total}, right first time: ${s.ok} (${s.pct}%)`, `Hints used: ${s.hints}. Time on questions: ${mins(s.ms)}`, `Words mastered: ${s.mastered.length}${s.mastered.length ? ' (' + s.mastered.slice(-6).map(word).join(', ') + ')' : ''}`, s.strong.length ? `Strong in: ${s.strong.slice(0, 4).map(p => p.n.topic).join(', ')}` : '', s.weak.length ? `Needs more practice: ${s.weak.slice(0, 4).map(p => p.n.topic).join(', ')}` : '', s.shaky.length ? `Words to look at again: ${s.shaky.slice(0, 8).map(word).join(', ')}` : ''].filter(Boolean).join('\n');
  }
  window.InkReport = { stats, summary, mins };
})();
