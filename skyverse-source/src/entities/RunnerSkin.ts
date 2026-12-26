import * as T from "three";
import { Run, add, group, basic, suits } from "../runtime";
import { cloth } from "../shaders/EnvironmentAndAtmosphere";

// Sections are in descending order: height, half width, half depth, forward offset.
// Intermediate rings share normals. Elbows and knees blend across the joint.
type Profile = [number, number, number, number?][];
export function runnerSkin(r: Run, parent: T.Group) {
  const bones: T.Bone[] = [];
  function joint(owner: T.Object3D, x = 0, y = 0) {
    const bone = add(owner, new T.Bone(), x, y);
    bones.push(bone);
    return bone;
  }
  const spine = joint(parent),
    helmet = joint(spine, 0, 0.804);
  const limbs = [-1, 1].map((k) => {
    const arm = joint(spine, k * 0.253, 0.468),
      leg = joint(spine, k * 0.108, -0.059);
    const fore = joint(arm, 0, -0.335),
      shin = joint(leg, 0, -0.424);
    return { arm, fore, leg, shin, k };
  });
  parent.updateMatrixWorld(true);
  const pts: number[] = [],
    uv: number[] = [],
    idx: number[] = [],
    skin: number[] = [],
    weights: number[] = [],
    panels: number[] = [];
  const n = 24;
  function shape(
    bone: T.Bone,
    profile: Profile,
    style: number,
    child?: T.Bone,
    offset = 0,
  ) {
    const start = pts.length / 3,
      origin = bone.getWorldPosition(new T.Vector3()),
      a = bones.indexOf(bone),
      b = child ? bones.indexOf(child) : a;
    const path = new T.CatmullRomCurve3(
      profile.map(([h, w, d]) => new T.Vector3(w, h, d)),
      false,
      "catmullrom",
      0.36,
    );
    const rows = (profile.length - 1) * 3;
    for (let i = 0; i <= rows; i++) {
      const t = i / rows,
        p = path.getPoint(t),
        q = t * (profile.length - 1),
        lo = Math.floor(q);
      const z = T.MathUtils.lerp(
        profile[lo][3] ?? 0,
        profile[Math.min(lo + 1, profile.length - 1)][3] ?? 0,
        q - lo,
      );
      const blend = child
        ? T.MathUtils.smoothstep(child.position.y - p.y, -0.083, 0.083)
        : 0;
      for (let j = 0; j < n; j++) {
        const angle = (j * 2 * Math.PI) / n,
          x = Math.sin(angle),
          front = Math.cos(angle);
        const lateral = style === 2 ? 0.019 * Math.sin(t * Math.PI * 2) : 0;
        pts.push(
          origin.x + offset + p.x * x + Math.sign(origin.x) * lateral,
          origin.y + p.y,
          origin.z + z + p.z * front,
        );
        uv.push(x * 0.43 + 0.5, t);
        panels.push(x, front, t, style);
        skin.push(a, b, 0, 0);
        weights.push(1 - blend, blend, 0, 0);
        if (i > 0) {
          const v = start + (i - 1) * n + j,
            w = start + (i - 1) * n + ((j + 1) % n);
          idx.push(v, v + n, w, w, v + n, w + n);
        }
      }
    }
  }
  shape(
    spine,
    [
      [0.677, 0.01, 0.01],
      [0.654, 0.088, 0.084],
      [0.573, 0.104, 0.103],
      [0.54, 0.196, 0.119],
      [0.49, 0.262, 0.138],
      [0.404, 0.255, 0.164, -0.012],
      [0.315, 0.225, 0.14],
      [0.215, 0.184, 0.119, 0.006],
      [0.117, 0.156, 0.111, 0.005],
      [0.041, 0.179, 0.125],
      [0, 0.195, 0.132],
      [-0.079, 0.192, 0.145, 0.014],
      [-0.139, 0.155, 0.111],
      [-0.176, 0.012, 0.012],
    ],
    0,
  );
  shape(
    helmet,
    [
      [0.178, 0.001, 0.001],
      [0.164, 0.066, 0.072],
      [0.121, 0.116, 0.123],
      [0.054, 0.133, 0.147],
      [0.002, 0.131, 0.148, -0.009],
      [-0.054, 0.115, 0.133, -0.026],
      [-0.122, 0.095, 0.109, -0.041],
      [-0.156, 0.058, 0.067, -0.069],
      [-0.166, 0.001, 0.001, -0.083],
    ],
    3,
  );
  for (const { arm, leg, fore, shin, k } of limbs) {
    shape(
      arm,
      [
        [0.089, 0.004, 0.006],
        [0.074, 0.063, 0.066],
        [0.017, 0.094, 0.1],
        [-0.06, 0.093, 0.096],
        [-0.121, 0.077, 0.081],
        [-0.2, 0.073, 0.08, -0.006],
        [-0.263, 0.061, 0.07],
        [-0.332, 0.058, 0.063],
        [-0.4, 0.067, 0.072],
        [-0.467, 0.062, 0.066],
        [-0.579, 0.043, 0.049],
        [-0.61, 0.041, 0.048],
        [-0.642, 0.045, 0.057],
        [-0.702, 0.044, 0.059],
        [-0.741, 0.027, 0.041],
        [-0.76, 0.001, 0.001],
      ],
      1,
      fore,
    );
    shape(
      leg,
      [
        [0.083, 0.008, 0.01],
        [0.036, 0.087, 0.104, 0.009],
        [-0.045, 0.101, 0.127, 0.017],
        [-0.142, 0.107, 0.128],
        [-0.223, 0.095, 0.111, -0.011],
        [-0.319, 0.076, 0.085],
        [-0.406, 0.07, 0.083, -0.008],
        [-0.466, 0.065, 0.076],
        [-0.545, 0.08, 0.097, 0.021],
        [-0.623, 0.069, 0.086, 0.023],
        [-0.721, 0.05, 0.065, 0.012],
        [-0.799, 0.052, 0.06],
        [-0.835, 0.065, 0.088, -0.01],
        [-0.878, 0.075, 0.142, -0.06],
        [-0.914, 0.076, 0.151, -0.069],
        [-0.934, 0.066, 0.137, -0.067],
        [-0.937, 0.003, 0.005, -0.067],
      ],
      2,
      shin,
    );
    // Sculpt the knuckles as part of the same draw, sharing the forearm bone.
    for (let f = 0; f < 4; f++) {
      const z = (f - 1.5) * 0.024;
      const h = -0.44 + 0.012 * Math.abs(f - 1);
      shape(
        fore,
        [
          [-0.35, 0.001, 0.001, z],
          [-0.376, 0.017, 0.015, z],
          [h + 0.014, 0.015, 0.012, z],
          [h, 0.004, 0.004, z],
        ],
        4,
        undefined,
        -k * 0.014,
      );
    }
    shape(
      fore,
      [
        [-0.27, 0.004, 0.005, -0.042],
        [-0.318, 0.022, 0.029, -0.054],
        [-0.36, 0.02, 0.021, -0.072],
        [-0.373, 0.002, 0.002, -0.071],
      ],
      4,
      undefined,
      -k * 0.029,
    );
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(skin, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  geo.setAttribute("panel", new T.Float32BufferAttribute(panels, 4));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = cloth(r),
    base = new T.Color(),
    trim = new T.Color(),
    ink = { value: 0 };
  mat.roughness = 0.83;
  mat.metalness = 0.24;
  mat.sheen = 0.66;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      weave: { value: base },
      signal: { value: trim },
      inkAmount: ink,
    });
    shader.vertexShader =
      "attribute vec4 panel;varying vec4 piece;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npiece=panel;",
      );
    shader.fragmentShader =
      "varying vec4 piece;uniform vec3 weave,signal;uniform float inkAmount;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
 float x=abs(piece.x),t=piece.z;
 float dark=0.,lit=0.,accent=0.;
 if(piece.w<.5){
 dark=max(step(.69,x),step(.68,t));
 float chevron=min(abs(t-.465+.19*x),abs(t-.47-.18*piece.x));
 accent=1.-smoothstep(.043,.055,chevron);
 lit=1.-smoothstep(.007,.013,chevron);
 lit=max(lit,step(.63,t)*step(t,.648)*step(.54,x));
 }else if(piece.w<1.5){
 dark=max(step(.545,t),step(.83,x));
 accent=step(.19,t)*step(t,.24)+step(.62,t)*step(t,.74);
 lit=step(.703,t)*step(t,.719)+step(.3,t)*step(t,.58)*step(.93,x);
 }else if(piece.w<2.5){
 dark=max(step(.52,t),step(.69,x));
 accent=step(.54,t)*step(t,.665)*(1.-step(.67,x));
 lit=step(.84,t)*step(t,.889)+step(.92,x)*step(.13,t)*step(t,.36);
 }else if(piece.w<3.5){
 dark=.86;accent=step(.86,x)*step(.27,t)*step(t,.6);
 lit=step(.967,x)*step(.3,t)*step(t,.5);
 float arc=abs(fract(4.*t+.26*x*x)-.5);
 lit+=.21*(1.-smoothstep(.012,.035,arc));
 }else dark=1.;
 float seam=(1.-smoothstep(.008,.023,abs(x-.75)))*step(piece.w,.5);
 vec3 panelColor=mix(weave,vec3(.012,.018,.04),dark*.92);
 diffuseColor.rgb=mix(panelColor,signal*.78,accent)*(1.-seam*.48);`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 vec3 edge=mix(vec3(.015,.42,.65),signal,smoothstep(-.18,.18,normal.x));
 vec3 grade=outgoingLight+diffuseColor.rgb*.24+edge*rim*.65;
 float shade=dot(normal,normalize(vec3(-.48,.73,.5)));
 vec3 cel=diffuseColor.rgb*(shade>.5?1.42:shade>-.1?.75:.27)+edge*smoothstep(.52,.68,rim);
 outgoingLight=mix(grade,cel,inkAmount)+signal*lit*1.65;
 #include <opaque_fragment>`,
        );
  };
  const model = new T.SkinnedMesh(geo, mat);
  parent.add(model);
  model.bind(new T.Skeleton(bones));
  model.frustumCulled = false;
  model.castShadow = true;
  const outline = new T.MeshBasicMaterial({
    color: 0x070918,
    side: T.BackSide,
  });
  outline.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\ntransformed+=normal*.008;",
    );
  };
  const shell = new T.SkinnedMesh(geo, outline);
  shell.bind(model.skeleton, model.bindMatrix);
  shell.frustumCulled = false;
  parent.add(shell);
  const emblem = group(spine, 0, 0.407, 0.154);
  for (const side of [-1, 1]) {
    const bar = add(
      emblem,
      new T.Mesh(new T.CapsuleGeometry(0.011, 0.178, 3, 8), basic(0xffffff)),
      side * 0.038,
      0,
      0,
    );
    bar.rotation.z = side * 0.62;
  }
  // Eight angular traces around an eclipse core, in a single indexed decal.
  const paths: T.Shape[] = [];
  for (const sign of [-1, 1]) {
    for (const i of [-2, -1, 1, 2]) {
      const y = i * 0.021,
        bend = i * 0.044,
        tip = i * 0.067;
      const x = sign * (Math.abs(i) === 1 ? 0.185 : 0.118);
      const trace = new T.Shape();
      trace.moveTo(sign * 0.018, y);
      trace.lineTo(x * 0.66, bend);
      trace.lineTo(x, tip * 0.62);
      trace.lineTo(x * 0.67, bend - Math.sign(i) * 0.021);
      trace.lineTo(sign * 0.018, y - Math.sign(i) * 0.019);
      trace.closePath();
      paths.push(trace);
    }
  }
  const core = new T.Shape();
  core.moveTo(0, 0.084);
  core.lineTo(0.044, 0.006);
  core.lineTo(0, -0.105);
  core.lineTo(-0.044, 0.006);
  core.closePath();
  paths.push(core);
  const symbol = new T.ShapeGeometry(paths),
    pos = symbol.getAttribute("position");
  for (let i = 0; i < pos.count; i++)
    pos.setZ(i, -1.18 * pos.getX(i) ** 2 - 1.47 * pos.getY(i) ** 2);
  const thread = basic(0x52ffca, 2.2);
  thread.side = T.DoubleSide;
  const crest = add(spine, new T.Mesh(symbol, thread), 0, 0.41, 0.167);
  const breast = add(spine, new T.Mesh(symbol, thread), 0, 0.41, -0.191);
  breast.rotation.y = Math.PI;
  const echoes = Array.from({ length: 5 }, (_, i) => {
    const ghost = new T.SkinnedMesh(
      geo,
      new T.MeshBasicMaterial({
        color: [0x24eaff, 0xff115e, 0xffac33][i % 3],
        transparent: true,
        opacity: 0.23 - 0.035 * i,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    const copies = bones.map(() => new T.Bone());
    ghost.bind(
      new T.Skeleton(copies, model.skeleton.boneInverses),
      model.bindMatrix,
    );
    ghost.visible = false;
    ghost.frustumCulled = false;
    r.scene.add(ghost);
    return ghost;
  });
  let next = 0,
    slot = 0;
  return {
    helmet,
    limbs,
    update(id: number, mode: string, sense: boolean, delay: number) {
      const colors = suits[id] ?? suits[0];
      base.set(colors[0]);
      trim.set(colors[1]);
      ink.value =
        mode === "CINEMATIC_REALISM" ? 0 : mode === "HYBRID_2099" ? 0.2 : 0.87;
      shell.visible = ink.value > 0;
      crest.visible = breast.visible = id === 4 || id === 0;
      thread.color.copy(trim).multiplyScalar(1.65);
      emblem.visible = !crest.visible;
      for (const bar of emblem.children)
        ((bar as T.Mesh).material as T.MeshBasicMaterial).color
          .copy(trim)
          .multiplyScalar(2);
      if (!sense) {
        for (const ghost of echoes) ghost.visible = false;
      } else if (r.t >= next) {
        next = r.t + delay;
        parent.updateWorldMatrix(true, true);
        const ghost = echoes[slot++ % 5];
        ghost.visible = true;
        bones.forEach((bone, i) =>
          ghost.skeleton.bones[i].matrixWorld.copy(bone.matrixWorld),
        );
      }
    },
  };
}
