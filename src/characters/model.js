import * as T from "three";
import { box, dark } from "../scene/world";
export function createCharacterModel(color, index, opts = {}) {
  const model = new T.Group();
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
  box(0, 1.61, -0.22, 0.55, index % 3 === 1 ? 0.71 : 0.3, 0.15, dark, model);
  box(0, 1.04, 0.18, 0.1, 0.32, 0.02, index ? 0xffffff : 0xffab32, model);
  model.children.forEach((c) => (c.castShadow = true));
  const prop = box(0.39, 0.86, 0.31, 0.22, 0.24, 0.22, 0xffffff, model);
  prop.visible = false;
  return { model, legs, arms, prop };
}
