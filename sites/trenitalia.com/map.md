# trenitalia.com

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt is open; the shop's bans only two named robots. The [terms](https://www.trenitalia.com/it/informazioni/termini-e-condizioni-di-utilizzo-sito-trenitalia.html) (shop too) allow personal, non-commercial use only, no copying or publishing. They say nothing about automated use. One search at a time.

Trains in Italy. Search and shop: `www.lefrecce.it`. **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains and fares | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Disruptions | only looks | `https://www.trenitalia.com/it/informazioni/Infomobilita/notizie-infomobilita.html` |
| Buy | **costs money** | the user: click a train, choose a fare, "Continue" |

## Fare rules

Checked on the [fare page](https://www.trenitalia.com/en/html/trenitalia/Info_Tariffe_en_LeFrecce.html) and [refund option](https://www.trenitalia.com/en/offers/ticket-refund.html).

- **Base:** change any number of times before departure, paying any higher Base price. Money back minus 20%.
- **Economy** (sold until 2 days before): change by paying the difference up to the new train's Base price, no money back.
- **Super Economy** (6 days before), **FrecciaDAYS** (21 days before), INSIEME, FRIENDS, ME&YOU: no change, no money back.
- **A/R IN GIORNATA** (there and back the same day, 10 days before): only another time that day, once. No money back.
- **FrecciaFAMILY** (10 or 15 days before, the site's pages differ): one change, money back minus 20% before departure. **BIMBI GRATIS** (Intercity, 2 days before): similar.
- **Ordinaria** (regional): other day, or money back if bought online, until the evening before.
- **tiRimborso,** an extra when buying (3 €; 1 € for Economy; ticket over 10 €): cancel until 2 days before, minus 10%. Money for Economy and Super Economy, a 12-month voucher for FrecciaDAYS and FrecciaYOUNG/SENIOR. The site doesn't say if 3 € is per person.

## Traps

- **Don't click a train just to look:** it then counts in the total at the top. The command reads every fare without a click.
- **An unclear station name is replaced silently:** "Verona" becomes Verona airport. Use exact names.
- **A wrong date form gives an empty page.**
- **"Starting from" is the cheapest fare anyone can buy.** With changes: the sum of all tickets, and each ticket keeps its own fare rules.
- **YOUNG (under 30) and SENIOR (60+) fares need a card:** [CartaFreccia](https://www.trenitalia.com/en/cartafreccia/programme.html), free to join, on Frecce (SENIOR: buy 11 days before); [X-GO](https://www.trenitalia.com/en/x-go.html) on Intercity. INSIEME and FRIENDS: 3 to 5 people. ME&YOU: 2. FAMILY and BIMBI GRATIS: with a child up to 14.
- **"Not on sale"** doesn't mean the train won't run.

## Not mapped yet

Weekend return fare, seat choice, groups of 10 or more, passes, live train status. Italo trains are not on this site.
