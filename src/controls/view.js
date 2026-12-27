import * as T from "three";
import { scene } from "../scene/world";
import { player } from "../characters/people";
export const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 180);
export const renderer = new T.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
document.body.append(renderer.domElement);
let size = 21;
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setSize(innerWidth, innerHeight);
  camera.top = size / 2;
  camera.bottom = -size / 2;
  camera.right = ((size / 2) * innerWidth) / innerHeight;
  camera.left = -camera.right;
  camera.updateProjectionMatrix();
}
resize();
window.onresize = resize;
window.onwheel = (e) => {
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
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  return r;
}
window.oncontextmenu = (e) => {
  e.preventDefault();
  if (e.pointerType !== "touch") walk(e);
};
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
  player.go(hit.x, hit.z);
  const target = player.path[0];
  if (target) {
    ring.position.set(target[0], 0.05, target[1]);
    ring.visible = true;
  }
}
export function draw() {
  if (!player.path.length) ring.visible = false;
  camera.position.copy(player.p).add(new T.Vector3(19, 39, 48));
  camera.lookAt(player.p);
  renderer.render(scene, camera);
}
