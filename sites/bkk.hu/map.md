# bkk.hu

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: neither `bkk.hu` nor `go.bkk.hu` has a robots.txt. The [legal notice](https://bkk.hu/jogi-tudnivalok/jogi-nyilatkozat/) and the [BudapestGO terms](https://bkk.hu/jogi-tudnivalok/aszf/) say nothing about automated use. Personal, non-commercial use only: don't copy or republish the timetables. One search at a time, 3 seconds apart.

Budapest's metro, trams, buses, suburban railway (HÉV), and trains and buses around it. Trip planner on `go.bkk.hu`, tickets and prices on `bkk.hu`. **Never buy or sign in:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip, with tickets and prices | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Rules of one ticket | only looks | "Read more" on the [price page](https://bkk.hu/en/tickets-and-passes/prices/) |
| Buy a ticket | **costs money** | the user, in the BudapestGO app |

## Where to read

Pages under `https://bkk.hu/en/`. * = partly collapsed: read with `js TAB "document.querySelector('main').textContent.replace(/\s+/g, ' ')"`.

| Question | Page |
|---|---|
| Where to buy tickets, how to pay | `visiting-budapest/tickets-and-passes/`; bank card in the metro: `tickets-and-passes/pay-and-go/` |
| Airport bus | `travel-information/airport-express/` |
| Student and child discounts | `tickets-and-passes/discounts/`; its table is a picture: open `https://bkk.hu/static/content/2026/08/helyikedvezmenyek-en_2608_online.webp`, then `shot` |
| Fined: pay, show a pass later | all: `tickets-and-passes/information-about-penalty-fares/`; `tickets-and-passes/information-about-penalty-fares/conditions-and-options-of-penalty-fare-payment/`; appeal: `tickets-and-passes/information-about-penalty-fares/application-for-leniency/` |
| Refund, exchange | `tickets-and-passes/purchase-information/product-replacement-and-refund/` |
| Disruptions, diversions, lifts out of order | `bkk-info/`; or the task's command. Christmas and New Year 2026: `news/2026/12/end-of-year-holiday-transport-schedule-in-budapest.17768/` |
| Night transport | `travel-information/night-transport/` |
| Lost property | `contact/lost-property/` |
| Dogs | `travel-information/dogs-on-public-transport/`* |
| Bicycles on board | `travel-information/cycling/bikes-on-board/` |
| Wheelchair, step-free stops | `travel-information/accessibility/accessible-transport/`; door-to-door service: `travel-information/accessibility/persons-with-reduced-mobility-in-public-transport/` |
| Customer centres, opening hours | `tickets-and-passes/purchase-information/customer-service-centres-and-ticket-offices/customer-service-centres/` |

## Ticket rules

Read on BKK's pages that day; the task works out each trip's tickets.

- **Single ticket:** one ride on one vehicle. A change only between metro lines. Bought on the spot it costs more.
- **30- and 90-minute tickets:** any changes, the last within that time. Only in a phone app (such as BudapestGO); scan the code on every vehicle.
- **24- and 72-hour travelcards:** any number of trips. All tickets above end at Budapest's city limits.
- **100E airport bus:** only the airport ticket, sold on board by bank card; no other line. The 1,000 Ft add-on needs a monthly or longer pass (Budapest, Pest County, Hungary; not the job seekers'), NOT a 24- or 72-hour travelcard, and is sold only in BudapestGO. The 200E takes ordinary tickets.
- **Free** ([list](https://bkk.hu/downloads/43410/)): over 65, any nationality, with ID card or passport, also on the 100E; under 6 with an adult (the 100E page doesn't mention them); up to 14 with a Hungarian student ID, also on the 100E.
- **Other children from 6 to their 14th birthday, any nationality:** full price, or the monthly pupil pass (3,450 Ft), bought and carried with the original passport or ID card.
- **Free to carry, each:** two bags up to 40 x 50 x 80 cm, one pushchair, one wheelchair.

## Traps

- **The form silently drops the date** and searches "Start now". The command checks this.
- **Timetables end about 5 weeks ahead;** only the next few days are complete. The command says so.
- **Suggestions are often the wrong place** (a pet shop for "zoo"). The command takes a stop with that name, or lists places. Pick the museum, not its area.
- **The page falls asleep** after 3 idle minutes. The command wakes it.

## Not mapped yet

Departures from one stop, bicycle trips, distances for suburban railway tickets.
