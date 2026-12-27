import { cozy } from "./cozy";
import { rootScenarios, scenarioById } from "../scenarios";
import { team, player } from "../characters/people";
import * as sim from "../characters/life";
import { seats } from "../furniture/seats";
import { events, recordDecision, reward } from "./rewards";

export const queue = [];
const deck = [],
  scheduled = [];
let fast =
  typeof location !== "undefined" &&
  new URLSearchParams(location.search).has("fast");
let next = fast ? 3 : 22,
  serial = 0;
export let crisisTime = 0;
export function setFastMode(value) {
  fast = value;
  next = fast ? 3 : 22;
}
export const used = new Set();
export function restoreDeck(ids) {
  used.clear();
  ids.forEach((id) => used.add(id));
  deck.length = 0;
}
export function resetRequests() {
  queue.splice(0).forEach(leave);
  scheduled.length = 0;
  active = null;
  serial = 0;
  crisisTime = 0;
  setFastMode(fast);
  restoreDeck([]);
}
function draw() {
  if (!deck.length) {
    if (used.size === rootScenarios.length) used.clear();
    deck.push(...rootScenarios.filter((s) => !used.has(s.id)));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  }
  const item = deck.pop();
  used.add(item.id);
  return item;
}
const first = (a) => a.name.split(" ")[0];
export function visiting(a) {
  return queue.find((r) => r.asker === a && r.spot);
}
let active;
export function setActiveRequest(r) {
  active = r;
}
const arrived = (r) => r.spot && r.asker.state !== "walk";
export function requestStatus(r) {
  if (r.returnPath && r.asker.path === r.returnPath && r.asker.state === "walk")
    return "Heading back";
  if (
    active === r ||
    (arrived(r) && player.state === "sit" && player.seat?.z === -13.5)
  )
    return "With Adrian";
  if (r.snooze > 0) return "Snoozed";
  if (!r.spot) return "Waiting";
  return r.asker.state === "walk" ? "Walking in" : "At your desk";
}
function invite(r) {
  if (r.spot || r.snooze > 0 || !sim.free(r.asker) || r.asker.task) return;
  const x = [-12.5, -9.5, -11].find(
    (x) =>
      !queue.some((q) => q.spot === x) &&
      !(player.seat?.z === -10 && player.seat.x === x) &&
      !(sim.chat && x === -9.5),
  );
  if (!x) return;
  r.spot = x;
  if (
    x === -11 &&
    sim.secretary !== r.asker &&
    (sim.secretary.state === "walk"
      ? sim.secretary.next
      : sim.secretary.state) === "papers"
  )
    sim.resume(sim.secretary);
  if (x === -11) r.asker.go(x, -10.5, "waiting", Infinity, Math.PI);
  else r.asker.go(x, -10, "office", Infinity, Math.PI);
}
function leave(r) {
  if (!r.spot) return;
  r.spot = null;
  sim.resume(r.asker);
}
export function finishShift(a) {
  const r = queue.find((q) => q.asker === a);
  if (!r) return true;
  if (r.called || active === r) return false;
  // Unattended requests stay in the Inbox for remote review.
  if (r.spot) leave(r);
  return true;
}
export function interruptVisit(a) {
  const r = visiting(a);
  if (r) leave(r);
}

