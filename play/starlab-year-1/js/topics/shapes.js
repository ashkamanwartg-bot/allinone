import { rand, pick, shuffle, sample, chance, numberOptions, textOptions } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const NAMES_2D = Object.keys(V.SHAPES_2D);
const POLYGONS = NAMES_2D.filter((n) => V.SHAPES_2D[n].sides > 0);
const SOLID_NAMES = Object.keys(V.SOLIDS);
const FILLS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange', 'pink'];

/* Pairs that could both be "right" for a child who knows that a square is a special rectangle/rhombus. */
const CONFLICT = { square: ['rectangle', 'rhombus'], rectangle: ['square'], rhombus: ['square'] };
const clash = (a, b) => a === b || (CONFLICT[a] || []).includes(b);

const an = (w) => (/^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const pic = (name, size = 110) => V.shape(name, { fill: pick(FILLS), size, label: 'shape' });
const obj = (name, size = 110) => V.solid(name, { size });

function choice(pairs, answer, mix = true) {
  const options = pairs.map(([label, value]) => ({ label, value }));
  return { kind: 'choice', options: mix ? shuffle(options) : options, answer };
}

/** Distractor 2D names that cannot be confused with `answer`. */
const safeOthers = (answer, pool = NAMES_2D) => shuffle(pool.filter((n) => !clash(answer, n) && !clash(n, answer)));

const sidesOf = (n) => V.SHAPES_2D[n].sides;
const sum = (arr) => arr.reduce((a, b) => a + b, 0);

/* Everyday objects and the 3D object they look like. */
const REAL = [
  { e: '🥫', what: 'tin of soup', s: 'cylinder' },
  { e: '🔋', what: 'battery', s: 'cylinder' },
  { e: '🎲', what: 'dice', s: 'cube' },
  { e: '🧊', what: 'ice cube', s: 'cube' },
  { e: '⚽', what: 'soccer ball', s: 'sphere' },
  { e: '🏀', what: 'basketball', s: 'sphere' },
  { e: '🍦', what: 'ice-cream cone', s: 'cone' },
  { e: '📦', what: 'box', s: 'rectangular prism' },
  { e: '🧱', what: 'brick', s: 'rectangular prism' },
  { e: '⛺', what: 'tent', s: 'triangular prism' }
];

/* ---------- level generators ---------- */

// L1 name 2D shapes
function name2D() {
  const ans = pick(NAMES_2D);
  if (chance()) {
    return {
      prompt: 'What is this shape called?',
      visual: pic(ans, 170),
      input: { kind: 'choice', options: textOptions(ans, safeOthers(ans)), answer: ans },
      hint: 'Count the sides and corners. Are any sides curved?',
      explain: `It has ${sidesOf(ans) ? `${sidesOf(ans)} straight sides` : 'one curved edge and no corners'}. It is ${an('<b>' + ans + '</b>')}.`
    };
  }
  const others = safeOthers(ans).slice(0, 3);
  return {
    prompt: `Tap the <b>${ans}</b>.`,
    input: choice([ans, ...others].map((n) => [pic(n, 100), n]), ans),
    hint: `Think about what ${an(ans)} looks like. How many sides does it have?`,
    explain: `${cap(an(ans))} has ${sidesOf(ans) ? `${sidesOf(ans)} sides and ${sidesOf(ans)} corners` : 'no straight sides and no corners'}. <b>That is the ${ans}.</b>`
  };
}

// L2 count sides and corners
function sidesCorners() {
  const n = pick(NAMES_2D);
  const s = sidesOf(n);
  const what = pick(['sides', 'corners']);
  const named = chance();
  return {
    prompt: named ? `How many <b>${what}</b> does ${an(n)} have?` : `How many <b>${what}</b> does this shape have?`,
    visual: pic(n, 170),
    input: { kind: 'number', answer: s },
    hint: what === 'sides'
      ? 'Put your finger on one straight side and count as you go around. Stop when you get back.'
      : 'A corner is where two straight sides meet. Count them as you go around.',
    explain: s
      ? `Going around the ${n}, there are <b>${s}</b> ${what}.`
      : `A ${n} has a curved edge, so it has <b>0</b> straight sides and 0 corners.`
  };
}

// L3 which shape has N sides
function whichHasN() {
  const groups = [[0, ['circle', 'oval']], [3, ['triangle']], [4, ['square', 'rectangle', 'rhombus']], [5, ['pentagon']], [6, ['hexagon']], [8, ['octagon']]];
  if (chance(0.6)) {
    const picks = sample(groups, 4);
    const k = rand(0, 3);
    const n = picks[k][0];
    const names = picks.map(([, list]) => pick(list));
    const what = pick(['sides', 'corners']);
    return {
      prompt: n ? `Which shape has <b>${n} ${what}</b>?` : 'Which shape has <b>no corners</b>?',
      input: choice(names.map((nm) => [pic(nm, 100), nm]), names[k]),
      hint: n ? `Count the ${what} on each shape.` : 'Look for a shape with no pointy corners at all.',
      explain: `The ${names[k]} has ${n ? `${n} ${what}` : 'no corners'}. <b>It is the ${names[k]}.</b>`
    };
  }
  const [n, list] = pick(groups.filter(([s]) => s !== 4 && s !== 0));
  const ans = list[0];
  const what = pick(['sides', 'corners']);
  return {
    prompt: `A shape has <b>${n} ${what}</b>. What is it called?`,
    visual: V.bigText(`${n} ${what}`),
    input: { kind: 'choice', options: textOptions(ans, ['triangle', 'square', 'pentagon', 'hexagon', 'octagon', 'circle'].filter((x) => x !== ans)), answer: ans },
    hint: 'Tri- means 3, pent- means 5, hex- means 6, oct- means 8.',
    explain: `A shape with ${n} ${what} is ${an('<b>' + ans + '</b>')}.`
  };
}

// L4 name 3D objects
function name3D() {
  const r = Math.random();
  if (r < 0.4) {
    const ans = pick(SOLID_NAMES);
    return {
      prompt: 'What is this object called?',
      visual: obj(ans, 170),
      input: { kind: 'choice', options: textOptions(ans, SOLID_NAMES.filter((n) => n !== ans)), answer: ans },
      hint: 'Look at the faces. Are they flat or curved? Does it come to a point?',
      explain: `This object is ${an('<b>' + ans + '</b>')}.`
    };
  }
  if (r < 0.7) {
    const ans = pick(SOLID_NAMES);
    const others = sample(SOLID_NAMES.filter((n) => n !== ans), 2);
    return {
      prompt: `Tap the <b>${ans}</b>.`,
      input: choice([ans, ...others].map((n) => [obj(n, 100), n]), ans),
      hint: `Picture ${an(ans)} in your hand. What faces does it have?`,
      explain: `<b>The ${ans}</b> is the one to tap.`
    };
  }
  const it = pick(REAL);
  return {
    prompt: `A ${it.what} is shaped like a…`,
    say: `What 3D object is a ${it.what} shaped like?`,
    visual: V.bigText(it.e),
    input: { kind: 'choice', options: textOptions(it.s, SOLID_NAMES.filter((n) => n !== it.s)), answer: it.s },
    hint: 'Imagine holding it. Is it round? Does it have flat faces? Does it have a point?',
    explain: `A ${it.what} is shaped like ${an('<b>' + it.s + '</b>')}.`
  };
}

// L5 flat faces and corners of 3D objects
function facesCorners() {
  const withCorners = SOLID_NAMES.filter((n) => V.SOLIDS[n].corners !== null);
  if (chance(0.75)) {
    const askCorners = chance();
    const n = askCorners ? pick(withCorners) : pick(SOLID_NAMES);
    const s = V.SOLIDS[n];
    const ans = askCorners ? s.corners : s.flat;
    return {
      prompt: `How many <b>${askCorners ? 'corners' : 'flat faces'}</b> does ${an(n)} have?`,
      visual: obj(n, 170),
      input: { kind: 'number', answer: ans },
      hint: askCorners
        ? 'A corner is a point where edges meet. Remember the ones you cannot see at the back.'
        : 'Count the flat faces you can see, then think about the hidden ones at the back and bottom.',
      explain: `${cap(an(n))} has <b>${ans}</b> ${askCorners ? 'corners' : 'flat faces'}.`
    };
  }
  let a;
  let b;
  do {
    [a, b] = sample(withCorners, 2);
  } while (V.SOLIDS[a].corners === V.SOLIDS[b].corners);
  const ans = V.SOLIDS[a].corners > V.SOLIDS[b].corners ? a : b;
  return {
    prompt: 'Which has <b>more corners</b>?',
    say: `Which has more corners, the ${a} or the ${b}?`,
    input: choice([[obj(a, 110), a], [obj(b, 110), b]], ans, false),
    hint: 'Count the corners on each one, including hidden ones.',
    explain: `The ${a} has ${V.SOLIDS[a].corners} corners and the ${b} has ${V.SOLIDS[b].corners}. <b>The ${ans}</b> has more.`
  };
}

// L6 roll, stack, slide
function rollStack() {
  const rollers = SOLID_NAMES.filter((n) => V.SOLIDS[n].rolls);
  const nonRollers = SOLID_NAMES.filter((n) => !V.SOLIDS[n].rolls);
  const stackers = SOLID_NAMES.filter((n) => V.SOLIDS[n].stacks);
  const nonStackers = SOLID_NAMES.filter((n) => !V.SOLIDS[n].stacks);
  const r = Math.random();
  const opts = (list, ans) => choice(list.map((n) => [obj(n, 100), n]), ans);
  if (r < 0.3) {
    const ans = pick(rollers);
    return {
      prompt: 'Which object can <b>roll</b>?',
      input: opts([ans, ...sample(nonRollers, 2)], ans),
      hint: 'An object needs a curved surface to roll.',
      explain: `The ${ans} has a curved surface, so <b>the ${ans}</b> can roll.`
    };
  }
  if (r < 0.5) {
    const ans = pick(nonRollers);
    return {
      prompt: 'Which object can <b>not</b> roll?',
      input: opts([ans, ...sample(rollers, 2)], ans),
      hint: 'Look for the one with only flat faces.',
      explain: `The ${ans} has only flat faces, so <b>the ${ans}</b> cannot roll.`
    };
  }
  if (r < 0.7) {
    const ans = pick(stackers);
    return {
      prompt: 'Which object can you <b>stack</b> in a tower?',
      input: opts([ans, ...sample(nonStackers, 2)], ans),
      hint: 'To stack, an object needs a flat face on the top and the bottom.',
      explain: `The ${ans} has flat faces on top and bottom, so <b>the ${ans}</b> stacks.`
    };
  }
  if (r < 0.85) {
    // cylinder is the only object that rolls AND stacks
    return {
      prompt: 'Which object can <b>roll</b> and also <b>stack</b>?',
      input: opts(['cylinder', ...sample(SOLID_NAMES.filter((n) => n !== 'cylinder'), 2)], 'cylinder'),
      hint: 'It needs a curved surface to roll, and flat faces on the top and bottom to stack.',
      explain: 'A cylinder rolls on its curved side and stacks on its flat circle faces. <b>The cylinder</b>.'
    };
  }
  const n = pick(SOLID_NAMES);
  const s = V.SOLIDS[n];
  const verb = pick(['roll', 'stack', 'slide']);
  const can = verb === 'roll' ? s.rolls : verb === 'stack' ? s.stacks : s.flat > 0;
  return {
    prompt: `Can ${an(n)} <b>${verb}</b>?`,
    visual: obj(n, 160),
    input: choice([['Yes', 'yes'], ['No', 'no']], can ? 'yes' : 'no', false),
    hint: verb === 'roll' ? 'Does it have a curved surface?' : verb === 'stack' ? 'Does it have flat faces on the top and bottom?' : 'Does it have a flat face to sit on and push along?',
    explain: `${cap(an(n))} ${verb === 'roll' ? (s.rolls ? 'has a curved surface' : 'has no curved surface') : verb === 'stack' ? (s.stacks ? 'has flat faces on top and bottom' : 'does not have flat faces on top and bottom') : s.flat ? 'has a flat face' : 'has no flat face'}, so the answer is <b>${can ? 'Yes' : 'No'}</b>.`
  };
}

// L7 total sides of several shapes
function totalSides() {
  const k = rand(2, 4);
  const names = Array.from({ length: k }, () => pick(POLYGONS));
  const sides = names.map(sidesOf);
  const total = sum(sides);
  const visual = V.row(...names.map((n) => pic(n, 90)));
  if (chance(0.6)) {
    const what = pick(['sides', 'corners']);
    return {
      prompt: `How many <b>${what}</b> altogether?`,
      visual,
      input: { kind: 'number', answer: total },
      hint: `Count the ${what} on each shape first. Then add them up.`,
      explain: `${sides.join(' + ')} = <b>${total}</b> ${what}.`
    };
  }
  const k2 = Math.min(k, 3);
  const two = names.slice(0, k2);
  const twoSides = sides.slice(0, k2);
  const parts = [];
  two.forEach((_, i) => {
    if (i) parts.push('+');
    parts.push(null);
  });
  parts.push('=', null);
  return {
    prompt: 'Write the sides of each shape, then the total.',
    visual: V.row(...two.map((n) => pic(n, 90))),
    input: { kind: 'blanks', parts, answers: [...twoSides, sum(twoSides)] },
    hint: 'Count the sides of the first shape, then the next. Add them together.',
    explain: `${twoSides.join(' + ')} = <b>${sum(twoSides)}</b> sides.`
  };
}

// L8 counting shapes in pictures
function countInPicture() {
  const r = Math.random();
  if (r < 0.35) {
    const n = rand(8, 12);
    const pool = ['triangle', 'square', 'circle', 'oval', 'hexagon'];
    const list = Array.from({ length: n }, () => pick(pool));
    const target = pick(list);
    const ans = list.filter((x) => x === target).length;
    return {
      prompt: `How many <b>${target}s</b> can you see?`,
      visual: V.row(...list.map((x) => pic(x, 60))),
      input: { kind: 'number', answer: ans },
      hint: `Point to each ${target} once. Be careful not to count a ${target} twice.`,
      explain: `There are <b>${ans}</b> ${target}s.`
    };
  }
  if (r < 0.65) {
    const n = rand(8, 12);
    const pool = ['triangle', 'square', 'circle', 'rectangle', 'rhombus', 'pentagon', 'hexagon', 'oval'];
    const list = Array.from({ length: n }, () => pick(pool));
    const rule = pick([
      { q: 'have <b>4 sides</b>', f: (x) => sidesOf(x) === 4 },
      { q: 'have <b>no corners</b>', f: (x) => sidesOf(x) === 0 },
      { q: 'have <b>more than 4 sides</b>', f: (x) => sidesOf(x) > 4 },
      { q: 'have <b>3 or 4 corners</b>', f: (x) => sidesOf(x) === 3 || sidesOf(x) === 4 }
    ]);
    const ans = list.filter(rule.f).length;
    return {
      prompt: `How many shapes ${rule.q}?`,
      visual: V.row(...list.map((x) => pic(x, 60))),
      input: { kind: 'number', answer: ans },
      hint: 'Check each shape, one at a time. Does it fit the rule?',
      explain: `${list.filter(rule.f).length ? `The matching shapes are: ${list.filter(rule.f).join(', ')}.` : 'No shapes match.'} That makes <b>${ans}</b>.`
    };
  }
  // hidden shapes made from parts
  const puzzles = [
    { shape: 'triangle', parts: 2, ask: 'triangles', ans: 3, why: '2 small triangles + 1 big triangle = 3' },
    { shape: 'triangle', parts: 3, ask: 'triangles', ans: 6, why: '3 single + 2 made of two + 1 made of three = 6' },
    { shape: 'triangle', parts: 4, ask: 'triangles', ans: 10, why: '4 single + 3 made of two + 2 made of three + 1 made of four = 10' },
    { shape: 'rect', parts: 2, ask: 'rectangles', ans: 3, why: '2 small rectangles + 1 big rectangle = 3' },
    { shape: 'rect', parts: 3, ask: 'rectangles', ans: 6, why: '3 single + 2 made of two + 1 made of three = 6' },
    { shape: 'rect', parts: 4, ask: 'rectangles', ans: 10, why: '4 single + 3 made of two + 2 made of three + 1 made of four = 10' },
    { shape: 'square', parts: 4, ask: 'squares', ans: 5, why: '4 small squares + 1 big square = 5' }
  ];
  const p = pick(puzzles);
  return {
    prompt: `Tricky! How many <b>${p.ask}</b> can you find? Count the big one too.`,
    visual: V.fraction({ shape: p.shape, parts: p.parts, shaded: [], size: 200 }),
    input: { kind: 'number', answer: p.ans },
    hint: 'Count the small ones first. Then look for ones made by joining parts side by side.',
    explain: `${p.why}. There are <b>${p.ans}</b> ${p.ask}.`
  };
}

// L9 face shapes of 3D objects
function faceShapes() {
  const bank = [
    { q: 'What shape is every face of a cube?', s: 'cube', a: 'square' },
    { q: 'What shape are the flat faces of a cylinder?', s: 'cylinder', a: 'circle' },
    { q: 'What shape is the flat face of a cone?', s: 'cone', a: 'circle' },
    { q: 'What shape is the bottom of a square pyramid?', s: 'square pyramid', a: 'square' },
    { q: 'What shape are the slanted faces of a square pyramid?', s: 'square pyramid', a: 'triangle' },
    { q: 'What shape are the two end faces of a triangular prism?', s: 'triangular prism', a: 'triangle' },
    { q: 'What shape are the long side faces of a triangular prism?', s: 'triangular prism', a: 'rectangle' },
    { q: 'What shape are the faces of this box (a rectangular prism)?', s: 'rectangular prism', a: 'rectangle' },
    { q: 'You trace around the bottom of a tin. What shape do you draw?', s: 'cylinder', a: 'circle', e: '🥫' },
    { q: 'You trace around a face of a dice. What shape do you draw?', s: 'cube', a: 'square', e: '🎲' },
    { q: 'How many square faces does a cube have?', s: 'cube', n: 6 },
    { q: 'How many triangle faces does a square pyramid have?', s: 'square pyramid', n: 4 },
    { q: 'How many triangle faces does a triangular prism have?', s: 'triangular prism', n: 2 },
    { q: 'How many rectangle faces does a triangular prism have?', s: 'triangular prism', n: 3 },
    { q: 'How many circle faces does a cylinder have?', s: 'cylinder', n: 2 },
    { q: 'How many square faces does a square pyramid have?', s: 'square pyramid', n: 1 }
  ];
  const b = pick(bank);
  const visual = b.e ? V.row(V.bigText(b.e), obj(b.s, 150)) : obj(b.s, 170);
  if (b.n !== undefined) {
    return {
      prompt: b.q,
      visual,
      input: { kind: 'number', answer: b.n },
      hint: 'Picture turning the object around in your hands. Count every face, even the hidden ones.',
      explain: `The ${b.s} has <b>${b.n}</b> of those faces.`
    };
  }
  const others = safeOthers(b.a, ['circle', 'triangle', 'square', 'rectangle', 'pentagon', 'hexagon']).slice(0, 2);
  return {
    prompt: b.q,
    visual,
    input: choice([b.a, ...others].map((n) => [pic(n, 90), n]), b.a),
    hint: 'Imagine pressing that face into sand. What shape would the print be?',
    explain: `That face of the ${b.s} is ${an('<b>' + b.a + '</b>')}.`
  };
}

// L10 shape riddles
function riddles() {
  const bank = [
    { q: 'I have 3 sides and 3 corners. What am I?', a: 'triangle' },
    { q: 'I have 5 straight sides. What am I?', a: 'pentagon' },
    { q: 'I have 6 corners. What am I?', a: 'hexagon' },
    { q: 'I have 8 sides, like a stop sign. What am I?', a: 'octagon' },
    { q: 'I have one more side than a square. What am I?', a: 'pentagon' },
    { q: 'I have double the sides of a triangle. What am I?', a: 'hexagon' },
    { q: 'I have 2 more corners than a hexagon. What am I?', a: 'octagon' },
    { q: 'I have one less side than a square. What am I?', a: 'triangle' },
    { q: 'I have 4 equal sides and 4 square corners. What am I?', a: 'square' },
    { q: 'I have 4 sides. Two are long and two are short. All my corners are square. What am I?', a: 'rectangle' },
    { q: 'I am round and I have no corners. I look like a squashed circle. What am I?', a: 'oval' },
    { q: 'Two of me have 10 sides altogether. What am I?', a: 'pentagon' },
    { q: 'Three of me have 9 corners altogether. What am I?', a: 'triangle' },
    { q: 'I have 6 flat faces. They are all squares. What am I?', a: 'cube', d: 3 },
    { q: 'I have 5 flat faces and 5 corners. What am I?', a: 'square pyramid', d: 3 },
    { q: 'I have 5 flat faces and 6 corners. What am I?', a: 'triangular prism', d: 3 },
    { q: 'I have 2 flat faces and a curved surface. I can roll and stack. What am I?', a: 'cylinder', d: 3 },
    { q: 'I have 1 flat face and a point. I can roll in a circle. What am I?', a: 'cone', d: 3 },
    { q: 'I have no flat faces at all. I roll any way you push me. What am I?', a: 'sphere', d: 3 },
    { q: 'I have 6 flat faces and they are rectangles. A shoebox is like me. What am I?', a: 'rectangular prism', d: 3 }
  ];
  const b = pick(bank);
  if (b.d === 3) {
    const others = sample(SOLID_NAMES.filter((n) => n !== b.a && !(b.a === 'cube' && n === 'rectangular prism') && !(b.a === 'rectangular prism' && n === 'cube')), 2);
    return {
      prompt: b.q,
      visual: V.bigText('🕵️'),
      input: choice([b.a, ...others].map((n) => [obj(n, 100), n]), b.a),
      hint: 'Check every clue against each object. Cross out any that do not fit.',
      explain: `Only ${an(b.a)} fits every clue. I am ${an('<b>' + b.a + '</b>')}.`
    };
  }
  const others = safeOthers(b.a, ['circle', 'oval', 'triangle', 'square', 'rectangle', 'pentagon', 'hexagon', 'octagon']).slice(0, 3);
  if (chance()) {
    return {
      prompt: b.q,
      visual: V.bigText('🕵️'),
      input: choice([b.a, ...others].map((n) => [pic(n, 90), n]), b.a),
      hint: 'Work out the number of sides first. Which shape has that many?',
      explain: `${cap(an(b.a))} fits the clues. I am ${an('<b>' + b.a + '</b>')}.`
    };
  }
  return {
    prompt: b.q,
    visual: V.bigText('🕵️'),
    input: { kind: 'choice', options: textOptions(b.a, others), answer: b.a },
    hint: 'Work out the number of sides first. Which shape has that many?',
    explain: `${cap(an(b.a))} fits the clues. I am ${an('<b>' + b.a + '</b>')}.`
  };
}

/* ---------- chapter ---------- */

export default {
  id: 'shapes',
  title: '2D Shapes & 3D Objects',
  strand: 'space',
  icon: '🔷',
  blurb: 'Name, describe and sort flat shapes and solid objects.',
  learn: [
    {
      title: 'Sides and corners',
      text: 'A side is a straight edge. A corner is where two sides meet. A hexagon has 6 of each.',
      visual: V.row(V.shape('triangle', { fill: 'yellow', size: 100 }), V.shape('square', { fill: 'blue', size: 100 }), V.shape('hexagon', { fill: 'green', size: 100 }))
    },
    {
      title: '3D objects',
      text: '3D objects have faces. Flat faces let them stack and slide. Curved surfaces let them roll.',
      visual: V.row(V.solid('cube', { size: 110 }), V.solid('cylinder', { size: 110 }), V.solid('sphere', { size: 110 }))
    },
    {
      title: 'Faces are 2D shapes',
      text: 'Trace around a flat face to see its shape. A cube has 6 square faces.',
      visual: V.row(V.solid('cube', { size: 110 }), V.bigText('→'), V.shape('square', { fill: 'purple', size: 90 }))
    }
  ],
  levels: [
    { title: 'Name the shape', gen: name2D },
    { title: 'Sides and corners', gen: sidesCorners },
    { title: 'Which has 5 sides?', gen: whichHasN },
    { title: 'Name the 3D object', gen: name3D },
    { title: 'Faces and corners', gen: facesCorners },
    { title: 'Roll, stack, slide', gen: rollStack },
    { title: 'Add up the sides', gen: totalSides },
    { title: 'Hidden shapes', gen: countInPicture },
    { title: 'Faces of objects', gen: faceShapes },
    { title: 'Shape riddles', gen: riddles }
  ]
};
