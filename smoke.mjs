import assert from "node:assert/strict";
import { Box3, Matrix4, Vector3 } from "three";
import { createServer } from "vite";
import { releases, shouldShowWhatsNew } from "./src/data/whatsNew.js";

let previousVersion = Infinity;
for (const { version, date, title, items } of releases) {
  assert(Number.isInteger(+version) && +version > 0 && +version < previousVersion);
  previousVersion = +version;
  assert(date.trim() && title.trim() && Array.isArray(items) && items.length);
  for (const item of items) {
    assert(item.icon.trim() && item.title.trim());
    if (item.detail !== undefined) assert(item.detail.trim());
  }
}
const latest = releases[0].version;
assert.equal(latest, "3");
assert.deepEqual(releases.slice(0, 3).map((r) => r.version), ["3", "2", "1"]);
assert.equal(releases[0].title, "Welcome Home");
assert.equal(releases[0].items.length, 4);
assert.match(releases[0].items[0].detail, /Floor 38/);
assert.equal(releases[0].date, "28 December 2026");
assert.equal(releases[1].items.length, 8);
assert.match(releases[1].items[0].detail, /clock.*slower/i);
assert.match(releases[1].items[1].detail, /End Meeting/);
assert.match(releases[1].items[2].detail, /night.*Closed.*seat/);
for (const [i, pattern] of [/midday.*6 PM/, /mute/, /rain.*sunset/, /chatter/, /CEO desk/].entries()) {
  const item = releases[1].items[i + 3];
  assert.match(item.title + item.detail, pattern);
}
assert(shouldShowWhatsNew(null));
assert(shouldShowWhatsNew(String(+latest - 1)));
assert(!shouldShowWhatsNew(latest));
assert(!shouldShowWhatsNew(String(+latest + 1)));

