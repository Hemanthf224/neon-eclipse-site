import { concrete } from "./SurfaceDetail";
import { frontages } from "./Parcels";
import * as T from "three";
import { Batch, Run, pi, V, fixed } from "../runtime";

import { masonry, shopAtlas, windows } from "./StreetAtlas";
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
  const trimMaterial = new T.MeshLambertMaterial();
  // Project the ground-floor coursing in metres, independently of bay width.
  trimMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.windows = { value: windows() };
    shader.uniforms.patinaMap = { value: concrete() };
    shader.vertexShader =
      "varying vec3 brickPoint;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      brickPoint=vec3(position.xy*extent.xy,extent.y>4.35&&extent.y<4.4&&extent.x>6.?1.:abs(extent.y-1.95)<.001&&abs(extent.x-1.26)<.001?2.:0.);`,
      );
    shader.fragmentShader =
      "uniform sampler2D windows;uniform sampler2D patinaMap; varying vec3 brickPoint;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      if(brickPoint.z>1.5){
        vec2 uv=brickPoint.xy;
        vec2 facing=normalize(vViewPosition).xy;
        vec2 reflected=fract(facing*vec2(6.,10.)+uv*.091);
        float pane=step(.22,reflected.x)*step(.19,reflected.y);
        float interior=.54+.31*step(.49,fract(uv.y*21.));
        vec3 sky=mix(vec3(.042,.055,.066),vec3(.26,.29,.31),smoothstep(-.28,.83,uv.y));
        vec3 detail=texture2D(windows,vec2(.083,.898)+uv*vec2(.061,.072)).rgb;
        diffuseColor.rgb=detail*.86+sky*(1.-pane*.42)*interior*.36;
        diffuseColor.rgb*=.42+.58*smoothstep(.0,.12,min(.63-abs(uv.x),.98-abs(uv.y)));
      }else if(brickPoint.z>.5){
        vec2 course=brickPoint.xy*vec2(4.3,13.);
        course.x+=.5*mod(floor(course.y),2.);
        vec2 edges=abs(fract(course)-.5);
        float tone=fract(52.982*fract(dot(floor(course),vec2(.06711,.005837))));
        float pore=fract(dot(floor(brickPoint.xy*160.),vec2(.718,.573)));
        float grout=smoothstep(.434,.497,max(edges.x,edges.y));
        float nearWall=1.-smoothstep(.46,1.1,fwidth(course.y));
        vec2 uv=brickPoint.xy*.38;
        vec3 weather=texture2D(patinaMap,uv*.27).rgb;
        vec3 fired=diffuseColor.rgb*(.68+.48*tone+.08*pore);
        fired*=.57+.75*texture2D(patinaMap,uv).rgb;
        diffuseColor.rgb*=.52+.8*weather;
        fired*=.52+.8*weather;
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(fired,vec3(.245,.21,.17),.62*grout),nearWall);
        vec2 uvBrick=fract(brickPoint.xy*vec2(.295,.33));
        vec3 mortarTex=texture2D(windows,vec2(.003,.655)+uvBrick*vec2(.029,.105)).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,mortarTex*.83,.54);
        float windowDist=abs(abs(brickPoint.x)-2.46);
        float ambient=smoothstep(.57,1.,windowDist)+smoothstep(.86,1.33,abs(brickPoint.y-.29));
        diffuseColor.rgb*=.62+.38*min(1.,ambient);
        diffuseColor.rgb*=.44+.56*smoothstep(-2.18,-1.15,brickPoint.y);
        diffuseColor.rgb*=1.-.38*smoothstep(1.74,2.19,brickPoint.y);
      }else{
        diffuseColor.rgb*=.59+.69*texture2D(patinaMap,brickPoint.xy*.66).g;
      }`,
      );
  };
  const ornament = new Batch(r.scene, 82000, undefined, trimMaterial);
  ornament.mesh.receiveShadow = true;
  const roofs = new Batch(r.scene, 33000);
  const lots: Lot[] = [];
  // Cache repeated ironwork and storefront hardware. A bounded working set
  // keeps streaming independent of total world size.
  const cache = new Map<number, { m: Float32Array; c: Float32Array }>();
  const stone = [
    0x854c3d, 0x693e34, 0xae9581, 0x885248, 0x67443b, 0xb6a999, 0x8c5945,
    0xa35339,
  ];
  const canopy = [0x234437, 0x653234, 0x293441, 0x665240];
  function build(x: number, z: number, h: number, id: number) {
    for (const lot of frontages(x, z, h, id)) {
      lots.push(lot);
      const { z: center, h: height, w, id: n } = lot;
      // Rapier indexes static geometry once. Streaming only affects visuals so a
      // camera jump can never retire a contact under a moving body.
      if (x < -440 && (n % 3 !== 1 || Math.abs(x + 600) === 20))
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
          const entrance =
            Math.abs(X + c * u + 28) < 1 && Math.abs(Z - s * u + 48) < 1;
          const tenant = (id * 5 + q + k + Math.floor(id / 3)) % 16;
          const address = entrance ? 8 : tenant === 8 ? 0 : tenant;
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
          if (
            x < -440 &&
            across &&
            (id % 3 !== 1 || Math.abs(x + 600) === 20)
          ) {
            // Timber door panels, brass lock, stone surrounds and divided sash.
            for (const side of [-1, 1]) {
              for (const y of [1.46, 2.53]) {
                face(y, u + side * 0.4, 0.66, 0.92, 0.06, 0x55382b, 0.622);
                face(
                  y,
                  u + side * 0.4,
                  0.53,
                  0.78,
                  0.035,
                  y > 2 ? 0x25343c : 0x36231b,
                  0.665,
                );
              }
              face(2.48, u + side * 2.46, 0.052, 1.91, 0.045, 0x13191d, 0.639);
              for (const edge of [-1, 1])
                face(
                  2.48,
                  u + side * 2.46 + edge * 0.67,
                  0.096,
                  2.14,
                  0.17,
                  0x70584b,
                  0.61,
                );
              for (const row of [1.44, 3.51])
                face(row, u + side * 2.46, 1.56, 0.128, 0.3, 0x978473, 0.63);
              face(2.65, u + side * 1.37, 0.19, 0.38, 0.26, 0x181e23, 0.61);
              face(2.65, u + side * 1.37, 0.13, 0.27, 0.08, 0xffdda4, 0.77);
            }
            face(1.92, u + 0.14, 0.065, 0.24, 0.085, 0xcf995a, 0.71);
            face(3.24, u, 1.71, 0.22, 0.1, 0x31434c, 0.6);
            face(2.19, u, l - 0.06, 4.38, 0.19, stone[id % 8], 0.28);
            face(
              2.21,
              u,
              1.96,
              2.72,
              0.25,
              [0x382324, 0x263a32, 0x283640, 0x68382b][id % 4],
              0.48,
            );
            for (const sign of [-1, 1]) {
              face(2.48, u + sign * 2.46, 1.26, 1.95, 0.23, 0x495760, 0.48);
              for (let post = -3; post <= 3; post++)
                face(
                  1.77,
                  u + sign * 2.46 + post * 0.174,
                  0.022,
                  0.65,
                  0.027,
                  0x191e21,
                  0.766,
                );
              face(2.09, u + sign * 2.46, 1.31, 0.04, 0.052, 0x20211f, 0.765);
              face(0.55, u + sign * 2.45, 1.12, 0.51, 0.12, 0x21272b, 0.429);
              for (let vent = -2; vent <= 2; vent++)
                face(
                  0.55 + vent * 0.092,
                  u + sign * 2.45,
                  1.06,
                  0.035,
                  0.07,
                  0x494440,
                  0.503,
                );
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
          if ((id + q + k) % 4 === 0) continue;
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
          face(h / 2 + 2.2, u, 0.114, h - 4.4, 0.17, stone[id % 8], 0.135);
          face(h / 2 + 2.2, u - 0.043, 0.025, h - 4.4, 0.052, 0x785d4c, 0.224);
        }
        for (const y of [4.4, h - 0.72, h - 0.22]) {
          face(y, 0, span + 0.12, 0.24, 0.68, 0xb99171, 0.29);
          face(y - 0.16, 0, span, 0.082, 0.55, 0x362126, 0.245);
        }
        if (across && Math.abs(x + 600) === 20) {
          const floors = Math.round((h - 4.4) / 3.28),
            story = (h - 4.4) / floors;
          const lintel = [0xb2a18c, 0x897263, 0xbcb099, 0x805845][id % 4];
          for (let j = 0; j < Math.min(6, floors); j++) {
            for (let bay = 0; bay < baysUp; bay++) {
              const u = span * ((bay + 0.5) / baysUp - 0.5),
                cy = 4.4 + story * (j + 0.5);
              face(cy - 0.36 * story, u, 1.83, 0.081, 0.25, lintel, 0.18);
              face(cy + 0.36 * story, u, 1.72, 0.084, 0.16, lintel, 0.13);
              if (id % 3 !== 0)
                for (const sign of [-1, 1])
                  face(
                    cy,
                    u + 0.732 * sign,
                    0.089,
                    0.703 * story,
                    0.17,
                    lintel,
                    0.095,
                  );
            }
          }
          if (id % 2)
            for (let n = 0; n < 16; n++)
              face(h - 0.468, (n - 7.5) * 0.48, 0.14, 0.33, 0.51, lintel, 0.35);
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
