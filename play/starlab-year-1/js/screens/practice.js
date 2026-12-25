/* ==========================================================================
   PRACTICE ENGINE — focus mode, one question at a time.
   Two tries per question: 1st try correct = 1 point, 2nd try = ½ point.
   After a wrong 1st try the hint is shown; after a wrong 2nd try the worked
   solution is revealed. Results screen lists every question to review.
   ========================================================================== */

import { createInput, WIDE_KINDS } from '../inputs.js';
import { questionKey } from '../util.js';
import { h, esc, pip, speak, stopSpeech, stripHtml, starRow, confetti } from '../ui.js';
import { starsFor, store } from '../store.js';

const PRAISE = ['Brilliant!', 'Spot on!', 'Super thinking!', 'You got it!', 'Fantastic!', 'Ace work!', 'Beautiful maths!'];
const SPLIT_KINDS = new Set(['number', 'choice', 'tens-ones', 'clock', 'shade', 'array', 'grid', 'blanks']);

// "1 coins" → "1 coin"
const one = (s) => String(s)
  .replace(/(^|[^\d.,:])(1(?:<\/b>)?(?: more)?) (rod|cube|coin|cup|paperclip|icon|lot|way|number|ten|one|block|part|triangle|circle|oval|square|rectangle)s\b/g, '$1$2 $3')
  .replace(/There are (<b>)?1(?!\d)/g, 'There is $11').replace(/and (<b>)?1(<\/b>)? are\b/g, 'and $11$2 is');

function buildQuestions(slots, topicOf) {
  const seen = new Set();
  const out = [];
  slots.forEach((slot) => {
    const topic = topicOf(slot.topicId);
    const lv = topic && topic.levels[slot.level - 1];
    if (!lv) return;
    for (let tries = 0; tries < 25; tries += 1) {
      let q;
      try {
        q = lv.gen();
      } catch (e) {
        console.warn(`Generator error in ${slot.topicId} L${slot.level}`, e);
        continue;
      }
      const key = questionKey(q);
      if (!seen.has(key) || tries === 24) {
        seen.add(key);
        out.push({ ...q, explain: one(q.explain), topicId: slot.topicId, level: slot.level, topicTitle: topic.title });
        break;
      }
    }
  });
  return out;
}

/**
 * opts: { title, subtitle, exitHref, slots, topicOf, onRecord(stats) -> info, nextAction(stars, info) -> {label, href} | null, retry() }
 */
