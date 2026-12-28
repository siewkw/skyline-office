import { cozy } from "../game/cozy";
import { schedule, tasks, updateAssignments } from "../game/assignments";
export { tasks };
import { climate } from "../scene/atmosphere";
import {
  decisions,
  queue,
  visiting,
  interruptVisit,
  finishShift,
} from "../game/decisions";
import { player, people, person, team, finishWalk } from "./people";
import { desks, box, blue } from "../scene/world";
import { ball } from "../furniture/interior";
import { seats } from "../furniture/seats";
import { done, reward } from "../game/rewards";
const pi = Math.PI;
export const secretary = person("Ivy · Secretary", -3, 0, 0xab4775);
export const host = person("Mei · Reception", 0, 5.9, blue);
export const cleaners = [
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
  a.task = null;
  a.review = Math.random() < 0.35;
  const [x, z] = a === secretary ? [-3, 0] : desks[team.indexOf(a)];
  if (player.seat?.x === x && player.seat.z === z)
    return a.go(x, z + 1, "explore", 4);
  a.go(x, z, "work", 10 + Math.random() * 22, pi);
}
team.forEach(work);
team[0].review = true;
team[0].wait = 9;
team[1].wait = 4;
work(secretary);
let guestTimer = 0,
  count = 0,
  meetingTimer = 23,
  round = 0,
  pairTimer = 0,
  pair = null;
export let status = "Open office";
export const guests = [];
export let meeting = null,
  chat = null,
  delivery = null,
  party = null;
