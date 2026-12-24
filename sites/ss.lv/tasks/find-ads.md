# Find ads in any category, and read them

ss.lv · usually 3 commands: open, search, close · checked 2026-12-24 · addresses and traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/ss" n ".js")}' FILE`
- **Search and read in one step:** `open https://www.ss.lv/lv/`, then at once:
  `js TAB "Q = { path: '/lv/transport/cars/volkswagen/golf-7/sell/', filter: { 'Cena': [null, 11000], 'Gads': [2016, 2019], 'Ātrumkārba': 'Automāts' }, read: 4 }; $(cat ~/.cdp/ss1.js)"`
  It gives the 15 cheapest, and the first 4 (`read`, at most 6) in full: all details, text, equipment, date. Don't open them again
  - `filter`: the site's own names in Latvian. `[from, to]` for a range, `null` for no limit, one value for exactly that. Cars: Cena, Gads, Tilpums, Dzinējs (Benzīns, Dīzelis, Hibrīds, Elektriskais), Ātrumkārba (Automāts, Manuāla), Virsbuve (Universāls, Sedans, Hečbeks, Apvidus), Krāsa. Homes: Cena, Istabas, Platība, Stāvs, Sērija. The answer lists the filters of that category, and says NOT APPLIED if a name was wrong
  - For rent by the month add `per: 'mēn'`
  - `sort`: any column, such as `'Nobraukums'`; the price is the default. `descending: true`, `pages: 3`, `show: 15` are optional
  - On a level without ads it lists the subcategories
- **Read other ads:** `js TAB "Q = { ads: ['/msg/...html', '/msg/...html'] }; $(cat ~/.cdp/ss1.js)"`, up to 6 at once
- **Tell the user:** price, the details they asked for, the date of the ad and the link

