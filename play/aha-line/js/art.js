/* Snick the ticket punch, the night train, and the view from its window. All drawn here as SVG. */
(function (root) {
  const AL = root.AL, K = AL.K, I = K.ink;

  /* Snick: a chunky ticket punch with a conductor's cap. Moods: happy, talk, think, cheer, dance, oops */
  AL.snick = (mood = 'happy') => {
    const eye = { happy: [0, 0], talk: [1, -1], think: [4, -5], cheer: [0, 0], dance: [0, 0], oops: [-3, 2] }[mood] || [0, 0], shut = mood === 'cheer' || mood === 'dance';
    const e = x => shut ? `<path d="M${x - 11} 76q11 -14 22 0" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>` : `<g class="blink"><ellipse cx="${x}" cy="73" rx="14" ry="16" fill="#fff" stroke="${I}" stroke-width="4"/><circle cx="${x + eye[0]}" cy="${75 + eye[1]}" r="7.500" fill="${I}"/><circle cx="${x + eye[0] + 2.5}" cy="${72 + eye[1]}" r="2.600" fill="#fff"/></g>`;
    const jaw = { happy: 8, talk: 15, think: 4, cheer: 20, dance: 16, oops: 6 }[mood] || 8;
    return `<svg viewBox="0 0 180 200" class="snick m-${mood}" aria-hidden="true"><ellipse cx="90" cy="191" rx="50" ry="7" fill="${I}" opacity=".18"/><g class="body">
      <path d="M62 140Q52 168 58 186H76Q74 164 84 146Z" fill="#0E9C8D" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M118 140Q128 168 122 186H104Q106 164 96 146Z" fill="#0E9C8D" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
      <g class="arm l"><path d="M34 104Q12 112 10 ${mood === 'cheer' || mood === 'dance' ? 74 : 132}" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M34 104Q12 112 10 ${mood === 'cheer' || mood === 'dance' ? 74 : 132}" fill="none" stroke="#19C3B2" stroke-width="6" stroke-linecap="round"/></g>
      <g class="arm r"><path d="M146 104Q168 112 170 ${mood === 'happy' ? 132 : 70}" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M146 104Q168 112 170 ${mood === 'happy' ? 132 : 70}" fill="none" stroke="#19C3B2" stroke-width="6" stroke-linecap="round"/></g>
      <g class="jaw" transform="translate(0 ${jaw})"><path d="M36 112H144V128Q144 150 90 150Q36 150 36 128Z" fill="#0E9C8D" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M80 112l5 -9h10l5 9z" fill="${K.sun}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/></g>
      <path d="M44 ${107 + jaw / 2}H136" stroke="#7A1330" stroke-width="${8 + jaw}"/>
      <path d="M30 108V74Q30 34 90 34Q150 34 150 74V108Q150 116 142 116H38Q30 116 30 108Z" fill="#19C3B2" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M42 78Q44 50 74 45" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65"/>
      ${e(68)}${e(112)}<circle cx="46" cy="96" r="6" fill="#FF8FA3" opacity=".8"/><circle cx="134" cy="96" r="6" fill="#FF8FA3" opacity=".8"/>
      <g class="cap"><path d="M42 40Q40 8 90 8Q140 8 138 40Z" fill="${K.red}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M36 42Q90 26 144 42L140 52Q90 38 40 52Z" fill="${I}"/><circle cx="90" cy="24" r="8" fill="${K.sun}" stroke="${I}" stroke-width="3.500"/></g></g></svg>`;
  };

  /* the view from the window: one simple silhouette per kind of place */
  const SKY = {
    desert: ['#FFB65C', '#FFE3A8', '#C9702F', 'M60 300V262H96V232H132V202H168V172H232V202H268V232H304V262H340V300ZM470 300q10-60 0-96m0 0q-28-14-44 6m44-6q28-14 44 6m-44-6q-6-26-30-26m30 26q8-26 32-24M600 300l70-60 70 60z'],
    temple: ['#7CC4FF', '#E3F4FF', '#F4EBD8', 'M90 300V286H110V196H90V180L250 126L410 180V196H390V286H410V300ZM140 286V200H162V286ZM196 286V200H218V286ZM282 286V200H304V286ZM338 286V200H360V286ZM520 300q90-90 260-60v60z'],
    harbour: ['#48B8E8', '#D7F5FF', '#EFE2C4', 'M120 300V262H146L156 170H140V150H162V122L186 104L210 122V150H232V170H216L226 262H252V300ZM420 300L440 270H520L540 300ZM478 270V200L524 262ZM620 300L634 280H700L714 300ZM664 280V226L700 274Z'],
    palace: ['#FF9A8B', '#FFE6C9', '#FFF3DC', 'M110 300V210H150V184Q150 160 170 146V132V146Q190 160 190 184V210H250V176Q250 132 300 108V88V108Q350 132 350 176V210H410V184Q410 160 430 146V132V146Q450 160 450 184V210H490V300ZM280 300V240Q300 214 320 240V300Z'],
    pagoda: ['#FF8FA8', '#FFE9D6', '#C73A4C', 'M190 300V262H150Q170 254 178 240H200V212H164Q184 204 192 190H212V164H180Q204 154 216 132L230 104L244 132Q256 154 280 164H248V190H268Q276 204 296 212H260V240H282Q290 254 310 262H270V300ZM480 300q60-130 130-30q60-60 130 30z'],
    dome: ['#5B6BD8', '#FFD9B8', '#2FA7A0', 'M90 300V120L104 92L118 120V300ZM180 300V226Q180 152 270 118V96V118Q360 152 360 226V300ZM422 300V120L436 92L450 120V300ZM540 300V240Q540 206 580 190Q620 206 620 240V300Z'],
    canal: ['#8FB9FF', '#F3EBFF', '#B5533C', 'M60 300V180L74 180V166H88V152H112V166H126V180H140V300ZM140 300V196L186 150L232 196V300ZM232 300V170H250Q250 146 278 146Q306 146 306 170H324V300ZM324 300V190L366 140L408 190V300ZM520 300V130H536V108L560 76L584 108V130H600V300ZM600 300V220H720V300Z'],
    city: ['#3A3F9E', '#FF9FB6', '#1E1B4B', 'M50 300V170H110V300ZM120 300V110H190V300ZM200 300V200H260V300ZM270 300V80H296V56H318V80H344V300ZM356 300V150H430V300ZM442 300V210H510V300ZM522 300V120H586V300ZM598 300V180H680V300Z']
  };
  AL.view = (sky, col) => {
    const [a, b, c, d] = SKY[sky] || SKY.city, id = 'v' + sky; return `<svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMax slice" class="view" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><pattern id="${id}d" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.200" fill="#fff" opacity=".34"/></pattern></defs>
      <rect width="800" height="360" fill="url(#${id})"/><rect width="800" height="190" fill="url(#${id}d)"/><circle class="sun" cx="650" cy="86" r="42" fill="#FFF3B0" stroke="${I}" stroke-width="5"/>
      <g class="far" opacity=".35"><path d="M-40 300q120-90 240-20t240-30t240 0t240-10V360H-40Z" fill="${c}"/></g><g class="near"><path d="${d}" fill="${c}" fill-rule="evenodd" stroke="${I}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g>
      <path d="M-20 300H820V380H-20Z" fill="${col}" stroke="${I}" stroke-width="5"/><g class="ties">${AL.range(22, i => `<rect x="${i * 44 - 40}" y="330" width="24" height="9" rx="3" fill="${I}" opacity=".55"/>`).join('')}</g></svg>`;
  };

  /* the train that crosses the cover and slides into each station */
  AL.train = (cars = 3, col = K.red) => {
    const w = 210, tot = cars * w + 190; const cs = AL.range(cars, i => { const x = i * w, f = [K.blue, K.sun, K.green, K.pink, K.violet][i % 5]; return `<g transform="translate(${x} 0)"><rect x="4" y="26" width="${w - 14}" height="84" rx="16" fill="${f}" stroke="${I}" stroke-width="6"/><rect x="4" y="86" width="${w - 14}" height="13" fill="${I}" opacity=".16"/>${[0, 1, 2].map(j => `<rect x="${22 + j * 58}" y="42" width="44" height="36" rx="8" fill="#FFF7D6" stroke="${I}" stroke-width="5"/><text x="${44 + j * 58}" y="62" text-anchor="middle" dominant-baseline="central" class="dsp" font-size="25" fill="${I}">${['π', '√2', '0', '∞', 'i', '7', '60', '⅓', 'Σ'][(i * 3 + j) % 9]}</text>`).join('')}<path d="M${w - 12} 96h14" stroke="${I}" stroke-width="8"/></g>`; }).join('');
    const wheel = x => `<g class="wheel" style="transform-origin:${x}px 116px"><circle cx="${x}" cy="116" r="17" fill="#fff" stroke="${I}" stroke-width="6"/><path d="M${x - 11} 116h22M${x} 105v22" stroke="${I}" stroke-width="4"/></g>`;
    return `<svg viewBox="0 0 ${tot} 140" class="train" aria-hidden="true">${cs}<g transform="translate(${cars * w} 0)"><path d="M4 110V42Q4 26 20 26H92Q150 30 176 92Q180 110 164 110Z" fill="${col}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><path d="M70 42H92Q122 46 138 76H70Z" fill="#CFF1FF" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><rect x="18" y="42" width="38" height="36" rx="8" fill="#FFF7D6" stroke="${I}" stroke-width="5"/><circle cx="162" cy="94" r="8" fill="${K.sun}" stroke="${I}" stroke-width="4"/></g>${AL.range(cars, i => wheel(i * w + 44) + wheel(i * w + 156)).join('')}${wheel(cars * w + 44)}${wheel(cars * w + 132)}</svg>`;
  };

  const p = (d, f = 'none') => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${d}" fill="${f}" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  AL.icon = { map: p('M4 7h6l4 10h6M4 17h4'), sound: p('M4 10v4h4l5 4V6L8 10zM16.500 9q2 3 0 6M19 6.500q4 5.500 0 11', 'none'), mute: p('M4 10v4h4l5 4V6L8 10zM17 9l5 6M22 9l-5 6'), gear: p('M4 7h10M18 7h2M4 17h2M10 17h10M16 4.500v5M8 14.500v5'), focus: p('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'), play: p('M8 5l11 7-11 7z', 'currentColor'), say: p('M4 5h16v10h-9l-5 4v-4H4z'), star: p('M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z', 'currentColor'), bag: p('M4 9h16v10H4zM9 9V6h6v3M4 13h16'), ticket: p('M3 7h18v3.500a1.500 1.500 0 000 3V17H3v-3.500a1.500 1.500 0 000-3zM14 7v10') };
})(window);
