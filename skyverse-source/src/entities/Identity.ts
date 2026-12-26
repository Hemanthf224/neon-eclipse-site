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
        new T.SphereGeometry(1, 9, 7),
        [0x1c141b, 0x291b26, 0x372431, 0x231d22][i % 4],
        0.112 * r * Math.cos(a),
        (hero ? 0.082 : 0.158) + h * 0.091,
        0.132 * r * Math.sin(a) - 0.016,
        0.039 + 0.009 * Math.sin(i),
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
  const round = () => new RoundedBoxGeometry(1, 1, 1, 3, 0.29);
  const soft = () => new T.SphereGeometry(1, 14, 10);
  const shell = 0x203346,
    edge = 0x152334,
    strap = 0x6c4736;
  // A soft day pack, separate stitched pocket, shoulder webbing and a collar.
  // The arm and shirt silhouettes come directly from the animated skin.
  shape(round(), shell, 0, 0.03, -0.164, 0.316, 0.408, 0.17);
  shape(round(), edge, 0, 0.037, -0.201, 0.312, 0.362, 0.108);
  shape(round(), strap, 0, -0.053, -0.244, 0.277, 0.151, 0.064);
  shape(round(), 0x2e262a, 0, -0.012, -0.275, 0.205, 0.012, 0.011);
  shape(round(), 0xc29456, 0.078, -0.028, -0.285, 0.009, 0.038, 0.008, -0.16);
  shape(round(), 0xbf8044, 0, 0.102, -0.256, 0.037, 0.037, 0.01, 0.785);
  for (const k of [-1, 1]) {
    shape(round(), edge, k * 0.137, 0.11, 0.107, 0.048, 0.28, 0.061, k * -0.12);
    shape(round(), edge, k * 0.128, 0.208, -0.016, 0.046, 0.036, 0.246);
    shape(round(), strap, k * 0.129, 0.058, -0.228, 0.022, 0.236, 0.022);
    shape(
      soft(),
      0x215a60,
      k * 0.085,
      0.222,
      -0.062,
      0.128,
      0.059,
      0.13,
      k * 0.24,
    );
    shape(
      soft(),
      0x161a20,
      k * 0.121,
      0.224,
      0.062,
      0.046,
      0.071,
      0.065,
      k * 0.32,
    );
    shape(
      soft(),
      0x8a674c,
      k * 0.123,
      0.22,
      0.104,
      0.042,
      0.059,
      0.028,
      k * 0.32,
    );
  }
  finish(chest);
}
