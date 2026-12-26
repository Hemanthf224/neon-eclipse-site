import * as T from "three";
import { Run, Batch, V, fixed, cyan, pink, pi } from "../runtime";

// Keep ornament out of the shadow pass and the centers of landing pads clear.
export function skyline(r: Run) {
  const ribs = new Batch(r.scene, 33500),
    lights = new Batch(r.scene, 21400);
  // Faceted service panels with a fine stencil seam, faded at distance.
  const skin = ribs.mesh.material as T.MeshBasicMaterial;
  skin.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 boxNormal;varying vec3 panel;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 boxNormal=normal;
 panel=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));`,
      );
    shader.fragmentShader =
      "varying vec3 boxNormal;varying vec3 panel;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec2 axis=abs(boxNormal.y)>.5?panel.xz:vec2(panel.x+panel.z,panel.y);
 vec2 cell=fract(axis*vec2(.45,.66)+.5);
 float seam=1.-smoothstep(.008,.031,min(cell.x,cell.y));
 float wear=1.-smoothstep(.04,.24,max(fwidth(axis.x),fwidth(axis.y)));
 diffuseColor.rgb*= (.78+.22*boxNormal.x+.31*boxNormal.y)*(1.-.45*seam*wear);
 diffuseColor.rgb+=vec3(.055,.04,.092)*wear*step(.895,cell.x)*step(.93,cell.y);`,
      );
  };
  const banners = new Batch(
    r.scene,
    256,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: poster(), toneMapped: false }),
  );
  const tones = [0x492269, 0x163966, 0x30194d, 0x192544];
  function tower(x: number, z: number, h: number, i: number, old: boolean) {
    // Mark the roof edge and give landings a visual scale.
    for (const k of [-1, 1]) {
      ribs.put(x + 9 * k, h + 1.34, z, 0.23, 0.08, 18.2, 0x495074);
      lights.put(
        x + 8.5 * k,
        h + 1.39,
        z - 6,
        0.09,
        0.05,
        5,
        0xff9944,
        0,
        0,
        0,
        1.8,
      );
      ribs.put(x, h + 1.33, z + 9 * k, 18.2, 0.06, 0.24, 0x455079);
    }
    // Projecting stone cornices and staggered brick parapets.
    if (old || h < 70) {
      for (const [drop, w, col] of [
        [0.25, 25, 0x856c58],
        [0.66, 24.5, 0x291d2a],
        [1.1, 24.8, 0x664b3d],
      ]) {
        ribs.put(x, h - drop, z, w, 0.24, w, col);
      }
      for (const k of [-1, 1]) {
        ribs.put(x + k * 8, h + 2, z - 8, 1.3, 3.9, 1.45, 0x743f34);
        ribs.put(x + k * 8, h + 4, z - 8, 1.52, 0.31, 1.63, 0x423540);
      }
    }
    if (old || h < 36) return;
    const side = i % 2 ? 1 : -1,
      trim = [0xff356f, 0x50fff9, 0xffb342, 0xb078ff][i % 4];
    // Setback towers above the central avenues. Leave access to roof targets.
    if (h > 82 && i % 4 === 1 && z !== -620 && Math.abs(x) > 20) {
      const stone = i % 8 === 1 ? 0x897865 : 0x4f607b,
        cx = x + side * 5;
      let y = h + 1;
      for (let j = 0; j < 4; j++) {
        const w = 12 - j * 2.7,
          height = 9 - j;
        ribs.put(cx, y + height * 0.5, z - 4, w, height, w, stone);
        fixed(r, cx, y + height * 0.5, z - 4, w, height, w);
        for (const k of [-1, 1]) {
          for (let n = -2; n <= 2; n++) {
            const u = w * n * 0.164;
            ribs.put(
              cx + u,
              y + height * 0.5,
              z - 4 + k * w * 0.5,
              w * 0.085,
              height - 0.65,
              0.16,
              0x17213a,
            );
            ribs.put(
              cx + k * w * 0.5,
              y + height * 0.5,
              z - 4 + u,
              0.16,
              height - 0.65,
              w * 0.085,
              0x17213a,
            );
          }
        }
        y += height;
        lights.put(
          cx,
          y,
          z - 4,
          w + 0.17,
          0.22,
          w + 0.17,
          0xffc26c,
          0,
          0,
          0,
          1.8,
        );
      }
      ribs.put(cx, y + 8, z - 4, 0.32, 16, 0.32, 0x7d7986);
      lights.put(cx, y + 16, z - 4, 0.67, 0.69, 0.67, pink, 0, 0, 0, 5);
    }
    // Paired outriggers and mechanical sky lobbies break the tall glass curtain.
    if (h > 96) {
      for (const k of [-1, 1]) {
        const top = h * (k === side && z !== -620 ? 1.048 : 0.89);
        ribs.put(
          x + k * 10,
          top * 0.55,
          z + 11.92,
          2,
          top * 0.9,
          1.24,
          tones[i % 4],
        );
        lights.put(
          x + k * 10,
          top * 0.55,
          z + 12.56,
          0.22,
          top * 0.9,
          0.12,
          trim,
          0,
          0,
          0,
          2.8,
        );
        for (let floor = 37; floor < h - 9; floor += 42) {
          ribs.put(x, floor, z + k * 12.1, 24.8, 1.95, 0.76, 0x141230);
          lights.put(
            x,
            floor + 0.85,
            z + k * 12.52,
            24.8,
            0.14,
            0.15,
            trim,
            0,
            0,
            0,
            2,
          );
          ribs.put(x + k * 12.18, floor, z, 0.65, 1.95, 24.8, 0x141230);
        }
      }
      if (i % 3 === 0) {
        for (let k = -2; k <= 2; k++) {
          const rise = 8 + (2 - Math.abs(k)) * 6;
          ribs.put(x + k * 2, h + rise / 2, z - 10, 1.8, rise, 2, tones[i % 4]);
          lights.put(
            x + k * 2,
            h + rise,
            z - 10,
            1.9,
            0.44,
            2.1,
            trim,
            0,
            0,
            0,
            3,
          );
        }
      }
    }
    const cap = 4 + (i % 6) * 2.8,
      X = x + side * 7;
    for (let j = 0; j < 3; j++) {
      const w = 7 - j * 1.7;
      ribs.put(
        X,
        h + 1 + (cap * (j + 0.5)) / 3,
        z - 5,
        w,
        cap / 3,
        10 - 2 * j,
        tones[(i + j) % 4],
      );
      lights.put(
        X,
        h + 1 + (cap * (j + 1)) / 3,
        z - 5,
        w + 0.1,
        0.19,
        10.1 - 2 * j,
        trim,
        0,
        0,
        0,
        2.1,
      );
    }
    const mast = 8 + (i % 7) * 2;
    ribs.put(X, h + 1 + cap + mast * 0.5, z - 5, 0.34, mast, 0.34, 0x171432);
    lights.put(
      X,
      h + 1 + cap + mast,
      z - 5,
      0.54,
      0.78,
      0.54,
      pink,
      0,
      0,
      0,
      5,
    );
    for (const k of [-1, 1]) {
      const u = x + 12.2 * k;
      ribs.put(u, h * 0.52, z + 7 * side, 1.3, h * 0.96, 1.8, 0x171834);
      lights.put(
        u + k * 0.69,
        h * 0.62,
        z + 7 * side,
        0.12,
        h * 0.65,
        0.34,
        trim,
        0,
        0,
        0,
        2,
      );
    }
    // Thin service bands, louvers and amber safety lights.
    for (let j = 0; j < 4; j++) {
      ribs.put(X, h + 2 + j * 0.62, z + 0.04, 6.7, 0.28, 0.08, 0x080c22);
      lights.put(
        X + 2.5,
        h + 2 + j * 0.62,
        z + 0.1,
        0.96,
        0.14,
        0.12,
        0xff794f,
        0,
        0,
        0,
        2,
      );
    }
    for (const k of [-1, 1]) {
      ribs.put(
        X + 3.36 * k,
        h + 1 + cap / 6,
        z + 0.16,
        0.18,
        cap / 3,
        0.16,
        0x0c1228,
      );
      lights.put(
        x + k * 11.93,
        h * 0.78,
        z,
        0.43,
        0.26,
        24.12,
        trim,
        0,
        0,
        0,
        1.8,
      );
    }
    if (i % 3 === 1 || (Math.abs(x) === 20 && i % 2 === 0)) {
      const k = x < 0 ? 1 : -1;
      banners.put(
        x + k * 12.7,
        Math.min(h * 0.52, 30),
        z - 2,
        6,
        19,
        1,
        0xffffff,
        (k * pi) / 2,
        0,
        0,
        1.65,
      );
    }
  }
  function finish() {
    for (const x of [-160, -80, 0, 80, 120])
      for (let j = -14; j <= 14; j += 3) {
        const z = j * 40 + 20,
          y = 34 + (((j + 8) * 7 + Math.abs(x)) % 23);
        if (x === 0 && j === 1) continue;
        const tint = j % 2 ? cyan : pink;
        // Suspended power lines trace the streets without obstructing low swings.
        for (let line = 0; line < 2; line++) {
          const sag = 2.4 + line * 1.7;
          for (let n = 0; n < 10; n++) {
            const a = n / 10,
              b = (n + 1) / 10,
              y1 = y - 4 - 4 * sag * a * (1 - a),
              y2 = y - 4 - 4 * sag * b * (1 - b);
            ribs.put(
              x - 7.2 + n * 1.6,
              (y1 + y2) * 0.5,
              z + 3 + line * 1.2,
              Math.hypot(1.6, y2 - y1) + 0.07,
              0.075,
              0.075,
              0x100c21,
              0,
              0,
              Math.atan2(y2 - y1, 1.6),
            );
            if (n % 3 === 1)
              lights.put(
                x - 7.2 + n * 1.6,
                (y1 + y2) * 0.5 - 0.1,
                z + 3 + line * 1.2,
                0.16,
                0.23,
                0.16,
                tint,
                0,
                0,
                0,
                3,
              );
          }
        }
        ribs.put(x, y, z, 16, 2.6, 3.8, 0x241743);
        lights.put(x, y - 0.98, z, 16.1, 0.13, 3.95, tint, 0, 0, 0, 3);
        lights.put(x, y + 0.3, z, 16.1, 0.69, 3.89, 0xffab53, 0, 0, 0, 1.4);
        for (let n = -7; n <= 7; n += 2)
          ribs.put(x + n, y, z, 0.24, 3.36, 4.05, 0x161331, 0, 0, 0.55);
        for (const sign of [-1, 1]) {
          ribs.put(
            x + sign * 6.5,
            y - 2.5,
            z,
            0.48,
            5.2,
            2.1,
            0x13142e,
            0,
            0,
            -sign * 0.58,
          );
          r.targets.push(new V(x + sign * 6.7, y + 1.45, z + 1.8));
        }
        fixed(r, x, y, z, 16, 2.6, 3.8);
      }
    // A staggered skyline backing the northern flight corridor.
    for (let i = 0; i < 39; i++) {
      const x = -431 + i * 20,
        z = -835 - (i % 3) * 24,
        h = 125 + ((i * 101) % 174);
      ribs.put(x, h * 0.5, z, 17, h, 22, tones[i % 4]);
      ribs.put(x + 3, h + 10, z, 7, 28, 7, tones[(i + 1) % 4]);
      lights.put(x + 3, h + 26, z, 1.6, 2, 1.6, pink, 0, 0, 0, 4);
    }
    for (let i = 0; i < 48; i++) {
      const x = 356 + (i % 4) * 34,
        z = -450 + i * 19,
        h = 83 + ((i * 71) % 192);
      ribs.put(x, h * 0.5, z, 23, h, 16, tones[i % 4]);
      ribs.put(x, h + 15, z, 11, 30, 8, tones[(i + 1) % 4]);
      lights.put(
        x - 12,
        h * 0.62,
        z,
        0.6,
        h * 0.65,
        1.4,
        i % 2 ? cyan : pink,
        0,
        0,
        0,
        2,
      );
    }
    ribs.sealCity();
    lights.sealCity();
    banners.finish();
  }
  return { tower, finish };
}
function poster() {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 1152;
  const g = c.getContext("2d")!;
  g.fillStyle = "#250e46";
  g.fillRect(0, 0, 384, 1152);
  g.fillStyle = "#ff245f";
  g.fillRect(12, 12, 360, 1128);
  g.fillStyle = "#ffb444";
  g.beginPath();
  g.arc(186, 356, 171, 0, pi * 2);
  g.fill();
  g.fillStyle = "#220f42";
  g.beginPath();
  g.arc(234, 310, 155, 0, pi * 2);
  g.fill();
  for (let i = 0; i < 17; i++) g.fillRect(0, 402 + i * 13, 384, 1 + i * 0.72);
  g.fillRect(0, 610, 384, 530);
  g.transform(1, -0.19, 0, 1, 0, 70);
  g.font = "italic 1000 165px Arial";
  g.fillStyle = "#fff8dd";
  g.fillText("SOL", 15, 770, 350);
  g.fillText("AR", 15, 910, 340);
  g.fillStyle = "#23ffe3";
  g.font = "900 48px Arial";
  g.fillText("FM • 98.6", 23, 999, 334);
  for (let i = 0; i < 49; i++) g.fillRect(18 + i * 7, 1075, 2 + (i % 4), 37);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
