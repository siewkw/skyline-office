import { category, choice } from "../scenarios/factory";
import {
  recordDecision,
  score,
  done,
  goals,
  decisionCount,
  events,
} from "./rewards";
import { catalog, decorState } from "./decor";
import { rooms, roomCount } from "../furniture/rooms";
import { scenarioById } from "../scenarios";
import { climate, phase } from "../scene/atmosphere";

const ask = category("Desk");
export const deskItems = [
  ask(
    "lunch",
    "Team lunch",
    "How should we get the team together?",
    choice("Order lunch", "Lunch is on the company!", {
      morale: 4,
      budget: -360,
    }),
    choice("Plan a picnic", "I’ll bring fruit for the picnic.", { morale: 2 }),
  ),
  ask(
    "campaign",
    "Campaign launch",
    "Marketing wants to test a new audience.",
    choice("Fund the pilot", "We got the pilot budget!", {
      morale: 3,
      budget: -1800,
    }),
    choice("Use our newsletter", "Our campaign made the newsletter.", {
      morale: 1,
      focus: 2,
    }),
  ),
  ask(
    "hours",
    "Commuting in the rain",
    "What’s our plan for afternoon showers?",
    choice("Allow flex hours", "Flex hours make the commute easier.", {
      morale: 3,
    }),
    choice("Cover rides home", "Glad we can claim a ride home.", {
      morale: 4,
      budget: -420,
    }),
  ),
];
export function deskChoice(item) {
  return item.choices.find((c) => c.id === day.desk?.[item.id]);
}
export function decideAtDesk(index, option, assistant) {
  const item = deskItems[index];
  const selected = item?.choices[option];
  if (!selected || deskChoice(item)) return;
  day.desk = { ...day.desk, [item.id]: selected.id };
  recordDecision(selected, assistant, item.id);
  const detail = { desk: true, id: item.id, index: option };
  events.dispatchEvent(Object.assign(new Event("decision"), { detail }));
}

function snapshot() {
  return {
    score: { ...score },
    count: decisionCount,
    goals: [...done],
    unlocks: [
      ...catalog
        .filter(([id]) => decorState[id].unlocked)
        .map(([, name]) => name),
      ...rooms.slice(0, roomCount).map((r) => r.name),
    ],
  };
}
export let day = {
  start: snapshot(),
  highlights: [],
  ended: false,
  pending: null,
};
events.addEventListener("decision", ({ detail }) => {
  day.highlights = [...day.highlights, detail].slice(-2);
});
function valid(s) {
  return (
    Number.isSafeInteger(s?.count) &&
    Array.isArray(s.goals) &&
    Array.isArray(s.unlocks) &&
    Object.keys(score).every((k) => Number.isFinite(s.score?.[k]))
  );
}
export function restoreDay(data) {
  day =
    valid(data?.start) && Array.isArray(data.highlights)
      ? structuredClone(data)
      : {
          start: snapshot(),
          highlights: [],
          ended: phase() === "Night",
          pending: null,
        };
  if (
    day.pending &&
    (!valid(day.pending.start) ||
      !valid(day.pending.end) ||
      !Array.isArray(day.pending.highlights))
  )
    day.pending = null;
}
export function updateDay(previousHour) {
  // Only an automatic sunrise rearms the recap. Manual time presets are scenery.
  if (climate.autoTime && previousHour < 6 && climate.hour >= 6) {
    day.ended = false;
    day.desk = {};
  }
  if (day.ended || phase() !== "Night") return;
  const end = snapshot();
  day = {
    desk: day.desk,
    pending: { start: day.start, end, highlights: day.highlights },
    start: end,
    highlights: [],
    ended: true,
  };
}
export function takeRecap() {
  const result = day.pending;
  day.pending = null;
  if (!result) return;
  const { start, end, highlights } = result;
  return {
    start: start.score,
    end: end.score,
    count: end.count - start.count,
    decisions: highlights.flatMap((item) => {
      const s = item?.desk
        ? deskItems.find((d) => d.id === item.id)
        : scenarioById(item?.id);
      const choice = s?.choices.find((_, i) => i === item.index);
      return choice ? [s.title + " · " + choice.label] : [];
    }),
    goals: goals.filter(
      (_, i) => end.goals.includes(i) && !start.goals.includes(i),
    ),
    unlocks: [
      ...catalog.map(([, name]) => name),
      ...rooms.map((r) => r.name),
    ].filter(
      (name) => end.unlocks.includes(name) && !start.unlocks.includes(name),
    ),
  };
}
