# Read an ad, or compare 2 to 4

cv.lv · 2 commands: run, close · checked 2026-12-25, 1 job with an earlier version · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- `run cv.lv/read-ads new "https://www.cv.lv/lv/search?limit=1&offset=0" "Q = {ads: ['1234567', 'LINK OF AD 2'], speaks: ['lv', 'ru'], check: ['nights', 'licence']}"`
  - `ads`: 1 to 4 links or numbers from cv.lv
  - `speaks`: ALL languages the user speaks (`lv`, `en`, `ru`, `de` ...)
  - `check`: what matters to the user, quoted from each text: `hours`, `shifts`, `nights`, `weekends`, `partTime`, `home`, `noExperience`, `experience`, `education`, `licence`, `insurance`, `transport`, `accommodation`, `start`, or your own word
  - `text: 4000`: the whole text instead of needs, offers and duties
- It prints the differences side by side, then for each ad: pay and whether gross, true age, how to apply, needs, offers, duties
- **`TEXT IS A PICTURE`:** run the printed command, then `shot TAB FILE`. The picture can correct the pay
- **Enough:** one run. A quote or list is cut and it matters? `Q = {ads: ['1234567'], text: 6000}` in the same tab, with `-` instead of the address, loads nothing again
- "not found in the ad" = no usual word found, not a no
- **Tell the user:** for each need: fits / doesn't fit / not stated; pay with gross, net or "not stated"; what differs between the ads and matters to them, which one you would choose and why, what to ask the employer, end date, how to apply, link. Contact: on the ad

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [read-ads-1.js](read-ads-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/cv.lv/tasks/read-ads-1.js > ~/.cdp/cvr1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/cvr1.js)"`. `Q` as in the `run` line
