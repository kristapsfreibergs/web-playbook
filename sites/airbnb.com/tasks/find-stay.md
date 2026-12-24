# Find a place to stay, or check one listing

airbnb.com · 3 commands: run, run #2 for each of the best, close · checked 2026-12-24, 2 jobs with earlier versions, last fixes only by us · **ask the user about the terms first** · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address,** every wish in it:
  `https://www.airbnb.com/s/Riga--Latvia/homes?checkin=2027-02-12&checkout=2027-02-14&adults=2&room_types%5B%5D=Entire%20home%2Fapt&amenities%5B%5D=8&flexible_cancellation=true&currency=EUR&price_max=200&price_filter_input_type=2&price_filter_num_nights=2`
  - Place: `Town--Country`, or a district or sight, `Alfama--Lisbon--Portugal`: distances count from there
  - `adults`, `children` (2 to 12 years), `infants`, `pets=1` (allowed only)
  - `price_max` = the WHOLE stay, always with both `price_filter` parts, `num_nights` = your nights
  - `room_types%5B%5D=Entire%20home%2Fapt` whole place, `Private%20room`
  - `min_bedrooms`, `min_beds`, `min_bathrooms`. A double bed is ONE bed: for two who sleep apart set `min_beds`
  - `amenities%5B%5D=` once for each: 8 kitchen, 9 free parking, 4 wifi, 33 washer, 34 dryer, 30 heating, 5 air conditioning, 47 workspace, 286 crib, 7 pool, 25 hot tub, 97 EV charger, 51 self check-in, 35 smoke alarm, 21 lift
  - `flexible_cancellation=true` free cancellation · `ib=true` booked at once, no waiting for the host · `guest_favorite=true` well-rated
- **Search:** `run airbnb.com/find-stay new "ADDRESS" "Q = {}"`. Reads 3 pages (about 54 places), best rated first. All optional:
  - `freeDays: 5`: free to cancel until 5 days before arrival. The list never shows the day; the listing command then warns
  - `sort: 'price'` or `'distance'`, `minReviews: 20`, `maxKm: 2`, `near: [56.95, 24.11]` (count from this point), `show: 15`
  - Other wish: `run airbnb.com/find-stay TAB - "Q = {sort: 'price'}"`
- **Check the best 3:** the `run airbnb.com/find-stay#2` lines under `NEXT`, one after another. Each gives price, `WATCH OUT` (early deadline, no children, no pets, no smoke alarm), beds, lift, stairs, rules, safety, amenities. Breaks a wish? Next id. `listing` counts them, go on counting with others (at most 5). Other wishes: `Q = {listing: 1, find: ['bathtub', 'quiet']}`
- **Enough:** one search and 3 to 5 listings answer a normal question. The command compared total, limit, whole place.
  - 3 that fit: stop. Don't reopen them, look for the address or load all reviews (the few on the page: once, if noise or stairs decide)
  - Fewer, or the CHEAPEST wanted: ONE more search, see `NEXT`
  - **At most 5 pages of the list and 5 listings for the whole question.** The commands stop there
- **Tell the user:** the best 3 with total for the stay, beds, rating AND number of reviews, last free day, pets and rules that touch them, link; what the page doesn't say; "best of N pages, not of all"; that only the area is known before booking
- **Stop and ask:** before saving, messaging or booking anything. **Never click Reserve or "Request to book"**

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-stay-1.js](find-stay-1.js), [find-stay-2.js](find-stay-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/airbnb.com/tasks/find-stay-1.js > ~/.cdp/airbnb1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/airbnb.com/tasks/find-stay-2.js > ~/.cdp/airbnb2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/airbnb1.js)"`, for `#2` with `airbnb2.js`. `Q` as in the `run` line
