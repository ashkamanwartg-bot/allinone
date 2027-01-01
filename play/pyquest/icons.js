const paths = {
  bulb: '<path d="M9 18h6m-5 3h4M8.5 15a7 7 0 1 1 7 0v3h-7z" fill="#ffe25c"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14.5 4l-5 16"/>',
  trophy: '<path d="M6.5 4h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 6H2c0 4 1.5 6 5.1 6M18 6h4c0 4-1.5 6-5.1 6M12 15v3l-2 2M12 18l2 2M7 21h10"/>',
  sound: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 9a4 4 0 0 1 0 6m3.5-10a9 9 0 0 1 0 14"/>',
  mute: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  play: '<path d="M6 4a1 1 0 0 1 1.5-.8l13 8a1 1 0 0 1 0 1.6l-13 8A1 1 0 0 1 6 20Z" fill="currentColor"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.2c-1 .8-2 1.1-2 2.6M12 17h.01"/>',
  game: '<path d="M8 6h8c3 0 4 2 5 6l1 5c.4 3-2.7 4-4.4 2L15 16H9l-2.6 3C4.7 21 1.6 20 2 17l1-5c1-4 2-6 5-6Z"/><path d="M8 9.5v4m-2-2h4M15 12h.01M18 10h.01"/>',
  art: '<path d="M21 12c1-5-4-10-9-10a10 10 0 0 0 0 20c3.4 0 3-2.3 2.3-3.7C12 14 20 18 21 12Z"/><circle cx="7" cy="13" r=".7"/><circle cx="8" cy="8" r=".7"/><circle cx="13" cy="6.7" r=".7"/><circle cx="17" cy="10" r=".7"/>',
  heart: '<path d="M20.4 5.8a5.4 5.4 0 0 0-7.6 0l-.8.9-.8-.9a5.4 5.4 0 0 0-7.6 7.6L12 21l8.4-7.6a5.4 5.4 0 0 0 0-7.6Z"/>',
  time: '<circle cx="12" cy="12" r="9.4"/><path d="M12 6.8V12l3.2 2"/>',
  filter: '<path d="M3 7h5m4 0h9M3 17h9m4 0h5"/><circle cx="10" cy="7" r="2.3"/><circle cx="14" cy="17" r="2.3"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  reset: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
  hint: '<path d="M8.5 17c0-4-3.5-4-3.5-9a7 7 0 0 1 14 0c0 5-3.5 5-3.5 9zM10 21h4"/>',
  terminal: '<path d="m4 6 6 6-6 6m9 0h7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  flag: '<path d="M5 21V4c6-5 9 5 16 0v10c-7 5-10-5-16 0"/>',
  eye: '<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3.2"/>'
};
function icon(name, size = 20) {
  return `<svg class="icon i-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

const sprites = {
  snake: [
    '       #######      ',
    '     ##llggggg##    ',
    '    #llggggglggg#   ',
    '   #lgggggggggggs#  ',
    '   #gg##ggggg##gs#  ',
    '   #g#w##ggg#w##s#  ',
    '  #gg####ggg####s#  ',
    '  #gppyyyyyyyyppg#  ',
    '  #yyyy#yyy#yyyy#   ',
    '   #yyyy###yyyy#    ',
    '    ###yyyyy###     ',
    '     #rrrrrrr#  ##  ',
    '    #rr######r##lg# ',
    '    ###yyggs#r#gg#  ',
    '   #lg#yygggs#ggs#  ',
    '  #lgg#yyssggggs#   ',
    '  #gsssyyyyysss#    ',
    '   ############     '
  ],
  star: [
    '      ##      ',
    '     #yy#     ',
    '     #wy#     ',
    '    #wyyy#    ',
    '####wyyyyy####',
    '#wyyyyyyyyyyo#',
    ' #yyyyyyyyyo# ',
    '  #yyyyyyyo#  ',
    '   #yyyyyo#   ',
    '  #yyyyyyyo#  ',
    '  #yyyooyyo#  ',
    '  #yo####oo#  ',
    '  ###    ###  '
  ],
  alien: [
    '  #       #  ',
    '   #     #   ',
    '  #########  ',
    ' #vvvvvvvvv# ',
    '#vvaavvvaavv#',
    '#vv##vvv##vv#',
    '#vvvvvvvvvvv#',
    '#v#########v#',
    ' # #vv#vv# # ',
    '  ##  #  ##  '
  ],
  cat: [
    ' ##        ## ',
    ' #o#      #o# ',
    ' #oo######oo# ',
    ' #poodoodoop# ',
    '#ooooodoooooo#',
    '#oo##oooo##oo#',
    '#oo##owwo##oo#',
    '#ppwww##wwwpp#',
    ' #www#ww#www# ',
    '  ##########  '
  ],
  frog: [
    '  ###    ###  ',
    ' #lgl#  #lgl# ',
    ' #g#g####g#g# ',
    '#gg#gggggg#gg#',
    '#gggggggggggg#',
    '#ppg#gggg#gpp#',
    '#ggyy####yygg#',
    ' #yyyyyyyyyy# ',
    '  ##########  '
  ],
  penguin: [
    '    ######    ',
    '  ##bbbbbb##  ',
    ' #bbbwwwwbbb# ',
    ' #bbwwwwwwbb# ',
    '#bbwwwwwwwwbb#',
    '#bww##ww##wwb#',
    '#bww##ww##wwb#',
    '#bppwwoowwppb#',
    ' #wwwoyyowww# ',
    '  ##########  '
  ],
  robot: [
    '       ##       ',
    '      #oo#      ',
    '       ##       ',
    '   ##########   ',
    '  #wwwwwwwwww#  ',
    '  #w########w#  ',
    ' ##w#cccccc#w## ',
    '#bb##c#cc#c##bb#',
    '#bb##c#cc#c##bb#',
    ' ##w#cccccc#w## ',
    '  #w########w#  ',
    '  #wwwwwwwwww#  ',
    '   ##########   ',
    '      #bb#      ',
    '    ########    ',
    '   #wwwccwww#   ',
    '   ##########   '
  ],
  rocket: [
    '      ##      ',
    '     #rr#     ',
    '    #rrrr#    ',
    '    #wwww#    ',
    '   #ww##ww#   ',
    '   #w#cc#w#   ',
    '   #w#bc#w#   ',
    '   #ww##ww#   ',
    '  ##wwwwww##  ',
    ' #r#wwwwww#r# ',
    ' #r#rrrrrr#r# ',
    ' #r########r# ',
    ' ## #bbbb# ## ',
    '    ######    ',
    '    oryyro    ',
    '     oyyo     ',
    '     oooo     ',
    '      oo      '
  ]
};
function pixel(name, width = 30) {
  const colors = {'#':'#1e1c38',l:'#c6f96a',g:'#7bd933',s:'#36ae3c',w:'#fff',p:'#ff928d',y:'#ffdc46',r:'#f24941',o:'#ffa72b',d:'#f0721c',v:'#9462fa',a:'#d4b2ff',b:'#5062ae',c:'#41dcff'};
  const rows = sprites[name], cols = Math.max(...rows.map(line => line.length));
  const blocks = {};
  rows.forEach((line, y) => [...line].forEach((key, x) => {
    if (colors[key]) blocks[key] = (blocks[key] || '') + `M${x} ${y}h1v1h-1Z`;
  }));
  return `<svg class="pixel px-${name}" aria-hidden="true" width="${width}" height="${Math.round(rows.length * width/cols)}" viewBox="0 0 ${cols} ${rows.length}" shape-rendering="crispEdges">${Object.keys(blocks).map(k => `<path fill="${colors[k]}" d="${blocks[k]}"/>`).join('')}</svg>`;
}
