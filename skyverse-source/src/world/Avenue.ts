import { frontages } from "./Parcels";
import * as T from "three";
import { Batch, Run, pi, V, fixed } from "../runtime";

// A shop occupies one eight-metre bay. The canvas is a painted interior behind
// the metalwork and cloth canopies, with separate signs for adjacent tenants.
function shopAtlas() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 2048;
  const g = c.getContext("2d")!;
  const names = [
    "MERCER BOOKS",
    "ORBIT COFFEE",
    "NIGHT OWL DELI",
    "ELM PHARMACY",
    "GRAND OPTICAL",
    "EAST END PIZZA",
    "LOWER LINE",
    "UNION MARKET",
    "RIVER FLORAL",
    "HOURGLASS",
    "CIVIC BANK",
    "LOFT RECORDS",
    "BRIDGE BAKERY",
    "CANAL PRINT",
    "8TH AVE NEWS",
    "PARK CLEANERS",
  ];
  const inks = ["#113e38", "#593131", "#2b3243", "#3a352b"];
  for (let n = 0; n < 16; n++) {
    g.save();
    g.translate((n % 4) * 512, Math.floor(n / 4) * 512);
    g.fillStyle = "#252231";
    g.fillRect(0, 0, 512, 512);
    g.fillStyle = inks[n % 4];
    g.fillRect(0, 4, 512, 89);
    g.fillStyle = "#efcc90";
    g.fillRect(0, 7, 512, 3);
    g.fillRect(0, 86, 512, 2);
    g.font = n % 2 ? "bold 38px Georgia" : "bold 39px Arial";
    g.textAlign = "center";
    g.fillStyle = "#fff1bd";
    g.fillText(names[n], 256, 62, 457);
    for (let i = 0; i < 5; i++) {
      const x = 11 + i * 99;
      const pane = g.createLinearGradient(0, 94, 0, 486);
      pane.addColorStop(0, "#241e29");
      pane.addColorStop(0.28, n % 3 ? "#99623d" : "#53677b");
      pane.addColorStop(0.7, "#392c30");
      pane.addColorStop(1, "#141726");
      g.fillStyle = pane;
      g.fillRect(x, 105, 92, 375);
      g.fillStyle = "#f9d494";
      g.fillRect(x + 12, 174, 69, 7);
      for (let y = 0; y < 3; y++) {
        g.fillStyle = "#130f1e";
        g.fillRect(x, 297 + 56 * y, 92, 8);
        for (let j = 0; j < 6; j++) {
          const h = 10 + ((j * 39 + n * 7 + y * 11 + i * 23) % 34);
          g.fillStyle = [
            "#997045",
            "#b29368",
            "#544643",
            "#6b4733",
            "#343048",
            "#937861",
          ][(j + n * i + y) % 6];
          g.fillRect(x + 3 + j * 15, 297 + 56 * y - h, 12, h);
        }
      }
      g.fillStyle = "#73cfed22";
      g.beginPath();
      g.moveTo(x, 388);
      g.lineTo(x + 92, 158);
      g.lineTo(x + 92, 249);
      g.lineTo(x, 479);
      g.fill();
      g.fillStyle = "#282431";
      g.fillRect(x, 213, 92, 8);
      g.fillStyle = "#ac9267";
      g.fillRect(x, 104, 2, 371);
    }
    g.fillStyle = "#111727";
    g.fillRect(210, 218, 90, 279);
    g.fillStyle = "#46505b";
    g.fillRect(216, 222, 78, 230);
    g.fillStyle = "#ffe19d";
    g.fillRect(282, 325, 4, 58);
    g.font = "bold 15px Arial";
    g.fillText(String(107 + n * 19), 255, 247);
    g.restore();
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map, toneMapped: false });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <uv_vertex>",
      `#include <uv_vertex>
 float index=floor(instanceColor.r*255.+.5);
 vMapUv=(clamp(vMapUv,.006,.994)+vec2(mod(index,4.),3.-floor(index*.25)))*.25;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      "diffuseColor.rgb*=1.32;",
    );
  };
  return material;
}
function masonry() {
  return new T.ShaderMaterial({
    vertexShader: `varying vec2 bay;varying vec3 wall;varying vec3 sight;varying float address;
 void main(){
 vec4 p=instanceMatrix*vec4(position,1.);
 vec3 delta=cameraPosition-p.xyz;
 vec3 tangent=normalize(instanceMatrix[0].xyz);
 sight=vec3(dot(delta,tangent),delta.y,abs(dot(delta,cross(tangent,vec3(0,1,0)))));
 bay=uv*vec2(round(length(instanceMatrix[0].xyz)/2.66),max(2.,round(length(instanceMatrix[1].xyz)/3.28)));
 wall=instanceColor;address=dot(instanceMatrix[3].xz,vec2(1.73,3.61));
 gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec2 bay;varying vec3 wall;varying vec3 sight;varying float address;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
 vec2 f=fract(bay)-.5,id=floor(bay);
 float seed=hash(id+address);
 float orientation=.77+.23*step(0.,sin(address));
 float bounce=.63+.37*smoothstep(.0,9.,bay.y);
 vec2 absF=abs(f);
 bool stone=wall.b>.125;
 vec2 course=bay*(stone?vec2(3.,7.):vec2(11.,35.));
 course.x+=.5*mod(floor(course.y),2.);
 vec2 mortar=abs(fract(course)-.5);
 float lines=smoothstep(.422,.49,max(mortar.x,mortar.y));
 float nearBrick=1.-smoothstep(.16,.6,fwidth(course.y));
 vec3 rgb=wall*(.76+.24*hash(floor(course))+lines*(stone?-.27:.33));
 rgb=mix(.91*wall,rgb,nearBrick)*orientation*bounce;
 rgb*=.84+.16*smoothstep(.0,.16,.5-absF.x);
 // Alternating limestone reveals and cast-iron trims.
 float strip=step(.424,absF.x);
 float panel=step(.5,fract(address*.025));
 rgb+=panel*vec3(.08,.052,.026)*step(.446,f.x);
 rgb*=1.-.28*step(.443,-f.x);
 if(stone && mod(id.y,4.)==1. && f.y<-.393)rgb*=.55;
 rgb*=1.-strip*.22;
 float reveal=stone?.055:panel*.03;
 absF.x*=1.+reveal;
 if(absF.x<.36 && absF.y<.422){
   if(absF.y>.355)rgb=vec3(.39,.29,.204)*(.65+.35*step(.38,absF.y));
   else if(absF.x<.292){
     vec2 ray=sight.xy/max(1.,sight.z);
     vec2 pane=f-ray*.063;
     vec3 light=seed>.72?vec3(1.,.58,.235):vec3(.24,.43,.66);
     float shade=step(.32,seed);
     vec3 glass=mix(vec3(.01,.018,.043),light*.38*seed,shade);
     if(abs(pane.x)>.289||abs(pane.y)>.35)glass*=.24;
     if(abs(pane.x)<.185&&abs(pane.y-.232)<.016)glass+=light*shade*.84;
     if(pane.y>.29-.54*seed)glass*=.54+.21*step(.5,fract(pane.y*18.));
     if(pane.y<-.18&&abs(pane.x-.08)<.14)glass*=.27;
     glass+=vec3(.034,.055,.106)*(.52+min(2.,length(ray)))*(.8+.2*cos(ray.x*9.+address));
     glass*=.57+.43*smoothstep(.0,.10,min(.29-absF.x,.354-absF.y));
     rgb=glass+vec3(.052,.014,.038)*smoothstep(.21,.27,absF.x);
     if(absF.x>.267||absF.y>.328||abs(f.y-.024)<.016||(panel>.5&&absF.x<.009))rgb=vec3(.017,.021,.027);
   }else rgb*=.55;
 }
 if(f.y<-.424)rgb*=.61;
 float haze=smoothstep(47.,227.,length(sight));
 gl_FragColor=vec4(mix(rgb,vec3(.177,.045,.19),haze*.9),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
}
type Lot = {
  x: number;
  z: number;
  h: number;
  w: number;
  id: number;
};
export function avenues(r: Run, blocks: Batch) {
  const fronts = new Batch(r.scene, 1800, new T.PlaneGeometry(), masonry());
  const stores = new Batch(r.scene, 1600, new T.PlaneGeometry(), shopAtlas());
  const ornament = new Batch(r.scene, 48000);
  const roofs = new Batch(r.scene, 33000);
  const lots: Lot[] = [];
  // Cache repeated ironwork and storefront hardware. A bounded working set
  // keeps streaming independent of total world size.
  const cache = new Map<number, { m: Float32Array; c: Float32Array }>();
  const stone = [
    0x994934, 0x87412c, 0xc48961, 0x9d4930, 0x784137, 0xbca787, 0xb76646,
    0xa35339,
  ];
  const canopy = [0x09504a, 0x973136, 0x17365a, 0x7b5634];
  function build(x: number, z: number, h: number, id: number) {
    for (const lot of frontages(x, z, h, id)) {
      lots.push(lot);
      const { z: center, h: height, w, id: n } = lot;
      // Rapier indexes static geometry once. Streaming only affects visuals so a
      // camera jump can never retire a contact under a moving body.
      if (x < -440 && n % 3 !== 1)
        for (const side of [-1, 1])
          for (let j = 0; j < 5; j++)
            fixed(
              r,
              x + side * (13.45 - j * 0.21),
              0.095 + j * 0.176,
              center,
              2.46 - j * 0.42,
              0.18,
              2.25,
            );
      fixed(r, x, height / 2, center, 24, height, w);
      fixed(r, x + (n % 2 ? 6 : -6), height + 0.63, center, 4.2, 1.26, 2.17);
      blocks.put(x, height / 2, center, 24, height, w, stone[n % 8]);
      roofs.put(x, height + 0.025, center, 23.94, 0.05, w - 0.04, 0x474051);
      for (const side of [-1, 1]) {
        roofs.put(
          x + side * 11.88,
          height + 0.19,
          center,
          0.28,
          0.41,
          w,
          0xbe9c78,
        );
        roofs.put(
          x,
          height + 0.19,
          center + side * (w * 0.5 - 0.13),
          23.9,
          0.41,
          0.25,
          0x947862,
        );
      }
      if (x < -440 && n % 3 === 0) {
        for (const k of [-1, 1])
          for (const m of [-1, 1])
            roofs.put(
              x + 2 * k,
              height + 1.42,
              center + 1.5 * m,
              0.16,
              2.9,
              0.16,
              0x302627,
            );
        roofs.put(x, height + 2.8, center, 4.75, 0.18, 4.75, 0x3b2927);
        for (let j = 0; j < 16; j++) {
          const yaw = (j * Math.PI) / 8;
          roofs.put(
            x + 1.92 * Math.sin(yaw),
            height + 4.9,
            center + 1.92 * Math.cos(yaw),
            0.8,
            4.13,
            0.19,
            j % 3 === 0 ? 0x673e2b : 0x856042,
            yaw,
          );
        }
        for (let j = 0; j < 5; j++)
          roofs.put(
            x,
            height + 7 + j * 0.26,
            center,
            4.4 - 0.8 * j,
            0.3,
            4.4 - 0.8 * j,
            0x403635,
            Math.PI / 4,
          );
        fixed(r, x, height + 5.26, center, 3.84, 5.1, 3.84);
      }
      const a = x + (n % 2 ? 6 : -6);
      roofs.put(a, height + 0.63, center, 4.2, 1.26, 2.17, 0x675f61);
      for (let k = 0; k < 4; k++)
        roofs.put(
          a - 1.47 + k * 0.97,
          height + 1.28,
          center,
          0.72,
          0.06,
          1.55,
          0x252836,
        );
      if (n % 3 === 1) {
        roofs.put(a, height + 1.12, center - 1.34, 1, 2.24, 0.63, 0x8c4733);
        roofs.put(a, height + 2.26, center - 1.34, 1.2, 0.16, 0.82, 0x302935);
      }
    }
  }
  // All slabs share their visual bounds with the static physics shapes.
  function stream(cx: number, cz: number) {
    for (const b of lots) {
      const { x, z, h, w, id } = b;
      const d = (x - cx) ** 2 + (z - cz) ** 2;
      if (d > 182 ** 2) continue;
      const index = id % 7;
      for (let k = 0; k < 4; k++) {
        const a = (k * pi) / 2,
          s = Math.round(Math.sin(a)),
          c = Math.round(Math.cos(a));
        const across = k % 2 !== 0,
          span = across ? w : 24;
        const end =
          (index === 0 && k === 2) || (index === (w === 8 ? 2 : 1) && k === 0);
        if (!across && !end && !(index === 1 && k === 2)) continue;
        if ((cx - x) * s + (cz - z) * c < -54) continue;
        const X = x + s * (across ? 12 : w * 0.5),
          Z = z + c * (across ? 12 : w * 0.5);
        const face = (
          y: number,
          u: number,
          l: number,
          dy: number,
          dz: number,
          col: number,
          out: number,
          roll = 0,
        ) =>
          ornament.put(
            X + s * out + c * u,
            y,
            Z + c * out - s * u,
            l,
            dy,
            dz,
            col,
            a,
            0,
            roll,
          );
        const base = across || end ? 4.4 : 0;
        fronts.put(
          X + s * 0.033,
          (h + base) / 2,
          Z + c * 0.033,
          span - 0.025,
          h - base,
          1,
          stone[id % 8],
          a,
        );
        if (!across && !end) continue;
        if (d > 113 ** 2) continue;
        const key = id * 4 + k,
          start = ornament.n,
          packed = cache.get(key);
        const bays = across ? 1 : 3;
        for (let q = 0; q < bays; q++) {
          const u = span * ((q + 0.5) / bays - 0.5),
            l = span / bays;
          const address = (id * 3 + q + k) % 16;
          stores.put(
            X + s * 0.065 + c * u,
            2.2,
            Z + c * 0.065 - s * u,
            l - 0.08,
            4.4,
            1,
            0xffffff,
            a,
          );
          stores.mesh.instanceColor!.setX(stores.n - 1, address / 255);
          if (packed) continue;
          if (x < -440 && across && id % 3 !== 1) {
            face(1.83, u, l - 0.06, 3.64, 0.19, stone[id % 8], 0.28);
            face(2.21, u, 1.96, 2.72, 0.25, 0x382324, 0.48);
            for (const sign of [-1, 1]) {
              face(2.48, u + sign * 2.46, 1.26, 1.95, 0.23, 0x253042, 0.48);
              face(2.52, u + sign * 2.46, 1.28, 0.06, 0.28, 0xbda58a, 0.54);
              face(2.24, u + sign * 1.06, 0.21, 2.94, 0.27, 0xc49977, 0.56);
              face(1.36, u + sign * 1.12, 0.061, 0.08, 2.32, 0x151b21, 1.52);
              for (let v = 0; v < 8; v++)
                face(
                  0.85,
                  u + sign * 1.12,
                  0.04,
                  1.07,
                  0.05,
                  0x151b21,
                  0.62 + v * 0.29,
                );
            }
            face(3.64, u, 2.62, 0.27, 0.51, 0xbe9779, 0.66);
            for (let v = 0; v < 5; v++)
              face(
                0.095 + v * 0.176,
                u,
                2.25,
                0.18,
                2.46 - v * 0.42,
                0x9f8069,
                1.45 - v * 0.21,
              );
            continue;
          }
          const fabric = canopy[(id + q + k) % 4];
          ornament.put(
            X + s * 0.83 + c * u,
            3.44,
            Z + c * 0.83 - s * u,
            l - 0.38,
            0.135,
            1.65,
            fabric,
            a,
            0.29,
          );
          face(3.07, u, l - 0.4, 0.31, 0.09, fabric, 1.57);
          face(2.955, u, l - 0.4, 0.042, 0.115, 0xf7c277, 1.58);
          for (let m = -2; m <= 2; m++)
            if (m !== 0)
              face(1.59, u + m * l * 0.194, 0.055, 3.17, 0.15, 0x282531, 0.14);
          face(2.88, u, l * 0.84, 0.048, 0.13, 0xffda91, 1.39);
        }
        if (packed) {
          ornament.mesh.instanceMatrix.array.set(packed.m, start * 16);
          ornament.mesh.instanceColor!.array.set(packed.c, start * 3);
          ornament.n += packed.m.length / 16;
          continue;
        }
        const baysUp = Math.round(span / 2.66);
        for (let i = 0; i <= baysUp; i++) {
          const u = (i / baysUp - 0.5) * span;
          face(h / 2 + 2.2, u, 0.25, h - 4.4, 0.27, stone[id % 8], 0.135);
          face(h / 2 + 2.2, u - 0.081, 0.046, h - 4.4, 0.08, 0x987258, 0.288);
        }
        for (const y of [4.4, h - 0.72, h - 0.22]) {
          face(y, 0, span + 0.12, 0.24, 0.68, 0xb99171, 0.29);
          face(y - 0.16, 0, span, 0.082, 0.55, 0x362126, 0.245);
        }
        if (across && (id + k) % 3 === 0) {
          const floors = Math.round((h - 4.4) / 3.28),
            step = (h - 4.4) / floors;
          for (let j = 1; j < Math.min(10, floors); j++) {
            const y = 4.4 + j * step;
            face(y, 0, 4.88, 0.11, 1.24, 0x141322, 0.81);
            face(y + 0.95, 0, 4.88, 0.072, 0.08, 0x110f1c, 1.41);
            for (let n = -5; n <= 5; n++)
              face(y + 0.48, n * 0.48, 0.043, 0.97, 0.048, 0x111321, 1.41);
            if (j > 1) {
              const sign = j % 2 ? 1 : -1;
              face(
                y - step * 0.5,
                0,
                0.095,
                Math.hypot(2.86, step),
                0.1,
                0x121222,
                1.14,
                sign * Math.atan2(2.86, step),
              );
              for (let m = 1; m < 11; m++)
                face(
                  y - (m * step) / 11,
                  sign * 2.86 * (m / 11 - 0.5),
                  0.31,
                  0.06,
                  0.69,
                  0x121222,
                  0.85,
                );
            }
          }
        }
        if (cache.size >= 512) cache.delete(cache.keys().next().value!);
        cache.set(key, {
          m: ornament.mesh.instanceMatrix.array.slice(
            start * 16,
            ornament.n * 16,
          ) as Float32Array,
          c: ornament.mesh.instanceColor!.array.slice(
            start * 3,
            ornament.n * 3,
          ) as Float32Array,
        });
      }
    }
    fronts.finish();
    stores.finish();
    ornament.finish();
  }
  return { build, stream, ornament, finish: () => roofs.sealCity() };
}
