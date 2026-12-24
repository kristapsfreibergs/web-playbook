# Check a picture's author and licence

wikipedia.org · 2 commands: run, close · checked 2026-12-24, 0 jobs · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Address:** the picture's own page, `https://commons.wikimedia.org/wiki/File:NAME.jpg`. `read-article` with `pictures: true` prints it for each picture of an article
- **Open and read:** `run wikipedia.org/check-picture new "ADDRESS" "Q = {}"`: size, author, date, source, licence with its conditions, notices
- **Enough:** one page answers it. Several licences for the same thing: the user may choose one. `for the OBJECT` and `for the PHOTOGRAPH`: the photograph's counts, even if the object is free
- **What the licences ask,** in short: CC0 or PD = free, no name needed. CC BY = name the author, link the licence, say what was changed. CC BY-SA = the same, and a changed version must carry the same licence. "Fair use" = not for the user
- **Not covered by the licence:** rights of people shown, trademarks, works of art or buildings in the picture. Such notices are printed
- **Tell the user:** may they use it, the ready credit line (title, author, licence with link, Wikimedia Commons), the picture's page, and that the uploader states the licence, nobody guarantees it

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [check-picture-1.js](check-picture-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/wikipedia.org/tasks/check-picture-1.js > ~/.cdp/wppic1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/wppic1.js)"`. `Q` as in the `run` line
