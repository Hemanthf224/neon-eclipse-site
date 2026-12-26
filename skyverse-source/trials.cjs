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
        await p.locator('[data-act="' + a + '"]').click({ timeout: 16000 });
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

    const transform = p.locator("#transform");
    const click = async () => {
      await transform.click({ timeout: 12000 });
      await wait(900);
    };
    const assert = require("node:assert/strict");
    const ready = async () => {
      await p.waitForLoadState("load");
      await transform.waitFor({ timeout: 95000 });
      await wait(3300);
    };
    await view("ishan");
    await click();
    await view("unlock");
    await p.locator("[data-act=session]").click();
    await p.waitForURL("**#free");
    await wait(1900);
    await ready();
    console.log("before", await transform.innerText());
    await click();
    await view("suit");
    assert.match(await transform.innerText(), /Ishan/i);
    await click();
    assert.match(await transform.innerText(), /transform/i);
    await click();
    await hit("Escape");
    await act("cycle");
    await act("journal");
    await view("journal");
    await act("close");
    for (let i = 0; i < 3; i++) {
      await go("gate" + i);
      await wait(800);
      await view("world" + i);
      console.log(await p.locator("#chapter").innerText());
      if (i === 0) {
        await down("w");
        for (let n = 0; n < 55; n++) {
          await wait(300);
          const status = await p.locator("#chapter").innerText();
          if (n % 5 === 0) console.log(status);
          if (!status.includes("Leave crossing")) break;
        }
        await up("w");
        await view("crossed");
        if (
          !(await p.locator("#chapter").innerText()).includes("Leave crossing")
        )
          continue;
      }
      await hit("m");
      await act("return");
    }
    for (let j = 0; j < 4; j++) {
      await go("work");
      await act("brief" + j);
      await act("begin" + j);
      for (let k = 0; k < (j ? 3 : 2); k++) {
        await go("jobstop");
        await hit("e");
        console.log(await p.locator("#chapter").innerText());
      }
    }
    const saved = await p.evaluate(() =>
      JSON.parse(localStorage.getItem("neon.skyverse.free.1")),
    );
    console.log(
      "jobs mask",
      saved.jobs,
      "crossings",
      saved.crossings,
      "credits",
      saved.credits,
    );
    assert.equal(saved.jobs, 15);
    await go("to3");
    await view("avenue");
    await hit("Escape");
    await p.locator("[data-act=session]").click();
    await p.waitForURL("**#story");
    await wait(1800);
    await ready();
    assert.match(await p.locator("#chapter").innerText(), /Wardrobe/);
    console.log(
      "PASS free play, toggle, clock, notes, three portals, resume",
      errors,
    );
  } finally {
    await b.close();
  }
})();
