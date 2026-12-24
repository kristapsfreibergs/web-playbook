# yr.no

Checked 2026-12-24 · Chrome, signed out · login: not needed
**Terms: ask the user first.** Yr's [robots.txt](https://www.yr.no/robots.txt) shuts out AI robots by name, among them `anthropic-ai`, `ClaudeBot` and `Claude-Web`, with "Disallow: /" (the whole site). We found no terms of use for visitors on the site or its help pages. Before opening the site, tell the user this, and that Yr can block access. Go on only after a clear yes.
Rules: one person's question, a few places, signed out. Read only what the pages show or have loaded, never call Yr's data addresses yourself. A robot check, block or error 403? Stop and tell the user.

Weather for the whole world, by Norway's weather service (MET) and broadcaster (NRK).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Weather for places, by hour and up to 10 days; northern lights | only looks | [tasks/check-weather.md](tasks/check-weather.md) |
| Outlook for 21 days | only looks | `/en/21-day-forecast/ID` |
| Warnings, all of Norway | only looks | `/en/weather-warnings` |
| Moon, UV, webcams | only looks | `/en/other-conditions/ID` |

## Ready addresses

`https://www.yr.no/en/forecast/daily-table/ID` works without the place name. IDs:

- **Latvia:** Riga 2-456172, Jūrmala 2-459201, Sigulda 2-455718, Cēsis 2-460570, Valmiera 2-453754, Liepāja 2-457954, Ventspils 2-454310, Daugavpils 2-460413
- **Estonia, Lithuania:** Tallinn 2-588409, Tartu 2-588335, Vilnius 2-593116, Kaunas 2-598316
- **North:** Oslo 1-72837, Trondheim 1-211102, Tromsø 1-305409, Stockholm 2-2673730, Copenhagen 2-2618425, Helsinki 2-658225
- **Europe:** Berlin 2-2950159, Munich 2-2867714, Warsaw 2-756135, Prague 2-3067696, Vienna 2-2761369, London 2-2643743, Paris 2-2988507, Amsterdam 2-2759794, Rome 2-3169070, Barcelona 2-3128760

## Traps

- **Warnings:** seen for Norway and Finland, although Yr's help names only Norwegian services. None shown elsewhere is no all-clear: ask that country's service, or meteoalarm.org.
- **Hours are local time at the place.**
- **Hour by hour with gusts only for 2 to 3 days.** Then 6-hour steps without gusts.
- **Rain chance and gusts by hour** stand only under "Details". Yr doesn't say how much rain counts. 0 mm can still show 40%.
- **The chance for a day is higher** than for each of its hours.
- **"Riga, Latvia" finds nothing** in the site's search: type only the name. The command does this.
- **Rain in the next 90 minutes:** radar, only in the Nordic countries.
- **Avalanche warnings** appear only from orange up, and not for places below the snow line unless red.

## Not mapped yet

Maps, sea and coast, tides, pollen, air quality, snow depths, mountain passes, past weather (Norway only).

For people who build software: MET Norway offers the same forecasts as an open service, `api.met.no`; it wants contact details in every request, so it isn't used here.
