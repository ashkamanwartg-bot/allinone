import { rand, pick, shuffle, sample, chance, numberOptions, textOptions, digital, timeWords, addMinutes, ordinal, DAYS, MONTHS, NAMES } from '../util.js';
import * as V from '../visuals.js';

/* ---------- helpers ---------- */

const next = (h) => (h % 12) + 1;
const prev = (h) => ((h + 10) % 12) + 1;
const small = (h, m) => V.clock(h, m, { size: 130 });
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

function choice(pairs, answer, mix = true) {
  const options = pairs.map(([label, value]) => ({ label, value }));
  return { kind: 'choice', options: mix ? shuffle(options) : options, answer };
}

/** Choice of clocks: first entry is the correct time. Duplicate times are dropped. */
function clockChoice(list) {
  const seen = new Set();
  const pairs = [];
  list.forEach(([h, m]) => {
    const k = digital(h, m);
    if (!seen.has(k)) {
      seen.add(k);
      pairs.push([small(h, m), k]);
    }
  });
  return choice(pairs, digital(list[0][0], list[0][1]));
}

const labelled = (h, m, text) => `<div style="display:inline-flex;flex-direction:column;align-items:center">${V.clock(h, m, { size: 150 })}${V.caption(text)}</div>`;

const ROUTINE = [
  { e: '🥣', text: 'Breakfast is at', h: 7 },
  { e: '🏫', text: 'School starts at', h: 9 },
  { e: '🥪', text: 'Lunch is at', h: 12 },
  { e: '🎒', text: 'School ends at', h: 3 },
  { e: '⚽', text: 'Soccer starts at', h: 4 },
  { e: '🍝', text: 'Dinner is at', h: 6 },
  { e: '🛁', text: 'Bath time is at', h: 7 },
  { e: '🛏️', text: 'Bedtime is at', h: 8 },
  { e: '🏊', text: 'Swimming is at', h: 10 },
  { e: '🎨', text: 'Art class is at', h: 2 },
  { e: '🐨', text: 'The zoo opens at', h: 9 },
  { e: '🎂', text: 'The party starts at', h: 1 },
  { e: '📚', text: 'Library time is at', h: 11 },
  { e: '🎬', text: 'The movie starts at', h: 5 }
];

const SEASON = {
  summer: ['December', 'January', 'February'],
  autumn: ['March', 'April', 'May'],
  winter: ['June', 'July', 'August'],
  spring: ['September', 'October', 'November']
};
const SEASON_EMOJI = { summer: '☀️', autumn: '🍂', winter: '❄️', spring: '🌸' };
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/* ---------- level generators ---------- */

// L1 read o'clock
function readOclock() {
  const h = rand(1, 12);
  const r = Math.random();
  if (r < 0.45) {
    return {
      prompt: 'What time is it?',
      visual: V.clock(h, 0),
      input: { kind: 'choice', options: textOptions(`${h} o'clock`, [next(h), prev(h), 12, 6, (h + 5) % 12 + 1].map((x) => `${x} o'clock`)), answer: `${h} o'clock` },
      hint: 'The long hand points to 12. Where does the short hand point?',
      explain: `The long hand is on 12 and the short hand is on ${h}. It is <b>${h} o'clock</b>.`
    };
  }
  if (r < 0.75) {
    return {
      prompt: 'The long hand is on 12. What number is the <b>short hand</b> on?',
      visual: V.clock(h, 0),
      input: { kind: 'number', answer: h },
      hint: 'The short hand is the hour hand. Follow it to the number.',
      explain: `The short hand points to ${h}, so it is ${h} o'clock. The answer is <b>${h}</b>.`
    };
  }
  return {
    prompt: 'Which digital clock shows the same time?',
    visual: V.clock(h, 0),
    input: { kind: 'choice', options: textOptions(digital(h, 0), [digital(next(h), 0), digital(prev(h), 0), digital(12, h * 5 % 60), digital(h, 30)]), answer: digital(h, 0) },
    hint: "At o'clock, a digital clock shows the hour, then :00.",
    explain: `It is ${h} o'clock. On a digital clock that is <b>${digital(h, 0)}</b>.`
  };
}

