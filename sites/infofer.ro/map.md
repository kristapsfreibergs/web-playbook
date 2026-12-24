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
- **Prices are not in the list.** They show per trip after "Calculate", for one person, one way.
- **More companies in one trip means more tickets.** The command adds them up and says how many. If a train is missed, one company's ticket may not count on another's.
- **"No station with this name"** also comes for places without trains, and for places abroad. It doesn't mean "no trains that day".
- **The normal search hides trips with changes.** The extended one shows more, but still drops a trip when a later one arrives no later, even if it's cheaper.
- **After midnight** is marked "(+1 day)".
- Bucharest has several stations. Most long trains use `Bucuresti-Nord`.
- "NOW" is live and only for today; times with * are the site's estimates.

## Not mapped yet

One train's stops with times (`/en-GB/Trains`), station boards (`/en-GB/Stations`), trains abroad, the companies' ticket shops.
