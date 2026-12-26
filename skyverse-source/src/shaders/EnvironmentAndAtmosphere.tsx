import { windows } from "../world/StreetAtlas";
import { outfit, portrait } from "../entities/Identity";
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Run, state, add, V } from "../runtime";
import { createMaps } from "./ProceduralTextures";
import { presets } from "../store/gameStore";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
const loader = new GLTFLoader(),
  models = new Map<string, Promise<GLTF>>();
function shared(url: string) {
  if (!models.has(url)) models.set(url, loader.loadAsync(url));
  return models.get(url)!;
}
export function civilian(
  parent: T.Group,
  female = false,
  ishan = false,
  alternate = false,
  identity = -1,
) {
  let actor: T.Group | undefined,
    mixer: T.AnimationMixer,
    actions: T.AnimationAction[] = [],
    last = 0,
    gait = 0,
    lean = 0,
    turn = 0,
    owner = -1;
  let head: T.Object3D | undefined,
    upper: T.Object3D | undefined,
    fore: T.Object3D | undefined,
    shirt: T.MeshStandardMaterial | undefined,
    hair: T.MeshStandardMaterial | undefined,
    skin: T.MeshStandardMaterial | undefined;
  const headBase = new T.Quaternion(),
    shoulder = new T.Quaternion(),
    elbow = new T.Quaternion();
  const dyes = [0x37516a, 0x643348, 0x344846, 0x875032, 0x454159, 0x1c2736];
  shared(
    alternate
      ? female
        ? new URL("../art/casual-woman.glb", import.meta.url).href
        : new URL("../art/business-man.glb", import.meta.url).href
      : female
        ? new URL("../art/business-woman.glb", import.meta.url).href
        : new URL("../art/casual-man.glb", import.meta.url).href,
  ).then((g) => {
    actor = clone(g.scene) as T.Group;
    const bounds = new T.Box3().setFromObject(actor),
      scale = (female ? 1.76 : 1.91) / (bounds.max.y - bounds.min.y);
    actor.scale.set(scale * 1.065, scale, scale * 1.04);
    actor.position.y = -0.97 - bounds.min.y * scale;
    actor.rotation.y = Math.PI;
    actor.visible = false;
    actor.updateMatrixWorld = function (force) {
      if (this.visible)
        T.Object3D.prototype.updateMatrixWorld.call(this, force);
    };
    parent.add(actor);
    if (ishan) outfit(actor);
    if (identity >= 0) portrait(actor, identity);
    mixer = new T.AnimationMixer(actor);
    actions = g.animations.map((a) => mixer.clipAction(a).play());
    actor.traverse((o) => {
      o.castShadow = true;
      if (o.name === "Head") head = o;
      if (o.name === "UpperArm_R") upper = o;
      if (o.name === "LowerArm_R") fore = o;
      const mesh = o as T.SkinnedMesh;
      if (!mesh.isSkinnedMesh) return;
      const source = mesh.material as T.MeshStandardMaterial;
      if (!ishan && /^Hair_/.test(source.name)) {
        hair = source.clone();
        hair.roughness = 0.76;
        mesh.material = hair;
      }
      if (!ishan && /^Skin_/.test(source.name)) {
        skin = source.clone();
        skin.roughness = 0.67;
        mesh.material = skin;
      }
      if (/Tee_Navy|Suit_Navy|Suit_Charcoal|Knit_Mustard/.test(source.name)) {
        shirt = source.clone();
        shirt.color.set(alternate ? 0x303948 : 0x24656b);
        shirt.roughness = 0.9;
        shirt.metalness = 0;
        shirt.onBeforeCompile = (s) => {
          s.vertexShader =
            "varying vec3 seam;\n" +
            s.vertexShader.replace(
              "#include <begin_vertex>",
              "#include <begin_vertex>\nseam=position;",
            );
          s.fragmentShader =
            "varying vec3 seam;\n" +
            s.fragmentShader.replace(
              "#include <color_fragment>",
              `
           #include <color_fragment>
           float weave=sin(seam.y*611.)*sin(547.*(seam.x+seam.z));
           float fold=sin(seam.y*98.+seam.x*8.+sin(seam.z*31.));
           diffuseColor.rgb*=.945+.07*fold+.115*weave*(1.-smoothstep(.001,.009,fwidth(seam.y)));
          `,
            );
        };
        mesh.material = shirt;
      }
      if (/Skin|Face/.test(source.name)) {
        source.roughness = 0.61;
        source.metalness = 0;
      }
      if (source.map) source.map.anisotropy = Math.min(8, 4);
    });
  });
  return (
    visible: boolean,
    t: number,
    move: number,
    person = -1,
    filming = false,
    facing = 0,
    airborne = false,
  ) => {
    if (!actor) return false;
    if (actor.visible) {
      head?.quaternion.copy(headBase);
      upper?.quaternion.copy(shoulder);
      fore?.quaternion.copy(elbow);
    }
    actor.matrixWorldAutoUpdate = visible;
    actor.visible = visible;
    if (visible) {
      const dt = T.MathUtils.clamp(t - last, 0, 0.06);
      if (person !== owner) {
        owner = person;
        if (shirt)
          shirt.color.set(
            dyes[(person + Math.floor(person / 4)) % dyes.length],
          );
        if (hair)
          hair.color.set(
            [0x1b1614, 0x452c1d, 0x3d251a, 0x272123, 0x664324, 0x231f19][
              person % 6
            ],
          );
        if (skin)
          skin.color.set(
            [0xba805e, 0x99634c, 0xc89676, 0x965d44, 0xd7aa88][person % 5],
          );
        mixer.setTime((person * 0.37) % 1.4);
        gait = move;
        turn = 0;
      }
      gait = T.MathUtils.damp(gait, move, 11, dt);
      lean = T.MathUtils.damp(lean, airborne ? 0.19 : 0, 10, dt);
      turn = T.MathUtils.damp(turn, facing, 9, dt);
      const sprint = Math.max(0, gait * 2 - 1);
      actions[0].weight = 1 - Math.min(1, gait * 2);
      actions[1].weight = 1 - actions[0].weight - sprint;
      actions[2].weight = sprint;
      const cadence = t * (6.35 + sprint * 2.7) + person * 2.33;
      actor.rotation.x = lean + 0.046 * gait;
      actor.rotation.z = 0.022 * gait * Math.sin(cadence) + 0.035 * turn;
      actor.rotation.y = Math.PI + 0.026 * gait * Math.sin(cadence * 0.5);
      mixer.update(dt * (airborne ? 0.26 : 1 + 0.16 * sprint));
      if (head) {
        headBase.copy(head.quaternion);
        head.rotateY(turn + 0.11 * Math.sin(t * 1.36 + person));
        head.rotateX(0.028 * Math.cos(t * 2.2 + person) - lean * 0.65);
      }
      if (upper && fore) {
        shoulder.copy(upper.quaternion);
        elbow.copy(fore.quaternion);
        if (filming) {
          upper.rotateX(-1.12);
          fore.rotateX(-0.75);
        }
      }
    }
    last = t;
    return visible;
  };
}
export function cloth(r: Run) {
  const { maps } = createMaps(r.gl, 4, 512);
  for (const map of Object.values(maps)) map?.repeat.set(2, 2);
  return new T.MeshPhysicalMaterial({
    normalMap: maps.normalMap,
    roughnessMap: maps.roughnessMap,
    aoMap: maps.aoMap,
    normalScale: new T.Vector2(0.48, 0.48),
    sheen: 0.54,
    sheenColor: 0x98c8ff,
    metalness: 0.19,
  });
}
export function atmosphere(r: Run) {
  const s = r.scene,
    sun = s.getObjectByName("key") as T.DirectionalLight;
  s.add(sun.target);
  sun.castShadow = true;
  r.gl.shadowMap.enabled = true;
  r.gl.shadowMap.type = T.PCFShadowMap;
  Object.assign(sun.shadow.camera, {
    left: -32,
    right: 32,
    top: 32,
    bottom: -32,
    near: 1,
    far: 155,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.radius = 2.35;
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.00025;
  const sky = document.createElement("canvas");
  sky.width = 512;
  sky.height = 256;
  const c = sky.getContext("2d")!,
    g = c.createLinearGradient(0, 0, 0, 256);
  ["#1b2449", "#556482", "#ccdbff", "#363f61", "#171527"].forEach((color, i) =>
    g.addColorStop(i / 4, color),
  );
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 256);
  for (let j = 0; j < 55; j++) {
    c.fillStyle = ["#afffff", "#ff2674", "#f9bc68"][j % 3];
    c.fillRect((j * 53) % 512, 80 + (j % 48), 5, 42);
  }
  const env = new T.CanvasTexture(sky);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  const daylightSky = document.createElement("canvas");
  daylightSky.width = 1024;
  daylightSky.height = 512;
  const city = daylightSky.getContext("2d")!;
  const skyLight = city.createLinearGradient(0, 0, 0, 512);
  skyLight.addColorStop(0, "#759abe");
  skyLight.addColorStop(0.47, "#f1f3ef");
  skyLight.addColorStop(0.54, "#a4a29e");
  skyLight.addColorStop(1, "#484749");
  city.fillStyle = skyLight;
  city.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 36; i++) {
    const x = i * 29,
      h = 42 + ((67 * i) % 111);
    city.fillStyle = ["#4a403a", "#51555a", "#695146", "#38393b"][i % 4];
    city.fillRect(x, 282 - h, 28, h);
    for (let floor = 0; floor < h - 15; floor += 11)
      for (let j = 0; j < 3; j++) {
        city.fillStyle = (i + j + floor) % 3 ? "#9aabb9" : "#232833";
        city.fillRect(x + j * 9 + 2, 288 - h + floor, 5, 7);
      }
  }
  const dayEnv = new T.CanvasTexture(daylightSky);
  dayEnv.mapping = T.EquirectangularReflectionMapping;
  dayEnv.colorSpace = T.SRGBColorSpace;
  // Reuse the facade atlas for the street reflected in paint and glazing.
  // Rebuild only once as the asset arrives, with no cube-camera passes.
  const elevations = windows();
  let reflected = false;
  s.environment = dayEnv;
  s.environmentIntensity = 0.55;
  const lights = [
    add(s, new T.PointLight(0x00e4ff, 96, 18, 2)),
    add(s, new T.PointLight(0xff1758, 98, 18, 2)),
  ];
  const ad = new T.TextureLoader().load(
    new URL("../art/ads.png", import.meta.url).href,
  );
  ad.colorSpace = T.SRGBColorSpace;
  const boards = new T.InstancedMesh(
    new T.PlaneGeometry(9, 13),
    new T.MeshBasicMaterial({ map: ad, color: new T.Color(1.7, 1.7, 1.7) }),
    32,
  );
  const obj = new T.Object3D();
  for (let i = 0; i < 32; i++) {
    const side = i % 2 ? 1 : -1;
    obj.position.set(side * 7.87, 14, 60 - Math.floor(i / 2) * 40);
    obj.rotation.y = (-side * Math.PI) / 2;
    obj.updateMatrix();
    boards.setMatrixAt(i, obj.matrix);
  }
  s.add(boards);
  const sea = add(
    s,
    new T.Mesh(
      new T.PlaneGeometry(150, 860, 48, 210),
      new T.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `uniform float time;varying vec3 wp;void main(){vec3 p=position;float u=p.x*.6+p.y*.33+time,v=p.y*.9-time*1.2;p.z=.16*sin(u)+.085*sin(v);p.x+=.11*cos(u);wp=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
        fragmentShader: `varying vec3 wp;void main(){vec3 N=normalize(cross(dFdx(wp),dFdy(wp))),V=normalize(cameraPosition-wp);float f=pow(1.-abs(dot(N,V)),3.);vec3 c=mix(vec3(.006,.041,.09),vec3(.15,.36,.51),f);c+=vec3(.92,.07,.29)*pow(max(0.,cos(wp.z*.12+N.z*13.)),16.)*f;c+=.46*(1.-smoothstep(212.,214.,wp.x+wp.y));gl_FragColor=vec4(c,1.);}`,
      }),
    ),
    287,
    -1.15,
    0,
  );
  sea.rotation.x = -Math.PI / 2;
  const follow = new V(),
    stairTop = new V(0, 117.9, 12),
    stairBottom = new V(0, 115.88, 6);
  let lastSize = 0;
  return (dt: number) => {
    const st = state(),
      size = presets[st.preset].shadow;
    sun.shadow.intensity = st.lightingStep >= 3 ? 0.93 : 0;
    if (size !== lastSize) {
      lastSize = size;
      sun.shadow.mapSize.set(size, size);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    }
    // Quantize the light origin to suppress sub-pixel shimmer while moving.
    const step = 64 / size;
    follow.set(
      Math.round(r.p.x / step) * step,
      Math.round(r.p.y / step) * step,
      Math.round(r.p.z / step) * step,
    );
    sun.position.copy(follow).add(offset);
    sun.target.position.copy(follow);
    const night = st.weather === "CYBER_RAIN_NIGHT";
    sun.intensity = T.MathUtils.damp(
      sun.intensity,
      night ? 1.35 : st.weather === "CLEAR_NIGHT_NEON" ? 1.9 : 3.5,
      2,
      dt,
    );
    lights[0].position.set(Math.round(r.p.x / 40) * 40 - 6, 4, r.p.z - 6);
    lights[1].position.set(Math.round(r.p.x / 40) * 40 + 6, 4, r.p.z + 2);
    const daylight = !r.indoor && !night && st.weather !== "CLEAR_NIGHT_NEON";
    if (
      !reflected &&
      elevations.image instanceof HTMLImageElement &&
      elevations.image.naturalWidth
    ) {
      reflected = true;
      for (let i = 0; i < 16; i++) {
        const h = 92 + ((47 * i) % 95);
        city.drawImage(
          elevations.image,
          i % 2 ? 0 : elevations.image.width / 2,
          0,
          elevations.image.width / 2,
          elevations.image.height * 0.84,
          i * 64,
          291 - h,
          64,
          h,
        );
      }
      dayEnv.needsUpdate = true;
      dayEnv.needsPMREMUpdate = true;
    }
    s.environment = daylight ? dayEnv : env;
    lights[0].intensity = lights[1].intensity = daylight ? 0 : 96;
    if (r.indoor) {
      lights[0].position.set(-3, 118.6, 20);
      lights[1].position.set(3, 118.6, 20);
      lights[0].color.set(0xffc379);
      lights[1].color.set(0xffdfa8);
      // Retarget the existing light pair. Adding/removing point lights here
      // would invalidate every outdoor standard-material program on exit.
      const down = T.MathUtils.smoothstep(17 - r.p.z, 0, 5);
      lights[0].position.lerp(stairTop, down);
      lights[1].position.lerp(stairBottom, down);
      lights[0].intensity = lights[1].intensity = 96 - down * 77;
    } else {
      lights[0].color.set(0x00e4ff);
      lights[1].color.set(0xff1758);
    }
    sea.material.uniforms.time.value = r.t;
    boards.material.color.setScalar(
      r.glitchUntil > r.t ? 2 + Math.sin(r.t * 74) * 1.8 : 1.45,
    );
  };
}
const offset = new V(32, 54, 18);
