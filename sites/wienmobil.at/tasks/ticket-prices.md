# Ticket prices

wienmobil.at · 3 commands: open, read, close · checked 2026-12-24, 6 jobs · traps: [map](../map.md)

- **Save the command** below without retyping (`FILE` = this file; on Windows, save the block yourself), in the same step as `open`:
  `awk '/^```js/{n++; f=1; next} /^```/{f=0} f{print > (ENVIRON["HOME"] "/.cdp/wientickets" n ".js")}' FILE`
- **Open** `https://shop.wienmobil.at/en/products` (or `nav` there in the tab you have). Leave the cookie window alone
- **Read the tickets you need:** `js TAB "Q = {day: '2027-01-20', tickets: ['SINGLE_VIE', '244872_VIE', 'T7T31_VIE']}; $(cat ~/.cdp/wientickets1.js)"`
  - `SINGLE_VIE` one trip, `244872_VIE` 24 hours, `T7T31_VIE` 7 and 31 days, `VAL_ALL` airport bus, `CAT_ALL` City Airport Train, `CITY_VIE` Vienna City Card (sold here only until 31 December 2026, then on viennacitycard.at), `ANNUAL_VIE` annual pass
  - `day` = first day of travel. **Fares change with it.** Tickets are sold about 59 days ahead: for a later day the command reads a start in 55 days and says so
  - **The single ticket has no date:** the command shows today's price. From 1 January 2027 it costs 3.10 €, reduced 1.60 €. Fares change every 1 January: for a trip in a later year look for the new list in the [FAQ](https://shop.wienmobil.at/en/services/faq)
  - `Q = {}` lists every ticket with its code, but with "from" prices
- **It prints** price and conditions (reductions, ID, refunds). **What a price covers:** one person, digital ticket, tax included. Post costs more. Only one price and no reduced one? Then the shop has no child or senior price: say so. For the annual pass it shows only the first choice
- **Never** fill in names or click "Add to cart"
- **Tell the user:** normal and reduced price, who gets the reduction, the conditions that matter, and your sum for everyone

```js
(async Q => { const nap = ms => new Promise(r => setTimeout(r, ms)), $$ = s => [...document.querySelectorAll(s)], until = async f => { for (let i = 0; i < 60 && !f(); i++) await nap(250); return f() }, out = [];
const T = () => document.body.innerText.split("\nProducts\nSingle cards & time cards\nTickets for")[0].split("\nSearch routes\n").pop();
const card = c => $$("a").find(a => a.href.endsWith("/products/" + c)), onList = () => location.pathname.endsWith("/products") && card("SINGLE_VIE");
const price = () => { const p = T().split("Product Selection (")[1]; return p ? p.split("\nPrice\n")[0].split("\n").slice(1).filter(x => x.trim() && !x.includes(" Euro ")).join(" ") : "no price shown" };
const list = async () => { if (!onList()) $$("a").find(a => a.href.endsWith("/en/products") && a.getClientRects().length)?.click(); const ok = await until(onList); await nap(500); return ok };
if (!await list()) return "NO PRODUCTS SHOWN, open the page again: " + T().slice(0, 500);
if (!Q.tickets) return T().split("\n").map(x => x.trim()).filter(x => x && !x.includes(" Euro ")).join(" | ").split("| product |").join("\n") + "\nCodes in this order: " + [...new Set($$("a").filter(a => a.href.includes("/products/")).map(a => a.href.split("/").pop()))].join(", ");
for (const c of Q.tickets) { if (!await list() || !card(c)) { out.push(c + ": NOT ON THE LIST"); continue } card(c).click();
 if (!await until(() => location.pathname.endsWith("/" + c) && T().includes("Ticket details") && T().includes("\nPrice\n"))) { out.push(c + ": DID NOT LOAD"); continue } await nap(1000);
 const t = T().split("Ticket details")[1].split("\n").map(x => x.trim()).filter(Boolean), i = t.indexOf("Tariff"); out.push(`\n${t[0]} (${c}): ${t[1]}`);
 if (i > 0) out.push("  " + t.slice(i + 1, t.indexOf("Add Passenger")).join(" | "));
 const more = document.querySelector("button.btn-trigger-overlay--text-link"); if (more) { more.click(); const box = await until(() => document.querySelector(".overlay-body")?.innerText.trim() && document.querySelector(".overlay-body")); if (box) out.push("  Conditions: " + box.innerText.replace(/\s+/g, " ").trim().slice(0, 2200)); document.querySelector(".overlay-close-button")?.click(); await until(() => !document.querySelector(".overlay-body")); await nap(300) }
 const field = () => $$("input[id^=date-picker]")[0], bad = () => T().includes("valid date"), radios = () => $$("input[type=radio]").filter(e => /^\d+ (day|hour)/i.test(e.getAttribute("aria-label") || "")), de = d => d.toISOString().slice(0, 10).split("-").reverse().join(".");
 const setDay = async v => { const f = field(); f.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(f, v); for (const e of ["input", "change"]) f.dispatchEvent(new Event(e, { bubbles: true })); f.blur(); await nap(1800); return !bad() };
 const n = radios().length; if (n) { radios()[0].click(); await nap(1000) } let when = field() ? "start " + field().value : "bought today";
 if (Q.day && field()) { const want = de(new Date(Q.day)); when = "start " + want; if (!await setDay(want)) { const near = de(new Date(Date.now() + 55 * 864e5)); when = `start ${want} IS NOT ON SALE YET, so this is for start ${near}`; if (!await setDay(near)) when = "THE SITE DOES NOT SELL IT FOR THIS DAY OR A LATER ONE, don't rely on this price" } }
 for (let k = 0; k < Math.max(n, i < 0 ? 1 : 0); k++) { const label = radios()[k]?.getAttribute("aria-label"); if (n) { radios()[k].click(); await nap(600); await until(() => price().toLowerCase().includes(label.toLowerCase().split(/\s+/).slice(0, 2).join(" "))); await nap(900) } out.push(`  ${label ? label + ": " : ""}${price()} (${when}${field() ? ", field shows " + field().value : ""})`) }
 if (i > 0) out.push(`  (${when})`) }
return out.join("\n") })(Q)
```
