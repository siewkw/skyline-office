import { reward, score, notices } from "./rewards";

export const tasks = [
  "Ship launch deck",
  "Prep client pitch",
  "Audit Q4 notes",
  "Test new build",
];
const results = [
  "the client loved it",
  "the client booked a demo",
  "the numbers check out",
  "the release passed testing",
];
export const pending = [];

export function schedule(a, task) {
  const name = a.name.split(" ")[0];
  pending.push({ name, task, remaining: 60 + Math.random() * 120 });
  notices.unshift(name + " is on it: " + task);
}

export function updateAssignments(dt) {
  for (let i = pending.length - 1; i >= 0; i--) {
    const job = pending[i];
    if ((job.remaining -= dt) > 0) continue;
    pending.splice(i, 1);
    const gain = Math.min(2, 100 - score.reputation);
    const result = results[tasks.indexOf(job.task)];
    reward(
      job.name +
        " finished " +
        job.task +
        ": " +
        result +
        (gain ? ", +" + gain + " Rep" : " · Rep at maximum"),
      0,
      0,
      null,
      { reputation: gain },
    );
  }
}
