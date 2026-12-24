# Find a place to stay

airbnb.com · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **First:** has the user approved going against the terms (see the map)? If not, ask now, before opening the site
- **Ask:** place, dates, number of guests, budget (per night or in total?), must-haves
- **Do:** 1. `nav` to the search address with all filters in it, wait 3 seconds 2. run this with `js TAB`; it lists type, name, rating / reviews, total price, cancellation and address:

```
[...document.querySelectorAll("[data-testid=card-container]")].map(e => { const t = s => e.querySelector(`[data-testid=${s}]`)?.innerText.split("\n")[0] || ""; return [t("listing-card-title"), t("listing-card-name"), e.innerText.match(/([\d.]+) out of 5[^,]*, (\d+)/)?.slice(1).join(" / ") || "new", (e.innerText.match(/.*total/) || [""])[0], /Free cancellation/.test(e.innerText) ? "free cancellation" : "", (e.querySelector("a[href*='/rooms/']")?.getAttribute("href") || "").split("?")[0]].join(" | ") }).join("\n")
```

- **Check:** the heading shows the number of results, and the totals fit the budget. No "free cancellation" on a card? Look at the listing before ruling it out
- **Then** open the best 3 with [check-listing.md](check-listing.md): bedrooms and cancellation deadlines differ a lot, and can change the choice
- **Tell the user:** the best 3 to 5 with total price, rating and link. One page of results is usually enough; for more, click `a[aria-label=Next]`
- **Stop and ask:** before saving, messaging or booking anything
- **Fallback:** `text TAB`, or set the filters by hand with the **Filters** button
