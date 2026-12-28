import { gentle } from "./cozy";
export const events = new EventTarget();
export const score = { morale: 76, focus: 80, reputation: 74, budget: 250000 };
export const goalRewards = [
  "morale",
  "focus",
  "focus",
  "morale",
  "focus",
  "morale",
  "focus",
  "focus",
  "morale",
];
export let bonusGranted = false;
const history = Object.fromEntries(Object.keys(score).map((k) => [k, []]));
export function trend(key) {
  const net = history[key].reduce((sum, n) => sum + n, 0);
  return net > 0 ? "↑" : net < 0 ? "↓" : "→";
}
export let decisionCount = 0,
  signedCount = 0;
export const goals = [
    "Take a seat",
    "Approve a draft",
    "Call a team meeting",
    "Hold an office 1:1",
    "Order coffee from Ivy",
    "Greet a visitor or announce",
    "Make 5 decisions",
    "Sign 2 documents",
    "Reach 78 Reputation",
  ],
  done = new Set(),
  notices = [];
export const clamp = (n) => Math.max(0, Math.min(100, n));
export const money = (n, compact = false) =>
  "RM " +
  (compact && n >= 1000
    ? +(n / 1000).toFixed(1) + "k"
    : n.toLocaleString("en-US"));
export function preview(effects) {
  const labels = {
    morale: "Morale",
    focus: "Focus",
    reputation: "Rep",
    mood: "Mood",
  };
  return Object.entries(effects)
    .map(([k, n]) => [k, gentle(n, k)])
    .filter(([, n]) => n)
    .map(([key, n]) =>
      key === "budget"
        ? (n > 0 ? "+" : "-") + money(Math.abs(n), true)
        : (n > 0 ? "+" : "") + n + " " + labels[key],
    );
}
export function reward(message, morale = 0, focus = 0, goal, effects = {}) {
  const previous = { ...score };
  score.morale = clamp(score.morale + gentle(morale));
  score.focus = clamp(score.focus + gentle(focus));
  score.reputation = clamp(score.reputation + gentle(effects.reputation || 0));
  score.budget = Math.max(
    0,
    score.budget +
      (effects.purchase
        ? -effects.purchase
        : gentle(effects.budget || 0, "budget")),
  );
  function complete(id) {
    if (done.has(id)) return;
    done.add(id);
    const key = goalRewards[id];
    score[key] = clamp(score[key] + 1);
    message +=
      " · Goal " +
      done.size +
      "/" +
      goals.length +
      " ✓ " +
      preview({ [key]: 1 })[0];
  }
  if (goal != null) complete(goal);
  if (decisionCount >= 5) complete(6);
  if (signedCount >= 2) complete(7);
  if (score.reputation >= 78) complete(8);
  if (message) notices.push(message);
  grantBonus();
  events.dispatchEvent(new Event("growth"));
  for (const key in history) {
    const change = score[key] - previous[key];
    if (!change) continue;
    history[key].push(change);
    if (history[key].length > 3) history[key].shift();
  }
}
function grantBonus() {
  if (done.size !== goals.length || bonusGranted) return;
  bonusGranted = true;
  score.morale = clamp(score.morale + 5);
  score.reputation = clamp(score.reputation + 3);
  notices.push("★ All 9 goals complete! +5 Morale · +3 Rep");
}
export function recordDecision(choice, asker, scenario) {
  decisionCount++;
  if (choice.requiresSign) signedCount++;
  const e = choice.effects;
  asker.mood = clamp(asker.mood + gentle(e.mood || 0));
  reward(
    [choice.outcome, ...preview(e)].join(" · "),
    e.morale,
    e.focus,
    null,
    e,
  );
  if (e.budget >= 10000 || (scenario === "partner" && choice.requiresSign))
    events.dispatchEvent(new Event("deal"));
}
export function restoreRewards(data) {
  Object.assign(score, data.score);
  decisionCount = data.decisionCount;
  signedCount = data.signedCount;
  done.clear();
  data.done.forEach((id) => done.add(id));
  notices.length = 0;
  for (const changes of Object.values(history)) changes.length = 0;
  bonusGranted = data.bonusGranted === true;
  grantBonus();
}
