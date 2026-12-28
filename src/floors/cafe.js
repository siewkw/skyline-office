import * as T from "three";
import { box, dark } from "../scene/world";
import { disc, shape } from "../scene/shapes";
import { done, reward } from "../game/rewards";
import { seasonal } from "../scene/seasonal";
import { target } from "../furniture/seats";
import { player, person, tick } from "../characters/people";
import {
  bake,
  brass,
  cream,
  glass,
  glow,
  pine,
  red,
  sign,
  walnut,
} from "./design";
import { cafeClosed, food, hold, menu } from "./orders";

// Align the opening with whole half-metre rows of floorboards.
const well = { x: 8, front: -4, back: -8, width: 2.6 };

function downStairs(floor) {
  const { x, front, back, width } = well;
  const mid = (front + back) / 2;
  const length = front - back;
  const group = new T.Group();
  floor.group.add(group);
  const block = (...args) => box(...args, group);
  const count = 9, drop = 0.15, run = 0.36;
  const depth = count * drop;
  const lining = 0x482820;
  block(x, -depth - 0.06, mid, width, 0.12, length, 0x321c19);
  block(x, -depth / 2, back + 0.04, width, depth, 0.08, lining);
  for (let i = 0; i < count; i++) {
    const y = -i * drop;
    const z = front - (i + 0.5) * run;
    block(x, (y - depth) / 2 - 0.03, z, width - 0.16, depth + y - 0.06, run, walnut);
    block(x, y - 0.03, z, width - 0.16, 0.06, run, 0xe1a46b);
    block(x, y + 0.003, z - run / 2 + 0.04, width - 0.35, 0.006, 0.026, glow);
  }

  for (const side of [-1, 1]) {
    const u = x + side * (width / 2 - 0.04);
    block(u, -depth / 2, mid, 0.08, depth, length, lining);
    block(u, 0.52, mid, 0.045, 0.96, length, glass);
    block(u, 1.04, mid, 0.09, 0.08, length, brass);
    for (const z of [front, mid, back])
      block(u, 0.52, z, 0.08, 1.04, 0.08, brass);
  }
  block(x, 0.52, back, width - 0.16, 0.96, 0.045, glass);
  block(x, 1.04, back, width, 0.08, 0.09, brass);
  const label = "OFFICE ↓ 38F";
  sign(group, x, 1.42, back, 3, 0.75, (c, h) => {
    c.font = "bold 185px system-ui";
    c.fillText(label, 768, h / 2, 1420);
  });
  bake(group);

  // Stop walkers at the lip. Clicks on the opening also route to the entry.
  floor.obstacles.push([x, mid, width, length]);
  const portal = { x, z: front + 0.5, to: "office", label, radius: 0.62, exitRadius: 1.65 };
  floor.portals.push(portal);
  target(x, 0, mid + 0.5, width, 0.15, length + 1, { portal }, floor.interactables);
  target(x, 1.42, back, 3, 0.85, 1.3, { portal }, floor.interactables);
}

