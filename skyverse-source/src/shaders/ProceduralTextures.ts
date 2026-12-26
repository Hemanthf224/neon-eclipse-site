import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  NoColorSpace,
  type WebGLRenderer,
} from "three";
export const names = [
  "Wet asphalt",
  "Tactile concrete",
  "Brownstone",
  "Ribbed steel",
  "Carbon weave",
  "Flake lacquer",
  "Office atlas",
  "Sign atlas",
] as const;
const tau = Math.PI * 2;
const mod = (x: number, n: number) => x - Math.floor(x / n) * n;
function hash(x: number, y: number) {
  let a = Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801);
  a = Math.imul(a ^ (a >>> 16), 2246822519);
  return ((a ^ (a >>> 13)) >>> 0) / 4294967296;
}
function noise(u: number, v: number, f: number) {
  const x = u * f,
    y = v * f,
    i = Math.floor(x),
    j = Math.floor(y);
  let a = x - i,
    b = y - j;
  a *= a * (3 - 2 * a);
  b *= b * (3 - 2 * b);
  const left = i % f,
    right = (i + 1) % f,
    top = j % f,
    bottom = (j + 1) % f;
  return (
    (1 - b) * ((1 - a) * hash(left, top) + a * hash(right, top)) +
    b * ((1 - a) * hash(left, bottom) + a * hash(right, bottom))
  );
}
function canvas(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c.getContext("2d")!;
}
export function createMaps(renderer: WebGLRenderer, id: number, size = 1024) {
  if (!names[id] || !Number.isInteger(size) || size < 128 || size > 4096)
    throw RangeError("Invalid surface or resolution");
  const color = canvas(size),
    normal = canvas(size),
    rough = canvas(size),
    ao = canvas(size);
  const glow = id >= 6 ? canvas(size) : null;
  const base = color.createImageData(size, size),
    nrm = normal.createImageData(size, size),
    rgh = rough.createImageData(size, size),
    occ = ao.createImageData(size, size);
  const heights = new Float32Array(size * size);
  const depth = id === 6 ? canvas(size) : null;
  for (let y = 0, i = 0; y < size; y++)
    for (let x = 0; x < size; x++, i++) {
      const u = x / size,
        v = y / size,
        g = hash(x, y) - 0.5,
        w = noise(u, v, 6),
        fine = noise(u, v, 48);
      let r = 0,
        b = 0,
        k = 0,
        h = 0,
        a = 1,
        q = 0.65;
      switch (id) {
        case 0: {
          const track = Math.cos(tau * 2 * u) ** 14,
            crack = Math.abs(Math.sin(tau * (u * 2 + w * 0.5 + fine * 0.09)));
          const tar = crack < 0.037,
            oil = w + 0.15 * fine > 0.72;
          const paint =
            u < 0.018 || u > 0.982 || (Math.abs(u - 0.5) < 0.014 && v < 0.63);
          r = 35 + g * 33 + fine * 15 - track * 12 - (tar ? 22 : 0);
          k = r + 3;
          b = r + (oil ? 20 : 8);
          h = 0.4 + g * 0.14 - (tar ? 0.22 : 0);
          q = oil ? 0.06 : tar ? 0.24 : 0.84 - 0.47 * w - 0.12 * track;
          if (paint && g > -0.46) {
            r = 231 + g * 37;
            k = r - (u > 0.2 && u < 0.8 ? 61 : 4);
            b = k - (k < 200 ? 130 : 12);
            h += 0.085;
            q = 0.48;
          }
          break;
        }
        case 1: {
          const joint = Math.min(
            Math.abs(mod(u * 4 + 0.5, 1) - 0.5),
            Math.abs(mod(v * 4 + 0.5, 1) - 0.5),
          );
          const pit = g < -0.481,
            strip = v > 0.76 && v < 0.99;
          const dot = Math.max(
            0,
            1 - Math.hypot(mod(u * 24, 1) - 0.5, mod(v * 24, 1) - 0.5) * 4,
          );
          r = 146 + g * 28 + w * 21 - (joint < 0.025 ? 43 : 0) - (pit ? 44 : 0);
          k = r + 3;
          b = r + 4;
          h = 0.5 + g * 0.06 - (pit ? 0.12 : 0);
          q = 0.78;
          if (joint < 0.009) {
            a = 0.49;
            h = 0.12;
          } else if (joint < 0.048 && fine > 0.54) {
            r *= 0.68;
            k *= 0.79;
            b *= 0.51;
          }
          if (strip) {
            r = 229 + g * 19;
            k = 163 + dot * 27;
            b = 32;
            h = 0.56 + dot * 0.36;
            q = 0.54;
            a = 1;
          }
          break;
        }
        case 2: {
          const row = Math.floor(v * 16),
            col = u * 8 + (row % 2) * 0.5;
          const d = Math.min(
            mod(col, 1) * 2,
            2 - mod(col, 1) * 2,
            mod(v * 16, 1),
            1 - mod(v * 16, 1),
          );
          const brick = hash(Math.floor(col) % 8, row);
          const soot =
            noise(u, mod(v * 0.25, 1), 32) * Math.sin(v * tau * 0.5) ** 2;
          r = 110 + brick * 65 + g * 32 + fine * 24 - soot * 53;
          k = r * 0.48;
          b = r * 0.34;
          h = 0.5 + brick * 0.11 + g * 0.07;
          q = 0.82;
          if (d < 0.066 + 0.03 * g) {
            h = 0.24;
            r = 132 + g * 39;
            k = r * 0.92;
            b = r * 0.83;
            a = 0.73;
          }
          break;
        }
        case 3: {
          const ridge = Math.cos(tau * u * 16),
            seam = mod(v * 4, 1) < 0.019,
            rivet =
              Math.hypot(mod(u * 8, 1) - 0.5, mod(v * 4, 1) * 2 - 0.12) < 0.046;
          const rust = w + fine * 0.34 + g * 0.14 > 1;
          r = 128 + hash(Math.floor(u * 4), y) * 34 + ridge * 14;
          k = r + 10;
          b = r + 22;
          q = 0.23 + hash(1, y) * 0.28;
          h = 0.46 + ridge * 0.24 + g * 0.02;
          if (rust) {
            r = 149;
            k = 76;
            b = 38;
            q = 0.86;
          }
          if (seam) {
            h = 0.06;
            a = 0.48;
          }
          if (rivet) {
            h = 0.94;
            r = k = b = 223;
            q = 0.19;
          }
          break;
        }
        case 4: {
          const row = Math.floor(v * 64),
            xx = mod(u * 64 + row * 0.5, 1) - 0.5,
            yy = mod(v * 64, 1) - 0.5;
          const edge =
            Math.max(Math.abs(xx), 0.5 * Math.abs(xx) + 0.86 * Math.abs(yy)) >
            0.418;
          const strand = Math.sin(tau * 128 * (u + (row % 2 ? 1 : -1) * v));
          h = edge ? 0.19 : 0.45 + strand * 0.08;
          r = 22 + strand * 8 + g * 8;
          k = r * 1.5;
          b = r * 2.4;
          q = 0.42 + 0.16 * strand;
          a = edge ? 0.52 : 1;
          break;
        }
        case 5: {
          const flake = g > 0.434;
          r = flake ? 220 : 140 + w * 14;
          k = flake ? 94 : 13;
          b = flake ? 104 : 43 + fine * 17;
          q = flake ? 0.09 : 0.26 + g * 0.06;
          h = 0.5 + (flake ? 0.033 : 0);
          break;
        }
        default:
          r = 11;
          k = 18;
          b = 32;
          h = 0.5;
          q = 0.34;
      }
      const j = i * 4;
      base.data[j] = r;
      base.data[j + 1] = k;
      base.data[j + 2] = b;
      base.data[j + 3] = 255;
      heights[i] = h;
      for (let c = 0; c < 3; c++) {
        rgh.data[j + c] = 255 * q;
        occ.data[j + c] = 255 * a;
      }
      rgh.data[j + 3] = occ.data[j + 3] = 255;
    }
  // Periodic Sobel kernel, including all four corners.
  const at = (x: number, y: number) =>
    heights[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0, j = 0; y < size; y++)
    for (let x = 0; x < size; x++, j += 4) {
      const dx =
        at(x - 1, y - 1) +
        2 * at(x - 1, y) +
        at(x - 1, y + 1) -
        at(x + 1, y - 1) -
        2 * at(x + 1, y) -
        at(x + 1, y + 1);
      const dy =
        at(x - 1, y + 1) +
        2 * at(x, y + 1) +
        at(x + 1, y + 1) -
        at(x - 1, y - 1) -
        2 * at(x, y - 1) -
        at(x + 1, y - 1);
      const z = 0.72,
        s = 127 / Math.hypot(dx, dy, z);
      nrm.data[j] = 128 + dx * s;
      nrm.data[j + 1] = 128 + dy * s;
      nrm.data[j + 2] = 128 + z * s;
      nrm.data[j + 3] = 255;
    }
  color.putImageData(base, 0, 0);
  normal.putImageData(nrm, 0, 0);
  rough.putImageData(rgh, 0, 0);
  ao.putImageData(occ, 0, 0);
  if (glow) drawAtlas(color, glow, depth, size);
  function texture(ctx: CanvasRenderingContext2D, srgb = false) {
    const t = new CanvasTexture(ctx.canvas);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }
  const maps = {
    map: texture(color, true),
    normalMap: texture(normal),
    roughnessMap: texture(rough),
    aoMap: texture(ao),
    emissiveMap: glow ? texture(glow, true) : null,
  };
  const depthMask = depth ? texture(depth) : null;
  return {
    maps,
    depthMask,
    dispose() {
      for (const t of Object.values(maps)) t?.dispose();
      depthMask?.dispose();
    },
  };
}
function drawAtlas(
  c: CanvasRenderingContext2D,
  e: CanvasRenderingContext2D,
  d: CanvasRenderingContext2D | null,
  size: number,
) {
  const labels = [
    "NUEVA AVE",
    "MERCER ST",
    "APEX PLAZA",
    "HARBOR FWY",
    "M  SUBWAY   ↘",
    "SOL • BODEGA",
    "NOVA / 99",
    "RIFT!",
  ];
  for (const ctx of [c, e, d]) {
    if (!ctx) continue;
    ctx.scale(size / 1024, size / 1024);
    ctx.fillStyle = ctx === c ? "#0a1323" : "black";
    ctx.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < (d ? 16 : 8); i++) {
      ctx.save();
      ctx.translate(
        (i % (d ? 4 : 2)) * (d ? 256 : 512),
        Math.floor(i / (d ? 4 : 2)) * 256,
      );
      const rect = (
        x: number,
        y: number,
        w: number,
        h: number,
        col: string,
        z: number,
        lit = false,
      ) => {
        ctx.fillStyle =
          ctx === d
            ? "rgb(" + z + " " + z + " " + z + ")"
            : ctx === e && !lit
              ? "black"
              : col;
        ctx.fillRect(x, y, w, h);
      };
      if (d) {
        const warm = hash(i, 4) > 0.45,
          light = warm ? "#ffcd85" : "#8af4ff";
        rect(7, 7, 242, 242, warm ? "#674239" : "#1b354d", 40);
        rect(17, 66, 222, 114, "#151d35", 73);
        rect(40 + (i % 4) * 12, 26, 125, 9, light, 54, true);
        for (let y = 60; y < 84 + (i % 5) * 16; y += 8)
          rect(15, y, 226, 4, "#79909d", 115);
        const x = 38 + (i % 3) * 27;
        rect(x, 134, 66, 39, "#57c9ee", 160, true);
        rect(x + 30, 173, 5, 17, "#222c42", 160);
        rect(201, 151, 4, 39, "#baa688", 185);
        rect(183, 136, 38, 23, "#ffb865", 187, true);
        rect(23, 188, 211, 10, "#85756a", 210);
        for (const p of [35, 218]) rect(p, 198, 6, 51, "#202135", 210);
      } else {
        const ink = [
          "#144d46",
          "#13473c",
          "#123953",
          "#174277",
          "#161622",
          "#a52a41",
          "#7a135e",
          "#14142a",
        ][i];
        rect(8, 10, 496, 236, ink, 0);
        if (i === 5)
          for (let j = 0; j < 14; j++)
            rect(10 + j * 36, 10, 18, 48, "#fff5db", 0);
        ctx.strokeStyle = i < 4 ? "#bcffec" : "#ffcb70";
        ctx.lineWidth = 5;
        ctx.strokeRect(20, 23, 472, 210);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (i === 7) {
          ctx.translate(250, 130);
          ctx.rotate(-0.18);
          ctx.translate(-250, -130);
        }
        ctx.font = i === 7 ? "italic 1000 148px Arial" : "900 74px Arial";
        ctx.fillStyle = i === 7 ? "#ff2971" : "#f4ffff";
        ctx.fillText(labels[i], 256, 134, 435);
        if (i === 7) {
          ctx.fillStyle = "#4bfcef";
          ctx.fillText(labels[i], 249, 125, 435);
        }
      }
      ctx.restore();
    }
  }
}
