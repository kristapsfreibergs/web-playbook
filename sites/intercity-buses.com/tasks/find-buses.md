# Find buses, stops and prices

intercity-buses.com · 2 commands: run, close · checked 2026-12-24, 2 jobs with this command, newest lines not tested · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read, there and back:** `run intercity-buses.com/find-buses new "https://intercity-buses.com/en/news/" "Q = {from: 'Nicosia', to: 'Ayia Napa', day: '2027-02-05', after: '08:00', before: '12:00', people: 2, children: [9, 4], back: '2027-02-07', backAfter: '16:00'}"`. Always this address: the command reads the notices there, then the right route pages itself, one after the other, 3 seconds apart (up to 30 s). Needed: `from`, `to`, `day`. All optional:
  - `after`, `before` (leave), `arriveBy`; for the way back `back`, `backAfter`, `backBefore`, `backArriveBy`
  - `people` = adults (default 1), `children` = ages, `students` = how many
  - `getOn`, `getOff` = part of a stop's name, such as `'General Hospital'`: only buses that stop there, with rough times
  - `direct: true` = never change; `changes: true` = also trips with one change; `wait: 30` = minutes for it (default 15), `via: 'Nicosia'` = where
- **Towns:** Nicosia, Limassol, Larnaca, Paphos, Ayia Napa, Protaras, Paralimni. Few direct buses: Limassol - Ayia Napa (2 a day), Larnaca - Paphos (weekend 1), Ayia Napa - Paphos (1). There put `changes: true` into the first search
- **Other wishes, same tab:** `TAB` and `-` instead of `new` and the address
- **Enough:** one search reads the whole timetable of that very day (weekday, Saturday, Sunday, holiday), arrivals, stops, cancelled and moved buses, prices for everyone, the sales point and notices. Discounts, luggage, wheelchairs and pets: the map has every group and rule of the three rule pages (luggage is a picture, so `text` finds nothing). Don't open route, rule or news pages to confirm. ONE more is worth it only for another wish under `NEXT`, such as a notice that touches your day and stops
- `NEXT` at the end: ready commands, each with its wish. None fits? Stop
- **Times:** planned, from the site's own data. `~` = worked out for a stop on the way: be there 10 minutes early. Between two buses the company promises nothing: if it matters, take the bus before
- **Tell the user:** day and kind of timetable, times, where to get on and off, arrival, price for everyone in cash, the cheaper ticket with its condition and where it is sold, the next or last bus as a backup, any notice

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-buses-1.js](find-buses-1.js), [find-buses-2.js](find-buses-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/intercity-buses.com/tasks/find-buses-1.js > ~/.cdp/icbus1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/intercity-buses.com/tasks/find-buses-2.js > ~/.cdp/icbus2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/icbus1.js)"`, for `#2` with `icbus2.js`. `Q` as in the `run` line