function architecture(g) {
  const block = (...args) => box(...args, g);
  const { x, front, back, width } = well;
  const left = x - width / 2, right = x + width / 2;
  const sides = [[-11, left], [right, 11]];
  for (const [start, end] of sides)
    block((start + end) / 2, -0.28, 0, end - start, 0.5, 18, walnut);
  for (const [start, end] of [[-9, back], [front, 9]])
    block(x, -0.28, (start + end) / 2, width, 0.5, end - start, walnut);

  const boards = new T.InstancedMesh(
    new T.BoxGeometry(1, 0.08, 0.493),
    new T.MeshStandardMaterial(),
    36 + (front - back) * 2,
  );
  let index = 0;
  for (let i = 0; i < 36; i++) {
    const z = i * 0.5 - 8.75;
    const color = new T.Color([0xd59868, 0xe5a872, 0xd99d70, 0xefba86, 0xdba072][i % 5]);
    for (const [start, end] of z > back && z < front ? sides : [[-11, 11]]) {
      const matrix = new T.Matrix4().makeScale(end - start - 0.01, 1, 1);
      boards.setMatrixAt(index, matrix.setPosition((start + end) / 2, -0.04, z));
      boards.setColorAt(index++, color);
    }
  }
  boards.receiveShadow = true;
  g.add(boards);
  for (const side of [-1, 1]) {
    const h = side < 0 ? 4.9 : 0.65;
    block(0, h / 2, 9 * side, 22, h, 0.06, glass);
    block(11 * side, h / 2, 0, 0.06, h, 18, glass);
    for (const y of [0.23, h]) {
      block(0, y, 9 * side, 22, y === 0.23 ? 0.46 : 0.1, 0.16, walnut);
      block(11 * side, y, 0, 0.16, y === 0.23 ? 0.46 : 0.1, 18, walnut);
    }
    for (let i = 0; i <= 8; i++) {
      block(i * 2.75 - 11, h / 2, 9 * side, 0.09, h, 0.12, dark);
      block(11 * side, h / 2, i * 2.25 - 9, 0.12, h, 0.09, dark);
    }
  }
  for (const x of [-7, -1, 5])
    for (const z of [-3, 2.5]) {
      disc(g, walnut, x, 4.3, z, 0.022, 1.45);
      disc(g, brass, x, 3.6, z, 0.13, 0.19);
      shape(g, pine, x, 3.4, z, 0.43, 0.34, 0.43);
      disc(g, brass, x, 3.32, z, 0.44, 0.07);
      shape(g, glow, x, 3.24, z, 0.28, 0.19, 0.28);
    }
}
function counter(g, floor) {
  const block = (...args) => box(...args, g);
  block(-2, 2.5, -8.86, 10, 5, 0.2, walnut);
  block(-2, 0.55, -5.8, 10, 1.1, 1.42, pine);
  for (let i = 0; i < 50; i++)
    block(i * 0.2 - 6.9, 0.55, -5.08, 0.105, 0.97, 0.06, 0x287161);
  block(-2, 1.12, -5.8, 10.2, 0.15, 1.55, cream);
  block(-2, 0.14, -5, 10, 0.06, 0.07, brass);
  floor.obstacles.push([-2, -5.8, 10.2, 1.55]);
  sign(
    g,
    -2,
    3.18,
    -8.02,
    8.8,
    2.8,
    (c, h) => {
      c.font = "bold 52px system-ui";
      c.fillStyle = "#ffcf89";
      c.fillText("S K Y L I N E    /    C A F E", 768, 72);
      c.font = "600 40px system-ui";
      c.fillStyle = "#fff4db";
      menu.forEach(({ name, price }, i) => {
        const x = i < 4 ? 54 : 800,
          y = 153 + (i % 4) * 82;
        c.textAlign = "left";
        c.fillText(name, x, y, 525);
        c.textAlign = "right";
        c.fillText("RM " + price, x + 675, y);
      });
    },
    0,
  );
  for (const rect of [
    [-2, 1, -5.8, 10.2, 2, 1.6],
    [-2, 3.18, -8.02, 8.8, 2.7, 1.3],
    [-2, 1, -7.05, 1.35, 2.3, 1.3],
  ])
    target(...rect, { menu: true }, floor.interactables);
  const chrome = 0xbccbd3;
  block(-5, 1.75, -6.05, 2.3, 1.1, 0.68, dark);
  block(-5, 2.12, -5.72, 2.36, 0.45, 0.66, chrome);
  block(-5, 1.26, -5.65, 2.4, 0.12, 0.96, chrome);
  for (const x of [-5.6, -4.8]) {
    disc(g, brass, x, 1.85, -5.51, 0.18, 0.14);
    block(x + 0.18, 1.76, -5.43, 0.43, 0.066, 0.08, dark);
    disc(g, cream, x, 1.45, -5.54, 0.14, 0.26);
    shape(g, pine, x, 2.12, -5.38, 0.09, 0.09, 0.03);
    for (let i = 0; i < 3; i++)
      disc(g, cream, x, 2.42 + i * 0.104, -5.89, 0.16, 0.16);
  }
  block(-4, 1.65, -5.49, 0.05, 0.59, 0.05, chrome).rotation.z = 0.37;
  block(0.94, 1.73, -5.8, 3.66, 1.07, 1.29, glass);
  for (const x of [-0.88, 2.76])
    for (const z of [-6.43, -5.17]) block(x, 1.74, z, 0.05, 1.08, 0.05, brass);
  for (const y of [1.23, 1.75, 2.28]) {
    block(0.94, y, -5.8, 3.68, 0.04, 1.32, y > 2 ? glass : cream);
    block(0.94, y, -5.14, 3.68, 0.047, 0.04, brass);
  }
  for (let i = 0; i < 12; i++) {
    const pastry = food(menu[4 + (i % 4)]);
    pastry.position.set(
      -0.54 + (i % 6) * 0.59,
      1.34 + (i >= 6 ? 0.52 : 0),
      -5.57,
    );
    g.add(pastry);
  }
}
function seating(g, floor) {
  const chair = (x, z, s) => {
    const id = "cafe-" + floor.seats.length;
    floor.seats.push({
      id,
      x,
      z,
      approach: z,
      angle: s > 0 ? Math.PI : 0,
      height: 0.58,
      cafe: true,
    });
    target(x, 0.62, z, 0.96, 1.28, 0.95, { seatId: id }, floor.interactables);
    disc(g, walnut, x, 0.29, z, 0.085, 0.54);
    disc(g, brass, x, 0.055, z, 0.34, 0.08);
    disc(g, pine, x, 0.48, z, 0.43, 0.2);
    box(x, 0.92, z + s * 0.36, 0.78, 0.76, 0.13, pine, g);
    box(x, 1.31, z + s * 0.36, 0.79, 0.045, 0.14, brass, g);
  };
  for (const x of [-7, -1, 5])
    for (const z of [0, 5]) {
      disc(g, 0xb46445, x, 0.012, z, 2.13, 0.024);
      disc(g, 0xf4d8aa, x, 0.028, z, 2.03, 0.012);
      disc(g, walnut, x, 0.45, z, 0.14, 0.9);
      disc(g, brass, x, 0.08, z, 0.46, 0.1);
      disc(g, walnut, x, 0.9, z, 0.97, 0.12);
      disc(g, 0xf5bc80, x, 0.967, z, 0.94, 0.03);
      floor.obstacles.push([x, z, 1.77, 1.77]);
      for (const s of [-1, 1]) chair(x, z + s * 1.5, s);
    }
  box(-9, 0.94, -8.25, 3.6, 0.14, 1.2, walnut, g);
  floor.obstacles.push([-9, -8.25, 3.6, 1.2]);
  for (const x of [-10, -8.5]) chair(x, -7, 1);
}
const festiveShape = new T.SphereGeometry(1, 6, 4);
function festive(g) {
  const bead = (...args) => shape(...args, festiveShape);
  const baubles = [red, brass, 0x44c5da, glow];
  function garland(x, y, z, length) {
    for (let i = 0; i <= length * 5; i++) {
      const v = y - 0.26 * Math.abs(Math.sin((i * Math.PI) / 17));
      bead(g, i % 2 ? pine : 0x207456, x + i * 0.2, v, z, 0.19, 0.13, 0.12);
      if (i % 2 === 0)
        bead(g, glow, x + i * 0.2, v - 0.08, z + 0.09, 0.059, 0.059, 0.059);
    }
  }
  garland(-11, 4.76, -8.68, 22);
  garland(-6.9, 1, -4.94, 9.8);
  for (const x of [-8.7, 4.7, 9]) {
    for (let i = 0; i < 24; i++)
      bead(
        g,
        pine,
        x + 0.62 * Math.sin((i * Math.PI) / 12),
        3 + 0.62 * Math.cos((i * Math.PI) / 12),
        -8.7,
        0.18,
        0.18,
        0.18,
      );
    for (const s of [-1, 1])
      bead(g, red, x + s * 0.16, 2.42, -8.48, 0.24, 0.14, 0.11).rotation.z =
        s * 0.38;
  }
  for (const x of [-7, -1, 5])
    for (const z of [0, 5]) {
      disc(g, red, x, 1.12, z, 0.117, 0.27);
      bead(g, glow, x, 1.33, z, 0.056, 0.12, 0.056);
      for (let i = 0; i < 9; i++)
        bead(
          g,
          i % 3 ? pine : red,
          x + 0.19 * Math.sin(i),
          1.04,
          z + 0.19 * Math.cos(i),
          0.09,
          0.07,
          0.09,
        );
    }
  for (let i = 0; i < 3; i++)
    disc(g, red, -3.45, 1.35 + i * 0.16, -5.5, 0.17, 0.3);
  for (let i = 0; i < 90; i++) {
    const z = i * 0.2 - 9,
      y = 4.58 - 0.38 * Math.abs(Math.sin((i * Math.PI) / 15));
    bead(g, pine, -10.85, y, z, 0.12, 0.1, 0.16);
    if (i % 2 === 0) bead(g, glow, -10.75, y - 0.09, z, 0.07, 0.07, 0.07);
  }
  const tree = new T.Group();
  g.add(tree);
  tree.position.set(9, 0, 4);
  disc(tree, walnut, 0, 0.4, 0, 0.29, 0.8);
  for (let i = 0; i < 4; i++) {
    const r = 1.62 - i * 0.29;
    shape(
      tree,
      i % 2 ? pine : 0x257456,
      0,
      1.31 + i * 0.79,
      0,
      r,
      1.72,
      r,
      new T.ConeGeometry(1, 1, 18),
    );
    for (let j = 0; j < 26; j++) {
      const a = j * 2.4,
        h = 0.12 + j * 0.018,
        d = r * (1 - h / 1.72);
      bead(
        tree,
        baubles[j % 4],
        d * Math.sin(a),
        0.45 + i * 0.79 + h,
        d * Math.cos(a),
        0.096,
        0.096,
        0.096,
      );
    }
  }
  const star = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5,
      r = i % 2 ? 0.21 : 0.49;
    star[i ? "lineTo" : "moveTo"](Math.sin(a) * r, Math.cos(a) * r);
  }
  shape(
    tree,
    glow,
    0,
    4.7,
    0,
    1,
    1,
    1,
    new T.ExtrudeGeometry(star, { depth: 0.1, bevelEnabled: false }),
  ).rotation.y = 0.38;
  bake(tree);
  bake(g);
}

