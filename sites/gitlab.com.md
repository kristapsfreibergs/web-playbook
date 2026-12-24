# gitlab.com

From working notes, last used 2026-08-07 on a self-hosted GitLab · login: needed for private projects
Rules: robots.txt asks crawlers to go slowly; the terms were not checked. Use it only for work in the user's own projects.

**Self-hosted GitLab works the same**, with the company's own address instead of `gitlab.com`. A token from one doesn't work on the other. Never put a company address in this file.

## Pages

| Address | What |
|---|---|
| `/-/user_settings/personal_access_tokens` | access tokens: secret, only the user creates and copies them |

## Endpoints

Needs a personal access token (`read_api` is enough for reading), in an environment variable that the user sets, sent as the header `PRIVATE-TOKEN`. Never print it or save it in a file.

| GET `/api/v4/...` | Returns |
|---|---|
| `user` | who the token belongs to; use it as a test |
| `merge_requests?scope=all&author_id=ID&state=merged&updated_after=DATE&per_page=100&page=N` | merge requests |
| `projects/ID/merge_requests/IID/changes` | changed lines of one merge request |
| `projects/ID/merge_requests/IID/commits` | its commits |
| `projects/ID/repository/commits?since=&until=&all=true` | commits |
| `users/ID/contributed_projects` | projects someone worked on |

## Traps

- **Period:** filter on `merged_at`. `updated_after` is only a rough first filter.
- **The commit list with an author filter can miss most commits** in big projects, without an error. Count from merge requests instead.
- **Very large changes are cut off:** a `changes_count` ending in `+` means the real number is higher.
- **Rebased commits appear several times** with different ids. Skip merge commits too.
- **Commit email is often not the account email.** Match people by user id.
- **A failed request is not zero.** Retry, and report failures separately.
- **Code search** can return nothing on self-hosted servers: list the files and read them instead.
- **PowerShell 5.1** garbles accented names unless you read the answer as UTF-8.

## Not mapped yet

All web pages (projects, issues, merge requests, pipelines, settings).

## Tasks

### List someone's merged work in a period · 2 steps
- **Ask:** who, from when to when
- **Do:** 1. get merge requests page by page until fewer than 100 come back 2. keep those with `merged_at` in the period
- **Say so:** work pushed without a merge request is not included

### Count changed lines · 2 steps
- **Do:** 1. list the merge requests as above 2. for each, read `changes` and count lines starting with `+` and `-`, without the `+++` and `---` lines
