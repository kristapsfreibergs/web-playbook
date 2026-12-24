# Find trains and prices

sj.se · 4 commands: open, list, ticket types, close · ask the user about the terms first · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/sjse" n ".js")}' FILE`
- **Open the search,** FROM/TO/DAY: `open "https://www.sj.se/en/search-journey/choose-journey/Stockholm%20Central/Göteborg%20Central/2027-01-20"`
  - Names: `Stockholm Central`, `Malmö Central`, `Uppsala Central`, `Gävle Central`, `Luleå Central`, `Kiruna station`, `Oslo S`. Not sure? Try: the next command prints the right names
- **List the trains,** at once: `js TAB "Q = {who: ['adult'], after: '07:00', before: '12:00'}; $(cat ~/.cdp/sjse1.js)"`
  - `who`: `['adult', 'adult', 'child 10', 'student 22', 'senior 70']`, everyone but adults with an age (child = up to 25). Leave it out for one adult
  - Optional: `arriveBy: '14:00'`, `changes: 0`, `sort: 'price'`, `max: 50` (reads 30 trains otherwise). `after` and `before` are for departure
  - Several days? List one day, read the ticket types of its 1 or 2 cheapest trains, then open the next day
- **Ticket types,** for the 1 to 3 best trains. Must it be refundable? Then for every train whose list price is below the best refundable price you found: `js TAB "Q = {dep: ['07:21', '08:18']}; $(cat ~/.cdp/sjse2.js)"`. It prints each class with its non-rebookable, rebookable and refundable price, what it includes (such as a seat reservation), and every leg with stations. It returns to the list by itself. Two trips at the same minute: add the arrival, `'07:21-11:05'`
  - Night trains: couchettes and sleepers show the cheapest price per kind of compartment
- **Return trip:** a second search with FROM and TO swapped; add the two prices
- **Don't check again on the page:** the commands print what the site shows. A line that says NOT READ or NOT LOADED: run the command once more
- **Tell the user:** the cheapest trip that fits first, then a faster or better one; day, times, changes, buses, the total for everyone, class and ticket type, what can be changed or refunded, and that prices can change until they buy

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), btn = (re, e) => $$("button,[role=menuitem],[role=option]", e).filter(b => re.test(T(b))).at(-1), wait = async (f, n = 60) => { for (let i = 0; i < n; i++) { const r = f(); if (r) return r; await nap(250) } }, cards = () => $$("button").filter(b => /Departure time \d/.test(b.innerText));
const day = location.pathname.split("/").pop(), ready = () => cards().length || /no (matching )?(journeys|departures)|couldn.t|went wrong|not found/i.test(document.body.innerText), pax = () => $$("button").find(b => /^\d+ (adult|child|youth|student|senior|travell)/i.test(T(b)));
btn(/^Only required cookies$/)?.click(); await wait(() => ready() || !/choose-journey/.test(location.pathname));
if (!/choose-journey/.test(location.pathname)) { if (!/journey\/search/.test(location.pathname)) return "WRONG PAGE, open the search address again. Now at " + location.pathname;
 const asked = new URL(performance.getEntriesByType("navigation")[0].name).pathname.split("/").slice(-3).map(decodeURIComponent), out = []; await wait(() => document.getElementById("toLocation"), 20);
 for (const [i, id] of ["fromLocation", "toLocation"].entries()) { const e = document.getElementById(id); if (!e || e.value) continue; e.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, asked[i]); e.dispatchEvent(new Event("input", { bubbles: true })); await wait(() => $$("[role=option]").length, 14); out.push(`"${asked[i]}" is not a station name here. Use one of: ` + ($$("[role=option]").map(T).filter(x => !/^No match/.test(x)).slice(0, 6).join(" | ") || "no suggestions")) }
 if (!location.pathname.endsWith(asked[2])) out.push(`the day ${asked[2]} was not accepted (past, or written wrong)`); return "SEARCH NOT DONE: " + (out.join("; ") || "the site went back to the form: " + decodeURIComponent(location.pathname)) }
