# tpilet.ee

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: there is no robots.txt, and the [ticket rules](https://www.tpilet.ee/rules-for-ticket-sales) say nothing about automated use. One search at a time.

Buses in Estonia and to nearby countries, from many bus companies. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find buses and prices | only looks | [tasks/find-buses.md](tasks/find-buses.md) |
| Timetable | only looks | `/timetable` |
| Return a ticket | **changes the booking** | `/ticket-refund`, with the user's ticket number and email |
| Buy | **costs money** | the user continues from the results |

## Return rules ([source](https://www.tpilet.ee/rules-for-ticket-sales))

- More than 24 hours before departure: 100% back, minus 1 €. Less than 24 hours: 60%, minus 1 €. Less than 15 minutes: nothing.
- **The rules don't say** whether the 1 € is per ticket or whether the service fee comes back. Say "about".
- **Campaign and special-offer tickets** can't be returned or changed. A bus company can have its own rules.
- Return a ticket the same way it was bought. The money comes within 5 working days, by card up to two weeks.

## Traps

- **The site remembers the last number of passengers,** so a price can be for one or for several. The command works it out; no need to set the number on the page. Discounts for children, young and older people: button "Passenger".
- A service fee of 0.65 € per ticket is included in the price. **"50 seats" = all free seats,** not a promise of that price.
- "0 trips" can mean that the page is still loading. The command waits.
- **Trips with changes are hidden** behind the filter "Multiple legs".
- Ignore "Add to cart".

## Not mapped yet

The timetable page, trips with changes, discounts, buying and returning.
