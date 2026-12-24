# Find jobs or apprenticeships, and read the ads

arbeitsagentur.de · 5 commands: open, read the list, narrow by a wish, read the best, close · checked 2026-12-24, 2 jobs, last small fixes only by us · **ask the user about the terms first** · traps: [map](../map.md)

- **Save the commands** below without retyping (`FILE` = this file; on Windows, save the blocks yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/ba" n ".js")}' FILE`
- **Open the search:** `open "https://www.arbeitsagentur.de/jobsuche/suche?suchbereich=jobs&was=Koch&wo=Bonn&umkreis=25&arbeitszeit=tz;mj&zeitarbeit=true&sort=veroeffdatum"`
  - `suchbereich`: `jobs` or `ausbildung` (apprenticeships). Never leave it out
  - `was`: the job in German, such as `Verkäufer/in`. Few or no ads? Try a wider word: `Servicekraft` or `Gastronomie` instead of `Kellner/in`. `wo`: town or postcode. `umkreis`: any km, `0` = only that town
  - `arbeitszeit`: `vz` full time, `tz` part time, `mj` mini-job, `snw` shifts, nights, weekends. Several with `;` = any of these
  - `veroeffentlichtseit`: published in the last `7`, `14` or `28` days
  - `befristung=2` permanent; hides ads that say so only in the text · `homeoffice=prozentual_0` · `quereinstieg=true` open to career changers
  - `verguetung=stunde_18` 18 € an hour or more, `jahr_40000` a year; apprentices `ausbildungsverguetung=monat_1000`. Shows only ads with that kind of pay in the list
  - `zeitarbeit=true` **hides** temp agencies · `pav=true` adds private recruiters
  - `sort`: `veroeffdatum` newest, `entfernung` nearest
- **Read the list,** at once: `js TAB "Q = {}; $(cat ~/.cdp/ba1.js)"`. 25 ads; `more: 2` loads 50 more. `skip: 'Leitung|Azubi'` leaves out titles. **"WARNING"? Fix the address first**
- **Over 15 ads, and a wish the list doesn't show? Let the site search the texts:** add ONE German word to `was`, such as `was=Koch%20Tagdienst`, and read that list. At most 3 words, one search each. It finds the exact word, so ads can say it otherwise
- **Read the best,** up to 8 at a time, all from the list open now: `js TAB "Q = {ids: ['ID1', 'ID2']}; $(cat ~/.cdp/ba2.js)"`. The ID ends each line. It prints the facts and the lines on pay, hours, shifts, German, school and dates; `find: 'Hund|Parkplatz'` adds lines on other wishes, `text: 4000` the whole text. **At most 16 ads;** say how many you left unread
- **"THE FULL AD IS ON ANOTHER SITE"?** Look for another copy by the same employer in the list, else give the user the link
- **Pay is often only in the text.** Not mentioned: say so. Title and text disagree, such as on the year: say so
- **Tell the user:** title, employer (a job service? say so), place, pay, hours, start, date published, link (`https://www.arbeitsagentur.de/jobsuche/jobdetail/ID`), how many ads you read

```js
(async Q => { const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\u00ad/g, "").replace(/\s+/g, " ").trim(), ITEM = "jb-job-listen-eintrag", n = () => $$(ITEM).length, none = () => /(0|Keine) Ergebnisse für diese Suche|Keine Verbindung/.test(document.body.innerText);
for (let i = 0; i < 80 && !n() && !none(); i++) await nap(250); await nap(500);
const head = T($("h1")) || document.title, total = +(head.match(/^([\d.]+)/)?.[1] || "").replace(/\./g, ""), asked = new URL(performance.getEntriesByType("navigation")[0].name).searchParams, warn = [];
const chips = $$("button").map(T).filter(x => /^Entferne /.test(x)).map(x => x.slice(9)), names = { arbeitszeit: "Arbeitszeit", veroeffentlichtseit: "Veröffentlicht", homeoffice: "Homeoffice", zeitarbeit: "Zeitarbeit", externestellenboersen: "Externe", befristung: "Befristung", verguetung: "Stundenlohn|Jahresgehalt", quereinstieg: "Quereinstieg", ausbildungsverguetung: "Monatliche Vergütung", schulbildung: "Schulabschluss", pav: "Personalvermittlung", angebotsart: "Angebotsart" }, known = ["suchbereich", "was", "wo", "umkreis", "sort", "id", "page"];
for (const [k, v] of asked) { if (known.includes(k)) continue; if (!names[k]) warn.push(`"${k}" is not a filter of this site`); else if (chips.filter(c => new RegExp("^(" + names[k] + ")").test(c)).length < v.split(";").length) warn.push(`the filter ${k}=${v} did not work`) }
if (!asked.get("suchbereich")) warn.push("no suchbereich in the address: the site used the last one opened");
for (let k = 0; k < (Q.more || 0); k++) { const c = n(), b = $("#ergebnisliste-ladeweitere-button"); if (!b) break; await nap(2000); b.click(); for (let i = 0; i < 40 && n() == c; i++) await nap(250); await nap(400) }
const first = parseInt(T($("h2", $(ITEM) || document))) || 1, seen = new Map(), re = x => new RegExp(x, "i"); let left = 0;
for (const e of $$(ITEM)) { const a = $("a[href*=jobdetail]", e), f = k => T($(`[id$="-${k}"]`, e)).replace(/^[^:]{3,25}: /, ""), date = k => ($(`[id$="-${k}"]`, e)?.title || "").split(": ").pop(), title = f("titel").replace(/^\d+\. /, "");
 if ((Q.skip && re(Q.skip).test(title)) || (Q.only && !re(Q.only).test(title))) { left++; continue }
 const key = [title, f("firma"), f("arbeitsort")].join(" | "); if (seen.has(key)) { seen.get(key).twins.push(a.pathname.split("/").pop()); continue }
 seen.set(key, { twins: [], line: [key, f("anstellungsart"), f("befristung"), ...$$(".besondere-merkmale li", e).map(T), "published " + date("veroeffentlichungsdatum")], id: a.pathname.split("/").pop() }) }
return `${head}\nTab: ${T($("[role=tab][aria-selected=true]"))} | within: ${T($("button[id^=umkreis]"))} | filters: ${chips.join("; ") || "none"} | sorted by: ${T($("#sortierung-dropdown-button")) || "?"}\n` + warn.map(w => "WARNING: " + w + "\n").join("") + (/Keine Verbindung/.test(head) ? "THE SITE REPORTS NO CONNECTION: check the filter values, try once more, then tell the user." : !n() ? (total ? "WARNING: the site counts " + total + " ads but shows none here: the page number is too high, or it is still loading." : "NOTHING FOUND. This also happens when the site doesn't know the place or the word: check the spelling, try another job name or a wider area.") : `Ads ${first} to ${first + n() - 1} of ${total}${first + n() - 1 < total ? ", more: 1 loads 25 more" : ""}. ${left ? left + " left out by title. " : ""}No pay in a line = not given in the list\n` + [...seen.values()].map(s => s.line.filter(Boolean).join(" | ") + " | " + s.id + (s.twins.length ? " | same title and place: " + s.twins.join(", ") : "")).join("\n")) })(Q)
```

```js
(async Q => { const $ = s => document.querySelector(s), nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\u00ad/g, "").replace(/\s+/g, " ").trim(), out = []; let read = 0; const D = "#detail-kopfbereich-", dec = x => { try { return dec1(dec1(x)) } catch { return x } }, dec1 = decodeURIComponent, open = id => dec(T($("#detail-footer-referenznummer"))).includes(dec(id));
const words = "€|\\bEUR|Lohn|Gehalt|Vergütung|\\d Uhr|Stunden|Std\\.|Wochenend|Schicht|Nacht|Samstag|Deutsch|Sprach|Führerschein|Ausbildung (als|zu)|abgeschlossen|Schulabschluss|Realschul|Mittlere|Berufsschul|Beginn|\\b202\\d|Quereinst|Berufserfahrung|Tarif|Zeitarbeit|Arbeitnehmerüberlassung";
for (const id of Q.ids.slice(0, 8)) { const a = $(`a[id^=ergebnisliste-item][href$="/${id}"]`); if (!a && !location.pathname.endsWith("/" + id)) { out.push(id + ": not in the list on this page. Open https://www.arbeitsagentur.de/jobsuche/jobdetail/" + id + " and run this again"); continue }
 if (a && read++) await nap((Q.pause ?? 3) * 1000); a?.click();
 for (let i = 0; i < 60 && !(open(id) && $(D + "titel")); i++) await nap(250); await nap(250);
 if (!open(id)) { out.push("STOPPED at " + id + ": the ad did not open. Look at the page; don't repeat."); break }
 const box = $("#detail-beschreibung-text-container") || $("#detail-beschreibung-container"), lines = [...new Set((box?.innerText || "").replace(/\u00ad/g, "").split(/\n+|(?<=[a-zäöüß]{5}[.!?]) (?=[A-ZÄÖÜ])/).map(x => x.replace(/\s+/g, " ").trim()).filter(x => x.length > 2))], text = lines.join(" "), hits = re => lines.filter(x => new RegExp(re, "i").test(x)).slice(0, 18).map(x => x.slice(0, 180)).join(" / "), ext = [...document.querySelectorAll("#detail-beschreibung-container a[href^=http]")].find(x => /Externe Seite/i.test(x.innerText));
 out.push([T($(D + "titel")) + " | " + T($(D + "firma")), [...document.querySelectorAll('[id^="detail-kopfbereich-"]')].filter(e => /^(SPAN|LI)$/.test(e.tagName) && !/titel|firma/.test(e.id)).map(T).filter(Boolean).join(" | "), "Where: " + ([...document.querySelectorAll('a[id^="detail-arbeitsorte-arbeitsort-"]')].map(T).join("; ") || "see above"), ...(ext ? ["THE FULL AD IS ON ANOTHER SITE: " + ext.href] : ["IN THE TEXT: " + (hits(words) || "nothing about pay, hours, shifts, German or training"), Q.find ? "LOOKED FOR " + Q.find + ": " + (hits(Q.find) || "not mentioned") : "", "TEXT: " + text.slice(0, Q.text ?? 200) + (text.length > (Q.text ?? 200) ? " […]" : "")]), "https://www.arbeitsagentur.de/jobsuche/jobdetail/" + id].filter(Boolean).join("\n"));
 $("#detailansicht-close")?.click(); await nap(250) }
return out.join("\n\n") + (Q.ids.length > 8 ? "\n\nNOT READ: " + Q.ids.slice(8).join(", ") : "") })(Q)
```
