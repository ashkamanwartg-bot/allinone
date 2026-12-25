import { rand, pick, shuffle, sample, textOptions, ordinal, chance, EMOJI } from '../util.js';
import * as V from '../visuals.js';

const ANIMALS = [
  { e: '🐨', n: 'koala' },
  { e: '🦘', n: 'kangaroo' },
  { e: '🐸', n: 'frog' },
  { e: '🐢', n: 'turtle' },
  { e: '🦆', n: 'duck' },
  { e: '🐶', n: 'dog' },
  { e: '🐱', n: 'cat' },
  { e: '🐝', n: 'bee' }
];

const TOYS = [
  { e: '🧸', n: 'teddy' },
  { e: '🚗', n: 'car' },
  { e: '⚽', n: 'ball' },
  { e: '🎈', n: 'balloon' },
  { e: '🌸', n: 'flower' },
  { e: '⭐', n: 'star' },
  { e: '🐚', n: 'shell' },
  { e: '🧁', n: 'cupcake' },
  { e: '🍎', n: 'apple' }
];

const PLACES = [
  { e: '🏠', n: 'house' },
  { e: '🌳', n: 'tree' },
  { e: '⛺', n: 'tent' },
  { e: '⛲', n: 'fountain' },
  { e: '💎', n: 'treasure' },
  { e: '🚩', n: 'flag' }
];

const COLS = 'ABCDE';
const DIRS = ['N', 'E', 'S', 'W'];
const DIR_WORD = { N: 'North (up ↑)', E: 'East (right →)', S: 'South (down ↓)', W: 'West (left ←)' };
const DIR_SHORT = { N: 'up', E: 'right', S: 'down', W: 'left' };
const DIR_ICON = { N: '⬆️', E: '➡️', S: '⬇️', W: '⬅️' };
const DELTA = { N: [0, 1], E: [1, 0], S: [0, -1], W: [-1, 0] };

const mix = (...gens) => () => pick(gens)();
const coord = (c, r) => `${COLS[c]}${r}`;

