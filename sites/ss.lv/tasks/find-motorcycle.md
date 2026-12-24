# Find a motorcycle, moped or quad

ss.lv · 2 commands: run, close · checked 2026-12-24, 0 jobs, tried only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.ss.lv/lv/transport/moto-transport/motorcycles/honda/sell/`; all makes: without the make. Mopeds and scooters `motor-scooters/`, quads `quadrocycles/`, snowmobiles `snow-mobiles/`, clothes and helmets `equipment/`, parts `spare-parts/`
- **Search and read:** `run ss.lv/find-motorcycle new "ADDRESS" "Q = {price: [null, 4000], year: [2008, null], cc: [500, 800], read: 4, find: ['a2']}"`. Optional:
  - `cc` (cm³), `model: 'cb'` (part of the name)
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: documents, a2, inspection, faults, service, accident, tyres, exchange, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-motorcycle TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Words:** motocikls/мотоцикл · motorolleris, mopēds/мопед, скутер · kvadracikls/квадроцикл · bez dokumentiem/без документов without papers · A2 kategorija = for the A2 licence
- **Traps**
  - **"Without documents" is common** with old Soviet bikes (Iž, Jawa, Tula): the user can't register it. `find: ['documents']` is always read
  - Mileage has no filter and no column: only in the text
  - Wanted parts and whole parts bikes stand among the offers
- **Before the user calls:** papers in the seller's name? registered now? inspection until when? why is it sold? which key and service papers?
- **Tell the user:** price and what comes on top, year, cm³, mileage if named, papers and inspection, faults, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-motorcycle-1.js](find-motorcycle-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-motorcycle-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
