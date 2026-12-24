# Find trains and prices

ltglink.lt · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/ltglink" n ".js")}' FILE`
- **Open the search:** `open "https://bilietas.ltglink.lt/journeys?oStop=17&dStop=16&fareClasses=BONUS_SCHEME_GROUP.ADULT%2C1&oDate=2027-01-15"`
  - The number after `ADULT%2C` = how many adults. Group ticket: add `&isGroupTicket=true`
  - Stops: Vilnius 17, Kaunas 16, Klaipėda 18, Šiauliai 22, Kretinga 19, Kaišiadorys 11, Marijampolė 203, Ignalina 178. Another stop: choose it in the form on `ltglink.lt/en` and read the address
- **Read all trains of the day,** at once: `js TAB "Q = {}; $(cat ~/.cdp/ltglink1.js)"`. Optional: `sort: 'price'`. It also shows the cheapest price on nearby days
- **Tell the user:** price for everyone, class, times, and the refund rules from the map

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), ROW = "li.journey-row";
const none = () => /Rezultatų nerasta/.test(document.body.innerText); let quiet = 0; for (let i = 0; i < 100 && !$$(ROW).length && quiet < 24; i++) { quiet = none() ? quiet + 1 : 0; await nap(250) }
if (!$$(ROW).length) return `NO TRAINS for ${location.search}\n${none() ? "The site says: not on sale, or no trip that day. Tickets open about 30 days ahead, so a later date is probably just not on sale yet" : "The page did not finish loading: " + T(document.body).slice(300, 900)}`;
let n = -1; for (let i = 0; i < 12 && $$(ROW).length != n; i++) { n = $$(ROW).length; await nap(500) }
for (let i = 0; i < 12 && !/NUO\s+[\d,]+/i.test(document.body.innerText); i++) await nap(250);
const num = s => parseFloat(s.replace(/[^\d,]/g, "").replace(",", ".")), shown = (T(document.body).match(/(?:Pir|Ant|Tre|Ket|Pen|Šeš|Sek)[a-zšė]*\.?, (\d\d-\d\d)/) || [])[1] || "", asked = new URL(performance.getEntriesByType("navigation")[0].name).searchParams.get("oDate") || "", rows = [], cost = (k, p) => ({ k: k[0], p: /\d/.test(p) ? num(p) : null });
for (const r of $$(ROW)) { const time = $$(".time", r).map(T), name = $$(".bus-stop-name", r).map(T), two = /persėd/i.test(T(r.querySelector(".trip-duration"))); let one, sec, plus = "";
 if (two) { const btn = r.querySelector(".place-class"), open = () => r.nextElementSibling?.tagName == "DIV" ? r.nextElementSibling.innerText.replace(/\s+/g, " ") : ""; if (!open()) btn?.click(); for (let i = 0; i < 20 && !/KLASĖ/.test(open()); i++) await nap(150); const t = open(), legs = t.split(/Persėdimo laikas/), get = (l, k) => { const m = l.match(new RegExp(k + " KLASĖ ([\\d,]+) €")); return m ? num(m[1]) : null }, f = legs.map(l => get(l, 1)), g = legs.map(l => get(l, 2)); sec = g.every(x => x) ? g.reduce((x, y) => x + y, 0) : null; one = f.some(x => x) && f.every((x, i) => x || g[i]) ? f.reduce((x, y, i) => x + (y || g[i]), 0) : null; plus = " | CHANGE at " + [...t.matchAll(/Persėdimo laikas (.*?min) (\d\d:\d\d) ([^\d]*?) (?=Vilnius-|Kaunas-|[A-ZŠŽČ][^ ]*-)/g)].map(m => `${m[3].trim()} (${m[1]}, next train ${m[2]})`).join(", ") + (one && f.some(x => !x) ? " | 1 class only on part of the trip" : "") }
 else { const c = $$(".place-class", r).map(b => cost(T(b.querySelector(".name")), T(b.querySelector(".price")))); one = c.find(x => x.k == "1")?.p; sec = c.find(x => x.k == "2")?.p }
 rows.push({ a: `${time[0]} ${name[0]} -> ${time.at(-1)} ${name.at(-1)}`, dur: T(r.querySelector(".trip-duration")).replace(/\(.*/, "").replace("val", "h"), min: Math.min(one || Infinity, sec || Infinity), c: !one && !sec ? (/IŠPARDUOTA/i.test(T(r)) ? "SOLD OUT" : "NO PRICE READ, check the page") : `1 class ${one ? "€" + one.toFixed(2) : "none"}, 2 class ${sec ? "€" + sec.toFixed(2) : "none"}`, plus }) }
const days = [...document.body.innerText.replace(/\s+/g, " ").matchAll(/(\d\d-\d\d) NUO ([\d,]+) €/gi)].map(m => `${m[1]} from €${m[2].replace(",", ".")}`), list = Q.sort == "price" ? [...rows].sort((a, b) => a.min - b.min) : rows;
if (!asked || (shown && !asked.endsWith(shown))) return `WRONG DAY: the page shows ${shown || "another day"}, the address asks for ${asked || "no day (use oDate=YYYY-MM-DD)"}`;
return `Day on the page: ${shown || "NOT FOUND, check it"} | ${location.search}\n${rows.length} trains. Price: total for all passengers in the search\n${days.length ? "CHEAPEST ON NEARBY DAYS: " + days.join("; ") + "\n" : ""}` + list.map(r => `${r.a} | ${r.dur} | ${r.c}${r.plus}`).join("\n") })(Q)
```