let people = "";
if (Q.who) { const adult = w => /^adult/i.test(w), who = [...Q.who].sort((a, b) => adult(b) - adult(a)), kind = w => /^sen/i.test(w) ? /^Senior/ : /^stu/i.test(w) ? /^Student/ : adult(w) ? /^Adult/ : /^Child\/youth/, trav = () => $$("button").filter(b => /^Traveller \d/.test(T(b))), bare = who.find(w => !adult(w) && !/\d/.test(w));
 if (bare) return `AGE NEEDED: write '${bare} AGE'. Only adults go without`;
 const years = async w => { const N = +w.match(/\d+/)[0], its = await wait(() => { const m = $$("[role=menuitem]").filter(o => /^\d+ years?/.test(T(o))); return m.length && m }, 16) || [], num = o => parseInt(T(o)); (its.find(o => num(o) == N) || its.find(o => /older/.test(T(o)) && N >= num(o)) || its.find(o => /younger/.test(T(o)) && N <= num(o)))?.click(); await nap(700) };
 pax()?.click(); if (!await wait(() => trav().length, 20)) return "TRAVELLERS WINDOW DID NOT OPEN";
 const same = trav().length == who.length && who.every((w, i) => { const t = T(trav()[i]).replace(/^Traveller \d+ ?/, ""); return kind(w).test(t) && (adult(w) || t.includes(` ${+w.match(/\d+/)[0]} year`)) });
 if (!same && (trav().length > 1 || !/Adult/.test(T(trav()[0])))) { setTimeout(() => location.href = location.pathname + "?new=" + Date.now(), 100); return "The site still had the earlier travellers, so a clean page is loading. Run the same command once more" }
 if (!same && !adult(who[0])) { trav()[0].click(); (await wait(() => $$("[role=dialog] [role=combobox]").at(-1), 12))?.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 })); (await wait(() => $$("[role=option]").find(o => kind(who[0]).test(T(o))), 12))?.click(); await nap(500); (await wait(() => document.getElementById("passenger.age"), 12))?.click(); await years(who[0]); btn(/^Save$/, $$("[role=dialog]").at(-1))?.click(); await nap(900) }
 for (const w of same ? [] : who.slice(1)) { btn(/^Add traveller$/)?.click(); (await wait(() => $$("[role=menuitem]").find(o => kind(w).test(T(o))), 12))?.click(); if (!adult(w)) await years(w); await nap(700) }
 people = trav().map(b => T(b).replace(/^Traveller \d+ ?/, "").replace(/, no additions.*/, "")).join(" + ");
 if (trav().length != who.length || /need to fix/.test(document.body.innerText)) return `TRAVELLERS NOT SET. Asked: ${who.join(", ")}. The site has: ${people}`;
 btn(/^Save$/, $$("[role=dialog]").at(-1))?.click(); await nap(1500); await wait(ready) }
