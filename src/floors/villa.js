import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { box, dark, white } from "../scene/world";
import { disc, shape } from "../scene/shapes";
import { climate, phase } from "../scene/atmosphere";
import { player, tick } from "../characters/people";
import { target } from "../furniture/seats";
import { bake, brass, cream, doorway, glass, pine, walnut } from "./design";

const stone = 0xe2cbb2,
  linen = 0xf5e5d3,
  taupe = 0xb48b72,
  bronze = 0x563a31,
  oak = 0xa76240,
  ink = 0x182533;
const rounded = new RoundedBoxGeometry(1, 1, 1, 1, 0.14);

function flooring(g) {
  // Split the terrace boards at the coping so water sits below deck level.
  const rows = [];
  for (let i = 0; i < 44; i++)
    rows.push([
      -16.6,
      16.6,
      -10.75 + i / 2,
      0.495,
      [0xcc936b, 0xd59e76, 0xc68a60][i % 3],
    ]);
  for (let i = 0; i < 18; i++) {
    const z = -15.375 + i / 4;
    for (const [l, r] of i >= 2 && i < 16
      ? [
          [-16.6, 5.75],
          [15.25, 16.6],
        ]
      : [[-16.6, 16.6]])
      rows.push([l, r, z, 0.237, [oak, 0xbb7850, 0xb77145][i % 3]]);
  }
  const boards = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial(),
    rows.length,
  );
  rows.forEach(([l, r, z, d, color], i) => {
    boards.setMatrixAt(
      i,
      new T.Matrix4()
        .makeScale(r - l, 0.1, d)
        .setPosition((l + r) / 2, -0.05, z),
    );
    boards.setColorAt(i, new T.Color(color));
  });
  boards.receiveShadow = true;
  g.add(boards);
  box(0, -0.31, -2.25, 33.2, 0.42, 26.5, bronze, g);
}

