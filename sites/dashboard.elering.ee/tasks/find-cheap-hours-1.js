(async Q => {
const out = [], miss = [], say = x => out.push(x), list = x => x == null || x === "" ? [] : [].concat(x), Z = "Europe/Riga", pad = n => String(n).padStart(2, 0);
// VAT, standard rates, checked 2026-12-24
const C = { lv: ["LATVIA", 21], ee: ["ESTONIA", 24], lt: ["LITHUANIA", 21], fi: ["FINLAND", 25.5] }, alias = { latvia: "lv", latvija: "lv", estonia: "ee", eesti: "ee", lithuania: "lt", lietuva: "lt", finland: "fi", suomi: "fi" };
const lands = list(Q.country || Q.countries || "LV").map(x => alias[String(x).toLowerCase()] || String(x).toLowerCase()), wrong = lands.find(x => !C[x]); if (wrong) return `WRONG COUNTRY: "${wrong}". This site has: LV, EE, LT, FI`;
// time: everything is Latvian time
const loc = t => new Date(t * 1000).toLocaleString("sv-SE", { timeZone: Z }), dayOf = t => loc(t).slice(0, 10), hm = t => loc(t).slice(11, 16), plus = (d, n) => new Date(Date.parse(d + "T12:00Z") + n * 864e5).toISOString().slice(0, 10), wd = d => new Date(d + "T12:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }) + " " + d;
const at = (d, h) => { const u = Date.parse(`${d}T${h}:00Z`) / 1000; return [3, 2].map(o => u - o * 3600).find(t => loc(t).slice(0, 16) == `${d} ${h}`) ?? u - 7200 };
const now = Date.now() / 1000, today = dayOf(now), tomorrow = plus(today, 1), word = { today, tomorrow };
const days = [...new Set((list(Q.days || Q.day).length ? list(Q.days || Q.day) : ["today", "tomorrow"]).map(d => word[d] || d))].sort(), bad = days.find(d => !/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d)));
if (bad) return `WRONG DAY: "${bad}". Write 'today', 'tomorrow' or a date such as '${tomorrow}'`; if (days.length > 7) return "TOO MANY DAYS: at most 7 in one run";
if (Date.parse(days.at(-1)) - Date.parse(days[0]) > 31 * 864e5) return "DAYS TOO FAR APART: at most 31 days between the first and the last";
const badh = [Q.after, Q.before].find(h => h && !/^(([01]\d|2[0-3]):(00|15|30|45)|24:00)$/.test(h)); if (badh) return `WRONG HOUR: "${badh}". Write HH:MM in quarters, such as after: '22:00', before: '07:00'`;
if (Q.start && !/^([01]\d|2[0-3]):(00|15|30|45)$/.test(Q.start)) return `WRONG START: "${Q.start}". Write HH:MM in quarters, such as start: '18:00'`;
const runs = list(Q.hours || [1, 3, 6]).map(Number), badr = runs.find(h => !(h >= 0.25 && h <= 24 && h * 4 % 1 == 0)); if (badr !== undefined) return "WRONG LENGTH: hours is a number from 0.25 to 24 in quarters, such as hours: 3 or hours: [3, 6]";
if (Q.vat != null && !(+Q.vat >= 0 && +Q.vat < 100)) return "WRONG VAT: write per cent, such as vat: 21"; if (Q.kwh != null && !(+Q.kwh > 0)) return "WRONG KWH: write a number, such as kwh: 40";
// read, one request
const a = at(days[0] < today ? days[0] : days.includes(today) || days[0] == tomorrow ? today : days[0], "00:00"), b = at(plus(days.at(-1), 2), "00:00") - 1, iso = t => new Date(t * 1000).toISOString().slice(0, 19) + "Z", key = iso(a) + iso(b);
const M = window.__el && Date.now() - window.__el.at < 6e5 ? window.__el : (window.__el = { at: Date.now(), got: {} });
if (!M.got[key]) { let r; try { r = await fetch(`https://dashboard.elering.ee/api/nps/price?start=${iso(a)}&end=${iso(b)}`) } catch (e) { return "NOT LOADED: open https://dashboard.elering.ee/en/nps/price first. This is not 'no prices'" }
  if (!r.ok) return `THE SITE REFUSED: error ${r.status}. ${r.status == 403 || r.status == 429 ? "Stop here and tell the user, no other way in" : "Try once more later"}`; const j = await r.json(); if (!j.success || !j.data) return "THE SITE GAVE NO DATA. This is not 'no prices'"; M.got[key] = j.data }
const f = x => (x = x.toFixed(2), x == "-0.00" ? "0.00" : x), avg = v => v.reduce((s, q) => s + q.p, 0) / v.length;
say(`Nord Pool day-ahead prices (from Elering), read ${loc(now).slice(0, 16)}. All times Latvian time. CENTS PER KWH, "without VAT / with VAT". The supplier's margin and the grid fee come on top`);
for (const c of lands) { const vat = Q.vat != null ? +Q.vat : C[c][1], two = x => `${f(x)} / ${f(x * (1 + vat / 100))}`;
  const raw = (M.got[key][c] || []).filter(x => typeof x.price == "number").sort((x, y) => x.timestamp - y.timestamp), P = [];
  raw.forEach((x, i) => { const hourly = x.timestamp % 3600 == 0 && (raw[i + 1] ? raw[i + 1].timestamp : raw[i].timestamp + (i && x.timestamp - raw[i - 1].timestamp || 900)) - x.timestamp >= 3600; for (let k = 0; k < (hourly ? 4 : 1); k++) P.push({ t: x.timestamp + k * 900, p: x.price / 10 }) });
  say(`\n===== ${C[c][0]}, VAT ${vat}%`);
  const cur = P.find(q => q.t <= now && now < q.t + 900); if (cur) { const h = P.filter(q => Math.floor(q.t / 3600) == Math.floor(now / 3600)); say(`NOW ${hm(cur.t)} to ${hm(cur.t + 900)}: ${two(cur.p)} | this hour on average ${two(avg(h))}`) }
  const span = (v, n) => { const w = []; for (let i = 0; i + n <= v.length; i++) if (v[i + n - 1].t - v[i].t == (n - 1) * 900) w.push({ t: v[i].t, e: v[i].t + n * 900, p: avg(v.slice(i, i + n)) }); return w };
  const end = t => hm(t) == "00:00" ? "24:00" : hm(t), when = (w, dated) => `${dated && dayOf(w.t) == dayOf(w.e - 1) ? wd(dayOf(w.t)) + " " : ""}${hm(w.t)} to ${end(w.e)}${dayOf(w.t) != dayOf(w.e - 1) ? ` (${wd(dayOf(w.t))} into ${wd(dayOf(w.e - 1))})` : ""}`, euro = w => Q.kwh ? `, ${+Q.kwh} kWh cost ${f(w.p * Q.kwh * (1 + vat / 100) / 100)} euros with VAT` : "";
  const over = (w, dated) => dated || w.t > now ? "" : w.e <= now ? " (ALREADY OVER)" : " (ALREADY STARTED)";
  const best = (v, title, dated) => { for (const h of runs) { const w = span(v, h * 4), nm = h == 1 ? "hour" : `${h} hours in a row`; if (!w.length) { say(`${title}${nm}: NOT ENOUGH HOURS LEFT OR KNOWN`); continue }
    const lo = w.reduce((x, y) => y.p < x.p - 1e-9 ? y : x), hi = w.reduce((x, y) => y.p > x.p + 1e-9 ? y : x), full = w.filter(x => x.t % 3600 == 0), lf = full.length && full.reduce((x, y) => y.p < x.p - 1e-9 ? y : x), same = w.filter(x => Math.abs(x.p - lo.p) < 0.005 && x != lo);
    say(`${title}CHEAPEST ${nm}: ${when(lo, dated)}${over(lo, dated || v[0].t < now - 1e5)}, average ${two(lo.p)}${euro(lo)}` + (lf && lf.t != lo.t ? ` | starting on the full hour: ${when(lf, dated)}, ${two(lf.p)}${euro(lf)}` : "") + (same.length ? ` | the same price from ${same.slice(0, 4).map(x => hm(x.t)).join(", ")}` : ""));
    if (w.length > 1) say(`${title}DEAREST ${nm}: ${when(hi, dated)}, average ${two(hi.p)}${euro(hi)}`) } };
  for (const d of days) { const s = at(d, "00:00"), e = at(plus(d, 1), "00:00"), v = P.filter(q => q.t >= s && q.t < e), need = (e - s) / 900, name = `\n== ${wd(d)}${d == today ? " (today)" : d == tomorrow ? " (tomorrow)" : ""}`;
    if (v.length < need) { miss.push(`${C[c][0]} ${d}`);
      if (d > tomorrow) { say(`${name}: NOT PUBLISHED YET. Prices come one day ahead: ${wd(plus(d, -1))} about 14:45`); continue }
      if (d == tomorrow) { say(`${name}: NOT PUBLISHED YET. They come today about 14:45 Latvian time${hm(now) > "15:30" ? ", so they are LATE: look again later" : ""}. Nobody knows tomorrow's cheap hours before that`); if (v.length) say(`Known so far only: ${hm(v[0].t)} to ${hm(v.at(-1).t + 900)}, ${two(avg(v))}`); continue }
      say(`${name}: INCOMPLETE, ${v.length} of ${need} quarters`); if (!v.length) continue }
    else say(name + (need != 96 ? `: CLOCK CHANGE, the day has ${need / 4} hours${need > 96 ? ", 03:00 to 04:00 comes twice" : ", 03:00 to 04:00 doesn't exist"}` : ""));
    const lo = v.reduce((x, y) => y.p < x.p ? y : x), hi = v.reduce((x, y) => y.p > x.p ? y : x), neg = v.filter(q => q.p < 0).length;
    say(`Day's average ${two(avg(v))} | lowest quarter ${hm(lo.t)}: ${two(lo.p)} | highest quarter ${hm(hi.t)}: ${two(hi.p)}` + (neg ? ` | BELOW ZERO in ${neg} quarters` : ""));
    let R = v; const hours = () => { const H = []; for (const q of R) { const k = Math.floor(q.t / 3600); H.at(-1)?.k == k ? H.at(-1).v.push(q) : H.push({ k, v: [q] }) } return H };
    if (Q.after || Q.before) { const A = Q.after || "00:00", B = Q.before || "24:00", x = at(d, A), y = B == "24:00" ? e : at(B <= A ? plus(d, 1) : d, B), g = P.filter(q => q.t >= x && q.t < y && q.t + 900 > now - (d < today ? 1e12 : 0)); say(`Between ${A} and ${B}${B <= A ? " the next day" : ""}${g.length < (y - x) / 900 ? `, ONLY ${g.length / 4} of ${(y - x) / 3600} hours, the rest is ${P.at(-1).t + 900 < y ? "NOT PUBLISHED YET" : "over"}` : ""}:`); if (P.length && P.at(-1).t + 900 < y) miss.push(`${C[c][0]} from ${wd(dayOf(P.at(-1).t + 900))} ${hm(P.at(-1).t + 900)}`); R = g; g.length ? best(g, "  ", B <= A) : say("  NOTHING LEFT OR KNOWN") }
    else { best(v, "") }
    if (Q.start) for (const h of runs) { const x = at(d, Q.start), g = P.filter(q => q.t >= x && q.t < x + h * 3600); if (g.length < h * 4) { say(`START AT ${Q.start}, ${h} hours: NOT PUBLISHED YET`); miss.push(`${C[c][0]} from ${wd(d)} ${Q.start}`) } else { const w = { t: x, e: x + h * 3600, p: avg(g) }; say(`START AT ${Q.start}, ${h} hours: ${when(w, true)}, average ${two(w.p)}${euro(w)}`) } }
    if (days.length <= 3 || Q.details) say(`Hour by hour${R == v ? "" : " (only the hours asked)"}: ` + hours().map(h => `${hm(h.v[0].t).slice(0, 2)}h ${two(avg(h.v))}`).join(" | "));
    if (Q.details) say("Quarters, without VAT: " + hours().map(h => `${hm(h.v[0].t).slice(0, 2)}h ${h.v.map(q => f(q.p)).join(" ")}`).join(" | ")) }
  if ((days.includes(today) || miss.some(x => x.endsWith(tomorrow))) && !Q.after && !Q.before) { const g = P.filter(q => q.t > now && dayOf(q.t) <= tomorrow); if (g.length) { say(`\n== FROM NOW ON, until the last known price (${wd(dayOf(g.at(-1).t))} ${end(g.at(-1).t + 900)})`); best(g, "", true) } } }
if (lands.includes("lv") && days.some(d => /^202[67]/.test(d))) say(`\nON TOP in Latvia, the same at every hour: grid delivery (Sadales tikls, plan "Pamata") ${["2026", "2027"].filter(y => days.some(d => d.startsWith(y))).map(y => `${y}: ${y == 2026 ? "3.96 / 4.79" : "3.87 / 4.68"}`).join(", ")}; a fixed monthly grid fee; the supplier's margin (in the contract)`);
const p0 = days.find(d => d <= tomorrow) || today;
say(`\nPage for the user: https://dashboard.elering.ee/en/nps/price?interval=minute&period=days&start=${iso(at(p0, "00:00")).replace("Z", ".000Z")}&end=${iso(at(plus(p0, 1), "00:00") - 1).replace("Z", ".999Z")}&show=table`);
say(miss.length ? `MISSING: ${[...new Set(miss)].join("; ")}. The rest is above` : "Everything asked is above and complete, every start in quarters was compared: no need to open the chart or run again");
return out.join("\n").trim() })(Q)
