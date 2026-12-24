# Read an article

wikipedia.org · 2 commands: run, close · checked 2026-12-24, 2 jobs, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Address:** `https://en.wikipedia.org/wiki/TITLE`, spaces as `_`. Guess the usual name: a wrong one answers with names that fit, one with several meanings with the list. Lists: `List_of_...`
- **Open and read:** `run wikipedia.org/read-article new "ADDRESS" "Q = {find: 'population, founded'}"`. Everything is optional and can be combined:
  - `find: 'WORD, WORD'`: every place with the word in text, facts box and tables, with its footnotes written out. Words in the article's language, without their ending (`popul`, `iedzīvotāj`)
  - `section: 'NAME'` (also `'introduction'`): one section
  - `table: 1` (or a word from its title): with `sort: 'COLUMN'` (largest first; `order: 'asc'`), `top: 10`, `rows: 'Latvia, Estonia'`, `cols: 'Name, Area'`
  - `info: true`: the facts box with its footnotes
  - `lang: 'lv, de'`: the same article's name and address in other languages
  - `pictures: true`: the pictures with the address of each one's own page
  - `sources: '5, 12'`: these footnotes in full
  - `{}`: introduction, facts box, list of sections and tables. Long; only for "what is this about"
- **More from the same page,** without loading it again: `run wikipedia.org/read-article TAB - "Q = {...}"`
- **Two languages:** first run with `lang`, then the printed address with words in that language. Compare figure, year and footnote
- **Medicine or illness:** the command notices it and always adds `WARNINGS AND LIMITS` from the whole article, once per loaded page (again: `medicine: true`). Read it all: a lower limit with another medicine, for children, in pregnancy or with a weak liver or kidney must reach the user. Put what you know of the user into `find` too (`elderly, renal, pregnan`, another medicine): the picked sentences aren't guaranteed complete. English and Latvian; other languages only partly, it says so
- **Enough:** one run with all your words answers what the article says, who it names as source and when the page was last edited. Don't read the whole article to confirm. A year or source it doesn't give: say so, other articles rarely have it. "Retrieved" and "archived" dates aren't the fact's date. ONE more look is worth it when:
  - a word is NOT FOUND: another word, or `{}` for the list of sections
  - two places give different figures, or a figure is old and the user needs today's: open the footnote's own link, or say it is unchecked
- **Tell the user:** the answer, its year, the source the article names (and that you didn't open it), contradictions, when the article was last edited, and its link

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [read-article-1.js](read-article-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/wikipedia.org/tasks/read-article-1.js > ~/.cdp/wpread1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/wpread1.js)"`. `Q` as in the `run` line
