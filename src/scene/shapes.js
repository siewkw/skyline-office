import * as T from "three";
import { scene } from "./world";
export function group(x, y, z, parent = scene) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
export const sphere = new T.SphereGeometry(1, 10, 7),
  cylinder = new T.CylinderGeometry(1, 1, 1, 16);
const paints = new Map();
export function shape(parent, color, x, y, z, w, h, d, geometry = sphere) {
  if (!paints.has(color))
    paints.set(
      color,
      color.isMaterial ? color : new T.MeshStandardMaterial({ color }),
    );
  const mesh = new T.Mesh(geometry, paints.get(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  parent.add(mesh);
  return mesh;
}
export const disc = (parent, color, x, y, z, r, h) =>
  shape(parent, color, x, y, z, r, h, r, cylinder);