export function runSession(view, app, opts) {
  const questions = buildQuestions(opts.slots, opts.topicOf);
  const total = questions.length;
  const results = [];
  const started = Date.now();
  let idx = 0;
  let attempts = 0;
  let ctrl = null;
  let state = 'idle'; // idle | retry | good | reveal
  let padOpen = false;

  document.body.classList.add('is-focus');

  const settings = store.settings;

  function progressHtml() {
    return questions
      .map((_, i) => {
        const r = results[i];
        const cls = r ? (r.firstTry ? 'is-good' : r.correct ? 'is-half' : 'is-miss') : i === idx ? 'is-now' : '';
        return `<span class="${cls}"></span>`;
      })
      .join('');
  }

  function renderQuestion() {
    const q = questions[idx];
    attempts = 0;
    state = 'idle';
    const kind = q.input.kind;
    const split = Boolean(q.visual) && SPLIT_KINDS.has(kind) && !WIDE_KINDS.has(kind);
    view.innerHTML = `
      <div class="play">
        <div class="play-top">
          <a class="btn btn-icon btn-soft" id="exitBtn" href="${opts.exitHref}" aria-label="Leave practice">✕</a>
          <div class="play-title"><b>${esc(opts.title)}</b><span>${esc(opts.subtitle)} · Question ${idx + 1} of ${total}</span></div>
          <div class="progress" aria-hidden="true">${progressHtml()}</div>
          <button type="button" class="btn btn-icon btn-soft" id="padBtn" aria-pressed="${padOpen}" title="Working-out pad (W)">✏️</button>
        </div>
        <section class="q-card panel" aria-labelledby="qPrompt">
          <div class="q-head">
            <span class="q-num" aria-hidden="true">${idx + 1}</span>
            <h1 class="q-prompt" id="qPrompt">${q.prompt}</h1>
            <button type="button" class="btn btn-icon btn-soft say-btn" id="sayBtn" aria-label="Read the question aloud" title="Read aloud (R)">🔊</button>
          </div>
          <div class="q-body ${split ? 'split' : ''}">
            ${q.visual ? `<div class="q-visual">${q.visual}</div>` : ''}
            <div class="q-input" id="qInput"></div>
          </div>
        </section>
        <div class="sheet" id="sheet"></div>
      </div>`;

    ctrl = createInput(q.input, { audio: app.audio, onChange: updateCheck });
    view.querySelector('#qInput').appendChild(ctrl.el);
    view.querySelector('#sayBtn').addEventListener('click', () => speak(q.say || stripHtml(q.prompt)));
    view.querySelector('#padBtn').addEventListener('click', togglePad);
    view.querySelector('#exitBtn').addEventListener('click', (e) => {
      if (results.length > 0 && !window.confirm('Leave this practice? Your answers so far will not be saved.')) e.preventDefault();
    });
    app.pad.reset();
    renderSheet();
    if (settings.autoRead) speak(q.say || stripHtml(q.prompt));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function renderSheet(extra = {}) {
    const sheet = view.querySelector('#sheet');
    const q = questions[idx];
    sheet.className = 'sheet';
    if (state === 'idle' || state === 'retry') {
      if (state === 'retry') sheet.classList.add('is-retry');
      else if (extra.hint) sheet.classList.add('is-hint');
      const msg = state === 'retry'
        ? `<div class="fb">${pip('think', 60)}<div><div class="fb-title">Not quite — try again!</div><div class="fb-text">💡 ${q.hint}</div></div></div>`
        : extra.hint
          ? `<div class="fb">${pip('think', 60)}<div><div class="fb-title">Hint</div><div class="fb-text">${q.hint}</div></div></div>`
          : '<button type="button" class="btn btn-soft" id="hintBtn" title="Hint (H)">💡 Hint</button><span class="spacer"></span>';
      sheet.innerHTML = `<div class="sheet-inner">${msg}<button type="button" class="btn btn-primary btn-big" id="checkBtn" disabled>Check ✓</button></div>`;
      sheet.querySelector('#checkBtn').addEventListener('click', check);
      const hb = sheet.querySelector('#hintBtn');
      if (hb) hb.addEventListener('click', showHint);
      updateCheck();
      return;
    }
    const last = idx === total - 1;
    const nextLabel = last ? 'See my stars ★' : 'Next ▶';
    if (state === 'good') {
      sheet.classList.add('is-good');
      const title = attempts === 0 ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Great fixing!';
      sheet.innerHTML = `<div class="sheet-inner"><div class="fb">${pip('win', 64)}<div><div class="fb-title">${title}</div><div class="fb-text">${q.explain}</div></div></div><button type="button" class="btn btn-go btn-big" id="nextBtn">${nextLabel}</button></div>`;
    } else {
      sheet.classList.add('is-reveal');
      sheet.innerHTML = `<div class="sheet-inner"><div class="fb">${pip('happy', 64)}<div><div class="fb-title">Let's learn this one</div><div class="fb-text">Answer: <span class="fb-answer">${ctrl.answerHtml()}</span><br/>${q.explain}</div></div></div><button type="button" class="btn btn-go btn-big" id="nextBtn">${nextLabel}</button></div>`;
    }
    const nb = sheet.querySelector('#nextBtn');
    nb.addEventListener('click', next);
    nb.focus({ preventScroll: true });
  }

  function updateCheck() {
    const btn = view.querySelector('#checkBtn');
    if (btn && ctrl) btn.disabled = !ctrl.isReady();
  }

  function showHint() {
    app.audio.hint();
    renderSheet({ hint: true });
  }

  function check() {
    if (!ctrl || !ctrl.isReady() || (state !== 'idle' && state !== 'retry')) return;
    const ok = ctrl.check();
    if (ok) {
      results[idx] = { correct: true, firstTry: attempts === 0, given: ctrl.givenHtml() };
      ctrl.lock();
      state = 'good';
      app.audio.correct();
    } else if (attempts === 0) {
      attempts = 1;
      ctrl.markWrong();
      state = 'retry';
      app.audio.wrong();
    } else {
      results[idx] = { correct: false, firstTry: false, given: ctrl.givenHtml() };
      ctrl.reveal();
      ctrl.lock();
      state = 'reveal';
      app.audio.wrong();
    }
    view.querySelector('.progress').innerHTML = progressHtml();
    renderSheet();
  }

  function next() {
    stopSpeech();
    if (idx < total - 1) {
      idx += 1;
      renderQuestion();
    } else {
      finish();
    }
  }

  function togglePad() {
    padOpen = !padOpen;
    app.pad.show(padOpen);
    view.querySelector('#padBtn')?.setAttribute('aria-pressed', String(padOpen));
  }

  function finish() {
    app.pad.show(false);
    document.removeEventListener('keydown', onKey);
    const firstTry = results.filter((r) => r && r.firstTry).length;
    const score = results.reduce((s, r) => s + (r ? (r.firstTry ? 1 : r.correct ? 0.5 : 0) : 0), 0);
    const ms = Date.now() - started;
    const stars = starsFor(score, total);
    const info = opts.onRecord({ score, total, firstTry, ms }) || {};
    app.refreshHeader();
    document.body.classList.remove('is-focus');
    app.audio.complete(stars);
    if (stars >= 2) confetti(settings.calm);

    const title = stars === 3 ? 'Superstar!' : stars === 2 ? 'Great work!' : stars === 1 ? 'Good effort!' : 'Keep practising!';
    const mins = Math.floor(ms / 60000);
    const secs = Math.round((ms % 60000) / 1000);
    const nextA = opts.nextAction ? opts.nextAction(stars, info) : null;
    let note = '';
    if (info.unlockedNext) note = '🔓 The next level is now unlocked!';
    else if (stars < 2 && opts.needsTwoStars) note = 'Get 2 stars to unlock the next level. Read the worked answers below, then try again — you can do it!';
    const misses = questions.map((q, i) => ({ q, r: results[i] })).filter((x) => !x.r || !x.r.firstTry);

    view.innerHTML = `
      <div class="play">
        <section class="results panel">
          ${pip(stars >= 2 ? 'win' : 'happy', 110)}
          <h1>${title}</h1>
          <div class="results-stars">${starRow(stars, 3)}</div>
          <p class="results-note" style="margin-bottom:0.4rem">${esc(opts.title)} · ${esc(opts.subtitle)}</p>
          <div class="results-kpis">
            <div class="stat-chip"><b>${firstTry}/${total}</b><span>First try</span></div>
            <div class="stat-chip"><b>${Math.round((score / total) * 100)}%</b><span>Score</span></div>
            <div class="stat-chip"><b>${mins}:${String(secs).padStart(2, '0')}</b><span>Time</span></div>
          </div>
          ${note ? `<p class="results-note">${note}</p>` : ''}
          <div class="results-actions" style="margin-top:1rem">
            ${nextA ? `<a class="btn btn-go btn-big" href="${nextA.href}">${nextA.label}</a>` : ''}
            <button type="button" class="btn btn-primary btn-big" id="againBtn">↻ Practise again</button>
            <a class="btn btn-soft btn-big" href="${opts.exitHref}">Back</a>
          </div>
        </section>
        ${misses.length ? `<section class="review"><h2>📖 Let's look again (${misses.length})</h2>${misses
          .map(({ q }) => `<div class="review-item"><div class="rq">${q.prompt}</div><div class="ra">${q.explain}</div></div>`)
          .join('')}</section>` : '<section class="review"><h2>🌟 Every question right first time!</h2></section>'}
      </div>`;
    view.querySelector('#againBtn').addEventListener('click', () => opts.retry());
    view.querySelector('.results-actions .btn')?.focus({ preventScroll: true });
  }

  function onKey(e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') {
      if (e.target && e.target.tagName === 'BUTTON' && !e.target.matches('#checkBtn, #nextBtn')) return;
      e.preventDefault();
      if (state === 'good' || state === 'reveal') next();
      else check();
      return;
    }
    if (state !== 'idle' && state !== 'retry') return;
    const k = e.key.toLowerCase();
    if (k === 'h') showHint();
    else if (k === 'r') view.querySelector('#sayBtn')?.click();
    else if (k === 'w') togglePad();
    else if (ctrl && ctrl.handleKey) {
      if (e.key === 'Tab' && !ctrl.handleKey.length) return;
      if (/^\d$/.test(e.key) || e.key === 'Backspace' || e.key === 'ArrowRight') {
        e.preventDefault();
        ctrl.handleKey(e.key);
      }
    }
  }

  if (!total) {
    document.body.classList.remove('is-focus');
    view.innerHTML = `<div class="panel" style="padding:1.5rem">Sorry — this practice could not be prepared. <a href="${opts.exitHref}">Go back</a></div>`;
    return () => {};
  }

  document.addEventListener('keydown', onKey);
  renderQuestion();

  return () => {
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('is-focus');
    app.pad.show(false);
    stopSpeech();
  };
}
