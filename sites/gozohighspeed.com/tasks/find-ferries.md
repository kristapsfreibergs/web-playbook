# Find ferries and fares

gozohighspeed.com · 2 commands: run, close · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read, also the way back:** `run gozohighspeed.com/find-ferries new "https://gozohighspeed.com/pages/fares" "Q = {from: 'Valletta', to: 'Gozo', day: '2027-02-03', after: '08:00', arriveBy: '12:00', people: 2, children: [8, 2], back: '2027-02-03', backAfter: '17:00'}"`. Needed: `from`, `to`, `day`:
  - Places: Valletta, Sliema, Bugibba, Gozo
  - `after`, `before` (it leaves), `arriveBy`, `arriveFrom` (not there before); for the way back `backAfter`, `backBefore`, `backArriveBy`, `backArriveFrom`
  - Another harbour on the way back: `backTo: 'Sliema'` or `backFrom`
  - **Last boat home?** Leave out `backBefore` and `backArriveBy`: it also looks for boats after midnight
  - Who, each person once: `people` = full price from 17 years, `children` = all ages under 17, `seniors` = 60+ with ID, `gozitan` = residents of Gozo, `students` = University of Malta or MCAST only, `disabled` = blue or yellow card (the site names no fare for a companion)
  - `bikes`, `ebikes`, `pets` = how many: prints the rules
- **Other wishes, same tab:** `TAB` and `-` instead of `new` and the address
- **Enough:** one search reads all sailings of those very days, seats left, boats just outside the hours, the price for everyone, the Tallinja price, the other harbours' prices, the money and luggage rules, and phone numbers. Don't open the fares, timetable, FAQ or rule pages again. ONE more is worth it only for:
  - another harbour, if the user is free to choose: Sliema takes longest and costs most
  - another day, if the boats don't run or nothing is on sale
- The result ends with `NEXT`: ready commands, each with the wish it serves. None fits? Stop
- **Not on sale yet?** It prints the regular timetable instead: say that it isn't confirmed
- **Tell the user:** boats, travel time, total for everyone and how it adds up, which card or ID to bring, where the discount is sold, no money back, the notice if it's about their day, and that the sea can stop boats: check the notice again on the day

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-ferries-1.js](find-ferries-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/gozohighspeed.com/tasks/find-ferries-1.js > ~/.cdp/gozo1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/gozo1.js)"`. `Q` as in the `run` line
