import { category, choice as c, chain } from "./factory";
const ask = category("People issues");
export default [
  ask(
    "debate",
    "Form design dispute",
    "Design wants a simpler form. Sales wants five more fields. The meeting is on slide 42.",
    c("Test both versions", "Customers break the tie.", {
      budget: -1500,
      morale: 3,
      reputation: 2,
    }),
    c("Pick the short form", "Slide 43 cancelled.", { focus: 4, mood: -2 }),
  ),
  ask(
    "mentor",
    "Pitch coaching",
    "A junior analyst knows the numbers but freezes at the first question.",
    c(
      "Rehearse over coffee",
      "Second run went smoothly.",
      { focus: -2, mood: 7, morale: 2 },
      { event: "coffee" },
    ),
    c("Pair with sales", "A steady co-presenter joins.", {
      reputation: 2,
      mood: 2,
      focus: -1,
    }),
  ),
  ask(
    "complaint",
    "After-hours requests",
    "A teammate says urgent requests keep arriving after dinner with a dozen people copied.",
    c("Set a delivery curfew", "Dinner reclaimed.", {
      morale: 5,
      reputation: -1,
    }),
    c("Create a duty inbox", "One clear escalation path.", {
      focus: 4,
      morale: -1,
      mood: 2,
    }),
  ),
  ask(
    "wfh",
    "Home office Fridays",
    "A two-hour commute is eating into one teammate’s study time. Can Fridays be remote?",
    c(
      "Grant a trial",
      "Friday commute cancelled.",
      { morale: 3, mood: 6, focus: -1 },
      chain("fairness", 80),
    ),
    c(
      "Offer staggered hours",
      "Rush hour avoided.",
      { focus: 3, mood: -2 },
      chain("fairness", 80),
    ),
  ),
  ask(
    "handoff",
    "Release notes ownership",
    "Product and QA both say the other side owns release notes. Yesterday’s notes just say ‘updates’.",
    c("Run a joint clinic", "One shared checklist.", {
      focus: -3,
      morale: 5,
      reputation: 2,
    }),
    c("Name a release editor", "One pen, one deadline.", {
      focus: 4,
      mood: -3,
    }),
  ),
  ask(
    "burnout",
    "Team workload check",
    "Our busiest squad has skipped lunch three days running. The pantry misses them.",
    c(
      "Take a team break",
      "Lunch is back.",
      { focus: -3, mood: 5 },
      { event: "pantry" },
    ),
    c("Hire temporary cover", "The backlog shrinks.", {
      budget: -4500,
      focus: 3,
      morale: 4,
    }),
  ),
  ask(
    "credit",
    "Award recognition",
    "The award slide lists sales alone. The data crew built the winning demo.",
    c(
      "Thank both teams publicly",
      "Everyone takes a bow.",
      { morale: 6, focus: -1 },
      { event: "announce" },
    ),
    c("Split the bonus", "Credit in ringgit.", {
      budget: -2500,
      morale: 4,
      mood: 5,
    }),
  ),
  ask(
    "noise",
    "Desk noise issue",
    "The quiet corner now hosts daily speakerphone demos. Even the plants know the pitch.",
    c("Install acoustic panels", "Peace returns.", { budget: -2600, focus: 5 }),
    c("Rotate the demo desk", "A quieter morning.", {
      focus: 2,
      morale: -2,
      mood: 3,
    }),
  ),
];
