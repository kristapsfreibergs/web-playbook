# Plan a trip

mobiliteit.lu · 2 commands: run, close · checked 2026-12-24, 1 job with the present command, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://cdt.hafas.de/nextgen/explore/tp/overview?start=A%3D1@O%3DEttelbruck, Gare@&dest=A%3D1@O%3DLuxembourg, Gare Centrale@&date=13.01.2027&time=08:00&timeSel=depart&language=en`
  - `timeSel=arrive` = be there by that time. Always give day and time
  - Stops are "Town, Stop": `Esch-sur-Alzette, Gare`, `Luxembourg, Gare Centrale`, `Findel - Luxembourg Airport`, `Trier, Hauptbahnhof`. With only the town, the site picks some stop there. In Luxembourg City a stop often begins with the district: `Kirchberg, Avalon`
  - Street address: `A%3D2` instead of `A%3D1`, `Esch-sur-Alzette, Rue de l'Alzette 50`. A sight, a museum, the baths: `A%3D4`
- **Search and read:** `run mobiliteit.lu/plan-trip new "ADDRESS" "Q = {}"`. It lists the trips and opens the best one: platforms, changes, walks, notices, ticket. All optional:
  - `after: '09:00'`, `before: '13:00'` (they leave), `arriveBy: '15:00'`: also decide how much is loaded. `before: '04:00'` = the night after
  - `direct: true`, `changes: 1` (at most), `longer: true` (more time at changes), `without: 'trains'` (also `buses`, `trams`): the site's own filters
  - `sort: 'duration'`, `'changes'` or `'latest'`: which trip counts as best. `details: 2` = open the 2 best, `0` = none. `people: 2` for the ticket sum
- **More from the same page,** without a new search: `run mobiliteit.lu/plan-trip TAB - "Q = {trip: '08:01, 08:31'}"` (times they leave)
- **Slow walker, luggage, children?** `longer: true, details: 2` from the first search; the trips with fewest changes are then opened
- **Enough:** one search with `before` or `arriveBy` reads every trip the site shows in those hours, names the fastest, the one with fewest changes, the last one and the first that is too late, and says which ticket is needed. Don't search again to confirm. One more look is worth it only for what `NEXT` lists at the end:
  - a bus or tram you recommend: closed stops, which the planner can still show
  - over the border by train: the cheaper bus, which the list can hide
- **Tell the user:** times, lines, where to change, from which platform, the minutes to spare and what comes next if it is missed ("alternatives every 60 min"), notices, the ticket, and that times are planned

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/mobiliteit.lu/tasks/plan-trip-1.js > ~/.cdp/mobiliteit1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/mobiliteit1.js)"`. `Q` as in the `run` line
