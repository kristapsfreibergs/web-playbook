# hzpp.hr

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt of the site and of its shop allows everything, and the [sales terms](https://www.hzpp.hr/en/before-the-trip/tickets) and [tariff](https://www.hzpp.hr/en/regulations) say nothing about automated use. One search at a time.

Domestic trains. **Never buy or type passenger details.**

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Railway works, news | only looks | same file. English lists less |
| Buy | **costs money** | the user, at `https://prodaja.hzpp.hr/` |
| Ask for money back | **others see it** | the user, by e-mail |

## Where to read

Pages under `https://www.hzpp.hr/en/`, partly collapsed: read with `js TAB "document.body.textContent.replace(/\s+/g, ' ').slice(650, 6000)"`.

| Question | Page |
|---|---|
| Late train: claim | `after-your-trip/delay-compensation` |
| Getting the free-travel card | pupils `smart-cards-2/free-travel-for-children-and-students`, students `smart-cards-2/free-travel-for-full-time-university-students`, over 65 `smart-cards-2/free-transportation-for-pensioners` |
| Disabled passengers | discounts: `free-travel-2/free-travel-for-persons-with-disabilities`; help at the station: `accessibility` |
| More about pets | `before-the-trip/transportation-of-pets` |
| Which trains take bikes | `before-the-trip/bikes` |
| Season tickets, how long tickets are valid | `before-the-trip/tickets` |
| Night trains, going to the coast | `promotions-and-benefits/to-the-seaside-by-rail` |

## Ticket rules (read 2026-12-24)

- **Seat reservation** (tariff 103): 1.06 € per person and direction, on top. Free travellers pay it too.
- **Bike:** 1.99 € one way (the shop's "unit price"). Online only on trains with required reservation. **Couchette:** 7 €. **Bed:** 9 € (3 people), 13 € (2), 25 € (alone), ticket office.
- **Where you buy:** online is 10% cheaper than the ticket office. On the train costs most.
- **Money back** ([tariff 101](https://www.hzpp.hr/en/regulations), part 4): the command prints it. No exchange.
- **Free, 2nd class:** children before school age. With the HŽPP smart card also pupils, full-time students, pensioners and people over 65. **The card needs a new yearly profile** (2.65 € for 2026, ticket office, card and ID): before a January trip, renew it first.
- **Cheaper:** with the smart card 60 to 65 years 50% (6.64 € a year), 18 to 26 years 30% over 25 km (3.98 € a year; [only in Croatian](https://www.hzpp.hr/hr/putuj-povoljnije/popust-za-mlade)). EYCA card 25% over 25 km. Only at the ticket office: families of 3 to 10 on a return ticket 40 to 50%, with a child aged 6 to 15; groups of 5 to 25 people 40%. [More](https://www.hzpp.hr/en/promotions-and-benefits).
- **Late train:** 25% back from 60 minutes, 50% from 120 minutes, nothing under 4 €.
- **Dog over 30 cm:** half the ticket-office price without train supplement (each way: cheapest slow train online / 0.9 / 2). Sold at the ticket office or on the train, not online. Pet passport, leash, muzzle; not named as allowed on replacement buses. Smaller pets free.
- **Luggage** over 30 kg or too big for your seat: 3.58 €.

## Traps

- **The site shows only direct trains at first.** The command reads all.
- **Tickets open about 60 days ahead.** Later days show nothing.
- **"Continue" starts a purchase.**
- **Deals on some days** (to the coast 40% off) are in the price already.
- **The list shows two single prices** for a return trip. The return ticket is usually 20% cheaper, but on short distances it runs out after 1 to 4 days: the shop still quotes it. The command checks both.
- **Buses can replace trains.** The search names some, the works page more.

## Not mapped yet

Trains to other countries (only at ticket offices), stops along the way.
