# ss.lv

Checked 2026-12-24 · Chrome, signed out · login: only to place or manage ads
Rules: the [rules](https://www.ss.lv/lv/rules/) cover people who place ads and say nothing about automated visits. robots.txt keeps crawlers out of contacts and also out of `/en/`, the album view, town addresses ending in `_f/` and lists sorted by a column heading (`fDgSeF4...html`): don't open those; the commands compare by themselves. No bulk collecting.
Placing an ad: robots.txt closes these pages (`new-step-1` ...) to robots: tell the user, go on only after a clear yes.

Latvia's largest classified ads site, same as ss.com. Latvian (`/lv/`) or Russian (`/ru/`).

## What you can do here

Open only the ONE task that fits: `site ss.lv TASK`.

| Task | Effect | Where |
|---|---|---|
| Car | only looks | [tasks/find-car.md](tasks/find-car.md) |
| Flat, house, land: rent or buy | only looks | [tasks/find-home.md](tasks/find-home.md) |
| Motorcycle, moped, quad | only looks | [tasks/find-motorcycle.md](tasks/find-motorcycle.md) |
| Bicycle, scooter | only looks | [tasks/find-bicycle.md](tasks/find-bicycle.md) |
| Phone, tablet, computer | only looks | [tasks/find-phone.md](tasks/find-phone.md) |
| Furniture, appliances, tyres, children, animals, firewood, craftsmen | only looks | [tasks/find-things.md](tasks/find-things.md) |
| Jobs, trucks, farm machines, everything else | only looks | [tasks/find-ads.md](tasks/find-ads.md) |
| Is a price fair? What is it worth? | only looks | [tasks/check-price.md](tasks/check-price.md) |
| 2 to 4 ads side by side | only looks | [tasks/compare-ads.md](tasks/compare-ads.md) |
| Prepare an ad: text, price, cost | only looks, saves a local file | [tasks/prepare-ad.md](tasks/prepare-ad.md) |
| Phone number or message to the seller | **contacts a person**, only the user | on the ad |
| Save an ad | changes | on the ad: Memo, list at `/lv/favorites/` |
| Publish, renew, delete an ad | **others see it, can cost money**, only the user | `/lv/new/`, `/lv/my-ads/` |

## Traps

- **No answer?** The site once stopped for minutes. Wait two, reload, else stop.
- **Filters are sent as a form;** the site remembers only the last ones: one search at a time.
- **Address:** `/lv/SECTION/.../`, then the kind: `sell/`, `hand_over/` (for rent), `buy/` (wanted), `change/`, `give/` (free). The commands correct near misses.
- **The ad's date** seems to be its last renewal: `OLD AD NUMBER` = placed long ago.
- **Photos of ONE ad** (first 3): any find task's command with `Q = {photos: 'ID'}`, then `shot TAB FILE`.
- **Phone numbers, plates, VIN** are behind a check: leave it to the user.
- **New registration is closed** (seen 2026-12-24). Published ads can't be edited, only deleted and placed again.

## Not mapped yet

The form for placing an ad and drafts, renewing, writing to sellers, search alerts (none found), RSS.
