# Is my problem known, and is there a way around it

github.com · 2 commands: run, close · checked 2026-12-24, 1 job, last fixes only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Run:** `run github.com/find-known-problem new "about:blank" "Q = {repo: 'obsproject/obs-studio', words: ['crash wayland', 'explicit sync', 'freeze wayland']}"`
  - `repo`: `OWNER/NAME`, the project's address, or only a program's name
  - `words`: 2 to 4 searches of 2 or 3 English words, each another name for the same thing. All words of one search must occur, so fewer words find more
  - `state: 'open'`, `after: '2026-01-01'` (last activity), `details: 5` (reports read in full, else 3), `max: 20`
- A run takes 8 to 15 of the 60 requests an hour, `details: 1` fewer
- **One report in full:** `run github.com/find-known-problem TAB - "Q = {repo: 'obsproject/obs-studio', issue: '11022'}"`, up to 4 numbers
- **It prints:** the best reports with state and votes; for the first 3 the change that fixes it, the version it came in, and the comments with ways around it
- **Enough:** one run with good words, then once `issue` for the report that fits. That also prints the reports of other projects it names, linked changes and the newest version: don't open the pages. No way around it named? Look once in the project's own help, and say that it is your suggestion. Nothing fits: one run with other words, then say so
- **Tell the user:** known or not, solved in which version (compare with theirs), the way around it and who says so (`TEAM`, `CONTRIBUTOR` or users), the report's address. Writing there needs their account: they do that

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-known-problem-1.js](find-known-problem-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/github.com/tasks/find-known-problem-1.js > ~/.cdp/ghk1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ghk1.js)"`. `Q` as in the `run` line
