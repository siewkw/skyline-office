import { chatter } from "./characters/chatter";
import { checkWhatsNew } from "./ui/whatsNew";
import {
  registerFloor,
  transitionToFloor,
  getActiveFloor,
  updateFloor,
} from "./floors/registry";
import { office } from "./floors/office";
import { villa } from "./floors/villa";
import { cafe } from "./floors/cafe";
import { floorUI } from "./ui/floors";
import { updateDay } from "./game/day";
import { sample, resetSamples, level } from "./scene/quality";
import { restore, autosave, save } from "./game/save";
import { updateAtmosphere, climate, phase } from "./scene/atmosphere";
import { soundscape, thunder, mute } from "./audio/soundscape";

import { selectedPerson } from "./ui/panels";
import { hud } from "./ui/hud";
import { staff } from "./characters/life";
import "./furniture/interior";
import { draw, renderer } from "./controls/view";
if (!new URLSearchParams(location.search).has("fresh")) restore();
registerFloor(office);
registerFloor(cafe);
registerFloor(villa);
transitionToFloor("office");
checkWhatsNew();
window.addEventListener("pagehide", () => save());
window.addEventListener(
  "click",
  (e) => {
    if (!e.target.closest('[data-action="mute"]')) mute(false);
  },
  { once: true, capture: true },
);
const stats = document.createElement("div");
stats.className = "fps";
stats.hidden = !new URLSearchParams(location.search).has("fps");
document.body.append(stats);
window.addEventListener("keydown", (e) => {
  if (
    !e.repeat &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    (e.key.toLowerCase() === "f" || e.key === "`")
  )
    stats.hidden = !stats.hidden;
});
let last, start, frames, request;
function frame(ms) {
  const dt = Math.max(0, Math.min(0.1, (ms - last) / 1000));
  last = ms;
  const inOffice = getActiveFloor().id === "office";
  const previousHour = climate.hour;
  updateAtmosphere(dt, thunder);
  updateDay(previousHour);
  floorUI(updateFloor(dt, ms / 1000, { renderer }));
  chatter(dt, getActiveFloor());
  soundscape(inOffice ? staff : [], climate.weather, getActiveFloor().id, phase() === "Night");
  draw(inOffice ? selectedPerson() : undefined);
  hud(dt);
  autosave(dt);
  frames++;
  const seconds = (ms - start) / 1000;
  if (seconds >= 0.5) {
    const fps = frames / seconds;
    const { calls, triangles } = renderer.info.render;
    stats.textContent = `${fps.toFixed(1)} FPS · ${calls} calls · ${triangles} tris · ${level}`;
    sample(fps, seconds);
    start = ms;
    frames = 0;
  }
  request = requestAnimationFrame(frame);
}
function visibility() {
  cancelAnimationFrame(request);
  if (document.hidden) return;
  resetSamples();
  frames = 0;
  start = last = performance.now();
  request = requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) save();
  visibility();
});
visibility();
