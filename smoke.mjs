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
  const { seats, targets } = await server.ssrLoadModule(
    "/src/furniture/seats.js",
  );
  const { score, done } = await server.ssrLoadModule("/src/game/rewards.js");
  assert.equal(seats.length, 32);
  assert.equal(targets.length, 36);
  let time = 750;
  function until(check, limit = 35) {
    for (let i = 0; i < limit * 20; i++) {
      time += 0.05;
      sim.life(0.05, time);
      tick(0.05, time);
      if (check()) return;
    }
    assert.fail("Timed out: " + check);
  }
  for (const seat of seats) {
    const { x, approach: z } = seat;
    const [u, v] = route({ x: 0, z: -1.5 }, x, z, true)[0];
    assert(
      Math.hypot(x - u, z - v) < 0.15,
      "Seat " + seat.id + " reached " + [u, v],
    );
    sim.sit(seat);
    until(() => player.state === "sit");
    assert(Math.hypot(player.p.x - x, player.p.z - seat.z) < 0.1, seat.id);
    assert.equal(player.model.rotation.y, seat.angle);
    sim.stand();
    until(() => player.state === "idle");
    if (seat.sofa) assert(Math.abs(player.p.z - z) < 0.15);
  }
  sim.endMeeting();
  sim.callMeeting(team, sim.topics[2]);
  until(() => sim.status.startsWith("Team briefing"));
  assert.equal(team.filter((a) => a.state === "present").length, 1);
  assert.equal(team.filter((a) => a.state === "meeting").length, 5);
  assert.equal(player.state, "sit");
  for (const a of team) {
    assert(a.p.x > 6 && a.p.z < -4);
    for (const b of [...team, player])
      if (a !== b) assert(a.p.distanceTo(b.p) > 0.9);
  }
  sim.endMeeting();
  until(() => team.some((a) => a.state === "work"));
  const a = team.find((a) => a.state === "work");
  a.review = true;
  a.wait = 8;
  const before = { ...score };
  sim.approveHelp(a);
  assert(!a.review);
  sim.praise(a);
  assert(a.mood > 72);
  sim.assignTask(a, sim.tasks[0]);
  assert.equal(a.task, sim.tasks[0]);
  sim.callToOffice(a);
  until(() => sim.chat.ready && player.state === "sit");
  assert.equal(a.state, "office");
  sim.reply(0);
  assert(!sim.chat);
  sim.requestCoffee();
  until(() => sim.delivery === "carry");
  assert(sim.secretary.prop.visible);
  assert(Math.hypot(sim.secretary.p.x + 2, sim.secretary.p.z + 8.75) < 0.2);
  until(() => player.cup > 0);
  assert(player.prop.visible);
  const sofa = seats.find((s) => s.sofa && s.z === 4);
  sim.sit(sofa);
  until(() => player.state === "sit");
  sim.requestCoffee();
  until(() => sim.delivery === "carry");
  until(() => !sim.delivery);
  assert(player.cup > 0);
  sim.walkTo(0, 0);
  tick(0.05, time);
  sim.walkTo(-1, 1);
  assert.deepEqual(player.path.at(-1), [sofa.x, sofa.approach]);
  until(() => player.state === "idle");
  assert.equal(player.p.x, -1);
  sim.announce("Welcome!");
  assert(player.wave > 0);
  sim.pantryBreak();
  assert(sim.party);
  until(() => !sim.party);
  until(() => sim.guests.some((g) => g.vip), 75);
  const vip = sim.guests.find((g) => g.vip);
  sim.greetGuest(vip);
  assert(vip.welcomed);
  until(() => sim.guests.some(g => !g.vip));
  const guest = sim.guests.find(g => !g.vip);
  sim.greetGuest(guest);
  assert(guest.welcomed);
  assert(score.morale > before.morale && score.focus > before.focus);
  assert.equal(done.size, 6);
  console.log("Round 2 actions and all seats passed");
} finally {
  await server.close();
}
