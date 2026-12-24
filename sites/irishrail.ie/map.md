# irishrail.ie

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents, except `/stations.csv`, and the [terms](https://www.irishrail.ie/en-ie/legal/terms-of-use-privacy-statement-cookie-policy) say nothing about automated use. One search at a time.

Trains in Ireland, with Belfast. Trip planner: `irishrail.hafas.cloud`. **Never buy or type passenger details.**

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains, online and station fares | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Change or cancel a ticket | **changes the booking** | the user, under "My Booking" |
| Buy | **costs money** | the user continues from the results |

## Where to read

Pages under `https://www.irishrail.ie/en-ie/`, read with `text`.

| Question | Page |
|---|---|
| Late or cancelled train, claims | `legal/passengers-charter/irish-domestic-rail-travel`; Belfast `.../international-rail-travel` |
| Planned works, replacement buses | `news/irishrail-engineering-works` |
| Big or assistance dogs | `travel-information/travelling-with-animals` |
| Bikes: which trains, sizes | `travel-information/bicycle-information-for-rail-travel` |
| Wheelchair, help at the station | `travel-information/accessibility-onboard-trains/planning-your-journey` |
| Free Travel Pass: booking a seat | `rail-fares-and-tickets/how-to-guide/booking-a-seat-only-reservation` |
| First Class | `rail-fares-and-tickets/first-class-travel` |
| Groups, tourist and season tickets | `rail-fares-and-tickets/tickets-explained` |
| Anything else | `contact-us/faqs?q=WORD` (244 answers) |

## Ticket rules (read 2026-12-24)

- **Change or cancel:** the command prints times and fees, from the [terms](https://www.irishrail.ie/en-ie/legal/terms-of-use-privacy-statement-cookie-policy/online-tickets-terms-and-conditions). Only online, both ways counted from the outward train. Taking one person off: the site says nothing.
- **Wrong date booked** (Low, Medium): free if the user makes a new booking and tells them within 30 minutes ([how](https://www.irishrail.ie/en-ie/contact-us/faqs?q=cancel)).
- **Children:** 5 to 18 pay a child fare. Under 5 free, with [their own seat](https://www.irishrail.ie/en-ie/rail-fares-and-tickets/family-travel-by-rail) only if reserved.
- **Family Ticket:** with 1 or 2 adults and 1 to 4 children, the Low fare is already the family price.
- **19 to 25 and students:** about half price, **only with a card in their name**, else a €100 fine ([rules](https://www.irishrail.ie/en-ie/rail-fares-and-tickets/students)): TFI Young Adult Leap Card (19 to 25), TFI Student Leap Card (full-time students of 16 to 18 or from 26) or Translink yLink card. Changes up to 60 minutes before; unclear when booked with a Low adult.
- **Seniors:** no age discount found. Only Free Travel Pass holders (Northern Ireland: Senior SmartPass) go free; a seat is free while the online share lasts, then €2.50 per trip. Does the pass cover a companion too? Ask the user; then both count as pass.
- **Prams** must be folded. **Pets:** small dogs (on a lead) and cats (in a carrier) free, on the owner's lap. Bigger dogs only in the guard's van, Dublin to Cork or Belfast.
- **Late train:** from 60 minutes 25% of that single trip in cash or 50% in vouchers, from 120 minutes 50% or 100%. Cancelled or over 60 minutes late: full refund if you don't travel. Belfast: cash only, from €4.

## Traps

- **An unknown station silently becomes another one,** and a past date becomes today. The command checks both.
- **"Train sold out" can mean planned works,** not a full train. The command prints notices and `BUS`.
- **Tickets are sold up to 90 days ahead,** and until 60 minutes before departure.
- **A booking must start in the Republic:** a return to Belfast is fine; a trip starting there is booked with Translink, even if a fare is shown.
- **First Class to Tralee via Mallow** covers only Dublin to Mallow.
- **To Belfast through Dublin,** "Low" can cost more than "Full", and two bookings less than one. Wexford or Sligo to Cork: one booking was cheaper.

## Not mapped yet

Live departures, Leap Card fares, buying.
