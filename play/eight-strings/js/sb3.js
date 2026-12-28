/* Eight Strings — saves a project as a real Scratch 3 file (.sb3): project.json, the pictures and the sounds, in one zip.
   Works in Node too, so tools/test-sb3.js can check the result. */
(function (root) {
  'use strict';
  const BC = root.BC, utf = s => new TextEncoder().encode(s);

  /* ---------- md5: Scratch names every picture and sound after its contents ---------- */
  function md5(bytes) {
    const n = bytes.length, len = ((n + 8 >> 6) + 1) * 16, x = new Int32Array(len), K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0), S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21]; for (let i = 0; i < n; i++) x[i >> 2] |= bytes[i] << (i % 4 * 8); x[n >> 2] |= 128 << (n % 4 * 8); x[len - 2] = n * 8;
    let a = 1732584193, b = -271733879, c = -1732584194, d = 271733878; for (let i = 0; i < len; i += 16) { const [A, B, C, D] = [a, b, c, d]; for (let j = 0; j < 64; j++) { const r = j >> 4, f = r === 0 ? (b & c) | (~b & d) : r === 1 ? (d & b) | (~d & c) : r === 2 ? b ^ c ^ d : c ^ (b | ~d), g = r === 0 ? j : r === 1 ? (5 * j + 1) % 16 : r === 2 ? (3 * j + 5) % 16 : 7 * j % 16, t = (a + f | 0) + (K[j] + x[i + g] | 0) | 0, s = S[r * 4 + j % 4]; a = d; d = c; c = b; b = b + (t << s | t >>> 32 - s) | 0; } a = a + A | 0; b = b + B | 0; c = c + C | 0; d = d + D | 0; }
    return [a, b, c, d].map(v => [0, 8, 16, 24].map(k => (v >>> k & 255).toString(16).padStart(2, '0')).join('')).join('');
  }
  /* ---------- zip, without compression ---------- */
  const T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1; return n >>> 0; }), crc = b => { let c = -1; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; };
  function zip(files) {
    const out = [], dir = []; let at = 0; const rec = (size, f) => { const b = new Uint8Array(size), v = new DataView(b.buffer); f(v); return b; }; for (const [name, data] of files) { const n = utf(name), c = crc(data), meta = (v, o) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 2048, true); v.setUint16(o + 8, 33, true); v.setUint32(o + 10, c, true); v.setUint32(o + 14, data.length, true); v.setUint32(o + 18, data.length, true); v.setUint16(o + 22, n.length, true); };
      dir.push(rec(46, v => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); meta(v, 6); v.setUint32(42, at, true); }), n); const h = rec(30, v => { v.setUint32(0, 0x04034b50, true); meta(v, 4); }); out.push(h, n, data); at += h.length + n.length + data.length; }
    const size = dir.reduce((s, d) => s + d.length, 0); const end = rec(22, v => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, size, true); v.setUint32(16, at, true); }); const all = [...out, ...dir, end], r = new Uint8Array(all.reduce((s, d) => s + d.length, 0)); let p = 0; all.forEach(d => { r.set(d, p); p += d.length; }); return r;
  }

  /* ---------- how each hole is written in the file ---------- */
  /* these choices live inside a small hidden menu block: hole → [menu block, field] */
  const MENU = { motion_goto: { TO: ['motion_goto_menu', 'TO'] }, motion_pointtowards: { TOWARDS: ['motion_pointtowards_menu', 'TOWARDS'] }, looks_switchcostumeto: { COSTUME: ['looks_costume', 'COSTUME'] }, sound_play: { SOUND_MENU: ['sound_sounds_menu', 'SOUND_MENU'] }, sound_playuntildone: { SOUND_MENU: ['sound_sounds_menu', 'SOUND_MENU'] }, control_create_clone_of: { CLONE_OPTION: ['control_create_clone_of_menu', 'CLONE_OPTION'] }, sensing_touchingobject: { TOUCHINGOBJECTMENU: ['sensing_touchingobjectmenu', 'TOUCHINGOBJECTMENU'] }, sensing_keypressed: { KEY_OPTION: ['sensing_keyoptions', 'KEY_OPTION'] }, sensing_distanceto: { DISTANCETOMENU: ['sensing_distancetomenu', 'DISTANCETOMENU'] }, pen_changePenColorParamBy: { COLOR_PARAM: ['pen_menu_colorParam', 'colorParam'] }, looks_switchbackdropto: { BACKDROP: ['looks_backdrops', 'BACKDROP'] }, sensing_of: { OBJECT: ['sensing_of_object_menu', 'OBJECT'] }, music_setInstrument: { INSTRUMENT: ['music_menu_INSTRUMENT', 'INSTRUMENT'] }, music_playNoteForBeats: { NOTE: ['note', 'NOTE'] } };
  const WORD = { 'random position': '_random_', 'mouse-pointer': '_mouse_', edge: '_edge_', myself: '_myself_', piano: '1', choir: '15', 'music box': '17', 'steel drum': '18', marimba: '19' }, NUM = { DURATION: 5, SECS: 4, TIMES: 6, INDEX: 7 };
  const cat = b => BC.DEFS[b.op];

  function project(p) {
    const files = new Map(), vid = {}, mid = {}, exts = new Set(); let n = 0; const id = () => 'bc' + (++n).toString(36);
    const asset = (bytes, ext) => { const h = md5(bytes); files.set(`${h}.${ext}`, bytes); return h; };
    Object.keys(p.vars || {}).forEach(v => vid[v] = 'var-' + v); (p.msgs || []).forEach(m => mid[m] = 'msg-' + m); const varId = v => vid[v] || 'var-' + v, msgId = m => { mid[m] = mid[m] || 'msg-' + m; return mid[m]; };
    const listId = l => 'list-' + l;
    /* painted places are pixels: the browser turns them into jpg first (see BC.download) */
    const costume = d => { if (d.src) { const b = (p.raster || {})[d.id] || new Uint8Array([255, 216, 255, 217]), a = asset(b, 'jpg'); return { name: d.name, bitmapResolution: 2, dataFormat: 'jpg', assetId: a, md5ext: a + '.jpg', rotationCenterX: 480, rotationCenterY: 360 }; } const a = asset(utf(BC.svgScratch(d)), 'svg'); return { name: d.name, bitmapResolution: 1, dataFormat: 'svg', assetId: a, md5ext: a + '.svg', rotationCenterX: d.cx ?? d.w / 2, rotationCenterY: d.cy ?? d.h / 2 }; };
    const sound = s => { const w = BC.wav(s), a = asset(w.bytes, 'wav'); return { name: s, assetId: a, dataFormat: 'wav', format: '', rate: w.rate, sampleCount: w.count, md5ext: a + '.wav' }; };

    function target(s, i) {
      const blocks = {}, used = new Set(), own = s.locals || {}, vname = v => v in own ? `var-${s.name}-${v}` : varId(v);
      const put = (b, parent, top, next) => {
        const me = id(), o = { opcode: b.op, next: next || null, parent, inputs: {}, fields: {}, shadow: false, topLevel: !!top }; if (top) { o.x = top[0]; o.y = top[1]; } blocks[me] = o; if (/^(pen|music)$/.test(cat(b).cat)) exts.add(cat(b).cat);
        cat(b).args.forEach(a => {
          const v = b.args[a.name], text = v === null || v === undefined ? '' : String(v), m = MENU[b.op] && MENU[b.op][a.name]; let shadow;
          if (a.type === 'b') { if (v) o.inputs[a.name] = [2, put(v, me)]; return; }
          if (m) { const k = id(); blocks[k] = { opcode: m[0], next: null, parent: me, inputs: {}, fields: { [m[1]]: [BC.isBlock(v) ? (a.name === 'COSTUME' && s.costumes[0] ? s.costumes[0].name : String(a.def || '')) : WORD[text] || text, null] }, shadow: true, topLevel: false }; shadow = k; if (a.type === 'sound' && !BC.isBlock(v)) used.add(text); }
          else if (a.type === 'msg' && /^event_broadcast(andwait)?$/.test(b.op)) { o.inputs[a.name] = [1, [11, text, msgId(text)]]; return; }
          else if (a.type === 'c') shadow = [9, text]; else if (/^[nds]$/.test(a.type)) shadow = [a.type === 'd' ? 8 : a.type === 's' ? 10 : NUM[a.name] || 4, BC.isBlock(v) ? '' : text];
          else { o.fields[a.name] = a.type === 'l' ? [text, listId(text)] : a.type === 'v' ? [text, vname(text)] : a.type === 'msg' ? [text, msgId(text)] : [/effect|sfx/.test(a.type) ? text.toUpperCase() : text, null]; return; }
          if (!BC.isBlock(v)) o.inputs[a.name] = [1, shadow]; else if (v.op === 'data_variable') o.inputs[a.name] = [3, [12, v.args.VARIABLE, vname(v.args.VARIABLE)], shadow]; else o.inputs[a.name] = [3, put(v, me), shadow];
        });
        if (b.op === 'data_variable') o.fields.VARIABLE = [b.args.VARIABLE, vname(b.args.VARIABLE)];
        if (b.op === 'control_stop') o.mutation = { tagName: 'mutation', children: [], hasnext: String(b.args.STOP_OPTION === 'other scripts in sprite') };
        const mut = { tagName: 'mutation', children: [], proccode: b.proc, argumentids: '[]', warp: String((p.warp || []).includes(b.proc)) }; if (b.op === 'procedures_call') o.mutation = mut;
        if (b.op === 'procedures_definition') { const k = id(); blocks[k] = { opcode: 'procedures_prototype', next: null, parent: me, inputs: {}, fields: {}, shadow: true, topLevel: false, mutation: { ...mut, argumentnames: '[]', argumentdefaults: '[]' } }; o.inputs.custom_block = [1, k]; }
        if (b.body && b.body.length) o.inputs.SUBSTACK = [2, stack(b.body, me)]; if (b.else && b.else.length) o.inputs.SUBSTACK2 = [2, stack(b.else, me)]; return me;
      };
      const stack = (list, parent, top) => { let first = null, prev = parent; list.forEach((b, k) => { const me = put(b, prev, k ? null : top); if (k) blocks[prev].next = me; else first = me; prev = me; }); return first; };
      let y = 40; (s.scripts || []).forEach(l => { stack(l, null, [60, y]); y += BC.flat([l]).length * 58 + 70; });
      const sounds = [...used].map(sound); if (!sounds.length) sounds.push(sound('pop'));
      return { isStage: false, name: s.name, variables: Object.fromEntries(Object.entries(own).map(([k, v]) => [vname(k), [k, v]])), lists: {}, broadcasts: {}, blocks, comments: {}, currentCostume: s.costume || 0, costumes: s.costumes.map(costume), sounds, volume: 100, layerOrder: i + 1, visible: !s.hidden, x: s.x || 0, y: s.y || 0, size: s.size ?? 100, direction: s.dir ?? 90, draggable: false, rotationStyle: s.rot || 'all around' };
    }
    const sprites = p.sprites.map(target), stage = { isStage: true, name: 'Stage', variables: Object.fromEntries(Object.entries(p.vars || {}).map(([k, v]) => [varId(k), [k, v]])), lists: Object.fromEntries(Object.entries(p.lists || {}).map(([k, v]) => [listId(k), [k, v]])), broadcasts: Object.fromEntries(Object.entries(mid).map(([k, v]) => [v, k])), blocks: {}, comments: {}, currentCostume: 0, costumes: p.backdrops.map(costume), sounds: [], volume: 100, layerOrder: 0, tempo: 60, videoTransparency: 50, videoState: 'on', textToSpeechLanguage: null };
    const monitors = Object.keys(p.vars || {}).map((v, i) => ({ id: varId(v), mode: 'default', opcode: 'data_variable', params: { VARIABLE: v }, spriteName: null, value: p.vars[v], width: 0, height: 0, x: 5, y: 5 + i * 27, visible: (p.show || []).includes(v), sliderMin: 0, sliderMax: 100, isDiscrete: true }));
    return { json: { targets: [stage, ...sprites], monitors, extensions: [...exts], meta: { semver: '3.0.0', vm: '2.3.0', agent: 'Eight Strings by LearnFun' } }, files };
  }
  BC.sb3 = p => { const { json, files } = project(p); return zip([['project.json', utf(JSON.stringify(json))], ...files]); };
  const jpg = d => BC.loadCostume(d).then(q => new Promise(ok => q.big.toBlob(b => b.arrayBuffer().then(a => ok(new Uint8Array(a))), 'image/jpeg', .86)));
  BC.download = async (p, name) => { p.raster = {}; for (const d of [...p.backdrops, ...p.sprites.flatMap(s => s.costumes)]) if (d.src && !p.raster[d.id]) p.raster[d.id] = await jpg(d); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([BC.sb3(p)], { type: 'application/x.scratch.sb3' })); a.download = name.replace(/[^\w ]+/g, '').trim().replace(/ +/g, '-') + '.sb3'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  BC.md5 = md5;
})(typeof window !== 'undefined' ? window : globalThis);
