/* Chapter registry, in workbook order. */
import counting from './counting.js';
import placeValue from './place-value.js';
import addition from './addition.js';
import subtraction from './subtraction.js';
import groups from './groups.js';
import fractions from './fractions.js';
import money from './money.js';
import patterns from './patterns.js';
import measurement from './measurement.js';
import time from './time.js';
import shapes from './shapes.js';
import position from './position.js';
import data from './data.js';
import chance from './chance.js';
import problemSolving from './problem-solving.js';
import brainBenders from './brain-benders.js';

export const TOPICS = [
  counting, placeValue, addition, subtraction, groups, fractions, money, patterns,
  measurement, time, shapes, position, data, chance, problemSolving, brainBenders
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

/** Topics used in mixed practice (everything except the problem-solving chapters). */
export const CORE_TOPICS = TOPICS.filter((t) => t.strand !== 'problem');
