# Plan a trip, with ticket prices

bkk.hu · 3 commands: open, search, close (+2 for prices) · checked 2026-12-24, 2 jobs · traps: [map](../map.md)

- **Save both commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/bkk" n ".js")}' FILE`
- **Open** `https://go.bkk.hu/` and leave the cookie window alone: it isn't in the way
- **Search,** all in one: `js TAB "Q = {from: 'Keleti pályaudvar', to: 'Memento Park', date: '2027-01-16', time: '10:00', arrive: true}; $(cat ~/.cdp/bkk1.js)"`. Takes about 10 seconds and prints up to 4 trips with every line, stop and walk
  - `arrive: true` = be there by that time. Without it: leave at that time
  - Optional: `lowfloor: true` (wheelchair, pram), `prefer: 'transfers'` or `'walk'` (fewest changes, least walking)
  - Places: stop names in Hungarian work at once; sights in English or Hungarian, or an address. Airport: `Liszt Ferenc Airport 2`. Zoo: `Állatkert`
  - Read the lines `from:` and `to:`. "WHICH PLACE", or a wrong one? Add `toPick: 3` (or `fromPick`) with its number
  - The user leaves a building or must be inside one, such as a station or concert hall? Search for the building (its name or address with `fromPick` or `toPick`): from a stop the walk is left out
  - Next trip: the same command on the same page, 3 seconds later
- **Prices,** if asked: `nav TAB https://bkk.hu/en/tickets-and-passes/prices/`, then `js TAB "Q = {}; $(cat ~/.cdp/bkk2.js)"`. Optional: `find: 'airport|suburban'` (also finds rarer tickets). Compare single tickets (one for each ride; the metro lines together count as one), 30- or 90-minute tickets (one for each trip) and travelcards. A direct trip with a longer walk can be cheaper. The rules are in the [map](../map.md)
- **Tell the user:** when to leave, each line with its direction and stop, changes, walking, arrival, any NOTICE, and that times are planned times

How to read it:
- A number in the first line of a trip that is missing in its steps is another line on the same stretch: take whichever comes first
- "Low-floor" is shown for each line. Not shown means the site doesn't promise it
- One good search for each trip is enough. The site shows only a few trips. For earlier or later ones, search again with another time

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/[\s\u200b]+/g, " ").trim(), HM = /^\d\d:\d\d$/, m = t => t.replace(/([\d.,]+) ft\b/g, (x, n) => Math.round(parseFloat(n.replace(/,/g, "")) * 0.3048) + " m").replace(/([\d.]+) mi\b/g, (x, n) => Math.round(n * 1609) + " m").replace(/ hour\(s\)/g, " h").replace(/ minute(\(s\))?/g, " min");
if (location.host != "go.bkk.hu") return "WRONG PAGE: open https://go.bkk.hu/ first";
if (!/^\d{4}-\d\d-\d\d$/.test(Q.date || "") || !HM.test(Q.time || "")) return "GIVE date: 'YYYY-MM-DD' and time: 'HH:MM'";
const go = async a => { history.pushState({}, "", a); dispatchEvent(new PopStateEvent("popstate", { state: {} })); await nap(500) }, boxes = () => $$("input[role=combobox]"), out = [], P = {};
const day = s => /^\d{8}$/.test(s || "") ? s.replace(/(....)(..)(..)/, "$1-$2-$3") : "", meta = performance.getEntriesByType("resource").map(r => r.name).find(x => /\/metadata\.json/.test(x)), v = meta ? await fetch(meta, { cache: "force-cache" }).then(r => r.json()).then(j => j.data.entry).catch(() => ({})) : {}, end = day(v.validityEnd), full = day(v.completeValidityEnd);
if (end && Q.date > end) return `NO TIMETABLE for ${Q.date} yet: the site has timetables up to ${end}`;
if (full && Q.date > full) out.push(`CAREFUL: the site calls its timetable complete only up to ${full}. For ${Q.date} trips can be missing or still change`);
for (const x of [40, 60, 90]) { (document.querySelector("canvas") || document.body).dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: x, clientY: x })); await nap(200) } // wakes the page: it pauses after 3 minutes without use
await go("/"); for (let i = 0; i < 60 && boxes().length < 3; i++) await nap(250);
if (boxes().length < 3) return "FORM NOT SHOWN: " + T(document.body).slice(0, 500);
for (const [k, i] of [["from", 1], ["to", 2]]) { const e = boxes()[i], low = t => t.toLowerCase().trim(); let o = [], same = 0, last = "";
 e.focus(); e.click(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, Q[k]); e.dispatchEvent(new Event("input", { bubbles: true }));
 for (let j = 0; j < 48 && same < 2; j++) { await nap(250); o = $$("li[role=option]"); const t = o.map(T).join(); same = o.length && t == last ? same + 1 : 0; last = t }
 if (!o.length) return `PLACE NOT FOUND: "${Q[k]}". Try the Hungarian name, a nearby stop, or an address`;
 const list = o.map((x, n) => `${n + 1} ${T(x)}`), name = o.map(x => low(x.innerText.split("\n")[0])), want = low(Q[k]), stop = o.map((x, n) => /^\d{4}$/.test(T(x).slice(name[n].length).trim())), find = f => name.findIndex((x, n) => f(x, n)), best = [find((x, n) => x == want && stop[n]), find((x, n) => x.startsWith(want) && stop[n]), find((x, n) => x == want && /Budapest/.test(T(o[n]))), o.length == 1 ? 0 : -1].find(n => n >= 0) ?? -1, pick = Q[k + "Pick"] ? Q[k + "Pick"] - 1 : best;
 if (!o[pick]) return `WHICH PLACE is "${Q[k]}"? No stop has that name. The site offers:\n${list.join("\n")}\nAdd ${k}Pick: NUMBER, or try another name, a nearby stop, or an address`;
 out.push(`${k}: ${T(o[pick])}` + (o.length > 1 ? ` | other places: ${list.filter((x, n) => n != pick).slice(0, 3).join("; ")}` : "")); o[pick].click();
 for (let j = 0; j < 20 && !new URLSearchParams(location.search).get(k + "Coord"); j++) await nap(150);
 const s = new URLSearchParams(location.search); P[k + "Place"] = s.get(k + "Name") + "::" + (s.get(k + "Vertex") || s.get(k + "Coord")); P[k + "DisplayName"] = s.get(k + "Name") }
