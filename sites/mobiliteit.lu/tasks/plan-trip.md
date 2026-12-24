# Plan a trip

mobiliteit.lu · 3 commands: open, read, close · checked 2026-12-24, 2 jobs · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/mobiliteit" n ".js")}' FILE`
- **Open the search:** `open "https://cdt.hafas.de/nextgen/explore/tp/overview?start=A%3D1@O%3DEttelbruck, Gare@&dest=A%3D1@O%3DLuxembourg, Gare Centrale@&date=13.01.2027&time=08:00&timeSel=depart&language=en"`
  - `timeSel=arrive` = be there by that time. Always give day and time
  - Stops are "Town, Stop": `Esch-sur-Alzette, Gare`, `Luxembourg, Gare Centrale`, `Findel - Luxembourg Airport`, `Trier, Hauptbahnhof`. With only the town, the site picks some stop there
  - Street address: `A%3D2` instead of `A%3D1`, `Esch-sur-Alzette, Rue de l'Alzette 50`. A sight: `A%3D4`
- **Read,** at once: `js TAB "Q = {}; $(cat ~/.cdp/mobiliteit1.js)"`. It lists the trips and opens the best one: platforms, changes, walks, notices. Best = leaves last but is on time (`arrive`), or the first one shown (`depart`)
  - Other trips from the list, such as an earlier, safer one: the same command with `Q = {trip: '08:01, 08:31-09:57'}`, all in one go
  - Slow walker or a tight change? Look at the minutes after "Transfer", and what comes next if it is missed ("alternatives every 60 min")
  - More trips: `later: 4`, `earlier: 2` (how often to load more). Last trip of the day: search from 22:00 with `later: 4`
  - Filters, for this search only: `without: 'Trains'` (also `'Buses'`, `'Trams'`), `longer: true` (more time at changes). The answer has a "Filter" line
- **Over the border?** The list may show only trips by train, which need a train ticket without a price here. Search again with `without: 'Trains'` for the bus and its cheap ticket
- **Next search,** such as the way back: `nav TAB "ADDRESS"`, then read again
- **Tell the user:** times, lines, where to change and from which platform, the walk, and the ticket: free or not, see the map
- **The planner can show a stop that is closed.** For the lines you recommend, look at [check-disruptions.md](check-disruptions.md) if the user asks about works, or the trip is over the border or within days

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), C = "next-gen-connection-card", D = "next-gen-connection-detail-card", n = () => $$(C).length, until = async (f, s = 12) => { for (let i = 0; i < s * 4 && !f(); i++) await nap(250); return f() }, press = re => { const b = $$("button").find(x => re.test(x.innerText.trim() + "|" + (x.getAttribute("aria-label") || "")) && !x.disabled); b?.click(); return b };
const back = async () => { if ($$(D).length) { press(/\|Back$/); await until(() => !$$(D).length && n()); await nap(400) } }; await back();
const none = () => /No results could be found|No connection found/i.test(document.body.innerText); await until(() => n() || none(), 25); await nap(900); if (!n() && none()) return `NO RESULT: the site says "no connection found" for ${$$("input").slice(0, 4).map(i => i.value).join(", ")}. Far-off days have no timetable yet: try a nearer day`; if (!n()) return "NO TRIPS SHOWN (not proof that none exist): " + T(document.body).slice(0, 500);
const asked = new URL(performance.getEntriesByType("navigation")[0].name).searchParams, vals = $$("input").map(i => i.value), day = vals.find(v => /^\d\d\/\d\d(\/\d\d)?$/.test(v)) || "", time = vals.find(v => /^\d\d:\d\d$/.test(v)) || "", [d, m, y] = (asked.get("date") || "").split("."), arrive = asked.get("timeSel") == "arrive";
if (!y || (day != [d, m, y.slice(-2)].join("/") && !(day == d + "/" + m && y == new Date().getFullYear())) || time != asked.get("time")) return `WRONG DAY OR TIME: the site searched ${day || "today"} ${time || "now"}, the address says ${asked.get("date")} ${asked.get("time")}. Write DD.MM.YYYY and HH:MM`;
const plain = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), lost = [["start", 0], ["dest", 1]].flatMap(([k, i]) => { const name = (asked.get(k) || "").match(/@O=([^@]*)/)?.[1] || "", miss = name.split(/[\s,()\/.-]+/).filter(w => w.length > 3 && !plain(vals[i]).includes(plain(w))); return miss.length ? [`CHECK THE PLACE: you asked for "${name}", the site used "${vals[i]}"`] : [] });
if (!Q.trip && (Q.without || Q.longer)) { const S = l => $$("button[role=switch]").find(b => b.getAttribute("aria-label") == l), off = (Q.without || "").split(/[ ,]+/).filter(Boolean), old = $$(C)[0], fail = "FILTER NOT SET: use without: 'Trains', 'Buses' or 'Trams'";
 press(/^Options/); if (!await until(() => S("Longer changeover time"), 5)) return fail; $$("[role=button]").find(b => /^Public Transport\s+All$/.test(b.innerText.trim()))?.click(); if (!await until(() => S("Trains"), 5)) return fail;
 for (const l of off) { if (!S(l)) return fail; if (S(l).getAttribute("aria-checked") == "true") S(l).click(); await nap(300) } if (Q.longer) { S("Longer changeover time").click(); await nap(300) }
 if (off.some(l => S(l).getAttribute("aria-checked") != "false") || Q.longer && S("Longer changeover time").getAttribute("aria-checked") != "true") return fail; press(/^Confirm/); if (!await until(() => !old.isConnected, 10)) return "FILTER: the list did not reload"; await until(() => n() || none(), 25); await nap(900); window.luFilter = [...off.map(l => "without " + l.toLowerCase()), ...(Q.longer ? ["longer changes"] : [])].join(", "); if (!n()) return "NO RESULT with the filter: " + window.luFilter }
