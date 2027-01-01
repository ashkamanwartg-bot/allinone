const icons={
 library:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 terminal:'M3 4h18v16H3zM6 9l3 3-3 3m6 0h5',
 trophy:'M7 3h10v6a5 5 0 01-10 0zM7 5H3v2a5 5 0 005 5m9-7h4v2a5 5 0 01-5 5m-4 2v5m-4 2h8m-6-2h4',
 book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
 search:'M18 10a7.5 7.5 0 11-15 0 7.5 7.5 0 1115 0zm-2 6 5.5 5.5',
 saved:'M5 4a1 1 0 011-1h12a1 1 0 011 1v17l-7-4.5L5 21z',
 play:'M5 3l15 9-15 9z',
 dice:'M4 5l12-3q2-.5 3 2l3 12q.5 2-2 3L8 22q-2 .5-3-2L2 8q-.5-2 2-3Z M7 9h.1m8-2h.1m-3 5h.1m-3 5h.1m8-2h.1',
 down:'M6 9l6 6 6-6',check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5L5 19',
 level:'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6h4V4zM13 14v6h4v-6z',
 Games:'M8 6h8q4 0 5 6l1 5q-1 5-6-1H8q-5 6-6 1l1-5q1-6 5-6ZM6 11h4M8 9v4m7-1h.2M18 10h.2',
 Art:'M12 2a10 10 0 100 20q3 0 2-3t2-4h2q5 0 3-6-2-7-9-7zM7 9h.3M12 6h.3M17 9h.3M6 14h.3',
 Math:'M4 7h6M7 4v6m7-3h6M5 14l5 5m0-5-5 5m9-4h6m-6 4h6',
 Words:'M2 18 8 4l6 14M4 14h8m9 4v-6a3 3 0 00-5-2m5 3q-6-1-6 3t6 1',
 Simulations:'M8 2h8M10 2v7l-7 11q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10',
 Tools:'M20 4l-5 5-3-3 4-4a6 6 0 00-8 7l-6 8 4 4 8-7a6 6 0 006-10z',
 reset:'M4 9a9 9 0 118 12 9 9 0 01-8-5M4 3v6h6',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
 stop:'M5 5h14v14H5z',clock:'M21 12a9 9 0 11-18 0 9 9 0 0118 0ZM12 7v5l3 2',
 idea:'M9 18h6m-5 3h4M8 15q0-2-2-4a7 7 0 1112 0q-2 2-2 4z',
 help:'M21 12a9 9 0 11-18 0 9 9 0 0118 0ZM9 9a3 3 0 116 0c0 2-3 2-3 4m0 3h.1',
 copy:'M9 9h12v12H9zM4 15H3V3h12v2',
 sound:'M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q6 7 0 14'
}
const icon=(name,size=19,fill=false)=>'<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='dice'?2.5:2.1)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'
const pixelStar='<svg class="star" aria-hidden="true" viewBox="0 0 22 21" width="23" height="23"><path fill="#1a2445" d="M9 0h4v4h2v3h7v4h-2v2h-2v2h1v6h-4v-2h-3v-1h-2v1H7v2H3v-6h1v-2H2v-2H0V7h7V4h2z"/><path fill="#ffc42e" d="M10 2h2v4h2v3h6v1h-2v2h-2v3h1v4h-1v-2h-3v-1H9v1H6v2H5v-4h1v-3H4v-2H2V9h6V6h2z"/><path fill="#fff99c" d="M10 6h2v4h-2v2H7v-2h2V8h1z"/></svg>'
const logo='<svg aria-hidden="true" width="48" height="46" viewBox="0 0 24 23" shape-rendering="crispEdges"><path fill="#182342" d="M7 1h10v1h2v2h2v3h1v8h-2v2h-2v3h-3v2H7v-1H4v-2H2v-4H1V8h2V5h1V3h3z"/><path fill="#6579ff" d="M8 2h8v1h2v2h2v2h-2V6h-2V4H8v2H6v2H4V6h1V4h3zM2 9h2v6H2zm17 0h2v6h-2z"/><path fill="#8adf37" d="M8 5h8v2h2v9h-2v2h-2v2H8v-1H6v-2H5V8h1V7h2z"/><path fill="#c5f45d" d="M8 6h6v1H8v2H6V8h1V7h1z"/><path fill="#fff29e" d="M6 13h10v3h-2v3H9v-1H7v-2H6z"/><path fill="#182342" d="M7 9h2v3H7zm7 0h2v3h-2zm-5 5h2v1h2v-1h1v2H9z"/><path fill="white" d="M7 9h1v1H7zm7 0h1v1h-1z"/><path fill="#fc8954" d="M6 12h2v1H6zm9 0h2v1h-2z"/></svg>'
