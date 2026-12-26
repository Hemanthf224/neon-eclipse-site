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
  stage: 6,
  owned: true,
  hero: true,
  home: false,
  pos: [80, 1.12, 61],
  credits: 975,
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
    await p.goto(
      require("url").pathToFileURL(process.cwd() + "/Neon Skyverse.html").href,
    );
    await p.locator("#interface").waitFor({ timeout: 60000 });
    await wait(4700);
    async function sample(label, ms = 3200) {
      const result = await p.evaluate(
        (ms) =>
          new Promise((resolve) => {
            let last = 0,
              start = 0;
            const intervals = [];
            function tick(now) {
              if (last) intervals.push(now - last);
              else start = now;
              last = now;
              if (now - start < ms) return requestAnimationFrame(tick);
              intervals.sort((a, b) => a - b);
              resolve({
                fps: +((1000 * intervals.length) / (now - start)).toFixed(2),
                p95: +intervals[Math.floor(intervals.length * 0.95)].toFixed(1),
                over25: intervals.filter((x) => x > 25).length,
                max: +intervals.at(-1).toFixed(1),
              });
            }
            requestAnimationFrame(tick);
          }),
        ms,
      );
      console.log(label, result);
    }
    const hit = async (k) => {
        await press(k);
        await wait(380);
      },
      move = async (keys, t) => {
        for (let k of keys) await down(k);
        await wait(t);
        for (let k of keys) await up(k);
        await wait(300);
      },
      act = async (a) => {
        await p.locator('[data-act="' + a + '"]').click({ timeout: 3000 });
        await wait(500);
      },
      go = async (a = "route") => {
        await hit("m");
        await act(a);
      },
      ee = async () => {
        await hit("e");
        await hit("e");
      };
    const chapter = async () =>
      console.log(await p.locator("#chapter").innerText());
    await chapter();
    await hit("t");
    await wait(600);
    await view("civilian");
    await hit("t");
    await wait(600);
    await view("suited");
    await hit("e");
    await act("Qualifying");
    await down("w");
    await p.locator("#panel").waitFor({ timeout: 140000 });
    await up("w");
    await view("qualified");
    await act("close");
    await chapter();
    const visit = async (count = 1) => {
      await go();
      for (let i = 0; i < count; i++) await hit("e");
      await chapter();
    };
    const puzzle = async () => {
      for (const a of [3, 1, 2]) await act("pin" + a);
    };
    await hit("z");
    for (let i = 0; i < 3; i++) await visit();
    await hit("z");
    await visit(2);
    await visit();
    await puzzle();
    await visit();
    await act("Transit");
    for (let i = 0; i < 6; i++) await visit();
    for (let i = 0; i < 3; i++) await visit(2);
    await visit();
    await puzzle();
    await hit("z");
    for (let i = 0; i < 3; i++) await visit();
    await hit("z");
    await visit(2);
    await go();
    await down("w");
    await hit("Space");
    await p.mouse.down({ button: "right" });
    await wait(1400);
    await p.mouse.up({ button: "right" });
    await up("w");
    await wait(1500);
    await chapter();
    await visit();
    await puzzle();
    await view("epilogue");
    console.log({ errors });
  } finally {
    await b.close();
  }
})();