// L2 set o'clock
function setOclock() {
  if (chance(0.7)) {
    if (chance()) {
      const t = pick(ROUTINE);
      return {
        prompt: `${t.text} <b>${t.h} o'clock</b>. Show it on the clock.`,
        visual: V.bigText(t.e),
        input: { kind: 'clock', hour: t.h, minute: 0, step: 60 },
        hint: "For o'clock, the long hand goes on 12. Where does the short hand go?",
        explain: `Long hand on 12, short hand on ${t.h}. That shows <b>${t.h} o'clock</b>.`
      };
    }
    const h = rand(1, 12);
    return {
      prompt: `Make the clock show <b>${digital(h, 0)}</b>.`,
      visual: V.digitalClock(h, 0),
      input: { kind: 'clock', hour: h, minute: 0, step: 60 },
      hint: ':00 means o\'clock. Which number is before the two dots?',
      explain: `${digital(h, 0)} is ${h} o'clock: long hand on 12, short hand on <b>${h}</b>.`
    };
  }
  const h = rand(1, 11);
  return {
    prompt: `Which clock shows <b>${h} o'clock</b>?`,
    input: clockChoice([[h, 0], [12, h * 5], [next(h), 0]]),
    hint: 'Check which hand is long and which is short. The long hand should point to 12.',
    explain: `At ${h} o'clock the long hand is on 12 and the short hand is on ${h}. <b>That is the clock showing ${digital(h, 0)}.</b>`
  };
}

// L3 read half past
function readHalfPast() {
  const h = rand(1, 12);
  const r = Math.random();
  const hint = 'The long hand on 6 means half past. Which number has the short hand just gone past?';
  if (r < 0.45) {
    const ans = `half past ${h}`;
    return {
      prompt: 'What time is it?',
      visual: V.clock(h, 30),
      input: { kind: 'choice', options: textOptions(ans, [`half past ${next(h)}`, `${h} o'clock`, `half past ${prev(h)}`, `${next(h)} o'clock`]), answer: ans },
      hint,
      explain: `The long hand is on 6 and the short hand is halfway between ${h} and ${next(h)}. It is <b>${ans}</b>.`
    };
  }
  if (r < 0.75) {
    return {
      prompt: 'Which digital time matches?',
      visual: V.clock(h, 30),
      input: { kind: 'choice', options: textOptions(digital(h, 30), [digital(next(h), 30), digital(h, 0), digital(6, h * 5 % 60), digital(prev(h), 30)]), answer: digital(h, 30) },
      hint,
      explain: `It is half past ${h}. Half past means 30 minutes, so it shows <b>${digital(h, 30)}</b>.`
    };
  }
  return {
    prompt: 'The short hand has gone past which number? Which number is it heading to?',
    visual: V.clock(h, 30),
    input: { kind: 'blanks', parts: ['past', null, ', heading to', null], answers: [h, next(h)] },
    hint: 'Find the short hand. Look at the numbers on each side of it.',
    explain: `The short hand is past <b>${h}</b> and heading to <b>${next(h)}</b>, so it is half past ${h}.`
  };
}

// L4 set half past
function setHalfPast() {
  const h = rand(1, 12);
  const m = chance(0.75) ? 30 : 0;
  const r = Math.random();
  if (r < 0.4) {
    return {
      prompt: `Show <b>${timeWords(h, m)}</b>.`,
      visual: V.bigText(m ? '🕧' : '🕛'),
      input: { kind: 'clock', hour: h, minute: m, step: 30 },
      hint: m ? 'Half past: the long hand goes to 6. Where does the short hand sit?' : "O'clock: the long hand goes to 12.",
      explain: m
        ? `Long hand on 6, short hand halfway between ${h} and ${next(h)}. That is <b>half past ${h}</b>.`
        : `Long hand on 12, short hand on ${h}. That is <b>${h} o'clock</b>.`
    };
  }
  if (r < 0.7) {
    return {
      prompt: `Make the clock show <b>${digital(h, m)}</b>.`,
      visual: V.digitalClock(h, m),
      input: { kind: 'clock', hour: h, minute: m, step: 30 },
      hint: ':30 means half past. :00 means o\'clock.',
      explain: `${digital(h, m)} is ${timeWords(h, m)}, so the clock shows <b>${timeWords(h, m)}</b>.`
    };
  }
  return {
    prompt: `Which clock shows <b>half past ${h}</b>?`,
    input: clockChoice([[h, 30], [prev(h), 30], [6, h * 5 % 60 || 0]].filter(([, mm]) => mm % 5 === 0)),
    hint: 'At half past, the short hand is just past the hour, and the long hand is on 6.',
    explain: `Half past ${h}: the long hand is on 6 and the short hand is between ${h} and ${next(h)}. <b>That is the clock showing ${digital(h, 30)}.</b>`
  };
}

