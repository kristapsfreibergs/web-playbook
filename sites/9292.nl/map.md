# 9292.nl

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows the planner for everyone, but not `/widget` and `/crowding-indicator`. The [terms](https://9292.nl/en/disclaimer-privacy/) say nothing about automated tools; they forbid copying or overloading the site and commercial use of its travel data. One search at a time.

Trains, buses, trams, metro and ferries in the Netherlands, from door to door, plus some places just over the border. **Never buy or type personal details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip, with prices, tracks and changes | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Disruptions, departures of one stop | only looks | home page, "Current situation" and "Stations and stops" |
| Buy an e-ticket | **costs money** | the user, from "Buy e-ticket" or in the app |

## Traps

- **The first suggestion can be another town.** "Texel" gives a student house in Delft. The command stops and lists the choices.
- **Only about 8 weeks ahead.** A later date silently becomes the last possible day. The command stops instead.
- **After the last trip of the day the site shows the next morning.** The command says "NOTHING LEFT THAT DAY" and marks those trips.
- **The search address can't be written by hand:** places are in code and the time is in UTC. Use the form, which the command fills in. The site's data service refuses direct calls; leave it.
- **"€ --,--" isn't free:** the site can't work out the price, often with a ferry or some buses. The command then prints the parts the site does know. Never add those up as if they were the whole price.
- **"Taxi" is a stop taxi that runs only if booked,** at least 1 hour before, in the app or by phone; the number is in the trip. Extra change time isn't added before it. They can push a better bus out of the list: with `noBooking: true` the command leaves them out.
- Notices inside a trip are in Dutch. They matter: where you can't pay with a card, or must check in again.

## Not mapped yet

Discounts, group and season tickets, shared bikes, "via" a place.
