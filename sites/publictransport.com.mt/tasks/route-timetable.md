# Timetable of one route

publictransport.com.mt · 3 commands: open, read, close · checked 2026-12-24 · **ask the user about the terms first:** [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/mtroute" n ".js")}' FILE`
- **Open the route:** `open "https://www.publictransport.com.mt/route/44/"`. Night routes `N11`, Airport Direct `TD3`, express `X1A`
  - Don't know the number? All routes: `/routes-timetables-view-all-routes/`, or plan the trip
- **Read it,** both directions at once: `js TAB "Q = {day: '2027-01-02', stop: 'Mosta'}; $(cat ~/.cdp/mtroute1.js)"`
  - `day`: a date or `'Saturday'`. `stop`: the town in Maltese (`Mosta`, `Valletta`, `Ajruport`), or a stop's name or number; leave it out for the first and last stop. Optional: `after: '15:00'`, `before: '20:00'`
  - `from` and `to` instead of `stop`: on->off times of that ride
  - Not found? The command lists all stops, with the town in brackets
- **The day:** the page shows the coming 7 days, not a general week. A public holiday among them has its own times under that weekday, so don't use it for another week
- **After midnight** counts as the end of that day: Saturday 00:15 is in the night to Sunday
- **Detours:** `nav TAB https://www.publictransport.com.mt/latest-service-updates/`, then `js TAB "Q = {routes: ['41', 'TD13']}; $(cat ~/.cdp/mtroute2.js)"`. Read the dates and hours: many notices are for another day
- **Tell the user:** stop name and number, times, last bus back, and that these are planned times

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

```js
(Q => { const t = (document.querySelector("article")?.innerText || "").split(/\n+/).map(x => x.trim()).filter(x => x), all = t.map((x, i) => [x, t[i + 1] || ""]).filter(([x]) => /^(Detour|Stop Closure|ROUTES?\b)/i.test(x)); if (!/latest-service-updates/.test(location.pathname) || !all.length) return "WRONG PAGE or nothing loaded: " + location.href;
return `${all.length} notices read\n` + Q.routes.map(r => { const h = all.filter(([x]) => new RegExp(`\\b${r}\\b`, "i").test(x)); return `## ${r}: ` + (h.length ? "\n" + h.map(([x, y]) => (/^Detour/.test(x) ? "" : x + ": ") + y.replace(/^Buses on Routes? [\w ,]+? will be on detour/, "Detour")).join("\n") : "no notice") }).join("\n") })(Q)
```
