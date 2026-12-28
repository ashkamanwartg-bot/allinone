'use strict';

const glyphs = {
  map: '<path d="M2 5l6-3 8 3 6-3v17l-6 3-8-3-6-3Z" fill="currentColor" stroke-width="1.5"/><path d="M8 3v16m8-14v16" stroke="white" stroke-width="1.8"/>',
  triangle: '<path d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1Z" stroke="none" fill="currentColor"/>',
  back: '<path d="m14 5-7 7 7 7"/>',
  play: '<path d="M9 6h6c3.3 0 4.7 1.5 5.4 5.2l1.2 6.1c.6 3.1-2.2 4.4-4.3 2.2L14.8 17H9.2l-2.5 2.5c-2.1 2.2-4.9.9-4.3-2.2l1.2-6.1C4.3 7.5 5.7 6 9 6Z" fill="currentColor"/><path d="M6.5 11.5h4m-2-2v4M15.3 12.4h.1m2-2h.1" stroke="white"/>',
  book: '<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Z" fill="currentColor" stroke-width="1.5"/><path d="M12 6v14M5.5 9l3 .5m7 0 3-.5m-13 4 3 .5m7 0 3-.5" stroke="white" stroke-width="1.6"/>',
  trophy: '<path d="M6 5H2v2c0 3 2 5 6 6m10-8h4v2c0 3-2 5-6 6M12 15v5m-4 1h8"/><path d="M6 3h12v5c0 4-3 8-6 8s-6-4-6-8Z" fill="#ffbd21" stroke-width="1.7"/><path fill="white" stroke="none" d="m12 5 1.1 2.4 2.7.3-2 1.9.6 2.6-2.4-1.4-2.4 1.4.6-2.6-2-1.9 2.7-.3Z"/>',
  sound: '<path d="M3 9h3l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M15.3 8.5a5 5 0 0 1 0 7M18.4 5a10 10 0 0 1 0 14"/>',
  muted: '<path d="M2 9h3l5-4v14l-5-4H2Z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
  gear: '<path stroke-width="2" fill="currentColor" fill-rule="evenodd" d="m9.6 2-.5 2.4L7 5.6 4.5 5 2.2 9l1.9 1.8v2.4L2.2 15l2.3 4 2.5-.6 2.1 1.2.5 2.4h4.8l.5-2.4 2.1-1.2 2.5.6 2.3-4-1.9-1.8v-2.4L21.8 9l-2.3-4-2.5.6-2.1-1.2-.5-2.4Zm-2 10a4.4 4.4 0 1 0 8.8 0 4.4 4.4 0 1 0-8.8 0Z"/>',
  bulb: '<path d="M9 16c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8Z" stroke="#ed9508" fill="#ffcf31"/><path stroke="white" d="M8.7 8c0-1.6 1-2.5 2.2-3"/><path d="M9.5 19h5M11 22h2"/>',
  next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m4 12 5 5L20 6" stroke-width="3.3"/>',
  close: '<path stroke-width="3" d="m6 6 12 12M6 18 18 6"/>',
  mul: '<path stroke-width="4.5" d="m6 6 12 12M6 18 18 6"/>',
  div: '<path stroke-width="4.2" d="M4 12h16M12 4.5v.6m0 13.8v.6"/>',
  mix: '<path stroke-width="2.8" d="M3 6h2c5.6 0 7.3 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-8q1-1 3-1h3m-3-3 3 3-3 3"/>',
  undo: '<path d="M4 4v6h6M4 10c7-10 18-4 16 4-1 5-7 7-11 5"/>',
  erase: '<path d="M2 12 9 4h11q2 0 2 2v12q0 2-2 2H9ZM11 9l6 6m-6 0 6-6"/>',
  lock: '<rect x="4.5" y="10" width="15" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 15v1" stroke="white"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9 9c0-4 6-4 6 0 0 2-3 2-3 4.5m0 3.5v.1"/>'
};

function icon(name) {
  return `<svg class="icon i-${name}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyphs[name]}</svg>`;
}

const appleMark = `<svg class="mark" aria-hidden="true" viewBox="0 0 60 62">
  <defs><linearGradient id="red" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#ff6b46"/><stop offset=".55" stop-color="#ff4147"/><stop offset="1" stop-color="#eb243c"/></linearGradient></defs>
  <path d="M29 21Q31 11 24 6" stroke="#794029" stroke-width="5.8" stroke-linecap="round" fill="none"/>
  <path d="M31 15Q33 0 51 3Q47 18 31 15" fill="#52bb34"/>
  <path d="M30 18C8 7-4 28 8 49Q15 62 25 58Q30 56 35 58Q46 62 53 48C64 26 51 8 30 18" fill="url(#red)"/>
  <path d="M12 29Q13 24 18 23" stroke="white" stroke-linecap="round" stroke-width="4" fill="none" opacity=".82"/>
  <g fill="#462035"><ellipse cx="20" cy="36" rx="2.6" ry="3.8"/><ellipse cx="40" cy="36" rx="2.6" ry="3.8"/><path d="M26 41q4 6 8 0" stroke="#462035" fill="none" stroke-width="2.7" stroke-linecap="round"/></g>
  <path d="M14 41h3m26 0h3" stroke="#ffa18b" stroke-width="4" stroke-linecap="round"/>
</svg>`;
