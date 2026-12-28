import { getActiveFloor } from "../floors/registry";
import { photo } from "../game/cozy";
import { onTerrace } from "../characters/path";
import { cat, petCat } from "../characters/pet";
import { walkTo, sit } from "../characters/life";
import { seats, targets } from "../furniture/seats";
import { people } from "../characters/people";
import * as T from "three";
import { updateBatches } from "../characters/batches";
import { level } from "../scene/quality";
import { scaleRain } from "../scene/atmosphere";
import { scene, sun } from "../scene/world";
import { player } from "../characters/people";
export const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 180);
export let renderer;
let floorAction;
let canvas, size, narrow, applied, onOpen;
export const viewport = { width: 0, height: 0 };
function configure() {
  const high = level === "high";
  const resolution = level === "low" ? 512 : 1024;
  if (!renderer || high !== (applied === "high")) {
    // MSAA is immutable for the lifetime of a WebGL context.
    const previous = renderer;
    renderer = new T.WebGLRenderer({ antialias: high });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.type = T.PCFShadowMap;
    canvas = renderer.domElement;
    canvas.className = "world";
    if (previous) {
      previous.domElement.replaceWith(canvas);
      previous.dispose();
      previous.forceContextLoss();
    } else document.body.append(canvas);
    canvas.onwheel = zoom;
    if (onOpen) controls(onOpen);
  }
  renderer.shadowMap.needsUpdate = true;
  sun.shadow.dispose();
  sun.shadow.map = null;
  sun.shadow.mapSize.set(resolution, resolution);
  scaleRain(high ? 1 : level === "medium" ? 0.65 : 0.35);
  applied = level;
  resize();
}
function resize() {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  viewport.width = width;
  viewport.height = height;
  if (narrow !== width < 700) {
    narrow = width < 700;
    size = narrow ? 28 : 21;
  }
  const ratio = Math.min(devicePixelRatio, narrow || level === "low" ? 1 : 1.5);
  if (
    renderer.getPixelRatio() !== ratio ||
    canvas.width !== Math.floor(width * ratio) ||
    canvas.height !== Math.floor(height * ratio)
  )
    renderer.setDrawingBufferSize(width, height, ratio);
  camera.top = size / 2;
  camera.bottom = -size / 2;
  camera.right = (camera.top * width) / height;
  camera.left = -camera.right;
  camera.updateProjectionMatrix();
}
window.onresize = () => {
  hover();
  if (renderer) resize();
};
function zoom(e) {
  hover();
  size = T.MathUtils.clamp(size * Math.exp(e.deltaY * 0.001), 8, 42);
  resize();
}
export const ring = new T.Mesh(
  new T.RingGeometry(0.35, 0.44, 32),
  new T.MeshBasicMaterial({ color: 0x00ffcc }),
);
ring.rotation.x = -Math.PI / 2;
ring.userData.shared = true;
scene.add(ring);
ring.visible = false;
export function ray(e) {
  const r = new T.Raycaster();
  r.layers.enable(1);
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
  if (!hit) return;
  const floor = getActiveFloor();
  const [left, right, back, front] = floor.bounds;
  if (
    hit.x < left - 0.5 ||
    hit.x > right + 0.5 ||
    hit.z < back - 0.5 ||
    hit.z > front + 0.5
  )
    return;
  if (
    floor.id === "office" &&
    ((hit.z > 11 && !onTerrace(hit.x, hit.z)) || (hit.x >= -5 && hit.z < -11))
  )
    return;
  walkTo(hit.x, hit.z);
}
const lastSun = new T.Vector3();
const offset = new T.Vector3(19, 39, 48);
export let hovered;
const tip = document.createElement("div");
tip.className = "seat-tip";
tip.textContent = "Sit";
tip.hidden = true;
document.body.append(tip);
const cushion = player.p.clone();
const petHoverPosition = cat.p.clone();
function hover(hit) {
  hovered = hit?.person ?? hit?.cat;
  if (hit?.cat) petHoverPosition.copy(cat.p);
  const seat = hit?.seatId && seats.find((s) => s.id === hit.seatId);
  tip.hidden = !seat;
  if (!seat) return;
  cushion.set(seat.x, seat.height + 0.04, seat.z).project(camera);
  tip.style.left = ((1 + cushion.x) * viewport.width) / 2 + "px";
  tip.style.top = ((1 - cushion.y) * viewport.height) / 2 + "px";
  tip.style.setProperty(
    "--width",
    ((seat.sofa ? 1.55 : 1.05) * viewport.height) / size + "px",
  );
}
const framing = new T.Vector3();
const centre = new T.Vector3();
let previousFocus;
export function draw(focus = player) {
  if (
    focus !== previousFocus ||
    (hovered === cat && petHoverPosition.distanceToSquared(cat.p) > 0.16) ||
    (player.path.length && (hovered || !tip.hidden))
  )
    hover();
  previousFocus = focus;
  if (applied !== level) configure();
  if (updateBatches(getActiveFloor().actors) || !lastSun.equals(sun.position)) {
    renderer.shadowMap.needsUpdate = true;
    lastSun.copy(sun.position);
  }
  const target = player.path[0];
  ring.visible = !photo.active && !!target;
  if (target)
    ring.position.set(target[0], player.seat?.sofa ? 0.86 : 0.05, target[1]);
  if (!photo.active) framing.set(0, 0, 0);
  centre.copy(focus.p).add(framing);
  camera.position.copy(centre).add(offset);
  camera.lookAt(centre);
  renderer.render(scene, camera);
}
function pick(e) {
  const r = ray(e);
  if (getActiveFloor().id !== "office")
    return r.intersectObjects(targets)[0]?.object.userData;
  const meshes = [];
  for (const { model } of people)
    model.traverseVisible((child) => {
      if (child.isMesh) meshes.push(child);
    });
  const body = r.intersectObjects(meshes, false)[0];
  const object = r.intersectObjects(targets)[0];
  const fur = r.intersectObject(cat.model)[0];
  if (
    fur &&
    (!body || fur.distance < body.distance) &&
    (!object || fur.distance < object.distance)
  )
    return { cat };
  let root = body?.object;
  while (root && !people.some((a) => a.model === root)) root = root.parent;
  const person = people.find((a) => a.model === root);
  // Feet and chair arms remain seat targets beneath a seated colleague.
  if (
    object &&
    (!person || (object.object.userData.seatId && body.point.y < 0.75))
  )
    return object.object.userData;
  if (person) return { person };
}
let cancelGesture;
window.addEventListener("keydown", (e) => {
  if (photo.active && e.key === "Escape") {
    cancelGesture?.();
    photo.exit();
  }
});
export function controls(open, handleFloor = floorAction) {
  floorAction = handleFloor;
  onOpen = open;
  if (!canvas) return;
  function interact(e) {
    const hit = pick(e);
    if (hit?.portal || hit?.menu) return floorAction(hit);
    if (hit?.cat) return petCat();
    if (hit?.person) return open("person", hit.person);
    if (hit?.screen) return open("overview");
    if (hit?.desk) return open("desk");
    if (hit?.seatId) {
      const seat = seats.find((s) => s.id === hit.seatId);
      const visitor = getActiveFloor().visitors?.find((a) => a.seat === seat);
      if (visitor) visitor.go(-2, -4.25, "order", 1, Math.PI);
      sit(seat);
      if (getActiveFloor().id === "office" && seat.z === -13.5) open("desk");
      return;
    }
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
  canvas.onpointerleave = () => hover();
  canvas.onpointerdown = (e) => {
    hover();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    cancel();
    if (pointers.size === 1) {
      first = e;
      if (!photo.active && e.pointerType === "touch")
        hold = setTimeout(() => {
          if (!document.querySelector(".shade:not([hidden])")) walk(e);
          cancel();
        }, 500);
    } else span = distance();
  };
  canvas.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) {
      if (!photo.active && e.pointerType === "mouse") {
        const hit = pick(e);
        hover(hit);
        canvas.style.cursor = hit ? "pointer" : "";
      }
      return;
    }
    const previous = pointers.get(e.pointerId);
    if (photo.active && pointers.size === 1) {
      const scale = size / viewport.height;
      const shift = new T.Vector3(
        previous.clientX - e.clientX,
        e.clientY - previous.clientY,
        0,
      );
      // Translate in camera space, then constrain the shot to the office.
      framing.add(
        shift.multiplyScalar(scale).applyQuaternion(camera.quaternion),
      );
      framing.clampLength(0, 36);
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
    if (
      first &&
      pointers.has(e.pointerId) &&
      !document.querySelector(".shade:not([hidden])")
    ) {
      if (photo.active) photo.capture(renderCanvas);
      else interact(e);
    }
    pointers.delete(e.pointerId);
    cancel();
  };
  cancelGesture = cancel;
}

function renderCanvas() {
  draw();
  return canvas;
}
