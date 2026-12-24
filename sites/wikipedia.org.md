# wikipedia.org

Checked 2026-12-24 · Chrome, English edition · login: not needed for reading
Rules: robots.txt welcomes "friendly, low-speed bots" on article pages, but not on generated pages (`/w/`, `Special:`, `/api/`). Go straight to articles, one at a time. For bulk use, take the [data dumps](https://meta.wikimedia.org/wiki/Data_dumps). Text is free to reuse with credit (CC BY-SA).

## Pages

`LANG` = `en`, `lv`, `de` and so on: `https://LANG.wikipedia.org`

| Address | What | Leads to |
|---|---|---|
| `/wiki/TITLE` | article, spaces become `_` | other articles, other languages |
| `/wiki/TITLE#SECTION` | one section (`Early_life`) | |
| `/wiki/NAME` with several meanings | list of meanings | the right article |
| `/w/index.php?search=TEXT` | search results (generated page, use sparingly) | articles |

## Elements

| Selector | What |
|---|---|
| `#mw-content-text p` | paragraphs; the first one over 50 characters is the introduction |
| `table.infobox` | key facts box |
| `.mw-heading2 h2` | sections (their `id` is the `#SECTION`) |
| `a.interlanguage-link-target[lang=lv]` | same article in another language |
| `#footer-info-lastmod` | last edited |
| `.noarticletext` | present if the article doesn't exist |
| `#disambigbox` | present if the name has several meanings |
| `#searchInput` | search box |

## Traps

- **Titles are exact:** `Riga_latvia` doesn't exist, `Riga` does. Only the first letter may be lower case.
- **Long pages:** a big article has over 1,000 links. Read the parts you need, not the whole page.
- **Anyone can edit it:** give the user the article link, and check important facts elsewhere.

## Not mapped yet

Editing, talk pages, page history, the mobile site.

## Tasks

### Read about a topic · 2 steps
- **Do:** 1. `nav` to `/wiki/TITLE` 2. introduction: `js TAB '[...document.querySelectorAll("#mw-content-text p")].map(p => p.innerText.trim()).find(t => t.length > 50)'`
- **Check:** `.noarticletext` and `#disambigbox` are absent. Several meanings? Choose from the list, or ask the user.
- **Fallback:** `type TAB '#searchInput' "TEXT"`, `key TAB Enter`, then open a `.mw-search-result-heading a`

### Get the key facts · 2 steps
- **Do:** 1. `nav` to `/wiki/TITLE` 2. `js TAB 'document.querySelector("table.infobox")?.innerText'`
- **Fallback:** no box on this article, so read the introduction

### Read one section · 2 steps
- **Do:** 1. `nav` to `/wiki/TITLE`, section names: `js TAB '[...document.querySelectorAll(".mw-heading2 h2")].map(e => e.id)'` 2. `js TAB '(() => { let t = "", e = document.getElementById("SECTION").closest(".mw-heading").nextElementSibling; for (; e && !e.matches(".mw-heading2"); e = e.nextElementSibling) t += e.innerText + "\n"; return t })()'`

### Same article in another language · 1 step
- **Do:** `js TAB 'document.querySelector("a.interlanguage-link-target[lang=lv]")?.href'`, then `nav` there
