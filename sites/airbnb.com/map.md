# airbnb.com

Checked 2026-12-24 · Chrome, English, signed out · login: not needed to search and read; needed to book, save and message
**Terms: ask the user first.** Airbnb's [terms](https://www.airbnb.com/help/article/2908) say: "Do not use bots, crawlers, scrapers, or other automated means to access or collect data or other content from or otherwise interact with the Airbnb Platform." Before opening the site, tell the user this and that Airbnb could block them or restrict their account. Go on only if they clearly say yes.
Rules: [robots.txt](https://www.airbnb.com/robots.txt) closes to all robots the search results (`/s/*/*`, `/s/*?`) and a listing's windows (`/rooms/ID/house-rules`, `/safety`, `/amenities`, `/cancellation-policy`, `/reviews`, `/photos`). It shuts `ClaudeBot` out completely and `anthropic-ai` out of all listings. The commands do read results and open these windows, with the page's own buttons: tell the user that too, it is part of their yes. One search at a time, a few pages, signed out. No bulk collecting, no price monitoring. Stop at a CAPTCHA or block.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find a place to stay, or check one listing | only looks | [tasks/find-stay.md](tasks/find-stay.md) |
| Book, or "Request to book" | **costs money** | the user, signed in |
| Write to a host | **others see it** | the user, signed in |
| Save to a wishlist | **changes** the account | the user, signed in |

## Traps

- **Price limit:** `price_max` alone counts per night. With `price_filter_input_type=2&price_filter_num_nights=NIGHTS` it is for the **whole stay**. Some places over the limit are mixed in either way; the command leaves them out.
- **A town also brings places 20 km away,** farms and campsites too. The command lists them apart, with km.
- **Results aren't sorted by rating,** and there is no such setting, nor one for price. The best ones can be on any page.
- **"Free cancellation" can end weeks before arrival.** The check command prints the last day and hour.
- **Extras in the results:** with the free cancellation filter on, cards without that label don't match (other dates or prices). The command leaves them out.
- **Children in the search don't filter:** "Not suitable for children" comes up too. The check command warns.
- **Studios** can be labelled "1 bedroom". The commands flag the word "studio".
- **"Request to book":** the host has 24 hours to confirm, so it isn't instant.
- **`pets=1` left out, dog mentioned later?** A place without pets shows no price at all, only "This place doesn't allow pets".
- **Never click** `[data-testid=homes-pdp-cta-btn]` (**Reserve**) without the user's approval.

## Not mapped yet

Booking, messages, wishlists, experiences, services, hosting, sorting, map view.
