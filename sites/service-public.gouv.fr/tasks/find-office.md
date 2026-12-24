# Find an office and its opening hours

service-public.gouv.fr · 2 commands: run, close · checked 2026-12-24, 4 jobs with earlier versions, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://lannuaire.service-public.gouv.fr/recherche?whoWhat=mairie&where=44600&onlyOrganismes=on`
  - `where`: a postcode (best), a town, or a département for the whole area
  - `whoWhat`: town hall `mairie`, help with any paperwork `france services`, family benefits `caf`, health insurance `cpam`, jobs `france travail`, income tax `impôts particuliers`, residence permits and other state papers `préfecture`, police `commissariat` in cities and `gendarmerie` elsewhere, free legal advice `point-justice`, courts `tribunal judiciaire` or `conseil de prud'hommes` (work disputes): these three only with a département, plus `name` for the town
- **Search and read:** `run service-public.gouv.fr/find-office new "ADDRESS" "Q = {name: 'saint-nazaire', also: ['cpam', 'commissariat'], day: '2026-12-29'}"`. All optional:
  - `name`: only offices with these words in name or address; the town hall next door can be nearer than the town's own. `'briec|le conquet'` = either. Leave it out for "the nearest"
  - `also`: up to 2 more kinds in the same place, each opened too
  - `day`: one date or a list: that day's hours, and whether it is a public holiday
  - `access: true`: wheelchair access
  - `n: 3` = open three of each kind (normally only the nearest), `n: 0` = only the list, `pick: [4, 7]` = these numbers from the list
  - Limit: 6 pages per command, 3 seconds apart. It says what it left out
- **More from the same tab:** `-` instead of the address, other options. Another place: `TAB` and the new address. Next 20 offices: `&page=2`
- **Enough:** one search prints all the site says about hours, contact, appointment and access. "The page says nothing" is the full answer: don't open the office again
  - Worth one more: a court (search the département), or which office is responsible for a home (see `NEXT` in the result)
- **Read the notes behind the hours:** only by appointment (`sur rendez-vous`), or the team is in another town that day (`permanences`, or a travelling bus: `itinérant`)
- **Tell the user:** name, address, phone, opening hours, the days with no hours listed, those notes, appointment or that the page doesn't say, public holidays near the visit, the date of the last change and the link

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-office-1.js](find-office-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/service-public.gouv.fr/tasks/find-office-1.js > ~/.cdp/spannuaire1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/spannuaire1.js)"`. `Q` as in the `run` line
