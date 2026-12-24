# irishrail.ie

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents, and the [terms](https://www.irishrail.ie/en-ie/legal/terms-of-use-privacy-statement-cookie-policy) say nothing about automated use. One search at a time.

Trains in Ireland, with Belfast. The trip planner is on its own address, `irishrail.hafas.cloud`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and fares, one way or return | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Ticket types, family and child tickets | only looks | `www.irishrail.ie/en-ie/rail-fares-and-tickets/tickets-explained` |
| Change or cancel a ticket | **changes the booking** | the user, under "My Booking" |
| Buy | **costs money** | the user continues from the results |

## Ticket rules

Change or cancel online, counted from the outward trip ([rules](https://www.irishrail.ie/en-ie/legal/terms-of-use-privacy-statement-cookie-policy/online-tickets-terms-and-conditions)):

- **Low:** up to 48 hours before, fee 50% of the price
- **Medium:** up to 24 hours before, fee 20% (the ticket page says 48 to cancel: tell the user)
- **Full and First Class:** up to 60 minutes before, free
- A change also costs any fare difference.
- Tickets are only for the chosen train. Once scanned or collected from the machine, no changes.

**Children:** 5 to 18 pay a child fare. Under 5 travel free, but only have [their own seat](https://www.irishrail.ie/en-ie/rail-fares-and-tickets/family-travel-by-rail) if you reserve one.
**Students and 19 to 25** need a card in their name, or pay a €100 fine ([rules](https://www.irishrail.ie/en-ie/rail-fares-and-tickets/students)): a TFI Young Adult Leap Card (19 to 25), TFI Student Leap Card (students of 16 to 18 or over 25) or Translink yLink card.

## Traps

- **An unknown station silently becomes another one,** and a past date becomes today. The command warns.
- **"Train sold out" can mean planned track work,** not a full train: sales open later. The command prints the notice.
- **Tickets are sold up to 90 days ahead,** and until 60 minutes before departure.
- **A booking must start in the Republic:** a return to Belfast is fine; a trip starting there is booked with Translink, even if a fare is shown.
- **Family Ticket:** with 1 or 2 adults and up to 4 children, the Low fare is already the family price.
- **[First Class](https://www.irishrail.ie/en-ie/rail-fares-and-tickets/first-class-travel) to Tralee via Mallow** covers only Dublin to Mallow.
- **Long trips through Dublin:** "Low" can cost more than "Full" (the command says so), and two bookings, to Dublin and onwards, can be cheaper, but a missed connection is then the user's risk. The site doesn't say if the fare covers the tram (LUAS) between the stations.

## Not mapped yet

Live departures, disruptions, season tickets, Leap Card fares, wheelchair spaces.
