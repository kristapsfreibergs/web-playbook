# cp.sk

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/Ajax/` (never open those addresses yourself). The [terms](https://cp.sk/en/zmluvne-podmienky/) don't mention automated tools. They allow use only for your own needs, and forbid collecting information to process and spread it further, or using the data in other applications. So: one person's trip, one search at a time, never bulk.

All trains, buses and city transport in Slovakia, and trips to nearby countries, with prices for many of them. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find connections, prices and usual delays | only looks | [tasks/find-connections.md](tasks/find-connections.md) |
| Departures from a stop | only looks, not mapped | `/en/vlakbusmhd/odchody/` |
| Buy | **costs money** | the user, "To the Cart" |

## Traps

- **The date only works as `DD.MM.YYYY`.** With another form the site silently shows today. The command checks this.
- **"No price" is not free.** Many buses aren't sold here, and train tickets go on sale only some weeks ahead. The listed fare is then often in the trip's details; the command reads it.
- **A price can cover only a part of the trip.** The command says so, and marks parts that surely aren't in it. No mark: the site doesn't show which part is missing.
- **Prices are for one adult aged 26 to 59.** Children, students and older people can pay less: say so.
- **Two prices for the same train:** the online price was half the listed base fare on the routes we compared, and the site doesn't say why. For a later date, plan with the listed fare, and say that the online price may be lower.
- **Changes can be very short,** even 2 minutes. Look at the usual delays before you recommend one.
- **"Departure tends to be on time" is only about leaving,** not arriving.
- **Late in the evening the list goes on with the next day.** Read the day in each line.
- **A city name covers all its stations** and bus stops. Read which one each trip uses. `AS` = bus station, `hl.st.` = main railway station.
- **Several villages can share a name,** and the site picks one without asking. Compare the stops with what the user means.
- The cookie window can stay open.

## Not mapped yet

Prices for other ages, more people, return tickets, city tickets, departure boards.
