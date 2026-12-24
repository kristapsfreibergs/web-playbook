# publictransport.com.mt

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
**Terms: ask the user first.** The [terms](https://www.publictransport.com.mt/terms-and-conditions/) ("Terms of Use – Website") forbid to "conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction and data harvesting)". They also say "nor may you create a link to any part of our website other than the home page". Before opening the site, tell the user this and that the company could block them or hold them liable. Go on only after a clear yes.
Rules: robots.txt only closes the text search (`/?s=`, `/search/`). One person, one page at a time, no bulk collecting.

Buses in Malta and Gozo.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip from A to B | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Timetable of one route, first and last bus | only looks | [tasks/route-timetable.md](tasks/route-timetable.md) |
| Detours and changes | only looks | `/latest-service-updates/`, command in both tasks |
| Fares and travel cards | only looks | below |
| Register, top up or replace a card | **changes** the account, **costs money** | the user |

## Fares

Per person, cash or bank card on the bus, from `/fares-and-tickets/`:

- **Day routes:** €2.00 in winter (18 October 2026 to 12 June 2027), €2.50 in summer. Valid 2 hours with changes, so there and back is usually two tickets
- **Night (N) and special routes:** €3.00
- **TD buses** (the planner's "Airport Direct 3" is TD3): €3.00, TD1 €3.50. Does a €2 ticket count towards it? The site doesn't say: add both
- **Free** on day and night routes with a personal tallinja card, not on TD buses
- Travel cards: same page

## Traps

- **The search form shows the previous search.** Trust the address.
- **Without coordinates** the planner says "No journeys".
- **Route pages:** each direction has its own day menu. Switch direction and it jumps back to Monday.
- **Stop names exist twice,** one per direction. Give the number.
- **Public holidays,** such as 1 January, have their own hours: `/about-us/news/`.
- **A time that has passed** shows trips from now.
- **The planner knows only about the next 10 days.** Later: try the same weekday next week.
- **No trips between Malta and Gozo.** Plan two: to Ċirkewwa, and from Mġarr. The ferry is extra.
- **At a change** the first bus can stop next to the named stop (Bombi 2A, not 4).
- Long walk between Valletta and Sliema can be a ferry.

## Not mapped yet

Live bus times, on-demand buses, card pages.
