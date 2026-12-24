# Plan a trip

wienmobil.at · 5 commands: open, read, nav, read works, close · checked 2026-12-24, 6 jobs, works command only by us · **ask the user about the terms first:** [map](../map.md)

- **Save both commands** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/wienmobil" n ".js")}' FILE`
- **Open** `https://www.wienmobil.at/en/routes`. Leave the cookie window alone
- **Read all trips of the job with one command:** `js TAB "Q = [{from: 'Stephansplatz', to: 'Schönbrunn', day: '2027-01-20', time: '09:00'}]; $(cat ~/.cdp/wienmobil1.js)"`
  - More trips, such as the way back: add another `{...}` to the list
  - Need a detour or a change at a certain stop? Two entries: A to B, then B to C
  - Last trip at night? Add entries after midnight with the next day's date, such as `00:30` and `02:00`. In the night to Saturday the metro ran all night
  - `arrive: true` = be there by that time. `stepfree: true` = no stairs. `n: 6` = six trips (normally 5; the site gives no more at once, so ask again with a later time)
  - Places: stops, addresses with house number, or sights, in German: `Hauptbahnhof`, `Flughafen Wien`, `Schloss Schönbrunn`, `Mariahilfer Straße 120`
- **Check** the "From" and "To" lines: the right place? If not, write one of the "Others" exactly
- **Always read the announced works,** the planner leaves them out: `nav TAB https://www.wienerlinien.at/web/wl-en/infrastructure-modernisation/construction-sites`, then `js TAB "W = ['U3', '1']; $(cat ~/.cdp/wienmobil2.js)"` with all lines you want to recommend
  - Works on your line and day? The exact stops are on the sheet, a picture: `nav TAB SHEET#view=FitH,620&toolbar=0`, then `shot`. Without `#...` you see the top with the dates
  - Is your part of the line closed? Don't recommend it. Take another trip from the list or go through another stop, and tell the user the planner is wrong there
- **What it shows:** planned times for the asked day, in Vienna time; walking = all walking and changing together. It reads a few trips around the time, not the whole day. `[...]` after a line = another company than Wiener Linien
- **Tell the user:** times, lines with direction, changes, walking, notices that matter, and the link