// L5 days of the week
function daysOfWeek() {
  const r = Math.random();
  if (r < 0.3) {
    const len = rand(4, 5);
    const s = rand(0, 7 - len);
    const days = DAYS.slice(s, s + len);
    return {
      prompt: 'Put the days in order.',
      visual: V.bigText('📅'),
      input: { kind: 'order', items: shuffle(days.map((d, i) => ({ label: d, value: s + i }))), direction: 'asc' },
      hint: 'Say the days of the week out loud, starting with Monday.',
      explain: `The order is <b>${days.join(', ')}</b>.`
    };
  }
  if (r < 0.8) {
    const t = rand(0, 6);
    const shifts = [
      { d: 1, q: 'What day comes <b>after</b>' },
      { d: -1, q: 'What day comes <b>before</b>' },
      { d: 2, q: 'What day is it <b>2 days after</b>' },
      { d: -2, q: 'What day was it <b>2 days before</b>' }
    ];
    const sh = pick(shifts);
    const ans = DAYS[(t + sh.d + 7) % 7];
    const distract = [DAYS[(t - sh.d + 14) % 7], DAYS[(t + sh.d * 2 + 14) % 7], DAYS[t], DAYS[(t + 3) % 7]];
    return {
      prompt: `${sh.q} ${DAYS[t]}?`,
      visual: V.bigText(`📅 ${DAYS[t]}`),
      input: { kind: 'choice', options: textOptions(ans, distract), answer: ans },
      hint: `Say the days in order from ${DAYS[t]}. Remember Sunday is followed by Monday.`,
      explain: `Counting ${sh.d > 0 ? 'on' : 'back'} ${Math.abs(sh.d)} from ${DAYS[t]} gives <b>${ans}</b>.`
    };
  }
  const facts = [
    { q: 'How many days are in <b>one week</b>?', a: 7, e: 'Monday to Sunday is 7 days.' },
    { q: 'How many <b>weekend</b> days are there?', a: 2, e: 'Saturday and Sunday make 2 weekend days.' },
    { q: 'How many <b>school days</b> are in a week?', a: 5, e: 'Monday, Tuesday, Wednesday, Thursday and Friday make 5 school days.' },
    { q: 'How many days are in <b>two weeks</b>?', a: 14, e: '7 + 7 = 14 days.' }
  ];
  const f = pick(facts);
  return {
    prompt: f.q,
    visual: V.table(DAYS.map((d) => d.slice(0, 3)), [['🏫', '🏫', '🏫', '🏫', '🏫', '🏡', '🏡']]),
    input: { kind: 'number', answer: f.a },
    hint: 'Look at the week chart and count.',
    explain: `${f.e} The answer is <b>${f.a}</b>.`
  };
}

