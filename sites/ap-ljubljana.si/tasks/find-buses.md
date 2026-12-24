# Find buses and prices

ap-ljubljana.si · 2 commands: run, close · checked 2026-12-24, 2 jobs with this command, newest lines not tested · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read, also the way back:** `run ap-ljubljana.si/find-buses new "https://www.ap-ljubljana.si/vozni-red" "Q = {from: 'Ljubljana', to: 'Piran', day: '2027-01-15', after: '08:00', people: 2, children: [8, 3], back: '2027-01-17', backAfter: '15:00'}"`. Takes up to 30 s. Needed: `from`, `to`, `day`:
  - `after`, `before` (they leave), `arriveBy`, `arriveFrom` (not there before); for the way back `backAfter`, `backBefore`, `backArriveBy`
  - `people` = adults who pay, `children` = ages. Leave out holders of the free card (map)
  - No direct bus fits? It looks by itself for one change in Ljubljana. `via: 'Celje'` = change there instead, next to the direct buses. `change: 20` = shortest change in minutes (else 10), `maxWait: 60` = longest (else 120). `direct: true` = never a change
  - `details: '08:10'` (way back `backDetails`) = stops of that direct bus and, if known, the exact place of the last one
  - `max: 40` = longer lists (else 12), `price: false` = times only
  - Names in Slovenian or English. `WHICH STOP` lists the names that work
- **Other wishes, same tab:** `TAB` and `-` instead of `new` and the address
- **Enough:** one search reads all buses of that very day (holidays too), both ways, with platforms, changes, prices, the sum for everyone, the cheaper day, three-day or weekend ticket, traffic notices and the money-back rule. Don't open the ticket, news or rule pages. ONE more is worth it only for:
  - other days, if the user is open: weekends can cost much less
  - the exact stop abroad, with `details`
  - another place to change than Ljubljana
- The result ends with `NEXT`: ready commands, each with the wish it serves. None fits? Stop
- **Prices** include the station's fee (0.60 € per IJPP ticket, also for a free child under 6). Cheapest wanted? The company's own site can be cheaper (Nomago, Arriva): say so, or look there if its rules allow
- **Buying:** in Ljubljana the driver sells no tickets: desk or online, before getting on. At stops without a ticket desk the driver must sell one
- **Tell the user:** day, times, platform, company, change and minutes for it, price for everyone, the cheaper ticket with its condition and where it is sold, where the Ljubljana station is now (map), and the link to buy

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-buses-1.js](find-buses-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ap-ljubljana.si/tasks/find-buses-1.js > ~/.cdp/apljubljana1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/apljubljana1.js)"`. `Q` as in the `run` line
