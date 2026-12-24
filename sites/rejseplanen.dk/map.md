# rejseplanen.dk

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: there is no robots.txt, on `rejseplan.dk` neither. The [terms](https://www.rejsekortrejseplan.dk/en-us/terms-and-conditions) cover tickets and cards; we found none for the travel planner. One search at a time. For more than that, ask for [Rejseplan's data](https://labs.rejseplan.dk/hc/en-us).

All trains, buses, metro and ferries in Denmark. The site moves you to `rejseplan.dk`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Check the fare: adults, children, bicycles | only looks | [tasks/check-fare.md](tasks/check-fare.md) |
| Departures from one stop | only looks, not mapped | home page, "Search stops" |
| Ticket prices per seller: "Price & buy" on a trip, then "Show" | **costs money** once "Buy" is pressed | the user; the site's help says prices show first, we never pressed it |

Trip and price? `site rejseplanen.dk plan-trip check-fare` gets both.

## Ticket rules

Read 2026-12-24.

- **Children:** two under 12 free with an adult; 12 to 15 pay half. Youth 16 to 25, pensioner from 67: lower fares.
- **DSB Orange:** cheapest, booked ahead, only that day and train, not on bus or metro. **Orange Fri:** money back until 30 minutes before departure ([rules](https://www.dsb.dk/en/all-tickets/orange)). The page doesn't say if a plain Orange can be changed.
- **Single ticket:** any departure that day ([rules](https://www.dsb.dk/en/all-tickets/single-ticket)).
- **Seat:** 30 DKK, optional, up to 2 months ahead.
- **Bicycle on DSB:** 20 DKK on InterCity; other trains depend on the hour, S-trains free ([rules](https://www.dsb.dk/en/all-about-the-journey/on-the-train/bike)). **North Jutland (NT):** free if there is room, at most 27 kg, tyres to 80 mm ([rules](https://www.ntrejse.dk/priser-and-regler/cykler-og-loebehjul)).
- **Luggage on DSB:** up to 100 x 60 x 30 cm.
- **Copenhagen Airport:** 20 DKK more per adult from 2027-01-17 ([rules](https://dinoffentligetransport.dk/en/how-to-travel/airport)).
- **The old plastic Rejsekort is closed.** Now: Rejsekort app, Basiskort or a ticket. The app doesn't work on Bornholm.

## Traps

- **The date only works with dots:** `04.02.2027`. With any other form the site silently shows today. The commands check this.
- **An unknown name silently becomes another place.** The command stops and prints names that fit.
- **Plustur and Flextur** only come if booked hours before. The command says so.
- **Trips can start the evening before.** Another day stands in front of the trip.
- The times are planned times.

## Not mapped yet

Prices of single and Orange tickets, delays on the day, departure boards.
