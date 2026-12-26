import * as T from "three";
import { Run, suits } from "../runtime";

// The same mark appears on the sketch above the laptop, the tunnel wall and
// the campaign panel. It is drawn once per choice, never on an animation tick.
export function mural(r: Run) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 384;
  const c = canvas.getContext("2d")!;
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 4;
  map.colorSpace = T.SRGBColorSpace;
  const wall = new T.Mesh(
    new T.PlaneGeometry(6.35, 2.54),
    new T.MeshBasicMaterial({ map }),
  );
  wall.position.set(-28.1, 1.46, -47.07);
  wall.visible = false;
  r.scene.add(wall);
  let last = -2;
  const draw = (id: number) => {
    if (last === id) return;
    last = id;
    const ink =
      id < 0 ? "#7f8896" : "#" + suits[id][1].toString(16).padStart(6, "0");
    const grad = c.createLinearGradient(0, 0, 880, 365);
    grad.addColorStop(0, "#172e43");
    grad.addColorStop(1, "#482535");
    c.fillStyle = grad;
    c.fillRect(0, 0, 960, 384);
    c.fillStyle = "#0004";
    for (let row = 0; row < 18; row++)
      for (let j = -1; j < 14; j++)
        c.fillRect(j * 78 + (row % 2) * 39, row * 22, 76, 20);
    for (let i = 0; i < 40; i++) {
      const y = 255 + 76 * Math.sin(i * 37);
      c.fillStyle = "#090f1a";
      c.fillRect(i * 25, y, 23, 384 - y);
      c.fillStyle = i % 2 ? ink : "#efe0ba";
      for (let j = y + 9; j < 365; j += 15) c.fillRect(i * 25 + 8, j, 5, 6);
    }
    c.save();
    c.translate(15, -29);
    c.scale(2.04, 1.52);
    const line = new Path2D(
      "M44 146 L210 47 L160 212 L294 45 L231 212 L441 56 L382 143 L444 151 L224 221 L148 168 L45 204",
    );
    c.lineJoin = "round";
    c.lineCap = "round";
    for (const [width, color] of [
      [34, "#090e19"],
      [22, ink],
      [4, "#ffecd3"],
    ] as const) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(line);
    }
    c.restore();
    c.fillStyle = "#ffedd9";
    c.font = "bold 20px monospace";
    c.fillText("TUNNEL 06    /    I. VALE", 36, 38);
    if (id >= 0) {
      c.strokeStyle = ink;
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(93, 300);
      c.quadraticCurveTo(302, 376, 793, 187);
      c.stroke();
    }
    map.needsUpdate = true;
  };
  return {
    update(stage: number, step: number, suit: number) {
      wall.visible =
        !r.indoor &&
        stage >= 2 &&
        stage < 14 &&
        wall.position.distanceToSquared(r.p) < 75 ** 2;
      if (wall.visible) draw(stage === 2 && step < 3 ? -1 : suit);
    },
    panel() {
      draw(-1);
      return (
        '<img style="width:100%;max-height:24vh;object-fit:contain" alt="Ishan’s silver tunnel sketch" src="' +
        canvas.toDataURL("image/jpeg", 0.9) +
        '">'
      );
    },
    dispose() {
      wall.removeFromParent();
      map.dispose();
      wall.geometry.dispose();
      wall.material.dispose();
    },
  };
}
