# Find a bicycle or scooter

ss.lv · 2 commands: run, close · checked 2026-12-24, 1 job before the last small change · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.ss.lv/lv/transport/bycycles/TYPE/sell/` (spelled so). TYPE: `mountain`, `hybrid-electrical` (hybrid AND electric), `classical-ordinary` (city), `female`, `highway-sports` (road), `gravel-bikes`, `bmx`, `folding`, `teen`, `children`, `childrens-for-tots`, `scooters`, `spare-parts-and-accessories`
- **Search and read:** `run ss.lv/find-bicycle new "ADDRESS" "Q = {price: [null, 300], state: 'used', year: [2018, null], read: 6, find: ['frame', '29']}"`. Optional:
  - `state`: new, used · `make: 'Scott'`, `model`
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: frame, brakes, faults, battery, service, receipt, delivery, exchange, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-bicycle TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Words:** velosipēds/велосипед · rāmis/рама frame · augums/рост height of the rider · ātrumi/скорости gears · hidrauliskās bremzes hydraulic brakes · jauns/новый new · lietots/б/у used
- **Traps**
  - **Frame and wheel size stand only in the text or not at all:** ask.
  - **Electric bicycle:** search `hybrid-electrical` alone, no `also`, with `price: [300, null]` or from what they'd pay; many are e-scooters: `skip: 'ninebot|segway|xiaomi|skuter|moped|bērnu'`. Then choose by title and make, not the cheapest
  - **Low step** shows only in photos: `Q = {photos: 'ID'}`, then `shot TAB FILE`. Without a TYPE spare parts are mixed in
  - Far too cheap, no receipt or frame number: maybe stolen
- **Before the user calls:** frame size and number, receipt, last service, what must be repaired; electric: battery age and range
- **Tell the user:** price and what comes on top, type, make, year, frame and wheels, state, faults, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-bicycle-1.js](find-bicycle-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-bicycle-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