btn(/^Previous journeys/)?.click(); await nap(500); people ||= T(pax());
const head = $$("h2").map(T).find(t => /journeys \w+day/i.test(t)) || "", route = (document.body.innerText.match(/Choose journey\s+([^\n]*–[^\n]*)/) || [])[1] || "";
const min = x => { const [h, m] = x.split(":").map(Number); return h * 60 + m }, get = b => { const t = T(b), g = re => (t.match(re) || [])[1]; return { t, len: (T(b.parentElement).match(/Travel time ((?:\d+ h ?)?(?:\d+ min)?)/) || [])[1]?.trim() || "", dep: g(/Departure time (\d\d:\d\d)/), arr: g(/Arrival time (\d\d:\d\d)/), ch: +g(/(\d+) changes?/), price: +(g(/from ([\d\s.,]+) Swedish/) || "").replace(/[\s,]/g, "") || null, cls: g(/travel classes: (.*?), (?:operated|first)/i) || "", by: g(/(?:operated by |, (?=first ))(.*?)(?: ?, Symbols| (?:Night train )?\d\d:\d\d ?–|$)/) || "" } };
const all = cards(), fit = all.filter(b => { const r = get(b), a = min(r.arr) + (min(r.arr) < min(r.dep) ? 1440 : 0); return (!Q.after || min(r.dep) >= min(Q.after)) && (!Q.before || min(r.dep) <= min(Q.before)) && (!Q.arriveBy || a <= min(Q.arriveBy)) && (Q.changes == null || r.ch <= Q.changes) }), max = Q.max || 30;
for (const b of fit.slice(0, max)) { b.scrollIntoView({ block: "center" }); await wait(() => !/Loading price/.test(b.innerText), 32) }
const rows = fit.slice(0, max).map(get); if (Q.sort == "price") rows.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9)); const d = new Date(day + "T12:00"), ok = head.includes(` ${d.getDate()} ${d.toLocaleString("en-GB", { month: "long" })}`);
return `${ok ? "" : "WRONG DAY, asked " + day + "! "}${route} | ${head} | ${people}\n${all.length} trips that day, ${fit.length} fit${fit.length > max ? ", first " + max + " read" : ""}. Price = cheapest ticket type (a changeable one costs more), everyone together\n` + rows.map(r => `${r.dep} -> ${r.arr}${min(r.arr) < min(r.dep) ? " (+1 day)" : ""} | ${r.len} | ${r.ch} changes | ${r.price ? r.price + " SEK" : /Loading/.test(r.t) ? "PRICE NOT LOADED" : /Released later/.test(r.t) ? "NOT ON SALE YET" : "NO PRICE: " + r.t.replace(/^.*?Arrival time \S+ ?/, "").slice(0, 60)} | ${r.cls} | ${r.by}`).join("\n") })(Q)
```

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), btn = re => $$("button").find(b => re.test(T(b))), wait = async (f, n = 60) => { for (let i = 0; i < n; i++) { const r = f(); if (r) return r; await nap(250) } }, cards = () => $$("button").filter(b => /Departure time \d/.test(b.innerText)), classes = () => $$('button[data-testid$="-Input"]'), list = () => /choose-journey/.test(location.pathname), out = [];
if (!list()) { $$("a").find(a => /Choose journey/.test(T(a)))?.click(); await wait(() => list() && cards().length) }
btn(/^Previous journeys/)?.click(); await nap(400);
for (const dep of [].concat(Q.dep)) { const [time, no] = dep.split(/[ -]+/), hit = (await wait(() => cards().length && cards(), 40) || []).filter(b => b.innerText.includes("Departure time " + time) && (!no || (/:/.test(no) ? b.innerText.includes("Arrival time " + no) : new RegExp("train " + no + "\\b").test(b.innerText))));
 if (hit.length != 1) { out.push(`${dep}: ${hit.length} departures match. ${hit.length ? "Write one of: " + hit.map(b => "'" + time + "-" + b.innerText.match(/Arrival time (\d\d:\d\d)/)[1] + "'").join(", ") : "Run the first command again"}`); continue }
 hit[0].scrollIntoView({ block: "center" }); await wait(() => !/Loading price/.test(hit[0].innerText), 32); hit[0].click();
 if (!await wait(() => !list() && classes().length)) { out.push(dep + ": no ticket types shown: " + T(document.querySelector("main") || document.body).slice(0, 300)); if (!list()) { history.back(); await wait(list) } continue }
 await nap(500); const sum = (T(document.body).match(/Departs: (.*?arrives: .*?\d\d:\d\d)\. (.*?)\. /) || []); out.push(`${sum[1] || dep} | ${sum[2] || ""} | everyone together`);
 btn(/^Travel details/)?.click(); const d = await wait(() => { const x = $$("[role=dialog]").at(-1); return /Station/.test(T(x)) && x }, 16);
 if (d) { out.push("  legs: " + d.innerText.split("\n").filter(l => /^(Departs|Arrives) at/.test(l)).map(l => l.replace(/ ?Symbols.*?\.( |$)/, " ").trim()).join(" ")); $$("button", d).find(b => /close|cancel/i.test(T(b) + (b.getAttribute("aria-label") || "")))?.click(); await nap(700) }
 const from = classes().map(b => (T(b).match(/Fr\. ([\d,\s]+) SEK/) || [])[1]), inc = classes().map(b => (b.closest(".MuiCard-root")?.innerText.split(/Benefits:\s*/)[1] || "").split("\n").map(x => x.trim()).filter(Boolean).join(", ")), names = classes().map(b => T(b).replace(/ ?Price.*/, "")); const ids = classes().map(b => b.value);
 for (let i = 0; i < ids.length; i++) { const c = await wait(() => $$(`button[value="${ids[i]}"]`)[0], 12); if (!c) { btn(/^Change$/)?.click() || $$("button").find(b => /Press to change your choice/.test(b.getAttribute("aria-label") || ""))?.click(); await nap(600) }
  const b = c || await wait(() => $$(`button[value="${ids[i]}"]`)[0], 12); if (!b) { out.push(`  ${names[i]}: NOT READ`); continue }
  if (b.disabled) { out.push(`  ${names[i]}: not available`); continue } b.click(); const more = () => $$(`button[value^="${ids[i]}_"]`).filter(f => /SEK/.test(T(f)) && !ids.includes(f.value)); await wait(() => $$('button[value*="FLEX"]').some(f => /SEK/.test(T(f))) || more().length, 16);
  out.push(`  ${names[i]}: ` + ($$('button[value*="FLEX"]').map(f => T(f).replace(/ ?Price ([\d\s,]+) SEK.*/, " $1 SEK")).join(" | ") || (more().length ? "from, cheapest ticket type: " + more().map(f => T(f).replace(/ ?Price.*?Fr\. ([\d\s,]+) SEK.*/, " $1 SEK")).join(" | ") : `from ${from[i] || "?"} SEK, ticket types NOT READ`)) + ` | includes: ${inc[i] || "nothing listed"}`);
  $$("button").find(b => /Press to change your choice/.test(b.getAttribute("aria-label") || T(b)))?.click(); await nap(700) }
 $$("a").find(a => /Choose journey/.test(T(a)))?.click(); await wait(() => list() && cards().length) }
return out.join("\n") })(Q)
```
