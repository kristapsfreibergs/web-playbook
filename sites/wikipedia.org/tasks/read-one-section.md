# Read one section

wikipedia.org · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **Do:** 1. `nav` to `/wiki/TITLE`, section names: `js TAB '[...document.querySelectorAll(".mw-heading2 h2")].map(e => e.id)'` 2. `js TAB '(() => { let t = "", e = document.getElementById("SECTION").closest(".mw-heading").nextElementSibling; for (; e && !e.matches(".mw-heading2"); e = e.nextElementSibling) t += e.innerText + "\n"; return t })()'`
