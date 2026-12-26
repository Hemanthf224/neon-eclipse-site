import { pedalCycle } from "./PedalCycle";
import { handlebars } from "./Handlebars";
import { fleetBatches } from "./VehicleBatches";
import * as T from "three";
import { lens } from "../components/PhotoMode";
import {
  Run,
  V,
  zero,
  sphere,
  part,
  group,
  basic,
  black,
  cyan,
  pink,
  gold,
  pi,
  clamp,
  damp,
  state,
  add,
  Batch,
  type Car,
} from "../runtime";
import type { Vehicle } from "../store/gameStore";
import { contacts } from "../world/SurfaceDetail";
import { inkHull } from "../shaders/SpiderVerseMaterial";
const specs = {
  BIKE: [41, 21, 0.46, 1.2, 190],
  COUPE: [37, 16, 1, 2.12, 1350],
  INTERCEPTOR: [39, 18, 1, 2, 1450],
  HAULER: [27, 11, 1.22, 2.85, 6600],
};
const kinds = Object.keys(specs) as Vehicle[];
const down = new V(0, -1, 0),
  yAxis = new V(0, 1, 0);
export function vehicles(r: Run) {
  const { R, world } = r;
  const shadows = contacts(r, 180);
  const rubber = basic(black),
    alloy = basic(0x8589aa),
    glass = new T.MeshStandardMaterial({
      color: 0x18232d,
      roughness: 0.14,
      metalness: 0.55,
    }),
    white = basic(0xfff3dc, 1.38),
    red = basic(0xde1c12, 1.6),
    outline = inkHull(0.026);
  const colors = [0x89373b, 0x294c62, 0x494355, 0xb58751, 0x35485b, 0x9a9e9e];
  const paints = colors.map(
    (color) =>
      new T.MeshStandardMaterial({ color, metalness: 0.52, roughness: 0.31 }),
  );
  const trims = colors.map(
    (c) =>
      new T.MeshStandardMaterial({
        color: c,
        roughness: 0.34,
        metalness: 0.62,
      }),
  );
  const tyre = new T.CylinderGeometry(0.39, 0.39, 0.26, 16),
    disc = new T.CylinderGeometry(0.235, 0.235, 0.275, 12);
  const wheels = new Map<Car, T.Group[]>(),
    frames = new Map<Car, T.Group>(),
    pilots = new Map<Car, T.Group>();
  const lamps = new Map<Car, T.Group>();
  function create(
    kind: Vehicle,
    x: number,
    z: number,
    yaw: number,
    auto = false,
    axis = 0,
    dir = 1,
  ) {
    const bike = kind === "BIKE",
      truck = kind === "HAULER",
      hover = kind === "INTERCEPTOR",
      i = r.cars.length % colors.length;
    const [, , w, d, mass] = specs[kind];
    const root = group(r.scene),
      frame = group(root),
      paint = paints[i],
      trim = trims[i];
    const body = world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(x, 0.92, z)
        .lockRotations()
        .setCcdEnabled(true)
        .setLinearDamping(0.06),
    );
    world.createCollider(
      R.ColliderDesc.cuboid(w, 0.34, d)
        .setMass(mass)
        .setFriction(0.08)
        .setRestitution(0.09),
      body,
    );
    const car: Car = {
      kind,
      body,
      root,
      yaw,
      v: auto ? 8 : 0,
      side: 0,
      auto,
      axis,
      lane: axis ? z : x,
      dir,
      steer: 0,
      air: 0,
      blocked: 0,
    };
    r.cars.push(car);
    frames.set(car, frame);
    function panel(
      x: number,
      y: number,
      z: number,
      a: number,
      b: number,
      c: number,
      m: T.Material = paint,
    ) {
      part(frame, m, x, y, z, a, b, c);
      part(frame, outline, x, y, z, a, b, c);
    }
    panel(0, 0, 0, w * 1.94, 0.52, d * 1.95);
    part(frame, rubber, 0, -0.25, 0, w * 2, 0.18, d * 1.85);
    part(frame, trim, 0, -0.36, 0, w * 1.98, 0.052, d * 1.8);
    if (bike) {
      panel(0, 0.27, -0.66, 0.72, 0.67, 0.82);
      part(frame, rubber, 0, 0.26, 0.32, 0.57, 0.21, 1.3);
      part(frame, alloy, 0, 0.62, -0.56, 1.04, 0.12, 0.11);
      const rider = group(frame);
      rider.userData.rider = true;
      pilots.set(car, rider);
      part(rider, paint, 0, 0.68, 0.06, 0.27, 0.43, 0.18, sphere).rotation.x =
        -0.47;
      part(rider, rubber, 0, 1.08, -0.18, 0.202, 0.231, 0.224, sphere);
      part(rider, trim, 0, 1.1, -0.242, 0.206, 0.08, 0.193, sphere);
      for (const side of [-1, 1]) {
        part(
          rider,
          paint,
          side * 0.255,
          0.76,
          -0.24,
          0.094,
          0.1,
          0.355,
          sphere,
        ).rotation.x = -0.38;
        part(
          rider,
          rubber,
          side * 0.233,
          0.19,
          0.03,
          0.116,
          0.139,
          0.356,
          sphere,
        ).rotation.x = -0.47;
        part(
          rider,
          rubber,
          side * 0.235,
          -0.05,
          -0.04,
          0.093,
          0.266,
          0.105,
          sphere,
        ).rotation.x = -0.44;
        part(
          rider,
          trim,
          side * 0.105,
          0.74,
          0.219,
          0.019,
          0.175,
          0.019,
          sphere,
        ).rotation.z = side * 0.6;
      }
    } else {
      const y = truck ? 0.96 : 0.53,
        zc = truck ? -1.64 : 0.18;
      panel(0, y, zc, 1.6 * w, truck ? 1.12 : 0.64, truck ? 1.6 : 1.99, glass);
      part(
        frame,
        paint,
        0,
        y + (truck ? 0.62 : 0.34),
        zc,
        w * 1.65,
        0.135,
        truck ? 1.8 : 1.68,
      );
      if (truck) {
        panel(0, 1, 0.91, 2.37, 1.94, 3.48, rubber);
        for (let j = -2; j < 3; j++)
          part(frame, alloy, 0, 1, 0.9 + j * 0.74, 2.43, 2, 0.085);
      } else {
        part(frame, rubber, 0, 0.31, -1.35, 1.48, 0.067, 0.84);
        for (const k of [-1, 1])
          part(frame, trim, k * 0.47, 0.36, -1.35, 0.11, 0.04, 0.77);
        part(frame, paint, 0, 0.63, 1.78, 2.15, 0.086, 0.34);
        for (const k of [-1, 1])
          part(frame, rubber, k * 0.72, 0.43, 1.78, 0.072, 0.41, 0.17);
      }
    }
    const wheelList: T.Group[] = [];
    wheels.set(car, wheelList);
    for (const k of [-1, 1]) {
      for (const side of bike ? [0] : [-1, 1]) {
        const wheel = group(root, w * side, -0.31, k * d * 0.69);
        wheelList.push(wheel);
        for (const [geo, m] of [
          [tyre, rubber],
          [disc, hover ? trim : alloy],
        ] as const)
          part(wheel, m, 0, 0, 0, 1, 1, 1, geo).rotation.z = pi / 2;
      }
      part(
        frame,
        white,
        k * w * 0.58,
        0.084,
        -d * 0.984,
        w * 0.61,
        0.109,
        0.081,
      );
      part(frame, red, k * w * 0.51, 0.052, d * 0.985, w * 0.88, 0.11, 0.078);
      part(frame, alloy, k * w * 0.991, -0.05, 0, 0.055, 0.127, d * 0.69);
    }
    const lights = group(root);
    lamps.set(car, lights);
    const cone = new T.MeshBasicMaterial({
      color: 0x81f7ff,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
    for (const k of [-1, 1])
      part(
        lights,
        cone,
        k * w * 0.59,
        -0.07,
        -d - 3,
        1,
        1,
        1,
        new T.ConeGeometry(1.28, 6, 12, 1, true),
      ).rotation.x = pi / 2;
    part(
      lights,
      new T.MeshBasicMaterial({
        color: colors[i],
        transparent: true,
        opacity: 0.27,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      0,
      -0.65,
      0,
      2.7 * w,
      0.015,
      d * 2.35,
    );
    return car;
  }
  kinds.forEach((kind, i) => create(kind, i === 0 ? 3.3 : -4.4, 51 - i * 9, 0));
  create("BIKE", 198, 179, 0);
  create("COUPE", 202, 175, 0);
  create("INTERCEPTOR", 205, 163, 0);
  create("HAULER", 206, 188, 0);
  for (let i = 0; i < 24; i++) {
    const axis = i % 2,
      dir = i % 4 < 2 ? 1 : -1,
      lane =
        (Math.floor(i / 4) - 3) * 40 +
        (axis ? dir : -dir) * (i % 3 ? 2.1 : 4.7);
    const a = -213 + ((i * 73) % 425);
    create(
      kinds[i % 4],
      axis ? a : lane,
      axis ? lane : a,
      axis ? (dir * pi) / 2 : dir === 1 ? pi : 0,
      true,
      axis,
      dir,
    );
  }
  for (let i = 0; i < 16; i++) {
    const dir = i % 2 === 0 ? 1 : -1,
      lane =
        -480 -
        Math.floor(i / 2) * 40 -
        dir * (Math.floor(i / 2) === 3 ? (dir > 0 ? 2.78 : 1.48) : 2.7);
    create(
      i % 3 || i === 6 ? "COUPE" : "HAULER",
      lane,
      75 + ((i * 37) % 104),
      dir === 1 ? pi : 0,
      true,
      0,
      dir,
    );
  }
  // Leave gaps at crossings and park clear of the through lane.
  for (let z = -180; z <= 180; z += 40) {
    create("COUPE", -595.85, z - 4, 0).root.userData.sport = true;
    create("COUPE", -595.85, z + 3, 0);
  }
  // Keep the garage exit, clinic cart and street crossings unobstructed.
  for (const [x, z] of [
    [-44.04, 63],
    [-35.94, 48],
    [-44.07, 27],
    [-35.91, 16],
    [-44.08, -14],
    [-35.94, -27],
    [4.11, -18],
    [-4.05, -97],
    [4.1, -703],
    [-4.09, -733],
  ]) {
    create(
      "COUPE",
      x,
      z,
      x < -42 || x === -4.05 ? Math.PI : 0,
    ).root.userData.sport = z === 27 || z === -97;
  }
  const suspensionRigs = new Map<
    Car,
    ReturnType<typeof world.createVehicleController>
  >();
  function chassis(car: Car) {
    let rig = suspensionRigs.get(car);
    if (!rig) {
      const [, , w, d, mass] = specs[car.kind];
      rig = world.createVehicleController(car.body);
      rig.indexUpAxis = 1;
      rig.setIndexForwardAxis = 2;
      for (let i = 0; i < 4; i++) {
        rig.addWheel(
          new V((i % 2 ? 1 : -1) * w * 0.78, 0, (i < 2 ? -1 : 1) * d * 0.67),
          down,
          new V(1, 0, 0),
          0.42,
          0.39,
        );
        rig.setWheelMaxSuspensionTravel(i, 0.36);
        rig.setWheelSuspensionStiffness(i, 78);
        rig.setWheelSuspensionCompression(i, 6);
        rig.setWheelSuspensionRelaxation(i, 7);
        rig.setWheelMaxSuspensionForce(i, mass * 42);
        rig.setWheelSideFrictionStiffness(i, 0.22);
      }
      suspensionRigs.set(car, rig);
    }
    return rig;
  }
  const updateFleet = fleetBatches(r.scene, r.cars.slice());
  const v = new V(),
    fwd = new V(),
    right = new V(),
    corner = new V(),
    temp = new V(),
    q = new T.Quaternion();
  let reserve: Car | null = null,
    reserveUntil = 0;
  let rideStart = location.hash === "#ride";
  let reverseEngaged = false;
  // Share the bike collision controller, but keep the pedal rig out of the motor fleet.
  const cycle = create("BIKE", -604, 12, 0);
  cycle.root.removeFromParent();
  cycle.root.userData.pedal = true;
  const animateCycle = pedalCycle(r, cycle);
  let selected = 1,
    lastMode = false,
    lastNear = 0,
    entry = -10;
  const mist = new Batch(
    r.scene,
    144,
    new T.SphereGeometry(1, 5, 3),
    new T.MeshBasicMaterial({
      color: 0xbadfff,
      transparent: true,
      depthWrite: false,
      opacity: 0.23,
    }),
  );
  const trail = new Batch(r.scene, 100),
    history = Array.from({ length: 48 }, () => ({ p: new V(), a: 0, t: -4 }));
  let slot = 0;
  function enter(c: Car) {
    lastMode = state().mode === "RUNNER";
    r.detach();
    r.car = c;
    if (c === cycle) r.camClose = true;
    reverseEngaged = false;
    c.auto = false;
    c.body.setGravityScale(1, true);
    r.body.setEnabled(false);
    r.p.copy(c.body.translation());
    state().setMode(c.kind);
    r.yaw = c.yaw;
    r.pitch = 0.18;
    r.near = null;
    r.zip = r.perch = r.diving = false;
    entry = r.t;
    r.tell(
      c === cycle
        ? "BICYCLE   /   W PEDAL   S BRAKE   V CAMERA"
        : c.kind + "  /  SHIFT BOOST   SPACE DRIFT   SPACE + TAB EJECT",
    );
  }
  function exit(launch: boolean) {
    launch = launch && state().unlocked;
    const c = r.car!;
    r.car = null;
    if (c === cycle) r.camClose = false;
    r.near = null;
    const h = specs[c.kind][2] + 1;
    temp.copy(c.body.translation());
    if (launch) temp.y += c.kind === "HAULER" ? 3.6 : 2.1;
    else {
      temp.x += h * Math.cos(c.yaw);
      temp.z += h * Math.sin(c.yaw);
      temp.y += 0.6;
    }
    r.body.setEnabled(true);
    r.body.setTranslation(temp, true);
    r.p.copy(temp);
    v.copy(c.body.linvel());
    if (launch) v.y = 24;
    else v.set(0, 1, 0);
    r.vel.copy(v);
    r.body.setLinvel(v, true);
    state().setMode(launch || lastMode ? "RUNNER" : "CIVILIAN");
    r.yaw = c.yaw;
    r.pitch = 0.08;
    if (launch) {
      r.press.delete("Tab");
      r.press.delete("KeyQ");
      r.press.delete("Space");
      r.press.delete("KeyE");
      r.sound.play("turbo");
      r.eject();
      r.body.setLinvel(r.vel, true);
    }
  }
  function step(dt: number) {
    if (r.indoor) return;
    if (rideStart) {
      rideStart = false;
      const bike = cycle;
      bike.body.setTranslation(temp.set(-600, 0.83, 113), true);
      bike.body.setLinvel(zero, true);
      bike.yaw = bike.v = 0;
      enter(bike);
      r.camClose = true;
    }
    const k = r.down,
      l = state().live;
    if (!r.car) {
      if (r.tap("KeyO")) {
        selected = [4, 2, 3, 0, 1][selected];
        r.tell(
          (selected === 4 ? "BICYCLE" : r.cars[selected + 4].kind) +
            " • B SUMMON",
        );
      }
      let summoned: Car | null = null;
      if (r.tap("KeyB") && selected === 1 && !r.ownsCoupe) {
        r.tell("Complete Jo’s drive to call the coupe • O for guest vehicles");
      } else if (r.tap("KeyB")) {
        const car = selected === 4 ? cycle : r.cars[selected + 4];
        summoned = reserve = car;
        reserveUntil = r.t + 8;
        temp.copy(r.p).addScaledVector(r.forward, 3.45);
        temp.x += 2.6 * Math.cos(r.yaw);
        temp.z += 2.6 * Math.sin(r.yaw);
        temp.y += 0.28;
        car.body.setTranslation(temp, true);
        car.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        car.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
        car.body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
        car.v = car.yaw = 0;
        r.tell((car === cycle ? "BICYCLE" : car.kind) + " • F BOARD");
      }
      let d = 5.4;
      r.near = null;
      for (const c of r.cars) {
        const dist = temp.copy(c.body.translation()).distanceTo(r.p);
        if (dist < d) {
          d = dist;
          r.near = c;
        }
      }
      if (
        reserve &&
        r.t < reserveUntil &&
        reserve.root.position.distanceToSquared(r.p) < 31
      )
        r.near = reserve;
      if (summoned) r.near = summoned;
      if (r.tap("KeyF") && r.near) enter(r.near);
    } else if (
      ((r.tap("Tab") || r.tap("KeyQ")) && k("Space")) ||
      (r.tap("Space") && (k("Tab") || k("KeyQ"))) ||
      (k("KeyF") && r.tap("KeyE"))
    )
      exit(true);
    else if (r.tap("KeyF") && r.t - entry > 0.23) {
      if (Math.abs(r.car.v) < 5) exit(false);
      else r.tell("Brake to exit or use SPACE + TAB", 1);
    }
    for (const c of r.cars) {
      const driving = c === r.car;
      if (c.auto) continue;
      if (!driving && c.body.isSleeping()) continue;
      const [max, acc, w, d] = specs[c.kind],
        bike = c.kind === "BIKE";
      const p = c.body.translation();
      v.copy(c.body.linvel());
      fwd.set(Math.sin(c.yaw), 0, -Math.cos(c.yaw));
      right.set(-fwd.z, 0, fwd.x);
      const physicalSpeed = v.dot(fwd);
      // Smooth small tire losses. Preserve large velocity jumps from actual impacts.
      c.v =
        driving && Math.abs(physicalSpeed - c.v) < 2
          ? c.v * 0.92 + physicalSpeed * 0.08
          : physicalSpeed;
      c.side = v.dot(right);
      const abs = Math.abs(c.v),
        drift = driving && k("Space") && abs > 5;
      if (driving && c.kind === "INTERCEPTOR" && r.tap("KeyG")) {
        l.hover = !l.hover;
        r.sound.play("turbo");
      }
      const hover = driving && l.hover;
      let pitch = 0,
        roll = 0,
        force = 0,
        hits = 0;
      if (!hover) {
        const rig = chassis(c);
        rig.setWheelSteering(0, -c.steer * 0.42);
        rig.setWheelSteering(1, -c.steer * 0.42);
        rig.updateVehicle(dt);
        v.y = c.body.linvel().y;
        for (let i = 0; i < 4; i++)
          if (rig.wheelIsInContact(i)) {
            hits++;
            const y = rig.wheelSuspensionLength(i) ?? 0.42;
            pitch += (i < 2 ? 1 : -1) * y;
            roll += (i % 2 ? 1 : -1) * y;
          }
      } else
        for (const a of [-1, 1])
          for (const b of [-1, 1]) {
            corner
              .copy(p)
              .addScaledVector(fwd, a * d * 0.66)
              .addScaledVector(right, b * w * 0.8);
            const ray = r.cast(corner, down, hover ? 4.8 : 1.5, c.body);
            if (ray) {
              const y = ray.timeOfImpact;
              force +=
                ((hover ? 2.5 : 0.74) - y) * (hover ? 49 : 125) -
                v.y * (hover ? 12 : 15) +
                24;
              pitch += a * y;
              roll += b * y;
              hits++;
            }
          }
      // Keep drive torque through brief suspension droop at a ramp crest.
      if (!hover && !hits && driving && v.y < 1.5) {
        const surface = r.cast(temp.copy(p), down, 1.12, c.body);
        if (surface) hits = 1;
      }
      const suspension = frames.get(c)!;
      suspension.userData.pitch = damp(
        suspension.userData.pitch || 0,
        hits === 4 ? -pitch / (5.28 * d) : 0,
        13,
        dt,
      );
      suspension.userData.roll = damp(
        suspension.userData.roll || 0,
        hits === 4 ? -roll / (4 * w) : 0,
        13,
        dt,
      );
      if (hits) {
        if (hover) v.y += clamp(force / hits, 0, 145) * dt;
        if (driving && c.air > 0.25) {
          l.boost = Math.min(1, l.boost + 0.33);
          r.airtime += c.air;
          r.fx(r.p, "YES!");
        }
        c.air = 0;
      } else c.air += dt;
      if (driving) {
        if (r.tap("KeyJH")) {
          r.horn = r.t;
          r.sound.play("horn");
        }
        // Braking stops at zero. A fresh press at rest selects reverse.
        const brake = k("KeyS");
        if (!brake || k("KeyW")) reverseEngaged = false;
        else if (r.tap("KeyS") && Math.abs(c.v) < 0.7) reverseEngaged = true;
        const guided = r.passenger && r.campusDrive && c === r.cars[5];
        const throttle = Number(guided || k("KeyW")) - Number(brake),
          turn = guided
            ? clamp(-(p.x + 40) * 0.12 - c.yaw * 1.7, -0.4, 0.4)
            : Number(k("KeyD")) - Number(k("KeyA"));
        c.steer = damp(c.steer, turn, 9, dt);
        const boost =
          (k("ShiftLeft") || k("ShiftRight")) && l.boost > 0 && throttle > 0;
        if (boost && !l.boosting) r.sound.play("turbo");
        l.boosting = boost;
        l.boost = clamp(
          l.boost + dt * (boost ? -0.32 : drift ? 0.3 : 0.045),
          0,
          1,
        );
        if (driving && r.t - lastNear > 1)
          for (const o of r.cars) {
            if (o === c || !o.auto || abs < 13) continue;
            if (temp.copy(o.body.translation()).distanceToSquared(p) < 13) {
              lastNear = r.t;
              l.boost = Math.min(1, l.boost + 0.17);
              r.fx(r.p, "YES!");
              break;
            }
          }
        if (hits || hover || c.air < 0.18) {
          const cruise = c === cycle;
          const power = cruise
            ? (boost ? 5.7 : 3.8) *
              (1 + 0.09 * Math.cos((cycle.root.userData.pedalPhase || 0) * 2))
            : acc * (boost ? 1.8 : 1);
          const limit = cruise ? (boost ? 16 : 10) : max * (boost ? 1.51 : 1);
          if (brake && !reverseEngaged) {
            c.v = Math.sign(c.v) * Math.max(0, Math.abs(c.v) - 32 * dt);
          } else {
            const ceiling = Math.max(limit, c.v - 8 * dt);
            c.v += dt * throttle * (throttle * c.v < 0 ? 32 : power);
            c.v = clamp(c.v, cruise ? -3 : -11, ceiling);
          }
          // Driving lesson only. Ease off on approach, without steering the car.
          if (
            r.campusDrive &&
            c === r.cars[5] &&
            Math.abs(p.x + 40) < 8 &&
            p.z > -41 &&
            fwd.z < -0.75
          ) {
            const distance = Math.max(0, p.z + 40);
            const cap = Math.min(23, Math.sqrt(24 * distance), distance * 1.8);
            c.v = Math.min(c.v, cap);
          }
          c.yaw +=
            dt *
            c.steer *
            (bike ? 2.45 : c.kind === "HAULER" ? 1.1 : 1.7) *
            clamp(c.v / 9, -1, 1) *
            (drift ? 1.39 : 1);
          if (drift) {
            c.side -= dt * c.steer * abs * 1.78;
            r.drift += Math.abs(c.side) * dt;
          }
        }
        c.v = damp(
          c.v,
          0,
          drift ? 0.69 : throttle ? 0.09 : c === cycle ? 0.13 : 0.56,
          dt,
        );
        r.yaw = damp(r.yaw, c.yaw, 7, dt);
        r.p.copy(p);
        r.vel.copy(v);
        if (abs > 8 && c !== cycle) {
          const h = history[slot++ % 48];
          h.p.copy(p).addScaledVector(fwd, -d * 0.84);
          h.a = c.yaw;
          h.t = r.t;
        }
      } else c.v = damp(c.v, 0, 0.68, dt);
      c.side = damp(c.side, 0, drift ? 2 : 10, dt);
      v.x = fwd.x * c.v + right.x * c.side;
      v.z = fwd.z * c.v + right.z * c.side;
      c.body.setRotation(q.setFromAxisAngle(yAxis, -c.yaw), false);
      c.body.setLinvel(v, driving || abs > 0.2);
      if (p.z > 651 || p.z < -771 || p.x < -981 || p.x > 284 || p.y < -5) {
        c.body.setTranslation(temp.set(200, 2, 167), true);
        c.body.setLinvel(zero, true);
        c.yaw = 0;
      }
    }
  }
  function draw() {
    for (const c of r.cars) {
      const playing = c === r.car,
        root = c.root;
      root.position.copy(c.body.translation());
      // A sleeping chassis sits on the support box. The art origin is at the
      // axle rig, so floor contact must include the radius of the tyres.
      if (
        c.kind !== "BIKE" &&
        root.position.y > 0.14 &&
        root.position.x > -776 &&
        root.position.x < 212
      )
        root.position.y = Math.max(0.72, root.position.y);
      root.userData.travel =
        (root.userData.travel || 0) +
        c.v * Math.min(0.06, r.t - (root.userData.tick || r.t));
      root.userData.tick = r.t;
      root.rotation.y = -c.yaw;
      if (playing) r.p.copy(root.position);
      const d = root.position.distanceTo(r.p);
      root.visible =
        d < 155 &&
        !(playing && c.kind === "BIKE" && r.camClose && !state().photo);
      if (!root.visible) continue;
      if (d < 84 && root.position.y < 1.2 && root.position.y > 0.18) {
        const { x, z } = root.position,
          [, , w, half] = specs[c.kind];
        shadows.put(x, z, w * 3.4, half * 2.66, 0.037, -c.yaw, 0.57);
        shadows.put(x, z, w * 2.23, half * 2.14, 0.041, -c.yaw, 0.87);
      }
      const hover = playing && state().live.hover;
      lamps.get(c)!.visible =
        d < 50 &&
        (playing || c.auto) &&
        (state().weather === "CYBER_RAIN_NIGHT" ||
          state().weather === "CLEAR_NIGHT_NEON");
      const frame = frames.get(c)!;
      frame.rotation.z =
        (frame.userData.roll || 0) -
        c.steer *
          Math.min(1, Math.abs(c.v) * 0.1) *
          (c.kind === "BIKE" ? 0.43 : 0.081);
      frame.rotation.x = clamp(
        (frame.userData.pitch || 0) +
          c.body.linvel().y * 0.025 +
          (playing && r.down("KeyW") ? 0.045 : 0),
        -0.28,
        0.27,
      );
      const rider = pilots.get(c);
      if (rider) rider.visible = playing || c.auto;
      for (const wheel of wheels.get(c)!) {
        wheel.rotation.z = hover ? pi / 2 : 0;
        wheel.rotation.y = wheel.position.z < 0 ? -c.steer * 0.46 : 0;
      }
    }
    for (const h of history)
      if (r.t - h.t < 0.48)
        for (const s of [-1, 1])
          trail.put(
            h.p.x + s * 0.28 * Math.cos(h.a),
            h.p.y - 0.47,
            h.p.z + s * 0.28 * Math.sin(h.a),
            0.06,
            0.064,
            1.12,
            pink,
            -h.a,
            0,
            0,
            4 * (1 - (r.t - h.t) / 0.48),
          );
    trail.finish();
    if (
      r.car &&
      state().weather === "CYBER_RAIN_NIGHT" &&
      Math.abs(r.car.v) > 6 &&
      r.car.air < 0.08 &&
      !state().live.hover
    ) {
      const c = r.car,
        [, , w, d] = specs[c.kind];
      for (let i = 0; i < 108; i++) {
        const t = (r.t * 2.4 + i * 0.618) % 1,
          x = (i % 2 ? 1 : -1) * (w * 0.8 + t * 0.7),
          z = d * 0.7 + t * 3;
        mist.put(
          r.p.x + x * Math.cos(c.yaw) - z * Math.sin(c.yaw),
          r.p.y - 0.66 + t * (i % 8) * 0.13,
          r.p.z + z * Math.cos(c.yaw) + x * Math.sin(c.yaw),
          0.034,
          0.033,
          0.083,
          0xffffff,
          c.yaw,
        );
      }
    }
    mist.finish();
    shadows.finish();
    animateCycle();
    updateFleet(r.camera);
  }
  return { step, draw };
}
export function cameraRig(r: Run) {
  const cockpit = handlebars(r);
  const ideal = new V(),
    look = new V(),
    arm = new V(),
    axis = new V();
  let init = false,
    bank = 0,
    lead = 0,
    pull = 0,
    loft = 0;
  return (dt: number) => {
    const c = r.camera,
      s = state(),
      driving = !!r.car,
      hero = s.mode === "RUNNER";
    const heading = s.photo ? r.photoYaw : r.yaw,
      pitch = s.photo ? r.photoPitch : r.pitch;
    const speed = state().live.speed;
    const air = hero && !driving && !s.photo && !r.ground;
    const lateral = r.vel.x * Math.cos(heading) + r.vel.z * Math.sin(heading);
    bank = damp(bank, air ? clamp(-lateral * 0.005, -0.105, 0.105) : 0, 7, dt);
    loft = damp(loft, air ? clamp(r.vel.y * 0.034, -0.65, 0.58) : 0, 5, dt);
    // Ease the lens toward the next gap and leave space for an extended spin.
    lead = damp(
      lead,
      air && !r.reduced ? clamp(lateral * 0.047, -1.04, 1.04) : 0,
      7,
      dt,
    );
    pull = damp(
      pull,
      air ? clamp((speed - 22) / 60, 0, 1) * 0.8 + (r.trick ? 0.42 : 0) : 0,
      7,
      dt,
    );
    const riding = r.car?.kind === "BIKE" && !s.photo;
    if (riding && r.car)
      bank = damp(bank, -r.car.steer * Math.min(0.125, speed * 0.006), 9, dt);
    if (riding && r.camClose && r.car) {
      axis.set(Math.sin(r.car.yaw), 0, -Math.cos(r.car.yaw));
      c.position.copy(r.p).addScaledVector(axis, 0.17);
      c.position.y += 0.96;
      c.rotation.set(-0.105, -r.car.yaw, r.reduced ? 0 : bank, "YXZ");
      c.fov = 65 + Math.min(7, Math.abs(r.car.v) * 0.2);
      c.updateProjectionMatrix();
      c.updateMatrixWorld();
      cockpit(true);
      init = false;
      return;
    }
    cockpit(false);
    const distance = riding
      ? r.car?.root.userData.pedal
        ? 3.84
        : 5.65
      : r.indoor && !s.photo
        ? 3.7
        : r.camClose && !s.photo
          ? driving
            ? 5
            : 3.35
          : s.photo
            ? r.zoom
            : driving
              ? 8.8
              : hero
                ? air
                  ? 4.95 + pull
                  : 5.15
                : 4.4;
    axis.set(Math.sin(heading), 0, -Math.cos(heading));
    look.copy(r.p);
    look.y += riding ? 0.83 : driving ? 1.04 : air ? 0.38 : 0.62;
    arm.copy(axis).multiplyScalar(-distance * Math.cos(pitch));
    arm.y = distance * Math.sin(pitch) + (riding ? 0.39 : 0.72);
    if (air && r.wallSide) {
      arm.x -= Math.cos(heading) * r.wallSide * 1.18;
      arm.z -= Math.sin(heading) * r.wallSide * 1.18;
    }
    if (!hero && !driving && !s.photo) {
      arm.x += 0.61 * Math.cos(heading);
      arm.z += 0.61 * Math.sin(heading);
    }
    const len = arm.length(),
      hit = r.cast(look, arm.normalize(), len, r.body);
    ideal
      .copy(look)
      .addScaledVector(
        arm,
        hit ? Math.max(0.26, hit.timeOfImpact - 0.22) : len,
      );
    // Ease out of obstructions. Retract immediately only when the camera
    // would be behind the obstruction, not on every near-wall ray hit.
    if (
      !init ||
      ideal.distanceToSquared(c.position) > 800 ||
      (hit && c.position.distanceToSquared(look) > hit.timeOfImpact ** 2)
    )
      c.position.copy(ideal);
    else
      c.position.lerp(ideal, 1 - Math.exp(-dt * (driving ? 8 : air ? 24 : 15)));
    init = true;
    if (!s.photo) {
      look.addScaledVector(axis, driving ? 5 : 2.7);
      if (air) {
        look.x += Math.cos(heading) * lead;
        look.z += Math.sin(heading) * lead;
      }
      look.y +=
        loft +
        (r.indoor && r.p.z < 14 ? -1.18 : 0.49) +
        r.shake * Math.sin(r.t * 69);
    }
    c.lookAt(look);
    if (!s.photo && !r.reduced) c.rotateZ(bank);
    c.fov = damp(
      c.fov,
      (s.photo ? lens.fov : driving ? 66 : hero ? 66 : 57) +
        (!r.reduced && !s.photo && !driving && r.sprinting ? 6 : 0) +
        (!s.photo
          ? Math.min(r.reduced ? 5 : 14, speed * (air ? 0.244 : 0.3)) +
            (hero ? 3 * Math.max(0, 1 - (r.t - r.releasedAt) * 3) : 0)
          : 0),
      5,
      dt,
    );
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  };
}
