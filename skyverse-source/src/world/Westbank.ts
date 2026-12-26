import * as T from "three";
import {
  Batch,
  Run,
  V,
  pi,
  group,
  part,
  fixed,
  basic,
  unit,
  label,
} from "../runtime";

// The western bank uses the same forty-metre street grid as the original city.
export function westbank(r: Run) {
  const root = group(r.scene);
  const stone = 0xb79577,
    iron = 0x39413e,
    umber = 0x583328;
  const masonry = new Batch(
    root,
    23000,
    unit,
    new T.MeshStandardMaterial({ roughness: 0.86 }),
  );
  const fittings = new Batch(root, 32000);
  const tanks = new Batch(
    root,
    300,
    new T.CylinderGeometry(1, 1, 1, 18),
    new T.MeshStandardMaterial({ roughness: 0.95 }),
  );
  const caps = new Batch(root, 300, new T.ConeGeometry(1, 1, 18));
  const lights = new Batch(root, 2400);
  masonry.mesh.castShadow = masonry.mesh.receiveShadow = true;
  tanks.mesh.castShadow = true;
  const solid = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => {
    masonry.put(x, y, z, w, h, d, c);
    fixed(r, x, y, z, w, h, d);
  };
  // Riveted trestles leave a clear centre lane. The deck and columns are real
  // static surfaces for climbing, collisions and tether selection.
  for (let z = -474; z < 480; z += 12) {
    solid(-640, 9, z, 11, 0.8, 12, iron);
    for (const s of [-1, 1]) {
      solid(-640 + s * 5.2, 4.32, z, 0.44, 8.64, 0.51, iron);
      masonry.put(-640 + s * 4, 7.12, z, 0.3, 4, 0.45, iron, 0, 0, s * 0.71);
      masonry.put(-640 + s * 5.43, 9.47, z, 0.17, 1.48, 12.1, 0x2b3533);
      fittings.put(-640 + s * 5.4, 10.25, z, 0.26, 0.12, 12.1, stone);
      for (const k of [-1, 1])
        fittings.put(
          -640 + s * 2.3 + k * 0.77,
          9.59,
          z,
          0.105,
          0.15,
          12.03,
          0xada296,
        );
      for (let j = -4; j <= 4; j++)
        fittings.put(
          -640 + s * 5.47,
          4.65 + j * 0.83,
          z,
          0.12,
          0.09,
          0.58,
          0x8a7d65,
        );
    }
    for (let j = -5; j <= 6; j++)
      masonry.put(-640, 9.45, z + j, 9, 0.12, 0.27, umber);
    fittings.put(-640, 8.44, z, 11.2, 0.28, 0.48, 0x21262b);
    lights.put(-640, 8.23, z, 2.6, 0.063, 0.22, 0xffd294, 0, 0, 0, 2.5);
  }
  // Passenger platform and canopy, northbound.
  solid(-633.25, 9.41, 96, 4.6, 1.02, 58, 0x8c7f6e);
  masonry.put(-633.25, 14.03, 96, 5.6, 0.27, 58, 0x293435);
  fittings.put(-635.14, 9.94, 96, 0.69, 0.045, 58, 0xffbd48);
  for (let z = 69; z <= 124; z += 6) {
    masonry.put(-632, 12, z, 0.23, 4.3, 0.23, iron);
    lights.put(-633, 13.83, z, 0.29, 0.09, 3.18, 0xffdfaa, 0, 0, 0, 2);
  }
  {
    for (let j = 0; j < 2; j++) {
      const z = 77 + j * 19;
      const board = part(
        root,
        new T.MeshBasicMaterial({
          map: label("W  /  WILLOW STREET", "#fff4dc", "#1c2e2b"),
          side: T.DoubleSide,
        }),
        -632.2,
        12.54,
        z,
        4,
        0.86,
        0.1,
      );
      board.rotation.y = pi / 2;
    }
  }
  const train = new Batch(
    root,
    720,
    unit,
    new T.MeshStandardMaterial({ roughness: 0.36, metalness: 0.44 }),
  );
  const body = r.world.createRigidBody(
    r.R.RigidBodyDesc.kinematicPositionBased().setTranslation(
      -637.7,
      11.17,
      96,
    ),
  );
  for (let i = -2; i <= 2; i++) {
    const z = i * 14;
    r.world.createCollider(
      r.R.ColliderDesc.cuboid(1.46, 1.46, 6.74).setTranslation(0, 0, z),
      body,
    );
    train.put(0, 0, z, 2.92, 2.92, 13.48, 0xa8abaa);
    train.put(0, 1.53, z, 2.38, 0.22, 11.6, 0x717672);
    for (const s of [-1, 1]) {
      train.put(1.47 * s, -0.46, z, 0.045, 0.26, 13.5, 0x235375);
      for (let n = -4; n <= 4; n++) {
        const door = Math.abs(n) === 3;
        train.put(
          1.49 * s,
          door ? -0.24 : 0.36,
          z + n * 1.42,
          0.04,
          door ? 2.26 : 0.95,
          1.13,
          0x243339,
        );
        train.put(
          1.514 * s,
          0.38,
          z + n * 1.42,
          0.035,
          0.71,
          0.94,
          door ? 0x698185 : 0xefcb8c,
        );
      }
      train.put(0, 0.31, z + s * 6.76, 2.42, 1.24, 0.07, 0x18242d);
      for (const k of [-1, 1])
        train.put(
          k * 0.95,
          -0.64,
          z + s * 6.8,
          0.26,
          0.26,
          0.08,
          s < 0 ? 0xffefba : 0xd73125,
        );
    }
  }
  train.finish();
  train.mesh.castShadow = true;
  // River and skyline beyond the playable promenade.
  const water = part(
    root,
    new T.ShaderMaterial({
      uniforms: { tick: { value: 0 } },
      vertexShader:
        "varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",
      fragmentShader: `varying vec3 p;uniform float tick;
   void main(){vec2 q=p.xz;float wave=sin(q.x*4.+tick*1.4+sin(q.y*.72))+sin(q.x*11.+q.y*.55-tick)*.42;
   float band=pow(max(0.,cos(q.y*.018+wave*.21)),12.);
   vec3 sea=mix(vec3(.048,.11,.145),vec3(.43,.43,.39),band*.89+.08*wave);
   sea+=vec3(.9,.57,.27)*smoothstep(1.22,1.4,wave)*band;
   gl_FragColor=vec4(sea,1.);}`,
    }),
    -1042,
    -1.35,
    0,
    550,
    1,
    1450,
  );
  for (let j = -32; j <= 32; j++) {
    const h = 44 + Math.abs(Math.sin(j * 44.71)) * 144;
    masonry.put(
      -1070 + Math.sin(24 * j) * 32,
      h / 2,
      j * 20,
      26,
      h,
      19,
      0x605258,
    );
    masonry.put(
      -1070 + Math.sin(24 * j) * 32,
      h,
      j * 20,
      17,
      h * 0.23,
      14,
      0x866e64,
    );
    for (let k = 1; k < 12; k++)
      fittings.put(
        -1056 + Math.sin(24 * j) * 32,
        h * 0.08 * k,
        j * 20,
        0.2,
        1,
        16,
        0x937a69,
      );
  }
  for (const s of [-1, 1]) solid(-770, 1, s * 335, 1, 2, 650, iron);
  solid(-876, -0.49, 0, 200, 0.96, 17, 0x68605a);
  for (const s of [-1, 1]) solid(-876, 0.66, s * 8.4, 200, 1.35, 0.39, iron);
  solid(-975, 1, 0, 0.6, 2, 17, iron);
  for (let j = -973; j < -775; j += 5) {
    fittings.put(j, 0.03, 0, 3, 0.03, 0.14, 0xffc47c);
    for (const side of [-1, 1]) {
      fittings.put(j, 0.04, side * 6.9, 5, 0.03, 0.18, 0xf9e1c7);
      if ((j + 973) % 20 === 0) {
        masonry.put(j, 3.15, side * 8, 0.15, 6.3, 0.15, iron);
        lights.put(j, 6.28, side * 8, 0.45, 0.7, 0.45, 0xffde8f, 0, 0, 0, 2);
      }
    }
  }
  for (const x of [-804, -936]) {
    for (const s of [-1, 1]) {
      solid(x, 22, s * 10, 7, 60, 5, stone);
      for (let k = 0; k < 12; k++)
        masonry.put(x, 4.2 * k, s * 10, 7.41, 0.4, 5.43, 0x826957);
    }
    solid(x, 44, 0, 7, 12, 18, stone);
    for (let j = 0; j < 19; j++) {
      const a = (pi * j) / 18;
      masonry.put(
        x,
        32 + 7.7 * Math.sin(a),
        7.68 * Math.cos(a),
        7.14,
        1.65,
        1.57,
        stone,
        a,
      );
    }
    r.targets.push(new V(x, 52, 10));
  }
  for (let k = 0; k < 66; k++) {
    const x = -935 + k * 2,
      h = 11 + 39 * ((x + 870) / 66) ** 2;
    for (const s of [-1, 1]) {
      fittings.put(x, h / 2, s * 9, 0.062, h, 0.062, iron);
      fittings.put(
        x,
        h,
        s * 9,
        3.22,
        0.36,
        0.36,
        iron,
        0,
        0,
        Math.atan(((x + 870) * 78) / 4356),
      );
    }
  }
  // Park plaza, stepped fountain and small clock tower.
  solid(-580, 0.05, 140, 24, 0.1, 24, 0xb69e82);
  for (let i = 0; i < 4; i++)
    tanks.put(
      -580,
      0.26 + i * 0.27,
      140,
      4 - i * 0.8,
      0.31,
      4 - i * 0.8,
      stone,
    );
  fixed(r, -580, 0.51, 140, 5.5, 1, 5.5);
  tanks.put(-580, 2.3, 140, 0.38, 3, 0.38, 0x54443b);
  tanks.put(-580, 3.8, 140, 1.63, 0.33, 1.63, 0xb98a55);
  for (const k of [-1, 1])
    for (let j = -2; j <= 2; j++) {
      masonry.put(-580 + k * 9, 0.45, 140 + j * 4, 0.76, 0.14, 3, umber);
      masonry.put(-580 + k * 9.35, 0.86, 140 + j * 4, 0.09, 0.72, 3, umber);
      for (const side of [-1, 1])
        fittings.put(
          -580 + k * 9,
          0.23,
          140 + j * 4 + side,
          0.63,
          0.47,
          0.094,
          iron,
        );
    }
  solid(-580, 12, 100, 8, 24, 8, 0x944f32);
  for (let k = 0; k < 6; k++)
    masonry.put(-580, 4 * k + 2, 100, 8.41, 0.45, 8.41, stone);
  caps.put(-580, 30, 100, 6.4, 12, 6.4, iron);
  const signals = new Batch(root, 1200);
  let previousPhase = -1;
  // Signal masts and enamel street blades on the western avenues.
  for (const x of [-720, -680, -600, -560, -520, -480]) {
    for (let z = -600; z <= 600; z += 40) {
      for (const side of [-1, 1]) {
        const px = x + side * 7.54,
          pz = z - side * 7.52;
        fittings.put(px, 2.8, pz, 0.14, 5.6, 0.14, iron);
        fittings.put(px, 0.49, pz, 0.33, 0.98, 0.33, iron);
        fittings.put(px - side * 2.32, 5.52, pz, 4.74, 0.1, 0.1, iron);
        fittings.put(px - side * 1.13, 3.5, pz, 2.28, 0.44, 0.08, 0x126353);
        fittings.put(px - side * 1.13, 3.33, pz, 2.28, 0.026, 0.09, 0xfff4db);
        const head = px - side * 4.43;
        fittings.put(head, 4.98, pz, 0.47, 1.16, 0.36, 0xda891c);
        fittings.put(head, 4.98, pz + side * 0.2, 0.4, 1.06, 0.07, 0x171923);
        for (let k = -1; k <= 1; k++)
          signals.put(
            head,
            4.98 + k * 0.33,
            pz + side * 0.25,
            0.24,
            0.24,
            0.044,
            k === -1 ? 0x32ffba : 0x402627,
            0,
            0,
            0,
            k === -1 ? 2 : 1,
          );
      }
    }
  }
  signals.finish();
  // Time-independent geometry is spatially batched once.
  for (const b of [masonry, fittings, tanks, caps, lights]) b.sealCity();
  root.visible = false;
  function step() {
    const z = 96 + 366 * Math.sin(Math.max(0, r.t - 7) * 0.047);
    body.setNextKinematicTranslation(pos.set(-637.7, 11.17, z));
  }
  const pos = new V();
  function draw() {
    root.visible = r.p.x < -186 && !r.racing;
    if (!root.visible) return;
    const time = r.t + (r.overrideUntil > r.t ? 8 : 0);
    const phase = time % 16 >= 8 ? 2 : time % 16 >= 7 ? 1 : 0;
    if (phase !== previousPhase) {
      previousPhase = phase;
      const lit = new T.Color(
        [0x32ffba, 0xffbc27, 0xff3021][phase],
      ).multiplyScalar(2);
      const off = new T.Color(0x312627);
      for (let i = 0; i < signals.n; i++)
        signals.mesh.setColorAt(i, i % 3 === phase ? lit : off);
      signals.mesh.instanceColor!.needsUpdate = true;
    }
    train.mesh.position.copy(body.translation());
    (water.material as T.ShaderMaterial).uniforms.tick.value = r.t;
  }
  return { step, draw };
}
