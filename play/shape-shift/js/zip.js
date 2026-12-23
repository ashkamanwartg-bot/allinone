/* Zip the hummingbird: never sits still, and that is a superpower. Moods are classes on the <svg>. */
(function () {
  'use strict';
  const I = '#0E2A2B', line = 'stroke="' + I + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  let n = 0;
  window.SSZip = {
    svg() {
      const k = 'z' + (++n);
      return `<svg class="zip m-idle" viewBox="0 0 250 210" role="img" aria-label="Zip the hummingbird"><defs>
<radialGradient id="${k}a" cx=".38" cy=".28" r=".8"><stop offset="0" stop-color="#6FF2C8"/><stop offset=".45" stop-color="#14B88F"/><stop offset="1" stop-color="#067A66"/></radialGradient>
<linearGradient id="${k}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6A86"/><stop offset="1" stop-color="#C0103A"/></linearGradient>
<linearGradient id="${k}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8FE3F2"/></linearGradient></defs>
<g class="z-all">
 <g class="z-wing back"><path d="M112 104C104 62 76 26 34 8C32 54 54 100 104 118Z" fill="url(#${k}c)" ${line} opacity=".8"/></g>
 <path class="z-tail" d="M74 156C52 160 30 176 12 200C34 198 46 192 52 188C50 196 48 200 46 206C66 198 84 184 94 166Z" fill="url(#${k}b)" ${line}/>
 <path d="M168 92C172 136 128 178 66 170C62 134 82 92 124 78Z" fill="url(#${k}a)" ${line}/>
 <path d="M160 112C156 142 124 166 82 166C92 140 120 122 160 112Z" fill="#F4FFF9" opacity=".92"/>
 <path d="M116 174l-4 16m0 0l-8 4m8-4l7 5M132 168l0 17m0 0l-8 5m8-5l8 4" fill="none" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/>
 <g class="z-head">
  <path d="M118 40C104 26 100 14 104 4C116 8 124 16 128 26C128 14 134 4 144 0C150 12 148 24 142 34Z" fill="url(#${k}b)" ${line}/>
  <circle cx="142" cy="72" r="43" fill="url(#${k}a)" ${line}/>
  <path d="M106 94C122 104 158 104 182 86C184 112 158 130 134 124C120 120 110 110 106 94Z" fill="url(#${k}b)" ${line}/>
  <path d="M122 108q6 7 12 1q6 7 13 0q6 5 12-3" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
  <g class="z-low"><path d="M179 74L236 72L180 85Z" fill="#E89A00" ${line}/></g><path d="M178 60C200 60 224 64 246 70L180 78Z" fill="#FFC629" ${line}/>
  <ellipse cx="122" cy="44" rx="14" ry="7" fill="#fff" opacity=".55" transform="rotate(-32 122 44)"/>
  <circle cx="126" cy="88" r="7" fill="#FF8FA3" opacity=".8"/>
  <g class="z-open"><ellipse cx="152" cy="66" rx="16" ry="18" fill="#fff" ${line}/><g class="z-eye"><circle cx="157" cy="67" r="9.5" fill="${I}"/><circle cx="160.500" cy="62.500" r="3.6" fill="#fff"/><circle cx="154" cy="71" r="1.8" fill="#fff"/></g></g>
  <path class="z-happy" d="M136 70Q152 48 168 70" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>
  <path class="z-brow" d="M138 42Q152 34 168 44" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>
 </g>
 <g class="z-wing front"><path d="M116 118C96 84 62 52 14 44C22 92 54 128 108 134Z" fill="url(#${k}c)" ${line}/><path d="M36 60C52 88 76 108 104 120M62 66C74 86 90 102 108 114" fill="none" stroke="#3E8EF7" stroke-width="3.500" opacity=".55" stroke-linecap="round"/></g>
</g></svg>`;
    },
    mood(el, m, ms) { if (!el) return; const s = el.querySelector('.zip') || el; clearTimeout(s._t); s.setAttribute('class', 'zip m-' + m); if (ms) s._t = setTimeout(() => s.setAttribute('class', 'zip m-idle'), ms); }
  };
})();
