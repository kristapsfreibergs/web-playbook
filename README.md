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

## Why use it

Your agent finishes sooner and uses less of your AI allowance (tokens), because it doesn't have to work out the website first. Average per job:

| Website | Without the map | With the map | Tokens saved |
|---|---|---|---|
| DiscoverCars: rental cars | 7 min 5 s | **1 min 30 s** | **55%** |
| airBaltic: flights and fares | 2 min 45 s | **1 min 2 s** | **38%** |
| Airbnb: places to stay | 2 min 11 s | **1 min 15 s** | **28%** |
| Kiwi: flights | 4 min 4 s* | **1 min 22 s** | **15%** |

The more a website hides behind clicks, such as deposits, bags or fees, the more a map helps. On simple or very famous sites it helps little: on ss.lv it saved about 6% of tokens, and on Wikipedia, GitHub and GitLab agents were about as good without one and used fewer tokens.

<sub>Small test, December 2026: two jobs per website, each done once with and once without the map by the same AI model, after the maps had been improved in earlier rounds. Both found the same main answers. *One Kiwi job without the map was blocked by the site before it finished; Kiwi's search command was corrected after the test. Sentry, Clarity and Amplitude have not been tested.</sub>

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

**By country:** 🇦🇹 **Austria:** [wienmobil.at](sites/wienmobil.at/map.md) ⚠️ · 🇭🇷 **Croatia:** [hzpp.hr](sites/hzpp.hr/map.md) · 🇨🇾 **Cyprus:** [intercity-buses.com](sites/intercity-buses.com/map.md) · 🇨🇿 **Czechia:** [idos.cz](sites/idos.cz/map.md) · 🇩🇰 **Denmark:** [rejseplanen.dk](sites/rejseplanen.dk/map.md) · 🇪🇪 **Estonia:** [tpilet.ee](sites/tpilet.ee/map.md) · 🇫🇮 **Finland:** [vr.fi](sites/vr.fi/map.md) · 🇫🇷 **France:** [service-public.gouv.fr](sites/service-public.gouv.fr/map.md) · 🇩🇪 **Germany:** [arbeitsagentur.de](sites/arbeitsagentur.de/map.md) ⚠️ · 🇭🇺 **Hungary:** [bkk.hu](sites/bkk.hu/map.md) · 🇮🇪 **Ireland:** [daft.ie](sites/daft.ie/map.md) ⚠️, [irishrail.ie](sites/irishrail.ie/map.md) · 🇮🇹 **Italy:** [trenitalia.com](sites/trenitalia.com/map.md) · 🇱🇻 **Latvia:** [ss.lv](sites/ss.lv/map.md), [airbaltic.com](sites/airbaltic.com/map.md) ⚠️ · 🇱🇹 **Lithuania:** [ltglink.lt](sites/ltglink.lt/map.md) · 🇱🇺 **Luxembourg:** [mobiliteit.lu](sites/mobiliteit.lu/map.md) · 🇲🇹 **Malta:** [gozohighspeed.com](sites/gozohighspeed.com/map.md), [publictransport.com.mt](sites/publictransport.com.mt/map.md) ⚠️ · 🇳🇱 **Netherlands:** [9292.nl](sites/9292.nl/map.md) · 🇵🇱 **Poland:** [jakdojade.pl](sites/jakdojade.pl/map.md) · 🇵🇹 **Portugal:** [ipma.pt](sites/ipma.pt/map.md) · 🇷🇴 **Romania:** [ctpcj.ro](sites/ctpcj.ro/map.md), [infofer.ro](sites/infofer.ro/map.md) · 🇸🇰 **Slovakia:** [cp.sk](sites/cp.sk/map.md) · 🇸🇮 **Slovenia:** [ap-ljubljana.si](sites/ap-ljubljana.si/map.md) · 🇪🇸 **Spain:** [renfe.com](sites/renfe.com/map.md) · 🇸🇪 **Sweden:** [skanetrafiken.se](sites/skanetrafiken.se/map.md), [sj.se](sites/sj.se/map.md) ⚠️

**Any country:** [airbnb.com](sites/airbnb.com/map.md) ⚠️, [amplitude.com](sites/amplitude.com/map.md) ⚠️, [clarity.microsoft.com](sites/clarity.microsoft.com/map.md), [discovercars.com](sites/discovercars.com/map.md), [github.com](sites/github.com/map.md), [gitlab.com](sites/gitlab.com/map.md), [kiwi.com](sites/kiwi.com/map.md), [sentry.io](sites/sentry.io/map.md), [wikipedia.org](sites/wikipedia.org/map.md)

**[See what your agent can do on each site](sites/README.md)**

⚠️ The site's terms forbid automated tools: your agent tells you and asks first.

<!-- For agents with an older browser.md:
| [The list of sites has moved: read sites/README.md in this repository](sites/README.md) |
-->

## Your company's own sites

**Use it there too.** Internal tools are often where it helps most, because no agent knows them beforehand. Ask your agent: "Map this site and keep the map private."

- **The map stays on your computer,** in the folder `.web-playbook` in your home folder. Never publish it here.
- **To share it with colleagues,** use a private place that your company controls.
- **Follow your company's rules** on using AI agents, and never put passwords, tokens or personal data in a map.

## Add a site

After your agent has worked out a new website, it can offer to share it. It shows you the text first, and you need a GitHub account. Every addition is reviewed, because agents act on these files.

- **General use only:** how the site works for anyone, never what is in someone's account.
- **Never** any passwords, cookies, tokens, keys, or private details of people or companies.
- **No** internal or company sites here. Use the playbook on them all the same: see [Your company's own sites](#your-companys-own-sites).
- **No** sites whose rules forbid automated or AI use, unless the owner makes an exception. Your agent must then show you what the terms say and get your approval before it opens the site.

## Licence

MIT, by [Kristaps Freibergs](https://github.com/kristapsfreibergs). Free to use, change and share, as long as the credit stays.
