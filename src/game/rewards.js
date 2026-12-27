export const score = { morale: 76, focus: 80 },
  goals = [
    "Take a seat",
    "Approve a draft",
    "Call a team meeting",
    "Hold an office 1:1",
    "Order coffee from Ivy",
    "Greet a visitor or announce",
  ],
  done = new Set(),
  notices = [];
export function reward(message, morale = 0, focus = 0, goal) {
  score.morale = Math.min(100, score.morale + morale);
  score.focus = Math.min(100, score.focus + focus);
  if (goal != null && !done.has(goal)) {
    done.add(goal);
    message += " · Goal " + done.size + "/6 ✓";
  }
  if (message) notices.push(message);
}
