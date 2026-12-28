import * as T from "three";
import { box } from "../scene/world";

const dims = {
  hip: 0.43,
  shoulder: 0.87,
  head: 1.295,
  radius: 0.402,
  width: 0.254,
  limb: 0.093,
  eye: 0.061,
};
const materials = new Map();
const detail = new T.SphereGeometry(1, 10, 8);
const sphere = new T.SphereGeometry(1, 16, 12);
const capsule = new T.CapsuleGeometry(1, 2, 5, 14);
const hatCone = new T.ConeGeometry(1, 1, 16).translate(0, 0.5, 0);
hatCone.applyMatrix4(new T.Matrix4().makeShear(0, 0, 0.78, 0, 0, 0));
const hatBrim = new T.TorusGeometry(0.36, 0.082, 8, 24);
const mug = new T.CylinderGeometry(0.5, 0.45, 1, 16);
const handle = new T.TorusGeometry(0.24, 0.06, 6, 14);
const smile = new T.TorusGeometry(0.16, 0.032, 6, 12, 1.85);
const sides = [-1, 1];
const ink = 0x202134,
  white = 0xfffaf6;
function part(parent, shape, color, x, y, z, w, h, d) {
  if (!materials.has(color))
    materials.set(
      color,
      new T.MeshStandardMaterial({ color, roughness: 0.65 }),
    );
  const mesh = new T.Mesh(shape, materials.get(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  mesh.castShadow =
    shape === capsule || (shape === sphere && w > 0.28 && h > 0.12);
  parent.add(mesh);
  return mesh;
}
function oval(parent, color, x, y, z, w, h = w, d = w) {
  return part(
    parent,
    Math.max(w, h, d) < 0.17 ? detail : sphere,
    color,
    x,
    y,
    z,
    w,
    h,
    d,
  );
}
function pivot(parent, x, y, z = 0) {
  const group = new T.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function face(model, skin, hair, cut, { head, radius, eye }) {
  const r = radius,
    w = r * 1.04;
  const root = pivot(model, 0, head);
  oval(root, skin, 0, 0, 0, w, r, 0.96 * r);
  for (const s of sides) {
    oval(root, skin, s * w, -0.06 * r, 0, 0.15 * r, 0.21 * r, 0.135 * r);
    oval(
      root,
      ink,
      s * w * 0.374,
      -0.045 * r,
      0.889 * r,
      eye,
      eye * 1.31,
      eye * 0.56,
    );

    oval(root, white, s * w * 0.374 - 0.014, 0.025, 0.935 * r, 0.017);
    oval(
      root,
      0xf78e90,
      s * w * 0.6,
      -0.29 * r,
      0.74 * r,
      0.055,
      0.027,
      0.024,
    ).rotation.y = s * 0.62;
  }
  part(root, smile, 0x793737, 0, -0.255 * r, 0.905 * r, r, r, r).rotation.set(
    -0.37,
    0,
    -Math.PI / 2 - 0.925,
  );
  // Tilt the hairline up over the forehead and down at the nape.
  oval(
    root,
    hair,
    0,
    0.4 * r,
    -0.16 * r,
    1.065 * w,
    0.735 * r,
    1.065 * r,
  ).rotation.x = -0.41;
  oval(
    root,
    hair,
    -0.31 * w,
    0.68 * r,
    0.55 * r,
    0.7 * w,
    0.275 * r,
    0.345 * r,
  ).rotation.z = 0.31;
  if (cut === 1) {
    oval(root, hair, 0, -0.08 * r, -0.54 * r, 1.09 * w, 1.07 * r, 0.64 * r);
    for (const s of sides)
      oval(
        root,
        hair,
        s * 0.94 * w,
        -0.07 * r,
        0,
        0.217 * w,
        0.85 * r,
        0.57 * r,
      );
  } else if (cut === 2) {
    oval(root, hair, 0, 0.24 * r, -1.12 * r, 0.43 * r, 0.45 * r, 0.42 * r);
    oval(
      root,
      hair,
      0,
      -0.27 * r,
      -1.38 * r,
      0.39 * r,
      0.82 * r,
      0.375 * r,
    ).rotation.x = 0.27;
  } else if (cut === 3) {
    oval(root, hair, 0, r, -0.64 * r, 0.49 * r);
  } else if (cut === 4) {
    for (let i = -2; i <= 2; i++)
      oval(
        root,
        hair,
        i * 0.385 * w,
        (0.85 - i * i * 0.083) * r,
        0.3 * r,
        0.39 * r,
      );
  }
}

function blazer(model, jacket, ceo, { hip, shoulder, width }) {
  const h = shoulder - hip,
    depth = width * 0.68;
  // Shirt and lapels follow the front of the jacket.
  const chest = pivot(model, 0, hip + h * 0.69, depth * 0.948);
  chest.rotation.x = -0.2;
  oval(chest, white, 0, 0, 0, width * 0.44, h * 0.327, 0.034);
  for (const s of sides) {
    const lapel = oval(
      chest,
      new T.Color(jacket).lerp(new T.Color(white), 0.13).getHex(),
      s * width * 0.417,
      0,
      0.006,
      width * 0.135,
      h * 0.324,
      0.031,
    );
    lapel.rotation.z = -s * 0.44;
  }
  const tie = ceo ? 0xffa337 : ink;
  oval(chest, tie, 0, h * 0.14, 0.038, 0.037, 0.036, 0.018);
  oval(chest, tie, 0, -h * 0.092, 0.039, 0.029, h * 0.206, 0.016);
}

export function createCharacterModel(color, index, { name = "" } = {}) {
  const model = new T.Group();
  const ceo = index === 0;
  const id = ceo
    ? 0
    : index + Array.from(name).reduce((n, c) => n + c.charCodeAt(0), 0);
  const { hip, shoulder, width, limb } = dims;
  const hair = ceo
    ? 0x182031
    : [0x422937, 0x9a4932, 0x302239, 0xd88d43, 0x59342a, 0x202938][
        (id + index) % 6
      ];
  const skin = [0xf3b389, 0xa76549, 0xffceaa, 0xd89063][id % 4];
  const coat = ceo ? 0x182d50 : color;
  const pants = ceo ? coat : index % 2 ? 0x344360 : 0x283644;
  const height = shoulder - hip;
  part(
    model,
    capsule,
    coat,
    0,
    hip + height / 2,
    0,
    width,
    (height + 0.17) / 4,
    width * 0.68,
  );
  oval(model, skin, 0, shoulder, 0, width * 0.41, 0.166, width * 0.4);
  if (ceo || name.endsWith("· VIP")) blazer(model, coat, ceo, dims);
  face(model, skin, hair, ceo ? 0 : index % 5, dims);
  if (
    [
      "Ivy · Secretary",
      "Mei · Reception",
      "Mia",
      "Lina",
      "Amir",
      "Zara",
    ].includes(name)
  ) {
    const y = dims.head + 0.29;
    const brim = part(model, hatBrim, white, 0, y, -0.04, 1, 1, 1);
    brim.rotation.x = Math.PI / 2;
    const cap = part(model, hatCone, 0xd62037, 0, y, -0.04, 0.397, 0.51, 0.397);
    const pom = oval(model, white, 0.31, y + 0.49, -0.04, 0.105);
    for (const mesh of [brim, cap, pom]) mesh.userData.santa = true;
  }

  const legs = sides.map((s) => {
    const leg = pivot(model, s * 0.13, hip);
    const length = hip + 0.04;
    part(
      leg,
      capsule,
      pants,
      0,
      0.075 + length / 2 - hip,
      0,
      limb * 1.09,
      length / 4,
      limb * 1.19,
    );
    oval(leg, ink, 0, 0.081 - hip, 0.041, limb * 1.13, 0.081, limb * 1.65);
    return leg;
  });
  const hands = [];
  const arms = sides.map((s) => {
    const arm = pivot(model, s * (width + limb * 0.61), shoulder);
    const length = height - 0.01;
    part(arm, capsule, coat, 0, -length / 2, 0, limb, length / 4, limb);
    const palm = oval(
      arm,
      skin,
      0,
      -length,
      0.033,
      limb * 0.94,
      limb * 1.1,
      limb * 0.96,
    );
    hands.push(palm);
    return arm;
  });
  const prop = box(0, 0, 0, 1, 1, 1, 0xffffff, model);
  const block = prop.geometry;
  const grip = part(prop, handle, 0xffffff, 0, 0, -0.5, 1, 1, 1);
  grip.rotation.y = Math.PI / 2;
  const drink = oval(prop, 0x613925, 0, 0.5, 0, 0.43, 0.015, 0.43);
  prop.visible = false;
  // Follow the palm in model coordinates so carried items remain upright.
  function pose(state, coffee) {
    prop.geometry = coffee ? mug : block;
    grip.visible = drink.visible = coffee;
    const arm = arms[1];
    prop.position
      .copy(hands[1].position)
      .applyQuaternion(arm.quaternion)
      .add(arm.position);
    prop.position.z += coffee ? 0.16 : limb + 0.024;
    if (state === "mop" || state === "empty") prop.position.y = 0.806;
    else if (coffee) prop.position.y += 0.053;
    else if (state === "papers") prop.position.y += limb;
  }
  return { model, legs, arms, hands, prop, pose };
}
