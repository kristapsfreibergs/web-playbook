# Find buses, stops and prices

intercity-buses.com · 5 commands: open, read, notices twice, close · checked 2026-12-24, 4 jobs · traps: [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; Windows: save the blocks yourself), together with `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/icbus" n ".js")}' FILE`
- **Open the route:** `open "https://intercity-buses.com/en/routes/ROUTE/"`. One page has both directions:

| ROUTE | Between |
|---|---|
| `niclimnew` | Nicosia, Limassol |
| `niclarnew` | Nicosia, Larnaca |
| `nicpafnew` | Nicosia, Paphos |
| `nicparnew` | Nicosia, Ayia Napa, Paralimni |
| `larlimnew` | Larnaca, Limassol |
| `larparnew` | Larnaca, Ayia Napa, Paralimni |
| `limpafnew` | Limassol, Paphos |
| `parlimnew` | Paralimni, Ayia Napa, Limassol |
| `parpafnew` | Paralimni, Ayia Napa, Larnaca, Paphos, same bus, one a day, also weekends |
| `larlimpafnew` | Larnaca, Limassol, Paphos, same bus, Monday to Friday. "€ 5 + 5" = €10, no return ticket |

- **Read there and back at once:** `js TAB "Q = [{from: 'Nicosia', day: '2027-02-05', after: '08:00', before: '12:00'}, {from: 'Limassol', day: '2027-02-07'}]; $(cat ~/.cdp/icbus1.js)"`
  - `from` = the city where that direction starts. From Ayia Napa, use `Paralimni`
  - `after`, `before`: optional, time at the first stop
- **Another route?** `nav TAB`, then read. No direct bus that day? Look up both parts, mostly via Limassol (New Port), with 30 minutes or more between: arrival times are rough
- **Public holiday, or a trip in the next two weeks?** Check for moved stops and strikes: `nav TAB https://intercity-buses.com/en/news/`, then `js TAB "$(cat ~/.cdp/icbus2.js)"`. Read one with `nav TAB "https://intercity-buses.com/en/?p=NUMBER"` and the same command
  - Holiday far away? Read last time's notice for that day (25 March, 28 October: parades close central stops in the morning), only as a hint