const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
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
  const {
    scenarios,
    rootScenarios,
    followUpScenarios,
    categories,
    scenarioById,
  } = await server.ssrLoadModule("/src/scenarios/index.js");
  assert.equal(scenarios.length, 50);
  assert.equal(new Set(scenarios.map((s) => s.id)).size, 50);
  assert.deepEqual(
    categories.map(
      (cat) => rootScenarios.filter((s) => s.category === cat).length,
    ),
    [9, 8, 9, 8, 8],
  );
  const chains = new Set();
  for (const s of scenarios) {
    assert.match(s.title, /^[A-Z][A-Za-z0-9 ,.-]{5,}$/);
    assert.doesNotMatch(s.title, /\b[A-Za-z]\b/);
    assert(categories.includes(s.category) && s.title && s.summary);
    assert([2, 3].includes(s.choices.length));
    assert.equal(!!s.followUp, followUpScenarios.includes(s));
    if (s.category === "Signatures") {
      assert(s.sign && s.docTitle && [2, 3].includes(s.docLines.length));
      assert(s.choices.some((c) => c.requiresSign));
    }
    for (const [i, c] of s.choices.entries()) {
      assert.equal(c.id, "abc"[i]);
      assert(c.label && c.outcome && Object.keys(c.effects).length);
      assert(!c.requiresSign || s.sign);
      for (const [key, n] of Object.entries(c.effects)) {
        assert(
          ["morale", "focus", "budget", "reputation", "mood"].includes(key) &&
            Number.isFinite(n),
        );
      }
      if (c.followUp) {
        assert(scenarioById(c.followUp.id)?.followUp && c.followUp.delay > 0);
        chains.add(c.followUp.id);
      }
    }
  }
  assert.equal(chains.size, 8);
  const d = await server.ssrLoadModule("/src/game/decisions.js");
  const rewards = await server.ssrLoadModule("/src/game/rewards.js");
  const { queue } = d;
  const progress = await server.ssrLoadModule("/src/game/save.js");
  const initial = progress.serialize();
  const sky = await server.ssrLoadModule("/src/scene/atmosphere.js");
  const startHour = sky.climate.hour;
  sky.updateAtmosphere(1);
  assert(Math.abs(sky.climate.hour - startHour - 24 / 1440) < 1e-10);
  sky.climate.hour = startHour;
  const formats = new Set();
  for (const scenario of scenarios) {
    for (const id of [1, 2]) {
      const line = d.announcement({ scenario, id, asker: team[0] });
      assert.match(line, /^Adrian, .*Mia.*\.$/);
      assert.doesNotMatch(line, /needs a call on|Desk next door|undefined|  /);
      assert(line.toLowerCase().includes(scenario.title.toLowerCase()));
      formats.add(line.toLowerCase().replace(scenario.title.toLowerCase(), ""));
    }
  }
  assert.equal(formats.size, 12);
  const draws = new Map();
  function checkQueue(t) {
    assert(queue.length <= 3);
    for (const r of queue)
      if (!draws.has(r.id)) {
        draws.set(r.id, r.scenario.id);
        if (draws.size === 1) {
          assert(Math.abs(t - 22) < 0.07);
          assert(sim.secretary.line.includes(r.scenario.title));
        }
        if (draws.size > 1 && draws.size <= 3)
          assert(t - lastArrival >= 60 - 0.001 && t - lastArrival <= 120.061);
        lastArrival = t;
      }
  }
  let lastArrival = 0;
  const sizes = new Set(),
    states = new Set();
  let completed = 0,
    active = null;
  for (let i = 0; i < 12500; i++) {
    // Allow for variable walking and pair activity times near closing.
    // Keep the 750-second timeout even if the office clock pauses.
    if (sky.climate.hour < 17.99 || completed >= 4) sky.updateAtmosphere(0.06);
    sim.life(0.06, i * 0.06);
    checkQueue((i + 1) * 0.06);
    // Desk visits reserve staff until requests expire. Defer them so all
    // six can attend the fourth ambient briefing before the 6 PM cutoff.
    for (const request of queue) {
      if (completed < 4 && request.spot) d.later(request);
    }
    tick(0.06, i * 0.06);
    for (const a of people) states.add(a.state);
    if (active) {
      assert.equal(sim.meeting, active, "Ambient meeting ended without End Meeting");
      assert(sim.status.startsWith("Team briefing"));
    }
    if (sim.status.startsWith("Team briefing")) {
      active = sim.meeting;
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
      if (sim.meeting.time > 25) {
        assert(!sim.meeting.called);
        sim.endMeeting();
        assert.equal(sim.meeting, null);
        active = null;
        completed++;
      }
    }
    assert(people.length <= 19);
  }
  assert(completed >= 4);
  sky.setTimeOfDay("Morning");
  assert.deepEqual(sizes, new Set([3, 4, 5, 6]));
  for (const state of ["exit", "visit", "check in", "work"])
    assert(states.has(state));
  console.log(completed, "meetings completed", states);
  const { seats, targets } = await server.ssrLoadModule(
    "/src/furniture/seats.js",
  );
  const { score, done } = await server.ssrLoadModule("/src/game/rewards.js");
  assert.equal(seats.length, 32);
  assert.equal(targets.length, 37);
  assert(targets.some(t => t.userData.desk));
  let time = 750;
  function until(check, limit = 35) {
    for (let i = 0; i < limit * 20; i++) {
      time += 0.05;
      sim.life(0.05, time);
      checkQueue(time);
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
  const called = sim.meeting;
  until(() => called.time > 25);
  sky.setTimeOfDay("Night");
  sim.shifts();
  assert(called.group.every(a => !sim.offDuty(a)));
  sky.setTimeOfDay("Morning");
  sim.shifts();
  assert.equal(sim.meeting, called);
  assert.equal(team.filter((a) => a.state === "meeting").length, 5);
  assert.equal(player.state, "sit");
  for (const a of team) {
    assert(a.p.x > 6 && a.p.z < -4);
    for (const b of [...team, player])
      if (a !== b) assert(a.p.distanceTo(b.p) > 0.9);
  }
  sim.endMeeting();
  assert.equal(sim.meeting, null);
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
  until(() => sim.guests.some((g) => !g.vip));
  const guest = sim.guests.find((g) => !g.vip);
  sim.greetGuest(guest);
  assert(guest.welcomed);
  assert(score.morale > before.morale && score.focus > before.focus);
  assert.deepEqual([...done].sort(), [0, 1, 2, 3, 4, 5]);
  assert.equal(rewards.goals.length, 9);
  console.log("Round 2 actions and all seats passed");
  // Finish the deck without handling any requests. Count across both rounds.
  for (let i = 0; i < 12000 && draws.size < 42; i++) {
    d.decisions(1);
    checkQueue(++time);
  }
  assert.equal(new Set(draws.values()).size, 42);
  for (let i = 0; i < 500 && queue.length < 3; i++) d.decisions(1);
  assert.equal(queue.length, 3);
  assert(!d.enqueue(rootScenarios[0]));
  Object.assign(score, { morale: 76, focus: 80, reputation: 74 });
  const oldest = queue[0];
  d.decisions(240 - oldest.age);
  assert(!queue.includes(oldest));
  assert.equal(score.morale, 73);
  assert.equal(score.reputation, 73);
  assert(
    rewards.notices.includes("Request expired · " + oldest.scenario.title),
  );
  function clearQueue() {
    for (const r of [...queue]) d.resolveDecision(r, r.scenario.choices[1]);
  }
  // Expire remaining requests together, leaving no time for a new draw.
  d.setFastMode(false);
  for (const r of queue) r.age = 239;
  d.decisions(1);
  assert.equal(queue.length, 0);
  const visit = d.enqueue(scenarioById("budget"));
  assert(sim.secretary.line.includes(visit.asker.name.split(" ")[0]));
  assert.equal(d.requestStatus(visit), "Walking in");
  until(() => d.requestStatus(visit) === "At your desk");
  assert.equal(visit.asker.p.z, -10);
  assert(!d.autoRequest());
  d.setActiveRequest(visit);
  assert.equal(d.requestStatus(visit), "With Adrian");
  d.setActiveRequest(null);
  d.comeIn(visit);
  until(() => d.autoRequest() === visit);
  assert.equal(player.p.z, -13.5);
  Object.assign(score, {
    morale: 76,
    focus: 80,
    reputation: 74,
    budget: 250000,
  });
  assert(d.resolveDecision(visit, visit.scenario.choices[0]));
  assert.equal(d.requestStatus(visit), "Heading back");
  assert(!queue.includes(visit));
  assert.equal(rewards.decisionCount, 1);
  assert.equal(score.budget, 241500);
  assert.equal(score.reputation, 78);
  // Isolate fast-mode timing from the variable walk to the CEO suite.
  d.setFastMode(false);
  for (const r of queue) r.age = 239;
  d.decisions(1);
  d.setFastMode(true);
  d.decisions(2.99);
  assert.equal(queue.length, 0);
  d.decisions(0.02);
  const deferred = queue[0];
  d.later(deferred);
  d.decisions(11.9);
  assert.equal(d.requestStatus(deferred), "Snoozed");
  d.decisions(0.2);
  assert(deferred.spot);
  const deal = d.enqueue(scenarioById("partner"));
  const sign = deal.scenario.choices[0];
  assert(!d.resolveDecision(deal, sign));
  assert.equal(rewards.signedCount, 0);
  assert(d.resolveDecision(deal, sign, true));
  assert.equal(rewards.signedCount, 1);
  while (queue.length < 3) d.enqueue(scenarioById("gear"));
  d.decisions(6.1);
  assert.equal(queue.length, 3);
  assert(!queue.some((r) => r.scenario.id === "tour"));
  d.resolveDecision(deferred, deferred.scenario.choices[1]);
  d.decisions(0.1);
  const tour = queue.find((r) => r.scenario.id === "tour");
  assert(tour && d.resolveDecision(tour, tour.scenario.choices[0], true));
  clearQueue();
  assert(rewards.decisionCount >= 5);
  assert.equal(rewards.signedCount, 2);
  assert.equal(done.size, 9);
  rewards.reward("", -200, -200, null, { budget: -1e6, reputation: -200 });
  assert(Object.values(score).every((n) => n === 0));
  console.log("Round 3 passed · 50 scenarios, 8 chains, 9 goals");
  const world = await server.ssrLoadModule("/src/scene/world.js");
  const music = await server.ssrLoadModule("/src/audio/soundscape.js");
  const { climate, lamps, setTimeOfDay, setWeather, updateAtmosphere, phase } =
    sky;
  setTimeOfDay("Morning");
  setWeather("clear");
  sky.syncClimate();
  const day = world.sun.intensity;
  assert.equal(phase(), "Morning");
  assert(lamps.every((l) => !l.intensity));
  setTimeOfDay("Sunset");
  assert.equal(phase(), "Sunset");
  assert(world.sun.position.y < 10);
  const gold = world.windowsMat.emissiveIntensity;
  setTimeOfDay("Night");
  assert(
    world.sun.intensity < day &&
      gold > 0 &&
      world.windowsMat.emissiveIntensity > gold,
  );
  assert(
    lamps.length === 4 && lamps.every((l) => l.intensity > 0 && !l.castShadow),
  );
  for (const w of sky.weathers) {
    setWeather(w);
    updateAtmosphere(0.1);
    assert.equal(climate.weather, w);
  }
  setWeather("rain");
  updateAtmosphere(5);
  assert(world.skyLight.color.r > world.skyLight.color.b);
  assert(world.scene.children.some(n => n.userData.shared && n.isLineSegments && n.visible));
  setWeather("storm");
  let lightning = 0;
  for (let i = 0; i < 230; i++) updateAtmosphere(0.1, () => lightning++);
  assert(lightning > 0);
  music.setVolume(0.37);
  const storage = {
    setItem(k, v) {
      this[k] = v;
    },
    getItem(k) {
      return this[k];
    },
    removeItem(k) {
      delete this[k];
    },
  };
  const graphics = await server.ssrLoadModule("/src/scene/quality.js");
  assert.equal(world.scene.fog, null);
  assert(lamps.every((lamp) => lamp.isSprite && !lamp.isLight));
  assert.equal(graphics.level, "high");
  for (let i = 0; i < 5; i++) graphics.sample(35, 0.5);
  assert.equal(graphics.level, "high");
  graphics.sample(35, 0.5);
  assert.equal(graphics.level, "medium");
  graphics.sample(60, 19);
  assert.equal(graphics.level, "medium");
  graphics.sample(60, 1);
  assert.equal(graphics.level, "high");
  graphics.setQuality("low");
  graphics.sample(60, 30);
  assert.equal(graphics.level, "low");
  score.budget = 12345;
  const snapshot = progress.serialize();
  progress.save(storage);
  const raw = storage[progress.key];
  progress.reset(storage);
  assert.equal(storage[progress.key], undefined);
  assert.deepEqual(progress.serialize(), initial);
  storage[progress.key] = "{";
  assert(!progress.restore(storage));
  storage[progress.key] = raw;
  assert(progress.restore(storage));
  assert.deepEqual(progress.serialize(), snapshot);
  assert(music.audio.muted);
  assert.equal(graphics.quality, "low");
  const legacy = JSON.parse(raw);
  const { seasonal } = await server.ssrLoadModule("/src/scene/seasonal.js");
  const { updateChristmas } = await server.ssrLoadModule(
    "/src/scene/christmas.js",
  );
  const { updateBatches } = await server.ssrLoadModule(
    "/src/characters/batches.js",
  );
  const renderables = () => {
    updateChristmas(1);
    updateBatches();
    const visible = [];
    world.scene.traverseVisible((o) => {
      if (o.layers.isEnabled(0) && (o.isMesh || o.isPoints) && o.count !== 0)
        visible.push(o);
    });
    return visible;
  };
  seasonal.christmas = seasonal.snow = false;
  const baseline = renderables();
  seasonal.snow = true;
  const flakes = renderables().find((o) => !baseline.includes(o));
  assert(flakes.isPoints);
  assert.equal(flakes.geometry.drawRange.count, 48);
  progress.save(storage);
  seasonal.christmas = true;
  seasonal.snow = false;
  assert(!renderables().includes(flakes));
  assert(progress.restore(storage));
  assert.deepEqual(seasonal, { christmas: false, snow: true });
  seasonal.snow = false;
  delete legacy.christmas;
  delete legacy.snow;
  delete legacy.quality;
  storage[progress.key] = JSON.stringify(legacy);
  assert(progress.restore(storage));
  assert.deepEqual(progress.serialize(), { ...snapshot, quality: "auto" });
  assert.deepEqual(seasonal, { christmas: true, snow: true });
  const extra = renderables().filter((o) => !baseline.includes(o));
  assert(extra.includes(flakes) && extra.length < 20);
  assert(extra.every((o) => !o.castShadow));
  console.log("Christmas visible batches added:", extra.length);
  progress.reset(storage);
  sim.endMeeting();
  setTimeOfDay(22);
  for (let i = 0; i < 750; i++) {
    sim.life(0.06, i * 0.06);
    tick(0.06, i * 0.06);
    assert(people.length <= 19);
  }
  assert.equal(
    team.filter((a) => a.state === "home" && !a.model.visible).length,
    team.length,
  );
  setTimeOfDay(8);
  sim.shifts();
  assert(sim.staff.every(sim.offDuty));
  setTimeOfDay(9);
  sim.shifts();
  assert(sim.staff.some(sim.offDuty) && sim.staff.some(a => !sim.offDuty(a)));
  setTimeOfDay(9.5);
  sim.life(0.06, 46);
  assert(team.every((a) => a.model.visible && !sim.offDuty(a)));
  setTimeOfDay(13.1);
  sim.shifts();
  assert(team.some(a => a.next === "coffee" && a.hadLunch));
  setTimeOfDay(18.6);
  sim.shifts();
  assert(team.some(sim.offDuty) && team.some(a => !sim.offDuty(a)));
  setTimeOfDay("Morning");
  sim.shifts();
  console.log("Round 4 passed · lighting, weather, shifts, save and reset");
  const { checkUnlocks, decorState, setDecor } =
    await server.ssrLoadModule("/src/game/decor.js");
  const { updateDecor } = await server.ssrLoadModule("/src/furniture/decor.js");
  progress.reset(storage);
  assert(!setDecor("rug", true, 1));
  score.budget = 254999;
  score.reputation = 75;
  checkUnlocks();
  assert(Object.values(decorState).every((d) => !d.unlocked));
  score.budget++;
  score.reputation++;
  checkUnlocks();
  assert(decorState.rug.enabled && decorState.lamp.enabled);
  for (let n = 1; n <= 5; n++) {
    score.reputation = n === 5 ? 80 : 79;
    rewards.recordDecision({ effects: {}, outcome: "Test" }, team[0]);
    for (const [id, min] of [
      ["plants", 1],
      ["art", 3],
      ["tank", 5],
      ["player", 5],
    ])
      assert.equal(decorState[id].enabled, n >= min);
  }
  const messages = rewards.notices.filter((m) =>
    m.startsWith("New decor unlocked"),
  );
  assert.equal(messages.length, 6);
  assert.equal(new Set(messages).size, 6);
  // Conservative bounds for the suite tree, wreath and rear string lights.
  const seasonalPieces = [
    new Box3(new Vector3(-7.1, 0, -11.1), new Vector3(-4.9, 3.5, -8.9)),
    new Box3(new Vector3(-12, 1.8, -16), new Vector3(-10, 3.6, -15.4)),
    new Box3(new Vector3(-17, 3.45, -16), new Vector3(-5, 4.1, -15.75)),
  ];
  const suite = (id) => world.scene.getObjectByName("suite-" + id);
  updateDecor(0);
  for (const id of Object.keys(decorState)) {
    assert(suite(id).visible);
    for (const part of suite(id).children) {
      const bounds = new Box3().setFromObject(part);
      for (const piece of seasonalPieces)
        assert(!bounds.intersectsBox(piece), id);
    }
  }
  seasonal.christmas = false;
  updateDecor(0);
  const art = new Box3().setFromObject(suite("art"));
  assert.equal(art.getCenter(new Vector3()).x, -11);
  seasonal.christmas = true;
  updateDecor(0);
  assert(new Box3().setFromObject(suite("art")).max.x < -12);
  assert(setDecor("rug", false, 1));
  updateDecor(1);
  score.budget = 200000;
  progress.save(storage);
  setDecor("rug", true, 0);
  assert(progress.restore(storage));
  assert.deepEqual(decorState.rug, {
    enabled: false,
    unlocked: true,
    variant: 1,
  });
  const oldSave = progress.serialize();
  delete oldSave.decor;
  delete oldSave.quality;
  storage[progress.key] = JSON.stringify(oldSave);
  assert(progress.restore(storage));
  assert(decorState.art.enabled && !decorState.rug.unlocked);
  progress.reset(storage);
  assert.deepEqual(decorState, initial.decor);
  updateDecor(0);
  const { cat, petCat, updateCat } = await server.ssrLoadModule(
    "/src/characters/pet.js",
  );
  const petBaseline = score.morale;
  petCat();
  petCat();
  assert.equal(score.morale, petBaseline + 1);
  let nap = false;
  for (let i = 0; i < 420; i++) {
    updateCat(0.05, i * 0.05);
    if (cat.state === "nap") nap = true;
  }
  assert(nap);
  petCat();
  assert.equal(score.morale, petBaseline + 2);
  const { birthday, cake, caps, moments } = await server.ssrLoadModule(
    "/src/game/moments.js",
  );
  // Hidden watering gear must survive the next frame with zero instances.
  updateBatches();
  updateBatches();
  cat.model.traverse((part) => {
    if (part.isMesh) assert(part.layers.isEnabled(1));
  });
  const minimum = { steam: 2, confetti: 12, drops: 1, hearts: 1 };
  for (const quality of ["low", "medium", "high"]) {
    graphics.setQuality(quality);
    assert.deepEqual(caps(390), minimum);
    assert.deepEqual(caps(844, 390), minimum);
    const desktop = caps(1280);
    if (quality === "low") assert.deepEqual(desktop, minimum);
    if (quality === "medium")
      assert.deepEqual(desktop, {
        steam: 4,
        confetti: 24,
        drops: 2,
        hearts: 2,
      });
    if (quality === "high")
      assert.deepEqual(desktop, {
        steam: 6,
        confetti: 40,
        drops: 3,
        hearts: 3,
      });
  }
  graphics.setQuality("auto");
  rewards.recordDecision(
    { effects: { budget: 10000 }, outcome: "Won" },
    team[0],
  );
  assert(rewards.notices.includes("Big deal closed!"));
  assert(birthday() && cake.visible);
  let cheering = false;
  for (let i = 0; i < 650; i++) {
    sim.life(0.05, i * 0.05);
    tick(0.05, i * 0.05);
    moments(0.05, i * 0.05);
    if (team.some((a) => a.line === "Happy birthday!")) cheering = true;
  }
  assert(cheering && !cake.visible);
  assert(team.every((a) => a.state !== "birthday"));
  setTimeOfDay(22);
  assert(!birthday());
  console.log("Round 4 Batch 2 passed · decor, Mochi and little moments");

  // Read the rendered parts after interior.js batches the desk geometry.
  function deskParts(width, height, depth) {
    const parts = [];
    const matrix = new Matrix4();
    const size = new Vector3(width, height, depth);
    for (const batch of world.scene.children) {
      if (!batch.isInstancedMesh) continue;
      for (let i = 0; i < batch.count; i++) {
        batch.getMatrixAt(i, matrix);
        if (new Vector3().setFromMatrixScale(matrix).distanceTo(size) < 0.001)
          parts.push(new Vector3().setFromMatrixPosition(matrix));
      }
    }
    return parts;
  }
  const housings = deskParts(1.1, 0.66, 0.09);
  const screens = deskParts(1, 0.56, 0.02);
  const keyboards = deskParts(0.72, 0.04, 0.23);
  const workstations = [...world.desks, [-3, 0], [-11, -13.5]];
  assert.equal(workstations.length, 12);
  for (const parts of [housings, screens, keyboards])
    assert.equal(parts.length, workstations.length);
  for (const [x, z] of workstations) {
    const chair = seats.find(
      (seat) => seat.x === x && seat.z === z && !seat.sofa,
    );
    assert(chair, `Missing desk chair at ${x}, ${z}`);
    const nearby = (part) => part.x === x && Math.abs(part.z - z) < 2;
    const housing = housings.find(nearby);
    const screen = screens.find(nearby);
    const keyboard = keyboards.find(nearby);
    assert(housing && screen && keyboard, `Missing desk parts at ${x}, ${z}`);
    const towardChair = Math.sign(z - housing.z);
    const screenDirection = Math.sign(screen.z - housing.z);
    const keyboardSide = Math.sign(keyboard.z - housing.z);
    assert.equal(towardChair, -Math.cos(chair.angle), `Chair at ${x}, ${z}`);
    assert.equal(screenDirection, towardChair, `Screen at ${x}, ${z}`);
    assert.equal(keyboardSide, towardChair, `Keyboard at ${x}, ${z}`);
    assert(
      (keyboard.z - screen.z) * towardChair > 0 &&
        (z - keyboard.z) * towardChair > 0,
      `Keyboard placement at ${x}, ${z}`,
    );
  }
  console.log("All 12 desk screens and keyboards face their chairs");

  // Exercise the real panel renderer and delegated click handler without WebGL.
  const hud = {};
  const overlay = {
    firstChild: {},
    replaceChildren() {
      this.innerHTML = "";
    },
    querySelector() {
      return null;
    },
  };
  globalThis.document = {
    body: {
      classList: new Set(),
      append(node) {
        assert.equal(node, overlay);
      },
    },
    createElement: () => overlay,
    querySelector: () => hud,
  };
  globalThis.window = { addEventListener() {} };
  try {
    const panels = await server.ssrLoadModule("/src/ui/panels.js");
    const assignments = await server.ssrLoadModule("/src/game/assignments.js");
    function click(action) {
      assert(
        !overlay.hidden &&
          overlay.innerHTML.includes('data-action="' + action + '"'),
        action,
      );
      overlay.onclick({ target: { closest: () => ({ dataset: { action } }) } });
    }
    function modal(page) {
      assert.equal(hud.inert, !!page);
      assert.equal(overlay.hidden, !page);
      assert.equal(
        overlay.innerHTML.split('role="dialog"').length - 1,
        page ? 1 : 0,
      );
      if (page)
        assert(overlay.innerHTML.includes('class="sheet ' + page + '"'));
    }
    progress.reset(storage);
    if (sim.meeting) panels.action("end");
    assert.equal(sim.meeting, null);
    const req = d.enqueue(rootScenarios[0]);
    panels.action("view-" + req.id);
    modal("decision");
    assert.match(overlay.innerHTML, /aria-label="Close"/);
    assert.match(overlay.innerHTML, />Later<\/button>/);
    click("close");
    modal();
    assert(req.snooze > 0);
    req.snooze = 0;
    panels.action("view-" + req.id);
    panels.open("person", team[4]);
    modal("person");
    assert(req.snooze > 0);
    assert.doesNotMatch(overlay.innerHTML, /· (walk|idle|work)\b/);
    click("tasks");
    modal("tasks");
    click("task0");
    modal();
    assert.equal(rewards.notices[0], "Lina is on it: Ship launch deck");
    assert.equal(assignments.pending.length, 1);
    const delay = assignments.pending[0].remaining;
    assert(delay >= 60 && delay <= 180);
    assignments.updateAssignments(30);
    panels.open("cozy");
    score.budget = 255000;
    checkUnlocks();
    click("decor");
    modal("decor");
    click("style-rug-1");
    assert.equal(decorState.rug.variant, 1);
    click("style-rug-toggle");
    assert(!decorState.rug.enabled);
    modal("decor");
    click("cozy");
    modal("cozy");
    assert.match(overlay.innerHTML, /Show all names/);
    overlay.onchange({ target: { name: "names", checked: true } });
    click("close");
    progress.save(storage);
    progress.reset();
    assert(progress.restore(storage));
    assert(progress.preferences.showAllNames);
    const rep = score.reputation;
    assignments.updateAssignments(delay - 31);
    assert.equal(score.reputation, rep);
    assignments.updateAssignments(2);
    assert.match(
      rewards.notices[0],
      /Lina finished Ship launch deck: .*\+2 Rep/,
    );
    assert.equal(rewards.trend("reputation"), "↑");
    progress.save(storage);
    assert(progress.restore(storage));
    assignments.updateAssignments(200);
    assert.equal(score.reputation, rep + 2);
    assert.equal(assignments.pending.length, 0);

    sim.staff.forEach((a) => {
      a.review = false;
    });
    panels.action("needsHelp");
    assert.match(rewards.notices[0], /Nobody needs help/);
    for (const colleague of team.slice(0, 2))
      Object.assign(colleague, { state: "work", review: true, wait: 8 });
    panels.action("needsHelp");
    assert.equal(panels.selectedPerson(), team[0]);
    click("needsHelp");
    assert.equal(panels.selectedPerson(), team[1]);
    click("approve");
    modal();
    assert(!team[1].review);

    sim.callToOffice(team[0]);
    assert.equal(sim.describe(team[0]), "Walking to your office");
    panels.action("skipChat");
    assert.equal(team[0].state, "office");
    assert.equal(player.state, "sit");
    assert.equal(player.path.length, 0);
    sim.cancelChat();
    const wing = await server.ssrLoadModule("/src/furniture/rooms.js");
    const daily = await server.ssrLoadModule("/src/game/day.js");
    const { cozy, photo } = await server.ssrLoadModule("/src/game/cozy.js");
    progress.reset(storage);
    panels.open("desk");
    modal("desk");
    const morale = score.morale;
    click("choose-0-0");
    assert.equal(score.morale, morale + 4);
    assert(!overlay.innerHTML.includes("choose-0-1"));
    panels.action("choose-0-1");
    assert.equal(score.morale, morale + 4);
    click("inbox");
    modal("inbox");
    click("close");
    progress.save(storage);
    assert(progress.restore(storage));
    assert.match(daily.deskChoice(daily.deskItems[0]).outcome, /Lunch/);
    sky.climate.hour = 6;
    sky.setAutoCycle(true);
    daily.updateDay(5.99);
    assert(!daily.deskChoice(daily.deskItems[0]));
    progress.reset(storage);
    assert.equal(wing.roomCount, 0);
    assert(route({ x: 0, z: 10 }, 0, 15)[0][1] <= 10.5);
    for (let i = 1; i <= 10; i++) {
      const r = d.enqueue(rootScenarios[i]);
      assert(d.resolveDecision(r, r.scenario.choices[0], true));
      assert.equal(
        wing.roomCount,
        wing.rooms.filter((room) => room.at <= i).length,
      );
    }
    assert.equal(
      rewards.notices.filter((s) => s.startsWith("Unlocked by")).length,
      4,
    );
    for (const { seat, mesh } of wing.rooms) {
      assert(mesh.visible && mesh.isInstancedMesh && !mesh.castShadow);
      assert.deepEqual(route({ x: 0, z: 0 }, seat.x, seat.approach)[0], [
        seat.x,
        seat.approach,
      ]);
      assert.deepEqual(
        route({ x: seat.x, z: seat.approach }, 0, 10)[0],
        [0, 10],
      );
    }
    const { finishWalk } = await server.ssrLoadModule(
      "/src/characters/people.js",
    );
    sim.sit(wing.rooms[3].seat);
    finishWalk(player);
    assert.equal(player.state, "sit");
    assert.equal(player.p.z, 14.25);
    cozy.chill = true;
    Object.assign(score, initial.score);
    rewards.reward("Loss", -10, -6, null, { reputation: -8, budget: -20000 });
    assert.deepEqual(score, {
      morale: 74,
      focus: 78,
      reputation: 72,
      budget: 247000,
    });
    const waiting = d.enqueue(rootScenarios[0]);
    d.decisions(300);
    assert(queue.includes(waiting));
    sky.setTimeOfDay("Night");
    daily.updateDay(18);
    progress.save(storage);
    const nightly = storage[progress.key];
    progress.reset(storage);
    assert(!cozy.chill && !seats.some((s) => s.room));
    assert(player.p.z <= 10.5 && !player.seat);
    storage[progress.key] = nightly;
    assert(progress.restore(storage));
    assert(cozy.chill && wing.roomCount === 4);
    panels.open("help");
    panels.refresh();
    modal("help");
    assert.match(overlay.innerHTML, /data-action="whatsNew"/);
    click("close");
    const classes = document.body.classList;
    classes.remove = classes.delete;
    panels.action("cozy");
    click("photo");
    assert(photo.active && classes.has("photo"));
    panels.refresh();
    modal();
    photo.exit();
    assert(!photo.active && !classes.has("photo"));
    photo.enter();
    const createElement = document.createElement;
    const link = {
      click() {
        this.clicked = true;
      },
    };
    document.createElement = (tag) => {
      assert.equal(tag, "a");
      return link;
    };
    photo.capture(() => ({
      toDataURL(type) {
        assert(photo.active);
        assert.equal(type, "image/png");
        return "data:image/png;base64,test";
      },
    }));
    document.createElement = createElement;
    assert(link.clicked && link.download.endsWith(".png"));
    assert(!photo.active && !classes.has("photo"));
    panels.refresh();
    modal("recap");
    assert.match(overlay.innerHTML, /Decisions · 10/);
    assert.match(overlay.innerHTML, /Rooftop garden/);
    click("close");
    progress.save(storage);
    assert(progress.restore(storage));
    daily.updateDay(22);
    assert(!daily.takeRecap());
    sky.setTimeOfDay("Morning");
    daily.updateDay(22);
    sky.setTimeOfDay("Night");
    daily.updateDay(9);
    assert(!daily.takeRecap());
    sky.setAutoCycle(true);
    sky.climate.hour = 6;
    daily.updateDay(5.99);
    sky.climate.hour = 20;
    daily.updateDay(19.99);
    assert(daily.takeRecap());
    assert(!daily.takeRecap());
    console.log(
      "Batch 3 room paths, recap, Chill, photo and persistence passed",
    );

    const oldSave = { ...initial, done: [0, 1, 2, 3, 4, 5, 6, 7] };
    delete oldSave.chill;
    delete oldSave.day;
    delete oldSave.roomCount;
    delete oldSave.showAllNames;
    delete oldSave.bonusGranted;
    delete oldSave.pending;
    storage[progress.key] = JSON.stringify(oldSave);
    assert(progress.restore(storage));
    assert(!progress.preferences.showAllNames);
    assert(!cozy.chill && !wing.roomCount);
    rewards.reward("Client win", 0, 0, null, { reputation: 4 });
    assert(rewards.bonusGranted);
    assert.equal(score.reputation, 81);
    assert.equal(score.morale, initial.score.morale + 6);
    progress.save(storage);
    assert(progress.restore(storage));
    rewards.reward("Check");
    assert.equal(score.reputation, 81);
    assert.equal(score.morale, initial.score.morale + 6);
    console.log(
      "Panels, help selection, assignments, legacy saves and 9/9 bonus passed",
    );
  } finally {
    delete globalThis.document;
    delete globalThis.window;
  }

  const floors = await server.ssrLoadModule("/src/floors/registry.js");
  const { office } = await server.ssrLoadModule("/src/floors/office.js");
  const { cafe } = await server.ssrLoadModule("/src/floors/cafe.js");
  const { purchase } = await server.ssrLoadModule("/src/floors/orders.js");
  const picking = await server.ssrLoadModule("/src/furniture/seats.js");
  const { finishWalk } = await server.ssrLoadModule(
    "/src/characters/people.js",
  );
  floors.registerFloor(office);
  floors.registerFloor(cafe);
  const { villa } = await server.ssrLoadModule("/src/floors/villa.js");
  const home = floors.registerFloor(villa);
  assert.deepEqual(
    floors.listFloors().map((f) => f.number),
    [38, 39, "Home"],
  );
  assert(floors.transitionToFloor("office"));
  assert(!floors.transitionToFloor("unknown"));
  const hq = floors.getActiveFloor();
  const shop = floors.getFloor("cafe");
  const staffPositions = team.map((a) => a.p.clone());
  const changeFloor = (from, to) => {
    const stairs = from.portals[0];
    assert.equal(stairs.to, to.id);
    sim.walkTo(stairs.x, stairs.z);
    assert.deepEqual(player.path[0], [stairs.x, stairs.z]);
    finishWalk(player);
    assert(floors.transitionToFloor(stairs.to));
    assert(!from.group.visible && to.group.visible);
    assert.equal(floors.getActiveFloor(), to);
    assert.equal(picking.seats, to.seats);
    assert.equal(picking.targets, to.interactables);
    const back = to.portals[0];
    assert(
      Math.hypot(player.p.x - back.x, player.p.z - back.z) > back.exitRadius,
    );
    if (to === hq) assert.deepEqual(player.p.toArray(), [1.5, 0, 2.25]);
    assert(!player.path.length && !player.seat);
  };
  setTimeOfDay(19.99);
  changeFloor(hq, shop);
  // Moving directly into the return zone must not bounce the player back.
  const back = shop.portals[0];
  player.p.set(back.x, 0, back.z);
  for (let i = 0; i < 22; i++) assert(!floors.updateFloor(0.05, i * 0.05));
  player.p.set(shop.spawn.x, 0, shop.spawn.z);
  assert(!floors.updateFloor(0.05, 1.2));
  player.p.set(back.x, 0, back.z);
  assert.equal(floors.updateFloor(0.05, 1.25), back);
  player.p.set(shop.spawn.x, 0, shop.spawn.z);
  const { chatter } = await server.ssrLoadModule("/src/characters/chatter.js");
  player.p.copy(shop.barista.p);
  for (const actor of shop.actors) actor.ttl = 0;
  chatter(5, shop);
  assert(shop.barista.line && shop.barista.ttl > 0);
  shop.barista.ttl = 0;
  chatter(5, shop);
  assert.equal(shop.barista.ttl, 0);
  player.p.set(shop.spawn.x, 0, shop.spawn.z);
  assert.equal(shop.seats.length, 14);
  assert.equal(shop.visitors.length, 6);
  assert(shop.interactables.some((m) => m.userData.menu));
  for (const seat of shop.seats) {
    sim.sit(seat);
    assert.deepEqual(player.path[0], [seat.x, seat.z]);
    finishWalk(player);
    assert.equal(player.state, "sit");
    sim.stand();
    finishWalk(player);
  }
  const { cozy } = await server.ssrLoadModule("/src/game/cozy.js");
  cozy.chill = true;
  score.budget = 50;
  score.morale = 70;
  assert(purchase(2) && purchase(4) && purchase(0));
  assert.equal(score.budget, 12);
  assert.equal(score.morale, 73);
  assert(!purchase(5));
  assert.equal(score.budget, 12);
  assert.equal(player.held.drink.userData.order, "Americano");
  assert.equal(player.held.pastry.userData.order, "Butter Croissant");
  assert.equal(player.model.children.filter((m) => m.userData.order).length, 2);
  const relaxed = new Set();
  for (let i = 0; i < 800; i++) {
    assert(!floors.updateFloor(0.05, i * 0.05, {}));
    for (const guest of shop.visitors)
      if (
        guest.state === "sit" &&
        Object.values(guest.held).some((m) => m.visible)
      )
        relaxed.add(guest);
  }
  assert.equal(relaxed.size, 6);
  const daytimeLight = shop.light.intensity;
  setTimeOfDay(20);
  floors.updateFloor(0.05, 40);
  assert(shop.closed && shop.closedSign.visible);
  assert(shop.light.intensity > 0 && shop.light.intensity < daytimeLight);
  for (const actor of shop.actors.filter((a) => a !== player)) {
    assert(!actor.model.visible && !actor.seat);
    assert(Object.values(actor.held ?? {}).every((mesh) => !mesh.visible));
  }
  assert(!purchase(0));
  assert.equal(score.budget, 12);
  changeFloor(shop, hq);
  setTimeOfDay(5.99);
  changeFloor(hq, shop);
  assert(shop.closed && !shop.barista.model.visible);
  sim.sit(shop.seats[0]);
  finishWalk(player);
  assert.equal(player.state, "sit");
  setTimeOfDay(6);
  floors.updateFloor(0.05, 40.1);
  assert(!shop.closed && !shop.closedSign.visible);
  assert.equal(shop.light.intensity, daytimeLight);
  assert(shop.barista.model.visible && shop.visitors.some((a) => a.model.visible));
  assert(purchase(0));
  assert.equal(score.budget, 2);
  sim.stand();
  finishWalk(player);
  assert(team.every((a, i) => a.p.equals(staffPositions[i])));
  seasonal.christmas = false;
  shop.update(0.05, 41);
  assert(!shop.holiday.visible);
  const sceneCount = world.scene.children.length;
  changeFloor(shop, hq);
  assert(!player.held.drink.visible);
  for (let i = 0; i < 3; i++) {
    changeFloor(hq, shop);
    changeFloor(shop, hq);
  }
  assert.equal(world.scene.children.length, sceneCount);
  assert.equal(picking.seats, seats);
  assert.equal(picking.targets, targets);
  const entrance = hq.portals.find((p) => p.to === "villa");
  assert(entrance.silent);
  assert.deepEqual(
    [entrance.x, entrance.z, entrance.radius, entrance.exitRadius],
    [0, 10.35, 0.72, 1.75],
  );
  const door = hq.interactables.find((m) => m.userData.portal === entrance);
  assert(!door.parent && !door.material.visible);
  assert.equal(door.position.z, 10.6);
  hq.group.traverse((m) => {
    if (m.isMesh && m.material.map) {
      const pos = m.getWorldPosition(new Vector3());
      assert(Math.abs(pos.x) > 1.2 || Math.abs(pos.z - 11) > 1);
    }
  });
  assert.deepEqual(home.actors, [player]);
  const leave = home.portals[0];
  assert.equal(leave.to, "office");
  assert(home.interactables.some((m) => m.userData.portal === leave));
  function crossDoor(portal, destination, z) {
    sim.walkTo(portal.x, portal.z);
    finishWalk(player);
    assert.equal(floors.updateFloor(1, 1), portal);
    assert(floors.transitionToFloor(portal.to, { portal }));
    assert.deepEqual(player.p.toArray(), [0, 0, z]);
    assert.equal(player.model.rotation.y, Math.PI);
    assert.deepEqual(
      floors.listFloors().filter((f) => f.group.visible),
      [destination],
    );
    for (let i = 0; i < 25; i++) assert(!floors.updateFloor(0.05, i / 20));
  }
  floors.updateFloor(0.05, 0);
  crossDoor(entrance, home, 8.4);
  for (const [x, z] of [
    [-8, 3.5],
    [5, 5],
    [12, 3],
    [-10, -5],
    [1, -6],
    [-5, -13],
    [4.75, -13],
    [-9, -13],
  ])
    assert.deepEqual(route(player.p, x, z)[0], [x, z]);
  for (const [kind, count] of Object.entries({
    sofa: 3,
    dining: 4,
    stool: 3,
    study: 1,
    lounger: 2,
    bed: 2,
  }))
    assert.equal(home.seats.filter((s) => s.id.startsWith(kind)).length, count);
  for (const seat of home.seats) {
    assert(home.interactables.some((m) => m.userData.seatId === seat.id));
    assert.deepEqual(route(player.p, seat.x, seat.approach, true)[0], [
      seat.x,
      seat.approach,
    ]);
    sim.sit(seat);
    finishWalk(player);
    assert.equal(player.state, "sit");
    assert.deepEqual([player.p.x, player.p.z], [seat.x, seat.z]);
    sim.stand();
    finishWalk(player);
    assert.equal(player.state, "idle");
    assert(Math.hypot(player.p.x - seat.x, player.p.z - seat.z) >= 0.75);
  }
  crossDoor(leave, hq, 8.6);
  console.log(
    "Floor registry, round trips, cafe orders, seats and guests passed",
  );
  globalThis.location = { search: "?fast" };
  try {
    const fastSky = await server.ssrLoadModule("/src/scene/atmosphere.js?fast-test");
    const hour = fastSky.climate.hour;
    fastSky.updateAtmosphere(1);
    assert(Math.abs(fastSky.climate.hour - hour - 24 / 28) < 1e-10);
  } finally {
    delete globalThis.location;
  }
  console.log("Clock speeds, manual meetings, cafe hours, villa and What's New v3 passed");
} finally {
  await server.close();
}
