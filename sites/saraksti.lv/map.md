# saraksti.lv

Checked 2026-12-25 · Chrome, signed out · login: not needed
**Unclear rules: tell the user first.** The operator's [app terms](https://www.rigassatiksme.lv/files/rigas_satiksmes_mobilas_lietotnes_lietosanas_noteikumi_28_09_2026.pdf) (5.4, in Latvian) forbid "automatizētu datu iegūšanu" (collecting data automatically). They speak only of the mobile app, but this website shows the same live data. We found no terms for the website, and no robots.txt. Tell the user this once, and that the operator could block access; stop if they don't want it.
Rules: only when the user asks, one run per question. No repeating in the background, no collecting, no storing. Block or robot check? Stop and tell the user.

Timetables, live times, live map and planner of Rīgas satiksme: trams, trolleybuses, buses and night bus in Riga. Latvian, or English with `/en`.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Next departures live, nearest stop, where is my bus | only looks | [tasks/next-departures.md](tasks/next-departures.md) |
| Trip with changes, last ride home, step-free, ticket, stops of a line | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Detours and changes for the lines of a trip | only looks | [tasks/trip-news.md](tasks/trip-news.md) |
| Favourites, saved places | changes (this browser only) | star on the page |

Get one task: `site saraksti.lv TASK`. Tickets, fines, luggage, bicycles, dogs: `site rigassatiksme.lv`.

## Traps

- **The page mixes live and planned times** in the same look. The commands tell them apart; the page doesn't.
- **Positions have no age.** Some vehicles stay on the map for hours after their trip: a "delay" of hours is an old signal.
- **An address typed into the page's planner** is sent to another company's server (lvroute.merakas.lt). The commands don't do that.
- **Holidays are built in:** 24 to 26 December, 31 December and 1 January run by the days-off timetable.
- **Many platforms share a name.** Say street and direction ("no centra" = from the centre, "uz centru" = to the centre).
- **One name, two places:** Mežciems is in Riga and in Mārupe. The commands take the bigger one and say so.
- **On request** (`Pietura pēc pieprasījuma`): stand where the driver sees you, press the button in time. Always so on the night bus N22.
- **A house number that isn't in the list** gives another house on the page itself; the commands say STOP.
- **saraksti.rigassatiksme.lv,** the older address, didn't answer (seen 2026-12-25).

## Not mapped yet

Trains (vivi.lv) and regional buses: not in this planner. Clicking a vehicle on the map, printing.
