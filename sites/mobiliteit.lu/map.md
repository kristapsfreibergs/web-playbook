# mobiliteit.lu

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: robots.txt and the [legal notice](https://www.mobiliteit.lu/en/legal-notice/) don't ban automated tools. You may view and print, not change or pass on the pages. One search at a time. On `cdt.hafas.de`, robots.txt closes `/bin` and `/hafas`: we don't use them.

All trains, trams and buses in Luxembourg, and trips over the border. The trip planner runs on `cdt.hafas.de/nextgen`; the site itself links to it.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Check disruptions for a line or town | only looks | [tasks/check-disruptions.md](tasks/check-disruptions.md) |
| Buy a ticket | **costs money** | the user, in the CFL go app or at a machine |

A trip by bus or tram? `site mobiliteit.lu plan-trip check-disruptions` gets both.

## Tickets

Read 2026-12-24. The planner shows no prices; the command prints the ticket for the trip.

- **Inside Luxembourg: free** for everyone on buses, trams and trains in 2nd class. No ticket, no card. Also by train to Athus, Audun-le-Tiche and Volmerange-les-Mines.
- **1st class on trains:** 2 hours 3 €, 1 day 6 €.
- **Over the border by bus:** RegioZone ticket, 2 hours 3 €, 1 day 5 €. Bus L40 to Saarbrücken: 5 € and 9 €. Lines 24, 83, 84, E67, E68 have the Belgian TEC fare, 455 and 460 the German VRT fare. No child price is shown; a disability card from Luxembourg, Belgium, Germany or France makes RegioZone free.
- **Over the border by train:** a cross-border train ticket from cfl.lu. RegioZone doesn't count there. This site doesn't show the price.
- **Buy before boarding,** in the CFL go app or at a machine: buses sell none, paper tickets are gone.
- **Suitcases, bicycles, pets:** we found no rule or charge on the site; only assistance dogs are named (allowed). Say so, don't search on. Helpline: (+352) 2465 2465.

## Where to read

Base: `https://www.mobiliteit.lu/en/`. `text` misses folded parts: `js TAB "document.querySelector('main').textContent"`.

| Question | Page |
|---|---|
| Ticket for a cross-border line, where it counts | `fares-and-practical-information/cross-border-tickets/` |
| Wheelchair, pushchair, seat, ramps | `accessible-transport/travelling-with-reduced-mobility/` |
| Disability or priority card | `accessible-transport/disability-card/` |
| Night buses, their lines | `lines-and-maps/night-bus/` |
| Bus on demand, citybus | `lines-and-maps/citybus-and-on-demand-bus/` |
| Whole timetable of a line | `lines-and-maps/all-lines/line-details/bus-l40-cfl/` (also `bus-301-rgtr`, `tram-t1-luxtram`) |
| Parking a bicycle at a station | `fares-and-practical-information/bikes-and-public-transport/` |
| Lost property, complaint, helpline hours | `help-and-contact/` |

## Traps

- **A name the planner doesn't know silently becomes another place.** The command stops and prints names that fit.
- **The date only works as `13.01.2027`.** With any other form the planner silently shows today. The command checks this.
- **The planner can still use a stop that is closed for works.** The disruption notice has the replacement stop.
- Times are Luxembourg time.
- **Disruptions: an unknown word also gives "Normal service".** Check the spelling. The notices are mostly in French.

## Not mapped yet

Next departures from one stop, works on the trains, prices of cross-border trains.
