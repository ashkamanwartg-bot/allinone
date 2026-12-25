/* Workbook home, 10-level chapter trail, and 3-card interactive Study Lesson deck. */

import { TOPICS, TOPIC_MAP } from '../topics/index.js';
import { UNIT_COUNT, unitParts } from '../mixed.js';
import { store, PASS_STARS } from '../store.js';
import { STRANDS, esc, pip, starRow, levelStars, speak, stopSpeech, stripHtml, toast } from '../ui.js';

export function applyStrandTheme(strandKey = 'number') {
  const s = STRANDS[strandKey] || STRANDS.number;
  document.documentElement.style.setProperty('--accent', s.color);
  document.documentElement.style.setProperty('--accent-soft', s.soft);
}

function findRecommendedStep() {
  const last = store.lastActivity();
  if (last && last.kind === 'topic' && TOPIC_MAP[last.id]) {
    const t = TOPIC_MAP[last.id];
    const lv = store.nextLevel(t.id);
    return {
      kicker: 'Continue where you left off',
      icon: t.icon,
      strand: t.strand,
      title: `${t.title} · Level ${lv}`,
      sub: t.levels[lv - 1]?.title || t.blurb,
      href: `#/topic/${t.id}/level/${lv}`,
      learnHref: `#/topic/${t.id}`
    };
  }
  const firstOpen = TOPICS.find((t) => store.levelsPassed(t.id) < 10) || TOPICS[0];
  const lv = store.nextLevel(firstOpen.id);
  const neverStarted = store.totals().answered === 0;
  return {
    kicker: neverStarted ? 'Start your workbook adventure' : 'Recommended next level',
    icon: firstOpen.icon,
    strand: firstOpen.strand,
    title: `${firstOpen.title} · Level ${lv}`,
    sub: firstOpen.levels[lv - 1]?.title || firstOpen.blurb,
    href: neverStarted ? `#/topic/${firstOpen.id}/learn` : `#/topic/${firstOpen.id}/level/${lv}`,
    ctaLabel: neverStarted ? 'Study & Start ▶' : 'Continue ▶',
    learnHref: `#/topic/${firstOpen.id}`
  };
}

