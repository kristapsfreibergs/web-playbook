# kiwi.com

Checked 2026-12-24 · Chrome, signed out · login: only for bookings and price alerts
Status: the search command was corrected after its test with agents and tried on two more searches; check that the prices look complete.
Rules: robots.txt lets the AI agents it names in, but closes the search pages to all others. The [terms](https://www.kiwi.com/en/pages/content/terms/) don't mention automated tools; they forbid commercial use and anything that disturbs the site (2.6). One search at a time, no bulk collecting.

Finds flights, also by combining airlines that don't work together. **Never book or pay:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find flights: return or one-way, exact or flexible dates, bags, stops, several people | only looks | [tasks/find-flights.md](tasks/find-flights.md) |
| Price alert, saved trips | needs the user's login | on the results page |
| See or change a booking | needs the user | Help & support |
| Book: passenger details, seats, payment | **costs money** | the user continues from the results page |

## Traps

- **The lowest price usually includes only a small personal item.** Always set the bags the user needs, and read "bags in the price".
- **"Self-transfer":** separate tickets. The user collects and checks in bags again, and a missed connection is their own risk, unless they pay for the Kiwi.com Guarantee. **"Airport change"** means travelling between two airports. Always tell the user.
- **More trips load only when you scroll** to "Load more"; clicking it does nothing. The command does that.
- **The first prices are not the final ones.** Kiwi keeps searching for 10 to 20 seconds, and the cheapest trip often comes last (seen: 832 €, then 685 €). The search is done when "Load more" appears. The command waits for that.
- **Many searches in a short time get you blocked** (error 403, seen after about 30). Use one search with a date range instead of one per day. Blocked? Stop and tell the user.
- **Prices on nearby dates are rough:** they can be out of date and may ignore the bags and stops.
- **The way back can use another airport** than the way out (Oslo: OSL and TRF). Compare the codes.
- **Prices change by the minute.** Say when you looked.

## Not mapped yet

Searching to "anywhere", several cities, cars, hotels, filters for airlines and times.