```js
(async QQ => { const nap = ms => new Promise(r => setTimeout(r, ms)), notes = new Map(), other = new Map(), Z = "Europe/Vienna", norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/strasse|str\./g, "str"), words = s => norm(s).split(/[^a-z0-9]+/).filter(w => w && !/^(wien|vienna)$/.test(w));
const get = async u => { const r = await fetch(u); if (!r.ok) throw `SITE ERROR ${r.status}: ${/^(403|429)$/.test(r.status) ? "blocked, stop here and tell the user" : "try again once"}`; return r.json() };
const at0 = x => x.locationGroupType == "station" ? x.externalId : x.coordinates.lat + "," + x.coordinates.lng;
const loc = (d, o) => new Intl.DateTimeFormat("en-GB", { timeZone: Z, ...o }).format(new Date(d)), hm = d => loc(d, { hour: "2-digit", minute: "2-digit" }), dayOf = d => loc(d, { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
const utc = (day, time) => { const g = new Date(`${day}T${time}:00Z`), p = loc(g, { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }).match(/\d+/g); return new Date(2 * g - Date.UTC(p[2], p[1] - 1, p[0], p[3], p[4])) };
const one = async Q => { const out = []; const place = async (label, q) => { q = q.replace(/\s*\(.*\)/, ""); const l = (await get("/api/search?google=false&s=" + encodeURIComponent(q))).filter(x => x.externalId), show = x => x.title + (x.address ? ` (${x.address})` : "") + ` [${x.locationGroupType}]`, w = words(q), hit = l.filter(x => { const t = words(x.title + " " + x.address); return w.every(y => t.includes(y)) }), soft = l.filter(x => { const t = norm(x.title + " " + x.address); return w.every(y => t.includes(y)) }), inV = x => /wien/i.test(x.title + " " + x.address) && !/\b[2-9]\d{3} |\b1[3-9]\d\d /.test(x.title + " " + x.address), best = hit.find(inV) || soft.find(inV) || hit[0] || soft[0];
 if (!best) throw `PLACE NOT FOUND: "${q}". The site only offers: ${l.slice(0, 6).map(show).join("; ") || "nothing"}. Ask the user or try the German name`;
 out.push(`${label}: ${show(best)}. Others: ${l.filter(x => x != best).slice(0, 3).map(show).join("; ")}`); if (!inV(best)) out.push(`  !! ${label.toUpperCase()} IS NOT IN VIENNA. If the user means Vienna, this is wrong: take the nearest house number or stop from the list below, and say so. In Vienna: ${l.filter(inV).slice(0, 6).map(show).join("; ") || "nothing found"}`); if (best.locationGroupType == "address" && words(best.title).some(x => /[a-z]{2}/.test(x) && !w.includes(x))) out.push(`  !! NOT EXACTLY "${q}". Check the place; a neighbouring house number may be nearer to what the user means`); await nap(500); return best };
try { if (!/^\d{4}-\d\d-\d\d$/.test(Q.day || "") || !/^\d\d:\d\d$/.test(Q.time || "")) return "Give day: 'YYYY-MM-DD' and time: 'HH:MM' (Vienna time)";
const a = await place("From", Q.from), b = await place("To", Q.to), at = utc(Q.day, Q.time).toISOString();
const j = await get("/api/routes?" + new URLSearchParams({ origin: at0(a), destination: at0(b), [Q.arrive ? "arrivalTime" : "departureTime"]: at, walkSpeed: "normal", wheelchairAccessible: !!Q.stepfree, lineType: "all", embed: "trafficInformation", limit: Math.min(Q.n || 5, 6), types: "", routeKey: "public-transport" }));
const R = j.routes || [], link = "https://www.wienmobil.at/en/routes?" + new URLSearchParams({ mobilityType: "PT", requestDate: at, arrivalDeparture: Q.arrive ? "arrival" : "departure", start: a.coordinates.lat + "," + a.coordinates.lng, startType: a.locationGroupType, startExternalId: a.externalId, startTitle: a.title, destination: b.coordinates.lat + "," + b.coordinates.lng, destinationType: b.locationGroupType, destinationExternalId: b.externalId, destinationTitle: b.title });
out.push(`Asked: ${Q.arrive ? "arrive by" : "leave from"} ${dayOf(at)} ${hm(at)} Vienna time${Q.stepfree ? ", step-free" : ""}`);
if (!R.length) return out.join("\n") + "\nNO TRIPS RETURNED. The timetable may not reach that day yet: try the same weekday nearer to today before you say there is none";
for (const r of R) { out.push(`\n${dayOf(r.departureTime)} | ${hm(r.departureTime)} -> ${hm(r.arrivalTime)}${dayOf(r.arrivalTime) != dayOf(r.departureTime) ? " (+1 day)" : ""} | ${Math.round(r.duration.inSeconds / 60)} min | ${r.transfers || 0} changes | walking ${r.legs.filter(l => !l.line).reduce((s, l) => s + (l.distance?.inMeters || 0), 0)} m${dayOf(r.departureTime) != dayOf(at) ? " | OTHER DAY THAN ASKED" : ""}${Q.arrive && new Date(r.arrivalTime) > new Date(at) ? " | ARRIVES TOO LATE" : ""}${r.obstructed ? " | SITE SAYS OBSTRUCTED" : ""}`);
 for (const l of r.legs) { const m = Math.round(l.duration.inSeconds / 60); out.push(l.line ? `  ${hm(l.departureTime)} ${(l.line.type?.name || "").replace(" Service", "")} ${l.line.name}${/wiener linien/i.test(l.line.operator?.name || "") ? "" : ` [${l.line.operator?.name || "operator not shown"}]`} to ${l.headsign}: ${l.from.name} -> ${l.to.name} ${hm(l.arrivalTime)} (${(l.numOfIntermediateStops || 0) + 1} stops)` : `  ${l.type} ${m} min, ${l.distance?.inMeters ?? "?"} m: ${l.from.name || "start"} -> ${l.to.name || "destination"}`);
  for (const t of l.trafficInformation || []) if (t.start <= l.arrivalTime && (!t.end || new Date(t.end) > new Date(l.departureTime) - 5 * 864e5)) { const n = notes.get(t.id) || { t, on: new Set() }; n.on.add(l.line?.name); notes.set(t.id, n) } else other.set(t.id, `${t.headline} (${t.start > "1990" ? dayOf(t.start) : "no start given"} to ${t.end ? dayOf(t.end) : "open"})`) } }
out.push(`Link for the user: ${link}`); return out.join("\n") } catch (e) { return out.join("\n") + "\n" + (e.stack || e) } };
const plain = h => { const d = document.createElement("div"); d.innerHTML = (h || "").replace(/<(p|br|\/h2)[^>]*>/g, " "); return d.textContent.replace(/\s+/g, " ").trim() }, res = [];
for (const Q of [QQ].flat()) { res.push(await one(Q)); await nap(1500) }
return res.join("\n\n==========\n") + `\n\nNotices for the lines above, valid then or ended up to 5 days before: read the dates (${notes.size}):\n` + [...notes.values()].map(({ t, on }) => `- ${[...on].join(", ")} [${/aufzug|elevator|lift/i.test(JSON.stringify(t.categories)) ? "LIFT OUT OF ORDER" : t.type}] ${t.headline} (${t.start > "1990" ? dayOf(t.start) : "no start given"} to ${t.end ? dayOf(t.end) : "no end given" + (t.type == "disruption" && new Date(t.start) > Date.now() - 2 * 864e5 ? ", probably only today" : "")}): ${plain(t.message).slice(0, /elevator|barrier/i.test(t.message + t.headline) ? 1600 : 600)}`).join("\n") + `\nNot valid at your time, so left out (${other.size}): ` + [...other].filter(([k]) => !notes.has(k)).map(x => x[1]).join("; ") })(Q)
```