const read = () => $$(C).map(e => { const t = T(e), x = t.match(/From (\d\d:\d\d).*? to (\d\d:\d\d).*?, takes ((?:\d+ h ?)?(?:\d+ min)?)/) || [], on = T(e.querySelector("next-gen-badge-date")) || day, lines = (e.querySelector("[aria-label^='Connection Summary']")?.getAttribute("aria-label") || "").replace("Connection Summary ", "").split(", ").filter(Boolean), rides = lines.filter(l => !/^walk/i.test(l)).length;
 return { e, on, dep: x[1], arr: x[2], dur: (x[3] || "").trim(), lines, ch: Math.max(0, rides - 1), late: arrive && (x[2] > time || x[2] < x[1]), early: !arrive && x[1] < time && on == day, bad: /cancel|delay|disrupt|not possible/i.test(t) } });
const load = async re => { const c = n(); if (!press(re)) return false; await until(() => n() != c, 8); await nap(500); return n() != c };
if (!Q.trip) { for (let i = 0; i < (Q.earlier || 0); i++) if (!await load(/Earlier trips/i)) break; for (let i = 0; i < (Q.later ?? (arrive ? 4 : 1)); i++) { if (arrive && Q.later == null && read().some(r => r.late)) break; if (!await load(/Later trips/i)) break } }
const rows = read(), fit = rows.filter(r => !r.late && !r.early), show = r => `${r.on} | ${r.dep} -> ${r.arr}${r.arr < r.dep ? " (+1 day)" : ""} | ${r.dur} | changes: ${r.ch} | ${r.lines.join(", ")}${r.late ? " | TOO LATE" : ""}${r.bad ? " | DELAY OR CANCELLATION SHOWN" : ""}`;
const best = arrive ? [...fit].sort((a, b) => a.dep < b.dep ? 1 : -1)[0] : fit[0];
let out = Q.trip ? "" : `Searched: ${day} ${arrive ? "arrive by" : "leave from"} ${time}, ${vals[0]} -> ${vals[1]}\n${window.luFilter ? "Filter: " + window.luFilter + "\n" : ""}${lost.map(l => l + "\n").join("")}${rows.length} trips, not the whole day\n` + rows.map(show).join("\n") + "\n";
const words = e => { const c = [], w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t; while (t = w.nextNode()) { const s = t.data.replace(/\s+/g, " ").trim(); if (s && !t.parentElement.closest(".cdk-visually-hidden, svg, next-gen-connection-stops-group")) c.push(s) } return c.join(" ").replace(/ ?Show details| \d+ messages?/g, "").replace(/ Alternatives \((every [^)]*)\).*/, " (alternatives $1)") };
const own = l => [...new Set(l.map(T))].filter(x => !/^(RGT|AVL|CFL|TICE|Lux Luxtram|BUS$|HstBr$)/.test(x) || x.length > 60).join(" / ") || "none", M = "next-gen-combined-message-modal";
const wanted = Q.trip ? Q.trip.split(/[ ,]+/) : best ? [best.dep + "-" + best.arr] : []; if (!wanted.length) return out + "NO TRIP FITS: all are too late or too early";
for (const id of wanted) { await back(); const now = read(), pick = now.find(r => (r.dep + "-" + r.arr).startsWith(id)); if (!pick) { out += `\nNO TRIP ${id}. Shown: ${now.map(r => r.dep + "-" + r.arr).join(", ")}`; continue }
out += "\nDETAILS of " + show(pick); (pick.e.querySelector("[role=button]") || pick.e).click(); if (!await until(() => $$(D).length)) { out += "\nDETAILS DID NOT OPEN"; continue } await nap(700);
for (const e of $$(D)) { out += "\n- " + words(e); const b = e.querySelector("next-gen-combined-message-item"); if (!b) { const o = $$("next-gen-message-item", e); if (o.length) out += "\n  notices: " + own(o); continue }
 b.click(); if (await until(() => $$(M + " next-gen-message-item").length, 4)) { await nap(300); out += "\n  notices: " + own($$(M + " next-gen-message-item")); ($$(M + " next-gen-navigation-header-modal-close-button button")[0] || $$(M + " next-gen-navigation-header-modal-close-button")[0])?.click(); await until(() => !$$(M).length, 4) } else out += "\n  notices: NOT READ" } }
return out })(Q)
```
