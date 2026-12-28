import { showWhatsNew } from "./whatsNew";
import { getActiveFloor, transitionToFloor } from "../floors/registry";
import { cozy as settings, photo } from "../game/cozy";
import { deskItems, deskChoice, decideAtDesk, takeRecap } from "../game/day";
import { rooms, roomCount } from "../furniture/rooms";
import { seasonal } from "../scene/seasonal";
import { quality, choices as qualities, setQuality } from "../scene/quality";
import { catalog, decorState, setDecor } from "../game/decor";
import {
  climate,
  phase,
  weathers,
  setTimeOfDay,
  setWeather,
  setAutoCycle,
} from "../scene/atmosphere";
import { audio, mute, setVolume } from "../audio/soundscape";
import * as progress from "../game/save";
import {
  queue,
  requestStatus,
  setActiveRequest,
  autoRequest,
  later,
  comeIn,
  resolveDecision,
} from "../game/decisions";
import { bindSignature } from "./signature";
import * as sim from "../characters/life";
import { player, team, people, finishWalk } from "../characters/people";
import {
  score,
  money,
  preview,
  goals,
  done,
  goalRewards,
  bonusGranted,
  notices,
} from "../game/rewards";
const overlay = document.createElement("section");
overlay.className = "shade";
overlay.hidden = true;
document.body.append(overlay);
let backdropPressed = false;
overlay.onpointerdown = (e) => {
  backdropPressed = e.target === overlay;
};
const presets = [
  "Great launch team!",
  "Coffee is on me!",
  "Early finish Friday!",
  "Big client win!",
];
const roles = [
  "Designer",
  "Engineer",
  "Product lead",
  "Researcher",
  "Analyst",
  "Engineer",
  "Marketing",
  "Sales",
  "Finance",
  "QA",
];
const role = (a) =>
  a === player ? "CEO" : roles[team.indexOf(a)] || a.name.split(" · ")[1];
const name = (a) => a.name.split(" ")[0];
const status = (a) =>
  sim.chat?.person === a ? sim.chat.status : sim.activity(a);
function dot(a) {
  const label = status(a);
  const detail = sim.describe(a);
  const text =
    label === "Needs help" || label === "Done"
      ? label + " · " + detail
      : detail;
  return `<span data-status="${label}"><i></i>${text}</span>`;
}
const gauge = (label, n) =>
  `<label class="meter">${label} <progress max="100" value="${n}"></progress> ${n}</label>`;
function opening(a) {
  const line = {
    Secretary: "Your afternoon calendar is clear.",
    Cleaning: "We’re polishing up the lounge.",
    Guest: "Thanks for showing me around.",
    VIP: "Let’s talk about our partnership.",
    Reception: "Visitors are loving the new lobby.",
  };
  const state = {
    "Needs help": "My draft’s stuck. Can you sign off?",
    Done: "Just sent the final version!",
    Working: "The prototype is coming along nicely.",
  };
  return line[role(a)] || state[status(a)] || "Good to see you, Adrian!";
}
let invitees = team,
  page,
  who,
  selected,
  topic,
  join,
  shownChat;
export function button(key, label, active = false) {
  return `<button type="button" data-action="${key}" class="${active ? "highlight" : ""}">${label}</button>`;
}
const list = (items, key, active = () => false) =>
  items.map((v, i) => button(key + i, v, active(i))).join("");
