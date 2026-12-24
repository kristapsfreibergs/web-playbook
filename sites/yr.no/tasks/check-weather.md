# Check the weather for places and days

yr.no · 2 commands: run, close · checked 2026-12-24, 4 jobs · traps: [map](../map.md) · **ask the user about the terms first** · no `run` command in your script? Go to the end first

- **Search and read:** `run yr.no/check-weather new "https://www.yr.no/en/search" "Q = {places: ['Riga', 'Sigulda', 'Odda, Norway'], days: ['2027-01-02', '2027-01-03'], after: '09:00', before: '18:00'}"`
  - `places`: at most 6, typed one after the other into the site's own search field. Local or English names. Add a country or region after a comma if a name exists twice. Coordinates work: `'56.95, 24.11'`
  - `days`: with the hours `after` to `before` (without them 08:00 to 20:00; `after: '20:00', before: '02:00'` = into the night). **Leave `days` out** to compare all 10 days, one line each
  - `details: true`: every hour, also when many days or places are asked. `details: false`: only one line a day
- **Second question:** `run yr.no/check-weather TAB - "Q = {...}"` in the same tab, places already read aren't loaded again
- **Enough:** one run answers all places and days together: temperature, "feels like", rain in mm and chance, wind, gusts, sunrise, warnings where Yr has them, rain in the next 90 minutes. The numbers are those of Yr's own pages: don't open them to confirm. Again only if the last line says "MISSING"
- **Northern lights** (3 days, by hour), in the same tab, one place at a time, `ID` from the page address the first command prints: `run yr.no/check-weather#2 TAB "https://www.yr.no/en/other-conditions/ID" "Q = {days: ['2026-12-25'], after: '18:00', before: '24:00'}"`. A clear sky matters too: take it from the weather
- **Fallback:** `open "https://www.yr.no/en/search?q=NAME"`, click the place, then "Details": one table per day. `text TAB` reads it
- **Tell the user:** the answer first, then the hours that matter, rain, wind and gusts, when the forecast was made, what is missing, and "source: Yr". It is a forecast: look again the day before

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-weather-1.js](check-weather-1.js), [check-weather-2.js](check-weather-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/yr.no/tasks/check-weather-1.js > ~/.cdp/yr1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/yr.no/tasks/check-weather-2.js > ~/.cdp/yr2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/yr1.js)"`, for `#2` with `yr2.js`. `Q` as in the `run` line
