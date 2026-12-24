# mobiliteit.lu

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: robots.txt and the [legal notice](https://www.mobiliteit.lu/en/legal-notice/) don't ban automated tools. You may view and print, not change or pass on the pages. One search at a time.

All trains, trams and buses in Luxembourg, and trips over the border. The trip planner runs on `cdt.hafas.de/nextgen`; the site itself links to it.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Check disruptions for a line or town | only looks | [tasks/check-disruptions.md](tasks/check-disruptions.md) |
| Bikes, reduced mobility | only looks | `/en/fares-and-practical-information/bikes-and-public-transport/`, `/en/accessible-transport/travelling-with-reduced-mobility/` |
| Buy a ticket | **costs money** | the user, in the CFL go app or at a machine |

## Tickets (the planner shows no prices)

- **Inside Luxembourg: free** for everyone on buses, trams and trains in 2nd class. No ticket, no card. Also by train to Athus, Audun-le-Tiche and Volmerange-les-Mines.
- **Suitcases:** the fares page lists no charge, but no sentence says they are free either.
- **1st class on trains** costs: 2 hours 3 €, 1 day 6 € ([fares](https://www.mobiliteit.lu/en/fares-and-practical-information/free-public-transport-and-fares/)).
- **Over the border by bus:** RegioZone ticket, 2 hours 3 €, 1 day 5 €. Bus L40 to Saarbrücken: 5 € and 9 €. Some lines have other fares. No child price is shown; a disability card from Luxembourg, Belgium, Germany or France makes RegioZone free. Buy before boarding ([rules](https://www.mobiliteit.lu/en/fares-and-practical-information/cross-border-tickets/)).
- **Over the border by train:** a cross-border train ticket from cfl.lu. RegioZone doesn't count there. This site doesn't show the price.

## Traps

- **A name the planner doesn't know silently becomes another place.** The command compares and warns: "CHECK THE PLACE".
- **The date only works as `13.01.2027`.** With any other form the planner silently shows today. The command checks this.
- **The planner lists a few trips,** not the whole day.
- **The planner can still use a stop that is closed for works.** The disruption notice has the replacement stop.
- Times are Luxembourg time.
- **Disruptions: an unknown word also gives "Normal service".** Check the spelling. The notices are mostly in French.

## Not mapped yet

Next departures from one stop, timetable of a whole line, prices of cross-border trains.