export function renderHome(view) {
  const student = store.current();
  const totals = store.totals();
  const rec = findRecommendedStep();
  applyStrandTheme(rec.strand);

  let unitPartsDone = 0;
  let unitPartsTotal = 0;
  for (let u = 1; u <= UNIT_COUNT; u += 1) {
    const parts = unitParts(u);
    const saved = store.unit(u);
    unitPartsTotal += parts.length;
    parts.forEach((pt) => {
      if (saved[pt.id]?.stars >= PASS_STARS) unitPartsDone += 1;
    });
  }

  const strandOrder = ['number', 'measurement', 'space', 'statistics', 'problem'];
  const strandBlocks = strandOrder
    .map((sk) => {
      const s = STRANDS[sk];
      const list = TOPICS.filter((t) => t.strand === sk);
      const rows = list
        .map((t) => {
          const recTopic = store.topic(t.id);
          const stars = store.topicStars(t.id);
          const passed = store.levelsPassed(t.id);
          const pips = Array.from({ length: 10 }, (_, i) => {
            const done = (recTopic.levels[i + 1]?.stars || 0) >= PASS_STARS;
            return `<span class="pip-dot ${done ? 'is-done' : ''}" style="--c:${s.color}"></span>`;
          }).join('');
          return `
            <a class="chapter-row" href="#/topic/${t.id}">
              <span class="chapter-icon" style="background:${s.soft}">${t.icon}</span>
              <div>
                <h4>${esc(t.title)}</h4>
                <p>${esc(t.blurb)}</p>
                <div class="pips" aria-label="${passed} of 10 levels completed">${pips}</div>
              </div>
              <div class="chapter-side">
                <span>★ ${stars}/30</span>
                <span class="go" aria-hidden="true">▸</span>
              </div>
            </a>`;
        })
        .join('');
      return `
        <section class="strand-block">
          <div class="strand-head">
            <span class="strand-dot" style="background:${s.color}"></span>
            <h3>${esc(s.label)}</h3>
          </div>
          <div class="chapter-list">${rows}</div>
        </section>`;
    })
    .join('');

  view.innerHTML = `
    <div class="hello">
      ${pip('happy', 74)}
      <div>
        <h1>G'day, ${esc(student?.name || 'Explorer')}!</h1>
        <p style="color:var(--ink-2)">Year 1 Advanced Mathematics · Pick a chapter or keep climbing levels.</p>
      </div>
      <div class="hello-stats">
        <div class="stat-chip"><b>★ ${totals.stars}</b><span>Stars</span></div>
        <div class="stat-chip"><b>${totals.levels}/160</b><span>Levels</span></div>
        <div class="stat-chip"><b>${totals.todayQs}</b><span>Today</span></div>
        <div class="stat-chip"><b>${totals.streak}🔥</b><span>Day streak</span></div>
      </div>
    </div>

    <section class="continue panel" aria-label="Recommended next activity">
      <div class="continue-icon" aria-hidden="true">${rec.icon}</div>
      <div>
        <div class="continue-kicker">${esc(rec.kicker)}</div>
        <h2>${esc(rec.title)}</h2>
        <p>${esc(rec.sub)}</p>
      </div>
      <a class="btn btn-go btn-big" href="${rec.href}">${rec.ctaLabel || 'Continue ▶'}</a>
    </section>

    <div class="section-title">
      <h2>📚 Section 1 · Topic Chapters</h2>
      <span>16 chapters · 10 progressive levels each (★★★ → ★★★★★)</span>
    </div>
    ${strandBlocks}

    <div class="section-title">
      <h2>🧩 Section 2 · Mixed-Strand Units 1–30</h2>
      <span>Interleaved revision across all strands + Part C &amp; Part D challenges</span>
    </div>
    <section class="units-teaser panel">
      <div class="continue-icon" style="background:#CFFAFE" aria-hidden="true">🧩</div>
      <div>
        <h3>30 Graded Workbook Units</h3>
        <p>Parts A &amp; B in every unit, plus Part C Problem Solving and Part D Extra Challenges in odd units (${unitPartsDone}/${unitPartsTotal} parts passed).</p>
      </div>
      <a class="btn btn-primary btn-big" href="#/units">Open Mixed Units ▸</a>
    </section>
  `;
}

