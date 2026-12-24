# ss.lv

Checked 2026-12-24 · Chrome, signed out · login: only to place or manage ads
Rules: the [rules](https://www.ss.lv/lv/rules/) cover people who place ads and say nothing about automated visits. robots.txt keeps crawlers out of contacts and of placing ads, and also out of `/en/`, the album view, town addresses ending in `_f/` and lists sorted by a column heading (`fDgSeF4...html`): don't open those; the command compares by itself. One search at a time, no bulk collecting.

Latvia's largest classified ads site. Same as ss.com. In Latvian (`/lv/`) or Russian (`/ru/`).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Search any category by price, size, year ..., **and read the best ads in full** | only looks | [tasks/find-ads.md](tasks/find-ads.md) |
| Phone number or message to the seller | **contacts a person**, only the user | on the ad |
| Save an ad | changes | on the ad: Memo, list at `/lv/favorites/` |
| Place, change or renew an ad | **public, may cost money**, only the user | `/lv/new/`, `/lv/login/` |

## Addresses

`/lv/CATEGORY/SUBCATEGORY/.../`, then the kind of ad: `sell/`, `buy/`, `hand_over/` (for rent), `change/`.
- **Cars:** `/lv/transport/cars/BRAND/MODEL/sell/`, such as `volkswagen/golf-7`
- **Flats:** `/lv/real-estate/flats/riga/centre/hand_over/`; houses `/lv/real-estate/homes-summer-residences/`
- **Jobs:** `/lv/work/are-required/`, then the profession, such as `cashier/`
- **Others:** `/lv/electronics/`, `/lv/home-stuff/`, `/lv/for-children/`, `/lv/animals/`, `/lv/construction/`, `/lv/agriculture/`, `/lv/entertainment/`, `/lv/clothes-footwear/`, `/lv/production-work/`
- **By words, in all sections:** `/lv/search-result/sell/?q=jumta+kaste`
- **Don't know the exact name?** Guess it: the command corrects near misses. The site itself shows the home page, without an error

## Traps

- **The site does not respond?** It stopped for several minutes once (2026-12-24). Wait two minutes, reload at most three times, then stop.
- **Filters are sent as a form,** not in the address, and the site remembers only the last ones: two searches at once disturb each other. A filtered address can't be shared: link the ads.
- **Rent prices are mixed:** `€/mēn.` a month, `€/ned.` a week, `€/dienā` a day. Utilities, deposit, agent's fee: only in the text.
- **"Pērku" ads are buyers,** not offers. `sell/` leaves them out.
- **Houses** also hold parts of buildings, flats in houses and houses on leased land; a land area of 1 m² means none.
- **Rooms for rent in shared flats** are listed with the size of the whole flat. Read such ads.
- **Mileage "-" in the list** can stand in the text, and be high.
- **The ad's date** seems to be its last renewal: `OLD AD NUMBER` = first placed long ago.
- **Phone numbers** are partly hidden behind a check: leave it to the user.

## Not mapped yet

Placing or changing ads, saved ads, writing to sellers.
