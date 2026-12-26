import { study } from "./Study";
import * as T from "three";
import { Run, V, group, part, basic, fixed, add, label, pi } from "../runtime";
export function home(r: Run) {
  const room = group(r.scene, 0, 115, 20);
  study(room);
  const bounds: ReturnType<typeof fixed>[] = [];
  const box = (
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    solid = false,
  ) => {
    const m = part(
      room,
      new T.MeshStandardMaterial({ color, roughness: 0.73 }),
      x,
      y,
      z,
      w,
      h,
      d,
    );
    if (solid) bounds.push(fixed(r, x, 115 + y, 20 + z, w, h, d));
    return m;
  };
  const oak = 0x95563a,
    trim = 0x392532,
    cream = 0xffd798;
  box(oak, 0, -0.12, 0, 14, 0.24, 14, true);
  const grain = document.createElement("canvas");
  grain.width = 192;
  grain.height = 1024;
  const g = grain.getContext("2d")!;
  g.fillStyle = "#f3e3d6";
  g.fillRect(0, 0, 192, 1024);
  for (let i = 0; i < 3800; i++) {
    g.fillStyle = i % 3 ? "#72391819" : "#fffbe83e";
    g.fillRect((i * 139) % 192, (i * 731) % 1024, 1, 4 + (i % 109));
  }
  const wood = new T.CanvasTexture(grain);
  wood.colorSpace = T.SRGBColorSpace;
  for (let i = -11; i < 12; i++)
    (
      box(i % 2 ? 0xa46542 : 0xb97c55, i * 0.6, 0.008, 0, 0.587, 0.016, 14)
        .material as T.MeshStandardMaterial
    ).map = wood;
  box(0xc0634e, 0, 0.028, 1, 6, 0.026, 5);
  box(0x134053, 0, 0.045, 1, 5.74, 0.018, 4.71);
  for (let i = -2; i <= 2; i++)
    box(0xeeab67, i, 0.06, 1, 0.75, 0.012, 0.75).rotation.y = pi / 4;
  for (const sign of [-1, 1]) {
    box(sign > 0 ? 0x355360 : 0xc39165, sign * 7, 2.5, 0, 0.18, 5, 14, true);
    box(trim, sign * 6.84, 0.19, 0, 0.18, 0.35, 14);
  }
  box(0x925943, 0, 2.5, 7, 14, 5, 0.1, true);
  box(0xffedde, 0, 5, 0, 14, 0.1, 14, true);
  // Real doorway and one flight. Treads sit on one continuous ramp so that
  // the capsule and camera never bounce on individual risers.
  const hinge = group(room, -1.16, 0, -6.72),
    lock = fixed(r, 0, 116.6, 13.28, 2.34, 3.2, 0.16);
  let opened = false;
  const oakPanel = new T.MeshStandardMaterial({
    color: 0x145350,
    roughness: 0.45,
  });
  const brass = new T.MeshStandardMaterial({
    color: 0xe6a455,
    metalness: 0.67,
    roughness: 0.29,
  });
  part(hinge, oakPanel, 1.16, 1.61, 0, 2.32, 3.22, 0.13);
  for (const x of [0.59, 1.72])
    for (const y of [0.84, 2.37]) {
      part(hinge, brass, x, y, 0.078, 0.91, 1.28, 0.032);
      part(hinge, oakPanel, x, y, 0.1, 0.85, 1.22, 0.04);
    }
  part(
    hinge,
    brass,
    2.07,
    1.42,
    0.18,
    0.19,
    0.19,
    0.17,
    new T.SphereGeometry(0.6, 16, 10),
  );
  box(trim, 0, 3.3, -6.74, 2.7, 0.16, 0.39);
  box(0xb98967, 0, 4.2, -6.87, 3.2, 1.6, 0.3, true);
  for (const side of [-1, 1]) {
    box(0xecc69b, side * 4.25, 0.45, -7, 5.5, 0.9, 0.19);
    box(0xecc69b, side * 4.25, 4.6, -7, 5.5, 0.8, 0.19);
    bounds.push(fixed(r, side * 4.09, 117.5, 13, 5.82, 5, 0.18));
    for (let x = 1.3; x < 7; x += 1.38)
      box(trim, side * x, 2.55, -6.95, 0.11, 3.4, 0.17);
    for (const y of [1, 2.13, 3.8])
      box(trim, side * 4.25, y, -6.91, 5.5, 0.08, 0.15);
    box(trim, side * 1.28, 1.65, -6.74, 0.22, 3.3, 0.4);
    box(0x976c58, side * 1.48, 2.46, -6.9, 0.26, 4.92, 0.35);
    box(0xbca98c, side * 1.66, 0, -12, 0.12, 9.8, 10, true);
    for (let j = 0; j < 12; j++) {
      const y = -Math.max(0, Math.min(14, j * 2 - 3)) * 0.18;
      box(0x264847, side * 1.56, y - 0.51, -7.4 - j * 0.8, 0.1, 3.7, 0.79);
    }
    for (let j = 0; j < 15; j++)
      box(trim, side * 1.41, 0.51 - j * 0.18, -8.6 - j * 0.4, 0.052, 1, 0.052);
    box(0xb36d38, side * 1.41, 1 - 1.26, -11.4, 0.105, 0.1, 6.25).rotation.x =
      -Math.atan(0.45);
  }
  box(oak, 0, -0.11, -7.8, 3.24, 0.22, 1.6, true);
  for (let j = 1; j <= 14; j++) {
    box(0x795444, 0, -0.18 * j - 0.1, -8.4 - 0.4 * j, 3.16, 0.2, 0.4);
    box(0xd8a05c, 0, -0.18 * j, -8.21 - 0.4 * j, 3.17, 0.035, 0.032);
  }
  bounds.push(
    fixed(r, 0, 115 - 1.26 - 0.14, 8.6, 3.2, 0.22, 6.24, -Math.atan(0.45)),
  );
  box(0x674038, 0, -2.64, -15.6, 3.24, 0.24, 2.8, true);
  box(0x274148, 0, 1.03, -17, 3.25, 7.73, 0.19, true);
  box(trim, 0, 4.84, -12, 3.25, 0.16, 10, true);
  box(0x704938, 0, -0.93, -16.84, 2.3, 3.18, 0.12);
  for (let i = -1; i <= 1; i++)
    box(0xd3c497, i * 0.59, -0.55, -16.76, 0.51, 1.52, 0.04);
  for (const z of [-8, -14]) {
    part(
      room,
      basic(0xffd997, 2),
      0,
      (z === -8 ? 2.9 : 0.88) + 0.18,
      z,
      0.68,
      0.08,
      0.65,
    );
  }
  function sign(text: string, x: number, y: number, z: number, w: number) {
    part(
      room,
      new T.MeshBasicMaterial({ map: label(text, "#ffe1ad", "#1b2030") }),
      x,
      y,
      z,
      w,
      w * 0.204,
      1,
      new T.PlaneGeometry(),
    );
  }
  sign("LOBBY    /    EXIT", 0, 1, -16.72, 2.2);
  sign("COPPER ROW   /   7B", 0, 3.81, -6.31, 2.85);
  box(trim, -5, 0.35, 3.1, 3.25, 0.7, 5.4, true);
  box(cream, -5, 0.8, 3.1, 3.1, 0.32, 5.25);
  box(0x236277, -5, 1, 2.57, 3.17, 0.23, 4.15);
  for (const x of [-5.78, -4.22]) box(0xffe4ae, x, 1.1, 5.04, 1.36, 0.36, 0.93);
  box(oak, -4, 1.64, -4.78, 3.5, 3.28, 1.52, true);
  for (const x of [-5.18, -4, -2.82]) {
    box(0x462c34, x, 1.67, -3.99, 1.08, 3.06, 0.16);
    for (let i = 0; i < 6; i++)
      box(0xb87345, x - 0.43 + i * 0.17, 1.64, -3.88, 0.076, 2.97, 0.11);
    box(cream, x + 0.3, 1.48, -3.78, 0.055, 0.43, 0.09);
  }
  sign("WARDROBE", -4, 3.54, -4, 2);
  box(oak, 4, 1.13, -4.47, 4.5, 0.16, 1.61, true);
  for (const x of [2.1, 5.95]) box(trim, x, 0.56, -4.47, 0.22, 1.13, 1.42);
  // Voice-note workstation. One cached texture, no live browser overlay.
  box(0x1a1f27, 4, 1.98, -4.86, 2.42, 1.44, 0.1);
  const display = document.createElement("canvas");
  display.width = 1024;
  display.height = 560;
  const ctx = display.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, 1024, 560);
  bg.addColorStop(0, "#152a3e");
  bg.addColorStop(1, "#090d1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 560);
  ctx.fillStyle = "#93e6da";
  ctx.font = "bold 24px monospace";
  ctx.fillText("INBOX     /    1 NEW", 60, 75);
  ctx.fillText("07:08", 875, 75);
  ctx.fillStyle = "#fff3d6";
  ctx.font = "bold 78px Segoe UI";
  ctx.fillText("Amara Sen", 54, 204);
  for (let i = 0; i < 110; i++) {
    const h =
      6 +
      120 *
        Math.abs(
          Math.cos(i * 0.164) * Math.sin(i * 38.12) * Math.cos(i * 0.52),
        );
    ctx.fillStyle = i < 35 ? "#ffbb54" : "#6a969e";
    ctx.fillRect(60 + i * 8.25, 337 - h / 2, 5, h);
  }
  ctx.fillStyle = "#d3e5ef";
  ctx.font = "28px monospace";
  ctx.fillText("TRAM ARCHIVE    /    00:04", 59, 482);
  const map = new T.CanvasTexture(display);
  map.colorSpace = T.SRGBColorSpace;
  part(
    room,
    new T.MeshBasicMaterial({ map }),
    4,
    2,
    -4.8,
    2.32,
    1.28,
    1,
    new T.PlaneGeometry(),
  );
  box(0x353a42, 4, 1.23, -4.24, 2.42, 0.05, 1.14);
  box(0x1f242d, 4, 1.26, -4.42, 2.16, 0.025, 0.59);
  box(0x4b535a, 4.1, 1.26, -3.91, 0.74, 0.016, 0.36);

  for (let i = 0; i < 6; i++)
    box(
      [0xcd5c42, 0x67a595, 0xe1b465][i % 3],
      5.62,
      1.29 + i * 0.11,
      -4.35,
      0.77,
      0.09,
      0.52,
    ).rotation.y = i * 0.19;
  for (const x of [-6.35, 6.12]) {
    box(0xa4472a, x, 0.48, -1, 0.83, 0.95, 0.83);
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4,
        leaf = part(
          room,
          basic(i % 2 ? 0x367349 : 0x649852),
          x + 0.39 * Math.cos(a),
          1.48 + i * 0.048,
          -1 + 0.39 * Math.sin(a),
          0.19,
          0.74,
          0.12,
          new T.SphereGeometry(1, 8, 6),
        );
      leaf.rotation.z = Math.cos(a) * 0.75;
      leaf.rotation.x = -Math.sin(a) * 0.75;
    }
  }
  box(0x734330, 5.61, 0.41, 3.62, 2.43, 0.8, 4.15, true);
  box(0xc97945, 6.5, 1.11, 3.62, 0.51, 1.42, 4.17);
  for (let i = 0; i < 3; i++)
    box(0xe4a565, 5.44, 0.91, 2.29 + i * 1.32, 1.83, 0.38, 1.26);
  for (const x of [-3, 3]) {
    box(trim, x, 4.4, 0, 0.04, 1, 0.04);
    part(
      room,
      basic(0xffcd84, 2),
      x,
      3.9,
      0,
      0.48,
      0.44,
      0.48,
      new T.CylinderGeometry(0.5, 1, 1, 16),
    );
  }
  return Object.assign(
    (on: boolean) => {
      opened = false;
      hinge.rotation.y = 0;
      lock.setEnabled(on);
      room.visible = on;
      for (const c of bounds) c.setEnabled(on);
    },
    {
      isOpen() {
        return opened;
      },
      open() {
        opened = true;
        lock.setEnabled(false);
      },
      tick(dt: number) {
        if (opened)
          hinge.rotation.y = T.MathUtils.damp(hinge.rotation.y, 1.55, 7, dt);
      },
    },
  );
}
