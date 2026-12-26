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
    p.on("response",res=>{if(res.status()>=400)console.log("HTTP",res.status(),res.url())});
    p.on("pageerror", (e) => {
      if (++errors < 6) console.log("ERROR", e.message.slice(-420));
    });
    p.on("console", (m) => {
      if (m.type() === "error" && ++errors < 6)
        console.log("ERROR",m.location().url.slice(-130), m.text().slice(-420));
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
      await p.screenshot({
        path: (process.argv[3] || "") + n + ".jpg",
        quality: 86,
        timeout: 15000,
      });
    }
    await p.goto(
      (process.argv[2] ||
        require("url").pathToFileURL(process.cwd() + "/Neon Skyverse.html")
          .href) + "#ride",
    );
    await p.locator("#interface").waitFor({ timeout: 125000 });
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
        await p.locator('[data-act="' + a + '"]').click({ timeout: 15000 });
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

    const assert = require("node:assert/strict");
    await view("bars")
    await p.waitForSelector("body.riding")
    await down("w")
    await sample("Westbank ride",4100)
    await view("rolling")
    await up("w")
    await move("s",1100)
    async function transition(key,label){
      await wait(800)
      const measurement=sample(label,2000)
      await wait(350)
      await press(key)
      await measurement
    }
    await transition("v","Third person")
    await view("chase")
    await down("w")
    await wait(2350)
    await view("pedals")
    await up("w")
    await move("s",1000)
    await transition("f","Dismount")
    await view("offbike")
    assert.equal(errors,0)
    console.log({errors})
  } finally {
    await b.close();
  }
})();

