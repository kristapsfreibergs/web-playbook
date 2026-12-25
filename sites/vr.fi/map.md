# vr.fi

Checked 2026-12-25 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows the pages but closes `/api/`: never call an address there yourself. The page itself loads stations, trains and prices from `/api/trpc/`, as for any visitor; our command only presses its buttons and reads what it shows. The [terms](https://www.vr.fi/en/terms-and-conditions) say nothing about automated use. One search at a time.

Finnish trains. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| **Night trains for a family:** cabins, seats, totals there and back. **Car on the train: yes,** with `car: {...}` | only looks | [tasks/night-trains.md](tasks/night-trains.md) |
| Disruptions | only looks | `/en/on-track/disruptions` |
| Multi and season tickets | only looks | `/en/train-tickets/multi-ticket`, `/en/train-tickets/season-ticket` |
| Change or cancel a ticket | **changes the booking** | the user, signed in |
| Buy | **costs money** | the user continues from the results |

## Where to read

Pages under `https://www.vr.fi/en/`. * = partly collapsed: read with `js TAB "document.querySelector('main').textContent.replace(/\s+/g, ' ')"`.

| Question | Page |
|---|---|
| Delay, cancelled train, missed connection: rights, compensation | `compensation`*; form: `compensation-for-delay` |
| Child, student, senior discounts | `discounts-on-train-tickets`*; which student cards count: `discounts-on-train-tickets/student-discount`* |
| Luggage, skis, prams | `facilities-and-services/luggage`* |
| Bicycles | `facilities-and-services/bikes-on-trains`* |
| Pets | `facilities-and-services/pets`* |
| Travelling with children | `facilities-and-services/travelling-with-children`* |
| Night train cabins | task night-trains; `night-trains/sleeper-cars`* |
| Car on the train | task night-trains; `carcarrier`* |
| Helsinki Airport by train | `railway-stations-and-routes/get-to-the-airport-by-train`* |
| Disabled passengers: assistance, wheelchairs | `facilities-and-services/accessible-train-travel`*; companion: `train-tickets/assistents-ticket` |
| Travel classes, seats | `facilities-and-services/travel-classes`* |
| Lost property; phone, chat | `customer-service`* |

## Ticket rules

Read 2026-12-24; the command prints the first two.

- **Change:** 5.20 € per ticket (the site doesn't say if a group has one ticket or several) plus any price difference, before departure. A cheaper train gives nothing back. Online only if the ticket is in a VR account (one bought without signing in can be added in the VR app), otherwise by phone or at the Helsinki office ([rules](https://www.vr.fi/en/train-tickets)).
- **Cancel:** money back only with cancellation cover (5.20 to 19.70 € per person and direction, a cabin has its own price), bought together with the ticket. Not the cover itself ([cover](https://www.vr.fi/en/train-tickets/cancellation-cover)).
- **A ticket activated by self-service** counts as used: no change, no refund.
- **On sale:** day trains until 2027-04-25, night trains until 2027-12-11.
- **Commuter trains:** fixed price per route, ticket valid two hours.
- **Assistant** of a disabled person: free.

## Traps

- **Don't open a train from the list just to look:** that starts a purchase and assigns a seat. The list already has the price.
- **Prices are for everyone together,** in Eko class, without a cabin. Only the price per day (`week: true`) is for one adult.
- **A cabin has one price, however many sleep in it,** and can cost less than two seats. Compare both with `cabin: true`.
- **The first train can leave in the middle of the night,** the last ones the day after: marked "NEXT DAY".
- **Far ahead only night trains show:** day trains aren't on sale.
- A name instead of a code gives "Failed to load connections" until the command picks the station.

## Not mapped yet

Where to change trains, seats, bicycles, pets, motorcycles on trains, first class, and the pages for disruptions, multi and season tickets.
