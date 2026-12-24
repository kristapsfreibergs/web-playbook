# sentry.io

From working notes, last used 2026-08-18 · Chrome · login: needed for everything
Rules: robots.txt keeps crawlers out of `/api/`; the terms don't mention automation, but limit request rates. Use it only for work in the user's own organisation.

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

### What is broken right now? · 2 steps
- **Ask:** which project, since when
- **Do:** 1. get project ids 2. get issues with `sort=freq`
- **Read:** many users and a spike = outage. One user = account or network. One page = that page.

### Find one person's errors · 1 step
- **Ask:** their email. This is personal data: use it only for this question and don't save it.
- **Do:** events with `query=user.email:EMAIL` (`*part*` also works, but can match other people)

### When did it start? · 2 steps
- **Do:** 1. short id to group id 2. hourly stats, keep counts above 0

### What an error means
| Text | Likely cause |
|---|---|
| `ERR_NETWORK`, `Network Error` | no answer at all: server unreachable or the user's connection |
| `ECONNABORTED`, `timeout` | server too slow |
| `500` | bug on the server |
| `503`, `504` | server overloaded |
| `403`, `Token has expired` | missing permission, or needs to log in again |
| `Failed to fetch dynamically imported module` | a new version was released: refresh the page |
