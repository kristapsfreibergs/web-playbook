# tallink.com

Checked 2026-12-25 · Chrome, signed out · login: not needed for the timetable
Rules: www.tallink.com/robots.txt closes only sign-in links (`sso=true`, `navigation-path=`). **booking.tallink.com closes everything, and book.tallink.com is the same shop: never open them**, the user does. The timetable page loads its data from cms-web-api-nx.tallink.com, whose robots.txt answers with error 403: never call that address yourself, only read the page. The [travel conditions](https://www.tallink.com/good-to-know/general-travel-conditions) say nothing about automated tools.

Ferries of Tallink Silja Line. Tallinn - Helsinki takes 2 hours (MyStar, Megastar) or 3.5 to 4 (Victoria I); all three take cars. Other companies on this route: Eckerö Line (mapped: eckeroline.com) and Viking Line (its site refuses agents).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find sailings Tallinn - Helsinki on several days, there and back, with car times and car prices | only looks | [tasks/find-sailings.md](tasks/find-sailings.md) |
| Book, exact total, free car places | **costs money** | the user; the result prints the link |
| Change or cancel | **changes the booking** | the user |

## Other rules (read 2026-12-25)

- **Pets** ([page](https://www.tallink.com/on-board/pets)), MyStar and Megastar: in your vehicle free; carrier bag or cage 9 €; pet cabin 15 € plus the cabin. On Victoria I not in the vehicle: kennel 9 € or cabin 16 €. Places are limited.
- **Printed with every result:** car classes, garage, Priority Car, change, cancel and the [cover](https://www.tallink.com/travelling/ticket-change-cover) that gives the full price back.
- **Over 3.5 t** or wider than 2.6 m: freight department (motorhomes excepted).
- **Bicycle or e-scooter:** 5 € one way, through the car gate.

## Traps

- **A cancelled sailing just disappears** from the timetable. The command compares the days it read: add a normal day to see what is missing.
- **Two lines with the same departure** are one ship: the longer one includes the night on board.
- **"Sales closed" or "Departed"** can stand where the Buy button is: such a sailing is listed, but not to be had.
- After a click the page shows empty grey rows for some seconds. That isn't "no sailings".
- The price beside a sailing has no car in it, and the page doesn't say for whom it is.

## Not mapped yet

On the same timetable page, not tested: Helsinki, Turku, Åland - Stockholm, Tallinn - Stockholm (Turku - Stockholm didn't load in one try). Elsewhere: Paldiski - Kapellskär, day cruises, hotel packages.
