# ltglink.lt

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents, and the terms we read say nothing about automated use. One search at a time.

Lithuanian trains. Tickets are on `bilietas.ltglink.lt`, which opens in Lithuanian; the command translates. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Disruptions and timetable changes | only looks | `ltglink.lt/en/important-notices` |
| Discounts | only looks | `ltglink.lt/en/discount-for-students`, `-for-families`, `-for-older-persons`, `-for-children-and-pupils` |
| Exchange or refund | **changes the booking** | `bilietas.ltglink.lt/manage-booking`, the user |
| Buy | **costs money** | the user continues from the results |

## Ticket rules ([source](https://ltglink.lt/en/complaints-and-requests))

- **Refund, also for group tickets:** 90% at least 24 hours before departure, 70% at least 2 hours before, then nothing.
- **Exchange:** once, up to 30 minutes before departure. An exchanged ticket can't be refunded.

## Traps

- **The price is for everyone in the search,** not per person.
- The date is `oDate`. With another name, the site silently shows today.
- **Tickets go on sale only about 30 days ahead.** A later date shows "no results", which doesn't mean that no train runs. Tell the user when to look again, and show a similar day as a guide.
- **From 3 people a [group ticket](https://ltglink.lt/en/group-tickets) is cheaper** in 2nd class: 10% for 3 to 20 people, 15% for 21 to 30, 20% from 31. It can't be exchanged, and only the whole group can return it.
- On trips with a change, some trains have only 2nd class.
- Clicking a class goes on towards buying. The button "Kaina nuo" only opens the details.

## Not mapped yet

Choosing seats, bicycles, adding discounts to a search, exchanging and refunding.
