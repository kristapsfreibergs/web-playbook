# ipma.pt

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: there is no robots.txt. The [terms](https://www.ipma.pt/en/siteinfo/index.html?page=index.xml) allow free personal and public use without profit, if you name IPMA as the source; they say nothing about automated tools. A few places per job.

Portugal's public weather and sea service: mainland, Madeira and the Azores.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Weather, warnings and sea for places and beaches, up to 10 days | only looks | [tasks/check-weather.md](tasks/check-weather.md) |
| Warnings, all areas at once | only looks | `/en/otempo/prev-sam/` |
| Earthquakes, fire risk | only looks | `/en/geofisica/sismicidade/`, `/en/riscoincendio/rcm.pt/`, or the endpoints below |

## Endpoints

GET, JSON, no key. Official API with [documentation](https://api.ipma.pt/) (in Portuguese); all start with `https://api.ipma.pt/`. Times are UTC, `-99` = no value.

| Address | Gives | Use |
|---|---|---|
| `public-data/forecast/locations.json` | places and beaches: `local`, `globalIdLocal` (place ID), `idAreaAviso` (warning area), `latitude` | task check-weather |
| `public-data/forecast/aggregate/ID.json` | 10 days: `idPeriodo` 24 = day, 1 or 3 = hours; °C, km/h, rain %; made twice a day | task check-weather |
| `public-data/warnings/warnings_www.json` | all warnings, about 3 days: area, colour, start, end | task check-weather |
| `open-data/forecast/meteorology/cities/daily/ID.json` | 5 days, main towns (IDs: `open-data/distrits-islands.json`) | open: read only |
| `open-data/forecast/oceanography/daily/hp-daily-sea-forecast-dayN.json` | N 0 to 2: waves (m), water °C on the coast (IDs: `open-data/sea-locations.json`) | open: read only |
| `open-data/observation/meteorology/stations/observations.json` | measured, last 24 hours: °C, km/h, rain in mm. 1 MB: filter it (IDs: `stations.json` there) | open: read only |
| `open-data/observation/seismic/7.json` | earthquakes, 30 days, mainland and Madeira; `3.json` = Azores | open: read only |
| `open-data/forecast/meteorology/rcm/rcm-dN.json` | fire risk, N 0 to 2, per municipality code: 1 low to 5 maximum | open: read only |

The first three feed IPMA's own pages but aren't in the documentation. The sea hour by hour is only in the beach page itself. IPMA asks those who build something on the API to email what for: only worth telling such a user.

## Traps

- **The site shows UTC.** In summer Portugal and Madeira are one hour later; the Azores are one hour earlier in winter and the same in summer. The command gives local time. The beach page names no time zone: its hours follow the UTC steps of the wave model, also in the Azores, so the command treats them as UTC.
- **Warnings only reach about 3 days ahead.** Later days: "not issued yet", never "no warnings".
- **Colours:** green = nothing hazardous expected, yellow = activities that depend on the weather may be affected, orange = moderate to high risk, red = high risk. The text is only in Portuguese: translate it.
- **Hour by hour only for about 3 days,** then every 3 hours for 3 more, then one line a day.
- **How sure is it?** IPMA says: made automatically by computer models; rain is often 30 to 50 km and 1 to 3 hours off. Past temperature errors are in a [chart](https://www.ipma.pt/en/otempo/prev.localidade.hora/prev.verificacao/forecast-verification.jsp) (use `shot`); there is none for rain.
- **Waves:** IPMA's [explanation](https://www.ipma.pt/pt/enciclopedia/maritima/index.html?page=estado.mar.xml) lists the significant height first, then swell; the table calls the first one "Mar total". Our reading: the same.
- **Two winds at a beach:** the weather forecast (land, corrected by statistics) and the sea table (nearest point of the sea model).
- The 10-day page prints "SW" for wind from the southeast; its arrow and the command are right.

## Not mapped yet

Tides, sunrise, charts, pollen, climate.