Object.assign(P, { date: Q.date, time: Q.time }, Q.arrive && { arriveBy: "true" }, Q.prefer && { optimize: Q.prefer.toUpperCase() }, Q.lowfloor && { wheelchair: "true" });
await go("/trip-plan/?" + new URLSearchParams(P));
const cards = () => $$("button").filter(b => { const t = T(b).split(" "); return HM.test(t[0]) && HM.test(t[1]) }), dd = Q.date.split("-").reverse().join("/");
for (let i = 0; i < 80 && !cards().length; i++) await nap(250); await nap(400);
const head = $$("button").map(T).find(t => /\d\d\/\d\d\/\d{4} \d\d:\d\d/.test(t)) || "";
if (!cards().length) return out.join("\n") + "\nNO TRIPS SHOWN. The page says: " + T(document.body).slice(0, 700);
if (!head.includes(dd + " " + Q.time)) return out.join("\n") + "\nWRONG DAY OR TIME: the site searched " + (head || "now");
out.push("Searched: " + head + (Q.lowfloor ? ", low-floor only" : "") + (Q.prefer ? ", least " + Q.prefer : ""));
const notes = new Set(), legs = p => { const L = []; let c; const add = x => { if (x) c ? c.push(x) : L.push(c = [x]) }, walk = e => { if (e.matches("button, svg, [role=region]")) return;
 if (e.matches("p[aria-label]")) return L.push(c = [T(e)]); if (e.matches("[role=button][aria-expanded]")) { const more = (e.parentElement.querySelector("[role=region]")?.textContent || "").replace(/\s+/g, " ").replace(/Further information.*/, "").trim(), t = T(e), seen = notes.has(t); notes.add(t); return add("NOTICE: " + t + (more && !seen ? " = " + more.slice(0, 350) : "")) }
 if (e.matches("a[href^='/trip/']")) { const k = (e.querySelector("[style*='icon?name=']")?.getAttribute("style").match(/icon\?name=([a-z_-]+)/) || [])[1] || "", no = $$("[data-testid=route-number-box]", e).map(T).join("/"); return add(`${k} ${no} towards ${T(e).replace(no, "").trim()}`) }
 if (!e.children.length || e.matches("p, span")) return add(m(T(e))); [...e.children].forEach(walk) }; walk(p); return L.map(x => "   " + x[0] + " " + x.slice(1).join(", ").replace(/ ([^ ,]+), platform code/, " platform $1")).join("\n") };
const panel = () => $$("div").filter(e => $$("svg[data-testid=PrintRoundedIcon]", e).length && $$("p[aria-label]", e).length > 1).pop();
for (const n of cards().keys()) { const c = cards()[n], t = T(c).split(" "); c.click(); let p; for (let i = 0; i < 20 && !(p = panel(), p && T($$("p[aria-label]", p)[0]) == t[0]); i++) await nap(100); await nap(150); p = panel();
 out.push(`${n + 1}) ${t[0]} -> ${t[1]}${t[1] < t[0] ? " (+1 day)" : ""}, ${m(t.slice(2).join(" "))}`, p ? legs(p) : "   details did not open") }
return out.join("\n") })(Q)
```

```js
(async Q => { const nap = ms => new Promise(r => setTimeout(r, ms)), ft = /^[\d\s]+ Ft$/, get = () => document.body.innerText.split("\n").map(x => x.trim()).filter(x => x && !/^-\d+%$|^Now with/.test(x));
for (let i = 0; i < 40 && !get().some(x => ft.test(x)); i++) await nap(250);
const L = get(), G = {}, re = Q.find ? new RegExp(Q.find, "i") : null; let head = "Tickets", n = 0;
L.forEach((x, i) => { if (ft.test(x)) return; if (ft.test(L[i + 1] || "")) { const now = ft.test(L[i + 2] || "") ? L[i + 2] + " instead of " + L[i + 1] : L[i + 1]; if (re ? re.test(x) : !/^Penalty|^Further/.test(head)) { (G[head] ||= []).push(x + ": " + now); n++ } } else if (/valid for|^Time-based|passes$|^Further|^Budapest Card$|^Penalty/i.test(x)) head = x });
return n ? `${document.title}, in forint, per person\n` + Object.entries(G).map(([h, l]) => h + ": " + l.join(" | ")).join("\n") : "NO PRICES FOUND on " + location.href + (re ? `, looking for "${Q.find}". Try without find` : "") })(Q)
```
