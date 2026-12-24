# Find trains and prices

ltglink.lt · 2 commands: run, close · checked 2026-12-24, 2 jobs, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://bilietas.ltglink.lt/journeys?oStop=17&dStop=18&oDate=2027-01-09&fareClasses=BONUS_SCHEME_GROUP.ADULT%2C2%3BBONUS_SCHEME_GROUP.CHILDREN%2C1&lang=en`
  - This is 2 adults and 1 child: `%2C` before the number, `%3B` between kinds. Kinds: `ADULT`, `CHILDREN` (child or pupil), `PARENT` (with an own child under 18, half price), `THE_YOUNG` (student), `PENSIONER50` (retirement age to 79), `PENSIONERS80`, `DISABLED50`, `DISABLED80`. Children up to 7 without an own seat are free: leave them out
  - Stations: Vilnius 17, Kaunas 16, Klaipėda 18, Šiauliai 22, Panevėžys 182, Palanga: none, use Kretinga 19, Trakai 27, Marijampolė 203, Ignalina 178, Vilnius Airport 233, Riga 271, Tallinn 302, Daugavpils 350, Warsaw 265 (Zachodnia) or 263 (Centralna), Krakow 252
  - **Another station?** Leave any number there and write `from: 'Varėna'` or `to: 'Varėna'` in Q: the command answers with the right address
- **Read the whole day:** `run ltglink.lt/find-trains new "ADDRESS" "Q = {to: 'Klaipėda', after: '08:00', arriveBy: '18:00'}"`. All optional:
  - `after`, `before` (they leave), `arriveBy`, `direct: true`, `changes: 1` (at most), `minChange: 15` (minutes), `sort: 'price'` or `'duration'`, `max: 99`
  - `class: 1`, `refundable: true`, `bikes: 2` (free places), `pets: 1`, `wheelchair: true`, `details: true` (equipment, free bike and wheelchair places)
  - **Several days to choose from:** `days: ['2027-01-08', '2027-01-09']` (up to 5, the first one in the address)
  - **Way back in the same go:** `back: '2027-01-10'`, `backAfter`, `backBefore`, `backArriveBy`
- **Something else about the same trip,** without a new address: `run ltglink.lt/find-trains TAB - "Q = {day: '2027-01-11'}"`, or any option above
- **Enough:** one run per route shows every train of the day, all classes, the total for everyone, the trains just outside your times, the refund rules, and days nearby that are cheaper. Don't open single trains or the rule pages for that. `NEXT` in the result has the commands for a group ticket or parents: one more run only if that fits
- **Tell the user:** day, times, changes, class, the total and for whom, whether money comes back, which proof or ID to carry, and that prices change until bought

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ltglink.lt/tasks/find-trains-1.js > ~/.cdp/ltglink1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ltglink1.js)"`. `Q` as in the `run` line
