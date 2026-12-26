import * as T from "three";
import type R from "@dimforge/rapier3d-compat";
import { SoundEngine } from "./audio/SoundEngine";
import {
  useGameStore as store,
  type District,
  type Vehicle,
} from "./store/gameStore";
export const state = store.getState,
  V = T.Vector3,
  pi = Math.PI,
  clamp = T.MathUtils.clamp,
  damp = T.MathUtils.damp;
export type Vec = T.Vector3;
export const zero = new V(),
  up = new V(0, 1, 0),
  cyan = 0x15faff,
  pink = 0xff215d,
  gold = 0xffb52a,
  black = 0x0a0b21;
export const district = (x: number, z: number): District =>
  x < -447
    ? "BROOKLYN"
    : x > 134
      ? "HARBOR"
      : z < -78
        ? "APEX"
        : x < -54
          ? "OLD_QUARTER"
          : "DOWNTOWN";
export const suits = [
  [0x131c31, 0xffa34d],
  [0x19152b, 0xff6a36],
  [0x252039, 0xefffff],
  [0xe03137, 0x009bff],
  [0x201136, 0x3bffcd],
];
export const unit = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 16, 12),
  cylinder = new T.CylinderGeometry(0.84, 1, 1, 12);
export function add<G extends T.Object3D>(
  parent: T.Object3D,
  o: G,
  x = 0,
  y = 0,
  z = 0,
) {
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  return add(parent, new T.Group(), x, y, z);
}
export function basic(hex: number, k = 1) {
  return new T.MeshBasicMaterial({
    color: new T.Color(hex).multiplyScalar(k),
    toneMapped: false,
  });
}
export function part(
  parent: T.Object3D,
  material: T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  geo: T.BufferGeometry = unit,
) {
  const m = add(parent, new T.Mesh(geo, material), x, y, z);
  m.scale.set(w, h, d);
  return m;
}
export function fixed(
  r: Run,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rot = 0,
) {
  const desc = r.R.ColliderDesc.cuboid(w / 2, h / 2, d / 2)
    .setTranslation(x, y, z)
    .setFriction(0.45);
  if (rot)
    desc.setRotation(new T.Quaternion().setFromAxisAngle(new V(1, 0, 0), rot));
  return r.world.createCollider(desc);
}
export class Batch {
  mesh: T.InstancedMesh;
  o = new T.Object3D();
  c = new T.Color();
  n = 0;
  constructor(
    parent: T.Object3D,
    limit: number,
    geo: T.BufferGeometry = unit,
    mat: T.Material = basic(0xffffff),
  ) {
    this.mesh = add(parent, new T.InstancedMesh(geo, mat, limit));
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }
  put(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col = 0xffffff,
    ry = 0,
    rx = 0,
    rz = 0,
    k = 1,
  ) {
    const o = this.o;
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.set(rx, ry, rz, "YXZ");
    o.updateMatrix();
    this.mesh.setMatrixAt(this.n, o.matrix);
    this.mesh.setColorAt(this.n++, this.c.set(col).multiplyScalar(k));
  }
  // Partition static geometry once. Each render pass (including reflections)
  // uses its own frustum. No per-frame instance copies or distance cuts.
  sealCity() {
    const src = this.mesh,
      parent = src.parent!;
    const tiles = new Map<number, number[]>();
    const m = new T.Matrix4(),
      c = new T.Color();
    for (let i = 0; i < this.n; i++) {
      src.getMatrixAt(i, m);
      const key =
        Math.floor(m.elements[14] / 220) * 16 +
        Math.floor(m.elements[12] / 335);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key)!.push(i);
    }
    for (const indices of tiles.values()) {
      const mesh = new T.InstancedMesh(
        src.geometry,
        src.material,
        indices.length,
      );
      mesh.renderOrder = src.renderOrder;
      mesh.castShadow = src.castShadow;
      mesh.receiveShadow = src.receiveShadow;
      indices.forEach((i, j) => {
        src.getMatrixAt(i, m);
        src.getColorAt(i, c);
        mesh.setMatrixAt(j, m);
        mesh.setColorAt(j, c);
      });
      mesh.matrixAutoUpdate = false;
      mesh.computeBoundingSphere();
      parent.add(mesh);
    }
    parent.remove(src);
    src.dispose();
  }
  finish() {
    const b = this.mesh;
    // An empty stream also invalidates the previous visibility pages.
    if (!this.n) b.instanceMatrix.needsUpdate = true;
    b.count = this.n;
    if (this.n) {
      b.instanceMatrix.clearUpdateRanges();
      b.instanceMatrix.addUpdateRange(0, this.n * 16);
      b.instanceMatrix.needsUpdate = true;
      if (b.instanceColor) {
        b.instanceColor.clearUpdateRanges();
        b.instanceColor.addUpdateRange(0, this.n * 3);
        b.instanceColor.needsUpdate = true;
      }
    }
    this.n = 0;
  }
}
export type Car = {
  kind: Vehicle;
  body: R.RigidBody;
  root: T.Group;
  yaw: number;
  v: number;
  side: number;
  auto: boolean;
  axis: number;
  lane: number;
  dir: number;
  steer: number;
  air: number;
  blocked: number;
};
export type Drone = {
  pos: Vec;
  hp: number;
  stun: number;
  aggro: boolean;
  fire: number;
  home: Vec;
  dead: number;
};
export class Run {
  R: typeof R;
  world: R.World;
  scene: T.Scene;
  camera: T.PerspectiveCamera;
  sound = new SoundEngine();
  keys = new Set<string>();
  press = new Set<string>();
  playing = true;
  indoor = true;
  lockedUI = false;
  racing = false;
  paused = false;
  tetherMoving = false;
  campusDrive = false;
  passenger = false;
  stamina = 1;
  sprinting = false;
  runLock = false;
  tired = false;
  stepAt = 0;
  byName = "";
  byPos = new V();
  storyTarget: T.Vector3 | null = null;
  storyChapter = 0;
  ownsCoupe = false;
  ropeSpan = 0;
  reduced = false;
  sensitivity = 1;
  camClose = false;
  lastCombat = -10;
  hydrants: { pos: T.Vector3; body: R.RigidBody; broken: boolean }[] = [];
  ram = 10;
  overrideUntil = 0;
  brakeUntil = 0;
  glitchUntil = 0;
  beacon = 0;
  gl!: T.WebGLRenderer;
  heldCar: Car | null = null;
  t = 0;
  yaw = 0;
  pitch = 0.13;
  photoYaw = 0;
  photoPitch = 0.2;
  zoom = 8;
  p = new V(0, 1, 52);
  vel = new V();
  forward = new V(0, 0, -1);
  aim = new V();
  anchor = new V();
  grip = new V();
  lead = 1;
  latchedAt = -1;
  releasedAt = -10;
  arcChain = 0;
  flowUntil = -1;
  releaseBonusUntil = -1;
  landedAt = -10;
  anchorValid = false;
  anchorType = "";
  reticle = new V();
  body!: R.RigidBody;
  car: Car | null = null;
  cars: Car[] = [];
  near: Car | null = null;
  drones: Drone[] = [];
  bots: Vec[] = [];
  rings: Vec[] = [];
  gates: Vec[] = [];
  targets: Vec[] = [];
  vents: Vec[] = [];
  tip = "";
  until = 0;
  alert = 0;
  horn = -10;
  blast = -10;
  cheer = -10;
  hitstop = 0;
  slow = 0;
  shake = 0;
  hp = 100;
  transform = -10;
  status = "";
  activeIndex = 0;
  timer = 0;
  top = 0;
  drift = 0;
  airtime = 0;
  dronesDown = 0;
  photoFrame = false;
  fps = 0;
  wall = false;
  wallSide = 0;
  wallSince = 0;
  wallKick = -10;
  trickAt = -10;
  trickLength = 0.61;
  trick = "";
  trickDir = 0;
  trickUntil = -10;
  trickChain = 0;
  perch = false;
  ground = false;
  diving = false;
  zip = false;
  charge = 0;
  pose = "";
  distance = 0;
  ray: R.Ray;
  fx!: (p: Vec, text: string, color?: number, ring?: boolean) => void;
  attack!: (kind: string) => void;
  eject!: () => void;
  detach!: () => void;
  reset!: () => void;
  teleport!: (p: Vec) => void;
  constructor(
    rapier: typeof R,
    world: R.World,
    s: T.Scene,
    c: T.PerspectiveCamera,
  ) {
    this.R = rapier;
    this.world = world;
    this.scene = s;
    this.camera = c;
    this.ray = new rapier.Ray(zero, up);
  }
  down = (k: string) => this.keys.has(k);
  tap = (k: string) => this.press.has(k);
  tell = (text: string, d = 2) => {
    this.tip = text;
    this.until = this.t + d;
  };
  cast(
    origin: Vec,
    dir: Vec,
    len: number,
    ignore?: R.RigidBody,
    onlyFixed = true,
  ) {
    this.ray.origin = origin;
    this.ray.dir = dir;
    return this.world.castRay(
      this.ray,
      len,
      true,
      onlyFixed ? this.R.QueryFilterFlags.ONLY_FIXED : undefined,
      undefined,
      undefined,
      ignore,
    );
  }
}
export function label(
  text: string,
  fg = "#7fffff",
  bg = "#121026",
  w = 512,
  h = 104,
) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const a = c.getContext("2d")!;
  a.fillStyle = bg;
  a.fillRect(0, 0, w, h);
  a.font = "italic 1000 " + h * 0.76 + "px Arial";
  a.textAlign = "center";
  a.textBaseline = "middle";
  a.fillStyle = fg;
  a.fillText(text, w / 2, h * 0.53, w * 0.94);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
