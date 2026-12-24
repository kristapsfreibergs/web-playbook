(() => { const T = e => (e?.textContent || "").replace(/\s+/g, " ").trim(), p = document.querySelector(".doctors_open"), k = document.querySelector(".clinic_open");
if (k) { const right = (k.querySelector("h1")?.parentElement || k).cloneNode(true); right.querySelectorAll("script, style").forEach(e => e.remove()); right.querySelectorAll("br").forEach(e => e.replaceWith("\n")); const S = right.textContent.split(/\n+|(?<=[a-zāčēģīķļņšūž0-9)][.!?]) +(?=[A-ZĀČĒĢĪĶĻŅŠŪŽ])/).map(s => s.replace(/\s+/g, " ").trim()).filter(Boolean), hit = x => S.filter(s => x.test(s)).map(s => s.slice(0, 300)).join(" / ").slice(0, 1200);
const box = k.querySelector(".contacts_cont"); return `${T(k.querySelector("h1"))} | ${T(box).replace("Skatīt kartē", "").slice(0, 400)}
PHONE, WEBSITE IN THE TEXT: ${hit(/\b[26]\d{3} ?\d{2} ?\d{2}|\b[26]\d{7}\b|https?:|www\./) || "none"}
PRICES: ${hit(/€|\beur\b|(?<!\p{L})(eiro|cen(a|as|u)(?!\p{L})|cenr)/iu) || "not on this page"}
REFERRAL, STATE PAY, INSURERS: ${hit(/nosūtīj|valsts|NVD|apdroš/i) || "not said"}
CANCEL, PREPAY: ${hit(/atcel|pārcel|priekšapmaks/i) || "not said"}` }
if (!p) return "NOT A DOCTOR'S OR CLINIC'S PAGE: open a link from the search result";
const lists = [...p.querySelectorAll(".lists .half")].map(h => T(h.querySelector("h3")) + ": " + [...h.querySelectorAll("li")].map(T).join(" | ")).join("\n"), col = r => [...p.querySelectorAll(".contacts .line")].filter(l => r.test(T(l.querySelector(".col1")))).map(l => T(l.querySelector(".col2")).replace("Skatīt kartē", "").trim()).join(", ");
const r = p.querySelector(".profile .right").cloneNode(true); r.querySelectorAll("h1, .fav, .lists, .small_contacts, script, style").forEach(e => e.remove()); r.querySelectorAll("br, p, li, div").forEach(e => e.append("\n")); r.querySelectorAll("br").forEach(e => e.replaceWith("\n"));
const S = r.textContent.split(/\n+|(?<=[a-zāčēģīķļņšūž)][.!?]) +/).map(s => s.replace(/\s+/g, " ").trim()).filter(s => s && !/^Strādā /.test(s)), hit = x => S.filter(s => x.test(s)).map(s => s.slice(0, 250)).join(" / ");
return `${T(p.querySelector("h1 span") || p.querySelector("h1"))} | ${T(p.querySelector(".contacts h3"))} | ${col(/Adrese/)} | ${col(/Tālr/) || "NO PHONE HERE, see the clinic page (+371 27880015 is only the site's support)"} | ${col(/pasts/)}
${lists}
PRICE: ${hit(/€|\beur\b|(?<!\p{L})(eiro|cen(a|as|u)(?!\p{L})|cenr)/iu) || "not on this page; perhaps a price list on the clinic page, otherwise ask the clinic"}
LANGUAGES: ${hit(/valod|language|latviešu|krievu|angļu/i) || "not said"}
REFERRAL, STATE PAY: ${hit(/nosūtīj|valsts apmaks|valsts finans|NVD/i) || "not said"}
CHILDREN, AGE: ${hit(/bērn|pieaug|vecum|gadiem|18\+/i) || "not said"}
REMOTE: ${/attālināt|tiešsaist/i.test(T(p.querySelector(".profile"))) || p.querySelector(".btn-consultation") ? "offered" : "not offered here"}
CLINIC PAGE (phone, price list, cancelling; read it with this same command): ${p.querySelector(".profile a[href*='/iestazu-katalogs/']")?.href || "-"}
Confirmation: ${T(p.querySelector(".table_footer")) || "-"}
More text: ${S.join(" ").length} characters${S.length ? ", begins: " + S.join(" ").slice(0, 350) : ""}` })()
