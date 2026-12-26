const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const ts = require("typescript");
function loadClass(file, name) {
  const code = readFileSync("src/gameplay/" + file + ".ts", "utf8");
  const begin = code.indexOf("export class " + name);
  assert(begin >= 0);
  const source = code.slice(begin, code.indexOf("\n}", begin) + 2);
  const target = {};
  Function(
    "exports",
    ts.transpile(source, {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    }),
  )(target);
  return target[name];
}
const Gate = loadClass("Harbor", "ScoreGate"),
  Timing = loadClass("Breakwater", "Timing");
const m = new Gate();
assert(!m.tick(1, false, false));
assert(m.tick(2, false, true));
assert(m.tick(2.55, false, false));
assert(m.tick(2.57, false, true));
assert(!m.tick(3.2, false, false));
assert(m.tick(4, false, true));
assert(!m.tick(4.1, true, true));
assert(!m.tick(4.2, false, false));
console.log("PASS swing onset, reattach, grace expiry, blocking and reset");
const t = new Timing(160);
t.cross(-2, true);
t.cross(160, true);
assert.equal(t.distance, 0);
for (let i = 0; i < 16; i++) t.cross(10, i !== 7);
assert.equal(t.laps, 0);
for (let i = 0; i < 48; i++) t.cross(10, true);
assert.equal(t.laps, 3);
assert.equal(t.gate, 65);
console.log(
  "PASS backwards, skipped distance, off-course lap, three valid laps",
);
