# dashboard.elering.ee

Checked 2026-12-24 · Chrome, signed out · login: not needed
**Terms: ask the user first.** The site's [robots.txt](https://dashboard.elering.ee/robots.txt) says "User-agent: * Disallow: /": no automated tool may open anything here. On the other hand Elering itself publishes a [documentation](https://dashboard.elering.ee/assets/api-doc.html) of its data addresses, without a key. We found no terms of use for them, neither there nor in the footer of elering.ee, so nothing says that this use is allowed. Before opening the site, tell the user this, and that Elering can block access. Go on only after a clear yes.
Rules: one person's question, one or two page loads. No bulk collecting, no price monitoring. The site runs a silent Cloudflare check; it let a normal browser through. A visible robot check, a block or error 403? Stop and tell the user, no other way in.

"Elering Live" of the Estonian grid operator: Nord Pool's day-ahead electricity prices for Latvia, Estonia, Lithuania and Finland, every 15 minutes. The figures are **Nord Pool's**; Elering shows them "only for the users' convenience".

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Electricity price now, today and tomorrow, cheapest and dearest hours | only looks | [tasks/find-cheap-hours.md](tasks/find-cheap-hours.md) |
| See the same as a chart | only looks | `/en/nps/price` |

## What comes on top of the price

Latvia, from [Sadales tīkls](https://sadalestikls.lv/lv/tarifi) (checked 2026-12-24, no need to open it again):

- **Grid delivery,** the same at every hour, cents per kWh without / with VAT. "Pamata" (most homes): 2026 3.96 / 4.79, 2027 3.87 / 4.68. "Speciālais" (hardly used homes): 15.85 / 19.18. "Jaudīgais" (heavy use, new in 2027): 2.01 / 2.43.
- **Fixed grid fee** per month, "Pamata", 2026 and 2027, euros without VAT: 1 phase 16 A 5.44, 20 A 6.80, 25 A 8.50; 3 phases 16 A 13.12, 20 A 16.40, 25 A 20.50.
- **The supplier's margin** and perhaps a monthly fee: in the user's contract, not on these sites.

Other countries: not mapped, say only that they exist.

## Endpoints

GET, JSON, no key, from Elering's documentation; all start with `https://dashboard.elering.ee/`. The "Terms" line covers them too.

| Address | Gives | Use |
|---|---|---|
| `api/nps/price?start=2026-12-23T22:00:00Z&end=2026-12-24T21:59:59Z` | `ee`, `fi`, `lv`, `lt`: `timestamp` (seconds, start of the quarter), `price` (EUR per MWh, without VAT). At most one year | task find-cheap-hours |
| `api/nps/price/LV/current` | the price of this quarter of an hour | the task prints it |

## Traps

- **Unit:** EUR per MWh. Divide by 10 for cents per kWh.
- **Time:** the addresses want UTC. All four countries share Latvian time: UTC+2 in winter, UTC+3 in summer.
- **The market's day runs from 01:00 to 01:00 Latvian time.** So before tomorrow's prices are out, tomorrow already has one hour (00:00 to 01:00). That isn't the day's price; the command says "NOT PUBLISHED YET".
- **Tomorrow's prices** come about 14:45 Latvian time on this site, says Elering; Nord Pool itself is out from 13:45 ("12:45 CET or later"). An empty list means "not yet", not "free".
- **Prices can be below zero** (seen in June 2026).
- **By hand:** [Nord Pool](https://data.nordpoolgroup.com/auction/day-ahead/prices). For the user only: its [terms](https://www.nordpoolgroup.com/en/About-us/terms-and-conditions-for-useofwebsite/) say it "does not permit automatic extraction of data".

## Not mapped yet

Monthly averages, gas prices, production and consumption, suppliers' offers, grid fees outside Latvia.
