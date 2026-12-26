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
  if (hero) {
    // Mirrored swept ceramic lenses follow the fitted shell, with a copper hinge.
    for (const k of [-1, 1]) {
      const lens = () => new T.SphereGeometry(1, 22, 12).rotateY(k * 0.33);
      shape(
        lens(),
        0x090f1e,
        k * 0.061,
        0.02,
        -0.132,
        0.064,
        0.044,
        0.029,
        k * 0.46,
      );
      shape(
        lens(),
        0xbee4ee,
        k * 0.059,
        0.021,
        -0.147,
        0.051,
        0.032,
        0.021,
        k * 0.46,
      );
      shape(
        lens(),
        0xffb557,
        k * 0.13,
        0.012,
        -0.014,
        0.009,
        0.04,
        0.023,
        k * 0.29,
      );
      const points = [
        new T.Vector3(k * 0.11, 0.026, -0.096),
        new T.Vector3(k * 0.13, 0.05, 0.035),
        new T.Vector3(k * 0.087, 0.103, 0.095),
        new T.Vector3(0, 0.126, 0.116),
      ];
      shape(
        new T.TubeGeometry(new T.CatmullRomCurve3(points), 16, 0.0045, 6),
        0xe8a659,
        0,
        0,
        0,
        1,
        1,
        1,
      );
    }
    finish(parent);
    return;
  }
  if (head) {
    for (let i = 0; i < 48; i++) {
      const a = i * 2.4,
        h = i / 48,
        r = Math.sqrt(1 - h * h);
      shape(
        new T.SphereGeometry(1, 9, 7),
        [0x1c141b, 0x291b26, 0x372431, 0x231d22][i % 4],
        0.112 * r * Math.cos(a),
        0.158 + h * 0.091,
        0.132 * r * Math.sin(a) - 0.016,
        0.039 + 0.009 * Math.sin(i),
        0.051,
        0.052,
        a,
      );
    }
    finish(head);
  }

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

// Use bone space rather than world coordinates so hats, glasses and badges
// stay seated while the character talks, turns or takes a step.
export function portrait(actor: T.Group, who: number) {
  const head = actor.getObjectByName("Head"),
    chest = actor.getObjectByName("Chest");
  if (!head || !chest) return;
  const color = [
    0xcba44a, 0x8d4625, 0x9acacc, 0x5affe8, 0x51bca1, 0xea7077, 0x7361ae,
  ][who];
  const mat = new T.MeshStandardMaterial({ color, roughness: 0.54 });
  const ink = new T.MeshStandardMaterial({ color: 0x1f2734, roughness: 0.29 });
  const white = new T.MeshStandardMaterial({ color: 0xefe8c9 });
  const oval = new T.SphereGeometry(1, 14, 9);
  const piece = (
    parent: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    geo: T.BufferGeometry = oval,
  ) => {
    const mesh = new T.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    parent.add(mesh);
    return mesh;
  };
  if (who === 1) {
    piece(head, mat, 0, 0.183, -0.01, 0.145, 0.079, 0.166);
    piece(head, ink, 0, 0.157, 0.113, 0.139, 0.013, 0.136);
    piece(chest, ink, 0.11, 0.012, 0.114, 0.04, 0.05, 0.028);
  } else if (who === 2 || who === 6) {
    const frame = new T.TorusGeometry(0.04, 0.0045, 6, 14);
    for (const k of [-1, 1])
      piece(head, ink, 0.051 * k, 0.086, 0.126, 1, 0.79, 1, frame);
    piece(head, ink, 0, 0.087, 0.126, 0.019, 0.004, 0.005);
    piece(chest, mat, 0, 0.024, 0.14, 0.023, 0.147, 0.012);
  } else if (who === 3) {
    piece(head, ink, 0, 0.089, 0, 0.141, 0.168, 0.152);
    piece(head, mat, 0, 0.104, 0.127, 0.122, 0.028, 0.049);
  } else if (who === 5) {
    for (const k of [-1, 1]) {
      piece(head, ink, k * 0.137, 0.078, 0.002, 0.037, 0.068, 0.064);
      piece(head, mat, k * 0.158, 0.078, 0.002, 0.024, 0.055, 0.049);
    }
    piece(chest, ink, 0, -0.016, 0.125, 0.18, 0.021, 0.031).rotation.z = 0.79;
  } else if (who === 4) {
    const box = new RoundedBoxGeometry(1, 1, 1, 2, 0.05);
    piece(chest, mat, -0.088, 0.01, 0.113, 0.079, 0.097, 0.021, box);
    for (const k of [-1, 1])
      piece(
        chest,
        white,
        -0.088,
        0.01,
        0.127,
        k < 0 ? 0.051 : 0.014,
        k < 0 ? 0.014 : 0.051,
        0.009,
        box,
      );
  } else {
    for (const k of [-1, 1])
      piece(head, mat, 0.119 * k, 0.025, 0, 0.014, 0.03, 0.014);
    piece(chest, mat, 0, 0.08, 0.119, 0.12, 0.024, 0.042);
  }
}
