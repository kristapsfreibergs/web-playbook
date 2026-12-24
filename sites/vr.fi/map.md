# vr.fi

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows the pages but closes `/api/`: never call an address there yourself. The page loads its own data from there, as for any visitor; our command only reads what the page shows. The [terms](https://www.vr.fi/en/terms-and-conditions) say nothing about automated use. One search at a time.

Finnish trains. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Disruptions | only looks | `/en/on-track/disruptions` |
| Multi and season tickets | only looks | `/en/train-tickets/multi-ticket`, `/en/train-tickets/season-ticket` |
| Change or cancel a ticket | **changes the booking** | the user, signed in |
| Buy | **costs money** | the user continues from the results |

## Ticket rules

- **Change:** 5.20 € per ticket plus any price difference, before departure. A cheaper train gives nothing back. Online only if the ticket is in a VR account, otherwise by phone or at the Helsinki office ([rules](https://www.vr.fi/en/train-tickets)).
- **Cancel:** money back only with cancellation cover (5.20 to 19.70 € per person and direction), bought together with the ticket ([cover](https://www.vr.fi/en/train-tickets/cancellation-cover)).
- **A ticket activated by self-service** counts as used: no change, no refund.

## Traps

- **Don't open a train from the list just to look:** that starts a purchase and assigns a seat. The list already has the price.
- **Prices are for everyone together,** in Eko class, without a cabin. Night trains cost extra for a cabin.
- Use the station codes. Other names give "Failed to load connections".
- **The list runs past midnight.** The command marks those trains "NEXT DAY".
- The return trip is a second search with `from` and `to` swapped.

## Not mapped yet

Cabins, seats, bicycles, pets, cars on trains, discounts, and the pages for disruptions, multi and season tickets.
