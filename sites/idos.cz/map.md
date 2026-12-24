# idos.cz

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/Ajax/`: never open those addresses yourself. The page's own buttons load from them; the command only presses those. The [terms](https://idos.cz/en/smluvni-podminky/) don't mention automated tools, but allow only the user's own use (2.1) and forbid using the search data in other applications (2.2) or collecting it to process and share (2.9). One search at a time, for the user's own trip; don't store or pass on the results.

All trains, buses and city transport in Czechia, many with prices. **Never buy or type passenger details.**

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find connections, prices and usual delays | only looks | [tasks/find-connections.md](tasks/find-connections.md) |
| Departures from a stop | only looks, not mapped | `/en/vlakyautobusymhdvse/odjezdy/` |
| Buy | **costs money** | the user, "To the Cart" |

## Traps

- **The date only works as `DD.MM.YYYY`.** With another form the site silently shows today.
- **"No price" is not free.** Many regional buses aren't sold here (the trip's details often list the fare), and far ahead nothing is on sale yet: we saw prices 82 days ahead, none 147 days ahead.
- **A price can cover only a part of the trip.** The command marks what is missing: `CITY TICKET` = only tram, metro or city bus; `FOR A PART ONLY` = also a regional bus or train.
- **Prices are for one adult aged 26 to 59.** Child up to 14, junior 15 to 25, senior from 60 or a discount card can cost less: the user sets it under "Add / edit passengers". Refund rules depend on the carrier: name it.
- **"Traffic restrictions" can mean a closed station or line** that the site still suggests. `details` prints where, not when. Tell the user to check again shortly before the trip.
- **"Tends to be on time" is only about leaving.** A train can leave on time and still arrive 40 minutes late. `details` counts past arrivals and missed changes.
- **The search hides cheaper trips** made of two tickets. Only if the user wants the very cheapest: search each half alone, through a big station (Praha, Pardubice, Olomouc), with time to change. Say that these are separate tickets.
- **Late in the evening the list goes on with the next day.**
- A city name covers all its stations: `hl.n.` = main railway station, `ÚAN Florenc` = Prague's main bus station.
- The cookie window can stay open.

## Not mapped yet

The departures page, prices for children, students and older people, return and city tickets, buying.
