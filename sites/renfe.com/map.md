# renfe.com

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents on `www.renfe.com`, but closes the old shop `venta.renfe.com` to every robot: never open it. The new shop `venta.rsv.renfe.com`, which the search uses, has no robots.txt, so whether robots are welcome is unclear: tell the user first. The [terms](https://www.renfe.com/es/es/ayuda/informacion-legal-viajeros/nuestra-web) say nothing about automated use; they forbid overloading the site, reusing its content and linking to it without written permission. One search at a time.

Spanish trains (AVE, low-cost Avlo, Intercity, Avant, regional). **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains, prices, fares and the cheapest day, from 25 January 2027 | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Travel before 25 January 2027 | the user | renfe.com: the new shop doesn't have those days |
| Change or cancel a ticket | the user | "Gestiona tu billete" on renfe.com |
| Buy | **costs money** | the user continues from the results |

## Fares

For travel from 25 January 2027 ([changes](https://www.renfe.com/es/en/ayuda/change-ticket), [refunds](https://www.renfe.com/es/en/ayuda/cancel-ticket)). A cheaper new train gives nothing back.

AVE and Intercity:

- **Básico:** change 10 € each plus any price difference, at least 24 hours before departure. No refund.
- **Elige, Elige Confort:** change for the price difference only, 70% refund.
- **Flex add-on for AVE, not with Básico:** refund 100% up to 7 days before departure, then 95%. 10 € on the help page, 5 € once in the shop: the shop counts.
- **Premium:** the same refund as Flex, plus a meal and the lounge.

Avlo ([rules](https://www.renfe.com/es/en/regulations)):

- **Without Smart:** no changes, no refund. Only one hand bag and one cabin case.
- **With Smart, 10 €, only when buying:** unlimited changes for the price difference; refund 100% up to 7 days before, then 80%, without the 10 €.

Avant and regional trains: usually a refund minus 15%.

## Traps

- **`look` shows wrong times.** Its labels use this computer's time zone; the page and the command give Spanish time.
- **`text` doesn't show the trains, and the list fills in slowly.** The command handles both.
- **Prices are for everyone together,** in the cheapest fare. The prices per day are for one person, rounded, and the cheapest of the whole day: often a very early or late train.
- "Tren completo" means sold out. "Sin paradas" is nonstop, "1 transbordo" a change of trains.
- **Never click a fare** ("Seleccionar tarifa"): that starts buying.

## Not mapped yet

Discount cards, bikes and pets; whether Flex is per person or per trip; Cercanías (local trains); live delays.
