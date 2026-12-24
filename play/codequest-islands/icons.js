'use strict';
const paths = {
  map: '<path fill="#69d891" stroke="#2483bc" d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2Z"/><path fill="#ffed9a" stroke="none" d="m9 4 6 2v14l-6-2Z"/><path stroke="white" d="m3 14 4-3 5 4 9-7"/><path stroke="#2483bc" d="M8 3v15m8-12v15"/><circle cx="15" cy="8" r="3.8" stroke="#e74c46" fill="#ff6755"/><path stroke="#ff6755" d="m13 10 2 4 2-4"/><circle cx="15" cy="8" r="1.45" fill="white" stroke="none"/>',
  activities: '<g stroke-width="1.35"><rect x="2" y="2" width="8" height="8" rx="2.3" fill="#9383fa" stroke="#7250d9"/><rect x="14" y="2" width="8" height="8" rx="2.3" fill="#feaf41" stroke="#f78a1a"/><rect x="2" y="14" width="8" height="8" rx="2.3" fill="#44ccf7" stroke="#179fde"/><rect x="14" y="14" width="8" height="8" rx="2.3" fill="#70db90" stroke="#2ab96e"/></g>',
  trophy: '<g stroke="#df860b" fill="#ffcb26"><path fill="none" stroke-width="2" d="M6 5H2q0 7 7 7m9-7h4q0 7-7 7"/><path d="M10 13h4v5l3 1H7l3-1Z"/><path d="M5.5 3h13c0 8-2.5 12-6.5 12S5.5 11 5.5 3Z"/><path fill="#ff9e25" d="M7 18h10l1 3H6Z"/></g><path stroke="none" fill="#fffada" d="m12 4.8 1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3Z"/>',
  star: '<path fill="var(--star,#ffcd22)" stroke="var(--line,#ed8e0d)" stroke-width="1.4" d="M10.5 3Q12 .5 13.6 3L16 7.7l5.1.7q2.6.5.8 2.5l-3.8 3.9.8 5.1q.4 2.7-2.1 1.6L12 19l-4.8 2.5q-2.5 1.1-2.1-1.6l.8-5.1-3.8-3.9Q.3 8.9 2.9 8.4L8 7.7Z"/><path stroke="var(--shine,#fff58e)" stroke-width="1.65" d="M11.8 5.3 10 9l-4 .8"/>',
  settings:'<g stroke-width="2.25"><path d="m10 2-.6 2.4-2.2 1.3-2.4-.6-2.1 3.6 1.8 1.8v3L2.7 15.3l2.1 3.6 2.4-.6 2.2 1.3L10 22h4l.6-2.4 2.2-1.3 2.4.6 2.1-3.6-1.8-1.8v-3l1.8-1.8-2.1-3.6-2.4.6-2.2-1.3L14 2Z"/><circle r="3.5" cx="12" cy="12"/></g>',
  help: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path stroke="white" stroke-width="2.4" d="M8.9 9a3.2 3 0 1 1 5.1 2.25Q12 12.5 12 14m0 3v.15"/>',
  sparkle:'<path fill="#ffe340" stroke="#ffad0c" d="M12 1Q14 10 22 12Q14 14 12 23Q10 14 2 12Q10 10 12 1Z"/>',
  close:'<path stroke-width="3" d="m6 6 12 12M6 18 18 6"/>',
  play:'<path fill="currentColor" d="M6 4Q6 2 8 3l13 8q1.5 1 0 2L8 21q-2 1-2-1Z"/>',
  again:'<path stroke-width="2.6" d="M4 9a8.5 8.5 0 1 1 0 6M4 3v6h6"/>',
  undo:'<path stroke-width="2.5" d="M4 9h10a5 5 0 1 1 0 10h-3M8 4 3 9l5 5"/>',
  check:'<path stroke-width="3.3" d="m4 12 5 5 11-11"/>',
  light:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Z" fill="#ffde4e" stroke="#df8800"/><path d="M10 21h4M12 17v-5l2-2m-2 2-2-2" stroke="#82522c"/>',
  dir:'<path fill="currentColor" stroke-width="2.4" d="M9.8 21V11H4l8-8 8 8h-5.8v10Z"/>',
  flag:'<path stroke="#844825" stroke-width="2.2" d="M5 3v18"/><path fill="#ff4b41" stroke="#d53035" d="M5 3q4-3 8 0t8 0v10q-4 3-8 0t-8 0Z"/><circle r="1.6" fill="#ffd64d" stroke="#ad6232" cx="5" cy="2"/>',
  tree:'<rect x="10" y="13" width="4" height="9" rx="1" fill="#a66337" stroke="#834628"/><path d="M6 17C0 16 1 8 5 8C5 0 18-1 19 8C24 8 23 18 17 17Q14 21 9 17Z" fill="#46b636" stroke="#16783f"/><path d="M5 12C5 7 8 10 8 6Q14 0 18 9Q17 13 12 11Q8 15 5 12" fill="#99df38" stroke="none"/>',
  ice:'<path d="M1 15 6 6l4 4 5-8 8 12-7 8H6Z" fill="#42bcf3" stroke="#218ed5"/><path d="m6 6-3 6 4-2 2 2 1-2Zm9-4-4 7 5-1 4 2Z" fill="#fff" stroke="none"/><path d="m11 20 4-10 2 6Z" stroke="none" fill="#a4f6ff"/>',
  boat:'<path d="M3 17h19l-4 5H7Z" fill="#d46b2a" stroke="#a84c2d"/><path d="M12 17V2" stroke="#894d2c"/><path d="M10 15H2Q6 12 10 5Z" fill="#fff" stroke="#fff"/><path d="M14 15V4l7 11Z" fill="#ff645a" stroke="#ef443c"/><path d="M12 2h-4l4 2" fill="#ffd337" stroke="#ffa509"/>',
  sweet0:'<g transform="rotate(-30 12 12)"><path d="m7 10-5-3v10l5-3m10 0 5 3V7l-5 3" fill="#ff7c9d" stroke="#d93666"/><circle r="6.3" cx="12" cy="12" fill="#ff3b78" stroke="#d92760"/><path d="m8 9 2-1" stroke="white"/></g>',
  sweet1:'<path d="M3 17q0-14 9-14t9 14c0 5-18 5-18 0Z" fill="#39c4fc" stroke="#008fda"/><path d="M8 10q0-2 2-3" stroke="#fff" stroke-width="2"/><path d="M5 17q6 3 14 0" stroke="#039deb"/>',
  sweet2:'<path d="m13 11 6 11" stroke="#bd7933" stroke-width="3"/><circle r="8.5" cx="10.5" cy="10" fill="#ffaf24" stroke="#ef7f05"/><path d="M4 10a6.5 6.5 0 0 1 13 0c0 8-10 7-10 1 0-4 6-5 6-1q0 2-2 1" stroke="white" stroke-width="2"/>',
  sun:'<circle cx="12" cy="12" r="6.1" fill="#ffcc17" stroke="#ed8500"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" stroke="#ffa319" stroke-width="2"/>',
  heart:'<path d="M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z" fill="#ff537c" stroke="#d72554"/>',
  moon:'<path d="M20 18C12 20 4 9 13 2a10 10 0 1 0 7 16Z" fill="#b395ff" stroke="#7750d9"/>',
  gem:'<path d="m2 9 5-6h10l5 6-10 12Z" fill="#59e0ef" stroke="#048ac7"/><path d="M2 9h20M8 9l4-6 4 6-4 12Z" stroke="#0a94ca"/><path d="m6 7 2-2" stroke="#fff"/>',
  rocket:'<path d="M9 13c-5-1-6 4-6 8l6-3m6-5c5-1 6 4 6 8l-6-3" fill="#ff694a" stroke="#b73b2c"/><path d="M8 19Q4 6 12 1q8 5 4 18Z" fill="#fff" stroke="#154475"/><path d="m8.3 6 3.7-5 3.7 5Z" fill="#ff794c" stroke="#c0432c"/><circle cx="12" cy="11" r="2.4" fill="#6edcff" stroke="#168ac9"/><path d="M10 21h4" stroke="#e68721" stroke-width="2.5"/>',
  wait:'<path d="M7 5v14m10-14v14" stroke-width="5"/>',
  repeat:'<path stroke-width="2.5" d="M5 12V9q0-3 3-3h12m-4-4 4 4-4 4m3 2v3q0 3-3 3H4m4-4-4 4 4 4"/>'
};
const icon = name => '<svg class="icon '+name+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
const bot = '<img class="bot" src="art/byte.webp" alt="Byte" draggable="false">';
const islandPic = n => '<img class="island-pic" draggable="false" src="art/island-'+n+'.webp" alt="">';

