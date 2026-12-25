# Find trains and prices

vr.fi · 2 commands: run, close · checked 2026-12-24, 1 job, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.vr.fi/en/single-ticket-outbound-search-results?from=HKI&to=TKU&outboundDate=2027-01-15`
  - More people, each with a number: `&passengers[0][type]=ADULT&passengers[1][type]=CHILD`. Also `PENSIONER` (20% off), `STUDENT` (30% off, student card). Child = 4 to 17, in night trains 11 to 17; younger travel free without an own seat or bed. No discounts on cabins
  - Codes: Helsinki HKI, Helsinki Airport LEN, Tampere TPE, Turku TKU, Oulu OL, Rovaniemi ROI, Jyväskylä JY, Kuopio KUO, Lahti LH, Joensuu JNS, Vaasa VS, Seinäjoki SK, Pori PRI, Kajaani KAJ, Lappeenranta LR, Kemi KEM, Kemijärvi KJÄ, Kolari KLI, Savonlinna SL
  - **Another station:** write its name instead of a code (`to=Mikkeli`). The command then picks it in the page's own station field, or prints the names that fit
- **Search and read:** `run vr.fi/find-trains new "ADDRESS" "Q = {from: 'Helsinki', to: 'Turku', day: '2027-01-15'}"`. Always give these three: the command checks them. Optional:
  - `after: '15:00'`, `before: '20:00'` (leaves by), `arriveBy: '22:00'` (same day), `direct: true`, `changes: 1` (at most), `sort: 'price'` or `'time'`
  - `cabin: true` (night trains: also the price with a sleeping cabin), `week: true` (cheapest price of each day that week)
  - Another question about the same trains? `run vr.fi/find-trains TAB - "Q = {...}"`: no new search
- **Children in a night train, or a car?** Use task night-trains: several days, there and back, in one run
- **Return trip:** a second search with the names swapped. Add the two prices.
- **Enough:** one search shows every train the site offers that day, with cheapest, ties, fastest, arrival after midnight, and the rules for changing and cancelling. Don't search again to confirm or open the ticket pages.
- **Tell the user:** times, changes, train, price for everyone, and what changing or cancelling costs

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/vr.fi/tasks/find-trains-1.js > ~/.cdp/vr1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/vr1.js)"`. `Q` as in the `run` line
