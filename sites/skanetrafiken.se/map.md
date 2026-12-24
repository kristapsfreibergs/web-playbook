# skanetrafiken.se

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows everything, and the terms we found (travel, tickets, cookies, personal data) say nothing about automated use. One search at a time. The purchase form and the timetable downloads are protected by reCAPTCHA: leave those to the user.

Buses, trains and trams in Skåne, the south of Sweden (Malmö, Lund, Helsingborg, Kristianstad, Ystad), and on to Copenhagen and the neighbouring counties. In Swedish. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Plan a trip (times, changes, platforms, delays) | only looks | [tasks/plan-trip.md](tasks/plan-trip.md) |
| Ticket rules and discounts | only looks | `/biljetter/priser-och-rabatter/` |
| Planned track work on a day | only looks | `/banarbeten1/`, command in [plan-trip](tasks/plan-trip.md) |
| Buy a ticket | **costs money** | the user, on the site or in the app |

## Discounts

- Children 0-6 free; 7-19 pay 40% less; students and people over 70 pay 25% less, within Skåne.
- Two or more on one ticket: 25% less within Skåne, also on top of other discounts. Other rules for Denmark and other counties: see the page.

## Traps

- **No prices in the results.** "Välj biljett" under a trip opens the purchase form in a new tab. Don't use it: tell the user that the price shows there.
- **The form counts in the time of this computer, the results are in Swedish time.** On a computer set to another time zone, the search silently shifts by that difference. The command corrects this.
- **No address holds a search,** so a link to a result can't be shared. Give the user the times and line numbers.
- **The date field can keep showing today** after a day was typed. The command checks the day that the search really uses.
- Places have exact names: `Malmö C`, `Lund C`, `Ystad station`, `Köpenhamn H`. A village often has several stops.
- **A bus can change its number on the way** ("Fortsätter efter X som linje Y"). The site counts that as a change, the command does not.
- Tracks for later days are often not decided yet.

## Not mapped yet

Prices, timetables as PDF, disruptions right now, delay compensation.
