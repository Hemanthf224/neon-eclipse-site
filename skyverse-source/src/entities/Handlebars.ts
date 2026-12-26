import * as T from "three";
import { Run } from "../runtime";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import "./ride.css";

// Camera-local geometry. Bake the fixed gloves and hardware into one draw.
export function handlebars(r: Run) {
  const root = new T.Group(),
    pieces: T.BufferGeometry[] = [];
  root.visible = false;
  r.scene.add(root);
  const up = new T.Vector3(0, 1, 0);
  function add(g: T.BufferGeometry, color: number) {
    const c = new T.Color(color),
      data = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < data.length; i += 3) c.toArray(data, i);
    g.setAttribute("color", new T.BufferAttribute(data, 3));
    pieces.push(g);
  }
  function bar(
    a: number[],
    b: number[],
    radius: number,
    col: number,
    end = radius,
  ) {
    const from = new T.Vector3().fromArray(a),
      to = new T.Vector3().fromArray(b);
    const g = new T.CylinderGeometry(end, radius, from.distanceTo(to), 16);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        up,
        to.clone().sub(from).normalize(),
      ),
    );
    g.translate(...from.lerp(to, 0.5).toArray());
    add(g, col);
  }
  function oval(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
  ) {
    add(new T.SphereGeometry(1, 18, 12).scale(w, h, d).translate(x, y, z), col);
  }
  const steel = 0x929da5,
    rubber = 0x202734,
    leather = 0x493b34;
  bar([0, -0.53, 0.04], [0, 0, 0], 0.047, 0x285667, 0.032);
  oval(0, -0.01, 0, 0.116, 0.065, 0.058, rubber);
  const fingers: T.Group[] = [];
  for (const s of [-1, 1]) {
    bar([0, 0, 0], [s * 0.24, 0.018, 0.016], 0.018, steel);
    bar([s * 0.21, 0.016, 0.016], [s * 0.376, 0.016, 0.047], 0.022, rubber);
    bar([s * 0.204, 0.016, 0.016], [s * 0.235, 0.016, 0.02], 0.031, 0x101824);
    const start = pieces.length;
    bar([s * 0.225, 0.019, 0.012], [s * 0.32, 0.026, -0.064], 0.007, steel);
    bar([s * 0.32, 0.026, -0.064], [s * 0.37, 0.023, -0.058], 0.006, steel);
    // Index finger wraps the brake blade, the other fingers stay on the grip.
    oval(s * 0.263, 0.035, -0.013, 0.013, 0.017, 0.046, leather);
    oval(s * 0.263, 0.012, -0.052, 0.012, 0.031, 0.014, leather);
    oval(s * 0.263, -0.011, -0.038, 0.011, 0.012, 0.024, 0x251f21);
    const finger = new T.Group();
    finger.position.set(s * 0.263, 0.026, 0.014);
    const geo = mergeGeometries(pieces.splice(start)).translate(
      -s * 0.263,
      -0.026,
      -0.014,
    );
    finger.add(
      new T.Mesh(
        geo,
        new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.64 }),
      ),
    );
    root.add(finger);
    fingers.push(finger);
    for (let i = 0; i < 8; i++)
      bar(
        [s * (0.33 + i * 0.005), 0.016, 0.04],
        [s * (0.333 + i * 0.005), 0.016, 0.04],
        0.024,
        0x111822,
      );
    bar([s * 0.21, 0, 0], [s * 0.134, -0.08, -0.072], 0.005, rubber);
    bar([s * 0.134, -0.08, -0.072], [s * 0.024, -0.16, -0.06], 0.005, rubber);
    bar(
      [s * 0.32, -0.016, 0.09],
      [s * 0.55, -0.29, 0.36],
      0.049,
      0x20344b,
      0.086,
    );
    bar([s * 0.32, -0.016, 0.09], [s * 0.35, -0.05, 0.122], 0.055, 0x101724);
    bar(
      [s * 0.337, -0.036, 0.109],
      [s * 0.342, -0.042, 0.114],
      0.056,
      0xf19b48,
    );
    oval(s * 0.303, 0.021, 0.053, 0.061, 0.043, 0.073, leather);
    oval(s * 0.307, 0.056, 0.054, 0.048, 0.014, 0.046, 0x251f21);
    bar(
      [s * 0.303, 0.012, 0.063],
      [s * 0.346, -0.044, 0.138],
      0.038,
      0x332b2a,
      0.04,
    );
    oval(s * 0.312, 0.002, 0.085, 0.049, 0.048, 0.05, leather);
    for (let j = 0; j < 4; j++) {
      oval(
        s * (0.264 + j * 0.025),
        0.061,
        0.029 + j * 0.004,
        0.012,
        0.012,
        0.027,
        0x342b23,
      );
      bar(
        [s * (0.264 + j * 0.025), 0.073, 0.033],
        [s * (0.268 + j * 0.025), 0.068, 0.077],
        0.0014,
        0xa28b6e,
      );
    }
    for (let i = 0; i < 3; i++) {
      bar(
        [s * 0.275, 0.072, 0.05 + i * 0.01],
        [s * 0.333, 0.072, 0.059 + i * 0.01],
        0.0016,
        0x8c8172,
      );
    }
    for (let i = 1; i < 4; i++) {
      const x = s * (0.26 + i * 0.026);
      oval(x, 0.041, -0.001 + i * 0.004, 0.016, 0.027, 0.038, leather);
      oval(x, 0.009, -0.022 + i * 0.004, 0.012, 0.026, 0.014, 0x362d2b);
      oval(x, -0.012, -0.004 + i * 0.004, 0.012, 0.012, 0.022, leather);
      oval(x, 0.061, 0.006 + i * 0.004, 0.012, 0.01, 0.018, rubber);
    }
    oval(s * 0.257, -0.005, 0.055, 0.024, 0.026, 0.04, leather);
  }
  const mesh = new T.Mesh(
    mergeGeometries(pieces),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.63 }),
  );
  root.add(mesh);
  for (const g of pieces) g.dispose();
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!,
    map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const panel = new T.Mesh(
    new T.PlaneGeometry(0.145, 0.0725),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
  );
  panel.position.set(0, 0.005, 0.06);
  root.add(panel);
  let last = -1,
    brake = 0,
    prev = 0;
  return (visible: boolean) => {
    if (root.visible !== visible) {
      document.body.classList.toggle("riding", visible);
      for (const item of document.querySelectorAll<HTMLElement>(
        "#interface .bottom,#transform",
      ))
        item.inert = visible;
    }
    root.visible = visible;
    if (!visible || !r.car) return;
    const c = r.camera,
      mph = Math.round(Math.abs(r.car.v) * 2.237);
    const dt = Math.min(0.06, r.t - prev);
    prev = r.t;
    brake = T.MathUtils.damp(brake, r.down("KeyS") ? 1 : 0, 16, dt);
    for (const f of fingers) f.rotation.x = -0.32 * brake;
    const phase = r.car.root.userData.pedalPhase || 0,
      effort = r.car.root.userData.effort || 0;
    root.quaternion.copy(c.quaternion);
    root.position
      .set(
        effort * 0.009 * Math.cos(phase),
        -0.204 + 0.005 * effort * Math.sin(phase * 2) + brake * 0.012,
        -0.69,
      )
      .applyQuaternion(c.quaternion)
      .add(c.position);
    root.rotateY(-r.car.steer * 0.16);
    root.rotateZ(-r.car.steer * 0.095 + effort * 0.019 * Math.sin(phase));
    root.scale.setScalar(Math.min(0.95, c.aspect * 1.03));
    if (mph === last) return;
    last = mph;
    ctx.fillStyle = "#081521";
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = "#e4ffff";
    ctx.font = "bold 90px monospace";
    ctx.textAlign = "right";
    ctx.fillText(String(mph), 158, 91);
    ctx.font = "bold 28px monospace";
    ctx.fillText("MPH", 235, 83);
    ctx.fillStyle = "#2cedc2";
    ctx.fillRect(16, 109, Math.min(224, mph * 7), 5);
    map.needsUpdate = true;
  };
}
