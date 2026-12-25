/* ==========================================================================
   STARLAB YR·1 — Application Entrypoint, Router, Settings & Working-Out Pad
   ========================================================================== */

import { store, PASS_STARS } from './store.js';
import { audio } from './audio.js';
import { $, $$ } from './ui.js';
import { WorkingOutPad } from './scratchpad.js';
import { TOPIC_MAP } from './topics/index.js';
import { UNIT_COUNT, unitParts, unitSlots, topicOf } from './mixed.js';
import { renderHome, renderChapter, renderLearn } from './screens/workbook.js';
import { renderUnits, renderUnitDetail } from './screens/units.js';
import { renderProgress } from './screens/progress.js';
import { renderProfiles } from './screens/profiles.js';
import { runSession } from './screens/practice.js';

// Ensure at least one student profile exists so first visit opens straight into the workbook
if (!store.current()) {
  if (store.profiles().length) store.selectProfile(store.profiles()[0].id);
  else store.createProfile('Explorer', '🐨');
}

/* ---------- working-out scratchpad wrapper ---------- */
const scratchAside = $('#scratch');
const rawPad = new WorkingOutPad({
  canvas: $('#scratchCanvas'),
  wrap: $('#scratchCanvasWrap')
});

const pad = {
  show(open) {
    scratchAside.hidden = !open;
    if (open) requestAnimationFrame(() => rawPad.resizeAndRestore());
  },
  reset() {
    rawPad.clear(false);
  }
};

$$('.ink-swatch', scratchAside).forEach((sw) => {
  sw.addEventListener('click', () => {
    $$('.ink-swatch', scratchAside).forEach((b) => b.classList.remove('is-active'));
    $('#eraserBtn').classList.remove('is-active');
    sw.classList.add('is-active');
    rawPad.setTool('pen', sw.dataset.color);
    audio.tap();
  });
});
$('#eraserBtn')?.addEventListener('click', (e) => {
  $$('.ink-swatch', scratchAside).forEach((b) => b.classList.remove('is-active'));
  e.currentTarget.classList.add('is-active');
  rawPad.setTool('eraser');
  audio.tap();
});
$('#clearPadBtn')?.addEventListener('click', () => {
  rawPad.clear(false);
  audio.tap();
});
$('#closePadBtn')?.addEventListener('click', () => {
  pad.show(false);
  $('#padBtn')?.setAttribute('aria-pressed', 'false');
});

/* ---------- settings & header ---------- */
function syncSettings() {
  const s = store.settings;
  audio.configure({ sfx: s.sfx, music: s.music, volume: s.volume });
  document.documentElement.classList.toggle('text-xl', s.textSize === 'xl');
  document.body.classList.toggle('calm', Boolean(s.calm));
  const mb = $('#musicBtn');
  if (mb) {
    mb.setAttribute('aria-pressed', String(Boolean(s.music)));
    mb.textContent = s.music ? '🎵' : '🔇';
    mb.title = s.music ? 'Subtle study music: ON (click to mute)' : 'Subtle study music: OFF (click to play)';
  }
}

function refreshHeader() {
  const p = store.current();
  const totals = store.totals();
  $('#starsCount').textContent = String(totals.stars);
  if (p) {
    $('#studentAvatar').textContent = p.avatar;
    $('#studentName').textContent = p.name;
  }
  const hash = window.location.hash || '#/';
  const activeNav = hash.startsWith('#/unit') ? 'units' : hash.startsWith('#/progress') ? 'progress' : hash.startsWith('#/profiles') ? '' : 'home';
  $$('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === activeNav));
}

const app = { audio, pad, refreshHeader };

/* Unlock gentle study music & sfx on first user gesture */
const unlockOnce = () => {
  audio.unlock();
  window.removeEventListener('pointerdown', unlockOnce);
  window.removeEventListener('keydown', unlockOnce);
};
window.addEventListener('pointerdown', unlockOnce, { passive: true });
window.addEventListener('keydown', unlockOnce);

$('#musicBtn')?.addEventListener('click', () => {
  audio.unlock();
  store.setSetting('music', !store.settings.music);
  syncSettings();
});

/* ---------- settings dialog ---------- */
const dialog = $('#settingsDialog');
function renderSettingsBody() {
  const s = store.settings;
  const sw = (id, val) => `<button type="button" class="switch" role="switch" data-sw="${id}" aria-checked="${Boolean(val)}">${val ? 'ON' : 'OFF'}</button>`;
  $('#settingsBody').innerHTML = `
    <div class="setting">
      <div class="setting-text"><b>🎵 Subtle Study Music</b><small>Quiet ambient chords &amp; gentle kalimba notes while studying</small></div>
      ${sw('music', s.music)}
    </div>
    <div class="setting">
      <div class="setting-text"><b>🔔 Answer Sounds</b><small>Soft kalimba &amp; marimba tones on taps and checks</small></div>
      ${sw('sfx', s.sfx)}
    </div>
    <div class="setting">
      <div class="setting-text"><b>🎚️ Volume</b><small>${s.volume}%</small></div>
      <input type="range" id="volRange" min="0" max="100" value="${s.volume}" aria-label="Volume" />
    </div>
    <div class="setting">
      <div class="setting-text"><b>🗣️ Auto Read-Aloud</b><small>Speak every new question automatically</small></div>
      ${sw('autoRead', s.autoRead)}
    </div>
    <div class="setting">
      <div class="setting-text"><b>🔤 Font Size</b><small>Big is great; Extra-Big is giant for early readers</small></div>
      <div class="seg">
        <button type="button" data-ts="large" aria-pressed="${s.textSize !== 'xl'}">Big</button>
        <button type="button" data-ts="xl" aria-pressed="${s.textSize === 'xl'}">Extra-Big</button>
      </div>
    </div>
    <div class="setting">
      <div class="setting-text"><b>🌿 Calm Motion</b><small>Turn off confetti &amp; bounce animations</small></div>
      ${sw('calm', s.calm)}
    </div>
    <div class="setting">
      <div class="setting-text"><b>🔓 Teacher / Parent Mode: Unlock All</b><small>Jump to any level or unit without unlocking in order</small></div>
      ${sw('unlockAll', s.unlockAll)}
    </div>
    <div class="setting">
      <div class="setting-text"><b>↺ Reset Student Progress</b><small>Clear ${store.current()?.name || 'current student'}'s stars on this device</small></div>
      <button type="button" class="btn btn-soft" id="resetStudentBtn">Reset</button>
    </div>
  `;

  $$('[data-sw]', dialog).forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sw;
      store.setSetting(k, !store.settings[k]);
      syncSettings();
      renderSettingsBody();
      route();
    });
  });
  $('#volRange', dialog)?.addEventListener('input', (e) => {
    store.setSetting('volume', Number(e.target.value));
    syncSettings();
    e.target.closest('.setting').querySelector('small').textContent = `${e.target.value}%`;
  });
  $$('[data-ts]', dialog).forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setSetting('textSize', btn.dataset.ts);
      syncSettings();
      renderSettingsBody();
    });
  });
  $('#resetStudentBtn', dialog)?.addEventListener('click', () => {
    if (window.confirm(`Reset all saved stars and levels for ${store.current()?.name}?`)) {
      store.resetCurrent();
      refreshHeader();
      dialog.close();
      route();
    }
  });
}

