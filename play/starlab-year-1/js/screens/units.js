/* Section 2 — Mixed Units 1–30 overview and individual unit Parts A/B/C/D view. */

import { UNIT_COUNT, unitParts, unitStars, unitLevel } from '../mixed.js';
import { store, PASS_STARS } from '../store.js';
import { applyStrandTheme } from './workbook.js';
import { esc, starRow, toast } from '../ui.js';

export function renderUnits(view, app) {
  applyStrandTheme('measurement');

  const bands = [
    { title: 'Units 1–10 · ★★★ Introductory Mixed Extension', from: 1, to: 10, color: '#FACC15' },
    { title: 'Units 11–20 · ★★★★ Advanced Mixed Extension', from: 11, to: 20, color: '#38BDF8' },
    { title: 'Units 21–30 · ★★★★★ Most Advanced Mixed Extension', from: 21, to: 30, color: '#C084FC' }
  ];

  const bandsHtml = bands
    .map((b) => {
      let stamps = '';
      for (let u = b.from; u <= b.to; u += 1) {
        const parts = unitParts(u);
        const rec = store.unit(u);
        const unlocked = store.isUnitUnlocked(u);
        const bars = parts
          .map((pt) => `<i class="${(rec[pt.id]?.stars || 0) >= PASS_STARS ? 'is-done' : ''}" title="${pt.title}"></i>`)
          .join('');
        stamps += `
          <a class="stamp ${unlocked ? '' : 'is-locked'}" href="#/unit/${u}" data-u="${u}" data-unlocked="${unlocked}">
            <small>${'★'.repeat(unitStars(u))} ${unlocked ? '' : '🔒'}</small>
            <b>${u}</b>
            <small>${u % 2 === 1 ? 'Parts A·B·C·D' : 'Parts A·B'}</small>
            <span class="parts" aria-hidden="true">${bars}</span>
          </a>`;
      }
      return `
        <section class="band">
          <div class="band-head">
            <span class="strand-dot" style="background:${b.color}"></span>
            <h3>${b.title}</h3>
          </div>
          <div class="stamps">${stamps}</div>
        </section>`;
    })
    .join('');

  view.innerHTML = `
    <a class="back-link" href="#/">← Back to Workbook</a>
    <section class="chapter-hero panel" style="margin-bottom:1.4rem">
      <div class="big-icon" style="background:#CFFAFE" aria-hidden="true">🧩</div>
      <div>
        <div class="strand-label">Section 2 · Core Graded Program</div>
        <h1>Mixed-Strand Units 1–30</h1>
        <p>Every unit mixes Number, Measurement, Space, Data and Chance in <b>Parts A &amp; B</b>. Odd-numbered units also include <b>Part C (Problem Solving)</b> and <b>Part D (Extra Challenges)</b>.</p>
      </div>
    </section>
    ${bandsHtml}
  `;

  view.addEventListener('click', (e) => {
    const st = e.target.closest('[data-u]');
    if (!st) return;
    if (st.dataset.unlocked !== 'true') {
      e.preventDefault();
      const u = Number(st.dataset.u);
      app.audio.wrong();
      toast(`Earn 2 stars on Unit ${u - 1} Part A first (or unlock all in ⚙️ Settings).`);
    }
  });
}

export function renderUnitDetail(view, u) {
  applyStrandTheme(u <= 10 ? 'number' : u <= 20 ? 'measurement' : 'space');
  const parts = unitParts(u);
  const rec = store.unit(u);
  const lv = unitLevel(u);
  const starsTag = '★'.repeat(unitStars(u));

  const rows = parts
    .map((pt) => {
      const earned = rec[pt.id]?.stars || 0;
      return `
        <div class="part-row panel">
          <div class="part-badge">${pt.id}</div>
          <div>
            <h3>${esc(pt.title)} · ${pt.count} questions</h3>
            <p>${esc(pt.desc)}</p>
          </div>
          ${starRow(earned, 3)}
          <a class="btn ${earned >= PASS_STARS ? 'btn-soft' : 'btn-go'} btn-big" href="#/unit/${u}/${pt.id}">
            ${earned ? 'Practise again ▶' : 'Start ▶'}
          </a>
        </div>`;
    })
    .join('');

  view.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.6rem">
      <a class="back-link" style="margin:0" href="#/units">← All 30 Mixed Units</a>
      <div style="display:flex;gap:0.5rem">
        ${u > 1 ? `<a class="btn btn-soft" href="#/unit/${u - 1}">← Unit ${u - 1}</a>` : ''}
        ${u < UNIT_COUNT && store.isUnitUnlocked(u + 1) ? `<a class="btn btn-soft" href="#/unit/${u + 1}">Unit ${u + 1} →</a>` : ''}
      </div>
    </div>

    <section class="chapter-hero panel">
      <div class="big-icon" aria-hidden="true">${u}</div>
      <div>
        <div class="strand-label">${starsTag} · Draws from Level ${lv}–${Math.min(10, lv + 1)} across all strands</div>
        <h1>Mixed Unit ${u}</h1>
        <p>${u % 2 === 1
          ? 'Odd unit: complete Parts A & B for mixed fluency, then tackle Part C Problem Solving and Part D Extra Challenges!'
          : 'Even unit: complete Part A and the harder Part B across every Year 1 maths strand.'}</p>
      </div>
    </section>

    <div class="part-list">${rows}</div>
  `;
}
