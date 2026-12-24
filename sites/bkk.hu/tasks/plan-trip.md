# Plan a trip, with ticket prices

bkk.hu · 2 commands: run, close (+1 for works or other tickets) · checked 2026-12-24, 4 jobs: 2 with nearly the present command, 2 with the older one · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read:** `run bkk.hu/plan-trip new https://go.bkk.hu/ "Q = {from: 'Keleti pályaudvar', to: 'Memento Park', day: '2027-01-16', arriveBy: '10:00', people: 2}"`. About 10 seconds: up to 4 trips with every line, stop, walk, wait and ticket price
  - `arriveBy` = be there by then; `after: '10:00'` = leave from then. `people` = those who pay
  - Optional: `sort: 'changes'` (fewest) or `'walk'` (least walking), `lowfloor: true` (wheelchair, pram), `direct: true`, `changes: 1` (at most), `all: true` (details of the weaker trips too)
  - Places: stop names work at once; sights in English or Hungarian, or an address. Airport: `Liszt Ferenc Airport 2`. Zoo: `Állatkert`
  - "WHICH PLACE" or "CHECK": add `toPick: 3` (or `fromPick`) with the number of the right one
  - From or to a building, such as a concert hall? Search for it, not the stop, or the walk is left out
- **Next trip, way back:** the same with `TAB -` instead of `new https://go.bkk.hu/`, 3 seconds later. The metro lines together need one single ticket; that way may show only between metro stations
- **Enough:** one search for each trip. It has compared the trips the site offers (at most 4), named the best for each wish, marked those too late, and worked out the tickets by the rules in the [map](../map.md). Don't open price or rule pages to confirm. One more search pays only for a wish named under "NEXT", or for another time: "same way later" gives just the next departure of that same way
- **Works, diversions, lifts out of order:** the ready command under "NEXT" reads BKK's list for these lines and this day
- **Other tickets, or prices read today:** `run bkk.hu/plan-trip#2 new https://bkk.hu/en/tickets-and-passes/prices/ "Q = {}"`. `find: 'pupil|suburban'` adds rarer ones
- **Tell the user:** when to leave, each line with its direction and stop, changes, walking, arrival, any NOTICE, which ticket to buy, and that times are planned times

How to read it:
- "tram 4 or 6": both go that stretch, take whichever comes first
- No "low-floor": not promised
- "TIGHT": under 2 minutes to wait, or the ticket nearly runs out
- Compare the 24-hour travelcard with the sum of that day's trips

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js), [plan-trip-2.js](plan-trip-2.js), [plan-trip-3.js](plan-trip-3.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/bkk.hu/tasks/plan-trip-1.js > ~/.cdp/bkk1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/bkk.hu/tasks/plan-trip-2.js > ~/.cdp/bkk2.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/bkk.hu/tasks/plan-trip-3.js > ~/.cdp/bkk3.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/bkk1.js)"`, for `#2` with `bkk2.js` and so on. `Q` as in the `run` line
