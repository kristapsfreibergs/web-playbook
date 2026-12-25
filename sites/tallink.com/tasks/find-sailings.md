# Find ferries Tallinn - Helsinki, with or without a car

tallink.com · 2 commands: run, close · checked 2026-12-25, 2 jobs · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Ask first,** if it isn't said: children's ages, height of the car WITH roof box, its length, how early they can leave home and how long they drive to the harbour. Don't wait for answers that change nothing: say what you assumed
- **Search and read,** all days, both ways, in one run (about 6 seconds a day):
  `run tallink.com/find-sailings new "https://www.tallink.com/timetables" "Q = {from: 'Tallinn', to: 'Helsinki', days: ['2027-02-03 16:00-', '2027-02-04'], back: ['2027-02-07'], backArriveBy: '12:30', car: {height: 1.95, length: 4.7}, people: 2, children: [8, 11]}"`
  - `days`, `back`: one or more. Hours for one day only: `'2027-02-03 16:00-20:00'`, `'2027-02-03 16:00-'`
  - Hours for all days: `after`, `before` (it leaves), `arriveBy`, `arriveFrom`; way back: `backAfter`, `backBefore`, `backArriveBy`, `backArriveFrom`. No hours = every sailing of the day
  - `car`: metres, height WITH roof box, length with tow bar or trailer (`trailer: true`). Not known? Leave the numbers out (`car: true`): all classes are printed
  - `drive: '4:30'` = driving time to the harbour, `backDrive` for the way back: each line then says when to leave
  - `pets: 1` prints the pet rules
  - **Is something cancelled, or a holiday?** Add a normal day to `days`: the result says what is missing
- **Other days, same tab:** `TAB` and `-` instead of `new` and the address
- "NOT READ YET"? Run the same again with `TAB` and `-`
- **Enough:** one run gives every sailing of those days, times for cars at the gate, the sailing just before and after the wish, the last one, the latest that fits and what comes if it is missed, car classes and prices, extras, addresses, change and cancel rules with the cover. All were read on Tallink's own pages: don't open them again
- **Never click Buy** and never open book.tallink.com or booking.tallink.com
- **Tell the user:** in this order: the sailing, when to leave home and be at the car gate, when it closes; which harbour; what it costs (car class, list price, who sails free) and what only the booking shows, with its link; what if they are late; change, cancel, cover. Also that Eckerö Line and Viking Line sail too

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-sailings-1.js](find-sailings-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/tallink.com/tasks/find-sailings-1.js > ~/.cdp/tallink1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/tallink1.js)"`. `Q` as in the `run` line
