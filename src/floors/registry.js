import { Group } from "three";
import { scene } from "../scene/world";
import { createGrid, useGrid } from "../characters/path";
import { useSeats } from "../furniture/seats";
import { player } from "../characters/people";

const floors = new Map();
let active,
  cooldown = 0,
  armed = true;
export const getFloor = (id) => floors.get(id);
export const getActiveFloor = () => active;
export const listFloors = () => [...floors.values()];
export function registerFloor(def) {
  if (floors.has(def.id)) throw Error("Duplicate floor " + def.id);
  const floor = {
    group: new Group(),
    obstacles: [],
    seats: [],
    interactables: [],
    portals: [],
    actors: [player],
    onEnter() {},
    onExit() {},
    update() {},
    ...def,
  };
  floor.group.visible = false;
  floor.group.name = def.id;
  floor.build();
  floor.grid ??= createGrid(floor.bounds, floor.obstacles, floor.seats);
  floor.group.userData.floor = true;
  scene.add(floor.group);
  floors.set(def.id, floor);
  return floor;
}
export function transitionToFloor(id, options = {}) {
  const next = getFloor(id);
  if (!next || next === active) return false;
  const ctx = { player, ...options };
  if (active) {
    active.onExit(ctx);
    active.group.visible = false;
    Object.assign(player, {
      seat: null,
      exit: null,
      path: [],
      state: "idle",
      turn: 0,
      wave: 0,
      cup: 0,
    });
    player.prop.visible = false;
    const spawn = options.spawn ?? options.portal?.spawn ?? next.spawn;
    player.p.set(spawn.x, 0, spawn.z);
    player.angle = player.model.rotation.y = spawn.yaw ?? 0;
    cooldown = 1;
    armed = false;
  }
  active = next;
  useGrid(next.grid);
  useSeats(next);
  next.group.visible = true;
  next.onEnter(ctx);
  return true;
}
export function updateFloor(dt, t, ctx = {}) {
  active.update(dt, t, ctx);
  cooldown = Math.max(0, cooldown - dt);
  const distance = (p) => Math.hypot(player.p.x - p.x, player.p.z - p.z);
  if (active.portals.every((p) => distance(p) >= p.exitRadius)) armed = true;
  if (!armed || cooldown) return;
  return active.portals.find((p) => distance(p) <= p.radius);
}
