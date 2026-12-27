import * as T from "three";
import { scene, box, dark, desks } from "../scene/world";
import { route } from "./path";
export const people = [];
export function person(name, x, z, color) {
  const model = new T.Group(),
    p = model.position;
  scene.add(model);
  p.set(x, 0, z);
  const legs = [];
  for (const s of [-1, 1])
    legs.push(box(0.13 * s, 0.31, 0, 0.21, 0.62, 0.26, dark, model));
  box(0, 0.9, 0, 0.55, 0.62, 0.34, color, model);
  box(0, 1.47, 0, 0.52, 0.52, 0.5, 0xf1ae80, model);
  box(0, 1.72, 0, 0.55, 0.18, 0.53, dark, model);

  const arms = [-1, 1].map((s) =>
    box(0.36 * s, 0.91, 0, 0.16, 0.54, 0.24, color, model),
  );
  for (const s of [-1, 1]) {
    box(0.12 * s, 1.5, 0.26, 0.05, 0.07, 0.02, dark, model);
    box(0.13 * s, 0.07, 0.045, 0.22, 0.14, 0.34, 0x192837, model);
  }
  box(
    0,
    1.61,
    -0.22,
    0.55,
    people.length % 3 === 1 ? 0.71 : 0.3,
    0.15,
    dark,
    model,
  );
  box(
    0,
    1.04,
    0.18,
    0.1,
    0.32,
    0.02,
    people.length ? 0xffffff : 0xffab32,
    model,
  );
  model.children.forEach((c) => (c.castShadow = true));
  const prop = box(0.39, 0.86, 0.31, 0.22, 0.24, 0.22, 0xffffff, model);
  prop.visible = false;
  const a = {
    arms,
    prop,
    name,
    model,
    p,
    legs,
    state: "idle",
    path: [],
    wait: Math.random() * 6,
    go(x, z, next = "idle", duration = 5, angle = 0) {
      this.path = route(p, x, z, ["work", "meeting"].includes(next));
      Object.assign(this, { state: "walk", next, wait: duration, angle });
    },
  };
  people.push(a);
  return a;
}
export const player = person("Adrian (CEO)", 0, -1.5, 0x214baa);
export const team = desks.map(([x, z], i) =>
  person(
    ["Mia", "Kai", "Arun", "Jo", "Lina", "Amir", "Eli", "Nora", "Bo", "Zara"][
      i
    ],
    x,
    z,
    [0xd75338, 0x19848c, 0xeaac2e, 0x7062ba][i % 4],
  ),
);
export function tick(dt, t) {
  for (const a of people) {
    if (a.path.length) {
      const [x, z] = a.path.at(-1),
        dx = x - a.p.x,
        dz = z - a.p.z,
        r = Math.hypot(dx, dz),
        step = dt * (a === player ? 4 : 2.45);
      a.model.rotation.y = Math.atan2(dx, dz);
      if (r <= step) {
        a.p.set(x, 0, z);
        a.path.pop();
      } else {
        a.p.x += (dx * step) / r;
        a.p.z += (dz * step) / r;
      }
    } else if (a.state === "walk") {
      a.state = a.next;
      if (a !== player) a.model.rotation.y = a.angle;
    } else a.wait -= dt;

    const seated = ["work", "meeting", "relax"].includes(a.state);
    a.p.y = seated ? -0.07 : 0;
    a.legs.forEach((l) => {
      l.position.z = seated ? 0.23 : 0;
      l.position.y = seated ? 0.42 : 0.31;
    });
    a.arms.forEach(
      (arm, i) =>
        (arm.rotation.x = a.path.length
          ? 0.44 * Math.sin(t * 12 - i * Math.PI)
          : ["present", "play", "mop"].includes(a.state)
            ? -1 + 0.5 * Math.sin(t * 5)
            : seated
              ? -0.8
              : 0),
    );
    a.prop.visible = ["coffee", "play", "mop", "papers", "empty"].includes(
      a.state,
    );
    if (a.state === "papers") a.prop.scale.set(0.4, 0.06, 0.48);
    if (a.state === "coffee") a.prop.scale.set(0.2, 0.24, 0.2);
    if (a.state === "play") a.prop.scale.set(0.33, 0.33, 0.08);
    a.legs.forEach(
      (l, i) =>
        (l.rotation.x = a.path.length
          ? Math.sin(t * 12 + i * Math.PI) * 0.56
          : seated
            ? -0.85
            : 0),
    );
  }
}
