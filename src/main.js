import { updateDay } from "./game/day";
import { sample, resetSamples, level } from "./scene/quality";
import { moments } from "./game/moments";
import { updateCat } from "./characters/pet";
import { updateDecor } from "./furniture/decor";
import { restore, autosave, save } from "./game/save";
import { updateAtmosphere, climate } from "./scene/atmosphere";
import { soundscape, thunder, mute } from "./audio/soundscape";

import { selectedPerson } from "./ui/panels";
import { hud } from "./ui/hud";
import { life, staff } from "./characters/life";
import "./furniture/interior";
import { updateChristmas } from "./scene/christmas";
import { tick } from "./characters/people";
import { draw, renderer } from "./controls/view";
if (!new URLSearchParams(location.search).has("fresh")) restore();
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
  const previousHour = climate.hour;
  updateAtmosphere(dt, thunder);
  updateDay(previousHour);
  if (updateChristmas(ms / 1000) && renderer) renderer.shadowMap.needsUpdate = true;
  life(dt, ms / 1000);
  tick(dt, ms / 1000);
  moments(dt, ms / 1000);
  updateCat(dt, ms / 1000);
  updateDecor(ms / 1000);
  soundscape(staff, climate.weather);

  draw(selectedPerson());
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
