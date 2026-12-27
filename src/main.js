import { restore, autosave, save } from "./game/save";
import { updateAtmosphere, climate } from "./scene/atmosphere";
import { soundscape, thunder, mute } from "./audio/soundscape";

import { hud } from "./ui/hud";
import { life, staff } from "./characters/life";
import "./furniture/interior";
import { tick } from "./characters/people";
import { draw, renderer } from "./controls/view";
if (!new URLSearchParams(location.search).has("fresh")) restore();
window.addEventListener("pagehide", () => save());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) save();
});
window.addEventListener(
  "click",
  (e) => {
    if (!e.target.closest('[data-action="mute"]')) mute(false);
  },
  { once: true, capture: true },
);
let last = performance.now();
renderer.setAnimationLoop((ms) => {
  const dt = Math.max(0, Math.min(0.1, (ms - last) / 1000));
  last = ms;
  updateAtmosphere(dt, thunder);
  life(dt, ms / 1000);
  tick(dt, ms / 1000);
  soundscape(staff, climate.weather);
  autosave(dt);
  draw();
  hud(dt);
});
