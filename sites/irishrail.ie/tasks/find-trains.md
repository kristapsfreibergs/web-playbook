# Find trains and fares

irishrail.ie · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/irishrail" n ".js")}' FILE`
- **Open the search:** `open "https://irishrail.hafas.cloud/?language=en_IE&S=Dublin%20Heuston&Z=Cork&date=20.01.2027&Number_adults=1&start=1"`
  - Return trip, both ways on one page: add `&journey_mode=return&retDate=22.01.2027`
  - More people: `Number_adults=2`, `Number_children=1` (5 to 18), `Number_students=1` (students and 19 to 25). No adult: `Number_adults=0`. A seat for a child under 5: `seat-only-adults=1`
  - With a bike: `&bicycle-availability=on` ([bike rules](https://www.irishrail.ie/en-ie/travel-information/bicycle-information-for-rail-travel): the space on InterCity trains must be booked online, some trains have only two, at most 1.80 m long, 86.5 cm wide, tyres 65 mm. The fares were the same as without a bike)
  - Leave the time out: the page then has the whole day. `Dublin` alone works too: the site picks the right Dublin station
- **Read it,** at once: `js TAB "Q = {after: '09:00', ret: {after: '15:00'}}; $(cat ~/.cdp/irishrail1.js)"`. All optional, `Q = {}` shows everything: `after`, `before` (departure), `arriveBy`, `direct: true`; the same inside `ret` for the way back
- **It prints** every train with changes, all fares and notices such as track work, plus the cheapest fare for the days around it. No need to open trip details or to click a fare. The cheapest fare of a day may be on another train: to compare days, `nav TAB` to the other date and read again
- **Price = one way, for everyone together.** Return trip: add the two ways
- **Tell the user:** times, changes, price for everyone, what the fare allows (rules in the map), and any warning the command printed

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText ?? "").replace(/\s+/g, " ").trim(), ITEM = ".lyr_itemResults[id]", NONE = ".lyr_noTpResults", A = new URL(performance.getEntriesByType("navigation")[0].name).searchParams;
let n = -1; for (let i = 0; i < 70; i++) { const c = $$(ITEM + "," + NONE).length; if (c && c == n) break; n = c; await nap(300) }
if (!$$(ITEM).length) return `NO TRAINS SHOWN for ${A.get("S")} -> ${A.get("Z")} on ${A.get("date")}. The page says: ` + (T(document.querySelector(NONE)) || "nothing. Is the date written DD.MM.YYYY, and are both stations right? " + $$("[class*=rror]").map(T).filter(Boolean).join(" "));
const MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), min = x => { const [h, m] = x.split(":").map(Number); return h * 60 + m }, warn = [], out = [], bike = document.querySelector("#HFS_setBikeFilter")?.checked;
const people = T(document.querySelector("#HAF_PassengerSelectButton")).match(/^\d+/)?.[0], kinds = [["Number_adults", "adults", "1"], ["Number_children", "children 5-18"], ["Number_students", "students / 19-25"], ["free-travel-pass-adults", "free travel pass"], ["seat-only-adults", "seat only"]].map(([k, l, d]) => [+(A.get(k) ?? d ?? 0), l]).filter(x => x[0]), want = kinds.reduce((s, x) => s + x[0], 0);
if (want != people) warn.push(`WRONG PEOPLE: the page counts ${people}, the address asks for ${want}`);
const part = async (letter, day, box, f) => { const name = letter == "R" ? "RETURN" : "OUTWARD", items = $$(ITEM).filter(e => e.id.includes("_" + letter + "-")), days = $$(box + " .lyr_dateChooserDay"), sel = T(days.find(e => e.matches(".lyr_selected"))?.querySelector(".lyr_dateChooserDayName")), [d, m, y] = day.split(/[./]/).map(Number), [, sd, sm] = sel.split(" ");
 if (!d || +sd != d || sm != MON[m - 1]) warn.push(`WRONG DAY: the page shows ${sel || "no day"}, the address asks for ${day || "nothing"}. Write DD.MM.YYYY, not in the past`);
 if (!items.length) { out.push(name + ": NO TRAINS SHOWN"); return }
 const plain = x => x.normalize("NFD").replace(/[^a-z ]/gi, "").toLowerCase(), said = letter == "R" ? [A.get("Z"), A.get("S")] : [A.get("S"), A.get("Z")];
 $$(".lyr_stationRow", items[0]).map(T).forEach((x, i) => { if (!plain(x).includes(plain(said[i] || "?").split(" ")[0])) warn.push(`WRONG STATION? The address says ${said[i]}, the page searched ${x}`) });
 let shift = 0, last = 0; const rows = items.map(e => { const [dep, arr] = $$(".lyr_plantime", e).map(T), [a, b] = $$(".lyr_stationRow", e).map(T); if (min(dep) < last - 60) shift++; last = min(dep);
  return { e, dep, arr, a, b, shift, dur: T(e.querySelector(".lyr_dur")), ch: T(e.querySelector(".lyr_change")), live: $$(".lyr_realtime span:not(.lyr_srOnly)", e).map(T).filter(Boolean).join(" / "), fares: $$(".lyr_priceButton", e).map(b => { const left = T(b.querySelector(".lyr_seatsLeftIndication")); return T(b.querySelector(".lyr_priceName")) + " " + (T(b.querySelector(".lyr_price")).replace(/ /g, "") || T(b.querySelector(".lyr_soldOut")).replace(/^Ticket /, "") || "?") + (left ? ` (${left.replace(/ seats? available/, " left")})` : "") }).join(" | ") || "NO FARE, the page says: " + T(e.querySelector(".lyr_connectionPriceBlock")) } });
 const ok = rows.filter(r => (!f.after || min(r.dep) >= min(f.after)) && (!f.before || min(r.dep) <= min(f.before)) && (!f.arriveBy || (min(r.arr) <= min(f.arriveBy) && min(r.arr) > min(r.dep))) && (!f.direct || /direct/i.test(r.ch)));
 const news = {}; for (const r of ok.slice(0, 40)) { const h = r.e.querySelector(".lyr_tpConnectionDetailsHolder"); if (!T(h)) r.e.querySelector(".lyr_showDetailsButton").click(); for (let i = 0; i < 20 && !h.querySelector(".hfs_arrival"); i++) await nap(150);
  const L = $$("[id^=HFS_TPSection]", h).map(s => [T(s.querySelector(".hfs_time")), T(s.querySelector(".hfs_arrival .hfs_time")), T(s.querySelector(".hfs_arrival .hfs_station"))]); $$(".hfs_him_box", h).map(T).filter(t => t && !/^Longer stay/.test(t)).forEach(t => (news[t] ??= new Set()).add(r)); r.legs = L.slice(0, -1).map((l, i) => `${l[2]} ${l[1]}, on at ${L[i + 1][0]}`).join("; ") }
 const euro = (t, k) => +(t.match(new RegExp(k + " €([\\d.]+)")) || [])[1] || 0; if (ok.some(r => euro(r.fares, "Low") > euro(r.fares, "Full") && euro(r.fares, "Full"))) warn.push(`NOTE: ${name.toLowerCase()}, Full is cheaper than Low on some trains, and it can be cancelled for free`);
 out.push(`${name} ${sel} ${y}: ${rows[0].a} -> ${rows[0].b}. ${rows.length} trains listed, ${ok.length} fit`, "Cheapest fare per day: " + days.map(e => T(e).replace(" from ", " ").replace(/(€\d+\.) /, "$1")).join(", "),
  ...Object.entries(news).map(([t, d]) => `NOTICE (${d.size == ok.length ? "all these trains" : [...d].map(r => r.dep).join(", ")}): ${t}`), ...(ok.length > 40 ? ["Notices and changes were read for the first 40 trains only: narrow the times"] : []),
  ...ok.map(r => `${r.shift ? "NEXT DAY " : ""}${r.dep} -> ${r.arr}${min(r.arr) < min(r.dep) ? " (+1 day)" : ""} | ${r.dur} | ${r.ch.replace(/^Direct.*/, "direct")}${r.legs ? ": " + r.legs : ""} | ${r.fares}${bike && !r.e.querySelector("img[title*='Prebooked bic']") ? " | no bike sign on this train" : ""}${r.live ? " | live: " + r.live : ""}${rows[0].a != r.a || rows[0].b != r.b ? ` | ${r.a} -> ${r.b}` : ""}`)) };
await part("C", A.get("date") || A.get("outDate") || "", "#HFS_TpOutDateChooser", Q); if (A.get("journey_mode") == "return") await part("R", A.get("retDate") || "", "#HFS_TpRetDateChooser", Q.ret || {});
return [...warn, `Price = one way, for all ${people} together (${kinds.map(x => x.join(" ")).join(", ")})${document.querySelector("#HFS_setBikeFilter")?.checked ? `. BIKE SPACE is ticked: the page shows no number of free spaces, so this does not prove there is room` : ""}`, ...out].join("\n") })(Q)
```
