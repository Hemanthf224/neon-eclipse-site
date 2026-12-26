import { combineFinishes } from "./FinishBatches";
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { Car } from "../runtime";
// Keep the vehicle rigs for suspension and wheel transforms. Render identical
// pieces across the fleet with one instanced draw for each geometry/material.
export function fleetBatches(scene: T.Scene, cars: Car[]) {
  const batches = new Map<
    string,
    { mesh: T.InstancedMesh; sources: { car: Car; m: T.Mesh }[] }
  >();
  for (const car of cars) {
    car.root.traverse((o) => {
      if (!(o instanceof T.Mesh) || o.material.transparent) return;
      const id = o.geometry.uuid + o.material.uuid;
      let b = batches.get(id);
      if (!b) {
        const mesh = new T.InstancedMesh(
          o.geometry,
          o.material,
          32 * cars.length,
        );
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        mesh.frustumCulled = false;
        scene.add(mesh);
        b = { mesh, sources: [] };
        batches.set(id, b);
      }
      o.visible = false;
      b.sources.push({ car, m: o });
    });
  }
  const loader = new GLTFLoader();
  for (const bike of [false, true]) {
    const url = bike
      ? new URL("../art/sport-motorcycle.glb", import.meta.url).href
      : new URL("../art/v12-grand-coupe.glb", import.meta.url).href;
    loader.load(url, (g) => {
      combineFinishes(g.scene);
      const bounds = new T.Box3().setFromObject(g.scene),
        center = bounds.getCenter(new T.Vector3());
      const scale = (bike ? 2.42 : 4.55) / (bounds.max.z - bounds.min.z);
      g.scene.scale.setScalar(scale);
      g.scene.rotation.y = Math.PI;
      g.scene.position.set(
        center.x * scale,
        -0.72 - bounds.min.y * scale,
        center.z * scale,
      );
      g.scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.castShadow = true;
          if (o.material.emissiveMap) o.material.emissiveIntensity = 2;
        }
      });
      for (const c of cars)
        if (c.kind === (bike ? "BIKE" : "COUPE")) {
          const model = g.scene.clone();
          model.visible = false;
          if (!bike) {
            const paints = [0x304254, 0x99382e, 0x41595d, 0x535457, 0x777572];
            const finish = paints[cars.indexOf(c) % paints.length];
            model.traverse((o) => {
              if (o instanceof T.Mesh && o.material.name === "Paint_Black") {
                o.material = o.material.clone();
                o.material.color.set(finish);
              }
            });
          }
          model.rotation.set(0, Math.PI, 0);
          model.userData.axles = [];
          model.traverse((part) => {
            if (part.name.startsWith("Wheel")) model.userData.axles.push(part);
          });
          model.updateMatrixWorld = function (force) {
            if (this.visible)
              T.Object3D.prototype.updateMatrixWorld.call(this, force);
          };
          c.root.add(model);
          c.root.userData.detail = model;
        }
    });
  }
  return (camera: T.Camera) => {
    for (const c of cars) {
      const model = c.root.userData.detail;
      if (model) {
        model.visible =
          c.root.visible &&
          c.root.position.distanceToSquared(camera.position) < 27 ** 2;
        model.rotation.set(0, Math.PI, c.root.children[0].rotation.z);
        for (const wheel of model.userData.axles) {
          wheel.rotation.order = "YXZ";
          wheel.rotation.x = c.root.userData.travel / 0.35;
          if (wheel.name.startsWith("Wheel_F"))
            wheel.rotation.y = -c.steer * 0.31;
        }
      }
    }
    for (const c of cars)
      if (c.root.visible) {
        c.root.updateMatrixWorld(true);
      }
    for (const { mesh, sources } of batches.values()) {
      let n = 0;
      for (const { car, m } of sources)
        if (
          car.root.visible &&
          m.parent?.visible &&
          (!car.root.userData.detail?.visible || m.parent.userData.rider)
        )
          mesh.setMatrixAt(n++, m.matrixWorld);
      mesh.count = n;
      mesh.visible = n > 0;
      if (n) {
        mesh.instanceMatrix.clearUpdateRanges();
        mesh.instanceMatrix.addUpdateRange(0, 16 * n);
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
  };
}
