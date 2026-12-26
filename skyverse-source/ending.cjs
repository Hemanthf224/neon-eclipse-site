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
  stage: 13,
  step: 2,
  owned: true,
  hero: true,
  home: false,
  choice: "Transit",
  pos: [160, 1.13, -198.5],
  credits: 3200,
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
    await press("e");
    for (const i of [3, 1, 2]) await act("pin" + i);
    await act("finalHomes");
    await act("close");
    await wait(3300);
    await view("platform");
    const save = await p.evaluate(() =>
      JSON.parse(localStorage.getItem("neon.skyverse.harbor.1")),
    );
    assert.equal(save.stage, 14);
    assert.equal(save.choice, "Homes");
    assert.equal(save.home, false);
    await press("e");
    await act("goHome");
    await wait(1400);
    assert.match(
      await p.locator("#chapter").textContent(),
      /clinic stayed open/,
    );
    await down("Shift");
    await down("w");
    await wait(350);
    assert.equal(await p.locator("#effort").isVisible(), true);
    console.log("Running", await p.locator("#effort").textContent());
    await up("Shift");
    await up("w");
    await press("CapsLock");
    await wait(280);
    assert.match(await p.locator("#effort").textContent(), /RUN LOCK/);
    console.log("PASS Homes override, Jo, homecoming, sprint and run toggle", {
      errors,
    });
    assert.equal(errors, 0);
  } finally {
    await b.close();
  }
})();
