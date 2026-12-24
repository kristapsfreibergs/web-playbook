# service-public.gouv.fr

Checked 2026-12-24 · Chrome, signed out · login: not needed to search
Rules: robots.txt allows these pages, the [terms](https://www.service-public.gouv.fr/P10025) allow links to any page, and its data may be reused if you name the source and date. We found nothing about automated use. One search at a time, 3 seconds between pages.

France's official guide to public services, in French, in two parts: guides to rights and paperwork (`www.service-public.gouv.fr`), and a directory of offices with opening hours (`lannuaire.service-public.gouv.fr`).

- **"What do I need, what does it cost, am I allowed, how long?"** Read a guide.
- **"Where, when open, which phone number?"** Find an office.
- **Both?** The guide first: it says which kind of office. One tab is enough.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find an office: address, phone, opening hours, wheelchair access | only looks | [tasks/find-office.md](tasks/find-office.md) |
| Read a guide: papers to bring, cost, time limits, rights, exceptions | only looks | [tasks/read-guide.md](tasks/read-guide.md) |
| Sign in, online forms, messages to an office | **others see it** | the user |

## Traps

- **A guide is general information: the office decides.** Say so, and give the "Vérifié" date.
- **Two guides can contradict each other:** in December 2026 the last day to register for the 2027 presidential vote was 12 March in F1372 and 5 March in the newer F34240. Check important dates in a second guide, trust the newer one, tell the user.
- **Guides are folded:** `text` shows only the headings of steps and cases. The command reads them.
- **In the directory, search the office, not the errand:** "passeport" finds nothing, "mairie" (town hall) does.
- **Same town names:** "Saint-Denis" silently means the one on La Réunion, in the Indian Ocean. Use the postcode: `93200`.
- **Justice offices often have no address here** (courts, labour courts, many free legal advice points). With a town or postcode the site silently leaves those out, or lists all of France. Use the name of the département: `where=Finistère`. The command warns. "Not given" is then the full answer: the user has to call.
- **Nearest isn't always responsible.** The site sorts by straight-line distance and doesn't say which tax office, court or health insurance office is in charge of a home. Say so.
- **The big number of results means nothing:** it counts offices far away too.
- Hours are the usual ones. Public holidays are rarely mentioned: tell the user to call first. Look at the date of the last change too.

## Not mapped yet

Guides for companies (`entreprendre.service-public.gouv.fr`), calculators, model letters, news, people in the directory, ministries, embassies.
