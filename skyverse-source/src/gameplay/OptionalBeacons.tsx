import * as T from "three";
import {
  Run,
  V,
  add,
  group,
  part,
  pink,
  black,
  cyan,
  gold,
  pi,
  basic,
  state,
  clamp,
  damp,
  type Drone,
} from "../runtime";
import { steppedPose } from "../store/gameStore";
import { inkHull } from "../shaders/SpiderVerseMaterial";
export const beacons = [
  new V(0, 1, 45),
  new V(198, 1, 182),

  new V(-40, 1, -88),
  new V(-100, 1, 63),
];
export const routes = [
  "FREE ROAM",
  "SKY CIRCUIT",
  "PORT RUSH",
  "DRONE SWARM",
  "ROOF SPRINT",
];
export function missions(r: Run) {
  const pinkM = basic(pink, 5),
    metal = basic(0x463379),
    dark = basic(black),
    blue = basic(cyan, 4),
    goldM = basic(gold, 4),
    hull = inkHull(0.043);
  const circle = new T.TorusGeometry(1, 0.049, 6, 48);
  const bots = r.bots.map((p, i) => {
    const g = group(r.scene, p.x, p.y, p.z);
    part(g, goldM, 0, 0, 0, 0.64, 0.64, 0.64, new T.OctahedronGeometry());
    part(g, blue, 0, 0, 0, 0.96, 0.96, 0.96, circle);
    for (const k of [-1, 1]) part(g, dark, k * 0.49, 0, 0, 0.31, 0.16, 0.33);
    return g;
  });
  for (let i = 0; i < 10; i++)
    r.rings.push(
      new V(
        Math.sin(i * 0.87) * 2,
        7 + Math.sin(i * 0.94) * 3 + i * 0.86,
        32 - i * 24,
      ),
    );
  for (let i = 0; i < 11; i++)
    r.gates.push(
      new V(
        i % 3 === 0 ? 198 : 201,
        i === 0 ? 2 : i === 1 ? 5 : 7,
        155 - i * 31,
      ),
    );
  const hoops = r.rings.map((p) =>
    part(r.scene, blue, p.x, p.y, p.z, 5, 5, 5, circle),
  );
  const gates = r.gates.map((p) => {
    const g = group(r.scene, p.x, p.y, p.z);
    for (const k of [-1, 1]) part(g, blue, k * 6, 1, 0, 0.28, 8, 0.28);
    part(g, goldM, 0, 5, 0, 12, 0.2, 0.26);
    return g;
  });
  const chassis = new T.IcosahedronGeometry(1, 1),
    lens = new T.SphereGeometry(1, 12, 8);
  const units = Array.from({ length: 10 }, (_, i) => {
    const home = new V(
      [1, -3, 4, -40, 40, 80, -120, 160, -80, 0][i],
      4 + (i % 3) * 3,
      [30, 14, -6, 47, 20, -105, 80, 58, 0, -144][i],
    );
    const d: Drone = {
      home,
      pos: home.clone(),
      hp: 3,
      fire: 2 + i * 0.25,
      dead: 0,
      aggro: false,
      stun: 0,
    };
    r.drones.push(d);
    const g = group(r.scene),
      w = group(g);
    part(w, metal, 0, 0, 0, 0.73, 0.33, 0.48, chassis);
    part(w, hull, 0, 0, 0, 0.73, 0.33, 0.48, chassis);
    part(w, dark, 0, -0.04, 0.39, 0.49, 0.189, 0.15, lens);
    part(w, pinkM, 0, -0.04, 0.51, 0.23, 0.078, 0.074, lens);
    part(w, goldM, 0, -0.04, 0.56, 0.048, 0.048, 0.039, lens);
    for (const k of [-1, 1]) {
      part(w, dark, k * 0.76, 0.04, 0, 0.46, 0.095, 0.32, chassis);
      part(w, metal, k * 0.56, 0.04, 0, 0.116, 0.49, 0.27).rotation.z =
        k * 0.51;
      part(w, pinkM, k * 0.89, 0.1, 0, 0.41, 0.41, 0.41, circle).rotation.x =
        pi / 2;
    }
    const cone = part(
      g,
      new T.MeshBasicMaterial({
        color: pink,
        transparent: true,
        opacity: 0.19,
        depthWrite: false,
      }),
      0,
      -1.95,
      1.05,
      1,
      1,
      1,
      new T.ConeGeometry(1.3, 4.5, 12, 1, true),
    );
    cone.rotation.x = -0.46;
    const wrap = group(g);
    for (let i = 0; i < 5; i++)
      part(wrap, blue, 0, 0, 0, 1.17, 0.63, 0.75, circle).rotation.x = i * 0.76;
    return { g, w, cone, wrap };
  });
  const shots = Array.from({ length: 26 }, () => ({
    g: part(r.scene, pinkM, 0, 0, 0, 0.16, 0.16, 0.79),
    v: new V(),
    life: 0,
    friendly: false,
  }));
  let index = 0,
    cool = 0,
    combo = 0,
    count = 0,
    start = 0,
    done = false,
    dodge = 0,
    mode = 0;
  const temp = new V(),
    to = new V();
  function projectile(p: T.Vector3, v: T.Vector3, friendly: boolean) {
    const obj = shots[index++ % shots.length];
    obj.g.position.copy(p);
    obj.g.material = friendly ? blue : pinkM;
    obj.v.copy(v);
    obj.life = 1.4;
    obj.friendly = friendly;
    obj.g.lookAt(temp.copy(p).add(v));
  }
  function damage(d: Drone, n: number) {
    if (d.dead > r.t) return;
    d.aggro = true;
    d.hp -= n;
    d.stun = r.t + 1.2;
    const l = state().live;
    l.combo++;
    l.style += 100 * l.combo;
    combo = r.t;
    if (d.hp <= 0) {
      d.dead = r.t + 25;
      r.dronesDown++;
      r.cheer = r.t;
      r.sound.play("explosion");
      r.fx(d.pos, "KRAK!", pink, true);
      r.shake = 0.22;
      if (r.dronesDown % 3 === 0) {
        state().impact("finisher");
        r.sound.play("finisher");
      }
    } else {
      r.sound.play("punch");
      r.fx(d.pos, "POW!");
      r.hitstop = 0.03;
    }
  }
  r.attack = (kind) => {
    if (cool > r.t && kind !== "slam") return;
    if (kind === "slam") {
      for (const d of r.drones) if (d.pos.distanceTo(r.p) < 15) damage(d, 4);
      return;
    }
    let best: Drone | undefined,
      cost = kind === "strike" ? 21 : 50;
    for (const d of r.drones) {
      if (d.dead > r.t) continue;
      const v = to.subVectors(d.pos, r.p),
        dist = v.length();
      if (dist < cost && v.dot(r.forward) > dist * 0.31) {
        best = d;
        cost = dist;
      }
    }
    if (kind === "strike") {
      if (!best) return;
      r.body.setLinvel(
        to.subVectors(best.pos, r.p).normalize().multiplyScalar(28),
        true,
      );
      damage(best, 2);
    } else {
      to.copy(best ? best.pos : r.forward);
      if (best) to.sub(r.p);
      projectile(r.p, to.normalize().multiplyScalar(64), true);
      r.sound.play("thwip");
    }
    cool = r.t + 0.22;
  };
  function roof(x: number, z: number) {
    const target = r.targets.find((t) => t.x === x - 9 && t.z === z + 9)!;
    return new V(x, target.y + 1, z);
  }
  const parkour = [-140, -180, -220, -260, -300, -340].map((x) => roof(x, 60));
  const checkpoints = parkour.map((p) => {
    const mesh = add(
      r.scene,
      new T.Mesh(new T.TorusGeometry(3, 0.11, 8, 48), goldM),
      p.x,
      p.y - 0.86,
      p.z,
    );
    mesh.rotation.x = pi / 2;
    return mesh;
  });
  const skyline = [roof(20, 60), roof(-60, -100)];
  const roofRings = skyline.map((p) => {
    const mesh = add(
      r.scene,
      new T.Mesh(new T.TorusGeometry(2.45, 0.09, 8, 48), blue),
      p.x,
      p.y - 0.9,
      p.z,
    );
    mesh.rotation.x = pi / 2;
    return mesh;
  });
  function begin(i: number) {
    mode = i;
    r.activeIndex = 0;
    start = r.t;
    r.timer = r.top = r.drift = r.airtime = 0;
    count = r.dronesDown;
    done = false;
    r.status = "";
    state().setMission(i ? routes[i] : null);
    if (i !== 3) {
      for (const d of r.drones) d.aggro = false;
      for (const shot of shots) shot.life = 0;
    }
    r.until = 0;
    r.alert = 0;
    state().live.combo = 0;
    if (i === 1) {
      r.teleport(new V(0, 1.2, 53));
      r.tell("Jump and hold E • Fly through the gold rings", 4);
    }
    if (i === 2) {
      const bike = r.cars[4];
      bike.body.setTranslation(temp.set(198, 0.84, 179), true);
      bike.body.setLinvel(temp.set(0, 0, 0), true);
      bike.yaw = 0;
      bike.v = 0;
      r.teleport(new V(198, 1, 182));
      r.tell("F to ride • follow the neon gates north", 4);
    }
    if (i === 3) {
      r.teleport(skyline[1]);
      let n = 0;
      for (const d of r.drones.slice(0, 3)) {
        d.home.copy(skyline[1]);
        d.home.x += (n - 1) * 5;
        d.home.z -= 9 + n * 2;
        d.home.y += 3 + n++;
        d.pos.copy(d.home);
        d.aggro = true;
        d.dead = 0;
        d.hp = 3;
      }
      r.tell("R fires • V closes in • Shift dodges", 4);
    }
    if (i === 4) {
      r.teleport(roof(-100, 100));
      r.yaw = -Math.PI * 0.25;
      r.tell("Follow gold rooftop rings west", 3);
    }
  }
  function finish() {
    done = true;
    r.status = "CLEARED  +1000";
    state().live.style += 1000;
    r.sound.play("sense");
    r.fx(r.p, "YES!", gold, true);
    r.tell(routes[mode] + " complete • +1000", 4);
    mode = 0;
    state().setMission(null);
    for (const d of r.drones) d.aggro = false;
    for (const shot of shots) shot.life = 0;
  }
  const destinations = [
    new V(0, 1.2, 45),
    new V(-100, 1.2, 63),
    skyline[1],
    new V(198, 1, 182),
    roof(-20, -620).add(new V(8, 0, 7)),
  ];
  const loops = beacons.map((p) => {
    const ring = add(
      r.scene,
      new T.Mesh(new T.TorusGeometry(2.45, 0.068, 8, 48), basic(0x30ffe1, 4)),
      p.x,
      0.12,
      p.z,
    );
    ring.rotation.x = pi / 2;
    const diamond = add(
      r.scene,
      new T.Mesh(new T.OctahedronGeometry(0.36), basic(0x30ffe1, 4)),
      p.x,
      2.7,
      p.z,
    );
    return { ring, diamond };
  });
  function step(dt: number) {
    if (r.indoor) return;
    if (r.tap("KeyX") || r.tap("Digit0")) begin(0);
    r.beacon = 0;
    for (let j = 0; j < 2; j++) {
      roofRings[j].visible = !mode;
      if (!mode && !r.car && r.p.distanceToSquared(skyline[j]) < 6.25) {
        r.beacon = j ? 3 : 1;
        if (r.tap("KeyE") && r.ground && state().unlocked) {
          begin(r.beacon);
          r.beacon = 0;
        }
      }
    }
    for (let i = 0; i < beacons.length; i++) {
      const { ring, diamond } = loops[i];
      ring.visible = diamond.visible = !mode;
      diamond.rotation.y = r.t * 2;
      diamond.position.y = 2.7 + Math.sin(r.t * 2) * 0.24;
      if (!mode && !r.car && r.p.distanceToSquared(beacons[i]) < 6.25) {
        r.beacon = i + 1;
        if (r.tap("KeyE") && r.ground && state().unlocked) {
          begin(i + 1);
          r.beacon = 0;
        }
      }
    }

    for (let i = 0; i < destinations.length; i++)
      if (!r.car && r.tap("Digit" + (i + 5))) {
        begin(0);
        r.teleport(destinations[i]);
        if (i === 4) {
          r.yaw = Math.PI - 0.21;
          r.pitch = 0.27;
          r.tell("NORTH SPIRE  /  Jump south toward Downtown", 3);
        }
      }

    if (r.tap("KeyJ") && !mode) {
      const next = r.bots.findIndex((_, i) => !(state().bots & (1 << i)));
      if (next >= 0) {
        temp.copy(r.bots[next]);
        temp.z += 3.65;
        temp.y += 2.8;
        r.teleport(temp);
        r.pitch = 0.42;
      }
    }
    if (r.slow > 0) dodge = r.t + 0.51;
    if (r.t - combo > 3) state().live.combo = 0;
    state().live.combat = false;
    for (let i = 0; i < r.drones.length; i++) {
      const d = r.drones[i];
      if (d.dead > r.t) continue;
      if (d.hp <= 0) {
        d.hp = 3;
        d.pos.copy(d.home);
        d.aggro = false;
      }
      const distance = d.pos.distanceTo(r.p);
      if (distance < 3 && (r.zip || state().live.swinging || r.diving)) {
        damage(d, 3);
        continue;
      }
      if (r.zip && distance < 5) {
        damage(d, 3);
        continue;
      }
      if (d.stun > r.t) continue;
      if (distance > 60 || mode !== 3) d.aggro = false;
      if (!d.aggro) {
        d.pos.copy(d.home);
        d.pos.x += Math.sin(i + r.t * 0.74) * 2.5;
        d.pos.y += Math.cos(r.t * 2 + i) * 0.55;
        continue;
      }
      state().live.combat = true;
      to.copy(r.p).addScaledVector(r.forward, 9);
      to.x += Math.sin(r.t + i) * 4;
      to.y += 3;
      d.pos.lerp(to, 1 - Math.exp(-dt * 1.25));
      if (distance < 28) {
        d.fire -= dt;
        if (d.fire < 0.48) {
          if (r.alert < r.t) r.sound.play("sense");
          r.alert = r.t + 0.21;
        }
        if (d.fire <= 0) {
          projectile(
            d.pos,
            to.subVectors(r.p, d.pos).normalize().multiplyScalar(19),
            false,
          );
          d.fire = 2.1 + i * 0.11;
        }
      }
    }
    for (const o of shots) {
      if (o.life <= 0) continue;
      o.life -= dt;
      o.g.position.addScaledVector(o.v, dt);
      if (o.friendly) {
        for (const d of r.drones)
          if (d.dead <= r.t && d.pos.distanceToSquared(o.g.position) < 2) {
            damage(d, 1);
            o.life = 0;
            break;
          }
      } else if (o.g.position.distanceToSquared(r.p) < 1.6) {
        if (r.t > dodge) {
          r.hp -= 9;
          r.shake = 0.27;
          r.sound.play("punch");
        }
        o.life = 0;
      }
    }
    for (let i = 0; i < r.bots.length; i++)
      if (!(state().bots & (1 << i)) && r.p.distanceTo(r.bots[i]) < 2.9) {
        state().collect(i);
        state().live.style += 500;
        r.fx(r.p, "YES!", gold, true);
        r.sound.play("sense");
        try {
          localStorage.setItem("lumen.v1.relays", String(state().bots));
        } catch {}
      }
    if (done || !mode) return;
    if (mode === 1 || mode === 2) {
      const points = mode === 1 ? r.rings : r.gates,
        p = points[r.activeIndex];
      if (r.activeIndex || mode === 1 || r.car) r.timer += dt;
      if (
        r.p.distanceTo(p) < (mode === 1 ? 5.7 : 7.8) &&
        (mode === 1 ? !r.car : !!r.car)
      ) {
        r.activeIndex++;
        state().live.combo++;
        state().live.style += 250 * state().live.combo;
        r.sound.play("sense");
        r.fx(p, "YES!", gold);
      }
      r.top = Math.max(r.top, state().live.speed * 3.6);
      r.status =
        r.activeIndex +
        "/" +
        points.length +
        "   " +
        r.timer.toFixed(1) +
        " s" +
        (mode === 2
          ? "   " +
            Math.round(r.top) +
            " km/h · Drift " +
            Math.floor(r.drift) +
            " · Air " +
            r.airtime.toFixed(1)
          : "");
      if (r.activeIndex === points.length) finish();
    } else if (mode === 3) {
      r.status = r.dronesDown - count + " / 3";
      if (r.dronesDown - count >= 3) finish();
    } else if (mode === 4) {
      r.timer += dt;
      const target = parkour[r.activeIndex];
      if (target && target.distanceToSquared(r.p) < 15 && r.ground) {
        r.activeIndex++;
        r.sound.play("sense");
      }
      r.status = r.activeIndex + " / 6   " + r.timer.toFixed(1) + "s";
      if (r.activeIndex >= 6) finish();
    }
  }
  function draw() {
    checkpoints.forEach((m, i) => {
      m.visible = mode === 4 && i >= r.activeIndex;
      m.material = i === r.activeIndex ? goldM : blue;
    });
    for (const [i, g] of units.entries()) {
      const d = r.drones[i];
      g.g.visible = d.dead <= r.t && d.pos.distanceTo(r.p) < 115;
      if (!g.g.visible) continue;
      g.g.position.copy(d.pos);
      g.g.lookAt(r.p);
      g.w.rotation.z = 0.18 * Math.sin(steppedPose(r.t) * 6 + i);
      g.wrap.visible = d.stun > r.t;
      g.cone.visible = !g.wrap.visible;
      const lensMat = g.cone.material as T.MeshBasicMaterial;
      const windup = d.aggro && d.fire < 0.72;
      lensMat.color.set(windup ? 0xff481f : d.aggro ? 0xffab31 : 0x79c3ca);
      lensMat.opacity = windup
        ? 0.36 + 0.18 * Math.sin(34 * r.t)
        : d.aggro
          ? 0.21
          : 0.072;
      const radius = windup ? 0.27 + Math.max(0, d.fire) : 1;
      g.cone.scale.set(radius, 1, radius);
    }
    shots.forEach((o) => (o.g.visible = o.life > 0));
    bots.forEach((g, i) => {
      g.visible = !(state().bots & (1 << i));
      g.rotation.y = r.t * 2;
    });
    hoops.forEach((g, i) => {
      g.visible = mode === 1 && !done && i >= r.activeIndex;
      g.material = i === r.activeIndex ? goldM : blue;
    });
    gates.forEach(
      (g, i) => (g.visible = mode === 2 && !done && i >= r.activeIndex),
    );
  }
  return { step, draw };
}
