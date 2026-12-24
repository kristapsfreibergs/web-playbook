# Find cheap electricity hours

dashboard.elering.ee · 2 commands: run, close · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

First ask the user about the terms (see the map).

- **Search and read:** `run dashboard.elering.ee/find-cheap-hours new "https://dashboard.elering.ee/en/nps/price" "Q = {country: 'LV', day: 'tomorrow', hours: 3}"`
  - `country`: `LV`, `EE`, `LT`, `FI`, or several: `['LV', 'EE']`
  - `day`: `'today'`, `'tomorrow'` or a date; several with `days: [...]`, at most 7. **Left out:** today, tomorrow and "from now on"
  - `hours`: how long in a row, such as `3` or `[3, 6]`. Left out: 1, 3 and 6
  - `after: '22:00', before: '07:00'`: only between these hours; this pair runs into the next morning. Tonight = `day: 'today'`
  - `start: '18:00'`: what it costs to start then, for comparison
  - `kwh: 40`: what that much electricity costs in euros, used evenly
  - `details: true`: every quarter of an hour. `vat: 21`: another VAT rate
- **Second question:** `run dashboard.elering.ee/find-cheap-hours TAB - "Q = {...}"` in the same tab
- **Enough:** one run gives the price now (if today is loaded), the day's average, the cheapest and dearest hours in a row, and all hours, without and with VAT. It has compared every start at :00, :15, :30 and :45. Don't work it out again, don't open the chart, and don't look up the publication time: the 14:45 stands on Elering's price page
- **VAT:** checked 2026-12-24: Latvia 21% ("PVN elektrībai ir 21%", [grid company](https://sadalestikls.lv/lv/aktuali/lasam-elektribas-rekinu-kopa), 2026-09-05; standard rate also at [VID](https://www.vid.gov.lv/lv/pievienotas-vertibas-nodokla-likmes)). Standard rates elsewhere: Estonia 24% ([EMTA](https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax)), Lithuania 21% ([ministry](https://finmin.lrv.lt/en/competence-areas/taxation/main-taxes/value-added-tax/)), Finland 25.5% (from tax guides, not from an official page)
- **"NOT PUBLISHED YET":** say so, give today's hours, and tell the user to ask again after 14:45 Latvian time. Never guess tomorrow from today
- **Below zero:** the exchange price is negative, but margin, grid fee and their VAT remain, so electricity is rarely free
- **Fallback:** the page the command prints: a table in EUR per MWh, without VAT. Read it with `js`, `text` cuts it off
- **Tell the user:** the hours first, in Latvian time, then the price in cents per kWh with VAT, how much dearer the worst hours are, what comes on top (see the map), and "Nord Pool prices, from Elering". It helps only with a contract that follows the exchange price. Does it count by the hour? Then use "starting on the full hour"

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-cheap-hours-1.js](find-cheap-hours-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/dashboard.elering.ee/tasks/find-cheap-hours-1.js > ~/.cdp/elering1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/elering1.js)"`. `Q` as in the `run` line
