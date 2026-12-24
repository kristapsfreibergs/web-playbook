(async Q => {
const API = "https://api.ipma.pt/", out = [], miss = [], say = x => out.push(x), nap = ms => new Promise(r => setTimeout(r, ms)), list = x => x ? [].concat(x) : [];
// what was read stays here for 20 minutes, so a second question loads nothing again
const M = window.__ipma && Date.now() - window.__ipma.at < 12e5 ? window.__ipma : (window.__ipma = { at: Date.now(), got: {} });
const get = async (u, html) => { if (M.got[u]) return M.got[u];
  for (let i = 0; i < 2; i++) { try { const r = await fetch(u); if (r.ok) return M.got[u] = html ? new DOMParser().parseFromString(await r.text(), "text/html") : await r.json(); if (r.status == 403 || r.status == 429) break } catch (e) {} await nap(900) } return null };
// names
const R = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\bs\. ?/g, "sao ").replace(/\bst\. ?/g, "santa ").replace(/\bd\. ?/g, "dona ").replace(/\blisbon\b/g, "lisboa").replace(/\boporto\b/g, "porto").replace(/\s+/g, " ").trim();
const N = s => R(s).replace(/^praia (de |do |da |dos |das )?/, ""), head = s => N(s.split(/[,\[]/)[0]);
const pick = (all, name, asked, part) => { const whole = all.filter(x => R(name(x)) == R(asked)); if (whole.length == 1) return whole;
  const [q, b] = asked.split(","), a = N(q), raw = all.filter(x => R(name(x)) == R(q)), same = all.filter(x => head(name(x)) == a), near = raw.length ? raw : same.length ? same : all.filter(x => (" " + R(name(x)).replace(/[^a-z0-9]+/g, " ") + " ").includes(" " + a.replace(/[^a-z0-9]+/g, " ").trim() + " "));
  const hit = b ? near.filter(x => R(part(x)).includes(R(b))) : near; return hit.length || !b ? hit : Object.assign([...near], { off: b.trim() }) };
// days and hours
const AZ = "Atlantic/Azores", zone = r => r == 3 ? AZ : "Europe/Lisbon", loc = (iso, z) => new Date(iso + "Z").toLocaleString("sv-SE", { timeZone: z }).slice(0, 16), wd = d => new Date(d + "T12:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }) + " " + d, plus = (d, n) => new Date(Date.parse(d + "T12:00Z") + n * 864e5).toISOString().slice(0, 10);
const days = list(Q.days || Q.day), from = Q.after || Q.from || "08:00", to = Q.before || Q.to || "20:00", bad = days.find(d => !/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d))), night = to <= from;
if (bad) return `WRONG DAY: "${bad}". Write YYYY-MM-DD, such as days: ['${plus(new Date().toISOString().slice(0, 10), 1)}']`;
const badh = [from, to].find(h => !/^([01]\d|2[0-3]):\d\d$/.test(h)); if (badh) return `WRONG HOUR: "${badh}". Write HH:MM, such as after: '09:00', before: '18:00'`;
if (!list(Q.places).length && !list(Q.beaches).length) return "Give places: ['Porto'] or beaches: ['Nazaré']";
const a0 = d => `${d} ${from}`, b0 = d => `${night ? plus(d, 1) : d} ${to}`, inside = (t, d) => t >= a0(d) && t <= b0(d), later = (t, h) => new Date(Date.parse(t.replace(" ", "T") + "Z") + h * 36e5).toISOString().slice(0, 16).replace("T", " ");
const range = (v, u = "") => { const a = Math.min(...v), b = Math.max(...v); return a == b ? a + u : `${a} to ${b}${u}` }, uniq = a => [...new Set(a)];
const seaOnly = R(Q.only) == "sea"; if (seaOnly && !list(Q.beaches).length) return "only: 'sea' needs beaches: ['Nazaré']";
const L = await get(API + "public-data/forecast/locations.json"), D = await get(API + "public-data/districts.json"); if (!L || !D) return "SITE DATA NOT LOADED: list of places. Use the visible page (Fallback)";
const W = seaOnly ? null : await get(API + "public-data/warnings/warnings_www.json"), K = seaOnly ? null : await get(API + "open-data/weather-type-classe.json");
const dist = x => (D.find(d => d.idDistrito == x.idDistrito) || {}).nome || "", full = x => x.local + ", " + dist(x), sky = id => (K?.data.find(k => k.idWeatherType == id) || {}).descWeatherTypeEN?.trim() || "sky code " + id;
const km = (x, la, lo) => Math.hypot(x.latitude - la, (x.longitude - lo) * 0.78) * 111, closest = (la, lo) => [...L].sort((x, y) => km(x, la, lo) - km(y, la, lo))[0];
// places
const spots = [], seas = [], areas = {}, area = (id, who, z) => (areas[id] ||= { who: [], z }).who.push(who);
if (!seaOnly) for (const p of list(Q.places)) { const h = pick(L, x => x.local, p, dist);
  if (h.length && h.length <= 3 && !h.off) { if (h.length > 1) say(`"${p}" fits ${h.length} places, all are below: ` + h.map(full).join(" | ")); for (const x of h) spots.push(x); continue }
  const a = N(p.split(",")[0]), like = L.filter(x => R(dist(x)).includes(a)), sim = L.filter(x => head(x.local).slice(0, 4) == a.slice(0, 4)), sug = h.length ? h : like.length ? like : sim; miss.push(`place "${p}"`);
  say(h.off ? `PLACE "${p}" NOT FOUND in ${h.off}. The site has: ` + h.slice(0, 15).map(full).join(" | ") : h.length ? `PLACE "${p}" FITS ${h.length}, choose: ` + h.slice(0, 15).map(full).join(" | ") : `PLACE NOT FOUND: "${p}". ` + (sug.length ? "Names that work: " + sug.slice(0, 12).map(full).join(" | ") : "Write the municipality or the nearest town, in Portuguese")) }
// beaches
const S = [...document.querySelectorAll("#selLocal option")].map(o => ({ id: o.value, text: o.text.trim() })); if (S.length) M.S = S; const B = M.S || [];
if (list(Q.beaches).length && !B.length) { say("NO BEACH LIST: open the beaches page first"); miss.push("the sea") }
const near = (la, lo) => L.filter(x => /^praia /i.test(x.local)).map(x => ({ d: km(x, la, lo), o: B.filter(o => head(o.text) == N(x.local)) })).filter(x => x.d < 30 && x.o.length == 1).sort((a, b) => a.d - b.d).slice(0, 6).map(x => ({ o: x.o[0], d: x.d })), nk = x => `${x.o.text} (${Math.round(x.d)} km)`;
if (B.length) for (const b of list(Q.beaches)) { let h = pick(B, o => o.text, b, o => o.text); const [bq, bp] = b.split(","), town = L.find(x => R(x.local) == R(bq) && (!bp || R(dist(x)).includes(R(bp))));
  if (h.off) { const n = h.slice(0, 15).map(o => o.text).join(" | "); if (h.length > 1) { say(`BEACH "${b}" NOT FOUND. The site has: ${n}`); miss.push(`beach "${b}"`); continue } if (!town) say(`CHECK THE BEACH: asked "${b}", read "${n}"`) }
  else if (h.length > 3) { say(`BEACH "${b}" FITS ${h.length}, choose: ` + h.slice(0, 15).map(o => o.text).join(" | ")); miss.push(`beach "${b}"`); continue }
  else if (h.length > 1) say(`"${b}" fits ${h.length} beaches, all are below: ` + h.map(o => o.text).join(" | "));
  else if (!h.length) { const n = town ? near(+town.latitude, +town.longitude) : []; if (!n.length) { say(`BEACH NOT FOUND: "${b}". Beaches here: ` + B.map(o => o.text).join(" | ")); miss.push(`beach "${b}"`); continue }
    h = n.slice(0, 2).map(x => x.o); say(`NO BEACH CALLED "${b}". Read the nearest: ${n.slice(0, 2).map(nk).join(" | ")}` + (n[2] ? `. Others near: ${n.slice(2).map(nk).join(" | ")}` : "")) }
  for (const o of h) { if (seas.some(s => s.o == o)) continue; const doc = await get(`/en/maritima/costeira/index.jsp?selLocal=${o.id}&idLocal=${o.id}`, true), title = doc?.querySelector("#LeftCol-container h2")?.textContent.replace(/^.*praia:/, "").trim();
    if (!doc || title != o.text) { say(`BEACH PAGE NOT READ: ${o.text} (page shows ${title || "nothing"})`); miss.push("the sea at " + o.text); continue }
    const g = [...doc.querySelector("#LeftCol-container").innerHTML.matchAll(/Dec2DMS\((-?[\d.]+)\)/g)].map(m => +m[1]), known = g.length == 2, n = known ? closest(...g) : null;
    if (known && town && h.length == 1 && head(o.text) != N(bq) && km(town, ...g) > 25) { const n2 = near(+town.latitude, +town.longitude); if (n2.length) { h.push(...n2.slice(0, 2).map(x => x.o)); say(`NO BEACH CALLED "${b}". Read the nearest: ${n2.slice(0, 2).map(nk).join(" | ")}. Others near: ${n2.slice(2).map(nk).join(" | ")}`); continue } say(`CHECK THE BEACH: "${o.text}" is ${Math.round(km(town, ...g))} km from the town ${town.local}`) }
    seas.push({ o, doc, z: known && g[1] < -20 ? AZ : "Europe/Lisbon", n });
    if (!seaOnly) { if (!n) miss.push("warnings for " + o.text); else if (!list(Q.places).length && !spots.includes(n)) spots.push(n); else area(n.idAreaAviso, o.text, zone(n.idRegiao)) } } }
// weather
const lists = Math.max(1, days.length) * (spots.length + seas.length), rows = !!Q.details || lists <= 8, thin = !Q.details && lists > 2; let noh = 0, made = "", legend = false, far = "";
for (const x of spots) { const z = zone(x.idRegiao), raw = await get(API + `public-data/forecast/aggregate/${x.globalIdLocal}.json`), newest = {}; area(x.idAreaAviso, x.local, z);
  for (const r of raw || []) { const k = r.dataPrev + (r.idPeriodo == 24), o = newest[k]; if (!o || r.dataUpdate > o.dataUpdate || (r.dataUpdate == o.dataUpdate && r.idPeriodo < o.idPeriodo)) newest[k] = r }
  const A = Object.values(newest).sort((a, b) => a.dataUpdate < b.dataUpdate ? 1 : -1), name = `\n== ${full(x)}${z == AZ ? " (Azores time)" : ""}`; if (!A.length) { say(name + "\nFORECAST NOT LOADED. This is not 'no rain'"); miss.push("weather for " + x.local); continue }
  const day = A.filter(r => r.idPeriodo == 24).sort((a, b) => a.dataPrev < b.dataPrev ? -1 : 1), hrs = A.filter(r => r.idPeriodo != 24).map(r => ({ ...r, t: loc(r.dataPrev, z), p: Math.round(r.probabilidadePrecipita) })).sort((a, b) => a.t < b.t ? -1 : 1), age = (Date.now() - new Date(A[0].dataUpdate + "Z")) / 36e5, now = `forecast made ${loc(A[0].dataUpdate, z)}${age > 26 ? `, OLD: ${Math.round(age)} HOURS` : ""}`;
  if (!legend) { say(`WEATHER on land. Day % = chance of 1 mm or more in 24 h; hour % = 0.3 mm or more in the 3 h before it; wind = average at 10 m`); legend = true }
  say(name + (now != made ? " | " + now : "")); made = now;
  for (const d of days.length ? days : day.map(r => r.dataPrev.slice(0, 10))) { const r = day.find(r => r.dataPrev.startsWith(d)); if (!r) { say(`${wd(d)}: NO FORECAST FOR THIS DAY. IPMA has ${day[0].dataPrev.slice(0, 10)} to ${day.at(-1).dataPrev.slice(0, 10)}`); miss.push(`weather on ${d}`); continue }
    const all = days.length ? hrs.filter(r => inside(r.t, d)) : [], wet = days.length ? hrs.filter(r => r.p >= 0 && r.t > a0(d) && later(r.t, -3) < b0(d)) : [], top = Math.max(...wet.map(r => r.p)), hot = Math.max(...all.map(r => +r.tMed)); if (d > far) far = d;
    say(`${wd(d)} | whole day ${range([Math.round(r.tMin), Math.round(r.tMax)], "°C")}, ${sky(r.idTipoTempo)}, rain ${r.probabilidadePrecipita < 0 ? "chance not given" : Math.round(r.probabilidadePrecipita) + "%"}${r.idIntensidadePrecipita > 0 ? " " + ["", "weak", "moderate", "strong"][r.idIntensidadePrecipita] : ""}` + (all.length ? "" : `, wind ${["", "weak", "moderate", "strong", "very strong"][r.idFfxVento] || "?"} from ${r.ddVento}`) + (r.iUv ? `, UV ${Math.round(r.iUv)}` : "")
      + (all.length ? ` | ${all[0].t.slice(11)}-${all.at(-1).t.slice(11)}: ${range(all.map(r => Math.round(r.tMed)), "°C")} (warmest ${all.find(r => +r.tMed == hot).t.slice(11)}, feels ${range(all.map(r => Math.round(r.utci)), "°")}), rain ${wet.length ? "at most " + top + "%" + (top > 10 ? " around " + wet.find(r => r.p == top).t.slice(11) : "") : "chance not given"}, wind ${range(all.map(r => Math.round(r.ffVento)), " km/h")}` : ""));
    if (!days.length) continue;
    if (!all.length) { if (!noh++) say(`  (no hours ${from} to ${to}: IPMA's hours run ${hrs[0]?.t} to ${hrs.at(-1)?.t}. Other days: only the whole day)`); continue }
    if (rows) say(uniq([...all.filter(r => !thin || r.p >= 0), ...wet]).sort((a, b) => a.t < b.t ? -1 : 1).map(r => `  ${r.t.slice(11)} ${Math.round(r.tMed)}° feels ${Math.round(r.utci)}° | ${sky(r.idTipoTempo)} | ${r.p < 0 ? "" : r.p + "% | "}${Math.round(r.ffVento)} km/h ${r.ddVento}`).join("\n")) } }
// sea
const MON = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], dir = i => (i?.getAttribute("src")?.match(/_([a-z]+)\.gif/) || [, "?"])[1].toUpperCase().replace(/O/g, "W"), now = new Date();
if (seas.length) say(`\nSEA. Waves = "Mar total", most likely the significant height (IPMA doesn't say it outright): single waves can then be nearly twice as high. Wind here = over the water, another calculation than the weather on land: say which one you quote. Directions = coming from`);
for (const { o, doc, z } of seas) { say(`\n== SEA at ${o.text}${z == AZ ? " (Azores time)" : ""}`); const box = [...doc.querySelectorAll(".simpleTabsContent")];
  const all = [...doc.querySelectorAll(".simpleTabsNavigation a")].flatMap((a, i) => { const m = a.textContent.trim().match(/^(\d+) ([A-Za-zç]{3})/), k = m ? MON.indexOf(m[2].toLowerCase()) : -1; if (k < 0 || !box[i]) return []; const y = now.getFullYear() + (k < now.getMonth() - 6 ? 1 : k > now.getMonth() + 6 ? -1 : 0), d = `${y}-${String(k + 1).padStart(2, 0)}-${m[1].padStart(2, 0)}`;
    return [...box[i].querySelectorAll("tr")].slice(1).map(r => [...r.cells].map(c => c.textContent.trim() || dir(c.querySelector("img")))).map(c => ({ u: parseInt(c[0]), t: loc(`${d}T${c[0].slice(0, 2)}:00:00`, z), sea: +c[1], swell: c[2], wd: c[3], per: Math.round(c[4]), peak: Math.round(c[5]), w: Math.round(c[6] * 1.852), from: c[7], temp: +c[9] })) });
  if (!all.length) { say("SEA TABLE NOT READ: open the address below"); miss.push("the sea at " + o.text); continue }
  const run = `${all[0].t} to ${all.at(-1).t}`;
  for (const d of days.length ? days : uniq(all.map(r => r.t.slice(0, 10)))) { const f = all.filter(r => inside(r.t, d)); if (!f.length) { if (days.length) { say(`${wd(d)}: NO SEA FORECAST for these hours. It runs ${run}`); miss.push(`the sea at ${o.text} on ${d}`) } continue }
    if (d > far) far = d; say(`${wd(d)} ${f[0].t.slice(11)}-${f.at(-1).t.slice(11)} | waves ${range(f.map(x => x.sea), " m")} from ${uniq(f.map(x => x.wd)).join("/")} | wind ${range(f.map(x => x.w), " km/h")} from ${uniq(f.map(x => x.from)).join("/")} | water ${range(f.map(x => x.temp), "°C")}`);
    if (days.length && rows) say(f.filter(x => !thin || x.u % 3 == 0).map(x => `  ${x.t.slice(11)} waves ${x.sea} m (swell ${x.swell}), every ${x.per} s${thin ? "" : `, peak ${x.peak} s`} | wind ${x.w} km/h ${x.from}`).join("\n")) } }
