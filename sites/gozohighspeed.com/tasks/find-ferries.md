# Find ferries and fares

gozohighspeed.com · 3 commands: open, read, close · checked 2026-12-24, 2 jobs · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/gozo" n ".js")}' FILE`
- **Open the fares:** `open "https://gozohighspeed.com/pages/fares"`
- **Read all trips in one go,** there and back, at once: `js TAB "Q = ['Valletta > Gozo 2027-02-03 08:00-12:00', 'Gozo > Valletta 2027-02-03 17:00-']; $(cat ~/.cdp/gozo1.js)"`
  - Each line: from > to, day, and if you like the hours of departure (`08:00-`, `-12:00`). For the hours of arrival write `arrive -12:00`
  - Places: Valletta, Sliema, Bugibba, Gozo
- It prints the notice of the day, the sailings on sale with seats left, the fares of those routes, and the price of extras (pet, bicycle). Add up the fares for the user's group
- **"NOTHING FOUND"?** `nav TAB https://gozohighspeed.com/pages/schedule`, then `text TAB`: the regular timetable. Say that it isn't confirmed for that day
- **Tell the user:** times, travel time, total price for everyone and which card or ID to bring, the notice if it's about their day, and the rules that matter from the map (they come from the site's conditions, FAQ, pet and bicycle pages, so no need to open those again). Sailings can change with the sea: check the notice again on the day

```js
(async Q => { const nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), PLACES = ["Valletta", "Sliema", "Bugibba", "Gozo"], out = [], used = new Set();
for (let i = 0; i < 40 && !document.querySelector("table"); i++) await nap(250);
const box = () => [...document.querySelectorAll("[role=alert]")].map(T).join(" ").replace(/^×\s*/, ""); for (let i = 0; i < 16 && !box(); i++) await nap(250);
const now = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Malta" }).slice(0, 16).replace(" ", "T"), clean = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
out.push("NOTICE ON THE SITE NOW: " + (box() || "none shown"));
for (const [k, line] of Q.entries()) { const m = line.match(/^\s*(.+?)\s*>\s*(.+?)\s+(\d{4}-\d\d-\d\d)\s*(arrive)?\s*(?:(\d\d:\d\d)?-(\d\d:\d\d)?)?\s*$/); if (!m) { out.push(`\nNOT UNDERSTOOD: "${line}". Write: Valletta > Gozo 2027-02-03 08:00-12:00`); continue }
 const [a, b] = [m[1], m[2]].map(p => PLACES.find(x => clean(x) == clean(p))), day = m[3], [arr, lo, hi] = [m[4], m[5] || "00:00", m[6] || "23:59"];
 if (!a || !b || a == b || [a, b].sort().join() == "Bugibba,Valletta" || [a, b].sort().join() == "Sliema,Valletta") { out.push(`\nNO SUCH ROUTE: ${m[1]} > ${m[2]}. Routes: Valletta - Gozo, Sliema - Gozo, Bugibba - Gozo, Sliema - Bugibba`); continue }
 used.add([a, b].sort().join()); if (k) await nap(2500);
 const r = await fetch(`/api/Trip?departingHarbor=${a}&arrivingHarbor=${b}&date=${day}`), name = new Date(day + "T12:00").toLocaleDateString("en-GB", { weekday: "long" });
 if (r.status != 200 && r.status != 404) { out.push(`\nSITE ERROR ${r.status} for ${line}. Stop if it says blocked`); continue }
 const all = r.status == 200 ? await r.json() : []; if (!all.length) { out.push(`\n${a} > ${b}, ${name} ${day}: NOTHING FOUND. Not on sale yet, suspended, or in the past: the site doesn't say which`); continue }
 const wrong = all.find(t => !t.departingTime.startsWith(day) || t.departingHarbour != a || t.arrivalHarbour != b); if (wrong) { out.push(`\nWRONG DAY OR ROUTE: the site gave ${wrong.tripName} ${wrong.departingTime}`); continue }
 const hm = x => x.slice(11, 16), ok = all.filter(t => { if (arr && t.arrivingTime.slice(0, 10) > day) return !m[6]; const x = hm(arr ? t.arrivingTime : t.departingTime); return x >= lo && x <= hi });
 out.push(`\n${a} > ${b}, ${name} ${day}: ${all.length} sailings that day, ${ok.length} in your hours. First ${hm(all[0].departingTime)}, last ${hm(all.at(-1).departingTime)}`);
 for (const t of ok) out.push(`${hm(t.departingTime)} -> ${hm(t.arrivingTime)}${t.arrivingTime.slice(0, 10) > day ? " (+1 day)" : ""} | ${(new Date(t.arrivingTime) - new Date(t.departingTime)) / 6e4} min | ${t.voyages.length > 1 ? "stops at " + t.voyages.slice(1).map(v => v.departureHarbor) + ", same boat | " : "direct | "}${Math.min(...t.voyages.map(v => v.seatsEconomy))} seats left${t.departingTime < now ? " | ALREADY LEFT" : ""}`) }
const fares = {}; for (const t of document.querySelectorAll("table")) { let p = t, h; while (p && !h) { p = p.parentElement; h = p?.querySelector("h4") } const key = T(h).split("⇄").map(x => x.trim()).sort().join(), rows = [...t.rows].map(r => [...r.cells].map(T)); if (used.has(key)) (fares[key] ??= [T(h) + ":"]).push("  " + rows[0][0].replace(/(Children|Infants)/, "$1 ") + " = " + rows.slice(1).map(r => r[0] + " " + r[1]).join("; ")) }
if (used.size) out.push("\nFARES, one person, one way", ...(Object.keys(fares).length ? Object.values(fares).flat() : ["NOT FOUND: open /pages/fares and run again"]));
if (used.size) { const x = await fetch("/api/Supplements"), l = x.ok ? await x.json() : []; out.push("\nEXTRAS in the booking form, price each: " + (l.map(e => `${e.supplementName} ${e.amount ? "€" + e.amount.toFixed(2) : "free"}`).join("; ") || "NOT FOUND")) }
return out.join("\n") })(Q)
```
