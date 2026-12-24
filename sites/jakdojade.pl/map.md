# jakdojade.pl

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt closes only the timetables of single lines (`/CITY/rozklad-jazdy/linia/`), so don't open those. The [terms](https://company.jakdojade.pl/tos/) (Polish) say nothing about automated tools; routes are for the user's own use only, not for business. One search at a time.

City trips in about 60 Polish cities by bus, tram, metro and local train. **Never click "Buy ticket", and don't sign in:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip in a city, by bus, tram, metro or train | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Find a city's address | only looks | `/lista-miast`, click the city |
| Buy a ticket | **costs money** | the user, in the phone app |

## Tickets

Sold only in the phone app; the "Tickets" page has no prices. The button's price is for one adult and one ticket long enough for that trip. For Warsaw, Kraków, Wrocław, Poznań and Gdańsk the command names the ticket, the sum for the group, day tickets and who rides free by age (official pages, read 2026-12-24).

## Traps

- **The day only works as `DD.MM.YY`,** such as `05.01.27`. With any other form (also `05.01.2027`) or a day too far ahead (6 months was), the site silently shows today.
- **The city timetable can be missing for a day:** a few weeks ahead (some end within 3 to 6 weeks), in Poznań even on the next weekends. You then see "Nothing found!", only walking, regional buses, long-distance trains or another day, though service runs. The command warns.
- **The blue time in the list is the last stop:** a walk may follow.
- **"Arrive by" also lists trips that arrive too late.**
- **"Leave after" can start a few minutes before your time,** because of the walk to the stop.
- **After midnight** the list goes on without a new date.
- **An unknown place looks like a connection error** ("We have a problem!"). It's the name or the city.
- **Several places share a name** (two stops, or a stop and a building): the address silently takes one, also for a misspelt name. Compare what it took.
- **Route options stay on** for the next searches in that city. In the address they do nothing: use `options` in the command.
- Cookie window in the way? "Ustawienia zaawansowane", then "Nie wyrażam zgody" (refuse).

## Not mapped yet

Trips between cities ("Railway"), timetables of a stop, prices outside the five cities above, trains' own tickets. Closures and diversions: the site showed none, so look at the carrier's page.
