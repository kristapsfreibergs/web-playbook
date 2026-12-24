# Find trains and prices

sj.se · 2 commands: run, close · ask the user about the terms first · checked 2026-12-24, 2 jobs, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address,** FROM/TO/DAY: `https://www.sj.se/en/search-journey/choose-journey/Stockholm%20Central/Göteborg%20Central/2027-01-20`
  - Names: `Stockholm Central`, `Göteborg Central`, `Malmö Central`, `Lund Central`, `Linköping Central`, `Uppsala Central`, `Luleå Central`, `Kiruna station`, `Oslo S`. Others: the command prints the right names
- **Search and read:** `run sj.se/find-trains new "ADDRESS" "Q = {who: ['adult', 'child 10'], after: '07:00', arriveBy: '15:00', details: 2}"`. All optional:
  - `who`: `'adult'`, `'child 10'` (up to 25), `'student 27'` (card), `'senior 70'` (from 65). Student up to 25: same price as `child` on SJ, less on Mälartåg and Öresundståg. `pet: true` = with a pet
  - `after`, `before` (they leave), `arriveBy`, `direct: true`, `changes: 1` (at most), `noBus: true`, `sort: 'price'` or `'duration'`
  - **`ticket: 'refundable'` or `'rebookable'`:** opens trains until the cheapest such ticket is proven. Use it from the first search if the user may have to change or cancel
  - `cls: '1'`, `'2'`, `'calm'`, night trains `'couchette'`, `'sleeper'` or `'bed'` (both): the cheapest in that class, private ones too. Shared beds: `compartment: 'women'` or `'men'`
  - `details: 2` = classes, ticket types and stations of 2 trips: the cheapest and the quickest.
  - `days: ['2027-01-20', '2027-01-21']`: at most 3 days in one go, about a week around the address
- **More from the same page:** `run sj.se/find-trains TAB - "Q = {dep: ['07:21', '08:18-11:33']}"` = everything about these trips; or other options. The travellers stay set
- **Way back:** a new search in the same TAB, names swapped, with `who`. Add both prices
- **Enough:** one search shows all trips of the day on sj.se, the list price for everyone and near misses. `ticket` compares every trip that fits and says if it is proven.
  - ONE more search is worth it only for another day, a trip outside the wished times, or what `NEXT` at the end names and the user asked for
  - Don't search again to confirm, and don't open the rule pages: the rules stand in the result
  - `NOT READ` or `NOT LOADED`: once more with `TAB -`
- **Tell the user:** the cheapest trip that fits first, then a faster or better one; day, times, changes, buses, the total for everyone, class and ticket type, what can be changed or refunded, and that prices can change until they buy

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/sj.se/tasks/find-trains-1.js > ~/.cdp/sjse1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/sjse1.js)"`. `Q` as in the `run` line
