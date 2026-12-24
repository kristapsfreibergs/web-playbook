# clarity.microsoft.com

From working notes, last used 2026-10-16 · Chrome · login: Microsoft account, plus an invitation to each project
Rules: robots.txt keeps crawlers out of `/projects/`. The [terms](https://clarity.microsoft.com/terms) don't mention automated access; they allow use only for analytics, not for building user profiles. Use it only for work in the user's own projects.

Shows how people use a website: recordings, heatmaps, dead and rage clicks, funnels.

## Pages

`P` = `/projects/view/PROJECT_ID`

| Address | What |
|---|---|
| `P/dashboard` | fixed set of cards; can be reordered and hidden, not added |
| `P/gadashboard` | Google Analytics summary, can't be edited |
| Settings → Team | members (each project has its own list) |
| Settings → Funnels | funnels |
| Settings → Data export | token for the export API: 10 calls a day, last 1 to 3 days only |
| Heatmaps | pick a page, then the arrow next to "Click": All, Dead, Rage, Error, First, Last |

**Filters in the address:** `date=Last%2030%20days`, `Variables=TAG:VALUE` (include), `VariablesExcludes=TAG:A,TAG:B` (exclude), `deadClickCount=1`, `heatmapType=0&URL=...`

## Elements

| Selector | What |
|---|---|
| `[aria-label="Apply segment by default"]` | pin: loads the segment automatically (click again to unpin) |

## Traps

- **"This project doesn't exist or you don't have permissions":** the user must be invited by the project's owner. There is no company-wide access.
- **Segments and funnels are shared** with everyone on the project. The watchlist is personal.
- **Text fields** ignore values set by script: `click`, then `type`.
- **Menus** need real clicks, and their options may have no text: use `shot` to read them.
- **Hidden copies of dialogs** exist: use only visible elements.
- **Tag filters** match the whole value only.

## Not mapped yet

Recordings list, masking settings, the export API in detail.

## Tasks

| Task | Effect | File |
|---|---|---|
| Save a segment | changes, others see it | [tasks/save-segment.md](tasks/save-segment.md) |
| Create a funnel from pages | changes, others see it | [tasks/create-funnel.md](tasks/create-funnel.md) |
| See where people click in vain | only looks | [tasks/find-dead-clicks.md](tasks/find-dead-clicks.md) |
| Add something to the watchlist | changes | [tasks/add-to-watchlist.md](tasks/add-to-watchlist.md) |
