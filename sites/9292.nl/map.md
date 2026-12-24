# 9292.nl

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows the planner for everyone, but not `/widget` and `/crowding-indicator`, nor some help and terms pages (such as `/en/disclaimer-privacy`, `/en/contact/faq/faq-tickets-and-subscriptions`). The terms (read earlier) say nothing about automated tools; they forbid copying or overloading the site and commercial use of its travel data. One search at a time.

All public transport in the Netherlands, door to door, and some places over the border. **Never buy or type personal details:** the user does.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip, with prices, tracks and changes | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Disruptions, departures of one stop | only looks | home page, "Current situation" and "Stations and stops" |
| Buy an e-ticket | **costs money** | the user, in the app |

## Ticket rules

Read 2026-12-24:

- **The price shown** is for one adult by bank card (OVpay) or OV-chipkaart, 2nd class. Other tickets can cost more. Check out and in again between companies.
- **Children:** to age 3 free. Age 4 to 11: 34% off bus, tram and metro with a personal card; train free with a passenger from 12, but only with the free "Kids Vrij" pass on the child's own OV-chipkaart: order early at ns.nl ([rules](https://9292.nl/en/fares-and-season-tickets/season-tickets-overview/ns-kids-vrij)). Otherwise NS sells a day ticket for €2.50, [Railrunner](https://www.ns.nl/en/tickets/railrunner).
- **65+:** the 34% off bus, tram and metro ends on 2027-01-01.
- **Peak hours on trains:** weekdays 6:30 to 9:00 and 16:00 to 18:30. Otherwise the [NS Dal Voordeel](https://9292.nl/en/fares-and-season-tickets/season-tickets-overview/ns-dal-voordeel) pass (€6.35 a month in 2026) takes 40% off trains, also for 3 companions.
- **Bicycle:** trains only outside peak hours with a day ticket; rarely on buses and trams. Folding bikes free.

## Where to read

Under `https://9292.nl/en/`, plain text:

| Question | Page |
|---|---|
| Forgot to check in or out, money back | `fares-and-season-tickets/checking-in-checking-out/missed-check-in-or-check-out/` |
| Paying by bank card, card refused | `fares-and-season-tickets/ovpay/` |
| E-ticket: validity, refund | `contact/faq/faq-e-tickets/` |
| Children, students | `fares-and-season-tickets/discounts/children-in-public-transport` |
| Bicycles; pets | `public-transport/bikes-on-public-transport/`; `public-transport/pets-on-public-transport/` |
| Wheelchair, help | `public-transport/accessible-transport/` |

## Traps

- **The first suggestion can be another town.** "Texel" gives a student house in Delft. The command stops and lists them. Of two "Bergen", `#bergen-l` is the one in Limburg.
- **Only about 8 weeks ahead.** A later date silently becomes the last possible day. The command stops.
- **After the last trip the site shows the next morning.** The command says "NOTHING LEFT THAT DAY".
- **The search address can't be written by hand:** places are in code, time in UTC. The command fills in the form. The data service refuses direct calls; leave it.
- **"€ --,--" isn't free:** the site can't work out the price, often with a ferry, some buses, or city transport next year (the same trip in December did show a price). The command prints the known parts. That isn't the whole price.
- **SUPPLEMENT** (fast trains, only Schiphol - Rotterdam): not in the price; amount on ns.nl. 9292 also labels rides that end before that stretch.
- **"Taxi" is a stop taxi that runs only if booked,** at least 1 hour before; the number is in the trip. Extra change time isn't added before it. They can push out a better bus: `noBooking: true`.
- Notices inside a trip are in Dutch. Read them: where cards don't work, or you must check in again.

## Not mapped yet

Prices of e-tickets, group tickets, shared bikes, "via" a place.
