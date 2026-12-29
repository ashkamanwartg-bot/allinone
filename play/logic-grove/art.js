const icons={
left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
grid:[3,14].flatMap(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="2" fill="currentColor" stroke-width="1"/>')).join(''),
music:'<path d="M9 18V6l11-3v12M9 10l11-3" /><ellipse cx="6" cy="18" rx="3.2" ry="2.5" fill="currentColor"/><ellipse cx="17" cy="15" rx="3.2" ry="2.5" fill="currentColor"/>',
sound:'<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
check:'<path d="M4 12.5 10 18 20 6" stroke-width="3.2"/>',
undo:'<path d="M4 10h10q6 0 6 5t-6 5h-3M9 4l-6 6 6 5"/>',
reset:'<path d="M4.5 9A8.4 8.4 0 1 1 4 15M4 3v6h6"/>',
star:'<path stroke="#b96619" stroke-width="1.45" fill="#ffbd30" d="M10.2 3.1q1.8-3.2 3.6 0l2.1 4.3 4.8.8q3.4.5 1 3l-3.5 3.5.8 4.9q.6 3.3-2.5 1.8L12 19l-4.5 2.4q-3.1 1.5-2.5-1.8l.8-4.9-3.5-3.5q-2.4-2.5 1-3l4.8-.8Z"/><path d="M12 4.3 9.7 9 5 9.7" stroke="#fff2a6" stroke-width="2"/>',
bulb:'<g stroke="#815120" stroke-width="1.8"><path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z" fill="#ffd34b"/><path d="M9 19h6m-5 2.8h4M12 17v-5l-2-2m2 2 2-2"/><path d="M8 8q.6-2.2 3-3" stroke="#ffffc7"/></g>',
eraser:'<path d="M10 20H7l-5-5L14 3l7 7-10 10h10M7 10l7 7"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
};
function icon(name,off=false){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+(off?'<path stroke="#fff8dc" stroke-width="5" d="m3 3 18 18"/><path d="m3 3 18 18"/>':'')+'</svg>'}
const sprig='<svg viewBox="0 0 54 22" width="46" aria-hidden="true"><path d="M1 12Q31 12 50 11" fill="none" stroke="#96ac65" stroke-width="2" stroke-linecap="round"/><path fill="#85a452" d="M46 11Q40 1 26 2Q32 12 46 11M39 12Q29 10 22 20Q34 22 39 12M23 11Q18 4 9 5Q15 12 23 11"/></svg>';
const stone='<svg class="stone" viewBox="0 0 76 72" aria-hidden="true"><ellipse fill="#697e42" opacity=".33" cx="38" cy="54" rx="30" ry="7"/><g stroke="#536b38" stroke-width="1.8" stroke-linejoin="round"><path fill="#80a742" d="M18 50Q5 45 7 32q10 3 14 12-3-19 7-23 6 13-1 28M51 44q6-19 19-17-1 16-19 23"/><path d="M56 43q-3-12 5-23 8 8-5 23" fill="#abbc51"/></g><path stroke="#52594c" stroke-width="2" fill="#85877b" d="m12 48 8-19 12-10 16 1 9 10 6 19-9 7-27 1-14-4Z"/><path fill="#b8b5a3" d="m14 48 7-18 12-10 15 1 6 8-12 13-18 8Z"/><path fill="#dfd8ba" d="M22 30l11-9 14 1 3 4-14-1-11 10Z"/><path fill="#73766d" d="m36 55 9-5 11-17 5 15-7 6Z"/><path fill="#909181" d="m14 48 12-5 9 4-9 8-12-3Z"/><path stroke="#737467" stroke-width="1.8" fill="none" d="m42 36-5 4 3 3-5 4"/><path fill="#75993d" d="M7 57q13-1 4-12 9 2 11 9 5-6 9-4l-4 7M52 58q-7-8-2-12 3 3 5 8 0-10 9-13 2 5-5 12 6-5 12-3-3 6-10 8Z"/><path fill="#aabb4b" d="M12 57q15-3 10-8-5 2-5 7l-6-6M53 57q6-11 10-11l-3 8 7-1-4 4Z"/><circle cx="63" cy="49" r="3" fill="#ffdc65"/></svg>';
const picture=['✿','★','☀','♥','◆','☂','☾'], colors=['#bf4a34','#326f9e','#bc790c','#a04984','#547d28','#7953a2','#147865'];
