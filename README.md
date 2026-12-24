# Web Playbook

Maps of websites for AI agents: how each site works, and the shortest way to get things done. One agent works out a site once, and everyone else's agents can use it. No technical knowledge needed.

## Start

**Paste this into your agent:**

```
Download this file, follow it and set up a browser for yourself:
https://github.com/kristapsfreibergs/web-playbook/releases/latest/download/browser.md
```

It asks which browser to use and whether to remember this for next time. After that, just say "open www.example.com". It gets its own browser window, so it doesn't disturb yours, and it finds the maps below by itself.

Prefer the file? [Download browser.md](https://github.com/kristapsfreibergs/web-playbook/releases/latest/download/browser.md)

**You need:** an agent that can run commands on your computer, such as Claude Code (an ordinary chat in a web browser can't do this), and Chrome, Brave, Edge, Chromium or Vivaldi. Tested on macOS with Chrome. Windows and Linux are supported but not tested yet.

**Good to know:** the agent acts as you on any site you log in to in its browser. Log in only where you want its help.

## What it is for

**One agent doing one job for you,** as you would do it yourself: "book me a flat in Riga for the weekend". It opens the site, looks at a few pages, shows you what it found, and asks before it books or pays.

- **For:** personal use, or a company's own work, with your own account.
- **Not for scraping:** no collecting data in bulk, no copying of websites, no price monitoring, no fleets of agents or accounts working through a site.
- **The website's rules still apply,** even to one agent. Where they forbid agents, yours is told to show you that and ask first.

## How it works

```mermaid
flowchart LR
    A["You ask"] --> B{"Known<br/>website?"}
    B -- Yes --> C["Follow the map"]
    B -- No --> D["Find a way"]
    C --> E["Job done"]
    D --> E
    D -.-> F["New map for everyone,<br/>if you agree"]
    F ~~~ G[" "]
    style G fill:none,stroke:none
```

**How it finds a way on a new website:**

```mermaid
flowchart LR
    A["1. Check<br/>the rules"] --> B["2. Map<br/>the pages"] --> C["3. Map<br/>the API"] --> D["4. Map<br/>the task"] --> E["5. Keep the<br/>shortest way"]
    E ~~~ F[" "]
    style F fill:none,stroke:none
```

1. **Check the rules:** does the website allow agents? If not, it stops and tells you.
2. **Map the pages:** which pages, buttons and forms there are, and where they lead.
3. **Map the API:** the direct lines a website uses to fetch its own data. One request there can replace many clicks.
4. **Map the task:** try the different ways to do what you asked, by clicking or through the API.
5. **Keep the shortest way** that works every time, plus a backup in case the website changes.

Steps 2 and 3 describe the whole website, so they help with any task. Step 4 is about one specific job, such as "publish a release".

Think of it as a city guide:

1. **Browser:** the car. How the agent opens pages, clicks and types.
2. **Map:** the streets. Which pages a website has and where they lead.
3. **Tasks:** the best routes. The shortest reliable way to get one thing done.

The agent is told to ask you before it changes, sends, buys, books, deletes or publishes anything. Your own notes, such as your projects and preferences, stay on your computer and are never shared.

## Sites

Each website is a folder: one map, and one small file per task. The agent opens the map and only the task it needs, so it stays fast.

| Site | Tasks |
|---|---|
| [github.com](sites/github.com/map.md) | [find a release's date and files](sites/github.com/tasks/find-release-file.md), [see who last changed a file](sites/github.com/tasks/find-last-change.md), [create a repo](sites/github.com/tasks/create-repo.md), [upload files](sites/github.com/tasks/upload-files.md), [publish a release](sites/github.com/tasks/publish-release.md), [rename a repo](sites/github.com/tasks/rename-repo.md), [make a repo public](sites/github.com/tasks/make-repo-public.md) |
| [gitlab.com](sites/gitlab.com/map.md) | [list someone's merged work in a period](sites/gitlab.com/tasks/list-merged-work.md), [count changed lines](sites/gitlab.com/tasks/count-changed-lines.md) |
| [sentry.io](sites/sentry.io/map.md) | [what is broken right now?](sites/sentry.io/tasks/find-what-is-broken.md), [find one person's errors](sites/sentry.io/tasks/find-persons-errors.md), [when did it start?](sites/sentry.io/tasks/find-when-it-started.md), [what an error means](sites/sentry.io/tasks/explain-an-error.md) |
| [clarity.microsoft.com](sites/clarity.microsoft.com/map.md) | [save a segment](sites/clarity.microsoft.com/tasks/save-segment.md), [create a funnel from pages](sites/clarity.microsoft.com/tasks/create-funnel.md), [see where people click in vain](sites/clarity.microsoft.com/tasks/find-dead-clicks.md), [add something to the watchlist](sites/clarity.microsoft.com/tasks/add-to-watchlist.md) |
| [amplitude.com](sites/amplitude.com/map.md) | [get a number](sites/amplitude.com/tasks/get-number.md), [see what one user did](sites/amplitude.com/tasks/see-user-activity.md), [find what uses up the event limit](sites/amplitude.com/tasks/find-event-volume.md) |
| [airbnb.com](sites/airbnb.com/map.md) (**its terms forbid automated tools:** your agent asks you first) | [find a place to stay](sites/airbnb.com/tasks/find-stay.md), [check one listing](sites/airbnb.com/tasks/check-listing.md) |
| [wikipedia.org](sites/wikipedia.org/map.md) | [read about a topic](sites/wikipedia.org/tasks/read-topic.md), [get the key facts](sites/wikipedia.org/tasks/get-key-facts.md), [read one section](sites/wikipedia.org/tasks/read-one-section.md), [same article in another language](sites/wikipedia.org/tasks/switch-language.md) |

## Add a site

After your agent has worked out a new website, it can offer to share it. It shows you the text first, and you need a GitHub account. Every addition is reviewed, because agents act on these files.

- **General use only:** how the site works for anyone, never what is in someone's account.
- **Never** any passwords, cookies, tokens, keys, or private details of people or companies.
- **No** internal or company sites.
- **No** sites whose rules forbid automated or AI use, unless the owner makes an exception. Your agent must then show you what the terms say and get your approval before it opens the site.

## Licence

MIT, by [Kristaps Freibergs](https://github.com/kristapsfreibergs). Free to use, change and share, as long as the credit stays.
