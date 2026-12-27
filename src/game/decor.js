import { decisionCount, score, notices, events } from "./rewards";
export const catalog = [
  [
    "plants",
    "Plants",
    "make 1 decision",
    () => decisionCount >= 1,
    "Jade",
    "Lime",
  ],
  [
    "rug",
    "Rug",
    "reach RM 255,000",
    () => score.budget >= 255000,
    "Clay",
    "Teal",
  ],
  [
    "lamp",
    "Floor lamp",
    "reach 76 Reputation",
    () => score.reputation >= 76,
    "Honey",
    "Rose",
  ],
  [
    "art",
    "Wall art",
    "make 3 decisions",
    () => decisionCount >= 3,
    "Dawn",
    "Dusk",
  ],
  [
    "tank",
    "Fish tank",
    "make 5 decisions",
    () => decisionCount >= 5,
    "Reef",
    "Lagoon",
  ],
  [
    "player",
    "Record player",
    "reach 80 Reputation",
    () => score.reputation >= 80,
    "Oak",
    "Mint",
  ],
];
const preview = new URLSearchParams(globalThis.location?.search).has("unlock");
export const decorState = {};
export let revision = 0;
let saved;
export function restoreDecor(data) {
  saved = {};
  for (const [id, , , earned] of catalog) {
    const item = data?.[id],
      unlocked = item?.unlocked === true || earned();
    saved[id] = {
      unlocked,
      enabled: unlocked && item?.enabled !== false,
      variant: item?.variant === 1 ? 1 : 0,
    };
    decorState[id] = preview
      ? { unlocked: true, enabled: true, variant: 0 }
      : saved[id];
  }
  revision++;
}
restoreDecor();
export function serializeDecor() {
  return structuredClone(saved);
}
export function checkUnlocks() {
  for (const [id, name, , earned] of catalog) {
    const item = saved[id];
    if (!item.unlocked && earned()) {
      item.unlocked = item.enabled = true;
      notices.push("New decor unlocked · " + name);
      revision++;
    }
  }
}
events.addEventListener("growth", checkUnlocks);
export function setDecor(id, enabled, variant = decorState[id]?.variant) {
  const item = decorState[id];
  if (
    !item?.unlocked ||
    typeof enabled !== "boolean" ||
    ![0, 1].includes(variant)
  )
    return false;
  Object.assign(item, { enabled, variant });
  revision++;
  return true;
}
