import { hud } from "./ui/hud";
import { life } from "./characters/life";
import "./furniture/interior";
import { tick } from "./characters/people";
import { draw, renderer } from "./controls/view";
let last = performance.now();
renderer.setAnimationLoop((ms) => {
  const dt = Math.max(0, Math.min(0.1, (ms - last) / 1000));
  last = ms;
  life(dt, ms / 1000);
  tick(dt, ms / 1000);
  draw();
  hud(dt);
});
