# github.com

Checked 2026-12-24 · Chrome, English · login: needed to change anything and for private repos (404 when signed out)
Rules: robots.txt asks Claude for at most one page a second and closes raw, tree and commits pages to it; the [API](https://docs.github.com) covers those. The [policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) forbid "excessive automated bulk activity". Use this map only for the user's own work, not for collecting data.

## Pages

`R` = `/OWNER/REPO`. Write spaces in addresses as `+`.

| Address | What | Leads to |
|---|---|---|
| `/OWNER?tab=repositories` | all repos of a user | `R` |
| `/new?name=&owner=&visibility=private&description=` | new repo form, prefilled | `R` |
| `R` | files and README | everything below |
| `R/upload` (empty repo), `R/upload/main/FOLDER` | upload files, creates folders | `R` |
| `R/new/main?filename=&value=` | new file, prefilled (short text) | file page |
| `R/raw/HEAD/FILE` | plain file contents | |
| `R/commits/HEAD/FILE` | history of one file; `HEAD` = main branch, whatever its name | commits, pull requests |
| `R/commits/main/`, `R/branches`, `R/tags`, `R/activity` | history | |
| `R/issues`, `R/labels`, `R/milestones` | issues | `R/issues/new/choose` |
| `R/pulls`, `R/compare` | pull requests, start a new one | |
| `R/actions`, `R/projects`, `R/security`, `R/pulse` | automation, boards, security, insights | |
| `R/releases` | all releases | `R/releases/tag/TAG`, `R/releases/edit/TAG` |
| `R/releases/expanded_assets/TAG` | the files of one release | downloads |
| `R/releases/new?tag=&title=&body=` | new release, prefilled | `R/releases/tag/TAG` |
| `R/releases/latest/download/FILE` | newest version of a release file | download |
| `R/settings` | rename, features, visibility, archive, delete | `/access`, `/branches`, `/rules`, `/hooks`, `/pages`, `/keys`, `/environments` |
| `/settings/profile`, `/settings/emails` | your account | |

## Elements

| Selector | What |
|---|---|
| `meta[name=user-login]` | who is signed in (its `content`) |
| `#upload-manifest-files-input` | upload field |
| `input[name=message]` | commit message on the upload page |
| `#releases-upload` | release file field |
| `relative-time[datetime]` | exact time (its `datetime`, in UTC) |
| `[data-testid=star-button]`, `[data-testid=fork-button]` | star, fork |

Forms carry a hidden `authenticity_token`, so submit them by clicking, not by calling their address.

## Traps

- **Empty user name:** never build an address from an empty result. `github.com/null` is a real stranger.
- **Uploads:** one file at a time. Wait until the page no longer says "Uploading".
- **Upload hangs (macOS):** the browser may not read Desktop, Documents or Downloads. Copy the file to `~/.cdp/` and reload.
- **Release files:** attaching one saves a draft at once, without any click.
- **Release page:** it shows no files at first, they load later. Its first `relative-time` is the release date; a later one can be the signature check.
- **After "Commit changes":** wait until the address no longer contains `/upload`.

## Not mapped yet

Issue and pull request pages in detail, Actions runs, organisations, Gists, search.

## Tasks

| Task | Effect | File |
|---|---|---|
| Find a release's date and files | only looks | [tasks/find-release-file.md](tasks/find-release-file.md) |
| See who last changed a file, and when | only looks | [tasks/find-last-change.md](tasks/find-last-change.md) |
| Create a repo | changes, others see it if public | [tasks/create-repo.md](tasks/create-repo.md) |
| Upload files | changes, others see it if the repo is public | [tasks/upload-files.md](tasks/upload-files.md) |
| Publish a release | changes, others see it if the repo is public | [tasks/publish-release.md](tasks/publish-release.md) |
| Rename a repo | changes, others see it | [tasks/rename-repo.md](tasks/rename-repo.md) |
| Make a repo public (everyone sees it; to invite one person, use `R/settings/access` instead) | others see it, can't be undone (copies may remain) | [tasks/make-repo-public.md](tasks/make-repo-public.md) |
