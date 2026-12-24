# clarity.microsoft.com

From working notes, last used 2026-10-16 · Chrome · login: Microsoft account, plus an invitation to each project
Rules: robots.txt keeps crawlers out of `/projects/`; the terms were not checked. Use it only for work in the user's own projects.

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

### Save a segment · 4 steps
- **Ask:** name and filter. Everyone on the project will see it.
- **Do:** 1. open `P/dashboard` with the filter in the address 2. **Save as segment**, then **Save as new** if asked 3. **remove the date** in the dialog, or the segment is locked to those dates 4. type the name, **Save**
- **Check:** it is in the Segments list. A name that already exists is rejected without a message.

### Create a funnel from pages · 3 steps
- **Ask:** the pages, in order. Everyone on the project will see it.
- **Do:** 1. Settings → Funnels → **New funnel** → **Page visits** 2. for each step choose the match type (starts with, ends with, contains, is exactly, matches regex), type the address, **Add** 3. save
- **Watch out:** the field keeps the previous text after **Add**, so replace it. Escape closes everything without saving.

### See where people click in vain · 2 steps
- **Do:** 1. Heatmaps, choose the page 2. arrow next to "Click" → **Dead**

### Add something to the watchlist · 3 steps
- **Do:** 1. **Add** 2. type (Segment, Custom tag, Label), tag, value 3. **+ Add**. Open the dialog again for each item.
