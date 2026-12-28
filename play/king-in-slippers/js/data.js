/* Loads a floor when it is needed. Question ids look like "3.2-ab12c": the room is in front of the dash. */
import { FLOORS } from './data/index.js';
export { FLOORS }; const got = {};
export const floor = n => got[n] ||= import(`./data/f${n}.js`).then(m => m.default);
export const roomOf = async id => (await floor(+id.split('.')[0])).rooms.find(r => r.id === id);
export const itemOf = async qid => { const id = qid.split('-')[0], r = await roomOf(id); return r && { r, x: r.items.find(i => i.id === qid) }; };
export const ROOMS = FLOORS.flatMap(f => f.rooms.map(r => ({ ...r, floor: f.id }))), info = id => FLOORS[+String(id).split('.')[0] - 1];
export const nextRoom = id => { const i = ROOMS.findIndex(r => r.id === id); return ROOMS[i + 1]; };
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
