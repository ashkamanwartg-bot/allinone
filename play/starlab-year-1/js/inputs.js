/* ==========================================================================
   INTERACTIVE ANSWER INPUTS
   createInput(input, ctx) -> controller
     { el, isReady(), check(), markWrong(), reveal(), lock(), answerHtml(), givenHtml(), handleKey?(k) }
   ctx = { audio, onChange }
   ========================================================================== */

import * as V from './visuals.js';
import { money, digital } from './util.js';
import { h, esc } from './ui.js';

const COLS = 'ABCDEFGH';

function keypad(onKey, { next = false } = {}) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', next ? 'next' : 'clear'];
  const label = { back: '⌫', next: 'Next ▸', clear: 'Clear' };
  const aria = { back: 'Delete', next: 'Next box', clear: 'Clear' };
  const el = h(`<div class="keypad" role="group" aria-label="Number keypad">${keys
    .map((k) => `<button type="button" class="key ${/\d/.test(k) ? '' : 'key-fn'}" data-k="${k}" aria-label="${aria[k] || k}">${label[k] || k}</button>`)
    .join('')}</div>`);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (b) onKey(b.dataset.k);
  });
  return el;
}

function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

function stepper(label, value, id) {
  return `<div class="stepper" data-stepper="${id}"><span class="stepper-label">${label}</span><button type="button" class="step-btn" data-step="${id}" data-d="-1" aria-label="Fewer ${label}">−</button><span class="stepper-val" data-val="${id}">${value}</span><button type="button" class="step-btn" data-step="${id}" data-d="1" aria-label="More ${label}">+</button></div>`;
}

