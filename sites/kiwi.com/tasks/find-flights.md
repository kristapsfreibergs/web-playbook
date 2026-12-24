# Find flights

kiwi.com · 3 commands: open, read, close · checked 2026-12-24 · traps: [map](../map.md)

- **Ask:** from, to, dates (exact or flexible), how many adults and children, which bags, and whether changing planes or airports is fine
- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/kiwi" n ".js")}' FILE`
- **Open the search.** Everything is in the address, so don't fill in the form or answer the cookie window:
  `open "https://www.kiwi.com/en/search/results/riga-latvia/barcelona-spain/2027-05-10/2027-05-17?sortBy=price&adults=2&bags=1.1-1.0-"`
  - Places: `city-country` in English, such as `london-united-kingdom`
  - Dates: `2027-05-10`, or a range `2027-05-01_2027-05-31`. The way back: a date, a range, a number of nights `3-5`, or `no-return`
  - People: `adults=2&children=1`
  - Bags: one `CABIN.CHECKED-` for each person. `1.1-1.0-` = the first has a cabin and a checked bag, the second a cabin bag
  - Stops: `stopNumber=0~true` direct, `1~true` at most one, `1~false` also without a night stopover
  - No change of airport: `allowDifferentStationConnection=false`
  - Order: `sortBy=price`, `duration` or `quality`
- **Read the results,** at once: `js TAB "Q = {}; $(cat ~/.cdp/kiwi1.js)"`. In 10 to 20 seconds: the cheapest trips, with times, airlines, stops, the bags in the price, warnings, and rough prices on nearby dates. `show: 8` and `more: 2` (how often to load more) are optional
- **Who operates a flight, and waiting times:** click the trip's card; they are in the "Trip details" window
- **Another search:** `nav TAB "ADDRESS"`, then the same command
- **Tell the user:** total price for everyone, bags included, times, stops, any self-transfer or airport change, and the address of the search

```js
(async Q => { const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim();
const CARD = "[data-test=ResultCardWrapper]", moreButton = () => $$("button").find(b => /^(load|show) more/i.test(T(b)));
const count = () => $$(CARD).length, until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < ms; await nap(200)) if (f()) return true; return false };
performance.setResourceTimingBufferSize(5000);
const answers = () => performance.getEntriesByType("resource").filter(r => /ItinerariesQuery/.test(r.name)), last = () => Math.max(0, ...answers().map(r => r.responseEnd));
const finished = await until(() => count() && moreButton() || last() && performance.now() - last() > 9000, 50000);
for (let i = 0; i < (Q.more ?? 2) && moreButton(); i++) { const c = count(); scrollTo(0, 0); await nap(150); moreButton()?.scrollIntoView({ block: "center" }); if (!await until(() => count() > c, 6000)) break; await until(moreButton, 6000); await nap(300) }
const more = !!moreButton();
const time = e => (e?.getAttribute("datetime") || "").slice(0, 16).replace("T", " ");
const cards = $$(CARD).map(c => {
  const legs = $$("[data-test=ResultCardSectorWrapper]", c).map(s => { const t = $$("[data-test=TripTimestamp] time", s), p = $$("[data-test=stationName]", s).map(T), d = $$("[role=status] time", s).map(T)[0], air = [...new Set($$("[data-test=ResultCardCarrierLogo] img", s).map(i => i.title))].join(" + "); return `${p[0]} ${time(t[0])} -> ${p.at(-1)} ${time(t.at(-1))}, ${d}, ${T($("[data-test^=StopCountBadge]", s)) || "stops not shown"}, ${air}` });
  const bag = k => T($(`[data-test=BaggageBreakdown${k}]`, c)) || "?", price = T($("[data-test=ResultCardPrice]", c));
  return { price, legs, bags: `bags in the price, for all passengers: ${bag("PersonalItem")} small personal, ${bag("CabinBag")} cabin, ${bag("CheckedBag")} checked`, note: T($("[data-test=ResultCardBadges]", c)).replace(/^[\d\s?]+/, ""), left: T(c).match(/\d+ seats? left/)?.[0] } });
const days = $$("[data-test=QuickNavigationButton]").map(b => [T($("[data-test=QuickNavigationDate]", b)), T($("[data-test=QuickNavigationPrice]", b))]).filter(x => /\d/.test(x[1])).map(x => x.join(" "));
const tabs = $$("[data-test^=SortBy-], [data-test^=ActiveSorter]").map(T).filter(Boolean), where = decodeURIComponent(location.pathname.split("/results/")[1] || location.pathname) + " " + decodeURIComponent(location.search);
if (!cards.length) return "NO FLIGHTS SHOWN for " + where + "\n" + T($("[data-test=SearchResultsView]") || document.body).slice(-500) + "\nOTHER DATES: " + (days.join("; ") || "none shown");
return `${finished ? "" : "THE SEARCH WAS NOT FINISHED: run this again\\n"}${document.title} | ${where}\n${cards.length} trips read, ${more ? "there are more (dearer ones, if sorted by price)" : "no more shown"}. ${tabs.join("; ")}\nOTHER DATES (rough prices, can be out of date): ${days.join("; ") || "not shown"}\n` + cards.slice(0, Q.show || 8).map((c, i) => `${i + 1}. ${c.price} | ${c.legs.join(" || ")} | ${c.bags} | ${c.note}${c.left ? " | " + c.left : ""}`).join("\n") })(Q)
```
