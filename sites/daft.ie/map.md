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

- **Next page is `&page=2`.** `&from=20` silently shows page 1 again.
- **Paid placements come first,** whatever the sorting. The command marks them.
- **One result can be a whole building** with several home types and prices. The command lists each type.
- **Some rents are per week.** The command adds the monthly amount.
- **The date in the list is when the ad was renewed,** not when the home came up for sale or rent. That can be months earlier: read the ad.
- **`/houses` leaves out homes filed as bungalows, and `/bungalows` leaves out bungalows filed as houses.** Search both, the second with `terms=bungalow`.
- **The same home can appear twice.** Count addresses, not ads.
- **Cookie window in the way?** No "reject" on its first page: "Cookie Settings", then "Disagree to all our data processing and close". The commands work with it open.
- **BER** is the energy rating, A1 best to G worst. Only a letter, such as "C"? The exact grade is missing.
- The area includes places just outside it: check the address.

## Not mapped yet

Messages, saved searches, map view, commercial property, sold prices.
