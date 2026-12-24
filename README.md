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
