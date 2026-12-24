# ltglink.lt

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents, and the terms we read say nothing about automated use. One search at a time.

Lithuanian trains, with Riga, Tallinn and Poland. Tickets are on `bilietas.ltglink.lt`, in English with `&lang=en`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and prices | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Exchange or refund | **changes the booking** | `bilietas.ltglink.lt/manage-booking`, the user |
| Buy | **costs money** | the user continues from the results |

## Where to read

Pages under `https://ltglink.lt/en/` (the same path on `bilietas.` gives 404). They load late and are partly collapsed: after `open`, read with `js TAB "new Promise(r => setTimeout(r, 4000)).then(() => document.querySelector('main').textContent.replace(/\s+/g, ' ').slice(0, 6000))"`.

| Question | Page |
|---|---|
| Works, changed timetables, holidays | `timetables` (links to PDFs; the search already has them), news only in Lithuanian: `https://ltglink.lt/svarbus-pranesimai` |
| Refund in detail: ticket machine, Perlas, season ticket | `complaints-and-requests` |
| Who gets a discount, with which proof | `discount-for-students`, `-for-families`, `-for-older-persons`, `-for-children-and-pupils`, `-for-family-cardholders` |
| Groups | `group-tickets` |
| Riga, Tallinn, Poland | `vilnius-riga-en`, `vilnius-tallinn`, `vilnius-warsaw-krakow-vilnius`; full rules: `conditions-of-carriage-of-the-poland-lithuania-regio-special-tariff` (Poland: 9-page PDF, only `shot` shows it) |
| Wheelchair, help at the station | `trip-planning`, `assistant-services` |
| Interrail, Eurail | `passengers-with-interrail-eurail-passes` |

## Ticket rules (read 2026-12-24)

- **Refund and exchange:** the command prints them for the route.
- **Late train:** 25% back from 60 minutes, 50% from 120 minutes. Claim: `kompensacija@ltglink.lt` ([rules](https://ltglink.lt/en/uab-ltg-link-general-rules-for-the-carriage-of-passengers), part 14).
- **Bike:** not in 1st class. In Lithuania 45% of the full ticket price, abroad €10. Up to 185 x 110 x 60 cm and 25 kg; folded and packed free.
- **Pets:** not in 1st class. In a carrier up to 8 kg free, otherwise 50% of the full price, with leash and muzzle. Abroad €5 without a carrier; Riga: European pet passport, Poland: a vet's certificate.
- **Luggage:** 2 pieces free, together up to 36 kg and 200 cm (length + width + height); a third costs 30%.
- **Family Card** (Lithuanian): 20% off in 2nd class.
- **1st class:** full price for everyone, small children too. Over 1 hour to Klaipėda or Riga: coffee or tea, water, a brownie; at Vilnius station the VIP lounge.
- **On board** a ticket costs €2 more if the station has a ticket machine.
- **Children under 13** travel to Poland only with an adult.

## Traps

- **The price is for everyone in the search,** not per person.
- The date is `oDate`. With another name, the site silently shows today.
- **Until 31 December 2026 trains inside Lithuania are half price.** Don't guess a January price from a December one.
- **Tickets go on sale about 30 days ahead,** to Riga and Poland officially 60. "No results" later than that doesn't mean that no train runs.
- **Two prices in the same class** (seen for Poland): the cheap one has no refund and no change.
- **From 3 people a [group ticket](https://ltglink.lt/en/group-tickets) is cheaper** in 2nd class inside Lithuania: 10%, 15% from 21, 20% from 31 people. Not on top of student, child or other discounts, nor of the half price. It can't be exchanged, and only the whole group can return it.
- On trips with a change, some trains have only 2nd class.
- Clicking a class goes on towards buying.

## Not mapped yet

Choosing seats, season and day tickets, exchanging and refunding.
