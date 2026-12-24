# Find a doctor and free times

piearsta.lv · 3 commands: run, run #2, close · checked 2026-12-24, 3 jobs, last small fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search:** `run piearsta.lv/find-doctors new "https://www.piearsta.lv/lv/arstu-katalogs/" "Q = {speciality: 'kardiologs', town: 'Rīga', day: '2027-01-11', until: '2027-01-17'}"`
  - `speciality`: Latvian, or its first letters. Family doctor `ģimenes`, gynaecologist `ginekologs`, skin `dermatologs`, eyes `oftalmologs`, heart `kardiologs`, dentist `zobārsts`, children's dentist `bērnu zobārsts`, psychiatrist `psihiatrs`. Unknown or unclear: it prints the names that fit
  - `town`: Latvian. Wrong: it prints all towns. Leave it out = all Latvia
  - `clinic` (one word of its name), `name` (a doctor's surname), `service` (`'attālināta dermatologa konsultācija'`)
  - `day`, `until` (without both: from today, 90 days), `after: '16:00'`, `before: '12:00'`
  - `paid: 'state'` or `'private'`, `remote: true` (only the site's remote clinic, few doctors; other clinics' video visits: `service`), `all: true` (also doctors without online booking)
  - `show: 30` (more rows), `pages: 10` (read further, 15 doctors each)
  - Another question about the same search? `run piearsta.lv/find-doctors TAB - "Q = {...}"`: also for another week
- **What a doctor really does,** phone, languages, age, price: `run piearsta.lv/find-doctors#2 TAB "LINK" "Q = {}"`. For the best two or three, before you recommend them: some see only children or do one operation. No phone or price there? The same command reads the clinic page it names
- **The doctors found do only something special?** Then search by service: `service: 'oftalmologa pieņemšana'` instead of the speciality. It never finds more people than the speciality
- **Private and state both asked?** Two searches: the normal one, then `paid: 'state'` without days. Its first free times are exact, no need to look week by week
- **Enough:** the last lines say if these are really the earliest, or what is missing. One search answers who is free, when, where, state or private. Don't open doctors to confirm times, and don't look for prices in the booking window.
- **Tell the user:** doctor, clinic, address, day and time, state or private, phone, link; what the site doesn't say (often the price); that times go fast, and that they book themselves: open the link, click the time, sign in

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-doctors-1.js](find-doctors-1.js), [find-doctors-2.js](find-doctors-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/piearsta.lv/tasks/find-doctors-1.js > ~/.cdp/pa1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/piearsta.lv/tasks/find-doctors-2.js > ~/.cdp/pa2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/pa1.js)"`, for `#2` with `pa2.js`. `Q` as in the `run` line
