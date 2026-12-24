# sj.se

Checked 2026-12-24 · Chrome, signed out · login: not needed to search and see prices
**Terms: ask the user first.** SJ's [terms](https://www.sj.se/om-sj/regler-och-villkor/anvandarvillkor-digitala-tjanster) (in Swedish, since 20 October 2026) say that without SJ's written consent it is not allowed to "använda robotar, crawlers, scrapers, skript eller andra automatiserade verktyg eller metoder för att hämta, övervaka, kopiera, indexera, lagra eller extrahera information från våra digitala tjänster" (use robots, scrapers, scripts or other automated tools or methods to fetch, monitor, copy, index, store or extract information), or to use SJ's APIs other than through its website and apps. Before opening the site, tell the user this, and that SJ can block access and claim damages. Go on only after a clear yes.
Rules: one person's trip, a few pages, signed out. Read the pages only, never call SJ's interfaces yourself. No bulk collecting, no price monitoring. A robot check or block? Stop and tell the user.

Trains in Sweden and to Oslo, also those of other companies, and connecting buses. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Traffic info | only looks | `/en/traffic-information` |
| Buy, change or cancel a ticket | **costs money** or **changes the booking** | the user |

## Ticket rules

- **Non-rebookable:** no change, no money back.
- **Rebookable:** change before departure, same route. Fee 4% of the ticket price with SJ, 7% with other companies, plus any price difference.
- **Refundable:** cancel before departure. Same fees. ([rules](https://www.sj.se/en/about-sj/terms-and-conditions/terms-and-conditions-of-purchase), part G)
- **Acute illness:** the full price may come back with a doctor's certificate. Other companies' trains can have different rules.

## Traps

- **Never click "Continue" on the ticket page,** also not to reach the return trip: SJ then starts a booking and assigns seats.
- **Prices are for everyone together.** The list shows only the cheapest class and ticket type. The cheapest train there can be dearer than another with a refundable ticket.
- **Prices load only for trains on the screen.**
- **Early trains are hidden** behind "Previous journeys".
- **Station names must be exact:** `Göteborg Central`, `Kiruna station`. Otherwise you land on an empty form. The command then prints the right names.
- **A past day silently becomes today.** The command says so.
- **"NOT ON SALE YET":** the train is planned, but tickets come later.
- **A train trip can contain a bus,** sometimes from another station nearby.

## Not mapped yet

Return trips in one booking, travel cards, pets, wheelchair, promotional codes, delays of a single train.
