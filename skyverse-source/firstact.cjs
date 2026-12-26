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
        (await p.locator("#chapter").textContent()).slice(0, 110),
        (await p.locator("body").innerText())
          .slice(0, 330)
          .replaceAll("\n", " "),
      );
      if (["mail", "closet", "shirt", "jo", "lab", "restore"].includes(n))
        return;
      await p.screenshot({
        path: "via" + n + ".jpg",
        quality: 86,
        timeout: 15000,
      });
    }
    await p.goto(process.argv[2]);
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
    if (await p.locator("#origin").count()) await hit("Enter");
    await wait(1800);
    await view("home");
    await move("wa", 2240);
    await view("closet");
    await ee();
    await view("shirt");
    await move("d", 3000);
    await ee();
    await view("mail");
    await move("a", 1350);
    await move("w", 630);
    await hit("e");
    await move("w", 2300);
    await view("stairs");
    await move("w", 4280);
    await view("street");
    await down("Shift");
    await move("w", 485);
    await up("Shift");
    await go();
    await ee();
    await go();
    await ee();
    await view("jo");
    await move("w", 690);
    await hit("f");
    await view("drive");
    await move("w", 8900);
    await view("park");
    await hit("f");
    await view("campus");
    await go();
    await view("lab");
    await ee();
    await go();
    await hit("e");
    await go();
    await hit("e");
    await view("mural");
    await p.locator('[data-act="mint"]').waitFor({ timeout: 3000 });
    await act("mint");
    await go();
    await hit("e");
    await view("puzzle");
    for (const a of [2, 1, 3]) await act("pin" + a);
    await ee();
    await hit("t");
    await wait(1400);
    await view("hero");
    const assert = require("node:assert/strict");
    assert.match(await p.locator("#chapter").textContent(), /Morning Route/i);
    assert.equal(
      await p.evaluate(
        () => JSON.parse(localStorage.getItem("neon.skyverse.harbor.1")).suit,
      ),
      4,
    );
    console.log(
      "PASS first day, driving lesson, school, tunnel, suit choice, circuit and transformation",
    );

    await wait(1500);
    const reload = async () => {
      await p.reload();
      await p.locator("#interface").waitFor({ timeout: 90000 });
      await wait(4100);
    };
    await reload();
    await view("restore");
    await go();
    await view("roof");
    await ee();
    await sample("street");
    await p.evaluate(() => {
      window.score = [];
      new MutationObserver(() => {
        const t = document.querySelector("#fps").textContent;
        if (window.score.at(-1) !== t.includes("♫"))
          window.score.push(t.includes("♫"));
      }).observe(document.querySelector("#fps"), {
        subtree: true,
        childList: true,
        characterData: true,
      });
    });
    await down("w");
    await hit("Space");
    await p.mouse.down({ button: "right" });
    await wait(1200);
    await view("swing");
    await sample("flight");
    await p.mouse.up({ button: "right" });
    await up("w");
    await wait(1300);
    await view("release");
    console.log("theme", await p.evaluate(() => window.score));
    assert.equal(errors, 0);
    console.log("Story playable", { errors });
  } finally {
    await b.close();
  }
})();