```js
(L => { const m = document.querySelector("main") || document.querySelector("#main-content") || document.body, t = m.innerText.replace(/\n\s*\n+/g, "\n");
const from = t.search(/^.*construction sites\n(?=.*🚧)/m), rest = from < 0 ? t : t.slice(from), end = rest.search(/^Renewal of tunnel|^Get in touch/m), all = (end > 0 ? rest.slice(0, end) : rest).split("\n");
const secs = []; for (const s of all) { if (/^(?!🚧).+🚧/.test(s) && !/until the end of service/.test(s)) secs.push([s]); else if (secs.length) secs[secs.length - 1].push(s) }
if (!secs.length) return "WORKS NOT FOUND ON THE PAGE. Read it with text and tell the user if you can't check";
const has = (x, l) => /^\d/.test(l) ? new RegExp(`\\b(lines?|trams?|bus(es)?)\\b[^.\\n]*\\b${l}\\b`, "i").test(x) : new RegExp(`\\b${l}\\b`).test(x);
const links = [...m.querySelectorAll("a")].filter(a => /information sheet/i.test(a.innerText)).map(a => a.href); let k = 0;
return `Announced works (${secs.length}), full text for lines ${L.join(", ")}:\n` + secs.map(s => { const x = s.join("\n"), n = (x.match(/View information sheet/g) || []).length, u = links.slice(k, k += n); return L.some(l => has(x, l)) ? `\n## ${x}\nSheets: ${u.join(" , ") || "none"}` : `\n## ${s[0]} (other lines)` }).join("\n") })(W)
```
