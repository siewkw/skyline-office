import { register, target } from "./seats";
import * as T from "three";
import {
  scene,
  box,
  solid,
  table,
  desks,
  white,
  wood,
  dark,
  blue,
  sun,
} from "../scene/world";
const mint = 0x48d4bb,
  gold = 0xffac35,
  coral = 0xef6745;
function chair(x, z, s = 1) {
  register(x, z, s);
  box(x, 0.5, z, 0.72, 0.15, 0.65, dark);
  box(x, 0.28, z, 0.1, 0.48, 0.1, dark);
  box(x, 0.08, z, 0.7, 0.07, 0.09, dark);
  box(x, 0.96, z + 0.33 * s, 0.68, 0.88, 0.1, 0x405466);
  for (let k of [-1, 1]) box(x + k * 0.34, 0.72, z, 0.06, 0.12, 0.47, dark);
}
for (const [x, z] of [...desks, [-3, 0]]) {
  chair(x, z);
  for (let j = 0; j < 4; j++)
    box(
      x - 0.16,
      1.55 - j * 0.1,
      z - 1.14,
      0.27 + (j % 3) * 0.12,
      0.038,
      0.01,
      [mint, white, gold, mint][j],
    );
  box(
    x + (x === -4 && z === 1 ? -0.72 : 0.72),
    1,
    z - 0.8,
    0.19,
    0.21,
    0.19,
    gold,
  );
}
chair(-11, -13.5, -1);
target(-11, 0.9, -12, 5, 0.35, 1.7, { desk: true });
box(-11, 1.15, -13.85, 0.94, 1.45, 0.2, dark);
box(-11, 0.48, -11.16, 5, 0.72, 0.18, 0x663925);
box(-11, 0.78, -11.05, 5, 0.045, 0.04, gold);
for (const x of [-13, -9]) {
  box(x, 0.42, -12, 0.95, 0.8, 1.65, wood);
  for (let i = 0; i < 3; i++)
    box(x, 0.2 + i * 0.24, -11.15, 0.45, 0.05, 0.07, gold);
}
box(-9.3, 0.94, -12, 0.8, 0.06, 0.62, dark);
box(-9.3, 0.98, -12, 0.73, 0.03, 0.55, white);
box(-13, 1.25, -12, 0.08, 0.7, 0.08, gold);
box(-13, 1.61, -12, 0.76, 0.24, 0.52, white);
chair(-12.5, -10);
chair(-9.5, -10);
box(-11, 0.012, -6, 7, 0.02, 4.3, 0xe6d6b9);
solid(-11, 0.35, -7.5, 5, 0.64, 1.55, 0x193e4a);
for (const x of [-12.5, -11, -9.5]) register(x, -7.4, -1, -6.2, 0.82);
box(-11, 1, -8.12, 5, 0.93, 0.33, blue);
for (let x of [-12.5, -11, -9.5]) box(x, 0.7, -7.4, 1.46, 0.24, 1.12, blue);
for (let x of [-13.4, -8.6]) box(x, 0.86, -7.5, 0.36, 0.5, 1.54, 0x193e4a);
for (let x of [-12.6, -9.4]) box(x, 1.15, -7.8, 0.66, 0.66, 0.24, gold);
table(-11, -5, 3, 1.2, wood, 0.48);
box(-11, 0.58, -5, 0.7, 0.08, 0.5, dark);
for (let x of [9.5, 11.5, 13.5]) {
  chair(x, -5.75);
  chair(x, -8.25, -1);
  box(x, 0.93, -7, 0.7, 0.035, 0.5, wood);
}
box(11.5, 2, -10.75, 4.8, 2.2, 0.06, 0x174156);
for (let i = 0; i < 8; i++) {
  const h = [0.5, 0.7, 0.45, 0.9, 1.2, 0.85, 1.34, 1.63][i];
  box(10 + i * 0.43, 1.2 + h / 2, -10.7, 0.29, h, 0.04, i === 7 ? gold : mint);
}
box(-11, 0.012, -12, 9, 0.02, 5.8, 0x526d79);
box(11.5, 0.012, -7, 8, 0.02, 4.9, 0xb3bfb8);
solid(-16, 0.8, -7, 1, 1.6, 5, wood);
for (let i = 0; i < 18; i++)
  box(
    -16,
    1.88,
    -9 + i * 0.23,
    0.6,
    0.55,
    0.19,
    [dark, white, coral, mint][i % 4],
  );
box(0, 1.04, -10, 7.1, 0.12, 1.5, white);
box(-2, 1.62, -10, 1, 1.1, 0.85, dark);
box(-2, 1.5, -9.55, 0.74, 0.6, 0.08, 0x101920);
box(-2, 1.32, -9.43, 0.25, 0.26, 0.26, white);
box(4.5, 1.7, -9.2, 1.5, 0.04, 0.06, dark);
box(4, 1.1, -9.2, 0.06, 0.56, 0.1, dark);
for (let x of [0, 1, 2]) chair(x, -5.5);
for (let x of [-0.6, 0, 0.6]) box(x, 1.23, 7, 0.45, 0.25, 0.12, dark);
box(0, 1.13, 7, 5.25, 0.12, 1.3, wood);
for (let i = 0; i < 24; i++)
  box(-2.3 + i * 0.2, 0.54, 7.62, 0.11, 1, 0.05, wood);
