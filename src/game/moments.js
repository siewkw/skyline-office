import * as T from "three";
import { scene, box, white } from "../scene/world";
import { particleLevel } from "../scene/quality";
import { batchModel } from "../characters/batches";
import { group, shape, disc, sphere } from "../scene/shapes";
import { climate } from "../scene/atmosphere";
import { player, team, people } from "../characters/people";
import { free, resume, say, cleaners } from "../characters/life";
import { events, notices } from "./rewards";

const fast = new URLSearchParams(globalThis.location?.search).has("fast");
const daytime = () => climate.hour >= 7 && climate.hour < 19.5;
const limits = {
  low: { steam: 2, confetti: 12, drops: 1, hearts: 1 },
  medium: { steam: 4, confetti: 24, drops: 2, hearts: 2 },
  high: { steam: 6, confetti: 40, drops: 3, hearts: 3 },
};
export const caps = (width, height) => limits[particleLevel(width, height)];
const mist = new T.InstancedMesh(
  sphere,
  new T.MeshBasicMaterial({
    color: white,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  }),
  limits.high.steam,
);
mist.frustumCulled = false;
scene.add(mist);
const puffPose = new T.Object3D();
const mug = new T.Vector3();
function puff(t, i, x, y, z) {
  const m = puffPose,
    u = (t * 0.76 + i * 0.53) % 1,
    r = 0.046 + u * 0.09;
  m.position.set(x + 0.07 * Math.sin(5 * u + i), y + 0.57 * u, z);
  m.scale.set(r, r * 1.4, r);
  m.scale.multiplyScalar(1 - u ** 3);
  m.updateMatrix();
  mist.setMatrixAt(i, m.matrix);
}
function steam(t, limit) {
  let i = 0;
  puff(t, i++, -2, 1.49, -9.37);
  for (const a of people) {
    if (a.cup <= 0 && a.state !== "coffee") continue;
    a.prop.getWorldPosition(mug);
    puff(t, i++, mug.x, mug.y + 0.16, mug.z);
    if (i === limit) break;
  }
  if (i < limit) puff(t, i++, -2, 1.49, -9.37);
  mist.count = i;
  mist.instanceMatrix.needsUpdate = true;
}
const burst = new T.InstancedMesh(
  new T.BoxGeometry(0.1, 0.17, 0.025),
  new T.MeshBasicMaterial(),
  limits.high.confetti,
);
const bit = new T.Object3D();
burst.frustumCulled = false;
burst.visible = false;
scene.add(burst);
for (let i = 0; i < limits.high.confetti; i++)
  burst.setColorAt(
    i,
    new T.Color([0xff5478, 0xffce36, 0x52ffcd, 0x7788ff][i % 4]),
  );
let remaining = 0;
export function celebrate() {
  if (!daytime()) return;
  remaining = 3.6;
  burst.position.copy(player.p);
  notices.push("Big deal closed!");
  let n = 0;
  for (const a of team)
    if (free(a) && !a.task && !(a.ttl > 0)) {
      a.wave = 3;
      say(a, ["We did it!", "Yes!", "Great work!"][n++]);
      if (n === 3) break;
    }
}
events.addEventListener("deal", celebrate);
function confetti(dt, limit) {
  remaining -= dt;
  burst.visible = remaining > 0 && daytime();
  if (!burst.visible) return;
  burst.count = limit;
  const elapsed = 3.6 - remaining;
  for (let i = 0; i < limit; i++) {
    const a = i * 2.4,
      r = (0.5 + (i % 8) * 0.36) * Math.min(1, elapsed * 2);
    bit.position.set(
      Math.cos(a) * r,
      1.7 + elapsed * (3 + (i % 6) * 0.49) - 2.12 * elapsed ** 2,
      Math.sin(a) * r,
    );
    bit.rotation.set(a + elapsed * 6, elapsed * 5, a + elapsed * 4);
    bit.updateMatrix();
    burst.setMatrixAt(i, bit.matrix);
  }
  burst.instanceMatrix.needsUpdate = true;
}

