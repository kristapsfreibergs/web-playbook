# Find a job: all wishes at once, best ads read in full

cv.lv · 2 commands: run, close · checked 2026-12-25, 1 job, 6 with earlier versions · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **A certain job:** `run cv.lv/find-jobs new "https://www.cv.lv/lv/search?limit=1&offset=0" "Q = {names: ['noliktavas darbinieks', 'komplektētājs', 'warehouse'], groups: ['LOGISTICS_TRANSPORT'], place: 'Rīga', speaks: ['en', 'ru']}"`
  - `names`: 3 to 6 title words, Latvian AND English, together
  - `groups`: up to 3, to find what the words miss: `LOGISTICS_TRANSPORT`, `FINANCE_ACCOUNTING`, `INFORMATION_TECHNOLOGY`, `SALES`, `TRADE`, `PRODUCTION_MANUFACTURING`, `CONSTRUCTION_REAL_ESTATE`, `ENERGETICS_ELECTRICITY`, `TOURISM_HOTELS_CATERING`, `HEALTH_SOCIAL_CARE`, `ADMINISTRATION`. Wrong one: prints all
- **Any job with certain hours** (part time, nights, mornings): same address, no `names`, no `groups`
  - `Q = {kind: ['part', 'after'], place: 'Rīga', speaks: ['lv', 'en']}`
  - or `words: ['nakts maiņa', 'naktīs']`: words in the text, any title, with or without `kind`
  - It shows ALL such ads, best matches with `check` first. Go through EVERY line of the first block, read 4 to 8 with `ids`, say in the answer why a line that matches a wish isn't among your picks
- Optional:
  - `place`: Latvian name or list; a town brings its municipality, `'Pierīga'` = around Riga, none = all Latvia. `abroad: true`
  - `home`: `'any'` hybrid or remote, `'full'` only remote
  - `kind`: `part`, `after` (after classes), `shifts`, `full`, `fixed`, `internship`, `freelance`; several = ANY of them
  - `pay`: at least, € a month (`perHour: true`: an hour); compares the TOP
  - `speaks`: ALL languages the user speaks
  - `check`: quoted from the ads: `evenings`, `mornings`, `nights`, `weekends`, `hours`, `noExperience`, `experience`, `education`, `licence`, `insurance`, `transport`, `accommodation`, `start` or a word. `must`: drops ads without it
  - `skip`: titles to leave out (`'vadītāj|manager'`), `title`: pattern instead of names, `profession`: the user's own (`'māsa'`)
  - `since: '2026-12-10'`: first online since then · `order`: `pay`, `new`, `ends` · `read` (6) · `max` lines
- **Same tab:** `run cv.lv/find-jobs TAB - "Q = {ids: ['1234567']}"` reads more. `Q = {skip: 'x', read: 0}` keeps all other wishes; `null` takes one away. All names are one list, each group one more
- **PICTURE AD:** `Q = {picture: ['ID1', 'ID2']}`, then `shot TAB FILE`; at most 4. Weekly hours and real pay often stand there
- **Enough:** one run plus reading. Too few? See LEFT OUT and CHECK, loosen ONE wish. Limit: 12 ads, 6 lists
- **Part-time ad with monthly pay:** the hourly figure assumes full time; read the text
- **Suggest only ads you read.** Every must excludes
- **Tell the user:** title, employer or agency, place, pay with gross, net or "not stated", hours, each need: fits / doesn't / not stated, end date, how to apply, link; how many fit and were read. Contact: on the ad

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-jobs-1.js](find-jobs-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/cv.lv/tasks/find-jobs-1.js > ~/.cdp/cvj1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/cvj1.js)"`. `Q` as in the `run` line
