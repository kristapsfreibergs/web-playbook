(async Q => {
// northern lights: moves the page's own slider, one step = one hour from now
const nap = ms => new Promise(r => setTimeout(r, ms)), until = async (f, ms) => { for (const end = Date.now() + ms; Date.now() < end; await nap(150)) { const v = f(); if (v) return v } return null };
if (/captcha|are you a robot|access denied|403 forbidden|too many requests/i.test(document.title + " " + document.body.innerText.slice(0, 1500))) return "THE SITE REFUSES OR SHOWS A ROBOT CHECK: stop here and tell the user";
const place = document.querySelector("h1")?.innerText || "?", btn = await until(() => [...document.querySelectorAll("button")].find(e => /^Next 3 days$/.test(e.textContent.trim())), 6000);
if (!btn) return place + ": NO NORTHERN LIGHTS FORECAST ON THIS PAGE. Yr has it only for some places; this doesn't mean that there are none";
btn.click(); await nap(1500);
const zone = window.__REACT_QUERY_STATE__?.queries?.find(q => q.queryKey[0] == "location" && q.state.data?.timeZone)?.state.data.timeZone; if (!zone) return "TIME ZONE NOT READ: use text TAB";
const card = () => document.querySelector("#aurora-card__content"), slider = () => card()?.querySelector("input[type=range]"); if (!slider()) return "SLIDER NOT FOUND: Yr has changed, use text TAB";
const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set, now = Math.floor(Date.now() / 36e5) * 36e5, max = +slider().max || 72, days = [].concat(Q.days || []), from = Q.after || "16:00", to = Q.before || "24:00", next = d => new Date(Date.parse(d + "T12:00Z") + 864e5).toISOString().slice(0, 10), out = [];
for (let i = 0; i <= max; i++) { const t = new Date(now + i * 36e5).toLocaleString("sv-SE", { timeZone: zone }).slice(0, 16); if (!(days.length ? days : [t.slice(0, 10)]).some(d => t >= `${d} ${from}` && t < `${to <= from ? next(d) : d} ${to}`)) continue;
  set.call(slider(), String(i)); slider().dispatchEvent(new Event("input", { bubbles: true })); slider().dispatchEvent(new Event("change", { bubbles: true })); await nap(250);
  const c = card(); out.push([t, slider().getAttribute("aria-valuetext"), c.querySelector("p")?.innerText, [...c.querySelectorAll("li")].map(l => l.innerText.replace(/\s+/g, " ").trim()).join(", ")].filter(Boolean).join(" | ")) }
const end = new Date(now + max * 36e5).toLocaleString("sv-SE", { timeZone: zone }).slice(0, 16);
return `NORTHERN LIGHTS, ${place}, local time (${zone}). First time = worked out, then Yr's own words\n` + (out.join("\n") || `NO HOURS for these days. Yr has them until ${end}`) + `\nForecast ends ${end}` })(Q)
