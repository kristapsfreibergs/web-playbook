# Find flights

kiwi.com · 2 commands: run, close · checked 2026-12-24, 1 job, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Ask, if it isn't clear:** dates (exact or flexible), how many people and ages, which bags, separate tickets (self-transfer) fine or not
- **The search address** holds everything; leave the form and the cookie window:
  `https://www.kiwi.com/en/search/results/riga-latvia/barcelona-spain/2027-05-10/2027-05-17?sortBy=price&adults=2&bags=1.1_1.0-`
  - Places: `city-country` in English, such as `london-united-kingdom`
  - Dates: `2027-05-10`, or a range `2027-05-01_2027-05-31`. The way back: a date, a range, a number of nights `3-5`, or `no-return`
  - People: `adults=2&children=1` (2 to 17 years) `&infants=1`
  - Bags: `CABIN.CHECKED` for each person, adults joined by `_`, then `-`, then the children. `1.1_1.0-0.0` = first adult a cabin and a checked bag, second a cabin bag, child only a small bag
  - Hours, whole ones: `times=6-14-0-22` = leaves 06:00 to 14:00, lands 00:00 to 22:00. The way back after `_`: `times=6-14-0-22_12-24-0-24`
  - Stops: `stopNumber=0~true` direct, `1~true` at most one, `2~false` at most two, none at night
  - No change of airport: `allowDifferentStationConnection=false`. Same airport for the way back: `returnFromDifferentAirport=false&returnToDifferentAirport=false`
  - No separate tickets, no tricks: `enableSelfTransfer=false&enableThrowAwayTicketing=false&enableTrueHiddenCity=false`
  - Order: `sortBy=price`, `duration` or `quality`
- **Search and read:** `run kiwi.com/find-flights new "ADDRESS" "Q = {after: '08:00', arriveBy: '20:00', backAfter: '12:00'}"`. 15 to 30 seconds. All optional:
  - `after`, `before` (leave), `arriveBy` (lands the same day), and `backAfter`, `backBefore`, `backArriveBy` for the way back: exact minutes. Put the hours in the address too, or cheap trips at other hours fill the list
  - `details: 4` = how many trips it opens for each flight and the waits, the useful and the cheapest first; `show: 6`, `more: 2` (how often to load more)
- **More from the same page,** without a new search: `run kiwi.com/find-flights TAB - "Q = {trip: '4, 6'}"` opens numbers 4 and 6
- **Enough:** one search answers price for everyone with the bags in the address, times, stops, waits, separate tickets and airport changes. It waits for the final prices and reads about the 30 cheapest. Don't search again to confirm, don't click cards.
  - One more search is worth it only for a wish under `NEXT` that the list doesn't answer. "None among those read" isn't "none": run that line if the user wants it
  - Days can move: put the range in the FIRST address; one search compares them all. "OTHER DATES" was up to 25% off
- **Tell the user:** price for everyone, bags included, local times, stops, self-transfer, airport change, nights on the way, arrival the next day, when you looked, and the address of the search. Without self-transfer, name the airline: the user can compare its own price (Kiwi.com adds a fee)

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-flights-1.js](find-flights-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/kiwi.com/tasks/find-flights-1.js > ~/.cdp/kiwi1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/kiwi1.js)"`. `Q` as in the `run` line
