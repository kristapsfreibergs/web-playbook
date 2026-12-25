# What does a job pay?

cv.lv · 2 commands: run, close · checked 2026-12-25, 3 jobs with earlier versions · only for the user's own question, nothing is saved · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- `run cv.lv/what-does-it-pay new "https://www.cv.lv/lv/search?limit=1&offset=0" "Q = {names: ['elektriķis', 'elektromontieris', 'electrician'], groups: ['ENERGETICS_ELECTRICITY', 'CONSTRUCTION_REAL_ESTATE'], ask: 1800}"`
  - `names`: 2 to 6 names for the job, in Latvian AND English, whole words, near titles too (`'diagnostiķis'` beside `'automehāniķis'`). Put them all into the first run
  - `groups`: the 1 or 2 closest groups; each large one costs up to 3 of the 6 lists, finds what the words miss: `LOGISTICS_TRANSPORT`, `FINANCE_ACCOUNTING`, `INFORMATION_TECHNOLOGY`, `SALES`, `TRADE`, `PRODUCTION_MANUFACTURING`, `TECHNICAL_ENGINEERING`, `CONSTRUCTION_REAL_ESTATE`, `ENERGETICS_ELECTRICITY`, `TOURISM_HOTELS_CATERING`, `HEALTH_SOCIAL_CARE`, `ADMINISTRATION`. A wrong one prints all 33
  - `place`: a Latvian town or municipality; none = all Latvia. `abroad: true` adds other countries, counted apart
  - `ask`: the user's pay or wish, € a month or (under 60) an hour: how many ads start above it and go above it
- It prints how many ads state the pay, middle and range of the lowest and highest pay named, by the month and by the hour apart, Rīga and elsewhere, part time left out, whether one employer fills the list, how many say gross or net, then the ads
- **Read the line CHECK:** a close title that is the same work? Add it to `names`, once, in the same tab
- **Look through the titles.** Helpers, trainees, heads or another job among them? Once more in the same tab: `run cv.lv/what-does-it-pay TAB - "Q = {skip: 'palīg|vadītāj'}"`
- **Enough:** one run plus that. No ad needs opening. Fewer than 8 ads: say it is a hint
- **Gross to net:** the site has no calculator. Take-home pay depends on the user's tax situation: don't work it out from memory, say so
- **Tell the user:** the middle and the range, from how many ads, where; that these are figures from ads online now, not what is really paid; gross, net or not stated, how many; what pulls the figures up (Riga, experience, abroad, night pay); with `ask`, where they stand

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [what-does-it-pay-1.js](what-does-it-pay-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/cv.lv/tasks/what-does-it-pay-1.js > ~/.cdp/cvp1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/cvp1.js)"`. `Q` as in the `run` line
