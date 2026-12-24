# airbnb.com

Checked 2026-12-24 · Chrome, English, signed out · login: not needed to search and read; needed to book, save and message
**Terms: ask the user first.** Airbnb's [terms](https://www.airbnb.com/help/article/2908) say: "Do not use bots, crawlers, scrapers, or other automated means to access or collect data or other content from or otherwise interact with the Airbnb Platform." Before opening the site, tell the user this and that Airbnb could block them or restrict their account. Go on only if they clearly say yes.
Rules: robots.txt keeps crawlers away from search results with parameters (`/s/*?`) and listing subpages (`/rooms/ID/reviews`, `/photos`). One person's search at a time, a few pages, signed out. No bulk collecting, no price monitoring. Stop at a CAPTCHA or block.

Agents usually know Airbnb's search address already. This map holds only what they get wrong or lose time on.

## Traps

- **Price limit:** use `price_max=TOTAL&price_filter_input_type=2&price_filter_num_nights=NIGHTS`, where TOTAL is for the **whole stay**. `price_max` alone counts per night, and cut the list short after about 2 pages. Some places over the limit are mixed in either way.
- **Results aren't sorted by rating,** and there is no such setting. The best ones can be on any page. The search command reads up to 5 pages and sorts them.
- **"Free cancellation" can end weeks before arrival,** and the exact time is hidden behind a button. The check command below reads it.
- **Extras in the results:** with the free cancellation filter on, cards without that label are extras that don't match (other dates or prices). The search command leaves them out.
- **Studios** can be labelled "1 bedroom". The commands flag the word "studio".
- **"Request to book":** the host has 24 hours to confirm, so it isn't instant.
- **Never click** `[data-testid=homes-pdp-cta-btn]` (**Reserve**) without the user's approval.

## Not mapped yet

Booking, messages, wishlists, experiences, services, hosting, sorting, map view.

## Tasks

| Task | Effect | File |
|---|---|---|
| Find a place to stay, or check one listing | only looks | [tasks/find-stay.md](tasks/find-stay.md) |
