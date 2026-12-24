# sentry.io

From working notes, last used 2026-08-18 · Chrome · login: needed for everything
Rules: robots.txt keeps crawlers out of `/api/`. The [terms](https://sentry.io/terms/) don't mention automation, but forbid seeking access to non-public APIs, and regularly exceeding the rate limits can end access. Use it only for work in the user's own organisation.

## Pages

`ORG` = organisation slug: `https://ORG.sentry.io`

| Address | What |
|---|---|
| `/issues/` | errors, grouped into issues |

## Endpoints

Call them from a tab on `ORG.sentry.io`: `js TAB 'fetch("/api/0/...").then(r => r.json())'`. The login is used automatically, no token needed for reading. `A` = `/api/0/organizations/ORG`.

| GET | Returns |
|---|---|
| `A/projects/?per_page=100` | projects with their numeric ids |
| `A/issues/?project=ID&statsPeriod=48h&sort=freq&query=is:unresolved&per_page=25` | issues: title, culprit, count, userCount, firstSeen, lastSeen, shortId |
| `A/shortids/SHORT_ID/` | group id (`group.id`) for a short id |
| `A/issues/GROUP_ID/tags/KEY/?statsPeriod=90d` | who and what is affected; KEY = `user`, `browser.name`, `os.name`, `url`, `transaction` |
| `A/issues/GROUP_ID/stats/?statsPeriod=3d&resolution=1h` | hourly counts as `[time, count]` |
| `A/events/?query=Q&field=timestamp&field=title&field=url&project=ID&statsPeriod=14d&sort=-timestamp&per_page=100` | single events; repeat `field` and `project` as needed |

## Traps

- **Next page:** the `Link` header can't be read inside the page. Add `&cursor=0:OFFSET:0` (0, 100, 200...).
- **The `user` tag shows only ids.** To find a person, search events by `user.email`.
- **No events doesn't mean no problem.** Many errors in the browser, such as rejected forms, never reach Sentry.
- **XML "AccessDenied" answer:** the tab is no longer on sentry.io.

## Not mapped yet

Performance, replays, alerts, settings.

## Tasks

| Task | Effect | File |
|---|---|---|
| What is broken right now? | only looks | [tasks/find-what-is-broken.md](tasks/find-what-is-broken.md) |
| Find one person's errors | only looks | [tasks/find-persons-errors.md](tasks/find-persons-errors.md) |
| When did it start? | only looks | [tasks/find-when-it-started.md](tasks/find-when-it-started.md) |
| What an error means | only looks | [tasks/explain-an-error.md](tasks/explain-an-error.md) |
