# discovercars.com

Checked 2026-12-24 · Chrome, signed out · login: only to manage bookings
Rules: finding a car for the user is allowed, as far as we can tell: the [terms](https://www.discovercars.com/terms-and-conditions) (16.2) forbid copying or scraping content for **commercial** purposes and say nothing about agents. Don't reuse the offers in a product or service. robots.txt keeps crawlers out of the search pages, so one search at a time, no bulk collecting.

Compares car rental offers from many companies. **Never fill in the booking steps or pay:** the user does that.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find a car (any place, dates, one-way, driver's age, filters) **with the full terms** of the best offers: cards, cancellation, age and licence rules, going abroad | only looks | [tasks/find-car.md](tasks/find-car.md), command 1 |
| See what is paid now and what at the desk | only looks | [tasks/find-car.md](tasks/find-car.md), command 2 |
| See or change a booking | needs the user | `/my-booking` |
| Book: coverage, extras, driver, payment | **costs money** | the user continues from the offer link |

## Traps

- **A cookie window blocks every click.** The commands don't click, so ignore it. By hand: `#onetrust-pc-btn-handler`, then `.save-preference-btn-handler`; that keeps the optional cookies off.
- **Prices depend on the driver's age and country of residence.** Always set both; ask if you don't know.
- **The page shows only a few cars at first** and the rest load on scrolling. The command reads all of them at once.
- **The lowest price often means** a high deposit, a credit card in the driver's name and no debit cards. Tell the user the deposit and the card rule with the price.
- **"or similar"** means the model isn't guaranteed.
- **Fees:** the total includes the one-way fee and young or senior driver fees, often paid at the desk. **Border fees are extra:** see "abroad" in the terms, also for a one-way rental to another country.
- **"DiscoverCars choice"** hides the real company's name. The same score and number of reviews as another company suggest which one it is.
- **Offer links expire.** Give the results page too.
