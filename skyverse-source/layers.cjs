const ts = require("typescript"),
  fs = require("fs");
const harbor = fs.readFileSync("src/gameplay/Harbor.ts", "utf8");
const fixture = Function(
  ts.transpile(
    harbor.slice(
      harbor.indexOf("const fresh ="),
      harbor.indexOf("function restore"),
    ),
    { target: ts.ScriptTarget.ES2022 },
  ) + ";return fresh()",
)();
Object.assign(fixture, {
  stage: 0,
  step: 3,
  owned: false,
  hero: false,
  home: false,
  choice: "",
  pos: [-40, 1.12, 68],
  credits: 0,
});
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({
    channel: "msedge",
    headless: true,
    args: ["--use-angle=d3d11", "--force_high_performance_gpu"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1120, height: 660 } });
    let errors = 0;
    p.on("pageerror", (e) => {
      if (++errors < 6) console.log("ERROR", e.message.slice(-420));
    });
    p.on("console", (m) => {
      if (m.type() === "error" && ++errors < 6)
        console.log("ERROR", m.text().slice(-420));
    });
    const wait = (t) => p.waitForTimeout(t),
      press = (k) => p.keyboard.press(k),
      down = (k) => p.keyboard.down(k),
      up = (k) => p.keyboard.up(k);
    async function view(n) {
      await wait(350);
      console.log(
        n,
        (await p.locator("body").innerText())
          .slice(0, 330)
          .replaceAll("\n", " "),
      );
      if (["mail", "closet", "shirt", "jo", "lab", "restore"].includes(n))
        return;
      await p.screenshot({ path: n + ".jpg", quality: 86, timeout: 15000 });
    }
    await p.addInitScript((d) => {
      localStorage.setItem("neon.skyverse.harbor.1", JSON.stringify(d));
    }, fixture);
    await p.goto(process.argv[2]);
    await p.locator("#interface").waitFor({ timeout: 95000 });
    await wait(4100);
    const act = async (a) => {
      await p.locator('[data-act="' + a + '"]').click({ timeout: 4000 });
      await wait(410);
    };
    const assert = require("node:assert/strict");
    await p.keyboard.press("n");
    await wait(220);
    await p.keyboard.press("n");
    const record = await p.evaluate(async () => {
      const url = performance
        .getEntriesByType("resource")
        .find((e) => e.name.includes("rooftops-"))?.name;
      if (!url) return 0;
      const ctx = new AudioContext();
      const asset = await ctx.decodeAudioData(
        await (await fetch(url)).arrayBuffer(),
      );
      await ctx.close();
      return asset.duration;
    });
    console.log("Decoded audio", record);
    assert(record > 79 && record < 81);
    for (let j = 0; j <= 7; j++) {
      await press("F7");
      await wait(j === 0 ? 1350 : 710);
      const msg = await p.locator("#chapter").textContent();
      console.log(j, msg.slice(-46));
      assert(msg.includes(j + "/7"));
      await p.screenshot({ path: "look-" + j + ".jpg", quality: 91 });
    }
    await wait(1400);
    const sample = async (label) =>
      console.log(
        label,
        await p.evaluate(
          () =>
            new Promise((resolve) => {
              const frames = [];
              let start = 0,
                last = 0;
              function go(t) {
                if (last) frames.push(t - last);
                else start = t;
                last = t;
                if (t - start < 4200) return requestAnimationFrame(go);
                frames.sort((a, b) => a - b);
                resolve({
                  fps: Math.round((frames.length * 100000) / (t - start)) / 100,
                  p95: frames[Math.floor(frames.length * 0.95)],
                  over25: frames.filter((t) => t > 25).length,
                  max: frames.at(-1),
                });
              }
              requestAnimationFrame(go);
            }),
        ),
      );
    await sample("Copper Row");
    await down("ArrowRight");
    await sample("Street pan");
    await up("ArrowRight");
    await press("y");
    await wait(1800);
    await wait(3300);
    await sample("Storm");
    await view("rainlook");
    assert.equal(errors, 0);
    console.log("PASS lighting and music", { errors });
  } finally {
    await b.close();
  }
})();
