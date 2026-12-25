/* Section 2 — Mixed Units 1–30.
   Mirrors the workbook structure: every unit has Part A and Part B (mixed questions
   across all strands, Part B a step harder). Odd units add Part C (problem solving)
   and Part D (extra challenges). Difficulty rises from unit 1 to unit 30. */

import { CORE_TOPICS, TOPIC_MAP } from './topics/index.js';

export const UNIT_COUNT = 30;

/** Topic level used for a unit (units 1–3 → level 1 … units 28–30 → level 10). */
export const unitLevel = (u) => Math.min(10, 1 + Math.floor((u - 1) / 3));
export const unitStars = (u) => (u <= 10 ? 3 : u <= 20 ? 4 : 5);

export function unitParts(u) {
  const parts = [
    { id: 'A', title: 'Part A', desc: 'Mixed practice from every strand', count: 8 },
    { id: 'B', title: 'Part B', desc: 'A harder mix — think carefully', count: 8 }
  ];
  if (u % 2 === 1) {
    parts.push({ id: 'C', title: 'Part C', desc: 'Problem solving — use the working-out pad', count: 4 });
    parts.push({ id: 'D', title: 'Part D', desc: 'Extra challenges for deep thinkers', count: 3 });
  }
  return parts;
}

/** Returns question slots [{topicId, level}] for one unit part. */
export function unitSlots(u, partId) {
  const base = unitLevel(u);
  const n = CORE_TOPICS.length;
  if (partId === 'A' || partId === 'B') {
    const start = partId === 'A' ? (u * 5) % n : (u * 5 + 7) % n;
    const level = partId === 'A' ? base : Math.min(10, base + 1);
    return Array.from({ length: 8 }, (_, i) => ({ topicId: CORE_TOPICS[(start + i) % n].id, level }));
  }
  if (partId === 'C') return Array.from({ length: 4 }, () => ({ topicId: 'problem-solving', level: base }));
  return Array.from({ length: 3 }, () => ({ topicId: 'brain-benders', level: base }));
}

export const topicOf = (id) => TOPIC_MAP[id];
