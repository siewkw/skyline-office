# Progress

## Done
- Expanded the CEO suite from 12 × 8 to 12 × 13 with skyline windows, executive desk, guest chairs and sofa area. Chromium review, navigation tests and build passed.
- Added two co-working dashboards, reception dashboard and SVG favicon. Chromium verified 16 tagged characters at startup, live totals of 14 staff through status changes, three screens and favicon HTTP 200. npm test and npm run build passed.
- Added activity dots and live counts for the 14 staff NPCs. Click a colleague needing help to approve their draft. Simulation passed.
- Added name tags, interactive speech, guide and meeting status. Verified movement, zoom, dialogue and marker in Chromium. Fixed chair and lounge clearance. Ten simulation runs passed, then production build passed with a bundle size warning.
- Scheduled staff, visitors and meetings. Accelerated 750-second run reached all activities and completed five meetings.
- Added furnished lounge, table tennis, seating, plants, shadows and instanced geometry.
- Project folder created and git initialized. Brief written to BRIEF.md.
- Tower floor, skyline, office rooms, desks, grid navigation, wandering staff and follow camera implemented. Install, Vite dev server and production build passed.

## Next
- Both milestones complete. No outstanding items.

## How to run
- npm install, npm run dev (open printed URL), npm run build. Right-click to walk, scroll to zoom.
- Left-click a character to talk. Open ? for the guide. npm test simulates 750 seconds and checks navigation, guest flow, presenters and meeting group sizes.

SCAFFOLD: DONE
Original .git is read-only here. Use ./history.sh log or ./history.sh status for local commits in .local-history.

POLISH: DONE

## Deployment
Published on GitHub Pages at https://siewkw.github.io/skyline-office/ from the root of gh-pages.

## Round 2
- Moved the unchanged character meshes into src/characters/model.js. The 14 staff, roaming, guest visits, meetings, dashboards and original environment remain active.
- Added 23 chair targets, nine sofa cushions with approach and exit paths, and four interactive displays. Trimmed the end of the adjacent desk to clear Ivy’s chair.
- Tap or click the floor to walk, a seat to sit, or a character for actions. Both mouse buttons work. Use the wheel or pinch to zoom and hold on touch to force a walk.
- Added meetings with overflow seating and presenter dialogue, office conversations, tasks, draft approvals, praise, Ivy’s coffee delivery, announcements, pantry breaks and VIP greetings.
- Added a responsive CEO dock, live team overview, Morale and Focus, six session goals, office events and notifications.
- Verified the original 750-second simulation and extended seat and action tests with npm test. Checked npm run build and browser layouts at 390×844 and 1280×800.

ROUND2: DONE

## Round 3
- Added 42 shuffled CEO requests and eight choice-driven follow-ups across five categories. Ivy announces visitors, who reserve a chair or wait by the desk. Inbox supports three requests, deferral, expiry and calling visitors in.
- Added decision previews, office reactions, RM Budget, Reputation and nine goals. Sign documents by drawing on the pad or holding for 450 ms and confirming.
- Normal play starts requests at 22 seconds, then every 60–120 seconds when space permits. Use ?fast for accelerated testing.
- Verified npm test and npm run build. Smoke coverage includes the full deck, queue timing, expiry, blocked follow-ups, signatures, goals and earlier office actions. Checked Chrome layouts at 390×844 and 1280×800 and exercised touch and mouse signing controls.

ROUND3: DONE

## Round 3 polish and Round 4 Batch 1

- Audited all 50 titles and varied Ivy’s announcements by urgency and category. Inbox and desk prompts follow each visitor through arrival, signing and departure.
- Added continuous lighting, sunset shadows, illuminated skyline windows, four lamps, drifting clouds, glass streaks, rain and lightning. Eight coworkers leave through reception after hours. Unanswered requests remain available for remote review.
- Added offline Web Audio lo-fi music and responsive office and weather sounds. The Cozy & Audio sheet controls volume, time, weather and a two-step progress reset.
- Added browser autosave for stats, goals, decision totals, deck history, climate and volume. Use ?fresh to skip loading or ?fast for a 28-second day.
- Verified npm test and npm run build. The 750-second simulation covers meetings of 3–6 with the day cycle running. Checked Chrome header geometry at 1280×800 and 390×844, reset controls and touch-mode save restoration.

ROUND4_BATCH1: DONE

## Round 4 Batch 2

- Added six milestone unlocks with two styles each. Open Cozy & Audio → Decorate office to manage them. Autosave preserves earned items and choices, loads older saves and clears decor on reset. Use ?unlock for a temporary decor preview.
- Mochi follows floor routes, naps on a lounge cushion and rewards pets with one Morale every 20 seconds. The cat stays outside the staff counters.
- Added pooled coffee steam, stretching, plant watering, pantry birthdays and big-deal celebrations. Use ?fast to accelerate birthdays. Phone limits are six steam puffs, 40 confetti pieces and three hearts.
- Passed npm test and npm run build. Checked Chromium at 390×844 and 1280×800 for cat interaction, header separation, button heights and horizontal overflow. Physical phone frame rates remain unmeasured.

ROUND4_BATCH2: DONE
