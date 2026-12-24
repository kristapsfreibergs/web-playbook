# Plan a trip

rejseplanen.dk · 2 commands: run, close · checked 2026-12-24, 3 jobs, 1 of them with the present command, last text fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.rejseplan.dk/web/explore/tp/overview?start=A%3D1@O%3DEsbjerg St.@&dest=A%3D1@O%3DAalborg St.@&date=20.01.2027&time=08:00&timeSel=depart`
  - `timeSel=arrive` = be there by that time. Always give day and time
  - Danish names: `Aarhus H`, `Odense St.`, `København H`, `CPH Lufthavn` (Copenhagen Airport), `Billund Lufthavn`. A street address: `A%3D2` instead of `A%3D1`
- **Search and read:** `run rejseplanen.dk/plan-trip new "ADDRESS" "Q = {}"`. It lists the trips and opens the best one: platforms, changes, notices. All optional:
  - `after: '09:00'`, `before: '13:00'` (they leave), `arriveBy: '15:00'`: also decide how much is loaded. Without them: only the trips around the time
  - `direct: true`, `changes: 1` (at most), `minChange: 10` (extra minutes at each change; the normal list can leave out trips with longer changes), `bike: true`, `without: 'bus, flex'` (also `metro`, `ferry`, `InterCity`): the site's own filters
  - `sort: 'duration'`, `'changes'` or `'latest'`: which trip counts as best. `details: 2` = open the 2 best, `0` = none
- **More from the same page,** without a new search: `run rejseplanen.dk/plan-trip TAB - "Q = {trip: '08:01, 08:31'}"` (times they leave)
- **Way back:** a new address with the names swapped, `TAB` instead of `new`
- **No short changes wanted** (luggage, children, slow walker)? `minChange: 10` from the first search, with `details: 3`
- **Enough:** one search with `before` or `arriveBy` reads every trip the site shows in those hours, and names the fastest, the one with fewest changes and the last one. The name the site used, platforms and notices are in the result. Don't search again to confirm.
- **Price wanted?** The last lines hold the ready command for [check-fare.md](check-fare.md) (first `site rejseplanen.dk check-fare`)
- **Tell the user:** times, travel time, lines, where to change and the minutes for it, notices, what must be booked, and that times are planned

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/rejseplanen.dk/tasks/plan-trip-1.js > ~/.cdp/rejseplan1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rejseplan1.js)"`. `Q` as in the `run` line
