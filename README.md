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

## How it works

```mermaid
flowchart TD
    A["You ask your agent:<br/>'Do this on that website'"] --> B{"Is the website<br/>in the playbook?"}
    B -- Yes --> C["The agent reads the map<br/>and takes the shortest way"]
    B -- No --> D["The agent finds<br/>its own way"]
    C --> E["Your job is done"]
    D --> E
    E -- "Website was new" --> F{"The agent asks you:<br/>share the map?"}
    F -- "Yes, after a review" --> G["The playbook grows,<br/>next time is faster for everyone"]
```

Think of it as a city guide:

1. **Browser:** the car. How the agent opens pages, clicks and types.
2. **Map:** the streets. Which pages a website has and where they lead.
3. **Tasks:** the best routes. The shortest reliable way to get one thing done.

The agent always asks you before it buys, sends, deletes or publishes anything.

## Sites

Each file has a map of the site and tasks with the shortest reliable steps.

| Site | Tasks |
|---|---|
| [github.com](sites/github.com.md) | create a repo, upload files, publish a release, rename a repo, make it public |
| [gitlab.com](sites/gitlab.com.md) | list merged work, count changed lines |
| [sentry.io](sites/sentry.io.md) | see what is broken, find a person's errors, when it started, what an error means |
| [clarity.microsoft.com](sites/clarity.microsoft.com.md) | save a segment, create a funnel, find dead clicks, use the watchlist |
| [amplitude.com](sites/amplitude.com.md) | get a number, see what a user did, find what uses up the limit |
| [wikipedia.org](sites/wikipedia.org.md) | read about a topic, get key facts, read one section, switch language |

## Add a site

After your agent has worked out a new website, it can offer to share it. It shows you the text first, and you need a GitHub account. Every addition is reviewed, because agents act on these files.

- **General use only:** how the site works for anyone, never what is in someone's account.
- **Never** any passwords, cookies, tokens, keys, or private details of people or companies.
- **No** internal or company sites.
- **No** sites whose rules forbid automated or AI use.

## Licence

MIT, by [Kristaps Freibergs](https://github.com/kristapsfreibergs). Free to use, change and share, as long as the credit stays.
