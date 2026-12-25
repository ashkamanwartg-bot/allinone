/* Back-of-book Diagnostic Marking Grid & Student Progress Report. */

import { TOPICS } from '../topics/index.js';
import { UNIT_COUNT, unitParts } from '../mixed.js';
import { store, PASS_STARS } from '../store.js';
import { applyStrandTheme } from './workbook.js';
import { STRANDS, esc } from '../ui.js';

export function renderProgress(view) {
  applyStrandTheme('problem');
  const student = store.current();
  const totals = store.totals();
  const acc = totals.answered ? Math.round((totals.firstTry / totals.answered) * 100) : 0;

  let unitPartsDone = 0;
  let unitPartsTotal = 0;
  for (let u = 1; u <= UNIT_COUNT; u += 1) {
    const ps = unitParts(u);
    const saved = store.unit(u);
    unitPartsTotal += ps.length;
    ps.forEach((pt) => {
      if ((saved[pt.id]?.stars || 0) >= PASS_STARS) unitPartsDone += 1;
    });
  }

  // Pick 3 helpful focus suggestions (started-but-low-accuracy or least-progressed topics)
  const ranked = TOPICS.map((t) => {
    const rec = store.topic(t.id);
    const passed = store.levelsPassed(t.id);
    const tAcc = rec.answered ? rec.firstTry / rec.answered : 1;
    return { t, passed, stars: store.topicStars(t.id), answered: rec.answered, tAcc };
  })
    .filter((x) => x.passed < 10)
    .sort((a, b) => a.tAcc - b.tAcc || a.passed - b.passed)
    .slice(0, 3);

  const focusHtml = ranked.length
    ? `<div class="focus-list">${ranked
        .map(({ t, passed }) => {
          const s = STRANDS[t.strand];
          const lv = store.nextLevel(t.id);
          return `
            <a class="focus-item panel" href="#/topic/${t.id}/level/${lv}">
              <span class="chapter-icon" style="background:${s.soft}">${t.icon}</span>
              <div>
                <b>${esc(t.title)}</b><br/>
                <small>Next: Level ${lv} (${passed}/10 passed)</small>
              </div>
              <span aria-hidden="true">▶</span>
            </a>`;
        })
        .join('')}</div>`
    : '<p class="panel" style="padding:1rem">🏆 Every single chapter level has been mastered!</p>';

  const rowsHtml = TOPICS.map((t) => {
    const s = STRANDS[t.strand];
    const rec = store.topic(t.id);
    const passed = store.levelsPassed(t.id);
    const stars = store.topicStars(t.id);
    const tAcc = rec.answered ? `${Math.round((rec.firstTry / rec.answered) * 100)}%` : '—';
    return `
      <tr>
        <td><a href="#/topic/${t.id}" style="color:inherit;text-decoration:none">${t.icon} <b>${esc(t.title)}</b></a></td>
        <td class="hide-sm"><span class="strand-dot" style="display:inline-block;vertical-align:middle;width:0.75rem;height:0.75rem;background:${s.color}"></span> ${esc(s.label)}</td>
        <td>
          <span class="bar-mini" aria-hidden="true"><i style="width:${passed * 10}%"></i></span>
          <span style="margin-left:0.4rem">${passed}/10</span>
        </td>
        <td>★ ${stars}/30</td>
        <td class="hide-sm">${tAcc}</td>
      </tr>`;
  }).join('');

  view.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;margin-bottom:1rem">
      <div>
        <div class="strand-label">Diagnostic Marking Grid</div>
        <h1>${esc(student?.avatar || '🐨')} ${esc(student?.name || 'Student')}'s Progress</h1>
      </div>
      <button type="button" class="btn btn-soft no-print" id="printBtn">🖨️ Print Report</button>
    </div>

    <div class="kpis">
      <div class="kpi panel"><b>★ ${totals.stars}</b><span>Total Stars</span></div>
      <div class="kpi panel"><b>${totals.levels}/160</b><span>Chapter Levels</span></div>
      <div class="kpi panel"><b>${unitPartsDone}/${unitPartsTotal}</b><span>Mixed Unit Parts</span></div>
      <div class="kpi panel"><b>${acc}%</b><span>First-Try Accuracy</span></div>
      <div class="kpi panel"><b>${totals.answered}</b><span>Questions Answered</span></div>
    </div>

    <div class="section-title no-print">
      <h2>🎯 Recommended Next Practice</h2>
      <span>Tap any card to jump straight in</span>
    </div>
    <div class="no-print">${focusHtml}</div>

    <div class="section-title">
      <h2>📋 Chapter-by-Chapter Marking Grid</h2>
      <span>All 16 workbook chapters across the Australian Curriculum strands</span>
    </div>
    <table class="report">
      <thead>
        <tr>
          <th>Chapter</th>
          <th class="hide-sm">Strand</th>
          <th>Levels Passed</th>
          <th>Stars</th>
          <th class="hide-sm">First-Try</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  view.querySelector('#printBtn')?.addEventListener('click', () => window.print());
}
