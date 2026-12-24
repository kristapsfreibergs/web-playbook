# Is a project alive, what is it for, what does its licence allow

github.com · 2 commands: run, close · checked 2026-12-24, 1 job · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Run:** `run github.com/check-project new "about:blank" "Q = {repo: 'obsproject/obs-studio'}"`
  - `repo`: `OWNER/NAME`, the project's address, or only a program's name (then it prints which one it took). Two or three to compare: `'a/b, c/d'`
  - `readme: 3000` = more of the README than 700 characters
- **It prints:** purpose, website, last change (robots counted apart), versions, reported and closed problems of 90 days, warnings such as "no longer maintained", owner, licence in plain words
- **Enough:** one run answers alive, purpose and licence. Don't open the project's page, commits or licence file to confirm. Many old open reports are normal for a popular project
- **Tell the user:** alive or not and the figures behind it, what it is for, what the licence allows and asks, and that this is no legal advice

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-project-1.js](check-project-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/github.com/tasks/check-project-1.js > ~/.cdp/ghp1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ghp1.js)"`. `Q` as in the `run` line
