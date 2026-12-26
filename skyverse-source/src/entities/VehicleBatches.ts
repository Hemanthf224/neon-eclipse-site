import { courierVan } from "./CourierVan";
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
  const van = courierVan();
  for (const c of cars) {
    if (c.kind === "HAULER") {
      const model = van.clone();
      model.userData.axles = model.children.slice(1);
      c.root.add(model);
      c.root.userData.detail = model;
    }
    // Hidden chassis own dozens of legacy attachments. Do not walk those
    // matrices when the chassis is outside both the view and shadow range.
    c.root.updateMatrixWorld = function (force) {
      if (this.visible)
        T.Object3D.prototype.updateMatrixWorld.call(this, force);
    };
  }
  const loader = new GLTFLoader();
  for (const kind of ["touring", "sport", "motorcycle"]) {
    const bike = kind === "motorcycle",
      sport = kind === "sport";
    const url = bike
      ? new URL("../art/sport-motorcycle.glb", import.meta.url).href
      : sport
        ? new URL("../art/hypercar.glb", import.meta.url).href
        : new URL("../art/v12-grand-coupe.glb", import.meta.url).href;
    loader.load(url, (g) => {
      g.scene.traverse((o) => {
        if (!(o instanceof T.Mesh)) return;
        const m = o.material;
        if (m.name === "Glass") {
          m.roughness = 0.125;
          m.metalness = 0.31;
          m.envMapIntensity = 1.33;
        }
        if (m.name === "LED_Red") m.emissive.setRGB(1.4, 0.027, 0.012);
        if (m.name === "Glass") {
          m.onBeforeCompile = (
            shader: T.WebGLProgramParametersWithUniforms,
          ) => {
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <opaque_fragment>",
              `
            vec3 ray=reflect(-normalize(vViewPosition),normal);
            float band=smoothstep(.0,.07,ray.y+.33);
            float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
            outgoingLight+=(.14+.64*edge)*band*vec3(.17,.245,.31);
            #include <opaque_fragment>`,
            );
          };
        }
        if (m.name === "Tyre" || m.name === "Tread_Sport") {
          m.roughness = 0.89;
          m.metalness = 0.01;
        }
      });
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
        if (
          bike
            ? c.kind === "BIKE"
            : sport
              ? c.kind === "INTERCEPTOR" || c.root.userData.sport
              : c.kind === "COUPE" && !c.root.userData.sport
        ) {
          const model = g.scene.clone();
          model.visible = false;
          if (!bike) {
            const rear = new T.MeshStandardMaterial({
              color: 0x991606,
              emissive: new T.Color(1.4, 0.018, 0.005),
            });
            model.userData.tail = rear;
            const paints = [
              0x143755, 0x811a1b, 0x213937, 0x191c25, 0xc3c6ca, 0xe0d8bc,
              0x493642, 0x486074, 0x515656,
            ];
            const finish = paints[cars.indexOf(c) % paints.length];
            model.traverse((o) => {
              if (o instanceof T.Mesh && o.material.name === "LED_Red")
                o.material = rear;
              if (
                o instanceof T.Mesh &&
                /Paint_(Steel_Blue|Lava)/.test(o.material.name)
              ) {
                o.material = o.material.clone();
                o.material.color.set(finish);
                o.material.roughness = 0.225;
                o.material.clearcoat = 0.93;
                o.material.envMapIntensity = 1.32;
                o.material.clearcoatRoughness = 0.15;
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
          c.root.position.distanceToSquared(camera.position) <
            (c.kind === "HAULER" ? 135 : model.visible ? 46 : 42) ** 2;
        if (!model.visible) continue;
        if (model.userData.tail) {
          const stopping =
            Math.abs(c.v) < 0.45 ||
            Math.abs(c.v) + 0.041 < (model.userData.lastSpeed ?? 0);
          model.userData.lastSpeed = Math.abs(c.v);
          model.userData.tail.emissiveIntensity = stopping ? 4.7 : 0.74;
        }
        model.rotation.set(0, Math.PI, c.root.children[0].rotation.z);
        for (const wheel of model.userData.axles) {
          wheel.rotation.order = "YXZ";
          wheel.rotation.x = c.root.userData.travel / 0.35;
          if (wheel.name.startsWith("Wheel_F"))
            wheel.rotation.y = -c.steer * 0.31;
        }
      }
    }
    // The frame's shared matrix pass will update the detailed glTF once.
    // Only prepare source transforms here for cars using the batch path.
    for (const c of cars)
      if (
        c.root.visible &&
        (!c.root.userData.detail?.visible || c.kind === "BIKE")
      )
        c.root.updateMatrixWorld(true);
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
