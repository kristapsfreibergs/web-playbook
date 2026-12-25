# Night trains for a family: cabins, seats, car, there and back

vr.fi · 2 commands: run, close · checked 2026-12-25, 1 job without a car (one line reworded since); with a car read live by us, no job yet · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Ask first, if not said:** the children's ages; seats or beds; with a car also height with roof box, length with tow bar, gross weight (registration).
- **Search and read,** several days there and back in one run, about 15 seconds a night:
  `run vr.fi/night-trains new "https://www.vr.fi/en/single-ticket-outbound-search-results?" "Q = {from: 'Helsinki', to: 'Rovaniemi', days: ['2027-01-14', '2027-01-15'], back: ['2027-01-17'], adults: 2, ages: [2, 6, 10]}"`
  - Prints who pays, the sensible ways to share cabins, and the total for everyone with beds and in seats
  - `near: true`: where beds are sold out also Kemi, Kolari, Oulu, Rovaniemi and the days before and after
  - With a car: `car: {height: 1.72, length: 4.75, weight: 2100}` in metres and kg. Not known? Use the example and say so. From 1.84 to 2.04 m high also `roof: 1.6`, the width at roof height: more than 1.64 isn't accepted. `carPrice: true`: the car's part of the price
  - "NOT FINISHED", or another question? `run vr.fi/night-trains TAB - "Q = {...}"` reads only what is missing
- **Enough:** one run compares all nights, both ways, beds and seats. Don't search again to confirm. Day trains: [find-trains](find-trains.md).

## With a car

Read 2026-12-25: [car trains](https://www.vr.fi/en/carcarrier), [loading](https://www.vr.fi/en/night-trains/loading-a-car-to-train), [tips](https://www.vr.fi/en/tips-for-rail-travel/tips-for-car-carrier-passengers), [terms](https://www.vr.fi/en/terms-and-conditions#car-transport), [Pasila](https://www.vr.fi/en/railway-stations-and-routes/pasila-car-carrier-station).

- **Where:** Pasila (Helsinki), Turku, Tampere, Oulu, Rovaniemi, Kemijärvi, Kolari.
- **Limits:** 3300 kg gross. Height steps 1.65, 1.84, 2.04, 2.30, 2.60 m, length 5, 10, 15 m, width 2.20 m.
- **Be there:** loading time on the ticket; at Pasila (Veturitie 19) 30 minutes before it. Late cars aren't loaded.
- **Who loads:** the driver, alone. VR does it free if chosen when buying: keys 30 minutes before loading.
- **In the car:** luggage may stay, people and pets not. Take a night bag.
- **Winter:** engine heater and Webasto allowed, charging an electric car not. Car in the open: clear snow and ice from the engine before starting.
- **Change or cancel the car place:** until 72 hours before departure, 5.20 €; money back only with the vehicle's own cancellation cover.

**Tell the user:** days, times, the total there and back for everyone, how many cabins to book, who shares, sold-out nights; with a car the 72 hours

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [night-trains-1.js](night-trains-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/vr.fi/tasks/night-trains-1.js > ~/.cdp/vrnight1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/vrnight1.js)"`. `Q` as in the `run` line