// L6 months of the year
function monthsOfYear() {
  const r = Math.random();
  if (r < 0.25) {
    const s = rand(0, 8);
    const ms = MONTHS.slice(s, s + 4);
    return {
      prompt: 'Put the months in order.',
      visual: V.bigText('🗓️'),
      input: { kind: 'order', items: shuffle(ms.map((m, i) => ({ label: m, value: s + i }))), direction: 'asc' },
      hint: 'Say the months of the year starting from January.',
      explain: `The order is <b>${ms.join(', ')}</b>.`
    };
  }
  if (r < 0.5) {
    const t = rand(0, 11);
    const d = pick([1, -1, 2]);
    const ans = MONTHS[(t + d + 12) % 12];
    const word = d === 1 ? 'comes <b>after</b>' : d === -1 ? 'comes <b>before</b>' : 'is <b>2 months after</b>';
    return {
      prompt: `What month ${word} ${MONTHS[t]}?`,
      visual: V.bigText(`🗓️ ${MONTHS[t]}`),
      input: { kind: 'choice', options: textOptions(ans, [MONTHS[(t - d + 12) % 12], MONTHS[t], MONTHS[(t + 3) % 12], MONTHS[(t + d * 2 + 24) % 12]]), answer: ans },
      hint: `Say the months in order from ${MONTHS[t]}. After December comes January.`,
      explain: `Counting ${d > 0 ? 'on' : 'back'} ${Math.abs(d)} from ${MONTHS[t]} gives <b>${ans}</b>.`
    };
  }
  if (r < 0.75) {
    const i = rand(0, 11);
    if (chance()) {
      return {
        prompt: `Which month is the <b>${ordinal(i + 1)}</b> month of the year?`,
        visual: V.bigText('🗓️'),
        input: { kind: 'choice', options: textOptions(MONTHS[i], [MONTHS[(i + 1) % 12], MONTHS[(i + 11) % 12], MONTHS[(i + 6) % 12]]), answer: MONTHS[i] },
        hint: 'Start at January as number 1 and count on.',
        explain: `January is 1st, so counting on to ${i + 1} gives <b>${MONTHS[i]}</b>.`
      };
    }
    return {
      prompt: `${MONTHS[i]} is month number…?`,
      say: `${MONTHS[i]} is which month of the year? Type its number.`,
      visual: V.bigText(`🗓️ ${MONTHS[i]}`),
      input: { kind: 'number', answer: i + 1 },
      hint: 'January is month 1. Count on through the months.',
      explain: `January is 1, February is 2 … ${MONTHS[i]} is month <b>${i + 1}</b>.`
    };
  }
  const seasons = Object.keys(SEASON);
  const s = pick(seasons);
  if (chance(0.8)) {
    const ans = pick(SEASON[s]);
    const others = seasons.filter((x) => x !== s).map((x) => pick(SEASON[x]));
    return {
      prompt: `Which month is in <b>${s}</b> in Australia?`,
      visual: V.bigText(SEASON_EMOJI[s]),
      input: { kind: 'choice', options: textOptions(ans, others), answer: ans },
      hint: 'In Australia, summer is at the end and start of the year, and winter is in the middle.',
      explain: `${s[0].toUpperCase() + s.slice(1)} in Australia is ${SEASON[s].join(', ')}. The answer is <b>${ans}</b>.`
    };
  }
  return {
    prompt: 'How many months are in one year?',
    visual: V.bigText('🗓️'),
    input: { kind: 'number', answer: 12 },
    hint: 'Count from January to December.',
    explain: 'January to December is <b>12</b> months.'
  };
}

// L7 1 hour / half an hour later or earlier
function laterEarlier() {
  const h = rand(1, 12);
  const m = pick([0, 30]);
  const step = pick([
    { d: 60, w: '1 hour later' },
    { d: 30, w: 'half an hour later' },
    { d: -60, w: '1 hour earlier' },
    { d: -30, w: 'half an hour earlier' },
    { d: 120, w: '2 hours later' }
  ]);
  const t = addMinutes(h, m, step.d);
  const hint = step.d % 60 === 0
    ? `In ${Math.abs(step.d / 60)} hour${Math.abs(step.d) > 60 ? 's' : ''} the long hand goes all the way round and ends where it started. What happens to the short hand?`
    : 'In half an hour the long hand moves halfway round the clock.';
  const explain = `${timeWords(h, m)} → ${step.w} → <b>${timeWords(t.h, t.m)}</b> (${digital(t.h, t.m)}).`;
  if (chance()) {
    return {
      prompt: `It is ${timeWords(h, m)}. Show the time <b>${step.w}</b>.`,
      visual: V.clock(h, m),
      input: { kind: 'clock', hour: t.h, minute: t.m, step: 30 },
      hint,
      explain
    };
  }
  const cands = [step.d, -step.d, step.d + 30, step.d - 30, step.d + 60].map((d) => addMinutes(h, m, d)).map((x) => digital(x.h, x.m));
  return {
    prompt: `What time is it <b>${step.w}</b>?`,
    visual: V.clock(h, m),
    input: { kind: 'choice', options: textOptions(digital(t.h, t.m), cands.filter((c) => c !== digital(h, m))), answer: digital(t.h, t.m) },
    hint,
    explain
  };
}

