import { district } from "../runtime";
export function* parcels() {
  let id = 0;
  const seed = (n: number) => Math.abs(Math.sin(n * 316.815) * 221.15) % 1;
  // Generate the original core first to preserve mission and collectible indices.
  for (const [start, end] of [
    [-10, 10],
    [-16, -10],
    [10, 16],
  ])
    for (let i = -11; i < 5; i++)
      for (let j = start; j < end; j++) {
        const x = i * 40 + 20,
          z = j * 40 + 20,
          d = district(x, z),
          old = d === "OLD_QUARTER" && z < 400;
        if (
          (i >= 3 && j === -6) ||
          (i === 4 && j === -5) ||
          (i === 0 && j === 0) ||
          (i === -3 && j === 1) ||
          (i === -1 && j === 0)
        )
          continue;
        let h =
          d === "APEX"
            ? 80 + seed(++id) * 92
            : old
              ? 17 + seed(++id) * 18
              : d === "HARBOR"
                ? 12 + seed(++id) * 36
                : 43 + seed(++id) * 60;
        if (z < -400) h = 112 + seed(id) * 146 + (id % 5 === 0 ? 66 : 0);
        else if (z > 400 && i < 3)
          h = 64 + seed(id) * 114 + (id % 7 === 0 ? 83 : 0);
        else if (z < -100 && id % 5 === 2) h += 78;
        // Preserve flight corridors and destination roof elevations.
        const attached =
          h >= 16 &&
          h <= 118 &&
          z !== -620 &&
          (old
            ? id % 4 !== 0
            : (Math.abs(x) === 20 && z >= -60) || id % 3 !== 0);
        yield { x, z, h, id, old, attached, d };
      }
  // Append the western blocks after the original districts so all collectible indices remain stable.
  for (let i = -19; i < -11; i++)
    for (let j = -16; j < 16; j++) {
      const x = 40 * i + 20,
        z = 40 * j + 20;
      if (x === -580 && (z === 140 || z === 100)) continue;
      const height = seed(++id);
      const h =
        height > 0.928 ? 36 + height * 26 : 15 + Math.floor(4 * height) * 3.28;
      yield { x, z, h, id, old: true, attached: true, d: district(x, z) };
    }
  // North terminal district. Keep all existing parcel and collectible IDs stable.
  for (let i = -19; i < 5; i++)
    for (let j = -19; j < -16; j++) {
      const x = i * 40 + 20,
        z = j * 40 + 20;
      const old = i < -8 || j === -19;
      const h = old
        ? 19 + Math.floor(seed(++id) * 9) * 3.32
        : 75 + seed(++id) * 212;
      yield { x, z, h, id, old, attached: old, d: district(x, z) };
    }
}
export function* frontages(x: number, z: number, h: number, id: number) {
  const rows = h > 78 ? 2 : 3,
    w = 24 / rows;
  for (let j = 0; j < rows; j++) {
    const n = id * 7 + j,
      center = z - 12 + w * (j + 0.5);
    const height =
      h +
      1.3 -
      (j === 0
        ? 3.28 *
          (1 + (n % Math.min(4, Math.max(1, Math.floor((h - 13) / 3.28)))))
        : 0);
    yield { x, z: center, h: height, w, id: n };
  }
}
