# github.com

Last checked: 2026-12-24, Chrome on macOS, personal account, English interface.
Tasks: [create a repo](tasks/create-repo.md), [publish a release](tasks/publish-release.md)

## Login

- Needed for creating or changing anything, and for private repos. A private repo shows 404 when signed out.
- Who is signed in: `js TAB 'document.querySelector("meta[name=user-login]")?.content || "nobody"'`. Never build an address from an empty result: `github.com/null` is a real stranger's profile.

## Pages

`OWNER/REPO` is for example `octocat/hello-world`. Prefilled addresses save most of the clicking; write spaces as `+`.

| Page | Address |
|---|---|
| Your repos | `/OWNER?tab=repositories` |
| New repo, prefilled | `/new?name=NAME&owner=OWNER&visibility=private&description=TEXT` |
| Upload files | `/OWNER/REPO/upload` in an empty repo, otherwise `/OWNER/REPO/upload/main/FOLDER` (new folders are created) |
| New file, prefilled | `/OWNER/REPO/new/main?filename=FOLDER/FILE&value=TEXT` (short texts only) |
| File contents | `/OWNER/REPO/raw/HEAD/FILE` |
| New release, prefilled | `/OWNER/REPO/releases/new?tag=v1.0&title=TEXT&body=TEXT` |
| Newest release file | `/OWNER/REPO/releases/latest/download/FILE` |
| Email privacy | `/settings/emails` |

## Elements

Button numbers change, so find buttons by name with `look`.

| What | CSS selector |
|---|---|
| Upload field | `#upload-manifest-files-input` |
| Commit message on the upload page | `input[name=message]` |
| Release file field | `#releases-upload` |

## Traps

- **Uploads:** one file at a time. Wait until the page text no longer says "Uploading" before adding the next one or committing.
- **Upload stuck on "Uploading 1 of 1 files" (macOS):** the browser may not read Desktop, Documents or Downloads. Copy the file to `~/.cdp/` and reload the page.
- **Attaching a file to a new release saves a draft at once**, even if you never click "Save draft".
- **After "Commit changes"** the page says "Processing your files" for a few seconds. Wait until the address is the repo again.
- **Is a repo name free?** On any GitHub page: `js TAB 'fetch("/OWNER/REPO").then(r => r.status)'`. 404 means free, if you are signed in as OWNER.
