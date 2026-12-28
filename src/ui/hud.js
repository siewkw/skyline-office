import { getActiveFloor } from "../floors/registry";
import { floorAction } from "./floors";
import { photo } from "../game/cozy";
import { caps } from "../game/moments";
import { cat } from "../characters/pet";
import { audio } from "../audio/soundscape";
import { phase, climate } from "../scene/atmosphere";
import { queue, requestStatus, crisisTime } from "../game/decisions";
import { updateScreens } from "./screens";
import "./style.css";
import { preferences } from "../game/save";
import { hovered, camera, controls, viewport } from "../controls/view";
import { people, player } from "../characters/people";
import {
  status,
  staff,
  guests,
  activity,
  labels,
  chat,
  meeting,
  delivery,
} from "../characters/life";
import { trend, score, money, goals, done, notices } from "../game/rewards";
import { clock, selectedPerson, action, open, refresh, button } from "./panels";
const icons = [
  "M3 20v-2q0-5 6-5t6 5v2 M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 0 0 7 M16 4q6 3 0 6 M17 13q5 1 4 7",
  "M5 21V3h12v18M2 21h19M9 12h12m-4-4 4 4-4 4",
  "M3 8h14v7q0 5-7 5t-7-5z M17 9h2q5 4-2 6 M7 2v2m5-2v2",
  "M3 10l17-6v16L3 14z M6 15l2 6h3l-1-5",
  "M5 3v6q3 5 6 0V3 M8 3v18 M18 21V3q-6 6-4 11h4",
  "M4 20V9m8 11V3m8 17v-7",
];
const dock = ["Meeting", "Call in", "Coffee", "Announce", "Pantry", "Overview"]
  .map((label, i) =>
    button(
      ["meeting", "call", "coffee", "announce", "pantry", "overview"][i],
      `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>${label}`,
    ),
  )
  .join("");
const tips = {
  morale: "How happy the team feels.",
  focus: "How well the team can concentrate.",
  reputation: "How much clients trust you. Reach 78 for a goal.",
  budget: "Money available for office decisions.",
};
const ui = document.createElement("main");
ui.className = "hud";
ui.innerHTML = `<header class="brand"><b>38</b><section><strong>Skyline HQ</strong><small></small></section></header>
<nav class="tools">${button("inbox", "Inbox <em>0</em>")}${button("goals", "Goals <em></em>")}<button data-action="mute" aria-label="Unmute"><svg viewBox="0 0 24 24"><path/></svg></button><button data-action="cozy" aria-label="Cozy & Audio"></button><button aria-label="Office guide" data-action="help">?</button></nav>
<section class="stats"><section id="counts" aria-label="Staff activity"></section><section class="scores">${Object.entries(
  tips,
)
  .map(
    ([key, tip]) =>
      `<button data-stat="${key}" aria-description="${tip}" data-tip="${tip}"></button>`,
  )
  .join("")}</section></section>
<section class="bottom"><section class="context"></section><nav class="dock">${dock}</nav></section><section class="toast" role="status"></section>`;
document.body.append(ui);
ui.onclick = (e) => {
  const control = e.target.closest("button");
  if (control?.dataset.stat) control.focus({ preventScroll: true });
  const key = control?.dataset.action;
  if (key) action(key);
};
controls(open, floorAction);
const info = ui.querySelector("small"),
  context = ui.querySelector(".context"),
  toast = ui.querySelector(".toast");
let timer = 0,
  update = 0;
function sync(dt, floor) {
  if (!ui.inert) timer -= dt;
  update -= dt;
  if (update > 0) return;
  update = 0.2;
  refresh();
  const speaker = ui.querySelector('[data-action="mute"]');
  speaker.setAttribute("aria-label", audio.muted ? "Unmute" : "Mute");
  speaker
    .querySelector("path")
    .setAttribute(
      "d",
      "M3 9h4l5-5v16l-5-5H3Z " +
        (audio.muted ? "M16 9l6 6m0-6-6 6" : "M16 8q4 4 0 8m3-11q7 7 0 14"),
    );
  const cozy = ui.querySelector('[data-action="cozy"]');
  cozy.textContent =
    { storm: "⛈", rain: "☂", clouds: "☁" }[climate.weather] ||
    { Night: "☾", Sunset: "🌇" }[phase()] ||
    "☀";
  cozy.title = "Cozy & Audio";
  ui.querySelector('[data-action="goals"] em').textContent =
    done.size + "/" + goals.length;
  const inbox = ui.querySelector('[data-action="inbox"]');
  inbox.querySelector("em").textContent = queue.length;
  inbox.classList.toggle("pending", !!queue.length);
  const values = [
    "Morale " + score.morale,
    "Focus " + score.focus,
    "Rep " + score.reputation,
    "Budget " + money(score.budget, floor.id === "office"),
  ];
  ui.querySelectorAll(".scores button").forEach((el, i) => {
    const value = values[i] + " " + trend(el.dataset.stat);
    if (el.textContent !== value) el.textContent = value;
  });
  const r = queue.find((q) => q.called) || queue.find((q) => q.snooze <= 0);
  const actions =
    floor.id !== "office"
      ? (meeting && floor.id === "cafe" ? button("end", "End Meeting") : "") +
        (player.state === "sit" ? button("stand", "Stand") : "")
      : (r && !document.querySelector(".sheet.decision,.sheet.signing")
          ? button(
              "view-" + r.id,
              r.asker.name.split(" ")[0] +
                ": " +
                (requestStatus(r) === "Waiting"
                  ? r.scenario.title
                  : requestStatus(r)) +
                " · Open",
              true,
            )
          : "") +
        (!chat &&
        r?.spot &&
        (r.asker.state === "walk" || (r.called && player.state === "walk"))
          ? button("skip-" + r.id, "Skip walk")
          : "") +
        (chat && !chat.ready
          ? "<span>Waiting for " +
            chat.person.name.split(" ")[0] +
            " to walk in…</span>" +
            button("skipChat", "Skip walk")
          : delivery
            ? "<span>Coffee on its way</span>"
            : "") +
        (meeting && !meeting.joined ? button("join", "Join") : "") +
        (meeting ? button("end", "End Meeting") : "") +
        (player.state === "sit" ? button("stand", "Stand") : "");
  if (context.source !== actions) {
    context.innerHTML = actions;
    context.source = actions;
  }
  if (!ui.inert && timer <= 0) {
    toast.textContent = notices.shift() || "";
    if (toast.textContent) timer = 2.4;
  }
}
const counters = labels.map((label) => {
  const help = label === "Needs help";
  const item = document.createElement(help ? "button" : "section");
  if (help) item.dataset.action = "needsHelp";
  item.dataset.status = label;
  item.innerHTML = "<i></i>" + label + " <output></output>";
  document.querySelector("#counts").append(item);
  return item.lastElementChild;
});
const colors = counters.map((node) =>
  getComputedStyle(node.parentElement).getPropertyValue("--dot").trim(),
);
const tags = new Map();
const totals = labels.map(() => 0);
const v = player.p.clone();
const petTag = document.createElement("div");
petTag.hidden = true;
petTag.className = "tag pet";
petTag.innerHTML = "Mochi<span></span>";
document.body.append(petTag);
function placeTag(tag, a, height, show) {
  if (!show) {
    if (!tag.hidden) tag.hidden = true;
    return false;
  }
  v.copy(a.p);
  v.y += height;
  v.project(camera);
  const hidden =
    !a.model.visible ||
    Math.abs(v.x) > 1 ||
    Math.abs(v.y) > 1 ||
    Math.abs(v.z) > 1;
  if (tag.hidden !== hidden) tag.hidden = hidden;
  if (hidden) return false;
  const x = ((v.x + 1) * viewport.width) / 2,
    y = ((1 - v.y) * viewport.height) / 2;
  if (tag.x !== x || tag.y !== y) {
    tag.x = x;
    tag.y = y;
    tag.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
  }
  return true;
}
let skip = false,
  countTimer = 0;
