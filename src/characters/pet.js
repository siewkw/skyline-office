import { batchModel } from "./batches";
import * as T from "three";
import { group, shape } from "../scene/shapes";
import { dark, white } from "../scene/world";
import { people } from "./people";
import { route } from "./path";
import { reward, score } from "../game/rewards";
const model = group(1.75, 0, -0.35),
  p = model.position,
  ginger = 0xf49345;
export const cat = { model, p, state: "idle", happy: 0, cooldown: 0 };
const body = group(0, 0.36, 0, model),
  head = group(0, 0.2, 0.3, body);
shape(body, ginger, 0, 0, 0, 0.31, 0.31, 0.48);
shape(body, 0x15756c, 0, 0.08, 0.24, 0.3, 0.29, 0.1);
shape(head, ginger, 0, 0, 0, 0.35, 0.31, 0.31);
shape(head, white, 0, -0.1, 0.246, 0.19, 0.12, 0.09);
shape(head, 0x923f44, 0, -0.04, 0.34, 0.046, 0.036, 0.025);
batchModel(model);
const ear = new T.ConeGeometry(0.15, 0.32, 4),
  eyes = [],
  feet = [];
for (const s of [-1, 1]) {
  shape(
    head,
    ginger,
    s * 0.21,
    0.26,
    0,
    1,
    1,
    1,
    ear,
  ).rotation.z = -s * 0.22;
  eyes.push(shape(head, dark, s * 0.145, 0.04, 0.28, 0.038, 0.055, 0.03));
  for (const z of [-0.22, 0.22])
    feet.push(shape(body, white, s * 0.16, -0.25, z, 0.095, 0.115, 0.126));
}
const tail = group(0, 0, -0.32, body);
shape(tail, ginger, 0, 0.14, -0.14, 0.08, 0.25, 0.08).rotation.x = -0.72;
shape(tail, white, 0, 0.38, -0.26, 0.081, 0.16, 0.08);
export function petCat() {
  cat.happy = 2;
  if (cat.cooldown > 0) return;
  cat.cooldown = 20;
  reward(
    score.morale < 100 ? "Mochi loved that · Morale +1" : "Mochi loved that",
    1,
  );
}
let path = [],
  wait = 6,
  index = 0;
const stops = [
  [4, 2],
  [9, 2.75],
  [3, 5],
  [-2, 2],
  [1, -3],
];
const occupied = () => people.some((a) => a.seat?.x === 9 && a.seat.z === 4);
export function updateCat(dt, t) {
  cat.happy = Math.max(0, cat.happy - dt);
  cat.cooldown = Math.max(0, cat.cooldown - dt);
  if (cat.state === "nap" && ((wait -= dt) <= 0 || occupied())) {
    cat.state = "down";
  } else if (cat.state === "up" || cat.state === "down") {
    const up = cat.state === "up",
      u = T.MathUtils.clamp(
        (p.z - 2.75) / 1.25 + (up ? 1 : -1) * dt * 1.9,
        0,
        1,
      );
    p.z = 2.75 + u * 1.25;
    p.y = u * 0.745 + 0.42 * Math.sin(Math.PI * u);
    if (up && occupied()) cat.state = "down";
    else if (up && u === 1) {
      cat.state = "nap";
      wait = 22;
      model.rotation.y = 2.5;
    } else if (!up && u === 0) {
      cat.state = "idle";
      wait = 1;
    }
  } else if (cat.state === "walk") {
    const [x, z] = path.at(-1),
      dx = x - p.x,
      dz = z - p.z,
      d = Math.hypot(dx, dz);
    model.rotation.y = Math.atan2(dx, dz);
    if (d <= dt * 1.85) {
      p.set(x, 0, z);
      path.pop();
    } else {
      p.x += (dx * dt * 1.85) / d;
      p.z += (dz * dt * 1.85) / d;
    }
    if (!path.length) {
      cat.state = p.x === 9 && p.z === 2.75 && !occupied() ? "up" : "idle";
      wait = 4;
    }
  } else if (cat.state === "idle" && (wait -= dt) <= 0) {
    path = route(p, ...stops[index++ % stops.length]);
    if (path.length) cat.state = "walk";
  }
  const nap = cat.state === "nap",
    stride = cat.state === "walk" ? Math.sin(t * 14) : 0;
  body.position.y =
    (nap ? 0.225 : 0.36) + 0.015 * Math.sin(t * 3) + 0.03 * Math.abs(stride);
  body.scale.y = nap ? 0.74 : 1;
  head.position.set(nap ? 0.21 : 0, nap ? 0.07 : 0.2, nap ? 0.18 : 0.3);
  head.rotation.y = nap ? 1.35 : 0;
  tail.rotation.set(
    nap ? -1.6 : 0,
    cat.happy ? Math.sin(t * 17) : nap ? -1.1 : 0.5 * Math.sin(t * 4),
    0,
  );
  for (const eye of eyes) eye.scale.y = nap ? 0.009 : 0.055;
  for (let i = 0; i < 4; i++)
    feet[i].position.y = -0.25 + 0.05 * stride * (i === 1 || i === 2 ? 1 : -1);
}
