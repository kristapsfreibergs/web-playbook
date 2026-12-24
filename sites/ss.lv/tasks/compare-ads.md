# Compare 2 to 4 ads side by side

ss.lv · 2 commands: run, close · checked 2026-12-24, 0 jobs, tried only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- `run ss.lv/compare-ads new "ADDRESS OF AD 1" "Q = {ads: ['ADDRESS OF AD 2', 'ADDRESS OF AD 3'], find: ['pets']}"`
  - `find`: more wishes to look for in each text, a Latvian word or: utilities, heating, deposit, fee, pets, furnished, lift, share, leasedland; accident, service, inspection, towbar, isofix; documents, a2; battery, faults, box, receipt, warranty; frame; delivery
  - `text: 2000`: more of each text (450)
- It prints one line per detail, `same` or `DIFFERENT`, then what each text says about the usual questions of this kind of thing, then the texts
- **Enough:** one run. Don't open the ads again, except a quote ends in the middle and it matters: `text: 3500` in the same tab reads them without loading
- "NOT FOUND" = no usual word found, not a no
- **Is one of them priced fairly?** Task `check-price`, one run per ad
- **Tell the user:** a short table of the differences that matter to them, total cost if named (rent plus utilities, repairs due), which one you would see first and why, what to ask each seller, links

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [compare-ads-1.js](compare-ads-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/ss.lv/tasks/compare-ads-1.js > ~/.cdp/ss1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ss1.js)"`. `Q` as in the `run` line
