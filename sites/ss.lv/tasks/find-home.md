# Find a flat, house or land, to rent or buy

ss.lv · 2 commands: run, close · checked 2026-12-24, 1 job before the last small change · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address,** kind at the end: `sell/`, `hand_over/` (for rent)
  - Flats: `https://www.ss.lv/lv/real-estate/flats/riga/teika/hand_over/`; whole town `riga/all`; `flats/jelgava-and-reg/jelgava/`
  - Houses: `.../real-estate/homes-summer-residences/riga-region/marupes-pag/sell/`. Land: `.../real-estate/plots-and-lands/riga-region/sell/`.
  - Regions: `riga`, `jurmala`, `riga-region`, others `ogre-and-reg`. Guess names: the command corrects them
- **Search and read:** `run ss.lv/find-home new "ADDRESS" "Q = {price: [null, 450], rooms: [2, 3], floor: [2, null], notTop: true, read: 4, find: ['pets']}"`. Optional:
  - `size: [40, null]` (m²) · flats: `floor`, `series`, `street` · houses: `floors`, `land: [1000, null]` (m²) · land: `use: 'Zeme privātmājas'`
  - `per`: rent by the month, or `'day'`, `'week'`, `'any'`
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: utilities, heating, deposit, fee, pets, furnished, parking, balcony, lift, term, declare; share, leasedland, water, sewer, electricity, road, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-home TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Words:** īrē/аренда rent · komunālie/коммунальные utilities · drošības nauda/залог deposit · starpniecība/комиссия fee · īpašnieks/собственник owner · domājamā daļa/доля share · nomas zeme/земля в аренде leased land
- **Traps**
  - **1st floor = ground floor.** A lift: only in the opened ad ("Stāvs: 5/9/lifts")
  - **Utilities, deposit, fee: only in the text:** add them up
  - A room in a shared flat shows the whole flat's size
  - Houses: also parts, unfinished ones, leased land
- **Before the user calls:** last January's bill? register the address? House or land: own or leased, whole, sewer, road
- **Tell the user:** price and what comes on top, size, floor, extras, wishes, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-home-1.js](find-home-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-home-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
