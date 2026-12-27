import assert from "node:assert/strict";
import { createServer } from "vite";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const sim = await server.ssrLoadModule("/src/characters/life.js");
  const { people, team, tick, player } = await server.ssrLoadModule(
    "/src/characters/people.js",
  );
  const { route } = await server.ssrLoadModule("/src/characters/path.js");
  for (const [x, z] of [
    [-11, -10.5],
    [-11, -15],
    [-8, -6],
    [9.5, -5.75],
    [-2, -8.75],
    [0, 10],
    [7.5, 3],
    [-7, 8.5],
  ]) {
    const [u, v] = route(player.p, x, z, true)[0];
    assert(Math.hypot(x - u, z - v) < 0.4, "Unreachable destination " + [x, z]);
  }
  const sizes = new Set(),
    states = new Set();
  let completed = 0,
    active = false;
  for (let i = 0; i < 12500; i++) {
    sim.life(0.06, i * 0.06);
    tick(0.06, i * 0.06);
    for (const a of people) states.add(a.state);
    if (sim.status.startsWith("Team briefing")) {
      active = true;
      const size = team.filter((a) =>
        ["meeting", "present"].includes(a.state),
      ).length;
      assert.equal(team.filter((a) => a.state === "present").length, 1);
      assert(
        team
          .filter((a) => ["meeting", "present"].includes(a.state))
          .every((a) => a.p.x > 6 && a.p.z < -4),
      );
      sizes.add(size);
    } else if (active) {
      active = false;
      completed++;
    }
    assert(people.length <= 19);
  }
  assert.deepEqual(sizes, new Set([3, 4, 5, 6]));
  for (const state of ["exit", "visit", "check in", "work"])
    assert(states.has(state));
  console.log(completed, "meetings completed", states);
} finally {
  await server.close();
}
