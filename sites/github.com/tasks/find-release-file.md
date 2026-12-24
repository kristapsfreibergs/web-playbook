# Find the right download, and what changed

github.com · 2 commands: run, close · checked 2026-12-24, 1 job, `since` and `osversion` only by us · traps: [map](../map.md) · no `run` command in your script? Go to the end first

- **Run:** `run github.com/find-release-file new "about:blank" "Q = {repo: 'obsproject/obs-studio', os: 'mac', chip: 'arm', since: '30.0'}"`. Only `repo` is needed:
  - `repo`: `OWNER/NAME`, the project's address, or only a program's name
  - `os: 'windows'`, `'mac'`, `'linux'`, `'android'`; `chip: 'arm'` (Apple M1 and later) or `'intel'` (also AMD). Chip unknown: leave it out, the result says how to look it up. `osversion: 14` = their system's version, decides between files such as `macOS11` and `macOS15`
  - `since: '30.0'` = the version the user has: lists all versions after it and what was removed, became incompatible or was a security fix
  - `find: 'subtitle|caption'` = lines with these words in the notes of many versions
  - `version: 'v1.2'` = this one instead of the newest; `notes: 1` = its whole notes
- **More without loading again:** `run github.com/find-release-file TAB - "Q = {...}"`
- **Enough:** one run answers newest version, date, the file for this computer with its address and checksum, and what changed. The newest FINISHED version is taken, a later test version is named. Don't open the release page to confirm. Asked what to watch out for, and it prints `FULL NOTES ARE ELSEWHERE`? Open that page and search it for "backup|older|compatib|migrat"
- **Install:** give the user the address; they download and open the file. `NO FILES` or no file for their system: the website it prints
- **Tell the user:** version and date, the one file for their computer and why, what it needs, the 3 to 5 changes that matter to them, a test version only as such

<!-- code -->
## Without `run`

For a browser script that has no `run` command. Do this instead of each `run` line above. The code is in [find-release-file-1.js](find-release-file-1.js); no need to read it all, but check what it could send: `grep -noE 'cookie|localStorage|method:.{20}|https?://[^/]*' FILE`

1. Once, save it (Windows: `Invoke-WebRequest ADDRESS -OutFile FILE`):
   `curl -s https://raw.githubusercontent.com/kristapsfreibergs/web-playbook/main/sites/github.com/tasks/find-release-file-1.js > ~/.cdp/ghr1.js`
2. `open "ADDRESS"`, or `nav TAB "ADDRESS"`. Skip this where the `run` line has `-`
3. `js TAB "Q = {...}; $(cat ~/.cdp/ghr1.js)"`. `Q` as in the `run` line
