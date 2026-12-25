"use strict";
const emblem=`<svg viewBox="0 0 64 60" aria-hidden="true" class="logo"><g stroke="#133a3a" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
<circle cx="35" cy="25" r="21" fill="#ffbb35" stroke="#fff"/>
<path d="M3 49 21 16l9 15L40 10l21 39Z" fill="#2aa782"/>
<path d="m14 29 7-13 7 12-5-1-3 4-2-4zM31 28l9-18 10 19-7-4-4 5-4-5z" fill="#fffdf2"/>
<path d="M24 42 30 31m10-1-9 18h26L44 26" fill="#167762" stroke="none"/>
<path d="M4 49q22-6 56 0l-10 5q-17-3-35 0z" fill="#ffd578"/>
<path d="M11 46V34m0-12L3 36h4l-6 8h20l-6-8h4zM53 48V37m0-12-7 12h4l-6 9h18l-6-9h4z" fill="#0b7856"/></g></svg>`;
const paths={
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-2.7 6.3-6.3 2.7 2.7-6.3Z" fill="currentColor"/>',
 target:'<circle cx="11" cy="13" r="9"/><circle cx="11" cy="13" r="5"/><path d="M11 13 22 2m-4 4V2m0 4h4"/>',
 award:'<path d="M6 4h12v6a6 6 0 0 1-12 0zM6 6H2q0 7 5 6m11-6h4q0 7-5 6m-5 4v4m-5 1h10"/>',
 star:'<path fill="#ffcb26" stroke="#df890a" stroke-width="1.6" d="M10.8 3q1.2-2.4 2.4 0l2.5 5 5.4.8q2.3.3.5 2.2l-3.9 3.9.9 5.5q.3 2-1.7 1l-4.9-2.6-4.9 2.6q-2 1-1.7-1l.9-5.5L2.4 11Q.6 9.1 3 8.8L8.3 8Z"/><path d="M12 5.4 10 10l-4 .6" stroke="#fffaac" stroke-width="1.8"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 1 5 5m0-5-5 5"/>',
 settings:'<path d="M9 5 10 2h4l1 3 2 1 3-.5 2 3.5-2 2v2l2 2-2 3.5-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5L2 15l2-2v-2L2 9l2-3.5L7 6z"/><circle cx="12" cy="12" r="3.2"/>',
 arrow:'<path d="M3 12h17M13 5l7 7-7 7"/>',
 back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
 next:'<path d="m9 5 7 7-7 7"/>',
 play:'<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l5-3.5z" fill="currentColor"/>',
 route:'<path d="m2 7 6-3 8 3 6-3v15l-6 3-8-3-6 3z" fill="#ffdf91"/><path d="M8 4v15m8-12v15"/><path d="M5 16q2-6 7-3t7-3" stroke="#b44c21" stroke-dasharray="1 2"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 math:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m-8 5h.2m3.8 0h.2m3.8 0h.2M8 17h.2m3.8 0h.2m3.8 0h.2"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 flag:'<path d="M5 22V3m0 1q3-3 8-1t8 0v10q-3 2-8 0t-8 1" fill="#ff9950"/>',
 bulb:'<path d="M9 17C9 14 5 13 5 9a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 undo:'<path d="M9 5 3 11l6 6m-6-6h10q8 0 8 9"/>',
 leaf:'<path d="M6 18C0 5 15 6 21 2c0 16-5 19-15 16Zm-3 4 12-12"/>'
};
function icon(k,size=22){
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${paths[k]}</svg>`;
}
