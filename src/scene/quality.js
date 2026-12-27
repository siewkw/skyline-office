export const choices = ["auto", "low", "medium", "high"];
export let quality = "auto";
function startingLevel() {
  return globalThis.innerWidth < 700 ? "medium" : "high";
}
export let level = startingLevel();
let slow = 0,
  fast = 0;
export function resetSamples() {
  slow = fast = 0;
}
export function setQuality(value) {
  quality = choices.includes(value) ? value : "auto";
  level = quality === "auto" ? startingLevel() : quality;
  resetSamples();
}
export function sample(fps, seconds) {
  if (quality !== "auto") return;
  slow = fps < 45 ? slow + seconds : 0;
  fast = fps >= 57 ? fast + seconds : 0;
  const index = choices.indexOf(level);
  if (slow >= 3 && index > 1) level = choices[index - 1];
  else if (fast >= 20 && index < choices.indexOf(startingLevel()))
    level = choices[index + 1];
  else return;
  resetSamples();
}

// Use the smallest particle budget on phones in either orientation.
export function particleLevel(width = globalThis.innerWidth, height = globalThis.innerHeight) {
  return width < 700 || (width < 1000 && height < 500) ? "low" : level;
}
