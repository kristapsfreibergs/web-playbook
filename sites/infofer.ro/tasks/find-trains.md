# Find trains and prices

infofer.ro · 2 commands: run, close · checked 2026-12-24, 2 jobs, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://mersultrenurilor.infofer.ro/en-GB/Train-itineraries/Bucuresti-Nord/Cluj-Napoca?DepartureDate=16.01.2027`
  - Date `DD.MM.YYYY`, at most 29 days ahead
  - Romanian names, no accents, hyphens for spaces: `Bucuresti-Nord` (Bucharest), `Aeroport-Henri-Coanda` (its airport), `Timisoara-Nord`, `Brasov`, `Iasi`. A wrong name is answered with similar ones
  - **Changes allowed, or not sure there is a direct train?** Add `&ConnectionsTypeId=2` right away: the extended search, with all direct trains too. The normal one leaves out good trips with changes
- **Search, read and price:** `run infofer.ro/find-trains new "ADDRESS" "Q = {after: '08:00', arriveBy: '18:00', price: true, people: 2}"`. All optional:
  - `after`, `before` (they leave), `arriveBy` (next day: `'13:00+1'`), `direct: true`, `changes: 1` (at most), `minChange: 20` (minutes), `sort: 'price'` or `'duration'`, `max: 99`, `stops: true` (names)
  - `need: 'Bikes'` or `'1st class'` (in every train); `'couchette'`, `'sleeper'`, `'Restaurant'` (in one of them)
  - `seat: ['2nd class', '1st class']` compares classes in one go; also `4 beds couchette`, `6 beds couchette`, `2 beds sleeper`, `Single sleeper`, `2nd class (reserved` (where a reservation is optional)
  - `who`: `Child`, `Pupil`, `Student`, `Pensioner`, `Adult with TrenPlus card`. One kind of person per run
- **More from the same page,** without a new search: `run infofer.ro/find-trains TAB - "Q = {price: ['1641', '10517+1831'], who: 'Student'}"` (train numbers), or other options
- **Way back or another day:** names swapped, `TAB` instead of `new`, at least 15 seconds after the last search (the result says when)
- **Enough:** one search per direction and day covers all companies, the whole day, and the price of each kind of train.
  - Direct trains only: nothing is left out, don't search again
  - Cheapest wanted, and the cheapest trip has a change: worth 2 more searches (seen: 79 instead of 107 lei; another time nothing cheaper). `NEXT` has the ready commands, half 2 adds up
  - Not asked for what `NEXT` offers? Stop there
- **Tell the user:** day, times, travel time, changes with minutes, company, any bus or delay, price for all and how many tickets, that it's today's price, and where to buy

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/infofer.ro/tasks/find-trains-1.js > ~/.cdp/infofer1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/infofer1.js)"`. `Q` as in the `run` line
