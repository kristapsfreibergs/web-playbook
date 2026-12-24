# Prepare an ad to sell or rent out something

ss.lv · 2 commands: run, close · checked 2026-12-24, 0 jobs · **the site's form isn't mapped: it needs the user's sign-in** · traps: [map](../map.md)

1. **Can they place it?** New registration is closed (seen 2026-12-24). Only for people with an account: ask first
2. **Ask for the facts,** all in one message. Never hide a fault
   - Always: what, price, state, faults, age, what belongs to it, town, own pictures without text or logo
   - Car: make, model, month and year, engine, fuel, gearbox, mileage, body, colour, inspection until, **was it in an accident**, equipment
   - Flat: town, district, street, rooms, m², floor of floors, lift, series; rent: utilities in summer and winter, deposit, term, from when, pets, furniture
   - House, land: m², own or leased, share or whole, water, sewer, road, heating
   - Phone, computer: model, storage, battery percent, locked or not, box, receipt. Bicycle: type, make, year, frame and wheel size. Motorcycle: cm³, year, papers
3. **The price:** task `check-price` with the section, the facts and `ask`. The user decides
4. **What the ad costs:** open `https://www.ss.lv/lv/SECTION/ad-prices/fDgTeF4S.html`, `type` the price of the thing into "Preces cena", click "Aprēķināt izmaksas", then `text`. **The page doesn't say for how many days this sum pays:** say so. Seen 2026-12-24, prepaid: phone for 300 € 1.51 €, flat for rent in Riga centre 13.05 €. An ad runs 1 day to 4 weeks, a car 3
5. **Write it** in Latvian, in Russian too if wanted. Rules of the site: one thing per ad; the final price; **no phone, e-mail or link in text or pictures**; no exclamation or question marks; first line without capitals, "akcija" or a shop's name; no money asked in advance; true mileage; a new text each time. Breaking them: ad deleted, 1.99 € for the check
   - First line, 60 characters: what it is, what matters most
   - Then: state, faults, what was done, what belongs to it, terms
6. **Save it** as `~/.web-playbook/ads/NAME.md`: section address, kind (Pārdod, Izīrē), every field, price, text, picture paths, cost of the ad, date. No phone number
7. **Show it to the user, then STOP.** They sign in at `/lv/login/`, choose the section at `/lv/new/`, fill in the form and press the last button themselves

- **After publishing** the text and required fields can't be edited. Help page: delete it in the profile, edit, publish again; may cost again
- **Not known:** the form's fields and limits, whether it keeps drafts, how to renew an ad
- **Tell the user:** the text, price with reasons, cost of the ad, what is missing, where the file is, that nothing was published
