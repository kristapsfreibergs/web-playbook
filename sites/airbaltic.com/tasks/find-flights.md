# Find flights and fares

airbaltic.com · 3 commands: open, read, close · checked 2026-12-24 · traps: [map](../map.md) · **ask the user about the terms first**

- **Ask:** from, to, dates, how many people, which bags, whether it must be possible to change or refund
- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/airbaltic" n ".js")}' FILE`
- **Open the search.** Don't fill in the form or answer the cookie window:
  `open "https://fly.airbaltic.com/en/fb/availability?originCode=RIX&destinCode=BCN&tripType=return&departure=2027-05-10&return=2027-05-17&numAdt=1&originType=A&destinType=A&p=bti&l=en&pos=LV"`
  - One way: `tripType=oneway`, without `return`
  - People: `numAdt`, `numYth` (young adults), `numChd`, `numInf`. `pos`: the user's country
- **Read everything,** at once: `js TAB "Q = {}; $(cat ~/.cdp/airbaltic1.js)"`. In about 10 seconds: all flights, then every economy fare of the cheapest direct flight, with bags, change fees and refunds, and the total
  - Another flight: `out: '16:55'`, `back: 'last'` (departure time, `'first'` or `'last'`). `direct: true` lists only direct flights, `show: 20` lists more, `fares: false` lists flights only
- **Run it again** for other flights: first `nav TAB "ADDRESS"`, because the command moves on to the fare page
- **Tell the user:** total for everyone in the fare that fits the bags (the command adds it up for adults), times, change and refund rules, and the airport check-in fee

