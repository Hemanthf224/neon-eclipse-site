import { contacts } from "./SurfaceDetail";
import * as T from "three";
import {
  Run,
  Batch,
  V,
  cyan,
  gold,
  pink,
  black,
  sphere,
  pi,
  clamp,
  damp,
  state,
  zero,
} from "../runtime";
import { civilian } from "../shaders/EnvironmentAndAtmosphere";
import { steppedPose } from "../store/gameStore";
import { inkHull } from "../shaders/SpiderVerseMaterial";
export enum Behavior {
  WALK,
  WAIT_CROSSWALK,
  IDLE_SOCIAL,
  FILM_AND_CHEER,
  DODGE_FLEE,
  VENDOR_AMBIENT,
}
const defaultGreen = (axis: number, t: number) =>
  Math.floor(t / 8) % 2 === axis && t % 8 < 7;
export function neighborhood(r: Run) {
  const shoes = contacts(r, 180);
  const green = (axis: number, t: number) =>
    defaultGreen(axis, t + (r.overrideUntil > t ? 8 : 0));
  const people = Array.from({ length: 144 }, (_, i) => {
    const axis = i >= 76 ? 0 : i % 2,
      side = i % 4 < 2 ? -1 : 1;
    return {
      i,
      axis,
      side,
      lane:
        i >= 136
          ? -40 + side * (6.74 + (i % 2) * 0.24)
          : i >= 124
            ? -600 + side * 5.56
            : i >= 76
              ? -480 - (Math.floor((i - 76) / 6) % 8) * 40 + side * 5.76
              : (i < 20 ? 0 : ((i % 11) - 5) * 40) +
                side * (6.6 + (i % 3) * 0.31),
      u:
        i >= 136
          ? 14 + (((i - 136) * 13) % 66)
          : i >= 124
            ? 11 + (((i - 124) * 19) % 140)
            : i >= 76
              ? ((i * 71) % 167) + 12
              : i < 20
                ? i * 6 - 34
                : ((i * 83) % 470) - 235,
      dir: i % 3 === 0 ? -1 : 1,
      pos: new V(),
      yaw: 0,
      mode: Behavior.WALK,
      lock: 0,
      offset: 0,
      shouted: -10,
    };
  });
  const limbs = new Batch(
      r.scene,
      1200,
      new T.SphereGeometry(1, 7, 5).scale(0.63, 0.61, 0.63),
    ),
    heads = new Batch(r.scene, 145, sphere),
    canopies = new Batch(r.scene, 80, new T.ConeGeometry(1, 1, 10)),
    signals = new Batch(r.scene, 600);
  const contour = new T.InstancedMesh(
    limbs.mesh.geometry,
    inkHull(0.045),
    1200,
  );
  contour.instanceMatrix = limbs.mesh.instanceMatrix;
  contour.frustumCulled = false;
  r.scene.add(contour);
  const point = new V(),
    f = new V(),
    q = new T.Quaternion(),
    up = new V(0, 1, 0),
    temp = new V();
  const kiosks = new Batch(r.scene, 160);
  for (const a of people)
    if (a.i % 13 === 0) {
      const x = a.axis ? a.u : a.lane,
        z = a.axis ? a.lane : a.u;
      const X = x + (a.axis ? 0 : a.side * 1.2),
        Z = z + (a.axis ? a.side * 1.2 : 0);
      kiosks.put(X, 0.48, Z, 2.08, 0.95, 1.34, 0x301943);
      kiosks.put(X, 1.03, Z, 2.17, 0.1, 1.38, gold, 0, 0, 0, 3);
      kiosks.put(X, 2.46, Z, 2.44, 0.21, 1.85, pink, 0, 0, 0, 3);
      for (const k of [-1, 1])
        kiosks.put(X + k * 0.93, 1.72, Z, 0.066, 1.56, 0.07, black);
    }
  kiosks.finish();
  const palette = [0x883b2e, 0x354a67, 0x584058, 0x385a51, 0x9d7837, 0x6d3446];
  function step(dt: number) {
    const s = state(),
      l = s.live;
    for (const c of r.cars) {
      if (!c.auto) continue;
      const p = c.body.translation(),
        u = c.axis ? p.x : p.z;
      const next = Math.round((u + c.dir * 15) / 40) * 40,
        dist = (next - u) * c.dir;
      let cap = 11 + (Math.abs(c.lane) % 4);
      if (!green(c.axis, r.t) && dist >= 8 && dist < 26)
        cap = Math.min(cap, Math.max(0, (dist - 9) * 1.38));
      f.set(c.axis ? c.dir : 0, 0, c.axis ? 0 : c.dir);
      point.copy(p).addScaledVector(f, 2.2);
      const ray = r.cast(point, f, 15, c.body, false);
      if (ray)
        cap = Math.min(cap, Math.max(0, (ray.timeOfImpact - 1.1) * 1.42));
      if (
        temp.copy(r.p).sub(p).dot(f) > 0 &&
        temp.lengthSq() < 34 &&
        Math.abs(c.axis ? temp.z : temp.x) < 1.9
      )
        cap = 0;
      if (c === r.heldCar && r.brakeUntil > r.t) cap = 0;
      c.v = damp(c.v, cap, cap < c.v ? 6 : 1.65, dt);
      if (c.v < 0.7 && green(c.axis, r.t)) {
        c.blocked += dt;
        if (c.blocked > 2.8 && point.distanceTo(r.p) < 21) {
          r.sound.play("horn");
          c.blocked = 0;
        }
      } else c.blocked = 0;
      const off = c.lane - (c.axis ? p.z : p.x);
      temp.copy(f).multiplyScalar(c.v);
      if (c.axis) temp.z = off * 2;
      else temp.x = off * 2;
      temp.y = clamp((0.74 - p.y) * 9, -8, 4);
      c.body.setGravityScale(0, false);
      c.body.setLinvel(temp, true);
      c.body.setRotation(q.setFromAxisAngle(up, -c.yaw), false);
      if (Math.abs(u) > 198 || p.y < -4) {
        c.body.setTranslation(
          point.set(
            c.axis ? -c.dir * 193 : c.lane,
            0.75,
            c.axis ? c.lane : -c.dir * 193,
          ),
          true,
        );
      }
    }
    walk(dt);
  }
  const names = [
    "June",
    "Arin",
    "Max",
    "Leo",
    "Imani",
    "Cora",
    "Mika",
    "Alma",
    "Eli",
    "Theo",
    "Dana",
    "Ari",
    "Danae",
    "Bea",
    "Toni",
    "Rae",
  ];
  function walk(dt: number) {
    let closest = 33;
    r.byName = "";
    const l = state().live;
    for (const a of people) {
      const { i, axis, lane, dir } = a;
      const x = axis ? a.u : lane,
        z = axis ? lane : a.u;
      const d = (r.p.x - x) ** 2 + (r.p.z - z) ** 2;
      const crossing = (Math.round((a.u + dir * 9) / 40) * 40 - a.u) * dir;
      // Each commuter stops at a regular bay on their block. Market vendors
      // keep their own pitches, other pedestrians cross on the green.
      const shift = (Math.floor((r.t + i * 2.21) / 38) + i) % 3;
      const stopAt = shift === 0 ? 12 : shift === 1 ? 28 : 18;
      const waiting =
        Math.abs(a.u - 40 * Math.floor(a.u / 40) - stopAt) < 0.68 &&
        (r.t + i * 5) % 11 < 6;
      if (d < closest) {
        closest = d;
        r.byPos.copy(a.pos);
        const routine =
          i % 13 === 0 ? "Market" : ["Café", "Station", "Kiosk"][shift];
        r.byName =
          names[i % names.length] +
          " · " +
          (r.sprinting && d < 10
            ? "Watch it!"
            : l.swinging
              ? "Look up!"
              : state().weather === "CYBER_RAIN_NIGHT"
                ? "Need a lift?"
                : r.storyChapter === 8
                  ? "Another outage?"
                  : routine);
      }
      const flee =
        (d < 8 && r.sprinting && r.p.y < 3) ||
        (d < 42 &&
          r.car &&
          l.speed > 3 &&
          (!r.car.root.userData.pedal || d < 12)) ||
        (d < 160 && (r.t - r.blast < 1.4 || r.t - r.horn < 1.4));
      if (flee) {
        a.mode = Behavior.DODGE_FLEE;
        a.lock = r.t + 0.84;
      } else if (r.t > a.lock) {
        if (d < 215 && (l.swinging || r.perch || r.t - r.cheer < 2)) {
          a.mode = Behavior.FILM_AND_CHEER;
          a.lock = r.t + 1.65;
        } else if (i % 13 === 0) a.mode = Behavior.VENDOR_AMBIENT;
        else if (waiting) a.mode = Behavior.IDLE_SOCIAL;
        else if (crossing > 6 && crossing < 7 && !green(axis, r.t))
          a.mode = Behavior.WAIT_CROSSWALK;
        else if (
          (i % 7 === 3 || i % 7 === 4) &&
          (r.t + Math.floor(i / 7)) % 17 < 3
        )
          a.mode = Behavior.IDLE_SOCIAL;
        else a.mode = Behavior.WALK;
      }
      const run = a.mode === Behavior.DODGE_FLEE,
        film = a.mode === Behavior.FILM_AND_CHEER;
      if ((run || film) && r.t - a.shouted > 3) {
        r.fx(a.pos, run ? "!" : "WHOA!");
        a.shouted = r.t;
      }
      // Pass on the pavement without walking through the line of trees.
      const walkway = i >= 76 && Math.abs(x + 600) < 8;
      // Curve the walking line past the open fronts of the workshop,
      // classroom, clinic and council instead of clipping through the glass.
      const bay =
        !axis && a.side < 0
          ? Math.abs(lane + 46) < 2
            ? Math.abs(Math.abs(z) - 54)
            : Math.abs(lane - 34) < 2
              ? Math.abs(z - 15)
              : Math.abs(lane - 154) < 2
                ? Math.abs(z - 50)
                : 100
          : 100;
      const offset =
        bay < 9
          ? (1 - T.MathUtils.smoothstep(bay, 4, 9)) *
            (Math.round(lane / 40) * 40 - 3.91 - lane)
          : walkway
            ? a.side * (run ? 0.75 : 0.51 + 0.1 * (i % 3))
            : run
              ? a.side * 0.76
              : 0;
      a.offset = damp(a.offset, offset, 8, dt);
      a.pos.set(x + (axis ? 0 : a.offset), 0, z + (axis ? a.offset : 0));
      a.yaw =
        film || a.mode === Behavior.IDLE_SOCIAL
          ? Math.atan2(r.p.x - x, r.p.z - z)
          : axis
            ? (dir * pi) / 2
            : dir > 0
              ? 0
              : pi;
      if (run || a.mode === Behavior.WALK)
        a.u += dt * dir * (run ? 5 : 1.23 + (i % 4) * 0.16);
      if (Math.abs(a.u) > 199) a.u *= -0.98;
    }
  }
  const foreground = Array.from({ length: 16 }, (_, i) => {
    const root = new T.Group();
    r.scene.add(root);
    root.updateMatrixWorld = function (force) {
      if (this.visible)
        T.Object3D.prototype.updateMatrixWorld.call(this, force);
    };
    return {
      root,
      person: -1,
      female: i % 2 === 0,
      variant: i % 4,
      animate: civilian(root, i % 2 === 0, false, i % 4 > 1),
    };
  });
  function draw() {
    // Keep each close pedestrian on the same rig as the camera moves.
    for (const slot of foreground)
      if (
        slot.person >= 0 &&
        people[slot.person].pos.distanceToSquared(r.p) > 35 ** 2
      )
        slot.person = -1;
    for (const slot of foreground) slot.root.visible = false;
    const t =
      state().visualMode === "SPIDER_VERSE_NPR" ? steppedPose(r.t) : r.t;
    for (const a of people) {
      const { i, pos: p, yaw, mode } = a;
      if (r.p.distanceToSquared(p) > 115 ** 2) continue;
      const pavement = Math.abs(a.u - 40 * Math.round(a.u / 40)) > 8;
      shoes.put(p.x, p.z, 0.81, 0.99, pavement ? 0.115 : 0.035, yaw, 0.58);
      const col = palette[i % 6],
        film = mode === Behavior.FILM_AND_CHEER,
        run = mode === Behavior.DODGE_FLEE;
      if (p.distanceToSquared(r.p) < 35 ** 2) {
        const slot =
          foreground.find((o) => o.person === i) ??
          foreground.find((o) => o.person < 0 && o.variant === i % 4) ??
          foreground.find((o) => o.person < 0 && o.female === (i % 2 === 0));
        if (slot) {
          if (slot.person !== i) {
            slot.person = i;
            slot.root.rotation.y = yaw + pi;
          }

          slot.root.visible = true;
          slot.root.position.copy(p);
          slot.root.position.y = 0.98;
          const delta = yaw + pi - slot.root.rotation.y;
          slot.root.rotation.y +=
            Math.atan2(Math.sin(delta), Math.cos(delta)) * 0.23;
          const size = 0.934 + (i % 7) * 0.019;
          slot.root.scale.setScalar(size);
          slot.root.position.y = 0.97 * size + (pavement ? 0.094 : 0);
          if (
            slot.animate(
              true,
              t,
              run ? 1 : mode === Behavior.WALK ? 0.5 : 0,
              i,
              film,
              film ? 0.18 : 0,
            )
          ) {
            if (film)
              limbs.put(
                p.x + 0.34 * Math.cos(yaw) + 0.32 * Math.sin(yaw),
                1.69 * size,
                p.z - 0.34 * Math.sin(yaw) + 0.32 * Math.cos(yaw),
                0.15,
                0.27,
                0.06,
                gold,
                yaw,
              );
            else if (state().weather === "CYBER_RAIN_NIGHT" && i % 2 === 1) {
              canopies.put(p.x, 2.16, p.z, 0.73, 0.32, 0.73, col);
              limbs.put(p.x + 0.26, 1.64, p.z, 0.024, 1, 0.024, black);
            }
            continue;
          }
        }
      }
      const gait =
        run || mode === Behavior.WALK
          ? Math.sin(t * (run ? 16 : 7) + i) * 0.67
          : 0;
      const dx = Math.cos(yaw),
        dz = -Math.sin(yaw);
      limbs.put(p.x, 1.1, p.z, 0.49, 0.64, 0.33, col, yaw);
      heads.put(
        p.x,
        1.61,
        p.z,
        0.146,
        0.182,
        0.15,
        [0xfaab7a, 0x8b4b35, 0xcc815b][i % 3],
      );
      limbs.put(
        p.x + dz * 0.025,
        1.745,
        p.z - dx * 0.025,
        0.318,
        0.188,
        0.315,
        0x241925,
        yaw,
        0,
        0,
        2.5,
      );
      limbs.put(
        p.x + dz * 0.23,
        1.15,
        p.z - dx * 0.23,
        0.38,
        0.52,
        0.21,
        black,
        yaw,
      );
      for (const k of [-1, 1]) {
        limbs.put(
          p.x + dx * k * 0.13,
          0.439,
          p.z + dz * k * 0.13,
          0.172,
          0.827,
          0.175,
          black,
          yaw,
          gait * k,
        );
        limbs.put(
          p.x + dx * k * 0.325,
          film ? 1.56 : 1.05,
          p.z + dz * k * 0.325,
          0.126,
          0.59,
          0.15,
          col,
          yaw,
          film ? 0.53 : -gait * k,
        );
      }
      if (film)
        limbs.put(
          p.x + 0.32 * dx,
          1.92,
          p.z + 0.32 * dz,
          0.164,
          0.286,
          0.06,
          gold,
          yaw,
          0,
          0,
          4,
        );
      else if (state().weather === "CYBER_RAIN_NIGHT" && i % 4 === 1) {
        canopies.put(p.x, 2, p.z, 0.69, 0.31, 0.69, col);
        limbs.put(p.x + 0.25, 1.62, p.z, 0.026, 1, 0.026, black);
      }
    }
    shoes.finish();
    limbs.finish();
    contour.visible = state().visualMode === "SPIDER_VERSE_NPR";
    contour.count = limbs.mesh.count;
    heads.finish();
    canopies.finish();
    for (let i = -5; i <= 5; i++)
      for (let j = -6; j <= 6; j++) {
        if ((i * 40 - r.p.x) ** 2 + (j * 40 - r.p.z) ** 2 > 115 ** 2) continue;
        for (let axis = 0; axis < 2; axis++) {
          const x = i * 40 + (axis ? 6 : -6),
            z = j * 40 - 6;
          signals.put(x, 2, z, 0.098, 4, 0.098, black);
          signals.put(x, 4, z, 0.47, 0.79, 0.46, black);
          signals.put(
            x,
            4,
            z,
            0.52,
            0.34,
            0.52,
            green(axis, r.t) ? 0x35ff8b : pink,
            0,
            0,
            0,
            4,
          );
        }
      }
    signals.finish();
  }
  return { step, draw, walk };
}
