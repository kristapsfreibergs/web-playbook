# Detours and changes for a trip

saraksti.lv · 2 commands: run, close · tell the user about the unclear rules first · checked 2026-12-25, 3 jobs · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Run it with the lines of the trip** (up to 20 seconds; plan-trip prints this line ready to use): `run saraksti.lv/trip-news new "https://www.rigassatiksme.lv/lv/aktu%C4%81la%20inform%C4%81cija/" "Q = {lines: ['bus 25', 'tram 7'], stops: ['Liepājas iela'], day: '2026-12-28'}"`
  - `lines`: with the kind, because bus 7 and tram 7 are different. `stops` and `day` help to choose
  - `pages: 2`: older news too, 20 titles each. Seldom needed: older changes are already in the timetable
- It reads the news titles, opens at most 5 that name these lines or stops or are general (holidays, free days), and prints them in Latvian. Translate only what touches the trip and day
- **Not in there:** accidents and sudden stops. For those: a line that is PLANNED only, though it should be under way, in next-departures; or the operator's phone, 20361862
- **Enough:** "NOTHING in these titles" = say that nothing is announced for these lines, and stop looking
- **Tell the user:** which line, from when to when, which stop moves where, and the link

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [trip-news-1.js](trip-news-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/saraksti.lv/tasks/trip-news-1.js > ~/.cdp/rsnews1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/rsnews1.js)"`. `Q` as in the `run` line
