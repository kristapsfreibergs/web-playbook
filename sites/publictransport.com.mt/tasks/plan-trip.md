# Plan a trip from A to B

publictransport.com.mt · 3 commands: run, detours, close · checked 2026-12-24, 1 job · **ask the user about the terms first:** [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address,** with coordinates, day and time in Malta: `https://www.publictransport.com.mt/journey-planner/?departureCoords=35.8497,14.4954&destinationCoords=35.90843,14.50512&departure=Airport&destination=Sliema&date=2027-01-02&time=14:00`
  - Airport 35.8497,14.4954 · Valletta bus station 35.89499,14.50841 · Sliema Ferries 35.90843,14.50512 · St Julian's 35.91921,14.49180 · Buġibba 35.95447,14.41964 · Mdina 35.88473,14.40344 · Mosta 35.90977,14.42594 · Ċirkewwa ferry 35.98795,14.32864 · Golden Bay 35.93387,14.34446 · Għadira Bay 35.96945,14.35064 · Marsaxlokk 35.84109,14.54528 · Marsaskala 35.86282,14.56971 · Birgu 35.88945,14.51980 · Dingli Cliffs 35.85214,14.38537 · Blue Grotto 35.82161,14.45656 · Ħaġar Qim 35.82685,14.44310 · Popeye Village 35.96094,14.34115 · Mater Dei Hospital 35.90179,14.47639 · University (Msida) 35.90241,14.48358
  - Gozo: Mġarr ferry 36.02422,14.29883 · Victoria 36.04323,14.24128 · Ramla Bay 36.06146,14.28411 · Xlendi 36.03072,14.21773 · Dwejra 36.04691,14.19091
  - **Another place?** Leave its coordinates out: the command looks the place up and prints the finished address. Check that it is the right place
- **Search and read:** `run publictransport.com.mt/plan-trip new "ADDRESS" "Q = {arriveBy: '12:00', people: 2}"`. All optional: `after`, `before` (they leave), `arriveBy`, `direct: true`, `changes: 1` (at most), `sort: 'duration'` (or `'price'`, `'changes'`, `'leave'`), `people`, `routes: ['41']` (only these)
  - **Be there by a time?** The site can't search that. Put `time` about 90 minutes before (across the island 2 hours), but not before the user wants to leave
- **More from the same page:** `run publictransport.com.mt/plan-trip TAB - "Q = {direct: true}"`
- **Enough:** one search gives times, stops, changes, waiting and fares, but only of 3 to 9 trips: the result says between which times they leave. The site's order isn't the best one; the command has compared them.
  - **It hides direct buses** (seen: 202, Sliema - St Julian's - Mosta - Mdina - Rabat). Fewest changes wanted? Follow that line under `NEXT`
  - One more search is worth it only to leave later, or when there are only TD buses and the user wants it cheaper. Buses mostly come in a steady rhythm: don't search a third time
  - The result ends with `NEXT`: ready commands, each with the wish it serves. Run those the user asked for, then stop. The fares and rules are in the map: don't open those pages
- **Tell the user:** when to leave, stop name and number, route, changes and minutes for them, arrival, walking, fare, detours that day, the next bus as a backup. Say these are planned times, buses can be late

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js), [plan-trip-2.js](plan-trip-2.js), [plan-trip-3.js](plan-trip-3.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/publictransport.com.mt/tasks/plan-trip-1.js > ~/.cdp/mtbus1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/publictransport.com.mt/tasks/plan-trip-2.js > ~/.cdp/mtbus2.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/publictransport.com.mt/tasks/plan-trip-3.js > ~/.cdp/mtbus3.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/mtbus1.js)"`, for `#2` with `mtbus2.js` and so on. `Q` as in the `run` line
