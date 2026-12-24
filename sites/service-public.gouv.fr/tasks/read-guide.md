# Read a guide: rights, papers, costs, time limits

service-public.gouv.fr · 2 commands: run, close · checked 2026-12-24, 5 jobs with earlier versions, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **The search address:** `https://www.service-public.gouv.fr/particuliers/recherche-generale?keyword=renouvellement+carte+identité+majeur`
  - Only French words work: translate first. The matter in 1 to 3 words (`pacs`, `aide juridictionnelle`, `échange permis européen`). Words such as "documents", "délai" or "mairie" bring wrong guides
- **Search and read:** `run service-public.gouv.fr/read-guide new "ADDRESS" "Q = {case: 'moins de 5 ans|locataire'}"`. All optional:
  - `case`: French words from the names of the user's cases (nationality, age, married, home), `|` = or. Prints only these cases; the others show as `{CASE NOT OPENED: names}`. Read those names, one may fit better. "Cas général" opens by itself if you name no other
  - `part: 'documents|délai'`: only the steps with these words in the title, else the step that uses them most. Long guides leave out steps and name them
  - `title: 'secteur privé'` or `guide: 'F21089'`: another guide. `list: true`: only the 12 results
- Clear best title: the guide is printed. **`NOT SURE WHICH GUIDE`:** you get the outline of the best; take it or another code from the list
- **More from the same tab:** `run service-public.gouv.fr/read-guide TAB - "Q = {guide: ['F32303', 'F14807'], case: '...'}"`, 6 at most. A guide already read costs no new page
- **Which office is responsible for a home:** the result says so if the guide can tell. Then `run service-public.gouv.fr/read-guide#2 TAB "https://www.service-public.gouv.fr/particuliers/vosdroits/CODE" "Q = {town: '74000'}"`. It fills in the guide's own town form and prints offices, hours, phone. Several towns share a postcode? Add `name: 'Annecy'`; several forms: `office: 'mairie'`
- **Enough:** one guide with the right `case` answers papers, cost, time limits, where and how.
  - ONE more command is worth it when the answer hangs on it: which proofs count, how long something stays valid, an exception that fits the user, or a last date that must be right (compare a second guide)
  - The result ends with `NEXT`: ready commands, each with the question it serves. Run those that fit, all codes in one command, then stop
  - `DEPENDS ON THE USER`: say both answers in a sentence, or ask. Don't guess the user's case
- **Online forms** (codes with `R`): `guide: 'R1444'` prints how to send it and how long an answer takes. Give the user the address; only the user signs in and fills it in
- **Tell the user:** what to bring, cost, time limits, who can do it and where, exceptions, what depends on facts you don't know, each guide's "Vérifié" date and link, and that the office decides. No legal advice beyond the page

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [read-guide-1.js](read-guide-1.js), [read-guide-2.js](read-guide-2.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/service-public.gouv.fr/tasks/read-guide-1.js > ~/.cdp/spguide1.js`
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/service-public.gouv.fr/tasks/read-guide-2.js > ~/.cdp/spguide2.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/spguide1.js)"`, for `#2` with `spguide2.js`. `Q` as in the `run` line
