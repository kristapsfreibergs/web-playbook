# Find connections and prices

idos.cz · 2 commands: run, close · checked 2026-12-24, 1 job, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://idos.cz/en/vlakyautobusy/spojeni/vysledky/?f=Praha&t=Brno&date=15.01.2027&time=09:00`
  - `f` from, `t` to (Czech names, no accents needed), date only as DD.MM.YYYY. Starts at `time`
  - `&arr=true` = `time` is the latest arrival, read backwards: to leave as late as possible. It can show other trips than a search by departure
  - `&direct=true` = only direct ones
  - `&af=true&mint=10` = at least 10 minutes for each change, but the walk counts in: still look for `SHORT`
  - Only trains: `/en/vlaky/` instead of `/en/vlakyautobusy/`; only buses: `/en/autobusy/`; with trams and metro: `/en/vlakyautobusymhdvse/`; one of several villages: `Lhota; Kladno` (name; district)
- **Search and read:** `run idos.cz/find-connections new "ADDRESS" "Q = {after: '09:00', arriveBy: '15:00', details: 2}"`. All optional:
  - `after`, `before` (they leave), `arriveBy`: also decide how much is loaded (else about 9 trips). Loading stops at the next day: for the morning after, search that day
  - `details: 2` = also past delays, missed changes, traffic restrictions and fares of 2 trips: fewest changes, then quickest (with `arr=true` latest), and the cheapest; with `sort` the first 2
  - `direct: true`, `changes: 1` (at most), `sort: 'price'` (full prices first) or `'duration'`, `people: 2` (adults), `day: '2027-01-15'` (checks the address), `max: 99`
- **More from the same page,** without a new search: `run idos.cz/find-connections TAB - "Q = {trip: '9:42, 10:42'}"` (times they leave; `fares: 1` = only fares), or other options
- **Way back:** `f` and `t` swapped, `TAB` instead of `new`
- **Enough:** one search answers times, latest arrival, quickest and online prices, of all carriers on the site.
  - Trains preferred: `/en/vlaky/` from the first; the mixed list can leave out good train trips
  - Only direct wanted: `&direct=true`. Direct just preferred: the normal search; if it shows none, then `&direct=true`
  - Cheapest: all trips direct = this search is enough. With changes, two separate tickets can cost much less
  - The result ends with `NEXT`: ready commands, each with the wish it serves. Run those that fit what the user asked, then stop. None fits, or no `NEXT`: don't search again to confirm
- **Tell the user:** day, times, stations, carrier, changes and minutes for them (prefer one never missed), price and what it leaves out, a later backup, and on how many days a delay figure rests

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-connections-1.js](find-connections-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/idos.cz/tasks/find-connections-1.js > ~/.cdp/idos1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/idos1.js)"`. `Q` as in the `run` line
