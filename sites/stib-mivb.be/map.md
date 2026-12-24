# stib-mivb.be

Checked 2026-12-24 · Chrome, signed out · login: not needed to plan trips and read prices
**Terms: ask the user first.** The [terms](https://www.stib-mivb.be/Footer/Legal-terms) say "only private and personal use is permitted" and don't mention automated tools. But [robots.txt](https://www.stib-mivb.be/robots.txt) names AI robots, among them "ClaudeBot", "anthropic-ai" and "Claude-Web", and tells them "Disallow: /": keep out of the whole site. Before opening the site, tell the user this and that STIB could block them. Go on only if they clearly say yes.
Rules: one person's search, one page at a time, signed out. robots.txt also closes the site's search, shop and account pages to all robots. Robot check or block? Stop and tell the user.

Metro, trams and buses in Brussels. The planner also covers SNCB trains, De Lijn and TEC.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip, also step-free; works, strikes, price by bank card | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Next departures and lifts at a stop | only looks | [tasks/stop-departures.md](tasks/stop-departures.md) |
| All ticket and season ticket prices | only looks | [tasks/ticket-prices.md](tasks/ticket-prices.md) |
| Buy, ask for metro assistance | **costs money** or **others see it** | the user |

## Ticket rules

- **Children:** under 6 free. From 6 to 11 free only with the "-12 years" pass on a personal MOBIB card (costs extra). No pass: no cheaper child ticket found.
- **Bank card:** one card or phone per person, the same at every change; changes free for 60 minutes; a daily maximum.
- **STIB-MIVB tickets** don't cover De Lijn, TEC or SNCB: use `stib: true`.
- **From the airport, bus 12 has its own fare** (Airport2City). Towards the airport any STIB-MIVB ticket works ([rules](https://www.stib-mivb.be/travel/other-mobility-solutions/airport-line)).
- **Bicycles:** no extra ticket; metro and low-floor trams only, not 7:00 to 9:00 and 16:00 to 18:30. Folded or a child's: always ([rules](https://www.stib-mivb.be/travel/other-mobility-solutions/bike--scooter--monowheel)).
- **Night buses (Noctis):** Friday and Saturday nights, 0:00 to 3:00, from Gare Centrale, no extra cost.

## Traps

- **"With possible disruption" can be nothing:** general advice or another line.
- **Works are not always in the planner.**
- **Only about the next 10 days** can be chosen. A later day in an address still shows trips: don't trust them.
- **A search's address leaves out** "arrive by" and "step-free".
- **"Step-free" includes stops that need help.**
- **One name can be a stop, a street and a shop.**
- **At the airport** it adds 10 minutes' walk. Already at the bus stop? Search 10 minutes earlier.
- **Never open `bot-trap.html`,** a link in the page footer.

## Not mapped yet

The lines page (`/home/travel/realtime/lines`), timetables, rules in PDF files.
