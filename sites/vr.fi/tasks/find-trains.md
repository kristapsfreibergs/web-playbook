# Find trains and prices

vr.fi · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/vr" n ".js")}' FILE`
- **Open the search:** `open "https://www.vr.fi/en/single-ticket-outbound-search-results?from=HKI&to=TKU&outboundDate=2027-01-15"`
  - More people: add `&passengers[0][type]=ADULT&passengers[1][type]=ADULT`
  - Codes: Helsinki HKI, Helsinki Airport LEN, Tampere TPE, Turku TKU, Oulu OL, Rovaniemi ROI, Jyväskylä JY, Kuopio KUO, Lahti LH, Joensuu JNS, Vaasa VS, Seinäjoki SK, Pori PRI, Kajaani KAJ, Lappeenranta LR, Kemi KEM, Kemijärvi KJÄ, Kolari KLI
  - Another station: `js TAB '(async () => { const j = await (await fetch("/api/trpc/station.getStations?input=%7B%22locale%22%3A%22en-FI%22%7D")).json(); return Object.values((j.result.data.json || j.result.data).stations).map(s => s.name + "=" + s.abbreviation).join(", ") })()'`
- **Read all trains of the day,** at once: `js TAB "Q = {}; $(cat ~/.cdp/vr1.js)"`. Optional: `sort: 'price'`, `direct: true`, `after: '15:00'`, `before: '20:00'` (departure)
- **Tell the user:** price for everyone, times, changes, and the change and cancel rules from the map

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), ITEM = "[data-testid=connection-list-item]";
for (let i = 0; i < 80 && !$$(ITEM).length; i++) await nap(250);
let n = -1; for (let i = 0; i < 20 && ($$(ITEM).length != n || $$(ITEM).some(e => !/€|sold out|not available/i.test(T(e)))); i++) { n = $$(ITEM).length; await nap(400) }
if (!n || n < 1) return "NO TRAINS SHOWN: " + T(document.querySelector("main") || document.body).slice(0, 700);
const part = (e, k) => T(e.querySelector(`[data-testid^="connection-list-item__${k}"]`)).replace(/^.*(Departure|Arrival|Travel) time:? ?/, "").replace(/^[ ,]+|[ ,]+$/g, ""), body = T(document.body), head = (body.match(/Outbound: .*?(?=\d{1,2}:\d\d)/) || [""])[0];
const rows = $$(ITEM).map(e => ({ dep: part(e, "time_departure"), arr: part(e, "time_arrival"), dur: part(e, "duration"), via: part(e, "transferCount"), trains: part(e, "train-list").replace(/ , /g, " + "), price: parseFloat((T(e).match(/€\s?([\d.,]+)/) || [])[1]?.replace(",", "")) || null, note: (T(e).match(/(Many|Few|\d+) seats? left|sold out|[^,€]*sold out/i) || [""])[0] }));
const min = x => { const [h, m] = x.split(":").map(Number); return h * 60 + m }, dayShift = rows.reduce((d, r, i) => { if (i && min(r.dep) < min(rows[i - 1].dep) - 60) d++; r.next = d; return d }, 0), ok = rows.filter(r => (!Q.after || min(r.dep) >= min(Q.after)) && (!Q.before || min(r.dep) <= min(Q.before)) && (!Q.direct || /direct/i.test(r.via))), list = Q.sort == "price" ? [...ok].sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9)) : ok;
return `${head} | ${location.search}\n${rows.length} trains, ${ok.length} fit. Price = everyone together, Eko class, no extras\n` + list.map(r => `${r.next ? "NEXT DAY " : ""}${r.dep} -> ${r.arr}${min(r.arr) < min(r.dep) ? " (+1 day)" : ""} | ${r.dur} | ${r.via} | ${r.trains} | ${r.price ? "€" + r.price.toFixed(2) : "no price"} ${r.note}`).join("\n") })(Q)
```
