import * as T from "three";
import { Run, V, Batch, state } from "../runtime";
import { useGameStore } from "../store/gameStore";
const decks = ["Kinetic thrusters", "Biotic RAM", "EMP slam", "Overclock"];
export function scanner(r: Run) {
  const spray = new Batch(r.scene, 150, new T.SphereGeometry(1, 6, 4)),
    p = new V(),
    screen = new V();
  const ui = document.getElementById("scan")!,
    bracket = document.getElementById("bracket")!;
  let primed = false;
  let until = 0,
    burst = -10;
  function erupt(origin: T.Vector3) {
    p.copy(origin);
    r.sound.play("hydrant", [0, 0, -3]);
    r.blast = r.t;
    until = r.t + 5;
    burst = r.t;
  }
  return {
    step(dt: number) {
      const s = state();
      if (r.tap("KeyZ")) useGameStore.setState({ scan: !s.scan });
      if (r.tap("BracketLeft")) {
        const deck = (s.deck + 1) % 4;
        useGameStore.setState({ deck });
        r.tell(decks[deck]);
      }
      r.ram = Math.min(10, r.ram + dt * (s.deck === 1 ? 1.5 : 1));
      let nearest: (typeof r.hydrants)[number] | undefined,
        d = 45 ** 2;
      for (const h of r.hydrants) {
        const dist = h.pos.distanceToSquared(r.p);
        if (
          !h.broken &&
          !h.body.isSleeping() &&
          h.body.translation().y < 0.48
        ) {
          h.broken = true;
          if (dist < 1800) erupt(h.pos);
        }
        if (!h.broken && dist < d) {
          d = dist;
          nearest = h;
        }
      }
      if (!s.scan && primed) return;
      let car: null | (typeof r.cars)[number] = null,
        best = 60 ** 2;
      for (const c of r.cars)
        if (c.auto && c !== r.car) {
          const k = c.root.position.distanceToSquared(r.p);
          if (k < best) {
            best = k;
            car = c;
          }
        }
      screen.copy(nearest?.pos ?? car?.root.position ?? r.p).project(r.camera);
      bracket.style.display = screen.z < 1 ? "block" : "none";
      const position =
        "translate3d(" +
        ((1 + screen.x) * 50).toFixed(3) +
        "vw," +
        ((1 - screen.y) * 50).toFixed(3) +
        "vh,0) translate(-50%,-50%)";
      if (bracket.style.transform !== position)
        bracket.style.transform = position;
      const telemetry =
        "OPTICS  /  " +
        Math.floor(r.ram) +
        " RAM   /  " +
        decks[s.deck] +
        "\n1  Signals  -2\n2  Brake " +
        (car ? Math.round(Math.sqrt(best)) + " m" : "offline") +
        "  -3\n3  Hydrant " +
        (nearest ? Math.round(Math.sqrt(d)) + " m" : "offline") +
        "  -2\n4  Ad glitch / Drone EMP  -4";
      if (ui.textContent !== telemetry) ui.textContent = telemetry;
      primed = true;
      if (!s.scan) return;
      const i = r.tap("Digit1")
        ? 1
        : r.tap("Digit2")
          ? 2
          : r.tap("Digit3")
            ? 3
            : r.tap("Digit4")
              ? 4
              : 0;
      if (!i) return;
      const cost = [0, 2, 3, 2, 4][i];
      if (cost > r.ram || (i === 2 && !car) || (i === 3 && !nearest)) {
        r.tell("LINK UNAVAILABLE");
        return;
      }
      r.ram -= cost;
      s.live.boost = Math.min(1, s.live.boost + 0.2);
      if (i === 1) r.overrideUntil = r.t + 7;
      if (i === 2) {
        r.brakeUntil = r.t + 4;
        r.heldCar = car;
        r.horn = r.t;
        r.sound.play("horn");
      }
      if (i === 3 && nearest) {
        nearest.broken = true;
        nearest.body.applyImpulse({ x: 1, y: 12, z: 1 }, true);
        erupt(nearest.pos);
      }
      if (i === 4) {
        r.glitchUntil = r.t + 4;
        r.cheer = r.t;
        for (const drone of r.drones)
          if (drone.pos.distanceTo(r.p) < 50 && drone.aggro) {
            drone.dead = r.t + 12;
            drone.aggro = false;
            r.dronesDown++;
          }
      }
      r.sound.play("sense");
    },
    draw() {
      if (r.t < until)
        for (let i = 0; i < 150; i++) {
          const f = ((r.t - burst) * 0.57 + i / 150) % 1,
            a = i * 2.4,
            w = f * (1 + (i % 6) * 0.4);
          spray.put(
            p.x + w * Math.sin(a),
            0.15 + (6 + (i % 4)) * 4 * f * (1 - f),
            p.z + w * Math.cos(a),
            0.057,
            0.17,
            0.057,
            0x88eeff,
            0,
            0,
            0,
            2,
          );
        }
      spray.finish();
    },
  };
}
