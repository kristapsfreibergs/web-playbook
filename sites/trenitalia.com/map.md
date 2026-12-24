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

## Where to read

Pages under `https://www.trenitalia.com/` (`it/` = Italian). * = partly collapsed: read with `js TAB "document.querySelector('main').textContent.replace(/\s+/g, ' ')"`.

| Question | Page |
|---|---|
| Luggage | `it/informazioni/la-guida-del-viaggiatore/la-sicurezza-deltuoviaggio.html` |
| Bicycles | `it/servizi/bici-al-seguito.html`* (English is much shorter) |
| Pets | `it/servizi/trasporto-animali-domestici.html` (English lacks the regional price) |
| Children's discounts | `en/offers/children-s-discount.html` |
| Delay: compensation, how to claim | `it/informazioni/la-guida-del-viaggiatore/indennita-per-ritardo.html`* |
| Missed train, change after departure | `it/informazioni/la-guida-del-viaggiatore/acquisto-utilizzoemodificabigliettonazionale.html`*, look for "Dopo la partenza"; not regional trains |
| Regional ticket: use, change, refund | `it/regionale/nuovo-biglietto-digitale-regionale.html`*; inspection: `en/information/digital-regional-ticket.html`* |
| Strike: guaranteed trains | `it/informazioni/treni-garantiti-incasodisciopero.html`; long-distance list in its PDFs. Refund: `it/informazioni/la-guida-del-viaggiatore/i-rimborsi.html` |
| Planned works, replacement buses | `it/informazioni/lavori-programmati.html`* |
| Airports | `it/regionale/collegamenti-con-gli-aeroporti.html`; Rome Fiumicino: `en/connections/leonardo-express.html`* |
| Disabled passengers: assistance | `en/information/passengers-with-disabilities-or-reduced-mobility.html`* |
| Lost property; phone numbers | `it/informazioni/servizio-ricercaoggettismarriti.html`*; `it/informazioni/i-nostri-call-center.html`* |

## Fare rules

Read 2026-12-24 on the [fare page](https://www.trenitalia.com/en/html/trenitalia/Info_Tariffe_en_LeFrecce.html) and [refund option](https://www.trenitalia.com/en/offers/ticket-refund.html). The command prints them with dates. "2 days before" = until 24:00 that day.

- **Base:** change any number of times, paying any higher Base price. Money back minus 20%. Both until departure.
- **Economy** (sold until 2 days before): change by paying up to the new train's Base price, no money back.
- **Super Economy** (6 days before), **FrecciaDAYS** (rules: 21 days before; still sold 14 days before), INSIEME, FRIENDS, ME&YOU: no change, no money back.
- **A/R IN GIORNATA** (return the same day, 10 days before): only another time that day, once. No money back.
- **FrecciaFAMILY** (10 or 15 days before, pages differ): one change, money back minus 20%. **BIMBI GRATIS** (Intercity, 2 days before): similar.
- **Ordinaria** (regional): other day, or money back if bought online, until 23:59 the day before.
- **tiRimborso,** an extra when buying (3 €, Economy 1 €; ticket over 10 €): cancel until 2 days before, minus 10%. A 12-month voucher for FrecciaDAYS and FrecciaYOUNG/SENIOR, otherwise money. Not said if 3 € is per person.

## Traps

- **Don't click a train just to look:** it then counts in the total at the top.
- **An unclear station name is replaced silently:** "Verona" becomes Verona airport, "Firenze" a bus stop. The command says so.
- **A wrong date form: empty page.**
- **"Starting from" is the cheapest fare anyone can buy.** With changes: all tickets together, each with its own rules.
- **YOUNG (under 30) and SENIOR (60+) fares need a card:** [CartaFreccia](https://www.trenitalia.com/en/cartafreccia/programme.html), free to join, on Frecce (SENIOR: 10 or 11 days before, pages differ); [X-GO](https://www.trenitalia.com/en/x-go.html) on Intercity. INSIEME and FRIENDS: 3 to 5 people. ME&YOU: 2. FAMILY and BIMBI GRATIS: with a child up to 14.
- **"Not on sale"** doesn't mean the train won't run.

## Not mapped yet

Weekend return fare, seat choice, groups of 10 or more, passes, live train status. Italo trains are not on this site.
