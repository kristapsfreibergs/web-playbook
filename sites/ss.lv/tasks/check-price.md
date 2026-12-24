# Is this price fair, or what is it worth?

ss.lv · 2 commands: run, close · checked 2026-12-24, 1 job before the last small change · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **An ad is given:** `run ss.lv/check-price new "https://www.ss.lv/msg/lv/transport/cars/..." "Q = {}"`. It reads the ad, takes its section and compares it with ads offered now: cars by year, fuel, gearbox, body and mileage; motorcycles by year and cm³; flats by rooms, size and district; houses by size; land by size, per m²; phones by model, storage and state; others by make and state
- **No ad, or the user wants to sell:** the section and what is known, `ask` = the price in mind:
  `run ss.lv/check-price new "https://www.ss.lv/lv/transport/cars/skoda/octavia/sell/" "Q = {year: [2015, 2017], fuel: 'diesel', gearbox: 'automatic', km: 190000, ask: 8000}"`
  - Known things: `year`, `km`, `size`, `rooms`, `land`, `gb`, `ram`, `cc`, `state`; `fuel`, `gearbox`, `body`, `make`. Rent: address with `hand_over/`
- `text: 2000`: more of the ad's text
- **Enough:** one run: up to 4 list pages. It prints the range, all compared ads (up to 25, closest first) and `RESULT` with the middle of all. Don't search again. "TOO FEW" is an answer: say so
- The command sends the site's own filter form (POST); it changes nothing
- **How to judge**
  - These are asking prices of ads online today. What was paid at the end isn't on the site, nor a price history
  - Under 7% apart is no difference. "BELOW the middle" can have a reason: read the text for faults, papers, leased land, "from" prices, a monthly sum
  - More expensive can be right: new inspection, repairs, new tyres, renovated, utilities included
  - Rent is compared without utilities
- **Tell the user:** the middle of all and how many ads, 2 or 3 similar ads with links, what speaks for a higher or lower price in the ad's own words, what isn't known, and what to ask the seller

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-price-1.js](check-price-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/check-price-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
