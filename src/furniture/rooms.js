import * as T from "three";
import { scene, officeGroup, dark, white, wood } from "../scene/world";
import { obstacle, setTerrace } from "../characters/path";
import {
  register,
  officeSeats as seats,
  officeTargets as targets,
} from "./seats";
import { decisionCount, events, notices } from "../game/rewards";

export const rooms = [
  { name: "Game room", at: 2, x: 0, color: 0x268f96 },
  { name: "Nap pod", at: 4, x: 6, color: 0x9786c6 },
  { name: "Library", at: 7, x: -6, color: 0xb95b48 },
  { name: "Rooftop garden", at: 10, x: 12, color: 0x589758 },
];
const cube = new T.BoxGeometry();
const finish = new T.MeshStandardMaterial();
const honey = 0xffcd67,
  leaf = 0x318467,
  coral = 0xf07968;

// Local z 0–2 is the continuous promenade from reception.
function build(room, index) {
  const { x, color } = room;
  const parts = [];
  function block(u, y, v, w, h, d, tint) {
    parts.push([new T.Matrix4().makeScale(w, h, d).setPosition(u, y, v), tint]);
  }
  block(0, -0.29, 3.5, 6, 0.56, 7, dark);
  for (let i = 0; i < 14; i++)
    block(0, -0.03, i / 2 + 0.25, 6, 0.06, 0.49, i % 2 ? 0xe5b489 : 0xd79c69);
  block(0, 0.015, 4.45, 5.4, 0.03, 4.5, color);
  block(0, 0.035, 4.45, 5.1, 0.02, 4.2, index === 3 ? 0x94be74 : 0xffe4be);
  block(0, 0.27, 6.94, 6, 0.55, 0.12, wood);
  block(0, 0.56, 6.94, 6, 0.06, 0.16, white);
  // Leave the centre and front clear for entering and leaving the bench.
  block(1.25, 0.33, 3.25, 2.35, 0.58, 1.3, wood);
  block(1.25, 0.7, 3.25, 2.35, 0.25, 1.3, color);
  block(1.25, 1, 2.65, 2.35, 0.93, 0.25, color);
  for (const side of [-1, 1])
    block(1.25 + side * 0.84, 1, 3, 0.45, 0.45, 0.4, side < 0 ? honey : white);
  obstacle(x + 1.25, 14.25, 2.35, 1.4);
  obstacle(x - 1.5, 14.35, 2.05, 1.6);
  if (index === 0) {
    for (const u of [-2, -1]) {
      block(u, 1, 3.25, 0.94, 2, 1, dark);
      block(u, 1.55, 3.76, 0.78, 0.65, 0.05, color);
      block(u, 2, 3.4, 0.97, 0.22, 1.3, u === -2 ? coral : honey);
      block(u, 1.1, 3.95, 0.94, 0.15, 0.4, wood);
      block(u - 0.2, 1.25, 4, 0.12, 0.19, 0.12, coral);
      for (let i = 0; i < 5; i++)
        block(
          u + i * 0.12 - 0.24,
          1.52 + (i % 2) * 0.12,
          3.8,
          0.1,
          0.1,
          0.04,
          honey,
        );
    }
  } else if (index === 1) {
    block(1.25, 2.1, 3.13, 2.55, 0.2, 1.55, color);
    block(1.25, 1.92, 2.8, 1.7, 0.1, 0.1, honey);
    for (const u of [0.08, 2.42]) block(u, 1.36, 3.15, 0.16, 1.4, 1.5, color);
    block(-1.5, 0.4, 3.4, 1.35, 0.8, 1, wood);
    block(-1.5, 1.1, 3.4, 0.1, 0.65, 0.1, dark);
    block(-1.5, 1.5, 3.4, 0.7, 0.55, 0.7, honey);
  } else if (index === 2) {
    block(-1.5, 1.12, 3, 2, 2.24, 0.7, wood);
    for (let i = 0; i < 30; i++)
      block(
        -2.32 + (i % 10) * 0.18,
        0.38 + Math.floor(i / 10) * 0.72,
        3.4,
        0.16,
        0.52 - (i % 3) * 0.05,
        0.25,
        [leaf, coral, honey, dark, white, color, wood][i % 7],
      );
  } else {
    // A flowering rail keeps the walking lane clear.
    for (let i = 0; i < 12; i++) {
      const u = i * 0.46 - 2.53;
      block(u, 0.69, 6.83, 0.46, 0.28, 0.32, 0x985437);
      block(u, 0.91, 6.83, 0.44, 0.24, 0.34, i % 2 ? leaf : color);
      block(
        u,
        1.05 + (i % 2) * 0.08,
        6.83,
        0.18,
        0.18,
        0.18,
        [honey, coral, white][i % 3],
      );
    }
    for (const u of [-2.1, -1.5, -0.9]) {
      block(u, 0.35, 3.4, 0.6, 0.7, 1.25, wood);
      block(u, 1, 3.4, 0.12, 1, 0.12, wood);
      block(u, 1.65, 3.4, 0.86, u === -1.5 ? 1.65 : 1, 0.95, leaf);
      block(u, 0.85, 3.95, 0.52, 0.42, 0.46, color);
      block(u, 1.1, 4, 0.22, 0.22, 0.22, u === -1.5 ? coral : honey);
    }
  }
  const mesh = new T.InstancedMesh(cube, finish, parts.length);
  parts.forEach(([matrix, tint], i) => {
    mesh.setMatrixAt(i, matrix);
    mesh.setColorAt(i, new T.Color(tint));
  });
  mesh.position.set(x, 0, 11);
  (officeGroup.parent ? officeGroup : scene).add(mesh);
  return mesh;
}

export let roomCount = 0;
export function restoreRooms(count = 0) {
  const earned = rooms.filter((r) => decisionCount >= r.at).length;
  const total = Math.max(
    earned,
    Number.isInteger(count) && count <= rooms.length ? count : 0,
  );
  if (total === roomCount) return;
  while (roomCount > total) {
    const room = rooms[--roomCount];
    room.mesh.visible = false;
    seats.splice(seats.indexOf(room.seat), 1);
    targets.splice(targets.indexOf(room.target), 1);
  }
  while (roomCount < total) {
    const room = rooms[roomCount];
    room.mesh ??= build(room, roomCount);
    room.mesh.visible = true;
    register(room.x + 1.25, 14.25, -1, 15.5, 0.825);
    room.seat = seats.at(-1);
    room.seat.room = room.name;
    room.target = targets.at(-1);
    roomCount++;
  }
  const centers = rooms.slice(0, total).map((r) => r.x);
  setTerrace(Math.min(...centers) - 3, Math.max(...centers) + 3);
}
events.addEventListener("growth", () => {
  const before = roomCount;
  restoreRooms(roomCount);
  for (const room of rooms.slice(before, roomCount))
    notices.push("Unlocked by reception · " + room.name);
});