export const cake = group(1, 0.91, -6.6);
batchModel(cake);
cake.visible = false;
const flame = new T.MeshBasicMaterial({ color: 0xffb433 });
disc(cake, white, 0, 0.04, 0, 0.55, 0.08);
disc(cake, 0xf2728d, 0, 0.23, 0, 0.45, 0.33);
disc(cake, white, 0, 0.41, 0, 0.46, 0.1);
for (let i = -1; i <= 1; i++) {
  disc(cake, 0x32989a, i * 0.23, 0.58, 0, 0.036, 0.25);
  shape(
    cake,
    flame,
    i * 0.23,
    0.77,
    0,
    0.055,
    0.1,
    0.055,
  );
}
let guests = [],
  birthdayIn = fast ? 1 : 180,
  cheer = 0,
  timeout = 0;
const attending = (a) => (a.state === "walk" ? a.next : a.state) === "birthday";
const places = [
  [-1, -6.5, 1.57],
  [3, -6.5, -1.57],
  [1, -8, 0],
  [0, -8, 0.6],
];
export function birthday() {
  if (!daytime() || cake.visible) return false;
  guests = team.filter((a) => free(a) && !a.task).slice(0, 4);
  if (guests.length < 3) return false;
  guests.forEach((a, i) => {
    const [x, z, angle] = places[i];
    a.go(x, z, "birthday", Infinity, angle);
  });
  cake.visible = true;
  cheer = 0;
  timeout = 30;
  birthdayIn = fast ? 12 : 180 + Math.random() * 120;
  return true;
}
function birthdays(dt) {
  if (!cake.visible) {
    if ((birthdayIn -= dt) <= 0 && daytime() && !birthday()) birthdayIn = 3;
    return;
  }
  if (
    !daytime() ||
    (timeout -= dt) <= 0 ||
    (cheer > 0 && (cheer -= dt) <= 0) ||
    !guests.some(attending)
  ) {
    for (const a of guests) if (attending(a)) resume(a);
    cake.visible = false;
  } else if (
    !cheer &&
    guests.every((a) => !attending(a) || a.state === "birthday")
  ) {
    cheer = 8;
    for (const a of guests)
      if (attending(a)) {
        say(a, "Happy birthday!");
        a.wave = 3;
      }
  }
}
const gardener = cleaners[0],
  can = group(0.32, 0.74, 0.43, gardener.model);
disc(can, 0x41c2c3, 0, 0, 0, 0.18, 0.29);
box(0, 0.03, 0.24, 0.08, 0.08, 0.34, 0x41c2c3, can).rotation.x = -0.26;
const drops = Array.from({ length: limits.high.drops }, () =>
  shape(can, 0x5abaff, 0, 0, 0, 0.032, 0.055, 0.032),
);
can.visible = false;
let waterIn = fast ? 2 : 38,
  stretchIn = fast ? 3 : 17;
export function moments(dt, t) {
  const limit = caps(globalThis.innerWidth);
  steam(t, limit.steam);
  confetti(dt, limit.confetti);
  birthdays(dt);
  can.visible = daytime() && gardener.state === "water";
  if (gardener.state === "water" && !daytime()) resume(gardener);
  if (can.visible) {
    can.rotation.x = 0.18 + 0.06 * Math.sin(t * 4);
    for (let i = 0; i < drops.length; i++) {
      drops[i].visible = i < limit.drops;
      if (!drops[i].visible) continue;
      drops[i].position.set(
        0,
        0.08 - 0.39 * ((t * 2 + i / limit.drops) % 1),
        0.42 + i * 0.04,
      );
    }
  }
  if (!daytime()) return;
  if ((waterIn -= dt) <= 0 && free(gardener) && !gardener.task) {
    gardener.go(-3.25, 6, "water", 4, 0);
    waterIn = fast ? 16 : 78;
  }
  if ((stretchIn -= dt) <= 0) {
    const a = team.find(
      (a) => a.state === "work" && a.wait > 5 && free(a) && !a.task,
    );
    if (a) a.stretch = 2.6;
    stretchIn = fast ? 5 : 18 + Math.random() * 15;
  }
}
