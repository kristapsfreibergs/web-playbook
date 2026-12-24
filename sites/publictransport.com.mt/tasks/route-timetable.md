# Timetable of one route

publictransport.com.mt · 2 commands: run, close · checked 2026-12-24 · **ask the user about the terms first:** [map](../map.md) · no `run` command in your script? Go to the end first

- **The route's address:** `https://www.publictransport.com.mt/route/44/`. Night routes `N11`, Airport Direct `TD3`, express `X1A`
  - Don't know the number? All routes: `/routes-timetables-view-all-routes/`, or plan the trip
- **Read it,** both directions at once: `run publictransport.com.mt/route-timetable new "ADDRESS" "Q = {day: '2027-01-02', stop: 'Mosta'}"`
  - `day`: a date or `'Saturday'`. `stop`: the town in Maltese (`Mosta`, `Valletta`, `Ajruport`), or a stop's name or number; leave it out for the first and last stop. Optional: `after: '15:00'`, `before: '20:00'`; without them a long list shows the first and last 5
  - `from` and `to` instead of `stop`: on->off times of that ride
  - Not found? The command lists all stops, with the town in brackets
- **The day:** the page shows the coming 7 days, not a general week. A public holiday among them has its own times under that weekday, so don't use it for another week
- **After midnight** counts as the end of that day: Saturday 00:15 is in the night to Sunday
- **Detours:** `run publictransport.com.mt/route-timetable#2 TAB "https://www.publictransport.com.mt/latest-service-updates/" "Q = {day: '2027-01-02', routes: ['41', 'TD13']}"`. Leaves out notices for other days and hours
- **Enough:** one page has the whole day, both directions, first and last bus. Another stop or hour: the same page with `-` instead of the address
- **Tell the user:** stop name and number, times, last bus back, and that these are planned times

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [route-timetable-1.js](route-timetable-1.js), [route-timetable-2.js](route-timetable-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/publictransport.com.mt/tasks/route-timetable-1.js > ~/.cdp/mtroute1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/publictransport.com.mt/tasks/route-timetable-2.js > ~/.cdp/mtroute2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/mtroute1.js)"`, for `#2` with `mtroute2.js`. `Q` as in the `run` line
