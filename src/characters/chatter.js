import { climate } from "../scene/atmosphere";
import { score } from "../game/rewards";
import { deskItems, deskChoice } from "../game/day";
import { player } from "./people";
import { free, say } from "./life";

let cooldown = 4,
  lastLine;
export function chatter(dt, floor) {
  if ((cooldown -= dt) > 0 || floor.closed) return;
  cooldown = 1;
  const cafe = floor.id === "cafe";
  const nearby = floor.actors
    .filter(
      (a) =>
        a !== player &&
        a.model.visible &&
        (cafe || (!a.visitor && (free(a) || a.next === "home"))),
    )
    .sort(
      (a, b) =>
        a.p.distanceToSquared(player.p) - b.p.distanceToSquared(player.p),
    );
  const speaker = nearby[0];
  if (
    !speaker ||
    speaker.p.distanceTo(player.p) > (cafe ? 9 : 5) ||
    floor.actors.some((a) => a.ttl > 0)
  )
    return;

  const { hour, weather } = climate;
  let greeting = cafe ? "Try the oat latte." : "Client deck’s ready.";
  if (hour >= 18)
    greeting = cafe ? "One last cup?" : "Heading off for the day.";
  else if (hour < 10) greeting = "Morning! Sleep well?";
  else if (hour >= 12 && hour < 13.5) greeting = "Noodles for lunch?";
  const lines = [
    greeting,
    score.morale < 60 ? "Could use a breather." : "Good energy today.",
  ];
  if (weather === "rain" || weather === "storm")
    lines.push("Rain’s picking up.");
  if (!cafe)
    for (const item of deskItems) {
      const choice = deskChoice(item);
      if (choice) lines.push(choice.outcome);
    }
  const fresh = lines.filter((line) => line !== lastLine);
  lastLine = fresh[Math.floor(Math.random() * fresh.length)];
  say(speaker, lastLine);
  cooldown = 14 + Math.random() * 10;
}
