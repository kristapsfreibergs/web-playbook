# Find a phone, tablet or computer

ss.lv · 2 commands: run, close · checked 2026-12-24, 1 job before the last small change · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address**
  - Phones: `https://www.ss.lv/lv/electronics/phones/mobile-phones/apple/iphone-14/sell/`; `samsung/`; all models: without the model. Watches `smart-watch/`
  - `https://www.ss.lv/lv/electronics/computers/noutbooks/sell/` (spelled so); `pc/`, `tablets/`, `game-consoles/`, `monitors/`, `printers-scanners-cartridges/`
  - Guess names: the command corrects them
- **Search and read:** `run ss.lv/find-phone new "ADDRESS" "Q = {price: [null, 300], gb: [128, null], state: 'used', read: 5}"`. Optional:
  - Phones: `gb` (storage), `state`: new, used · Notebooks: `make: 'Apple'`, `ram: [16, null]`, `disk: [512, null]`, `screen: 14`, `state`, `model`
  - `[from, to]`, `null` = no limit · `also: [...]`: 2 more places or models · `days`: last 1, 2 or 5 days
  - `sort`: `'date'` or a column, else cheapest first · `descending: true` · `show: 30` lines · `only`, `skip`: words in the list line
  - `read`: ads in full, at most 8 per run
  - `find`: wishes in the text: battery, faults, box, receipt, warranty, locked, delivery, exchange, or a Latvian word
- **More, same tab:** pick by title from the list, not just the cheapest: `run ss.lv/find-phone TAB - "Q = {ads: ['ID1', 'ID2'], text: 3500}"`
- **Enough:** one search compares the columns of all ads it read. Three that fit: stop. A wish stands only in the text: read more ads, don't search again. ONE more search if `NEXT` names your case. Limit: 8 list pages, 16 ads per question; new tab: `opened: 8`
- **"NOT FOUND"** = no usual word found: let the user ask. The command sends the site's own filter form (POST); it changes nothing
- Price fair? Task `check-price`. Side by side? Task `compare-ads`
- **Words:** akumulators/аккумулятор battery · komplekts/комплект with box and charger · ekrāns/экран screen · garantija/гарантия warranty · čeks/чек receipt
- **Traps**
  - **Battery percent, box, receipt, lock: only in the text, the battery often only in a photo.** First 3 photos of one ad: `run ss.lv/find-phone TAB - "Q = {photos: 'ID'}"`, then `shot TAB FILE`
  - Processor of a notebook: in the opened ad, sometimes in the title (`only: 'i7|ryzen 7'`)
  - Repair services and "I buy phones" stand among the offers: the command leaves them out
  - Sealed, far below the shop price, no receipt: be careful
- **Before the user calls:** receipt? battery percent? account signed out (iCloud, Google)? repaired before? No money in advance
- **Tell the user:** price and what comes on top, model, storage, state, battery, faults, box and receipt, what the ad doesn't say, its date, company or not, `SIGNS`, link, how many ads were compared.

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-phone-1.js](find-phone-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/find-phone-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
