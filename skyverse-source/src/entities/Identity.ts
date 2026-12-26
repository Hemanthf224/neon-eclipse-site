import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Accessories are attached in bone space so the underlying gait and airborne
// animation continue to drive them. Merge each rigid cluster to one draw.
export function outfit(parent: T.Object3D, hero = false) {
  const pieces: T.BufferGeometry[] = [];
  function shape(
    g: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    angle = 0,
  ) {
    g.scale(sx, sy, sz);
    g.rotateZ(angle);
    g.translate(x, y, z);
    const geo = g.index ? g.toNonIndexed() : g;
    geo.deleteAttribute("uv");
    const c = new T.Color(color),
      n = geo.attributes.position.count;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    geo.setAttribute("color", new T.BufferAttribute(a, 3));
    pieces.push(geo);
  }
  function finish(node: T.Object3D) {
    const mesh = new T.Mesh(
      mergeGeometries(pieces),
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }),
    );
    mesh.castShadow = true;
    node.add(mesh);
    pieces.length = 0;
  }
  const head = hero ? parent : parent.getObjectByName("Head");
  if (head) {
    for (let i = 0; i < 48; i++) {
      const a = i * 2.4,
        h = i / 48,
        r = Math.sqrt(1 - h * h);
      shape(
        new T.IcosahedronGeometry(1, 1),
        [0x1c141b, 0x291b26, 0x372431, 0x231d22][i % 4],
        0.112 * r * Math.cos(a),
        (hero ? 0.082 : 0.158) + h * 0.091,
        0.132 * r * Math.sin(a) - 0.016,
        0.044 + 0.013 * Math.sin(i),
        0.051,
        0.052,
        a,
      );
    }
    finish(head);
  }
  if (hero) return;
  const chest = parent.getObjectByName("Chest");
  if (!chest) return;
  const round = () => new RoundedBoxGeometry(1, 1, 1, 0.15);
  shape(round(), 0x12454a, 0, 0.031, -0.002, 0.412, 0.49, 0.266);
  shape(round(), 0xe4d0ad, 0, 0.038, 0.129, 0.177, 0.425, 0.033);
  shape(round(), 0x282535, 0, 0.018, -0.17, 0.35, 0.43, 0.153);
  shape(round(), 0x634033, 0, -0.06, -0.249, 0.307, 0.19, 0.047);
  shape(round(), 0xd48244, 0, 0.108, -0.25, 0.052, 0.049, 0.015, 0.78);
  for (const k of [-1, 1]) {
    shape(
      round(),
      0x342833,
      k * 0.142,
      0.139,
      0.113,
      0.047,
      0.304,
      0.07,
      k * -0.12,
    );
    shape(round(), 0xcf8950, k * 0.122, 0.058, -0.25, 0.021, 0.245, 0.021);
    shape(
      round(),
      0x226365,
      k * 0.109,
      0.218,
      -0.095,
      0.23,
      0.106,
      0.176,
      k * 0.24,
    );
  }
  finish(chest);
  for (const side of ["L", "R"]) {
    const arm = parent.getObjectByName("UpperArm_" + side);
    if (arm) {
      shape(round(), 0x174b51, 0, -0.128, 0, 0.151, 0.315, 0.158);
      shape(round(), 0x326463, 0, -0.265, 0, 0.154, 0.06, 0.16);
      finish(arm);
    }
  }
}
