// The cast, drawn in code, and how they react: happy, think, talk, cheer, party and dance.
(() => {
  const K = "#1B1B2F", o = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  // one eye, with the brow or lid that goes with the mood. `side` is -1 for the left eye, 1 for the right.
  const eye = (x, y, r, mood, side, skin) => {
    const R = mood === "wow" ? r * 1.2 : r, p = mood === "wow" ? R * .32 : R * .52, dx = mood === "hmm" ? R * .3 : mood === "smug" ? -R * .22 : 0, dy = mood === "hmm" ? -R * .28 : mood === "sad" ? R * .2 : 0;
    const lid = mood === "smug" ? `<path d="M${x - R} ${y}A${R} ${R} 0 0 1 ${x + R} ${y}Z" fill="${skin}" ${o}/>` : "";
    const brow = { yell: [6, -4], sad: [-7, 5], hmm: side > 0 ? [-9, -7] : [0, 0], wow: [-9, -9] }[mood];   // [inner end, outer end]
    return `<g class="eye"><circle cx="${x}" cy="${y}" r="${R}" fill="#fff" ${o}/><circle cx="${x + dx}" cy="${y + dy}" r="${p}" fill="${K}"/><circle cx="${x + dx + p * .35}" cy="${y + dy - p * .4}" r="${p * .32}" fill="#fff"/>${lid}</g>`
      + (brow ? `<path d="M${x + side * R} ${y - R - 8 + brow[1]}L${x - side * R} ${y - R - 8 + brow[0]}" fill="none" ${o}/>` : "");
  };
  const mouth = (x, y, w, mood) => ({
    happy: `<path d="M${x - w} ${y}Q${x} ${y + w * 1.7} ${x + w} ${y}Z" fill="#7A1F3D" ${o}/><path d="M${x - w * .45} ${y + w * .55}Q${x} ${y + w * .3} ${x + w * .45} ${y + w * .55}Q${x} ${y + w * .95} ${x - w * .45} ${y + w * .55}Z" fill="#FF7E9D"/>`,
    wow: `<ellipse cx="${x}" cy="${y + w * .5}" rx="${w * .5}" ry="${w * .72}" fill="#7A1F3D" ${o}/>`,
    talk: `<g class="m1"><path d="M${x - w * .8} ${y}Q${x} ${y + w * 1.5} ${x + w * .8} ${y}Z" fill="#7A1F3D" ${o}/></g><g class="m2"><path d="M${x - w * .6} ${y + 5}Q${x} ${y + 12} ${x + w * .6} ${y + 5}" fill="none" ${o}/></g>`,
    hmm: `<path d="M${x - w * .7} ${y + 6}Q${x - w * .2} ${y - 3} ${x} ${y + 5}T${x + w * .8} ${y + 1}" fill="none" ${o}/>`,
    smug: `<path d="M${x - w * .7} ${y + 4}Q${x + w * .3} ${y + w * .8} ${x + w} ${y - 4}" fill="none" ${o}/>`,
    sad: `<path d="M${x - w * .7} ${y + w * .6}Q${x} ${y - w * .3} ${x + w * .7} ${y + w * .6}" fill="none" ${o}/>`,
    yell: `<path d="M${x - w} ${y - 2}Q${x} ${y - 9} ${x + w} ${y - 2}L${x + w * .7} ${y + w * 1.15}Q${x} ${y + w * 1.4} ${x - w * .7} ${y + w * 1.15}Z" fill="#7A1F3D" ${o}/><path d="M${x - w * .8} ${y + 1}H${x + w * .8}L${x + w * .7} ${y + 7}H${x - w * .7}Z" fill="#fff"/>`,
  })[mood];
  const CAST = {
    biscuit: { name: "Biscuit", draw: m => { const f = "#F5B556"; return `
      <path d="M62 112Q20 150 26 192L100 178L174 192Q180 150 138 112Z" fill="#E63950" ${o}/>
      <ellipse cx="78" cy="190" rx="17" ry="9" fill="${f}" ${o}/><ellipse cx="122" cy="190" rx="17" ry="9" fill="${f}" ${o}/>
      <ellipse cx="100" cy="150" rx="46" ry="40" fill="${f}" ${o}/><ellipse cx="100" cy="158" rx="28" ry="27" fill="#FFF3DC"/>
      <circle cx="50" cy="56" r="17" fill="${f}" ${o}/><circle cx="50" cy="57" r="8" fill="#FF9DBE"/><circle cx="150" cy="56" r="17" fill="${f}" ${o}/><circle cx="150" cy="57" r="8" fill="#FF9DBE"/>
      <ellipse cx="100" cy="92" rx="63" ry="48" fill="${f}" ${o}/><ellipse cx="100" cy="112" rx="37" ry="23" fill="#FFF3DC"/>
      <ellipse cx="50" cy="106" rx="11" ry="8" fill="#FF8FA8"/><ellipse cx="150" cy="106" rx="11" ry="8" fill="#FF8FA8"/>
      ${eye(76, 84, 13, m, -1, f)}${eye(124, 84, 13, m, 1, f)}<path d="M93 98H107L100 106Z" fill="#E6506E" ${o} stroke-width="3"/>${mouth(100, 111, 15, m)}
      <path d="M68 46Q50 14 80 16Q92 -4 112 10Q146 4 134 46Z" fill="#fff" ${o}/><path d="M68 46Q100 56 134 46" fill="none" ${o}/>
      <path d="M57 142Q40 138 38 122" fill="none" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M57 142Q40 138 38 122" fill="none" stroke="${f}" stroke-width="10" stroke-linecap="round"/>
      <path d="M143 142Q160 138 162 122" fill="none" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M143 142Q160 138 162 122" fill="none" stroke="${f}" stroke-width="10" stroke-linecap="round"/>`; } },
    remy: { name: "Remy the Remainder", draw: m => { const f = "#A66BF0"; return `
      <path d="M22 186Q14 160 34 142Q28 84 66 68Q82 34 114 48Q160 48 160 98Q186 116 170 146Q190 164 178 186Q160 196 142 188Q120 198 100 188Q78 198 60 188Q38 196 22 186Z" fill="${f}" ${o}/>
      <path d="M56 96Q58 78 74 74" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>
      <circle cx="48" cy="164" r="6" fill="#7E45CC"/><circle cx="150" cy="158" r="8" fill="#7E45CC"/><circle cx="134" cy="172" r="4" fill="#7E45CC"/>
      ${eye(106, 100, 25, m, 1, f)}${mouth(104, 142, 20, m)}
      <path d="M150 40l7 8l11 -2l-5 10l6 10l-11 -2l-8 8l-2 -11l-10 -5l10 -5z" fill="#E8A34A" ${o} stroke-width="4"/>`; } },
    kit: { name: "Kit", draw: m => { const f = "#FF7A3D"; return `
      <path d="M140 170Q196 176 188 122Q184 104 170 112Q178 148 136 146Z" fill="${f}" ${o}/><path d="M188 122Q184 104 170 112Q174 124 172 132Z" fill="#fff" ${o} stroke-width="4"/>
      <ellipse cx="80" cy="190" rx="16" ry="8" fill="${K}"/><ellipse cx="120" cy="190" rx="16" ry="8" fill="${K}"/>
      <path d="M62 188Q56 128 100 126Q144 128 138 188Z" fill="#2E4BC6" ${o}/><path d="M100 128V188" ${o} stroke-width="4"/><path d="M112 146L130 150L116 164Z" fill="#FFD23F" ${o} stroke-width="3"/>
      <path d="M42 74L36 14L82 42Z" fill="${f}" ${o}/><path d="M158 74L164 14L118 42Z" fill="${f}" ${o}/>
      <path d="M36 84Q38 40 100 38Q162 40 164 84Q152 118 100 134Q48 118 36 84Z" fill="${f}" ${o}/>
      <path d="M38 88Q62 84 78 100Q88 114 100 114Q112 114 122 100Q138 84 162 88Q150 118 100 134Q50 118 38 88Z" fill="#fff"/>
      <path d="M44 62Q48 22 100 20Q152 22 156 62Q128 52 100 52Q72 52 44 62Z" fill="#FFD23F" ${o}/><path d="M92 21V52M108 21V52" ${o} stroke-width="4"/>
      ${eye(74, 78, 13, m, -1, f)}${eye(126, 78, 13, m, 1, f)}<ellipse cx="100" cy="101" rx="8" ry="6" fill="${K}"/>${mouth(100, 111, 12, m)}`; } },
    flatly: { name: "Sir Flatly", draw: m => { const f = "#B4BFD4"; return `
      <path d="M84 182V194M116 182V194" stroke="#F08A24" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="100" cy="154" rx="86" ry="33" fill="${f}" ${o}/><path d="M18 150Q40 174 78 166Q60 146 18 150Z" fill="#8C9AB8" ${o}/><path d="M182 150Q160 174 122 166Q140 146 182 150Z" fill="#8C9AB8" ${o}/>
      <path d="M76 124L100 134L124 124L124 142L100 134L76 142Z" fill="#E63950" ${o}/>
      <ellipse cx="100" cy="92" rx="58" ry="35" fill="${f}" ${o}/>
      ${eye(74, 86, 13, m, -1, f)}${eye(126, 86, 13, m, 1, f)}<circle cx="126" cy="86" r="20" fill="none" stroke="#D9A400" stroke-width="5"/><path d="M144 96Q156 116 150 134" fill="none" stroke="#D9A400" stroke-width="3"/>
      <path d="M86 98L100 92L114 98L100 ${{ wow: 118, yell: 120, happy: 114 }[m] || 108}Z" fill="#F6A623" ${o}/><path d="M88 99H112" ${o} stroke-width="3"/>
      <path d="M46 62H154" ${o} stroke-width="9"/><path d="M66 60V46H134V60Z" fill="#3A3A5C" ${o}/><path d="M68 54H132" stroke="#E63950" stroke-width="6"/>`; } },
    octavia: { name: "Dr. Octavia", draw: m => {
      const f = "#29BDAE", arm = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="25" stroke-linecap="round"/>`, arm2 = d => `<path d="${d}" fill="none" stroke="${f}" stroke-width="15" stroke-linecap="round"/>`;
      const arms = ["M72 130Q40 140 26 118", "M128 130Q160 140 176 112", "M76 140Q50 170 24 172", "M124 140Q150 170 176 172", "M88 146Q82 176 66 188", "M112 146Q118 176 134 188"];
      return `${arms.map(arm).join("")}${arms.map(arm2).join("")}
      <path d="M40 92Q36 14 100 14Q164 14 160 92Q160 146 100 148Q40 146 40 92Z" fill="${f}" ${o}/><path d="M56 60Q62 36 82 30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>
      <circle cx="62" cy="118" r="9" fill="#FF9DBE"/><circle cx="138" cy="118" r="9" fill="#FF9DBE"/><circle cx="118" cy="32" r="5" fill="#1C9184"/><circle cx="134" cy="44" r="4" fill="#1C9184"/>
      ${eye(76, 82, 15, m, -1, f)}${eye(124, 82, 15, m, 1, f)}<g fill="none" stroke="#FF4F8B" stroke-width="6"><circle cx="76" cy="82" r="22"/><circle cx="124" cy="82" r="22"/><path d="M96 78Q100 74 104 78"/></g>${mouth(100, 116, 14, m)}
      <path d="M170 116L186 76" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M170 116L186 76" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>`; } },
    blip: { name: "Blip", draw: m => { const f = "#A6E22E"; return `
      <path d="M100 56Q92 34 108 20" fill="none" ${o}/><circle cx="110" cy="17" r="10" fill="#FF4F8B" ${o}/>
      <path d="M34 182Q28 120 40 82Q50 54 100 54Q150 54 160 82Q172 120 166 182Q150 194 134 184Q118 196 100 186Q82 196 66 184Q50 194 34 182Z" fill="${f}" ${o}/>
      <path d="M54 104Q54 80 72 74" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/><circle cx="142" cy="160" r="7" fill="#7DB80F"/><circle cx="60" cy="158" r="5" fill="#7DB80F"/>
      ${eye(78, 108, 17, m, -1, f)}${eye(126, 108, 17, m, 1, f)}${mouth(102, 138, 17, m)}`; } },
  };
  MC.CAST = CAST;
  MC.who = (id, mood = "happy", cls = "") => `<svg class="who ${id} ${cls}" viewBox="0 0 200 200" aria-hidden="true">${CAST[id].draw(mood)}</svg>`;

  // A character on the page that reacts: el.react("think")
  const FACE = { happy: "happy", think: "hmm", talk: "talk", cheer: "happy", party: "yell", dance: "happy", oops: "wow", smug: "smug", sad: "sad" };
  MC.mascot = (id, mood = "happy") => {
    const el = document.createElement("span"); el.className = "mascot"; let calm;
    el.react = (m, ms = 0) => { clearTimeout(calm); if (el.dataset.mood !== m) { el.dataset.mood = m; el.innerHTML = MC.who(id, FACE[m] || "happy"); } if (ms) calm = setTimeout(() => el.react("happy"), ms); };
    el.react(mood); return el;
  };
})();
