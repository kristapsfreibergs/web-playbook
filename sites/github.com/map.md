# github.com

Checked 2026-12-24 · Chrome, English · login: not needed for public projects; needed for changes and private ones (404 when signed out)
Rules: robots.txt asks Claude for at most one page a second and closes to it the addresses marked ✗ and all with `?q=`, `?tab=` or `?author=`. The official [API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) covers those: public data without a key, 60 requests an hour per internet address, 10 searches a minute. The [policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) forbid "excessive automated bulk activity" and using data for spam or to sell personal data. Only for the user's own work, not for collecting data.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Is a project alive, what for, may I use it (licence) | only looks | [tasks/check-project.md](tasks/check-project.md) |
| Find the right download, a release's date, what changed | only looks | [tasks/find-release-file.md](tasks/find-release-file.md) |
| Is my problem known, any way around it | only looks | [tasks/find-known-problem.md](tasks/find-known-problem.md) |
| See who last changed a file, and when | only looks | [tasks/find-last-change.md](tasks/find-last-change.md) |
| Create a repo | changes, others see it if public | [tasks/create-repo.md](tasks/create-repo.md) |
| Upload files | changes, others see it if the repo is public | [tasks/upload-files.md](tasks/upload-files.md) |
| Publish a release | changes, others see it if the repo is public | [tasks/publish-release.md](tasks/publish-release.md) |
| Rename a repo | changes, others see it | [tasks/rename-repo.md](tasks/rename-repo.md) |
| Make a repo public (everyone sees it; to invite one person: `R/settings/access`) | others see it, can't be undone (copies may remain) | [tasks/make-repo-public.md](tasks/make-repo-public.md) |

## Pages

`R` = `/OWNER/REPO`. Spaces in addresses: `+`.

| Address | What |
|---|---|
| `R` | files, README |
| `R/releases`, `R/releases/tag/TAG`, `R/releases/latest`; `R/releases/expanded_assets/TAG` | releases; one release's files; newest version of a file: `R/releases/latest/download/FILE` |
| `R/issues`, `R/pulls`, `R/discussions`, `R/labels`, `R/milestones` | reports, changes |
| `R/actions`, `R/security`, `R/activity`; ✗ `R/projects`, `R/pulse` | insights |
| ✗ `R/raw/HEAD/FILE`, `R/tree/`, `R/blame/`, `R/commits/HEAD/FILE`, `R/branches`, `R/tags`, `R/compare` | contents, history; `HEAD` = main branch |
| `/new?name=&owner=&visibility=private&description=` | new repo, prefilled |
| `R/upload` (empty repo), `R/upload/main/FOLDER` | upload, creates folders |
| `R/new/main?filename=&value=` | new file |
| `R/releases/new?tag=&title=&body=`, `R/releases/edit/TAG` | new release |
| `R/settings`, then `/access`, `/branches`, `/rules`, `/hooks`, `/pages`, `/keys`, `/environments` | rename, visibility, archive, delete |
| ✗ `/OWNER?tab=repositories`, `/settings/profile`, `/settings/emails` | a user's repos, your account |

Elements: `meta[name=user-login]` who is signed in (`content`); `relative-time[datetime]` exact time, UTC; `[data-testid=star-button]`, `[data-testid=fork-button]`. Submit forms by clicking, not by calling their address (hidden `authenticity_token`).

## Endpoints

Under `https://api.github.com/`, for what no task answers. `fetch` on an `about:blank` tab (fails on API pages); print only needed fields.

| Address | Gives | Use |
|---|---|---|
| `search/repositories?q=WORDS&sort=stars&per_page=5` | projects by words | instead of `/search` |
| `orgs/ORG/repos?sort=pushed&per_page=30` | projects of an organisation | instead of `?tab=repositories` |
| `repos/OWNER/REPO/contents/FOLDER` | file list; for a file its text in base64 | instead of `raw`, `tree` |
| `repos/OWNER/REPO/pulls/N` | a change, `merged_at` | was it accepted? |

## Traps

- **Empty user name:** never build an address from an empty result: `github.com/null` is a real stranger.
- **Uploads:** one file at a time; wait while the page says "Uploading".
- **Upload hangs (macOS):** the browser may not read Desktop, Documents or Downloads. Copy the file to `~/.cdp/`, reload.
- **Release files:** attaching one saves a draft at once, without a click.
- **Release page:** its files load later. Its first `relative-time` is the release date.
- **After "Commit changes":** wait until `/upload` is gone from the address.

## Not mapped yet

Discussions, Actions runs, Gists, searching code.
