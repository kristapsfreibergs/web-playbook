# Next departures and lifts at a stop

stib-mivb.be · 3 commands: find, read, close · ask the user about the terms first · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Find the stop:** `run stib-mivb.be/stop-departures new "https://www.stib-mivb.be/home/travel/realtime/stops" "NAME = 'Arts-Loi'"`. French names work best. Not found? It lists what the site offers
- **Read it:** wait 3 seconds, then `run stib-mivb.be/stop-departures TAB - "1"`
- Next time, use the address with the stop's number and skip the first step: `...realtime/stops?stop=NUMBER`
- **Waiting time is live, for now only.** For another day or time, plan a trip instead
- **Enough:** the page has all lines at that stop, its notices and lifts
- **Tell the user:** line, direction and minutes, the time you looked, and notices that matter

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [stop-departures-1.js](stop-departures-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/stib-mivb.be/tasks/stop-departures-1.js > ~/.cdp/stibstop1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/stibstop1.js)"`. `Q` as in the `run` line