export function announcement(r) {
  const { title, urgency, category } = r.scenario;
  const name = first(r.asker);
  const topic = /^(VIP|Johor)/.test(title)
    ? title
    : title[0].toLowerCase() + title.slice(1);
  const lines = {
    urgent: [
      name + " rushed in about " + topic,
      "urgent update from " + name + ": " + title,
    ],
    Approvals: [
      name + " would like sign-off on " + topic,
      name + " has an approval request: " + title,
    ],
    Signatures: [
      name + " needs your signature on the " + topic,
      name + " brought a document to sign: " + title,
    ],
    "Project calls": [
      name + " wants your decision on " + topic,
      name + " needs your input: " + title,
    ],
    "People issues": [
      name + " would like a quiet word about " + topic,
      name + " asked for a private chat: " + title,
    ],
    Surprises: [
      "heads up — " + name + " needs to see you about " + topic,
      name + " has an update: " + title,
    ],
  };
  return (
    "Adrian, " + lines[urgency === "high" ? "urgent" : category][r.id % 2] + "."
  );
}
function announce(r) {
  const line = announcement(r);
  sim.say(sim.secretary, line);
  reward("Ivy · " + line);
  invite(r);
}
export function enqueue(scenario) {
  if (queue.length >= 3) return;
  const available = (a) => !queue.some((r) => r.asker === a);
  const ready = (a) => available(a) && sim.free(a) && !a.task;
  const roster = sim.evening()
    ? team.slice(0, 2)
    : team.filter((a) => !sim.offDuty(a));
  const pool = roster.filter(ready);
  const asker =
    pool[Math.floor(Math.random() * pool.length)] ||
    [sim.host, sim.secretary].find(ready) ||
    [...roster, sim.host, sim.secretary].find(available);
  const r = { id: ++serial, scenario, asker, age: 0, snooze: 0 };
  queue.push(r);
  announce(r);
  return r;
}
export function later(r) {
  if (!queue.includes(r)) return;
  leave(r);
  r.called = false;
  r.snooze = fast ? 12 : 75;
  reward("Deferred · " + first(r.asker) + " will check back");
}
export function comeIn(r) {
  if (!queue.includes(r)) return;
  sim.cancelChat();
  r.snooze = 0;
  for (const q of queue) q.called = q === r;
  if (player.seat?.z !== -13.5) sim.sit(seats.find((s) => s.z === -13.5));
  invite(r);
}
export function autoRequest() {
  if (sim.chat) return;
  const called = queue.find((r) => r.called);
  const near = player.p.x < -5 && player.p.z < -4;
  if (called && player.seat?.z !== -13.5) called.called = false;
  if (called?.called)
    return player.state === "sit" && arrived(called) ? called : null;
  return near && queue.find(arrived);
}
function event(type) {
  if (
    type === "coffee" &&
    sim.chat?.person !== sim.secretary &&
    !sim.meeting?.group.includes(sim.secretary)
  )
    sim.requestCoffee();
  if (type === "pantry" && !sim.chat && !sim.meeting?.joined) sim.pantryBreak();
  if (type === "crisis") {
    crisisTime = 16;
    reward("Alert · Handling crisis");
  }
  if (type === "party" || type === "announce") {
    player.wave = 3;
    team.slice(0, 4).forEach((a, i) => {
      a.wave = 3;
      sim.say(a, ["Cheers!", "Yes!", "Fantastic!", "We did it!"][i]);
    });
  }
}
export function resolveDecision(r, choice, signed = false) {
  if (
    !queue.includes(r) ||
    !r.scenario.choices.includes(choice) ||
    (choice.requiresSign && !signed)
  )
    return false;
  const invited = !!r.spot;
  leave(r);
  queue.splice(queue.indexOf(r), 1);
  if (active === r) active = null;
  if (r.asker.state === "walk" && invited) r.returnPath = r.asker.path;
  recordDecision(choice, r.asker, r.scenario.id);
  const detail = { id: r.scenario.id, index: r.scenario.choices.indexOf(choice) };
  events.dispatchEvent(Object.assign(new Event("decision"), { detail }));
  if (choice.followUp)
    scheduled.push({
      scenario: scenarioById(choice.followUp.id),
      remaining: fast ? 6 : choice.followUp.delay,
    });
  event(choice.event);
  sim.say(
    r.asker,
    (choice.effects.mood ?? choice.effects.morale ?? 0) < 0
      ? "I’ll work through it."
      : "Thanks, Adrian!",
  );
  return true;
}
export function decisions(dt) {
  crisisTime = Math.max(0, crisisTime - dt);
  for (const r of [...queue]) {
    if (active === r) continue;
    if (!cozy.chill) r.age += dt;
    if (!cozy.chill && r.age >= (fast ? 60 : 240)) {
      leave(r);
      queue.splice(queue.indexOf(r), 1);
      reward("Request expired · " + r.scenario.title, -3, 0, null, {
        reputation: -1,
      });
    } else if (r.snooze > 0) {
      r.snooze -= dt;
      if (r.snooze <= 0) announce(r);
    } else invite(r);
  }
  for (const item of [...scheduled]) {
    item.remaining -= dt * (cozy.chill ? 0.5 : 1);
    if (item.remaining <= 0 && queue.length < 3) {
      enqueue(item.scenario);
      scheduled.splice(scheduled.indexOf(item), 1);
    }
  }
  next -= dt * (cozy.chill ? 0.5 : 1);
  if (next <= 0 && queue.length < 3) {
    enqueue(draw());
    next = fast ? 8 + Math.random() * 4 : 60 + Math.random() * 60;
  }
}
