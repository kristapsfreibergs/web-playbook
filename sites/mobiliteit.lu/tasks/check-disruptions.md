# Check disruptions for a line or town

mobiliteit.lu · 3 commands: open, read, close · checked 2026-12-24, 2 jobs · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/mobiliteitinfo" n ".js")}' FILE`
- **Open the search:** `open "https://www.mobiliteit.lu/en/current-disruptions/?categorie=tout&ligne=201,T1"` (or `nav TAB` in your own tab)
  - Line numbers without "Bus", towns or stops, with commas between them. Lines give a shorter list than a town
- **Read,** at once: `js TAB "Q = {}; $(cat ~/.cdp/mobiliteitinfo1.js)"`. It lists running and planned notices, with dates and links
- **Only if a notice fits the user's day and stops:** `nav TAB LINK`, then `js TAB "document.querySelector('main').innerText"` (French). Look for the replacement stop. "Jusqu'à nouvel ordre" = until further notice
- **Trains:** this list doesn't have the train company CFL as an operator. An empty answer for a train proves nothing: the planner's own notices and cfl.lu say more
- **Tell the user:** what changes on their day, which stops, and how fresh the list is

```js
(async Q => { const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), P = ".mobiliteit-perturbations-list__", I = P + "item", seen = () => $$(I).filter(e => e.getClientRects().length), asked = new URL(performance.getEntriesByType("navigation")[0].name).searchParams.get("ligne");
for (let i = 0; i < 40 && !T(document.querySelector(P + "check-result")); i++) await nap(250); await nap(500);
for (let i = 0; i < 20; i++) { const b = document.querySelector(P + "more"), c = seen().length; if (!b || !b.getClientRects().length) break; b.click(); await nap(600); if (seen().length == c) break }
const said = T(document.querySelector(P + "check-result")), all = seen();
if (!said) return "SEARCH NOT DONE. Asked: " + asked + ". Page: " + T(document.querySelector("main")).slice(0, 400);
return `${said} ${T(document.querySelector(P + "updated-at"))} (Luxembourg time)${all.length ? "" : ". The site says this for unknown words too: check the spelling"}\n${all.length} shown, planned works and timetable changes included\n` + all.map(e => { const big = $$(P + "line", e).map(T).filter(x => /^All /.test(x)), level = T(e.querySelector(".mobiliteit-severity-badge")) || (e.className.match(/item--(\w+)/) || [])[1]; return `- ${level} | ${T(e.querySelector(P + "title"))} | ${$$(P + "mi", e).map(T).join(" | ")}${big.length ? " | " + big.join(", ") : ""} | ${e.querySelector("a[href]")?.href || ""}` }).join("\n") })(Q)
```
