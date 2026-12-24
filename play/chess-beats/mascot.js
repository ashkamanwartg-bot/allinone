// Tempo, the tiny knight conductor
function tempo(mood='happy'){
 const joy=['dancing','celebrating'].includes(mood), hmm=mood==='thinking'
 return `<svg class="tempo ${mood}" viewBox="0 0 214 202" aria-label="Tempo the ${mood} knight" role="img">
 <g stroke="#231c39" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cx="102" cy="184" rx="60" ry="9" fill="#231c39" stroke="none" opacity=".18"/>
 <g class="bounce">
 <g class="ears">
 <path d="M48 118Q26 121 17 106Q29 106 30 90Q15 89 10 77Q24 79 28 59Q34 33 65 31Q56 21 52 22Q79 4 108 30L76 106L54 137Q33 140 22 127Z" fill="#7047c6"/>
 <path d="M19 81Q32 85 38 68M26 110Q37 110 43 98M35 58Q40 40 59 39" stroke="#b99aff" stroke-width="4" fill="none"/>
 <path d="M49 154Q75 125 53 95L55 60Q60 31 103 34Q148 34 155 79L174 92Q194 112 168 133Q154 146 126 132L111 126Q115 142 133 154Z" fill="#ffcd40"/>
 <path d="M59 147Q77 123 63 93L83 90Q81 124 108 148Z" stroke="none" fill="#f3a52a"/>
 <path d="M110 124Q100 121 96 115" fill="none"/>
 <path d="M111 125Q114 138 129 150H111Q92 134 95 117Z" stroke="none" fill="#fff2b1"/>
 <path d="M46 92Q26 23 87 16Q136 9 149 61L136 59Q117 22 83 31Q46 39 60 89Z" fill="#8c66f3"/>
 <path d="M43 58Q47 29 81 23" stroke="#e5ddff" stroke-width="4" fill="none"/>
 <path d="M135 58Q125 17 85 35L109 37Q97 41 99 55Q120 44 133 61Z" fill="#7952d6"/>
 <path d="M74 62Q60 41 78 14Q100 23 99 49" fill="#ffcf46"/>
 <path d="M80 49Q76 41 81 30Q88 34 89 43" fill="#f3a52a" stroke-width="3.5"/>
 <path d="M148 83Q173 81 183 101Q194 129 164 138Q130 143 112 124Q100 104 125 96Z" fill="#ffe9a0"/>
 <ellipse cx="167" cy="100" rx="4" ry="5.5" fill="#231c39" stroke="none" transform="rotate(-29 167 100)"/>
 <path d="M148 93Q154 90 159 92" fill="none" stroke="#fff9df" stroke-width="5"/>
 ${joy?`<path d="M103 78Q111 63 121 77M136 74Q142 64 148 75" fill="none"/>`:`<g fill="#231c39" stroke="none"><ellipse cx="${hmm?115:113}" cy="77" rx="9.5" ry="14"/><ellipse cx="142" cy="76" rx="5.8" ry="10.4"/><g fill="#fff"><circle cx="116" cy="71" r="3.9"/><circle cx="110" cy="83" r="2"/><circle cx="143" cy="72" r="2.7"/></g></g>`}
 <path d="M102 58Q110 ${hmm?44:52} 119 57M136 60q6-4 11 1" fill="none" stroke-width="4"/>
 <ellipse cx="101" cy="96" rx="10" ry="5.5" fill="#f39d31" stroke="none"/>
 ${hmm?`<path d="M133 122q7-6 13-2" fill="none"/>`:`<g class="mouth"><path d="M114 106Q128 115 153 110Q147 131 130 126Q119 123 114 106" fill="#2c2243" stroke-width="4"/><path d="M125 120Q137 114 144 121Q133 129 125 120" fill="#fcac63" stroke="none"/></g>`}
 <g transform="rotate(-15 61 89)"><rect x="35" y="62" width="47" height="55" rx="19" fill="#432d82"/><rect x="38" y="67" width="36" height="45" rx="15" fill="#9168fa"/><path d="M45 86Q45 76 54 75" stroke="#dcd2ff" fill="none"/><path d="M58 98V82l8 1" stroke-width="4" fill="none"/><ellipse cx="54" cy="98" rx="5" ry="4" stroke="none" fill="#231c39"/></g>
 </g>
 <path d="M43 165Q36 149 49 148H131Q146 148 141 164L149 172Q154 182 143 182H38Q27 181 34 172Z" fill="#ffcb3f"/>
 <path d="M43 164H141M45 174H71M53 155H82" fill="none"/><path d="M45 174H71M53 155H82" stroke="#fff0a8"/>
 <path d="M110 145Q118 124 131 142L137 148Q153 149 149 162Q145 178 122 174Q111 174 105 163Z" fill="#ffce43"/>
 <path d="M117 162l3-6m7 9 3-6" stroke-width="3.5"/>
 <g class="arm" fill="#ffce43"><path d="M60 154Q35 170 23 145Q16 133 24 126Q31 122 37 130Q43 118 53 129Q64 126 67 138Z"/><path d="M37 130l4 6m12-7 2 6" stroke-width="3.5"/></g>
 </g>
 <g class="musicmark" transform="translate(-5 16) rotate(6 178 40)" fill="#7651db" stroke-width="3.6"><path d="M173 43V15L202 6V40Q201 52 188 49Q179 40 195 35V19L180 24V47Q177 60 164 56Q155 46 173 43Z"/></g>
 <path d="M22 18Q23 30 35 31Q23 33 21 45Q19 33 8 31Q20 30 22 18Z M184 145Q187 161 201 162Q186 165 184 178Q181 165 169 162Q182 161 184 145Z" fill="#ffcf42" stroke-width="3.6"/>
 </g></svg>`
}
