import * as T from "three";
import { Run, V, Batch, group, fixed, part, basic, pi } from "../runtime";

export const worlds = ["Painted Bay", "Foundry Noir", "Sky Gardens"];
const palettes = [
  [0x8fbdb1, 0xfed6ad, 0xf59490, 0xffecd1],
  [0x252937, 0x545868, 0xc49a60, 0xead3a7],
  [0x306976, 0xeac7a0, 0xffba45, 0x91f7f6],
];
// Pocket worlds live above the city. Static colliders are enabled only
// during the crossing. The active path is rebuilt on entry, never per frame.
export function crossings(r: Run) {
  const root = group(r.scene),
    solids: ReturnType<typeof fixed>[] = [];
  const walls = new Batch(root, 3200),
    foliage = new Batch(root, 1200, new T.IcosahedronGeometry(1, 0));
  const halos = Array.from({ length: 5 }, () =>
    part(
      root,
      basic(0xffcc67, 2.1),
      0,
      0,
      0,
      1,
      1,
      1,
      new T.TorusGeometry(2.4, 0.092, 7, 48),
    ),
  );
  const towers = new Batch(root, 720);
  const start = new V(0, 283.12, 128);
  const base = new T.MeshBasicMaterial({ color: 0xffe0c0, fog: false });
  const clouds = part(
    root,
    base,
    0,
    245,
    0,
    1100,
    1100,
    1,
    new T.PlaneGeometry(),
  );
  clouds.rotation.x = -pi / 2;
  let index = -1,
    next = 0,
    elapsed = 0;
  function close() {
    for (const c of solids) r.world.removeCollider(c, true);
    solids.length = 0;
    root.visible = false;
    index = -1;
  }
  root.visible = false;
  function enter(id: number) {
    close();
    root.visible = true;
    index = id;
    next = 0;
    elapsed = 0;
    const [shade, sun, hot, light] = palettes[id];
    base.color.set(id === 1 ? 0x565058 : id === 0 ? 0x99c6c6 : 0xf6e1c2);
    function slab(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      col: number,
    ) {
      walls.put(x, y, z, w, h, d, col);
      solids.push(fixed(r, x, y, z, w, h, d));
    }
    for (let i = 0; i < 5; i++) {
      const z = 121 - i * 29,
        x = id === 0 ? 0 : i % 2 ? 4 : -2;
      slab(x, 281, z, 17, 2, 23, shade);
      slab(x, 282.03, z, 15, 0.08, 22, sun);
      for (let j = -5; j <= 5; j++)
        walls.put(x, 282.09, z + j * 2, 14, 0.03, 0.07, shade);
      if (i < 4)
        for (let j = 0; j < 3; j++)
          walls.put(
            x,
            282.13,
            z - 8 - j * 0.6,
            14,
            0.06,
            0.27,
            0xffa336,
            0,
            0,
            0,
            2,
          );
      const arch = halos[i];
      arch.position.set(x, 284.1, z - 4);
      arch.visible = true;
      for (const side of [-1, 1]) {
        const a = x + side * 10;
        const h = 14 + ((i * 17 + side * 5 + id * 2 + 11) % 22);
        slab(a, 278 + h / 2, z, 5, h, 8, shade);
        walls.put(a, 278 + h, z, 6, 0.8, 9, hot);
        for (let j = 0; j < h - 4; j += 3) {
          walls.put(a - side * 2.55, 283 + j, z, 0.14, 1.8, 7, light);
          for (let k = -3; k <= 3; k++)
            walls.put(a - side * 2.68, 283 + j, z + k, 0.19, 2, 0.12, shade);
        }
        if (id === 1) {
          for (let k = 0; k < 3; k++)
            walls.put(a, 280 + h, z + k * 2 - 2, 0.7, 7 + k, 1, shade);
        } else {
          walls.put(a, 280 + h, z, 0.43, 4, 1, shade);
          for (let j = 0; j < 48; j++) {
            const u = Math.sin(j * 2.38),
              v = Math.cos(j * 2.38);
            foliage.put(
              a + u * 3,
              282 + h + Math.sin(j) * 1.4,
              z + v * 3,
              1.9,
              1.5,
              2,
              j % 3 ? hot : light,
              j,
            );
          }
        }
        if (id === 0)
          for (let j = 0; j < 15; j++) {
            const angle = (j * pi) / 28;
            walls.put(
              x + side * Math.cos(angle) * 7.5,
              282 + Math.sin(angle) * 8,
              z + 4,
              1.1,
              1.1,
              1.1,
              sun,
              0,
              0,
              side * angle,
            );
          }
      }
    }
    for (let i = 0; i < 220; i++) {
      const a = i * 2.4,
        dist = 65 + ((i * 71) % 160),
        x = Math.cos(a) * dist,
        z = Math.sin(a) * dist + 60,
        h = ((i * 83) % 70) + 12;
      if (Math.abs(x) < 17) continue;
      towers.put(x, 248 + h / 2, z, 9, h, 11, i % 3 ? shade : sun, a);
      towers.put(x, 248 + h, z, 10, 1, 12, hot, a);
      towers.put(x, 250 + h, z, 0.4, 8, 0.4, light);
    }
    walls.finish();
    foliage.finish();
    towers.finish();
    r.teleport(start);
  }
  return {
    enter,
    close,
    get active() {
      return index >= 0;
    },
    get index() {
      return index;
    },
    get status() {
      return worlds[index] + "　" + next + "/5 · " + elapsed.toFixed(1) + " s";
    },
    tick(dt: number) {
      elapsed += dt;
      if (
        r.p.y < 260 ||
        r.tap("Backspace") ||
        Math.abs(r.p.x) > 58 ||
        r.p.z > 160 ||
        r.p.z < -36
      ) {
        next = 0;
        elapsed = 0;
        for (const hoop of halos) hoop.visible = true;
        r.teleport(start);
        return false;
      }
      if (
        next > 0 &&
        r.ground &&
        r.down("KeyW") &&
        r.p.z < 121 - (next - 1) * 29 - 8
      ) {
        const v = r.body.linvel();
        r.body.setLinvel({ x: v.x, y: 10.4, z: Math.min(v.z, -13) }, true);
      }
      const hoop = halos[next];
      hoop.rotation.z += dt;
      if (
        Math.abs(r.p.z - hoop.position.z) < 1.8 &&
        Math.hypot(r.p.x - hoop.position.x, r.p.y - hoop.position.y) < 2.5
      ) {
        hoop.visible = false;
        r.sound.play("tension");
        next++;
      }
      return next === 5;
    },
  };
}
