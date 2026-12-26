import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// One shared cargo shell and four rotating wheel hubs. Local front is +Z,
// matching the imported models before their fleet-space rotation.
function painted(geometry: T.BufferGeometry, color: number) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const c = new T.Color(color),
    n = g.attributes.position.count;
  const values = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(values, 3 * i);
  g.setAttribute("color", new T.BufferAttribute(values, 3));
  return g;
}
export function courierVan() {
  const shell: T.BufferGeometry[] = [];
  const oil = 0x171b20,
    steel = 0x898e94,
    ivory = 0xdcdad1,
    paint = 0x344c54,
    glass = 0x243442,
    brass = 0xe9a24b;
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    radius = 0,
    angle = 0,
  ) {
    const g = radius
      ? new RoundedBoxGeometry(w, h, d, 2, radius)
      : new T.BoxGeometry(w, h, d);
    shell.push(painted(g.rotateX(angle).translate(x, y, z), color));
  }
  part(0, -0.087, 0, 2.19, 0.31, 5.52, oil, 0.065);
  part(0, 0.8, -0.84, 2.25, 1.85, 3.74, ivory, 0.16);
  part(0, 0.38, 1.83, 2.13, 1.08, 1.85, paint, 0.18);
  part(0, 0.91, 1.59, 2.075, 1.26, 1.47, paint, 0.14);
  part(0, 1.15, 2.29, 1.91, 0.72, 0.096, glass, 0.046, -0.27);
  part(0, 1.54, 1.58, 2.13, 0.153, 1.52, paint, 0.074);
  part(0, 0.85, 2.51, 2.06, 0.22, 0.54, paint, 0.105);
  part(0, 0.36, 2.773, 1.25, 0.42, 0.08, oil, 0.036);
  for (let i = 0; i < 5; i++)
    part(0, 0.192 + i * 0.081, 2.821, 1.12, 0.014, 0.018, steel);
  for (const side of [-1, 1]) {
    part(1.045 * side, 1.14, 1.69, 0.051, 0.62, 0.94, glass, 0.024);
    part(1.14 * side, 1.05, 2.13, 0.212, 0.06, 0.06, oil);
    part(1.23 * side, 1.12, 2.13, 0.11, 0.32, 0.176, oil, 0.038);
    part(side * 0.81, 0.51, 2.745, 0.34, 0.187, 0.094, 0xfff1c2, 0.033);
    part(side * 1.126, 0.36, -0.84, 0.012, 0.53, 3.49, paint);
    part(side * 1.13, 0.65, -0.84, 0.012, 0.042, 3.5, brass);
    part(side * 1.071, 0.63, 1.41, 0.033, 0.043, 0.23, steel);
    for (let i = 0; i < 6; i++)
      part(
        side * 1.126,
        1.155,
        -2.33 + i * 0.56,
        0.022,
        0.777,
        0.024,
        0xaaa99e,
      );
    part(side * 0.48, 0.85, -2.712, 0.939, 1.6, 0.027, 0xb1b3b1);
    part(side * 0.48, 0.85, -2.732, 0.89, 1.54, 0.024, ivory);
    part(side * 0.48, 1.169, -2.748, 0.799, 0.647, 0.028, glass, 0.014);
    part(side * 0.12, 0.665, -2.77, 0.125, 0.047, 0.04, oil);
    part(side * 1.012, 0.34, -2.702, 0.107, 0.448, 0.104, 0xc62b1c, 0.05);
    part(side * 1.012, 0.45, -2.751, 0.104, 0.069, 0.03, brass);
    for (const z of [-1.73, 1.77])
      part(side * 1.01, -0.083, z, 0.29, 0.383, 1.08, oil, 0.124);
  }
  for (const end of [-1, 1]) {
    part(0, -0.017, end * 2.735, 2.18, 0.226, 0.215, oil, 0.08);
    part(0, 0.064, end * 2.85, 0.49, 0.117, 0.021, 0xefdeaf);
  }
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.38,
  });
  const body = new T.Mesh(mergeGeometries(shell), mat);
  body.castShadow = true;
  const wheel = mergeGeometries([
    painted(
      new T.CylinderGeometry(0.4, 0.4, 0.265, 22).rotateZ(Math.PI / 2),
      0x161618,
    ),
    painted(
      new T.CylinderGeometry(0.263, 0.263, 0.28, 18).rotateZ(Math.PI / 2),
      steel,
    ),
    painted(
      new T.CylinderGeometry(0.21, 0.21, 0.287, 18).rotateZ(Math.PI / 2),
      oil,
    ),
    painted(
      new T.CylinderGeometry(0.116, 0.116, 0.302, 8).rotateZ(Math.PI / 2),
      steel,
    ),
  ]);
  const root = new T.Group();
  root.add(body);
  for (const side of [-1, 1])
    for (const end of [-1, 1]) {
      const hub = new T.Mesh(wheel, mat);
      hub.name = end > 0 ? "Wheel_F" : "Wheel_R";
      hub.position.set(side * 1.033, -0.35, end > 0 ? 1.77 : -1.73);
      root.add(hub);
    }
  return root;
}
