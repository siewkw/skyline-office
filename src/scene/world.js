import * as T from "three";
import { obstacle } from "../characters/path";
export const scene = new T.Scene(),
  dark = 0x263747,
  white = 0xfffaf1,
  wood = 0xcb8756,
  blue = 0x187c86;
scene.background = new T.Color(0xbfe2f5);
scene.fog = new T.FogExp2(0xcceaff, 0.003);
const cube = new T.BoxGeometry(),
  materials = new Map();
export function box(x, y, z, w, h, d, c, parent = scene) {
  if (!materials.has(c))
    materials.set(
      c,
      c.isMaterial ? c : new T.MeshStandardMaterial({ color: c }),
    );
  const m = new T.Mesh(cube, materials.get(c));
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  parent.add(m);
  return m;
}
export function solid(x, y, z, w, h, d, c) {
  obstacle(x, z, w, d);
  return box(x, y, z, w, h, d, c);
}
export function table(x, z, w, d, c = white, h = 0.85) {
  solid(x, h, z, w, 0.11, d, c);
  for (let s of [-1, 1])
    box(x + s * (w / 2 - 0.17), h / 2, z, 0.09, h, d * 0.8, dark);
}
export function monitor(x, z) {
  box(x, 1, z, 0.08, 0.4, 0.1, dark);
  box(x, 1.39, z, 1.1, 0.66, 0.09, dark);
  box(x, 1.39, z + 0.05, 1, 0.56, 0.02, blue);
  box(x, 0.92, z + 0.46, 0.72, 0.04, 0.23, dark);
}
export const skyLight = new T.HemisphereLight(0xfffaff, 0xffe1d2, 1.46);
scene.add(skyLight);
export const sun = new T.DirectionalLight(0xffedd1, 2.55);
sun.position.set(-12, 22, -8);
scene.add(sun);
box(0, -0.31, 0, 34, 0.56, 22, dark);
for (let i = 0; i < 44; i++)
  box(
    0,
    -0.04,
    i / 2 - 10.75,
    34,
    0.08,
    0.496,
    [0xe1ab78, 0xeab681, 0xe8b07e, 0xedbd90, 0xe3aa74][i % 5],
  );
const glass = new T.MeshStandardMaterial({
  color: 0x72dbea,
  transparent: true,
  opacity: 0.17,
  depthWrite: false,
});
function wall(x, z, w, d, h = 3.1) {
  solid(x, h / 2, z, w, h, d, glass);
  for (let y of [0.08, h]) box(x, y, z, w + 0.03, 0.08, d + 0.03, dark);
  const n = Math.ceil(Math.max(w, d) / 2.6);
  for (let i = 0; i <= n; i++)
    box(
      x + (i / n - 0.5) * w,
      h / 2,
      z + (i / n - 0.5) * d,
      0.065,
      h,
      0.065,
      dark,
    );
}
wall(6, -11, 22, 0.08, 4);
wall(-11, -16, 12, 0.08, 4);
wall(-17, -13.5, 0.08, 5, 4);
wall(-5, -13.5, 0.08, 5, 4);
box(-11, -0.31, -13.5, 12, 0.56, 5, dark);
for (let i = 0; i < 10; i++)
  box(
    -11,
    -0.04,
    -15.75 + i * 0.5,
    12,
    0.08,
    0.496,
    [0xe1ab78, 0xeab681, 0xe8b07e, 0xedbd90, 0xe3aa74][i % 5],
  );
wall(-17, 0, 0.08, 22, 4);
wall(17, 0, 0.08, 22, 1);
wall(-9, 11, 16, 0.08, 0.6);
wall(9, 11, 16, 0.08, 0.6);
export const windowsMat = new T.MeshStandardMaterial({
    color: 0xc2dfeb,
    emissive: 0xffac46,
    emissiveIntensity: 0,
  }),
  clusters = windowsMat.clone();
for (let i = 0; i < 180; i++) {
  let x = ((i % 20) - 10) * 5,
    z = (Math.floor(i / 20) - 5) * 6;
  if (Math.abs(x) < 21 && z > -16) continue;
  if (z === -18 && x >= -19 && x <= -3) continue;
  let h = 4 + Math.random() * 22;
  box(x, h / 2 - 20, z, 4, h, 4, [0x89adc9, 0x7095b6, 0xa7c4d6][i % 3]);
  for (let j = 1; j < h; j += 1.4)
    box(x, j - 20, z, 4.04, 0.25, 4.04, windowsMat);
  if (i % 3)
    for (let k = 0; k < 4; k++)
      box(
        x + (i % 4) - 1.5,
        h - 21 - k * 1.4,
        z + 2.04,
        0.74,
        0.49,
        0.06,
        clusters,
      );
}
wall(-5, -7, 0.08, 8);
wall(-12, -3, 10, 0.08);
wall(6, -7.5, 0.08, 7);
wall(12.5, -4, 9, 0.08);
table(-11, -12, 5.4, 2, 0x864a32);
monitor(-11, -12.2);
table(11.5, -7, 6, 1.65);
box(11.5, 2, -10.86, 5, 2.4, 0.15, dark);
solid(0, 0.5, -10, 7, 1, 1.4, wood);
solid(4.5, 1.2, -10, 1.5, 2.4, 1.5, white);
table(1, -6.6, 3, 1.2);
export const desks = [];
for (let z of [0, 3.8])
  for (let i = 0; i < 5; i++) {
    let x = -14 + i * 2.5;
    // Leave clearance beside Ivy’s chair at (-3, 0).
    if (i === 4 && z === 0) table(x - 0.37, z, 1.72, 1.2);
    else table(x, z, 2.46, 1.2);
    monitor(x, z - 0.2);
    desks.push([x, z + 1]);
  }
solid(0, 0.55, 7, 5, 1.1, 1.2, white);
table(-3, -1, 2, 1);
monitor(-3, -1.2);
