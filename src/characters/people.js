import { createCharacterModel } from "./model";
import { scene, desks, officeGroup } from "../scene/world";
import { officeGrid, route } from "./path";
export const people = [];
export function person(
  name,
  x,
  z,
  color,
  roster = people,
  parent = officeGroup.parent ? officeGroup : scene,
) {
  const { model, legs, arms, hands, prop, pose } = createCharacterModel(
    color,
    roster.length,
    { name },
  );
  const p = model.position;
  parent.add(model);
  p.set(x, 0, z);
  const a = {
    angle: 0,
    wave: 0,
    turn: 0,
    cup: 0,
    mood: 72,
    arms,
    hands,
    prop,
    pose,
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
        roster === people && this !== player ? officeGrid : undefined,
      );
      if (exit) this.path.push([from.x, from.z]);
      Object.assign(this, { state: "walk", next, wait: duration, angle });
    },
  };
  roster.push(a);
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
const seatedStates = ["work", "meeting", "relax", "sit", "office"];
const animatedStates = ["present", "play", "mop"];
const carryingStates = ["papers", "mop", "empty", "play"];
export function tick(dt, t, roster = people) {
  for (const a of roster) {
    if (a.path.length) {
      const [x, z] = a.path.at(-1),
        dx = x - a.p.x,
        dz = z - a.p.z,
        r = Math.hypot(dx, dz),
        step =
          dt *
          (a === player
            ? 4
            : a.visitor || a.next === "office" || a.next === "waiting"
              ? 3.4
              : 2.45);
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

    const stretching = a.state === "work" && a.stretch > 0;
    if (stretching) a.stretch -= dt;
    else a.stretch = 0;
    const seated = !stretching && seatedStates.includes(a.state);
    // The underside of the seated legs is about 0.32 above the model origin.
    a.p.y = seated ? (a.seat?.height ?? 0.575) - 0.32 : 0;
    const coffee = (a.cup -= dt) > 0 || a.state === "coffee";
    const stride = a.path.length ? Math.sin(t * 12) : 0;
    for (let i = 0; i < 2; i++) {
      const leg = a.legs[i];
      const arm = a.arms[i];
      leg.rotation.x = seated ? -1.43 : (i ? -1 : 1) * stride * 0.56;

      arm.rotation.z = 0;
      arm.rotation.x = a.path.length
        ? (i ? 1 : -1) * stride * 0.44
        : animatedStates.includes(a.state)
          ? -1 + 0.5 * Math.sin(t * 5)
          : seated
            ? -0.8
            : 0;
    }
    if ((a.wave -= dt) > 0) {
      const left = coffee || carryingStates.includes(a.state);
      const arm = a.arms[left ? 0 : 1];
      arm.rotation.z = left ? -0.55 : 0.55;
      arm.rotation.x = -2.5 + 0.35 * Math.sin(t * 10);
    }
    if (stretching)
      for (const arm of a.arms) arm.rotation.x = -2.82 + 0.18 * Math.sin(t * 4);
    if (a.state === "water") a.arms[1].rotation.x = -1.2;
    if (coffee || a.state === "papers") a.arms[1].rotation.x = -1.38;
    if (a.held)
      for (const item of Object.values(a.held)) {
        if (!item.visible) continue;
        const arm = a.arms[item.userData.arm];
        arm.rotation.set(-1.38, 0, 0);
        item.position
          .copy(a.hands[item.userData.arm].position)
          .applyQuaternion(arm.quaternion)
          .add(arm.position);
        item.position.z += 0.14;
        item.position.y += 0.06;
      }
    if (a.turn > 0) {
      a.turn -= dt;
      if (a.held)
        for (const item of Object.values(a.held)) {
          if (!item.visible) continue;
          const arm = a.arms[item.userData.arm];
          arm.rotation.set(-1.38, 0, 0);
          item.position
            .copy(a.hands[item.userData.arm].position)
            .applyQuaternion(arm.quaternion)
            .add(arm.position);
          item.position.z += 0.14;
          item.position.y += 0.06;
        }
      if (a.turn > 0)
        a.model.rotation.y = Math.atan2(player.p.x - a.p.x, player.p.z - a.p.z);
      else if (a.state !== "walk") a.model.rotation.y = a.angle;
    }
    a.prop.visible = coffee || carryingStates.includes(a.state);
    if (coffee) a.prop.scale.set(0.2, 0.24, 0.2);
    else if (a.state === "papers") a.prop.scale.set(0.4, 0.06, 0.48);
    else if (a.state === "play") a.prop.scale.set(0.33, 0.33, 0.08);
    if (a.prop.visible) a.pose(a.state, coffee);
  }
}

export function finishWalk(a) {
  if (a.state !== "walk") return;
  const target = a.path[0];
  if (target) a.p.set(target[0], 0, target[1]);
  a.path.length = 0;
  a.exit = null;
  a.state = a.next;
  a.model.rotation.y = a.angle;
}
