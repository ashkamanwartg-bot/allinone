// Scenes and comic panels. The characters are in mascot.js.
(() => {
  const K = "#1B1B2F", o = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, CAST = MC.CAST;
  // ---------- backgrounds, 400 x 300 ----------
  const rays = (a, b) => `<rect width="400" height="300" fill="${a}"/><g fill="${b}">${Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6, r = 520; return `<path d="M200 170L${(200 + r * Math.cos(t)).toFixed(0)} ${(170 + r * Math.sin(t)).toFixed(0)}L${(200 + r * Math.cos(t + .26)).toFixed(0)} ${(170 + r * Math.sin(t + .26)).toFixed(0)}Z"/>`; }).join("")}</g>`;
  const dots = (a, b) => { let s = `<rect width="400" height="300" fill="${a}"/><g fill="${b}">`; for (let r = 0; r < 13; r++) for (let c = 0; c < 17; c++) { const q = Math.max(0, (r - 2) * .85); if (q) s += `<circle cx="${c * 25 + (r % 2) * 12.5}" cy="${r * 24}" r="${q.toFixed(1)}"/>`; } return s + "</g>"; };
  const cookie = (x, y, r = 16) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#E0A04E" ${o} stroke-width="4"/><circle cx="${-r * .3}" cy="${-r * .3}" r="${r * .18}" fill="#5B2E13"/><circle cx="${r * .35}" cy="${-r * .05}" r="${r * .18}" fill="#5B2E13"/><circle cx="${-r * .1}" cy="${r * .4}" r="${r * .18}" fill="#5B2E13"/></g>`;
  const crate = (x, y, s = 46) => `<g transform="translate(${x} ${y})"><rect width="${s}" height="${s * .8}" fill="#D9934A" ${o} stroke-width="4"/><path d="M0 ${s * .4}H${s}M${s * .5} 0V${s * .8}" ${o} stroke-width="3"/></g>`;
  const towers = (c, y0 = 0) => [[0, 150, 62], [70, 190, 54], [132, 130, 58], [270, 170, 60], [336, 120, 70]].map(([x, h, w]) => `<g><rect x="${x}" y="${300 - h + y0}" width="${w}" height="${h}" fill="${c}" ${o} stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x + 10 + (i % 2) * (w / 2 - 4)}" y="${300 - h + y0 + 14 + (i >> 1) * 30}" width="12" height="15" fill="#FFE27A"/>`).join("")}</g>`).join("");
  const SCENES = {
    factory: () => dots("#FFE27A", "#FFC02E") + `<path d="M0 232H400V300H0Z" fill="#8A5A3B" ${o}/><path d="M0 232H400" ${o} stroke-width="8"/>` + [30, 90, 150, 210, 270, 330, 390].map(x => cookie(x, 216)).join("") + `<path d="M300 0V70M320 0V70" ${o}/><rect x="278" y="66" width="64" height="36" rx="6" fill="#C8CFDA" ${o}/>`,
    crates: () => dots("#FFB27A", "#FF9447") + crate(10, 262) + crate(60, 262) + crate(34, 225) + crate(300, 262) + crate(350, 262) + crate(326, 225) + crate(350, 188),
    zap: () => rays("#FF8A3D", "#FFB35C"), gold: () => rays("#FFD23F", "#FFE588"), rose: () => rays("#FF7FA6", "#FFA3BF"), lilac: () => rays("#B79BFF", "#CDB9FF"), sky: () => rays("#59CDF5", "#8ADDF9"), mint: () => rays("#5FDCA8", "#92EBC6"),
    pinkdots: () => dots("#FFC1D6", "#FF92B6"), bluedots: () => dots("#BDEBFB", "#7BD5F5"), greendots: () => dots("#D8F7A8", "#AEE85A"), violetdots: () => dots("#E2D3FF", "#BE9FFF"),
    tray: () => dots("#FFE27A", "#FFC02E") + `<rect x="30" y="196" width="340" height="96" rx="10" fill="#C8CFDA" ${o}/>` + Array.from({ length: 21 }, (_, i) => cookie(62 + (i % 7) * 46, 216 + (i / 7 | 0) * 28, 11)).join(""),
    truck: () => dots("#BDEBFB", "#7BD5F5") + `<path d="M0 270H400V300H0Z" fill="#5B5B78" ${o}/><path d="M20 285H70M130 285H180M240 285H290M350 285H400" stroke="#FFD23F" stroke-width="5"/><rect x="190" y="160" width="140" height="92" fill="#fff" ${o}/><path d="M330 190H368L392 222V252H330Z" fill="#E63950" ${o}/><circle cx="226" cy="256" r="19" fill="${K}"/><circle cx="226" cy="256" r="8" fill="#fff"/><circle cx="350" cy="256" r="19" fill="${K}"/><circle cx="350" cy="256" r="8" fill="#fff"/>` + cookie(260, 206, 24),
    bus: () => dots("#BDEBFB", "#7BD5F5") + `<path d="M0 270H400V300H0Z" fill="#5B5B78" ${o}/><rect x="40" y="130" width="320" height="120" rx="16" fill="#FFC02E" ${o}/><path d="M40 210H360" ${o}/>${[60, 118, 176, 234, 292].map(x => `<rect x="${x}" y="150" width="44" height="40" rx="5" fill="#fff" ${o}/>`).join("")}<circle cx="106" cy="254" r="22" fill="${K}"/><circle cx="106" cy="254" r="9" fill="#fff"/><circle cx="296" cy="254" r="22" fill="${K}"/><circle cx="296" cy="254" r="9" fill="#fff"/>`,
    night: () => `<rect width="400" height="300" fill="#2B2F77"/><circle cx="330" cy="52" r="28" fill="#FFE27A" ${o}/>${[[40, 40], [110, 70], [180, 30], [250, 80], [60, 110], [220, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join("")}` + towers("#4A53B8"),
    roofs: () => dots("#9BE3FA", "#59CDF5") + towers("#FF9DBE", 30), zip: () => dots("#9BE3FA", "#59CDF5") + towers("#C9B3FF", 60) + `<path d="M0 40L400 176" stroke="${K}" stroke-width="6"/><circle cx="0" cy="40" r="10" fill="#FFD23F" ${o}/>`,
    lab: () => dots("#E2D3FF", "#BE9FFF") + `<path d="M0 240H400V300H0Z" fill="#5E3FA8" ${o}/><g ${o} fill="#fff"><path d="M296 120H324V166L350 236H270L296 166Z"/><path d="M287 192H333L350 236H270Z" fill="#A6E22E"/><path d="M70 150H86V230Q78 242 70 230Z"/><path d="M70 190H86V230Q78 242 70 230Z" fill="#FF7FA6"/><path d="M100 150H116V230Q108 242 100 230Z"/><path d="M100 170H116V230Q108 242 100 230Z" fill="#59CDF5"/></g>`,
    swarm: () => dots("#D8F7A8", "#AEE85A"),
    jail: () => `<rect width="400" height="300" fill="#8D86B8"/><path d="M0 250H400V300H0Z" fill="#5C5689" ${o}/><g stroke="#5C5689" stroke-width="3">${[40, 90, 140, 190].map((y, i) => `<path d="M0 ${y}H400M${i % 2 ? 60 : 110} ${y}V${y + 50}M${i % 2 ? 220 : 280} ${y}V${y + 50}"/>`).join("")}</g>`,
    signal: () => `<rect width="400" height="300" fill="#2B2F77"/><path d="M150 300L60 0H340L250 300Z" fill="#FFF3A6" opacity=".35"/><circle cx="200" cy="84" r="66" fill="#FFF3A6" ${o}/><path d="M160 54L200 116L240 54" fill="none" stroke="#C2185B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` + towers("#4A53B8", 80),
    edge: () => dots("#BDEBFB", "#7BD5F5") + `<path d="M200 300V236Q214 170 400 148V300Z" fill="#7DB80F" ${o}/><path d="M200 236V300" ${o} stroke-width="8"/>`,
  };
  MC.scene = name => `<svg class="back" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES[name]()}</svg>`;
  MC.SCENES = SCENES;
  MC.burst = (text, color = "#FFD23F", cls = "") => {
    let d = ""; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14, r = i % 2 ? 62 : 92 + (i % 3) * 8; d += `${i ? "L" : "M"}${(120 + r * 1.12 * Math.cos(a)).toFixed(0)} ${(105 + r * .92 * Math.sin(a)).toFixed(0)}`; }
    return `<span class="fx ${cls}"><svg viewBox="0 0 240 210" aria-hidden="true"><path d="${d}Z" fill="${color}" ${o}/></svg><b>${text}</b></span>`;
  };
  const OVER = {
    swarm: () => `<div class="swarm">${["happy", "wow", "smug", "happy", "hmm", "happy", "wow"].map(m => MC.who("blip", m)).join("")}</div>`,
    bars: () => `<svg class="bars" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">${[30, 85, 140, 195, 250, 305, 360].map(x => `<rect x="${x}" y="-5" width="13" height="210" fill="#C8CFDA" stroke="${K}" stroke-width="4"/>`).join("")}</svg>`,
  };
  // one panel: { bg, cap, say: [[who, mood, words, "l" | "r"]], cast: extra silent characters, fx }
  MC.panel = (p, i = 0) => {
    const say = p.say || [], cast = [...say, ...(p.cast || [])];
    return `<figure class="panel" style="--i:${i}">${MC.scene(p.bg)}${p.cap ? `<figcaption class="${p.cap[0] === "(" ? "aside" : ""}">${p.cap}</figcaption>` : ""}
      <div class="talk">${say.map(([id, , words, side]) => `<p class="say ${side || "l"}"><span class="sr">${CAST[id].name}: </span>${words}</p>`).join("")}</div>
      <div class="cast n${cast.length}">${cast.map(([id, mood, , side]) => MC.who(id, mood, side === "r" ? "r" : "")).join("")}${p.over ? OVER[p.over]() : ""}</div>${p.fx ? MC.burst(p.fx, p.fxc) : ""}</figure>`;
  };
})();
