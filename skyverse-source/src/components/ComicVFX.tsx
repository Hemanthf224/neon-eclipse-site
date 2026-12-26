import { state } from "../runtime";
import * as T from "three";
import {
  Run,
  add,
  part,
  basic,
  Batch,
  V,
  label,
  cyan,
  pi,
  group,
  pink,
} from "../runtime";
function burst(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const g = canvas.getContext("2d")!;
  g.translate(256, 96);
  g.beginPath();
  for (let i = 0; i < 28; i++) {
    const a = (i * Math.PI) / 14,
      r = i % 2 ? 0.68 : 1;
    g.lineTo(Math.cos(a) * r * 244, Math.sin(a) * r * 89);
  }
  g.closePath();
  g.lineWidth = 8;
  g.strokeStyle = "#110b27";
  g.stroke();
  g.fillStyle = "#ff2862";
  g.fill();
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "italic 1000 87px Arial";
  g.lineWidth = 13;
  g.strokeText(text, 0, 5, 402);
  g.fillStyle = "#fff381";
  g.fillText(text, 0, 5, 402);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
export function comicFX(r: Run) {
  const marks = [
    "WHOA!",
    "!",
    "POW!",
    "KRAK!",
    "KABOOM!",
    "ZIP!",
    "THWIP!",
    "SHIFT!",
    "WEAVER!",
    "YES!",
    "DODGE!",
    "BAM!",
    "BOOST!",
  ];
  const textures = new Map(marks.map((text) => [text, burst(text)]));
  for (const map of textures.values()) r.gl.initTexture(map);
  const pops = Array.from({ length: 20 }, () => {
    const tag = add(
      r.scene,
      new T.Sprite(
        new T.SpriteMaterial({
          transparent: true,
          depthWrite: false,
          rotation: -0.17,
        }),
      ),
    );
    const wave = add(
      r.scene,
      new T.Mesh(
        new T.TorusGeometry(1, 0.035, 6, 46),
        new T.MeshBasicMaterial({ transparent: true, depthWrite: false }),
      ),
    );
    wave.rotation.x = pi / 2;
    tag.visible = wave.visible = false;
    return { tag, wave, start: -99, ring: false };
  });
  // Warm the sprite and shockwave variants on the first scene pass.
  pops[0].tag.material.map = textures.get("SHIFT!")!;
  pops[0].start = -0.39;
  pops[0].ring = true;
  pops[0].wave.position.set(0, -18, 50);
  pops[0].tag.position.set(0, -18, 50);
  const sparks = new Batch(r.scene, 240);
  let cursor = 0;
  r.fx = (p, text, color = cyan, ring = false) => {
    const o = pops[cursor++ % pops.length];
    o.tag.position.copy(p).addScaledVector(r.forward, 2.6);
    o.tag.position.x += 1.15 * Math.cos(r.yaw);
    o.tag.position.z += 1.15 * Math.sin(r.yaw);
    o.tag.position.y += 1.7;
    o.wave.position.copy(p);
    o.wave.position.y += 0.1;
    o.tag.material.map = textures.get(text) ?? textures.get("BAM!")!;
    o.wave.material.color.set(color).multiplyScalar(4);
    o.ring = ring;
    o.start = r.t;
  };
  const halo = group(r.scene);
  for (let i = 0; i < 10; i++) {
    const a = (i * pi) / 5;
    part(
      halo,
      basic(pink, 5),
      0.68 * Math.cos(a),
      0.68 * Math.sin(a),
      0,
      0.045,
      0.29,
      0.035,
    ).rotation.z = a - pi / 2 + (i % 2 ? 0.39 : -0.39);
  }
  return () => {
    halo.visible = r.alert > r.t && !r.car;
    halo.position.copy(r.p);
    halo.position.y += 1;
    halo.quaternion.copy(r.camera.quaternion);
    for (const o of pops) {
      const t = r.t - o.start;
      o.tag.visible =
        r.p.distanceToSquared(o.wave.position) < 32 &&
        t < 0.72 &&
        state().visualMode !== "CINEMATIC_REALISM";
      o.wave.visible = t < 0.45 && o.ring;
      if (t >= 0.72) continue;
      const h = (1 - Math.exp(-t * 28)) * (1 + t * 0.25);
      o.tag.scale.set(2.2 * h, 0.83 * h, 1);
      o.tag.material.opacity = Math.min(1, 3 - t * 4);
      o.tag.position.y = o.wave.position.y + 1.7 + t * 1.5;
      o.wave.scale.setScalar(0.2 + t * 19);
      o.wave.material.opacity = Math.max(0, 1 - t * 2.3);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4,
          p = o.wave.position;
        sparks.put(
          p.x + Math.cos(a) * t * 5,
          p.y + t * (3 + (i % 6)) - t * t * 9,
          p.z + Math.sin(a) * t * 5,
          0.045,
          0.052,
          0.41,
          0xffcf39,
          pi / 2 - a,
          t,
          0,
          4,
        );
      }
    }
    sparks.finish();
  };
}
