# ctpcj.ro

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: robots.txt allows agents, and the [terms](https://ctpcj.ro/index.php/ro/despre-noi/termeni-si-conditii-ctpcj) say nothing about automated tools. The content is for personal use: don't publish or sell it. One page at a time.

City transport in Cluj-Napoca, Romania, and buses to the places around it.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find departures of a line, its stops, or the right line | only looks | [tasks/find-departures.md](tasks/find-departures.md) |
| Ticket and pass prices in the city | only looks | the picture `https://ctpcj.ro/images/ctp/tarife.jpg`: `open`, then `shot` |
| Ticket and pass prices to places outside the city (M lines) | only looks | `/index.php/ro/ticketing/tarife-transport-metropolitan`, as text |
| How tickets work | only looks | `/index.php/ro/tarife/informatii-bilete-si-abonamente` |
| Pay by text message | only looks | `/index.php/ro/tarife/bilete-prin-sms` |
| News: holidays, changed routes | only looks | `/index.php/ro/despre-noi/stiri` |
| Get news by email | **changes** | the user does that |

## Traps

- **Times are departures from the two end stops only,** without travel time. Say so, don't guess.
- **A star (`22:30*`)** is explained in the note above the times. The command prints it.
- **Public holidays:** the page doesn't say which timetable runs. The news does.
- **"Valabil din"** = valid from. It can start after your day. Dated in the school holidays? It can change after them: tell the user.
- **The times stand under stop names,** not the names of the line's ends: "Snagov N" is the Unirii end, "Disp. Clăbucet" the Bucium end.
- **Fridays are free** ("Vinerea Verde"): no ticket needed all day in Cluj-Napoca, Florești, Apahida, Gilău and Baciu ([page](https://ctpcj.ro/index.php/ro/despre-noi/stiri/vinerea-verde/1442)). Holidays and night lines: not stated.
- **City prices: only the picture is right.** Other pages still show old ones.
- **A single ticket is for one vehicle.** To change, take a time ticket (30 or 60 minutes).
- **Night lines (N) need a night ticket.** No other ticket or pass is valid there.
- **M lines have their own prices per place.** "Bilet + 1lCj-N" = with one ride in the city, "intracomunal" = only inside that place.
- **Several people, one bank card:** press the button for more tickets on the reader.
- Numbers under the stops are their order, not minutes.
- **Line A1 (airport)** has no normal timetable: its buses follow the flights. Its page shows only today's next ones: `shot` right after opening. Line 5 from the railway station also stops at the airport (Aeroport - Sud).

## Not mapped yet

Reduced and free passes, live positions (another company's map), trip planning with changes.
