/* Eight Strings — the block language.
   Every block, a small text notation for writing scripts, and the step maker that turns
   a finished script into a guided build. No page code in here, so Node can test it. */
(function (root) {
  'use strict';

  const CATS = {
    events: { n: 'Events', c: '#F7CF52', d: '#CC9A17' }, control: { n: 'Control', c: '#F5AE4B', d: '#C97A17' },
    motion: { n: 'Motion', c: '#7DB6EC', d: '#3E7FC1' }, looks: { n: 'Looks', c: '#BBA3EA', d: '#8566C4' },
    sound: { n: 'Sound', c: '#E3A0D8', d: '#B763A9' }, sensing: { n: 'Sensing', c: '#7FD0E0', d: '#3A98AE' },
    operators: { n: 'Operators', c: '#90CC72', d: '#55963A' }, variables: { n: 'Variables', c: '#F39A66', d: '#C9632A' },
    lists: { n: 'Lists', c: '#E98770', d: '#B94F38' }, music: { n: 'Music', c: '#68CBA7', d: '#2D8E6C' },
    pen: { n: 'Pen', c: '#5CC9A9', d: '#2B9374' }, my: { n: 'My Blocks', c: '#F195A6', d: '#C2566C' }
  };

  /* op | category | shape | words and holes | what it does (spoken when tapped) */
  const RAW = [
    ['event_whenflagclicked', 'events', 'hat', 'when flag clicked', 'Starts this script when you press the green flag.'],
    ['event_whenkeypressed', 'events', 'hat', 'when {KEY_OPTION:key=space} key pressed', 'Starts this script each time that key is pressed.'],
    ['event_whenthisspriteclicked', 'events', 'hat', 'when this sprite clicked', 'Starts this script when you click the sprite.'],
    ['event_whenbroadcastreceived', 'events', 'hat', 'when I receive {BROADCAST_OPTION:msg=}', 'Starts this script when the message is sent.'],
    ['event_broadcast', 'events', 'stack', 'broadcast {BROADCAST_INPUT:msg=}', 'Sends a message that every sprite can hear.'],

    ['event_broadcastandwait', 'events', 'stack', 'broadcast {BROADCAST_INPUT:msg=} and wait', 'Sends a message, then waits until every sprite has finished answering it.'],

    ['motion_movesteps', 'motion', 'stack', 'move {STEPS:n=10} steps', 'Moves the sprite the way it is facing.'],
    ['motion_turnright', 'motion', 'stack', 'turn right {DEGREES:n=15} degrees', 'Spins the sprite clockwise.'],
    ['motion_turnleft', 'motion', 'stack', 'turn left {DEGREES:n=15} degrees', 'Spins the sprite the other way.'],
    ['motion_goto', 'motion', 'stack', 'go to {TO:goto=random position}', 'Jumps to a sprite, the mouse, or a random place.'],
    ['motion_gotoxy', 'motion', 'stack', 'go to x: {X:n=0} y: {Y:n=0}', 'Jumps to an exact spot on the stage.'],
    ['motion_glidesecstoxy', 'motion', 'stack', 'glide {SECS:n=1} secs to x: {X:n=0} y: {Y:n=0}', 'Slides smoothly to a spot.'],
    ['motion_pointindirection', 'motion', 'stack', 'point in direction {DIRECTION:d=90}', 'Turns to face an exact direction. 90 is right, 0 is up.'],
    ['motion_pointtowards', 'motion', 'stack', 'point towards {TOWARDS:towards=mouse-pointer}', 'Turns to face something.'],
    ['motion_changexby', 'motion', 'stack', 'change x by {DX:n=10}', 'Moves right. A minus number moves left.'],
    ['motion_setx', 'motion', 'stack', 'set x to {X:n=0}', 'Jumps to a left-right position.'],
    ['motion_changeyby', 'motion', 'stack', 'change y by {DY:n=10}', 'Moves up. A minus number moves down.'],
    ['motion_sety', 'motion', 'stack', 'set y to {Y:n=0}', 'Jumps to an up-down position.'],
    ['motion_ifonedgebounce', 'motion', 'stack', 'if on edge, bounce', 'Turns around when the sprite hits the edge of the stage.'],
    ['motion_setrotationstyle', 'motion', 'stack', 'set rotation style {STYLE:rot=left-right}', 'Chooses how the sprite may turn.'],
    ['motion_xposition', 'motion', 'num', 'x position', 'How far left or right the sprite is.'],
    ['motion_yposition', 'motion', 'num', 'y position', 'How high or low the sprite is.'],
    ['motion_direction', 'motion', 'num', 'direction', 'Which way the sprite is facing.'],

    ['looks_sayforsecs', 'looks', 'stack', 'say {MESSAGE:s=Hello!} for {SECS:n=2} seconds', 'Shows a speech bubble, then hides it.'],
    ['looks_say', 'looks', 'stack', 'say {MESSAGE:s=Hello!}', 'Shows a speech bubble and keeps it there.'],
    ['looks_think', 'looks', 'stack', 'think {MESSAGE:s=Hmm}', 'Shows a thought bubble and keeps it there.'],
    ['looks_switchbackdropto', 'looks', 'stack', 'switch backdrop to {BACKDROP:backdrop=}', 'Changes the background to the one you choose.'],
    ['looks_switchcostumeto', 'looks', 'stack', 'switch costume to {COSTUME:costume=}', 'Changes the picture of the sprite.'],
    ['looks_nextcostume', 'looks', 'stack', 'next costume', 'Changes to the next picture.'],
    ['looks_nextbackdrop', 'looks', 'stack', 'next backdrop', 'Changes the background.'],
    ['looks_changesizeby', 'looks', 'stack', 'change size by {CHANGE:n=10}', 'Grows. A minus number shrinks.'],
    ['looks_setsizeto', 'looks', 'stack', 'set size to {SIZE:n=100} %', 'Sets the size. 100 is normal.'],
    ['looks_changeeffectby', 'looks', 'stack', 'change {EFFECT:effect=color} effect by {CHANGE:n=25}', 'Changes the colour, see-through or brightness effect.'],
    ['looks_seteffectto', 'looks', 'stack', 'set {EFFECT:effect=color} effect to {VALUE:n=0}', 'Sets a colour, see-through or brightness effect.'],
    ['looks_cleargraphiceffects', 'looks', 'stack', 'clear graphic effects', 'Removes every picture effect.'],
    ['looks_show', 'looks', 'stack', 'show', 'Makes the sprite visible.'],
    ['looks_hide', 'looks', 'stack', 'hide', 'Makes the sprite invisible.'],
    ['looks_gotofrontback', 'looks', 'stack', 'go to {FRONT_BACK:front=front} layer', 'Puts the sprite in front of, or behind, the others.'],
    ['looks_costumenumbername', 'looks', 'num', 'costume {NUMBER_NAME:costnum=number}', 'Which picture the sprite is wearing.'],
    ['looks_size', 'looks', 'num', 'size', 'How big the sprite is.'],

    ['sound_play', 'sound', 'stack', 'start sound {SOUND_MENU:sound=pop}', 'Plays a sound and carries on straight away.'],
    ['sound_playuntildone', 'sound', 'stack', 'play sound {SOUND_MENU:sound=pop} until done', 'Plays a sound and waits for it to finish.'],
    ['sound_stopallsounds', 'sound', 'stack', 'stop all sounds', 'Makes everything quiet.'],
    ['sound_changeeffectby', 'sound', 'stack', 'change {EFFECT:sfx=pitch} effect by {VALUE:n=10}', 'Makes the sounds higher. A minus number makes them lower.'],
    ['sound_seteffectto', 'sound', 'stack', 'set {EFFECT:sfx=pitch} effect to {VALUE:n=0}', 'Sets how high the sounds are.'],

    ['control_wait', 'control', 'stack', 'wait {DURATION:n=1} seconds', 'Pauses this script.'],
    ['control_repeat', 'control', 'c', 'repeat {TIMES:n=10}', 'Runs the blocks inside it a set number of times.'],
    ['control_forever', 'control', 'ccap', 'forever', 'Runs the blocks inside it again and again, without stopping.'],
    ['control_if', 'control', 'c', 'if {CONDITION:b} then', 'Runs the blocks inside it only when the answer is yes.'],
    ['control_if_else', 'control', 'ce', 'if {CONDITION:b} then', 'Runs the first part for yes, and the second part for no.'],
    ['control_wait_until', 'control', 'stack', 'wait until {CONDITION:b}', 'Pauses until the answer is yes.'],
    ['control_repeat_until', 'control', 'c', 'repeat until {CONDITION:b}', 'Repeats the blocks inside it until the answer is yes.'],
    ['control_stop', 'control', 'cap', 'stop {STOP_OPTION:stop=all}', 'Stops the scripts.'],
    ['control_start_as_clone', 'control', 'hat', 'when I start as a clone', 'Every new copy starts here.'],
    ['control_create_clone_of', 'control', 'stack', 'create clone of {CLONE_OPTION:clone=myself}', 'Makes a copy of a sprite while the game runs.'],
    ['control_delete_this_clone', 'control', 'cap', 'delete this clone', 'Removes this copy.'],

    ['sensing_touchingobject', 'sensing', 'bool', 'touching {TOUCHINGOBJECTMENU:touching=mouse-pointer} ?', 'Asks: am I touching this? The answer is yes or no.'],
    ['sensing_keypressed', 'sensing', 'bool', 'key {KEY_OPTION:key=space} pressed?', 'Asks: is this key held down right now?'],
    ['sensing_mousedown', 'sensing', 'bool', 'mouse down?', 'Asks: is the mouse button held down?'],
    ['sensing_mousex', 'sensing', 'num', 'mouse x', 'How far left or right the mouse is.'],
    ['sensing_mousey', 'sensing', 'num', 'mouse y', 'How high or low the mouse is.'],
    ['sensing_distanceto', 'sensing', 'num', 'distance to {DISTANCETOMENU:towards=mouse-pointer}', 'How many steps away something is.'],
    ['sensing_askandwait', 'sensing', 'stack', 'ask {QUESTION:s=What is your name?} and wait', 'Asks a question and waits for you to type.'],
    ['sensing_answer', 'sensing', 'num', 'answer', 'The last thing somebody typed.'],
    ['sensing_timer', 'sensing', 'num', 'timer', 'Seconds since the timer was last reset.'],
    ['sensing_resettimer', 'sensing', 'stack', 'reset timer', 'Sets the timer back to 0.'],
    ['sensing_of', 'sensing', 'num', '{PROPERTY:prop=direction} of {OBJECT:of=}', 'Looks up a fact about another sprite.'],

    ['operator_add', 'operators', 'num', '{NUM1:n=} + {NUM2:n=}', 'Adds two numbers.'],
    ['operator_subtract', 'operators', 'num', '{NUM1:n=} - {NUM2:n=}', 'Takes the second number away from the first.'],
    ['operator_multiply', 'operators', 'num', '{NUM1:n=} * {NUM2:n=}', 'Multiplies two numbers.'],
    ['operator_divide', 'operators', 'num', '{NUM1:n=} / {NUM2:n=}', 'Divides the first number by the second.'],
    ['operator_random', 'operators', 'num', 'pick random {FROM:n=1} to {TO:n=10}', 'Rolls a dice between two numbers.'],
    ['operator_gt', 'operators', 'bool', '{OPERAND1:s=} > {OPERAND2:s=50}', 'Asks: is the first one bigger?'],
    ['operator_lt', 'operators', 'bool', '{OPERAND1:s=} < {OPERAND2:s=50}', 'Asks: is the first one smaller?'],
    ['operator_equals', 'operators', 'bool', '{OPERAND1:s=} = {OPERAND2:s=50}', 'Asks: are they the same?'],
    ['operator_and', 'operators', 'bool', '{OPERAND1:b} and {OPERAND2:b}', 'Yes only when both answers are yes.'],
    ['operator_or', 'operators', 'bool', '{OPERAND1:b} or {OPERAND2:b}', 'Yes when at least one answer is yes.'],
    ['operator_not', 'operators', 'bool', 'not {OPERAND:b}', 'Flips yes to no, and no to yes.'],
    ['operator_join', 'operators', 'num', 'join {STRING1:s=score } {STRING2:s=banana}', 'Sticks two pieces of text together.'],
    ['operator_mod', 'operators', 'num', '{NUM1:n=} mod {NUM2:n=}', 'The remainder after dividing.'],
    ['operator_round', 'operators', 'num', 'round {NUM:n=}', 'Rounds to the nearest whole number.'],

    ['data_setvariableto', 'variables', 'stack', 'set {VARIABLE:v=} to {VALUE:s=0}', 'Puts a new value in the variable. The old one is gone.'],
    ['data_changevariableby', 'variables', 'stack', 'change {VARIABLE:v=} by {VALUE:n=1}', 'Adds to the variable. A minus number takes away.'],
    ['data_showvariable', 'variables', 'stack', 'show variable {VARIABLE:v=}', 'Shows the variable on the stage.'],
    ['data_hidevariable', 'variables', 'stack', 'hide variable {VARIABLE:v=}', 'Hides the variable from the stage.'],
    ['data_variable', 'variables', 'num', '', 'The value stored in this variable.'],

    ['data_addtolist', 'lists', 'stack', 'add {ITEM:s=1} to {LIST:l=}', 'Puts something at the end of the list.'],
    ['data_deletealloflist', 'lists', 'stack', 'delete all of {LIST:l=}', 'Empties the list.'],
    ['data_itemoflist', 'lists', 'num', 'item {INDEX:n=1} of {LIST:l=}', 'Reads what is stored at one place in the list.'],
    ['data_lengthoflist', 'lists', 'num', 'length of {LIST:l=}', 'How many things are in the list.'],

    ['music_playNoteForBeats', 'music', 'stack', 'play note {NOTE:n=60} for {BEATS:n=0.25} beats', 'Plays a note. A bigger number is a higher note.'],
    ['music_setInstrument', 'music', 'stack', 'set instrument to {INSTRUMENT:inst=music box}', 'Chooses which instrument plays the notes.'],

    ['pen_clear', 'pen', 'stack', 'erase all', 'Wipes every pen line off the stage.'],
    ['pen_stamp', 'pen', 'stack', 'stamp', 'Prints a picture of the sprite on the stage.'],
    ['pen_penDown', 'pen', 'stack', 'pen down', 'Starts drawing a line wherever the sprite goes.'],
    ['pen_penUp', 'pen', 'stack', 'pen up', 'Stops drawing.'],
    ['pen_setPenColorToColor', 'pen', 'stack', 'set pen color to {COLOR:c=#ff3b8d}', 'Picks the pen colour.'],
    ['pen_changePenColorParamBy', 'pen', 'stack', 'change pen {COLOR_PARAM:penparam=color} by {VALUE:n=10}', 'Slides the pen colour round the rainbow.'],
    ['pen_setPenSizeTo', 'pen', 'stack', 'set pen size to {SIZE:n=1}', 'Sets how thick the line is.'],
    ['pen_changePenSizeBy', 'pen', 'stack', 'change pen size by {SIZE:n=1}', 'Makes the line thicker. A minus number makes it thinner.'],

    ['procedures_definition', 'my', 'hat', 'define', 'Teaches the computer what your new block does.'],
    ['procedures_call', 'my', 'stack', '', 'Runs the blocks under its define hat.']
  ];

  const DEFS = {}, SIGS = {};
  for (const [op, cat, shape, tpl, help] of RAW) {
    const parts = []; let sig = '', m, last = 0; const re = /\{(\w+):(\w+)(?:=([^}]*))?\}/g;
    const lit = s => { s = s.trim(); if (s) { parts.push({ t: 'text', s }); sig += ' ' + s; } };
    while ((m = re.exec(tpl))) { lit(tpl.slice(last, m.index)); parts.push({ t: 'arg', name: m[1], type: m[2], def: m[2] === 'b' ? null : /^(n|d)$/.test(m[2]) && m[3] ? Number(m[3]) : (m[3] || '') }); sig += ' %'; last = re.lastIndex; }
    lit(tpl.slice(last)); sig = sig.trim();
    DEFS[op] = { op, cat, shape, parts, help, args: parts.filter(p => p.t === 'arg') };
    if (sig && !SIGS[sig]) SIGS[sig] = op;
  }
  const isC = op => /^c(cap|e)?$/.test(DEFS[op].shape);

  let uid = 1;
  const nid = () => 'b' + uid++;
  function make(op, args) { const b = { id: nid(), op, args: {} }; DEFS[op].args.forEach(a => b.args[a.name] = args && a.name in args ? args[a.name] : a.def); if (isC(op)) b.body = []; if (DEFS[op].shape === 'ce') b.else = []; return b; }
  const isBlock = v => v && typeof v === 'object' && v.op;
  function clone(b, fresh) {
    const c = { id: fresh ? nid() : b.id, op: b.op, args: {} }; if (b.proc) c.proc = b.proc;
    for (const k in b.args) c.args[k] = isBlock(b.args[k]) ? clone(b.args[k], fresh) : b.args[k];
    if (b.body) c.body = b.body.map(x => clone(x, fresh)); if (b.else) c.else = b.else.map(x => clone(x, fresh)); return c;
  }

  /* ---------- reading the text notation ----------
     Column 1 is a marker for guided builds, then two spaces per level of nesting:
       ' ' already there   '+' add it, then fill each hole   '!' add it ready-filled
       '*' lines that arrive together as one piece   '~' already there, but a value changes   '-' take it out
     A value written new~old starts as old and ends as new. Notes follow after |  */
  function split(s) {
    const lits = [], args = []; let cur = '', i = 0;
    while (i < s.length) {
      const ch = s[i], open = ch === '(' || ch === '[' || (ch === '<' && s[i + 1] !== ' ');
      if (!open) { cur += ch; i++; continue; }
      let depth = 0, j = i; const inBr = ch === '[';
      for (; j < s.length; j++) {
        const c = s[j];
        if (inBr) { if (c === ']') break; continue; }
        if (c === '(' || c === '[' || (c === '<' && s[j + 1] !== ' ')) depth++;
        else if (c === ')' || c === ']' || (c === '>' && s[j - 1] !== ' ')) { depth--; if (!depth) break; }
      }
      if (j >= s.length) throw new Error('Unclosed bracket in: ' + s);
      lits.push(cur.trim()); cur = ''; args.push({ br: ch, text: s.slice(i + 1, j) }); i = j + 1;
    }
    lits.push(cur.trim());
    let sig = ''; lits.forEach((l, k) => { if (l) sig += ' ' + l; if (k < args.length) sig += ' %'; });
    return { sig: sig.trim().replace(/\s+/g, ' '), args };
  }
  const tilde = s => { let d = 0; for (let i = 0; i < s.length; i++) { const c = s[i]; if ('(['.includes(c) || (c === '<' && s[i + 1] !== ' ')) d++; else if (')]'.includes(c) || (c === '>' && s[i - 1] !== ' ')) d--; else if (c === '~' && !d) return [s.slice(0, i), s.slice(i + 1)]; } return [s]; };
  function value(br, text, type) {
    const t = br === '[' ? text : text.trim();
    if (br === '[') return t;
    if (br === '<') return t ? expr(t) : null;
    if (t === '') return '';
    if (/^-?\d*\.?\d+$/.test(t)) return Number(t);
    return expr(t);
  }
  function expr(t) {
    const { sig, args } = split(t), op = SIGS[sig];
    if (op && /num|bool/.test(DEFS[op].shape)) return fill(op, args);
    if (args.length) throw new Error('No such block: ' + t);
    return { id: nid(), op: 'data_variable', args: { VARIABLE: t } };
  }
  function fill(op, args) {
    const b = make(op); DEFS[op].args.forEach((a, i) => {
      const raw = args[i]; if (!raw) return; const [now, was] = tilde(raw.text);
      b.args[a.name] = value(raw.br, now, a.type);
      if (was !== undefined) (b.was = b.was || {})[a.name] = value(raw.br, was, a.type);
    }); return b;
  }
  function line(code, procs) {
    if (procs && procs.includes(code)) return { id: nid(), op: 'procedures_call', proc: code, args: {} };
    const d = /^define (.+)$/.exec(code); if (d) return { id: nid(), op: 'procedures_definition', proc: d[1], args: {} };
    const { sig, args } = split(code), op = SIGS[sig];
    if (!op) throw new Error('Unknown block: "' + code + '" (' + sig + ')');
    /* the pitch effect uses the same words as the colour effect, but it is a sound block */
    if (/^looks_(change|set)effect/.test(op) && /^pitch/.test(args[0].text)) return fill(op.replace('looks', 'sound'), args);
    return fill(op, args);
  }
  function parse(text, procs) {
    const scripts = []; let stack = null;
    const rows = text.replace(/\t/g, '  ').split('\n'); while (rows.length && !rows[0].trim()) rows.shift();
    const margin = rows.length ? Math.min(...rows.filter(r => r.trim()).map(r => /^\s*/.exec(r)[0].length)) : 0;
    /* when nothing is marked the margin is plain indentation, so keep column 1 for markers only if one is used */
    const marked = rows.some(r => /^[+!*~-] /.test(r.slice(margin)));
    for (const r0 of rows) {
      if (!r0.trim()) { stack = null; continue; }
      let r = r0.slice(margin), mark = ' '; if (marked) { mark = r[0]; r = r.slice(2); }
      const ind = /^ */.exec(r)[0].length / 2; const bits = r.trim().split(/\s*\|\s*/), code = bits[0];
      if (code === 'else') { const o = stack[ind].at(-1); o.op = 'control_if_else'; o.else = []; stack[ind + 1] = o.else; stack.length = ind + 2; continue; }
      const b = line(code, procs); b.mark = mark; if (bits.length > 1) b.notes = bits.slice(1);
      if (!stack) { stack = [[]]; scripts.push(stack[0]); }
      if (!stack[ind]) throw new Error('Bad indent: ' + r0);
      stack[ind].push(b); stack.length = ind + 1; if (b.body) stack[ind + 1] = b.body;
    }
    return scripts;
  }

  /* ---------- words for a block ---------- */
  function words(b) {
    if (b.op === 'data_variable') return b.args.VARIABLE;
    if (b.op === 'procedures_call') return b.proc; if (b.op === 'procedures_definition') return 'define ' + b.proc;
    return DEFS[b.op].parts.map(p => p.t === 'text' ? p.s : say(b.args[p.name])).join(' ').replace(/ \?/g, '?').replace(/\s+/g, ' ').trim();
  }
  const say = v => v === null || v === '' || v === undefined ? '__' : isBlock(v) ? words(v) : String(v);
  /* back to the notation, for the teacher page and for saving */
  function code(b) {
    if (b.op === 'data_variable') return b.args.VARIABLE; if (b.op === 'procedures_call') return b.proc; if (b.op === 'procedures_definition') return 'define ' + b.proc;
    return DEFS[b.op].parts.map(p => { if (p.t === 'text') return p.s; const v = b.args[p.name]; if (p.type === 'b') return v ? '<' + code(v) + '>' : '<>'; if (isBlock(v)) return DEFS[v.op].shape === 'bool' ? '<' + code(v) + '>' : '(' + code(v) + ')'; return /^(n|d)$/.test(p.type) || (p.type === 's' && typeof v === 'number') ? '(' + v + ')' : '[' + v + ']'; }).join(' ');
  }
  const listing = (list, ind = 0) => list.map(b => '  '.repeat(ind) + code(b) + (b.body && b.body.length ? '\n' + listing(b.body, ind + 1) : '') + (b.else ? '\n' + '  '.repeat(ind) + 'else\n' + listing(b.else, ind + 1) : '')).join('\n');

  /* ---------- comparing ---------- */
  const norm = v => v === null || v === undefined ? '' : isBlock(v) ? v : (String(v).trim() !== '' && !isNaN(v) ? Number(v) : String(v).trim().toLowerCase());
  const same1 = (a, b) => { a = norm(a); b = norm(b); if (isBlock(a) !== isBlock(b)) return false; return isBlock(a) ? sameHead(a, b) : a === b; };
  function sameHead(a, b) { if (a.op !== b.op || (a.proc || '') !== (b.proc || '')) return false; for (const k in a.args) if (!same1(a.args[k], b.args[k])) return false; return true; }
  function same(a, b) { return a.length === b.length && a.every((x, i) => sameHead(x, b[i]) && same(x.body || [], b[i].body || []) && same(x.else || [], b[i].else || [])); }
  /* the first place where a learner's list differs from the plan */
  function diff(want, got, where = null) {
    for (let i = 0; i < Math.max(want.length, got.length); i++) {
      const w = want[i], g = got[i], prev = i ? got[i - 1] : where;
      if (!g) return { kind: 'missing', want: w, after: prev, inside: !i && where };
      if (!w) return { kind: 'extra', got: g };
      if (w.op !== g.op || (w.proc || '') !== (g.proc || '')) return { kind: 'wrong', want: w, got: g, after: prev, inside: !i && where };
      for (const k in w.args) if (!same1(w.args[k], g.args[k])) return { kind: 'value', want: w, got: g, name: k, val: w.args[k] };
      for (const part of ['body', 'else']) if (w[part]) { const d = diff(w[part], g[part] || [], g); if (d) return d; }
    }
    return null;
  }
  function diffScripts(want, got) {
    const left = got.filter(s => s.length); let miss = null;
    for (const w of want) {
      let k = left.findIndex(g => same(w, g)); if (k >= 0) { left.splice(k, 1); continue; }
      k = left.findIndex(g => sameHead(w[0], g[0])); if (k < 0) k = left.findIndex(g => g[0].op === w[0].op);
      if (k < 0) { miss = miss || { kind: 'missing', want: w[0], after: null, script: w }; continue; }
      const d = diff(w, left[k]); left.splice(k, 1); if (d) { d.script = w; return d; }
    }
    return miss || (left.length ? { kind: 'extra', got: left[0][0] } : null);
  }

  /* ---------- guided steps ----------
     parts: [{sprite, scripts}] with marks. Each block gets the step number at which it appears. */
  function steps(parts, extra) {
    const out = [...(extra || [])]; let sprite = parts.start;
    const reporterSteps = (b, sp, notes) => {
      const pre = b.mark === '+' || b.child;
      DEFS[b.op].args.forEach(a => {
        const v = b.args[a.name], had = b.was && a.name in b.was; b.at = b.at || {}; b.init = b.init || {};
        if (!pre && !had) { if (isBlock(v)) { v.ord = -1; ready(v, sp, notes); } return; }
        const from = had ? b.was[a.name] : (a.type === 'v' || a.type === 'msg') ? v : a.def;
        if (same1(from, v) && !isBlock(v)) return;
        if (isBlock(v) && isBlock(from) && same1(from, v)) return;
        b.init[a.name] = from; b.at[a.name] = out.length;
        const note = notes.shift();
        if (isBlock(v)) { v.ord = out.length; v.child = true; out.push({ t: 'arg', sprite: sp, b, name: a.name, val: v, note }); reporterSteps(v, sp, notes); }
        else out.push({ t: 'set', sprite: sp, b, name: a.name, val: v, from, type: a.type, note });
      });
    };
    /* a ready-filled block can still hold a changed value somewhere inside */
    const ready = (b, sp, notes) => { b.child = false; reporterSteps(b, sp, notes); };
    const walk = (list, sp) => {
      for (let i = 0; i < list.length; i++) {
        const b = list[i], notes = (b.notes || []).slice();
        if (b.mark === '+' || b.mark === '!') { b.ord = out.length; out.push({ t: 'add', sprite: sp, b, note: notes.shift(), prev: list[i - 1] }); reporterSteps(b, sp, notes); }
        else if (b.mark === '*') {
          if (!b.inChunk) { const all = []; const tag = x => { x.inChunk = true; x.ord = out.length; (x.body || []).forEach(tag); (x.else || []).forEach(tag); }; let j = i; while (j < list.length && list[j].mark === '*') { tag(list[j]); all.push(list[j]); j++; } out.push({ t: 'add', chunk: all, sprite: sp, b, note: notes.shift(), prev: list[i - 1] }); }
          reporterSteps(b, sp, notes);
        }
        else if (b.mark === '-') { b.ord = -1; b.del = out.length; out.push({ t: 'del', sprite: sp, b, note: notes.shift() }); }
        else { b.ord = -1; reporterSteps(b, sp, notes); }
        if (b.body) walk(b.body, sp); if (b.else) walk(b.else, sp);
      }
    };
    for (const p of parts) { if (sprite !== undefined && p.sprite !== sprite) out.push({ t: 'sprite', sprite: p.sprite }); sprite = p.sprite; (p.before || []).forEach(s => out.push(s)); p.scripts.forEach(s => walk(s, p.sprite)); }
    return out;
  }
  /* the workspace after k steps; the block or hole for step k can be shown as a ghost */
  function snapshot(scripts, k, ghost) {
    const arg = (b, name) => { const v = b.args[name], at = b.at && b.at[name]; if (at !== undefined && at >= k) { const f = b.init[name]; return isBlock(f) ? clone(f) : f; } return isBlock(v) ? one(v) : v; };
    const one = b => { const c = { id: b.id, op: b.op, args: {} }; if (b.proc) c.proc = b.proc; for (const n in b.args) { c.args[n] = arg(b, n); if (ghost && b.at && b.at[n] === k) c.hot = n; } if (b.body) c.body = list(b.body); if (b.else) c.else = list(b.else); return c; };
    const list = l => l.flatMap(b => {
      if (b.mark === '-' && k > (b.del === undefined ? 1e8 : b.del)) return []; const o = b.ord === undefined ? -1 : b.ord;
      if (o < k) { const c = one(b); if (ghost && b.del === k) c.out = true; return [c]; }
      if (ghost && o === k) { const c = one(b); c.ghost = true; return [c]; }
      return [...(b.body ? list(b.body) : []), ...(b.else ? list(b.else) : [])];
    });
    return scripts.map(list).filter(s => s.length);
  }
  /* how a block looks while it waits in the tray */
  function trayBlock(b, chunk) {
    const one = x => { const c = { id: nid(), op: x.op, args: {} }; if (x.proc) c.proc = x.proc; for (const n in x.args) { const v = x.init && n in x.init ? x.init[n] : x.args[n]; c.args[n] = isBlock(v) ? one(v) : v; } if (x.body) c.body = chunk ? x.body.map(one) : []; if (x.else) c.else = chunk ? x.else.map(one) : []; return c; };
    return chunk ? chunk.map(one) : [one(b)];
  }
  const key = list => listing(list);
  const each = (list, f) => list.forEach(b => { f(b); for (const k in b.args) if (isBlock(b.args[k])) each([b.args[k]], f); if (b.body) each(b.body, f); if (b.else) each(b.else, f); });

  /* put an answer into the gap of a script. A longer answer keeps the gap's indent on every line */
  const fillIn = (code, piece) => code.replace(/^( *)(.*?)\?\?\?/m, (_, ind, pre) => ind + pre + String(piece).split('\n').join('\n' + ind));
  root.BC = Object.assign(root.BC || {}, { fillIn, CATS, DEFS, SIGS, make, clone, isBlock, isC, parse, words, code, listing, same, sameHead, same1, diff, diffScripts, steps, snapshot, trayBlock, key, each, nid, cat: b => CATS[DEFS[b.op].cat] });
})(typeof window !== 'undefined' ? window : globalThis);
