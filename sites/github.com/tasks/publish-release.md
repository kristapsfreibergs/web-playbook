# Publish a release with a download link

Last checked: 2026-12-24. Read [the site map](../site.md) first.

**Ask the user, before step 2:** version (such as v1.0), title, short notes, which file to attach. In a public repo, also ask if you may publish.

1. `nav TAB "https://github.com/OWNER/REPO/releases/new?tag=v1.0&title=TITLE&body=NOTES"` with spaces written as `+`.
2. `upload TAB '#releases-upload' /full/path/FILE`. **GitHub saves a draft release at this moment**, without any click, and the address changes to `/releases/edit/...`.
3. Wait until the file is attached: `js TAB '[...document.querySelectorAll("input")].some(e => e.value == "FILE")'` gives `true`. `false` for the first few seconds is normal, run it again.
4. Check tag, title and notes with `look`.
5. Click **Publish release**.

**Check it worked:** the address ends in `/releases/tag/VERSION` and the page lists the file with its sha256.

**Link to share:** `https://github.com/OWNER/REPO/releases/latest/download/FILE`. It always gives the newest version, and works for others only if the repo is public.

**If the user cancels after step 2:** a draft with the file stays in the repo, visible only to people who can edit it. Tell the user, and offer to delete it.
