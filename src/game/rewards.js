export const score = { morale: 76, focus: 80, reputation: 74, budget: 250000 };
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
    .filter(([, n]) => n)
    .map(([key, n]) =>
      key === "budget"
        ? (n > 0 ? "+" : "-") + money(Math.abs(n), true)
        : (n > 0 ? "+" : "") + n + " " + labels[key],
    );
}
export function reward(message, morale = 0, focus = 0, goal, effects = {}) {
  score.morale = clamp(score.morale + morale);
  score.focus = clamp(score.focus + focus);
  score.reputation = clamp(score.reputation + (effects.reputation || 0));
  score.budget = Math.max(0, score.budget + (effects.budget || 0));
  const before = done.size;
  if (goal != null) done.add(goal);
  if (decisionCount >= 5) done.add(6);
  if (signedCount >= 2) done.add(7);
  if (score.reputation >= 78) done.add(8);
  if (done.size > before)
    message += " · Goal " + done.size + "/" + goals.length + " ✓";
  if (message) notices.push(message);
}
export function recordDecision(choice, asker) {
  decisionCount++;
  if (choice.requiresSign) signedCount++;
  const e = choice.effects;
  asker.mood = clamp(asker.mood + (e.mood || 0));
  reward(
    [choice.outcome, ...preview(e)].join(" · "),
    e.morale,
    e.focus,
    null,
    e,
  );
}
export function restoreRewards(data) {
  Object.assign(score, data.score);
  decisionCount = data.decisionCount;
  signedCount = data.signedCount;
  done.clear();
  data.done.forEach((id) => done.add(id));
  notices.length = 0;
}
