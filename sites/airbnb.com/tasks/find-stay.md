# Find a place to stay, or check one listing

airbnb.com · 2 commands, plus 2 per listing · checked 2026-12-24 · traps and terms: [map](../map.md)

- **First:** has the user approved going against the terms (see the map)? If not, ask now, before opening the site
- **Save the two commands** below without retyping them (`FILE` = this file):
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/airbnb" n ".js")}' FILE` (Windows: save the two blocks yourself)
- **Search:** `open` the address with every filter in it, then at once `js TAB "$(cat ~/.cdp/airbnb1.js)"`. It reads up to 5 pages itself, leaves out what doesn't fit, and lists the best rated first: rating (reviews), total, cancellation, name, address
  `/s/Riga--Latvia/homes?checkin=2027-02-12&checkout=2027-02-14&adults=2&min_bedrooms=1&room_types%5B%5D=Entire%20home%2Fapt&amenities%5B%5D=8&flexible_cancellation=true&guest_favorite=true&currency=EUR&price_max=200&price_filter_input_type=2&price_filter_num_nights=2`
  - 8 = kitchen. `price_max` = the total for all nights. `guest_favorite=true` keeps the well-rated places: leave it out if fewer than 3 fit
- **Check a listing:** `nav` to `/rooms/ID?check_in=2027-02-12&check_out=2027-02-14&adults=2`, then at once `js TAB "$(cat ~/.cdp/airbnb2.js)"`. It gives price, rooms, amenities, rules and the **exact cancellation deadline**
- **Both commands wait for the page themselves.** Don't add a pause. Check the first 3 that fit; open a 4th only if one of them fails
- **Tell the user:** that this is the best of the pages read, then the best 3 with total, rating, link and deadline, and anything missing, such as no smoke alarm
- **Stop and ask:** before saving, messaging or booking anything
- **Fallback:** `text TAB`

```js
(async () => { const all = s => [...document.querySelectorAll(s)], sleep = ms => new Promise(r => setTimeout(r, ms)), P = new URLSearchParams(location.search), found = new Map();
const nights = (new Date(P.get("checkout")) - new Date(P.get("checkin"))) / 864e5, max = P.get("price_max") * (P.has("price_filter_num_nights") ? 1 : nights) || Infinity;
const ids = () => all("[data-testid=card-container] a[href*=\"/rooms/\"]").map(a => a.getAttribute("href").match(/\d+/)[0]).join();
const until = async f => { for (let i = 0; i < 50 && !f(); i++) await sleep(200); return f() };
const free = P.get("flexible_cancellation") == "true"; let pages = 0, heading = "";
while (pages < 5 && await until(() => all("[data-testid=card-container]").length && /total/.test(all("[data-testid=card-container]").pop().innerText))) {
  pages++; heading ||= all("[data-testid=stays-page-heading]")[0]?.innerText.split("\n")[0] || "";
  for (const e of all("[data-testid=card-container]")) { const x = e.innerText, t = s => e.querySelector(`[data-testid=${s}]`)?.innerText.split("\n")[0] || "", num = m => +(m?.[1] || "0").replace(/,/g, "");
    const id = e.querySelector("a[href*=\"/rooms/\"]")?.getAttribute("href").match(/\d+/)[0], c = { r: num(x.match(/([\d.]+) out of 5/)), n: num(x.match(/, ([\d,]+) reviews?/)), p: num(x.match(/([\d,]+) total/)), f: /Free cancellation/.test(x), t: t("listing-card-name") };
    if (id && !found.has(id)) found.set(id, c) }
  const next = all("a[aria-label=Next]")[0], old = ids(); if (!next || pages == 5) break;
  next.click(); if (!await until(() => ids() && ids() != old)) break; await sleep(300) }
const ok = [...found].filter(([, c]) => c.p && c.p <= max && (c.f || !free)).sort(([, a], [, b]) => b.r - a.r || b.n - a.n);
return `${heading}; read ${pages} pages, ${found.size} places, ${ok.length} fit (up to ${max} in total${free ? ", free cancellation" : ""}); more pages: ${all("a[aria-label=Next]").length ? "yes" : "no"}. Best rated first:\n` + ok.slice(0, 12).map(([id, c]) => `${c.r || "new"} (${c.n}) | ${c.p} total | ${c.f ? "free cancellation" : "no free cancellation shown"} | ${c.t}${/studio/i.test(c.t) ? " (STUDIO?)" : ""} | /rooms/${id}`).join("\n") })()
```

```js
(async () => { const q = s => document.querySelector(s), sec = s => q(`[data-section-id=${s}]`), wait = async f => { const end = Date.now() + 12000; while (Date.now() < end && !f()) await new Promise(r => setTimeout(r, 200)) };
await wait(() => /total/.test(q("[data-testid=book-it-default]")?.innerText) && sec("POLICIES_DEFAULT")?.querySelector("button"));
const t = (e, n = 400) => [...new Set((e?.innerText || "not found").split(/\n+/))].join(" | ").slice(0, n), old = document.querySelectorAll("[role=dialog]").length;
const out = [document.title, t(q("[data-testid=book-it-default]")), t(sec("OVERVIEW_DEFAULT_V2")), "SLEEPING: " + t(sec("SLEEPING_ARRANGEMENT_WITH_IMAGES") || sec("SLEEPING_ARRANGEMENT_DEFAULT"), 150), "DESCRIPTION: " + t(sec("DESCRIPTION_DEFAULT"), 300) + (/studio/i.test(sec("DESCRIPTION_DEFAULT")?.innerText) ? " (SAYS STUDIO)" : ""), t(sec("AMENITIES_DEFAULT")), t(sec("REVIEWS_DEFAULT"), 160), t(sec("LOCATION_DEFAULT"), 120), t(sec("POLICIES_DEFAULT"), 600)];
[...sec("POLICIES_DEFAULT").querySelectorAll("button")].pop().click(); const d = () => [...document.querySelectorAll("[role=dialog]")].find(e => /refund/i.test(e.innerText)); await wait(d);
return [...out, "EXACT DEADLINE: " + t(d(), 700)].join("\n\n") })()
```
