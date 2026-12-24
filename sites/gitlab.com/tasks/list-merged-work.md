# List someone's merged work in a period, with changed lines

gitlab.com · 2 commands · checked 2026-12-24 · traps: [map](../map.md)

- **Save the command** below without retyping it (`FILE` = this file; on Windows, save the block yourself):
  `awk '/^```js/{f=1; next} /^```/{f=0} f' FILE > ~/.cdp/gitlab.js`
- **Ask:** who (user name), from when to when, which project (needed when signed out)
- **Do:** `open` any page of the site, such as the project, then at once:
  `js TAB "Q = { user: 'NAME', from: '2026-11-01', to: '2026-11-30', project: 'GROUP/PROJECT' }; $(cat ~/.cdp/gitlab.js)"`
  It returns the totals, a count per project, and each merge request with date, changed lines, title and link. Leave out `project` for all projects (signed in only)
- **Check:** "33 of 33": both numbers must be equal. `FAILED` is not zero
- **Say so:** dates are in UTC, both days included, and lines count generated files too

```js
(async () => { const { user, from, to, project = "" } = Q, head = { "Content-Type": "application/json", "X-CSRF-Token": document.querySelector("meta[name=csrf-token]")?.content || "" };
const rows = []; let after = null, more = true, total = 0;
while (more && rows.length < 1000) { const filter = `state: merged, mergedAfter: "${from}T00:00:00Z", mergedBefore: "${to}T23:59:59Z", first: 50${after ? `, after: "${after}"` : ""}`;
  const list = "{ count pageInfo { hasNextPage endCursor } nodes { iid title mergedAt webUrl project { fullPath } diffStatsSummary { additions deletions fileCount } } }";
  const query = project ? `{ project(fullPath: "${project}") { r: mergeRequests(authorUsername: "${user}", ${filter}) ${list} } }` : `{ user(username: "${user}") { r: authoredMergeRequests(${filter}) ${list} } }`;
  const res = await fetch("/api/graphql", { method: "POST", headers: head, body: JSON.stringify({ query }) }), j = await res.json().catch(() => ({}));
  const r = (j.data?.project || j.data?.user)?.r; if (!r) return `FAILED (not zero): HTTP ${res.status} ${JSON.stringify(j.errors || "no such user or project, or no access").slice(0, 300)}`;
  rows.push(...r.nodes); total = r.count; more = r.pageInfo.hasNextPage; after = r.pageInfo.endCursor }
const sum = k => rows.reduce((n, m) => n + (m.diffStatsSummary?.[k] || 0), 0), missing = rows.filter(m => !m.diffStatsSummary).length, by = {}; for (const m of rows) by[m.project.fullPath] = (by[m.project.fullPath] || 0) + 1;
return `${user}, ${from} to ${to} (UTC): ${rows.length} of ${total} merged, +${sum("additions")} -${sum("deletions")} lines, ${sum("fileCount")} files${missing ? `, ${missing} without line counts` : ""}\nBY PROJECT ${JSON.stringify(by)}\n` +
  rows.sort((a, b) => a.mergedAt < b.mergedAt ? -1 : 1).map(m => `${m.mergedAt.slice(0, 10)} | !${m.iid} | +${m.diffStatsSummary?.additions ?? "?"} -${m.diffStatsSummary?.deletions ?? "?"} | ${m.title.slice(0, 90)} | ${m.webUrl}`).join("\n") })()
```
