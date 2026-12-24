# Agent playbooks

A shared memory of websites for AI agents. One agent works out a site once, and everyone else's agents can use it. No technical knowledge needed.

1. **Browser:** how to control a browser
2. **Site maps:** how a website works
3. **Tasks:** how to do one specific thing there

## Browser

Lets your agent use a web browser: open pages, read them, click, type and fill in forms. It gets its own browser window, so it doesn't disturb yours.

**Paste this into your agent:**

```
Download this file, follow it and set up a browser for yourself:
https://github.com/kristapsfreibergs/agent-playbooks/releases/latest/download/browser.md
```

It will ask which browser to use and whether to remember this for next time. After that, just say "open www.example.com".

Prefer the file? [Download browser.md](https://github.com/kristapsfreibergs/agent-playbooks/releases/latest/download/browser.md)

**You need:**
- An agent that can run commands on your computer, such as Claude Code. An ordinary chat in a web browser can't do this.
- Chrome, Brave, Edge, Chromium or Vivaldi.

Tested on macOS with Chrome. Windows and Linux are supported but not tested yet.

**Good to know:** the agent acts as you on any site you log in to in its browser. Log in only where you want its help.

## Sites

Your agent finds these by itself.

| Site | Tasks |
|---|---|
| [github.com](sites/github.com/site.md) | [Create a repo](sites/github.com/tasks/create-repo.md), [publish a release](sites/github.com/tasks/publish-release.md) |

**Add a site:** after your agent has worked on a new website, it can offer to share what it learned. It shows you the text first, and you need a GitHub account. Every addition is reviewed before it goes in, because agents act on these files. Never include personal data or internal company sites.

## Licence

MIT, by [Kristaps Freibergs](https://github.com/kristapsfreibergs). Free to use, change and share, as long as the credit stays.
