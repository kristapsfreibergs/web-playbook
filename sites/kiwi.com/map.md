# kiwi.com

Checked 2026-12-24 · Chrome, signed out · login: only for bookings and price alerts
Rules: robots.txt lets the AI agents it names in, but closes the search pages to all others. It names `ClaudeBot`, not `Claude-User`, so whether an agent working for a person is meant is unclear: tell the user first. Agents it doesn't let in don't open the search pages. The [terms](https://www.kiwi.com/en/pages/content/terms/) don't mention automated tools; they forbid commercial use and anything that disturbs the site (2.6). One search at a time, no bulk collecting.

Finds flights, also by combining separate airlines. **Never book or pay.**

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find flights | only looks | [tasks/find-flights.md](tasks/find-flights.md) |
| Price alert, saved trips | needs the user's login | on the results page |
| See or change a booking | needs the user | Help & support |
| Book | **costs money** | the user continues from the results page |

## Traps

- **The lowest price usually includes only a small personal item.** Set the bags the user needs.
- **"Self-transfer":** separate tickets, see the rules below. **"Airport change"** = travelling between two airports.
- **"Load more" shows its trips only when you scroll** to the bottom. The command does both.
- **The first prices are not the final ones.** The cheapest often comes last, after 10 to 20 seconds (seen: 832 €, then 685 €). The command waits for "Load more" = done.
- **Many searches in a short time get you blocked** (error 403, seen after about 30). Use one date range, not one search per day. Blocked? Stop and tell the user.
- **Prices on nearby dates are rough:** perhaps out of date, or without the bags and stops.
- **Tricks are on from the start:** "hidden city" (get off early) and "throwaway" (skip the way back). Some airlines forbid them: warn the user.
- **The way back can use another airport** than the way out (Oslo: OSL and TRF). Compare the codes.
- **Prices change by the minute.** Say when you looked.

## Where to read

If the rules below aren't enough: under `https://www.kiwi.com/en/help/`, with `text`.

| Question | Page |
|---|---|
| Ticket types | `how-kiwi-com-works-257/article/change-and-cancellation-options-based-on-your-ticket-type-200/` |
| Refund, airline cancels | `refunds-276/article/what-trip-refund-options-do-i-have-155/` |
| Self-transfer: bags, visa, terminals | `visa-travel-restrictions-148/article/self-transfer-itineraries-131/` |
| Missed connection, Guarantee | `kiwi-com-guarantee-260/article/what-are-our-disruption-services-and-why-are-they-useful-28/` |
| Delay today | `carrier-changes-or-delays-273/article/there-s-a-delay-what-should-i-do-287/` |
| Children alone: age by airline | `children-infants-strollers-279/article/child-passengers-2-18-years-16/` |

## Ticket rules (read 2026-12-24)

- **Change:** Saver: not possible. Standard, Flexi: pay the difference, once, for all passengers, until 48 hours before.
- **Cancel:** until 48 hours before. Saver, Standard: the airline's refund minus 30 € per person and flight (no fee with the Guarantee). Flexi: 80% of the airline's price, whole booking only. Kiwi.com's fees stay paid.
- **Self-transfer:** collect and check in the bags again, and have papers (visa) for that country. No airline pays for a missed flight on another ticket.
- **Missed because the airline was late or cancelled:** the result prints what the basic choice covers. "Protected" = Kiwi.com Credit for the cheapest replacement, at most the booking price, or refund help. The Guarantee gives more. Not covered: own delay, strikes, bankrupt airlines, missing visas ([terms](https://www.kiwi.com/en/pages/content/legal/), 10).
- **Not shown before Continue:** the Flexi price, airline fare rules, whether bags go through on one ticket (ask at check-in).
- **Children:** from 2 years the adult price. Under 2: often cheaper, one per adult.

## Not mapped yet

Searching to "anywhere", several cities, cars, hotels, filters for airlines.
