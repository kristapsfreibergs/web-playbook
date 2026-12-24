# Plan a trip from A to B

publictransport.com.mt · 7 commands: open, read, 2 for a change, 2 for detours, close · checked 2026-12-24, 2 jobs · **ask the user about the terms first:** [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/mtbus" n ".js")}' FILE`
- **Open the search** with coordinates, day and time in Malta: `open "https://www.publictransport.com.mt/journey-planner/?departureCoords=35.8497,14.4954&destinationCoords=35.90843,14.50512&departure=Airport&destination=Sliema&date=2027-01-02&time=14:00"`
  - Airport 35.8497,14.4954 · Valletta bus station 35.89499,14.50841 · Sliema Ferries 35.90843,14.50512 · St Julian's 35.91921,14.49180 · Buġibba 35.95447,14.41964 · Mdina 35.88473,14.40344 · Mosta 35.90977,14.42594 · Ċirkewwa ferry 35.98795,14.32864 · Golden Bay 35.93387,14.34446 · Għadira Bay 35.96945,14.35064 · Marsaxlokk 35.84109,14.54528 · Marsaskala 35.86282,14.56971 · Birgu 35.88945,14.51980 · Dingli Cliffs 35.85214,14.38537 · Blue Grotto 35.82161,14.45656 · Ħaġar Qim 35.82685,14.44310 · Popeye Village 35.96094,14.34115 · Mater Dei Hospital 35.90179,14.47639 · University (Msida) 35.90241,14.48358
  - Gozo: Mġarr ferry 36.02422,14.29883 · Victoria 36.04323,14.24128 · Ramla Bay 36.06146,14.28411 · Xlendi 36.03072,14.21773 · Dwejra 36.04691,14.19091
  - **Another place?** First `open "https://www.publictransport.com.mt/journey-planner/"`, then `js TAB "Q = {find: ['Mosta Rotunda', 'Marsalforn']}; $(cat ~/.cdp/mtbus2.js)"`. Check that the place it found is the right one, then `nav` to the search
- **Read all trips,** at once: `js TAB "Q = {}; $(cat ~/.cdp/mtbus1.js)"`. The command waits by itself. The page shows only the first 5, this reads all (3 to 9)
  - Return, later bus, another day: `nav TAB` with a new address, then read again
  - **The planner leaves out trips.** Only expensive TD buses? Search again 20 to 40 minutes later, then stop looking and say so
  - **Be there by a time?** The site can't search that. Search from about 90 minutes before
- **Times at a change,** only for the trip you recommend, one page per bus: `nav TAB https://www.publictransport.com.mt/route/31/`, then `js TAB "Q = {day: '2027-01-02', from: 'Bugibba - 2529', to: 'Sptar 3 - 1177', after: '09:00', before: '11:00'}; $(cat ~/.cdp/mtbus4.js)"`. Prints on->off for every bus. Write the stops as the planner does. Trip without changes? Skip this
- **Detours:** `nav TAB https://www.publictransport.com.mt/latest-service-updates/`, then `js TAB "Q = {routes: ['41', 'TD13']}; $(cat ~/.cdp/mtbus3.js)"`. Read the dates and hours: many notices are for another day
- **Tell the user:** when to leave, stop name and number, route, changes, arrival, walking, and the fare from the map. Say these are planned times

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.textContent || "").replace(/\s+/g, " ").trim(), NONE = /No journeys have been found/i;
const u = new URL(performance.getEntriesByType("navigation")[0].name).searchParams, g = k => u.get(k) || "", min = x => { const [h, m] = x.split(":").map(Number); return h * 60 + m }, clock = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
for (let i = 0; i < 60 && !$$(".routes-list a").length && !NONE.test(T(document.body)); i++) await nap(250);
const day = g("date"), at = g("time"), now = new Date().toLocaleString("sv", { timeZone: "Europe/Malta" }).slice(0, 16), good = /^\d{4}-\d\d-\d\d$/.test(day) && /^\d\d:\d\d$/.test(at), head = `Asked in the address: ${g("departure")} -> ${g("destination")}, ${good ? new Date(day + "T12:00").toDateString() : "NO DAY"} from ${at}`;
if (!good) return head + "\nWRONG ADDRESS: write date=YYYY-MM-DD and time=HH:MM";
if (!g("departureCoords") || !g("destinationCoords")) return head + "\nWRONG ADDRESS: departureCoords and destinationCoords are missing";
if (`${day} ${at}` < now) return head + `\nTHAT TIME HAS PASSED (Malta: ${now}). The site then shows trips from now, not from the time asked`;
const cards = $$(".routes-list a"); if (!cards.length) return head + "\nNO TRIPS: " + (NONE.test(T(document.body)) ? "the site says none were found. Too far ahead, or no bus near one of the places" : "the page looks different: " + T(document.querySelector("article")).slice(-300));
const leg = c => T(c).replace(/View Stops ▼.*$/i, "").replace(/^Departure /, "").replace(/^(.* - \d+) (.+?) (\d+) stops? \((\d+ min)\)/, "at $1 take BUS $2 ($3 stops, $4)").replace(/Walk ([\d.]+) ?(k?m) \((\d+) min\)/, "walk $1 $2 ($3 min)").trim();
const rows = cards.map(a => { const [dep, arr] = T(a.querySelector(".route-time")).split(" - "), walk = +(T(a.querySelector(".route-icons")).match(/^(\d+)'/) || [0, 0])[1]; return { dep, arr, bus: clock(min(dep) + walk), dur: T(a.querySelector(".route-duration")), legs: $$(`.line-container[data-target-id="${a.dataset.index}"] .detail-card`).map(leg), d: (min(dep) - min(at) + 1470) % 1440 - 30, e: (min(arr) - min(dep) + 1440) % 1440 } }).sort((a, b) => a.d + a.e - b.d - b.e);
const first = Math.min(...rows.map(r => r.d)), tags = r => (r.legs.slice(1, -1).some(l => /walk [\d.]+ km/.test(l)) ? " | CHECK: long walk between buses, a ferry may be hidden here" : "") + (/BUS (Airport Direct|TD)/.test(r.legs.join()) ? " | TD BUS: own, higher fare" : "");
return `${head}\n${rows.length} trips, first to arrive on top. Times are door to door, walking included\n` + (first > 60 ? `NOTHING EARLIER: the first trip starts ${first} min after the time asked\n` : "") + rows.map(r => `${r.dep} -> ${r.arr}${min(at) + r.d >= 1440 ? " (NEXT DAY)" : r.arr < r.dep ? " (arrives next day)" : ""} | ${r.dur} | first bus about ${r.bus} | ${r.legs.filter(l => /take BUS/.test(l)).length - 1} changes | ${r.legs.join(" > ")}${tags(r)}`).join("\n") })(Q)
```

```js
(async Q => { if (!window.google?.maps?.places) return "OPEN THE PLANNER PAGE FIRST: /journey-planner/"; const S = new google.maps.places.PlacesService(document.createElement("div")), out = [];
for (const q of Q.find) { const r = await new Promise(ok => S.textSearch({ query: q + ", Malta" }, (l, s) => ok(s == "OK" ? l : s))); out.push(typeof r == "string" ? `${q}: NOT FOUND (${r})` : `${q}: ` + r.slice(0, 2).map(p => `${p.geometry.location.lat().toFixed(5)},${p.geometry.location.lng().toFixed(5)} = ${p.name}, ${p.formatted_address}`).join("  OR  ")); await new Promise(r => setTimeout(r, 900)) }
return out.join("\n") })(Q)
```

```js
(Q => { const t = (document.querySelector("article")?.innerText || "").split(/\n+/).map(x => x.trim()).filter(x => x), all = t.map((x, i) => [x, t[i + 1] || ""]).filter(([x]) => /^(Detour|Stop Closure|ROUTES?\b)/i.test(x)); if (!/latest-service-updates/.test(location.pathname) || !all.length) return "WRONG PAGE or nothing loaded: " + location.href;
return `${all.length} notices read\n` + Q.routes.map(r => { const h = all.filter(([x]) => new RegExp(`\\b${r}\\b`, "i").test(x)); return `## ${r}: ` + (h.length ? "\n" + h.map(([x, y]) => (/^Detour/.test(x) ? "" : x + ": ") + y.replace(/^Buses on Routes? [\w ,]+? will be on detour/, "Detour")).join("\n") : "no notice") }).join("\n") })(Q)
```

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.textContent || "").replace(/\s+/g, " ").trim(), low = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), min = x => { const [h, m] = x.split(":").map(Number); return h * 60 + m + (h < 4 ? 1440 : 0) };
for (let i = 0; i < 40 && !$$(".direction-tabs").length; i++) await nap(250);
const line = location.pathname.split("/").filter(Boolean).pop(), dirs = $$(".direction-tabs"); if (!dirs.length) return `NO TIMETABLE for route ${line}: ` + T(document.querySelector("article")).slice(-300);
const week = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "), day = /^\d{4}-/.test(Q.day || "") ? week[new Date(Q.day + "T12:00").getDay()] : Q.day, out = [`Route ${line}, ${day ? day + (Q.day != day ? " " + Q.day : "") : "NO DAY GIVEN, all days"}. Times when the bus is at each stop. The page shows the coming 7 days, so a public holiday in them changes its weekday`], inTime = x => (!Q.after || min(x) >= min(Q.after)) && (!Q.before || min(x) <= min(Q.before));
let hits = 0; const lost = [];
dirs.forEach((b, i) => { const all = $$(`.route-timetable-days[data-direction="${i}"] option`), opts = all.filter(o => !day || T(o).includes(day)); out.push(`\n## ${T(b)}`); if (!opts.length) return out.push(`NO BUSES ON ${day}. Days shown: ` + all.map(T).join(" / "));
for (const o of opts) { let town = ""; const stops = $$(`.container.route-direction-${i}.day-${o.value} .station`).map(s => { const name = T(s.querySelector(".station-name")), times = $$(".time", s).filter(x => /:/.test(T(x))); if (!times.length) town = name; return { name: `${name} (${town})`, t: times.map(T), trip: Object.fromEntries(times.map(x => [x.dataset.routeTime, T(x)])) } }).filter(s => s.t.length);
 const hit = q => { const n = (String(q).match(/\d{3,}$/) || [])[0], byNo = n ? stops.filter(s => s.name.includes(`- ${n} `)) : [], word = low(q).replace(/ - \d+$/, ""); return byNo.length ? byNo : stops.filter(s => low(s.name).includes(word)).concat(n ? stops.filter(s => low(s.name).startsWith(word.split(" ")[0])) : []) }, names = stops.map(s => s.name).join(" · ");
 if (Q.from && Q.to) { const F = hit(Q.from), G = hit(Q.to), after = (g, f) => stops.indexOf(g) > stops.indexOf(f), a = F.find(f => G.some(g => after(g, f))), z = a && G.find(g => after(g, a));
  if (!a) out.push(F.length && G.length ? "the other way round" : (lost.push(names), `${F.length ? Q.to : Q.from} is not on this way`));
  else hits++, out.push(`${T(o)}: on at ${a.name}, off at ${z.name}, ${a.t.length} buses, last ${a.t.at(-1)}\n` + (Object.keys(a.trip).filter(k => z.trip[k] && inTime(a.trip[k])).map(k => `${a.trip[k]}->${z.trip[k]}`).join("  ") || "none in that time")); continue }
 const want = Q.stop ? hit(Q.stop) : [stops[0], stops.at(-1)].filter(Boolean); out.push(`${T(o)} | ${stops.length} stops`); if (!want.length) lost.push(names), out.push(`${Q.stop} is not on this way`); else hits++;
 for (const s of want) out.push(`${s.name}: ${s.t.length} buses, first ${s.t[0]}, last ${s.t.at(-1)}${Q.after || Q.before ? ` | ${Q.after || "start"} to ${Q.before || "end"}` : ""} | ${s.t.filter(inTime).join(" ") || "none in that time"}`) } });
return out.join("\n") + (!hits && lost.length ? "\n\nSTOP NOT FOUND. All stops: " + [...new Set(lost.join(" · ").split(" · "))].join(", ") : "") })(Q)
```
