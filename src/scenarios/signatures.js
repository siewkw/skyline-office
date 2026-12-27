import { category, choice as c, chain } from "./factory";
function doc(id, title, summary, docTitle, docLines, effects, hold, options) {
  return {
    ...category("Signatures")(
      id,
      title,
      summary,
      c("Sign " + title.toLowerCase(), "Signed · " + title, effects, {
        ...options,
        requiresSign: true,
      }),
      hold,
    ),
    sign: true,
    docTitle,
    docLines,
  };
}
export default [
  doc(
    "contract",
    "Service contract",
    "Kite Mart wants weekend coverage for its first three stores.",
    "Kite Mart • Service schedule",
    [
      "Three outlets, twelve weekends.",
      "RM 18,000 payable on signature.",
      "Two-hour response window.",
    ],
    { budget: 18000, focus: -5, morale: -2 },
    c("Offer weekdays only", "Weekends stay free.", {
      morale: 4,
      reputation: -2,
    }),
  ),
  doc(
    "partner",
    "Partner deal",
    "Bayu Labs has offered us the headline slot on its roadshow.",
    "Bayu Labs • Joint showcase",
    [
      "Two cities, one shared stage.",
      "HQ contributes RM 5,000.",
      "Both teams retain their own designs.",
    ],
    { budget: -5000, reputation: 5, focus: -1 },
    c("Pass this season", "Calendar cleared.", { focus: 4, reputation: -1 }),
    chain("tour", 70),
  ),
  doc(
    "nda",
    "Pilot NDA",
    "A mystery retailer will reveal its prototype once we agree to keep it private.",
    "Orchid • Confidential pilot",
    [
      "Named project staff only.",
      "Keep designs private for 12 months.",
      "Delete samples after review.",
    ],
    { reputation: 3, focus: -2 },
    c("Request a shorter term", "Review moved back.", { focus: 2, mood: -2 }),
  ),
  doc(
    "invoice",
    "Vendor invoice",
    "The AV bill lists two mixers. Our crew remembers one.",
    "Echo Hall • Invoice 813",
    [
      "Stage and lighting hire.",
      "Two audio mixers included.",
      "RM 6,800 due today.",
    ],
    { budget: -6800, reputation: 2 },
    c(
      "Hold for audit",
      "Finance is counting cables.",
      { focus: -2, mood: 2 },
      chain("billing", 55),
    ),
  ),
  doc(
    "offer",
    "Offer letter",
    "Our top QA candidate has a second offer and a soft spot for flexible hours.",
    "QA associate • Appointment",
    [
      "Flexible start before 10 am.",
      "RM 12,000 reserved for onboarding.",
      "Start next Monday.",
    ],
    { budget: -12000, focus: 5, morale: 2 },
    c("Reopen interviews", "Search extended.", { focus: -3, morale: -2 }),
  ),
  doc(
    "policy",
    "Policy update",
    "The team wants quiet mornings. Clients will need an emergency contact.",
    "Focus hours • Staff handbook",
    ["No internal meetings before 11 am.", "One duty lead takes urgent calls."],
    { focus: 6, morale: 2, reputation: -1 },
    c("Keep calendars open", "Clients get first pick.", {
      reputation: 2,
      focus: -3,
    }),
  ),
  doc(
    "lease",
    "Lease addendum",
    "The tiny room next door could finally give sales a place for calls.",
    "Floor 38 • Suite B",
    [
      "Six months of exclusive use.",
      "RM 9,600 prepaid.",
      "Furniture included.",
    ],
    { budget: -9600, focus: 5, morale: 2 },
    c("Release the option", "No moving day.", { focus: -2, mood: -2 }),
  ),
  doc(
    "sponsor",
    "Sponsorship agreement",
    "A student design fair needs a headline sponsor and two judges.",
    "Spark Fair • Gold sponsor",
    [
      "RM 7,500 for student grants.",
      "Two judges on Saturday.",
      "Logo on the main stage.",
    ],
    { budget: -7500, reputation: 6, focus: -3 },
    c("Volunteer judges only", "Two judges confirmed.", {
      reputation: 2,
      morale: 2,
      focus: -2,
    }),
  ),
];
