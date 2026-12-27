import { score, money } from "../game/rewards";
import * as T from "three";
import { scene } from "../scene/world";
import { labels } from "../characters/life";

function panel(x, z, title) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 272;
  const ctx = canvas.getContext("2d");
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const screen = new T.Mesh(
    new T.PlaneGeometry(3.36, 1.78),
    new T.MeshBasicMaterial({ map }),
  );
  screen.position.set(x, 1.94, z);
  scene.add(screen);
  return (rows, colors) => {
    ctx.fillStyle = "#0b2035";
    ctx.fillRect(0, 0, 512, 272);
    ctx.fillStyle = "white";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(title, 24, 50);
    ctx.font = "bold 27px sans-serif";
    rows.forEach(([label, value], i) => {
      const y = 98 + i * 48;
      ctx.fillStyle = "#ccdeed";
      ctx.fillText(label, 24, y);
      ctx.fillStyle = "#25445e";
      ctx.fillRect(215, y - 21, 210, 20);
      ctx.fillStyle = colors[i];
      ctx.fillRect(215, y - 21, (210 * value) / 14, 20);
      ctx.fillText(value, 448, y);
    });
    if (title.startsWith("WELCOME")) {
      ctx.fillStyle = "#ffce81";
      ctx.fillText(
        "Morale " + score.morale + "    Focus " + score.focus,
        24,
        226,
      );
      ctx.fillText(
        "Rep " + score.reputation + "    Budget " + money(score.budget, true),
        24,
        259,
        465,
      );
    }
    map.needsUpdate = true;
  };
}
const staffPanel = panel(-14, -2.8, "STAFF  /  LIVE");
const taskPanel = panel(-9.8, -2.8, "FLOOR  /  ACTIVITY");
const reception = panel(1, 4.94, "WELCOME  /  38");
const taskStates = ["work", "meeting", "walk", "coffee"];
const tasks = taskStates.map(() => 0);
let last = "";
export function updateScreens(totals, colors, staff, guests) {
  tasks.fill(0);
  for (const actor of staff) {
    const index = taskStates.indexOf(actor.state);
    if (index >= 0) tasks[index]++;
  }
  const key = [...totals, ...tasks, guests, ...Object.values(score)].join();
  if (last === key) return;
  last = key;
  staffPanel(
    labels.map((name, i) => [name, totals[i]]),
    colors,
  );
  taskPanel(
    ["At desks", "Briefing", "Walking", "Coffee"].map((name, i) => [
      name,
      tasks[i],
    ]),
    ["#74bdff", "#54e6af", "#ffbd51", "#df98ff"],
  );
  reception(
    [
      ["Staff", staff.length],
      ["Visitors", guests],
      ["Available", totals[1]],
    ],
    ["#54e6af", "#ffbd51", "#74bdff"],
  );
}
