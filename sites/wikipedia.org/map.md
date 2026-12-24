# wikipedia.org

Checked 2026-12-24 · Chrome, English edition · login: not needed for reading
Rules: robots.txt welcomes "friendly, low-speed bots" on article pages, but not on generated pages (`/w/`, `Special:`, `/api/`). Go straight to articles, one at a time. For bulk use, take the [data dumps](https://meta.wikimedia.org/wiki/Data_dumps). Text is free to reuse with credit (CC BY-SA). Never edit: the [AI agent policy](https://en.wikipedia.org/wiki/Wikipedia:AI_agent_policy) requires approval first, even from the user's own account.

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

| Task | Effect | File |
|---|---|---|
| Read about a topic | only looks | [tasks/read-topic.md](tasks/read-topic.md) |
| Get the key facts | only looks | [tasks/get-key-facts.md](tasks/get-key-facts.md) |
| Read one section | only looks | [tasks/read-one-section.md](tasks/read-one-section.md) |
| Same article in another language | only looks | [tasks/switch-language.md](tasks/switch-language.md) |
