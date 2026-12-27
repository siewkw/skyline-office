import { score, done, goals, decisionCount, events } from "./rewards";
import { catalog, decorState } from "./decor";
import { rooms, roomCount } from "../furniture/rooms";
import { scenarioById } from "../scenarios";
import { climate, phase } from "../scene/atmosphere";

function snapshot() {
  return {
    score: { ...score },
    count: decisionCount,
    goals: [...done],
    unlocks: [
      ...catalog.filter(([id]) => decorState[id].unlocked).map(([, name]) => name),
      ...rooms.slice(0, roomCount).map((r) => r.name),
    ],
  };
}
export let day = { start: snapshot(), highlights: [], ended: false, pending: null };
events.addEventListener("decision", ({ detail }) => {
  day.highlights = [...day.highlights, detail].slice(-2);
});
function valid(s) {
  return Number.isSafeInteger(s?.count) && Array.isArray(s.goals) &&
    Array.isArray(s.unlocks) && Object.keys(score).every(k => Number.isFinite(s.score?.[k]));
}
export function restoreDay(data) {
  day = valid(data?.start) && Array.isArray(data.highlights)
    ? structuredClone(data)
    : { start: snapshot(), highlights: [], ended: phase() === "Night", pending: null };
  if (day.pending && (!valid(day.pending.start) || !valid(day.pending.end) ||
    !Array.isArray(day.pending.highlights))) day.pending = null;
}
export function updateDay(previousHour) {
  // Only an automatic sunrise rearms the recap. Manual time presets are scenery.
  if (climate.autoTime && previousHour < 6 && climate.hour >= 6) day.ended = false;
  if (day.ended || phase() !== "Night") return;
  const end = snapshot();
  day = {
    pending: { start: day.start, end, highlights: day.highlights },
    start: end, highlights: [], ended: true,
  };
}
export function takeRecap() {
  const result = day.pending;
  day.pending = null;
  if (!result) return;
  const { start, end, highlights } = result;
  return {
    start: start.score, end: end.score, count: end.count - start.count,
    decisions: highlights.flatMap(item => {
      const s = scenarioById(item?.id);
      const choice = s?.choices.find((_, i) => i === item.index);
      return choice ? [s.title + " · " + choice.label] : [];
    }),
    goals: goals.filter((_, i) => end.goals.includes(i) && !start.goals.includes(i)),
    unlocks: [...catalog.map(([, name]) => name), ...rooms.map(r => r.name)]
      .filter(name => end.unlocks.includes(name) && !start.unlocks.includes(name)),
  };
}
