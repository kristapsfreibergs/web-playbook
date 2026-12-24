# infofer.ro

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt leaves the timetable open, and the [terms](https://mersultrenurilor.infofer.ro/en-GB/Home/TermsConditions) don't mention automated use. They forbid commercial use and copying without written consent: one person's search only, 15 seconds between searches.
**Robot check:** every search runs a silent check (Cloudflare Turnstile) that normally lets the browser through. It shows something to solve, an error or a refusal? Stop and tell the user. Don't solve it, don't try again.

The timetable for all passenger trains in Romania, all companies together, at `mersultrenurilor.infofer.ro`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains, changes, live delays and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Buy a ticket | **costs money** | the user, on the train company's own site (linked under "Buy online") |

## Traps

- **Some trains are partly a bus,** during track work. The command prints "BUS INSTEAD OF TRAIN".
- **Prices are for one person, one way,** and only show after "Calculate" (the command presses it). They were the same for every train of one company, kind (`IR`, `R-E`) and route. `R` and `R-E` cost about half of `IR`. Interregional gave students no discount, CFR did.
- **More companies in one trip means more tickets.** The command adds them up and says how many. If a train is missed, one company's ticket may not count on another's. Two trains of one company in a row: one ticket.
- **"No station with this name"** also comes for places without trains, and for places abroad. It doesn't mean "no trains that day".
- **The normal search hides trips with changes.** The extended one shows more, but still drops a trip when a later one arrives no later, even if it's cheaper: see `NEXT` in the result.
- **After midnight** is marked "(+1 day)".
- **Bucharest has several stations,** and a search covers only the one you name. Long trains use `Bucuresti-Nord`; a slow regional one may run only to `Bucuresti-Obor` (seen from Constanta).
- "NOW" is live and only for today; times with * are the site's estimates. We found no usual delays on the site. Today's run of one train, with delay and platform per stop: `/en-GB/Train/1634` (its number). That is one day, no average.

## Not mapped yet

Station boards (`/en-GB/Stations`), trains abroad, the companies' ticket shops.
