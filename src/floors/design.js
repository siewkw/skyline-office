import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { box } from "../scene/world";
import { target } from "../furniture/seats";

export const brass = 0xeab45b,
  walnut = 0x703e2d,
  pine = 0x15564a,
  cream = 0xfff1cf,
  red = 0xcb3342;
export const glass = new T.MeshStandardMaterial({
  color: 0x93ebff,
  transparent: true,
  opacity: 0.22,
  depthWrite: false,
});
export const glow = new T.MeshBasicMaterial({ color: 0xffed9a });

// Bake local transforms and paint into one vertex-coloured surface per finish.
export function bake(parent) {
  const sets = new Map();
  for (const m of [...parent.children]) {
    if (!m.isMesh || m.isInstancedMesh || m.material.map) continue;
    const key =
      m.material.isMeshBasicMaterial || m.material.transparent
        ? m.material
        : null;
    if (!sets.has(key)) sets.set(key, []);
    m.updateMatrix();
    const geo = m.geometry.index
      ? m.geometry.toNonIndexed()
      : m.geometry.clone();
    geo.applyMatrix4(m.matrix);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      m.material.color.toArray(colors, i);
    if (!geo.attributes.color)
      geo.setAttribute("color", new T.BufferAttribute(colors, 3));
    sets.get(key).push(geo);
    parent.remove(m);
  }
  for (const [finish, parts] of sets) {
    const mesh = new T.Mesh(
      mergeGeometries(parts),
      finish ?? new T.MeshStandardMaterial({ vertexColors: true }),
    );
    mesh.receiveShadow = !finish;
    parent.add(mesh);
  }
}
export function sign(parent, x, y, z, w, h, paint, yaw = 0.32) {
  if (typeof document === "undefined") return;
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = Math.round((1536 * h) / w);
  const c = canvas.getContext("2d");
  c.fillStyle = "#103c36";
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.strokeStyle = "#edbf77";
  c.lineWidth = 9;
  c.strokeRect(15, 15, 1506, canvas.height - 30);
  c.fillStyle = "#fff6dd";
  c.textAlign = "center";
  c.textBaseline = "middle";
  paint(c, canvas.height);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map }),
  );
  mesh.position.set(x, y, z);
  mesh.rotation.set(-0.45, yaw, 0, "YXZ");
  parent.add(mesh);
}
export function doorway(floor, destination) {
  const portal = {
    x: 0,
    z: 10.35,
    radius: 0.72,
    exitRadius: 1.75,
    ...destination,
  };
  floor.portals.push(portal);
  target(0, 1.2, 10.6, 2, 2.4, 0.45, { portal }, floor.interactables);
}
export function stairs(floor, x, z, to, label) {
  const group = new T.Group();
  floor.group.add(group);
  const block = (...args) => box(...args, group);
  for (let i = 0; i < 10; i++) {
    const h = 0.21 * (i + 1),
      v = z - 0.65 - i * 0.32;
    block(x, h / 2, v, 2.4, h, 0.32, walnut);
    block(x, h, v, 2.45, 0.07, 0.33, 0xe1a46b);
    block(x, h - 0.06, v + 0.165, 2.3, 0.035, 0.02, glow);
  }
  for (const side of [-1, 1]) {
    const u = x + side * 1.19;
    // A short rail on each side keeps through traffic out of the trigger.
    floor.obstacles.push([u, z, 0.1, 1.35]);
    block(u, 0.54, z, 0.08, 1.08, 1.35, glass);
    block(u, 1.09, z, 0.1, 0.08, 1.38, brass);
    block(u, 0.55, z + 0.64, 0.09, 1.1, 0.09, brass);
    for (const i of [0, 3, 6, 9])
      block(u, 0.73 + 0.21 * i, z - 0.65 - i * 0.32, 0.065, 1, 0.065, brass);
    for (const [y, h, color] of [
      [1.65, 0.78, glass],
      [2.1, 0.08, brass],
    ])
      block(u, y, z - 2.09, 0.09, h, 3.76, color).rotation.x = 0.58;
  }
  sign(group, x, 3.22, z - 3.35, 3.65, 0.91, (c, h) => {
    c.font = "bold 185px system-ui";
    c.fillText(label, 768, h / 2, 1420);
  });
  bake(group);
  floor.obstacles.push([x, z - 2.09, 2.46, 3.2]);
  const portal = { x, z, to, label, radius: 0.62, exitRadius: 1.65 };
  floor.portals.push(portal);
  target(x, 1.2, z - 2.09, 2.55, 2.5, 3.25, { portal }, floor.interactables);
  target(x, 3.22, z - 3.35, 3.65, 1, 1.25, { portal }, floor.interactables);
}
