# ss.lv

Checked 2026-12-24 · Chrome, signed out · login: only to place or manage ads
Rules: the [rules](https://www.ss.lv/lv/rules/) cover people who place ads and say nothing about automated visits. robots.txt keeps crawlers out of contacts and of placing ads. One search at a time, no bulk collecting.

Latvia's largest classified ads site. ss.com shows the same service. In Latvian (`/lv/`) or Russian (`/ru/`).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Search any category with its filters, sorted by the site, **and read the best ads in full** | only looks | [tasks/find-ads.md](tasks/find-ads.md) |
| Phone number or message to the seller | **contacts a person** | on the ad; the user does that |
| Save an ad | changes | on the ad: Memo, list at `/lv/favorites/` |
| Place, change or renew an ad | **public, may cost money** | `/lv/new/`, `/lv/login/`; the user does that |

## Addresses

`/lv/CATEGORY/SUBCATEGORY/.../`, then the kind of ad: `sell/`, `buy/`, `hand_over/` (for rent), `change/`.
- **Cars:** `/lv/transport/cars/BRAND/MODEL/sell/`, such as `volkswagen/golf-7`
- **Flats:** `/lv/real-estate/flats/riga/centre/hand_over/`; houses `/lv/real-estate/homes-summer-residences/`
- **Jobs:** `/lv/work/are-required/` · **Others:** `/lv/electronics/`, `/lv/home-stuff/`, `/lv/for-children/`, `/lv/animals/`, `/lv/construction/`, `/lv/agriculture/`, `/lv/entertainment/`, `/lv/clothes-footwear/`, `/lv/production-work/`
- **Don't know the exact name?** Guess it: the command corrects near misses (`rav4` to `rav-4`) and otherwise lists what there is. A wrong address on the site itself shows the home page without an error

## Traps

- **The site does not respond?** It stopped for several minutes once (2026-12-24). Wait two minutes and reload, at most three times, then tell the user.
- **Filters are sent as a form,** not in the address, and the site remembers only the last ones used in this browser: two searches at once disturb each other. The command waits its turn and checks its results. A filtered address can't be shared: give links to the ads.
- **Sorting** is behind the column headings; a second click on the same one reverses it. Sorted pages have coded addresses.
- **Rent prices are mixed:** `€/mēn.` a month, `€/ned.` a week, `€/dienā` a day.
- **"Pērku" ads are buyers,** not offers. The kind `sell/` leaves them out.
- **Houses** also hold parts of buildings, flats in houses and houses on leased land; a land area of 1 m² means none. Read the ad.
- **Rooms for rent in shared flats** are listed with the size of the whole flat. Read the ad.

## Not mapped yet

Placing and changing ads, saved ads, and writing to sellers were not tried.