// L8 quarter past and quarter to
function quarters() {
  const h = rand(1, 12);
  const m = pick([15, 45]);
  const words = timeWords(h, m);
  const r = Math.random();
  const hint = m === 15
    ? 'Quarter past: the long hand has gone a quarter of the way round, to 3.'
    : 'Quarter to: the long hand is on 9. Only a quarter of the way is left to the next hour.';
  if (r < 0.4) {
    const distract = m === 15
      ? [`quarter to ${h}`, `quarter past ${next(h)}`, `half past ${h}`, `quarter to ${next(h)}`]
      : [`quarter to ${h}`, `quarter past ${h}`, `half past ${h}`, `quarter past ${next(h)}`];
    return {
      prompt: 'What time is it?',
      visual: V.clock(h, m),
      input: { kind: 'choice', options: textOptions(words, distract), answer: words },
      hint,
      explain: `The long hand is on ${m === 15 ? 3 : 9} and the short hand is ${m === 15 ? `just past ${h}` : `nearly at ${next(h)}`}. It is <b>${words}</b>.`
    };
  }
  if (r < 0.75) {
    return {
      prompt: `Show <b>${words}</b>.`,
      visual: V.bigText(m === 15 ? '🕒' : '🕘'),
      input: { kind: 'clock', hour: h, minute: m, step: 15 },
      hint,
      explain: `${words} is ${digital(h, m)}: long hand on ${m === 15 ? 3 : 9}, short hand ${m === 15 ? `just past ${h}` : `close to ${next(h)}`}. <b>${digital(h, m)}</b>.`
    };
  }
  const distract = [digital(next(h), m), digital(h, 60 - m), digital(next(h), 60 - m), digital(h, 30)];
  return {
    prompt: `Which digital time is <b>${words}</b>?`,
    visual: V.bigText('⏰'),
    input: { kind: 'choice', options: textOptions(digital(h, m), distract), answer: digital(h, m) },
    hint: m === 15 ? 'A quarter of an hour is 15 minutes.' : `Quarter to ${next(h)} is 15 minutes before ${next(h)} o'clock. Which hour is it still?`,
    explain: m === 15
      ? `Quarter past ${h} is 15 minutes after ${h} o'clock: <b>${digital(h, m)}</b>.`
      : `Quarter to ${next(h)} is 45 minutes past ${h}: <b>${digital(h, m)}</b>.`
  };
}

