# Find trains and prices

hzpp.hr · 2 commands: run, close · checked 2026-12-24, 1 job with this command, last map texts not tested · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read:** `run hzpp.hr/find-trains new "https://prodaja.hzpp.hr/" "Q = {from: 'Zagreb', to: 'Split', day: '2027-01-22', back: '2027-01-24', people: 2}"`. Don't fill in the form. Leave out `back` if one way. All optional:
  - `after: '08:00'`, `before: '12:00'` (they leave), `arriveBy: '18:00'`; for the way back `backAfter`, `backBefore`, `backArriveBy`
  - `direct: true`, `changes: 1` (at most), `sort: 'price'`, `cls: 1`, `via: 'Ogulin'`, `bikes: true`
  - Compare days: `day: ['2027-01-22', '2027-01-23']`, at most 4
  - `people` = who pays. Children before school age: leave them out. `free: 1` = travellers with a free-travel smart card (pupils, students, pensioners, over 65): counts only their seat reservations
  - `discount: 'senior'` (60 to 65), `'young'` (18 to 26), `'card25'` (EYCA), `'parttime'` (student), `'mensa'`, `'hak'`. For some only: `people: 2, people2: 1, discount2: 'senior'` = 2 at full price and 1 senior. Senior, young and part-time need a railway smart card first: no card yet, compare with the full price
  - `all: true` = also the clearly worse trips; `max: 99` = the whole list
- **Other times or filters, same day and people?** `TAB` and `-` instead of `new` and the address: no new search
- **Works and buses:** the second command. The result prints it ready, with your trains and stations. It reads the works page and keeps what touches the way
- **Enough:** one search reads all trains of the day, both ways, with changes, reservations, the true return total, the next train that is too late, and the money-back rule. Prices match the site: don't open the shop's form, the ticket pages or the tariff to confirm. ONE more is worth it only for:
  - works, if they leave within 5 weeks or ask about buses
  - other days, if the day is open
  - the way back of a one-way search, if they do come back: a return ticket usually costs 20% less
- The result ends with `NEXT`: ready commands, each with the wish it serves. None fits? Stop
- **Tell the user:** the day, times, where to change and how many minutes, price for everyone and what it leaves out, buses instead of trains, the card a discount needs, and the money-back rule if they may cancel

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js), [find-trains-2.js](find-trains-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/hzpp.hr/tasks/find-trains-1.js > ~/.cdp/hzpp1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/hzpp.hr/tasks/find-trains-2.js > ~/.cdp/hzpp2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/hzpp1.js)"`, for `#2` with `hzpp2.js`. `Q` as in the `run` line