function visits(dt) {
  if (!offDuty(host) && !evening() && (guestTimer -= dt * (cozy.chill ? 0.5 : 1)) <= 0 && guests.length < 4) {
    const vip = ++count % 3 === 0;
    const g = person(
      vip
        ? ["Elena", "Marco", "Sora"][(count / 3 - 1) % 3] + " · VIP"
        : ["Asha", "Jun", "Tom", "Bea", "Leo"][(count - 1) % 5] + " · Guest",
      0,
      10,
      vip ? 0xc79221 : 0x945833,
    );
    g.vip = vip;
    g.visitor = true;
    if (vip) reward("VIP arrived at Reception!");
    guests.push(g);
    g.go(0, 8.1, "check in", 4, pi);
    guestTimer = count <= 2 ? 9 : 19;
  }
  for (const g of [...guests]) {
    if (evening() && g.state !== "exit" && !(g.state === "walk" && g.next === "exit")) g.go(0, 10.5, "exit", 0);
    if (chat?.person === g || g.state === "walk") continue;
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
      g.model.removeFromParent();
      people.splice(people.indexOf(g), 1);
      guests.splice(guests.indexOf(g), 1);
    }
  }
}
const tableSeats = seats.filter((s) => [-5.75, -8.25].includes(s.z));
const ends = [
  [7.5, -6],
  [7.5, -7.5],
  [15.5, -6],
  [15.5, -7.5],
  [15.5, -9],
];
function arrange() {
  const { group } = meeting;
  const available = tableSeats.filter((s) => s !== player.seat);
  group.slice(1).forEach((a, i) => {
    const s = available[i];
    if (s) a.go(s.x, s.z, "meeting", Infinity, s.angle);
    else {
      const [x, z] = ends[i - available.length];
      a.go(x, z, "listen", Infinity, x < 10 ? pi / 2 : -pi / 2);
    }
  });
}
export function endMeeting() {
  if (!meeting) return;
  meeting.group.forEach(resume);
  if (meeting.joined) stand();
  meeting = null;
  meetingTimer = 120;
  status = "Open office";
}
export function joinMeeting() {
  if (!meeting) return;
  sit(tableSeats[0]);
  meeting.joined = true;
}
export const topics = [
  "Launch sync",
  "Sprint review",
  "Client update",
  "Design jam",
];
const lines = [
  ["Our launch numbers are in!", "What’s next for launch?"],
  ["We shipped eight fixes!", "Any blockers next sprint?"],
  ["The client loves the demo.", "Can we book a follow-up?"],
  ["Let’s sketch the new lobby.", "More plants by reception?"],
];
export function callMeeting(
  group,
  topic = topics[0],
  join = true,
  ambient = false,
) {
  group = group.filter((a) => !offDuty(a));
  if (!group.length) return reward("Team off duty · Try after 9:30 am");
  if (meeting) return reward("End the current meeting first");
  if (join || group.includes(chat?.person)) cancelChat();
  group.forEach((a) => {
    release(a);
    a.task = null;
  });
  meeting = {
    group: [...group],
    topic,
    called: !ambient,
    joined: false,
    time: 0,
  };
  group[0].go(8.75, -9.75, "present", Infinity, 0.5);
  status = "Gathering · " + group.length + " staff";
  if (join) joinMeeting();
  else arrange();
  if (!ambient) reward(topic + " · Room booked", 2, 3, 2);
}
function meetings(dt) {
  if (
    !meeting &&
    (meetingTimer -= dt) <= 0 &&
    !evening()
  ) {
    const group = team
      .filter((a) => free(a) && !a.task)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3 + (round % 4));
    if (group.length < 3 + (round % 4)) return;
    round++;
    callMeeting(group, topics[0], false, true);
  }
  if (!meeting) return;
  const { group, time, topic, joined } = meeting;
  if (
    group.some((a) => a.state === "walk") ||
    (joined && player.state === "walk")
  )
    return;
  status = "Team briefing · " + group.length + " staff";
  const [line, question] = lines[topics.indexOf(topic)] || lines[0];
  if (!time) say(group[0], line);
  meeting.time += dt;
  if (time < 8 && meeting.time >= 8)
    say(group[1] || (joined ? player : group[0]), question);
}
function pairs(dt, t) {
  if (!evening() && !pair && (pairTimer -= dt) <= 0) {
    const members = team
      .filter((a) => free(a) && !a.task)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    if (members.length < 2) return;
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
export const offDuty = (a) =>
  a.state === "home" || (a.state === "walk" && a.next === "home");
export const evening = () => climate.hour >= 18 || climate.hour < 8.5;
export function shifts() {
  const h = climate.hour;
  staff.forEach((a, i) => {
    const offset = i / (staff.length - 1);
    if (h < 12 || h >= 13.5) a.hadLunch = false;
    if (h < 8.5 + offset || h >= 18 + 1.5 * offset) {
      if (!offDuty(a) && !meeting?.group.includes(a) && finishShift(a) && free(a))
        a.go(0, 10.5, "home", Infinity);
      // Presets and accelerated nights can skip the whole walk home.
      if (offDuty(a)) {
        if (h < 9.5 || h >= 20) finishWalk(a);
        a.model.visible = a.state !== "home";
      }
    } else if (offDuty(a)) {
      a.model.visible = true;
      resume(a);
    } else if (h >= 12 + offset && h < 13.5 && !a.hadLunch && free(a) && !a.task) {
      a.hadLunch = true;
      a.go(-3 + (i % 4), -8 + Math.floor(i / 4) * 0.8, "coffee", 18, pi);
    } else if (a.state === "coffee" && a.wait <= 0 && free(a)) {
      resume(a);
    }
  });
}
const support = [host, ...cleaners];
const roaming = [...team, secretary, ...cleaners];
export function life(dt, t) {
  updateAssignments(dt);
  shifts();
  visits(dt);
  actions(dt);
  meetings(dt);
  pairs(dt, t);
  decisions(dt);
  for (const a of support) {
    if (a.state === "priority" && a.wait <= 0) {
      a.task = null;
      resume(a);
    }
  }
  for (const a of roaming) {
    if (!free(a) || a.state === "walk" || a.wait > 0) continue;
    a.task = null;
    if (cleaners.includes(a)) {
      if (a.state === "water") {
        resume(a);
        continue;
      }
      const x = a === cleaners[0] ? -5.25 : 14;
      if (Math.random() < 0.32) a.go(x, 5.75, "empty", 3, pi);
      else a.go(Math.random() * 30 - 15, Math.random() * 18 - 9, "mop", 4);
    } else if (a.state !== "work") work(a);
    else if (
      a === secretary &&
      !queue.some((r) => r.spot === -11) &&
      Math.random() < 0.7
    )
      a.go(-11, -10.5, "papers", 4, pi);
    else if (a === secretary || Math.random() < 0.38)
      a.go(-2 + Math.random() * 2, -8.75, "coffee", 6, pi);
    else if (Math.random() < 0.5) {
      const available = seats.filter(
        (s) => s.sofa && (s.z === 0 || s.room) && !people.some((other) => other.seat === s),
      );
      const seat = available[Math.floor(Math.random() * available.length)];
      if (!seat) {
        work(a);
        continue;
      }
      a.go(seat.x, seat.approach, "relax", 9, seat.angle);
      a.seat = seat;
      a.path.unshift([seat.x, seat.z]);
    } else a.go(Math.random() * 26 - 13, Math.random() * 12 - 5, "explore", 4);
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
    [
      "work",
      "mop",
      "water",
      "empty",
      "papers",
      "meeting",
      "present",
      "priority",
      "listen",
      "deliver",
      "brew",
    ].includes(task)
  )
    return "Working";
  return task === "exit" ? "Done" : "Idle";
}

export function free(a) {
  return (
    !offDuty(a) &&
    (a.state === "walk" ? a.next : a.state) !== "birthday" &&
    !visiting(a) &&
    !meeting?.group.includes(a) &&
    !pair?.members.includes(a) &&
    !party?.members.includes(a) &&
    chat?.person !== a &&
    !(delivery && a === secretary)
  );
}
export function resume(a) {
  a.task = null;
  if (guests.includes(a)) a.go(0, 10.5, "exit", 0);
  else if (a === host) a.go(0, 5.9, "idle", Infinity);
  else if (cleaners.includes(a)) a.go(0, 3, "mop", 3);
  else work(a);
}
function release(a) {
  interruptVisit(a);
  if (pair?.members.includes(a)) {
    pair.members.filter((b) => b !== a).forEach(resume);
    pair = null;
    pairTimer = 5;
  }
  if (party?.members.includes(a))
    party.members = party.members.filter((b) => b !== a);
  if (chat?.person === a) cancelChat();
  if (a === secretary && delivery) {
    delivery = null;
    a.cup = 0;
    reward("Coffee order cancelled");
  }
}
export function walkTo(x, z) {
  if (meeting) meeting.joined = false;
  player.go(x, z);
}
// Reset can remove the entire terrace while someone is there or en route.
export function clearTerrace() {
  for (const a of [player, ...staff]) {
    if (a.p.z <= 10.5 && !a.path.some(([, z]) => z > 10.5)) continue;
    const returning = a.path[0]?.[1] <= 10.5;
    a.seat = a.exit = null;
    if (a.p.z > 10.5) a.p.set(0, 0, 10);
    if (returning) a.go(...a.path[0], a.next, a.wait, a.angle);
    else if (a === player) walkTo(0, 10);
    else resume(a);
  }
}
export function stand() {
  const s = player.seat;
  if (s?.sofa) walkTo(s.x, s.approach);
  else if (s) walkTo(s.x - Math.sin(s.angle), s.z - Math.cos(s.angle));
  else walkTo(player.p.x, player.p.z);
}
export function sit(s) {
  if (s.room) {
    const occupant = staff.find((a) => a.seat === s);
    if (occupant) resume(occupant);
  }
  if (meeting) meeting.joined = false;
  player.go(s.x, s.approach, "sit", Infinity, s.angle);
  player.seat = s;
  if (s.sofa) player.path.unshift([s.x, s.z]);
  if (s.villa || s.cafe) return;
  if (s.z === -10)
    staff.filter((a) => visiting(a)?.spot === s.x).forEach(interruptVisit);

  const owner =
    staff[desks.findIndex(([x, z]) => x === s.x && z === s.z)] ||
    (s.x === -3 && s.z === 0 ? secretary : null);
  if (owner && free(owner)) owner.go(s.x, s.z + 1, "explore", 5);
  if (meeting && tableSeats.includes(s)) {
    meeting.joined = true;
    arrange();
  }
}
export function cancelChat() {
  if (chat) {
    const a = chat.person;
    chat = null;
    resume(a);
  }
}
export function callToOffice(a) {
  if (meeting?.group.includes(a)) return reward("In a meeting · End Meeting first");
  if (offDuty(a)) return reward("Off duty · Try after 9:30 am");
  cancelChat();
  release(a);
  chat = { person: a, status: activity(a), ready: false };
  sit(seats.find((s) => s.z === -13.5));
  staff.filter((b) => visiting(b)?.spot === -9.5).forEach(interruptVisit);
  a.go(-9.5, -10, "office", Infinity, pi);
}
export function reply(choice) {
  if (!chat?.ready) return;
  const a = chat.person,
    chatStatus = chat.status;
  say(
    player,
    [
      "Approved. You’ve got this!",
      "Let’s prioritize the pitch.",
      "Thanks for dropping in!",
    ][choice],
  );
  a.mood = Math.min(100, a.mood + 8);
  reward("1:1 complete", 4, choice === 1 ? 5 : 2, 3);
  cancelChat();
  if (choice === 0 && chatStatus === "Needs help")
    reward("Draft approved", 2, 3, 1);
  if (choice === 1 && team.includes(a)) assignTask(a, tasks[1]);
  else {
    a.review = false;
    say(a, choice === 0 ? "That really helps!" : "Thanks, Adrian!");
  }
}
export function approveHelp(a) {
  if (activity(a) !== "Needs help") return;
  a.review = false;
  a.wait = 4;
  a.mood = Math.min(100, a.mood + 6);
  say(a, "Thanks for approving the draft!");
  reward("Draft approved", 3, 4, 1);
}
export function assignTask(a, task) {
  if (meeting?.group.includes(a)) return reward("In a meeting · End Meeting first");
  if (offDuty(a)) return reward("Off duty · Try after 9:30 am");
  release(a);
  if (a === host || cleaners.includes(a)) a.go(-2, 2, "priority", 18, pi);
  else resume(a);
  schedule(a, task);
  a.task = task;
  a.review = false;
  say(a, "On it! " + task);
}
export function praise(a) {
  a.mood = Math.min(100, a.mood + 5);
  say(a, "You made my day!");
  reward("Praised " + a.name, 2);
}
export function greetGuest(a) {
  if (a.welcomed) return;
  a.welcomed = true;
  say(a, "What a warm welcome!");
  reward(
    a.vip ? "VIP impressed!" : "Guest welcomed",
    a.vip ? 8 : 2,
    a.vip ? 6 : 1,
    5,
  );
}
export function requestCoffee() {
  if (offDuty(secretary)) return reward("Ivy is off duty");
  if (delivery) return;
  if (meeting?.group.includes(secretary)) return reward("Ivy is in a meeting");
  release(secretary);
  delivery = "fetch";
  secretary.go(-2, -8.75, "brew", 1, pi);
  reward("Ivy is brewing coffee", 0, 0, 4);
}
export function announce(text) {
  player.wave = 3;
  say(player, text.trim().slice(0, 60));
  staff
    .filter((a) => a.p.distanceTo(player.p) < 9)
    .forEach((a, i) => {
      a.turn = 2;
      if (i < 3) say(a, ["Cheers!", "Love it!", "Yes!"][i]);
    });
  reward("Announcement sent", 4, 1, 5);
}
export function pantryBreak() {
  if (party) return;
  const members = team.filter((a) => free(a) && !a.task).slice(0, 4);
  if (members.length < 3) return reward("Team busy · Try after the meeting");
  party = { members, time: 0 };
  walkTo(-2, -6);
  members.forEach((a, i) => a.go(-3 + i * 1.25, -8, "coffee", Infinity));
  reward("Pantry break · Coffee together", 4, 1);
}
let eventTimer = 65;
function actions(dt) {
  if (player.state === "sit" && !done.has(0)) {
    reward("Seat taken", 0, 0, 0);
  }
  if (chat && !chat.ready && chat.person.state === "office") chat.ready = true;
  if (delivery) {
    const a = secretary;
    if (delivery === "fetch" && a.state === "brew" && a.wait <= 0) {
      delivery = "carry";
      a.cup = Infinity;
    }
    if (delivery === "carry") {
      const { x, z } = player.p;
      if (a.p.distanceTo(player.p) < 1.55) {
        delivery = null;
        a.cup = 0;
        player.cup = 5;
        say(a, "Your coffee, Adrian!");
        work(a);
        reward("Fresh coffee · Enjoy!", 3, 5);
      } else if (a.state !== "walk" || Math.hypot(a.dx - x, a.dz - z) > 1.5) {
        a.dx = x;
        a.dz = z;
        a.go(
          x,
          player.seat?.sofa ? player.seat.approach : z,
          "deliver",
          Infinity,
        );
      }
    }
  }
  if (party && party.members.every((a) => a.state !== "walk")) {
    if (!party.time)
      party.members.forEach((a, i) =>
        say(a, ["Latte?", "Two sugars!", "I needed this.", "Cheers!"][i]),
      );
    if (player.p.distanceTo({ x: -2, y: 0, z: -6 }) < 2) player.cup = 3;
    party.time += dt;
    if (party.time > 9) {
      party.members.forEach(work);
      party = null;
    }
  }
  if ((eventTimer -= dt) <= 0) {
    eventTimer = 55 + Math.random() * 30;
    reward(
      [
        "Client kudos · Great work!",
        "Fresh espresso batch",
        "Vibe check · Looking good!",
      ][Math.floor(Math.random() * 3)],
      1,
      1,
    );
  }
}

const destinations = {
  work: "desk",
  coffee: "pantry",
  brew: "pantry",
  relax: "lounge",
  office: "your office",
  waiting: "your office",
  papers: "your office",
  meeting: "meeting room",
  listen: "meeting room",
  present: "meeting room",
  sit: "seat",
  "check in": "reception",
  visit: "lounge",
  deliver: "Adrian",
};
const activities = {
  work: "At desk",
  sit: "Seated",
  meeting: "In a meeting",
  listen: "In a meeting",
  present: "Presenting",
  coffee: "On a break",
  relax: "On a break",
  play: "On a break",
  chat: "Chatting",
  office: "In your office",
  waiting: "Waiting for you",
  papers: "Sorting papers",
  brew: "Making coffee",
  deliver: "Bringing coffee",
  mop: "Cleaning",
  empty: "Emptying bins",
  priority: "On assignment",
  "check in": "Checking in",
  visit: "Visiting",
  home: "Off duty",
};
export function describe(a) {
  if (a.state === "walk") {
    if (a.next === "home" || a.next === "exit") return "Heading out";
    return destinations[a.next]
      ? "Walking to " + destinations[a.next]
      : "Walking around";
  }
  return activities[a.state] || (a === host ? "At reception" : "Available");
}
