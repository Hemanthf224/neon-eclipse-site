import { autumn } from "./Autumn";
import { garden } from "./Garden";
import { paving } from "./SurfaceDetail";
import { viewPages } from "./ViewPages";
import { parcels } from "./Parcels";
import { avenues } from "./Avenue";
import * as T from "three";
import { useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { InstancedRigidBodies } from "@react-three/rapier";
import { MeshReflectorMaterial } from "@react-three/drei";
import { presets, useGameStore } from "../store/gameStore";
import { ParallaxWindowMaterial } from "../shaders/ParallaxWindowMaterial";
import {
  Run,
  Batch,
  V,
  pi,
  black,
  pink,
  cyan,
  gold,
  add,
  part,
  group,
  fixed,
  basic,
  state,
  label,
  district,
  unit,
  cylinder,
} from "../runtime";

export function StreetObjects() {
  const crates = useMemo(
    () =>
      Array.from({ length: 58 }, (_, i) => ({
        key: i,
        position: [
          ((i % 7) - 3) * 40 + (i % 2 ? 6 : -6),
          0.53,
          (Math.floor(i / 7) - 4) * 40 + 12,
        ] as [number, number, number],
      })),
    [],
  );
  return (
    <InstancedRigidBodies
      instances={crates}
      colliders="cuboid"
      restitution={0.38}
      mass={3}
      canSleep
    >
      <instancedMesh
        args={[undefined, undefined, crates.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff7144" emissive="#410916" />
      </instancedMesh>
    </InstancedRigidBodies>
  );
}
import { streetSurface, roadLayer } from "./StreetSurface";
export function WetRoad() {
  const preset = useGameStore((s) => presets[s.preset]),
    night = useGameStore((s) => s.weather === "CYBER_RAIN_NIGHT");
  const useDry = useGameStore((s) => s.weather !== "CLEAR_NIGHT_NEON");
  const layer = useGameStore((s) => s.lightingStep);
  roadLayer.value = layer;
  const road = useThree((s) => s.gl);
  const [asphalt, grain] = useMemo(
    () =>
      ["worn_asphaltDiffuse.jpg", "worn_asphaltnor_gl.jpg"].map((file, i) => {
        const tile = new T.TextureLoader().load(
          i
            ? new URL("../art/worn_asphaltnor_gl.jpg", import.meta.url).href
            : new URL("../art/worn_asphaltDiffuse.jpg", import.meta.url).href,
        );
        tile.wrapS = tile.wrapT = T.RepeatWrapping;
        tile.repeat.set(123, 180);
        tile.anisotropy = Math.min(8, road.capabilities.getMaxAnisotropy());
        if (!i) tile.colorSpace = T.SRGBColorSpace;
        return tile;
      }),
    [],
  );
  const mask = useMemo(() => {
    const a = new Uint8Array(256 * 256 * 4);
    for (let j = 0; j < 256; j++)
      for (let i = 0; i < 256; i++) {
        const x = (i * pi) / 128,
          z = (j * pi) / 128;
        const n =
          Math.sin(3 * x + Math.sin(z * 4)) +
          Math.cos(5 * z + Math.sin(x * 2)) +
          0.4 * Math.sin(7 * x + z * 8);
        const k = (j * 256 + i) * 4;
        a[k] = a[k + 1] = a[k + 2] = n > 0.45 ? 16 : 160 + Math.random() * 80;
        a[k + 3] = 255;
      }
    const m = new T.DataTexture(a, 256, 256);
    m.wrapS = m.wrapT = T.RepeatWrapping;
    m.repeat.set(35, 35);
    m.wrapS = m.wrapT = T.RepeatWrapping;
    m.repeat.set(22, 44);
    m.magFilter = T.LinearFilter;
    m.minFilter = T.LinearMipmapLinearFilter;
    m.generateMipmaps = true;
    m.needsUpdate = true;
    return m;
  }, []);
  return (
    <mesh receiveShadow position={[-282, 0, -60]} rotation-x={-pi / 2}>
      <planeGeometry args={[988, 1440]} />
      {!night && useDry ? (
        <meshStandardMaterial
          map={asphalt}
          normalMap={layer >= 1 ? grain : null}
          onBeforeCompile={streetSurface}
          normalScale={new T.Vector2(0.54, 0.54)}
          roughness={0.88}
          color="#e4e1da"
        />
      ) : (
        <MeshReflectorMaterial
          resolution={preset.reflection}
          map={asphalt}
          normalMap={layer >= 1 ? grain : null}
          normalScale={new T.Vector2(0.32, 0.32)}
          color={night ? "#bebcd4" : "#ffffff"}
          metalness={0.18}
          roughness={0.93}
          roughnessMap={layer >= 2 ? mask : null}
          mirror={0.14}
          mixBlur={1}
          blur={[64, 32]}
          mixStrength={night ? 2.7 : 0.9}
        />
      )}
    </mesh>
  );
}
const colors = {
  DOWNTOWN: cyan,
  BROOKLYN: gold,
  OLD_QUARTER: gold,
  APEX: 0xcb50ff,
  HARBOR: 0x34ffae,
};
import { skyline } from "./Skyline";
export function city(r: Run) {
  const layers = skyline(r);
  const S = r.scene,
    blocks = new Batch(
      S,
      7400,
      unit,
      new T.MeshStandardMaterial({ roughness: 0.67, metalness: 0.12 }),
    ),
    detail = new Batch(S, 94000),
    lines = new Batch(S, 9000),
    water = new Batch(S, 1100, cylinder),
    tankRoofs = new Batch(S, 180, new T.ConeGeometry(1, 1, 16));
  // A marking needs only the upper face. Keep the same painted footprint.
  blocks.mesh.castShadow = true;
  blocks.mesh.renderOrder = -50;
  const fall = autumn(r),
    plant = garden(r, fall.addTree);
  blocks.mesh.receiveShadow = true;
  const paint = new Batch(S, 64000, new T.PlaneGeometry(), paving(true));
  paint.mesh.receiveShadow = true;
  const stripeRoad = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
  ) => paint.put(x, y + h / 2, z, w, d, 1, color, 0, -pi / 2);
  const facades = [
    new Batch(S, 830, new T.PlaneGeometry(), new ParallaxWindowMaterial(9, 18)),
    new Batch(
      S,
      830,
      new T.PlaneGeometry(),
      new ParallaxWindowMaterial(8, 7, 8),
    ),
  ];
  const holograms = [
    "NOVA DINER",
    "HIGH VOLT",
    "軌 道",
    "SKYWIRE",
    "RUSH!",
    "KITE",
    "BAGELS",
    "METRO",
    "DELI  •  24H",
    "WESTSIDE",
    "UP ↑",
    "PULSE",
  ].map((word, i) => {
    const m = new T.MeshBasicMaterial({
      map: label(word, ["#61ffff", "#ff386e", "#ffcc48"][i % 3]),
      color: new T.Color(2.9, 2.9, 2.9),
      toneMapped: false,
      side: T.DoubleSide,
    });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uClock = clock;
      shader.fragmentShader =
        "uniform float uClock;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          "#include <map_fragment>\n diffuseColor.rgb*=.87+.13*sin(vMapUv.y*142.+uClock*4.);",
        );
    };
    return new Batch(S, 200, new T.PlaneGeometry(), m);
  });
  const clock = { value: 0 };
  const sky = add(
    S,
    new T.Mesh(
      new T.SphereGeometry(650, 32, 20),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } },
        vertexShader:
          "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `varying vec3 v;uniform vec3 a,b;void main(){vec3 d=normalize(v);float h=d.y;vec3 sky=mix(a,b,smoothstep(-.02,.56,h));
 float sector=atan(d.x,d.z)*40.;
 float band=floor(sector);float roof=.025+.22*fract(sin(band*17.34)*147.12);
 roof+=.035*step(.83,fract(sector));
 float lights=step(.92,fract(sector*4.))*step(.64,fract(h*52.));
 sky=mix(sky,sky*.56+vec3(.042,.014,.085)+lights*vec3(.12,.03,.06),1.-smoothstep(roof,roof+.002,h));float u=h+.055*sin(7.*d.x+d.z*5.)+.014*sin(26.*d.x);sky+=vec3(.24,.045,.1)*(1.-step(.52,a.g))*smoothstep(.12,.0+.22,u)*(1.-smoothstep(.22,.25,u));float disk=length(d-normalize(vec3(.09,.24,-1.)));sky+=(1.-step(.52,a.g))*vec3(1.,.15,.045)*(.016/max(.014,abs(disk-.115)));float day=smoothstep(.14,.4,a.g);sky=mix(sky,mix(b*.28,vec3(1.4,.74,.4),day),(1.-smoothstep(.104,.109,disk))*(1.-step(.52,a.g)));
 vec2 q=d.xz/max(.07,d.y);
 float curl=sin(q.x*1.9+sin(q.y*3.))+sin(q.y*4.+sin(2.4*q.x))+sin(q.x*8.-q.y*7.)*.32;
 float cloud=smoothstep(.3,1.4,curl)*smoothstep(.05,.35,h);
 sky=mix(sky,vec3(1.,.69,.58),cloud*.58*day);
 sky+=day*vec3(1.,.62,.24)*(1.-smoothstep(.085,.092,disk))*2.;
 gl_FragColor=vec4(sky,1.);}`,
      }),
    ),
  );
  const fog = (S.fog = new T.FogExp2(0x463563, 0.0069));
  const sun = add(S, new T.DirectionalLight(0xffd9bb, 2.6), 7, 13, 5);
  sun.name = "key";
  S.add(new T.HemisphereLight(0xd7e6fa, 0xa59b91, 1.21));
  fixed(r, -282, -0.26, -60, 988, 0.5, 1440);
  fixed(r, 263, -1.6, -60, 102, 1, 1440);

  const avenue = avenues(r, blocks);
  const chunks: {
    attached: boolean;
    x: number;
    z: number;
    h: number;
    id: number;
    old: boolean;
  }[] = [];
  const seed = (n: number) => Math.abs(Math.sin(n * 316.815) * 221.15) % 1;
  for (const { x, z, h, id, old, attached, d } of parcels()) {
    const c = colors[d];
    chunks.push({ x, z, h, id, old, attached });
    if (attached) {
      avenue.build(x, z, h, id);
      r.targets.push(new V(x - 9, h + 1.3, z + 9));
      continue;
    }
    fixed(r, x, (h + 1.3) / 2, z, 24, h + 1.3, 24);
    if (!old && h >= 36) {
      const cap = 4 + (id % 6) * 2.8;
      fixed(r, x + (id % 2 ? 7 : -7), h + 1 + cap * 0.5, z - 5, 5.3, cap, 8);
    }
    layers.tower(x, z, h, id, old);
    r.targets.push(new V(x - 9, h + 1.3, z + 9));
    blocks.put(
      x,
      h / 2,
      z,
      24,
      h,
      24,
      old ? 0x693d35 : d === "APEX" ? 0x382965 : 0x21214c,
    );
    lines.put(x + 12, h * 0.5, z + 12, 0.26, h, 0.25, c, 0, 0, 0, 3);
    lines.put(x - 12, h * 0.5, z - 12, 0.25, h, 0.25, c, 0, 0, 0, 3);
    blocks.put(x, h + 0.65, z, 19, 1.3, 19, black);
    if (old) {
      for (const u of [-1.4, 1.4])
        for (const v of [-1.4, 1.4])
          blocks.put(x + 6 + u, h + 2.64, z + v, 0.22, 3, 0.22, 0x292431);
      water.put(x + 6, h + 6.3, z, 2.45, 4.8, 2.45, 0x865235);
      for (let j = 0; j < 5; j++)
        water.put(
          x + 6,
          h + 4.12 + j * 1.06,
          z,
          2.63 - 0.09 * j,
          0.12,
          2.63 - 0.09 * j,
          0x282637,
        );
      tankRoofs.put(x + 6, h + 9.36, z, 2.53, 1.4, 2.53, 0x363744);
    } else {
      blocks.put(x + 5, h + 5, z + 4, 0.28, 11, 0.28, 0x7275ab);
      lines.put(x + 5, h + 10.6, z + 4, 0.55, 0.55, 0.55, pink, 0, 0, 0, 6);
    }
  }
  for (let k = 0; k < 12; k++) {
    const b = chunks[[88, 79, 61, 45, 32, 20, 72, 98, 112, 123, 130, 142][k]];
    r.bots.push(new V(b.x, b.h + 2.4, b.z));
  }
  for (let i = -19; i <= 5; i++)
    for (let j = -19; j < 16; j++) {
      const x = i * 40,
        z = j * 40;
      // Buffer strips end at the crosswalk. Reuse the streamed road paint.
      if (i === -15)
        stripeRoad(x + 2.98, 0.028, z + 20, 0.11, 0.01, 24, 0xf4efd9);
      if (i < -11 && i % 2 === 0 && i !== -16) {
        for (const side of [-1, 1]) {
          stripeRoad(x + side * 5.7, 0.018, z + 20, 1.86, 0.012, 24, 0x277968);
          stripeRoad(x + side * 4.66, 0.026, z + 20, 0.13, 0.012, 24, 0xfaf4cf);
          for (const offset of [12, 26]) {
            stripeRoad(
              x + side * 5.7,
              0.032,
              z + offset,
              0.12,
              0.012,
              1.6,
              0xfaf4cf,
            );
            for (const k of [-1, 1])
              paint.put(
                x + side * 5.7 + k * 0.19,
                0.04,
                z + offset - side * 0.53,
                0.12,
                0.76,
                1,
                0xfaf4cf,
                -side * k * 0.58,
                -pi / 2,
              );
          }
        }
      }
      for (let a = 0; a < 2; a++) {
        if (a && i === 5) continue;
        if (a || i !== -15)
          for (let q = 0; q < 8; q++)
            stripeRoad(
              x + (a ? q * 5 : 0),
              0.031,
              z + (a ? 0 : q * 5),
              a ? 2.8 : 0.16,
              0.024,
              a ? 0.16 : 2.8,
              0xffcd69,
            );
        for (let s of [-1, 1]) {
          stripeRoad(
            x + (a ? 20 : s * 6.8),
            0.022,
            z + (a ? s * 6.8 : 20),
            a ? 24 : 0.14,
            0.024,
            a ? 0.14 : 24,
            0x94a5ba,
          );
          for (let k = -4; k <= 4; k++)
            stripeRoad(
              x + (a ? 7 : k),
              0.032,
              z + (a ? k : 7),
              a ? 1.35 : 0.48,
              0.025,
              a ? 0.48 : 1.35,
              0xd4d4eb,
            );
        }
      }
    }
  // Static markings are authored once. Stream contiguous block rows into
  // the GPU buffer on cell changes rather than drawing every distant crossing.
  const roadSource = paint.mesh.instanceMatrix.array.slice(0, paint.n * 16);
  const roadColors = paint.mesh.instanceColor!.array.slice(0, paint.n * 3);
  // Index the lane paint by row once instead of scanning the expanded map.
  const rows = Array.from({ length: 36 }, () => [] as number[]);
  for (let i = 0; i < roadColors.length / 3; i++)
    rows[Math.floor((roadSource[i * 16 + 14] + 760) / 40)]?.push(i);
  function roadTiles(x: number, z: number) {
    let count = 0;
    const matrices = paint.mesh.instanceMatrix.array,
      colors = paint.mesh.instanceColor!.array;
    for (
      let row = Math.max(0, Math.floor((z + 506) / 40));
      row <= Math.min(rows.length - 1, Math.floor((z + 1014) / 40));
      row++
    )
      for (const i of rows[row]) {
        const j = i * 16;
        if (
          (roadSource[j + 12] - x) ** 2 + (roadSource[j + 14] - z) ** 2 >
          254 ** 2
        )
          continue;
        for (let k = 0; k < 16; k++)
          matrices[count * 16 + k] = roadSource[j + k];
        for (let k = 0; k < 3; k++)
          colors[count * 3 + k] = roadColors[i * 3 + k];
        count++;
      }
    paint.n = count;
    paint.finish();
  }
  const plaza = group(S, 0, 11, 15);
  part(
    plaza,
    basic(cyan, 4),
    0,
    0,
    0,
    1,
    1,
    1,
    new T.TorusKnotGeometry(2, 0.19, 90, 7),
  );
  for (let i = 0; i < 3; i++)
    part(
      plaza,
      basic(pink, 3),
      0,
      i - 1,
      0,
      1,
      1,
      1,
      new T.TorusGeometry(3.45, 0.033, 4, 48),
    ).rotation.x = pi / 2;
  const mural = label("FLY HIGH!", "#fff13c", "#ff294c");
  const graffiti = new T.MeshBasicMaterial({
    map: label("NO / GRAVITY", "#7affec", "#ac2264"),
    side: T.DoubleSide,
  });
  for (let z = -130; z < 180; z += 40)
    part(
      S,
      graffiti,
      -87.08,
      2.3,
      z,
      8,
      2.6,
      1,
      new T.PlaneGeometry(),
    ).rotation.y = pi / 2;
  const court = new T.MeshBasicMaterial({ map: mural });
  part(S, court, -100, 0.048, 60, 21, 10, 1, new T.PlaneGeometry()).rotation.x =
    -pi / 2;
  for (let s of [-1, 1]) {
    lines.put(-100 + s * 12, 2.5, 60, 0.2, 5, 0.2, gold);
    lines.put(-100 + s * 12, 4, 60, 0.22, 2, 3, pink);
    part(
      S,
      basic(gold, 3),
      -100 + s * 11.34,
      3.55,
      60,
      1,
      1,
      1,
      new T.TorusGeometry(0.51, 0.048, 6, 18),
    ).rotation.x = pi / 2;
    lines.put(-100, 0.04, 60 + s * 9, 25, 0.04, 0.17, cyan);
  }
  for (const y of [44, 79]) {
    fixed(r, 0, y, -140, 18, 1.3, 7);
    blocks.put(0, y, -140, 18, 1.3, 7, 0x60517c);
    for (const s of [-1, 1])
      lines.put(0, y + 0.7, -140 + s * 3.45, 18, 0.28, 0.22, cyan, 0, 0, 0, 4);
    r.targets.push(new V(0, y + 1, -140));
  }
  for (const x of [-40, 40, 80]) {
    const v = new V(x, 0, -100);
    r.vents.push(v);
    for (let j = 0; j < 7; j++)
      part(
        S,
        new T.MeshBasicMaterial({
          color: cyan,
          transparent: true,
          opacity: 0.52,
          depthWrite: false,
        }),
        x,
        1 + j * 2,
        -100,
        1,
        1,
        1,
        new T.TorusGeometry(3.2, 0.07, 5, 36),
      ).rotation.x = pi / 2;
  }
  for (const b of chunks.filter((b) => b.z < -100 && b.id % 4 === 0)) {
    lines.put(b.x, b.h + 1.34, b.z, 1, 0.05, 8, gold);
    lines.put(b.x + 3, b.h + 1.34, b.z, 1, 0.05, 8, gold);
    lines.put(b.x + 1.5, b.h + 1.34, b.z, 3, 0.05, 0.9, gold);
  }
  // Waterfront deck and banked approach ramps.
  fixed(r, 200, 5, -45, 17, 1, 326);
  blocks.put(200, 5, -45, 17, 1, 326, 0x31305d);
  for (const s of [-1, 1]) {
    const z = s > 0 ? 138 : -228,
      angle = s * Math.atan(5.5 / 40);
    fixed(r, 200, 2.25, z, 17, 1, 40.38, angle);
    blocks.put(200, 2.25, z, 17, 1, 40.38, 0x424670, 0, angle);
    lines.put(200 + s * 8, 5.7, -45, 0.24, 0.3, 326, cyan, 0, 0, 0, 4);
  }
  for (let z = 80; z >= -170; z -= 85) {
    fixed(r, 198, 6.5, z, 6, 0.45, 9, 0.267);
    blocks.put(198, 6.5, z, 6, 0.45, 9, 0xfd4655, 0, 0.267);
    for (let s of [-1, 1]) {
      blocks.put(200 + s * 9, 18, z, 1, 36, 1, black);
      lines.put(200 + s * 9, 17, z, 0.38, 34, 1.1, gold, 0, 0, 0, 4);
      lines.put(200 + s * 9, 18, z + 19, 0.27, 48, 0.29, pink, 0, -0.9, 0, 3);
    }
    lines.put(200, 32, z, 20, 0.64, 0.75, cyan, 0, 0, 0, 3);
    blocks.put(217, 22, z, 2, 46, 2, 0xff8a21);
    blocks.put(216, 44, z, 29, 1, 2, gold);
    fixed(r, 216, 44, z, 29, 1, 2);
    r.targets.push(new V(209, 44.5, z));
  }
  // Raised western return bend joins the coastal deck to the inner grid.
  const road = new T.MeshStandardMaterial({ color: 0x373255, roughness: 0.31 });
  for (let i = 0; i < 24; i++) {
    const angle = ((i + 0.5) * pi) / 48,
      x = 160 + 40 * Math.cos(angle),
      z = -180 - 40 * Math.sin(angle);
    const deck = part(S, road, x, 5, z, 13, 1, 3.35);
    deck.rotation.y = angle;
    const collider = fixed(r, x, 5, z, 13, 1, 3.35);
    collider.setRotation(
      new T.Quaternion().setFromAxisAngle(new V(0, 1, 0), angle),
    );
    for (const k of [-1, 1])
      lines.put(
        x + k * 6.44 * Math.cos(angle),
        5.75,
        z - k * 6.44 * Math.sin(angle),
        0.17,
        0.34,
        3.45,
        cyan,
        angle,
        0,
        0,
        3,
      );
  }
  const ramp = part(S, road, 140, 2.25, -220, 40.4, 1, 13);
  ramp.rotation.z = Math.atan(5.5 / 40);
  fixed(r, 140, 2.25, -220, 40.4, 1, 13).setRotation(
    new T.Quaternion().setFromAxisAngle(new V(0, 0, 1), ramp.rotation.z),
  );
  const curve = new T.CatmullRomCurve3(
    [
      [-120, 0],
      [-120, 80],
      [-120, 120],
      [0, 120],
      [80, 120],
      [80, 0],
      [0, 0],
      [-80, 0],
    ].map(([x, z]) => new V(x, 111, z)),
    true,
    "catmullrom",
    0.12,
  );
  add(
    S,
    new T.Mesh(new T.TubeGeometry(curve, 210, 0.39, 6, true), basic(0x6148ac)),
  );
  const railBodies = Array.from({ length: 5 }, () => {
    const body = r.world.createRigidBody(
      r.R.RigidBodyDesc.kinematicPositionBased().setTranslation(0, 111, 0),
    );
    r.world.createCollider(
      r.R.ColliderDesc.cuboid(1.5, 1.3, 3.5).setFriction(1.1),
      body,
    );
    return body;
  });
  const railQ = new T.Quaternion(),
    railUp = new V(0, 1, 0),
    railP = new V();
  let trainAudio = -10;
  const train = new Batch(S, 64),
    skyCars = new Batch(S, 760),
    pos = new V(),
    dir = new V();
  const puddles = new Batch(
    S,
    84,
    new T.RingGeometry(0.91, 1, 16),
    new T.MeshBasicMaterial({
      color: 0x72e4fa,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    }),
  );
  // Upload immutable drop origins once. Wind, wrapping and the fall are a
  // vertex operation, even while the player is moving at tether speed.
  const rainTime = { value: 0 },
    rainCenter = { value: new V() };
  const streaks = new Batch(
    S,
    1800,
    new T.PlaneGeometry(),
    new T.ShaderMaterial({
      uniforms: { rainTime, rainCenter },
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float rainTime;uniform vec3 rainCenter;varying float fade;
      void main(){
        vec3 p=instanceMatrix[3].xyz;
        p.y=17.-mod(p.y+rainTime*17.,31.);
        p.x=mod(p.x-.13*p.y+26.5,53.)-26.5;
        fade=1.-smoothstep(12.,28.,length(p));
        vec4 view=viewMatrix*vec4(p+rainCenter,1.);
        view.xy+=vec2(position.x*.017-position.y*.072,position.y*.51);
        gl_Position=projectionMatrix*view;
      }`,
      fragmentShader: `varying float fade;void main(){gl_FragColor=vec4(.38,.62,.88,.49*fade);}`,
    }),
  );
  for (let i = 0; i < 1800; i++)
    streaks.put(
      seed(i + 71) * 53 - 26,
      seed(i + 34) * 31,
      seed(i + 56) * 53 - 26,
      1,
      1,
      1,
    );
  streaks.finish();
  const cones = new Batch(
    S,
    340,
    new T.ConeGeometry(1, 1, 18, 1, true),
    new T.ShaderMaterial({
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `varying float power;void main(){
     vec3 point=(instanceMatrix*vec4(position,1.)).xyz;
     vec3 normalWorld=normalize(mat3(instanceMatrix)*normal);
     float fresnel=max(0.,dot(normalWorld,normalize(cameraPosition-point)));
     power=pow(fresnel,1.12)*smoothstep(0.,.19,uv.y)*(.16+.84*uv.y*uv.y);
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,
      fragmentShader: `varying float power;void main(){gl_FragColor=vec4(1.,.71,.44,.31*power);}`,
    }),
  );
  // A set of breakaway lamps at the central approaches.
  const breakaways = Array.from({ length: 18 }, (_, i) => {
    const x = (i % 2 ? 1 : -1) * 6.7,
      z = -80 + i * 9;
    const body = r.world.createRigidBody(
      r.R.RigidBodyDesc.dynamic().setTranslation(x, 2.27, z).setSleeping(true),
    );
    r.world.createCollider(
      r.R.ColliderDesc.cuboid(0.17, 2.26, 0.17).setMass(14),
      body,
    );
    return body;
  });
  const posts = new Batch(S, 64),
    caps = new Batch(S, 64);
  const lampTip = new V();
  const propMeshes = [
    new T.ConeGeometry(0.32, 0.95, 9),
    cylinder,
    unit,
    cylinder,
  ].map((geo) => new Batch(S, 50, geo));
  const props = Array.from({ length: 88 }, (_, i) => {
    const x = ((i % 9) - 4) * 40 + (i % 2 ? 6 : -6),
      z = ((i % 5) - 2) * 40 + 9 + Math.floor(i / 45) * 5,
      k = i % 4;
    const body = r.world.createRigidBody(
      r.R.RigidBodyDesc.dynamic().setTranslation(x, 0.64, z).setSleeping(true),
    );
    r.world.createCollider(
      r.R.ColliderDesc.cuboid(0.32, 0.58, 0.32).setMass(k === 0 ? 0.7 : 2),
      body,
    );
    if (k === 1)
      r.hydrants.push({ pos: new V(x, 0.65, z), body, broken: false });
    return { body, k };
  });
  const rotation = new T.Euler(),
    quat = new T.Quaternion();
  let tile = "",
    lastWeather = "";
  const horizon = new T.Color(),
    zenith = new T.Color(),
    fogTint = new T.Color(),
    keyTint = new T.Color();
  let transition = -1;
  // Each street front is immutable. Pack the visible ones into the same
  // instance buffers by copying contiguous spans instead of rebuilding shops.
  const fronts = new Map<number, { m: Float32Array; c: Float32Array }>();
  function stream() {
    const x = Math.round(r.p.x / 20),
      z = Math.round(r.p.z / 20),
      key = x + "," + z;
    if (tile === key) return;
    tile = key;
    roadTiles(x * 20, z * 20);
    plant(x * 20, z * 20);
    fall(x * 20, z * 20);
    avenue.stream(x * 20, z * 20);
    for (const b of chunks) {
      if (b.attached) continue;
      const { h, id, x: X, z: Z, old } = b,
        c = colors[district(X, Z)],
        d = (x * 20 - X) ** 2 + (z * 20 - Z) ** 2;
      if (d > 158 ** 2) continue;
      const window = facades[+old];
      for (let k = 0; k < 4; k++) {
        const a = (k * pi) / 2,
          s = Math.round(Math.sin(a)),
          t = Math.round(Math.cos(a));
        // A face hidden by its own solid tower need not enter any pass.
        // Allow for the camera boom, photo zoom and movement between streaming cells.
        if ((X - x * 20) * s + (Z - z * 20) * t > 59) continue;
        window.put(
          X + 12.035 * s,
          h / 2 + 2,
          Z + 12.035 * t,
          23.6,
          h - 4,
          1,
          0xffffff,
          a,
        );
        if (d > 98 ** 2) continue;
        const stripe = (
          y: number,
          u: number,
          w: number,
          height: number,
          depth: number,
          col: number,
          ext = 12.3,
          brightness = 1,
        ) =>
          detail.put(
            X + s * ext + t * u,
            y,
            Z + t * ext - s * u,
            w,
            height,
            depth,
            col,
            a,
            0,
            0,
            brightness,
          );
        const key = id * 4 + k,
          cache = fronts.get(key),
          start = detail.n;
        if (cache) {
          detail.mesh.instanceMatrix.array.set(cache.m, start * 16);
          detail.mesh.instanceColor!.array.set(cache.c, start * 3);
          detail.n += cache.m.length / 16;
        } else {
          // Keep structural features in the same instance stream as shops.
          const parcel =
            (Math.floor(X / 40) * 0.317 +
              Math.floor(Z / 40) * 0.643 +
              0.13 +
              20) %
            1;
          const floors = Math.max(4, Math.floor((h - 4) / 3.65)),
            storey = (h - 4) / floors;
          const masonry = old || parcel >= 0.69;
          const bays = masonry ? 7 : parcel >= 0.36 ? 8 : 11;
          const width = 23.6 / bays;
          const stone = old ? 0x75444a : masonry ? 0x525774 : 0x253258;
          for (let bay = 0; bay <= bays; bay += masonry ? 1 : 2) {
            const u = -11.8 + bay * width;
            stripe(
              h / 2 + 2,
              u,
              masonry ? 0.39 : 0.15,
              h - 4,
              0.56,
              stone,
              12.12,
            );
            stripe(h / 2 + 2, u - 0.07, 0.043, h - 4, 0.08, 0x8394ae, 12.42);
          }
          if (parcel >= 0.36 && !masonry) {
            for (let floor = 1; floor < floors; floor += 2) {
              const y = 4 + floor * storey,
                u = (floor % 4 === 1 ? 1 : -1) * width * 2;
              stripe(y, u, width * 3, 0.28, 1.55, 0x414663, 12.69);
              stripe(y + 0.64, u, width * 3, 0.78, 0.08, 0x1e3351, 13.38);
              stripe(y + 1.08, u, width * 3, 0.075, 0.12, 0x8496ae, 13.39);
              for (const k of [-1, 0, 1])
                stripe(
                  y + 0.57,
                  u + k * width * 1.47,
                  0.085,
                  1.08,
                  0.12,
                  0x12172e,
                  13.39,
                );
            }
          } else {
            for (let floor = 2; floor < floors; floor += masonry ? 3 : 6) {
              const y = 4 + floor * storey;
              stripe(y, 0, 24.15, 0.46, 0.69, stone, 12.22);
              stripe(y - 0.25, 0, 24.2, 0.11, 0.76, 0x0e1128, 12.24);
            }
          }
          stripe(4.53, 0, 23.9, 0.7, 0.72, stone, 12.22);
          stripe(3.65, 0, 6, 0.18, 2.15, 0x323650, 13);
          stripe(3.54, 0, 5.58, 0.063, 0.21, 0xffcc92, 13.89, 2.1);
          stripe(2, 0, 23, 4, 0.4, 0x171833);
          stripe(4, 0, 24, 0.18, 0.9, c, 12.55, 4);
          for (let l = -9; l <= 9; l += 3) {
            stripe(1.85, l, 2.86, 3, 0.16, 0x101e32, 12.64);
            for (let shelf = 0; shelf < 3; shelf++) {
              stripe(0.64 + shelf * 0.61, l, 2.6, 0.045, 0.04, 0x5e555d, 12.76);
              for (let bottle = 0; bottle < 5; bottle++) {
                const hue = seed(id + l + shelf * 34 + bottle * 7);
                stripe(
                  0.8 + shelf * 0.61,
                  l - 1 + bottle * 0.44,
                  0.19,
                  0.12 + 0.26 * hue,
                  0.06,
                  hue > 0.5 ? 0xad7856 : 0x497493,
                  12.78,
                );
              }
            }
            stripe(1.1, l, 2.56, 0.1, 0.19, c, 12.74, 2);
          }
          if (old || (parcel > 0.69 && h < 115)) {
            const iron = 0x161721;
            const u = (k % 2 ? 1 : -1) * width;
            for (let floor = 1; floor < Math.min(11, floors); floor++) {
              const y = 4 + floor * storey;
              stripe(y, u, 6.1, 0.14, 1.58, iron, 12.84);
              for (const dy of [0.46, 1.02])
                stripe(y + dy, u, 6.1, 0.065, 0.075, iron, 13.6);
              for (let n = -6; n <= 6; n++)
                stripe(y + 0.51, u + n * 0.5, 0.048, 1.03, 0.055, iron, 13.6);
              if (floor > 1) {
                const rot = (floor % 2 ? 1 : -1) * Math.atan2(3.45, storey);
                for (const ext of [12.6, 13.24])
                  detail.put(
                    X + s * ext + t * u,
                    y - storey * 0.5,
                    Z + t * ext - s * u,
                    0.11,
                    Math.hypot(3.45, storey),
                    0.12,
                    iron,
                    a,
                    0,
                    rot,
                  );
                for (let step = 1; step < 12; step++)
                  stripe(
                    y - (storey * step) / 12,
                    u + (floor % 2 ? 1 : -1) * (step / 12 - 0.5) * 3.45,
                    0.35,
                    0.065,
                    0.77,
                    iron,
                    12.94,
                  );
              }
            }
          }
          // Recessed doors, bronze jambs and fabric canopies over retail bays.
          for (const sign of [-1, 1]) {
            stripe(1.54, sign * 0.79, 1.46, 3, 0.16, 0x152130, 12.94);
            stripe(1.57, sign * 1.57, 0.13, 3.13, 0.2, 0x9a8466, 13.02);
            stripe(1.37, sign * 0.17, 0.055, 0.75, 0.08, 0xf4bc79, 13.1);
            const awning = [0x144537, 0x7e2532, 0x18365c, 0x805734][
              (id + k) % 4
            ];
            detail.put(
              X + s * 13.34 + t * 7 * sign,
              3.45,
              Z + t * 13.34 - s * 7 * sign,
              7.6,
              0.16,
              2.07,
              awning,
              a,
              0.27,
            );
            stripe(3, 7 * sign, 7.6, 0.35, 0.11, awning, 14.3);
            stripe(2.89, 7 * sign, 7.6, 0.046, 0.12, 0xedd6ad, 14.31);
          }
          if (fronts.size >= 384) fronts.delete(fronts.keys().next().value!);
          fronts.set(key, {
            m: detail.mesh.instanceMatrix.array.slice(
              start * 16,
              detail.n * 16,
            ) as Float32Array,
            c: detail.mesh.instanceColor!.array.slice(
              start * 3,
              detail.n * 3,
            ) as Float32Array,
          });
        }
        holograms[(id + k) % 12].put(
          X + s * 12.94,
          5.7,
          Z + t * 12.94,
          12,
          2.7,
          1,
          0xffffff,
          a,
        );
        if (!old && k % 2 === 0) {
          stripe(16, -9, 4.5, 14, 0.5, black, 13.1);
          for (let u = 0; u < 3; u++)
            holograms[(id + u) % 12].put(
              X + s * 13.46 - t * 9,
              12 + 4 * u,
              Z + t * 13.46 + s * 9,
              4,
              2,
              1,
              0xffffff,
              a,
            );
        }
        stripe(3, 7, 0.17, 6, 0.17, black, 14);
        stripe(6, 7, 0.3, 0.14, 2.8, gold, 15, 3);
        cones.put(X + s * 16 + 7 * t, 3, Z + t * 16 - 7 * s, 2, 6, 2, gold);
      }
    }
    for (const b of [...facades, ...holograms, detail, cones]) b.finish();
  }
  avenue.finish();
  layers.finish();
  for (const b of [blocks, lines, water, tankRoofs]) b.sealCity();
  paint.finish();
  sky.renderOrder = 100;
  const pages = [
    detail,
    avenue.ornament,
    ...fall.batches,
    ...plant.batches,
  ].map(viewPages);
  function renderCity() {
    const s = state(),
      t = r.t;
    stream();
    clock.value = t + (r.glitchUntil > t ? Math.sin(t * 120) * 27 : 0);
    sky.position.copy(r.camera.position);
    if (s.weather !== lastWeather) {
      transition = lastWeather ? t : -10;
      lastWeather = s.weather;
      const [a, b] =
        s.weather === "GOLDEN_HOUR"
          ? [0xffba84, 0x7081b3]
          : s.weather === "CLEAR_NIGHT_NEON"
            ? [0x1abcba, 0x411283]
            : [0x33647b, 0x0c1128];
      horizon.set(s.weather === "OVERCAST_DAY" ? 0xcddce9 : a);
      zenith.set(s.weather === "OVERCAST_DAY" ? 0x7196be : b);
      fogTint.set(
        s.weather === "OVERCAST_DAY"
          ? 0xc7dcec
          : s.weather === "GOLDEN_HOUR"
            ? 0xd59c94
            : a,
      );
      keyTint.set(
        s.weather === "GOLDEN_HOUR"
          ? 0xffd196
          : s.weather === "OVERCAST_DAY"
            ? 0xfff3dd
            : 0xb6bfff,
      );
    }
    cones.mesh.visible =
      s.lightingStep >= 5 &&
      (s.weather === "CLEAR_NIGHT_NEON" || s.weather === "CYBER_RAIN_NIGHT");
    const fade = Math.min(
      1,
      0.036 + Math.pow(Math.max(0, t - transition) / 2, 4),
    );
    sky.material.uniforms.a.value.lerp(horizon, fade);
    sky.material.uniforms.b.value.lerp(zenith, fade);
    fog.color.lerp(fogTint, fade);
    sun.color.lerp(keyTint, fade);
    plaza.rotation.y = t * 0.66;
    plaza.rotation.z = 0.26 * Math.sin(t);
    for (let i = 0; i < 5; i++) {
      const u = (t * 0.035 + 10 - i * 0.012) % 1;
      curve.getPointAt(u, pos);
      curve.getTangentAt(u, dir);
      const a = Math.atan2(dir.x, dir.z);
      railP.copy(pos);
      railP.y += 1.6;
      railBodies[i].setNextKinematicTranslation(railP);
      railBodies[i].setNextKinematicRotation(railQ.setFromAxisAngle(railUp, a));
      if (railP.distanceToSquared(r.p) < 35 ** 2 && t > trainAudio + 6) {
        r.sound.play("subway", [
          railP.x - r.p.x,
          railP.y - r.p.y,
          railP.z - r.p.z,
        ]);
        trainAudio = t;
      }
      train.put(pos.x, pos.y + 1.6, pos.z, 3, 2.6, 7, 0x28225c, a);
      train.put(pos.x, pos.y + 0.68, pos.z, 3.08, 0.11, 6.95, pink, a, 0, 0, 3);
      train.put(pos.x, pos.y + 2.94, pos.z, 2.7, 0.12, 6.6, 0x70679a, a);
      for (let w = -2; w <= 2; w++) {
        train.put(
          pos.x + dir.x * w * 1.26,
          pos.y + 2,
          pos.z + dir.z * w * 1.26,
          3.08,
          0.86,
          1.03,
          i % 2 ? 0xffbd78 : cyan,
          a,
          0,
          0,
          1.7,
        );
      }
    }
    train.finish();
    for (
      let i = 0;
      i < Math.floor(126 * presets[s.preset].distantTraffic);
      i++
    ) {
      const x = ((i % 10) - 5) * 40,
        y = 39 + (i % 4) * 31,
        z = ((i * 57 + t * (13 + (i % 8))) % 530) - 265;
      skyCars.put(x, y, z, 2.2, 1, 4, 0x50386b);
      skyCars.put(x, y, z - 2, 2, 0.24, 0.17, pink, 0, 0, 0, 4);
      skyCars.put(x, y - 0.64, z, 1.8, 0.12, 3, cyan, 0, 0, 0, 3);
    }
    // Express lanes above the two extensions. Reuse the existing traffic draw.
    for (const side of [-1, 1]) {
      if (Math.abs(r.p.z - side * 486) > 460) continue;
      for (
        let i = 0;
        i < Math.floor(56 * presets[s.preset].distantTraffic);
        i++
      ) {
        const x = ((i % 12) - 8) * 40,
          y = 52 + (i % 5) * 36,
          z = side * (282 + ((i * 71 + t * (17 + (i % 11))) % 396));
        skyCars.put(x, y, z, 2.3, 1.2, 4.8, 0x20234b);
        skyCars.put(x, y, z - 2.4 * side, 2, 0.2, 0.15, pink, 0, 0, 0, 4);
        skyCars.put(
          x,
          y - 0.5,
          z + 2.4 * side,
          2,
          0.22,
          0.15,
          cyan,
          0,
          0,
          0,
          3,
        );
      }
    }
    skyCars.finish();
    rainTime.value = t;
    rainCenter.value.copy(r.p);
    streaks.mesh.visible = s.weather === "CYBER_RAIN_NIGHT" && !r.indoor;
    if (s.weather === "CYBER_RAIN_NIGHT" && r.p.y < 16)
      for (let i = 0; i < 84; i++) {
        const scale = 0.04 + ((t * 1.34 + seed(i)) % 1) * 0.36;
        puddles.put(
          Math.round(r.p.x / 24) * 24 + 24 * seed(i + 13) - 12,
          0.054,
          Math.round(r.p.z / 24) * 24 + 24 * seed(i + 71) - 12,
          scale,
          scale,
          scale,
          0xffffff,
          0,
          -pi / 2,
        );
      }
    puddles.finish();
    for (const { body, k } of props) {
      const p = body.translation();
      rotation.setFromQuaternion(quat.copy(body.rotation()), "YXZ");
      propMeshes[k].put(
        p.x,
        p.y,
        p.z,
        k === 0 ? 1 : 0.46,
        1.14,
        k === 0 ? 1 : 0.46,
        [0xff521d, 0xec2442, 0x394972, 0x568f9a][k],
        rotation.y,
        rotation.x,
        rotation.z,
      );
    }
    for (const b of propMeshes) b.finish();
    for (const lamp of breakaways) {
      const p = lamp.translation();
      quat.copy(lamp.rotation());
      rotation.setFromQuaternion(quat, "YXZ");
      posts.put(
        p.x,
        p.y,
        p.z,
        0.18,
        4.5,
        0.18,
        0x394974,
        rotation.y,
        rotation.x,
        rotation.z,
      );
      lampTip.set(0, 2.26, 0).applyQuaternion(quat).add(p);
      caps.put(
        lampTip.x,
        lampTip.y,
        lampTip.z,
        0.6,
        0.25,
        0.6,
        gold,
        rotation.y,
        rotation.x,
        rotation.z,
        4,
      );
    }
    posts.finish();
    caps.finish();
  }
  renderCity.cull = () => {
    for (const page of pages) page(r.camera);
  };
  return renderCity;
}
