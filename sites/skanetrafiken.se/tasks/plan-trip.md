# Plan a trip

skanetrafiken.se · 2 commands: run, close · checked 2026-12-24, 2 jobs, 1 of them with the present command, last lines not tested · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read, both ways at once:** `run skanetrafiken.se/plan-trip new https://www.skanetrafiken.se/ "Q = {from: 'Lund C', to: 'Ystad station', day: '2027-01-15', arriveBy: '10:30', back: '2027-01-15', backAfter: '16:00'}"`. Takes 10 to 40 s. Leave the cookie window: it works behind it. All times are Swedish
  - `after`, `before` = leave from, by; `arriveBy`, `arriveFrom` = be there by, not before; `last: true` = the last trips of that night. For the way back: `backAfter`, `backBefore`, `backArriveBy`, `backArriveFrom`, `backLast` (`backAfter: '18:00', backLast: true` = all evening trips and the last one). An hour past midnight belongs to the evening before
  - `people: 2` (adults 20 to 69), `children: [4, 9, 17]` (ages up to 19), `seniors: 1` (70+), `students: 1`: for the ticket lines
  - `direct: true`, `changes: 1` (at most): the site then prefers few changes. `minChange: 10` = minutes for every change; if few trips fit, it puts longer changes together itself
  - `slow: true` = slow walker, `walk: 500` or `1000` (metres for one walk, else 2000), `nearby: false` = only the very stops asked
  - `without: 'bus, tram'` (also `train`, `metro`, `ferry`, `citybus`, `regionalbus`), `sort: 'duration'`, `'changes'`, `'latest'`, `show: 12` = longer list (else 6), `works: false`, `fares: false` = leave those parts out
- **Few changes, calm changes or a slow walker wanted?** Put `changes`, `minChange`, `slow` into the FIRST search
- **Another search, or after "NOT SEARCHED YET":** `TAB` and `-` instead of `new` and the address
- **Places:** towns work (`Lund`, `Copenhagen Airport`), also stops, sights and `Storgatan 12, Löderup`. Villages have several stops: the command lists them. A line `CHECK` = it chose for you
- **Enough:** one run reads all trips in the hours asked, both ways, with changes, platforms, notices, the trip just too late, the track works on those days, who pays what and which ticket covers both ways. Don't open the works, ticket or discount pages, and don't search again to confirm. ONE more is worth it only for a line under `NEXT` that fits a wish of the user, or if it says `NOT ALL HOURS READ`
- **"NO TRIPS SHOWN"** isn't "no buses": try another hour or stop, and say so
- **Tell the user:** day, times, lines, where to change and the minutes for it, walking, works and notices, what must be booked by phone, the ticket with its discount and condition, that the exact price shows in the app, and to look again a day before

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/skanetrafiken.se/tasks/plan-trip-1.js > ~/.cdp/skanetrip1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/skanetrip1.js)"`. `Q` as in the `run` line
