# Find buses and prices

tpilet.ee · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/tpilet" n ".js")}' FILE`
- **Open the search:** `open "https://www.tpilet.ee/buy-ticket/results?departureStop=17028&destinationStop=17058&departureDate=2027-01-15&step=results"`
  - Stops: Tallinn 17028, Tartu 17058, Pärnu 8723, Narva 16404, Viljandi 12611, Riga 18859, Vilnius 18862 (all main coach stations)
  - Another stop, from any page of the site: `js TAB "Q = { find: 'Kuressaare' }; $(cat ~/.cdp/tpilet1.js)"` lists the numbers
- **Read all buses of the day,** at once: `js TAB "Q = { people: 2 }; $(cat ~/.cdp/tpilet1.js)"`. Optional: `sort: 'price'`
- **Tell the user:** total price, times, company, class, seats free, and the return rules from the map

```js
(async Q => { const nap = ms => new Promise(r => setTimeout(r, ms)), text = () => document.body.innerText.replace(/\n+/g, " | ").replace(/\s+/g, " ");
if (Q.find) { const a = await (await fetch("/api/TripSearch/Stops", { headers: { "x-user-language": "en" } })).json().then(j => Array.isArray(j) ? j : Object.values(j).find(Array.isArray)), k = Q.find.toLowerCase(), hit = a.filter(s => (s.cityName + " " + s.defaultName).toLowerCase().includes(k)).sort((x, y) => /coach station/i.test(y.defaultName) - /coach station/i.test(x.defaultName) || y.platforms.length - x.platforms.length); return hit.slice(0, 12).map(s => `${s.id} = ${s.defaultName}, ${s.cityName}, ${s.countryName}`).join("\n") || "no such stop" }
for (let i = 0; i < 100 && !/\d+ trips? found|no trips|not found|No results/i.test(text()); i++) await nap(250);
let last = ""; for (let i = 0; i < 20; i++) { await nap(500); const t = text(); if (t == last && !/loading/i.test(t)) break; last = t; scrollTo(0, document.body.scrollHeight) }
const t = text(), head = (t.match(/\d+ trips? found\.? \| [^|]*/) || ["NO TRIPS SHOWN: " + t.slice(100, 900)])[0], want = Q.people || 1, eur = x => parseFloat(x.replace(",", "."));
const cards = [...document.querySelectorAll("article")].map(a => ({ a, x: a.innerText.replace(/\s*\n+\s*/g, " | ").replace(/\s+/g, " ") })).filter(c => /^\d\d:\d\d \|/.test(c.x)); let shown = 0;
const rows = cards.map(({ a, x }) => { const time = x.match(/\b\d\d:\d\d\b/g), c = [...x.matchAll(/([A-Z][\w ]*class)(?: - (\d+))? \| ([\d.,]+) ?€.*?(\d+) seats?/g)].map(m => { const n = +(m[2] || 1); shown = n; return { cls: m[1], one: eur(m[3]) / n, seats: +m[4] } }); return { dep: time[0], arr: time[1], dur: (x.match(/\d+:\d\dh/) || [""])[0], c, price: Math.min(...c.map(k => k.one), Infinity), by: a.querySelector("img[alt]")?.alt || "", why: (x.match(/no presales|sold out|not available/i) || ["check the page"])[0], note: (x.match(/Boarding[^|]*/) || [""])[0] } });
const iso = new URL(performance.getEntriesByType("navigation")[0].name).searchParams.get("departureDate") || "", want2 = new Date(iso + "T12:00"), dm = (head.match(/(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December)/) || []); if (rows.length && (isNaN(want2) || !dm[1] || +dm[1] != want2.getDate() || dm[2] != want2.toLocaleString("en", { month: "long" }))) return `WRONG DAY: the page shows ${dm[0] || "no readable day"}, the address asks for ${iso || "no day"} (use departureDate=YYYY-MM-DD)`;
const list = Q.sort == "price" ? [...rows].sort((a, b) => a.price - b.price) : rows;
return `${head} | ${location.search}\n${rows.length} direct buses read. The page counts ${shown} passenger(s); prices below = total for ${want} adult(s), with the service fee of 0.65 per ticket\n` + list.map(r => `${r.dep} -> ${r.arr} | ${r.dur} | ${r.by} | ${r.c.map(k => `${k.cls} €${(k.one * want).toFixed(2)} (${k.seats} seats free${k.seats < want ? ", NOT ENOUGH" : ""})`).join(", ") || "NO PRICE: " + r.why}${r.note ? " | " + r.note : ""}`).join("\n") })(Q)
```
