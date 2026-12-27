import { createCharacterModel } from "./model";
import { scene, desks } from "../scene/world";
import { route } from "./path";
export const people = [];
export function person(name, x, z, color) {
  const { model, legs, arms, prop } = createCharacterModel(
    color,
    people.length,
    {},
  );
  const p = model.position;
  scene.add(model);
  p.set(x, 0, z);
  const a = {
    angle: 0,
    wave: 0,
    turn: 0,
    cup: 0,
    mood: 72,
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
      // Always leave a cushion through its approach, including mid-slide retargets.
      const exit =
        this.seat?.sofa && this.path.length <= 1 ? this.seat : this.exit;
      this.exit = exit;
      this.seat = null;
      const from = exit ? { x: exit.x, z: exit.approach } : p;
      this.path = route(
        from,
        x,
        z,
        ["work", "meeting", "sit", "office"].includes(next),
      );
      if (exit) this.path.push([from.x, from.z]);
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
        a.exit = null;
      } else {
        a.p.x += (dx * step) / r;
        a.p.z += (dz * step) / r;
      }
    } else if (a.state === "walk") {
      a.state = a.next;
      if (a !== player || a.seat) a.model.rotation.y = a.angle;
    } else a.wait -= dt;

    const seated = ["work", "meeting", "relax", "sit", "office"].includes(
      a.state,
    );
    a.p.y = seated ? (a.seat?.sofa ? 0.15 : -0.07) : 0;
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
    if ((a.wave -= dt) > 0)
      a.arms[1].rotation.x = -2.5 + 0.35 * Math.sin(t * 10);
    if (a.turn > 0) {
      a.turn -= dt;
      if (a.turn > 0)
        a.model.rotation.y = Math.atan2(player.p.x - a.p.x, player.p.z - a.p.z);
      else if (a.state !== "walk") a.model.rotation.y = a.angle;
    }
    a.prop.visible =
      (a.cup -= dt) > 0 ||
      ["coffee", "play", "mop", "papers", "empty"].includes(a.state);
    if (a.state === "papers") a.prop.scale.set(0.4, 0.06, 0.48);
    if (a.cup > 0 || a.state === "coffee") a.prop.scale.set(0.2, 0.24, 0.2);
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
