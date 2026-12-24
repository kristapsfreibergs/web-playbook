(async Q => {
const $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), T = e => (e?.innerText || "").replace(/\s+/g, " ").trim();
const rows = () => $$("[data-testid=journey-list] a"), box = () => $$("[data-testid=journey-details-content]")[0], field = n => $$(`#planner input[name=${n}]`)[0], hm = /^\d\d:\d\d$/;
const min = x => { const [h, m] = x.split(":"); return h * 60 + +m }, clock = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`, plain = s => s.normalize("NFD").replace(/[^a-z0-9]/gi, "").toLowerCase();
const wait = async (f, ms = 15000) => { for (let i = 0; i < ms / 100; i++) { const v = f(); if (v) return v; await nap(100) } };
const put = (e, v) => { e.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, v); e.dispatchEvent(new Event("input", {bubbles: true})) };
const cmd = o => `run 9292.nl/plan-trip TAB https://9292.nl/en/planner "Q = {${Object.entries(o).filter(([k, v]) => v !== undefined && v !== false && k != "trip").map(([k, v]) => `${k}: ${Array.isArray(v) ? "[" + v.map(x => `'${x}'`).join(", ") + "]" : typeof v == "string" ? "'" + v.replace(/'/g, "\\'") + "'" : v}`).join(", ")}}"`;
// names of today's options keep working
let after, end, S;
const same = !Q.from && !Q.to;
if (same) {
  S = window.__nl; if (!S || !rows().length) return "STOPPED: no search in this tab. Give from, to, day and a time, with the address https://9292.nl/en/planner";
  const site = ["day", "date", "time", "minChange", "extra", "noBooking", "noSupplement", "without", "accessible", "lessWalking"].filter(k => Q[k] !== undefined && String(Q[k]) != String(S.Q[k]));
  if (site.length) return `STOPPED: ${site.join(", ")} needs a new search: ${cmd({...S.Q, from: S.places[0].use, to: S.places[1].use, ...Q})}`;
  Q = {...S.Q, trip: undefined, ...Q};
} else {
  Q = {...Q, day: Q.day || Q.date, arriveBy: Q.arriveBy || (Q.arrive ? Q.time : undefined), after: Q.after || (Q.arrive ? undefined : Q.time), minChange: Q.minChange || Q.extra, details: Q.details ?? (typeof Q.open == "number" ? Q.open : undefined), trip: Q.trip || (Array.isArray(Q.open) ? Q.open.join(", ") : undefined)};
  for (const k of ["date", "time", "arrive", "extra", "open"]) delete Q[k];
}
after = Q.after; end = Q.arriveBy;
const bad = ["after", "before", "arriveBy"].filter(k => Q[k] && !hm.test(Q[k]));
if (!/^20\d\d-\d\d-\d\d$/.test(Q.day || "") || bad.length || !(after || end || Q.before)) return `STOPPED: write day: 'YYYY-MM-DD' and at least one of after: 'HH:MM' (leave from), arriveBy: 'HH:MM', before: 'HH:MM' (leave by)`;
const byArr = !!end, start = after || (Q.before ? clock(Math.max(0, min(Q.before) - 120)) : ""), t = end || start;
const dayName = () => { const m = document.title.match(/(\w+) (\d+) (\w+) (20\d\d) at/); return m ? `${m[1].slice(0, 3)} ${m[2]} ${m[3].slice(0, 3)} ${m[4]}` : "?" };
const read = e => { const x = $$("time", e).map(x => x.innerText.trim()), live = $$("del", e).map(x => x.getAttribute("aria-label")).join(", "), k = $$("svg[aria-label]", e).flatMap(x => x.getAttribute("aria-label").replace(/Subway/g, "Metro").split(", ")); return {dep: x[0], arr: x[1], dur: (T(e).match(/\d+h( ?\d+m)?|\d+m/) || ["?"])[0], price: (T(e).match(/€ ?\d[\d.,]*/) || [""])[0].replace(" ", ""), k, live, href: e.href, legs: k.filter(x => x != "Walking").length} };

if (!same) {
  if (!Q.from || !Q.to) return "STOPPED: give both from and to";
  if (!await wait(() => field("to"))) return "STOPPED: no search form here. Use the address https://9292.nl/en/planner";
  if (field("fromId")?.value || /selected/i.test(T($$("#planner")[0]))) return "STOPPED: the old search is still filled in. Run again with the address https://9292.nl/en/planner instead of -";
  const [y, m, d] = Q.day.split("-"), dmy = `${d}-${m}-${y}`; let got = "";
  $$(`#planner [role=radio][aria-label=${byArr ? "Arrive" : "Depart"}]`)[0].click(); await nap(300);
  for (let i = 0; i < 12 && got != dmy; i++) { put(field("date"), dmy); await nap(100); got = field("date").value; if (got != dmy) await nap(400) }
  field("date").blur(); if (got != dmy) return `STOPPED: the site can't plan ${dmy}. The nearest day it offers is ${got}. Tell the user, and when to look again (about 8 weeks before). Don't use another day without saying so`;
  await nap(300); put(field("time"), t); field("time").blur(); await nap(350);
  const steps = [1, 2, 5, 10, 15], extra = Q.minChange ? steps.find(s => s >= Q.minChange) || 15 : 0;
  if (Q.without?.length || extra || Q.accessible || Q.noBooking || Q.noSupplement || Q.lessWalking) {
    $$("#planner button[aria-haspopup=dialog]").pop().click(); const b = await wait(() => $$("[role=dialog]").find(x => /Type of transport/.test(T(x)))); await nap(300);
    const hit = (s, w) => $$(s, b).find(e => [T(e), e.value, e.getAttribute("aria-label")].includes(String(w))), sw = id => $$("#" + id, b)[0];
    const todo = [...[Q.without || []].flat().map(w => hit("button", w[0].toUpperCase() + w.slice(1).toLowerCase())), extra ? hit("[role=radio]", extra) : 0, Q.accessible ? sw("accessible") : 0, Q.noBooking ? sw("onDemand") : 0, Q.noSupplement ? sw("withSurcharge") : 0, Q.lessWalking ? sw("limitWalking") : 0];
    if (todo.includes(undefined)) return "STOPPED: without can hold 'Bus', 'Train', 'Tram', 'Metro', 'Ferry', as in without: ['Bus', 'Tram']";
    for (const e of todo) if (e) { e.click(); await nap(150) }
    hit("button", "Apply").click(); await nap(500);
  }
  const places = [];
  for (const n of ["from", "to"]) {
    const [ask, id] = Q[n].split("#").map(x => x.trim()), town = plain(ask.split(",").slice(1).join("")); put(field(n), ask); await wait(() => $$("[role=option]").length, 6000); await nap(800);
    const all = $$("[role=option]").map(e => { const [name, rest] = e.innerText.split(/\n+/), [kind, place] = (rest || "").split("•").map(x => x.trim()); return {e, id: e.id, name: name.trim(), kind, town: place, s: `${name.trim()} (${kind}, ${place})`, use: `${name.trim()} #${e.id}`} });
    const list = why => `STOPPED: ${why}. Run again with one of these, up to its end, as ${n}:\n` + all.map(o => `'${o.use.replace(/'/g, "\\'")}'  (${o.kind}, ${o.town})`).join("\n");
    const c = id ? all.find(o => o.id == id) : all[0], others = all.filter(o => o != c);
    if (!c) return all.length ? list(`"${id}" isn't among the places the site shows for "${ask}"`) : `STOPPED: the site does not know "${Q[n]}" (${n}). Try the town alone, a station, a stop, a street with town, or the postcode`;
    if (!id) {
      const twin = others.filter(o => o.name == c.name && (o.town == c.town ? o.kind == c.kind : !town && (!/^(Train station|Place)$/.test(c.kind) || o.kind == c.kind)));
      if (twin.length) return list(`"${Q[n]}" (${n}) means several places. If the user's words don't settle it, ask`);
      if (town && plain(c.town) != town && !plain(c.name).includes(town) && all.some(o => plain(o.town) == town)) return list(`the first suggestion for "${Q[n]}" (${n}) is in another town, ${c.town}`);
    }
    const exact = id || plain(c.name + c.town) == plain(ask) || plain(c.name) == plain(ask) && /^(Train station|Place)/.test(c.kind);
    const rivals = exact || /^(Train station|Place)$/.test(c.kind) ? [] : others.filter(o => plain(o.name).includes(plain(ask.split(",")[0])) || plain(ask.split(",")[0]).split(/(?<=^.{6})/)[0] == plain(o.name).slice(0, 6));
    places.push({...c, e: 0, line: `${n}: ${c.s}${exact ? "" : ` for "${ask}"${[plain(ask.split(",")[0])].some(w => !plain(c.name + c.town).includes(w) && !w.includes(plain(c.name))) ? " (CHECK: another name than you gave" + (c.kind == "Place" ? ", this is the middle of the town" : "") + ")" : ""}` + (others.length ? (rivals.length ? ". CHECK, THESE FIT TOO: " : ". Not used: ") + (rivals.length ? rivals.slice(0, 4) : others.slice(0, 2)).map(o => `${o.s} #${o.id}`).join("; ") : "")}`});
    c.e.click(); if (!await wait(() => field(n + "Id")?.value == c.id, 4000)) return `STOPPED: could not choose ${c.s}`;
  }
  S = {places, det: {}, Q};
  if (!await wait(() => { const c = rows().find(e => e.getAttribute("aria-current") == "page"); return c && box() && dayName() != "?" && document.title.includes("at " + $$("time", c)[0]?.innerText.trim()) }, 25000)) return "NO TRIPS SHOWN by the site for this search. Loosen the filters or try another hour before telling the user there is nothing\n" + places.map(p => p.line).join("\n") + "\npage: " + T($$("#planner")[0]?.parentElement?.parentElement || document.body).replace(/^.*?Options/, "").slice(0, 300);
  await nap(300);
  const u = decodeURIComponent(location.pathname).match(/\/(Departure|Arrival)\/([\dT-]+)/) || [], o = new URLSearchParams(location.search);
  S.real = u[2] ? new Date(u[2].replace(/(\d\d)(\d\d)$/, "$1:$2") + "Z").toLocaleString("sv-SE", {timeZone: "Europe/Amsterdam"}).slice(0, 16) : "?"; S.first = dayName();
  S.off = Math.round((Date.parse(S.first.slice(4) + " 12:00 UTC") - Date.parse(Q.day + "T12:00Z")) / 864e5); S.row0 = (rows().find(e => e.getAttribute("aria-current") == "page") || rows()[0]).href; if (isNaN(S.off)) return "STOPPED: the page did not show which day the trips are on. Run the same command again";
  S.opts = [o.get("modalities") == "Bus,Train,Tram,Subway,Ferry" ? "" : "only " + o.get("modalities"), +o.get("extraInterchangeTime") ? o.get("extraInterchangeTime") + " more minutes per change" : "", o.get("planWithAccessibility") == "true" ? "accessible trip" : "", o.get("onDemand") == "false" ? "no stop taxis" : "", o.get("withSurcharge") == "false" ? "no trains with supplement" : "", o.get("limitWalking") == "true" ? "stops nearby" : ""].filter(Boolean).join(", ") || "none";
}
// minutes counted from 00:00 of the day asked
const load = () => { const L = rows().map(read); let shift = 0; L.forEach((r, i) => { if (i && min(r.dep) < min(L[i - 1].dep) - 600) shift++; r.shift = shift }); const base = S.off - (L.find(r => r.href == S.row0)?.shift || 0); for (const r of L) { r.shift += base; r.d = r.shift * 1440 + min(r.dep); r.a = r.shift * 1440 + min(r.arr) + (min(r.arr) < min(r.dep) ? 1440 : 0) } return L };
const more = async w => { const n = rows().length, b = $$("button").find(e => new RegExp(w + " journeys").test(e.getAttribute("aria-label") || "")); if (!b) return; b.click(); const ok = await wait(() => rows().length > n, 8000); await nap(500); return ok };
let L = load(), n = 0, stuck = "";
const t0 = Date.now(), go = () => Date.now() - t0 < 30000, step = async w => { if (!$$("button").some(e => new RegExp(w + " journeys").test(e.getAttribute("aria-label") || ""))) { stuck = "end"; return } return await more(w) };
const night = after && !end && !Q.before && min(after) >= 1140;
const A = end ? min(end) : 1e9, D = after ? min(after) : -1e9, B = Q.before ? min(Q.before) : night ? 1620 : 1e9;
if (!same || Q.later || Q.earlier) {
  for (let i = 0; i < (Q.earlier || 0); i++) await more("earlier"); for (let i = 0; i < (Q.later || 0); i++) await more("later"); L = load();
  if (end) while (n++ < (after ? 15 : 1) && go() && L.length && L[0].d >= D && (after || L.filter(r => r.a <= A).length < 5) && await step("earlier")) L = load();
  else if (Q.before || night) while (n++ < 15 && go() && L.length && L[L.length - 1].d <= B && !(night && S.off > 0) && await step("later")) L = load();
}
const whole = stuck == "end" || !L.length ? true : end ? !after || L[0]?.d < D : !(Q.before || night) || S.off > 0 || L[L.length - 1]?.d > B;
const inTime = r => r.a <= A && r.d >= D && r.d <= B, ok = r => inTime(r) && (Q.changes == null || r.legs - 1 <= Q.changes) && (!Q.direct || r.legs <= 1), fit = L.filter(ok), len = r => r.a - r.d, pr = r => r.price ? +r.price.slice(1).replace(",", "") : 1e9;
const byTime = end || Q.before && !after ? (a, b) => b.d - a.d || a.k.includes("Taxi") - b.k.includes("Taxi") || a.a - b.a : (a, b) => a.a - b.a || b.d - a.d, key = {duration: len, changes: r => r.legs, price: pr}[Q.sort], best = fit.slice().sort((a, b) => (key ? key(a) - key(b) : 0) || byTime(a, b));
const early = end && after && !key && whole ? fit.slice().sort((a, b) => a.a - b.a || b.d - a.d)[0] : 0; if (early && early != best[0]) best.splice(1, 0, ...best.splice(best.indexOf(early), 1));
const lastN = night && S.off <= 0 && !key ? fit.slice().sort((a, b) => b.d - a.d || a.a - b.a)[0] : 0, morning = night && L.find(r => r.d > B); if (lastN && lastN != best[0]) best.splice(1, 0, ...best.splice(best.indexOf(lastN), 1));
const want = Q.trip ? L.filter(r => String(Q.trip).includes(r.dep)) : best.slice(0, Q.details ?? 2), label = r => (r.shift > 1 ? r.shift + " DAYS LATER " : r.shift == 1 ? "NEXT DAY " : r.shift < 0 ? "DAY BEFORE " : "") + r.dep + "-" + r.arr + (min(r.arr) < min(r.dep) ? " (after midnight)" : "");
// one trip in full: a line per stop, notices, tight changes, supplement, price parts
const open = async r => {
  if (S.det[r.href]) return S.det[r.href]; const i = L.indexOf(r); rows()[i].click();
  if (!await wait(() => rows()[i]?.getAttribute("aria-current") == "page" && document.title.includes("at " + r.dep) && T(box()).includes(r.dep) && T(box()).includes(r.arr) && !T(box()).includes("undefined"), 10000)) return {text: "could not open this trip", flags: []}; await nap(350);
  const x = box().innerText.split(/\n+/).map(s => s.trim()).filter((s, i, l) => s && s != l[i - 1] && !/^(Open map|Zoom to route segment|Share|Calendar|Print|Buy e-ticket|Price information|The price of your journey)$/.test(s)), from = x.findIndex((s, i) => hm.test(s)), lines = [], notes = [], tight = [], sups = []; let walk = 0, lastArr = null, w = 0, cur;
  for (let i = from; i >= 0 && i < x.length; i++) { const s = x[i], g = s.match(/^(\d+) min\. walking/);
    if (hm.test(s)) { cur = [s]; lines.push(cur); continue }
    if (g) { walk += +g[1]; cur.push("WALK " + g[1] + " min"); continue }
    if (/^\([\d.,]+ ?k?m\)$/.test(s)) { cur[cur.length - 1] += " " + s; continue }
    if (/^Supplement/.test(s)) { sups.push({l: cur, on: s.replace(/^Supplement ?/, "") || "stretch not named"}); continue }
    const out = s.match(/^Vergeet niet uit te checken bij (.+?) en opnieuw/); if (out) { cur.push("check out at " + out[1] + ", then check in again"); continue }
    if (/transfer time/.test(s)) continue;
    if (s.split(" ").length > 7) { notes.push(s); continue }
    cur.push(s.replace(/^Train station /, "").replace(/Subway/g, "Metro").replace(/^Towards /, "to ").replace(/(Bus|Tram|Metro|Sprinter|Intercity|direct|train)(?=[A-Z]*\d)/, "$1 ")) }
  const legs = []; for (let i = 0; i < lines.length; i++) { const l = lines[i], ride = l.some(s => /^to /.test(s)), wk = l.find(s => /^WALK/.test(s)); if (ride) { if (lastArr != null) { const gap = (min(l[0]) - lastArr + 1440) % 1440; legs.push(`${l[1]}: ${gap} min${w ? ", " + w + " of them walking" : ""}${gap - w <= 3 ? " TIGHT" : ""}`); if (gap - w <= 3) tight.push(gap) } w = 0; lastArr = lines[i + 1] ? min(lines[i + 1][0]) : null } if (wk) w = +wk.match(/\d+/)[0]; }
  // inside = both ends of the stretch are used, or the ride goes from one side of Schiphol - Rotterdam to the other
  const south = /^(Rotterdam|Breda|Tilburg|Eindhoven|Antwerpen|Brussel|Noorderkempen|Paris|Parijs)/, north = /^(Schiphol|Amsterdam|Duivendrecht|Diemen|Hilversum|Amersfoort|Almere|Lelystad|Zwolle|Assen|Groningen|Heerenveen|Leeuwarden|Apeldoorn|Deventer)/;
  for (const u of sups) { const a = u.l[1] || "", b = lines[lines.indexOf(u.l) + 1]?.[1] || "", e = u.on.split(" - ").map(z => z.trim()), at = (z, y) => !!y && z.startsWith(y), main = /Schiphol/.test(u.on) && /Rotterdam/.test(u.on) && e.length == 2;
    u.is = e.length == 2 && (at(a, e[0]) && at(b, e[1]) || at(a, e[1]) && at(b, e[0])) || main && (south.test(a) && north.test(b) || north.test(a) && south.test(b)) ? "in" : main && (south.test(a) && south.test(b) || north.test(a) && north.test(b)) ? "out" : "unclear";
    u.l.push(u.is == "in" ? `SUPPLEMENT (${u.on})` : u.is == "out" ? `supplement only for ${u.on}, which this trip doesn't use (our reading)` : `SUPPLEMENT for ${u.on}, UNCLEAR if this ride needs it`) }
  const sure = sups.find(u => u.is == "in"), maybe = sups.find(u => u.is == "unclear"), sup = sure ? "yes" : maybe ? "unclear" : "";
  let parts = ""; if (!r.price || Q.fares) { const b = $$("button").find(e => /^price information/i.test(T(e))); b?.click(); const g = await wait(() => $$("[role=dialog]").find(e => /Subscription guide|may vary/.test(T(e))), 6000); await nap(250);
    const y = (g?.innerText || "").split(/\n+/).map(s => s.trim()).filter(Boolean), seg = []; let on = false; for (const s of y) { if (/total price/i.test(s)) { on = true; continue } if (/^(Buy e-ticket|Subscription guide)$/.test(s)) break; if (!on) continue; if (/^€/.test(s)) { const z = seg[seg.length - 1]; if (z) z.p.push([z.l, s]) } else if (/klas|reductie|OV-chipkaart|kaart/i.test(s)) { if (seg.length) seg[seg.length - 1].l = s } else seg.push({n: s.replace(/\s+/g, " "), p: [], l: ""}) }
    parts = seg.map(z => { const v = z.p.map(p => +p[1].replace(/[^\d.]/g, "")), full = v[0], cut = z.p.filter(p => /reductie/.test(p[0])).map(p => p[1]); return `${z.n}: ${z.p[0]?.[1] || "not given"}${cut[0] ? `, with discount ${cut[0]}` : ""}${Q.fares && z.p[1] && !/reductie/.test(z.p[1][0]) ? `, 1st class ${z.p[1][1]}` : ""}` }).join("; ");
    if (!parts) parts = r.price ? "" : "the site gives no part either"; $$("button", g || document.createElement("i")).find(e => /^close$/i.test(T(e)))?.click(); await wait(() => !$$("[role=dialog]").some(e => /Subscription guide/.test(T(e))), 3000) }
  const N = Q.people > 1 && r.price ? ` = €${(Q.people * pr(r)).toFixed(2)} for ${Q.people} adults` : "";
  return S.det[r.href] = {sup, tight: tight.length, taxi: r.k.includes("Taxi"), text: `TRIP ${label(r)}, ${dayName()} | ${r.dur} | ${r.legs - 1 < 1 ? "direct" : r.legs - 1 + " change" + (r.legs > 2 ? "s" : "")} | walking ${walk} min in all | ${r.price ? r.price + N : "NO TOTAL PRICE"}${sure ? ` + SUPPLEMENT for ${sure.on}, not in this price; the site doesn't say how much` : maybe ? ` | SUPPLEMENT for ${maybe.on}: unclear if this trip needs it, and not in this price` : ""}\n` + lines.map(l => "  " + l.join(", ")).join("\n") + (legs.length ? "\n  changes: " + legs.join("; ") : "") + (parts ? `\n  ${r.price ? "fares" : "known parts, NOT the whole price"}: ${parts}` : "") + "\n  " + (notes.length ? "NOTICES: " + [...new Set(notes)].join(" / ") : "no notices on this trip")} };
const det = []; for (const r of want) det.push(await open(r));
S.Q = Q; window.__nl = S;
if (same && Q.trip) return want.length ? det.map(d => d.text).join("\n") : `STOPPED: no trip leaves at ${Q.trip}. Times here: ` + L.map(r => r.dep).join(", ");
const show = fit.slice().sort((a, b) => a.d - b.d), cap = Q.max || 14, i0 = end || Q.before && !after ? Math.max(0, show.length - cap) : 0, vis = show.slice(i0, i0 + cap), prices = new Set(vis.map(r => r.price)), one = vis.length > 1 && prices.size == 1, late = end ? L.filter(r => r.a > A && r.d >= D).sort((a, b) => a.d - b.d)[0] : 0, hidden = L.filter(r => inTime(r) && !ok(r)).length;
const line = r => `${label(r)} | ${r.dur} | ${r.k.filter(x => x != "Walking").join("+").replace(/Taxi/g, "Taxi (MUST BE BOOKED)") || "walk"}${one ? "" : " | " + (r.price || "no total price")}${S.det[r.href]?.sup ? " + SUPPLEMENT" + (S.det[r.href].sup == "unclear" ? "?" : "") : !S.det[r.href] && r.k.includes("Train") && Object.values(S.det).some(d => d.sup) ? " *" : ""}${r.live ? " | live times; " + r.live : ""}${r == best[0] ? " <- " + (Q.sort ? "best by " + Q.sort : end ? "latest that fits" : Q.before && !after ? "last before " + Q.before : "first to arrive") : r == early ? " <- first to arrive" : r == lastN ? " <- LAST before 03:00" : ""}`;
const pick = f => fit.slice().sort((a, b) => f(a) - f(b) || byTime(a, b))[0], lo = pick(pr), sum = fit.length > 1 ? `Fastest ${label(pick(len))} (${pick(len).dur}); fewest changes ${label(pick(r => r.legs))} (${Math.max(0, pick(r => r.legs).legs - 1)})${lo.price && !one ? `; lowest price shown ${lo.price} (${fit.filter(r => r.price == lo.price).length} of ${fit.length} trips${fit.some(r => !r.price) ? ", some have no total price" : ""})` : ""}\n` : "";
const used = {...Q, from: S.places[0].use, to: S.places[1].use, details: undefined, trip: undefined, later: undefined, earlier: undefined}, tips = [], op = det.filter(d => d.text);
const tip = (why, o) => tips.push([why, o]);
if (!fit.length && hidden) tip(`All ${hidden} trips in this time have more changes than asked. To see them`, {direct: undefined, changes: undefined});
if (!Q.noBooking && fit.some(r => r.k.includes("Taxi"))) tip("Stop taxis can push normal buses out of this list. Only if the user does not want to book one", {noBooking: true});
if (!Q.noSupplement && op.some(d => d.sup)) tip("Only if the user wants the lowest price or no supplement", {noSupplement: true});
if (!Q.minChange && op.some(d => d.tight)) tip("A change is TIGHT. Only if the user wants easy changes (luggage, children, slow walker)", {minChange: 5});
const cheap = !Q.without && fit.some(r => r.k.includes("Train")) && len(pick(len)) <= 150;
if (cheap) tip("Only if the user wants the CHEAPEST: without trains it can cost less and take longer", {without: ["Train"], direct: undefined, changes: undefined, noSupplement: undefined});
tips.sort((a, b) => /supplement/.test(a[0]) - /supplement/.test(b[0]));
const last = tips.pop();
const [f, g] = S.places.map(p => p.use);
return `${S.real == Q.day + " " + t ? "Searched" : `WRONG DAY OR TIME, asked ${Q.day} ${t}, the site searched`}: ${S.first && S.real} ${byArr ? "(be there by)" : "(leave from)"} | filters: ${S.opts}${S.off > 0 ? "\nNOTHING LEFT THAT DAY after this time, first trip is " + S.first : ""}\n${S.places.map(p => p.line).join("\n")}\n${fit.length} of ${L.length} loaded trips fit${hidden ? `, ${hidden} more in this time have more changes` : ""}. Price = one adult, 2nd class, no discount${one ? `, the same for all: ${[...prices][0] || "no total price"}` : ""}\n` + (i0 ? `(${i0} earlier ones left out)\n` : "") + (fit.length ? vis.map(line).join("\n") : "NOTHING FITS. Loaded trips: " + (L.map(r => label(r) + " " + r.dur).join(", ") || "none")) + (show.length > i0 + cap ? `\n(${show.length - i0 - cap} later ones left out)` : "") + (morning ? `\nAfter 03:00 the next one is ${label(morning)}` : "") + (late ? `\nTOO LATE, the next one: ${label(late)}` : "") + "\n" + (vis.some(r => /\*/.test(line(r))) ? "* = not opened, supplement not checked\n" : "") + sum + (det.length ? "\n" + det.map(d => d.text).join("\n") + "\n" : "") + (whole ? "" : (end ? `Trips that leave between ${after} and ${L[0].dep} are not loaded. Only if one of them is wanted: search again with an earlier arriveBy\n` : `Trips that leave after ${L[L.length - 1].dep} are not loaded. Only if one of them is wanted: search again with a later after\n`)) + `Way back: the same command with from: '${g.replace(/'/g, "\\'")}', to: '${f.replace(/'/g, "\\'")}' and its own day and time\n` + (last ? (fit.length ? "Enough for these times: no need to repeat or check. ONE MORE search only in these cases:\n" : "") + tips.map(([w, o]) => `- ${w}: add ${Object.entries(o).filter(e => e[1] !== undefined).map(([k, v]) => `${k}: ${Array.isArray(v) ? "['" + v.join("', '") + "']" : v}`).join(", ") || "nothing, leave out direct and changes"} to the command\n`).join("") + `- ${last[0]}: ${cmd({...used, ...last[1]})}` : fit.length ? "Enough for these times: no need to repeat or check." : "");
})(Q)
