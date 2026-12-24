# rejseplanen.dk

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt was not found, and we did not find terms for the website. One search at a time.

All trains, buses, metro and ferries in Denmark. The site moves you to `rejseplan.dk`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Departures from one stop | only looks | home page, "Search stops" |

## Traps

- **The date only works with dots:** `04.02.2027`. With any other form the site silently shows today. The command checks this.
- **Trips can start the evening before.** Read the day in front of each trip.
- **No prices in the results.** Say so, and point the user to the train or bus company.
- The command reads a few trips around the given time, not the whole day.
- The times are planned times. "1 message" means there is a notice, such as track work: click the trip to read it.

## Not mapped yet

Prices and tickets.
