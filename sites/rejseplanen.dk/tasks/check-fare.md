# Check the fare

rejseplanen.dk · 2 commands: run, close · checked 2026-12-24, 1 job, last text fix only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

The official fare calculator, linked from [rejsekort.dk](https://www.rejsekort.dk/en-us/get-help/general/prices-payment-and-discounts). It only calculates, it sells nothing.

- **The address:** `https://www.rejseplanen.dk/bin/query.exe/mn?L=vs_rkfc&S=Aarhus H&Z=København H&date=16.01.27&time=09:00`
  - `S` from, `Z` to, with the names plan-trip printed. Here the year has two digits
- **Calculate:** `run rejseplanen.dk/check-fare new "ADDRESS" "Q = {people: 2, kids: [8, 14], bikes: 1}"`
  - `people` = adults, `kids` = ages up to 15, `bikes`, `dogs`, `first: true` = DSB 1'
  - `holder: 'youth'` (16 to 25), `'pensioner'` (from 67) or `'child'` (alone): the first person; all others in `people` count as adults
  - Other travellers: the address again, with `TAB` instead of `new`
- **What it is:** the fare with the Rejsekort app, for everyone together, one way, for the 3 to 5 trips after `time`. Outside rush hours (weekdays 11 to 13 and 18 to 07, weekends) some routes cost 20% less, and the calculator showed that: use the real hour. People who travel often can get more off
- **Enough:** one calculation. Trips in the same part of the day cost nearly the same, so don't repeat it for each trip; only for another part of the day
- **Tell the user:** the sum, who it covers, that it is the app's fare, and that DSB Orange (booked ahead, one train) can be cheaper: dsb.dk shows it

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-fare-1.js](check-fare-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/rejseplanen.dk/tasks/check-fare-1.js > ~/.cdp/rejsefare1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rejsefare1.js)"`. `Q` as in the `run` line
