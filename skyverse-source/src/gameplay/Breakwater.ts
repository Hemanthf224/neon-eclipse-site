import * as T from "three";
import {
  Run,
  group,
  part,
  add,
  basic,
  label,
  pi,
  clamp,
  damp,
  Batch,
  V,
  cyan,
  gold,
  black,
} from "../runtime";

// Closed arc-length path. Gate progression is based on forward crossings,
// never a radius around the finish line.
export class Timing {
  distance = 0;
  gate = 1;
  laps = 0;
  invalid = false;
  constructor(public length: number) {}
  cross(metres: number, onCourse: boolean) {
    if (metres < 0 || metres > 12) return;
    this.distance += metres;
    if (!onCourse) this.invalid = true;
    while (this.distance >= (this.gate * this.length) / 16) {
      if (this.gate % 16 === 0) {
        if (!this.invalid) this.laps++;
        this.invalid = false;
      }
      this.gate++;
    }
  }
}
export function circuit(
  r: Run,
  finish: (mode: string, time: number, place: number) => void,
) {
  const scene = group(r.scene),
    track = new T.CatmullRomCurve3(
      [
        [-195, 100],
        [-180, -150],
        [-95, -252],
        [80, -245],
        [170, -145],
        [110, -20],
        [225, 115],
        [162, 234],
        [-85, 235],
        [-196, 180],
      ].map(([x, z]) => new V(x + 1300, 38, z)),
      true,
    );
  track.arcLengthDivisions = 1800;
  const length = track.getLength(),
    p = new V(),
    t = new V(),
    aim = new V();
  function point(m: number, lane: number, out: T.Vector3) {
    const f = (((m / length) % 1) + 1) % 1;
    track.getPointAt(f, out);
    track.getTangentAt(f, t);
    out.x -= t.z * lane;
    out.z += t.x * lane;
    return Math.atan2(t.x, -t.z);
  }
  const batch = new Batch(scene, 12500);
  const n = 384,
    ds = length / n;
  for (let i = 0; i < n; i++) {
    const d = i * ds,
      yaw = point(d, 0, p);
    batch.put(p.x, p.y - 0.18, p.z, 23, 0.35, ds + 1.5, 0x343448, -yaw);
    if (i % 2 === 0)
      batch.put(p.x, p.y + 0.025, p.z, 0.15, 0.03, 3, 0xeeeecc, -yaw);
    for (const k of [-1, 1]) {
      point(d, k * 10, p);
      batch.put(
        p.x,
        p.y + 0.03,
        p.z,
        1.5,
        0.08,
        ds + 0.48,
        i % 2 ? 0xed5031 : 0xffe9c6,
        -yaw,
      );
      point(d, k * 11.5, p);
      batch.put(p.x, p.y + 0.75, p.z, 0.48, 1.5, ds + 1.2, 0x183047, -yaw);
      batch.put(
        p.x,
        p.y + 1.54,
        p.z,
        0.54,
        0.08,
        ds + 1,
        k === 1 ? cyan : gold,
        -yaw,
        0,
        0,
        2,
      );
    }
    if (i % 8 === 0) {
      point(d, 13, p);
      batch.put(p.x, 43, p.z, 0.14, 10, 0.14, 0x3f394a, -yaw);
      batch.put(p.x, 48, p.z, 1.8, 0.36, 1.18, 0xffde94, -yaw, 0, 0, 4);
    }
    if (i < 55 || i > 348 || (i > 121 && i < 149)) {
      for (let row = 0; row < 7; row++) {
        point(d, 15 + row * 1.26, p);
        batch.put(
          p.x,
          39 + row * 0.68,
          p.z,
          1.5,
          0.78,
          ds + 0.4,
          0x344457,
          -yaw,
        );
        for (let j = 0; j < 5; j++) {
          point(d + j * 0.68, 15 + row * 1.26, p);
          batch.put(
            p.x,
            39.9 + row * 0.68,
            p.z,
            0.48,
            0.9,
            0.43,
            [0x232442, 0xeeae79, 0xc85446, 0x158e92, 0xf6dfcc][
              (i * 17 + row * 3 + j * j) % 5
            ],
            -yaw,
          );
        }
      }
      point(d, 19, p);
      batch.put(p.x, 48.1, p.z, 14, 0.45, ds + 0.75, 0x284050, -yaw, 0, -0.12);
      if (i % 4 === 0) {
        point(d, 24, p);
        batch.put(p.x, 43, p.z, 0.4, 10, 0.43, 0x443546, -yaw);
      }
    }
    if (i % 24 === 0) {
      point(d, 0, p);
      batch.put(p.x, p.y + 7, p.z, 24, 1.5, 0.7, 0x142037, -yaw);
      for (const k of [-1, 1]) {
        point(d, k * 11, p);
        batch.put(p.x, p.y + 3.5, p.z, 0.48, 7, 0.5, 0x294568, -yaw);
      }
      point(d, 0, p);
      const board = part(
        scene,
        new T.MeshBasicMaterial({
          map: label(
            i ? "SECTOR   /   " + i / 24 : "BREAKWATER    /    GP",
            "#ffdaad",
          ),
          side: T.DoubleSide,
        }),
        p.x,
        p.y + 7,
        p.z,
        9,
        1.35,
        0.1,
        new T.PlaneGeometry(),
      );
      board.rotation.y = -yaw;
    }
    if (i % 4 === 0) {
      point(d, -35 - (i % 7) * 4, p);
      const h = 8 + ((i * 31) % 47);
      batch.put(p.x, 38 + h * 0.5, p.z, 18, h, 16, 0x36425e, -yaw);
      for (let j = 0; j < 4; j++)
        batch.put(
          p.x,
          39 + h * 0.22 * j,
          p.z,
          18.25,
          0.38,
          16.25,
          j % 2 ? 0xffba81 : 0x60dbec,
          -yaw,
        );
    }
  }
  batch.put(1300, 37, 0, 1600, 1, 1600, 0x16334b);
  batch.finish();
  const racers = [0x23efdd, 0xff6644, 0xfac943, 0x8666ff, 0xc3def8].map(
    (color, i) => {
      const root = group(scene),
        paint = basic(color),
        carbon = basic(0x0c1122);
      const enamel = new T.MeshStandardMaterial({
        color,
        roughness: 0.32,
        metalness: 0.34,
        emissive: color,
        emissiveIntensity: 0.2,
      });
      part(
        root,
        enamel,
        0,
        0.83,
        1.11,
        0.52,
        0.43,
        1.46,
        new T.SphereGeometry(1, 16, 9),
      );
      part(root, carbon, 0, 1.14, 1.91, 1.93, 0.04, 0.37);
      part(root, basic(0xff2900, 4), 0, 0.43, 2.17, 0.23, 0.12, 0.07);
      for (const side of [-1, 1]) {
        part(root, carbon, side * 0.52, 0.37, 2.13, 0.06, 0.22, 0.43);
        part(root, enamel, side * 0.96, 1.03, 1.97, 0.05, 0.44, 0.62);
        part(root, carbon, side * 0.91, 0.5, 0.66, 0.05, 0.23, 1.28);
        part(
          root,
          basic(0xffcc66),
          side * 0.974,
          1.06,
          1.96,
          0.063,
          0.06,
          0.59,
        );
      }
      part(root, carbon, 0, 0.24, 0, 1.55, 0.16, 4.3);
      part(root, paint, 0, 0.55, 0.27, 1.05, 0.62, 2.54);
      part(root, paint, 0, 0.43, -1.61, 0.4, 0.33, 1.92);
      part(root, carbon, 0, 0.25, -2.32, 2.1, 0.13, 0.48);
      part(root, enamel, 0, 1.04, 1.98, 1.94, 0.14, 0.48);
      for (const k of [-1, 1]) {
        part(root, carbon, k * 0.77, 0.69, 1.98, 0.09, 0.72, 0.45);
        part(root, paint, k * 0.63, 0.45, 0.37, 0.51, 0.48, 1.68);
        for (const z of [-1.48, 1.43]) {
          part(root, carbon, k * 0.68, 0.39, z, 0.97, 0.08, 0.15);
          part(
            root,
            carbon,
            k * 0.97,
            0.43,
            z,
            0.425,
            0.47,
            0.425,
            new T.CylinderGeometry(1, 1, 1, 16),
          ).rotation.z = pi / 2;
          part(
            root,
            paint,
            k * 1.214,
            0.43,
            z,
            0.24,
            0.03,
            0.24,
            new T.CylinderGeometry(1, 1, 1, 12),
          ).rotation.z = pi / 2;
        }
      }
      part(root, carbon, 0, 0.86, -0.22, 0.78, 0.25, 0.96);
      part(
        root,
        basic(0xffcb86),
        0,
        1.05,
        -0.29,
        0.29,
        0.32,
        0.3,
        new T.SphereGeometry(1, 12, 8),
      );
      return { root, meter: new Timing(length), v: 0, lane: 0, i };
    },
  );
  scene.visible = false;
  let remaining = 0,
    time = 0,
    mode = "",
    laps = 1,
    place = 1;
  const hud = document.getElementById("racehud")!;
  return {
    start(kind: string, qualifying = 0) {
      mode = kind;
      laps = kind === "Grand Prix" ? 3 : 1;
      remaining = 3;
      time = 0;
      scene.visible = r.racing = true;
      racers.forEach((a) => {
        a.meter = new Timing(length);
        const grid =
          qualifying > 0
            ? Math.min(4, Math.max(0, Math.floor((qualifying - 21) * 0.8)))
            : 4;
        const place =
          laps === 1 ? 0 : a.i === 0 ? grid : a.i <= grid ? a.i - 1 : a.i;
        a.meter.distance = -Math.floor(place / 2) * 7;
        a.lane = place % 2 ? 3 : -3;
        a.v = 0;
        a.root.visible = !a.i || laps === 3;
      });
    },
    leave() {
      scene.visible = r.racing = false;
      hud.textContent = "";
    },
    draw(dt: number) {
      const car = racers[0];
      remaining -= dt;
      if (remaining < 0) time += dt;
      for (const a of racers) {
        if (!a.root.visible) continue;
        if (remaining <= 0) {
          const ai = a.i !== 0,
            steer = Number(r.down("KeyD")) - Number(r.down("KeyA"));
          a.lane = ai
            ? damp(
                a.lane,
                Math.sin(a.meter.distance * 0.012 + a.i * 2) * 5,
                2,
                dt,
              )
            : clamp(a.lane + steer * dt * 11, -10.65, 10.65);
          const bend =
            point(a.meter.distance, 0, p) - point(a.meter.distance + 26, 0, p);
          const turn = Math.abs(Math.sin(bend));
          const target = ai
            ? 68 - a.i * 1.75 - turn * 39
            : r.down("KeyS") || r.down("Space")
              ? 0
              : r.down("KeyW")
                ? 79
                : 0;
          a.v = damp(
            a.v,
            target,
            a.v < target ? 0.54 : !ai && r.down("KeyS") ? 3 : 0.68,
            dt,
          );
          if (!ai) {
            a.lane = clamp(
              a.lane -
                Math.sin(bend) * dt * a.v * 0.22 -
                (steer ? 0 : a.lane * dt * 0.64),
              -10.65,
              10.65,
            );
            if (Math.abs(a.lane) > 9.35) a.v *= Math.exp(-dt * 2.4);
          }
          for (const b of racers)
            if (
              b !== a &&
              b.root.visible &&
              Math.abs(a.lane - b.lane) < 2.25 &&
              b.meter.distance > a.meter.distance &&
              b.meter.distance - a.meter.distance < 4.7
            ) {
              a.v = Math.min(a.v, b.v * 0.93);
              a.lane += a.lane > b.lane ? 0.1 : -0.1;
            }
          a.meter.cross(a.v * dt, Math.abs(a.lane) < 11);
        }
        const yaw = point(a.meter.distance, a.lane, a.root.position);
        a.root.rotation.y = -yaw;
      }
      place =
        1 +
        racers
          .slice(1)
          .filter(
            (a) => a.root.visible && a.meter.distance > car.meter.distance,
          ).length;
      point(car.meter.distance - 8, car.lane, r.camera.position);
      r.camera.position.y += 3.45;
      point(car.meter.distance + 11, car.lane, aim);
      aim.y += 0.7;
      r.camera.lookAt(aim);
      r.camera.fov = 65 + car.v * 0.18;
      r.camera.updateProjectionMatrix();
      hud.textContent =
        remaining > 0
          ? "BREAKWATER   /   " + Math.ceil(remaining)
          : mode.toUpperCase() +
            "   •   LAP " +
            (car.meter.laps + 1) +
            "/" +
            laps +
            "   •   " +
            Math.round(car.v * 3.6) +
            " KM/H   •   " +
            time.toFixed(2) +
            " s   •   GATE " +
            (1 + ((car.meter.gate - 1) % 16)) +
            "/16" +
            (laps > 1 ? "   •   P" + place + "/5" : "");
      if (car.meter.laps >= laps) finish(mode, time, place);
    },
  };
}
