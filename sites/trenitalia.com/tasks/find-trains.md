# Find trains and fares

trenitalia.com · 2 commands: run, close · checked 2026-12-24, 2 jobs, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.lefrecce.it/Channels.Website.WEB/website/auth/handoff?action=searchTickets&lang=en&departureStation=Roma%20Termini&arrivalStation=Milano%20Centrale&departureDate=20-01-2027&departureTime=08:00&noOfAdults=1&noOfChildren=0`
  - Date `DD-MM-YYYY`. The list starts at `departureTime`: 00:00 = whole day. Children = up to 14 years
  - Only one kind of train: add `&selectedTrainType=regionali` (or `frecce`, `intercity`)
  - One station: Roma Termini, Milano Centrale, Napoli Centrale, Firenze S. M. Novella, Venezia S. Lucia, Bologna Centrale, Torino Porta Nuova, Verona Porta Nuova, Pisa Centrale, Bari Centrale, Palermo Centrale
  - **Whole city:** `Firenze ( Tutte Le Stazioni )`, with these spaces; also Roma, Milano, Napoli, Venezia, Torino, Genova, Bologna, Bari, Pisa, Palermo. Not Verona, Padova. Bare `Firenze` finds a bus stop
  - Unsure of a name? `open "https://www.lefrecce.it/Channels.Website.BFF.WEB/website/locations/search?name=siena&limit=10"`, then `text TAB`. Capitals = bus stop
- **Search and read:** `run trenitalia.com/find-trains new "ADDRESS" "Q = {from: 'Roma Termini', to: 'Milano Centrale', day: '2027-01-20'}"`. Always give `from`, `to` (as in the address) and `day` (YYYY-MM-DD): the command checks them, and prints the names that work. Up to 20 seconds. Optional:
  - `after: '08:00'`, `before: '12:00'` (leaves by; also faster), `arriveBy: '14:00'` (same day), `direct: true`, `changes: 1` (at most), `sort: 'price'` or `'time'` (shows 12; `max: 99` = all), `train: '9520'`, `class: 'business'`, `details: true` (fares in every class, long)
  - The normal list leaves out some trips with changes. No direct train fits? Then the command also reads "Frecce". For the cheapest trip with changes, read all: `lists: ['Frecce', 'Intercity', 'Regional Trains']` (10 seconds more)
  - Another question about the same trains (class, details, other hours)? `run trenitalia.com/find-trains TAB - "Q = {...}"`: 1 second, no new search
- **Return trip:** a second search with the names swapped. Add the two prices. Same day? Add `&isRoundTrip=true&returnDate=20-01-2027&returnTime=18:00` to both searches: only then the fare A/R IN GIORNATA shows. Take it both ways; the price seems to be per direction: check the total before buying.
- **Enough:** one search answers times, cheapest, ties, cheapest per class, changeable or with money back, fastest, and until which day each fare is sold. It has read all direct trains of that time, regional ones too. Prices, change and refund are live; dates and deductions from the site's rules. Don't search again to confirm or open the fare or refund page.
- **Tell the user:** times, changes, train, price for everyone together, what the fare allows, and its last day of sale

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-trains-1.js](find-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/trenitalia.com/tasks/find-trains-1.js > ~/.cdp/trenitalia1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/trenitalia1.js)"`. `Q` as in the `run` line
