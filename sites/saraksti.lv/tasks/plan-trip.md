# Plan a trip

saraksti.lv · 2 commands: run, close · tell the user about the unclear rules first · checked 2026-12-25, 3 jobs, small fixes after them · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search, there and back in one run** (1 to 4 seconds): `run saraksti.lv/plan-trip new "https://saraksti.lv/" "Q = [{from: 'Origo', to: 'Rīgas lidosta', day: '2026-12-28', arriveBy: '10:00', people: 2}, {from: 'Rīgas lidosta', to: 'Origo', day: '2026-12-28', after: '18:00'}]"`
  - `from`, `to`: street with house number, stop name, or `'56.95;24.11'` for a sight that isn't found
  - `day`, and `after` (leave) or `arriveBy`. None of them: now, with live times for the first ride
  - `last: true`: **last ride home** by day lines and by night bus, and the first one in the morning
  - `direct: true`, `changes: 1` (at most), `lines: ['22']`, `only: ['tram']` (also `'bus'`, `'trolleybus'`)
  - `lowFloor: true`: wheelchair, pram. With a wheelchair also `change: 8`, and no `only`: trams 5, 8 and 10 have no low-floor marks. The result says what the site really promises. Who pays and how with a disability certificate: `site rigassatiksme.lv`
  - `change: 6` (minutes to change, normally 3), `walk: 500` (metres), `people: 2` (those who pay), `count: 6`
- **Does this line go there, how long, how often?** `Q = {route: 'bus 22', day: '2026-12-28'}`: stops with minutes, first and last trip
- **All times are planned.** Only "First ride, live" is live. Leaving within the hour? Give both
- **Private address:** the command finds the nearest stops inside the page and plans from stop to stop, so the address isn't sent anywhere. The site's own form would send it to another company's server: don't type it there. Walks are estimates: say so
- **"TIGHT"** = under 3 minutes to spare at the change: give the next trip too
- **Enough:** one run answers times, changes, platforms, direct lines, walking, ticket and price. Holidays are already in it. Detours: only the `NEXT` line knows them; run it when the user asks, or for a trip that matters (airport, train, appointment)
- **Tell the user:** day, leave and arrive, line with direction, platform, change, walking (estimate), "planned times", ticket, and what to do if the first one is missed

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/saraksti.lv/tasks/plan-trip-1.js > ~/.cdp/rsplan1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rsplan1.js)"`. `Q` as in the `run` line
