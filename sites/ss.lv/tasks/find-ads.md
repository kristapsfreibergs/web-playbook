# Find anything else: jobs, services, trucks, farm machines, hobby

ss.lv · 2 commands: run, close · checked 2026-12-24, 3 jobs with earlier versions, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- For cars, homes, motorcycles, bicycles, phones and household things take their own task: shorter
- **The search address:** `https://www.ss.lv/lv/SECTION/.../sell/`, sections in the [map](../map.md). A level without ads lists its sections. A wrong name is corrected
  - **Jobs:** `/lv/work/are-required/` + profession, such as `cashier/` (no kind). People looking for work: `/lv/work/i-search-for-work/`
  - Trucks, campers `/lv/transport/cargo-cars/`, farm machines `/lv/agriculture/agricultural-machinery/`, sport `/lv/entertainment/sports/`, car repair `/lv/transport/service-centers-and-checkup/`
  - **By Latvian words in all ads:** `https://www.ss.lv/lv/search-result/sell/?q=jumta+kaste`
- **Search and read:** `run ss.lv/find-ads new "ADDRESS" "Q = {price: [null, 450], read: 4}"`. Optional:
  - `price`, `year`, `state`, `make`, `size`, or `filter: {'LATVIAN NAME': value}`. A wrong name: the command lists what there is
  - `per: 'day'`, `'week'`, `'month'` or a unit
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: salary, experience, delivery, faults, warranty, service, and the words of the other tasks, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-ads TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Jobs:** no price column: pay stands in the title or text; the same text for many towns is one employer with several places. `only: 'Rīg'` keeps titles that name the town
- **Tell the user:** price and what comes on top, the details they asked for, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-ads-1.js](find-ads-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-ads-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
