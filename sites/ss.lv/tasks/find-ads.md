# Find ads in any category, and read them

ss.lv · 2 commands: run, close · checked 2026-12-24, 3 jobs, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.ss.lv/lv/real-estate/flats/riga/teika/hand_over/`: section, place or model, then the kind of ad: `sell/`, `hand_over/` (for rent), `buy/` (wanted). Sections: [map](../map.md)
  - Not sure of a name? Guess: the command corrects it or lists what there is. Whole town: `riga/all`
  - No section known, or a thing? Search all ads by Latvian words: `https://www.ss.lv/lv/search-result/sell/?q=jumta+kaste`. The result names the sections
- **Search and read:** `run ss.lv/find-ads new "ADDRESS" "Q = {price: [null, 450], rooms: [2, 3], read: 4, find: ['pets', 'balcony']}"`. Optional:
  - `[from, to]`, `null` = no limit, one value = exactly that. Homes: `price`, `rooms`, `size` (m²), `floor`, `series`, `notTop: true`. Cars: `price`, `year`, `engine` (litres), `mileage` (km), `fuel: 'diesel'`, `gearbox: 'automatic'`, `body: 'estate'`, `colour`. Others: `filter: {'LATVIAN NAME': value}`
  - `also: ['Purvciems', 'Jugla']`: at most 2 more districts or models beside the one in the address
  - `per`: rent is by the month unless `'day'`, `'week'` or `'any'`
  - `sort`: `'price'` (default), `'date'`, or a column such as `'mileage'`; `descending: true`
  - `read`: ads to read in full, cheapest first, at most 8 per run. Put floor, size, year in first
  - `find`: wishes looked for in the text, by these names: utilities, heating, deposit, fee, pets, furnished, parking, balcony, lift, term, declare, accident, service, inspection, tyres, warranty, delivery, exchange, salary, experience; or a Latvian word
  - `only`, `skip`: words in the title. `show: 30`: lines of the list. `pages: 6`: list pages read, at most (4)
- **More from the same tab,** without a new search: `run ss.lv/find-ads TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`, or the same `Q` again = the next ads
- **Enough:** one search compares price, size, year and the other columns of every ad it says it read. Cheapest first, doubles merged.
  - Three that fit: stop, no search to confirm. A wish stands only in the text: read more ads, don't search again
  - ONE more search is worth it when `NEXT` names your case: few fit, or dearer ones count too
  - **At most 16 ads and 6 list pages for one question.** The command stops there; in a new tab hand the count on: `opened: 8`
- **"NOT FOUND"** = no usual word found; don't guess, let the user ask
- The command sends the site's own filter form (POST); it changes nothing
- **Tell the user:** price and what comes on top, the details they asked for, what it doesn't say, its date, company or not, link, how many ads were compared. The user contacts the seller

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-ads-1.js](find-ads-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-ads-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