// L9 calendar questions
function calendarQs() {
  const mi = rand(0, 11);
  const days = MONTH_DAYS[mi];
  const startDay = rand(0, 6);
  const month = MONTHS[mi];
  const dayOf = (d) => DAYS[(startDay + d - 1) % 7];
  const r = Math.random();
  if (r < 0.25) {
    const d = rand(2, days);
    const ans = dayOf(d);
    const di = DAYS.indexOf(ans);
    return {
      prompt: `What day of the week is <b>${month} ${d}</b>?`,
      visual: V.calendar({ month, startDay, days, highlight: [d] }),
      input: { kind: 'choice', options: textOptions(ans, [DAYS[(di + 1) % 7], DAYS[(di + 6) % 7], DAYS[(di + 3) % 7]]), answer: ans },
      hint: 'Find the date, then look straight up to the top of its column.',
      explain: `${month} ${d} is in the ${ans.slice(0, 3)} column, so it is a <b>${ans}</b>.`
    };
  }
  if (r < 0.5) {
    const w = rand(0, 6);
    const first = ((w - startDay + 7) % 7) + 1;
    const k = rand(1, 3);
    const ans = first + 7 * (k - 1);
    const ord = ['first', 'second', 'third'][k - 1];
    return {
      prompt: `What is the date of the <b>${ord} ${DAYS[w]}</b>?`,
      visual: V.calendar({ month, startDay, days }),
      input: { kind: 'number', answer: ans },
      hint: `Find the ${DAYS[w].slice(0, 3)} column. Count down the dates in it.`,
      explain: `The ${DAYS[w]}s are ${[first, first + 7, first + 14].slice(0, k).join(', ')}… The ${ord} one is <b>${ans}</b>.`
    };
  }
  if (r < 0.65) {
    const w = rand(0, 6);
    const first = ((w - startDay + 7) % 7) + 1;
    const list = [];
    for (let d = first; d <= days; d += 7) list.push(d);
    return {
      prompt: `How many <b>${DAYS[w]}s</b> are in ${month}?`,
      visual: V.calendar({ month, startDay, days }),
      input: { kind: 'number', answer: list.length },
      hint: `Look down the ${DAYS[w].slice(0, 3)} column and count the dates.`,
      explain: `The ${DAYS[w]}s are ${list.join(', ')}. That is <b>${list.length}</b>.`
    };
  }
  if (r < 0.85) {
    const name = pick(NAMES);
    const later = chance();
    const d = later ? rand(1, days - 7) : rand(8, days);
    const ans = later ? d + 7 : d - 7;
    return {
      prompt: `${name}'s party is on the 🎂. What date is <b>one week ${later ? 'later' : 'before'}</b>?`,
      say: `${name}'s party is on the cake day. What date is one week ${later ? 'later' : 'before'}?`,
      visual: V.calendar({ month, startDay, days, marks: { [d]: '🎂' } }),
      input: { kind: 'number', answer: ans },
      hint: `One week is 7 days. On a calendar, the same day next week is straight ${later ? 'below' : 'above'}.`,
      explain: `The party is on the ${d}. ${d} ${later ? '+' : '−'} 7 = <b>${ans}</b>.`
    };
  }
  const a = rand(1, days - 4);
  const b = rand(a + 2, Math.min(days, a + 12));
  return {
    prompt: 'How many days is it from 🎈 to ⭐?',
    say: 'How many days is it from the balloon to the star?',
    visual: V.calendar({ month, startDay, days, marks: { [a]: '🎈', [b]: '⭐' } }),
    input: { kind: 'number', answer: b - a },
    hint: 'Start on the balloon. Count each jump to the next day until you reach the star.',
    explain: `From the ${a} to the ${b}: ${b} − ${a} = <b>${b - a}</b> days.`
  };
}

