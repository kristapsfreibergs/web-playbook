# wienmobil.at

Checked 2026-12-24 · Chrome, signed out · login: not needed
**Terms: ask the user first.** robots.txt closes the trip planner's address `/routes` to all robots. It doesn't list `/en/routes`, used here, but that is the same planner. Tell the user, and go on only after a clear yes.
Rules: the [terms](https://shop.wienmobil.at/en/services/content/terms-and-conditions) don't mention automated tools; private use only. One search at a time.

Metro, trams, buses and trains in Vienna (Wiener Linien), also to the airport. Trips are on `www.wienmobil.at`, tickets on `shop.wienmobil.at`. **Never type passenger details or add to the cart:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip (also return trips, step-free, disruptions) | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Ticket prices | only looks | [tasks/ticket-prices.md](tasks/ticket-prices.md) |
| Buy a ticket | **costs money** | the user, on `https://shop.wienmobil.at/en/products` |

A job with trips and prices needs both tasks: read both files at once, and use one tab.

## Ticket rules

- **Fares from 1 January 2027,** digital and paper: single 3.10 / 3.30 €, reduced 1.60 / 1.70 €, 24 hours 10.10 / 10.60 €, 7 days 26.10 / 30 €, 31 days 67.50 / 77.60 € ([list](https://www.wienerlinien.at/web/wl-en/new-fares-from-1-january-2027)).
- **Children up to 15 ride free** on Sundays, public holidays, 2 and 15 November and in Vienna's school holidays. The site doesn't list the holiday dates. Before school age: always free ([FAQ](https://shop.wienmobil.at/en/services/faq)).
- **Seniors:** no cheaper single ticket, only an annual pass from 65.

## Traps

- **The time in the page address is UTC,** one hour behind Vienna in winter, two in summer. The command takes Vienna time.
- **An unknown place silently becomes "Hauptbahnhof".** The command says PLACE NOT FOUND instead.
- **A street can exist in other towns too.** The command prefers Vienna and warns with `!!` if the place is outside.
- **"Step-free" is not enough:** the site still sends people to platforms without a lift. Read the notices about elevators and compare the direction.
- **"There is a disruption" on the page** also covers other days. The command shows only notices valid at the time of the trip.
- **The planner doesn't know announced track works.** It offered trams 1 and 2 over closed track, without any notice. So the trip task also reads the works page.
- **"From" prices** in the shop are often the reduced price. The normal price is on the ticket's own page.
- **Vienna tickets are valid within Vienna.** The airport is outside. CAT and airport buses (VAB) have their own tickets.

## Not mapped yet

Live departures, prices for a trip outside Vienna (shop.vor.at), buying.
