import { category, choice as c } from "./factory";
export default [
  category("Approvals")(
    "encore",
    "Office party encore",
    "The rooftop photos are a hit. Now the night shift wants its own party.",
    c(
      "Host a second night",
      "Night crew celebrated!",
      { budget: -2400, morale: 5 },
      { event: "party" },
    ),
    c("Send meal vouchers", "Supper delivered.", {
      budget: -900,
      morale: 2,
      focus: 1,
    }),
  ),
  category("Project calls")(
    "patch",
    "Checkout bug fix",
    "That early launch left a bug in checkout. Some orders appear twice.",
    c("Roll back now", "Duplicates stopped.", {
      budget: -4000,
      focus: 3,
      reputation: -2,
    }),
    c(
      "Run a hotfix sprint",
      "Checkout rescue started.",
      { focus: -6, reputation: 3, morale: -2 },
      { event: "crisis" },
    ),
  ),
  {
    sign: true,
    docTitle: "Bayu Labs • Tour addendum",
    docLines: [
      "Add one joint showcase in Kuching.",
      "Travel capped at RM 3,200.",
    ],
    ...category("Signatures")(
      "tour",
      "Roadshow extension",
      "Bayu loved the joint stage. They want to bring the show to Kuching.",
      c(
        "Sign the extension",
        "Kuching joins the tour.",
        { budget: -3200, reputation: 5 },
        { requiresSign: true },
      ),
      c("Stick to two cities", "Crew gets a breather.", {
        morale: 3,
        reputation: -1,
      }),
    ),
  },
  category("Surprises")(
    "billing",
    "Vendor billing mismatch",
    "The invoice audit found a duplicate hire. Echo Hall offers a discount for settling today.",
    c("Pay the corrected bill", "Discount locked in.", {
      budget: -5100,
      reputation: 3,
    }),
    c("Check past bills too", "Finance opens the archives.", {
      focus: -4,
      budget: -5600,
      mood: 4,
    }),
  ),
  category("People issues")(
    "fairness",
    "Remote work policy",
    "Word of the commute discussion travelled fast. Three more people want flexible Fridays.",
    c("Publish shared criteria", "Clear rules for everyone.", {
      morale: 5,
      focus: -2,
    }),
    c("Review each request", "Individual plans agreed.", {
      mood: 5,
      focus: -4,
      reputation: 2,
    }),
  ),
  category("Surprises")(
    "article",
    "Press interview request",
    "A journalist liked our typo apology and wants the story behind the billboard.",
    c("Share the blooper reel", "A good laugh in print.", {
      reputation: 4,
      focus: -2,
    }),
    c("Give the team privacy", "Printers breathe easier.", {
      morale: 4,
      reputation: -1,
    }),
  ),
  category("Project calls")(
    "scope",
    "Extra resort scope",
    "Our new hotel client thinks free setup covers its newest island property too.",
    c("Quote a fixed fee", "Paid installation agreed.", {
      budget: 4800,
      reputation: -2,
    }),
    c("Include this last site", "Island team delighted.", {
      budget: -1800,
      reputation: 4,
      focus: -2,
    }),
  ),
  category("Approvals")(
    "referral",
    "Developer referral",
    "Our newly promoted lead knows an excellent developer who could start next week.",
    c("Fund a paid trial", "A new pair of hands.", {
      budget: -3000,
      focus: 4,
      mood: 4,
    }),
    c("Invite to open interviews", "A fair shortlist.", {
      reputation: 3,
      focus: -2,
    }),
  ),
].map((s) => ({ ...s, followUp: true }));
