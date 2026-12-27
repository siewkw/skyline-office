import { category, choice as c, chain } from "./factory";
const ask = category("Project calls");
export default [
  ask(
    "campaign",
    "Campaign direction",
    "We can afford a splashy city billboard or a series of customer stories.",
    c("A · Billboard", "KL gets a new skyline ad.", {
      budget: -14000,
      reputation: 5,
    }),
    c("B · Customer stories", "Real voices win fans.", {
      budget: -3000,
      reputation: 3,
      focus: -3,
    }),
  ),
  ask(
    "launch",
    "Launch window",
    "Marketing has booked today’s spotlight. QA still wants another pass on checkout.",
    c(
      "Launch today",
      "We’re live!",
      { budget: 9500, reputation: 2, focus: -3 },
      chain("patch", 50),
    ),
    c("Delay one week", "QA gets breathing room.", {
      budget: -2500,
      focus: 4,
      morale: 3,
    }),
  ),
  ask(
    "client",
    "Client demo priority",
    "Our oldest account and a promising startup both want Thursday afternoon.",
    c("Back the regular", "Renewal secured.", {
      budget: 6000,
      reputation: 1,
      mood: -2,
    }),
    c("Pitch the startup", "Fresh faces at HQ.", {
      reputation: 4,
      morale: 2,
      focus: -3,
    }),
  ),
  ask(
    "extend",
    "Map project scope",
    "Our delivery map is over budget but finally knows where the islands are.",
    c("Extend two weeks", "Ferries make the map.", {
      budget: -8000,
      reputation: 4,
      morale: 3,
    }),
    c("Cut island routes", "Mainland build ships.", {
      focus: 5,
      reputation: -2,
    }),
  ),
  ask(
    "pricing",
    "Starter plan pricing",
    "Small shops love the demo but hesitate at checkout. Sales wants a cheaper plan.",
    c("Add a starter plan", "More shops join.", {
      reputation: 5,
      budget: -4000,
      focus: -2,
    }),
    c("Keep premium pricing", "Margins hold.", {
      budget: 3500,
      reputation: -2,
    }),
  ),
  ask(
    "beta",
    "Beta invitations",
    "Our waitlist hit a thousand overnight. Support has three headsets.",
    c("Invite everyone", "A very busy beta.", {
      reputation: 4,
      focus: -6,
      morale: -2,
    }),
    c("Invite fifty", "Feedback stays manageable.", {
      focus: 4,
      mood: 2,
      reputation: -1,
    }),
  ),
  ask(
    "brand",
    "Brand refresh",
    "The old logo disappears on phones. How far should design go?",
    c("Redesign everything", "Fresh look across HQ.", {
      budget: -11000,
      morale: 4,
      reputation: 4,
    }),
    c("Fix the icon", "Small screens sorted.", { budget: -1200, focus: 3 }),
  ),
  ask(
    "pack",
    "Welcome kit packaging",
    "Our welcome kit ships more air than stationery. Two prototypes made the shortlist.",
    c("Recycled sleeve", "Less waste, lighter parcels.", {
      budget: 1600,
      reputation: 2,
      focus: -2,
    }),
    c("Reusable tin", "A keepsake for every desk.", {
      budget: -3700,
      reputation: 4,
      morale: 2,
    }),
  ),
  ask(
    "push",
    "Notification timing",
    "The voucher goes live at midnight. Half our customers mute late alerts.",
    c("Send at midnight", "Night owls snap it up.", {
      budget: 4500,
      reputation: -3,
    }),
    c("Schedule for breakfast", "A kinder wake-up.", {
      reputation: 3,
      focus: 1,
      budget: 900,
    }),
  ),
];
