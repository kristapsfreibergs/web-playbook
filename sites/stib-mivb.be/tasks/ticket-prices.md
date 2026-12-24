# Ticket prices

stib-mivb.be · 2 commands: run, close · ask the user about the terms first · checked 2026-12-24, 0 jobs on its own · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Tickets, and the price by bank card:** `run stib-mivb.be/ticket-prices new "https://www.stib-mivb.be/home/buy/product-catalog-tickets?tab=all" "1"`
- **Season tickets,** also for children, students and 65+: the same with `.../home/buy/product-catalog-season-pass?tab=all`
- **Which one covers what:** "STIB-MIVB" = only its metro, trams and buses. "Brupass" = also SNCB trains, De Lijn and TEC inside Brussels. "Brupass XL" = also the outskirts. "Airport2City" = the airport
- **Bank card at the gate:** the command also reads its price, highest price per day and rules. 1 card per person
- **Compare for the user:** single journeys, 10 journeys, a day ticket, and bank card with its daily limit
- **Enough:** the list has every ticket the site sells of that kind, paper prices included
- **Tell the user:** price per person, what it covers, and if it is "Not available online". They buy it themselves

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [ticket-prices-1.js](ticket-prices-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/stib-mivb.be/tasks/ticket-prices-1.js > ~/.cdp/stibprice1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/stibprice1.js)"`. `Q` as in the `run` line
