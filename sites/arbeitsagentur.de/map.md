# arbeitsagentur.de

Checked 2026-12-24 · Chrome, signed out · login: not needed to search and read; needed to save searches and notes
**Terms: ask the user first.** The agency's [terms](https://www.arbeitsagentur.de/nutzungsbedingungen), section 2a (3), forbid activities that don't serve the portal's purpose and can put a heavy load on it: "Es ist insbesondere nicht zulässig: Robots, Webspider oder ähnliche Technologien einzusetzen" (robots, web spiders or similar technologies), and using unauthorised programming interfaces to read content "zum Zweck der Datensammlung und -auswertung". Before opening the site, tell the user this and that, by section 4, the agency could block access, delete the account and claim damages. Go on only if they clearly say yes.
Rules: one person's search, a few pages, signed out, read from the page and not from the agency's interfaces. No bulk collecting. Passing content on needs the source; copying it needs permission. robots.txt closes nothing.

Germany's public job search, also with ads from partner job boards.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find jobs or apprenticeships, read ads | only looks | [tasks/find-jobs.md](tasks/find-jobs.md) |
| See an employer's contact details | **the user** solves the picture code | bottom of the ad |
| Apply, or write to an employer | **others see it** | the user |
| Save a search or ad, job alerts | **changes** the account | the user, signed in |

## Traps

- **Contact details are behind a CAPTCHA** on every ad. Leave it alone; the ad's text is open without it. Give the user the link.
- **The site remembers jobs or apprenticeships.** Without `suchbereich` you may search the wrong one.
- **A wrong filter value gives 0 results** without an error. So does an unknown place. The command warns.
- **`zeitarbeit=true` hides** temp agencies, `false` does nothing.
- **Pay filters leave out most ads:** many state the pay only in the text.
- **The same job can be there twice,** once in full and once as a link to another site.
- **The search is wide:** other jobs, and places a little outside. Read title, place and km.
- **Filters use what the employer ticked.** A mini-job or permanent contract named only in the text is missed: search once without that filter if few ads fit. Part time can be one of several options.
- **Old ads stay online.** Look at the date published and the start.
- The cookie window doesn't stop the commands.

## Not mapped yet

Internships, filters by industry or employer, alerts, the agency's other services.
