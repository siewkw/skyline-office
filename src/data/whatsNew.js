// Keep releases newest first and increment the version for each update.
export const releases = [
  {
    version: "1",
    date: "28 December 2026",
    title: "Skyline Cafe is open",
    items: [
      {
        icon: "🎄",
        title: "Explore Floor 39",
        detail: "See the new cafe all dressed up for Christmas.",
      },
      {
        icon: "↕",
        title: "Take the stairs",
        detail: "Walk between the office on Floor 38 and the cafe on Floor 39.",
      },
      {
        icon: "🥐",
        title: "Order from the Cafe Menu",
        detail: "Pay in RM for drinks and pastries, then hold your order while you sit.",
      },
      {
        icon: "☕",
        title: "Join the team for a break",
        detail: "Your colleagues pop upstairs for coffee and time to unwind.",
      },
    ],
  },
];

export function shouldShowWhatsNew(seen) {
  return !(Number(seen) >= Number(releases[0].version));
}
