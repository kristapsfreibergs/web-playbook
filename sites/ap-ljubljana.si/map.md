# ap-ljubljana.si

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/nakup` and `/en/purchase` (checkout) to robots and asks for 2 seconds between pages. The [terms](https://www.ap-ljubljana.si/splosni-pogoji/) say nothing about automated use. One search at a time.

**Never buy, press the cart button or type personal details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find buses and prices | only looks | [tasks/find-buses.md](tasks/find-buses.md) |
| News, such as moved stops | only looks | `/aktualno` |
| Buy | **costs money** | the user continues from the results |

## Ticket rules (read 2026-12-24)

From the [ticket page](https://www.ap-ljubljana.si/enotne-vozovnice), [IJPP conditions](https://www.dujpp.si/assets/files/Sploni-pogojiizvajanjaprevozov01-08-2025.pdf), [prices](https://www.ap-ljubljana.si/cenik-storitev/) (scanned PDFs).

- **IJPP** = one ticket for town-to-town buses and regional trains, any of them on that route that day, no promised seat. Not for Nomago Intercity.
- **Weekends and holidays:** 25% off for adults, already in the price. Group ticket, all Slovenia, up to 4 free days in a row: 15 € for up to 5 people, 30 € for up to 10. The conditions want a child under 15 in the group, the ticket page only for the 30 € one: ask.
- **Day ticket:** twice the single price, at most 18 €, then good all over Slovenia. Three days: 4 times, at most 22 €. Ages 6 to 14 half.
- **These aren't in the buying window:** desks in Ljubljana, 5:00 (Sunday 5:30) to 22:30 (Saturday 22:00).
- **Free with a card** (desk, ID, 3.60 € once): pensioners, over 65, war veterans, disabled people; only residents without a job.
- **Pupils, students:** no cheaper single; monthly pass 25 €, 10 trips 20 €, desk.
- **Luggage, IJPP:** hand luggage and one piece up to 30 kg free, second 1.50 €. A bicycle or pram counts as a piece, if there is room.
- **Pets:** small ones in a carrier, free; no dogs except guide dogs.
- **Station:** luggage 5.90 € a day. Help for disabled travellers: ask 24 hours before.

## Traps

- **Ljubljana bus station has moved** (24 August 2026) to Masarykova cesta, about 300 m east of the old one, for a time. Tell the user.
- **"No bus" means none on this site.** Ask by phone: 1991 (8:00 to 16:00).
- **A day in the past silently shows today.**
- **"Vstop ni mogoč"** = no boarding here.
- **Stops abroad:** often only the town is given. Try `details`.
- **FlixBus has times but no price here:** ticket office.
- Bohinj: lake `Bohinjsko jezero`, Ukanc, Bistrica. Cave: `Postojnska jama`. Airport: `Brnik/airport Ljubljana`.

## Not mapped yet

Delays (planned times only), city buses (lpp.si), trains.
