import * as T from "three";
import type { Batch } from "../runtime";

// Consecutive instances belong to the same shop, escape or roof. Partition
// only when the stream changes. The reflected camera is the main view
// mirrored about the road, so test both boxes before excluding a page.
export function viewPages(batch: Batch) {
  const mesh = batch.mesh,
    matrix = new T.Matrix4(),
    view = new T.Frustum();
  const pages: {
    start: number;
    end: number;
    box: T.Box3;
    reflection: T.Box3;
    on: boolean;
  }[] = [];
  let version = -1,
    matrices = new Float32Array(),
    colors = new Float32Array();

  const geo = mesh.geometry;
  if (!geo.boundingBox) geo.computeBoundingBox();
  const extent = geo.boundingBox!.getSize(new T.Vector3()).multiplyScalar(0.5);
  const center = geo.boundingBox!.getCenter(new T.Vector3());
  // All instanced geometry here is centred. Project half-extents using
  // the absolute instance axes rather than transforming eight corners.
  const tmp = new T.Box3();
  return (camera: T.Camera) => {
    if (!mesh.instanceColor) return;
    let changed = version !== mesh.instanceMatrix.version;
    if (changed) {
      const n = mesh.count;
      pages.length = 0;
      if (matrices.length < n * 16) {
        matrices = new Float32Array(n * 20);
        colors = new Float32Array(n * 4);
      }
      matrices.set(mesh.instanceMatrix.array.subarray(0, n * 16));
      colors.set(mesh.instanceColor.array.subarray(0, n * 3));
      for (let start = 0; start < n; start += 32) {
        const end = Math.min(start + 32, n),
          box = new T.Box3();
        for (let i = start; i < end; i++) {
          const k = i * 16;
          if (center.lengthSq() > 1e-10) {
            box.union(
              tmp
                .copy(geo.boundingBox!)
                .applyMatrix4(matrix.fromArray(matrices, k)),
            );
            continue;
          }
          const x = matrices[k + 12],
            y = matrices[k + 13],
            z = matrices[k + 14];
          const w =
            Math.abs(matrices[k]) * extent.x +
            Math.abs(matrices[k + 4]) * extent.y +
            Math.abs(matrices[k + 8]) * extent.z;
          const h =
            Math.abs(matrices[k + 1]) * extent.x +
            Math.abs(matrices[k + 5]) * extent.y +
            Math.abs(matrices[k + 9]) * extent.z;
          const d =
            Math.abs(matrices[k + 2]) * extent.x +
            Math.abs(matrices[k + 6]) * extent.y +
            Math.abs(matrices[k + 10]) * extent.z;
          box.min.set(
            Math.min(box.min.x, x - w),
            Math.min(box.min.y, y - h),
            Math.min(box.min.z, z - d),
          );
          box.max.set(
            Math.max(box.max.x, x + w),
            Math.max(box.max.y, y + h),
            Math.max(box.max.z, z + d),
          );
        }
        const reflection = box.clone();
        reflection.min.y = -box.max.y;
        reflection.max.y = -box.min.y;
        pages.push({ start, end, box, reflection, on: true });
      }
    }
    view.setFromProjectionMatrix(
      matrix.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    for (const page of pages) {
      const on =
        view.intersectsBox(page.box) || view.intersectsBox(page.reflection);
      if (page.on !== on) changed = true;
      page.on = on;
    }
    if (!changed) return;
    let count = 0;
    for (const { on, start, end } of pages)
      if (on) {
        mesh.instanceMatrix.array.set(
          matrices.subarray(start * 16, end * 16),
          count * 16,
        );
        mesh.instanceColor.array.set(
          colors.subarray(start * 3, end * 3),
          count * 3,
        );
        count += end - start;
      }
    mesh.count = count;
    for (const attr of [mesh.instanceMatrix, mesh.instanceColor]) {
      attr.clearUpdateRanges();
      if (count) {
        attr.addUpdateRange(0, count * attr.itemSize);
        attr.needsUpdate = true;
      }
    }
    version = mesh.instanceMatrix.version;
  };
}
