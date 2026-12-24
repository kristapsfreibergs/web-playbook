# See who last changed a file, and when

github.com · 2 steps · checked 2026-12-24 · names and addresses: [map](../map.md)

- **Do:** 1. `nav` to `R/commits/HEAD/FILE` (`FILE` with its folder) 2. `js TAB 'document.querySelector("main").innerText.split("Commit history").pop().trim().slice(0, 400)'`: the first entry is the latest change, with its author and pull request number
- **Exact time:** `js TAB 'document.querySelector("main relative-time").getAttribute("datetime")'`
- **Fallback:** open the file and click **History**
