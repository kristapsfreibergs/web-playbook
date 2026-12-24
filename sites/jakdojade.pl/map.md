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

## Traps

- **The day only works as `DD.MM.YY`,** such as `05.01.27`. With any other form (also `05.01.2027`) or a day too far ahead (6 months was), the site silently shows today. The command checks this.
- **The timetable of a city can end a few weeks ahead** (some within 3 to 6 weeks). Then the site says "Nothing found!" or offers only walking, long-distance trains or trips on another day. That doesn't mean there is no service: the command says what to do.
- **The blue time in the list is the last stop, not the destination.** A walk may follow. The command adds it: "THERE".
- **"Arrive by" also lists trips that arrive too late.** The command marks them.
- **After midnight** the list goes on without a new date. The command writes "NEXT DAY".
- **An unknown place looks like a connection error** ("We have a problem!"). It's the name or the city.
- **Several places share a name** (two stops, or a stop and a building): the address silently takes one. Not sure? Use a street address.
- **Route options stay on** for the next searches in that city. In the address they do nothing: use `options` in the command.
- The cookie window doesn't stop the command. In the way? "Ustawienia zaawansowane", then "Nie wyrażam zgody" (refuse).

## Not mapped yet

Trips between cities ("Railway"), timetables of a stop, which ticket the price on the button is for, disruptions.
