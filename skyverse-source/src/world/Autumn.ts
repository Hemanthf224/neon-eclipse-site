import * as T from "three";
import { Batch, Run, pi, fixed } from "../runtime";

// Crossed, alpha-tested branch sprays over a solid canopy core. Texture is
// painted once with a deterministic seed, then shared by every block.
export function autumn(r: Run) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 384;
  const c = canvas.getContext("2d")!;
  let seed = 129;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < 51; i++) {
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
    for (let j = 0; j < 115; j++) {
      const h = rand() * 2 * pi,
        m = rand() ** 0.6 * 42;
      c.fillStyle = [
        "#6b3220",
        "#9a401d",
        "#ba5820",
        "#d98022",
        "#ffaa32",
        "#ffd17a",
      ][Math.max(0, Math.min(5, Math.floor(rand() * 3 + 2.9 - y / 92)))];
      c.beginPath();
      c.ellipse(
        x + Math.cos(h) * m,
        y + Math.sin(h) * m,
        2 + rand() * 4,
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
  const kerb = new Batch(r.scene, 9500, undefined, new T.MeshLambertMaterial());
  kerb.mesh.receiveShadow = true;
  // Only the light-facing silhouette needs to enter the depth pass.
  const shade = new Batch(
    r.scene,
    220,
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
    diffuseColor.rgb*=.65+fissure*1.63;
    diffuseColor.rgb+=smoothstep(.74,1.,fissure)*vec3(.08,.072,.056);`,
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
  return (cx: number, cz: number) => {
    for (let i = -18; i <= -12; i++)
      for (let j = -16; j < 16; j++) {
        const X = i * 40,
          Z = j * 40 + 20;
        if ((X - cx) ** 2 + (Z - cz) ** 2 > 167 ** 2) continue;
        for (const side of [-1, 1]) {
          kerb.put(X + side * 6.6, 0.044, Z, 2.8, 0.065, 24, 0x8d7965);
          kerb.put(X + side * 5.24, 0.084, Z, 0.15, 0.14, 24, 0xd6b993);
          for (let k = -7; k <= 7; k++) {
            kerb.put(
              X + side * 6.62,
              0.082,
              Z + k * 1.55,
              2.64,
              0.024,
              1.51,
              k % 3 ? 0xaaa69d : 0xb8b5ad,
            );
          }
        }
      }
    for (const { x, z, h } of trees) {
      if ((x - cx) ** 2 + (z - cz) ** 2 > 152 ** 2) continue;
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
      timber.put(x, h * 0.37, z, 0.29, h * 0.74, 0.29, 0x392926);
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
            [0xbac188, 0xffe5b1, 0xd6bc8d, 0xa4aa87][
              Math.floor(Math.abs(x + z)) % 4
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
          0.065 + rand() * 0.08,
          0.084,
          1,
          [0xb04a16, 0xffbd48, 0x8a3511][n % 3],
          rand() * pi,
          -pi / 2,
        );
    }
    for (const batch of [leaves, kerb, timber, scatter, shade]) batch.finish();
  };
}
