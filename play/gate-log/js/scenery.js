const night='#0b242c',light='#ffdc91',mint='#86d6c2'
export function skyline(id){
 const stars=Array.from({length:67},(_,i)=>`<circle cx="${i*127%800}" cy="${(i*i*53)%184}" r="${i%3*.38+.45}" fill="#f9e5ab"/>`).join('')
 const pine=(x,y,h)=>`<path d="M0 0 14-42H6L19-74H14L26-100 39-74H34L47-42H39L54 0Z" transform="translate(${x} ${y}) scale(${h/100})"/>`
 const trees=Array.from({length:30},(_,i)=>pine(i*37-20,250,69+(id*41+i*29)%96)).join('')
 const windows=Array.from({length:10},(_,i)=>`<rect x="${i*39}" y="20" width="26" height="35" rx="4" fill="${i%3===0?'#af6846':light}"/><path d="M${i*39} 28h28m-14-8v34" fill="none" stroke="#744738" stroke-width="3"/>`).join('')
 return `<svg viewBox="0 0 800 335" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0b2836"/><stop offset=".64" stop-color="${['#38877f','#565e91','#98696b','#48768d'][id%4]}"/><stop offset="1" stop-color="#f5b35e"/></linearGradient><linearGradient id="beam"><stop stop-color="#ffdb8320"/><stop offset="1" stop-color="#ffe189b0"/></linearGradient><pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="white" opacity=".09"/></pattern></defs>
 <rect width="800" height="335" fill="url(#sky)"/>${stars}
 <circle cx="270" cy="135" r="106" fill="${light}" opacity=".08"/><circle cx="270" cy="135" r="88" fill="${light}"/>
 <path d="M0 181 90 84 171 150 232 120 362 224 565 80 619 122 708 67 800 106V320H0" fill="#40626b"/>
 <path d="M0 151 99 184 197 141 344 214 422 122 596 224 800 112V305H0" fill="#244952"/>
 <g fill="${night}">${trees}</g>
 <path d="M0 260H800V335H0Z" fill="#0c2028"/>
 <path d="M0 325 800 267M0 299 800 259" stroke="#84ab9b" stroke-width="4"/>
 <g fill="#b1c9c0" opacity=".5" class="smoke"><path d="M391 123Q333 27 461 58Q484 18 569 48Q610 2 719 50Q650 50 615 71Q588 88 529 74Q506 95 454 81Q399 73 391 123"/></g>
 <g transform="translate(535 154) skewY(-2)"><path d="M0 0H400V111H0Z" fill="#1d4147"/><rect y="11" width="400" height="60" fill="#9d4936"/><path d="M0 12H400M0 70H400" stroke="${light}" stroke-width="4"/>${windows}</g>
 <g fill="${night}" stroke="${night}" stroke-linejoin="round"><path d="M458 211V112H550V253H362Z" stroke-width="8"/>
 <path d="M445 103H568V117H445Z" fill="#b45a37"/><path d="M475 130H534V171H475Z" fill="${light}"/><path d="M507 126V176" stroke-width="7"/>
 <path d="M377 163V133L365 113H417L405 133V163"/>
 <rect x="338" y="154" width="178" height="89" rx="21" fill="#1b3a40" stroke-width="6"/>
 <path d="M403 160H475M445 223H514" stroke="${mint}" stroke-width="4"/>
 <path d="M322 226H567V247H315Z" fill="#bf5937" stroke-width="6"/>
 <path d="M320 248H394L376 280H286Z" stroke-width="7"/>
 ${[396,465,534,627,711,779].map(x=>`<circle cx="${x}" cy="251" r="29" stroke="#172b32" stroke-width="6"/><circle cx="${x}" cy="251" r="18" stroke="#688580" stroke-width="4"/><circle cx="${x}" cy="251" r="6" fill="#e49e5e"/>`).join('')}
 <path d="M388 245H522" stroke="#cf9066" stroke-width="7"/>
 <circle cx="358" cy="193" r="48" stroke="#c4754a" stroke-width="6"/><circle cx="358" cy="193" r="32" stroke="#416065" stroke-width="5"/>
 <circle cx="352" cy="186" r="16" fill="#fff1bb" stroke="${light}" stroke-width="6"/></g>
 <path d="M356 171 0 138V288L356 201Z" fill="url(#beam)"/>
 <g stroke="${night}" stroke-width="7" fill="${night}"><path d="M75 32V333M26 58H126 M0 74Q75 51 140 86T476 10" fill="none" stroke-width="4"/><path d="M695 320V5M630 23H762M636 50H760"/><path d="M681 22Q560 104 420 0M695 42Q528 138 385-8" fill="none" stroke-width="4"/></g>
 <path d="M0 323 800 291V335H0Z" fill="#081b21"/><rect width="800" height="335" fill="url(#lines)"/></svg>`
}
export function badge(t){
 const shapes={Sun:'M12 1 15 8 22 6 18 12 23 17 15 16 12 23 9 16 1 17 6 12 2 6 9 8Z',Moon:'M17 2A10 10 0 1 0 22 16Q7 17 17 2',Star:'M12 1 15 8 23 9 17 15 19 23 12 19 5 23 7 15 1 9 9 8Z',Wave:'M1 17Q3 2 19 4Q11 16 23 15Q10 25 1 17',Bolt:'M12 1H21L14 10H20L6 23 10 13H4Z',Leaf:'M3 22Q0 3 22 2Q21 19 9 19L16 9Z'}
 return `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${shapes[t]}"/></svg>`
}
export function faceCard(i){
 const skin=['#f6bd83','#b07151','#eea676','#814939','#dd9965'][i%5],color=['#367f7d','#9e4333','#945c27','#575481'][i%4]
 return `<svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="${color}"/><path d="M7 42Q23 22 41 42" fill="${night}"/><path d="M10 30Q4 1 26 6Q43 5 39 34L30 36Z" fill="${night}"/><rect x="13" y="12" width="23" height="24" rx="11" fill="${skin}"/><path d="M10 23Q26 20 27 12Q31 21 39 21L36 9 20 8 12 12Z" fill="${night}"/><path d="M19 22v3m11-3v3m-8 5h5" stroke="${night}" stroke-width="2" stroke-linecap="round"/>${i%3===0?'<path d="M8 16H42L36 13 31 5H16L12 13Z" fill="#efd283"/>':i%3===1?'<g stroke="#0b242c" fill="none" stroke-width="2"><circle cx="19" cy="23" r="5"/><circle cx="30" cy="23" r="5"/></g>':''}</svg>`
}
