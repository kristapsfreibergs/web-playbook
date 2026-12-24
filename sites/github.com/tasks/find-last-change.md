# See who last changed a file, and when

github.com · 2 commands: open, read · checked 2026-12-24 · traps: [map](../map.md)

- **Do:** 1. `open about:blank` 2. `js TAB 'fetch("https://api.github.com/repos/OWNER/REPO/commits?per_page=5&path=FILE").then(r => r.json()).then(c => c.map ? c.map(x => [x.commit.committer.date, x.commit.author.name, x.commit.message.split("\n")[0], x.html_url].join(" | ")).join("\n") || "NO CHANGES: check the name and folder" : c.message)'`
- `FILE` with its folder, capitals as in the project; a folder works too. Newest first, times in UTC, the number in brackets is the pull request
- **Enough:** the first line is the answer. The history page `R/commits/HEAD/FILE` shows the same, but robots.txt closes it to Claude
- **Private repo:** the API answers "Not Found". Then, signed in: open the file and click **History**
- **Tell the user:** who, when (in their time zone), and what the change says
