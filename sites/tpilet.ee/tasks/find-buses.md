# Find buses and prices

tpilet.ee · 2 commands: run, close · checked 2026-12-24, 1 job with this command · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Search and read, also the way back:** `run tpilet.ee/find-buses new "https://www.tpilet.ee/buy-ticket/results?departureStop=17028&destinationStop=17058&departureDate=2027-01-15&returnDate=2027-01-17&step=results" "Q = {people: [35, 8, 'pet'], after: '08:00', arriveBy: '14:00', ret: {after: '15:00'}}"`. Takes about 20 s. No way back: leave out `returnDate`
  - Coach stations: Tallinn 17028, Tartu 17058, Pärnu 8723, Narva 16404, Viljandi 12611, Rakvere 10615, Kuressaare 7800, Haapsalu 8533, Võru 10527, Valga 9082, Jõhvi 17202, Paide 8886, Kärdla 13449; Riga 18859 (airport 18860), Vilnius 18862, Kaunas 18921, Warsaw 18925, Helsinki 21874
  - Another stop, or one nearer: `run tpilet.ee/find-buses new "https://www.tpilet.ee/buy-ticket" "Q = {find: 'Valmiera'}"`
- **`people` in the first search:** a number = adults of 27 to 59. Anybody younger, from 60, or a pet: the ages, `[35, 24, 66, 5, 'pet']`, at most 10. Students get a discount by age (up to 26), not by card. Disabled: `'40 Handi2'` (severe), `'9 Handi3'` (child), `'40 Handi5'` (blind), `'40 Handi1'` (their guide)
- All optional: `after`, `before` (they leave), `arriveBy`, the same in `ret` for the way back; `company: 'lux'`, `class: 'business'`, `changes: true` (lists trips with a change too; without direct buses it does so by itself), `direct: true`, `sort: 'time'` or `'duration'` (one line per bus), `details: '10:00'` (stops of that direct bus, way there), `max: 30`
- **Other wishes, same page:** `TAB` and `-` instead of `new` and the address
- **Enough:** one search reads all buses of the day, both ways, from every company, for everyone; compares prices, trips with a change, and what a return gives back. Buses with the same price stand on one line. Don't open trips, price windows or rule pages to confirm. ONE more is worth it only for:
  - another day, if the user is open: prices change by day
  - a bus with too few seats: a smaller group may still fit
- The result ends with `NEXT`: a question per wish with the complete command. None fits? Stop
- **Tell the user:** day, times, company, change and minutes for it, total for everyone with the fee, seats if few, whether it can be returned and until when, notices, cheaper offers on the company's own site with their condition, that prices change, and the link to buy

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-buses-1.js](find-buses-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/tpilet.ee/tasks/find-buses-1.js > ~/.cdp/tpilet1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/tpilet1.js)"`. `Q` as in the `run` line
