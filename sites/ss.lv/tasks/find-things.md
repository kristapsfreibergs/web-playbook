# Find things for home, garden, children, animals, tyres, firewood, or a craftsman

ss.lv · 2 commands: run, close · checked 2026-12-24, 0 jobs, tried only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.ss.lv/lv/SECTION/sell/`
  - `home-stuff/furniture-interior/`: `sofas`, `chairs`, `tables`, `cases` (wardrobes), `kitchens-kitchen-sets`, `garden-furniture` · `electronics/home-appliances/kitchen-appliances/`: `refrigerators`, `dishwashers`, `coffee-machines`
  - `transport/spare-parts/trunks-wheels/r16/` tyres · `production-work/firewood/`: `chopped-firewood`, `firewood`, `briquette`, `granules`
  - `for-children/`: `carriages` (prams), `autoarmchairs/car-seats`, `children-furniture/beds`, `toys` · `animals/dogs/`, `animals/cats/`
  - `construction/tools-and-technics/`, `construction/materials/`, `construction/garden-technics/` · craftsmen `construction/civil-work/face-works/plumbing-jobs/`
  - **Not here? Search all ads by Latvian words:** `https://www.ss.lv/lv/search-result/sell/?q=veļas+mašīna`. The result names the sections; then search there with filters
  - Free things: kind `give/` instead of `sell/`
- **Search and read:** `run ss.lv/find-things new "ADDRESS" "Q = {price: [null, 150], state: 'used', read: 4, find: ['delivery']}"`. Optional:
  - `state`: new, used · `make` or `maker` · tyres: `tyre: '205/55'`, `season`: summer, winter, studded, allseason · animals: `age` · prams: `type: 'Pastaigu'`
  - `per: 'm³ krāmēts'`: only prices in this unit (firewood: stacked, `beramais` loose, `t.` tonne)
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: delivery, faults, warranty, receipt, moving, condition, battery, vaccination, papers, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-things TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Traps**
  - **Units:** firewood per loose m³, stacked m³ or tonne; craftsmen per hour or m²; tyres each or per set (only in the text). Never compare them as they stand
  - Craftsmen's prices are "from" prices; "-" = not stated
  - The town isn't in the list: the opened ad shows `place`. Ask about delivery
- **Tell the user:** price and what comes on top, unit of the price, size, state, place, delivery, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-things-1.js](find-things-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-things-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
