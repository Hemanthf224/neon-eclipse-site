import * as T from "three";
import { Run, Batch, part, basic, label, fixed, unit } from "../runtime";

// All addresses share three spatially partitioned batches. Lobbies are set into
// the pedestrian edge of the street, keeping the through lanes open.
export function landmarks(r: Run, sites: [string, number, number][]) {
  const shell = new Batch(
      r.scene,
      2400,
      unit,
      new T.MeshStandardMaterial({ roughness: 0.6, metalness: 0.21 }),
    ),
    glass = new Batch(
      r.scene,
      900,
      unit,
      new T.MeshStandardMaterial({ metalness: 0.55, roughness: 0.2 }),
    ),
    light = new Batch(r.scene, 900);
  const dyes = [
    0x993d2b, 0xad622a, 0x257b88, 0x484461, 0xdc7930, 0xc33e2c, 0x512b70,
    0x84371b, 0x1569a1, 0x155b5c, 0x218589, 0x2c3557, 0x964435, 0x51372b,
    0x744132, 0x347265, 0x4f555b, 0x6c693c, 0x42658a, 0x3e4451, 0x075555,
  ];
  const signs = [
    "07 • VALE",
    "JO / MOTOR WORKS",
    "FREQUENCY LAB",
    "PRISM",
    "SAFFRON Rx",
    "PIT WALL",
    "AFTER HOURS",
    "CURRENT 09",
    "FERRY",
    "HEIGHTS",
    "ASSEMBLY",
    "DOME",
    "ANALOG",
    "ROAST",
    "LINDEN",
    "WILLOW",
    "LOCAL",
    "CLOCKTOWER",
    "RIVER",
    "OVERLOOK",
    "MERIDIAN 06",
  ];
  sites.forEach(([, x, z], i) => {
    if (i === 19) return; // the suspension bridge has no sidewalk at ground level
    const eastWest = Math.abs(x - Math.round(x / 40) * 40) > 6;
    const h = i === 15 ? 9.92 : 0,
      X = eastWest ? x : x - 6.12,
      Z = eastWest ? z - 6.12 : z;
    const box = (
      a: number,
      y: number,
      b: number,
      w: number,
      t: number,
      d: number,
      col: number,
      m = shell,
    ) => {
      m.put(
        X + (eastWest ? b : a),
        y + h,
        Z + (eastWest ? a : b),
        eastWest ? d : w,
        t,
        eastWest ? w : d,
        col,
        0,
        0,
        0,
        m === light ? 1.95 : 1,
      );
    };
    const c = dyes[i],
      steel = 0x2d3438;
    const room = [1, 2, 4, 10, 20].includes(i),
      length = room ? 7.1 : 3.8;
    const top = i === 20 ? 5.7 : i === 2 ? 4.5 : 3.17 + (i % 3) * 0.24;
    box(-1.56, top / 2, 0, 0.13, top, length, steel);
    box(-1.44, 1.72, 0, 0.09, 2.84, length - 0.16, c);
    box(0, top, 0, 3.5, 0.25, length + 0.42, c);
    box(
      1.74,
      top - 0.07,
      0,
      0.056,
      0.058,
      length + 0.44,
      i === 2 || i === 20 ? 0x73ffef : 0xffbf74,
      light,
    );
    for (const side of [-1, 1]) {
      box(
        1.29,
        top * 0.5,
        side * (length / 2 - 0.12),
        0.118,
        top,
        0.125,
        steel,
      );
      box(
        -0.15,
        top * 0.59,
        side * (length / 2 - 0.12),
        2.72,
        top * 0.78,
        0.09,
        0x35515c,
        glass,
      );
      box(-0.14, top * 0.55, side * (length / 2 - 0.18), 2.91, 0.085, 0.083, c);
    }
    for (let j = -2; j <= 2; j++) {
      box(0.15, top + 0.25, j * length * 0.223, 3.84, 0.11, 0.15, steel);
      box(-1.31, 1.9, j * length * 0.199, 0.042, 2.14, 0.044, 0xffd5a0, light);
    }
    if (room) {
      fixed(r, X - 1.55, h + top / 2, Z, 0.1, top, length);
      fixed(r, X, h + top, Z, 3.5, 0.25, length + 0.42);
      for (const side of [-1, 1]) {
        fixed(
          r,
          X - 0.15,
          h + top * 0.59,
          Z + side * (length / 2 - 0.12),
          2.72,
          top * 0.78,
          0.09,
        );
      }
      box(0, top - 0.22, 0, 0.23, 0.04, length - 0.42, 0xffefbc, light);
      box(-1.14, 1.1, 0, 0.79, 0.11, length - 0.3, 0xc19b72);
      for (const k of [-1, 1]) box(-1.2, 0.51, k * 2, 0.52, 1, 0.48, steel);
    }
    if (i === 1) {
      // tool board, service bench and three tyres
      for (let k = 0; k < 14; k++) {
        box(
          -1.16,
          2.11,
          k * 0.26 - 1.78,
          0.09,
          0.35 + 0.13 * (k % 4),
          0.075,
          k % 2 ? 0x85999c : 0xf1b447,
        );
      }
      for (let j = 0; j < 3; j++)
        part(
          r.scene,
          new T.MeshStandardMaterial({ color: 0x1b1f24 }),
          X + 0.35,
          0.14 + j * 0.255,
          Z - 2.46,
          1,
          1,
          1,
          new T.TorusGeometry(0.41, 0.125, 8, 20),
        ).rotation.x = Math.PI / 2;
    } else if (i === 2 || i === 10) {
      box(-1.24, 2.38, 0, 0.13, 1.8, 4.36, 0x182f39);
      for (let j = 0; j < 52; j++)
        box(
          -1.15,
          2.38 + Math.sin(j * 0.54) * 0.4,
          j * 0.076 - 1.94,
          0.08,
          0.08,
          0.071,
          0x58ffeb,
          light,
        );
      for (const j of [-1, 1]) {
        box(0, 0.81, j * 2, 1, 0.1, 1.62, 0xbf8b64);
        box(0, 0.39, j * 2, 0.15, 0.8, 0.17, steel);
      }
    } else if (i === 4) {
      for (let j = 0; j < 16; j++)
        box(
          -1,
          1.3,
          -2.86 + j * 0.37,
          0.23,
          0.29,
          0.24,
          [0xb6ccca, 0xf3e4be, 0x709ca9][j % 3],
        );
      box(1.5, 3, 2, 0.1, 1, 0.31, 0xeeffe9, light);
      box(1.51, 3, 2, 0.1, 0.31, 1, 0xeeffe9, light);
    } else if (i === 20) {
      for (let k = 0; k < 7; k++) {
        const X0 = x + 4.81,
          Z0 = z - 9 + k * 2.9;
        shell.put(X0, 1.65, Z0, 2.63, 3.15, 2.9, 0x873923);
        glass.put(X0, 2.05, Z0, 2.67, 1.32, 2.63, 0x193545);
        light.put(X0, 1.27, Z0, 2.71, 0.061, 2.9, 0xffad36, 0, 0, 0, 1.68);
        shell.put(X0, 3.29, Z0, 2.79, 0.26, 2.892, 0xb8bdb5);
        shell.put(X0, 3.56, Z0, 1.83, 0.27, 2.37, steel);
        for (const side of [-1, 1]) {
          shell.put(X0 + side * 0.91, 0.09, Z0, 0.1, 0.12, 2.91, steel);
          const wall = X0 + side * 1.356;
          for (const y of [0.32, 0.42, 1.16, 2.83])
            shell.put(wall, y, Z0, 0.05, 0.044, 2.89, 0xcca676);
          for (const z of [-1.35, 0, 1.35])
            shell.put(wall, 2.05, Z0 + z, 0.053, 1.37, 0.076, 0xada496);
          if (k % 3 === 0) {
            shell.put(wall, 0.01 + 1.43, Z0, 0.111, 2.85, 1.27, 0x98704a);
            for (const j of [-1, 1])
              glass.put(
                wall + side * 0.066,
                1.82,
                Z0 + j * 0.289,
                0.046,
                1.7,
                0.48,
                0x132124,
              );
          } else {
            light.put(
              wall,
              2.56,
              Z0,
              0.061,
              0.041,
              2.48,
              0xffd27a,
              0,
              0,
              0,
              1.7,
            );
            shell.put(wall, 1.02, Z0, 0.054, 0.18, 1.44, 0xe1ab5d);
          }
        }
      }
      fixed(r, x + 4.81, 1.64, z - 0.3, 2.62, 3.12, 20.3);
    } else if ([3, 7, 9, 11, 17].includes(i)) {
      for (let j = 0; j < 6; j++) {
        const width = 2.44 - j * 0.34;
        box(0, top + 0.38 + j * 0.72, 0, width, 0.68, width, steel);
        box(0, top + 0.71 + j * 0.72, 0, width, 0.048, width, c, light);
      }
      if (i === 11)
        part(
          r.scene,
          new T.MeshStandardMaterial({ color: 0x889aab, metalness: 0.55 }),
          X,
          top + 4.53,
          Z,
          1,
          1,
          1,
          new T.SphereGeometry(1.22, 20, 14),
        );
    } else {
      const n = 3 + (i % 6);
      for (let j = 0; j < n; j++) {
        box(-0.34, 0.54, j * 0.36 - 1.1, 0.52, 1, 0.28, j % 2 ? steel : c);
        box(-0.25, 1.07, j * 0.36 - 1.1, 0.66, 0.07, 0.31, 0xc89a71);
      }
    }
    const sign = part(
      r.scene,
      new T.MeshBasicMaterial({ map: label(signs[i], "#fff5d4", "#122735") }),
      X + (eastWest ? 0 : 1.8),
      h + top + 0.37,
      Z + (eastWest ? 1.8 : 0),
      room ? 5.45 : 3.6,
      room ? 1.07 : 0.74,
      0.07,
    );
    sign.rotation.y = eastWest ? 0 : Math.PI / 2;
  });
  // The radio gantry anchors the north approach to the station.
  for (const k of [-1, 1]) {
    shell.put(k * 5.8, 4.1, -724, 0.45, 8.2, 0.45, 0x365563);
    light.put(k * 5.55, 4.1, -724, 0.07, 8.2, 0.06, 0x52ffdd, 0, 0, 0, 2);
  }
  shell.put(0, 8, -724, 12.6, 0.51, 0.9, 0x252e39);
  part(
    r.scene,
    new T.MeshBasicMaterial({
      map: label("06    /    THE OTHER SIDE", "#94fbd8", "#0b212a"),
    }),
    0,
    6.66,
    -724,
    10.35,
    2,
    0.19,
  );
  for (const m of [shell, light, glass]) m.sealCity();
}
