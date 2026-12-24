# Find jobs or apprenticeships, and read the ads

arbeitsagentur.de · 2 commands: run, close · checked 2026-12-24, 2 jobs with earlier versions, last fixes only by us · **ask the user about the terms first** · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.arbeitsagentur.de/jobsuche/suche?suchbereich=jobs&was=Koch&wo=Bonn&umkreis=25&arbeitszeit=tz;mj&zeitarbeit=true&sort=veroeffdatum`
  - `suchbereich`: `jobs` or `ausbildung` (apprenticeships). Never leave it out
  - `was`: ONE job name in German, such as `Verkäufer/in`. Each word more gives FEWER ads: other names go into `also`
  - `wo`: town or postcode. `umkreis`: any km, `0` = only that town
  - `arbeitszeit`: `vz` full time, `tz` part time, `mj` mini-job, `snw` shifts, nights, weekends. Several with `;` = any of these
  - `veroeffentlichtseit`: published in the last `7`, `14` or `28` days
  - `befristung=2` permanent · `homeoffice=prozentual_0` · `quereinstieg=true` open to career changers
  - `verguetung=stunde_18` 18 € an hour or more, `jahr_40000` a year; apprentices `ausbildungsverguetung=monat_1000`. Hides ads with pay only in the text
  - `zeitarbeit=true` **hides** temp agencies · `pav=true` adds private recruiters
  - `sort`: `veroeffdatum` newest, `entfernung` nearest
- **Search and read:** `run arbeitsagentur.de/find-jobs new "ADDRESS" "Q = {also: ['Beikoch'], read: 8, skip: 'Leitung|Azubi', find: ['Samstag', 'Parkplatz|Jobticket']}"`. All optional:
  - `also`: up to 3 other German names for the same job, merged. Put them in at once, one of them wide (`Lager`, `Büro`)
  - `read`: ads to open, best titles first, at most 8 per run. Prints pay, hours, German, training, home office, start, dates, link
  - `find`: German words for other wishes. `must`: ads without it shrink to one line
  - `only`, `skip`: by title. `max`: lines of the list (15). `text: 3000`: the ad's text
- **More from the same tab,** without a new search: `run arbeitsagentur.de/find-jobs TAB - "Q = {ids: ['ID1', 'ID2'], find: ['Hund']}"`; `read: 6` = the next six
- **Enough:** one search with `also` lists all ads under these names.
  - Three that fit: stop, no search to confirm
  - Fewer? ONE more search: see `NEXT` in the result
  - **At most 16 ads for the whole question,** all runs together. The command counts and stops; with a new address hand the count on: `opened: 8`. Say how many are unread
- **"NOT FOUND"** = no usual word found. Check your final three once: `ids` with `text: 3000`
- **Tell the user:** title, employer, temp agency or not, place, pay, hours, start, date published, link, what the ad doesn't say, ads read. "THE FULL AD IS ON ANOTHER SITE": say so

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-jobs-1.js](find-jobs-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/arbeitsagentur.de/tasks/find-jobs-1.js > ~/.cdp/ba1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ba1.js)"`. `Q` as in the `run` line
