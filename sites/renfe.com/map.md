# renfe.com

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows agents on `www.renfe.com`, but closes the old shop `venta.renfe.com` to every robot: never open it. The new shop `venta.rsv.renfe.com`, which the search uses, has no robots.txt, so whether robots are welcome is unclear: tell the user first. The [terms](https://www.renfe.com/es/es/ayuda/informacion-legal-viajeros/nuestra-web) say nothing about automated use; they forbid overloading the site, reusing its content and linking to it without written permission. One search at a time.

Spanish trains (AVE, low-cost Avlo, Intercity, Avant, regional). **Never buy or type passenger details:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find trains, fares and the cheapest day, from 25 January 2027 | only looks | [tasks/find-trains.md](tasks/find-trains.md) |
| Travel before 25 January 2027 | the user | renfe.com: the new shop doesn't have those days |
| Change or cancel a ticket | the user | "Gestiona tu billete" on renfe.com |
| Buy | **costs money** | the user, from the results |

## Good to know

Renfe's rules from 25 January 2027, read 2026-12-24.

- **Sources:** [changes](https://www.renfe.com/es/en/ayuda/change-ticket), [refunds](https://www.renfe.com/es/en/ayuda/cancel-ticket), [everything](https://www.renfe.com/es/en/regulations). Flex: 10 € on the help page, once 5 € in the shop, which counts; not said if per person.
- **Children:** 4 to 13 pay 40% less, on Avlo 5 € (two per adult). Under 4 free on a lap, one per adult.
- **Luggage:** 3 pieces, 25 kg together, biggest 85x55x35 cm.
- **Seat choice:** extra, free with Premium. **Bicycle:** in a case; over 180 cm (sides added) extra.
- **Pets:** to 10 kg in a carrier, extra (Avlo 10 €). Dogs to 40 kg: only some trains.
- **Missed train:** Elige pays 30% of a new ticket, Premium 0, at the station within 30 minutes. Básico, Avlo: ticket lost.
- **Late:** from 60 minutes 50% back, over 90 100%, unless the shop's notice excludes it. Bus instead of train: 15% back (Confort 30%, Premium 50%).
- **Cercanías** (local trains): free with an AVE or Intercity ticket, 4 hours before and after.

## Traps

- **Madrid has two big stations,** Puerta de Atocha and Chamartín: always say which.
- **From 4 people the cheapest price is a group fare:** no changes.
- **`look` shows wrong times.** The command gives Spanish time.
- **`text` doesn't show the trains.**
- **Prices per day:** one person, rounded, any hour.
- "Tren completo" = sold out.
- **A discount card without its number:** full price, no warning.
- **Never click a fare** ("Seleccionar tarifa"): that starts buying.

## Not mapped yet

Prices of extras; Cercanías; live delays. Ouigo and Iryo (other companies) aren't here.
