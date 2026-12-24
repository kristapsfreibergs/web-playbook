# Find departures

ctpcj.ro · 2 commands: run, close · checked 2026-12-24, 4 jobs, the last one with this command, one line added later · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Times, timetable of that day, tickets, stops in one step:** `run ctpcj.ro/find-departures new "https://ctpcj.ro/index.php/ro/orare-linii/linii-urbane" "Q = {lines: ['9'], day: '2027-01-15', after: '15:00', before: '18:00', people: 2}"`. Always this address, whatever the line. Needed: `day` and `lines`, or `from` and `to`:
  - `lines`: up to 6, as on the bus: `'24B'`, `'101'`, `'M26'` (places outside the city), `'25N'` (night)
  - **Line not known?** `from: 'zorilor', to: 'gara'` finds the direct lines and reads them. Names of neighbourhoods, end stops or villages; `station`, `airport`, `centre` work too. No direct line? It names the lines for one change and reads the likeliest. `night: true` adds night lines
  - `after`, `before`: departure at the end stop. Without them: first and last 3; `all: true` = whole day
  - **LAST bus home?** `from`, `to` and `last: true` compares all lines, M and night lines too, and says which. Takes 15 s. Then `shot TAB stops.png`: only a line whose picture shows both stops counts
  - `people`, `rides` (per person that day), `days` (in a row): all tickets and passes summed for the group, cheapest first; `change: true` if they change on the way
  - `back: '2027-01-17'`, `backAfter`, `backBefore`: way back, same lines; without `back` the same day
  - `stops: true`: the page then shows the stops of the first 4 lines, both ways; next command `shot TAB stops.png`. Use it at once if the user gets on or off somewhere else than at an end stop
- **Other wishes, same tab:** `TAB` and `-` instead of `new` and the address
- **Enough:** one run reads the right timetable for that very day (holidays from the news), both directions, first and last bus, the bus before and after your times, prices and news on detours. Don't open the line, news, price or ticket pages, nor the PDF: checked, same content. ONE more run is worth it only for another line, the stops, or `last: true`
- **Tell the user:** times, from which end stop, which timetable, that times for stops between and riding times aren't on the site, the ticket and how to pay, and every line of the result that starts with `!`

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-departures-1.js](find-departures-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ctpcj.ro/tasks/find-departures-1.js > ~/.cdp/ctpcj1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ctpcj1.js)"`. `Q` as in the `run` line
