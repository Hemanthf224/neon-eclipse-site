import * as T from "three";
import { Batch, Run, pi, fixed } from "../runtime";
import { contacts } from "./SurfaceDetail";

// Street-scale details are emitted on grid transitions, never per frame.
export function streetFurniture(r: Run) {
  const iron = 0x262a29,
    pewter = 0x555858;
  const enamel = new T.MeshLambertMaterial();
  const posts = new Batch(
    r.scene,
    2200,
    new T.CylinderGeometry(0.94, 1, 1, 12),
    enamel,
  );
  const bars = new Batch(r.scene, 6200, undefined, enamel);
  const crowns = new Batch(
    r.scene,
    980,
    new T.SphereGeometry(1, 10, 7),
    enamel,
  );
  const shade = contacts(r, 820);
  const plate = document.createElement("canvas");
  plate.width = 512;
  plate.height = 256;
  const g = plate.getContext("2d")!;
  g.fillStyle = "#16447a";
  g.fillRect(0, 0, 512, 256);
  g.textAlign = "center";
  g.fillStyle = "#fff";
  g.font = "bold 118px Arial";
  g.fillText("P", 256, 119);
  g.fillStyle = "#eaece8";
  g.fillRect(0, 137, 512, 119);
  g.fillStyle = "#1e3960";
  g.font = "bold 41px Arial";
  g.fillText("2 HOUR METER", 256, 186);
  g.font = "bold 32px Arial";
  g.fillText("8 AM – 7 PM", 256, 227);
  const map = new T.CanvasTexture(plate);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const parking = new Batch(
    r.scene,
    110,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map }),
  );
  for (const mesh of [bars.mesh, posts.mesh, crowns.mesh])
    mesh.receiveShadow = true;
  // Keep the physical posts out of the driving lane.
  for (let j = -16; j < 16; j++)
    for (const side of [-1, 1])
      fixed(
        r,
        -600 + side * 5.46,
        1.54,
        j * 40 + (side < 0 ? 16 : 24),
        0.19,
        3.08,
        0.19,
      );
  function treePit(x: number, z: number) {
    bars.put(x, 0.098, z, 0.88, 0.025, 1.87, 0x342c23);
    shade.put(x, z, 1.45, 2.8, 0.118, 0, 0.73);
    for (const k of [-1, 1]) {
      bars.put(x + k * 0.433, 0.34, z, 0.028, 0.038, 1.91, iron);
      bars.put(x, 0.34, z + k * 0.93, 0.89, 0.038, 0.028, iron);
      for (let i = -4; i <= 4; i++)
        bars.put(x + k * 0.433, 0.24, z + i * 0.23, 0.024, 0.31, 0.024, iron);
    }
  }
  function stream(cx: number, cz: number) {
    const begin = Math.max(-16, Math.floor((cz - 132) / 40)),
      end = Math.min(15, Math.floor((cz + 132) / 40));
    if (Math.abs(cx + 600) < 160)
      for (let j = begin; j <= end; j++) {
        const start = j * 40;
        for (const s of [-1, 1]) {
          const x = -600 + s * 5.46,
            z = start + (s < 0 ? 16 : 24);
          // Cast iron pedestal and bell lamp.
          posts.put(x, 2.23, z, 0.067, 4.36, 0.067, iron);
          posts.put(x, 0.47, z, 0.136, 0.76, 0.136, iron);
          for (const [y, radius] of [
            [0.17, 0.21],
            [0.27, 0.17],
            [0.81, 0.155],
            [0.91, 0.113],
            [3.94, 0.104],
            [4.1, 0.16],
            [4.62, 0.28],
          ])
            posts.put(x, y, z, radius, 0.087, radius, iron);
          crowns.put(x, 4.35, z, 0.198, 0.298, 0.198, 0xe9e0c9);
          crowns.put(x, 4.68, z, 0.28, 0.14, 0.28, iron);
          posts.put(x, 4.85, z, 0.043, 0.19, 0.043, iron);
          shade.put(x, z, 0.96, 1.05, 0.108);
          for (const k of [-1, 1])
            bars.put(x + k * 0.167, 4.37, z, 0.026, 0.5, 0.026, iron);
          if (s === 1) {
            bars.put(x, 2.14, z + 0.096, 0.59, 0.365, 0.038, pewter);
            parking.put(x, 2.14, z + 0.12, 0.557, 0.33, 1);
          } else {
            const hz = start + 9.55;
            posts.put(x, 0.48, hz, 0.146, 0.78, 0.146, 0x732a22);
            crowns.put(x, 0.87, hz, 0.175, 0.152, 0.175, 0xb6b2a4);
            for (const y of [0.21, 0.81, 1])
              posts.put(x, y, hz, 0.189, y === 1 ? 0.043 : 0.072, 0.189, iron);
            posts.put(x, 0.595, hz, 0.086, 0.48, 0.086, pewter, 0, pi / 2);
            shade.put(x, hz, 0.87, 0.85, 0.108);
          }
          // Planters next to the garden-level windows.
          for (let row = 0; row < 3; row++) {
            if (s > 0 && (j === 2 || j === 3)) continue;
            const px = -600 + s * 7.04,
              pz = start + 10.04 + row * 8;
            const terra = (row + j) % 2 ? 0x90563b : 0x4c504a;
            posts.put(px, 0.318, pz, 0.251, 0.45, 0.251, terra);
            posts.put(px, 0.542, pz, 0.283, 0.075, 0.283, terra);
            shade.put(px, pz, 1.35, 1.24, 0.109);
            for (let i = 0; i < 9; i++) {
              const a = i * 2.4;
              crowns.put(
                px + 0.139 * Math.cos(a),
                0.69 + 0.075 * Math.sin(a * 4),
                pz + 0.139 * Math.sin(a),
                0.126,
                0.234,
                0.12,
                [0x42532b, 0x254027, 0x6a7939][i % 3],
                a,
                0.53,
              );
            }
          }
        }
      }
    posts.finish();
    bars.finish();
    crowns.finish();
    parking.finish();
    shade.finish();
  }
  return { treePit, stream, batches: [posts, bars, crowns, parking] };
}
