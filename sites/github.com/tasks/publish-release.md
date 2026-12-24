# Publish a release

github.com · 3 commands: open, upload, click · checked 2026-12-24 · traps: [map](../map.md)

- **Ask:** version, title, notes, file
- **Do:** 1. `nav` to `R/releases/new?tag=v1.0&title=TITLE&body=NOTES` 2. `upload TAB '#releases-upload' FILE`, wait until `[...document.querySelectorAll("input")].some(e => e.value == "FILENAME")` is `true` (takes a few seconds) 3. click **Publish release**
- **Check:** the address ends in `/releases/tag/TAG` and the file is listed
- **Stop and ask:** before step 2 in a public repo. If the user cancels later, a draft stays: offer to delete it.
- **Tell the user:** the address of the release and the file listed there
