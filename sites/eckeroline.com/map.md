# eckeroline.com

Checked 2026-12-25 · Chrome, signed out · login: not needed for the timetable
Rules: robots.txt asks for **10 seconds between pages** and closes `/index.php/`, `/checkout/`, `/customer/`, `/catalog/`, `/wishlist/`, `/booking/account/bookinglogin/` and others; the timetable is open. The [terms of travel](https://www.eckeroline.com/terms-of-travel) say nothing about automated tools.

Ferries Tallinn - Helsinki only. Finlandia: 2 h 15 min to 2.5 hours, with or without a car. Finbo Cargo (Muuga - Vuosaari): only for people with a vehicle. Other companies: Tallink (mapped: tallink.com, more sailings) and Viking Line (its site refuses agents).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find sailings on several days, there and back, exceptions worked in, with car times | only looks | [tasks/find-sailings.md](tasks/find-sailings.md) |
| Price, free car places, booking | **costs money** | the user, `https://www.eckeroline.com/`; agents stop before "Proceed" |

## Other rules (read 2026-12-25)

- **Pets** ([page](https://www.eckeroline.com/pets)): free, but reserve the place. Finlandia: with you in a carrier bag, or in the car on the car deck, or a pet cabin (extra). Finbo Cargo: not on night sailings from Tallinn.
- **Under 18:** only with a guardian or an authorised adult over 22; 16 and 17 alone with the guardian's form.
- **Bicycle, e-scooter:** through the car check-in; not on Finbo Cargo.
- **Loose gas cylinders, petrol cans, charcoal:** never on Finlandia. Finbo Cargo: up to 25 litres of fuel.

## Traps

- **The page holds hidden timetables of 2023.** Reading its whole text mixes them in. The command takes only tables whose printed period covers the day.
- **Exceptions are folded away** ("View exceptions ..."): `text` doesn't show them.
- **No late sailing from Helsinki on Saturdays,** no 06:00 from Tallinn on Sundays.
- **The site contradicts itself** on when car check-in closes (45 or 60 minutes before) and on electric cars. The result says so.
- **Two harbours in each city:** Finlandia uses Terminal A and West Harbour, Finbo Cargo Muuga and Vuosaari.
- **"Proceed" in the booking form fills the shopping cart** (`/checkout/`, closed by robots.txt). Stop before it. Before: a total for the passengers. Only after it: the price of the car and bigger vehicles (seen 2026-12-25).
- The "Car package" page hides price tables of 2021 and 2022.

## Not mapped yet

Day cruises, hotel packages, serial tickets, freight.
