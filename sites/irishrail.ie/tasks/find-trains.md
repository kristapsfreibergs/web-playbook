# Find trains and fares

irishrail.ie · 2 commands: run, close · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://irishrail.hafas.cloud/?language=en_IE&S=Dublin&Z=Cork&date=20.01.2027&Number_adults=1&start=1`
  - `S` from, `Z` to. `Dublin` = the site picks the right Dublin station (Heuston: Cork, Kerry, Limerick, Galway, Mayo, Waterford; Connolly: Belfast, Sligo, Wexford). A user near the other one: name that station, and the LUAS tram is part of the trip
  - Return trip, both ways on one page: add `&journey_mode=return&retDate=22.01.2027`
  - **Everyone in the first search:** `Number_adults=2` (from 19), `Number_children=1` (5 to 18), `Number_students=1` (19 to 25 and students, with the card: see map), `free-travel-pass-adults=1`, `seat-only-adults=1` (own seat for a child under 5). No adult: `Number_adults=0`
  - With a bike: `&bicycle-availability=on` (fares were the same. InterCity: must be booked online, some trains have only two spaces, at most 1.80 m long, 86.5 cm wide, tyres 65 mm)
- **Search and read:** `run irishrail.ie/find-trains new "ADDRESS" "Q = {after: '09:00', arriveBy: '15:00', ret: {after: '15:00'}}"`. All optional: `after`, `before` (they leave), `arriveBy`, `direct: true`, `changes: 1` (at most), `day: '2027-01-20'` (checks the address); `ret` has the same for the way back
- **Other times, same page:** `run irishrail.ie/find-trains TAB - "Q = {after: '12:00'}"`
- **Station tickets** (any time that day, return within 30 days; dearer than online): `run irishrail.ie/find-trains#2 TAB "https://www.irishrail.ie/en-ie/rail-fares-and-tickets/fares-info/dublin-cork" "Q = {from: 'Galway', to: 'Dublin Heuston'}"` (this page works for all routes except to Belfast). Only if the user wants an open way back
- **Enough:** one search reads the whole day, both ways, all four fares, changes, notices and buses, for everyone. It works out the cheapest, the last day to cancel and what is lost. Don't open trip details, fares or rule pages to confirm.
  - One more search only if a `NEXT` line fits the user's wish (another day, cheapest to Belfast) or the user has a second day or station. No `NEXT` line fits: stop
- **Tell the user:** day, times, stations, changes and minutes for them, price for everyone (both ways added), what is lost by cancelling and until when, seats left if few, any warning printed, a later train as backup

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js), [find-trains-2.js](find-trains-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/irishrail.ie/tasks/find-trains-1.js > ~/.cdp/irishrail1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/irishrail.ie/tasks/find-trains-2.js > ~/.cdp/irishrail2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/irishrail1.js)"`, for `#2` with `irishrail2.js`. `Q` as in the `run` line