/* ---------- number ---------- */
function numberInput(inp, ctx) {
  let val = '';
  let locked = false;
  let replaceNext = false;
  const el = h(`<div class="in-number"><div class="num-display" aria-live="polite">${inp.prefix ? `<span class="num-affix">${esc(inp.prefix)}</span>` : ''}<span class="num-val is-empty">?</span>${inp.suffix ? `<span class="num-affix">${esc(inp.suffix)}</span>` : ''}</div></div>`);
  const disp = el.querySelector('.num-val');
  const render = () => {
    disp.textContent = val || '?';
    disp.classList.toggle('is-empty', !val);
    ctx.onChange();
  };
  const press = (k) => {
    if (locked) return;
    if (replaceNext && /\d/.test(k)) {
      val = '';
      replaceNext = false;
    }
    if (k === 'back') val = val.slice(0, -1);
    else if (k === 'clear') val = '';
    else if (/^\d$/.test(k) && val.length < 4) val = val === '0' ? k : val + k;
    else return;
    el.classList.remove('is-wrong');
    ctx.audio.tap();
    render();
  };
  el.appendChild(keypad(press));
  return {
    el,
    isReady: () => val !== '',
    check: () => Number(val) === inp.answer,
    markWrong() {
      el.classList.add('is-wrong');
      shake(el.querySelector('.num-display'));
      replaceNext = true;
    },
    reveal() {
      disp.textContent = inp.answer;
      disp.classList.remove('is-empty');
      el.classList.add('is-revealed');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `${inp.prefix || ''}${inp.answer}${inp.suffix || ''}`,
    givenHtml: () => `${inp.prefix || ''}${val}${inp.suffix || ''}`,
    handleKey(k) {
      if (/^\d$/.test(k)) press(k);
      else if (k === 'Backspace') press('back');
    }
  };
}

/* ---------- choice ---------- */
function choiceInput(inp, ctx) {
  let selected = null;
  let locked = false;
  const visualLabels = inp.options.some((o) => /<svg|<div|<table/.test(String(o.label)));
  const n = inp.options.length;
  const cols = inp.columns || (n <= 3 ? n : n === 4 ? (visualLabels ? 2 : 4) : 3);
  const el = h(`<div class="in-choice ${visualLabels ? 'has-visuals' : ''}" style="--cols:${cols}" role="radiogroup">${inp.options
    .map((o, i) => `<button type="button" class="choice" role="radio" aria-checked="false" data-i="${i}"><span class="choice-key">${i + 1}</span><span class="choice-label">${o.label}</span></button>`)
    .join('')}</div>`);
  const tiles = [...el.querySelectorAll('.choice')];
  const select = (i) => {
    if (locked || tiles[i].disabled) return;
    selected = i;
    tiles.forEach((t, k) => {
      t.classList.toggle('is-selected', k === i);
      t.setAttribute('aria-checked', String(k === i));
    });
    ctx.audio.pluck(i + 3);
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.choice');
    if (b) select(Number(b.dataset.i));
  });
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  return {
    el,
    isReady: () => selected !== null,
    check: () => selected !== null && same(inp.options[selected].value, inp.answer),
    markWrong() {
      const t = tiles[selected];
      t.classList.remove('is-selected');
      t.classList.add('is-wrong');
      t.disabled = true;
      shake(t);
      selected = null;
      ctx.onChange();
    },
    reveal() {
      tiles.forEach((t, k) => {
        if (same(inp.options[k].value, inp.answer)) t.classList.add('is-correct');
        else if (k === selected) t.classList.add('is-wrong');
      });
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => String(inp.options.find((o) => same(o.value, inp.answer))?.label ?? inp.answer),
    givenHtml: () => (selected === null ? '' : String(inp.options[selected].label)),
    handleKey(k) {
      const i = Number(k) - 1;
      if (i >= 0 && i < n) select(i);
    }
  };
}

/* ---------- blanks ---------- */
function blanksInput(inp, ctx) {
  const blanksIdx = [];
  inp.parts.forEach((p, i) => { if (p === null) blanksIdx.push(i); });
  const vals = blanksIdx.map(() => '');
  let active = 0;
  let locked = false;
  const numeric = inp.parts.every((p) => p === null || typeof p === 'number' || /^\d+$/.test(String(p)));
  let html = '';
  let b = 0;
  inp.parts.forEach((p, i) => {
    if (numeric && i > 0) html += '<span class="blank-sep">,</span>';
    if (p === null) {
      html += `<button type="button" class="blank" data-b="${b}" aria-label="Answer box ${b + 1}">?</button>`;
      b += 1;
    } else {
      html += `<span class="blank-part">${p}</span>`;
    }
  });
  const el = h(`<div class="in-blanks"><div class="blank-line">${html}</div></div>`);
  const boxes = [...el.querySelectorAll('.blank')];
  const render = () => {
    boxes.forEach((bx, k) => {
      bx.textContent = vals[k] || '?';
      bx.classList.toggle('is-empty', !vals[k]);
      bx.classList.toggle('is-active', k === active && !locked);
    });
    ctx.onChange();
  };
  el.querySelector('.blank-line').addEventListener('click', (e) => {
    const bx = e.target.closest('.blank');
    if (!bx || locked) return;
    active = Number(bx.dataset.b);
    ctx.audio.tap();
    render();
  });
  const press = (k) => {
    if (locked) return;
    if (k === 'next') active = (active + 1) % boxes.length;
    else if (k === 'back') vals[active] = vals[active].slice(0, -1);
    else if (k === 'clear') vals[active] = '';
    else if (/^\d$/.test(k) && vals[active].length < 4) vals[active] = vals[active] === '0' ? k : vals[active] + k;
    boxes[active].classList.remove('is-wrong');
    ctx.audio.tap();
    render();
  };
  el.appendChild(keypad(press, { next: boxes.length > 1 }));
  render();
  return {
    el,
    isReady: () => vals.every((v) => v !== ''),
    check: () => vals.every((v, k) => Number(v) === inp.answers[k]),
    markWrong() {
      let first = -1;
      vals.forEach((v, k) => {
        if (Number(v) !== inp.answers[k]) {
          boxes[k].classList.add('is-wrong');
          vals[k] = '';
          if (first < 0) first = k;
        }
      });
      active = Math.max(0, first);
      shake(el.querySelector('.blank-line'));
      render();
    },
    reveal() {
      boxes.forEach((bx, k) => {
        bx.textContent = inp.answers[k];
        bx.classList.remove('is-empty', 'is-wrong');
        bx.classList.add('is-correct');
      });
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
      render();
    },
    answerHtml: () => inp.answers.join(', '),
    givenHtml: () => vals.join(', '),
    handleKey(k) {
      if (/^\d$/.test(k)) press(k);
      else if (k === 'Backspace') press('back');
      else if (k === 'Tab' || k === 'ArrowRight') press('next');
    }
  };
}

/* ---------- order ---------- */
function orderInput(inp, ctx) {
  const items = inp.items.map((it, i) => ({ ...it, i }));
  let placed = [];
  let locked = false;
  const correctOrder = [...items].sort((a, b) => (inp.direction === 'desc' ? b.value - a.value : a.value - b.value));
  const el = h(`<div class="in-order"><div class="order-hint">${inp.direction === 'desc' ? 'Biggest first ➜' : 'Smallest first ➜'}</div><div class="order-slots"></div><div class="order-bank"></div></div>`);
  const slots = el.querySelector('.order-slots');
  const bank = el.querySelector('.order-bank');
  const render = () => {
    slots.innerHTML = items
      .map((_, k) => {
        const it = placed[k];
        return it ? `<button type="button" class="order-tile is-placed" data-back="${k}">${it.label}</button>` : `<span class="order-slot">${k + 1}</span>`;
      })
      .join('');
    bank.innerHTML = items
      .filter((it) => !placed.includes(it))
      .map((it) => `<button type="button" class="order-tile" data-i="${it.i}">${it.label}</button>`)
      .join('');
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    if (locked) return;
    const t = e.target.closest('.order-tile');
    if (!t) return;
    if (t.dataset.back !== undefined) placed.splice(Number(t.dataset.back), 1);
    else placed.push(items[Number(t.dataset.i)]);
    ctx.audio.pluck(placed.length + 2);
    render();
  });
  render();
  return {
    el,
    isReady: () => placed.length === items.length,
    check: () => placed.every((it, k) => it.value === correctOrder[k].value),
    markWrong() {
      shake(slots);
      placed = [];
      render();
    },
    reveal() {
      placed = [...correctOrder];
      render();
      slots.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => correctOrder.map((it) => it.label).join(' , '),
    givenHtml: () => placed.map((it) => it.label).join(' , ')
  };
}

/* ---------- tens & ones builder ---------- */
function tensOnesInput(inp, ctx) {
  let tens = 0;
  let ones = 0;
  let locked = false;
  let touched = false;
  const el = h(`<div class="in-build"><div class="build-view"></div><div class="build-controls">${stepper('Tens', 0, 'tens')}${stepper('Ones', 0, 'ones')}</div></div>`);
  const view = el.querySelector('.build-view');
  const render = () => {
    view.innerHTML = tens + ones ? V.blocks(tens, ones) : '<p class="build-empty">Tap + to add tens rods and ones cubes</p>';
    el.querySelector('[data-val="tens"]').textContent = tens;
    el.querySelector('[data-val="ones"]').textContent = ones;
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b || locked) return;
    const d = Number(b.dataset.d);
    if (b.dataset.step === 'tens') tens = Math.max(0, Math.min(12, tens + d));
    else ones = Math.max(0, Math.min(19, ones + d));
    touched = true;
    ctx.audio.pluck(b.dataset.step === 'tens' ? tens + 2 : ones);
    render();
  });
  render();
  return {
    el,
    isReady: () => touched && tens + ones > 0,
    check: () => tens * 10 + ones === inp.answer,
    markWrong: () => shake(view),
    reveal() {
      tens = Math.floor(inp.answer / 10);
      ones = inp.answer % 10;
      render();
      view.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `${Math.floor(inp.answer / 10)} tens and ${inp.answer % 10} ones = ${inp.answer}`,
    givenHtml: () => `${tens} tens and ${ones} ones`
  };
}

