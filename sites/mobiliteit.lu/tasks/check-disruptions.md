# Check disruptions for a line or town

mobiliteit.lu · 2 commands: run, close · checked 2026-12-24, 2 jobs · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.mobiliteit.lu/en/current-disruptions/?categorie=tout&ligne=201,T1`
  - Line numbers without "Bus", towns or stops, with commas between them. Lines give a shorter list than a town
- **Search and read:** `run mobiliteit.lu/check-disruptions new "ADDRESS" "Q = {day: '2027-01-19', stops: 'Town, Stop | Town, Stop'}"`. After a trip search, `NEXT` there has this command complete
  - With `day`: only what is valid that day, each notice in full (French), and which one names a stop of yours. It opens up to 5 notices (`read: 8` = more), so it takes some seconds
  - Without `day`: the whole list, running and planned, with dates and links
- **Enough:** one search per trip. The texts are in the result: don't open the notices or search again by town
- Useful French: "arrêt supprimé / non desservi" = stop closed, "remplacé par" = use this stop instead, "déviation" = other way, "jusqu'à nouvel ordre / avis" = until further notice, "arrêt pour laisser des voyageurs sans en prendre" = you can only get off there
- **Trains:** this list doesn't have the train company CFL. An empty answer for a train proves nothing: the planner's own notices say more. For the user: `https://www.cfl.lu/en-gb/works`, both stations, then Search (another site, we haven't read its terms)
- **Tell the user:** what changes on their day, which stops, where to go instead, and how fresh the list is

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-disruptions-1.js](check-disruptions-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/mobiliteit.lu/tasks/check-disruptions-1.js > ~/.cdp/mobiliteitinfo1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/mobiliteitinfo1.js)"`. `Q` as in the `run` line
