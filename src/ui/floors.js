import { player } from "../characters/people";
import { climate } from "../scene/atmosphere";
import { meeting, walkTo } from "../characters/life";
import { photo } from "../game/cozy";
import { money, score } from "../game/rewards";
import { cafeClosed, menu, purchase } from "../floors/orders";
import {
  getActiveFloor,
  getFloor,
  listFloors,
  transitionToFloor,
} from "../floors/registry";
import { camera, renderer, viewport } from "../controls/view";

const dialog = document.createElement("dialog");
dialog.className = "cafe-menu";
dialog.setAttribute("aria-labelledby", "menu-title");
dialog.innerHTML = `<header><div><strong id="menu-title">Skyline Cafe</strong><div id="balance"></div></div><button aria-label="Close menu">Done</button></header>
${["Drinks", "Pastries"]
  .map(
    (title, i) =>
      `<h2>${title}</h2>${menu
        .slice(i * 4, i * 4 + 4)
        .map(
          (item) =>
            `<button data-order="${item.id}"><span>${item.name}</span><b>${money(item.price)}</b></button>`,
        )
        .join("")}`,
  )
  .join("")}`;
const toast = document.createElement("div");
toast.className = "order-toast";
toast.setAttribute("role", "status");
const curtain = document.createElement("div");
curtain.className = "floor-transition";
curtain.setAttribute("role", "status");
const prompt = document.createElement("button");
prompt.className = "floor-prompt";
prompt.hidden = true;
document.body.append(dialog, toast, curtain, prompt);
let busy = false,
  timeout;
function notice(message) {
  toast.textContent = message;
  clearTimeout(timeout);
  timeout = setTimeout(() => (toast.textContent = ""), 2600);
}
function closedNotice() {
  if (dialog.open) dialog.close();
  notice("Cafe closed — opens tomorrow morning");
}
function openCafeMenu() {
  if (
    getActiveFloor()?.id !== "cafe" ||
    busy ||
    photo.active ||
    document.querySelector(".shade:not([hidden])")
  )
    return;
  if (cafeClosed()) return closedNotice();
  dialog.querySelector("#balance").textContent =
    "Balance · " + money(score.budget);
  for (const button of dialog.querySelectorAll("[data-order]"))
    button.disabled = score.budget < menu[button.dataset.order].price;
  dialog.showModal();
}
dialog.onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const id = button.dataset.order;
  if (id === undefined) return dialog.close();
  if (cafeClosed()) return closedNotice();
  if (!purchase(id)) return;
  dialog.close();
  notice("Ordered " + menu[id].name + " · " + money(menu[id].price));
};
function travel(portal) {
  if (busy) return;
  busy = true;
  const next = getFloor(portal.to);
  curtain.textContent =
    next.id === "villa"
      ? "Heading Home · Modern Villa"
      : (next.id === "office" ? "Returning to " : "Heading to ") +
        next.name +
        " · Floor " +
        next.number;
  curtain.classList.add("show");
  prompt.hidden = true;
  setTimeout(() => {
    transitionToFloor(portal.to, { portal });
    renderer.shadowMap.needsUpdate = true;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        curtain.classList.remove("show");
        busy = false;
      }),
    );
  }, 420);
}
export function floorUI(portal) {
  const floor = getActiveFloor();
  if (dialog.open && cafeClosed()) closedNotice();
  const blocked =
    busy ||
    photo.active ||
    dialog.open ||
    document.querySelector(".shade:not([hidden])");
  if (portal && !blocked) return travel(portal);
  const near = (p) =>
    Math.hypot(player.p.x - p.x, player.p.z - p.z) <
    (floor.id === "villa" ? 1.75 : 2.7);
  const stairs = floor.portals.find((p) => !p.silent && near(p));
  const counter =
    floor.counter &&
    Math.abs(player.p.x - floor.counter.x) < 5.4 &&
    Math.abs(player.p.z - floor.counter.z) < 3.1;
  prompt.hidden = !!blocked || !(stairs || counter || floor.closed);
  if (!prompt.hidden) {
    const label = stairs ? stairs.label : floor.closed ? "Closed" : "Cafe menu";
    if (prompt.textContent !== label) prompt.textContent = label;
    prompt.onclick = stairs ? () => walkTo(stairs.x, stairs.z) : openCafeMenu;
  }
}
export function floorAction(hit) {
  if (hit.portal) walkTo(hit.portal.x, hit.portal.z);
  if (hit.menu) openCafeMenu();
}
const position = ({ x, z }) => ({ x, z });
window.__skyline = Object.freeze({
  getHour: () => climate.hour,
  meetingActive: () => !!meeting,
  cafeClosed,
  visibleCafeActors: () => getActiveFloor().id === "cafe"
    ? getFloor("cafe").actors.filter((a) => a !== player && a.model.visible).length
    : 0,
  getFloor: () => getActiveFloor().id,
  listFloors: () =>
    listFloors().map(({ id, name, number }) => ({ id, name, number })),
  getPlayerPos: () => ({ ...position(player.p), state: player.state }),
  getStairPos: () => ({ y: 0, ...structuredClone(getActiveFloor().portals[0]) }),
  getPortals: () => structuredClone(getActiveFloor().portals),
  getVillaSeats: () => structuredClone(getFloor("villa").seats),
  getDrawCalls: () => renderer.info.render.calls,
  getCounterPos: () => ({ ...getFloor("cafe").counter }),
  getCafeSeats: () =>
    getFloor("cafe").seats.map((s) => ({
      ...s,
      occupied: getFloor("cafe").actors.some((a) => a.seat === s),
    })),
  getHeldItems: () =>
    Object.fromEntries(
      Object.entries(player.held ?? {}).map(([k, v]) => [k, v.userData.order]),
    ),
  getBudget: () => score.budget,
  getRenderInfo: () => ({ ...renderer.info.render }),
  project(x, y, z) {
    const v = player.p.clone().set(x, y, z).project(camera);
    return {
      x: ((v.x + 1) * viewport.width) / 2,
      y: ((1 - v.y) * viewport.height) / 2,
    };
  },
  walkTo,
  openCafeMenu,
});
