# ipma.pt

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: there is no robots.txt. The [terms](https://www.ipma.pt/en/siteinfo/index.html?page=index.xml) allow free personal and public use without profit, if you name IPMA as the source; they say nothing about automated tools. A few places per job.

Portugal's public weather and sea service: mainland, Madeira and the Azores.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Weather, warnings and sea for places and beaches, up to 10 days | only looks | [tasks/check-weather.md](tasks/check-weather.md) |
| Warnings, all areas at once | only looks | `/en/otempo/prev-sam/` |
| Earthquakes | only looks | `/en/geofisica/sismicidade/` (not mapped) |
| Fire risk | only looks | `/en/riscoincendio/rcm.pt/` (not mapped) |

IPMA also has an open [API](https://api.ipma.pt/) with a description of each file (in Portuguese). The command reads the same public files as IPMA's own pages. IPMA asks (does not require) that users of the API tell them by email what for: mention it to the user, never send it yourself.

## Traps

- **The site shows UTC.** In summer Portugal and Madeira are one hour later; the Azores are one hour earlier in winter and the same in summer. The command already gives local time.
- **Warnings only reach about 3 days ahead.** Later days: "not issued yet", never "no warnings".
- **Colours:** green = nothing hazardous expected, yellow = activities that depend on the weather may be affected, orange = moderate to high risk, red = high risk. A warning is for a whole district or island group, not one town. "Coastal event" is about waves. The text is only in Portuguese: translate it.
- **Rain, two different numbers:** the day's chance is for 1 mm or more in 24 hours; the hourly one is for 0.3 mm or more in the 3 hours before.
- **Hour by hour only for about 3 days,** then every 3 hours for 3 more, then one line a day.
- **How sure is it?** IPMA says: made automatically by computer models, updated twice a day; rain is often 30 to 50 km and 1 to 3 hours off. Later days are a first hint. Past temperature errors 1, 4 and 7 days ahead are in a [chart](https://www.ipma.pt/en/otempo/prev.localidade.hora/prev.verificacao/forecast-verification.jsp) (use `shot`); there is none for rain.
- Wind and wave directions say where they come FROM. The 10-day page prints "SW" for wind from the southeast; its arrow and the command are right.
- Names are in Portuguese: Lisboa, not Lisbon. The same name can be a town and a beach, or exist twice.

## Not mapped yet

Tides, sunrise, sea charts, pollen, measured values, climate, earthquakes, fire risk.
