const I='#161A3A',Y='#ffc91f',R='#ff4f5e',G='#00a6a0',W='#fffcf1'
export function icon(k){
 const lines={home:'M3 11 12 3 21 11V21H15V14H9V21H3Z',play:'M6 3 21 12 6 21Z',pause:'M8 4V20M16 4V20',next:'M3 12H20M13 5 20 12 13 19',back:'M21 12H4M11 5 4 12 11 19',focus:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',exit:'M9 3V9H3M15 3V9H21M15 21V15H21M9 21V15H3',on:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',off:'M3 9H7L12 4V20L7 15H3ZM16 9 22 15M22 9 16 15',mix:'M3 6H21M3 12H21M3 18H21M7 4V8M16 10V14M9 16V20',close:'M5 5 19 19M19 5 5 19',reset:'M4 11A8 8 0 1 1 6 18M4 4V11H11',help:'M7 8A5 5 0 1 1 14 12Q12 13 12 15M12 19V20',check:'M3 13 9 19 21 5',live:'M2 4H22V17H2ZM8 21H16M12 17V21M8 10H16M12 7V13',drum:'M3 8Q12 2 21 8V18Q12 23 3 18ZM3 8Q12 14 21 8M6 10 9 19 13 11 17 19 19 10',note:'M9 17V5L20 3V15M9 17C9 21 2 21 2 18S9 14 9 17M20 15C20 19 13 19 13 16S20 12 20 15'}
 return `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="${k==='play'?'currentColor':'none'}"><path d="${lines[k]}"/></svg>`
}
export const brand=`<span class="brand"><svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="${I}"/><path d="M7 16v5m5-11v16m6-21v26m6-19v12m5-9v6" stroke="${Y}" stroke-width="3" stroke-linecap="round"/></svg>LearnFun <i>LIVE</i></span>`
const star=(x,y,s,fill=Y)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-36 8-9 32 0 9 7 0 35 -8 8 -30 0 -9-8Z" fill="${fill}" stroke-width="5"/>`
const boot=`<path d="M-11-37 0 0" fill="none" stroke-width="24"/><path d="M-19-8Q1-16 19-7C66-7 65 18 53 23H-20Z" fill="${R}"/><path d="M28 14Q32-10 52 5L57 15ZM-22 12H58V24H-22Z" fill="${W}"/><path stroke="${W}" stroke-width="4" d="M10-5 6 4M21-5 17 4"/>`
function face(m){
 let eyes=[0,1].map((j)=>`<g transform="translate(${j?176:81} 85)"><circle r="39" fill="${I}"/><circle r="31" fill="${W}" stroke-width="4"/><path d="M-27-30 -32-38M0-41V-52M27-30 32-38" stroke-width="5"/>${m==='dancing'||m==='encouraging'&&j?'<path d="M-17 6Q0-23 17 6" fill="none"/>':`<g transform="translate(${m==='thinking'?9:-5} ${m==='thinking'?-6:2})"><ellipse rx="14" ry="20" fill="${I}"/><circle cx="-4" cy="-8" r="5" fill="white" stroke="none"/></g>`}</g>`).join('')
 return eyes+(m==='thinking'?'<path d="M107 154Q133 144 149 152" fill="none"/>':m==='pleased'?'<path d="M95 143Q128 181 161 143" fill="none"/>':`<path d="M91 139Q126 151 165 139Q158 181 130 181T91 139" fill="${I}"/><path d="M109 170Q130 151 152 168Q132 190 109 170" fill="${R}" stroke-width="3"/>`)
}
export function watts(m='talking'){
return `<svg role="img" aria-label="Watts the amplifier, ${m}" viewBox="-24 -16 331 306"><g stroke="${I}" stroke-linecap="round" stroke-linejoin="round" stroke-width="7">
<g transform="translate(54 258) rotate(7) scale(-1 1)">${boot}</g><g transform="translate(210 251) rotate(-8)">${boot}</g>
<g transform="rotate(-5 133 112)">
<path d="M72 31V13Q72-1 87-1H179Q195 0 195 14V36" fill="none" stroke-width="19"/><path d="M78 13V9H175" stroke="${W}" stroke-width="4" fill="none"/>
<rect x="10" y="25" width="270" height="202" rx="20" fill="#cf731e"/><rect x="0" y="19" width="257" height="202" rx="18" fill="${Y}"/>
<path d="M10 66V40Q10 29 25 29H227" stroke="#ffed9a" fill="none"/>
<rect x="14" y="41" width="229" height="165" rx="12" fill="${I}"/><rect x="22" y="112" width="213" height="86" rx="7" fill="${G}" stroke-width="4"/>
${Array.from({length:7},(_,i)=>`<path d="M29 ${122+i*11}h199" stroke-width="4" stroke-dasharray="1 8" opacity=".57"/>`).join('')}
<path d="M31 135h17m160 0h17" stroke="${R}" stroke-width="10"/>
<path d="M122 59h14" stroke="${Y}"/>${face(m)}
<path d="M30 49h196" stroke="none"/><circle cx="224" cy="61" r="6" fill="${R}" stroke="none"/>
<path d="M251 47v-9q0-14-17-14h-12M4 63V39q0-15 16-15h11M4 187v13q0 17 18 17h9M251 189v12q0 16-18 16h-11" fill="none" stroke-width="13"/>
</g></g></svg>`
}
export function dot(){
return `<svg role="img" aria-label="Dot the tambourine" viewBox="-90 -92 180 193"><g stroke="${I}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="rotate(11)">
<path d="M-24 51-29 80H-43M21 49 28 75 42 69" fill="none" stroke-width="9"/>
<circle cx="5" cy="3" r="66" fill="${R}"/>
${Array.from({length:8},(_,i)=>`<g transform="rotate(${22.5+i*45}) translate(0 -66)"><ellipse cy="-5" rx="16" ry="8" fill="${Y}"/><ellipse cy="4" rx="16" ry="7" fill="${W}"/></g>`).join('')}
<circle r="63" fill="${R}"/><circle r="49" fill="#fff4d7"/><path d="M-25-5Q-17-20-10-5M8-6Q14-21 22-6" fill="none"/><path d="M-15 10Q1 38 16 10Z" fill="${I}"/><path d="M-34 6h6M28 6h6" stroke="${R}" stroke-width="7"/></g></svg>`
}
export function stage(){
return `<div class="concert" aria-hidden="true"><svg class="backline" viewBox="0 0 640 550" fill="none" stroke="${I}" stroke-linejoin="round" stroke-linecap="round" stroke-width="6">
<defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="${I}" opacity=".32" stroke="none"/></pattern></defs>
<path d="M52 338 2 253 121 262 37 110 191 171 171 30 283 132 354 13 369 126 540 37 469 181 627 162 523 276 632 367 492 377 537 486 130 479Z" fill="${G}"/>
<path d="M57 317 96 190 318 241 476 136 449 233 579 235 458 404 131 425Z" fill="url(#dots)" stroke="none"/>
<g transform="translate(442 231) rotate(9)"><rect x="12" y="5" width="146" height="222" rx="10" fill="${I}"/><rect width="145" height="219" rx="7" fill="#414973"/><rect x="11" y="10" width="122" height="197" fill="url(#dots)"/>
${[51,145].map((y,i)=>`<circle cx="72" cy="${y}" r="${i?52:34}" fill="${I}"/><circle cx="72" cy="${y}" r="${i?39:23}" stroke="#75799a"/><circle cx="72" cy="${y}" r="${i?19:11}" fill="${G}"/>`).join('')}</g>
<path d="M29 473H542L620 529H9Z" fill="${Y}"/><path d="M9 529H620V545H8Z" fill="${I}"/>
<ellipse cx="308" cy="488" rx="206" ry="13" fill="${I}" stroke="none"/>
<path d="M436 410C590 451 349 478 568 506S607 431 673 443" stroke-width="9"/>
<path d="M127 133 69 45 114 61 87 4 152 84 106 73Z" fill="${Y}"/>${star(482,85,.75)}${star(567,94,.38,W)}${star(55,324,.58,W)}${star(592,409,.7)}
<path fill="${I}" d="M247 116V56L300 42V99H294V63L253 73V116Z"/><ellipse cx="237" cy="117" rx="15" ry="10" fill="${I}"/><ellipse cx="285" cy="103" rx="15" ry="10" fill="${I}"/>
</svg><div class="heroAmp">${watts('talking')}</div><div class="heroDot">${dot()}</div></div>`
}
