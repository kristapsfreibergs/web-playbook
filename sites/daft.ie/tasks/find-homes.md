# Find homes to rent, buy or share

daft.ie · 4 commands: open, read the list, read the best, close · checked 2026-12-24, 6 jobs · **ask the user about the terms first:** [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/daft" n ".js")}' FILE`
- **Open the search:** `open "https://www.daft.ie/property-for-rent/cork-city/apartments?rentalPrice_to=2200&numBeds_from=2&facilities=parking&sort=priceAsc"`
  - Kind: `property-for-rent`, `property-for-sale`, `sharing`, `student-accommodation-for-rent`, `new-homes-for-sale`
  - Place: `ireland`, `dublin`, `dublin-city`, `cork-city`, `galway-city`, `limerick-city`; a county is just its name: `wexford`. A Dublin district or several places at once: `/sharing/ireland?location=dublin-6-dublin&location=dublin-8-dublin`
  - Type, optional: `/houses`, `/apartments`, `/studio-apartments`, `/bungalows` (sale)
  - Price: `rentalPrice_from`, `rentalPrice_to` (per month); for sale `salePrice_from`, `salePrice_to`
  - Size: `numBeds_from`, `numBeds_to`, `numBaths_from`
  - Rent only: `furnishing=furnished` or `unfurnished`; `facilities=parking`, also `pets-allowed`, `garden-patio-balcony`, `washing-machine`, `dishwasher`, `internet` (repeat `facilities=` for more)
  - New ones: `firstPublishDate_from=now-7d/d` (also `1d`, `3d`, `14d`, `30d`)
  - Words in the ad: `terms=bungalow`. Use one word, such as `terms=sea`, since "sea view" can find nothing. Loose: read the ads
  - Sort: `sort=priceAsc`, `priceDesc`, `publishDateDesc`
- **Read the page:** `js TAB "Q = {max: 2200, beds: 2}; $(cat ~/.cdp/daft1.js)"`. `max` and `beds` also filter the home types inside buildings; leave them out with `Q = {}`. `ber: 'C3'` keeps that energy rating or better, and plain letters that might be. **Check the line "Filters the site used":** a filter missing there didn't work.
- **The type is often wrong.** Need a whole house, a bungalow or a cottage? Search by type, then once more without the type, or with `terms=bungalow`, and read the ones that might be it. The best one can be filed under something else.
- **More pages:** the same address with `&page=2`, one at a time
- **Read the best ones,** from the results page, up to 5 at a time: `js TAB "Q = {ids: [6743478, 6649574]}; $(cat ~/.cdp/daft2.js)"`. The IDs end the links. It gives the date first listed, lease, date available, furnishing, facilities, and what the text says about pets, rooms, sharing, bills and short lets. Add `find: 'garden|parking'` for other words. "STOPPED"? Don't try again.
- **Read the cheapest ones before you answer.** A "2 bed apartment" can be one room in a shared house, a student room or a let for a few months, and "no pets" is often only in the text. Shared homes: the list doesn't show that an ad wants only men or only women, is for weekdays only, or when the room is free. Not mentioned means: ask.
- **Tell the user:** price, beds, energy rating, address, date first listed, link, and how many pages you read

```js
(Q => { const p = JSON.parse(document.querySelector("#__NEXT_DATA__")?.textContent || "{}").props?.pageProps;
if (!p?.listings) return "NO LIST ON THIS PAGE: " + document.title;
let cut = 0, off = 0; const rank = b => /^[A-G]\d?$/.test(b || "") ? "ABCDEFG".indexOf(b[0]) * 10 + +(b[1] || 1) : 999;
const s = p.searchQuery, g = p.paging, day = ms => ms ? new Date(ms).toISOString().slice(0, 10) : "?", out = [];
const ber = b => b == 'SI_666' ? 'exempt' : b == 'BER_PENDING' ? 'pending' : /^[A-E]$/.test(b || '') ? b + ' (exact grade missing, check)' : b || '?', month = t => { const n = +(/€([\d,]+)/.exec(t || "")?.[1] || "").replace(/,/g, ""); return n ? /week/i.test(t) ? Math.round(n * 52 / 12) : n : null };
for (const { listing: l } of p.listings) {
  const units = l.prs?.subUnits?.length ? l.prs.subUnits : l.newHome?.subUnits?.length ? l.newHome.subUnits : [l];
  for (const u of units) { const m = month(u.price); if (Q.max && (!m || m > Q.max) || Q.beds && parseInt(u.numBedrooms) < Q.beds) { off++; continue } if (Q.ber && !(rank(u.ber?.rating || l.ber?.rating) <= rank(Q.ber))) { cut++; continue }
    out.push([u.price || "no price", /week/i.test(u.price) ? "= about €" + m + " per month" : "", u.numBedrooms, u.numBathrooms, u.floorArea ? u.floorArea.value + " m²" : "", u.propertyType || l.propertyType, "BER " + ber(u.ber?.rating || l.ber?.rating), l.title, (l.offers?.status == "CLOSED" ? "OFFERS CLOSED, probably sold, highest " + l.offers.highestOffer + " | " : "") + "ad renewed " + day(l.publishDate), l.featuredLevel == "FEATURED" ? "(paid placement)" : "", "https://www.daft.ie" + (u.seoFriendlyPath || l.seoFriendlyPath)].filter(Boolean).join(" | ")) } }
return document.title + "\nFilters the site used: " + [...s.ranges.map(r => r.name + " " + (r.from || "…") + "-" + (r.to || "…")), ...s.filters.concat(s.andFilters).map(f => f.name + " " + f.values.join("+")), s.terms && "words " + s.terms].filter(Boolean).join("; ") + "\n" + g.totalResults + " results, page " + g.currentPage + " of " + g.totalPages + (g.currentPage < g.totalPages ? ", next page: &page=" + (g.currentPage + 1) : "") + ". " + out.length + " homes below" + (off ? ", " + off + " left out: over your price, no price, or too few bedrooms" : "") + (cut ? ", " + cut + " left out: worse, exempt or no energy rating" : "") + "\n" + out.join("\n") })(Q)
```

```js
(async Q => { const nap = ms => new Promise(r => setTimeout(r, ms)), out = [];
const read = l => { const text = (l.description || "").replace(/\s+/g, " "), find = Q.find && [...text.matchAll(new RegExp(".{0,80}\\b(" + Q.find + ").{0,140}", "gi"))].slice(0, 5).map(m => m[0].trim()), hits = [...text.matchAll(/.{0,60}\b(pets?|dogs?|cats?|animals?|shar(e|ed|ing)|(single|double|en-?suite) room|room (to|for) rent|per (room|person)|students?|(fe)?males?|m[ae]n|wom[ae]n|gentlem[ae]n|lad(y|ies)|bills?|short.?term|long.?term|\d+ ?(-|to) ?\d+ months?|until)\b.{0,70}/gi)].map(m => m[0].trim()), high = (l.features || []).join("; "), all = high + ". " + text, o = l.offers, warn = [...all.matchAll(/.{0,60}\b(terms agreed|sale agreed|subject to contract|under offer|cash (buyers?|purchasers?|only|sale)|(sitting|existing|current|in situ|with) tenants?|tenants? (in situ|in place)|tenanted|currently (rented|let)|rent(al)? (is |was |set |last |of |income)|management (fee|charge)s?|service charges?|planning permission|mobile home)\b.{0,90}/gi)].map(m => m[0].trim());
return [l.title + " | " + l.price + " | " + [l.numBedrooms, l.numBathrooms, l.propertySize, l.propertyType].filter(Boolean).join(" | ") + (l.state == "PUBLISHED" ? "" : " | STATE: " + l.state), ...((l.propertyOverview || []).length ? [l.propertyOverview.map(o => o.label + ": " + o.text).join("; ")] : []), "Facilities: " + ((l.facilities || []).map(f => f.name || f).join(", ") || "none listed") + " | first listed " + (l.firstPublishDate || "?") + ", renewed " + (l.publishDate || "?") + " | BER " + (l.ber?.rating == "SI_666" ? "exempt" : l.ber?.rating == "BER_PENDING" ? "pending" : l.ber?.rating || "?") + (l.ber?.epi ? " (" + l.ber.epi + ")" : ""), ...(high ? ["Highlights: " + high] : []), ...(o ? [(o.status == "CLOSED" ? "OFFERS CLOSED, PROBABLY SOLD" : "Offers " + (o.status || "?").toLowerCase()) + ": highest " + (o.highestOffer || "none") + ", " + (o.offersCount || 0) + " bids"] : []), ...(l.category == "Buy" || /^for-sale/.test((l.seoFriendlyPath || "").replace(/^\//, "")) ? ["FOR BUYERS: " + (warn.join(" … ") || "nothing about a sale agreed, tenants, cash only or yearly fees: ask")] : []), "IN THE AD'S TEXT: " + (hits.join(" … ") || "nothing about pets, rooms, sharing, bills or short lets"), ...(find ? ["LOOKED FOR " + Q.find + ": " + (find.join(" … ") || "not mentioned")] : []), text.slice(0, Q.text || 350)].join("\n") };
for (const id of Q.ids.slice(0, 5)) { if (out.length) await nap(1500);
  const a = [...document.querySelectorAll("a[href]")].find(a => a.pathname.endsWith("/" + id)); if (!a) { out.push(id + ": not on this page"); continue }
  const r = await fetch(a.pathname), d = new DOMParser().parseFromString(await r.text(), "text/html"), n = d.querySelector("#__NEXT_DATA__");
  if (!r.ok || !n) { out.push("STOPPED at " + id + ": " + r.status + " " + d.title + ". Don't retry; tell the user."); break }
  const l = JSON.parse(n.textContent).props?.pageProps?.listing; out.push(l ? read(l) + "\n" + a.href : id + ": no longer listed") }
return out.join("\n\n") + (Q.ids.length > 5 ? "\n\nNOT READ: " + Q.ids.slice(5).join(", ") : "") })(Q)
```
