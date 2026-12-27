import { updateScreens } from "./screens";
import "./style.css";
import { camera, ray } from "../controls/view";
import { people, player } from "../characters/people";
import { status, say, staff, activity, labels } from "../characters/life";
document.body.insertAdjacentHTML(
  "beforeend",
  `
<header><b>38</b><section><strong>Skyline HQ</strong><small></small></section></header>
<section id="counts" aria-label="Staff activity"></section><button aria-label="Office guide">?</button>
<aside hidden><strong>Office guide</strong><p>You’re Adrian, the CEO. Right-click the floor to walk, scroll to zoom and click a colleague to talk.</p><p>Counts cover 14 staff, excluding you and guests. Click a red-dot colleague to approve a draft. They’ll finish independently if you’re busy.</p>The executive suite is at the back left. Find coffee in the center and briefings behind the glass on the right. Meet guests by reception or watch a rally near the entrance.</aside>
<footer><span>Right-click</span> Move <span>Scroll</span> Zoom <span>Click</span> Talk</footer>`,
);
const help = document.querySelector("aside"),
  info = document.querySelector("small");
document.querySelector("button").onclick = () => (help.hidden = !help.hidden);
document.querySelector("canvas").onclick = (e) => {
  const hit = ray(e).intersectObjects(people.map((a) => a.model))[0];
  const a = people.find((a) => a.model === hit?.object.parent);
  if (a && activity(a) === "Needs help") {
    a.review = false;
    a.wait = 4;
    return say(a, "Thanks for approving the draft!");
  }
  if (a && activity(a) === "Done") return say(a, "Draft sent!");
  if (a)
    say(
      a,
      a === player
        ? "Time for a floor walk."
        : {
            work: "Just finishing the prototype.",
            coffee: "Want a latte?",
            meeting: "We saved you a seat!",
            play: "First to eleven!",
            mop: "Careful, wet floor!",
            visit: "Lovely view up here.",
          }[a.state] || "Hi Adrian! Good to see you.",
    );
};
const counters = labels.map((label) => {
  const item = document.createElement("section");
  item.dataset.status = label;
  item.innerHTML = "<i></i>" + label + " <output></output>";
  document.querySelector("#counts").append(item);
  return item.lastElementChild;
});
const colors = counters.map((node) =>
  getComputedStyle(node.parentElement).getPropertyValue("--dot").trim(),
);
const tags = new Map();
export function hud(dt) {
  const totals = labels.map(() => 0);
  for (const a of staff) totals[labels.indexOf(activity(a))]++;
  updateScreens(totals, colors, staff, people.length - staff.length - 1);
  counters.forEach((node, i) => {
    if (node.value !== String(totals[i])) node.value = totals[i];
  });
  if (info.textContent !== status) info.textContent = status;
  for (const [a, node] of tags)
    if (!people.includes(a)) {
      node.remove();
      tags.delete(a);
    }
  for (const a of people) {
    if (!tags.has(a)) {
      const tag = document.createElement("div");
      tag.textContent = a.name;
      tag.prepend(document.createElement("i"));
      if (a === player) tag.className = "ceo";
      document.body.append(tag);
      tags.set(a, tag);
    }
    const tag = tags.get(a),
      v = a.p.clone();
    const label = activity(a);
    if (tag.dataset.status !== label) {
      tag.dataset.status = label;
      tag.setAttribute("aria-label", a.name + ", " + label);
    }
    v.y += 2;
    v.project(camera);
    tag.style.left = (v.x + 1) * 50 + "%";
    tag.style.top = (1 - v.y) * 50 + "%";
    if (a.ttl > 0) {
      a.ttl -= dt;
      tag.dataset.line = a.line;
    } else delete tag.dataset.line;
  }
}
