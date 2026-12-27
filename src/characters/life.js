import { people, person, team } from "./people";
import { scene, desks, box, white, blue, dark } from "../scene/world";
import { ball } from "../furniture/interior";
const pi = Math.PI;
const secretary = person("Ivy · Secretary", -3, 0, 0xab4775);
const host = person("Mei · Reception", 0, 5.9, blue);
const cleaners = [
  person("Sam · Cleaning", -5, 6, blue),
  person("Ray · Cleaning", 14, 7, blue),
];
for (const c of cleaners) {
  c.prop.scale.set(0.06, 1.55, 0.06);
  box(0, -0.48, 0, 9, 0.08, 3, blue, c.prop);
}
export function say(a, line) {
  a.line = line;
  a.ttl = 3.6;
}
function work(a) {
  a.review = Math.random() < 0.35;
  const [x, z] = a === secretary ? [-3, 0] : desks[team.indexOf(a)];
  a.go(x, z, "work", 10 + Math.random() * 22, pi);
}
team.forEach(work);
team[0].review = true;
team[0].wait = 9;
team[1].wait = 4;
work(secretary);
secretary.prop.scale.set(0.4, 0.06, 0.48);
let guestTimer = 0,
  count = 0,
  meetingTimer = 23,
  meeting = null,
  round = 0,
  pairTimer = 0,
  pair = null;
export let status = "Open office";
const guests = [];
function visits(dt) {
  if ((guestTimer -= dt) <= 0) {
    const g = person(
      ["Asha", "Jun", "Tom", "Bea", "Leo"][count++ % 5] + " · Guest",
      0,
      10,
      0x945833,
    );
    guests.push(g);
    g.go(0, 8.1, "check in", 4, pi);
    guestTimer = 19;
  }
  for (const g of [...guests]) {
    if (g.state === "walk") continue;
    if (g.state === "check in" && !g.greeted) {
      say(host, "Welcome to Floor 38!");
      say(g, "Hi, I’m here for my visit.");
      g.greeted = true;
    }
    if (g.wait > 0) continue;
    if (g.state === "check in")
      g.go(count % 2 ? 7.5 : 10.5, 3, "visit", 24, pi);
    else if (g.state === "visit") g.go(0, 10.5, "exit", 0);
    else {
      scene.remove(g.model);
      people.splice(people.indexOf(g), 1);
      guests.splice(guests.indexOf(g), 1);
    }
  }
}
function meetings(dt) {
  if (!meeting && (meetingTimer -= dt) <= 0) {
    const group = team
      .filter((a) => !pair?.members.includes(a))
      .sort(() => Math.random() - 0.5)
      .slice(0, 3 + (round++ % 4));
    meeting = { group, phase: "arrive", time: 0 };
    group.forEach((a, i) =>
      a.go(
        9.5 + 2 * (i % 3),
        i < 3 ? -5.75 : -8.25,
        "meeting",
        Infinity,
        i < 3 ? pi : 0,
      ),
    );
    status = "Gathering · " + group.length + " staff";
  }
  if (!meeting) return;
  const { group, phase } = meeting,
    lead = group[0];
  if (group.some((a) => a.state === "walk")) return;
  meeting.time += dt;
  if (phase === "arrive" && meeting.time > 3) {
    lead.go(8.75, -9.75, "present", Infinity, 0.5);
    meeting.phase = "talk";
    meeting.time = 0;
  } else if (phase === "talk") {
    status = "Team briefing · " + group.length + " staff";
    if (meeting.time < dt * 1.1) say(lead, "Our launch numbers are in!");
    if (meeting.time > 8 && !meeting.question) {
      say(group[1], "Ready for the next release?");
      meeting.question = true;
    }
    if (meeting.time > 18) {
      group.forEach(work);
      meeting = null;
      meetingTimer = 120;
      status = "Open office";
    }
  }
}
function pairs(dt, t) {
  if (!pair && (pairTimer -= dt) <= 0) {
    const members = team
      .filter((a) => !meeting?.group.includes(a))
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const play = Math.random() < 0.5;
    pair = { members, play, time: 0 };
    members.forEach((a, i) =>
      a.go(
        ...(play ? [i ? -7 : -13, 8.5, "play"] : [i ? 3.5 : 2, 1, "chat"]),
        Infinity,
        i ? -pi / 2 : pi / 2,
      ),
    );
  }
  if (!pair || pair.members.some((a) => a.state === "walk")) return;
  const { members, play, time } = pair;
  if (play)
    ball.position.set(
      -10 + 2.45 * Math.sin(t * 3),
      1.08 + 0.65 * Math.abs(Math.cos(t * 3)),
      8.4,
    );
  if (!time) say(members[0], play ? "Your serve!" : "Lunch downstairs?");
  if (time < 4 && time + dt >= 4)
    say(members[1], play ? "Nice shot!" : "Let’s get noodles!");
  pair.time += dt;
  if (time > 13) {
    members.forEach(work);
    pair = null;
    pairTimer = 5;
  }
}
export function life(dt, t) {
  visits(dt);
  meetings(dt);
  pairs(dt, t);
  for (const a of [...team, secretary, ...cleaners]) {
    if (a.state === "walk" || a.wait > 0) continue;
    if (cleaners.includes(a)) {
      const x = a === cleaners[0] ? -5.25 : 14;
      if (Math.random() < 0.32) a.go(x, 5.75, "empty", 3, pi);
      else a.go(Math.random() * 30 - 15, Math.random() * 18 - 9, "mop", 4);
    } else if (a.state !== "work") work(a);
    else if (a === secretary && Math.random() < 0.7)
      a.go(-11, -10.5, "papers", 4, pi);
    else if (a === secretary || Math.random() < 0.38)
      a.go(-2 + Math.random() * 2, -8.75, "coffee", 6, pi);
    else if (Math.random() < 0.5)
      a.go([7.5, 9, 10.5][Math.floor(Math.random() * 3)], 1, "relax", 9);
    else a.go(Math.random() * 26 - 13, Math.random() * 12 - 5, "explore", 4);
  }
}

export const staff = [...team, secretary, host, ...cleaners];
export const labels = ["Working", "Idle", "Done", "Needs help"];
export function activity(a) {
  const task = a.state === "walk" ? a.next : a.state;
  if (a.state === "work") {
    if (a.wait <= 4) return "Done";
    if (a.review && a.wait <= 10) return "Needs help";
  }
  if (
    a === host ||
    ["work", "mop", "empty", "papers", "meeting", "present"].includes(task)
  )
    return "Working";
  return task === "exit" ? "Done" : "Idle";
}