```js
(async Q => { const T = e => (e?.innerText ?? e?.textContent ?? "").replace(/\s+/g, " ").trim(), num = s => { const m = String(s).replace(/(\d)[,\s](?=\d{3})/g, "$1").match(/\d+(\.\d+)?/); return m ? +m[0] : null };
const load = async (u, body) => { const r = await fetch(u, body ? { method: "POST", body } : {}); return new DOMParser().parseFromString(await r.text(), "text/html") };
const readAd = async u => { const d = await load(u), m = d.querySelector("#msg_div_msg"); if (!m) return u + "\nAD NOT FOUND, it may have been removed";
  const opts = [...m.querySelectorAll("td.ads_opt_name")].map(e => T(e) + " " + T(e.nextElementSibling)).join(" | "), price = T(m.querySelector(".ads_price, #tdo_8")), extra = [...m.querySelectorAll(".auto_c")].map(T).join(", ");
  m.querySelectorAll("table, script, style").forEach(e => e.remove()); return ["https://www.ss.lv" + u, "PRICE " + price, opts, T(m).slice(0, 3500), extra && "EQUIPMENT " + extra, [...d.querySelectorAll("td.msg_footer")].map(T).filter(x => /Datums|Unikālo|Дата|Date/.test(x)).join(" | ")].filter(Boolean).join("\n") };
if (Q.ads) return (await Promise.all(Q.ads.slice(0, 6).map(readAd))).join("\n\n");
let path = "/" + Q.path.replace(/^\/+|\/+$/g, "") + "/", d0 = await load(path), fixed = "";
const listed = d => d.querySelector("tr[id^=tr_]") || d.querySelector("a.a_category, h4 a");
if (!listed(d0)) { const norm = x => x.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, ""), parts = path.split("/").filter(Boolean); let at = "/" + parts[0] + "/";
  for (const part of parts.slice(1)) { if (/^(sell|buy|hand_over|change)$/.test(part)) { at += part + "/"; continue } const d = await load(at), here = [...new Set([...d.querySelectorAll("a[href], option[value]")].map(e => e.getAttribute("href") || e.value).filter(h => h.startsWith(at) && h != at).map(h => h.slice(at.length).split("/")[0]).filter(x => x && !/\./.test(x)))];
    const hit = here.find(x => x == part) || here.find(x => norm(x) == norm(part)); if (!hit) return `WRONG ADDRESS: "${part}" is not under ${at}. There is: ` + here.join(", ").slice(0, 3000); at += hit + "/" }
  path = at; d0 = await load(path); fixed = "ADDRESS CORRECTED TO " + path + "\n" }
const form = d0.querySelector("#filter_frm");
const fields = {}; for (const e of form?.querySelectorAll("[name^='opt['],[name^='topt[']") || []) (fields[T(e.closest("td.filter_name")).split(":")[0].trim() || e.name] ||= []).push(e);
const rows0 = d0.querySelectorAll("tr[id^=tr_]"); if (!rows0.length) return "NO ADS LISTED HERE. SUBCATEGORIES:\n" + [...d0.querySelectorAll("a.a_category, h4 a")].map(a => T(a) + " = " + a.getAttribute("href")).join("\n").slice(0, 5000);
const p = new URLSearchParams(), unknown = []; for (const [k, v] of Object.entries(Q.filter || {})) { const key = Object.keys(fields).find(f => f.toLowerCase().startsWith(k.toLowerCase())), es = fields[key]; if (!es) { unknown.push(k); continue }
  const set = (e, x) => { if (x == null || !e) return; let o = x; if (e.options) { const m = [...e.options].find(o => T(o).toLowerCase() == String(x).toLowerCase() || o.value == String(x)); if (!m) { unknown.push(k + "=" + x); return } o = m.value } p.set(e.name, o) };
  Array.isArray(v) ? (set(es[0], v[0]), set(es[1], v[1])) : (set(es[0], v), es[1] && set(es[1], v)) }
let heads, out, pages, last, by, link, wrong = 0;
await navigator.locks.request("ss-search", async () => { for (let attempt = 1; attempt <= 4; attempt++) { let d = p.size ? await load(form.getAttribute("action"), p) : d0;
last = Math.max(1, ...[...d.querySelectorAll("a[name=nav_id]")].map(a => +(a.getAttribute("href").match(/page(\d+)/)?.[1] || 1)));
by = Q.sort || "Cena"; link = [...d.querySelectorAll("#head_line a")].find(a => T(a) == by); if (link) d = await load(link.getAttribute("href")); if (link && Q.descending) d = await load([...d.querySelectorAll("#head_line a")].find(a => T(a) == by).getAttribute("href")); heads = [...d.querySelectorAll("#head_line td")].map(T).slice(1); out = []; pages = 0; let next; const seen = new Set();
for (;;) { pages++; next = [...d.querySelectorAll("a[name=nav_id]")].find(a => /Nākam/.test(T(a)))?.getAttribute("href"); for (const r of d.querySelectorAll("tr[id^=tr_]")) { const a = r.querySelector("a.am"); if (!a || seen.has(r.id)) continue; seen.add(r.id); const tds = [...r.querySelectorAll("td")].slice(3).map(T); out.push({ t: T(a).slice(0, 90), c: tds, p: num(tds.at(-1)), u: a.getAttribute("href") }) }
  if (pages >= Math.min(last, Q.pages || 3)) break; if (!next) break; d = await load(next) }
wrong = 0; for (const [k, v] of Object.entries(Q.filter || {})) { const exact = heads.indexOf(k), c = exact >= 0 ? exact : heads.findIndex(h => h.toLowerCase().startsWith(k.toLowerCase()) || (k == "Istabas" && h == "Ist.") || (k == "Platība" && h == "m²")); if (c < 0) continue;
  const [lo, hi] = Array.isArray(v) ? v : [v, v]; for (const o of out) { if (k == "Cena" && /dienā|ned/.test(o.c.at(-1))) continue; const x = num(o.c[c - heads.length + o.c.length]); if (x != null && typeof (lo ?? hi) == "number" && ((lo != null && x < lo) || (hi != null && x > hi))) wrong++ } }
if (!wrong) break; await new Promise(r => setTimeout(r, 700 * attempt)) } });
if (wrong) return "FAILED: the site keeps mixing up the filters, probably another tab is searching ss.lv. Wait and try again.";
const wanted = out.filter(o => o.p && (!Q.per || o.c.at(-1).includes(Q.per)) && !/pērku|maiņai/i.test(o.c.at(-1))); if (by == "Cena" && !Q.descending) wanted.sort((a, b) => a.p - b.p);
return `${fixed}${T(d0.querySelector("title"))}\n${out.length} ads read on ${pages} of ${last} pages, ${wanted.length} with a price${unknown.length ? "\nNOT APPLIED: " + unknown.join(", ") : ""}\nFILTERS HERE: ${Object.entries(fields).map(([k, es]) => k + (es[1] ? " [from, to]" : "") + (es[0].options ? " {" + [...es[0].options].map(T).filter(Boolean).slice(0, 12).join(", ") + "}" : "")).join("; ")}\nCOLUMNS: ${heads.join(" | ")}. ${link ? "Sorted by the site by " + by + (Q.descending ? ", highest first" : ", lowest first") : "NOT SORTED BY THE SITE, only within the pages read"}:\n` + wanted.slice(0, Q.show || 15).map(o => `${o.c.join(" | ")} | ${o.t} | ${o.u}`).join("\n") + (Q.read ? "\n\nTHE FIRST " + Q.read + " IN FULL\n" + (await Promise.all(wanted.slice(0, Math.min(Q.read, 6)).map(o => readAd(o.u)))).join("\n\n") : "") })(Q)
```
