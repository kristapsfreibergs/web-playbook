# airbnb.com

Checked 2026-12-24 · Chrome, English, signed out · login: not needed to search and read; needed to book, save and message
**Terms: ask the user first.** Airbnb's [terms](https://www.airbnb.com/help/article/2908) say: "Do not use bots, crawlers, scrapers, or other automated means to access or collect data or other content from or otherwise interact with the Airbnb Platform." Before opening the site, tell the user this and that Airbnb could block them or restrict their account. Go on only if they clearly say yes.
Rules: robots.txt keeps crawlers away from search results with parameters (`/s/*?`) and listing subpages (`/rooms/ID/reviews`, `/photos`). One person's search at a time, a few pages, signed out. No bulk collecting, no price monitoring. Stop at a CAPTCHA or block.

## Pages

| Address | What | Leads to |
|---|---|---|
| `/s/CITY--COUNTRY/homes?checkin=YYYY-MM-DD&checkout=YYYY-MM-DD&adults=2` | search results, 24 per page | listings |
| `/rooms/ID?check_in=YYYY-MM-DD&check_out=YYYY-MM-DD&adults=2` | one listing, with the price for those dates (note the `_`) | booking |

**Filters go in the search address**, no clicking needed:

| Add | Filter |
|---|---|
| `price_max=100&price_filter_input_type=2&price_filter_num_nights=NIGHTS` | highest price per night |
| `min_bedrooms=1`, `min_beds=2`, `min_bathrooms=1` | size |
| `room_types[]=Entire home/apt` | whole place only |
| `flexible_cancellation=true` | free cancellation |
| `amenities[]=8` | kitchen; also 4 wifi, 5 air conditioning, 9 free parking, 25 hot tub, 33 washer, 51 self check-in, 58 TV |

Write `[]` as `%5B%5D`, a space as `%20` and `/` as `%2F`.

## Elements

| Selector | What |
|---|---|
| `[data-testid=stays-page-heading]` | number of results |
| `[data-testid=card-container]` | one result; inside: `listing-card-title`, `listing-card-name`, `price-availability-row` |
| `a[aria-label=Next]` | next page of results; its address can't be guessed, so click it |
| `[data-testid=book-it-default]` | listing: total price, dates, cancellation |
| `[data-section-id=NAME]` | listing sections: `OVERVIEW_DEFAULT_V2`, `AMENITIES_DEFAULT`, `REVIEWS_DEFAULT`, `LOCATION_DEFAULT`, `POLICIES_DEFAULT` (house rules, check-in, cancellation) |
| `[data-testid=homes-pdp-cta-btn]` | **Reserve: don't click** without the user's approval |

## Traps

- **Price limit:** the page shows totals for the whole stay, but `price_max` counts per night. With `price_max` alone, results went well over it. With all three price parameters they were close, but some were still a little over, so compare the shown total yourself.
- **Links have no text:** `look` shows them as `link ""`. Read the cards with `js` instead (see the task).
- **Results load late:** wait about 3 seconds after `nav`.
- **Bedrooms:** `min_bedrooms=1` may still show studios. Confirm on the listing.
- **"Request to book":** the host has 24 hours to confirm, so it isn't instant.
- **Order:** results aren't sorted by price or rating. Sort them yourself.
- **Pop-up on a listing** (translation notice): `key TAB Escape`.

## Not mapped yet

Booking, messages, wishlists, experiences, services, hosting, sorting, map view.

## Tasks

Open only the one you need. No effect listed? That is not a promise that it is safe: judge by what the steps do.

| Task | Effect | File |
|---|---|---|
| Find a place to stay |  | [tasks/find-stay.md](tasks/find-stay.md) |
| Check one listing |  | [tasks/check-listing.md](tasks/check-listing.md) |
