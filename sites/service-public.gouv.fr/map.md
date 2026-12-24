# service-public.gouv.fr

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows these pages and closes addresses with `personnalisation` (never call them). The [terms](https://www.service-public.gouv.fr/P10025) allow links to any page, and its data may be reused if you name the source and date. We found nothing about automated use. One search at a time, 3 seconds between pages.

France's official guide to public services, in French: guides to rights and paperwork (`www.service-public.gouv.fr`), and a directory of offices (`lannuaire.service-public.gouv.fr`).

- **"What do I need, what does it cost, how long?"** Read a guide.
- **"Where, when open, which phone number?"** Find an office.
- **Both?** The guide first: it says which kind of office. Get both tasks at once: `site service-public.gouv.fr read-guide find-office`. 

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find an office: address, phone, opening hours, wheelchair access | only looks | [tasks/find-office.md](tasks/find-office.md) |
| Read a guide: papers to bring, cost, time limits, rights, exceptions | only looks | [tasks/read-guide.md](tasks/read-guide.md) |
| Sign in, online forms, messages to an office | **others see it** | the user |

## Traps

- **A guide is general information: the office decides.** Give the "Vérifié" date.
- **Two guides can contradict each other:** in December 2026 the last day to register for the 2027 presidential vote was 12 March in F1372 and 5 March in the newer F34240. Check important dates in a second guide, trust the newer.
- **Only French search words** find anything.
- **Guides are folded:** `text` shows only the headings of steps and cases. The command reads them.
- **In the directory, search the office** ("mairie"), not the errand ("passeport" finds nothing).
- **Same town names:** "Saint-Denis" silently means the one on La Réunion, in the Indian Ocean. Use the postcode: `93200`.
- **Justice offices often have no address here** (courts, labour courts, many free legal advice points). With a town or postcode the site leaves those out, or lists all of France: use the département, `where=Finistère`, or if that is ignored `whoWhat=tribunal+judiciaire+lyon&where=`. "Not given" is then the full answer: the user has to call.
- **Nearest isn't always responsible.** The directory sorts by straight-line distance. Some guides name the offices for a home (read-guide, `#2`), once doubtfully: the user should confirm. No such form? Say that the site doesn't tell.
- **The big number of results** counts offices far away too.
- Hours are the usual ones. Public holidays are rarely mentioned: `day` works them out, the user should call first.

## Not mapped yet

Guides for companies (`entreprendre.service-public.gouv.fr`), calculators, model letters, news, people in the directory, ministries, embassies.
