# Plan a trip

rejseplanen.dk · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/rejseplan" n ".js")}' FILE`
- **Open the search** with plain station names: `open "https://www.rejseplan.dk/web/explore/tp/overview?start=A%3D1@O%3DEsbjerg%20St.@&dest=A%3D1@O%3DAalborg%20St.@&date=20.01.2027&time=08:00&timeSel=depart"`
  - `timeSel=arrive` = be there by that time
  - Names as in Danish: `Aarhus H`, `Odense St.`, `København H`, `Aalborg St.` Check in the answer's address that the site found the right place
- **Read the trips,** at once: `js TAB "Q = {}; $(cat ~/.cdp/rejseplan1.js)"`. Optional: `later: 3`, `earlier: 2` (how often to load more trips)
- **For the trip you recommend,** click it once: platforms and minutes for each change
- **Tell the user:** times, travel time, lines and changes, and any notices

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), C = "next-gen-connection-card", asked = new URLSearchParams(location.search), n = () => $$(C).length;
for (let i = 0; i < 100 && !n(); i++) await nap(250); await nap(900); if (!n()) return "NO TRIPS SHOWN: " + document.body.innerText.replace(/\s+/g, " ").slice(0, 700);
const vals = $$("input").map(i => i.value), day = vals.find(v => /^\d\d\/\d\d(\/\d\d)?$/.test(v)) || "", [d, m] = (asked.get("date") || "").split(".");
if (!d || !m || !day.startsWith(d + "/" + m)) return `WRONG DAY: the site searched ${day || "now"}, the address says ${asked.get("date")}. Write the date as DD.MM.YYYY`;
const load = async (re, times) => { for (let k = 0; k < times; k++) { const c = n(), b = $$("button").find(x => re.test(x.innerText + (x.getAttribute("aria-label") || ""))); if (!b) return; b.click(); for (let i = 0; i < 32 && n() == c; i++) await nap(250); await nap(400) } };
await load(/Earlier trips/i, Q.earlier || 0); await load(/Later trips/i, Q.later ?? 1);
const rows = $$(C).map(e => { const p = e.innerText.split(/\n+/).map(x => x.trim()).filter(Boolean), t = p.join(" | "), x = t.match(/From (\d\d:\d\d).*? to (\d\d:\d\d).*?takes ([^|]*)/) || [], own = p.filter(y => /^\d\d:\d\d$/.test(y)), rest = p.slice(p.findIndex(y => /^From /.test(y)) + 1), lines = rest.filter((y, i) => y != rest[i - 1] && /\w/.test(y)), dep = x[1] || own[0], arr = x[2] || own.at(-1), on = e.querySelector("next-gen-badge-date")?.innerText.trim() || day;
 return `leaves ${on} | ${dep} -> ${arr}${arr < dep ? " (+1 day)" : ""} | ${(x[3] || "").trim()} | ${lines.filter(y => !/^\d+ messages?$|^Longer stay/i.test(y)).length - 1} changes | ${lines.join(", ")}${/delay|cancel/i.test(t) ? " | DELAY OR CANCELLATION SHOWN" : ""}` });
return `Searched: ${day} ${vals.find(v => /^\d\d:\d\d$/.test(v)) || ""} (${asked.get("timeSel") || "depart"}), ${vals[0]} -> ${vals[1]}\n${rows.length} trips, in the site's order\n` + rows.join("\n") })(Q)
```
