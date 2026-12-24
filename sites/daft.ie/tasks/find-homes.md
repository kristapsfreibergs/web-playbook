# Find homes to rent, buy or share

daft.ie · 2 commands: run, close · checked 2026-12-24, 2 jobs with a version just before this one, last fixes only by us · **ask the user about the terms first** · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.daft.ie/property-for-rent/cork-city/apartments?rentalPrice_to=2200&numBeds_from=2&sort=priceAsc`
  - Kind: `property-for-rent`, `property-for-sale`, `sharing`, `student-accommodation-for-rent`, `new-homes-for-sale`
  - Place, **one: in the path.** City `cork-city`, county `wexford`, Dublin district `dublin-6w-dublin`, area or town with its county `rathmines-dublin`. **Two or more:** `/sharing/ireland?location=dublin-6-dublin&location=dublin-8-dublin`
  - Type, optional, last: `/houses`, `/apartments`, `/studio-apartments`; sale also `/bungalows`, `/duplexes`
  - Price: `rentalPrice_to` (per month), `salePrice_to`. Size: `numBeds_from`, `numBeds_to`, `numBaths_from`
  - New ones: `firstPublishDate_from=now-7d/d` (`1d`, `3d`, `14d`, `30d`) · `terms=bungalow` ONE word in the ad
  - `furnishing=furnished`, `facilities=parking`, `pets-allowed`, `garden-patio-balcony`: only ads with that box ticked: better use `find`
  - Sharing: `suitableFor=female` or `male` drops ads for the other only
  - `sort=priceAsc`, `priceDesc`, `publishDateDesc`
- **Search and read:** `run daft.ie/find-homes new "ADDRESS" "Q = {read: 5, find: ['parking', 'garden|patio']}"`. Price and bedrooms come from the address. Optional:
  - `read`: open ads that fit, cheapest first, until this many fit (5; `0` = list only). Prints dates, lease, facilities, and what the text says about pets, bills, sharing, stay, or for buyers tenants, cash only, fees
  - `find`: words for other wishes. `must`: ads without them shrink to one line
  - `day: '2027-02-01'` = the latest day to move in · `until: '2027-05-31'` = can stay until then · `week: true` = no weekday-only rooms · `own: true` = no shared rooms
  - `ber: 'C3'` = this energy rating or better · `baths: 2` · `seller: 'private'` or `'agent'` · `only`, `skip`: words in title or type · `sort: 'new'` or `'ber'`
  - `also: ['ADDRESS 2']` = a second search, merged
- **More from the same tab,** without a new search: `run daft.ie/find-homes TAB - "Q = {ids: [123, 456], text: 3000}"` (these ads, more text); `read: 4` = the next four
- **Enough:** one search lists up to 3 pages (60 ads) and says if there are more.
  - Three that fit: stop, no search to confirm. Put every must into Q first
  - Fewer, and you filtered by type or boxes? ONE more search, see `NEXT`
  - **At most 4 list pages and 12 ads for the whole question.** The command counts; with a new address hand on: `opened: 5, lists: 2`. Say what wasn't read
- **"NOT FOUND"** = no usual word found, not "no". Look for what speaks against an ad: one room, only a few months
- **Tell the user:** price per month, bedrooms, energy rating, address, free from, lease, first listed, link, what the ad doesn't say, how many fit and how many you read

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-homes-1.js](find-homes-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/daft.ie/tasks/find-homes-1.js > ~/.cdp/daft1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/daft1.js)"`. `Q` as in the `run` line
