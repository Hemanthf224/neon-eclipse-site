import { outfit } from "./Identity";
import * as T from "three";
import {
  Run,
  V,
  group,
  part,
  basic,
  add,
  sphere,
  cylinder,
  black,
  cyan,
  pink,
  gold,
  pi,
  state,
  zero,
  up,
  clamp,
  damp,
  suits,
  type Vec,
} from "../runtime";
import { runnerSkin } from "./RunnerSkin";
import { steppedPose, useGameStore } from "../store/gameStore";
import { civilian } from "../shaders/EnvironmentAndAtmosphere";
function costume(r: Run) {
  const root = group(r.scene),
    spin = group(root),
    body = group(spin),
    glow = basic(cyan, 3);
  const street = civilian(root, false, true),
    business = civilian(root, false, true, true),
    skin = runnerSkin(r, body),
    { limbs, helmet } = skin;
  outfit(helmet, true);
  const hood = part(
    helmet,
    basic(black),
    0,
    0.03,
    0.058,
    0.169,
    0.205,
    0.155,
    sphere,
  );
  // Flexible split pennant. Speed draws both tails behind the collar.
  const ribbons = group(root);
  for (const k of [-1, 1]) {
    const path = Array.from({ length: 55 }, (_, i) => {
      const a = i * 0.31 + k * 1.6,
        rad = 0.46 + 0.08 * Math.sin(a * 0.7);
      return new V(rad * Math.cos(a), i * 0.039 - 1.08, rad * Math.sin(a));
    });
    const ribbon = new T.Mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(path), 96, 0.009, 4),
      basic(k < 0 ? 0xff9828 : 0xffefb6, 4),
    );
    ribbons.add(ribbon);
  }
  const scarf = group(body, 0, 0.65, 0.16);
  const silk = new T.MeshBasicMaterial({ color: 0xd6773e, side: T.DoubleSide });
  const tails = [0, 1].map((i) => {
    const geo = new T.PlaneGeometry(0.12, 1, 1, 10);
    const tail = add(scarf, new T.Mesh(geo, i ? glow : silk));
    tail.frustumCulled = false;
    return geo.attributes.position;
  });
  let bank = 0,
    wallBlend = 0,
    wallLean = 0,
    phase = 0;
  let palette = -1;
  let reach = 0,
    flight = 0,
    previous = 0;
  return () => {
    const s = state(),
      hero = s.mode === "RUNNER",
      id = hero ? s.suit : -1,
      t = s.visualMode === "SPIDER_VERSE_NPR" ? steppedPose(r.t) : r.t,
      move = Math.min(1, s.live.speed / 6),
      gait = Math.sin(phase) * move;
    root.visible = !r.car;
    const walk = Math.min(1, s.live.speed / 5.6);
    const sideSpeed = r.vel.x * Math.cos(r.yaw) + r.vel.z * Math.sin(r.yaw);
    const look = clamp(-sideSpeed * 0.055, -0.4, 0.4);
    const casual = street(
      !hero && !s.alternate,
      r.t,
      walk,
      -1,
      false,
      look,
      !r.ground,
    );
    const formal = business(
      !hero && s.alternate,
      r.t,
      walk,
      -1,
      false,
      look,
      !r.ground,
    );
    body.visible = !(casual || formal);
    const elapsed = Math.min(0.08, t - previous);
    previous = t;
    const trick = r.trick ? clamp((r.t - r.trickAt) / r.trickLength, 0, 1) : 0;
    const layout = r.trick.endsWith("LAYOUT"),
      helix = r.trick.endsWith("HELIX"),
      tuck = Math.sin(pi * trick),
      turn = trick * trick * (3 - 2 * trick) * 2 * pi;
    spin.position.y = 0.23 * tuck;
    spin.rotation.set(
      layout
        ? -turn
        : helix
          ? turn
          : r.trickDir === 0
            ? -turn
            : r.trickDir === 2
              ? turn
              : -0.28 * tuck,
      Math.abs(r.trickDir) === 1 ? turn * r.trickDir : 0,
      Math.abs(r.trickDir) === 1
        ? tuck * r.trickDir * (layout ? 1.21 : 0.76)
        : 0,
      "YXZ",
    );
    wallBlend = damp(wallBlend, Number(r.wall), 16, elapsed);
    wallLean = damp(wallLean, r.wall ? r.wallSide : 0, 14, elapsed);
    phase += elapsed * (r.wall ? 16 : 8 + move * 6);
    bank = damp(
      bank,
      s.live.swinging
        ? clamp(
            (r.vel.x * Math.cos(r.yaw) + r.vel.z * Math.sin(r.yaw)) * 0.022,
            -0.48,
            0.48,
          )
        : 0,
      8,
      elapsed,
    );
    root.position.copy(r.p);
    if (id !== palette) {
      palette = id;
      const [a, b] = suits[id] ?? [0xff9133, 0x90ffe8];
      glow.color.set(b).multiplyScalar(2.2);
    }
    hood.visible = hero && id === 1;
    scarf.visible = hero && id !== 0;
    reach = damp(reach, s.live.swinging || r.zip ? 1 : 0, 18, elapsed);
    flight = damp(flight, !r.ground && !r.perch ? 1 : 0, 13, elapsed);
    const arc = clamp(r.vel.y * 0.055, -1, 1),
      sweep = Math.sin(
        Math.min(
          pi,
          Math.max(0, t - r.latchedAt) *
            clamp(3.3 + s.live.speed * 0.031, 3.5, 6.4),
        ),
      );
    const extension =
      Math.sin(pi * clamp((t - r.releasedAt) / 0.67, 0, 1)) *
      flight *
      (1 - reach) *
      (1 - tuck);
    const coil = reach * sweep * (1 - tuck);
    const tailWind = Math.min(1, s.live.speed / 22);
    for (let j = 0; j < 2; j++) {
      const ribbon = tails[j];
      for (let i = 0; i <= 10; i++) {
        const f = i * 0.1,
          phase = 14 * t - 6 * f + j * 1.3;
        const x =
          f *
          (0.48 + 0.12 * j + 0.15 * Math.sin(phase) + body.rotation.z * 0.65);
        const y =
          f * (-0.33 + 0.55 * tailWind + 0.14 * Math.cos(phase) - arc * 0.17);
        const z = f * (0.43 + tailWind * 0.84 + j * 0.27);
        const w = (0.086 - 0.038 * j) * (1 - f * 0.7);
        ribbon.setXYZ(i * 2, x - w * 0.55, y - w, z);
        ribbon.setXYZ(i * 2 + 1, x + w * 0.55, y + w, z + 0.02);
      }
      ribbon.needsUpdate = true;
    }
    helmet.rotation.x = -0.17 * reach - 0.12 * arc * flight;
    helmet.rotation.y = 0.27 * r.lead * reach;
    root.rotation.y = -r.yaw;
    const landing = r.ground ? Math.max(0, 1 - (r.t - r.landedAt) * 4) : 0;
    body.position.y = r.ground ? 0.036 * Math.abs(gait) - 0.18 * landing : 0;
    body.rotation.x = r.diving
      ? -1.33
      : r.zip
        ? -1.09
        : s.live.swinging
          ? -0.18 - 0.34 * arc + 0.14 * sweep
          : r.perch
            ? -0.72
            : -move * 0.17;
    const flash = r.t - r.transform;
    ribbons.visible = flash >= 0 && flash < 0.62 && !r.reduced;
    if (ribbons.visible) {
      ribbons.rotation.y = flash * 9;
      ribbons.scale.setScalar(0.55 + Math.sin(flash * 5.07) * 0.53);
      ribbons.position.y = flash * 0.6 - 0.18;
    }
    body.scale.set(
      0.93 + (flash < 0.25 ? 0.17 * Math.sin(flash * 72) : 0),
      1.04,
      0.98,
    );
    body.rotation.x -= 0.54 * tuck + 0.28 * wallBlend + 0.36 * extension;
    helmet.rotation.x += 0.27 * extension;
    helmet.rotation.x -= tuck * 0.34;
    body.rotation.z = bank + wallLean * 0.59;
    body.rotation.y =
      0.34 * r.lead * reach + 0.16 * Math.sin(t * 5) * flight * (1 - reach);
    for (const { k, leg, arm, shin, fore } of limbs) {
      const swing = s.live.swinging || r.zip;
      arm.rotation.x =
        r.t < strikeUntil && k > 0 ? 1.6 : r.diving ? -0.86 : -k * gait * 0.8;

      fore.rotation.x = swing ? 0.2 : 0.28 + move * 0.51;
      leg.rotation.x = r.ground
        ? k * gait * 0.86
        : r.perch
          ? 1.4
          : k > 0.5
            ? 0.84
            : -0.28;
      shin.rotation.x = r.ground
        ? -0.8 * Math.max(0, k * gait)
        : r.perch
          ? -1.9
          : -0.86;
      const front = k === r.lead;
      const spread = flight * (1 - reach);
      arm.rotation.x =
        arm.rotation.x * (1 - reach) +
        (front ? 2.63 + 0.27 * arc : -0.95 + 0.48 * sweep) * reach;
      arm.rotation.z =
        k * (0.13 + spread * 1.08 + reach * (front ? 0.25 : 0.94));
      fore.rotation.x +=
        reach * (front ? 0.12 : 0.55) + coil * (front ? 0.27 : 0.42);
      arm.rotation.x += extension * (front ? 1.2 : -0.48);
      arm.rotation.z += k * extension * (front ? -0.46 : 0.31);
      leg.rotation.x += front
        ? 0.54 * coil + 0.77 * extension
        : -0.28 * extension;
      shin.rotation.x -= front ? 0.57 * coil + 0.86 * extension : 0.21 * coil;
      if (!r.perch && !r.diving) {
        leg.rotation.x +=
          flight * ((front ? 1 : -1) * (0.38 + 0.31 * sweep) + arc * 0.21);
        leg.rotation.z = k * (0.035 + flight * 0.23);
        shin.rotation.z = -leg.rotation.z * 0.4;
        shin.rotation.x -= flight * (front ? -0.42 : 0.43);
      }
      if (landing > 0) {
        leg.rotation.x += 0.53 * landing;
        shin.rotation.x -= 1.04 * landing;
        arm.rotation.z += k * 0.42 * landing;
      }
      if (r.perch || r.diving) {
        leg.rotation.z = shin.rotation.z = 0;
      }
      const stride = k * Math.sin(phase);
      leg.rotation.x = T.MathUtils.lerp(
        leg.rotation.x,
        0.32 + stride * 1.03,
        wallBlend,
      );
      shin.rotation.x = T.MathUtils.lerp(
        shin.rotation.x,
        -0.65 - 0.56 * Math.cos(phase) * k,
        wallBlend,
      );
      leg.rotation.z += wallBlend * (k * 0.06 + r.wallSide * 0.25);
      arm.rotation.x = T.MathUtils.lerp(
        arm.rotation.x,
        -stride * 1.04 + (r.wallSide === k ? 1.08 : 0.14),
        wallBlend,
      );
      arm.rotation.z = T.MathUtils.lerp(arm.rotation.z, k * 0.58, wallBlend);
      fore.rotation.x += wallBlend * 0.43;
      leg.rotation.x = T.MathUtils.lerp(leg.rotation.x, 1.93 + k * 0.22, tuck);
      shin.rotation.x = T.MathUtils.lerp(shin.rotation.x, -2.17, tuck);
      arm.rotation.x = T.MathUtils.lerp(arm.rotation.x, 1.24, tuck);
      arm.rotation.z = T.MathUtils.lerp(arm.rotation.z, k * 0.36, tuck);
      fore.rotation.x += tuck * 0.78;
      // Extend the outside leg and counterbalance with the opposite arm.
      if (tuck > 0 && Math.abs(r.trickDir) === 1) {
        const fan = tuck * (0.5 + 0.5 * Math.cos(trick * pi * 2 + 0.8));
        if (k === r.trickDir) {
          leg.rotation.x -= 1.65 * tuck;
          shin.rotation.x += 1.75 * tuck;
          leg.rotation.z += k * (helix ? 0.86 : 0.42) * tuck;
        } else arm.rotation.z += k * (0.76 * tuck + fan);
      }
      if (layout) {
        // Long-body rotation with a scissor kick, then square up for the catch.
        const kick = tuck * Math.sin(pi * trick * 2);
        leg.rotation.x = T.MathUtils.lerp(leg.rotation.x, k * 0.6 * kick, tuck);
        shin.rotation.x = T.MathUtils.lerp(shin.rotation.x, -0.14, tuck);
        arm.rotation.z = T.MathUtils.lerp(arm.rotation.z, k * 1.51, tuck);
        fore.rotation.x = T.MathUtils.lerp(fore.rotation.x, 0.14, tuck);
      }
      if (front) {
        fore.updateWorldMatrix(true, false);
        r.grip.set(0, -0.385, 0).applyMatrix4(fore.matrixWorld);
      }
    }
    skin.update(
      id,
      s.visualMode,
      hero && s.live.sense && !r.car,
      s.deck === 3 ? 0.075 : 0.045,
    );
  };
}
let strikeUntil = 0;
export function player(r: Run) {
  const { R, world } = r;
  const body = (r.body = world.createRigidBody(
    R.RigidBodyDesc.dynamic()
      .setTranslation(0, 1.02, 52)
      .lockRotations()
      .setCcdEnabled(true)
      .setCanSleep(false),
  ));
  world.createCollider(
    R.ColliderDesc.capsule(0.61, 0.34).setFriction(0).setMass(65),
    body,
  );
  const pin = world.createRigidBody(R.RigidBodyDesc.fixed());
  let rope: ReturnType<typeof world.createImpulseJoint> | null = null,
    perchedAt = 0,
    diving = false,
    ejectTimer = 0,
    groundTime = -1,
    wallUntil = 0;
  const draw = costume(r),
    pivot = new V(),
    goal = new V(),
    dir = new V(),
    wish = new V(),
    temp = new V(),
    last = new V(),
    crest = new V();
  const cable = new T.BufferGeometry(),
    coords = new Float32Array(3 * 17);
  cable.setAttribute("position", new T.BufferAttribute(coords, 3));
  const strand = add(
    r.scene,
    new T.Line(
      cable,
      new T.LineBasicMaterial({ color: cyan, toneMapped: false }),
    ),
  );
  strand.frustumCulled = false;
  strand.visible = false;
  const dual = [-1, 1].map(() => {
    const m = part(r.scene, basic(cyan, 5), 0, 0, 0, 0.031, 0.031, 1);
    m.visible = false;
    return m;
  });
  const filaments = new T.InstancedMesh(
    new T.BoxGeometry(),
    basic(cyan, 4),
    16,
  );
  filaments.frustumCulled = false;
  r.scene.add(filaments);
  const stick = new T.Object3D(),
    previous = new V();
  let fired = -1,
    reeled = -1;
  function detach() {
    if (rope) world.removeImpulseJoint(rope, true);
    rope = null;
    r.ropeSpan = 0;
    r.tetherMoving = false;
    state().live.swinging = false;
    strand.visible = false;
  }
  r.detach = detach;
  function swing() {
    if (!r.anchorValid || rope) return;
    pivot.copy(r.anchor);
    pin.setTranslation(pivot, true);
    const length = pivot.distanceTo(r.p);
    if (length < 3 || pivot.y < r.p.y + 1) return;
    r.ropeSpan = length;
    rope = world.createImpulseJoint(
      R.JointData.rope(length, zero, zero),
      pin,
      body,
      true,
    );
    const v = r.vel;
    if (diving) {
      // Redirect the dive instead of adding its entire velocity to the run.
      const entrySpeed = v.length();
      v.addScaledVector(r.forward, Math.abs(v.y) * 0.88);
      v.y *= 0.36;
      v.setLength(entrySpeed);
      diving = false;
    }
    v.addScaledVector(
      r.forward,
      Math.max(0, (state().deck === 0 ? 31 : 26) - v.dot(r.forward)),
    );
    // Do not reset descent on each high-altitude transfer.
    if (r.p.y < 7) v.y = Math.max(v.y, 10);
    else if (r.t - fired > 0.85 || state().mission === "SKY CIRCUIT")
      v.y = Math.max(v.y, 3);
    else if (v.y < -10) v.y *= 0.72;
    r.lead =
      (pivot.x - r.p.x) * Math.cos(r.yaw) +
        (pivot.z - r.p.z) * Math.sin(r.yaw) >
      0
        ? 1
        : -1;
    r.arcChain = r.t - fired < 1.65 ? r.arcChain + 1 : 1;
    if (
      r.t - r.releasedAt > 0.19 &&
      r.t - r.releasedAt < 1.18 &&
      v.lengthSq() > 400 &&
      !r.ground
    ) {
      state().live.style += 150;
      r.flowUntil = r.t + 0.8;
      r.releasedAt = -10;
    }
    r.latchedAt = fired = r.t;
    state().live.swinging = true;
    r.sound.play("thwip");
    r.fx(r.p, "THWIP!");
  }
  // All fixed roof anchors are registered when the districts are built.
  // A 120 m bucket covers the ray range plus a margin. Only the current
  // and adjacent buckets can ever contain a reachable roof.
  const roofs = new Map<number, T.Vector3[]>();
  const cell = (n: number) => Math.floor(n / 120);
  for (const p of r.targets) {
    const key = cell(p.x) * 64 + cell(p.z);
    const block = roofs.get(key);
    if (block) block.push(p);
    else roofs.set(key, [p]);
  }
  const candidates: T.Vector3[] = [];
  let previousTile = Infinity;
  const downtown = [0, -0.32, 0.32, -0.58, 0.58],
    brooklyn = [...downtown, -0.95, 0.95];
  const slopes = [0.62, 1.2, 0.31];
  let lastScan = -1,
    scanHeading = 0;
  const scanPosition = new V();
  function target() {
    const o = r.p;
    // Never defer an actual launch, a transfer, a sharp turn or a zip.
    const launch =
      r.t < ejectTimer ||
      (!rope && (r.down("Mouse2") || r.down("KeyE"))) ||
      r.tap("ShiftLeft") ||
      r.tap("ShiftRight");
    const transfer = rope && temp.subVectors(pivot, o).dot(r.forward) < -2;
    if (
      r.anchorValid &&
      !launch &&
      !transfer &&
      r.t - lastScan < 0.046 &&
      Math.abs(scanHeading - r.yaw) < 0.034 &&
      scanPosition.distanceToSquared(o) < 3.6
    )
      return;
    lastScan = r.t;
    scanHeading = r.yaw;
    scanPosition.copy(o);
    const ix = cell(o.x),
      iz = cell(o.z),
      key = ix * 64 + iz;
    if (previousTile !== key) {
      previousTile = key;
      candidates.length = 0;
      for (let x = ix - 1; x <= ix + 1; x++)
        for (let z = iz - 1; z <= iz + 1; z++) {
          const nearby = roofs.get(x * 64 + z);
          if (nearby) candidates.push(...nearby);
        }
    }
    r.anchorValid = false;
    r.anchorType = "";
    let score = Infinity;
    const steer = Number(r.down("KeyD")) - Number(r.down("KeyA"));
    const offset = steer || (rope ? -r.lead : 0);
    const reach = clamp(29 + r.vel.length() * 0.16, 30, 43);
    for (const k of o.x < -447 ? brooklyn : downtown) {
      for (const a of slopes) {
        dir.set(Math.sin(r.yaw + k), a, -Math.cos(r.yaw + k)).normalize();
        const hit = r.cast(o, dir, 105, body);
        if (!hit || hit.timeOfImpact < 4) continue;
        const dist = hit.timeOfImpact;
        if (dir.y * dist < 5) continue;
        const cost =
          Math.abs(dist - reach) * 0.18 -
          offset * k * (steer ? 5.2 : 1.7) +
          Math.abs(k) * 12 +
          Math.abs(a - 0.62) * 7;
        if (cost < score) {
          score = cost;
          r.anchor.copy(o).addScaledVector(dir, dist);
          r.anchorValid = true;
          r.anchorType = "FACE";
        }
      }
    }
    for (const pt of candidates) {
      temp.subVectors(pt, o);
      if (temp.lengthSq() > 13225) continue;
      const d = temp.length();
      if (d < 3 || d > 115 || temp.dot(r.forward) < d * 0.24) continue;
      if (temp.y < 3) continue;
      const cost = d * 0.11 + (1 - temp.dot(r.aim) / d) * 8;
      if (cost < score) {
        const hit = r.cast(o, temp.normalize(), d - 0.6, body);
        if (hit) continue;
        const support = r.cast(pt, dir.set(0, -1, 0), 2.6, body);
        if (!support) continue;
        score = cost;
        r.anchor.copy(pt);
        r.anchor.y -= support.timeOfImpact;
        r.anchorValid = true;
        r.anchorType = "ROOF";
      }
    }
  }
  let queued = false,
    queuedA = 0,
    queuedF = 0;
  function startTrick(a: number, f: number) {
    queued = false;
    r.trickDir = a || (f < 0 ? 2 : 0);
    r.trickAt = r.t;
    const layout = !!a && f > 0,
      twist = !!a && f < 0;
    r.trickLength =
      (layout ? 0.84 : twist ? 0.79 : a ? 0.58 : 0.64) -
      clamp((r.vel.length() - 25) * 0.0014, 0, 0.09);
    r.trick = layout
      ? a > 0
        ? "RIGHT LAYOUT"
        : "LEFT LAYOUT"
      : twist
        ? a > 0
          ? "RIGHT HELIX"
          : "LEFT HELIX"
        : a
          ? a > 0
            ? "RIGHT CORK"
            : "LEFT CORK"
          : f < 0
            ? "BACKFLIP"
            : "FRONT FLIP";
    r.sound.play("flap");
  }
  function transform(weaver = false) {
    r.trick = "";
    r.wall = false;
    r.wallSide = 0;
    const s = state();
    if (r.t - r.transform < 0.08) return;
    detach();
    r.zip = r.perch = diving = false;
    const equip = weaver && (s.mode !== "RUNNER" || s.suit !== 4);
    if (equip) useGameStore.setState({ suit: 4 });
    s.setMode(!equip && s.mode === "RUNNER" ? "CIVILIAN" : "RUNNER");
    r.transform = r.t;
    r.fx(r.p, equip ? "WEAVER!" : "SHIFT!", equip ? cyan : pink, true);
    r.sound.play("transform");
  }
  r.teleport = (p: Vec) => {
    detach();
    r.car = null;
    r.arcChain = 0;
    r.releasedAt = -10;
    r.flowUntil = -1;
    r.releaseBonusUntil = -1;
    r.zip = r.perch = diving = false;
    r.vel.set(0, 0, 0);
    body.setEnabled(true);
    body.setTranslation(p, true);
    body.setLinvel(zero, true);
    r.p.copy(p);
    r.yaw = 0;
    r.pitch = 0.14;
    state().setMode(state().mode === "RUNNER" ? "RUNNER" : "CIVILIAN");
    r.hp = 100;
    r.charge = 0;
    ejectTimer = 0;
    r.near = null;
    r.wall = false;
    r.wallSide = 0;
    r.trick = "";
    r.trickChain = 0;
    r.trickUntil = -10;
  };
  r.reset = () =>
    r.teleport(r.indoor ? temp.set(0, 116.2, 23) : temp.set(-40, 1.2, 68));
  r.eject = () => {
    ejectTimer = r.t + 1.5;
    target();
    swing();
    r.tell("EJECT  /  HOLD E TO STAY ON THE LINE");
  };
  function slam() {
    r.fx(r.p, "KABOOM!", pink, true);
    r.sound.play("slam");
    r.shake = 0.58;
    r.blast = r.t;
    state().impact("slam");
    r.attack("slam");
    world.forEachRigidBody((b) => {
      if (b === body || !b.isDynamic()) return;
      temp.copy(b.translation()).sub(r.p);
      const d = temp.length();
      if (d < (state().deck === 2 ? 22 : 13)) {
        temp.y = 4;
        temp
          .normalize()
          .multiplyScalar(
            ((state().deck === 2 ? 23 : 14) - d) *
              1.45 *
              Math.min(40, b.mass()),
          );
        b.applyImpulse(temp, true);
      }
    });
  }
  return {
    step(dt: number) {
      if (r.car) {
        r.trick = "";
        r.wall = false;
        r.wallSide = 0;
        return;
      }
      const s = state(),
        l = s.live,
        v = r.vel;
      r.p.copy(body.translation());
      v.copy(body.linvel());
      if (r.tap("KeyT")) {
        if (!s.unlocked) r.tell("Prototype locked • Meet Rook in mission 04");
        else if (
          r.indoor ||
          r.lockedUI ||
          s.live.combat ||
          r.wall ||
          r.zip ||
          r.t - r.transform < 0.55
        )
          r.tell("Wait for a safe moment");
        else transform();
      }
      const hero = state().mode === "RUNNER";
      if (hero) target();
      else r.anchorValid = false;
      const hit = r.cast(r.p, dir.set(0, -1, 0), 1.16, body);
      if (!r.ground && hit && v.y < -8) r.landedAt = r.t;
      r.ground = !!hit && v.y < 2.5;
      if (r.ground) {
        r.trickChain = 0;
        groundTime = r.t;
        r.arcChain = 0;
        r.releasedAt = -10;
        if (diving) {
          slam();
          diving = false;
        }
        if (rope && v.y <= 0 && r.t >= ejectTimer) detach();
      }
      const k = r.down,
        f = Number(k("KeyW")) - Number(k("KeyS")),
        a = Number(k("KeyD")) - Number(k("KeyA"));
      const shift = k("ShiftLeft") || k("ShiftRight"),
        space = k("Space"),
        jump = r.tap("Space");
      if (r.trick && jump && r.t - r.trickAt > r.trickLength * 0.48) {
        queued = true;
        queuedA = a;
        queuedF = f;
      }
      wish.copy(r.forward).multiplyScalar(f);
      wish.x += Math.cos(r.yaw) * a;
      wish.z += Math.sin(r.yaw) * a;
      wish.normalize();
      if (r.perch && (jump || a || f)) {
        r.perch = false;
        v.y = jump ? 17 : 2;
        v.addScaledVector(r.forward, jump && r.t - perchedAt < 0.55 ? 29 : 9);
      }
      if (r.tap("CapsLock")) r.runLock = !r.runLock;
      const running = (shift || r.runLock) && !r.tired && (f !== 0 || a !== 0);
      r.sprinting = running && (r.ground || r.wall) && !r.perch && !r.zip;
      r.stamina = clamp(r.stamina + dt * (r.sprinting ? -0.087 : 0.149), 0, 1);
      r.tired = r.stamina <= 0 || (r.tired && r.stamina < 0.24);
      if (r.sprinting && r.t > r.stepAt) {
        r.stepAt = r.t + (hero ? 0.18 : 0.24);
        r.sound.play("step");
      }
      if (!r.perch && !r.zip) {
        if (r.ground && !jump && !rope) {
          const speed = hero
            ? running
              ? 18
              : 13
            : running
              ? r.indoor
                ? 5.25
                : 8.1
              : 2.6;
          const rail = hit?.collider.parent();
          const ride =
            rail?.isKinematic() && r.p.y > 110 ? rail.linvel() : zero;
          v.x = damp(v.x, wish.x * speed + ride.x, running ? 22 : 16, dt);
          v.z = damp(v.z, wish.z * speed + ride.z, running ? 22 : 16, dt);
        } else {
          // At speed steer by banking. Keep the radial impulse out of the
          // constraint solver and reserve full pumping for the lowest arc.
          if (rope && s.mission !== "SKY CIRCUIT") {
            temp.subVectors(pivot, r.p).normalize();
            const acceleration = clamp(1 - v.length() / 100, 0.28, 1);
            const drive = wish.dot(temp);
            v.addScaledVector(wish, dt * (14 + 9 * acceleration));
            v.addScaledVector(temp, -drive * dt * (14 + 9 * acceleration));
          } else v.addScaledVector(wish, dt * (rope ? 22 : 12));
        }
        const charging =
          hero &&
          shift &&
          space &&
          (!running || r.charge > 0) &&
          (r.ground || r.charge > 0);
        if (charging) {
          r.charge = Math.min(1, r.charge + dt * 0.8);
          v.x = v.z = 0;
        } else if (r.charge > 0) {
          v.copy(r.forward).multiplyScalar(21 + r.charge * 43);
          v.y = 13 + 18 * r.charge;
          r.charge = 0;
          r.sound.play("turbo");
          r.fx(r.p, "BOOST!", cyan, true);
        } else if (jump && (r.t - groundTime < 0.115 || rope || r.wall)) {
          const vault = !!rope && !r.ground && hero;
          detach();
          if (vault) {
            startTrick(a, f);
            r.releasedAt = r.t;
            const before = v.length();
            v.y = Math.max(v.y, 12);
            v.setLength(Math.max(before, 17));
          } else {
            v.y = hero ? 14.7 : 8.1;
            if (r.sprinting && !r.indoor) {
              v.addScaledVector(wish, hero ? 4.5 : 1.8);
              v.y += 1.15;
            }
          }
          groundTime = -1;
          if (r.wall) {
            if (r.wallSide) {
              v.x -= Math.cos(r.yaw) * 11 * r.wallSide;
              v.z -= Math.sin(r.yaw) * 11 * r.wallSide;
              v.addScaledVector(r.forward, 3);
            } else v.addScaledVector(r.forward, -12);
            r.wallKick = r.t;
            r.sound.play("tension");
            wallUntil = r.t + 0.42;
          }
        } else if (
          hero &&
          jump &&
          !r.ground &&
          !r.trick &&
          !diving &&
          r.t - groundTime > 0.115
        ) {
          startTrick(a, f);
        }
        l.charge = r.charge;
        const wasWall = r.wall,
          priorSide = r.wallSide;
        r.wall = false;
        r.wallSide = 0;
        if (hero) {
          const ctrl = k("ControlLeft") || k("ControlRight"),
            tether =
              (!r.trick || r.tap("KeyE") || r.tap("Mouse2")) &&
              (k("KeyE") || k("Mouse2") || r.t < ejectTimer);
          if (ctrl && !r.ground && !rope) {
            diving = true;
            v.y = Math.max(-64, v.y - 92 * dt);
          }
          if (tether && !r.ground && !rope) swing();
          if (rope && !tether) {
            const radial = temp.subVectors(r.p, pivot).normalize();
            v.addScaledVector(radial, -Math.max(0, v.dot(radial)));
            // Release keeps tangential speed. Trade a little forward speed for loft.
            const speed = v.length();
            if (speed > 14 && v.y > -7 && r.t - fired > 0.14) {
              const ascent = clamp((radial.dot(r.forward) + 0.03) * 2.1, 0, 1);
              const clean =
                ascent > 0.28 && ascent < 0.98 && v.y > 0 && speed > 24;
              v.y += Math.min(9, speed * (0.105 + 0.088 * ascent));
              if (clean) {
                l.style += 100;
                r.releaseBonusUntil = r.t + 0.71;
                r.fx(r.p, "CLEAN RELEASE", cyan, true);
              }
              v.setLength(speed);
              r.releasedAt = r.t;
            }
            detach();
          } else if (rope && pivot.distanceTo(r.p) < 2.6) detach();
          // Take up slack as the body approaches its anchor. Retain the
          // physical max distance on the outward arc, without firing a new catch.
          if (rope && r.t - reeled > 0.048) {
            const span = pivot.distanceTo(r.p);
            if (span > 5 && span < r.ropeSpan * 0.972) {
              world.removeImpulseJoint(rope, true);
              r.ropeSpan = span;
              rope = world.createImpulseJoint(
                R.JointData.rope(span, zero, zero),
                pin,
                body,
                true,
              );
              reeled = r.t;
            }
          }
          // With forward input, pump into the arc and transfer to the next
          // physical anchor once this one falls behind the shoulder.
          if (rope && f > 0) {
            const side = v.x * Math.cos(r.yaw) + v.z * Math.sin(r.yaw);
            // Bank the velocity vector into turns instead of braking on every yaw change.
            const along = v.dot(r.forward);
            const targetSide = a * clamp(13 + along * 0.23, 16, 29);
            const steer = clamp(targetSide - side, -32, 32) * dt * 2.5;
            if (along > 12 && state().mission !== "SKY CIRCUIT") {
              const remaining =
                along * along + side * side - (side + steer) ** 2;
              v.addScaledVector(
                r.forward,
                Math.sqrt(Math.max(0, remaining)) - along,
              );
            }
            v.x += Math.cos(r.yaw) * steer;
            v.z += Math.sin(r.yaw) * steer;
            // Pump along the tangent near the bottom of the pendulum.
            const behind = temp.subVectors(pivot, r.p).dot(r.forward);
            if (state().mission !== "SKY CIRCUIT") {
              temp.normalize();
              dir.copy(r.forward).addScaledVector(temp, -temp.dot(r.forward));
              const pump =
                clamp((85 - v.dot(r.forward)) / 22, 0, 1) * temp.y * temp.y;
              v.addScaledVector(
                dir,
                dt * (20 + 7 * clamp(1 - Math.abs(v.y) / 26, 0, 1)) * pump,
              );
            }
            if (
              behind < -clamp(3.6 + v.length() * 0.084, 5, 9.7) &&
              r.anchorValid &&
              r.anchor.y > r.p.y + 1 &&
              r.anchor.distanceToSquared(pivot) > 9 &&
              r.t - fired > 0.19
            ) {
              detach();
              swing();
            }
            const course =
              state().mission === "SKY CIRCUIT"
                ? r.rings[r.activeIndex]
                : undefined;
            const height =
              course?.y ??
              Math.min(
                pivot.y - 3,
                Math.max(17, pivot.y * 0.51) +
                  4 * Math.sin((r.t - fired) * 4.6),
              );
            const lift = course
              ? clamp(24 + (height - r.p.y) * 3.6 - v.y * 2.6, 0, 44)
              : clamp(
                  21 +
                    (height - r.p.y) * 2.75 -
                    v.y * 1.85 +
                    Math.sin((r.t - fired) * 5) * 5,
                  0,
                  44,
                );
            v.y += dt * lift;
            if (
              course &&
              Math.abs(r.p.x - course.x) < 7 &&
              Math.abs(r.forward.x) < 0.44 &&
              a === 0
            ) {
              v.x += clamp((course.x - r.p.x) * 4 - v.x * 3, -18, 18) * dt;
            }
          }
          // Only engage wall running on solid vertical faces, never a moving car.
          if (!r.ground && f > 0 && !rope && !diving && r.t > wallUntil) {
            const dx = Math.cos(r.yaw),
              dz = Math.sin(r.yaw);
            const facing = r.cast(r.p, r.forward, 0.85, body);
            const side = a || priorSide;
            const lateral =
              side && r.cast(r.p, dir.set(dx * side, 0, dz * side), 2.3, body);
            if (facing) {
              r.wall = true;
              v.y = damp(
                v.y,
                running ? 20 : Math.max(14, Math.min(24, v.y)),
                15,
                dt,
              );
              v.x = dx * a * 8 + r.forward.x;
              v.z = dz * a * 8 + r.forward.z;
            } else if (
              lateral &&
              (!wasWall || !priorSide || r.t - r.wallSince < 2.4)
            ) {
              if (!wasWall || !priorSide) r.wallSince = r.t;
              r.wall = true;
              r.wallSide = side;
              const speed = damp(clamp(v.dot(r.forward), 10, 40), 19, 3, dt);
              v.copy(r.forward).multiplyScalar(speed);
              // The storefront light boxes project 0.94 m past the structural wall.
              const ledge =
                r.p.y < 7.6
                  ? 1.11
                  : r.p.y < 9
                    ? (1.11 * (9 - r.p.y)) / 1.4
                    : 0.24;
              const contact = clamp(
                (lateral.timeOfImpact - 0.66 - ledge) * 17,
                -9,
                9,
              );
              v.x += dx * side * contact;
              v.z += dz * side * contact;
              v.y = 4.3 - (r.t - r.wallSince) * 2.1;
              if (r.t - r.wallSince >= 2.4 - dt) wallUntil = r.t + 0.6;
            }
          }
          if ((r.tap("ShiftLeft") || r.tap("ShiftRight")) && r.alert > r.t) {
            r.slow = 0.38;
            s.impact("dodge");
            r.fx(r.p, "DODGE!");
            r.alert = 0;
            r.sound.play("dodge");
            v.x += Math.cos(r.yaw) * 19;
            v.z += Math.sin(r.yaw) * 19;
          } else if (
            (r.tap("KeyZip") || (!r.ground && r.tap("ShiftLeft") && !space)) &&
            r.anchorValid
          ) {
            detach();
            r.zip = true;
            goal.copy(r.anchor);
            if (r.anchorType === "ROOF") goal.y += 1.02;
            else {
              goal.addScaledVector(
                temp.subVectors(r.p, goal).normalize(),
                0.93,
              );
              // A face zip continues up to the actual ledge if the roof is close.
              crest.copy(goal).addScaledVector(r.forward, 2);
              crest.y += 24;
              const roof = r.cast(crest, dir.set(0, -1, 0), 24, body);
              if (roof) {
                goal.copy(crest);
                goal.y += 1.04 - roof.timeOfImpact;
              }
            }
            r.sound.play("thwip");
            r.fx(r.p, "ZIP!");
          }
          if (r.tap("Mouse0") || r.tap("KeyR")) {
            r.lastCombat = r.t;
            r.attack("shot");
          }
          if (r.tap("KeyQ")) {
            strikeUntil = r.t + 0.28;
            r.lastCombat = r.t;
            r.attack("strike");
          }
          for (const pt of r.vents)
            if ((pt.x - r.p.x) ** 2 + (pt.z - r.p.z) ** 2 < 12 && r.p.y < 175)
              v.y = Math.min(38, v.y + dt * 76);
        }
      }
      if (r.trick) {
        if (r.ground || r.wall || rope || r.zip || diving || r.perch)
          r.trick = "";
        else if (r.t - r.trickAt >= r.trickLength) {
          r.trickChain++;
          l.style += 200 * r.trickChain;
          r.trickUntil = r.t + 0.8;
          r.trick = "";
          r.sound.play("tension");
          if (queued) startTrick(queuedA, queuedF);
        }
      }
      if (r.zip) {
        temp.subVectors(goal, r.p);
        if (temp.length() < 1.08 || last.distanceToSquared(r.p) < 0.000001) {
          r.zip = false;
          r.perch = true;
          perchedAt = r.t;
          v.set(0, 0, 0);
        } else v.copy(temp.normalize()).multiplyScalar(52);
        last.copy(r.p);
      }
      if (r.perch) v.set(0, 0, 0);
      r.diving = diving;
      body.setGravityScale(r.perch || r.zip ? 0 : 1, true);
      if (v.lengthSq() > 92 * 92) v.setLength(92);
      body.setLinvel(v, true);
      if (
        r.p.x < -980 ||
        r.p.x > 285 ||
        r.p.z > 654 ||
        r.p.z < -774 ||
        r.p.y < -6 ||
        r.hp <= 0
      )
        r.reset();
    },
    draw() {
      if (!r.car) r.p.copy(body.translation());
      r.tetherMoving =
        !!rope &&
        !r.ground &&
        r.t - fired > 0.055 &&
        r.vel.lengthSq() > 16 &&
        r.p.distanceToSquared(pivot) > (r.ropeSpan * 0.94) ** 2;
      draw();
      strand.visible = !!rope || r.zip;
      filaments.visible = strand.visible;
      if (strand.visible) {
        const end = r.zip ? goal : pivot;
        strand.material.color.set(suits[state().suit][1]).multiplyScalar(5);
        for (let i = 0; i <= 16; i++) {
          const t = i / 16;
          temp.copy(r.grip);
          temp.lerp(end, t);
          temp.x += Math.sin(t * pi * 4 + r.t * 31) * Math.sin(pi * t) * 0.05;
          temp.y -= Math.sin(pi * t) * Math.max(0, 1 - (r.t - fired) * 7) * 4;
          temp.toArray(coords, i * 3);
          if (i) {
            stick.position.lerpVectors(previous, temp, 0.5);
            stick.lookAt(temp);
            stick.scale.set(0.044, 0.044, previous.distanceTo(temp) + 0.01);
            stick.updateMatrix();
            filaments.setMatrixAt(i - 1, stick.matrix);
          }
          previous.copy(temp);
        }
        filaments.material.color.copy(strand.material.color);
        filaments.instanceMatrix.needsUpdate = true;
        cable.attributes.position.needsUpdate = true;
      }
      dual.forEach((m, i) => {
        m.visible = r.charge > 0 && !r.car;
        if (!m.visible) return;
        temp.copy(r.p).addScaledVector(r.forward, 19);
        temp.x += (i ? 1 : -1) * Math.cos(r.yaw) * 10;
        temp.z += (i ? 1 : -1) * Math.sin(r.yaw) * 10;
        temp.y += 6;
        m.position.lerpVectors(r.p, temp, 0.5);
        m.scale.z = temp.distanceTo(r.p);
        m.lookAt(temp);
      });
    },
  };
}
