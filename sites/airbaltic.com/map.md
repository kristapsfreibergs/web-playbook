# airbaltic.com

Checked 2026-12-24 · Chrome, signed out · login: only for bookings and airBaltic Club
**Terms: ask the user first.** airBaltic's [terms](https://www.airbaltic.com/en/rules-and-regulations/terms-of-use) ("Permitted use", 6) say: "You may not use any automated system or software, whether operated by a third party or otherwise, to extract any data from airBaltic website". Its [guide for AI agents](https://www.airbaltic.com/llms.txt) welcomes agents but tells them to respect the terms, so the site contradicts itself. Before opening the site, tell the user this and that airBaltic could block them. Go on only if they clearly say yes. The flight search is protected by reCAPTCHA: if one appears, stop and tell the user.

**Never book, pay or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Flights on given dates, all fare types with bags, changes and refunds | only looks | [tasks/find-flights.md](tasks/find-flights.md) |
| Timetable, flight status | only looks | airbaltic.com, "Flight schedule" and "Flight status" |
| Bag sizes and extra fees | only looks | airbaltic.com, "Baggage" |
| Check in, see or change a booking | needs the booking number from the user | airbaltic.com, "Check-in" and "My booking" |
| Book: names, seats, payment | **costs money** | the user continues after the fare choice |

## Fare rules (the fare page leaves out the details)

| | Bags | Seat | Change | Cancel |
|---|---|---|---|---|
| MINI | personal item | random, or paid | not possible | only taxes back |
| BASIC | + cabin bag | random, or paid | 50 € per person and direction + fare difference | only taxes back |
| CLASSIC | + 1 checked bag | regular seat | as BASIC | only taxes back |
| FLEX | + 2 checked bags | all but extra legroom | free before departure + fare difference | cash minus 25 € per person and direction, or a full gift card; nothing after a no-show |

- **One checked bag can be cheaper as BASIC + a bag** (from 24.99 € per direction, price depends on the route) than as CLASSIC. The exact price appears only later in the booking.
- **BASIC and CLASSIC can add a cancellation option:** a gift card back, not cash ([rules](https://www.airbaltic.com/en/extra-services/flight-cancellation-option)).
- **Taxes and fees:** "Show details" next to the total, after choosing the flights and before "Continue". It also lists a small ticketing fee that is never refunded (seen: 1.14 € for one flight, 6.48 € for a return for two).
- Full rules: [ticket types](https://www.airbaltic.com/en/before-you-fly/ticket-types), [cancelling](https://www.airbaltic.com/en/change-or-cancel/cancel-your-flight). `text` cuts the first one off; read it with `js` and `textContent`.

## Traps

- **Prices in the list are per person, per direction,** in the cheapest fare: only a small personal item, no changes, no refund.
- **"11199€" in the page text means 111.99 €.** The cents are only printed smaller.
- **Checking in at the airport costs 30 to 40 €** (the site gives both) per person and direction. Online check-in is free.
- **A return ticket can make each flight cheaper** than two one-way tickets. Look at both if only the price matters.
- **The price calendar often stays empty.** For cheaper days, open the dates before and after, one at a time.

## Not mapped yet

The steps after the fare choice: seats, extra bags, exact extra fees. Check-in and changing a booking were not tried.
