# daft.ie

Checked 2026-12-24 · Chrome, signed out · login: not needed to search and read; needed to save and contact
**Terms: ask the user first.** Daft's [terms](https://support.daft.ie/hc/en-ie/articles/5127313728273-Terms-and-Conditions-of-use-of-Daft) don't allow anyone to "use any robot, spider, website search/retrieval application, or other automated device, process or means to access, retrieve or index any portion of the Website". Before opening the site, tell the user this and that Daft could block them or close their account. Go on only if they clearly say yes.
Rules: one person's search, a few pages, signed out. No bulk collecting, no price monitoring. "Security Check" page? Stop and tell the user.

Homes in Ireland: rent, buy, share.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find homes, or read one home's page | only looks | [tasks/find-homes.md](tasks/find-homes.md) |
| Contact the seller, save a home or search | **others see it** or **changes** the account | the user, or you after asking |
| Place an ad | **costs money** | the user |

## Traps

- **One place goes into the path,** `/sharing/dublin-8-dublin`. As a single `location=` the site ignores it and shows all of Ireland. The command corrects this.
- **Next page is `&page=2`.** `&from=20` silently shows page 1 again.
- **Rents per week and per month are mixed.** The site compares only the number, so €250 a week passes a limit of €1,000 a month. The command counts per month.
- **A building shows its cheapest home:** "From €1,500, 1 & 2 bed" can mean €2,000 for 2 bedrooms. Only its own page tells.
- **€0 means no price.** Such ads come first when sorted by price.
- **Boxes such as parking or pets** are often not ticked: these filters hide homes that have it.
- **The type is often wrong.** `/houses` leaves out homes filed as bungalows, and `/bungalows` bungalows filed as houses. Search both, the second with `terms=bungalow`. A "2 bed apartment" can be one room in a shared house.
- **The date in the list is when the ad was renewed.** First listed, months earlier, stands in the ad.
- **The same home can appear twice,** and places just outside the area too: check the address.
- **Paid placements** can come first, whatever the sorting.
- **Cookie window in the way?** No "reject" on its first page: "Cookie Settings", then "Disagree to all our data processing and close". The commands work with it open.
- **BER** is the energy rating, A1 best to G worst. Only a letter, such as "C"? The exact grade is missing.

## Not mapped yet

Messages, saved searches, map view, commercial property, sold prices.
