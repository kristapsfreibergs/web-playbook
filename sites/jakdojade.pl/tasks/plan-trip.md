# Plan a trip

jakdojade.pl · 2 commands: run, close · checked 2026-12-24, 2 jobs (before the last changes (places, ages)) · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://jakdojade.pl/CITY/FROM/TO?d=05.01.27&h=08:30&ia=true`
  - `d=DD.MM.YY`, `h` = time. `ia=true` = be there by that time; without it: leave after
  - `CITY` without Polish letters: `warszawa`, `krakow`, `wroclaw`, `poznan`, `lodz`, `gdansk` (also Gdynia and Sopot), `katowice`, `lublin`, `zielona_gora`
  - `FROM` and `TO` in Polish, as a stop, a street with number, or a sight: `Dworzec%20Centralny`, `Piłsudskiego%20105`, `Hala%20Stulecia`
- **Search and read:** `run jakdojade.pl/plan-trip new "ADDRESS" "Q = {people: 2}"`. It opens the best trip and a reserve: stops, platforms, walks, changes (`SHORT` = under 3 minutes to spare), the ticket and the price for everyone. All optional:
  - `after`, `before` (they set off), `arriveBy`: '23:15'. `before: '00:30'` = after midnight. They also decide how much is loaded (else about 8 trips)
  - `direct: true`, `changes: 1` (at most), `sort: 'walk'`, `'duration'` or `'changes'`, `people` (adults), `ages: [72, 40]` instead with old people or children (who rides free, proof, sum; five cities), `day: '2027-01-05'` (checks the address), `max: 99`
  - `details: 4` = open that many trips; `0` = only the list
  - `options: ['Convenient']` = more time to change and less walking: **put it in the first search if slow or with luggage.** Also 'Fast', 'Avoid changes' (a wish), 'Only low-floor', 'Avoid buses'. All others go off; `[]` = back to normal.
- **Other trips of the same list,** no new search: `run jakdojade.pl/plan-trip TAB - "Q = {trip: ['08:19', '08:07 tram 4']}"` (times before "->")
- **Way back or another trip:** `TAB` instead of `new`, with the new address
- **Enough:** one search answers when to set off, lines, changes, walking, arrival and ticket, One MORE search is worth it when:
  - a line with `!` asks for it: wrong place, or run its `CHECK`
  - no change is the wish and `NEXT` offers it: the normal list can hide direct trips
  - least walking is the wish and you searched without 'Convenient'
  - else only what `NEXT` prints for a wish the user has. Then stop
- **Right place?** Compare full name, district and first and last stop in `From` and `To` with what the user means
  - A sight: try name plus city. `ZOO` gave a tram stop, `ZOO Wrocław` the zoo, but `ZOO Warszawa` stayed a stop: then use the full street and number
  - A street: first name too. `Wróblewskiego 1` gave a square, `Zygmunta Wróblewskiego 1` the street
- **Tell the user:** when to set off, lines and direction, where to change, walking, when they are there, a reserve, ticket and where to buy it, planned times only

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [plan-trip-1.js](plan-trip-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/jakdojade.pl/tasks/plan-trip-1.js > ~/.cdp/jakdojade1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/jakdojade1.js)"`. `Q` as in the `run` line
