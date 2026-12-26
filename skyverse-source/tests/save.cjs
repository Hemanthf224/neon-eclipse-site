const { readFileSync } = require("node:fs");
const ts = require("typescript");
const assert = require("node:assert/strict");
const source = readFileSync("src/gameplay/Harbor.ts", "utf8");
const excerpt = source.slice(
  source.indexOf("const sandbox"),
  source.indexOf("export class ScoreGate"),
);
let raw = null;
const { fresh, restore } = Function(
  "localStorage",
  ts.transpile(excerpt, { target: ts.ScriptTarget.ES2022 }) +
    ";return {fresh,restore}",
)({
  getItem() {
    return raw;
  },
});
for (raw of [
  "not json",
  null,
  "{}",
  JSON.stringify({ ...fresh(), stage: 99 }),
  JSON.stringify({ ...fresh(), pos: [9, 1, 800] }),
  JSON.stringify({ ...fresh(), stage: 3, step: 2 }),
]) {
  assert.deepEqual(restore(), fresh());
}
for (const [stage, step, unlocked] of [
  [0, 0, false],
  [3, 0, false],
  [3, 1, true],
  [4, 0, true],
  [14, 0, true],
]) {
  raw = JSON.stringify({
    ...fresh(),
    stage,
    step,
    unlocked: !unlocked,
    owned: true,
    credits: 450,
    best: 46.7,
    hero: unlocked,
  });
  const d = restore();
  assert.equal(d.unlocked, unlocked);
  assert.deepEqual(
    [d.owned, d.hero, d.credits, d.best],
    [true, unlocked, 450, 46.7],
  );
}
console.log(
  "PASS missing, malformed, invalid stage, location and step. Unlock derived from campaign. Ownership, mode, credits and race time round trip.",
);
