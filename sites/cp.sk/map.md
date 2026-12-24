# cp.sk

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/Ajax/`: never open those addresses yourself. The page itself does, when its buttons are pressed; the command only presses them. The [terms](https://cp.sk/en/zmluvne-podmienky/) don't mention automated tools. They allow only your own use, and forbid collecting information to spread it further or using the data in other applications. So: one person's trip, one search at a time.

All trains, buses and city transport in Slovakia, and trips to nearby countries, with prices for many of them. **Never buy or type passenger details.**

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find connections, prices and usual delays | only looks | [tasks/find-connections.md](tasks/find-connections.md) |
| Departures from a stop | only looks, not mapped | `/en/vlakbusmhd/odchody/` |
| Buy | **costs money** | the user, "To the Cart" |

## Traps

- **The date only works as `DD.MM.YYYY`.** With another form the site silently shows today.
- **"No price" is not free.** Many buses aren't sold here, and train tickets go on sale only some weeks ahead. The trip's details often list the fare.
- **A price can cover only a part of the trip.** The command marks parts that surely aren't in it. No mark: the site doesn't show which.
- **Prices are for one adult aged 26 to 59.** Children, students and older people can pay less: say so.
- **Two prices for the same train:** the online price was half the listed base fare on the routes we compared; the site doesn't say why. While there is an online price, the base fare isn't listed; to compare, read the same train with `details` for a day more than 5 weeks ahead. For a later date, plan with the listed fare, and say that the online price may be lower.
- **Changes can be very short,** even 2 minutes. Look at the usual delays before you recommend one.
- **"Departure tends to be on time" is only about leaving,** not arriving. Arrival figures are often missing: then say "not known", never "on time".
- **Late in the evening the list goes on with the next day.** Read the day in each line.
- **A city name covers all its stations** and bus stops. Read which one each trip uses. `AS` = bus station, `hl.st.` = main railway station.
- **Several villages can share a name.** Sometimes the site refuses (the command then prints the choices), sometimes it picks one without asking. Compare the stops.
- The cookie window can stay.

## Not mapped yet

Prices for other ages, group prices, return tickets, city tickets, departure boards.
