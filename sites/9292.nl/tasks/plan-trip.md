# Plan a trip

9292.nl · 2 commands: run, close · checked 2026-12-24, 2 jobs, 1 of them with the present command · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read,** at once: `run 9292.nl/plan-trip new https://9292.nl/en/planner "Q = {from: 'Utrecht Centraal', to: 'Mauritshuis, Den Haag', day: '2027-01-20', after: '09:00'}"`. Leave the cookie window
  - Places: station, stop, sight, postcode, or street and number, best with ", town". For a train station write just the town (`Zwolle`), as "Station Zwolle" gives the bus station. "Eindhoven Airport" is the bus stop; the terminal is `Airport Eindhoven #eindhoven/airport-eindhoven`
  - `after: '09:00'` = leave from then; `arriveBy: '11:30'` = be there by then, best is the latest to leave; `before: '12:00'` = leave by then. Two of them together = every trip in between
  - `minChange: 5` = more minutes for each change (1, 2, 5, 10 or 15); `noBooking: true` = no stop taxis; `noSupplement: true`; `without: ['Bus']` (Bus, Train, Tram, Metro, Ferry); `accessible: true`; `lessWalking: true` = stops nearby, can take longer
  - `changes: 1` (at most), `direct: true`, `sort: 'duration'`, `'changes'` or `'price'`: choose among the trips found
  - `people: 2` (adults), `details: 3` = how many of the best trips to open (2 if left out), `fares: true` = also with discount and 1st class
- **More from the same page,** without a new search: `run 9292.nl/plan-trip TAB - "Q = {trip: '10:42, 11:12'}"` (times they leave)
- **Another search, the way back, or after "STOPPED":** the first command again, with `TAB` instead of `new`
- **Last trip of the night:** `after` from 19:00 on also shows the last trip before 03:00
- **Easy changes, or no booking, wanted?** Put `minChange: 5` or `noBooking: true` into the FIRST search
- **Enough:** one search answers all of this, also which trip is just too late. Check the "from" and "to" lines, then don't search again to confirm. The last lines say when ONE more search pays, with the command:
  - Cheapest wanted: trains mostly cost the same, buses can be cheaper and slower. Compare once with `without: ['Train']`
- **Tell the user:** day, times, lines, tracks, changes and walking, the price and what it leaves out, what must be booked, the notices in plain words, and that times can change: look again on the day. Going to a museum or other sight? 9292 doesn't know if it is open: look at its own site too

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/9292.nl/tasks/plan-trip-1.js > ~/.cdp/ovnl1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ovnl1.js)"`. `Q` as in the `run` line
