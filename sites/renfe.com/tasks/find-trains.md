# Find trains and prices

renfe.com · 2 commands: run, close · checked 2026-12-24, 2 jobs, last fixes only checked offline · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Travel before 25 January 2027?** Stop: the new shop doesn't have those days, and the old one is closed to agents. The user looks on renfe.com.
- **The address:** `https://venta.rsv.renfe.com/coext/search`. The cookie window isn't in the way.
- **Search and read, there and back in one go:** `run renfe.com/find-trains new "ADDRESS" "Q = {from: 'Madrid', to: 'Sevilla', day: '2027-02-10', after: '08:00', arriveBy: '14:00', back: '2027-02-12', backAfter: '17:00', people: 2}"`. About 12 seconds each way. Only `from`, `to`, `day` are needed:
  - `people` (14 and over), `children` (4 to 13), `babies` (0 to 3, on a lap); up to 9 together
  - `after`, `before` (they leave), `arriveBy` (same day), `direct: true`, `changes: 1` (at most); for the way back `backAfter`, `backBefore`, `backArriveBy`
  - `over60: 2` or `young: 1` (aged 14 to 25) = how many of the people have or would buy the discount card: adds worked-out prices
  - `bigBags: 2` = cases over 55x35x25 cm in all: 10 € each on Avlo, counted in
  - `details: 2` = also fares of the quickest train, `0` = none; `sort: 'price'`; `max: 99` = every train
  - Spanish names. A city with several stations means all of them; one station: its code, which the command prints, such as `'51003'`
- **Flexible days?** `days: ['2027-03-05', '2027-03-12']` instead of `day`, up to 5 in order, and `back` the same way: two lists of the same length are read as pairs (weekends). Cheapest day of a month, at any hour: `day` and `calendar: true`
- **Another search:** `TAB -`, no reload. **Fares of other trains** in the open list: `run renfe.com/find-trains TAB - "Q = {fares: ['14:00', '16:00']}"`. `full: true` = Renfe's own words
- **Enough:** one search has read every train of the day, for everyone together, and compared price, time and changes; it prints the cheapest train's fares, the total, what changing and cancelling cost, and by when. Don't search again to confirm, or open rule pages for that.
  - A return search on the site gives the same sum, except Avant and regional trains: the command says how much cheaper
  - Worth ONE more search: another day, when `OTHER DAYS` is much cheaper and the user is flexible; or "NO TRAINS"
  - The result ends with `NEXT`: use it only for what the user asked
- **Fallback:** fill in the form, read `shot`.
- **Tell the user:** day, Spanish times, stations, train, changes, price for everyone and which fare, what changing or cancelling costs and until when, and the notice on the page

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/renfe.com/tasks/find-trains-1.js > ~/.cdp/rn1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rn1.js)"`. `Q` as in the `run` line
