# Check one listing

airbnb.com · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **First:** has the user approved going against the terms (see the map)? If not, ask now, before opening the site
- **Do:** 1. `nav` to `/rooms/ID` with the dates and guests, wait 3 seconds 2. `js TAB '["book-it-default"].map(t => document.querySelector(`[data-testid=${t}]`)).concat(["OVERVIEW_DEFAULT_V2", "AMENITIES_DEFAULT", "REVIEWS_DEFAULT", "LOCATION_DEFAULT", "POLICIES_DEFAULT"].map(s => document.querySelector(`[data-section-id=${s}]`))).map(e => e?.innerText.replace(/\n+/g, " | ").slice(0, 700)).join("\n\n")'`
- **Exact cancellation time:** `js TAB '[...document.querySelectorAll("[data-section-id=POLICIES_DEFAULT] button")].pop().click()'`, wait 2 seconds, then `js TAB '[...document.querySelectorAll("[role=dialog]")].pop().innerText'`. Times are local to the place
- **Check:** the dates in the price box are the ones you asked for
- **Tell the user:** total price, cancellation deadline, house rules, and anything missing, such as no smoke alarm
- **Stop and ask:** before clicking **Reserve**, saving or messaging the host
- **Fallback:** `text TAB`
