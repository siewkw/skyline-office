import { phase } from "../scene/atmosphere";
import * as T from "three";
import { disc, shape } from "../scene/shapes";
import { player } from "../characters/people";
import { score, reward } from "../game/rewards";
import { bake, cream, red, walnut } from "./design";

export const menu = [
  ["Americano", 10, 0x412618],
  ["Oat Latte", 15, 0xc48150],
  ["Uji Matcha Latte", 16, 0x85ac53],
  ["Peppermint Hot Chocolate", 16, 0x794033],
  ["Butter Croissant", 12],
  ["Burnt Cheesecake", 18],
  ["Cinnamon Roll", 11],
  ["Strawberry Tart", 15],
].map(([name, price, color], id) => ({
  id,
  name,
  price,
  color,
  type: color ? "drink" : "pastry",
}));

const models = new Map();
export function food(item) {
  if (!models.has(item)) {
    const g = new T.Group(),
      crust = 0xde8434;
    if (item.color) {
      disc(g, cream, 0, 0, 0, 0.143, 0.32);
      disc(g, item.id === 2 ? 0x216e52 : red, 0, 0, 0, 0.148, 0.17);
      disc(g, cream, 0, 0.16, 0, 0.16, 0.035);
      disc(g, item.color, 0, 0.18, 0, 0.136, 0.012);
      shape(g, cream, 0, 0, 0.149, 0.044, 0.044, 0.01);
    } else {
      disc(g, cream, 0, -0.045, 0, 0.25, 0.034);
      if (item.id === 4) {
        for (let i = -3; i <= 3; i++) {
          const r = 0.11 - Math.abs(i) * 0.019;
          shape(
            g,
            i % 2 ? crust : 0xf8ae45,
            i * 0.055,
            r * 0.7,
            0.012 * i * i,
            0.064,
            r,
            r,
          ).rotation.y = -i * 0.24;
        }
      } else if (item.id === 5) {
        [crust, cream, 0xf5be6b, cream, walnut].forEach((c, i) =>
          disc(g, c, 0, 0.025 + i * 0.046, 0, 0.18, 0.047),
        );
      } else if (item.id === 6) {
        disc(g, crust, 0, 0.04, 0, 0.18, 0.13);
        for (let i = 0; i < 42; i++)
          shape(
            g,
            cream,
            Math.sin(i * 0.33) * i * 0.0037,
            0.11,
            Math.cos(i * 0.33) * i * 0.0037,
            0.026,
            0.014,
            0.026,
          );
      } else {
        disc(g, crust, 0, 0.012, 0, 0.19, 0.08);
        disc(g, cream, 0, 0.058, 0, 0.17, 0.03);
        for (let i = 0; i < 7; i++)
          shape(
            g,
            red,
            0.106 * Math.sin(i),
            0.102,
            0.106 * Math.cos(i),
            0.05,
            0.068,
            0.05,
          );
      }
    }
    bake(g);
    models.set(item, g.children[0]);
  }
  return models.get(item).clone();
}
export function hold(actor, item) {
  actor.held ??= {};
  actor.held[item.type]?.removeFromParent();
  const mesh = food(item);
  mesh.userData = { order: item.name, arm: item.color ? 1 : 0 };
  actor.model.add(mesh);
  actor.held[item.type] = mesh;
}
export const cafeClosed = () => phase() === "Night";

export function purchase(id) {
  if (cafeClosed()) return false;
  const item = menu[id];
  if (!Number.isInteger(Number(id)) || !item || score.budget < item.price)
    return false;
  reward("", 1, 0, null, { purchase: item.price });
  hold(player, item);
  return true;
}
