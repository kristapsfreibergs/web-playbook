# Next departures, nearest stop, where is my bus

saraksti.lv · 2 commands: run, close · tell the user about the unclear rules first · checked 2026-12-25, 3 jobs, small fixes after them · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **One question, one run** (under a second): `run saraksti.lv/next-departures new "https://saraksti.lv/" "Q = {stop: 'Alfa', line: 'tram 1'}"`
  - `stop`: Latvian stop name (accents not needed) or stop number. All platforms of that name are read and told apart by street and direction
  - or `from`, the **nearest stops** on foot: street with house number (`'Kaļķu iela 7'`), `'56.95;24.11'`, or a stop. A sight that isn't found: use its coordinates. Only departures the user can still reach are shown, with "leave by"
  - `towards: 'Rīgas lidosta'`: only lines that go there without a change, with arrival time. Any stop on the way or a terminus works. Know where the user is going? Always add it
  - `line: 'bus 22'` (also `'tram 1'`, `'trolleybus 4'`, `'N22'`): that line only, and **where its vehicles are now**. `vehicles: true`: all of them
  - `minutes: 60`, `count: 5` (per line), `walk: 1200` (metres, normally 800), `lowFloor: true`
  - `at: '18:00'`, `day: '2026-12-28'`: another time, timetable only
- **LIVE** = the trip is under way, the vehicle is on the map. **PLANNED** = timetable: not started yet or no vehicle reported. Keep this difference in your answer; never call a planned time live
- **"home", "work":** take the address from `~/.web-playbook/saraksti.lv.md` or the user. It is looked up inside the page and not sent anywhere. Never put it into the page's address bar or its planner form: those send it on
- **"to the depot"** = a run in, late in the evening or after the rush hour: usable per the site's planner, not shown on its stop board. Say so
- **"STOP"** says what fits instead. **"NOTHING MORE TODAY"** gives the last one and the first one next
- **Asked again later?** Run once more with `TAB -` instead of `new "https..."`. Never repeat it by itself
- **Enough:** one run has read all platforms, live times, the map and today's timetable, holidays included, and prints the ticket. No plan-trip and no trip-news for a direct ride unless the user asks. Don't open the stop page or the map to confirm: "next stop" and "heading" tell the side of the road. Change needed? Task plan-trip
- **Tell the user:** line and direction, time and minutes, LIVE or planned, which platform (street, direction), walking time as an estimate, last one today if late, and the time you looked

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [next-departures-1.js](next-departures-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/saraksti.lv/tasks/next-departures-1.js > ~/.cdp/rsdep1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rsdep1.js)"`. `Q` as in the `run` line
