/* Checks Sky Islands: every skill and puzzle, at Easy, Medium and Hard, many times over.
   Run it after changing play/sky-islands:   node test-sky.mjs */
import fs from "node:fs";
import assert from "node:assert/strict";

globalThis.window = {};
for (const f of ["curriculum.js", "questions.js", "q-number.js", "q-world.js", "widgets.js", "widgets-more.js"]) (0, eval)(fs.readFileSync(new URL("play/sky-islands/" + f, import.meta.url), "utf8"));
const { SKY, SKYQ, SKYW } = window;

const wanted = [...SKY.SKILLS.map(s => s.id), ...SKY.PUZZLES.map(p => p.id)];
assert.equal(new Set(wanted).size, wanted.length, "two skills or puzzles share an id");
assert.deepEqual([...SKYQ.ids].sort(), [...wanted].sort(), "every skill and puzzle needs exactly one question maker");
assert.equal(new Set([...SKY.ISLANDS, ...SKY.SKILLS].map(s => s.slug)).size, SKY.ISLANDS.length + SKY.SKILLS.length, "two pages share an address");
for (const s of SKY.SKILLS) assert.ok(SKY.topic[s.island] && Object.values(s).every(Boolean) && /^[a-z0-9]{1,20}$/.test(s.id), `${s.id}: something is missing`);
const covered = new Set(SKY.ISLANDS.flatMap(t => t.codes));
for (const code of Object.keys(SKY.CODES)) assert.ok(covered.has(code), `no topic covers ${code}`);

const KINDS = ["choice", "keypad", "pick", "order", "frame", "line", "build", "scale", "clock", "coins", "share", "measure", "tally", "graph", "paint", "move", "sudoku"];
const BAD = /undefined|NaN|\bnull\b|\[object/;
const RUNS = Number(process.argv[2]) || 1000;
const thin = [];
let checked = 0;
for (const id of wanted) for (const level of [1, 2, 3]) {
  const different = new Set();
  for (let n = 0; n < RUNS; n++) {
    let q;
    const where = () => `${id} level ${level}, seed ${n}: ${JSON.stringify(q)}`;
    try { q = SKYQ.make(id, level, SKYQ.seeded(n * 7919 + level)); } catch (e) { throw new Error(`${id} level ${level}, seed ${n}: ${e.stack}`); }
    assert.ok(KINDS.includes(q.k), where());
    for (const key of ["prompt", "hint", "why", "text"]) assert.ok(q[key] && !BAD.test(q[key]), `${key} ${where()}`);
    if (!["build", "frame", "scale", "line", "coins"].includes(q.k)) assert.ok(q.answer !== undefined && q.answer !== "", where());
    if (q.k === "choice") {
      const values = q.options.map(o => o.v);
      assert.equal(new Set(values).size, values.length, "two options are the same " + where());
      assert.ok(values.includes(q.answer), "the answer is not among the options " + where());
      assert.ok(values.length >= 2 && values.every(v => v !== undefined && !(typeof v === "number" && (v < 0 || !Number.isInteger(v)))), where());
      for (const o of q.options) {
        assert.ok(o.say || o.t, "an option with no name " + where());
        const face = o.pic ? SKYW.scene(o.pic) : o.shape ? SKYW.shape(o.shape, o.rot) : o.solid ? SKYW.solid(o.solid) : String(o.t);
        assert.ok(face && !BAD.test(face), "bad option " + where());
      }
    }
    if (q.k === "keypad") assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 10000, where());
    if (q.k === "pick") {
      const right = q.answer.split(",").map(Number);
      assert.ok(right.length && new Set(right).size === right.length && right.every(i => q.items[i] && !q.items[i].fixed), where());
      assert.equal(q.answer, [...right].sort((a, b) => a - b).join(","), "pick answers must be in order " + where());
      for (const it of q.items) assert.ok(!BAD.test(it.shape ? SKYW.shape(it.shape, it.rot) : it.html ?? ""), where());
    }
    if (q.k === "frame") assert.ok(q.answer > 0 && q.answer <= q.cells, where());
    if (q.k === "line") assert.ok(q.answer >= 0 && q.answer <= q.max && (q.jump === undefined || q.start + q.jump === q.answer), where());
    if (q.k === "build") assert.ok(q.answer > 0 && q.answer <= 139, where());
    if (q.k === "scale") assert.equal(q.right + q.answer, q.left.reduce((a, b) => a + b), where());
    if (q.k === "order") {
      assert.deepEqual(q.answer.split(",").sort(), q.tiles.map(String).sort(), where());
      assert.notEqual(q.tiles.join(","), q.answer, "already in order " + where());
    }
    if (q.k === "coins") {
      const [amount, pieces] = String(q.answer).split("/").map(Number);
      assert.ok(amount > 0 && (pieces === undefined || pieces <= 24), where());
    }
    if (q.k === "share") {
      const counts = q.answer.split(",").map(Number);
      assert.ok(counts.length === q.plates && counts.reduce((a, b) => a + b) === q.total, where());
    }
    if (q.k === "measure") assert.ok(q.answer === q.len && q.len + (q.from || 0) <= 14, where());
    if (q.k === "tally") assert.ok(q.answer > 0 && q.answer <= 40, where());
    if (q.k === "graph") {
      const counts = q.answer.split(",").map(Number);
      assert.ok(counts.length === q.cats.length && counts.every((c, i) => c > 0 && c <= 12 && q.scene.items.filter(e => e === q.cats[i][0]).length === c), where());
    }
    if (q.k === "paint") assert.ok(q.next.join("") === q.answer && q.next.length === q.blanks && q.next.every(m => q.colours.includes(m)), where());
    if (q.k === "move") {
      const inside = ([r, c]) => r >= 0 && r < q.size && c >= 0 && c < q.size;
      assert.ok(inside(q.start) && inside(q.answer.split(",").map(Number)) && !(q.rocks || []).includes(q.answer), where());
    }
    if (q.k === "sudoku") {
      const g = q.answer.split("").map(Number), all = list => new Set(list).size === 4;
      for (let i = 0; i < 4; i++) assert.ok(all(g.slice(i * 4, i * 4 + 4)) && all([0, 1, 2, 3].map(r => g[r * 4 + i])) && all([0, 1, 4, 5].map(d => g[d + (i % 2) * 2 + (i >> 1) * 8])), where());
      q.grid.forEach((v, i) => assert.ok(v < 0 || v === g[i], where()));
    }
    const said = SKYQ.answerText(q);
    assert.ok(said && !BAD.test(said), "the answer cannot be said in words " + where());
    const picture = SKYW.scene(q.scene);
    assert.ok(typeof picture === "string" && !BAD.test(picture), "bad picture " + where());
    if (q.scene) assert.ok(picture.length > 20, "empty picture " + where());
    different.add(q.text + "|" + JSON.stringify(q.scene || q.items || "") + "|" + q.answer);
    checked++;
  }
  if (different.size < 12) thin.push(`${id} ${level}: ${different.size}`);
}
console.log(`Sky Islands: ${SKY.SKILLS.length} skills and ${SKY.PUZZLES.length} puzzles, ${checked.toLocaleString("en-AU")} questions checked, all good.`);
if (thin.length) console.log(`Fewer than 12 different questions (${thin.length}): ${thin.join("; ")}`);
