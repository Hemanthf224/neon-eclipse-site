import * as T from "three";
import { Batch, Run, pi } from "../runtime";
import { parcels } from "./Parcels";

// Street trees on the building side of the kerb. Reuse the same
// instanced crowns, flower heads and lamp standards across the district.
export function garden(
  r: Run,
  addTree: (x: number, z: number, h: number) => void,
) {
  const bark = new Batch(r.scene, 1600),
    crowns = new Batch(r.scene, 8400, new T.IcosahedronGeometry(1, 0)),
    lamps = new Batch(r.scene, 400);
  let seed = 772;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const sites = [...parcels()].filter(
    (b) => Math.abs(b.x) <= 180 && Math.abs(b.z) < 265,
  );
  const shapes = sites.map(({ x, z, id }) => {
    const side = Math.abs(x) === 20 ? -Math.sign(x) : id % 2 ? 1 : -1;
    return { x: x + side * 13.84, z: z + ((id % 3) - 1) * 6, side, id };
  });
  for (const { x, z, id } of shapes)
    addTree(x, z, 5.4 + (1.72 * ((id * 31) % 53)) / 53);
  const stream = (cx: number, cz: number) => {
    seed = 772;
    for (const { x, z, side, id } of shapes) {
      if ((x - cx) ** 2 + (z - cz) ** 2 > 158 ** 2) continue;
      seed = 4411 + id * 977;
      const l = z + (id % 3 === 2 ? -5 : 5);
      bark.put(x, 1.69, l, 0.09, 3.38, 0.09, 0x252838);
      bark.put(x + side * 0.34, 3.38, l, 0.82, 0.08, 0.08, 0x252838);
      lamps.put(
        x + side * 0.66,
        3.11,
        l,
        0.26,
        0.45,
        0.26,
        0xffbb61,
        0,
        0,
        0,
        2.4,
      );
      bark.put(x + side * 0.66, 3.38, l, 0.46, 0.1, 0.46, 0x433343);
      bark.put(x + side * 0.66, 2.85, l, 0.32, 0.08, 0.32, 0x433343);
      for (let i = 0; i < 4; i++) {
        const X = x - side * 1.32,
          Z = z + i * 0.72;
        bark.put(X, 4.72, Z, 0.43, 0.39, 0.71, 0x854338);
        for (let j = 0; j < 4; j++)
          crowns.put(
            X + side * 0.2,
            4.98 - random() * 0.64,
            Z + random() * 0.4,
            0.29,
            0.36,
            0.35,
            j === 3 ? 0xe76b83 : 0x436442,
            pi * random(),
          );
      }
    }
    bark.finish();
    crowns.finish();
    lamps.finish();
  };
  stream.batches = [bark, crowns, lamps];
  return stream;
}
