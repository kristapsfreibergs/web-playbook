# github.com

Checked 2026-12-24 · Chrome, English · login: needed to change anything and for private repos (404 when signed out)
Rules: robots.txt asks crawlers to use the [API](https://docs.github.com). Use this map only for the user's own work, not for collecting data.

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
| `R/commits/main/`, `R/branches`, `R/tags`, `R/activity` | history | |
| `R/issues`, `R/labels`, `R/milestones` | issues | `R/issues/new/choose` |
| `R/pulls`, `R/compare` | pull requests, start a new one | |
| `R/actions`, `R/projects`, `R/security`, `R/pulse` | automation, boards, security, insights | |
| `R/releases` | all releases | `R/releases/tag/TAG`, `R/releases/edit/TAG` |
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
| `[data-testid=star-button]`, `[data-testid=fork-button]` | star, fork |

Forms carry a hidden `authenticity_token`, so submit them by clicking, not by calling their address.

## Traps

- **Empty user name:** never build an address from an empty result. `github.com/null` is a real stranger.
- **Uploads:** one file at a time. Wait until the page no longer says "Uploading".
- **Upload hangs (macOS):** the browser may not read Desktop, Documents or Downloads. Copy the file to `~/.cdp/` and reload.
- **Release files:** attaching one saves a draft at once, without any click.
- **After "Commit changes":** wait until the address no longer contains `/upload`.

## Not mapped yet

Issue and pull request pages in detail, Actions runs, organisations, Gists, search.

## Tasks

### Create a repo · 2 steps
- **Ask:** name, private or public (suggest private)
- **Do:** 1. `nav` to `/new?name=NAME&owner=OWNER&visibility=private&description=TEXT` 2. check name and visibility, click **Create repository**
- **Check:** the address is `R`
- **Stop and ask:** before creating a public repo
- **Name free?** `js TAB 'fetch("/OWNER/REPO").then(r => r.status)'` gives 404
- **Fallback:** `/new`, fill in the form by hand

### Upload files · 3 steps
- **Ask:** which files, which folder. Look through them for passwords, tokens and personal data first.
- **Do:** 1. `nav` to `R/upload/main/FOLDER` 2. for each file `upload TAB '#upload-manifest-files-input' FILE`, wait 3. fill in `input[name=message]`, click **Commit changes**
- **Check:** the files are listed on `R`
- **Stop and ask:** before uploading to a public repo
- **Fallback:** `R/new/main?filename=FILE`, paste the text

### Publish a release · 3 steps
- **Ask:** version, title, notes, file
- **Do:** 1. `nav` to `R/releases/new?tag=v1.0&title=TITLE&body=NOTES` 2. `upload TAB '#releases-upload' FILE`, wait until `[...document.querySelectorAll("input")].some(e => e.value == "FILENAME")` is `true` (takes a few seconds) 3. click **Publish release**
- **Check:** the address ends in `/releases/tag/TAG` and the file is listed
- **Stop and ask:** before step 2 in a public repo. If the user cancels later, a draft stays: offer to delete it.

### Rename a repo · 2 steps
- **Ask:** always. Links inside the files still use the old name and need updating.
- **Do:** 1. on `R/settings`, `type TAB 'form[action$="/settings/rename"] input[name=new_name]' NEWNAME`, wait until the page says "NEWNAME is available" 2. `click TAB 'form[action$="/settings/rename"] button[type=submit]'` (clicking too early does nothing)
- **Check:** the address becomes `/OWNER/NEWNAME`

### Make a repo public · 5 clicks
- **Ask:** always, and say that everyone can then see all files and history
- **Do:** `R/settings`, **Change visibility**, **Change to public**, **I want to make this repository public**, **I have read and understand these effects**, **Make this repository public**
- **Check:** `curl` without login gives 200 for the repo page
