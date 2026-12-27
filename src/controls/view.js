import { walkTo, sit } from "../characters/life";
import { seats, targets } from "../furniture/seats";
import { people } from "../characters/people";
import * as T from "three";
import { scene } from "../scene/world";
import { player } from "../characters/people";
export const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 180);
export const renderer = new T.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
document.body.append(renderer.domElement);
const canvas = renderer.domElement;
canvas.className = "world";
let size, narrow;
function resize() {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  if (narrow !== (width < 700)) {
    narrow = width < 700;
    size = narrow ? 28 : 21;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setSize(width, height, false);
  camera.top = size / 2;
  camera.bottom = -size / 2;
  camera.right = (camera.top * width) / height;
  camera.left = -camera.right;
  camera.updateProjectionMatrix();
}
resize();
window.onresize = resize;
canvas.onwheel = (e) => {
  size = T.MathUtils.clamp(size * Math.exp(e.deltaY * 0.001), 8, 42);
  resize();
};
export const ring = new T.Mesh(
  new T.RingGeometry(0.35, 0.44, 32),
  new T.MeshBasicMaterial({ color: 0x00ffcc }),
);
ring.rotation.x = -Math.PI / 2;
scene.add(ring);
ring.visible = false;
export function ray(e) {
  const r = new T.Raycaster();
  r.setFromCamera(
    new T.Vector2(
      (e.clientX / canvas.clientWidth) * 2 - 1,
      1 - (e.clientY / canvas.clientHeight) * 2,
    ),
    camera,
  );
  return r;
}
export function walk(e) {
  const hit = ray(e).ray.intersectPlane(
    new T.Plane(new T.Vector3(0, 1, 0), 0),
    new T.Vector3(),
  );
  if (
    !hit ||
    Math.abs(hit.x) > 17 ||
    hit.z > 11 ||
    hit.z < (hit.x < -5 ? -16 : -11)
  )
    return;
  walkTo(hit.x, hit.z);
}
export function draw() {
  const target = player.path[0];
  ring.visible = !!target;
  if (target)
    ring.position.set(target[0], player.seat?.sofa ? 0.86 : 0.05, target[1]);
  camera.position.copy(player.p).add(new T.Vector3(19, 39, 48));
  camera.lookAt(player.p);
  renderer.render(scene, camera);
}
function pick(e) {
  const r = ray(e);
  const meshes = [];
  for (const { model } of people)
    model.traverseVisible((child) => {
      if (child.isMesh) meshes.push(child);
    });
  const body = r.intersectObjects(meshes, false)[0];
  const object = r.intersectObjects(targets)[0];
  let root = body?.object;
  while (root && root.parent !== scene) root = root.parent;
  const person = people.find((a) => a.model === root);
  // Feet and chair arms remain seat targets beneath a seated colleague.
  if (
    object &&
    (!person ||
      (object.object.userData.seatId
        ? body.point.y < 0.75
        : object.distance < body.distance))
  )
    return object.object.userData;
  if (person) return { person };
}
export function controls(open) {
  function interact(e) {
    const hit = pick(e);
    if (hit?.person) return open("person", hit.person);
    if (hit?.screen) return open("overview");
    if (hit?.seatId) return sit(seats.find((s) => s.id === hit.seatId));
    walk(e);
  }
  canvas.oncontextmenu = (e) => e.preventDefault();
  const pointers = new Map();
  let first, hold, span;
  const distance = () => {
    const [a, b] = pointers.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  };
  function cancel() {
    first = null;
    clearTimeout(hold);
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    cancel();
    if (pointers.size === 1) {
      first = e;
      if (e.pointerType === "touch")
        hold = setTimeout(() => {
          walk(e);
          cancel();
        }, 500);
    } else span = distance();
  };
  canvas.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) {
      if (e.pointerType === "mouse")
        canvas.style.cursor = pick(e) ? "pointer" : "";
      return;
    }
    pointers.set(e.pointerId, e);
    if (
      first &&
      Math.hypot(e.clientX - first.clientX, e.clientY - first.clientY) > 10
    )
      cancel();
    if (pointers.size === 2) {
      const d = distance();
      if (span && d) {
        size = T.MathUtils.clamp((size * span) / d, 8, 42);
        resize();
      }
      span = d;
    }
  };
  canvas.onpointercancel = (e) => {
    pointers.delete(e.pointerId);
    cancel();
  };
  canvas.onpointerup = (e) => {
    if (first && pointers.has(e.pointerId)) interact(e);
    pointers.delete(e.pointerId);
    cancel();
  };
}
