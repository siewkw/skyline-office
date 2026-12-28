import { scene, officeGroup, windowsMat, sun, skyLight } from "../scene/world";
import { officeGrid, obstacle } from "../characters/path";
import { officeSeats, officeTargets } from "../furniture/seats";
import { people, player, tick } from "../characters/people";
import { life } from "../characters/life";
import { updateCat } from "../characters/pet";
import { moments } from "../game/moments";
import { updateDecor } from "../furniture/decor";
import { updateChristmas } from "../scene/christmas";
import { doorway, stairs } from "./design";

export const office = {
  id: "office",
  number: 38,
  name: "Skyline HQ",
  subtitle: "Office",
  group: officeGroup,
  seats: officeSeats,
  interactables: officeTargets,
  actors: people,
  grid: officeGrid,
  bounds: [-16.5, 16.5, -15.5, 17.5],
  spawn: { x: 1.5, z: 2.25 },
  build() {
    // Adopt the original furniture after interior.js has finished batching.
    for (const node of [...scene.children]) {
      if (
        node === player.model ||
        node === sun ||
        node === skyLight ||
        node.material === windowsMat ||
        node.userData.shared ||
        node.userData.floor
      )
        continue;
      this.group.add(node);
    }
    stairs(this, 4, 2.25, "cafe", "CAFE ↑ 39F");
    doorway(this, { to: "villa", label: "Go Home · Modern Villa", silent: true });
    for (const rect of this.obstacles) obstacle(...rect);
  },
  update(dt, t, { renderer }) {
    if (updateChristmas(t) && renderer) renderer.shadowMap.needsUpdate = true;
    life(dt, t);
    tick(dt, t);
    moments(dt, t);
    updateCat(dt, t);
    updateDecor(t);
  },
};
