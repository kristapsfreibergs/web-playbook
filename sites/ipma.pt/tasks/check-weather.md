# Check weather, warnings and sea

ipma.pt · 2 commands: run, close · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read:** `run ipma.pt/check-weather new "https://www.ipma.pt/en/maritima/costeira/index.jsp" "Q = {places: ['Porto', 'Lagoa, Faro'], beaches: ['Nazaré'], days: ['2027-01-15', '2027-01-16'], after: '09:00', before: '18:00'}"`
  - `places`: weather and warnings. Portuguese names; district or island after a comma if a name exists twice
  - `beaches`: waves, wind over the water, water temperature, and warnings there. A town works too: it reads the beaches there or the nearest. Without `places` you also get the weather on land at the beach
  - `only: 'sea'`: nothing but the sea
  - `days`: with the hours `after` to `before` (without them 08:00 to 20:00; `after: '20:00', before: '02:00'` = into the night). **Leave `days` out** to compare all 10 days, one line each
  - `details: true`: every hour, also for many places or days
- **Second question:** `run ipma.pt/check-weather TAB - "Q = {...}"` in the same tab, nothing is loaded twice
- **Enough:** one run answers all places, beaches, days and warnings together, so put them all into it. The numbers are those of IPMA's visible pages: don't open them to confirm. Again only if the last line says "MISSING" with a name to correct
- **Directly from an endpoint** (see the map) only for what the command doesn't read: measured weather, earthquakes, fire risk. Tested example, earthquakes of 3.0 or more in the last 30 days, in a tab with an ipma.pt page: `js TAB "fetch('https://api.ipma.pt/open-data/observation/seismic/7.json').then(r => r.json()).then(j => j.data.filter(q => q.magnitud >= 3).map(q => [q.time + ' UTC', q.magnitud, q.obsRegion].join(' | ')).join('\n'))"`
- **Fallback:** the pages it prints for the user; warnings: `/en/otempo/prev-sam/`
- **Tell the user:** the answer first, then weather, rain chance, wind, warnings with colour and hours, sea, up to when warnings are known, when the forecast was made, and "source: IPMA". It is a forecast: look again the day before

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-weather-1.js](check-weather-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ipma.pt/tasks/check-weather-1.js > ~/.cdp/ipma1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ipma1.js)"`. `Q` as in the `run` line
