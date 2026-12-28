import { seasonal } from "../scene/seasonal";
import * as T from "three";
import { scene } from "../scene/world";
import { people } from "./people";

// Keep the original hierarchy for poses and raycasting. Only the shared
// instances are visible to the camera. Props can swap geometry, so leave
// those on the regular render path.
const batches = [];
// Extra models share instances without joining the staff or picking lists.
const extras = [];
export function batchModel(model) {
  extras.push({ model });
}
const parts = new WeakMap();
function collect(actor) {
  const list = [];
  actor.model.traverse((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.userData.order ||
      mesh === actor.prop ||
      mesh.parent === actor.prop ||
      !mesh.material.isMeshStandardMaterial ||
      mesh.material.transparent ||
      mesh.material.emissive.getHex() !== 0
    )
      return;
    mesh.layers.set(1);
    let group = batches.find(
      (g) => g.geometry === mesh.geometry && g.cast === mesh.castShadow,
    );
    if (!group) {
      group = {
        geometry: mesh.geometry,
        cast: mesh.castShadow,
        material: mesh.material.clone(),
      };
      group.material.color.set(0xffffff);
      batches.push(group);
    }
    list.push({ mesh, group });
  });
  parts.set(actor, list);
  return list;
}

function grow(group) {
  const old = group.batch;
  const batch = new T.InstancedMesh(
    group.geometry,
    group.material,
    old ? old.instanceMatrix.count * 2 : 128,
  );
  batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
  batch.setColorAt(0, group.material.color);
  batch.count = 0;
  if (old) {
    batch.instanceMatrix.array.set(old.instanceMatrix.array);
    batch.instanceColor.array.set(old.instanceColor.array);
    batch.count = old.count;
    scene.remove(old);
    old.dispose();
  }
  batch.castShadow = group.cast;
  batch.frustumCulled = false;
  batch.userData.shared = true;
  scene.add(batch);
  group.batch = batch;
}

export function updateBatches(roster = people) {
  let shadowChanged = false;
  for (const g of batches) {
    if (!g.batch) continue;
    g.previous = g.batch.count;
    g.batch.count = 0;
    g.moved = false;
    g.recolored = false;
  }
  const count = roster.length + (roster === people ? extras.length : 0);
  for (let i = 0; i < count; i++) {
    const actor = i < roster.length ? roster[i] : extras[i - roster.length];
    if (!actor.model.visible) continue;
    actor.model.updateMatrixWorld();
    for (const { mesh, group } of parts.get(actor) ?? collect(actor)) {
      if (mesh.userData.santa) {
        mesh.visible = seasonal.christmas;
      }
      if (!mesh.visible || !mesh.parent.visible) continue;
      if (
        !group.batch ||
        group.batch.count === group.batch.instanceMatrix.count
      )
        grow(group);
      const batch = group.batch;
      const index = batch.count++;
      const transforms = batch.instanceMatrix.array;
      const matrix = mesh.matrixWorld.elements;
      for (let j = 0; j < 16; j++) {
        if (transforms[index * 16 + j] !== Math.fround(matrix[j])) {
          batch.setMatrixAt(index, mesh.matrixWorld);
          group.moved = true;
          break;
        }
      }
      const colors = batch.instanceColor.array;
      const color = mesh.material.color;
      if (
        colors[index * 3] !== Math.fround(color.r) ||
        colors[index * 3 + 1] !== Math.fround(color.g) ||
        colors[index * 3 + 2] !== Math.fround(color.b)
      ) {
        batch.setColorAt(index, color);
        group.recolored = true;
      }
    }
  }
  for (const g of batches) {
    if (!g.batch) continue;
    g.batch.visible = !!g.batch.count;
    if (g.moved) g.batch.instanceMatrix.needsUpdate = true;
    if (g.recolored) g.batch.instanceColor.needsUpdate = true;
    if (g.cast && (g.moved || g.previous !== g.batch.count))
      shadowChanged = true;
  }
  return shadowChanged;
}
