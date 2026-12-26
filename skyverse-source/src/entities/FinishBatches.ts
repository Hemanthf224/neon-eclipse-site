import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Collapse constant-colour glTF primitives within each rigid node. Preserve
// PBR factors per vertex, and leave textured, transparent and coated parts intact.
export function combineFinishes(root: T.Group) {
  const sets = new Map<
    string,
    T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[]
  >();
  root.traverse((o) => {
    if (!(o instanceof T.Mesh) || !o.parent) return;
    const m = o.material;
    if (
      !m.isMeshStandardMaterial ||
      m.isMeshPhysicalMaterial ||
      m.transparent ||
      m.opacity !== 1 ||
      m.alphaTest ||
      m.vertexColors ||
      m.emissive.getHex() !== 0 ||
      Object.values(m).some((x) => x instanceof T.Texture)
    )
      return;
    const key = [
      o.parent.uuid,
      m.side,
      Object.keys(o.geometry.attributes).sort().join(","),
      !!o.geometry.index,
    ].join("/");
    if (!sets.has(key)) sets.set(key, []);
    sets.get(key)!.push(o);
  });
  for (const list of sets.values()) {
    if (list.length < 2) continue;
    const geo = mergeGeometries(
      list.map((o) => {
        o.updateMatrix();
        const g = o.geometry.clone().applyMatrix4(o.matrix),
          size = g.attributes.position.count;
        const color = new Float32Array(size * 3),
          mr = new Float32Array(size * 2);
        for (let i = 0; i < size; i++) {
          o.material.color.toArray(color, 3 * i);
          mr[2 * i] = o.material.roughness;
          mr[2 * i + 1] = o.material.metalness;
        }
        g.setAttribute("color", new T.BufferAttribute(color, 3));
        g.setAttribute("finishParams", new T.BufferAttribute(mr, 2));
        return g;
      }),
    );
    if (!geo) continue;
    const mat = new T.MeshStandardMaterial({
      side: list[0].material.side,
      vertexColors: true,
      metalness: 1,
      roughness: 1,
    });
    mat.onBeforeCompile = (s) => {
      s.vertexShader =
        "attribute vec2 finishParams;varying vec2 finishPair;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nfinishPair=finishParams;",
        );
      s.fragmentShader =
        "varying vec2 finishPair;\n" +
        s.fragmentShader
          .replace(
            "#include <roughnessmap_fragment>",
            "float roughnessFactor=finishPair.x;",
          )
          .replace(
            "#include <metalnessmap_fragment>",
            "float metalnessFactor=finishPair.y;",
          );
    };
    list[0].parent!.add(new T.Mesh(geo, mat));
    for (const o of list) o.removeFromParent();
  }
}