export function hud(dt) {
  if (photo.active) return;
  const floor = getActiveFloor(),
    office = floor.id === "office";
  if (ui.dataset.floor !== floor.id) {
    ui.dataset.floor = floor.id;
    ui.querySelector(".brand b").textContent = floor.number;
    ui.querySelector(".brand").setAttribute(
      "aria-label",
      floor.number + " · " + floor.name,
    );
    ui.querySelector(".brand strong").textContent = floor.name;
    update = 0;
  }
  sync(dt, floor);
  countTimer -= dt;
  for (const a of floor.actors) if (a.ttl > 0) a.ttl -= dt;
  skip = !skip;
  if (!skip) return;
  if (countTimer <= 0) {
    countTimer = 5;
    totals.fill(0);
    for (const a of staff) totals[labels.indexOf(activity(a))]++;

    counters.forEach((node, i) => {
      if (node.value !== String(totals[i])) node.value = totals[i];
    });
  }
  // A tap selects Mochi for the two-second purr and hearts.
  const showPet = preferences.showAllNames || hovered === cat || cat.happy > 0;
  if (placeTag(petTag, cat, 1.13, office && showPet)) {
    const line = cat.happy
      ? "Purr…"
      : cat.state === "nap"
        ? "z z z"
        : undefined;
    if (petTag.dataset.line !== line) {
      if (line) petTag.dataset.line = line;
      else delete petTag.dataset.line;
      petTag.classList.toggle("happy", !!cat.happy);
    }
    if (cat.happy) {
      const hearts = "♥ ".repeat(caps(viewport.width).hearts).trim();
      if (petTag.firstElementChild.textContent !== hearts)
        petTag.firstElementChild.textContent = hearts;
    }
  }
  if (office)
    updateScreens(totals, colors, staff, people.length - staff.length - 1);
  const current = !office
    ? (floor.id === "villa" ? clock(true) : floor.closed ? "Closed" : floor.subtitle)
    : crisisTime > 0
      ? "Handling crisis"
      : status;
  if (info.textContent !== current) info.textContent = current;
  for (const [a, node] of tags)
    if (!floor.actors.includes(a)) {
      node.remove();
      tags.delete(a);
    }
  let bubbles = 0;
  for (const a of floor.actors) {
    if (!tags.has(a)) {
      const tag = document.createElement("div");
      tag.textContent = a.name;
      tag.prepend(document.createElement("i"));
      tag.className = "tag" + (a === player ? " ceo" : a.vip ? " vip" : "");
      document.body.append(tag);
      tags.set(a, tag);
    }
    const tag = tags.get(a);
    const show =
      preferences.showAllNames ||
      a === player ||
      a === hovered ||
      a === selectedPerson() ||
      guests.includes(a) ||
      activity(a) === "Needs help" ||
      a.ttl > 0;
    if (!placeTag(tag, a, 2.12, show && floor.id !== "villa")) continue;
    const label = activity(a);
    if (a.seat) {
      if (tag.dataset.seatId !== a.seat.id) tag.dataset.seatId = a.seat.id;
    } else if (tag.dataset.seatId) delete tag.dataset.seatId;
    if (tag.dataset.status !== label) {
      tag.dataset.status = label;
      tag.setAttribute("aria-label", a.name + ", " + label);
    }
    if (a.ttl > 0 && bubbles < 2) {
      bubbles++;
      if (tag.dataset.line !== a.line) tag.dataset.line = a.line;
    } else if (tag.dataset.line) delete tag.dataset.line;
  }
}