export default {
  id: 'position',
  title: 'Position & Direction',
  strand: 'space',
  icon: '🧭',
  blurb: 'Use left, right, grids, quarter turns and step-by-step paths.',
  learn: [
    {
      title: 'Left, right & between',
      text: 'Left is the side where your L-hand makes a real letter L. Between sits in the middle of two things.',
      visual: V.lineup(['🐨', '🐸', '🐢'], { labels: ['left', 'between', 'right'] })
    },
    {
      title: 'Reading a grid',
      text: 'Read the letter across the bottom first, then the number up the side. The house is at C4.',
      visual: V.grid({ cols: 5, rows: 5, cells: { C4: '🏠' }, highlight: ['C4'] })
    },
    {
      title: 'Quarter turns',
      text: 'Clockwise turns the same way as clock hands (↻). A quarter turn changes up ↑ into right →.',
      visual: V.row(V.arrow('N', { size: 80 }), V.bigText('↻'), V.arrow('E', { size: 80 }))
    }
  ],
  levels: [
    /* 1 — Left, right, between & ordinals in a line-up */
    {
      title: 'Left, Right & Between',
      gen: mix(
        () => {
          const line = sample(ANIMALS, 5);
          const dir = chance() ? 'left' : 'right';
          const idx = dir === 'left' ? rand(1, 4) : rand(0, 3);
          const ans = dir === 'left' ? line[idx - 1] : line[idx + 1];
          const opts = sample(line.filter((x) => x !== ans), 3);
          return {
            prompt: `Who is immediately to the <b>${dir}</b> of the ${line[idx].e} ${line[idx].n}?`,
            visual: V.lineup(line.map((x) => x.e)),
            input: {
              kind: 'choice',
              options: shuffle([ans, ...opts]).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: ans.n,
              columns: 2
            },
            hint: `Find the ${line[idx].n}, then look one step to the ${dir}.`,
            explain: `Next to the ${line[idx].n} on the ${dir} is the <b>${ans.e} ${ans.n}</b>.`
          };
        },
        () => {
          const line = sample(ANIMALS, 5);
          const mid = rand(1, 3);
          const ans = line[mid];
          const [left, right] = chance() ? [line[mid - 1], line[mid + 1]] : [line[mid + 1], line[mid - 1]];
          const opts = sample(line.filter((x) => x !== ans), 3);
          return {
            prompt: `Who is <b>between</b> the ${left.e} ${left.n} and the ${right.e} ${right.n}?`,
            visual: V.lineup(line.map((x) => x.e)),
            input: {
              kind: 'choice',
              options: shuffle([ans, ...opts]).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: ans.n,
              columns: 2
            },
            hint: 'Look right in the middle of those two animals.',
            explain: `Sitting between the ${left.n} and the ${right.n} is the <b>${ans.e} ${ans.n}</b>.`
          };
        },
        () => {
          const line = sample(ANIMALS, 6);
          const fromRight = chance();
          const pos = rand(1, 6);
          const ans = fromRight ? line[6 - pos] : line[pos - 1];
          const opts = sample(line.filter((x) => x !== ans), 3);
          return {
            prompt: `Starting from the <b>${fromRight ? 'right' : 'left'}</b>, which animal is <b>${ordinal(pos)}</b>?`,
            visual: V.lineup(line.map((x) => x.e)),
            input: {
              kind: 'choice',
              options: shuffle([ans, ...opts]).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: ans.n,
              columns: 2
            },
            hint: `Start at the ${fromRight ? 'right-hand' : 'left-hand'} end and count 1st, 2nd, 3rd...`,
            explain: `Counting from the ${fromRight ? 'right' : 'left'}, the ${ordinal(pos)} animal is the <b>${ans.e} ${ans.n}</b>.`
          };
        }
      )
    },

    /* 2 — Shelves: above, below, top, middle, bottom */
    {
      title: 'Above, Below & Shelves',
      gen: mix(
        () => {
          const picked = sample(TOYS, 9);
          const rows = [picked.slice(0, 3), picked.slice(3, 6), picked.slice(6, 9)];
          const askAbove = chance();
          const r = askAbove ? rand(1, 2) : rand(0, 1);
          const c = rand(0, 2);
          const ref = rows[r][c];
          const ans = rows[askAbove ? r - 1 : r + 1][c];
          const others = sample(picked.filter((x) => x !== ans), 3);
          return {
            prompt: `What is directly <b>${askAbove ? 'above' : 'below'}</b> the ${ref.e} ${ref.n}?`,
            visual: V.shelf(rows.map((row) => row.map((x) => x.e))),
            input: {
              kind: 'choice',
              options: shuffle([ans, ...others]).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: ans.n,
              columns: 2
            },
            hint: `Find the ${ref.n}, then look straight ${askAbove ? 'up one shelf' : 'down one shelf'}.`,
            explain: `Directly ${askAbove ? 'above' : 'below'} the ${ref.n} is the <b>${ans.e} ${ans.n}</b>.`
          };
        },
        () => {
          const picked = sample(TOYS, 9);
          const rows = [picked.slice(0, 3), picked.slice(3, 6), picked.slice(6, 9)];
          const shelfNames = ['top', 'middle', 'bottom'];
          const colNames = ['on the left', 'in the middle', 'on the right'];
          const r = rand(0, 2);
          const c = rand(0, 2);
          const ans = rows[r][c];
          const others = sample(picked.filter((x) => x !== ans), 3);
          return {
            prompt: `Which toy is on the <b>${shelfNames[r]} shelf</b>, <b>${colNames[c]}</b>?`,
            visual: V.shelf(rows.map((row) => row.map((x) => x.e))),
            input: {
              kind: 'choice',
              options: shuffle([ans, ...others]).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: ans.n,
              columns: 2
            },
            hint: `First find the ${shelfNames[r]} shelf, then look ${colNames[c]}.`,
            explain: `On the ${shelfNames[r]} shelf ${colNames[c]} is the <b>${ans.e} ${ans.n}</b>.`
          };
        }
      )
    },

    /* 3 — Read a grid map */
    {
      title: 'Read a Grid Map',
      gen: mix(
        () => {
          const spots = sample(['A1', 'A4', 'B2', 'B5', 'C1', 'C3', 'D2', 'D5', 'E1', 'E4'], 4);
          const items = sample(PLACES, 4);
          const cells = Object.fromEntries(spots.map((s, i) => [s, items[i].e]));
          const pickIdx = rand(0, 3);
          return {
            prompt: `Which square has the <b>${items[pickIdx].e} ${items[pickIdx].n}</b>?`,
            visual: V.grid({ cols: 5, rows: 5, cells }),
            input: { kind: 'choice', options: textOptions(spots[pickIdx], ['A2', 'B3', 'C4', 'D1', 'E5', ...spots]), answer: spots[pickIdx] },
            hint: 'Read the letter along the bottom first, then the row number up the left side.',
            explain: `Column ${spots[pickIdx][0]}, row ${spots[pickIdx][1]} gives square <b>${spots[pickIdx]}</b>.`
          };
        },
        () => {
          const spots = sample(['A2', 'A5', 'B1', 'B4', 'C2', 'C5', 'D3', 'E2', 'E5'], 4);
          const items = sample(PLACES, 4);
          const cells = Object.fromEntries(spots.map((s, i) => [s, items[i].e]));
          const pickIdx = rand(0, 3);
          return {
            prompt: `What is at grid square <b>${spots[pickIdx]}</b>?`,
            visual: V.grid({ cols: 5, rows: 5, cells }),
            input: {
              kind: 'choice',
              options: shuffle(items).map((x) => ({ label: `${x.e} ${x.n}`, value: x.n })),
              answer: items[pickIdx].n,
              columns: 2
            },
            hint: `Go across to column ${spots[pickIdx][0]}, then go up to row ${spots[pickIdx][1]}.`,
            explain: `At ${spots[pickIdx]} sits the <b>${items[pickIdx].e} ${items[pickIdx].n}</b>.`
          };
        }
      )
    },

    /* 4 — Tap the grid square */
    {
      title: 'Tap the Grid Square',
      gen: mix(
        () => {
          const c = rand(0, 4);
          const r = rand(1, 5);
          const id = coord(c, r);
          return {
            prompt: `Tap square <b>${id}</b> on the map.`,
            input: { kind: 'grid', cols: 5, rows: 5, cells: {}, answer: id },
            hint: `Find letter ${COLS[c]} at the bottom and go up to row ${r}.`,
            explain: `Column ${COLS[c]} and row ${r} meet at <b>${id}</b>.`
          };
        },
        () => {
          const c = rand(1, 3);
          const r = rand(2, 4);
          const place = pick(PLACES);
          const dir = pick(['N', 'E', 'S', 'W']);
          const [dc, dr] = DELTA[dir];
          const startId = coord(c, r);
          const ansId = coord(c + dc, r + dr);
          return {
            prompt: `Tap the square <b>1 step ${DIR_SHORT[dir]}</b> from the ${place.e} ${place.n}.`,
            input: { kind: 'grid', cols: 5, rows: 5, cells: { [startId]: place.e }, answer: ansId },
            hint: `Start on the ${place.n} at ${startId} and move 1 square ${DIR_SHORT[dir]}.`,
            explain: `1 square ${DIR_SHORT[dir]} from ${startId} is <b>${ansId}</b>.`
          };
        }
      )
    },

    /* 5 — Follow moves on a grid */
    {
      title: 'Follow Grid Moves',
      gen: mix(
        () => {
          const sc = rand(0, 4);
          const sr = rand(1, 5);
          let ec = sc;
          let er = sr;
          while (ec === sc) ec = rand(0, 4);
          while (er === sr) er = rand(1, 5);
          const dx = ec - sc;
          const dy = er - sr;
          const step1 = `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}`;
          const step2 = `${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}`;
          const startId = coord(sc, sr);
          const ansId = coord(ec, er);
          return {
            prompt: `Start on 🤖 at <b>${startId}</b>. Move <b>${step1}</b>, then <b>${step2}</b>. Tap where you land!`,
            input: { kind: 'grid', cols: 5, rows: 5, cells: { [startId]: '🤖' }, answer: ansId },
            hint: `Count ${step1} from ${startId} (to ${coord(ec, sr)}), then count ${step2}.`,
            explain: `From ${startId}, moving ${step1} reaches ${coord(ec, sr)}, then ${step2} lands on <b>${ansId}</b>.`
          };
        },
        () => {
          const sc = rand(0, 3);
          const sr = rand(1, 4);
          const ec = rand(sc + 1, 4);
          const er = rand(sr + 1, 5);
          const totalSteps = (ec - sc) + (er - sr);
          const startId = coord(sc, sr);
          const endId = coord(ec, er);
          return {
            prompt: `Moving only up or right along squares, how many steps is the shortest walk from 🤖 (<b>${startId}</b>) to 🏠 (<b>${endId}</b>)?`,
            visual: V.grid({ cols: 5, rows: 5, cells: { [startId]: '🤖', [endId]: '🏠' } }),
            input: { kind: 'number', answer: totalSteps },
            hint: 'Count how many squares right, then add how many squares up.',
            explain: `${ec - sc} right + ${er - sr} up = <b>${totalSteps}</b> steps.`
          };
        }
      )
    },

    /* 6 — Quarter turns */
    {
      title: 'Quarter Turns',
      gen: mix(
        () => {
          const startIdx = rand(0, 3);
          const cw = chance();
          const endIdx = (startIdx + (cw ? 1 : 3)) % 4;
          const startDir = DIRS[startIdx];
          const endDir = DIRS[endIdx];
          return {
            prompt: `Turn this arrow a <b>quarter turn ${cw ? 'clockwise ↻' : 'anticlockwise ↺'}</b>. Which way will it point?`,
            visual: V.arrow(startDir, { size: 120 }),
            input: {
              kind: 'choice',
              options: DIRS.map((d) => ({ label: V.arrow(d, { size: 80 }), value: d })),
              answer: endDir,
              columns: 4
            },
            hint: cw
              ? 'Clockwise goes the way clock hands move: top → right → bottom → left.'
              : 'Anticlockwise goes backwards around a clock: top → left → bottom → right.',
            explain: `A quarter turn ${cw ? 'clockwise' : 'anticlockwise'} from ${DIR_WORD[startDir]} points <b>${DIR_WORD[endDir]}</b>.`
          };
        },
        () => {
          const startIdx = rand(0, 3);
          const cw = chance();
          const endIdx = (startIdx + (cw ? 1 : 3)) % 4;
          return {
            prompt: `You face <b>${DIR_WORD[DIRS[startIdx]]}</b> and make a <b>quarter turn ${cw ? 'right (clockwise)' : 'left (anticlockwise)'}</b>. Which direction do you face now?`,
            visual: V.arrow(DIRS[startIdx], { size: 110 }),
            input: {
              kind: 'choice',
              options: DIRS.map((d) => ({ label: DIR_WORD[d], value: d })),
              answer: DIRS[endIdx],
              columns: 2
            },
            hint: 'Picture a compass: North is up, East is right, South is down, West is left.',
            explain: `Turning a quarter turn ${cw ? 'clockwise' : 'anticlockwise'} from ${DIR_WORD[DIRS[startIdx]]} faces <b>${DIR_WORD[DIRS[endIdx]]}</b>.`
          };
        }
      )
    },

    /* 7 — Half, three-quarter & full turns */
    {
      title: 'Half & Three-Quarter Turns',
      gen: mix(
        () => {
          const startIdx = rand(0, 3);
          const quarters = pick([2, 3, 4]);
          const cw = chance();
          const endIdx = (startIdx + (cw ? quarters : 4 - (quarters % 4))) % 4;
          const turnName = quarters === 2 ? 'half turn' : quarters === 3 ? `three-quarter turn ${cw ? 'clockwise ↻' : 'anticlockwise ↺'}` : 'full turn';
          return {
            prompt: `Turn the arrow a <b>${turnName}</b>. Which way does it point?`,
            visual: V.arrow(DIRS[startIdx], { size: 120 }),
            input: {
              kind: 'choice',
              options: DIRS.map((d) => ({ label: V.arrow(d, { size: 80 }), value: d })),
              answer: DIRS[endIdx],
              columns: 4
            },
            hint: quarters === 2
              ? 'A half turn flips the arrow to the opposite direction!'
              : quarters === 4
                ? 'A full turn spins all the way back to where it started!'
                : 'Count 3 quarter-turn steps around the clock.',
            explain: `After a ${turnName} from ${DIR_WORD[DIRS[startIdx]]}, the arrow points <b>${DIR_WORD[DIRS[endIdx]]}</b>.`
          };
        },
        () => {
          const startIdx = rand(0, 3);
          const steps = pick([1, 2, 3]);
          const endIdx = (startIdx + steps) % 4;
          return {
            prompt: `How many <b>quarter turns clockwise ↻</b> turn the first arrow into the second arrow?`,
            visual: V.row(V.arrow(DIRS[startIdx], { size: 105 }), V.bigText('➜'), V.arrow(DIRS[endIdx], { size: 105 })),
            input: { kind: 'number', answer: steps },
            hint: 'Count each 90° corner turn clockwise (top → right → bottom → left).',
            explain: `Turning clockwise from ${DIR_WORD[DIRS[startIdx]]} to ${DIR_WORD[DIRS[endIdx]]} takes <b>${steps}</b> quarter turn${steps > 1 ? 's' : ''}.`
          };
        }
      )
    },

    /* 8 — Robot turns & steps on a grid */
    {
      title: 'Robot Turns & Steps',
      gen: () => {
        const sc = rand(1, 3);
        const sr = rand(2, 4);
        const d0 = rand(0, 3);
        const f1 = 1;
        const c1 = sc + DELTA[DIRS[d0]][0] * f1;
        const r1 = sr + DELTA[DIRS[d0]][1] * f1;
        const cw = chance();
        const d1 = (d0 + (cw ? 1 : 3)) % 4;
        const maxF2 = DIRS[d1] === 'E' ? 4 - c1 : DIRS[d1] === 'W' ? c1 : DIRS[d1] === 'N' ? 5 - r1 : r1 - 1;
        const f2 = Math.max(1, Math.min(2, maxF2));
        const ec = c1 + DELTA[DIRS[d1]][0] * f2;
        const er = r1 + DELTA[DIRS[d1]][1] * f2;
        const startId = coord(sc, sr);
        const ansId = coord(ec, er);
        return {
          prompt: `Rover starts on <b>${startId}</b> facing <b>${DIR_WORD[DIRS[d0]]}</b>. Move <b>forward ${f1}</b>, make a <b>quarter turn ${cw ? 'right (↻)' : 'left (↺)'}</b>, then move <b>forward ${f2}</b>. Tap where Rover stops!`,
          input: { kind: 'grid', cols: 5, rows: 5, cells: { [startId]: DIR_ICON[DIRS[d0]] }, answer: ansId },
          hint: `First move 1 step ${DIR_SHORT[DIRS[d0]]} to ${coord(c1, r1)}. After turning ${cw ? 'clockwise' : 'anticlockwise'}, Rover faces ${DIR_SHORT[DIRS[d1]]}!`,
          explain: `${startId} → forward ${f1} to ${coord(c1, r1)} → turn to face ${DIR_WORD[DIRS[d1]]} → forward ${f2} to <b>${ansId}</b>.`
        };
      }
    },

    /* 9 — Multi-step island paths */
    {
      title: 'Three-Step Treasure Paths',
      gen: mix(
        () => {
          // B2 facing N -> fwd (1..2) -> turn right -> fwd (1..3) -> turn right -> fwd (1..2)
          const sc = rand(0, 1);
          const sr = rand(1, 2);
          const s1 = rand(2, 3);
          const s2 = rand(2, 3);
          const s3 = rand(1, 2);
          const c1 = sc;
          const r1 = sr + s1;
          const c2 = c1 + s2;
          const r2 = r1;
          const ec = c2;
          const er = r2 - s3;
          const startId = coord(sc, sr);
          const ansId = coord(ec, er);
          return {
            prompt: `From <b>${startId}</b> facing <b>North ↑</b>: go <b>forward ${s1}</b>, quarter-turn <b>right ↻</b>, go <b>forward ${s2}</b>, quarter-turn <b>right ↻</b>, go <b>forward ${s3}</b>. Tap the treasure square!`,
            input: { kind: 'grid', cols: 5, rows: 5, cells: { [startId]: '🤖' }, answer: ansId },
            hint: `Step 1 goes up to ${coord(c1, r1)}. Turning right faces East (→) to ${coord(c2, r2)}. Turning right again faces South (↓)!`,
            explain: `${startId} → ${coord(c1, r1)} → ${coord(c2, r2)} → South ${s3} lands on <b>${ansId}</b>.`
          };
        },
        () => {
          // Shortest path around a volcano blocking the direct corner
          const startId = 'A1';
          const endId = pick(['C3', 'D3', 'C4', 'D4', 'E3']);
          const ec = COLS.indexOf(endId[0]);
          const er = Number(endId[1]);
          const steps = ec + (er - 1);
          return {
            prompt: `Moving 1 square at a time (up or right, never diagonally), what is the fewest steps from ⛵ (<b>A1</b>) to 💎 (<b>${endId}</b>), going around the 🌋 volcano at B2?`,
            visual: V.grid({ cols: 5, rows: 5, cells: { A1: '⛵', B2: '🌋', [endId]: '💎' } }),
            input: { kind: 'choice', options: [steps, steps + 1, steps + 2, steps - 1].filter((v) => v > 0).map((v) => ({ label: `${v} steps`, value: v })), answer: steps, columns: 2 },
            hint: 'You can go along the bottom edge first and then straight up — you still never need to go backwards!',
            explain: `Going ${ec} squares right along row 1 and ${er - 1} squares up avoids B2 cleanly in ${ec} + ${er - 1} = <b>${steps} steps</b>.`
          };
        }
      )
    },

    /* 10 — Work backwards on a map */
    {
      title: 'Work Backwards on the Map',
      gen: mix(
        () => {
          const sc = rand(0, 4);
          const sr = rand(1, 5);
          let ec = sc;
          let er = sr;
          while (ec === sc) ec = rand(0, 4);
          while (er === sr) er = rand(1, 5);
          const dx = ec - sc;
          const dy = er - sr;
          const move1 = `${Math.abs(dx)} ${dx > 0 ? 'East (right)' : 'West (left)'}`;
          const move2 = `${Math.abs(dy)} ${dy > 0 ? 'North (up)' : 'South (down)'}`;
          const startId = coord(sc, sr);
          const endId = coord(ec, er);
          return {
            prompt: `Pip walked <b>${move1}</b> and <b>${move2}</b> and finished at 🚩 <b>${endId}</b>. Tap the square where Pip <b>started</b>!`,
            input: { kind: 'grid', cols: 5, rows: 5, cells: { [endId]: '🚩' }, answer: startId },
            hint: `Reverse both moves from ${endId}: go ${Math.abs(dy)} ${dy > 0 ? 'down' : 'up'} and ${Math.abs(dx)} ${dx > 0 ? 'left' : 'right'}!`,
            explain: `Undoing the walk from ${endId} (${Math.abs(dx)} ${dx > 0 ? 'left' : 'right'} and ${Math.abs(dy)} ${dy > 0 ? 'down' : 'up'}) leads back to <b>${startId}</b>.`
          };
        },
        () => {
          const d0 = rand(0, 3);
          const q1 = pick([1, 2]); // quarter turns cw
          const q2 = 1; // quarter turn ccw
          const endIdx = (d0 + q1 + 3 * q2) % 4;
          return {
            prompt: `Rover made <b>${q1 === 1 ? 'a quarter turn' : 'a half turn'} clockwise ↻</b>, then <b>a quarter turn anticlockwise ↺</b>, and ended up facing <b>${DIR_WORD[DIRS[endIdx]]}</b>. Which way was Rover facing at the <b>start</b>?`,
            visual: V.arrow(DIRS[endIdx], { size: 115 }),
            input: {
              kind: 'choice',
              options: DIRS.map((d) => ({ label: DIR_WORD[d], value: d })),
              answer: DIRS[d0],
              columns: 2
            },
            hint: 'Undo the last turn first (turn clockwise ↻), then undo the first turn!',
            explain: `Working backwards from ${DIR_WORD[DIRS[endIdx]]} shows Rover started facing <b>${DIR_WORD[DIRS[d0]]}</b>.`
          };
        }
      )
    }
  ]
};