```js
(async Q => { const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim();
const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < ms; await nap(200)) if (f()) return true; return false }, body = () => document.body.innerText;
const robot = () => $$("iframe[src*='recaptcha/api2/bframe'], iframe[src*=challenge]").some(f => f.getBoundingClientRect().height > 100 && getComputedStyle(f.parentElement).visibility != "hidden" && f.getBoundingClientRect().top > -500);
const necessary = $$("button, a").find(b => /^accept only necessary cookies$/i.test(T(b))); if (necessary?.offsetHeight) necessary.click();
const ways = location.search.includes("tripType=return") ? 2 : 1, items = i => $$(".flights__item", $$("section.flights")[i]);
const loaded = await until(() => robot() || $$("section.flights").length >= ways && items(0).length, 25000);
if (robot()) return "CAPTCHA SHOWN: stop here and tell the user";
if (!loaded) return "NO FLIGHTS SHOWN: " + body().replace(/\n+/g, " | ").slice(-1500);
await nap(600);
let month = "", marked = []; $$(".calendar__title, .calendar__day--selected").forEach(e => { if (e.matches(".calendar__title")) month = T(e); else marked.push(parseInt(T(e)) + " " + month) });
const ask = new URL(performance.getEntriesByType("navigation")[0].name).searchParams, day = d => { const x = new Date(d + "T12:00"); return isNaN(x) ? "" : x.getDate() + " " + x.toLocaleString("en", { month: "long", year: "numeric" }) }, days = [marked[0], ways == 2 ? marked.at(-1) : null].filter(Boolean), want = [ask.get("departure"), ways == 2 ? ask.get("return") : null].filter(Boolean).map(day);
if (days.join() != want.join()) return `CHECK THE DAY: the page shows ${days.join(" and ") || "no marked day"}, the address asks for ${ask.get("departure")} ${ask.get("return") || ""} (use YYYY-MM-DD)`;
const money = e => { const c = e?.cloneNode(true); $$("sup", c || document.createElement("i")).forEach(s => s.textContent = "." + s.textContent); return parseFloat((c?.textContent || "").replace(/[^\d.]/g, "")) };
const read = e => { const t = $$(".flights__item-time", e).map(T); return { e, dep: t[0], arr: t[1], time: T($(".flights__item-duration time", e)), via: T($(".flights__item-break-text", e)), price: money($(".flights__item-price strong", e)) || Infinity, right: T($(".flights__item-right", e)) } };
const all = [...Array(ways).keys()].map(i => items(i).map(read)), wanted = [Q.out, Q.back];
const show = (l, i) => (i ? "BACK" : "OUT") + ` (${l.length} flights)\n` + (Q.direct ? l.filter(f => /direct/i.test(f.via)) : [...l].sort((a, b) => a.price - b.price)).slice(0, Q.show || 8).map(f => `  ${f.dep} -> ${f.arr}, ${f.time}, ${f.via}, ${f.price < Infinity ? "from €" + f.price.toFixed(2) : f.right || "no price"}`).join("\n");
let out = `${document.title}, day on the page: ${days.join(" and ")}\nPrices "from" are per person, per flight, for the cheapest fare without a cabin bag\n` + all.map(show).join("\n");
if (Q.fares === false) return out;
const chosen = [];
for (let i = 0; i < ways; i++) { const list = items(i).map(read), direct = list.filter(f => /direct/i.test(f.via)), time = f => f.dep.slice(0, 5), byTime = [...(Q.direct ? direct : list)].sort((a, b) => time(a) < time(b) ? -1 : 1), pick = wanted[i] == "last" ? byTime.at(-1) : wanted[i] == "first" ? byTime[0] : wanted[i] ? list.find(f => f.dep.startsWith(wanted[i])) : [...(direct.length ? direct : list)].sort((a, b) => a.price - b.price)[0];
  if (!pick) return out + `\nNO FLIGHT AT ${wanted[i]}`; chosen.push(pick); pick.e.click(); await until(() => items(i).length == 1, 6000); await nap(500) }
const go = () => $$("button, a").find(b => /^continue$/i.test(T(b)) && b.offsetHeight); if (!await until(go, 10000)) return out + "\nFARES NOT LOADED: no Continue button";
const total = T(go().parentElement.parentElement).match(/€[\d,.]+/)?.[0]; go().click();
if (!await until(() => /upsell/.test(location.href) && /Economy (MINI|BASIC)/i.test(body()), 20000)) return out + (robot() ? "\nCAPTCHA SHOWN: stop here and tell the user" : "\nFARES NOT LOADED");
await nap(800);
const text = body().replace(/\n+/g, " | "), parts = text.split(/ \| Please note \|/)[0].split(/(?=Outbound flight \||Inbound flight \|)/).slice(1);
const same = {}, sums = {}, q = new URLSearchParams(location.search), people = +(q.get("numAdt") || 1), others = ["numYth", "numChd", "numInf"].some(k => +q.get(k));
out += `\n\nThe site's own total with the cheapest fares: ${total}. Passengers: ${new URLSearchParams(location.search).get("numAdt") || 1} adults\nFARES per person (each direction can have a different one)` + parts.slice(0, ways).map((p, i) => `\n${i ? "BACK" : "OUT"} ${chosen[i].dep} -> ${chosen[i].arr}, ${chosen[i].via}\n` + p.split(/(?=(?:Economy|Business) [A-Z]{3,} \| )/).slice(1).map(f => { const x = f.split(" | ").map(s => s.trim()), price = x.find(s => /^€[\d,.]+$/.test(s)), what = x.slice(x.indexOf("Select") + 1).filter(s => s && !/^(Popular choice|Change date|Continue|Please note)$|Wi-Fi|Club point/i.test(s)); const k = x[0], t = what.slice(0, 16).join(", "); const said = same[k] == t; (sums[k] ||= []).push(parseFloat((price || "").replace(/[^\d.]/g, ""))); same[k] = t; return `  ${k}: ${price} | ${said ? "same as on the way out" : t}` }).join("\n") + `\n  ${p.match(/Business class[\s|]*from[\s|]*[\d.,]+€/)?.[0].replace(/[\s|]+/g, " ") || "no business class shown"}`).join("");
if (!others) out += `\nTOTAL for ${people} adult(s), ${ways == 2 ? "both directions" : "one way"}: ` + Object.entries(sums).filter(([, v]) => v.length == ways).map(([k, v]) => `${k} €${(v.reduce((a, b) => a + b) * people).toFixed(2)}`).join(", ");
const notes = (text.match(/An airport check-in fee[^|]*/) || [""])[0]; return out + "\nNOTE: " + notes.slice(0, 260) })(Q)
```
