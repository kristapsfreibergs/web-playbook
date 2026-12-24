# idos.cz

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only `/Ajax/`; the terms we read say nothing about automated use. One search at a time.

All trains, buses and city transport in Czechia, with prices for many of them. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find connections and prices | only looks | [tasks/find-connections.md](tasks/find-connections.md) |
| Departures from a stop | only looks | `/en/vlakyautobusymhdvse/odjezdy/` |
| Buy | **costs money** | the user, "To the Cart" |

## Traps

- **"No price" means the ticket isn't sold here,** not that it is free. **"Partial price" is not the whole fare:** it can leave out city transport, or even the main train or bus. To see which, search that part alone.
- **"Traffic restrictions" can mean a closed station or line** that the site still suggests. Before recommending such a trip, open that link and check the dates.
- **Prices are for one adult.** Refund rules depend on the carrier: name it.
- **"Tends to be on time" is only about leaving.** A train can leave on time and still arrive 40 minutes late. If a change is shorter than about 20 minutes, look at its past arrivals first.
- **The search hides cheaper trips** made of two tickets. For the cheapest price, also search each half alone, through a big station on the way (Pardubice, Praha), and leave time to change. Say that these are separate tickets.
- City names cover all stations of the city. Read which station a bus or train leaves from.
- The page shows three connections at a time; the command loads more.
- The cookie window can stay open.