/* ---------- coins ---------- */
function coinsInput(inp, ctx) {
  const avail = inp.coins || V.COIN_VALUES;
  let purse = [];
  let locked = false;
  const el = h(`<div class="in-coins"><div class="coin-bank">${avail
    .map((c) => `<button type="button" class="coin-btn" data-add="${c}" aria-label="Add ${money(c)}">${V.coin(c, { scale: 2.6 })}</button>`)
    .join('')}</div><div class="purse" aria-live="polite"></div><div class="purse-meta"></div></div>`);
  const purseEl = el.querySelector('.purse');
  const meta = el.querySelector('.purse-meta');
  const total = () => purse.reduce((a, b) => a + b, 0);
  const render = () => {
    purseEl.innerHTML = purse.length
      ? purse.map((c, k) => `<button type="button" class="coin-btn in-purse" data-rem="${k}" aria-label="Remove ${money(c)}">${V.coin(c, { scale: 2.6 })}</button>`).join('')
      : '<span class="purse-empty">Tap coins to put them here</span>';
    meta.innerHTML = `<span>Coins: <b>${purse.length}</b>${inp.exactCount ? ` / ${inp.exactCount}` : ''}</span>${inp.showTotal ? `<span>Total: <b>${money(total())}</b></span>` : ''}<button type="button" class="link-btn" data-clear="1">Clear</button>`;
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    if (locked) return;
    const add = e.target.closest('[data-add]');
    const rem = e.target.closest('[data-rem]');
    if (add && purse.length < 15) {
      purse.push(Number(add.dataset.add));
      purse.sort((a, b) => b - a);
      ctx.audio.pluck(avail.indexOf(Number(add.dataset.add)) + 3);
    } else if (rem) {
      purse.splice(Number(rem.dataset.rem), 1);
      ctx.audio.tap();
    } else if (e.target.closest('[data-clear]')) {
      purse = [];
      ctx.audio.tap();
    } else return;
    render();
  });
  render();
  return {
    el,
    isReady: () => purse.length > 0,
    check: () => total() === inp.target && (!inp.exactCount || purse.length === inp.exactCount),
    markWrong: () => shake(purseEl),
    reveal() {
      meta.innerHTML = `<span>You made <b>${money(total())}</b> with ${purse.length} coin${purse.length === 1 ? '' : 's'}.</span>`;
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `${money(inp.target)}${inp.exactCount ? ` using exactly ${inp.exactCount} coins` : ''}`,
    givenHtml: () => `${purse.map(money).join(' + ')} = ${money(total())}`
  };
}

