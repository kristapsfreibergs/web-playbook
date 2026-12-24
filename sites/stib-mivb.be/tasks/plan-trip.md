# Plan a trip

stib-mivb.be · 2 commands: run, close · ask the user about the terms first · checked 2026-12-24, 2 jobs with the present command, 9 before · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read,** there and back in one go (15 seconds per search, 20 for works and prices):
  `run stib-mivb.be/plan-trip new "https://www.stib-mivb.be/home/travel/tripplanner" "Q = [{from: 'Schuman', to: 'Heysel', day: '2027-01-02', arriveBy: '10:30', people: 2}, {from: 'Heysel', to: 'Schuman', day: '2027-01-02', after: '17:00'}]"`
  - One to three searches. Each needs `from`, `to`, `day`, and `after` (leaves from then on) or `arriveBy`
  - Places: the real goal, not its stop, if the user names one: sight (`'Atomium'`) or street with number and district (`'Rue du Page 1, Ixelles'`). Or a stop (French names work best). Use `\"...\"` around a name with an apostrophe
  - `before: '18:00'` with `after`: every trip that leaves between them. `later: 1`, `earlier: 1`: more trips
  - `direct: true`, `changes: 1` (at most), `stepfree: true`
  - `stib: true` = only STIB-MIVB: for one city ticket. `only: ['METRO','TRAM']` (also `BUS`, `TRAIN`)
  - Little walking wanted? Add `only: ['BUS','TRAM']` as a second option: the site's normal list can leave such trips out
  - `people: 2` in the first search: price by bank card for those who pay (children under 6 don't)
- **"STOP"** says what went wrong. Several fit? Use `fromPick` or `toPick` and the number shown
- **"TIGHT"** = under 3 minutes to change: give the next trip too. Times are planned, from door to door
- **Wheelchair or pushchair:** with `stepfree: true` the command also prints who needs help where, the walks street by street, the help rules and stop numbers. For a street address it searches step-free between the stops by itself. Then the lifts: the last lines hold the command, once per metro stop you suggest, today's state only. "nothing listed" = say that the site shows no lift there. Enough then: don't open the trips on the page
- **Works on another line,** without a new search: `run stib-mivb.be/plan-trip TAB - "Q = {works: ['25','39'], stops: ['Montgomery'], day: '2027-01-02'}"`
- **Enough:** one run answers times, changes, walking, notices, works, strikes and the bank card price. A second run of the same trip: `works: false`. The planner already uses the timetable of holidays. Nothing announced? Say so and stop looking. Open news only if its title fits.
- **Tell the user:** day, times, lines and direction, where to change, walking, notices and works that matter, price

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js), [plan-trip-2.js](plan-trip-2.js), [plan-trip-3.js](plan-trip-3.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/stib-mivb.be/tasks/plan-trip-1.js > ~/.cdp/stib1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/stib-mivb.be/tasks/plan-trip-2.js > ~/.cdp/stib2.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/stib-mivb.be/tasks/plan-trip-3.js > ~/.cdp/stib3.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/stib1.js)"`, for `#2` with `stib2.js` and so on. `Q` as in the `run` line
