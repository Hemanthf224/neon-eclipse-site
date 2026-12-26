// Isolated Edge session: expose the runtime only in this temporary response.
// The shipped JS and page do not include a debug hook.
const { chromium } = require("playwright-core");
const { createServer } = require("node:http");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const path = require("node:path");
(async () => {
  const server = createServer((req, res) => {
    const name = req.url === "/" ? "index.html" : path.basename(req.url);
    const file = "web/" + (name === "index.html" ? "" : "assets/") + name;
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      return res.end();
    }
    res.setHeader(
      "Content-Type",
      {
        js: "application/javascript",
        html: "text/html",
        css: "text/css",
        png: "image/png",
        jpg: "image/jpeg",
      }[name.split(".").pop()] || "application/octet-stream",
    );
    if (name.endsWith(".js")) {
      const source = fs.readFileSync(file, "utf8");
      const end = source.lastIndexOf("lumen.v1.relays");
      const left = source.slice(0, end);
      const m = [...left.matchAll(/;([\w$]+)\.gl=[\w$]+;const /g)].at(-1);
      assert(m);
      res.end(
        left.slice(0, m.index) +
          ";window.testWorld=" +
          m[1] +
          left.slice(m.index) +
          source.slice(end),
      );
    } else fs.createReadStream(file).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const b = await chromium.launch({
    channel: "msedge",
    headless: true,
    args: ["--use-angle=d3d11", "--force_high_performance_gpu"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1120, height: 660 } });
    p.on("console", (m) => {
      if (m.type() === "error") console.log("SHADER", m.text().slice(0, 650));
    });
    p.on("pageerror", (e) => console.error("ERROR", e.message));
    await p.goto(
      "http://127.0.0.1:" +
        server.address().port +
        (process.argv.includes("ride") ? "/#ride" : "/#free"),
    );
    await p.waitForFunction(() => window.testWorld?.playing, null, {
      timeout: 110000,
    });
    const wait = (t) => p.waitForTimeout(t);
    await wait(6200);
    const lanes = await p.evaluate(() =>
      testWorld.cars
        .filter((c) => c.auto)
        .map((c) => {
          const v = c.body.linvel(),
            x = Math.sin(c.yaw),
            z = -Math.cos(c.yaw);
          return {
            axis: c.axis,
            dir: c.dir,
            alignment: c.dir * (c.axis ? x : z),
            speed: x * v.x + z * v.z,
          };
        }),
    );
    for (const axis of [0, 1])
      for (const dir of [-1, 1]) {
        const group = lanes.filter((c) => c.axis === axis && c.dir === dir);
        assert(group.length && group.every((c) => c.alignment > 0.999));
        assert(group.some((c) => c.speed > 0.1));
        console.log("forward", axis, dir, group.length);
      }
    if (process.argv.includes("ride")) {
      const sample = () =>
        p.evaluate(() => [
          testWorld.car?.kind,
          testWorld.car?.v,
          testWorld.p.z,
          document.body.classList.contains("riding"),
        ]);
      console.log(await sample());
      await p.keyboard.down("w");
      await wait(3950);
      await p.screenshot({ path: "riding.jpg" });
      const rolling = await sample();
      console.log(rolling);
      const crank = await p.evaluate(
        () => testWorld.car.root.userData.pedalPhase,
      );
      assert(crank > 5);
      console.log("pedal turns", crank / (2 * Math.PI));
      assert(rolling[3] && rolling[1] > 4 && rolling[2] < 106);
      await p.keyboard.up("w");
      await p.keyboard.down("s");
      await wait(1200);
      console.log("brake", await sample());
      assert(Math.abs((await sample())[1]) < 0.5);
      await p.keyboard.up("s");
      await wait(180);
      await p.keyboard.down("s");
      await wait(410);
      console.log("reverse", await sample());
      assert((await sample())[1] < -1);
      await p.keyboard.up("s");
      await p.keyboard.press("v");
      await wait(550);
      await p.screenshot({ path: "third.jpg" });
      assert(!(await sample())[3]);
      await p.keyboard.down("w");
      await wait(100);
      await p.keyboard.up("w");
      await p.keyboard.down("s");
      await wait(700);
      await p.keyboard.up("s");
      await wait(200);
      await p.keyboard.press("f");
      await wait(550);
      console.log("exit", await sample());
      assert(!(await sample())[0]);
      return;
    }
    const readings = await p.evaluate(() => {
      const r = testWorld;
      const ray = (x, y, z, dx, dy, dz) =>
        r.cast({ x, y, z }, { x: dx, y: dy, z: dz }, 120, r.body)?.timeOfImpact;
      return {
        north: ray(0, 5, -700, 0, -1, 0),
        tower: ray(0, 6, -700, 1, 0, 0),
        building: ray(-560, 6, 60, 1, 0, 0),
        deck: ray(-640, 0, 88, 0, 1, 0),
        platform: ray(-633.5, 13, 101, 0, -1, 0),
        bridge: ray(-870, 10, 0, 0, -1, 0),
        pylon: ray(-640, 4, 90, 1, 0, 0),
        surface: ray(-560, 5, 96, 0, -1, 0),
        colliders: r.world.colliders.len(),
      };
    });
    console.log(readings);
    for (const [k, n] of Object.entries({
      north: 5.01,
      tower: 8,
      building: 8,
      deck: 8.6,
      platform: 3.08,
      bridge: 10.01,
      pylon: 4.98,
      surface: 5.01,
    }))
      assert(Math.abs(readings[k] - n) < 0.075, k);
    const pose = () =>
      p.evaluate(() => {
        const r = testWorld;
        return {
          pos: r.p.toArray(),
          ground: r.ground,
          speed: r.vel.length(),
          rope: r.ropeSpan,
          car: r.car?.kind,
        };
      });
    const spawn = async (x, y, z) => {
      await p.evaluate(
        (xyz) => {
          const r = testWorld;
          r.teleport(r.p.clone().fromArray(xyz));
        },
        [x, y, z],
      );
      await wait(650);
    };
    await spawn(-560, 1.3, 60);
    await p.keyboard.down("d");
    await wait(4150);
    await p.keyboard.up("d");
    const stopped = await pose();
    console.log("wall stop", stopped);
    assert(stopped.pos[0] > -558 && stopped.pos[0] < -552);
    await spawn(-560, 1.1, 52);
    await p.locator("#transform").click();
    await wait(900);
    await p.keyboard.down("w");
    await p.keyboard.press("Space");
    await wait(175);
    await p.mouse.move(560, 340);
    await p.mouse.down({ button: "right" });
    let caught = false,
      maxY = 0;
    for (let i = 0; i < 40; i++) {
      const t = await pose();
      if (t.rope > 0 && !t.ground) {
        caught = true;
        if (i > 6 && t.pos[1] > 4) {
          maxY = t.pos[1];
          break;
        }
      }
      maxY = Math.max(maxY, t.pos[1]);
      await wait(48);
    }
    await p.mouse.up({ button: "right" });
    await p.keyboard.up("w");
    await wait(110);
    const free = await pose();
    console.log("tether", caught, maxY, "release", free);
    assert(caught && maxY > 3 && free.rope === 0 && free.speed > 3);
    await spawn(-560, 1.15, 95);
    await p.keyboard.press("b");
    await wait(650);
    await p.keyboard.press("f");
    await wait(600);
    const start = await pose();
    await p.keyboard.down("w");
    await wait(1850);
    await p.keyboard.up("w");
    const end = await pose();
    console.log("drive", start, end);
    assert(end.car && end.pos[0] < -450 && end.pos[2] < start.pos[2] - 5);
    console.log("PASS geometry, stopping, swing, release, driving");
  } finally {
    await b.close();
    server.close();
  }
})();