/* ---------- clock ---------- */
function clockInput(inp, ctx) {
  const startAtSix = inp.hour === 12 && (inp.minute || 0) === 0;
  let mins = startAtSix ? 360 : 0; // minutes after 12:00, 0..719 (avoid starting on the answer!)
  let locked = false;
  let touched = false;
  const step = inp.step || 30;
  const hm = () => {
    const hh = Math.floor(mins / 60);
    return { hh: hh === 0 ? 12 : hh, mm: mins % 60 };
  };
  const el = h(`<div class="in-clock"><div class="clock-wrap" aria-label="Drag the long hand or use the buttons"></div><div class="build-controls">${stepper('Hour', startAtSix ? 6 : 12, 'hour')}${step < 60 ? stepper('Minutes', '00', 'min') : ''}</div></div>`);
  const wrap = el.querySelector('.clock-wrap');
  const render = () => {
    const { hh, mm } = hm();
    wrap.innerHTML = V.clock(hh, mm, { size: 300 });
    el.querySelector('[data-val="hour"]').textContent = hh;
    const mv = el.querySelector('[data-val="min"]');
    if (mv) mv.textContent = String(mm).padStart(2, '0');
    ctx.onChange();
  };
  const move = (delta) => {
    mins = (((mins + delta) % 720) + 720) % 720;
    touched = true;
    ctx.audio.tap();
    render();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b || locked) return;
    move(Number(b.dataset.d) * (b.dataset.step === 'hour' ? 60 : step));
  });
  let dragging = false;
  const fromPointer = (ev) => {
    const r = wrap.getBoundingClientRect();
    let ang = (Math.atan2(ev.clientX - (r.left + r.width / 2), -(ev.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    if (ang < 0) ang += 360;
    const target = (Math.round(ang / 6 / step) * step) % 60;
    let d = target - (mins % 60);
    if (d > 30) d -= 60;
    if (d < -30) d += 60;
    if (d !== 0) move(d);
  };
  if (step < 60) {
    wrap.addEventListener('pointerdown', (ev) => {
      if (locked) return;
      dragging = true;
      wrap.setPointerCapture(ev.pointerId);
      fromPointer(ev);
    });
    wrap.addEventListener('pointermove', (ev) => { if (dragging) fromPointer(ev); });
    const end = () => { dragging = false; };
    wrap.addEventListener('pointerup', end);
    wrap.addEventListener('pointercancel', end);
  }
  render();
  return {
    el,
    isReady: () => touched,
    check: () => {
      const { hh, mm } = hm();
      return hh === inp.hour && mm === (inp.minute || 0);
    },
    markWrong: () => shake(wrap),
    reveal() {
      mins = ((inp.hour % 12) * 60) + (inp.minute || 0);
      render();
      wrap.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => digital(inp.hour, inp.minute || 0),
    givenHtml: () => {
      const { hh, mm } = hm();
      return digital(hh, mm);
    }
  };
}

/* ---------- shade ---------- */
function shadeInput(inp, ctx) {
  const on = new Set();
  let locked = false;
  let el;
  let parts;
  if (inp.shape === 'set') {
    el = h(`<div class="in-shade"><div class="shade-set">${Array.from({ length: inp.parts }, (_, i) => `<button type="button" class="shade-item" data-p="${i}" aria-pressed="false">${inp.emoji || '🍓'}</button>`).join('')}</div><div class="shade-meta"></div></div>`);
    parts = [...el.querySelectorAll('.shade-item')];
  } else {
    const paths = V.fractionParts(inp.shape, inp.parts, true);
    el = h(`<div class="in-shade"><svg class="shade-svg" viewBox="0 0 100 100" role="group" aria-label="Tap parts to shade">${paths
      .map((d, i) => `<path d="${d}" class="shade-part" data-p="${i}" tabindex="0" role="button" aria-pressed="false" aria-label="Part ${i + 1}"/>`)
      .join('')}</svg><div class="shade-meta"></div></div>`);
    parts = [...el.querySelectorAll('.shade-part')];
  }
  const meta = el.querySelector('.shade-meta');
  const render = () => {
    parts.forEach((p, i) => {
      p.classList.toggle('is-on', on.has(i));
      p.setAttribute('aria-pressed', String(on.has(i)));
    });
    meta.textContent = `Coloured: ${on.size} of ${inp.parts}`;
    ctx.onChange();
  };
  const toggle = (i) => {
    if (locked) return;
    if (on.has(i)) on.delete(i);
    else on.add(i);
    ctx.audio.pluck(on.size + 2);
    render();
  };
  el.addEventListener('click', (e) => {
    const p = e.target.closest('[data-p]');
    if (p) toggle(Number(p.dataset.p));
  });
  el.addEventListener('keydown', (e) => {
    const p = e.target.closest('[data-p]');
    if (p && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.stopPropagation();
      toggle(Number(p.dataset.p));
    }
  });
  render();
  return {
    el,
    isReady: () => on.size > 0,
    check: () => on.size === inp.answer,
    markWrong: () => shake(el),
    reveal() {
      on.clear();
      for (let i = 0; i < inp.answer; i += 1) on.add(i);
      render();
      el.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `${inp.answer} of ${inp.parts} ${inp.shape === 'set' ? 'coloured' : 'parts shaded'}`,
    givenHtml: () => `${on.size} of ${inp.parts}`
  };
}

/* ---------- array builder ---------- */
function arrayInput(inp, ctx) {
  let rows = 1;
  let cols = 1;
  let locked = false;
  let touched = false;
  const el = h(`<div class="in-build"><div class="build-view"></div><div class="build-controls">${stepper('Rows', 1, 'rows')}${stepper('In each row', 1, 'cols')}</div></div>`);
  const view = el.querySelector('.build-view');
  const render = () => {
    view.innerHTML = V.array(rows, cols, '🟡');
    el.querySelector('[data-val="rows"]').textContent = rows;
    el.querySelector('[data-val="cols"]').textContent = cols;
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b || locked) return;
    const d = Number(b.dataset.d);
    if (b.dataset.step === 'rows') rows = Math.max(1, Math.min(6, rows + d));
    else cols = Math.max(1, Math.min(6, cols + d));
    touched = true;
    ctx.audio.pluck(rows * cols);
    render();
  });
  render();
  return {
    el,
    isReady: () => touched,
    check: () => rows === inp.rows && cols === inp.cols,
    markWrong: () => shake(view),
    reveal() {
      rows = inp.rows;
      cols = inp.cols;
      render();
      view.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `${inp.rows} rows of ${inp.cols}`,
    givenHtml: () => `${rows} rows of ${cols}`
  };
}

/* ---------- grid ---------- */
function gridInput(inp, ctx) {
  let picked = null;
  let locked = false;
  const cells = inp.cells || {};
  let html = `<div class="v-grid is-interactive" style="grid-template-columns: 2em repeat(${inp.cols}, var(--cell))">`;
  for (let r = inp.rows; r >= 1; r -= 1) {
    html += `<span class="v-grid-lab">${r}</span>`;
    for (let c = 0; c < inp.cols; c += 1) {
      const id = `${COLS[c]}${r}`;
      html += `<button type="button" class="v-grid-cell" data-cell="${id}" aria-label="Square ${id}">${cells[id] || ''}</button>`;
    }
  }
  html += '<span></span>';
  for (let c = 0; c < inp.cols; c += 1) html += `<span class="v-grid-lab">${COLS[c]}</span>`;
  html += '</div>';
  const el = h(`<div class="in-grid">${html}<div class="grid-meta">Tap a square</div></div>`);
  const meta = el.querySelector('.grid-meta');
  const render = () => {
    el.querySelectorAll('[data-cell]').forEach((b) => b.classList.toggle('is-picked', b.dataset.cell === picked));
    meta.innerHTML = picked ? `You chose <b>${picked}</b>` : 'Tap a square';
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cell]');
    if (!b || locked) return;
    picked = b.dataset.cell;
    ctx.audio.pluck(COLS.indexOf(picked[0]) + Number(picked.slice(1)));
    render();
  });
  render();
  return {
    el,
    isReady: () => picked !== null,
    check: () => picked === inp.answer,
    markWrong: () => shake(el.querySelector('.v-grid')),
    reveal() {
      el.querySelector(`[data-cell="${inp.answer}"]`)?.classList.add('is-correct');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => `Square ${inp.answer}`,
    givenHtml: () => (picked ? `Square ${picked}` : '')
  };
}

/* ---------- number line ---------- */
function lineInput(inp, ctx) {
  let picked = null;
  let locked = false;
  const step = inp.step || 1;
  const values = [];
  for (let v = inp.min; v <= inp.max; v += step) values.push(v);
  const X = (v) => ((30 + ((v - inp.min) / (inp.max - inp.min)) * 600) / 660) * 100;
  const el = h(`<div class="in-line"><div class="line-wrap"><div class="line-svg"></div>${values
    .map((v) => `<button type="button" class="line-hit" style="left:${X(v)}%" data-v="${v}" aria-label="${v}"></button>`)
    .join('')}</div><div class="grid-meta">Tap the number line</div></div>`);
  const svgBox = el.querySelector('.line-svg');
  const meta = el.querySelector('.grid-meta');
  const render = (color = 'yellow') => {
    svgBox.innerHTML = V.numberLine({
      min: inp.min,
      max: inp.max,
      step,
      labelEvery: inp.labelEvery || step,
      jumps: inp.jumps || [],
      hidden: inp.hidden || [],
      marks: picked === null ? inp.marks || [] : [...(inp.marks || []), { at: picked, label: '📍', color }]
    });
    meta.innerHTML = picked === null ? 'Tap the number line' : 'Your pin is placed';
    ctx.onChange();
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.line-hit');
    if (!b || locked) return;
    picked = Number(b.dataset.v);
    ctx.audio.pluck(values.indexOf(picked));
    render();
  });
  render();
  return {
    el,
    isReady: () => picked !== null,
    check: () => picked === inp.answer,
    markWrong: () => shake(svgBox),
    reveal() {
      picked = inp.answer;
      render('green');
    },
    lock() {
      locked = true;
      el.classList.add('is-locked');
    },
    answerHtml: () => String(inp.answer),
    givenHtml: () => (picked === null ? '' : String(picked))
  };
}

const MAKERS = {
  number: numberInput,
  choice: choiceInput,
  blanks: blanksInput,
  order: orderInput,
  'tens-ones': tensOnesInput,
  coins: coinsInput,
  clock: clockInput,
  shade: shadeInput,
  array: arrayInput,
  grid: gridInput,
  line: lineInput
};

export function createInput(input, ctx) {
  const make = MAKERS[input.kind] || numberInput;
  return make(input, ctx);
}

/** Input kinds that need a lot of room (rendered under the visual instead of beside it). */
export const WIDE_KINDS = new Set(['line', 'order', 'coins']);