export const cafe = {
  id: "cafe",
  number: 39,
  name: "Skyline Cafe",
  subtitle: "Coffee & pastries",
  bounds: [-10.5, 10.5, -8.5, 8.5],
  spawn: { x: well.x, z: well.front + 3 },
  counter: { x: -2, y: 1.1, z: -5.8 },
  build() {
    const g = this.group;
    architecture(g);
    bake(g);
    const furniture = new T.Group();
    g.add(furniture);
    counter(furniture, this);
    seating(furniture, this);
    // The planter stays put when the seasonal tree is packed away.
    disc(furniture, walnut, 9, 0.16, 4, 1.2, 0.32);
    disc(furniture, pine, 9, 0.33, 4, 1.1, 0.06);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4;
      shape(
        furniture,
        i % 2 ? pine : 0x609751,
        9 + 0.55 * Math.sin(a),
        0.57,
        4 + 0.55 * Math.cos(a),
        0.24,
        0.48,
        0.25,
      ).rotation.z = 0.66 * Math.sin(a);
    }
    this.obstacles.push([9, 4, 2.6, 2.6]);
    bake(furniture);
    for (const mesh of furniture.children)
      if (mesh.material.vertexColors) mesh.castShadow = true;
    this.holiday = new T.Group();
    g.add(this.holiday);
    festive(this.holiday);
    downStairs(this);
    this.light = new T.HemisphereLight(0xffefdb, 0xffc497, 0.72);
    this.closedSign = new T.Group();
    sign(this.closedSign, 0.94, 2.76, -5.35, 2.85, 0.96, (c, h) => {
      c.font = "bold 316px system-ui";
      c.fillText("Closed", 768, h / 2);
    }, 0);
    g.add(this.light, this.closedSign);
    this.barista = person("Bea", -2, -7, 0x347853, this.actors, g);
    this.visitors = ["Lea", "Ben", "Iris", "Jin", "Sam", "Ari"].map(
      (name, i) => {
        const a = person(
          name,
          7 + (i % 3),
          -2 + Math.floor(i / 3),
          [red, pine, 0xc87e26, 0x694faa, 0x4079a6, 0xce597b][i],
          this.actors,
          g,
        );
        a.wait = i * 2;
        a.model.visible = false;
        return a;
      },
    );
  },
  syncHours() {
    const closed = cafeClosed();
    if (this.closed === closed) return;
    this.closed = this.closedSign.visible = closed;
    this.light.color.set(closed ? 0xffbb83 : 0xffefdb);
    this.light.intensity = closed ? 0.42 : 0.72;
    this.barista.model.visible = !closed;
    if (!closed) return;
    this.visitors.forEach((a, i) => {
      a.model.visible = false;
      a.seat = a.exit = null;
      a.path = [];
      a.state = "idle";
      a.wait = i * 2;
      a.p.set(7 + (i % 3), 0, -2 + Math.floor(i / 3));
      for (const mesh of Object.values(a.held ?? {})) mesh.visible = false;
    });
  },
  onEnter() {
    this.syncHours();
    this.barista.wave = 2;
    for (const m of Object.values(player.held ?? {})) m.visible = true;
  },
  onExit() {
    for (const m of Object.values(player.held ?? {})) m.visible = false;
  },
  update(dt, t) {
    this.holiday.visible = seasonal.christmas;
    this.syncHours();
    tick(dt, t, this.closed ? [player] : this.actors);
    if (player.state === "sit" && !done.has(0)) reward("Seat taken", 0, 0, 0);
    if (this.closed) return;
    this.visitors.forEach((a, i) => {
      if (a.state === "walk" || a.wait > 0) return;
      if (a.state === "order") {
        hold(a, menu[(i + a.round) % 8]);
        const available = this.seats.filter(
          (s) => !this.actors.some((b) => b.seat === s),
        );
        const seat = available[(i * 2 + a.round) % available.length];
        if (!seat) return;
        a.go(seat.x, seat.z, "sit", 18 + i, seat.angle);
        a.seat = seat;
      } else {
        a.model.visible = true;
        a.round = (a.round ?? -1) + 1;
        for (const mesh of Object.values(a.held ?? {})) mesh.visible = false;
        a.go(-5.75 + i * 1.5, -4.5, "order", 1.8, Math.PI);
      }
    });
  },
};
