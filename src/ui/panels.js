import * as sim from "../characters/life";
import { player, team, people } from "../characters/people";
import { score, goals, done } from "../game/rewards";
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
const dot = (a) =>
  '<span data-status="' + status(a) + '"><i></i>' + status(a) + "</span>";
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
export function open(key, a) {
  backdropPressed = false;
  page = key;
  who = a;
  overlay.source = null;
  if (key === "meeting") {
    invitees = a && !team.includes(a) ? [...team, a] : team;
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
  const head = `<h3>${name(a)} · ${role(a)}</h3>${dot(a)} · ${a.task || a.state}${gauge("Mood", a.mood)}`;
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
function content() {
  switch (page) {
    case "help":
      return `<p>You’re Adrian, CEO of Floor 38. Tap or click the floor to walk, a seat to sit, or a person to open their menu. Either mouse button works. On touch, hold to walk even over a person or seat. Pinch or scroll to zoom.</p><p>Choose Stand or a new destination to get up. Find your suite at the back left, the pantry in the middle and the glass meeting room on the right.</p><p>Counts cover 14 staff. Approve red-dot drafts before colleagues finish independently. Tap a dashboard for the roster. Meet VIPs at reception and check Goals for today’s list.</p>`;
    case "goals":
      return goals
        .map(
          (g, i) =>
            `<p data-goal="${i}" class="${done.has(i) ? "complete" : ""}">${done.has(i) ? "✓" : "○"} &nbsp; ${g}</p>`,
        )
        .join("");
    case "meeting":
      return `<div class="options">${button("pick", "Pick 4")}${button("all", "All")}${button("clear", "Clear")}${sim.meeting && !sim.meeting.joined ? button("join", "Join now") : ""}</div><h3>Team · ${selected.size}</h3><div class="chips">${list(invitees.map(name), "member-", (i) => selected.has(invitees[i]))}</div><h3>Topic</h3><div class="options">${list(sim.topics, "topic", (i) => topic === i)}</div><label class="toggle"><input type="checkbox" ${join ? "checked" : ""}> Join meeting</label><button class="highlight wide" data-action="start" ${selected.size ? "" : "disabled"}>Start meeting</button>`;
    case "call":
      return (
        '<div class="options">' +
        people
          .slice(1)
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
        `<p>${sim.meeting?.topic || sim.status} · ${sim.guests.length} visitor${sim.guests.length === 1 ? "" : "s"} ${sim.party ? "· Pantry break" : ""} ${sim.delivery ? "· Coffee run" : ""}</p>${gauge("Morale", score.morale)}${gauge("Focus", score.focus)}<div class="summary">${sim.labels.map((l) => `<span data-status="${l}"><i></i>${l} ${sim.staff.filter((a) => sim.activity(a) === l).length}</span>`).join("")}</div>` +
        sim.staff
          .map(
            (a, i) =>
              `<section class="row"><section><strong>${name(a)}</strong> · ${role(a)}<br>${dot(a)} ${a.task || ""}</section>${(sim.activity(a) === "Needs help" ? button("approve-" + i, "Approve", true) : "") + button("praise-" + i, "Praise")}${button("office-" + i, "Call in")}</section>`,
          )
          .join("")
      );
  }
}
function render() {
  const titles = {
    goals: "Daily goals",
    meeting: "Call meeting",
    person: "Colleague",
    tasks: "Assign task",
    overview: "Team overview",
    chat: "Office Chat",
    call: "Call to office",
    announce: "All-hands",
    help: "Office guide",
  };
  const html = `<article class="sheet ${page}" role="dialog" aria-label="${titles[page]}"><header><strong>${page === "person" && who === player ? "My office" : titles[page]}</strong><button aria-label="Close" data-action="close">×</button></header>${content()}</article>`;
  if (overlay.source === html) return;
  const scroll = overlay.firstChild?.scrollTop || 0;
  overlay.innerHTML = html;
  overlay.source = html;
  overlay.firstChild.scrollTop = scroll;
}
overlay.onchange = (e) => {
  if (e.target.type === "checkbox") join = e.target.checked;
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
export function action(key) {
  const [cmd, index] = key.split("-");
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
  if (key === "tasks") {
    const options = overlay.querySelector(".options");
    options.innerHTML = list(sim.tasks, "task");
    page = "tasks";
    return;
  }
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
  if (sim.chat?.ready && shownChat !== sim.chat) {
    shownChat = sim.chat;
    open("chat", sim.chat.person);
  }
  if (who && !people.includes(who)) open();
  if (
    ["overview", "person", "call", "meeting", "goals"].includes(page) &&
    !overlay.querySelector(":active")
  )
    render();
}
