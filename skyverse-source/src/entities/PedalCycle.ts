import * as T from "three";
import { Run, type Car, V, group } from "../runtime";

// One indexed instanced draw for tubes, one for soft parts, two for tires/rims.
export function pedalCycle(r: Run, cycle: Car) {
  const root = group(r.scene),
    material = new T.MeshStandardMaterial({ roughness: 0.55, metalness: 0.14 });
  function batch(g: T.BufferGeometry, n: number) {
    const m = new T.InstancedMesh(g, material, n);
    m.frustumCulled = false;
    m.castShadow = true;
    m.count = 0;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    root.add(m);
    return m;
  }
  const tubes = batch(new T.CylinderGeometry(1, 1, 1, 10), 110);
  const skin = batch(new T.SphereGeometry(1, 14, 10), 36);
  const tyres = batch(new T.TorusGeometry(0.328, 0.023, 10, 48), 2);
  const rims = batch(new T.TorusGeometry(0.303, 0.009, 6, 48), 2);
  const sets = [tubes, skin, tyres, rims],
    obj = new T.Object3D(),
    color = new T.Color(),
    up = new V(0, 1, 0),
    dir = new V();
  const rubber = 0x16191c,
    steel = 0x89929a,
    frame = 0x127373,
    denim = 0x243247,
    jacket = 0x344949;
  function put(m: T.InstancedMesh, col: number) {
    obj.updateMatrix();
    m.setMatrixAt(m.count, obj.matrix);
    m.setColorAt(m.count++, color.set(col));
  }
  function tube(
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    width: number,
    col: number,
    soft = false,
  ) {
    dir.set(a - x, b - y, c - z);
    obj.position.set((x + a) / 2, (y + b) / 2, (z + c) / 2);
    obj.scale.set(width, dir.length() * (soft ? 0.63 : 1), width);
    obj.quaternion.setFromUnitVectors(up, dir.normalize());
    put(soft ? skin : tubes, col);
  }
  function oval(
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    col: number,
    angle = 0,
  ) {
    obj.position.set(x, y, z);
    obj.scale.set(a, b, c);
    obj.rotation.set(angle, 0, 0);
    put(skin, col);
  }
  let warm = 5;
  let phase = 0,
    last = 0,
    effort = 0;
  return () => {
    const riding = r.car === cycle;
    const dt = Math.min(0.08, r.t - last);
    last = r.t;
    effort = T.MathUtils.damp(
      effort,
      riding && r.down("KeyW") && !r.down("KeyS") ? 1 : 0,
      9,
      dt,
    );
    phase += dt * effort * Math.min(11, 2 + Math.abs(cycle.v) * 0.72);
    cycle.root.userData.pedalPhase = phase;
    cycle.root.userData.effort = effort;
    root.visible = cycle.root.visible || warm > 0;
    if (!root.visible) return;
    root.position.copy(cycle.root.position);
    root.position.y -= 0.765;
    if (warm && !cycle.root.visible) root.position.y -= 20;
    if (warm > 0) warm--;
    root.rotation.set(
      0,
      -cycle.yaw,
      -cycle.steer * 0.24 * Math.min(1, Math.abs(cycle.v) / 5),
      "YXZ",
    );
    for (const m of sets) m.count = 0;
    const spin = -cycle.root.userData.travel / 0.351;
    for (const s of [-1, 1]) {
      const z = 0.54 * s,
        yaw = s < 0 ? -cycle.steer * 0.32 : 0;
      obj.position.set(0, 0.351, z);
      obj.scale.setScalar(1);
      obj.rotation.set(0, yaw + Math.PI / 2, 0, "YXZ");
      put(tyres, rubber);
      put(rims, steel);
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI) / 12 + spin,
          v = 0.3 * Math.sin(a);
        tube(
          i % 2 ? 0.029 : -0.029,
          0.351,
          z,
          v * Math.sin(yaw),
          0.351 + 0.3 * Math.cos(a),
          z + v * Math.cos(yaw),
          0.0019,
          steel,
        );
      }
      tube(-0.064, 0.351, z, 0.064, 0.351, z, 0.023, rubber);
      tube(s * 0.05, 0.351, -0.54, s * 0.026, 0.87, -0.36, 0.017, steel);
      tube(s * 0.05, 0.351, 0.54, 0, 0.315, 0.05, 0.014, frame);
      tube(s * 0.05, 0.351, 0.54, 0, 0.84, 0.17, 0.014, frame);
    }
    tube(0, 0.315, 0.05, 0, 0.94, 0.19, 0.022, frame);
    tube(0, 0.315, 0.05, 0, 0.77, -0.39, 0.031, frame);
    tube(0, 0.81, 0.16, 0, 0.855, -0.36, 0.019, frame);
    tube(0, 0.77, -0.39, 0, 1.06, -0.34, 0.018, steel);
    tube(-0.34, 1.06, -0.34, 0.34, 1.06, -0.34, 0.016, rubber);
    oval(0, 0.93, 0.19, 0.091, 0.033, 0.145, rubber);
    oval(0, 0.865, 0.253, 0.035, 0.021, 0.023, 0xed3121);
    tube(0.054, 0.407, 0.05, 0.054, 0.393, 0.54, 0.006, rubber);
    tube(0.054, 0.223, 0.05, 0.054, 0.31, 0.54, 0.006, rubber);
    tube(0.048, 0.315, 0.05, 0.062, 0.315, 0.05, 0.096, steel);
    const rock = 0.022 * effort * Math.cos(phase),
      lift = 0.022 * effort * Math.cos(phase * 2);
    for (const s of [-1, 1]) {
      const py = 0.315 + s * 0.166 * Math.cos(phase),
        pz = 0.05 - s * 0.166 * Math.sin(phase);
      tube(0.073 * s, 0.315, 0.05, 0.073 * s, py, pz, 0.013, steel);
      tube(0.073 * s, py, pz, 0.164 * s, py, pz, 0.018, rubber);
      if (!riding) continue;
      // Two-link knee solve keeps each shoe planted on its pedal while coasting.
      const hy = 1.01 + lift,
        hz = 0.17,
        dy = py + 0.085 - hy,
        dz = pz + 0.059 - hz;
      const d = Math.hypot(dy, dz),
        bend = Math.sqrt(Math.max(0, 0.455 ** 2 - (d * d) / 4)) / d;
      const ky = hy + dy * 0.5 - dz * bend,
        kz = hz + dz * 0.5 + dy * bend,
        x = 0.123 * s;
      tube(x, hy, hz, x, ky, kz, 0.095, denim, true);
      tube(x, ky, kz, x, py + 0.08, pz + 0.06, 0.069, denim, true);
      oval(x, py + 0.052, pz, 0.06, 0.05, 0.136, 0x28282b);
      oval(x, py + 0.018, pz, 0.06, 0.014, 0.14, 0xc0b6a6);
      tube(
        rock + s * 0.183,
        1.43 + lift,
        -0.1,
        s * 0.256,
        1.19,
        -0.11,
        0.069,
        jacket,
        true,
      );
      tube(s * 0.256, 1.19, -0.11, s * 0.29, 1.06, -0.34, 0.053, jacket, true);
      oval(s * 0.29, 1.06, -0.34, 0.049, 0.05, 0.065, rubber);
    }
    if (riding) {
      oval(0, 1.015 + lift, 0.16, 0.183, 0.121, 0.138, denim);
      oval(rock, 1.25 + lift, 0.044, 0.209, 0.328, 0.143, jacket, -0.57);
      oval(rock, 1.3 + lift, 0.177, 0.157, 0.225, 0.083, 0x482d24, -0.57);
      for (const side of [-1, 1]) {
        tube(
          rock + side * 0.119,
          1.46 + lift,
          0.088,
          rock + side * 0.101,
          1.135 + lift,
          0.274,
          0.015,
          0x211d19,
        );
        tube(
          rock + side * 0.109,
          1.43 + lift,
          -0.13,
          rock + side * 0.119,
          1.46 + lift,
          0.088,
          0.021,
          0x251d17,
        );
      }
      tube(
        rock - 0.091,
        1.275 + lift,
        0.252,
        rock + 0.091,
        1.275 + lift,
        0.252,
        0.012,
        0xdb9b54,
      );
      oval(rock, 1.59 + lift, -0.174, 0.111, 0.15, 0.131, 0x895438);
      oval(rock, 1.664 + lift, -0.168, 0.126, 0.104, 0.159, 0x22333b);
      oval(rock, 1.672 + lift, -0.168, 0.128, 0.019, 0.16, 0xffae39);
    }
    for (const m of sets) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
    }
  };
}
