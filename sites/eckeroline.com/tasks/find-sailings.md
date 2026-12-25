# Find ferries Tallinn - Helsinki, with or without a car

eckeroline.com · 2 commands: run, close · checked 2026-12-25, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Ask first,** if it isn't said: children's ages, height of the car WITH roof box, its length, how early they can leave home and how long they drive to the harbour. Don't wait for answers that change nothing: say what you assumed
- **Search and read,** any number of days, both ways, one page load:
  `run eckeroline.com/find-sailings new "https://www.eckeroline.com/timetable" "Q = {from: 'Tallinn', to: 'Helsinki', days: ['2027-02-03 16:00-', '2027-02-04'], back: ['2027-02-07'], backArriveBy: '12:30', car: {height: 1.95, length: 4.7}}"`
  - `days`, `back`: one or more. Hours for one day only: `'2027-02-03 16:00-20:00'`, `'2027-02-03 16:00-'`
  - Hours for all days: `after`, `before` (it leaves), `arriveBy`, `arriveFrom`; way back: `backAfter`, `backBefore`, `backArriveBy`, `backArriveFrom`. No hours = every sailing of the day
  - `car`: metres, height WITH roof box, length with tow bar or trailer, `weight` in kg if over 3,000. Not known? `car: true`
  - `drive: '4:30'` = driving time to the harbour, `backDrive` for the way back: each line then says when to leave
  - `pets: 1` prints the pet rules
- **Other days, same tab:** `TAB` and `-` instead of `new` and the address. A new page load only 10 seconds after the last one
- **Enough:** one run gives every sailing of those days with the site's exceptions (holidays) already taken out and quoted, times for cars at the gate, the sailing just before and after the wish, the last one, the latest that fits, car classes, addresses, cancel rules. All were read on Eckerö's own pages: don't open them again
- **Never press "Proceed"** in the booking form: it fills the shopping cart (`/checkout/`, closed to robots). Prices and free places are for the user to look up
- **Tell the user:** in this order: the sailing, when to leave home and be at the car gate, when it closes, and that the site gives two closing times; which harbour; the size to book and where the price shows; what if they are late; cancel. Also that Tallink and Viking Line sail too

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-sailings-1.js](find-sailings-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/eckeroline.com/tasks/find-sailings-1.js > ~/.cdp/eckero1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/eckero1.js)"`. `Q` as in the `run` line
