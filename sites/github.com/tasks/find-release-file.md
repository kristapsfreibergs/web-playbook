# Find a release's date and files

github.com · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **Do:** 1. `nav` to `R/releases/expanded_assets/TAG`, then `js TAB '[...document.querySelectorAll("a[href*=\"/releases/download/\"]")].map(a => a.href).join("\n")'` lists the files 2. for the date, `nav` to `R/releases/tag/TAG`, then `js TAB 'document.querySelector("relative-time").getAttribute("datetime")'`
- **Newest release?** `R/releases/latest` leads to its tag
- **Fallback:** `R/releases`, open the release and wait for "Assets" to load