// L10 durations
function durations() {
  const r = Math.random();
  if (r < 0.3) {
    const h1 = rand(1, 12);
    const d = rand(1, 5);
    const h2 = addMinutes(h1, 0, d * 60).h;
    const ev = pick(['The fair', 'The camp', 'The beach trip', 'The movie marathon', 'Footy training', 'The school concert']);
    return {
      prompt: `${ev} starts and finishes at these times. How many <b>hours</b> long is it?`,
      visual: V.row(labelled(h1, 0, 'Start'), labelled(h2, 0, 'Finish')),
      input: { kind: 'number', answer: d, suffix: d === 1 ? 'hour' : 'hours' },
      hint: `Start at ${h1} o'clock. Count the hours, one jump at a time, until ${h2} o'clock.`,
      explain: `${range(1, d).map((i) => addMinutes(h1, 0, i * 60).h).join(', ')} … from ${h1} o'clock to ${h2} o'clock is <b>${d}</b> hour${d > 1 ? 's' : ''}.`
    };
  }
  if (r < 0.6) {
    const h = rand(1, 12);
    const m = pick([0, 30]);
    const dur = pick([{ d: 60, w: '1 hour' }, { d: 120, w: '2 hours' }, { d: 90, w: 'an hour and a half' }, { d: 150, w: '2 and a half hours' }, { d: 30, w: 'half an hour' }]);
    const t = addMinutes(h, m, dur.d);
    const ev = pick(['Swimming', 'The picnic', 'The bus trip', 'The movie', 'The art class', 'Cricket']);
    return {
      prompt: `${ev} starts at ${timeWords(h, m)} and lasts <b>${dur.w}</b>. Show the finish time.`,
      visual: labelled(h, m, 'Start'),
      input: { kind: 'clock', hour: t.h, minute: t.m, step: 30 },
      hint: 'Move on the whole hours first, then any half hour.',
      explain: `${timeWords(h, m)} + ${dur.w} = <b>${timeWords(t.h, t.m)}</b> (${digital(t.h, t.m)}).`
    };
  }
  if (r < 0.85) {
    const h = rand(1, 12);
    const m = pick([0, 15, 30, 45]);
    const d = pick([15, 30, 45, 60]);
    const t = addMinutes(h, m, d);
    return {
      prompt: 'How many <b>minutes</b> from start to finish?',
      visual: V.row(labelled(h, m, `Start ${digital(h, m)}`), labelled(t.h, t.m, `Finish ${digital(t.h, t.m)}`)),
      input: { kind: 'number', answer: d, suffix: 'min' },
      hint: 'Count how many quarters of an hour the long hand moves. Each quarter is 15 minutes.',
      explain: `The long hand moves ${d / 15} quarter${d > 15 ? 's' : ''}: ${Array(d / 15).fill(15).join(' + ')} = <b>${d}</b> minutes.`
    };
  }
  // which lasts longer
  const [n1, n2] = sample(NAMES, 2);
  let d1;
  let d2;
  do {
    d1 = pick([30, 60, 90, 120, 150]);
    d2 = pick([30, 60, 90, 120, 150]);
  } while (d1 === d2);
  const s1 = { h: rand(1, 9), m: pick([0, 30]) };
  const s2 = { h: rand(1, 9), m: pick([0, 30]) };
  const e1 = addMinutes(s1.h, s1.m, d1);
  const e2 = addMinutes(s2.h, s2.m, d2);
  const ans = d1 > d2 ? n1 : n2;
  const len = (d) => (d % 60 ? (d < 60 ? 'half an hour' : `${Math.floor(d / 60)} and a half hours`) : `${d / 60} hour${d > 60 ? 's' : ''}`);
  return {
    prompt: `Who played for <b>longer</b>?`,
    visual: V.table(['', 'Start', 'Finish'], [[n1, digital(s1.h, s1.m), digital(e1.h, e1.m)], [n2, digital(s2.h, s2.m), digital(e2.h, e2.m)]]),
    input: choice([[n1, n1], [n2, n2]], ans, false),
    hint: 'Work out how long each child played. Count the hours and half hours.',
    explain: `${n1}: ${len(d1)}. ${n2}: ${len(d2)}. <b>${ans}</b> played for longer.`
  };
}

/* ---------- chapter ---------- */

export default {
  id: 'time',
  title: 'Time & Calendar',
  strand: 'measurement',
  icon: '🕒',
  blurb: "Read and show o'clock, half past and quarter times, and use calendars.",
  learn: [
    {
      title: 'Two hands',
      text: "The short hand shows the hour. The long hand shows the minutes. Long hand on 12 means o'clock.",
      visual: V.clock(3, 0)
    },
    {
      title: 'Half past and quarters',
      text: 'Long hand on 6 is half past. On 3 is quarter past. On 9 is quarter to the next hour.',
      visual: V.row(V.clock(4, 30, { size: 150 }), V.clock(4, 15, { size: 150 }), V.clock(4, 45, { size: 150 }))
    },
    {
      title: 'Calendars',
      text: 'Each column is one day of the week. Go down one row to jump forward 7 days, one week.',
      visual: V.calendar({ month: 'March', startDay: 2, days: 31, highlight: [5, 12] })
    }
  ],
  levels: [
    { title: "Read o'clock", gen: readOclock },
    { title: "Set o'clock", gen: setOclock },
    { title: 'Read half past', gen: readHalfPast },
    { title: 'Set half past', gen: setHalfPast },
    { title: 'Days of the week', gen: daysOfWeek },
    { title: 'Months and seasons', gen: monthsOfYear },
    { title: 'Later and earlier', gen: laterEarlier },
    { title: 'Quarter past and to', gen: quarters },
    { title: 'Calendar detective', gen: calendarQs },
    { title: 'How long?', gen: durations }
  ]
};