- **You get everything on the page,** so no need for `text`. Cancelled departures are taken out. "off only" = nobody can get on there. `[1]` = takes another way
- **Discounts**: free up to 5 years; half price (returns too) from 6 to 18, for students, and with a Social Card. All, small children too, need a personal Motion card, made beforehand at a sales point; from 13 years with photo ID. Without the card: full price
- **Paying:** the driver sells full-price singles only, for cash. Returns: at sales points in Larnaca (open every day), Paphos, Limassol, Nicosia, Paralimni (closed Sundays and holidays; hours: `/en/ticket-prices-2/`). Not on the site: how long a return is valid, what the card costs
- **Tell the user:** day and kind of timetable, times and the stop they are for, rough travel time, price per person, where to get on, and any notice

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), tx = e => (e?.innerText || e?.textContent || "").replace(/\s+/g, " ").trim(), key = s => (s || "").toLowerCase().replace(/^paf(os)?/, "paphos").slice(0, 3);
const en = e => { const w = document.createTreeWalker(e, 4), o = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest('.ic-el,.el,[class*="route-status"],[class*="badge"]')) o.push(w.currentNode.data); return o.join(" ").replace(/\s+/g, " ").trim() }, P = ".dir-panel,.ic-direction-panel", dir = x => x.dataset.dir || x.dataset.direction;
const S = () => $$('[class$="-stop"]').filter(e => e.querySelector('[class$="-name"]')).map(e => tx(e.querySelector('[class$="-name"]')) + (/ALIGHTING/.test(tx(e)) ? " (off only)" : "")), words = s => s.toLowerCase().match(/[a-z]{3,}/g).filter(w => !/^(via|and|the|route|from|does|not|serve|agios|georgios)$/.test(w)).map(w => w.slice(0, 6));
for (let i = 0; i < 60 && !($$(P).length && S().some(x => /off only/.test(x))); i++) await nap(250); let cur = dir($$(P)[0] || document.body), first = S()[0];
if (!$$(P).length) return "NO TIMETABLE ON THIS PAGE: " + tx(document.body).slice(0, 400);
let H = null; try { H = (await (await fetch("/wp-json/intercity/v1/holidays")).json()).holidays } catch (e) {}
const city = { nic: "Nicosia", lim: "Limassol", lar: "Larnaca", pap: "Paphos", par: "Paralimni" }, out = [location.pathname + " | whole trip takes about " + (document.body.innerText.match(/duration of the journey:\s*([^\n]+?)( approx\w*)?\n/i)?.[1] || "NOT SHOWN")];
const fares = $$(".ic-fare-card.route tr").map(r => [en(r.querySelector(".ic-fare-name") || r), tx(r.querySelector(".ic-fare-price"))]).filter(f => /\d/.test(f[1])); out.push("Full price for one adult: " + (fares.map(f => f.join(" ")).join(", ") || "NOT SHOWN"));
for (const q of [].concat(Q)) { const d = new Date(q.day + "T12:00Z"); out.push("");
 if (!/^\d{4}-\d\d-\d\d$/.test(q.day || "") || isNaN(d) || d.toISOString().slice(0, 10) != q.day) { out.push(`WRONG DAY "${q.day}": write YYYY-MM-DD`); continue }
 const p = $$(P).find(x => key(dir(x)) == key(q.from)); if (!p) { out.push(`WRONG START "${q.from}": this page has ${$$(P).map(dir).join(", ")}`); continue }
 const tab = $$(".dir-tab,.ic-direction-tab").find(b => dir(b) == dir(p)), hol = H?.includes(q.day), w = d.getUTCDay(), days = $$("[data-day]", p).filter(x => /panel/.test(x.className)), want = hol || w == 0 ? ["sunday", "weekend"] : w == 6 ? ["saturday", "weekend"] : ["weekday"];
 const box = days.length ? days.find(x => want.some(k => x.dataset.day.startsWith(k))) : want[0] == "weekday" ? p : null;
 out.push(`${en(tab)} | ${d.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })} ${q.day}${hol ? ", PUBLIC HOLIDAY" : ""}${H?.some(h => h.slice(0, 4) == q.day.slice(0, 4)) ? "" : " | HOLIDAYS OF THAT YEAR NOT KNOWN"}`);
 if (!box) { out.push("NO DEPARTURES on this kind of day. This page only has: " + (days.map(x => x.dataset.day).join(", ") || "Monday - Friday")); continue }
 const head = days.length ? en($$("[data-day]", p).find(x => /tab/.test(x.className) && x.dataset.day == box.dataset.day)) : "MONDAY - FRIDAY", dm = q.day.slice(8) + "/" + q.day.slice(5, 7), off = [], moved = [], news = [];
 for (const b of $$(".icxc-box")) if (tx(b).includes(dm)) for (const l of $$(".icxc-l", b)) { const t = l.textContent.trim(); if (!t.startsWith(city[key(dir(p))] + " → " + city[key(dir(p).split("-")[1])])) continue; news.push(tx(b.querySelector(".icxc-h")) + " " + t); if (/not operat/.test(t)) off.push("all"); else if (l.querySelector("s")) $$("s", l).forEach(s => moved.push([s.textContent.trim(), s.nextElementSibling?.textContent.trim()])); else off.push(...(t.match(/\d\d:\d\d/g) || [])) }
 const T = $$(".time,.ic-time", box).map(e => ({ t: e.dataset.time || e.dataset.departure || en(e).match(/\d\d:\d\d/)?.[0], m: $$(".mark,.ic-mark,sup", e).map(tx).join(","), via: e.dataset.secondDeparture })).filter(x => !off.includes("all") && !off.includes(x.t)).map(x => { const m = moved.find(m => m[0] == x.t); return m ? { ...x, t: m[1], was: m[0] } : x }), show = T.filter(x => x.t >= (q.after || "00:00") && x.t <= (q.before || "99"));
 out.push(`Timetable used: ${head}. ${en(p.querySelector(".origin,.ic-origin-note") || p).replace(/^\W+/, "")}`, `${T.length} departures that day${q.after || q.before ? `, ${show.length} between ${q.after || "00:00"} and ${q.before || "24:00"}` : ""}: ` + (show.map(x => x.t + (x.m ? ` [${x.m}]` : "") + (x.via ? ` (leaves Limassol ${x.via})` : "") + (x.was ? ` (moved from ${x.was})` : "")).join(", ") || "NONE"));
 const notes = $$(".note,.ic-note-row,.notes p", box).map(en).filter(n => n && !(/^\d/.test(n) && !show.some(x => x.m.split(",").includes(n[0])))); if (notes.length) out.push("Marks: " + notes.join(" | ")); const bare = [...new Set(show.flatMap(x => x.m ? x.m.split(",") : []))].filter(k => !notes.some(n => n[0] == k)); if (bare.length) out.push("NOT EXPLAINED, look on the page: mark " + bare.join(", ")); news.forEach(n => out.push("NOTICE, already counted: " + n));
 if (dir(p) != cur) { tab.click(); for (let i = 0; i < 24 && S()[0] == first; i++) await nap(250); await nap(300) }
 if (dir(p) != cur && S()[0] == first) { out.push("Stops: NOT SHOWN for this direction"); continue } cur = dir(p); first = S()[0];
 const V = () => $$('button[class*="-var"]'), go = async b => { b?.click(); await nap(350); return S() }, base = await go(V().find(x => /^Normal/.test(tx(x)))); out.push(`Stops${V().length ? ", normal route" : ""}: ` + (base.join("; ") || "NOT SHOWN"));
 for (const n of notes) { const w = words(n), [best, hit] = V().filter(x => !/^Normal/.test(tx(x))).map(x => { const v = words(tx(x)), h = v.filter(y => w.includes(y)).length; return [x, h ? h - (v.length - h) / 9 : 0] }).sort((a, b) => b[1] - a[1])[0] || []; if (!hit) continue; const s = await go(best), a = s.filter(x => !base.includes(x)), b = base.filter(x => !s.includes(x)); out.push(`Mark ${n}: ${a.length ? "also " + a.join("; ") : "no extra stops"}${b.length ? " | NOT at " + b.join("; ") : ""}`) }
}
return out.join("\n") })(Q)
```

```js
(() => { const tx = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), seen = new Set(), id = e => (e.id + " " + e.className).match(/post-(\d+)/)?.[1];
if (!/\/news\/$/.test(location.pathname)) { const t = document.body.innerText.split(/Share this article/i).pop().split(/\nRelated Articles|\nRoutes\n|Select Other Route/)[0].replace(/\n\s*\n+/g, "\n").trim(); return t.slice(0, 3500) + (t.length > 3500 ? "\nCUT HERE, more with text" : "") }
const rows = [...document.querySelectorAll("article[id^=post-], .elementor-post, [class*=' post-']")].filter(e => e.querySelector("a[href]") && !/Latest Updates|Published on/.test(tx(e)) && !seen.has(id(e)) && seen.add(id(e))).map(e => `${id(e)} | ${tx(e).replace(/ ?Read more.*/, "").replace(/( [A-Z][a-z]+ \d{1,2}, 20\d\d).*/, "$1")}`);
return rows.length ? `${rows.length} newest notices (number | title, date it was posted)\n` + rows.join("\n") : "NO NOTICES FOUND: " + tx(document.body).slice(0, 400) })()
```
