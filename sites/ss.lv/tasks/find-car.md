# Find a car, and read the ads

ss.lv · 2 commands: run, close · checked 2026-12-24, 1 job before the last small change · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.ss.lv/lv/transport/cars/skoda/octavia/sell/`: make, model. All models: leave the model out; all makes: `.../cars/sell/`. Guess names: the command corrects them
- **Search and read:** `run ss.lv/find-car new "ADDRESS" "Q = {price: [null, 9000], year: [2015, null], mileage: [null, 230000], fuel: 'diesel', gearbox: 'automatic', body: 'estate', read: 4}"`. Optional:
  - `engine: [1.6, 2.0]` (litres), `fuel`: petrol, diesel, hybrid, electric, `'Benzīns/gāze'`, several: `['petrol', 'hybrid']` · `gearbox`: automatic, manual · `body`: estate, sedan, hatchback, suv, van, minibus, pickup, coupe, convertible · `colour: 'Melna'`
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models; another make: `toyota/yaris` · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: inspection, accident, service, towbar, isofix, seats7, tyres, warranty, exchange, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-car TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Words:** universāls/универсал estate · apvidus/внедорожник SUV · TA, tehniskā apskate/техосмотр inspection · nobraukums/пробег mileage · zobsiksna/ГРМ timing belt · rūsa/ржавчина rust
- **Traps**
  - **Mileage has no filter on the site;** the command compares it. "-": the ad can still name a high one
  - **The month of the inspection** ("Tehniskā apskate: 07.2027") stands only in the opened ad
  - Damaged cars: `/lv/transport/other/transport-with-defects-or-after-crash/`. Rent: `/lv/transport/transports-rent/`
  - Body type can be empty or wrong: few fit? Search once without `body`
  - A monthly sum is leasing, not the price
- **Before the user calls:** accident? timing belt when? owner in the papers? mileage at each inspection? Plate and VIN: the user opens them
- **Tell the user:** price and what comes on top, year, engine, mileage, inspection until when, faults and repairs named, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-car-1.js](find-car-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-car-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
