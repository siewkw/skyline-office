import { category, choice as c, chain } from "./factory";
const ask = category("Approvals");
export default [
  ask(
    "budget",
    "Demo booth budget",
    "The Penang expo has one corner booth left. The cheaper aisle spot is opposite the free samples.",
    c("Book the corner", "Prime spot secured!", {
      budget: -8500,
      reputation: 4,
      morale: 2,
    }),
    c("Take the aisle", "Bring on the foot traffic.", {
      budget: -2500,
      focus: -2,
      morale: 3,
    }),
  ),
  ask(
    "hire",
    "Support team hiring",
    "Our ticket queue now has a second page. Can we fund a new hire or rotate the team?",
    c("Fund the role", "Help is on the way.", {
      budget: -15000,
      focus: 6,
      morale: 4,
    }),
    c("Rotate shifts", "Everyone learns support.", {
      focus: -4,
      reputation: 2,
      morale: -2,
    }),
  ),
  ask(
    "raise",
    "Lead engineer raise",
    "Our engineer has led three releases on an old salary. A promotion would put it right.",
    c(
      "Promote now",
      "New lead, new pay band!",
      { budget: -6000, morale: 5, mood: 6 },
      chain("referral", 75),
    ),
    c("Offer extra leave", "A long weekend lands well.", {
      morale: 2,
      focus: -3,
      mood: -1,
    }),
  ),
  ask(
    "leave",
    "Balik kampung leave",
    "Two teammates need Friday off for the trip home. We have one demo to cover.",
    c("Cover it myself", "Adrian takes the demo.", {
      focus: -4,
      morale: 6,
      mood: 5,
    }),
    c("Move the demo", "Everyone catches the bus.", {
      reputation: -2,
      focus: 2,
      morale: 3,
    }),
  ),
  ask(
    "gear",
    "Design laptop replacement",
    "The design laptop sounds like a plane leaving KLIA. Repair or replace?",
    c("Replace it", "Quiet at last.", { budget: -7200, focus: 5, mood: 4 }),
    c("Send for repair", "Loaner issued.", {
      budget: -650,
      focus: -2,
      morale: 1,
    }),
  ),
  ask(
    "travel",
    "Johor client trip",
    "A Johor retailer wants a walkthrough before signing. They can do video at 8 am too.",
    c("Send two staff", "On the road to JB.", {
      budget: -1800,
      reputation: 4,
      focus: -2,
    }),
    c("Run it online", "Coffee before cameras.", {
      focus: 2,
      morale: -2,
      reputation: 1,
    }),
  ),
  ask(
    "overtime",
    "Weekend staffing",
    "A warehouse move needs weekend support. The client can wait until Monday for a fee rebate.",
    c("Pay volunteers double", "Weekend rota filled.", {
      budget: -3200,
      reputation: 3,
      morale: -2,
    }),
    c("Protect the weekend", "Monday it is.", {
      budget: -900,
      morale: 4,
      reputation: -1,
    }),
  ),
  ask(
    "training",
    "Design workshop places",
    "A local studio offers a day of accessible design training. One ticket or the whole crew?",
    c("Book the team", "New skills all round.", {
      budget: -4200,
      reputation: 3,
      morale: 4,
      focus: -2,
    }),
    c("Send one trainer", "Lunch lesson scheduled.", {
      budget: -600,
      focus: 2,
      mood: 3,
    }),
  ),
  ask(
    "intern",
    "Intern promotion",
    "Our intern found a reporting error nobody else caught. Graduation is next week.",
    c("Make an offer", "First job secured!", {
      budget: -9000,
      morale: 5,
      reputation: 2,
    }),
    c("Write a reference", "A warm introduction sent.", {
      reputation: 1,
      focus: -2,
      mood: -3,
    }),
  ),
];