box(0, 0.02, 9.6, 4, 0.03, 2.5, dark);
for (let [x, z] of [
  [-15, -5],
  [-6, -10],
  [7, -10],
  [15, -5],
  [16, 9],
  [-16, 8],
  [-3, 7],
  [3, 7],
  [5, -3],
  [-2, -3],
  [15, 1],
  [-16, 1],
]) {
  solid(x, 0.33, z, 0.72, 0.66, 0.72, white);
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4;
    const leaf = box(
      x + 0.32 * Math.sin(a),
      1.12 + (i % 3) * 0.19,
      z + 0.32 * Math.cos(a),
      0.32,
      1.23,
      0.15,
      [0x268265, 0x52ad64, 0x95bf54][i % 3],
    );
    leaf.userData.treePlanter = (x === 3 && z === 7) || (x === -6 && z === -10);
    leaf.rotation.order = "YXZ";
    leaf.rotation.y = a;
    leaf.rotation.x = 0.36 + (i % 3) * 0.19;
  }
}
box(9, 0.02, 2, 8, 0.03, 7, 0xe6d6b9);
for (let s of [-1, 1]) {
  const z = 2 + s * 2;
  solid(9, 0.32, z, 5, 0.58, 1.25, blue);
  for (const x of [7.5, 9, 10.5]) register(x, z, s, z - 1.2 * s, 0.745);
  box(9, 0.87, z + s * 0.57, 5, 0.8, 0.3, blue);
  for (let x of [7.5, 9, 10.5])
    box(x, 0.64, z, x === 9 ? 1.46 : 1.48, 0.21, 1, 0x39999c);
  box(9 + s * 1.7, 0.96, z + s * 0.22, 0.65, 0.66, 0.26, gold).rotation.z =
    0.18 * s;
}
table(9, 2, 3, 0.85, wood, 0.55);
box(9, 0.64, 2, 0.66, 0.06, 0.5, coral);
table(-10, 8.4, 4.6, 2.3, 0x1568ac);
box(-10, 1.1, 8.4, 0.05, 0.42, 2.35, white);
box(-10, 0.911, 8.4, 4.55, 0.01, 0.04, white);
for (let s of [-1, 1]) box(-10, 0.91, 8.4 + s * 1.1, 4.58, 0.01, 0.05, white);
for (let x of [-5.25, 14]) solid(x, 0.35, 5, 0.62, 0.7, 0.62, dark);
// Reception backdrop and screen bezels
solid(1, 1.5, 4.7, 3.8, 3, 0.15, wood);
for (const [x, z] of [
  [-14, -2.88],
  [-9.8, -2.88],
  [1, 4.86],
])
  box(x, 1.94, z, 3.56, 1.93, 0.14, dark);
for (const [x, z] of [
  [-14, -2.8],
  [-9.8, -2.8],
  [1, 4.94],
])
  target(x, 1.94, z, 3.56, 1.93, 0.16);
target(11.5, 2, -10.7, 5, 2.4, 0.16);
// Batch repeated geometry to keep draw calls low
const paint = new T.MeshStandardMaterial();
const casters = new Map(),
  details = new Map();
for (const mesh of [...scene.children]) {
  if (
    !mesh.isMesh ||
    mesh.isInstancedMesh ||
    mesh.geometry.type !== "BoxGeometry" ||
    mesh.material.transparent
  )
    continue;
  mesh.updateMatrix();
  const { x, y, z } = mesh.scale;
  const batches =
    mesh.position.y > 0.04 && Math.max(x * y, y * z, x * z) >= 0.35
      ? casters
      : details;
  const material =
    mesh.material.emissive?.getHex() === 0 && !mesh.material.map
      ? paint
      : mesh.material;
  if (!batches.has(material)) batches.set(material, []);
  batches.get(material).push(mesh);
  scene.remove(mesh);
}
export const planterBatches = [];
for (const batches of [casters, details])
  for (const [mat, list] of batches) {
    const batch = new T.InstancedMesh(new T.BoxGeometry(), mat, list.length);
    // Keep the two trees’ ordinary foliage at the tail of each instance buffer.
    const leaves = list.filter((m) => m.userData.treePlanter).length;
    if (leaves) {
      list.sort(
        (a, b) =>
          Number(!!a.userData.treePlanter) - Number(!!b.userData.treePlanter),
      );
      planterBatches.push({ batch, leaves });
    }
    list.forEach((m, i) => {
      batch.setMatrixAt(i, m.matrix);
      if (mat === paint) batch.setColorAt(i, m.material.color);
    });
    list.length = 0;
    batch.receiveShadow = true;
    batch.castShadow = batches === casters;
    scene.add(batch);
  }
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -22,
  right: 22,
  top: 22,
  bottom: -22,
  far: 65,
});
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.normalBias = 0.025;
export const ball = box(-10, 1, 8.4, 0.13, 0.13, 0.13, gold);
