import { category, choice as c, chain } from "./factory";
const ask = category("Surprises");
const urgent = (...args) => ({ ...ask(...args), urgency: "high" });
export default [
  urgent(
    "crisis",
    "Client dashboard down",
    "A retailer’s live sales chart is blank an hour before its board meeting.",
    c(
      "Deploy the response team",
      "Recovery underway.",
      { focus: -6, reputation: 5, morale: -2 },
      { event: "crisis" },
    ),
    c("Send a verified snapshot", "Board pack saved.", {
      focus: -2,
      reputation: 1,
      budget: -800,
    }),
  ),
  urgent(
    "pr",
    "Billboard typo",
    "Our billboard promises ‘free shipping forever’. The printer missed ‘this Friday’ and social media noticed.",
    c(
      "Own the typo publicly",
      "Correction posted.",
      { reputation: 4, budget: -2500 },
      chain("article", 60),
    ),
    c("Replace the boards quietly", "New posters go up.", {
      budget: -1000,
      reputation: -2,
      focus: 2,
    }),
  ),
  ask(
    "vip",
    "VIP contract negotiation",
    "A hotel group will sign today if we include setup across three resorts.",
    c(
      "Include setup",
      "Three resorts signed!",
      { budget: 12000, focus: -4 },
      chain("scope", 85),
    ),
    c("Offer one resort pilot", "A smaller debut.", {
      budget: 3500,
      focus: 2,
      reputation: 1,
    }),
  ),
  urgent(
    "deadline",
    "Urgent tender deadline",
    "The submission portal closes at noon. Our case study is still in rough notes.",
    c("Sprint to finish", "Submitted with minutes left.", {
      focus: -4,
      morale: -3,
      reputation: 5,
    }),
    c("Use the standard deck", "A tidy submission.", {
      focus: 2,
      reputation: -1,
    }),
  ),
  ask(
    "party",
    "Rooftop party",
    "The team hit its quarterly target. The rooftop is free tonight and someone knows a satay vendor.",
    c(
      "Book the satay",
      "Skewers for everyone!",
      { budget: -3500, morale: 7, focus: -2 },
      { ...chain("encore"), event: "party" },
    ),
    c(
      "Toast at standup",
      "Cheers around the floor.",
      { morale: 3, focus: 1 },
      { event: "announce" },
    ),
  ),
  urgent(
    "ac",
    "Air-con breakdown",
    "The AC stopped just as the sun reached the west windows. Facilities has one express slot.",
    c("Pay the express fee", "Cool air returns.", {
      budget: -2100,
      focus: 4,
      morale: 2,
    }),
    c("Send everyone home", "Laptops packed.", { morale: 4, focus: -4 }),
  ),
  ask(
    "media",
    "Surprise media interview",
    "A business radio host downstairs has lost a guest. Can Adrian talk about local hiring?",
    c("Take the mic", "Floor 38 hits the airwaves.", {
      reputation: 5,
      focus: -4,
    }),
    c("Send a written quote", "A neat mention online.", {
      reputation: 1,
      focus: 1,
    }),
  ),
  urgent(
    "poach",
    "Competitor poaching attempt",
    "A competitor wants our top designer. The designer wants time to build a prototype.",
    c("Fund a design sprint", "Talent stays in house.", {
      budget: -7000,
      morale: 4,
      mood: 5,
    }),
    c("Reserve Friday afternoons", "A prototype gets its start.", {
      focus: -4,
      mood: 4,
      reputation: 2,
    }),
  ),
];
