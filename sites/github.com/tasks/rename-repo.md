# Rename a repo

github.com · 2 commands: type, click · checked 2026-12-24 · traps: [map](../map.md)

- **Ask:** always. Links inside the files still use the old name and need updating.
- **Do:** 1. on `R/settings`, `type TAB 'form[action$="/settings/rename"] input[name=new_name]' NEWNAME`, wait until the page says "NEWNAME is available" 2. `click TAB 'form[action$="/settings/rename"] button[type=submit]'` (clicking too early does nothing)
- **Check:** the address becomes `/OWNER/NEWNAME`
- **Tell the user:** the new address, and which links still use the old name
