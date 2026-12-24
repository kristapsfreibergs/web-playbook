# wikipedia.org

Checked 2026-12-24 · Chrome, signed out, English and Latvian edition · login: not needed for reading
Rules: [robots.txt](https://en.wikipedia.org/robots.txt): "Friendly, low-speed bots are welcome viewing article pages, but not dynamically-generated pages". Closed: `/w/`, `/api/`, `Special:`, so no search results, history or API addresses. The [robot policy](https://wikitech.wikimedia.org/wiki/Robot_policy) names limits for the API, but also says "Honor every directive in our robots.txt file": use only `/wiki/NAME`, without `?`, one page at a time. Typing into the page's own search box is fine: the page itself loads the suggestions, as for any visitor. The command does it only when a title is wrong. A program that isn't a browser must name itself and a contact ([User-Agent policy](https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy)), never pose as one. Much data: [dumps](https://meta.wikimedia.org/wiki/Data_dumps). Error 429: stop, wait as long as it says. Text may be reused with credit (CC BY-SA). Never edit: the [AI agent policy](https://en.wikipedia.org/wiki/Wikipedia:AI_agent_policy) requires approval first, even from the user's own account.

Every language has its own site and its own text: `https://LANG.wikipedia.org/wiki/TITLE` (`en`, `lv`, `de`).

## What you can do here

| Task | Effect | Where |
|---|---|---|
| A fact with its source, one section, a table sorted, facts box, other languages | only looks | [tasks/read-article.md](tasks/read-article.md) |
| Who made a picture, may the user reuse it | only looks | [tasks/check-picture.md](tasks/check-picture.md) |
| What changed in an article | only looks, not for agents | the user: "View history" on the article |
| Edit, talk pages, accounts | others see it | the user |

## Traps

- **One article can contradict itself.** "Latvia" gave three areas, in the introduction, the facts box and "Geography". Name the figure, its footnote and its year.
- **"Last edited" is the page's date, not the fact's.** How old a figure is stands beside it or in the footnote.
- **Footnotes change the meaning,** in tables above all: Turkey's area in a list of Europe was the whole country's.
- **A table isn't always in the order of its numbers,** and a sorted one mixes in totals ("Europe", "World") and rows without a rank.
- **The language editions aren't translations:** other figures, other years, other sources.
- **Medicines and illnesses:** a lower limit can stand far from the dose (under interactions, children, legal status). The command prints all warnings it recognises, whatever you search. Pass on those that can matter to the user.
- **Anyone can edit it.** Give the article's link; for health, law or money name the source behind it too.

## Not mapped yet

Page history, search results, the mobile site, maps, audio, sister projects.
