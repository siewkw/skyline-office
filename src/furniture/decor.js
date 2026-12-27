import { seasonal } from "../scene/seasonal";
import { batchModel } from "../characters/batches";
import { updateFurnishings } from "../characters/path";
import * as T from "three";
import { box, dark, wood, white } from "../scene/world";
import { group, shape, disc } from "../scene/shapes";
import { lamps } from "../scene/atmosphere";
import { catalog, decorState, revision } from "../game/decor";
const roots = {},
  paints = {};
for (const [id] of catalog) {
  roots[id] = group(0, 0, 0);
  roots[id].name = "suite-" + id;
  batchModel(roots[id]);
}
function accent(id, a, b) {
  const material = new T.MeshStandardMaterial({ color: a });
  paints[id] = { material, colors: [a, b] };
  return material;
}
const leaf = accent("plants", 0x19865b, 0x94be40);
for (const x of [-16, -6]) {
  const plant = group(x, 0, -15, roots.plants);
  disc(plant, white, 0, 0.38, 0, 0.43, 0.76);
  disc(plant, wood, 0, 0.77, 0, 0.39, 0.03);
  disc(plant, 0x536637, 0, 1.5, 0, 0.045, 1.5);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    const blade = shape(
      plant,
      i % 3 ? leaf : 0x439c72,
      0.32 * Math.sin(a),
      1.12 + i * 0.16,
      0.32 * Math.cos(a),
      0.24,
      0.11,
      0.52,
    );
    blade.rotation.set(-0.48, a, 0, "YXZ");
  }
}
const rug = roots.rug,
  weave = accent("rug", 0xbc5037, 0x258d8b);
box(-11, 0.03, -6, 7, 0.012, 4.3, weave, rug);
for (const s of [-1, 1]) {
  box(-11, 0.039, -6 + s * 1.98, 6.68, 0.005, 0.046, white, rug);
  box(-11 + s * 3.32, 0.039, -6, 0.046, 0.005, 4, white, rug);
  box(-11 + s * 2.42, 0.04, -5.45, 0.7, 0.005, 0.7, 0xffce81, rug).rotation.y =
    Math.PI / 4;
}
const lamp = group(-7.65, 0, -7.6, roots.lamp),
  shade = accent("lamp", 0xffda82, 0xff958d);
disc(lamp, dark, 0, 0.06, 0, 0.41, 0.12);
disc(lamp, wood, 0, 1.2, 0, 0.05, 2.4);
shape(
  lamp,
  shade,
  0,
  2.32,
  0,
  1,
  1,
  1,
  new T.CylinderGeometry(0.38, 0.6, 0.76, 16),
);
shade.emissive.set(0xff8833);
const glow = new T.Sprite(lamps[0].material);
glow.position.y = 2;
glow.scale.setScalar(2.7);
lamp.add(glow);
const frame = group(-11, 2.5, -15.86, roots.art);
box(0, 0, 0, 4.2, 2.3, 0.12, wood, frame);
box(0, 0, 0.07, 4, 2.1, 0.04, accent("art", 0xffb180, 0x524888), frame);
disc(frame, 0xffecae, 0.7, 0.34, 0.12, 0.48, 0.03).rotation.x = Math.PI / 2;
for (let i = 0; i < 3; i++)
  shape(
    frame,
    [0x346678, 0x278582, 0x163a56][i],
    i - 1,
    -0.67,
    0.16 + i * 0.04,
    0.98,
    0.36 + (2 - i) * 0.17,
    0.04,
  );
const tank = group(-7.25, 0, -12, roots.tank);
box(0, 0.48, 0, 1.84, 0.96, 0.93, dark, tank);
const water = accent("tank", 0x25ceff, 0x31eaa5);
Object.assign(water, { transparent: true, opacity: 0.32, depthWrite: false });
box(0, 1.56, 0, 1.8, 1.2, 0.9, water, tank);
for (const side of [-1, 1]) {
  box(0, 2.18, side * 0.45, 1.86, 0.055, 0.06, dark, tank);
  box(side * 0.9, 2.18, 0, 0.06, 0.055, 0.9, dark, tank);
}
box(0, 1.56, -0.44, 1.78, 1.2, 0.02, 0x176983, tank);
box(0, 1, 0, 1.78, 0.1, 0.86, 0xffdb97, tank);
for (let i = 0; i < 5; i++)
  shape(
    tank,
    0x55b975,
    -0.72 + i * 0.08,
    1.18,
    -0.24,
    0.05,
    0.2 + (i % 3) * 0.08,
    0.05,
  ).rotation.z = 0.5 - i * 0.26;
const fish = [0xff751a, 0xffdc44].map((c) => {
  const f = group(0, 0, 0, tank);
  shape(f, c, 0, 0, 0, 0.2, 0.116, 0.076);
  box(-0.2, 0, 0, 0.14, 0.14, 0.06, c, f).rotation.z = 0.8;
  shape(f, dark, 0.1, 0.04, 0, 0.025, 0.025, 0.074);
  return f;
});
const deck = group(-15.2, 0, -12, roots.player);
box(0, 0.51, 0, 1.62, 1.02, 1.14, wood, deck);
box(0, 0.58, 0.57, 1.35, 0.48, 0.03, dark, deck);
box(0, 1.13, 0, 1.54, 0.22, 1.08, accent("player", 0xe29954, 0x71cfaf), deck);
disc(deck, 0x141620, -0.16, 1.27, 0, 0.47, 0.06);
disc(deck, 0xf55445, -0.16, 1.31, 0, 0.16, 0.025);
box(0.39, 1.35, 0, 0.06, 0.05, 0.76, white, deck).rotation.y = -0.52;
const footprints = {
  plants: [
    [-16, -15, 0.86, 0.86],
    [-6, -15, 0.86, 0.86],
  ],
  lamp: [[-7.65, -7.6, 0.82, 0.82]],
  tank: [[-7.25, -12, 1.84, 0.93]],
  player: [[-15.2, -12, 1.62, 1.14]],
};
let last = -1, lastChristmas;
export function updateDecor(t) {
  if (lastChristmas !== seasonal.christmas) {
    // Leave the centre for the wreath and keep the frame below the lights.
    lastChristmas = seasonal.christmas;
    frame.position.x = lastChristmas ? -14 : -11;
    frame.scale.setScalar(lastChristmas ? 0.7 : 1);
  }
  if (last !== revision) {
    last = revision;
    updateFurnishings(
      Object.keys(footprints).flatMap((id) =>
        decorState[id].enabled ? footprints[id] : [],
      ),
    );
    for (const [id] of catalog) {
      const { enabled, variant } = decorState[id],
        { material, colors } = paints[id];
      roots[id].visible = enabled;
      material.color.set(colors[variant]);
    }
  }
  glow.visible = lamps[0].visible;
  shade.emissiveIntensity = 0.1 + lamps[0].intensity;
  if (roots.tank.visible)
    for (let i = 0; i < 2; i++) {
      const a = t * 0.85 + i * Math.PI;
      fish[i].position.set(
        0.54 * Math.sin(a),
        1.38 + i * 0.38 + 0.08 * Math.sin(a * 3),
        0.21 * Math.cos(a),
      );
      fish[i].rotation.y = a;
    }
}