// Two crossing wave patterns break up reflected light over the submerged lamps.
function poolSurface() {
  const water = new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, warmth: { value: 0 } },
    vertexShader: `
      varying vec2 point;
      void main() {
        point = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 point;
      uniform float time, warmth;
      void main() {
        float wave = sin(point.x*5. + sin(point.y*8. + time)) +
                     sin(point.y*15. + sin(point.x*4. - time) + time);
        float shimmer = smoothstep(1.45, 2., wave);
        vec2 offset = vec2(mod(point.x + 2.25, 2.25) - 1.125, point.y + 1.38);
        float glow = exp(-2.4 * dot(offset, offset));
        vec3 color = mix(vec3(.025,.60,.65), vec3(.008,.19,.29), warmth);
        color += .14 * shimmer + .026 * wave + vec3(.85,.57,.19) * glow * warmth;
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const surface = new T.Mesh(new T.PlaneGeometry(9, 3), water);
  surface.rotation.x = -Math.PI / 2;
  surface.position.set(10.5, -0.03, -13.25);
  return surface;
}

function furnish(floor) {
  const g = floor.group;
  const block = (...args) => box(...args, g);
  const cushion = (x, y, z, w, h, d, c) =>
    shape(g, c, x, y, z, w, h, d, rounded);
  const stop = (...rect) => floor.obstacles.push(rect);
  const { warm, fire, poolLight } = floor;
  function seat(kind, x, z, angle, height, approach = z, w = 0.94, d = 0.94) {
    const id = kind + "-" + floor.seats.length;
    floor.seats.push({
      id,
      x,
      z,
      angle,
      height,
      approach,
      sofa: approach !== z,
      villa: true,
    });
    target(x, 0.65, z, w, 1.3, d, { seatId: id }, floor.interactables);
  }
  function rug(x, z, w, d, c) {
    block(x, 0.008, z, w, 0.016, d, c);
    block(x, 0.019, z, w - 0.32, 0.006, d - 0.32, linen);
    block(x, 0.025, z, w - 0.42, 0.006, d - 0.42, c);
    for (let i = 1; i < d * 5 - 1; i++)
      block(x, 0.029, z - d / 2 + i / 5, w - 0.65, 0.002, 0.015, linen);
  }
  function palm(x, z, h = 1) {
    stop(x, z, 0.85, 0.85);
    disc(g, stone, x, 0.34, z, 0.45, 0.68);
    disc(g, brass, x, 0.66, z, 0.46, 0.05);
    disc(g, bronze, x, 0.7, z, 0.4, 0.04);
    disc(g, walnut, x, 0.7 + h / 2, z, 0.055, h);
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4;
      shape(
        g,
        [pine, 0x508445, 0x267358][i % 3],
        x + 0.32 * Math.sin(a),
        0.7 + h + (i % 4) * 0.12,
        z + 0.32 * Math.cos(a),
        0.16,
        0.6,
        0.09,
      ).rotation.set(1.4 - (i % 4) * 0.28, a, 0, "YXZ");
    }
  }
  function table(x, z, w, d, h, top, base) {
    stop(x, z, w, d);
    for (const s of [-1, 1])
      block(x + s * w * 0.34, (h - 0.14) / 2, z, 0.24, h - 0.14, d * 0.8, base);
    cushion(x, h - 0.07, z, w, 0.14, d, top);
  }
  function chair(kind, x, z, angle, h = 0.56) {
    const stool = kind === "stool",
      study = kind === "study";
    disc(g, bronze, x, 0.045, z, 0.36, 0.09);
    disc(g, brass, x, (h - 0.1) / 2, z, 0.075, h - 0.1);
    cushion(x, h - 0.1, z, 0.86, 0.2, 0.8, study ? dark : cream).rotation.y =
      angle;
    cushion(
      x - Math.sin(angle) * 0.38,
      h + (study ? 0.36 : 0.14),
      z - Math.cos(angle) * 0.38,
      0.87,
      study ? 0.92 : stool ? 0.34 : 0.56,
      0.14,
      study ? ink : walnut,
    ).rotation.y = angle;
    seat(kind, x, z, angle, h);
  }
  function lamp(x, y, z) {
    disc(g, brass, x, y + 0.03, z, 0.23, 0.06);
    disc(g, brass, x, y + 0.35, z, 0.045, 0.6);
    disc(g, warm, x, y + 0.7, z, 0.31, 0.4);
  }

  // Glazing and recessed lighting. Leave wide gaps for the sliding doors.
  for (const s of [-1, 1]) {
    block(s * 16.58, 1.65, 0, 0.04, 3.3, 22, glass);
    block(s * 8.95, 1.65, 10.94, 15.26, 3.3, 0.04, glass);
    stop(s * 8.95, 10.94, 15.26, 0.04);
    block(s * 1.24, 1.62, 10.89, 0.16, 3.24, 0.22, walnut);
    block(s * 16.52, 0.06, 0, 0.06, 0.12, 21.9, warm);
    for (let i = 1; i <= 5; i++) {
      block(s * 3.25 * i, 1.65, 10.91, 0.045, 3.3, 0.06, bronze);
      block(s * 16.52, 1.65, i * 4 - 11, 0.06, 3.3, 0.06, bronze);
    }
    palm(s * 2.45, 9.8, 0.75);
  }
  block(0, 3.32, 10.89, 2.64, 0.16, 0.22, walnut);
  block(0, 0.015, 10.5, 2.32, 0.03, 0.9, stone);
  for (const [x, w] of [
    [-11.8, 9.6],
    [0, 6],
    [11.55, 10.1],
  ]) {
    block(x, 1.65, -11, w, 3.3, 0.05, glass);
    block(x, 3.32, -11, w, 0.04, 0.1, warm);
    for (const s of [-1, 0, 1])
      block(x + (s * w) / 2, 1.65, -10.94, 0.06, 3.3, 0.07, bronze);
    stop(x, -11, w, 0.08);
  }
  block(0, 0.52, -15.5, 33.2, 1.04, 0.04, glass);
  block(0, 1.06, -15.5, 33.2, 0.04, 0.06, brass);

  // Living room
  rug(-8, 2.6, 10, 8, 0xd2b799);
  stop(-7.5, 5.5, 6, 1.6);
  block(-7.5, 0.15, 5.5, 6, 0.25, 1.6, walnut);
  cushion(-7.5, 0.8, 6.14, 6, 1.14, 0.35, taupe);
  for (const x of [-9.5, -7.5, -5.5]) {
    cushion(x, 0.46, 5.35, 1.99, 0.38, 1.32, linen);
    cushion(x, 1, 5.98, 1.94, 0.82, 0.26, cream);
    seat("sofa", x, 5.25, Math.PI, 0.65, 4, 1.95, 1.55);
  }
  stop(-11.25, 4.5, 1.5, 3.6);
  block(-11.25, 0.15, 4.5, 1.5, 0.25, 3.6, walnut);
  cushion(-11.25, 0.46, 4.5, 1.5, 0.38, 3.6, linen);
  cushion(-11.86, 0.84, 4.5, 0.28, 0.84, 3.6, taupe);
  for (const [x, c] of [
    [-11.25, pine],
    [-10.55, oak],
    [-4.9, pine],
  ])
    cushion(x, 0.99, 5.6, 0.66, 0.68, 0.28, c).rotation.z = 0.18;
  table(-8, 1.45, 3.4, 1.6, 0.55, white, walnut);
  for (let i = 0; i < 4; i++)
    block(-9 + i * 0.62, 0.552, 1.45, 0.02, 0.004, 1.47, stone).rotation.y =
      0.5;
  for (let i = 0; i < 3; i++)
    block(
      -7.2,
      0.59 + i * 0.07,
      1.4,
      0.72,
      0.07,
      0.48,
      [pine, cream, oak][i],
    ).rotation.y = i * 0.16;
  shape(g, brass, -8.6, 0.69, 1.5, 0.43, 0.14, 0.43);
  disc(g, bronze, -8.6, 0.82, 1.5, 0.29, 0.025);
  stop(-15.5, 2.5, 1.45, 6);
  block(-16.1, 1.78, 2.5, 0.25, 3.56, 6, stone);
  block(-15.4, 0.46, 2.5, 1.15, 0.92, 6, walnut);
  block(-14.81, 0.47, 2.5, 0.04, 0.65, 3.8, ink);
  block(-15.9, 2.22, 2.5, 0.15, 2.24, 4.55, ink);
  block(-15.81, 2.22, 2.5, 0.03, 2.08, 4.39, dark);
  for (let i = 0; i < 21; i++)
    shape(
      g,
      fire,
      -14.77,
      0.34,
      0.8 + i * 0.17,
      0.04,
      0.13 + 0.085 * Math.sin(i * 4),
      0.12,
    );
  palm(-15, 7);
  palm(-15, -1.5);

  // Waterfall island, espresso counter and wine niche
  stop(7.5, 2, 5, 1.6);
  block(7.5, 0.55, 2, 4.6, 1.1, 1.4, oak);
  block(7.5, 1.17, 2, 5, 0.14, 1.6, white);
  block(6.15, 1.245, 2, 1.12, 0.012, 0.76, bronze);
  block(6.15, 1.253, 2, 1, 0.006, 0.64, dark);
  disc(g, brass, 6.15, 1.48, 1.48, 0.04, 0.48);
  block(6.15, 1.72, 1.68, 0.08, 0.08, 0.44, brass);
  disc(g, bronze, 8.85, 1.3, 2, 0.42, 0.12);
  for (let i = 0; i < 5; i++)
    shape(
      g,
      i % 2 ? 0xe59836 : 0x9bb744,
      8.85 + 0.24 * Math.cos(i * 1.26),
      1.49,
      2 + 0.24 * Math.sin(i * 1.26),
      0.14,
      0.14,
      0.14,
    );
  for (const x of [5.1, 9.9]) block(x, 0.55, 2, 0.2, 1.1, 1.6, white);
  for (const z of [1.5, 2.5]) chair("stool", 4.25, z, Math.PI / 2, 0.78);
  chair("stool", 6, 3.5, Math.PI, 0.78);
  stop(15.6, 3, 1.7, 9);
  block(16.35, 1.7, 3, 0.2, 3.4, 9, walnut);
  for (let i = 0; i < 9; i++) {
    const z = i - 1;
    block(15.5, 0.5, z, 1.5, 1, 0.985, walnut);
    block(15.62, 2.91, z, 1.26, 0.98, 0.985, oak);
    block(14.72, 0.8, z, 0.06, 0.05, 0.45, brass);
  }
  block(15.5, 1.07, 3, 1.6, 0.14, 9, stone);
  block(15, 2.39, 3, 0.065, 0.06, 9, warm);
  block(15.5, 1.55, 0, 0.85, 0.82, 1.1, dark);
  block(15.05, 1.82, 0, 0.08, 0.21, 1, brass);
  disc(g, white, 14.9, 1.25, 0, 0.14, 0.22);
  block(16.22, 1.75, 5, 0.06, 1.22, 3, warm);
  for (let i = 0; i < 6; i++) {
    const z = 3.9 + i * 0.42;
    disc(g, i % 2 ? pine : bronze, 15.6, 1.44, z, 0.14, 0.6);
    disc(g, brass, 15.6, 1.85, z, 0.055, 0.22);
    disc(g, cream, 15.6, 1.42, z, 0.145, 0.19);
    disc(g, glass, 15, 1.27, z, 0.025, 0.26);
    shape(g, glass, 15, 1.48, z, 0.12, 0.15, 0.12);
  }
  table(10.5, 6.5, 4, 1.45, 0.93, walnut, stone);
  for (const x of [9.5, 11.5])
    for (const s of [-1, 1])
      chair("dining", x, 6.5 + s * 1.5, s > 0 ? Math.PI : 0);
  shape(g, cream, 10.5, 1.22, 6.5, 0.25, 0.29, 0.25);
  for (let i = 0; i < 7; i++) {
    const x = 10.5 + 0.14 * Math.sin(i),
      z = 6.5 + 0.14 * Math.cos(i);
    disc(g, pine, x, 1.58, z, 0.013, 0.38);
    shape(g, i % 2 ? white : 0xe68879, x, 1.78, z, 0.13, 0.14, 0.13);
  }
  palm(15, 9);

  // Bedroom
  rug(-10, -7, 6.6, 6, 0xc2a391);
  stop(-12, -3.5, 7.5, 0.3);
  block(-12, 0.56, -3.5, 7.5, 1.12, 0.3, walnut);
  block(-12, 1.18, -3.5, 7.55, 0.12, 0.36, stone);
  stop(-10, -8, 4.4, 4.4);
  block(-10, 0.18, -8, 4.4, 0.32, 4.4, walnut);
  cushion(-10, 0.54, -8, 4.2, 0.4, 4.1, white);
  cushion(-10, 1.05, -10, 4.5, 1.6, 0.3, taupe);
  cushion(-10, 0.84, -7.6, 4.19, 0.2, 3.3, linen);
  cushion(-10, 0.97, -6.55, 4.2, 0.09, 0.94, taupe);
  for (const s of [-1, 1]) {
    cushion(-10 + s, 0.94, -9.32, 1.77, 0.37, 0.84, white);
    const x = -10 + s * 3;
    stop(x, -9.5, 1.1, 1.1);
    block(x, 0.36, -9.5, 1.1, 0.72, 1.1, walnut);
    lamp(x, 0.72, -9.5);
    seat("bed", -10 + s, -6.25, 0, 1.015, -5, 1.9, 1.1);
  }
  stop(-15.85, -7.5, 1.25, 5.4);
  block(-16.4, 1.6, -7.5, 0.15, 3.2, 5.4, walnut);
  block(-15.25, 1.6, -7.5, 0.04, 3.2, 5.4, glass);
  for (let i = 0; i <= 4; i++)
    block(-15.8, 1.6, -10.2 + i * 1.35, 1.05, 3.2, 0.08, walnut);
  block(-15.23, 3.12, -7.5, 0.06, 0.06, 5.4, warm);

  // Study
  rug(0, -7.5, 6, 5, 0x558084);
  table(0, -8, 4, 1.4, 0.91, walnut, bronze);
  chair("study", 0, -6.5, Math.PI);
  const screen = new T.MeshBasicMaterial({ color: 0x31596c });
  for (const x of [-0.72, 0.72]) {
    block(x, 1.14, -8.3, 0.09, 0.46, 0.12, ink);
    block(x, 1.65, -8.3, 1.41, 0.8, 0.1, ink);
    block(x, 1.65, -8.24, 1.34, 0.73, 0.02, screen);
  }
  block(0, 0.94, -7.55, 1.08, 0.06, 0.32, dark);
  lamp(-1.68, 0.91, -7.87);
  stop(-3.4, -7.5, 0.8, 5);
  block(-3.75, 1.65, -7.5, 0.1, 3.3, 5, walnut);
  for (let i = 0; i <= 4; i++) {
    const y = 0.06 + i * 0.8;
    block(-3.35, y, -7.5, 0.7, 0.12, 5, oak);
    if (i === 4) break;
    for (let j = 0; j < 16; j++) {
      const h = 0.35 + ((i + j) % 4) * 0.08;
      block(
        -3.36,
        y + 0.06 + h / 2,
        -9.7 + j * 0.19,
        0.47,
        h,
        0.17,
        [pine, stone, bronze, brass, ink][(i + j) % 5],
      );
    }
    shape(g, i % 2 ? brass : cream, -3.32, y + 0.34, -5.9, 0.28, 0.28, 0.28);
  }

  // Terrace and spa
  stop(10.5, -13.25, 9.5, 3.5);
  for (const x of [5.875, 15.125]) block(x, 0, -13.25, 0.25, 0.18, 3.5, stone);
  for (const z of [-14.875, -11.625]) block(10.5, 0, z, 9, 0.18, 0.25, stone);
  for (const x of [7.125, 9.375, 11.625, 13.875])
    block(x, -0.02, -11.82, 0.67, 0.025, 0.1, poolLight);
  for (const x of [0, 3]) {
    stop(x, -13.5, 1.3, 2.7);
    block(x, 0.18, -13.5, 1.3, 0.36, 2.7, walnut);
    cushion(x, 0.46, -13.5, 1.28, 0.2, 2.68, linen);
    cushion(x, 0.93, -12.68, 1.28, 0.19, 1.17, cream).rotation.x = -0.82;
    cushion(x, 0.57, -14.28, 1.29, 0.04, 0.55, pine);
    seat("lounger", x, -13.5, Math.PI, 0.56, -15.25, 1.3, 2.65);
  }
  table(1.5, -13.5, 0.85, 0.85, 0.55, white, brass);
  palm(-2.6, -14.45);
  palm(15, -9);
  palm(7, -8);
  palm(14, -3);
  stop(-13, -13.15, 4, 2.1);
  stop(-13, -15.1, 5.6, 0.22);
  block(-13, 1.2, -15.1, 5.6, 2.4, 0.22, stone);
  block(-13, 1.85, -14.91, 1.4, 0.16, 0.16, warm);
  const tub = new T.LatheGeometry(
    [
      [0, 0],
      [0.69, 0],
      [0.84, 0.14],
      [1, 0.88],
      [1, 1.03],
      [0.93, 1.07],
      [0.87, 1.03],
      [0.79, 0.56],
      [0, 0.56],
    ].map(([r, y]) => new T.Vector2(r, y)),
    36,
  );
  shape(g, white, -13, 0, -13.15, 2, 1, 1.05, tub);
  shape(
    g,
    0x9edcd8,
    -13,
    0.91,
    -13.15,
    1.71,
    0.025,
    0.9,
    new T.CylinderGeometry(1, 1, 1, 36),
  );
  block(-12.36, 1.12, -13.15, 0.54, 0.1, 1.94, oak);
  palm(-10.25, -14, 0.46);
}

export const villa = {
  id: "villa",
  number: "Home",
  name: "Modern Villa",
  subtitle: "Home",
  actors: [player],
  bounds: [-16.5, 16.5, -15.5, 10.8],
  spawn: { x: 0, z: 8.4, yaw: Math.PI },
  build() {
    doorway(this, {
      to: "office",
      spawn: { x: 0, z: 8.6, yaw: Math.PI },
      label: "Return to Skyline HQ · 38F",
    });
    this.warm = new T.MeshBasicMaterial({ color: 0xffdc99 });
    this.fire = new T.MeshBasicMaterial({ color: 0xff7524 });
    this.poolLight = new T.MeshBasicMaterial({ color: cream });
    flooring(this.group);
    furnish(this);
    bake(this.group);
    for (const mesh of this.group.children)
      if (mesh.receiveShadow && !mesh.isInstancedMesh) mesh.castShadow = true;
    this.water = poolSurface();
    this.group.add(this.water);
    this.lamps = [
      [-14, 1, 2.5],
      [-7, 1.65, -9.5],
      [-13, 1.65, -9.5],
      [14, 2, 3],
    ].map(([x, y, z]) => {
      const lamp = new T.PointLight(0xffac61, 0, 5);
      lamp.position.set(x, y, z);
      this.group.add(lamp);
      return lamp;
    });
    this.light = new T.HemisphereLight(0xffebd4, 0xffb779, 0.4);
    this.group.add(this.light);
  },
  update(dt, t) {
    tick(dt, t, this.actors);
    const wet = ["rain", "storm"].includes(climate.weather);
    const level =
      phase() === "Night" ? 1 : phase() === "Sunset" ? 0.7 : wet ? 0.55 : 0.12;
    this.light.intensity = T.MathUtils.damp(this.light.intensity, level, 2, dt);
    const heat = this.light.intensity;
    this.warm.color.setRGB(1 + heat, 0.62 + heat * 0.14, 0.29);
    this.fire.color.setRGB(
      0.85 + heat,
      0.16 + heat * 0.13 + 0.06 * Math.sin(t * 5),
      0.02,
    );
    this.poolLight.color.setRGB(0.45 + heat, 0.65 + heat * 0.22, 0.46);
    this.water.material.uniforms.time.value = t;
    this.water.material.uniforms.warmth.value = heat;
    for (const lamp of this.lamps) lamp.intensity = 3 * heat;
  },
};
