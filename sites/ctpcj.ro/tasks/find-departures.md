# Find departures

ctpcj.ro · 3 commands: open, read, close · checked 2026-12-24, 6 jobs, last small fixes only by us · traps: [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/ctpcj" n ".js")}' FILE`
- **Line known? Open it:** `open "https://ctpcj.ro/index.php/ro/orare-linii/linii-urbane/linia-25"`
  - Small letters: `linia-24b`, `linia-43p`. **No hyphen** for `linia1`, `linia2`, `linia3`, `linia10`, `linia12`, `linia14`, `linia100`, `linia100l`, `linia101`, `linia101a`, `linia102`. Line 49 is `linia-49-2`
  - Lines with M (Florești, Apahida, Baciu and other places nearby): `https://ctpcj.ro/index.php/ro/orare-linii/linii-metropolitane/linia-m26`
  - Night lines (23:00 to about 01:00): `https://ctpcj.ro/index.php/ro/orare-linii/transport-noapte/linia-25n`. 25n: Unirii - Bucium, 5n: Traian Vuia - Piața Gării, 54n: Zorilor - Grigorescu. Those to places outside (m26n and others) are in the list `https://ctpcj.ro/index.php/ro/orare-linii/transport-noapte`, and some aren't running
- **Line not known? Find it first:** open `https://ctpcj.ro/index.php/ro/orare-linii/linii-urbane` (or `linii-metropolitane`), then `js TAB "Q = {areas: ['gara', 'zorilor']}; $(cat ~/.cdp/ctpcj2.js)"`: the lines that serve both, with addresses. A name in the end stops works too. The M list is only for places outside the city
- **Read the times,** at once: `js TAB "Q = {day: '2027-01-15', after: '15:00', before: '18:00'}; $(cat ~/.cdp/ctpcj1.js)"`. Both directions. Without `after` and `before`: the whole day. The PDF on the page has the same times: no need to open it
- **On a public holiday** it also shows the Sunday times. It lists the news about timetables: open the one for that day (`nav`, then `js TAB 'document.querySelector(".TzItemPage").innerText.split("Alte informa")[0]'`), it says which timetable runs
- **Only if you need the stops:** right after reading the times, `shot TAB stops.png` shows them, both directions
- **Ticket prices, M lines:** `nav TAB https://ctpcj.ro/index.php/ro/ticketing/tarife-transport-metropolitan`, then `js TAB 'document.querySelector(".TzItemPage, .item-page").innerText'`
- **Ticket prices, city:** `nav TAB https://ctpcj.ro/images/ctp/tarife.jpg`, then `shot`. On Fridays rides are free, see the map. The columns show where each ticket is sold; "P.O.S." = by bank card on the vehicle. The picture is enough: open the other price pages only for a question it doesn't answer
- **Tell the user:** times, from which end stop, which timetable, and that the times are for the end stops only

```js
(async Q => { const $ = s => document.querySelector(s), nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim(), K = { LV: "MONDAY-FRIDAY", S: "SATURDAY", D: "SUNDAY" };
if (/error\.html/.test(location.href)) return "NO SUCH ADDRESS: check the hyphen, or find the line in the list";
if (!/^\d{4}-\d\d-\d\d$/.test(Q.day || "")) return "WRONG DAY: write day: 'YYYY-MM-DD'";
const rows = k => [...document.querySelectorAll(`#CSVTable${k} tbody tr`)].map(r => [...r.cells].map(T));
for (let i = 0; i < 40 && !["LV", "S", "D"].every(k => rows(k).length); i++) await nap(250);
const title = T($(".TzArticleTitle")); if (!$("#CSVTableLV")) return `NO TIMETABLE ON THIS PAGE (${title || document.title}). Take a shot`;
const d = new Date(Q.day + "T12:00"), y = d.getFullYear(), wd = d.getDay(), own = wd == 0 ? "D" : wd == 6 ? "S" : "LV", a = y % 4, b = y % 7, c = y % 19, e = (19 * c + 15) % 30, f = (2 * a + 4 * b - e + 34) % 7, easter = new Date(y, Math.floor((e + f + 114) / 31) - 1, (e + f + 114) % 31 + 14, 12), off = Math.round((d - easter) / 864e5), hol = /-(01-0[1267]|01-24|05-01|06-01|08-15|11-30|12-01|12-2[56])$/.test(Q.day) || [-2, 0, 1, 49, 50].includes(off);
const late = x => x.slice(0, 5) < "04:00" ? "~" + x.slice(0, 5) : x.slice(0, 5); // after midnight sorts last
const show = k => { const R = rows(k), from = T($("#data" + k)), v = (from.match(/(\d\d)\.(\d\d)\.(\d{4})/) || []).slice(1).reverse().join("-"), heads = [...document.querySelectorAll(`#CSVTable${k} th`)].map(T);
 if (!R.length) return `${K[k]}: NO TIMES LOADED. Read again; still none? Probably no service, check with a shot`;
 const label = T($("#serviciu" + k)), odd = k == "LV" && !/^Luni\s*-\s*Vineri$/i.test(label) ? ` ONLY FOR "${label}", CHECK YOUR DAY` : "";
 return `${K[k]} timetable (${from || "no date"})${odd}${v > Q.day ? " STARTS AFTER YOUR DAY" : ""}\n` + heads.map((h, i) => { const to = heads.length == 2 ? ` to ${heads[1 - i]}` : ""; const cells = R.map(r => r[i]).filter(Boolean), all = cells.filter(x => /^\d\d:\d\d/.test(x)), other = cells.filter(x => !/^\d\d:\d\d/.test(x)); if (!all.length) return `  from ${h}${to}: NO TIMES, the page says "${other.join(" ") || "nothing"}"${/nu circul/i.test(other) ? " = NOT RUNNING" : ""}`; const t = all.filter(x => { const m = late(x); return (!Q.after || m >= late(Q.after)) && (!Q.before || m <= late(Q.before)) }); return `  from ${h}${to}: ${t.map(x => late(x)[0] == "~" ? x + "(+1 day)" : x).join(" ") || "none in this time"} (${t.length} of ${all.length}; first ${all[0]}, last ${all.at(-1)})${other.length ? " also says: " + other.join(" ") : ""}` }).join("\n") };
const news = [...new Map([...document.querySelectorAll('a[href*="stiri/"]')].map(x => [x.href, T(x)])).entries()].filter(([, t]) => /program|orar|\blini[ae]\b|traseu|devi|circula|suspend/i.test(t)), note = (T($(".TzItemPage")).split(/Plec[ăa]ri Desc/)[0].match(/Cap[ăa]t 1.*/) || [""])[0];
const out = `${title} | ${Q.day} is a ${d.toLocaleDateString("en", { weekday: "long" })}${hol ? ", PUBLIC HOLIDAY: read the news to see which timetable runs" : ""}\n${wd == 5 ? "Friday: rides are free in Cluj-Napoca, Florești, Apahida, Gilău and Baciu (holidays and night lines: not stated)\n" : ""}${note ? "Ends and notes on the page: " + note + "\n" : ""}${[...new Set(hol ? [own, "D"] : [own])].map(show).join("\n")}\nNews about timetables (open one only if it is about your day or line):\n${news.map(([h, t]) => "  " + t + " " + h).join("\n") || "  none"}`;
$('img[src*="/orare/png/"]')?.closest("a").scrollIntoView({ block: "start", behavior: "instant" }); scrollBy({ top: -140, behavior: "instant" }); return out })(Q)
```

```js
(Q => { const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), all = [...document.querySelectorAll("#portfolio .element")].map(e => ({ n: e.dataset.title, r: e.querySelector(".ruta")?.innerText.trim() || "", c: e.className.replace(/element|tz_\w+|style-\S+|isotope\S*/g, "").trim().replace(/\s+/g, " "), h: e.querySelector("a")?.getAttribute("href") }));
if (!all.length) return "NO LINES ON THIS PAGE: open the list of lines";
const A = (Q.areas || []).map(plain), ok = all.filter(l => A.every(a => plain(l.c + " " + l.r).includes(a)));
return `${ok.length} of ${all.length} lines${A.length ? " serve " + A.join(" and ") : ""}\n` + ok.map(l => `${l.n} | ${l.r} | ${l.c} | ${l.h}`).join("\n") + (ok.length ? "" : "Areas: " + [...new Set(all.flatMap(l => l.c.split(" ")))].sort().join(", ")) })(Q)
```
