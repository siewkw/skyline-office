import * as T from "three";
import { seat } from "../characters/path";
export const officeSeats = [],
  officeTargets = [];
export let seats = officeSeats,
  targets = officeTargets;
export function useSeats(floor) {
  seats = floor.seats;
  targets = floor.interactables;
}
const cube = new T.BoxGeometry(),
  invisible = new T.MeshBasicMaterial({ visible: false });
// Detached picking meshes never enter the render or batching traversal.
export function target(
  x,
  y,
  z,
  w,
  h,
  d,
  data = { screen: true },
  list = officeTargets,
) {
  const mesh = new T.Mesh(cube, invisible);
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  mesh.updateMatrixWorld();
  mesh.userData = data;
  list.push(mesh);
}
export function register(x, z, s, approach = z, height = 0.575) {
  const sofa = approach !== z;
  if (!sofa) seat(x, z);
  const id = (sofa ? "sofa" : "chair") + "-" + officeSeats.length;
  officeSeats.push({
    id,
    x,
    z,
    angle: s === 1 ? Math.PI : 0,
    approach,
    sofa,
    height,
  });
  target(x, 0.68, z, sofa ? 1.48 : 0.86, 1.35, sofa ? 1.32 : 0.88, {
    seatId: id,
  });
}
