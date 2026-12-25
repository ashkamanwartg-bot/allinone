/* Student switcher & new student profile creator. */

import { store } from '../store.js';
import { applyStrandTheme } from './workbook.js';
import { esc, pip, toast } from '../ui.js';

const AVATARS = ['🐨', '🦘', '🐸', '🐢', '🦆', '🐶', '🐱', '🦊', '🐝', '🌟'];

export function renderProfiles(view, app) {
  applyStrandTheme('number');
  let pickedAvatar = AVATARS[0];
  const cur = store.current();

  function draw() {
    const profiles = store.profiles();
    const cards = profiles
      .map((p) => {
        const isCur = cur && p.id === cur.id;
        let starSum = 0;
        Object.values(p.topics || {}).forEach((t) =>
          Object.values(t.levels || {}).forEach((l) => {
            starSum += l.stars || 0;
          })
        );
        Object.values(p.units || {}).forEach((u) =>
          Object.values(u || {}).forEach((pt) => {
            starSum += pt.stars || 0;
          })
        );
        return `
          <div>
            <button type="button" class="profile-card" data-pick="${p.id}" style="${isCur ? 'background:var(--accent-soft)' : ''}">
              <span class="av">${p.avatar}</span>
              <b>${esc(p.name)}</b>
              <small>★ ${starSum} stars${isCur ? ' · Active' : ''}</small>
            </button>
            ${profiles.length > 1 ? `<button type="button" class="link-btn profile-del" data-del="${p.id}">Remove</button>` : ''}
          </div>`;
      })
      .join('');

    view.innerHTML = `
      <div class="profiles">
        ${pip('happy', 84)}
        <h1>Who is studying today?</h1>
        <div class="profile-grid">${cards}</div>

        <form class="new-profile panel" id="newProfileForm">
          <h2>➕ Add a Student</h2>
          <label for="studentNameInput">First name</label>
          <input id="studentNameInput" class="text-in" type="text" maxlength="18" placeholder="e.g. Mia" required />
          <label>Pick a buddy</label>
          <div class="avatar-pick" role="radiogroup" aria-label="Choose an avatar">
            ${AVATARS.map((a) => `<button type="button" data-av="${a}" aria-pressed="${a === pickedAvatar}">${a}</button>`).join('')}
          </div>
          <button type="submit" class="btn btn-go btn-big" style="width:100%">Start Workbook ▶</button>
        </form>
      </div>
    `;

    view.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.selectProfile(btn.dataset.pick);
        app.audio.pluck(5);
        app.refreshHeader();
        window.location.hash = '#/';
      });
    });

    view.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = store.profiles().find((x) => x.id === btn.dataset.del);
        if (p && window.confirm(`Remove ${p.name}'s saved stars and progress?`)) {
          store.deleteProfile(p.id);
          app.refreshHeader();
          draw();
        }
      });
    });

    view.querySelectorAll('[data-av]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pickedAvatar = btn.dataset.av;
        app.audio.tap();
        view.querySelectorAll('[data-av]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.av === pickedAvatar)));
      });
    });

    view.querySelector('#newProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = view.querySelector('#studentNameInput').value.trim();
      if (!name) {
        toast('Type a name first!');
        return;
      }
      store.createProfile(name, pickedAvatar);
      app.audio.complete(2);
      app.refreshHeader();
      window.location.hash = '#/';
    });
  }

  draw();
}
