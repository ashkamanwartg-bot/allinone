// Original cut-paper chessmen. All strokes stay crisp at board scale.
const art = {
 K:`<path d="M50 5v20M41 13h18" fill="none" stroke-width="11"/><path d="M50 5v20M41 13h18" stroke="#ffce42" stroke-width="4.6"/>
 <path d="M29 69Q9 47 14 34Q20 21 35 29L50 21L66 29Q82 21 86 34Q92 46 71 69Z"/>
 <path d="M25 53Q48 61 75 52L70 69H30Z" class="low"/>
 <path d="M23 42L31 48L50 40L68 48L77 42M50 26V39" fill="none" stroke-width="3"/>
 <path d="M17 31L34 40L50 24L66 40L83 31L78 52Q50 46 22 52Z" fill="#ffce42" stroke-width="4"/>
 <path d="M26 42L34 45M47 33L41 40" stroke="#fff4ad" stroke-width="3"/>
 <path d="M49 41l2 -3 2 3 -2 3Z" fill="#7550cd" stroke-width="2"/>`,
 R:`<path d="M21 14H33V26H43V14H57V26H67V14H79V40L69 48L72 68H28L31 48L21 40Z"/>
 <path class="low" d="M68 29H77V39L67 47L70 67H33L35 59Q58 63 57 46L65 39Z"/>
 <path d="M23 39H77M30 48H69"/><path d="M29 32H48M39 54V60" class="glint"/>`,
 N:`<path d="M21 71Q19 51 38 43L28 46Q20 51 13 40L16 30L36 14L35 5L48 10Q76 10 82 51L79 72Z" />
 <path d="M49 13Q75 14 81 41L85 59L75 56L79 68H61Q69 41 47 27Z" class="mane" stroke-width="4"/>
 <path d="M54 21Q70 30 71 44" class="glint"/>
 <path d="M29 67Q28 56 45 45Q53 39 49 32Q62 44 48 54L41 66Z" class="low"/>
 <path d="M36 14L49 20M38 44Q50 41 49 33M20 37L21 36" fill="none" stroke-width="3.6"/>
 <path d="M29 28l8 -3" stroke-width="4.3"/><circle cx="34" cy="28" r="2.8" fill="#231d3a" stroke-width="1"/>
 <path d="M41 17l4 2M22 31L31 23" class="glint"/>`,
 P:`<path d="M28 72Q43 59 39 49A17 17 0 1 1 61 49Q57 59 72 72Z"/>
 <path d="M37 69Q56 66 52 46Q65 41 62 28Q70 41 58 47Q55 59 68 69Z" class="low"/>
 <path d="M40 34Q41 28 48 27" class="glint"/><rect x="33" y="47" width="34" height="9" rx="4.5" stroke-width="4"/>`,
 B:`<path d="M27 68L38 53Q14 34 50 12Q86 34 62 53L73 68Z"/><path d="M57 26L46 41"/><circle cx="50" cy="12" r="7"/><path d="M38 53H62"/>`,
 Q:`<path d="M31 68L16 24L37 40L50 16L63 40L84 24L69 68Z"/><path d="M29 55H71"/><g fill="#ffce42"><circle cx="16" cy="23" r="6"/><circle cx="50" cy="14" r="6"/><circle cx="84" cy="23" r="6"/></g>`
}
function chessman(piece) {
 const p=piece.toUpperCase(), pawn=p==='P'
 return `<svg class="piece ${piece===p?'ivory':'onyx'}" viewBox="0 0 100 100" aria-hidden="true">
 <ellipse cx="51" cy="88" rx="39" ry="7" fill="#211a42" opacity=".21"/>
 <g stroke="#211b38" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" ${pawn?'transform="translate(7 11) scale(.86)"':''}>
 ${art[p]}<path d="M26 67H74Q81 67 80 76L86 81Q89 91 81 91H19Q11 91 14 81L20 76Q19 67 26 67Z"/>
 <path d="M19 86H80L83 83L77 77V70H66L62 80H22Z" class="low"/>
 <path d="M21 77H79" stroke-width="3.6"/><path d="M28 72H43M22 83H32" class="glint"/>
 </g></svg>`
}
const iconPaths={
 sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8M19 4q8 8 0 16',
 mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6l-6 6',
 mix:'M4 6h9m4 0h3M4 12h3m5 0h8M4 18h9m5 0h2 M17 6a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M11 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M17 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
 focus:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
 exit:'M8 4v5H3m13-5v5h5M8 20v-5H3m13 5v-5h5',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
 hint:'M9 18h6m-5 3h4m-5-6c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7zM9 8q0-2 2-3',
 reset:'M4 10a8.5 8.5 0 1 1 1.5 7M4 4v6h6',
 star:'M12 1l3.2 6.7 7.4 1-5.4 5.2 1.3 7.5-6.5-3.6-6.5 3.6 1.3-7.5-5.4-5.2 7.4-1z',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a8 6 0 0 1 16 0v2z',
 close:'M5 5l14 14M19 5L5 19',
 teach:'M2 8l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 8v8',
 book:'M12 6q-6-4-10-2v15q4-2 10 2 6-4 10-2V4q-4-2-10 2v15',
 check:'M3 12l6 6L21 5',
 note:'M9 18V5l12-3v13M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
 play:'M6 3v18l15-9z',
 flag:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L22 2M16 8V4l3-3v4h4l-3 3z',
 mic:'M9 6a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0zM5 11a7 7 0 0 0 14 0M12 19v3M9 22h6',
}
function icon(n){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="${['star','play'].includes(n)?'currentColor':'none'}" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><path d="${iconPaths[n]}"/></svg>`}