export function renderChapter(view, topic, app) {
  applyStrandTheme(topic.strand);
  const s = STRANDS[topic.strand] || STRANDS.number;
  const stars = store.topicStars(topic.id);
  const passed = store.levelsPassed(topic.id);
  const nextLv = store.nextLevel(topic.id);

  const bands = [
    { from: 1, to: 3, label: 'Levels 1–3 · ★★★ Warm-Up Extension' },
    { from: 4, to: 7, label: 'Levels 4–7 · ★★★★ Advanced Application' },
    { from: 8, to: 10, label: 'Levels 8–10 · ★★★★★ Most Advanced Challenge' }
  ];

  let trailHtml = '';
  bands.forEach((b) => {
    trailHtml += `<div class="trail-band">${b.label}</div>`;
    for (let n = b.from; n <= b.to; n += 1) {
      const lv = topic.levels[n - 1];
      const rec = store.level(topic.id, n);
      const earned = rec?.stars || 0;
      const unlocked = store.isLevelUnlocked(topic.id, n);
      const done = earned >= PASS_STARS;
      const isNext = unlocked && n === nextLv && !done;
      const diff = '★'.repeat(levelStars(n));
      trailHtml += `
        <button type="button"
          class="level-node ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''} ${unlocked ? '' : 'is-locked'}"
          data-lv="${n}"
          data-unlocked="${unlocked}"
          aria-label="Level ${n}: ${esc(lv.title)}, ${unlocked ? `${earned} of 3 stars` : 'locked'}">
          ${unlocked ? '' : '<span class="lock" aria-hidden="true">🔒</span>'}
          <span class="level-num">${n}</span>
          <span class="diff">${diff}</span>
          <span class="level-title">${esc(lv.title)}</span>
          ${starRow(earned, 3)}
        </button>`;
    }
  });

  view.innerHTML = `
    <a class="back-link" href="#/">← Back to Workbook</a>
    <section class="chapter-hero panel">
      <div class="big-icon" aria-hidden="true">${topic.icon}</div>
      <div>
        <div class="strand-label">${esc(s.label)} · ${passed}/10 levels · ★ ${stars}/30</div>
        <h1>${esc(topic.title)}</h1>
        <p>${esc(topic.blurb)}</p>
        <div class="hero-actions">
          <a class="btn btn-soft btn-big" href="#/topic/${topic.id}/learn">📖 Lesson Cards (${topic.learn.length})</a>
          <a class="btn btn-go btn-big" href="#/topic/${topic.id}/level/${nextLv}">▶ Practise Level ${nextLv}</a>
        </div>
      </div>
    </section>

    <div class="trail">${trailHtml}</div>
  `;

  view.querySelector('.trail').addEventListener('click', (e) => {
    const node = e.target.closest('[data-lv]');
    if (!node) return;
    const n = Number(node.dataset.lv);
    if (node.dataset.unlocked !== 'true') {
      app.audio.wrong();
      toast(`Earn 2 stars on Level ${n - 1} first (or unlock all levels in ⚙️ Settings).`);
      return;
    }
    app.audio.tap();
    window.location.hash = `#/topic/${topic.id}/level/${n}`;
  });
}

export function renderLearn(view, topic, app) {
  applyStrandTheme(topic.strand);
  let idx = 0;
  const cards = topic.learn;
  const nextLv = store.nextLevel(topic.id);

  function draw() {
    const c = cards[idx];
    const last = idx === cards.length - 1;
    view.innerHTML = `
      <div class="learn">
        <a class="back-link" href="#/topic/${topic.id}">← Back to ${esc(topic.title)}</a>
        <section class="learn-card panel">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="learn-count">${topic.icon} ${esc(topic.title)} · Idea ${idx + 1} of ${cards.length}</span>
            <button type="button" class="btn btn-icon btn-soft" id="sayLearnBtn" aria-label="Read lesson card aloud">🔊</button>
          </div>
          <h2>${esc(c.title)}</h2>
          ${c.visual ? `<div class="learn-visual">${c.visual}</div>` : ''}
          <p class="learn-text">${c.text}</p>
          <div class="learn-nav">
            <button type="button" class="btn btn-soft" id="prevCard" ${idx === 0 ? 'disabled' : ''}>← Back</button>
            <div class="learn-dots" aria-hidden="true">
              ${cards.map((_, i) => `<span class="${i === idx ? 'is-on' : ''}"></span>`).join('')}
            </div>
            ${last
              ? `<a class="btn btn-go btn-big" href="#/topic/${topic.id}/level/${nextLv}">Start Level ${nextLv} ▶</a>`
              : '<button type="button" class="btn btn-primary btn-big" id="nextCard">Next idea ▶</button>'}
          </div>
        </section>
      </div>
    `;
    view.querySelector('#sayLearnBtn').addEventListener('click', () => speak(`${c.title}. ${stripHtml(c.text)}`));
    view.querySelector('#prevCard')?.addEventListener('click', () => {
      if (idx > 0) {
        stopSpeech();
        app.audio.tap();
        idx -= 1;
        draw();
      }
    });
    view.querySelector('#nextCard')?.addEventListener('click', () => {
      if (idx < cards.length - 1) {
        stopSpeech();
        app.audio.pluck(idx + 3);
        idx += 1;
        draw();
      }
    });
    if (store.settings.autoRead) speak(`${c.title}. ${stripHtml(c.text)}`);
  }

  draw();
  return () => stopSpeech();
}
