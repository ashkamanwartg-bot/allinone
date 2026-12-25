# Topic Chapter Contract (STARLAB YR·1)

Each chapter is one ES module at `js/topics/<id>.js` with a **default export**:

```js
import { rand, pick, shuffle, sample, numberOptions, textOptions, money, digital, timeWords, addMinutes, DAYS, MONTHS, NAMES, EMOJI } from '../util.js';
import * as V from '../visuals.js';

export default {
  id: 'counting',                 // must equal the file name
  title: 'Counting & Sequences',  // short, big-font friendly
  strand: 'number',               // 'number' | 'measurement' | 'space' | 'statistics' | 'problem'
  icon: '🔢',
  blurb: 'Count, skip count and find missing numbers up to 120.',  // 1 short sentence
  learn: [                        // 3 short study cards shown before practice
    { title: 'Counting on', text: 'Start at the bigger number and count on.', visual: V.numberLine({...}) },
  ],
  levels: [                       // EXACTLY 10 levels, getting harder
    { title: 'Count to 20', gen: () => ({ /* question */ }) },
    ...
  ]
};
```

Levels 1–3 are ★★★ (warm-up extension), 4–7 ★★★★ (advanced), 8–10 ★★★★★ (most advanced).
A level session asks 8 questions drawn by calling `gen()` repeatedly (duplicates are skipped), so each
`gen()` must produce **at least 12 different questions** and should mix 2–3 input kinds where sensible.

## Question object

```js
{
  prompt: 'How many apples are there?',  // short; allowed tags: <b>, <span class="hl">
  say: 'optional text for read-aloud if prompt has symbols',
  visual: V.objects(7, '🍎'),             // optional but strongly encouraged
  input: { ... },                          // see kinds below
  hint: 'Socratic clue that does NOT give the answer.',
  explain: 'Worked solution ending with the answer, e.g. 3 tens and 4 ones make <b>34</b>.'
}
```

## Input kinds (all answers must be whole numbers ≥ 0 unless stated)

| kind | shape | student does |
| --- | --- | --- |
| `number` | `{ kind:'number', answer: 34, prefix?:'$', suffix?:'c' }` | types on big keypad |
| `choice` | `{ kind:'choice', options:[{label, value}], answer: value, columns?: 2/3/4 }` | taps one big tile (2–6 options, unique values; labels may be HTML/SVG) |
| `blanks` | `{ kind:'blanks', parts:[5, 10, null, 20, null], answers:[15, 25] }` | fills each `null` box (strings allowed in parts, e.g. `['47','=','40','+',null]`) |
| `order` | `{ kind:'order', items:[{label, value}], direction:'asc'/'desc' }` | taps items in order (3–6 items, unique numeric `value`) |
| `tens-ones` | `{ kind:'tens-ones', answer: 47 }` | builds the number with rods/cubes (answer 1–120) |
| `coins` | `{ kind:'coins', target: 85, coins:[5,10,20,50,100,200], exactCount?: 4 }` | taps Australian coins to make the amount (cents) |
| `clock` | `{ kind:'clock', hour: 3, minute: 30, step: 30 }` | sets the clock (step 60/30/15/5; minute multiple of step) |
| `shade` | `{ kind:'shade', shape:'rect'/'square'/'circle'/'triangle', parts: 4, answer: 1 }` | taps parts to shade exactly `answer` parts |
| `shade` (set) | `{ kind:'shade', shape:'set', parts: 12, answer: 6, emoji:'🍓' }` | taps objects to colour `answer` of them |
| `array` | `{ kind:'array', rows: 3, cols: 4 }` | builds rows × columns (max 6 × 6) |
| `grid` | `{ kind:'grid', cols:5, rows:5, cells:{'A1':'🤖'}, answer:'C4' }` | taps a square (columns A.., rows 1.. from the bottom) |
| `line` | `{ kind:'line', min:0, max:20, step:1, labelEvery:5, answer:13, jumps?:[...] }` | taps a point on the number line |

## Quality bar

- Audience: **above-average Year 1 (age 6–7), Australian Curriculum v9**. Short sentences. Australian spelling and context (colour, metres, koalas, lamingtons, Aussie coins).
- **Original questions only** — inspired by the topic structure of Excel Advanced Skills Year 1, never copied text.
- Every question must be unambiguous and correct. Compute answers in code; never hard-code a wrong one.
- Visual whenever it helps (`js/visuals.js`). Levels genuinely increase in difficulty and reasoning steps.
- `hint` nudges thinking; `explain` shows the worked steps and the answer in `<b>`.
- No `undefined`, `NaN` or `[object Object]` in any string.

Validate with: `node tools/validate.mjs` (or `node tools/validate.mjs counting` for one chapter).
