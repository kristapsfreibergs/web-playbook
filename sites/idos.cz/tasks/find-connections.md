# Find connections and prices

idos.cz · 3 commands: open, read, close · checked 2026-12-24, 1 job · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/idos" n ".js")}' FILE`
- **Open the search:** `open "https://idos.cz/en/vlakyautobusymhdvse/spojeni/vysledky/?f=Praha&t=Brno&date=15.01.2027&time=09:00"`
  - `f` from, `t` to (Czech names), date as DD.MM.YYYY. Only trains: `/en/vlaky/` instead of `/en/vlakyautobusymhdvse/`; only buses: `/en/autobusy/`
- **Read the connections,** at once: `js TAB "Q = {}; $(cat ~/.cdp/idos1.js)"`. Optional: `more: 5` (how often to load three later ones), `sort: 'price'` (full prices first, then partial ones) or `'duration'`. Default 2 more steps, often enough for a morning
- **For the trip you recommend:** click its "Departure tends to be…" for past delays, also on arrival (check the train number in the heading; it can still show the previous one), and its train or bus name for the days it runs
- **Tell the user:** price, carrier, stations, times, changes, what the price leaves out, and the marks for delays and restrictions

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || e?.textContent || "").replace(/\s+/g, " ").trim(), BOX = ".box.connection";
for (let i = 0; i < 60 && !$$(BOX).length; i++) await nap(250);
if (!$$(BOX).length) return "NO CONNECTIONS SHOWN: " + T(document.querySelector("#main, main") || document.body).slice(-900);
for (let k = 0; k < (Q.more ?? 2); k++) { const c = $$(BOX).length, b = $$("a, button").filter(x => /Later connections/i.test(T(x))).at(-1); if (!b) break; b.click(); for (let i = 0; i < 40 && $$(BOX).length == c; i++) await nap(250); await nap(300) }
const priced = () => $$(BOX).filter(b => /\d/.test(T(b.querySelector(".price-value")))).length; for (let i = 0, same = 0, was = -1; i < 40 && same < 10 && priced() < $$(BOX).length; i++) { await nap(250); same = priced() == was ? same + 1 : 0; was = priced() }
const rows = $$(BOX).map(b => { const legs = $$(".outside-of-popup", b).filter(l => l.querySelector("h3")).map(l => { const st = $$(".stations .item", l), f = i => { const p = T(i?.querySelector("[title*=platform]")); return `${T(i?.querySelector(".time"))} ${T(i?.querySelector(".name"))}${p ? " (platform " + p + ")" : ""}` }, late = T(l.querySelector(".delay-bubble")), walk = T(l.querySelector(".walk")).match(/\d+ min/); return `${walk ? "walk " + walk[0] + ", then " : ""}${T(l.querySelector("h3"))}, ${T(l.querySelector(".owner"))}: ${f(st[0])} -> ${f(st.at(-1))}${/delayed/i.test(late) ? " [OFTEN LEAVES LATE]" : /on time/i.test(late) ? " [usually leaves on time]" : " [no delay data]"}${l.querySelector("[title*='compulsory reservation'].fcext") ? " [seat reservation required]" : ""}${/Traffic restrictions/i.test(T(l)) ? " [TRAFFIC RESTRICTIONS]" : ""}` });
  const p = T(b.querySelector(".price-value")); return { date: T(b.querySelector("h2 .date-after")), total: T(b.querySelector(".total strong")), price: /\d/.test(p) ? p + (/partial/i.test(T(b.querySelector(".price-label"))) ? " PARTIAL: NOT THE WHOLE FARE" : "") : "", n: parseFloat(p.replace(/[^\d.]/g, "")) || Infinity, legs } });
const day = new URL(performance.getEntriesByType("navigation")[0].name).searchParams.get("date") || "", f = day.match(/^(\d\d?)\.(\d\d?)\.\d{4}$/); if (!f || !rows[0].date.startsWith(`${+f[1]}.${+f[2]}.`)) return `CHECK THE DAY: the page starts with ${rows[0].date}, the address asks for ${day || "no day"} (use date=DD.MM.YYYY). Trains may also be few that day`;
const list = Q.sort == "price" ? [...rows].sort((a, b) => /PARTIAL/.test(a.price) - /PARTIAL/.test(b.price) || a.n - b.n) : rows, m = x => { const h = x.match(/(\d+) h/), k = x.match(/(\d+) min/); return (h ? h[1] * 60 : 0) + (k ? +k[1] : 0) }; if (Q.sort == "duration") list.sort((a, b) => m(a.total) - m(b.total));
return `${document.title} | ${decodeURIComponent(location.search)}\n${rows.length} connections read, there are more. Prices: one adult. "no price" = not sold here, not free\n` + list.slice(0, Q.show || 15).map(r => `${r.date} | ${r.total} | ${r.legs.length - 1} changes | ${r.price || "no price"}\n   ${r.legs.join("\n   ")}`).join("\n") })(Q)
```