export function selectedPerson() {
  return who;
}
export function open(key, a) {
  if (page === "decision" && key && !["decision", "signing"].includes(key))
    later(request);
  if (page === "chat" && key && key !== page) sim.cancelChat();
  const hud = document.querySelector(".hud");
  if (hud) hud.inert = !!key;
  backdropPressed = false;
  confirming = false;
  page = key;
  setActiveRequest(["decision", "signing"].includes(key) ? request : null);
  who = a;
  overlay.source = null;
  if (key === "meeting") {
    invitees = (a && !team.includes(a) ? [...team, a] : team).filter(
      (b) => !sim.offDuty(b),
    );
    selected = new Set(a ? [a] : []);
    topic = 0;
    join = true;
  }
  overlay.hidden = !key;
  if (key) {
    render();
    overlay.firstChild.scrollTop = 0;
  } else overlay.replaceChildren();
}
function person(a, chat) {
  const head = `<h3>${name(a)} · ${role(a)}</h3>${dot(a)}${a.task ? " · " + a.task : ""}${gauge("Mood", a.mood)}`;
  if (chat)
    return (
      head +
      `<p>“${opening(a)}”</p><div class="stack">${button("reply0", status(a) === "Needs help" ? "Approve draft" : "You have my support", true)}${team.includes(a) ? button("reply1", "Prioritize the client pitch") : ""}${button("reply2", "Thanks for stopping by!")}</div>`
    );
  let choices = "";
  if (a === player)
    choices =
      (a.state === "sit" ? button("stand", "Stand up") : "") +
      button("goals", "View goals") +
      button("overview", "Team overview") +
      button("coffee", "Quick coffee");
  else {
    if (sim.activity(a) === "Needs help")
      choices += button("approve", "Approve draft", true);
    if (
      sim.activity(a) === "Needs help" &&
      sim.staff.some((b) => b !== a && sim.activity(b) === "Needs help")
    )
      choices += button("needsHelp", "Who else needs help?");
    choices += button("talk", "Talk") + button("office", "Call to office");
    if (sim.guests.includes(a))
      choices += a.welcomed ? "" : button("greet", "Greet", true);
    else {
      choices += button("praise", "Praise");
      choices +=
        button("tasks", "Assign task") + button("invite", "Invite to meeting");
      if (a === sim.secretary)
        choices +=
          button("coffee", "Bring coffee") +
          button("meeting", "Schedule meeting");
    }
  }
  return head + '<div class="options">' + choices + "</div>";
}
let request, signing;
const chip = (text) => `<small class="chip">${text}</small>`;
function requester(r) {
  const a = r.asker,
    s = r.scenario;
  return `<div class="requester"><b style="background:hsl(${sim.staff.indexOf(a) * 59} 48% 38%)">${name(a)[0]}</b><div><strong>${name(a)}</strong> · ${role(a)}<br>${chip(s.category)}${s.urgency === "high" ? chip("Urgent") : ""}${s.followUp ? chip("Follow-up") : ""}</div></div>`;
}
function inbox() {
  return (
    queue
      .map(
        (r) =>
          `<section class="request">${requester(r)}<h3>${r.scenario.title} · <small>${requestStatus(r)}</small></h3><div class="options">${sim.offDuty(r.asker) ? button("view-" + r.id, "Review remotely", true) : button("now-" + r.id, "Come in now", true)}${r.snooze > 0 ? "" : button("later-" + r.id, "Later")}</div></section>`,
      )
      .join("") || "<p>No decisions waiting. Enjoy the skyline!</p>"
  );
}
function card() {
  const s = request.scenario;
  return `${requester(request)}${gauge("Mood", request.asker.mood)}<h2>${s.title}</h2><p>${s.summary}</p><p>Budget <strong>${money(score.budget)}</strong> · Rep ${score.reputation}</p>
 <div class="stack">${s.choices.map((c, i) => button("choose-" + i, c.label + "<br>" + [...preview(c.effects), c.requiresSign ? "Sign" : "", c.followUp ? "Follow-up" : ""].filter(Boolean).map(chip).join(""))).join("")}
 ${button("later", "Later")}</div>`;
}
function paper() {
  const s = request.scenario;
  return `<div class="paper"><small>SKYLINE HQ · HQ-38-2026-${String(request.id).padStart(3, "0")}</small><h2>${s.docTitle}</h2>${s.docLines.map((line) => "<p>" + line + "</p>").join("")}<hr>Adrian · CEO <small> / Draw below or hold to sign</small><canvas class="sig-pad" aria-label="Signature pad" width="640" height="216"></canvas></div>
 <div class="options"><button class="hold">Hold to sign</button><button class="erase">Clear</button></div>
 <div class="options">${button("back", "Back")}<button class="highlight" data-action="confirm" disabled>Confirm signature</button></div>`;
}
let confirming = false;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
export function clock(compact = false) {
  const minutes = Math.floor(climate.hour * 60);
  return (
    [Math.floor(minutes / 60), minutes % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":") +
    " · " +
    (compact ? "" : phase() + " · ") +
    cap(climate.weather)
  );
}
function choices(cmd, items, current) {
  return (
    '<div class="options">' +
    items.map((v) => button(cmd + "-" + v, cap(v), current === v)).join("") +
    "</div>"
  );
}
function cozy() {
  const home = getActiveFloor()?.id === "villa";
  const volume = Math.round(audio.volume * 100);
  return `<div class="clock">${clock()}</div>
 <label class="toggle"><input name="chill" type="checkbox" ${settings.chill ? "checked" : ""}> Chill mode</label>
 <small>Fewer visitors, gentler losses and no expiring requests.</small>
 <p>${button("photo", "Photo mode", true)} Drag or zoom to frame, tap to save a PNG and exit, or Esc to cancel.</p>
 <h3>${home ? "Home sounds" : "Lo-fi & office sounds"}</h3>
 <div class="mix">${button("mute", audio.muted ? "Unmute" : "Mute")}<input aria-label="Volume" type="range" min="0" max="100" value="${volume}"><output>${volume}%</output></div>
 <h3>Christmas decor</h3>${choices("christmas", ["on", "off"], seasonal.christmas ? "on" : "off")}
 <h3>Snow</h3>${choices("snow", ["on", "off"], seasonal.snow ? "on" : "off")}
 <label class="toggle"><input name="names" type="checkbox" ${progress.preferences.showAllNames ? "checked" : ""}> Show all names</label>
 <h3>Quality</h3>${choices("quality", qualities, quality)}
 <h3>Time of day</h3>${choices("time", ["auto", "Morning", "Afternoon", "Sunset", "Night"], climate.autoTime ? "auto" : phase())}
 <h3>Weather</h3>${choices("weather", ["auto", ...weathers], climate.autoWeather ? "auto" : climate.weather)}
 ${home ? "" : `<h3>Through reception</h3>${rooms.map((r, i) => "<p>" + r.name + " · " + (i < roomCount ? "Open" : r.at + " decisions") + "</p>").join("")}
 <h3>CEO suite</h3>${button("decor", "Decorate office", true)}`} <footer><small>${progress.status}</small>${confirming ? button("resetYes", "Confirm reset?", true) + button("cancel", "Cancel") : button("reset", "Reset progress")}</footer>`;
}
overlay.oninput = (e) => {
  if (e.target.type !== "range") return;
  setVolume(e.target.value / 100);
  overlay.querySelector("output").textContent = e.target.value + "%";
};
let recap;
function recapCard() {
  const { start, end, count, decisions, goals, unlocks } = recap;
  function delta(key) {
    const n = end[key] - start[key];
    if (n === 0) return "no change";
    return (
      (n > 0 ? "+" : n < 0 ? "−" : "") +
      (key === "budget" ? money(Math.abs(n)) : Math.abs(n))
    );
  }
  return `<h2>Good evening, Adrian</h2>
    <h3>Decisions · ${count}</h3>${decisions.map((line) => "<p>" + line + "</p>").join("")}
    <h3>Team mood</h3><p>Morale ${start.morale} → ${end.morale} · Focus ${start.focus} → ${end.focus}</p>
    <h3>Company</h3><p>Budget ${delta("budget")} · Reputation ${delta("reputation")}</p>
    <h3>Goals done · ${goals.length}</h3><p>${goals.join(" · ") || "None today"}</p>
    <h3>Unlocks · ${unlocks.length}</h3><p>${unlocks.join(" · ") || "None today"}</p>
    ${button("close", "Keep relaxing", true)}`;
}
function content() {
  switch (page) {
    case "desk":
      return deskItems.map((item, i) => {
        const chosen = deskChoice(item);
        const actions = item.choices.map((c, j) =>
          button("choose-" + i + "-" + j, c.label + " · " + preview(c.effects).join(" · "), j === 0)
        ).join("");
        return `<section><h3>${item.title}</h3>${chosen
          ? "✓ " + chosen.label
          : item.summary + actions}</section>`;
      }).join("") + button("inbox", "Open Inbox · " + queue.length);
    case "recap":
      return recapCard();
    case "inbox":
      return inbox();
    case "decision":
      return card();
    case "signing":
      return paper();
    case "decor":
      return (
        catalog
          .map(([id, name, rule, , ...styles]) => {
            const { enabled, variant, unlocked } = decorState[id];
            return (
              `<h3>${name}</h3>` +
              (unlocked
                ? `<div class="options">${button("style-" + id + "-toggle", enabled ? "On" : "Off", enabled)}${styles.map((label, i) => button("style-" + id + "-" + i, label, i === variant)).join("")}</div>`
                : `<small>Locked · Unlock: ${rule}</small>`)
            );
          })
          .join("") + button("cozy", "Back to Cozy & Audio")
      );
    case "cozy":
      return cozy();
    case "help":
      return `${button("whatsNew", "What's New", true)}<p>You’re Adrian, CEO of Floor 38. Tap or click the floor to walk, a seat to sit, or a person to open their menu. Either mouse button works. On touch, hold to walk even over a person or seat. Pinch or scroll to zoom.</p><p>Choose Stand or a new destination to get up. Walk through the entrance south of reception to go home. Use the villa’s front door to return. Tap the brass stairs beside the lounge to visit Skyline Cafe. Tap the cafe counter to order drinks and pastries. Find your suite at the back left, the pantry in the middle and the glass meeting room on the right.</p><p>Counts cover 14 staff. Approve red-dot drafts before colleagues finish independently. Tap a dashboard for the roster. Meet VIPs at reception and check Goals for today’s list.</p><p>Ivy announces CEO requests. Inbox holds three. Meet at your desk or open the gold pill. Later buys time, but requests expire after four minutes. Draw or hold to sign documents, then confirm. Watch Budget and Reputation in Overview.</p><p>Open Cozy to decorate your office, set time of day, weather and lo-fi volume. Tap Mochi for a morale boost. Progress autosaves in this browser. Staff arrive between 8:30 and 9:30 am. Tap your desk for daily decisions.</p>`;
    case "goals":
      return (
        `<p>★ 9/9 ${bonusGranted ? "bonus earned" : "bonus"} · +5 Morale · +3 Rep</p>` +
        goals
          .map(
            (g, i) =>
              `<p data-goal="${i}" class="${done.has(i) ? "complete" : ""}">${done.has(i) ? "✓" : "○"} &nbsp; ${g} · ${preview({ [goalRewards[i]]: 1 })[0]}</p>`,
          )
          .join("")
      );
    case "meeting":
      return `<div class="options">${button("pick", "Pick 4")}${button("all", "All")}${button("clear", "Clear")}${sim.meeting && !sim.meeting.joined ? button("join", "Join now") : ""}</div><h3>Team · ${selected.size}</h3><div class="chips">${list(invitees.map(name), "member-", (i) => selected.has(invitees[i]))}</div><h3>Topic</h3><div class="options">${list(sim.topics, "topic", (i) => topic === i)}</div><label class="toggle"><input type="checkbox" ${join ? "checked" : ""}> Join meeting</label><button class="highlight wide" data-action="start" ${selected.size ? "" : "disabled"}>Start meeting</button>`;
    case "call":
      return (
        '<div class="options">' +
        people
          .slice(1)
          .filter((a) => !sim.offDuty(a))
          .map((a) => button("call-" + people.indexOf(a), a.name))
          .join("") +
        "</div>"
      );
    case "person":
    case "chat":
      return person(who, page === "chat");
    case "tasks":
      return '<div class="stack">' + list(sim.tasks, "task") + "</div>";
    case "announce":
      return `<div class="options">${list(presets, "preset")}</div><form><input maxlength="60" aria-label="Custom announcement" placeholder="Write your own…" required><button class="highlight" data-action="send">Send</button></form>`;
    case "overview":
      return (
        `<p>${sim.meeting?.topic || sim.status} · ${sim.guests.length} visitor${sim.guests.length === 1 ? "" : "s"} ${sim.party ? "· Pantry break" : ""} ${sim.delivery ? "· Coffee run" : ""}</p>${gauge("Morale", score.morale)}${gauge("Focus", score.focus)}${gauge("Reputation", score.reputation)}<label class="meter">Budget <progress max="${Math.max(250000, score.budget)}" value="${score.budget}"></progress> ${money(score.budget)}</label><div class="summary">${sim.labels.map((l) => `<span data-status="${l}"><i></i>${l} ${sim.staff.filter((a) => sim.activity(a) === l).length}</span>`).join("")}</div>` +
        sim.staff
          .map((a, i) =>
            sim.offDuty(a)
              ? `<section class="row">${name(a)} · Off duty</section>`
              : `<section class="row"><section><strong>${name(a)}</strong> · ${role(a)}<br>${dot(a)} ${a.task || ""}</section>${(sim.activity(a) === "Needs help" ? button("approve-" + i, "Approve", true) : "") + button("praise-" + i, "Praise")}${button("office-" + i, "Call in")}</section>`,
          )
          .join("")
      );
  }
}
function render() {
  const titles = {
    desk: "Daily decisions",
    recap: "Day in review",
    decision: "CEO decision",
    signing: "Document signing",
    inbox: "Inbox",
    goals: "Daily goals",
    meeting: "Call meeting",
    person: "Colleague",
    tasks: "Assign task",
    overview: "Team overview",
    chat: "Office Chat",
    call: "Call to office",
    announce: "All-hands",
    decor: "Decorate office",
    cozy: "Cozy & Audio",
    help: "Office guide",
  };
  const html = `<article class="sheet ${page}" role="dialog" aria-modal="true" aria-label="${titles[page]}"><header><strong>${page === "person" && who === player ? "My office" : titles[page]}</strong><button aria-label="Close" data-action="close">×</button></header>${content()}</article>`;
  if (overlay.source === html) return;
  const scroll = overlay.firstChild?.scrollTop || 0;
  overlay.innerHTML = html;
  overlay.source = html;
  if (page === "signing") bindSignature(overlay);
  overlay.firstChild.scrollTop = scroll;
}
overlay.onchange = (e) => {
  if (e.target.name === "chill") settings.chill = e.target.checked;
  else if (e.target.name === "names")
    progress.preferences.showAllNames = e.target.checked;
  else if (e.target.type === "checkbox") join = e.target.checked;
};
overlay.onsubmit = (e) => {
  e.preventDefault();
  const value = e.target.querySelector("input").value.trim();
  if (value) {
    sim.announce(value);
    open();
  }
};
overlay.onclick = (e) => {
  // A canvas tap can send its compatibility click to the newly opened backdrop.
  if (e.target === overlay) {
    if (backdropPressed) action("close");
    return;
  }
  const key = e.target.closest("button")?.dataset.action;
  if (key && key !== "send") action(key);
};
window.addEventListener("keydown", (e) => {
  if (page && e.key === "Escape") action("close");
});
let lastHelp = -1;
export function action(key) {
  if (key === "whatsNew") {
    open();
    return showWhatsNew();
  }
  if (key === "photo") {
    open();
    photo.enter();
    return;
  }
  if (key === "needsHelp") {
    if (page === "person") lastHelp = sim.staff.indexOf(who);
    for (let step = 1; step <= sim.staff.length; step++) {
      const i = (lastHelp + step) % sim.staff.length;
      if (sim.activity(sim.staff[i]) === "Needs help") {
        lastHelp = i;
        return open("person", sim.staff[i]);
      }
    }
    if (page === "person") open();
    notices.unshift("Nobody needs help right now.");
    return;
  }
  if (key === "skipChat" && sim.chat) {
    finishWalk(sim.chat.person);
    if (player.seat?.z === -13.5) finishWalk(player);
    return;
  }
  if (key.startsWith("skip-")) {
    const r = queue.find((q) => key === "skip-" + q.id);
    if (r?.spot) finishWalk(r.asker);
    if (r?.called && player.seat?.z === -13.5) finishWalk(player);
    return;
  }
  const [cmd, index] = key.split("-");
  if (key === "cozy" || key === "decor") return open(key);
  if (key.startsWith("style-")) {
    const [, id, value] = key.split("-");
    if (value === "toggle") setDecor(id, !decorState[id].enabled);
    else setDecor(id, true, +value);
    return render();
  }
  if (key === "mute") {
    mute(!audio.muted);
    if (page === "cozy") render();
    return;
  }
  if (page === "cozy" && key !== "close") {
    if (cmd === "time")
      index === "auto" ? setAutoCycle(true) : setTimeOfDay(index);
    if (cmd === "weather") setWeather(index);
    if (cmd === "christmas" || cmd === "snow") seasonal[cmd] = index === "on";
    if (cmd === "quality") setQuality(index);
    if (key === "resetYes" && confirming) {
      transitionToFloor("office");
      for (const item of Object.values(player.held ?? {}))
        item.removeFromParent();
      delete player.held;
      sim.stand();
      progress.reset();
      return open();
    }
    confirming = key === "reset";
    return render();
  }
  if (page === "desk" && cmd === "choose") {
    decideAtDesk(+index, +key.split("-")[2], sim.secretary);
    return render();
  }
  if (key === "inbox") return open(key);
  if (cmd === "now" || cmd === "view" || cmd === "later") {
    const r = index ? queue.find((q) => q.id === Number(index)) : request;
    if (!r) return open();
    if (cmd === "later") {
      later(r);
      return page === "inbox" ? render() : open();
    }
    request = r;
    if (cmd === "now" && !sim.offDuty(r.asker)) {
      comeIn(r);
      if (autoRequest() !== r) return open();
    }
    return open("decision");
  }
  if (page === "decision" && key === "close") return action("later");
  if (page === "signing" && (key === "back" || key === "close"))
    return open("decision");
  if (cmd === "choose") {
    const choice = request.scenario.choices[index];
    if (choice.requiresSign) {
      signing = choice;
      return open("signing");
    }
    resolveDecision(request, choice);
    return open();
  }
  if (
    key === "confirm" &&
    page === "signing" &&
    !overlay.querySelector('[data-action="confirm"]').disabled
  ) {
    resolveDecision(request, signing, true);
    return open();
  }
  const a =
    index === undefined
      ? who
      : cmd === "call"
        ? people[index]
        : sim.staff[index];
  const n = Number(key.at(-1));
  if (cmd === "close" && page === "chat") sim.cancelChat();
  if (
    ["meeting", "goals", "help", "call", "announce", "overview"].includes(key)
  )
    return open(key);
  if (key === "invite") return open("meeting", a);
  if (key === "tasks") return open("tasks", a);
  if (key.startsWith("member")) {
    const b = invitees[index];
    if (selected.has(b)) selected.delete(b);
    else selected.add(b);
    return render();
  }
  if (key.startsWith("topic")) {
    topic = n;
    return render();
  }
  if (["pick", "all", "clear"].includes(key)) {
    selected = new Set(
      invitees.slice(
        0,
        key === "pick" ? 4 : key === "all" ? invitees.length : 0,
      ),
    );
    return render();
  }
  if (key.startsWith("preset")) sim.announce(presets[n]);
  if (key.startsWith("reply")) sim.reply(n);
  if (key.startsWith("task")) sim.assignTask(a, sim.tasks[n]);
  const run = {
    start: () => sim.callMeeting([...selected], sim.topics[topic], join),
    talk: () => sim.say(a, opening(a)),
    office: sim.callToOffice,
    call: sim.callToOffice,
    approve: sim.approveHelp,
    praise: sim.praise,
    greet: sim.greetGuest,
    coffee: sim.requestCoffee,
    pantry: sim.pantryBreak,
    join: sim.joinMeeting,
    end: sim.endMeeting,
    stand: sim.stand,
  };
  run[cmd]?.(a);
  if (page === "overview" && ["approve", "praise"].includes(cmd))
    return render();
  open();
}
export function refresh() {
  const floor = getActiveFloor();
  if (floor && floor.id !== "office" && page !== "cozy") return;
  if (photo.active) return;
  if (!page && (recap = takeRecap())) return open("recap");
  if (page === "cozy") {
    overlay.querySelector(".clock").textContent = clock();
    overlay.querySelector("footer small").textContent = progress.status;
    return;
  }
  if (["decision", "signing"].includes(page) && !queue.includes(request))
    open();
  const ready = autoRequest();
  if (
    !page &&
    !document.activeElement?.matches("input,textarea,[contenteditable]") &&
    ready
  ) {
    request = ready;
    open("decision");
  }
  if (!page && sim.chat?.ready && shownChat !== sim.chat) {
    shownChat = sim.chat;
    open("chat", sim.chat.person);
  }
  if (who && !people.includes(who)) open();
  if (
    ["desk", "inbox", "overview", "person", "call", "meeting", "goals"].includes(
      page,
    ) &&
    !overlay.querySelector(":active")
  )
    render();
}
