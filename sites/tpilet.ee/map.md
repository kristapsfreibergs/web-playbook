# tpilet.ee

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: there is no robots.txt, and the [ticket rules](https://www.tpilet.ee/rules-for-ticket-sales) say nothing about automated use. One search at a time.

Buses in Estonia and to nearby countries, from many bus companies. **Never buy, click a cart button or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find buses and prices | only looks | [tasks/find-buses.md](tasks/find-buses.md) |
| Timetable, also county buses | only looks | `/timetable` |
| Return a ticket | **changes the booking** | `/ticket-refund`, with the user's ticket number and email |
| Buy | **costs money** | the user continues from the results |

## Ticket rules (read 2026-12-24)

[tpilet.ee](https://www.tpilet.ee/information):

- **Return:** more than 24 hours before: 100%, minus 1 €. Less: 60%, minus 1 €. Last 15 minutes or missed: nothing. Not said: 1 € per ticket or in all, and whether the service fee comes back ("about"). **Campaign tickets:** no return, no change. A company can have its own rules.
- Return it where it was bought; machine tickets at a ticket office. Money in 5 working days, by card up to two weeks.
- **Changing:** by the company's rules.
- Fee 0.65 € per ticket, 1 € for a free one; ticket office 0.30 € per purchase, free ones 0 €.
- Free, Estonian routes: up to 7 years, severely disabled, guide of a blind person. Children up to 7 only with an adult.
- Sales open 10 to 180 days ahead, close 5 to 10 minutes before; then the driver, if seats are left. Be there 15 minutes early.

[Lux Express](https://luxexpress.eu/en/faq/) (most buses); other companies: ask them:

- **Luggage:** one bag up to 23 kg (70 x 55 x 30 cm) and one of 5 kg (45 x 35 x 20).
- **Pets:** not abroad, though tpilet.ee sells the ticket. In Estonia in a closed cage, 40 x 40 cm.
- **Bicycle:** free if reserved with the ticket on luxexpress.eu, else 3 € at the driver if there is room.
- Alone: from 8 years in Estonia, from 12 abroad with the parents' consent.

## Traps

- **The site remembers the last travellers,** even in a new tab. The command sets and checks them.
- **"50 seats" = all free seats,** not a promise of that price. "0 trips" can mean still loading: the command waits.
- **Trips with changes are hidden** behind "Multiple legs"; the command reads them.
- Business class has no discounts, FlixBus none for children either.

## Not mapped yet

The timetable page, buying and returning.
