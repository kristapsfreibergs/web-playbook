# Read about a topic

wikipedia.org · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **Do:** 1. `nav` to `/wiki/TITLE` 2. introduction: `js TAB '[...document.querySelectorAll("#mw-content-text p")].map(p => p.innerText.trim()).find(t => t.length > 50)'`
- **Check:** `.noarticletext` and `#disambigbox` are absent. Several meanings? Choose from the list, or ask the user.
- **Fallback:** `type TAB '#searchInput' "TEXT"`, `key TAB Enter`, then open a `.mw-search-result-heading a`
