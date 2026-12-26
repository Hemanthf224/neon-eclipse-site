import { streetFurniture } from "./StreetFurniture";
import { paving } from "./SurfaceDetail";
import * as T from "three";
import { Batch, Run, pi, fixed } from "../runtime";

// Crossed, alpha-tested branch sprays over a solid canopy core. Texture is
// painted once with a deterministic seed, then shared by every block.
export function autumn(r: Run) {
  const furniture = streetFurniture(r);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 384;
  const c = canvas.getContext("2d")!;
  let seed = 129;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < 56; i++) {
    const angle = rand() * pi * 2,
      dist = Math.sqrt(rand()) * 142,
      x = 192 + dist * Math.cos(angle),
      y = 192 + dist * Math.sin(angle) * 0.79;
    c.strokeStyle = "#623a26";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(194, 241);
    c.quadraticCurveTo(185 + (x - 181) * 0.5, y + 40, x, y);
    c.stroke();
    for (let j = 0; j < 89; j++) {
      const h = rand() * 2 * pi,
        m = rand() ** 0.73 * 38;
      c.fillStyle = [
        "#382e1c",
        "#584220",
        "#89612b",
        "#ba8134",
        "#d39a47",
        "#ffcc6b",
      ][Math.max(0, Math.min(5, Math.floor(rand() * 3 + 2.9 - y / 92)))];
      c.beginPath();
      c.ellipse(
        x + Math.cos(h) * m,
        y + Math.sin(h) * m,
        1.9 + rand() * 3,
        1 + rand() * 2,
        h,
        0,
        pi * 2,
      );
      c.fill();
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const leaves = new Batch(
    r.scene,
    1850,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map, alphaTest: 0.43, side: T.DoubleSide }),
  );
  const kerb = new Batch(r.scene, 9500, undefined, paving());
  kerb.mesh.receiveShadow = true;
  // Only the light-facing silhouette needs to enter the depth pass.
  const shade = new Batch(
    r.scene,
    320,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  shade.mesh.castShadow = true;
  shade.mesh.customDepthMaterial = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    map,
    alphaTest: 0.48,
    side: T.DoubleSide,
  });
  const bark = new T.MeshLambertMaterial();
  bark.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec2 trunk;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ntrunk=uv;",
      );
    shader.fragmentShader =
      "varying vec2 trunk;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
    vec2 ridges=trunk*vec2(65.,19.);
    ridges.x+=1.3*sin(2.*ridges.y+sin(ridges.x));
    float fissure=fract(52.982*fract(dot(floor(ridges),vec2(.06711,.005837))));
    diffuseColor.rgb*=.82+fissure*.86;
    diffuseColor.rgb+=smoothstep(.74,1.,fissure)*vec3(.045,.043,.037);`,
      );
  };
  const timber = new Batch(
    r.scene,
    2200,
    new T.CylinderGeometry(0.57, 1, 1, 10),
    bark,
  );
  const scatter = new Batch(r.scene, 13000, new T.PlaneGeometry());
  const trees: { x: number; z: number; h: number }[] = [];
  for (let i = -18; i <= -12; i++)
    for (let j = -16; j < 16; j++)
      for (const s of [-1, 1]) {
        const x = i * 40 + 5.86 * s,
          z = j * 40 + 13 + rand() * 14,
          h = 5.5 + rand() * 2.2;
        if (i !== -16 && i !== -15 && rand() < 0.17) continue;
        if (i === -15) {
          const other = j * 40 + (z - j * 40 > 20 ? 11 : 29);
          trees.push({ x, z: other, h: h + 0.55 });
          fixed(r, x, 1.91, other, 0.29, 3.82, 0.29);
        }
        trees.push({ x, z, h });
        fixed(r, x, 1.91, z, 0.29, 3.82, 0.29);
      }
  const stream = (cx: number, cz: number) => {
    // Stream both directions of the grid. Keep intersections and transit uncluttered.
    const minX = Math.max(-18, Math.floor((cx - 186) / 40)),
      maxX = Math.min(5, Math.ceil((cx + 186) / 40));
    const minZ = Math.max(-16, Math.floor((cz - 186) / 40)),
      maxZ = Math.min(16, Math.ceil((cz + 186) / 40));
    for (let i = minX; i <= maxX; i++)
      for (let j = minZ; j <= maxZ; j++) {
        const X = i * 40,
          Z = j * 40;
        for (const alongX of [false, true]) {
          const x = X + (alongX ? 20 : 0),
            z = Z + (alongX ? 0 : 20);
          if ((x - cx) ** 2 + (z - cz) ** 2 > 167 ** 2 || x > 200 || z > 640)
            continue;
          for (const side of [-1, 1]) {
            const dx = alongX ? 0 : side,
              dz = alongX ? side : 0;
            kerb.put(
              x + dx * 6.6,
              0.044,
              z + dz * 6.6,
              alongX ? 24 : 2.8,
              0.065,
              alongX ? 2.8 : 24,
              0x83796e,
            );
            kerb.put(
              x + dx * 5.24,
              0.084,
              z + dz * 5.24,
              alongX ? 24 : 0.15,
              0.14,
              alongX ? 0.15 : 24,
              0xaba8a0,
            );
            for (let k = -7; k <= 7; k++)
              kerb.put(
                x + dx * 6.62 + (alongX ? k * 1.55 : 0),
                0.082,
                z + dz * 6.62 + (alongX ? 0 : k * 1.55),
                alongX ? 1.51 : 2.64,
                0.024,
                alongX ? 2.64 : 1.51,
                k % 3 ? 0x979590 : 0xaaa8a3,
              );
          }
        }
      }
    for (const { x, z, h } of trees) {
      if ((x - cx) ** 2 + (z - cz) ** 2 > 152 ** 2) continue;
      if (Math.abs(x + 600) < 7 || x > -210) furniture.treePit(x, z);
      seed = Math.abs(Math.floor(x * 241 + z * 71));
      for (const side of [-1, 1])
        shade.put(
          x + side * 1.14,
          h,
          z,
          5.7,
          5.3,
          1,
          0xffffff,
          side * 0.84,
          -1.02,
        );
      timber.put(x, h * 0.37, z, 0.202, h * 0.74, 0.202, 0x53483e);
      for (let a = 0; a < 6; a++) {
        const yaw = a * 2.4,
          u = Math.sin(yaw),
          v = Math.cos(yaw);
        timber.put(
          x + u * 0.91,
          h * 0.71,
          z + v * 0.91,
          0.109,
          3.07,
          0.108,
          0x4a3021,
          yaw,
          0.68,
        );
        if (Math.abs(x + 600) < 7) {
          timber.put(
            x + Math.sign(-600 - x) * 1.55,
            h - 0.97,
            z + v * 0.8,
            0.08,
            4.4,
            0.08,
            0x4c3627,
            yaw * 0.04,
            0,
            Math.sign(x + 600) * 0.96,
          );
        }
        for (let k = 0; k < 2; k++)
          leaves.put(
            x +
              u * 1.56 +
              (Math.abs(x + 600) < 7 ? Math.sign(-600 - x) * 2.02 : 0),
            h + 0.5 * rand() - (Math.abs(x + 600) < 7 ? 0.55 : 0),
            z + v * 1.56,
            Math.abs(x + 600) < 7 ? 7.8 : 5.1,
            4.5,
            1,
            [0xc3d8be, 0xffdec0, 0xe4d4b8, 0xbcbd98][
              (Math.floor(Math.abs(x + z)) + a) % 4
            ],
            yaw + k * 1.57,
            0.25,
            rand() - 0.5,
          );
      }
      for (let n = 0; n < 68; n++)
        scatter.put(
          x + (rand() - 0.5) * (Math.abs(x + 600) < 7 ? 8 : 3),
          0.112,
          z + rand() * 10 - 5,
          0.037 + rand() * 0.07,
          0.059,
          1,
          [0xb04a16, 0xffbd48, 0x8a3511][n % 3],
          rand() * pi,
          -pi / 2,
        );
    }
    furniture.stream(cx, cz);
    for (const batch of [leaves, kerb, timber, scatter, shade]) batch.finish();
  };
  stream.addTree = (x: number, z: number, h: number) => {
    trees.push({ x, z, h });
  };
  stream.batches = [...furniture.batches, leaves, kerb, timber, scatter];
  return stream;
}
