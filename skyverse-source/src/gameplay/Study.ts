import * as T from "three";
import { Batch, group, part, basic, pi } from "../runtime";
export function study(room: T.Group) {
  const b = new Batch(room, 440);
  for (let i = 0; i < 14; i++)
    for (let j = 0; j < 4; j++)
      b.put(
        3.02 + i * 0.15,
        1.286,
        -4.62 + j * 0.135,
        0.136,
        0.024,
        0.115,
        i === 13 && j === 2 ? 0xd58b45 : 0x383d46,
      );
  const pot = new Batch(room, 40, new T.CylinderGeometry(1, 0.78, 1, 12));
  const petals = new Batch(room, 300, new T.IcosahedronGeometry(1, 0));
  for (const x of [-2.4, 2.26, 4.35, 6.12]) {
    b.put(x, 4.14, -5.97, 2.05, 0.09, 0.54, 0x58332d);
    for (let i = 0; i < 9; i++) {
      const X = x - 0.8 + i * 0.17;
      const h = 0.27 + 0.23 * Math.abs(Math.sin(i * 7 + x));
      b.put(
        X,
        4.19 + h / 2,
        -5.92,
        0.145,
        h,
        0.29,
        [0x923d30, 0x6a6853, 0xa37945, 0x254054][i % 4],
      );
      b.put(X, 4.26, -5.76, 0.116, 0.035, 0.017, 0xffcb72);
    }
    pot.put(x + 0.81, 4.34, -5.82, 0.19, 0.32, 0.19, 0xbb6241);
    for (let i = 0; i < 23; i++) {
      const a = i * 2.4;
      petals.put(
        x + 0.8 + 0.17 * Math.sin(a),
        4.56 - (i / 23) ** 3 * 1.08,
        -5.67 + Math.cos(a) * 0.16,
        0.092,
        0.18,
        0.081,
        i % 5 === 1 ? 0xe58472 : i % 2 ? 0x397357 : 0x85a15a,
        a,
        0,
        0.7 * Math.sin(a),
      );
    }
  }
  for (let j = 0; j < 6; j++) {
    const x = 2.32 + j * 0.11;
    b.put(
      x,
      1.221 + j * 0.004,
      -4.1,
      0.6,
      0.01,
      0.55,
      j % 2 ? 0xffdfa6 : 0xd6a065,
      j * 0.18,
    );
  }
  pot.put(5.1, 1.35, -3.95, 0.114, 0.26, 0.114, 0x358270);
  for (let i = -2; i <= 2; i++)
    b.put(
      5.1 + i * 0.026,
      1.59,
      -3.95,
      0.022,
      0.38,
      0.022,
      i % 2 ? 0xb34739 : 0xfad687,
      0,
      0,
      -i * 0.16,
    );
  pot.put(2.28, 1.26, -4.83, 0.29, 0.09, 0.29, 0x282436);
  b.put(2.28, 1.86, -4.83, 0.05, 1.29, 0.05, 0x443532);
  b.put(2.44, 2.51, -4.83, 0.46, 0.05, 0.05, 0xb67c4e, 0, 0, 0.18);
  pot.put(2.64, 2.43, -4.83, 0.235, 0.24, 0.235, 0xffac51);
  pot.put(2.64, 2.29, -4.83, 0.191, 0.036, 0.191, 0xffda8c, 0, 0, 0, 2);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++)
      b.put(
        s * (6.66 - i * 0.102),
        2.6,
        -6.36 + 0.065 * Math.cos(i * 3.14),
        0.125,
        4.72,
        0.19,
        i % 2 ? 0xad553e : 0xde8758,
      );
    for (let j = 0; j < 5; j++)
      b.put(
        3 * s,
        3.76 + 0.1 * j,
        0,
        0.49 - 0.024 * j,
        0.024,
        0.49 - 0.024 * j,
        0xba7847,
        j * 0.3,
      );
  }
  // Ishan’s listening station and the hand-drawn signature from the tunnel.
  const band = new T.MeshStandardMaterial({
    color: 0x273034,
    roughness: 0.43,
    metalness: 0.48,
  });
  const cushions = new T.MeshStandardMaterial({
    color: 0x191a1e,
    roughness: 0.85,
  });
  part(
    room,
    band,
    2.65,
    1.54,
    -3.93,
    1,
    1,
    1,
    new T.TorusGeometry(0.265, 0.028, 8, 32, Math.PI),
  );
  for (const dir of [-1, 1]) {
    part(room, band, 2.65 + dir * 0.265, 1.48, -3.93, 0.04, 0.17, 0.055);
    part(
      room,
      cushions,
      2.65 + dir * 0.24,
      1.36,
      -3.93,
      0.103,
      0.16,
      0.132,
      new T.SphereGeometry(1, 16, 10),
    );
    part(
      room,
      basic(0xf7a349),
      2.65 + dir * 0.307,
      1.36,
      -3.93,
      0.086,
      0.107,
      0.093,
      new T.SphereGeometry(1, 16, 10),
    );
  }
  const page = document.createElement("canvas");
  page.width = 512;
  page.height = 330;
  const c = page.getContext("2d")!;
  c.fillStyle = "#efd19e";
  c.fillRect(0, 0, 512, 330);
  c.fillStyle = "#715842";
  c.font = "bold 20px monospace";
  c.fillText("TUNNEL 06    /    I. VALE", 40, 305);
  for (let i = 0; i < 17; i++) {
    let height = 60 + Math.sin(i * 17) * 41;
    c.fillStyle = "#41434a";
    c.fillRect(29 + i * 27, 257 - height, 25, height);
  }
  c.lineJoin = "round";
  c.lineCap = "round";
  for (const [width, color] of [
    [33, "#101925"],
    [20, "#dd5936"],
    [6, "#ffe9ba"],
  ] as const) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke(
      new Path2D(
        "M44 146 L210 47 L160 212 L294 45 L231 212 L441 56 L382 143 L444 151 L224 221 L148 168 L45 204",
      ),
    );
  }
  const map = new T.CanvasTexture(page);
  map.colorSpace = T.SRGBColorSpace;
  part(
    room,
    new T.MeshBasicMaterial({ map }),
    5.68,
    2.56,
    -4.97,
    1.52,
    0.98,
    1,
    new T.PlaneGeometry(),
  ).rotation.z = 0.075;
  b.finish();
  petals.finish();
  pot.finish();
}