// warnings, once per area
const EN = { "Agitação Marítima": "Coastal event (waves)", "Precipitação": "Rain", "Vento": "Wind", "Trovoada": "Thunderstorm", "Nevoeiro": "Fog", "Neve": "Snow", "Tempo Frio": "Low temperature", "Tempo Quente": "High temperature" };
if (!seaOnly && Object.keys(areas).length) say("\nWARNINGS (for a whole district or island group)");
if (!seaOnly) for (const [id, { who, z }] of Object.entries(areas)) { const w = (W?.data || []).filter(v => v.idAreaAviso == id), title = `${id} (${uniq(who).join(" + ")})`; if (!w.length) { say(`${title}: NOT LOADED, check https://www.ipma.pt/en/otempo/prev-sam/`); miss.push("warnings for " + who.join(", ")); continue }
  const end = loc(w.map(v => v.endTime).sort().at(-1), z), on = w.filter(v => v.awarenessLevelID != "green" && new Date(v.endTime + "Z") > now), mine = v => !days.length || days.some(d => loc(v.startTime, z) < plus(d, 1) + " 00:00" && loc(v.endTime, z) > d + " 00:00"), hit = on.filter(mine), other = on.filter(v => !mine(v)), line = v => `${v.awarenessLevelID.toUpperCase()} ${EN[v.awarenessTypeName] || v.awarenessTypeName}, ${wd(loc(v.startTime, z).slice(0, 10))} ${loc(v.startTime, z).slice(11)} to ${wd(loc(v.endTime, z).slice(0, 10))} ${loc(v.endTime, z).slice(11)}`;
  const open = days.filter(d => end <= d + " 00:00"), half = days.filter(d => end > d + " 00:00" && end < b0(d));
  say(`${title}: ${hit.length ? hit.length + " IN FORCE OR COMING" : open.length && open.length == days.length ? "NOT ISSUED YET for the days asked" : "none"}, known until ${wd(end.slice(0, 10))} ${end.slice(11)}` + (half.length ? ` | ${half[0]}: ONLY UNTIL ${end.slice(11)}` : "") + (open.length && open.length < days.length ? ` | NOT ISSUED YET: ${open.join(", ")}` : ""));
  hit.forEach(v => say(`  ${line(v)} | ${v.text.replace(/\s+/g, " ")}`)); if (other.length) say("  not on the days asked: " + other.map(line).join("; ")) }
// end
const today = loc(now.toISOString().slice(0, 19), "Europe/Lisbon").slice(0, 10), ahead = far ? Math.round((Date.parse(far) - Date.parse(today)) / 864e5) : 0;
if (spots.length + seas.length) say("\nPages for the user: " + [...spots.map(x => `https://www.ipma.pt/en/otempo/prev.localidade.hora/#${encodeURIComponent(dist(x))}&${encodeURIComponent(x.local)}`), ...seas.map(s => `https://www.ipma.pt/en/maritima/costeira/index.jsp?selLocal=${s.o.id}&idLocal=${s.o.id}`)].join(" "));
if (ahead > 3) say(`HOW SURE: ${far} is ${ahead} days ahead, a first hint only. Look again from ${plus(far, -2)}`);
if (!spots.length && !seas.length) say("NOTHING READ: run again with a name from the list"); else say((miss.length ? "MISSING: " + uniq(miss).join("; ") + ". The rest" : "Everything asked") + ` is above${seaOnly ? " (only the sea was read)" : ""}. IPMA gives no gusts and no rain in mm: asking again adds nothing` + (!rows && days.length ? ". Hour by hour only if needed: details: true" : ""));
return out.join("\n").trim() })(Q)
