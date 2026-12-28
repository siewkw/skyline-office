// Keep releases newest first and increment the version for each update.
export const releases = [
  {
    version: "3",
    date: "28 December 2026",
    title: "Welcome Home",
    items: [
      {
        icon: "🏡",
        title: "Your Modern Luxury Villa",
        detail: "Walk through the Floor 38 office entrance anytime to head home.",
      },
      {
        icon: "🌿",
        title: "Take a look around",
        detail: "Explore the grand living room, marble kitchen, master bedroom and private study, then relax in the spa nook or by the terrace plunge pool.",
      },
      {
        icon: "🛋️",
        title: "Put your feet up",
        detail: "Click the sofa, dining chairs, desk chair or poolside loungers to sit and unwind.",
      },
      {
        icon: "🌙",
        title: "A quieter view",
        detail: "Enjoy a clean screen and soft sounds at home as the same KL weather and sky follow you from day to night.",
      },
    ],
  },
  {
    version: "2",
    date: "28 December 2026",
    title: "Take your time at Skyline",
    items: [
      {
        icon: "🌤️",
        title: "Longer days and nights",
        detail: "The clock runs four times slower for a more relaxed day.",
      },
      {
        icon: "💬",
        title: "Meet at your own pace",
        detail: "Meetings keep going until you click “End Meeting”.",
      },
      {
        icon: "☕",
        title: "Skyline Cafe after hours",
        detail:
          "At night, the lights dim to a warm glow and the Closed sign goes up. You can still visit and take a seat.",
      },
      {
        icon: "🕘",
        title: "A daily rhythm",
        detail:
          "Staff arrive in the morning, take midday breaks and head home after 6 PM.",
      },
      {
        icon: "🎧",
        title: "Office and cafe sounds",
        detail:
          "Hear soft typing downstairs and lo-fi beats upstairs. Tap the speaker to mute or unmute.",
      },
      {
        icon: "🌦️",
        title: "KL weather",
        detail:
          "Watch afternoon rain streak the windows and catch the sunset glow.",
      },
      {
        icon: "👋",
        title: "Office chatter",
        detail: "Walk by to hear how the team feels about the day.",
      },
      {
        icon: "🖊️",
        title: "Daily decisions",
        detail:
          "Tap the CEO desk to make small choices that shape team morale.",
      },
    ],
  },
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
        detail:
          "Pay in RM for drinks and pastries, then hold your order while you sit.",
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