$('#settingsBtn')?.addEventListener('click', () => {
  renderSettingsBody();
  dialog.showModal();
});
$('#closeSettings')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

/* ---------- hash router ---------- */
let teardown = null;
const view = $('#view');

function route() {
  if (teardown) {
    teardown();
    teardown = null;
  }
  refreshHeader();
  const raw = (window.location.hash || '#/').replace(/^#/, '');
  const parts = raw.split('/').filter(Boolean);

  // #/topic/:id[/learn | /level/:n]
  if (parts[0] === 'topic' && TOPIC_MAP[parts[1]]) {
    const topic = TOPIC_MAP[parts[1]];
    if (parts[2] === 'learn') {
      teardown = renderLearn(view, topic, app) || null;
      return;
    }
    if (parts[2] === 'level') {
      const n = Math.max(1, Math.min(10, Number(parts[3]) || 1));
      if (!store.isLevelUnlocked(topic.id, n)) {
        window.location.hash = `#/topic/${topic.id}`;
        return;
      }
      const lv = topic.levels[n - 1];
      teardown = runSession(view, app, {
        title: topic.title,
        subtitle: `Level ${n} · ${lv.title}`,
        exitHref: `#/topic/${topic.id}`,
        slots: Array.from({ length: 8 }, () => ({ topicId: topic.id, level: n })),
        topicOf,
        needsTwoStars: n < 10,
        onRecord: (stats) => store.recordLevel(topic.id, n, stats),
        nextAction: (stars) => {
          if (n < 10 && (stars >= PASS_STARS || store.isLevelUnlocked(topic.id, n + 1))) {
            return { label: `Next: Level ${n + 1} ▶`, href: `#/topic/${topic.id}/level/${n + 1}` };
          }
          return null;
        },
        retry: () => route()
      });
      return;
    }
    renderChapter(view, topic, app);
    return;
  }

  // #/units
  if (parts[0] === 'units') {
    renderUnits(view, app);
    return;
  }

  // #/unit/:u[/:part]
  if (parts[0] === 'unit') {
    const u = Math.max(1, Math.min(UNIT_COUNT, Number(parts[1]) || 1));
    if (!store.isUnitUnlocked(u)) {
      window.location.hash = '#/units';
      return;
    }
    const partId = parts[2] ? parts[2].toUpperCase() : null;
    const validPart = partId && unitParts(u).find((p) => p.id === partId);
    if (validPart) {
      const allParts = unitParts(u);
      const curIdx = allParts.findIndex((p) => p.id === validPart.id);
      teardown = runSession(view, app, {
        title: `Mixed Unit ${u}`,
        subtitle: `${validPart.title} · ${validPart.desc}`,
        exitHref: `#/unit/${u}`,
        slots: unitSlots(u, validPart.id),
        topicOf,
        needsTwoStars: validPart.id === 'A' && u < UNIT_COUNT,
        onRecord: (stats) => store.recordUnit(u, validPart.id, stats),
        nextAction: () => {
          if (curIdx + 1 < allParts.length) {
            const np = allParts[curIdx + 1];
            return { label: `Next: ${np.title} ▶`, href: `#/unit/${u}/${np.id}` };
          }
          if (u < UNIT_COUNT && store.isUnitUnlocked(u + 1)) {
            return { label: `Unit ${u + 1} ▶`, href: `#/unit/${u + 1}` };
          }
          return null;
        },
        retry: () => route()
      });
      return;
    }
    renderUnitDetail(view, u);
    return;
  }

  if (parts[0] === 'progress') {
    renderProgress(view);
    return;
  }

  if (parts[0] === 'profiles') {
    renderProfiles(view, app);
    return;
  }

  renderHome(view);
}

syncSettings();
window.addEventListener('hashchange', () => {
  route();
  window.scrollTo({ top: 0, behavior: 'auto' });
});
route();
