# ap-ljubljana.si

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/nakup` and `/en/purchase` (checkout) to robots and asks for 2 seconds between pages. The [terms](https://www.ap-ljubljana.si/splosni-pogoji/) say nothing about automated use. One search at a time.

Ljubljana bus station: buses in Slovenia and abroad, times and prices. Slovenian and English. **Never buy, press the cart button or type personal details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find buses and prices | only looks | [tasks/find-buses.md](tasks/find-buses.md) |
| News, such as moved stops | only looks | `/aktualno` |
| Ticket types and discounts | only looks | `/enotne-vozovnice` |
| Buy | **costs money** | the user continues from the results |

## Ticket rules

From [the ticket page](https://www.ap-ljubljana.si/enotne-vozovnice):

- **IJPP** = one ticket for buses between towns and regional trains. A single ticket is good for any IJPP bus on that route that day, but doesn't promise a seat.
- **Weekends and holidays:** 25% off, already in the price shown. Group ticket, all over Slovenia, for every free day in a row (at most 4): 15 € for up to 5 people, 30 € for up to 10 with one under 14.
- **Day ticket:** twice the single price, at most 18 €, and then good all over Slovenia. Three days: 4 times, at most 22 €. Children 6 to 15 pay half.
- **These aren't in the buying window:** ticket desks in Ljubljana, from 5:00 (Sunday 5:30), plus 0.60 € fee per ticket. For other towns the site doesn't say.
- Free with a card (desk, 3.60 € once) for residents over 65, pensioners, disabled people and war veterans.

## Traps

- **Ljubljana bus station has moved** (24 August 2026) to a temporary place on Masarykova cesta, about 300 m east of the old one. Tell the user.
- **Only direct buses, planned times.** Otherwise use `via`.
- **"No bus" means none on this site.** Ask by phone: 1991 (Slovenia only).
- **A day in the past silently shows today.** The command checks this.
- **"Vstop ni mogoč"** = you can't board that bus here.
- **Stops abroad:** often only the town is given. `stops` shows the place if the site has it.
- **FlixBus has times but no price here:** only at the ticket office. IJPP tickets are not good on Nomago Intercity.
- **Tickets are sold at most 30 days ahead.** "NO PRICE SHOWN" can mean that.
- Bohinj has many stops: the lake (`Bohinjsko jezero`), Ukanc, Bistrica. Postojna's cave has its own: `Postojnska jama`.

## Not mapped yet

Delays, return tickets, city buses (lpp.si), trains.
